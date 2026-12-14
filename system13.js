// The installation uses integer slider positions. Keep totals in hundredths
// so the three threshold tests match matching-model.mjs at the boundaries.
const intimacyTrials = [
  ['Standard match', [45,70,50,35], [70,55,50,35]],
  ['Economic override', [90,5,60,20], [70,55,50,35]],
  ['Cross-capital exchange', [90,20,20,20], [35,55,85,70]],
  ['Unmatched', [0,0,0,0], [70,55,50,35]]
];
const intimacyWeights = [[40,25,20,15],[25,20,40,15]];
function readIntimacyPair(m,f) {
  const totals=[m,f].map((a,k)=>a.reduce((n,x,i)=>n+x*intimacyWeights[k][i],0));
  const dt=Math.abs(totals[0]-totals[1]), ds=Math.abs(m[1]-f[1]);
  const exchange=(a,b)=>a[0]>=85 && b[2]>=80 && b[3]>=65;
  const path=dt<=1000&&ds<=30?0:
    dt<=1000&&(m[1]<f[1]?m:f)[0]>=85?1:
    dt<=2000&&(exchange(m,f)||exchange(f,m))?2:3;
  return {totals,dt,ds,path};
}
const intimacyGestures = [
  'The heads turn inward and the hands meet. As the platform descends, the threads tighten.',
  'The heads turn away and the hands stay apart.'
];
function intimacySystems() {
  const media = 'assets/p1-final-system/';
  const diagrams = new Set(['blender-views', 'moving-parts', 'brace', 'grooves', 'wiring', 'matched', 'unmatched']);
  const photo = (name, alt, caption = '') => {
    const src = media + name + (diagrams.has(name) ? '.webp' : '.jpg');
    return `<figure class="case-figure sys-${name}"><img loading="lazy" decoding="async" src="${src}"${sizeFor(src)} alt="${alt}">${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
  };
  const start = (id, label, title, intro) => `<section id="intimacy-${id}" class="story-section case-chapter sys13">
    <header class="case-chapter-heading"><div><span class="case-section-label">${label}</span><h2>${title}</h2></div><p>${intro}</p></header>`;
  const external = (href, title) => `<a class="case-link" href="${href}" target="_blank" rel="noopener noreferrer">${title}</a>`;
  const codeReference = 'https://drive.google.com/file/d/13kbOHrBe23Ii47FUrFP7k6ad4upLHR_u/view?usp=drivesdk';
  const allScreens = 'https://drive.google.com/drive/folders/1q24hobGx06v3uVa8GtmZomTZX3pZ9-rd';
  const control = [
    ['Reading the sliders', 'Every 5 ms, the Arduino reads the four sliders on pins A0–A3. It smooths each signal and sends the browser a rating between 0 and 100.'],
    ['Taking a portrait', 'Once the visitor has moved all four sliders and held them still for five seconds, the camera captures a single face in frame. Only the ratings enter the calculation.'],
    ['Choosing a gesture', 'The browser sends the Uno a pose number. If the pair fails to match, pose 1 turns the heads away from each other. A match triggers pose 3.'],
    ['Pose 3', `<dl class="sys-timing">
      <div><dt>0–5 s</dt><dd>Four servos turn the heads towards each other.</dd></div>
      <div><dt>5–10 s</dt><dd>Two wrist servos bring the hands together.</dd></div>
      <div><dt>10–15 s</dt><dd>Two motors lower the platform while a third winds the thread tight.</dd></div>
    </dl>`],
    ['Waiting for a reply', 'The browser checks the command ID on the Uno’s reply. A late signal from the previous round cannot advance the screen.']
  ];
  const attributes = ['Economic capital', 'Social status', 'Physical capital', 'Relational compliance'];
  const symbols = ['E', 'S', 'P', 'R'];
  const formula = k => {
    const total = readIntimacyPair(...intimacyTrials[0].slice(1)).totals[k];
    const terms = intimacyWeights[k].map((w,i)=>`<span>${(w/100).toFixed(2)}<var>${symbols[i]}</var></span>`);
    return `<div><span>${k ? 'Female' : 'Male'} score</span>
      <div class="weight-equation">${terms.join(' + ')}</div>
      <span class="live-score">= <output data-total="${k}">${(total/100).toFixed(2)}</output></span></div>`;
  };
  const slider = (i, k) => {
    const value = intimacyTrials[0][k+1][i], weight = intimacyWeights[k][i];
    return `<label><span class="sys-value">${value}</span><input type="range" min="0" max="100" value="${value}" aria-label="${k ? 'Female' : 'Male'} profile, ${attributes[i]}"><span class="sys-contribution">${weight}% × ${value} = ${weight * value / 100}</span></label>`;
  };
  const threads = [
    ['Heads', '0.8 mm elastic cord', 'The cord stretches as the heads turn and recovers as they return to centre.', 'head', 'Elastic passing through the neck'],
    ['Hands', '1 mm nylon thread', 'The thread’s low stretch lets the spool pull the white glove into the groove.', 'hand', 'Nylon thread running through the hands']
  ];
  const workbench = [
    ['Testing the lift motors', 'Two motors drive the platform down the rails. I tested the drivers on the bench before fastening the platform to the frame.', [
      ['lift-drivers','Power supply and motor drivers connected on the bench'],
      ['lift-rail','The lower end of a lift rail inside the aluminium frame'],
      ['lift-bracket','Fastening the platform bracket to the rail']
    ]],
    ['Aligning the neck joint', 'I aligned the rotating base and the tilt servo before fitting the printed head onto the cross-shaped joint.', [
      ['neck-pivot','Tightening the pivot on the rotating base'],
      ['neck-servo','Securing the neck servo to its bracket'],
      ['neck-socket','Aligning the cross-shaped socket of the printed head with the neck joint']
    ]],
    ['Wiring the frame', 'The four sliders feed into the Arduino under the console. I ran the leads along the aluminium uprights, clear of the moving platform.', [
      ['wiring-board','Connecting the leads to the Arduino board'],
      ['wiring-panel','Slider connections behind the console'],
      ['wiring-frame','Cables running along an upright beside the moving parts']
    ]]
  ];
  const processStrip = ([heading,copy,images]) => `
    <div class="sys-plate sys-process">
      <div><h3>${heading}</h3><p>${copy}</p></div>
      <div class="sys-triple">${images.map(([key,alt])=>
        `<img loading="lazy" decoding="async" width="1080" height="1440" src="assets/p1-${key}.webp" alt="${alt}">`).join('')}</div>
    </div>`;
  return `
  ${start('form','02 Fabrication &amp; testing','How can a thread register pressure?','The heads need enough give to turn and return to centre. At the hands, the same red line needs to pull a visible indentation into a rigid form.')}
  <div class="sys-build">
    <div class="sys-plate">
      <div><h3>Mechanical design</h3><p>I modelled the installation in Blender to check its proportions. The front, side and top views let me position the heads and hands around the screen and check the clearance for the lift.</p></div>
      ${photo('blender-views','Front, side and top views of the Blender model. The installation measures 2018 mm high, 1300 mm wide and 1317 mm deep.')}
    </div>
    <div class="sys-plate">
      <div><h3>Moving parts</h3><p>The heads tilt and turn. A servo rotates each wrist. As the platform descends, a belt turns the spool and winds the red thread tight.</p></div>
      ${photo('moving-parts','Head mount, wrist servos, belt drive and lifting platform with arrows showing their range of motion.')}
    </div>
    <div class="sys-assembly">
      <div><h3>Frame assembly</h3><p>I aligned the lift rails, mounted the head and wrist servos and tightened the diagonal brace clamps.</p>
        <div class="sys-triple">${photo('frame','Assembled aluminium frame','Frame')}${photo('servo-mount','Servo mounted to the frame','Servo mount')}${photo('brace','Tightening a diagonal brace clamp','Brace clamp')}</div>
      </div>
      <div><h3>Motion testing</h3><p>The lift stalled midway under tension. I rerouted the threads and added slack so the platform could complete its descent.</p>
        <div class="sys-pair sys-motion-pair">${photo('raised','Platform at the top of its travel','Platform raised')}${photo('lowered','Platform after descending the rails','Platform lowered')}</div>
      </div>
    </div>
    <div class="sys-materials">
      <h3>Thread selection</h3><p>I stretched and released five red samples to compare their elasticity and visibility against the white forms.</p>
      <div class="sys-pair sys-material-pair">${threads.map(([part,material,reason,key,alt]) => `<div class="sys-thread-test"><h4>${material} for the ${part.toLowerCase()}</h4><div class="sys-triple">${photo(key+'-slack', material+' at rest','Slack')}${photo(key+'-tension', material+' during the tension test','Under tension')}${photo(key+'-fit',alt,'In use')}</div><p>${reason}</p></div>`).join('')}</div>
    </div>
    <div class="sys-plate sys-samples">
      <div><h3>Other threads I tested</h3><p>The finest nylon was hard to see against the glove. Thicker cord gathered at the joints, and the latex frayed where I cut it.</p></div>
      <div class="sys-triple">${photo('latex','Red latex sample','The ends of the 0.8 mm latex frayed.')}${photo('cord','Red nylon cord sample','The 1 mm nylon cord added bulk at the joints.')}${photo('thin','Fine red nylon sample','The 0.4 mm nylon was hard to see.')}</div>
    </div>
    <div class="sys-plate">
      <div><h3>Groove design for the printed hand</h3><p>A broad groove showed through the glove at rest. A <strong>fine groove</strong> stayed hidden until the thread pulled the white glove into it.</p></div>
      ${photo('grooves','Fine and broad grooves in a bare printed hand, under a glove and under thread tension.')}
    </div>
  </div></section>
  ${start('control','03 Hardware','Fifteen seconds of movement','For the first ten seconds of a match, the figures turn towards each other and take each other’s hands. I saved the pull for the last five seconds, when the red thread presses a crease into the white glove.')}
  <div class="sys-control">
    <div class="sys-apparatus">
      ${photo('wiring','The Arduino Uno Rev3 reads four sliders, controls six head and wrist servos and sends pulses to the lift and spool drivers. The sliders and servos use 5 V and the motors use 24 V. All share a common ground.','Arduino Uno Rev3, connected to the browser over USB at 9600 baud. Board photograph from Electronix Express.')}
      <div class="sys-bench-row">
        ${photo('bench','Arduino and two lift drivers under test on the workbench')}
        ${photo('joint','Checking the platform beside the wired motor drivers')}
        ${photo('lift','Lift rails with cables running to the motor drivers')}
      </div>
      <p class="sys-bench-note">The motor drivers on the bench and the platform during assembly.</p>
    </div>
    <div class="sys-score">
      <h3>Control sequence</h3>
      <ol class="sys-thread" role="list">
        ${control.map(([title,body])=>`<li><h4>${title}</h4>${body.startsWith('<dl') ? body : `<p>${body}</p>`}</li>`).join('')}
      </ol>
      <div class="sys-source-links">
        <a class="case-link" href="${PROJECTS.intimacy.source.download}" download aria-label="Download the web application and Arduino source code, ZIP, 14 MB">Source code <span>ZIP, 14 MB</span></a>
        ${external(codeReference,'Code reference')}
      </div>
    </div>
  </div>
  <div class="sys-workbench">${workbench.map(processStrip).join('')}</div>
  </section>
  ${start('rules','03 Matching rules','What counts as a match?','The installation compares a participant’s four ratings with a fictional candidate’s. The first rule the pair satisfies determines which gesture follows.')}
    <div class="sys-triple sys-input">${photo('approach','A participant stands in front of the installation','Frame one face in the camera.')}${photo('rate','A participant sets the physical sliders','Set the four ratings.')}${photo('wait','A participant waits for confirmation','Hold the settings for five seconds to confirm.')}</div>
    <div class="sys-rule-intro"><h3>Four dimensions of desirability</h3>
      <div><p>From my fieldwork, I translated income and assets into <strong>economic capital</strong>, education and occupation into <strong>social status</strong>, and appearance into <strong>physical capital</strong>.</p><p>I added <strong>relational compliance</strong> to test what happens when a system rewards deference to a partner. I based the weights on the gender norms I observed.</p></div></div>
    <div id="intimacy-trial" class="sys-simulator">
      <h3>Try the matching rules</h3>
      <p class="trial-intro">Visitors rate only themselves. Here you can adjust both profiles to see what happens when the same trait carries different weights. Each rating runs from 0 to 100.</p>
      <div class="score-formula" role="group" aria-label="Weighted scoring formulas">
        ${formula(0)}${formula(1)}
      </div>
      <div class="formula-key">${attributes.map((name,i)=>`<span><var>${symbols[i]}</var> ${name}</span>`).join('')}</div>
      <div class="sys-presets" role="group" aria-label="Example profiles">${intimacyTrials.map(([name],i)=>`<button type="button" data-trial="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
      <div class="sys-sim-layout">
        <div><div class="sys-matrix"><div class="sys-labels"><span>Male</span><span>Female</span></div>
          ${attributes.map((name,i)=>`<div class="sys-row">${slider(i,0)}<strong>${name}</strong>${slider(i,1)}</div>`).join('')}
          <div class="sys-totals"><span>50.75</span><strong>Weighted score</strong><span>53.75</span></div>
        </div>
        <p class="sys-note">At a rating of 50, appearance contributes <strong>10 points</strong> to the male score and <strong>20 points</strong> to the female score.</p></div>
        <div class="sys-answer">
          <div class="sys-state" aria-live="polite" aria-atomic="true"><h4>Standard match</h4><p>Score gap 3, status gap 15</p></div>
          <div class="sys-action">${photo('matched','Heads turned inward and hands joined')}${photo('unmatched','Heads turned outward and hands apart')}<p>${intimacyGestures[0]}</p></div>
        </div>
      </div>
      <div class="gap-definition"><span>Score gap <var>ΔT</var> = |male score − female score|</span><span>Status gap <var>ΔS</var> = |male status − female status|</span></div>
      <p>The system stops at the first rule that passes. If all three fail, the hands stay apart.</p>
      <ol class="sys-checks">
        <li data-test="Passed"><h4>Standard match</h4><div class="rule-math">ΔT ≤ 10 and ΔS ≤ 30</div><p>Both the scores and the status ratings fall within the allowed gaps.</p><small>Passed</small></li>
        <li><h4>Economic override</h4><div class="rule-math">ΔT ≤ 10 and E<sub>low</sub> ≥ 85</div><p>The lower-status profile can offset a large status gap with an economic rating of at least 85.</p><small>Skipped</small></li>
        <li><h4>Cross-capital exchange</h4><div class="rule-math">ΔT ≤ 20, E<sub>i</sub> ≥ 85, P<sub>j</sub> ≥ 80 and R<sub>j</sub> ≥ 65</div><p>The system compares one person’s economic rating with the other’s appearance and compliance. It tests both orders.</p><small>Skipped</small></li>
      </ol>
    </div>
    <div class="sys-ui">
      <div><h3>On the screen</h3><p>Each rating appears beside its weight. In the round shown here, the two profiles score 50.75 and 53.75. The screen announces a match as the figures begin to move.</p>
        ${external(allScreens,'All interface screens')}</div>
      <div class="sys-pair">
        ${photo('evaluation','Male and female profiles with weighted scores of 50.75 and 53.75','Evaluation')}
        ${photo('result','The same two portraits appear under the word Matched','Result')}
      </div>
    </div>
  </section>
  ${start('final','04 Experience &amp; reflection','What could participants read in the gesture?','The joined hands made a match easy to recognise. Mo and Wu raised different questions about the judgement behind it.')}
  <div class="sys-final-gallery">
    <div>${photo('installation','The installation after an unmatched result','Unmatched result with hands apart')}</div>
    <div>${photo('profile','Mo enters his ratings at the installation')}${photo('read','Mo steps back to read the result','Entering a profile and reading the result')}</div>
    <div>${photo('thread-eye','Red threads emerge from the eyes of a printed head')}${photo('guide-ring','Red threads pass through a guide ring below the hands','Thread path from eye to guide ring')}</div>
  </div>
  <section class="sys-feedback" aria-labelledby="response-heading">
    <h3 id="response-heading">Participant responses</h3>
    <div class="sys-voices">
      <article>
        <h4>Mo <span>Interpreting the gesture</span></h4>
        <div><img loading="lazy" decoding="async" src="${media}mo.png" width="444" height="707" alt=""><blockquote>“Seeing the installation move felt more powerful than seeing ‘success’ on a screen.”</blockquote></div>
        <p>Mo recognised the match as soon as the hands met and the red thread tightened. What he couldn’t tell was how much each of his four ratings had counted.</p>
      </article>
      <article>
        <h4>Wu <span>Judging compatibility</span></h4>
        <div><img loading="lazy" decoding="async" src="${media}wu.png" width="493" height="703" alt=""><blockquote>“It felt like confirming a version of myself, then handing it over for the system to judge.”</blockquote></div>
        <p>Wu paused at the fourth slider. She saw a difference between considering a partner’s wishes and letting them decide. The scale gave her one number for both.</p>
      </article>
    </div>
  </section>
  <section class="sys-next" aria-labelledby="development-heading">
    <h3 id="development-heading">Further development</h3>
    <div class="sys-pair">
      <div><h4>Make the deciding rule visible</h4><p>Mo could read the gesture before he could explain it. In the next version, I would highlight the rule that triggered the match at the moment the hands move.</p></div>
      <div><h4>Let participants rewrite a criterion</h4><p>Wu wanted to account for how a conversation felt. For a second round, I would invite participants to replace one criterion, then ask how the change affected their view of themselves and a potential partner.</p></div>
    </div>
  </section>
  </section>`;
}
function updateIntimacyTrial(root, index) {
  const profiles=[[],[]];
  root.querySelectorAll('.sys-row').forEach((row,i)=>{
    row.querySelectorAll('input').forEach((el,k)=>{
      if(index!==undefined)el.value=intimacyTrials[index][k+1][i];
      const v=Number(el.value), w=intimacyWeights[k][i];
      profiles[k].push(v);
      el.previousElementSibling.textContent=v;
      el.nextElementSibling.textContent=w+'% × '+v+' = '+w*v/100;
    });
  });
  root.querySelectorAll('[data-trial]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===index)));
  const {totals,dt,ds,path}=readIntimacyPair(...profiles);
  root.querySelectorAll('[data-total]').forEach((el,i)=>el.textContent=(totals[i]/100).toFixed(2));
  root.querySelectorAll('.sys-totals span').forEach((el,i)=>el.textContent=(totals[i]/100).toFixed(2));
  root.querySelector('.sys-state h4').textContent=intimacyTrials[path][0];
  root.querySelector('.sys-state p').textContent='Score gap '+dt/100+', status gap '+ds;
  root.querySelector('.sys-action').classList.toggle('is-unmatched',path===3);
  root.querySelector('.sys-action p').textContent=intimacyGestures[path === 3 ? 1 : 0];
  root.querySelectorAll('.sys-checks li').forEach((li,i)=>{
    li.dataset.test=i<path?'Failed':i===path?'Passed':'Skipped';
    li.querySelector('small').textContent=li.dataset.test;
  });
}
document.addEventListener('click',e=>{
  const preset=e.target.closest('.sys-simulator [data-trial]');
  if(preset)updateIntimacyTrial(preset.closest('.sys-simulator'),Number(preset.dataset.trial));
});
document.addEventListener('input',e=>{
  if(e.target.matches('.sys-simulator input[type="range"]'))updateIntimacyTrial(e.target.closest('.sys-simulator'));
});
