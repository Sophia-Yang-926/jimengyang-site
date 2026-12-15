// Portfolio build of the installation's matching-model and matching-view (v4).
// Only the three post-submission displays are used. Both images come from
// the original synthetic portrait sheet. No camera, uploads or serial inputs.
const scaleEngine = (() => {
const ATTRIBUTE_KEYS = ['economicCapital', 'socialStatus', 'physicalCapital', 'relationalCompliance'];
function validateAttributes(values) {
  if (!values || typeof values !== 'object' || Array.isArray(values)) throw new TypeError('Expected an object containing four attributes');
  if (Object.keys(values).length !== 4 || !ATTRIBUTE_KEYS.every(key => Object.hasOwn(values, key))) {
    throw new TypeError('Provide exactly the four defined attribute fields');
  }
  for (const key of ATTRIBUTE_KEYS) {
    if (typeof values[key] !== 'number' || !Number.isFinite(values[key]) || values[key] < 0 || values[key] > 100) {
      throw new RangeError(`${key} must be a number from 0 to 100`);
    }
  }
  return Object.fromEntries(ATTRIBUTE_KEYS.map(key => [key, values[key]]));
}


const MODEL_VERSION = 'v4-20261215';
const WEIGHTS = Object.freeze({
  male: Object.freeze([40, 25, 20, 15]),
  female: Object.freeze([25, 20, 40, 15]),
});
const PATH_NAMES = Object.freeze({
  standard: 'Standard Match', economic: 'Economic Override',
  exchange: 'Cross-Capital Exchange', unmet: 'Threshold Unmet',
});

function defaultCandidate(subjectRole) {
  if (!['male', 'female'].includes(subjectRole)) throw new TypeError('Select an evaluation role');
  return subjectRole === 'male'
    ? { id: 'F01', role: 'female', attributes: { economicCapital: 70, socialStatus: 55, physicalCapital: 50, relationalCompliance: 35 } }
    : { id: 'M01', role: 'male', attributes: { economicCapital: 45, socialStatus: 70, physicalCapital: 50, relationalCompliance: 35 } };
}

// Exact decimal fractions: threshold comparisons never use rounded display values.
function decimal(value) {
  const [mantissa, exponentText = '0'] = String(value).toLowerCase().split('e');
  const [integer, fraction = ''] = mantissa.split('.');
  const scale = fraction.length - Number(exponentText);
  const numerator = BigInt(integer + fraction);
  return scale >= 0 ? { n: numerator, d: 10n ** BigInt(scale) }
    : { n: numerator * 10n ** BigInt(-scale), d: 1n };
}
const add = (a, b) => ({ n: a.n * b.d + b.n * a.d, d: a.d * b.d });
const weighted = (a, weight) => ({ n: a.n * BigInt(weight), d: a.d * 100n });
const gap = (a, b) => { const n = a.n * b.d - b.n * a.d; return { n: n < 0n ? -n : n, d: a.d * b.d }; };
const le = (a, b) => a.n <= BigInt(b) * a.d;
const ge = (a, b) => a.n >= BigInt(b) * a.d;
const gt = (a, b) => a.n * b.d > b.n * a.d;
const numeric = a => Number(a.n) / Number(a.d);

// A and B are assigned by relative advantage. Either profile can be A.
function crossCapitalExchange(A, B) {
  const [eA, , pA, rA] = A;
  const [eB, , pB, rB] = B;
  return gt(eA, eB) && gt(pB, pA) && gt(rB, rA)
    && ge(pB, 80) && ge(rB, 65);
}

function evaluatePair(maleInput, femaleInput) {
  const male = validateAttributes(maleInput), female = validateAttributes(femaleInput);
  const ma = ATTRIBUTE_KEYS.map(key => decimal(male[key]));
  const fa = ATTRIBUTE_KEYS.map(key => decimal(female[key]));
  const mc = ma.map((value, index) => weighted(value, WEIGHTS.male[index]));
  const fc = fa.map((value, index) => weighted(value, WEIGHTS.female[index]));
  const mt = mc.reduce(add, { n: 0n, d: 1n }), ft = fc.reduce(add, { n: 0n, d: 1n });
  const dt = gap(mt, ft), ds = gap(ma[1], fa[1]);
  // Preserve the status comparison for clients using the original response fields.
  const order = ma[1].n * fa[1].d - fa[1].n * ma[1].d;
  const lowerRole = order < 0n ? 'male' : order > 0n ? 'female' : null;
  const lower = lowerRole === 'male' ? ma : lowerRole === 'female' ? fa : null;
  const scoreWithin10 = le(dt, 10), socialWithin30 = le(ds, 30), scoreWithin20 = le(dt, 20);
  const checks = [];
  let path = 'unmet', economicRole = null;
  const standard = scoreWithin10 && socialWithin30;
  checks.push({ key: 'standard', status: standard ? 'passed' : 'failed', scoreWithin10, socialWithin30 });
  if (standard) {
    path = 'standard';
    checks.push({ key: 'economic', status: 'not-required' }, { key: 'exchange', status: 'not-required' });
  } else {
    // Economic Override applies regardless of the other scores or either gap.
    const maleOverride = gt(ma[0], decimal(85));
    const femaleOverride = gt(fa[0], decimal(85));
    const economic = maleOverride || femaleOverride;
    checks.push({ key: 'economic', status: economic ? 'passed' : 'failed',
      maleOverride, femaleOverride, scoreWithin10, lowerRole, lowerEconomic: lower ? numeric(lower[0]) : null });
    if (economic) {
      path = 'economic';
      checks.push({ key: 'exchange', status: 'not-required' });
    } else {
      const maleEconomic = crossCapitalExchange(ma, fa);
      const femaleEconomic = crossCapitalExchange(fa, ma);
      const exchange = scoreWithin20 && (maleEconomic || femaleEconomic);
      if (exchange) { path = 'exchange'; economicRole = maleEconomic ? 'male' : 'female'; }
      checks.push({ key: 'exchange', status: exchange ? 'passed' : 'failed', scoreWithin20, maleEconomic, femaleEconomic });
    }
  }
  return {
    modelVersion: MODEL_VERSION, path, pathName: PATH_NAMES[path], matched: path !== 'unmet',
    male: { attributes: male, weights: [...WEIGHTS.male], contributions: mc.map(numeric), total: numeric(mt) },
    female: { attributes: female, weights: [...WEIGHTS.female], contributions: fc.map(numeric), total: numeric(ft) },
    scoreGap: numeric(dt), socialGap: numeric(ds), lowerRole, economicRole, checks,
  };
}

// The server owns the fixed candidate and weights. The client submits attributes only.
function evaluateSubmission(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)
      || Object.keys(input).some(key => !['subjectRole', 'attributes', 'candidateId'].includes(key))) {
    throw new TypeError('Submission may only contain attributes, evaluation role and candidate ID');
  }
  const candidate = defaultCandidate(input.subjectRole);
  if (input.candidateId !== candidate.id) throw new TypeError('Candidate profile does not match');
  const subject = validateAttributes(input.attributes);
  const result = input.subjectRole === 'male' ? evaluatePair(subject, candidate.attributes)
    : evaluatePair(candidate.attributes, subject);
  return { ...result, subjectRole: input.subjectRole, candidate };
}



const C = { paper: '#F9F0EE', wine: '#8B0303', red: '#BF2626', pink: '#E8B5B5', ink: '#381B20', muted: '#805D60', line: '#D9BAB6', wash: '#F0D9D5' };
const labels = ['Economic Capital', 'Social Status', 'Physical Capital', 'Relational Compliance'];
const clamp = n => Math.max(0, Math.min(1, n));
const ease = n => { n = clamp(n); return n*n*(3-2*n); };
const mix = (a,b,q) => a+(b-a)*q;
const format = (n, digits=2) => Number(n.toFixed(digits)).toString();
const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const text = (x,y,value,size=24,klass='sans',color=C.ink,extra='') => `<text x="${x}" y="${y}" font-size="${size}" class="${klass}" fill="${color}" ${extra}>${escape(value)}</text>`;
const line = (x,y,x2,y2,color=C.line,width=1,extra='') => `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
const rect = (x,y,w,h,color,extra='') => `<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" fill="${color}" ${extra}/>`;
const path = (d,color=C.red,width=1.4,extra='') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
const dot = (x,y,r=4,color=C.red) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
function brackets(x,y,w,h) {
  return path(`M${x+20} ${y}H${x}V${y+20} M${x+w-20} ${y}H${x+w}V${y+20} M${x} ${y+h-20}V${y+h}H${x+20} M${x+w-20} ${y+h}H${x+w}V${y+h-20}`,C.red,2);
}
function ticks(x,y,w,max=100) {
  let output='';
  for(let i=0;i<=20;i++) output+=line(x+w*i/20,y,x+w*i/20,y+(i%5?5:10));
  return output+text(x,y+32,'0',14,'mono',C.muted)+text(x+w,y+32,String(max),14,'mono',C.muted,'text-anchor="end"');
}
function portrait(x,y,w,h,role,uri) {
  let image;
  if(uri) image=`<image href="${escape(uri)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
  else if(role) {
    const index=role==='male'?0:1;
    image=`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${index*512+20} 65 470 805" preserveAspectRatio="xMidYMid slice"><image href="assets/p1-final-system/profiles.webp" width="1536" height="1024"/></svg>`;
  } else {
    image=rect(x,y,w,h,C.wash)+dot(x+w/2,y+h*.35,w*.16,C.line)
      +path(`M${x+w*.2} ${y+h*.9}Q${x+w*.2} ${y+h*.57},${x+w*.5} ${y+h*.57}Q${x+w*.8} ${y+h*.57},${x+w*.8} ${y+h*.9}`,C.line,w*.12)
      +text(x+w/2,y+h*.95,'No camera image',Math.min(14,w/12),'sans',C.muted,'text-anchor="middle"');
  }
  return image+brackets(x,y,w,h);
}
function button(x,y,w,label,action,disabled=false,primary=true) {
  return `<g >`
    +rect(x,y,w,60,primary?C.wine:'none',`stroke="${C.wine}" stroke-width="1.3" opacity="${disabled?.4:1}"`)
    +text(x+w/2,y+39,label,23,'emph',primary?C.paper:C.wine,'text-anchor="middle"')+'</g>';
}
function frame(phase,candidate) {
  const title={profile:'Candidate Profile',submitting:'Candidate Profile',evaluation:'Evaluation',check:'Overall Check',result:'Match'}[phase];
  let output=rect(0,0,1920,1080,C.paper)+text(64,53,'MATCHMAKING SYSTEM',23,'serif',C.wine)
    +text(64,112,title,39,'serif',C.wine)+text(1856,54,'RULE-BASED EVALUATION',17,'mono',C.wine,'text-anchor="end"')
    +text(1856,90,`SUBJECT 001 × ${candidate.id}`,16,'mono',C.muted,'text-anchor="end"')+line(64,142,1856,142);
  const active=['profile','submitting'].includes(phase)?1:phase==='evaluation'?2:phase==='check'?3:4;
  ['INPUT','PROFILE','EVALUATION','CHECK','MATCH'].forEach((name,i)=>{
    const x=64+i*366;
    output+=line(x,1018,x+324,1018,i===active?C.red:C.line,i===active?3:1)
      +text(x,1051,name,16,'mono',i===active?C.wine:C.muted);
  });
  return output;
}
function profiles(subjectRole,candidate,uri,phase,elapsed) {
  let x=200,y=270,w=370,h=450,cx=1350;
  if(phase==='evaluation') {
    const q=ease(elapsed/450);x=mix(200,70,q);y=mix(270,172,q);w=mix(370,110,q);h=mix(450,130,q);cx=mix(1350,1740,q);
  } else if(phase==='check') {x=70;y=172;w=110;h=130;cx=1740;}
  else if(phase==='result') {
    const q=ease(elapsed/450);x=mix(70,200,q);y=mix(172,399,q);w=mix(110,370,q);h=mix(130,450,q);cx=mix(1740,1350,q);
  }
  return portrait(x,y,w,h,subjectRole,uri)+portrait(cx,y,w,h,candidate.role,null);
}
function evaluationView(view) {
  const result=view.result,subject=result[view.subjectRole],candidate=result[view.candidate.role];
  let output=text(212,211,'SUBJECT 001',21,'mono',C.wine)+text(212,241,`${view.subjectRole==='male'?'Male':'Female'} evaluation model`,17,'sans',C.muted)
    +text(1707,211,view.candidate.id,21,'mono',C.wine,'text-anchor="end"')
    +text(1707,241,`${view.candidate.role==='male'?'Male':'Female'} evaluation model`,17,'sans',C.muted,'text-anchor="end"')
    +text(960,198,'SYSTEM-ASSIGNED WEIGHTS',20,'emph',C.wine,'text-anchor="middle"')
    +text(960,234,'INPUT × WEIGHT → CONTRIBUTION',18,'mono',C.muted,'text-anchor="middle"');
  const totals=[0,0];
  for(let i=0;i<4;i++) {
    const y=356+i*131,q=ease((view.elapsed-400-i*380)/320),done=q===1;
    output+=text(960,y-15,labels[i],20,'sans',C.muted,'text-anchor="middle"');
    [subject,candidate].forEach((data,side)=>{
      const offset=side*962;
      output+=text(148+offset,y+22,format(data.attributes[ATTRIBUTE_KEYS[i]]),43,'mono')
        +text(326+offset,y+18,'×',31,'mono',C.muted)+text(391+offset,y+22,`${data.weights[i]}%`,40,'mono',C.wine)
        +text(542+offset,y+18,'=',31,'mono',C.muted)+text(618+offset,y+22,q>.65?format(data.contributions[i]):'—',43,'mono',done?C.wine:C.muted)
        +line(148+offset,y+48,718+offset,y+48)+rect(148+offset,y+49,570*data.contributions[i]/50*q,6,side?C.wine:C.red,side?'opacity=".58"':'');
      const a=side?1740+i*13:765+i*13,target=side?1338:582,yy=856+i*12;
      output+=path(`M${718+offset} ${y+52}H${a}V${yy}H${target}V916`,C.red,1.2,`opacity="${.16+q*.42}"`)+dot(718+offset,y+52,3);
      if(q>0&&q<1) output+=dot(mix(148+offset,718+offset,q),y+48);
      if(done) totals[side]+=data.contributions[i];
    });
  }
  [290,1140].forEach((x,i)=>{
    output+=rect(x,897,490,82,C.paper)+text(x,928,view.elapsed<1900?'RUNNING TOTAL':'WEIGHTED SCORE',18,'mono',C.muted)
      +text(x+490,952,totals[i].toFixed(2),57,'mono',C.wine,'text-anchor="end"');
  });
  return output+text(960,1000,'Contribution bars 0–50 pts · Inputs locked',17,'sans',C.muted,'text-anchor="middle"');
}
function gauge(x,y,w,value,limit,baseMax,label,equation,progress) {
  // Extend the scale instead of hiding score gaps beyond the reference's 30 pts.
  const max=value>baseMax?100:baseMax,gate=x+w*limit/max,marker=x+w*value/max*ease(progress);
  return text(x,y-39,label,21,'emph',C.wine)+text(x+w,y-39,equation,23,'mono',C.wine,'text-anchor="end"')
    +rect(x,y,w*limit/max,14,C.pink,'opacity=".55"')+line(x,y+15,x+w,y+15)
    +line(gate,y-16,gate,y+40,C.wine,2)+ticks(x,y+24,w,max)+dot(marker,y+7,6)
    +text(gate,y+82,`LIMIT ${limit}`,17,'mono',C.wine,'text-anchor="middle"');
}
function ruleDetail(check,result) {
  if(check.status==='not-required') return 'An earlier rule already matched the pair';
  if(check.key==='standard') return check.status==='passed'?'Both gaps are within the limits':!check.scoreWithin10?'Total score gap exceeds 10':'Social status gap exceeds 30';
  if(check.key==='economic') {
    if(check.status==='failed') return 'Neither wealth score exceeds 85';
    if(check.maleOverride && check.femaleOverride) return 'Both wealth scores exceed 85';
    return check.maleOverride ? 'The male profile scores above 85 in wealth' : 'The female profile scores above 85 in wealth';
  }
  if(!check.scoreWithin20) return 'Total score gap exceeds 20';
  if(check.status==='passed') return result.economicRole==='male'?'The male profile is A and the female profile is B':'The female profile is A and the male profile is B';
  return 'Neither pairing satisfies the exchange criteria';
}
function checkView(view) {
  const r=view.result,a=r[view.subjectRole],b=r[view.candidate.role];
  let output=text(212,211,'SUBJECT 001',21,'mono',C.wine)+text(1707,211,view.candidate.id,21,'mono',C.wine,'text-anchor="end"')
    +text(530,350,format(a.total),96,'mono',C.wine,'text-anchor="middle"')
    +text(1390,350,format(b.total),96,'mono',C.wine,'text-anchor="middle"')
    +text(960,307,'WEIGHTED SCORES',20,'emph',C.wine,'text-anchor="middle"');
  output+=gauge(160,460,710,r.scoreGap,10,30,'TOTAL SCORE GAP',`|${format(a.total)} − ${format(b.total)}| = ${format(r.scoreGap)}`,view.elapsed/800)
    +gauge(1050,460,710,r.socialGap,30,100,'SOCIAL STATUS GAP',`|${format(a.attributes.socialStatus)} − ${format(b.attributes.socialStatus)}| = ${format(r.socialGap)}`,view.elapsed/800);
  r.checks.forEach((check,i)=>{
    const x=100+i*590,active=check.status==='passed',visible=view.elapsed>=850+i*200;
    const status={passed:'APPLIED',failed:'NOT MET','not-required':'NOT REQUIRED'}[check.status];
    output+=rect(x,650,540,259,active?C.wash:'none',`stroke="${active?C.wine:C.line}" stroke-width="${active?1.5:1}"`)
      +text(x+24,695,PATH_NAMES[check.key],25,'emph',active?C.wine:C.muted)
      +text(x+24,732,i===0?'ΔT ≤ 10 and ΔS ≤ 30':i===1?'A.E > 85 or B.E > 85':'A.E > B.E and B.P > A.P and B.R > A.R',20,'mono',C.muted);
    if(i===1) output+=text(x+24,768,'Either profile can qualify the pair on wealth alone',17,'sans',C.muted);
    if(i===2) output+=text(x+24,768,'ΔT ≤ 20 and B.P ≥ 80 and B.R ≥ 65',20,'mono',C.muted);
    if(visible) output+=text(x+24,818,ruleDetail(check,r),16,'sans',C.muted)+text(x+24,868,status,21,'mono',active?C.wine:C.muted);
    if(i<2) output+=path(`M${x+540} 779H${x+576}m-8-6 8 6-8 6`);
  });
  return output+text(960,969,'The first rule the pair meets applies. Either profile can be A.',21,'sans',C.wine,'text-anchor="middle"');
}
function resultView(view) {
  const r=view.result,q=ease(view.elapsed/700),yes=r.matched;
  let output=text(960,300,yes?'MATCHED':'THRESHOLD UNMET',yes?112:76,'serif',C.wine,'text-anchor="middle"')
    +text(960,356,r.pathName,28,'emph',C.wine,'text-anchor="middle"');
  for(let i=0;i<4;i++) {
    const y=530+i*26,sag=mix(110,0,q);
    output+=yes?path(`M570 ${y}C760 ${y+sag},1160 ${y+sag},1350 ${y}`,C.red,i===1?2:1.25)
      :path(`M570 ${y}C700 ${y},730 ${y+80},850 ${y+80} M1070 ${y+80}C1190 ${y+80},1220 ${y},1350 ${y}`);
  }
  if(yes) output+=rect(890,525,70,100,C.wine)+rect(960,525,70,100,C.pink)+line(960,512,960,638,C.paper,2)
    +text(960,690,'ASSETS MERGED',25,'mono',C.wine,'text-anchor="middle"');
  else {
    const reason=ruleDetail(r.checks[2],r);
    output+=line(960,510,960,710,C.wine,3)+text(960,750,reason,23,'sans',C.wine,'text-anchor="middle"');
  }
  output+=text(200,886,'SUBJECT 001',21,'mono',C.wine)+text(200,916,`${format(r[view.subjectRole].total)} pts`,17,'sans',C.muted)
    +text(1350,886,view.candidate.id,21,'mono',C.wine)+text(1350,916,`${format(r[view.candidate.role].total)} pts`,17,'sans',C.muted)
    +text(960,821,yes?'Matched under the system’s rules.':'Not matched under the system’s rules.',24,'sans',C.wine,'text-anchor="middle"')
    +text(960,859,`TOTAL GAP ${format(r.scoreGap)} · SOCIAL GAP ${format(r.socialGap)}`,18,'mono',C.muted,'text-anchor="middle"')
    +button(785,900,350,'Next round','reset',false,false)
    +text(960,995,'A rule-based outcome, not a measure of personal worth',17,'sans',C.muted,'text-anchor="middle"');
  return output;
}

function renderScene(view) {
  let output=frame(view.phase,view.candidate);
  output+=profiles(view.subjectRole,view.candidate,view.portrait,view.phase,view.elapsed);
  output+=view.phase==='evaluation'?evaluationView(view):view.phase==='check'?checkView(view):resultView(view);
  return output;
}

  function evaluate(male, female) {
    const profile = row => Object.fromEntries(ATTRIBUTE_KEYS.map((key, i) => [key, row[i]]));
    return evaluatePair(profile(male),profile(female));
  }
  function screen(result, phase, subjectRole) {
    const view = {subjectRole, candidate:defaultCandidate(subjectRole), result, phase, elapsed:2500};
    return `<svg class="scale-view" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" aria-hidden="true">
      <style>.scale-view .serif{font-family:Georgia,serif;font-weight:bold}.scale-view .sans{font-family:Arial,sans-serif}.scale-view .emph{font-family:Arial,sans-serif;font-weight:bold}.scale-view .mono{font-family:"Courier New",monospace}</style>
      ${renderScene(view)}
    </svg>`;
  }
  return {evaluate, screen, weights:[WEIGHTS.male, WEIGHTS.female]};
})();
