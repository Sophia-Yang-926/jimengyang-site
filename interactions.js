const CASE_DETAILS = Object.fromEntries(Object.entries(PROJECTS).map(([projectId, project]) => {
  const items = [];
  const seen = new Set();
  const add = (id, label, src, caption, alt = caption) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    items.push({ id, label, src, caption: caption || label, alt: alt || caption || label });
  };
  add('overview', 'Overview', project.cover, project.coverAlt);
  add('detail', projectId === 'intimacy' ? 'Hands and red threads' : projectId === 'not-mine' ? 'Physical props' : 'Painting on clay', project.secondary, project.secondaryCaption);
  (project.sections || []).forEach(section => {
    add(`section-${section.id}`, section.title, section.image, section.caption);
    // The authorship opening sequence has its own step-by-step explorer.
    if (projectId === 'authorship' && section.id === 'encounter') return;
    (section.images || []).forEach((item, index) => {
      add(`section-${section.id}-${index + 1}`, `${section.title} ${index + 1}`, item.src, item.caption, item.alt);
    });
  });
  return [projectId, items];
}));

window.CASE_DETAILS = CASE_DETAILS;

(() => {
  let previousCleanup = null;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function initRig(scope, listen) {
  const rig = scope.querySelector('.nm-pose-study');
  if (!rig) return;
  const stage = rig.querySelector('.nm-pose-study-stage');
  const reset = scope.querySelector('[data-reset-pose]');
  const bones = new Map();
  const joints = [...stage.querySelectorAll('[data-joint]')].map(dot => {
    const bone = stage.querySelector('[data-bone="' + dot.dataset.joint + '"]');
    const [x,y,example] = dot.dataset.pivot.split(' ').map(Number);
    const {e:u,f:v} = dot.transform.baseVal.getItem(0).matrix;
    const min = +dot.getAttribute('aria-valuemin'), max = +dot.getAttribute('aria-valuemax');
    const joint = {dot,bone,x,y,u,v,example,min,max,angle:0};
    bones.set(bone,joint);
    return joint;
  });
  // Apply the same rotations to artwork and handles. A hand follows its
  // elbow and shoulder, even when the two joints are adjusted separately.
  function draw() {
    for (const joint of joints) {
      const {dot,bone,angle,x,y,u,v} = joint;
      bone.setAttribute('transform','rotate(' + angle + ' ' + x + ' ' + y + ')');
      dot.setAttribute('aria-valuenow',angle);
      dot.setAttribute('aria-valuetext',angle + ' degrees');
      let px=u, py=v;
      for(let link=joint;link;link=bones.get(link.bone.parentNode)) {
        const r=link.angle*Math.PI/180, dx=px-link.x, dy=py-link.y;
        px=link.x+dx*Math.cos(r)-dy*Math.sin(r);
        py=link.y+dx*Math.sin(r)+dy*Math.cos(r);
      }
      dot.setAttribute('transform','translate(' + px + ' ' + py + ')');
    }
  }
  function turn(joint,value) {
    rig.classList.add('is-used');
    joint.angle=Math.max(joint.min,Math.min(joint.max,Math.round(value)));
    draw();
    reset.hidden=!joints.some(j=>j.angle);
  }
  listen(reset,'click',event=>{
    if(!event.detail) joints[0].dot.focus({preventScroll:true});
    for(const joint of joints) joint.angle=0;
    draw();
    reset.hidden=true;
  });
  let drag = null;
  listen(stage,'pointerdown',event=>{
    if(drag || event.button!==0 || !event.target.closest('[data-joint]')) return;
    event.preventDefault();
    const origin=new DOMPoint(event.clientX,event.clientY);
    const screen=p=>new DOMPoint().matrixTransform(p.dot.getScreenCTM());
    const distance=p=>Math.hypot(p.x-origin.x,p.y-origin.y);
    // Hit targets extend past the visible ink, so resolve overlaps by distance.
    const nearest=joints.map(j=>({j,point:screen(j)})).sort((a,b)=>distance(a.point)-distance(b.point))[0];
    const {j,point}=nearest;
    const pivot=new DOMPoint(j.x,j.y).matrixTransform(j.bone.getScreenCTM());
    drag={id:event.pointerId,j,origin,start:j.angle,dx:point.x-pivot.x,dy:point.y-pivot.y,moved:false};
    stage.setPointerCapture(event.pointerId);
    j.dot.classList.add('is-posing');
  });
  listen(stage,'pointermove',event=>{
    if(drag?.id!==event.pointerId) return;
    const {origin,dx,dy,j,start}=drag;
    const mx=event.clientX-origin.x,my=event.clientY-origin.y;
    if(!drag.moved && Math.hypot(mx,my)<3) return;
    drag.moved=true;
    const x=dx+mx,y=dy+my;
    if(Math.hypot(x,y)<3) return;
    turn(j,start+Math.atan2(dx*y-dy*x,dx*x+dy*y)*180/Math.PI);
  });
  const finish=event=>{
    if(drag?.id!==event.pointerId) return;
    const {j,moved}=drag;
    if(!moved && event.type==='pointerup') turn(j,j.angle?0:j.example);
    j.dot.classList.remove('is-posing');
    drag=null;
  };
  for(const type of ['pointerup','pointercancel','lostpointercapture']) listen(stage,type,finish);
  listen(stage,'keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey) return;
    const j=joints.find(joint=>joint.dot===event.target);
    if(!j)return;
    const n=event.shiftKey?1:5;
    const values={ArrowLeft:j.angle-n,ArrowRight:j.angle+n,ArrowUp:j.angle+n,ArrowDown:j.angle-n,
      Home:j.min,End:j.max,Escape:0,Enter:j.angle?0:j.example,' ':j.angle?0:j.example};
    if(!Object.hasOwn(values,event.key))return;
    event.preventDefault();
    turn(j,values[event.key]);
  });

}

function initPassenger(root,listen,onChange) {
  const stage = root.querySelector('.nm-passenger svg');
  if (!stage) return;
  const nodes = key => [0,1,2,3].map(i=>stage.querySelector('[data-'+key+'="'+i+'"]'));
  const arm=nodes('arm'), rest=nodes('rest'), knobs=nodes('control');
  const brows=stage.querySelectorAll('[data-brow]'), lip=stage.querySelector('[data-lip]');
  const palm=stage.querySelector('[data-palm]');
  const line=stage.querySelector('.nm-arm-line');
  // Position and rotation keys from the two arm controllers in the subway composition.
  // The upper arm, forearm and hand all use the same shoulder null as their parent.
  const keys = [[[[[100,1239.0,643.25],[115,1244.25,649.75],[123,1243.5,648.25],[150,1243.5,648.25]],[[100,9.0],[115,-86.0],[123,-49.0],[130,-80.0],[137,-43.0],[144,-80.0],[148,-53.0],[150,-80.0]]],[[[100,-2.393814,-8.920578],[150,-2.393814,-8.920578]],[[100,0.0],[150,0.0]]],[[[100,20.290476,77.885025],[115,10.367492,66.197623],[137,11.270313,68.49176],[148,10.12876,69.437889],[150,11.30636,67.802024]],[[100,90.0],[115,-34.0],[137,-27.4],[148,-29.292308],[150,-23.0]]],[[[100,-29.560887,73.765325],[102,-28.514357,86.343428],[104,-26.023322,98.055255],[109,-2.690212,117.12239],[115,36.649647,105.557658],[137,31.141661,110.999854],[143,29.409783,123.786989],[147,29.028752,122.77649],[150,24.447684,125.222903]],[[100,90.0],[115,-31.0],[137,-30.514286],[143,-101.067133],[147,-94.067133],[150,-101.067133]]]],[[[[100,1144.0,645.75],[150,1144.0,645.75]],[[100,-22.0],[125,0.0],[150,1.0]]],[[[100,9.05249,-2.854584],[150,9.05249,-2.854584]],[[100,10.0],[150,7.0]]],[[[100,-48.57407,55.442588],[125,-54.548272,58.129108],[150,-53.846653,61.876378]],[[100,-17.0],[125,-78.5],[150,-87.0]]],[[[100,-65.284466,106.301165],[113,-40.368899,105.796806],[125,-17.673356,96.471299],[150,-13.249745,94.521723]],[[100,-33.0],[125,-81.0],[150,-95.0]]]]];
  const angles=[0,0,0,0], pivots=[], tips=[], joints=[];
  const limits=[[-113,30],[-45,45],[-125,150],[-180,180]];
  let drag=null, frame=100, selected=0;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function sample(values,t) {
    const i=values.findIndex(k=>k[0]>=t);
    if(i<=0) return values[i<0?values.length-1:0].slice(1);
    const a=values[i-1], b=values[i], u=(t-a[0])/(b[0]-a[0]);
    return b.slice(1).map((v,j)=>a[j+1]+(v-a[j+1])*u);
  }
  function turn([x,y],[u,v],degrees) {
    const a=degrees*Math.PI/180, c=Math.cos(a), s=Math.sin(a);
    return [u+(x-u)*c-(y-v)*s,v+(x-u)*s+(y-v)*c];
  }
  function place(el,p,a) {
    el.setAttribute('transform','translate('+p.join(' ')+') rotate('+a+')');
  }
  function select(i) {
    selected=Number(i);
    knobs.forEach((k,j)=>k.classList.toggle('is-selected',j===selected));
  }
  function draw() {
    const toWorld=p=>turn(p,[0,0],angles[0]).map((v,j)=>v+joints[0][j]);
    const [x,y]=joints[3];
    const finger=turn([x-1,y+42],joints[3],angles[3]);
    arm.forEach((node,i)=>{
      place(node,joints[i],angles[i]);
      pivots[i]=i?toWorld(joints[i]):joints[0];
      tips[i]=i===0?joints[0]:toWorld(i===3?finger:joints[i+1]);
      place(knobs[i],tips[i],0);
      knobs[i].setAttribute('aria-valuenow',Math.round(angles[i]*100)/100);
    });
    line.setAttribute('points',tips.map(p=>p.join(',')).join(' '));
  }
  function setFrame(t) {
    frame=clamp(Number(t),100,150);
    for(let i=0;i<4;i++) {
      const [[xy,r],[otherXY,otherR]]=[keys[0][i],keys[1][i]];
      joints[i]=sample(xy,frame);
      angles[i]=sample(r,frame)[0];
      const restXY=sample(otherXY,frame);
      const restR=sample(otherR,frame)[0];
      if (!i) place(palm,restXY,restR);
      place(rest[i],restXY,restR);
    }
    brows[0].setAttribute('transform',frame>=101?'translate(4 3) rotate(15 218 241)':'translate(0 0)');
    brows[1].setAttribute('transform',frame>=101?'translate(-4 6) rotate(-15 334 239)':'translate(0 0)');
    lip.setAttribute('opacity',frame>=101?0:1);
    draw();
  }
  function rotate(i,target) {
    const value=clamp(target,...limits[i]);
    const delta=value-angles[i];
    // Carry the downstream artwork with a manual edit so the limb stays connected.
    if(i>0) for (let j=i+1;j<4;j++) {
      joints[j]=turn(joints[j],joints[i],delta);
      angles[j]=((angles[j]+delta+540)%360)-180;
    }
    angles[i]=value;
    draw();
    select(i);
    onChange(i);
  }
  const point=e=>{
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(stage.getScreenCTM().inverse());
    return [p.x,p.y];
  };
  const distance=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  listen(stage,'pointerdown',e=>{
    if(drag || e.button!==0 || !e.target.closest('[data-control]')) return;
    e.preventDefault();
    const origin=point(e);
    const distances=tips.map(t=>distance(t,origin));
    const i=distances.indexOf(Math.min(...distances));
    drag={i,origin,id:e.pointerId,pivot:pivots[i],tip:tips[i],start:angles[i]};
    stage.setPointerCapture(e.pointerId);
    knobs[i].classList.add('is-posing');
    select(i);
    onChange(i);
  });
  listen(stage,'pointermove',e=>{
    if(!drag || e.pointerId!==drag.id) return;
    const {i,start,origin,tip,pivot}=drag;
    const [x,y]=point(e), dx=x-origin[0],dy=y-origin[1];
    const u=tip[0]-pivot[0],v=tip[1]-pivot[1];
    // The shoulder null stays fixed, so horizontal dragging rotates the whole arm.
    const delta=i===0?dx*.6:Math.atan2(u*dy-v*dx,u*(u+dx)+v*(v+dy))*180/Math.PI;
    rotate(i,start+delta);
  });
  function release(e) {
    if(!drag || e.pointerId!==drag.id) return;
    knobs[drag.i].classList.remove('is-posing');
    drag=null;
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture']) listen(stage,name,release);
  knobs.forEach((k,i)=>{
    k.setAttribute('aria-valuemin',limits[i][0]);
    k.setAttribute('aria-valuemax',limits[i][1]);
    listen(k,'keydown',e=>{
      const d=e.shiftKey?10:2;
      const value={ArrowRight:d,ArrowUp:d,ArrowLeft:-d,ArrowDown:-d}[e.key];
      if(value) rotate(i,angles[i]+value);
      else if(e.key==='Home') rotate(i,limits[i][0]);
      else if(e.key==='End') rotate(i,limits[i][1]);
      else if(e.key==='Enter'||e.key===' ') {setFrame(frame);select(i);onChange(i);}
      else return;
      e.preventDefault();
    });
  });
  setFrame(frame);
  select(selected);
  return {setFrame,select,angles};
}

  function initTimeline(scope, listen, cleanups) {
    const root=scope.querySelector('[data-motion]');
    if (!root) return;
    // Rotation keys in Sophia's After Effects composition, frames 100 through 150.
    const lanes=[
      ['Shoulder null', [100,115,123,130,137,144,148,150], 'The shoulder control moves all three arm layers together.'],
      ['Upper arm', [100,150], 'I kept this layer at 0°. It follows the shoulder control throughout the gesture.'],
      ['Forearm', [100,115,137,148,150], 'The forearm pivots at the elbow, extending her reach.'],
      ['Hand', [100,115,137,143,147,150], 'The hand turns at the wrist to show the open palm.']
    ];
    const notes=[
      ['Her hand rests against her chest. The shoulder sets the starting angle for the entire arm.',
       'The shoulder leads the first sweep of the arm.',
       'The arm draws back. The forearm and hand follow the shoulder together.',
       'A second lift brings the arm forward again.',
       'The shoulder draws back before the last lift. Her palm is still turned down.',
       'The shoulder lifts the arm as the palm turns outward.',
       'I brought the arm back slightly before the final pose.',
       'The last lift holds her arm out in front of her.'],
      [lanes[1][2],lanes[1][2]],
      ['Her bent elbow keeps the hand close to her chest.',
       'The elbow opens as the shoulder lifts the arm.',
       'The forearm is almost at its final angle. The wrist has room to turn.',
       'A small bend at the elbow follows the movement of the shoulder.',
       'The forearm has turned just 4° since frame 137. Most of the change is in her hand.'],
      ['Her hand folds inward against her chest.',
       'The wrist follows the forearm as the arm extends.',
       'Her palm still faces down. This is where the final turn begins.',
       'A 71° turn at the wrist brings the palm out toward the man.',
       'I let the hand turn back by 7° before it settles.',
       'Her open palm faces outward. She holds the gesture of refusal.']
    ];
    const $=q=>root.querySelector(q);
    const player=$('.nm-playback'), frameText=$('.nm-number'), range=$('.nm-strip input');
    const rows=$('.nm-rows'), detail=$('.nm-inspect-key'), editor=$('.nm-editor');
    rows.innerHTML=lanes.map(([label,keys],t)=>`<div class="nm-lane" data-track="${t}">
      <button type="button" class="nm-lane-name" aria-pressed="false">${label}</button>
      <div class="nm-track">
        ${keys.map((k,j)=>`<button type="button" data-key="${k}" aria-label="${label}, frame ${k}" style="left:${(k-100)*2}%;--key-size:${Math.min(k-(keys[j-1]??0),(keys[j+1]??300)-k)*2}%"></button>`).join('')}
      </div></div>`).join('');
    const rowEls=[...rows.children], keyEls=[...rows.querySelectorAll('[data-key]')];
    let frame=100, selected=0, preview=null, playing=false, manual=false, tick=0, scrub=null;
    const rig=initPassenger(root,listen,i=>{
      stop();
      selected=i;
      manual=true;
      preview=null;
      render(frame,i,true);
    });
    const angleText=a=> (Math.abs(a)<.05?'0':(+a.toFixed(1)).toString().replace('-','−'))+'°';
    function render(f,t,free=false){
      if(!free)rig.setFrame(f);
      rig.select(t);
      editor.style.setProperty('--pct',2*(f-100)+'%');
      range.value=f;
      frameText.textContent=free?'Free pose':'Frame '+f;
      rowEls.forEach((row,index)=>{
        row.classList.toggle('is-current',t===index);
        row.firstElementChild.setAttribute('aria-pressed',String(t===index));
      });
      keyEls.forEach(b=>b.classList.toggle('is-set',!free&&+b.dataset.key===f));
      const [name,keys,description]=lanes[t], k=keys.indexOf(f);
      detail.querySelector('strong').textContent=name;
      detail.querySelector('span').textContent=angleText(rig.angles[t]);
      const note=free||k<0||playing?description:notes[t][k];
      if(detail.lastElementChild.textContent!==note)detail.lastElementChild.textContent=note;
    }
    function transport(state){
      playing=state;
      player.querySelector('span').textContent=state?'Pause':'Play';
      player.querySelector('path').setAttribute('d',state?'M2 1h4v14H2zM10 1h4v14h-4z':'M3 1L15 8 3 15Z');
    }
    function stop(){
      cancelAnimationFrame(tick);
      tick=0;
      if(playing)transport(false);
    }
    function seek(n,t=selected){
      stop();
      manual=false;
      preview=null;
      selected=t;
      frame=clamp(Math.round(n),100,150);
      render(frame,selected);
    }
    function play(){
      if(playing){stop();render(frame,selected);return}
      if(frame===150||manual)frame=100;
      manual=false;preview=null;
      transport(true);
      const from=frame, start=performance.now();
      render(frame,selected);
      const draw=now=>{
        if(!playing)return;
        const f=Math.min(150,from+Math.floor(Math.max(0,now-start)/40));
        if(f!==frame){
          frame=f;
          if(frame===150){stop();selected=3}
          render(frame,selected);
        }
        if(playing)tick=requestAnimationFrame(draw);
      };
      tick=requestAnimationFrame(draw);
    }
    listen(player,'click',play);
    root.querySelectorAll('[data-step]').forEach(button=>{
      listen(button,'click',()=>{
        const keys=lanes[selected][1];
        const forward=button.dataset.step==='1';
        const key=forward ? keys.find(n=>n>frame) : keys.slice().reverse().find(n=>n<frame);
        seek(key ?? (forward ? keys[0] : keys[keys.length-1]));
      });
    });
    listen(range,'input',()=>seek(+range.value));
    const trackOf=el=>+el.closest('[data-track]').dataset.track;
    const focusKey=b=>{
      if(playing||scrub||manual||preview===b)return;
      preview=b;render(+b.dataset.key,trackOf(b));
    };
    const restore=b=>{
      if(preview!==b)return;
      preview=null;
      render(frame,selected,manual);
    };
    keyEls.forEach(b=>{
      listen(b,'pointerenter',ev=>{if(ev.pointerType==='mouse')focusKey(b)});
      listen(b,'pointerleave',()=>restore(b));
      listen(b,'focus',()=>{if(b.matches(':focus-visible'))focusKey(b)});
      listen(b,'blur',()=>restore(b));
      listen(b,'click',()=>seek(+b.dataset.key,trackOf(b)));
      listen(b,'keydown',ev=>{
        const n={ArrowRight:b.nextElementSibling,ArrowLeft:b.previousElementSibling,Home:b.parentNode.firstElementChild,End:b.parentNode.lastElementChild}[ev.key];
        if(!n)return;
        ev.preventDefault();n.focus({preventScroll:true});seek(+n.dataset.key,trackOf(n));
      });
    });
    rowEls.forEach((row,t)=>{
      listen(row.firstElementChild,'click',()=>{
        selected=t;
        preview=null;
        render(frame,t,manual);
      });
      const rail=row.lastElementChild;
      const scrubTo=ev=>{
        const rect=rail.getBoundingClientRect();
        seek(100+50*(ev.clientX-rect.left)/rect.width,t);
      };
      listen(rail,'pointerdown',ev=>{
        if(!ev.isPrimary||ev.button!==0||ev.target.closest('button'))return;
        scrub=ev.pointerId;rail.setPointerCapture(scrub);scrubTo(ev);
      });
      listen(rail,'pointermove',ev=>{if(scrub===ev.pointerId)scrubTo(ev)});
      for(const event of ['pointerup','pointercancel','lostpointercapture'])
        listen(rail,event,ev=>{if(scrub===ev.pointerId)scrub=null});
    });
    listen(document,'visibilitychange',()=>{if(document.hidden)stop()});
    cleanups.push(stop);
    render(frame,selected);
  }



  function initPlacementComparison(scope, listen, cleanups) {
    const comparison = scope.querySelector('[data-comparison]');
    if (!comparison) return;
    const play = comparison.querySelector('[data-compare]');
    const announcement = comparison.querySelector('[role="status"]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const examples = [...comparison.querySelectorAll('[data-hold-ms]')].map(example=>{
      const status = example.querySelector('[data-clip-status]');
      return {example,limit:Number(example.dataset.holdMs),status,result:status.textContent,
        time:example.querySelector('[data-on-target]'),mouth:example.querySelector('.nm-demo-mouth')};
    });
    let frame = null;
    const finish = () => {
      cancelAnimationFrame(frame);
      frame = null;
      comparison.classList.remove('is-playing');
      play.textContent = 'Replay in slow motion';
      for (const {example,status,result,limit,time,mouth} of examples) {
        example.style.removeProperty('--fill');
        example.classList.remove('is-checking');
        status.textContent = result;
        time.textContent = (limit/1000)+' s';
        mouth.style.removeProperty('transform');
      }
      announcement.textContent = 'The mouth moved away at 0.4 seconds, so the scene waited. After a steady 0.8 seconds the woman spoke.';
    };
    listen(play,'click',()=>{
      if (frame!==null) { finish(); return; }
      comparison.classList.add('is-playing');
      play.textContent = 'Show results';
      announcement.textContent = 'Comparing two placements of the paper mouth at quarter speed.';
      const start = performance.now();
      const tick = () => {
        // The approach happens before the first reading. Only time over
        // the passenger contributes to the 800 ms check.
        const t = (performance.now()-start-850)/4;
        if (t>=800) { finish(); return; }
        for (const {example,limit,time,mouth,status,result} of examples) {
          const elapsed = Math.max(0,Math.min(t,limit));
          const reading = (Math.floor(elapsed/100)/10).toFixed(1)+' s';
          if (time.textContent!==reading) time.textContent=reading;
          const message = t<0 ? 'Moving…' : t<limit ? 'Checking…' : result;
          if (status.textContent!==message) status.textContent = message;
          example.classList.toggle('is-checking',t<limit);
          example.style.setProperty('--fill',(reduced.matches ? Math.floor(elapsed/100)*100 : elapsed)/800);
          if (!reduced.matches) {
            const approach = Math.min(1,Math.max(0,-t/150));
            const exit = Math.min(1,Math.max(0,(t-limit)/155));
            const x = (exit-approach)*180;
            mouth.style.transform = `translate(${x}%,${-x*.28}%) rotate(${x*.08}deg)`;
          }
        }
        frame = requestAnimationFrame(tick);
      };
      tick();
      if (comparison.getBoundingClientRect().bottom>innerHeight)
        comparison.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
    });
    cleanups.push(()=>cancelAnimationFrame(frame));
  }
  function initTimingTest(scope, listen) {
    const demo = scope.querySelector('[data-hold-test]');
    if (!demo) return;
    const range = demo.querySelector('input[type="range"]');
    const duration = demo.querySelector('[data-duration]');
    const verdict = demo.querySelector('[data-verdict]');
    const note = demo.querySelector('[data-timing-note]');
    const dots = [...demo.querySelectorAll('[data-reading]')];
    const interval = Number(range.step);
    const changes = [...demo.querySelectorAll('[data-change]')];
    const frames = [...scope.querySelectorAll('.nm-dataset [data-model]')];
    const props = [...demo.querySelectorAll('[data-rule]')];
    // Reduced to a 1.2 s observation window after the prop was at rest.
    // A hollow dot is uncertain. A definite off-target reading clears the
    // window. Only the X model requires a fresh vote when targets change.
    function paint() {
      const current = changes.findIndex(el=>!el.closest('[hidden]'));
      const change = changes[current].checked;
      const elapsed = range.valueAsNumber;
      const end = elapsed / interval;
      const ms = elapsed.toLocaleString('en-US')+' ms';
      duration.textContent = ms;
      range.setAttribute('aria-valuetext',ms);
      demo.style.setProperty('--held',elapsed / Number(range.max) * 100 + '%');
      let first=-1, hits=0, fired=-1, reset=-1;
      dots.forEach((dot,i)=>{
        const at = i*interval;
        const clear = change && (current===0 || current===2) && at===400;
        const hit = dot.getAttribute('aria-pressed')==='true';
        dot.disabled = i>end || clear;
        dot.classList.toggle('is-clear',clear && i<=end);
        dot.setAttribute('aria-label',(clear?'Off target':'Match')+' at '+at+' milliseconds');
        dot.classList.toggle('is-past',fired!==-1);
        if (i>end || fired!==-1) return;
        const switchTarget = change && current===3 && at>=400 && first>=0 && first*interval<400 && hit;
        if (clear || switchTarget) {
          first=-1;
          hits=0;
          reset=i;
        }
        if (clear || !hit) return;
        if (first<0) first=i;
        hits++;
        if ((i-first)*interval >= 800 && hits >= 3 && hits/(i-first+1) >= .75) fired=i;
      });
      if (reset>=0) dots.slice(0,reset).forEach(el=>el.classList.add('is-past'));
      const count = first<0 ? 0 : (fired<0?end:fired)-first+1;
      const span = (end-first)*interval;
      const result = fired>=0 ? 'Triggers once at '+(fired*interval).toLocaleString('en-US')+' ms'
        : first<0 ? (reset>=0?'Count cleared':'Waiting for the first match')
        : span<800 ? (reset>=0?'Restarted · ':'Waiting · ')+(800-span)+' ms to go'
        : hits/count<.75 ? 'Below 75% agreement'
        : 'Waiting for the next match';
      verdict.textContent = count ? result+' · '+hits+' of '+count+' matched' : result;
      note.textContent = change && elapsed>=400 ? [
        'The hand blocked the doorway, so the timer restarted.',
        'Both placements give the woman a voice. The timer keeps running.',
        'The tilted figure moved off target, so the timer restarted.',
        'Only matches for the X count toward the new choice.'
      ][current] : '';
      demo.classList.toggle('is-confirmed',fired>=0);
    }
    // Keep the training example and its timing test on the same prop. The
    // regular switch handler sets aria-pressed before these listeners run.
    const sync = (from,to) => {
      const select = () => {
        const selected = from.findIndex(el=>el.getAttribute('aria-pressed')==='true');
        if (selected>=0 && to[selected].getAttribute('aria-pressed')!=='true') {
          to[selected].click();
          return;
        }
        paint();
      };
      const group = from[0].closest('[data-nm-switch]');
      listen(group,'click',select);
      listen(group,'keydown',ev=>{if(ev.defaultPrevented) select()});
    };
    sync(frames,props);
    sync(props,frames);
    listen(range,'input',paint);
    changes.forEach(input=>listen(input,'change',()=>{
      if (input.checked && range.valueAsNumber<400) range.value=800;
      paint();
    }));
    dots.forEach(dot=>listen(dot,'click',()=>{
      dot.setAttribute('aria-pressed',String(dot.getAttribute('aria-pressed')!=='true'));
      paint();
    }));
    paint();
  }


  function initSubway(scope, listen, cleanups) {
    const subway = scope.querySelector('[data-subway]');
    if (!subway) return;
    const find = selector => subway.querySelector(selector);
    const stage = find('.nm-stage');
    const token = find('[data-token]');
    const again = find('[data-again]');
    const skip = find('[data-skip]');
    const waiting = find('.nm-wait');
    const countdown = find('[data-count]');
    const hint = find('[data-hint]');
    const cue = hint.textContent;
    const status = find('.nm-announcement');
    const score = find('[data-score]');
    const branches = [...subway.querySelectorAll('[data-branch]')];
    const steps = [...subway.querySelectorAll('.nm-progress i')];
    const targets = [...stage.querySelectorAll('.nm-woman,.nm-man')];
    let timer = null, drag = null, ignoreClick = false;

    // Match the actual illustrated controls after a reveal, resize or font change.
    // The same path follows the horizontal map and the stacked phone layout.
    const map = find('.nm-map');
    const fork = find('[data-fork]');
    const loop = find('[data-loop]');
    const actions = branches.map(row=>row.querySelector('.nm-choose'));
    const stacked = matchMedia('(max-width:730px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mapScroll = (node,block) => node.scrollIntoView({block,behavior:reduced.matches?'instant':'smooth'});
    function drawRoutes() {
      const origin = map.getBoundingClientRect();
      if (!origin.width) return;
      const rect = el => {
        const r = el.getBoundingClientRect();
        return {x:r.left-origin.left, y:r.top-origin.top, mid:r.top-origin.top+r.height/2,
          bottom:r.bottom-origin.top, width:r.width};
      };
      const choices = actions.map(rect);
      const start = rect(stage);
      const left = choices[0].x;
      const x = stacked.matches ? left*.32 : (left+start.width)/2;
      const arrow = (end,y) => `M${end-4.6} ${y-4.4}l4.6 4.4-4.6 4.4`;
      let path = stacked.matches ? `M${x} ${rect(hint).bottom+9}` :
        `M${start.width} ${start.mid}H${x} M${x} ${choices[0].mid}`;
      path += `V${choices.at(-1).mid}`;
      for (const {mid} of choices) path += `M${x} ${mid}H${left-5} `+arrow(left-5,mid);
      fork.setAttribute('d',path);
      if (find('.nm-return').hidden) {
        loop.removeAttribute('d');
        return;
      }
      const film = rect(branches[3].querySelector('.nm-film-frame'));
      const edge = stacked.matches ? -10 : -16;
      const tip = start.x - 2;
      const from = stacked.matches ? `M${film.x} ${film.mid}H${x}` :
        `M${film.x+film.width/2} ${film.bottom}`;
      loop.setAttribute('d',from+`V${origin.height-1}H${edge}V${start.mid}H${tip} `);
      fork.setAttribute('d',path+arrow(tip,start.mid));
    }
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(drawRoutes);
      [stage,map,...actions,...branches].forEach(el=>observer.observe(el));
      cleanups.push(()=>observer.disconnect());
    } else listen(window,'resize',drawRoutes);
    drawRoutes();

    const waitLabel = actions[3].querySelector('strong');
    const waitText = waitLabel.textContent;
    const units = find('[data-units]');
    const play = find('[data-play]');
    const minuteHand = find('.alarm-minute');
    const hourHand = find('.alarm-hour');
    const countdownMs = 7000;

    const stopWaiting = () => {
      if (timer !== null) cancelAnimationFrame(timer);
      timer = null;
      waiting.hidden = true;
      branches[3].classList.remove('is-waiting');
      minuteHand.style.removeProperty('transform');
      hourHand.style.removeProperty('transform');
      play.textContent = branches[3].classList.contains('is-found') ? 'Replay' : 'Play';
      waitLabel.textContent = branches[3].classList.contains('is-open') ? 'Time runs out' : waitText;
    };
    const updateProgress = () => {
      const total = steps.filter(s=>s.classList.contains('is-found')).length;
      score.textContent = total+' of 4 paths explored';
      again.hidden = !total && timer===null;
      find('.nm-difference').hidden = total === 0;
      find('.nm-return').hidden = !branches[3].classList.contains('is-open');
      drawRoutes();
    };
    const setOpen = (index,open) => {
      const row = branches[index];
      row.classList.toggle('is-open',open);
      row.querySelector('[data-result]').hidden = !open;
      row.querySelector('[data-caption]').hidden = !open;
      row.querySelector('.nm-choose').setAttribute('aria-expanded',String(open));
      if (index===3) {
        waitLabel.textContent=open?'Time runs out':waitText;
        play.textContent=open?'Replay':'Play';
      }
      if (open) {
        steps[index].classList.add('is-found');
        row.classList.add('is-found');
      }
    };
    function reveal(index,fromStage=false) {
      const returnFocus = document.activeElement===skip;
      stopWaiting();
      hint.textContent = cue;
      const row = branches[index];
      const open = fromStage || !row.classList.contains('is-open');
      setOpen(index,open);
      updateProgress();
      status.textContent = open ? row.querySelector('.nm-ending').innerText + '. ' + score.textContent : 'Path closed.';
      if (returnFocus) row.querySelector('.nm-choose').focus({preventScroll:true});
      const bounds = row.getBoundingClientRect();
      const nav=scope.querySelector('.nm-jump')?.offsetHeight || scope.querySelector('.case-navigation')?.offsetHeight || 0;
      // A delayed result must not pull a reader back from another chapter.
      if (open && (fromStage || (bounds.top < innerHeight && bounds.bottom > nav)) &&
          (bounds.bottom > innerHeight || bounds.top < nav)) mapScroll(row,'nearest');
    }
    const startWait = () => {
      if (timer!==null) {
        stopWaiting();
        updateProgress();
        status.textContent = 'Countdown cancelled.';
        return;
      }
      setOpen(3,false);
      waiting.hidden = false;
      branches[3].classList.add('is-waiting');
      status.textContent = 'Seven seconds. Choose another action to interrupt the countdown.';
      countdown.textContent = '7';
      units.textContent = 'seconds';
      play.textContent = 'Stop';
      waitLabel.textContent = 'Counting down';
      // The original p5.js clock turns its minute hand twice in seven seconds.
      // Both hands and the numerical countdown follow the same elapsed time.
      const start = performance.now();
      const tick = () => {
        const elapsed = performance.now() - start;
        if (elapsed >= countdownMs) { reveal(3); return; }
        if (!reduced.matches) {
          const angle = 720 * elapsed / countdownMs;
          minuteHand.style.transform = `rotate(${angle}deg)`;
          hourHand.style.transform = `rotate(${angle/12}deg)`;
        }
        const left = Math.ceil((countdownMs-elapsed)/1000);
        if (countdown.textContent!==String(left)) {
          countdown.textContent = left;
          units.textContent = left===1?'second':'seconds';
        }
        timer = requestAnimationFrame(tick);
      };
      tick();
      updateProgress();
      if (branches[3].getBoundingClientRect().bottom>innerHeight) mapScroll(branches[3],'nearest');
    };
    listen(subway,'click',ev=>{
      const button = ev.target.closest('[data-path]');
      if (!button) return;
      if (stage.contains(button) && ignoreClick && ev.detail) {ignoreClick=false;return;}
      const index = Number(button.dataset.path);
      if (index===3) startWait();
      else reveal(index,stage.contains(button));
    });
    listen(again,'click',()=>{
      stopWaiting();
      steps.forEach((step,i)=>{
        setOpen(i,false);
        step.classList.remove('is-found');
        branches[i].classList.remove('is-found');
      });
      updateProgress();
      hint.textContent = cue;
      status.textContent = 'Back at the start. All four paths are closed.';
      token.focus({preventScroll:true});
      mapScroll(stage,'nearest');
    });
    listen(skip,'click',()=>reveal(3));
    listen(find('[data-return]'),'click',()=>{
      token.focus({preventScroll:true});
      mapScroll(stage,'center');
      hint.textContent = 'Try another path. Your discoveries stay on the map.';
      status.textContent = hint.textContent;
    });

    // A tap is enough. Dragging also lets players try the three physical
    // gestures in the illustration without a camera or a printed kit.
    const moves = [token,find('.nm-phone'),find('.nm-doors')];
    const modes = ['carrying','lifting','sliding'];
    const inside = (ev,element) => {
      const r=element.getBoundingClientRect();
      return ev.clientX>=r.left && ev.clientX<=r.right && ev.clientY>=r.top && ev.clientY<=r.bottom;
    };
    const endDrag = ev => {
      if (drag?.id!==ev.pointerId) return;
      const {index,button,moved,valid} = drag;
      drag=null;
      button.style.removeProperty('transform');
      stage.style.removeProperty('--slide');
      stage.classList.remove(modes[index]);
      targets.forEach(el=>el.classList.remove('ready'));
      if (!moved || ev.type!=='pointerup') return;
      if (valid) reveal(index,true);
      else {
        hint.textContent=[
          'Place the mouth on the woman or the man beside her.',
          'Lift the phone away from the rider’s hand.',
          'Slide either door to the side.'
        ][index];
        status.textContent=hint.textContent;
      }
    };
    // Mobile browsers may retarget a nearby tap on a passenger to a prop
    // at pointerdown or at click. Check the initial position in both cases.
    listen(stage,'pointerdown',ev=>{
      const prop = ev.target.closest('.nm-hot');
      ignoreClick = !prop || !inside(ev,prop);
    },{capture:true});
    moves.forEach((button,index)=>{
      listen(button,'pointerdown',ev=>{
        if (ignoreClick || ev.button!==0 || drag || !ev.isPrimary) return;
        drag={id:ev.pointerId,index,button,x:ev.clientX,y:ev.clientY,width:stage.offsetWidth};
        button.setPointerCapture(ev.pointerId);
      });
      listen(button,'pointermove',ev=>{
        if (drag?.id!==ev.pointerId) return;
        const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
        if (!drag.moved && Math.hypot(dx,dy)<6) return;
        drag.moved=true;
        ignoreClick=true;
        if (timer!==null) { stopWaiting();updateProgress(); }
        stage.classList.add(modes[index]);
        if (index === 2) {
          const opening = Math.abs(dx)/drag.width;
          stage.style.setProperty('--slide',Math.min(opening*100,12.4)+'%');
          drag.valid=opening>=.045;
        } else {
          button.style.transform=`translate(${dx}px,${dy}px)`;
          if (index === 0) {
            targets.forEach(el=>el.classList.toggle('ready',inside(ev,el)));
            drag.valid=targets.some(el=>inside(ev,el));
          } else drag.valid=dy<=-drag.width*.04;
        }
      });
      for(const type of ['pointerup','pointercancel','lostpointercapture']) listen(button,type,endDrag);
    });


    cleanups.push(stopWaiting);
  }

  function initPaperFlowers(scope,cleanups) {
    const field=scope.querySelector('.nm-paper-fall');
    if (!field) return;
    // A single drift on entering the closing illustration. Keep the faces clear.
    const positions=[[4,48],[10,25],[15,70],[17,12],[25,28],[33,10],[42,20],[51,9],[61,8],[70,12],[81,16],[85,10],[90,46],[95,20],[97,72],[7,84],[87,78],[55,35],[24,5],[12,53],[85,51],[92,64]];
    field.innerHTML=positions.map(([x,y],i)=>
      `<i class="${i%3===0?'is-flower':i%3===1?'is-petal':'is-confetti'}" style="left:${x}%;top:${y}%;--tilt:${(i*89)%220-110}deg;--delay:${(i*173)%900}ms;--drift:${i%2?-1:1};--scale:${.68+(i%5)/10}"></i>`).join('');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer=new IntersectionObserver(entries=>{
      if (entries.some(entry=>entry.isIntersecting)) {
        field.classList.add('is-floating');
        observer.disconnect();
      }
    },{threshold:.22});
    observer.observe(field);
    cleanups.push(()=>observer.disconnect());
  }


  window.setupPortfolioInteractions = function setupPortfolioInteractions() {
    if (previousCleanup) previousCleanup();
    const scope = document.getElementById('main') || document;
    const cleanups = [];
    let disposed = false;
    let pageFrame = 0;

    const listen = (target, type, handler, options) => {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };
    // Keep the still and external link usable offline. Attach a player only on demand.
    const film = scope.querySelector('[data-film]');
    if (film) listen(film, 'click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ||
          !['http:', 'https:'].includes(location.protocol)) return;
      event.preventDefault();
      const player = document.createElement('iframe');
      player.title = film.getAttribute('aria-label');
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      player.allowFullscreen = true;
      player.src = `https://www.youtube-nocookie.com/embed/${film.dataset.film}?autoplay=1&playsinline=1&rel=0`;
      film.replaceWith(player);
      if (!event.detail) player.focus({preventScroll:true});
    });

    scope.querySelectorAll('.nm-trial-photo img[data-fallback]').forEach(photo=>{
      const retry = () => {
        const fallback = photo.dataset.fallback;
        if (!fallback) return;
        delete photo.dataset.fallback;
        photo.src = fallback;
      };
      if (photo.complete && !photo.naturalWidth) retry();
      else listen(photo,'error',retry,{once:true});
    });

    scope.querySelectorAll('[data-expand-code]').forEach(button=>{
      const snippet = document.getElementById(button.getAttribute('aria-controls'));
      listen(button,'click',()=>{
        const expand = button.getAttribute('aria-expanded')!=='true';
        button.setAttribute('aria-expanded',String(expand));
        button.textContent = (expand?'Collapse ':'Expand ')+button.dataset.expandCode;
        snippet.classList.toggle('is-expanded',expand);
        snippet.scrollTop = 0;
      });
    });
    scope.querySelectorAll('[data-nm-switch]').forEach(group => {
      const controls = [...group.querySelectorAll(`button[data-${group.dataset.nmSwitch}]`)];
      const activate = (target,userInput) => {
        if (!controls.includes(target)) return;
        const build = group.dataset.nmSwitch==='build';
        if (!build && target.getAttribute('aria-pressed') === 'true') return;
        controls.forEach(control => {
          control.setAttribute('aria-pressed', String(control === target));
          const panel = document.getElementById(control.getAttribute('aria-controls'));
          if (control !== target && !panel.hidden) panel.querySelectorAll?.('video').forEach(movie=>movie.pause());
          panel.hidden = control !== target;
        });
        if (userInput && build) {
          const step = matchMedia('(max-width:790px)').matches ? target.closest('.nm-build-stage') : group;
          const stepBox = step.getBoundingClientRect();
          const top = scope.querySelector('.nm-jump')?.offsetHeight || scope.querySelector('.case-navigation')?.offsetHeight || 0;
          if (stepBox.top < top || stepBox.bottom > innerHeight-10)
            step.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        }
      };
      listen(group, 'click', event => activate(event.target.closest('button'),event.isTrusted));
      listen(group, 'keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const index = controls.indexOf(event.target.closest('button'));
        if (index < 0) return;
        const last = controls.length - 1;
        const targets = {
          ArrowLeft: index === 0 ? last : index - 1,
          ArrowRight: index === last ? 0 : index + 1,
          Home: 0, End: last
        };
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        const target = controls[targets[event.key]];
        activate(target,event.isTrusted);
        target.focus({preventScroll:group.dataset.nmSwitch==='build'});
      });
    });

    // Give each set of handles a brief cue when it first enters the viewport.
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const cues = new IntersectionObserver(entries=>{
        for (const entry of entries) if(entry.isIntersecting) {
          entry.target.classList.add('nm-discover');
          cues.unobserve(entry.target);
        }
      },{threshold:.25});
      scope.querySelectorAll('.nm-pose-study,.nm-frame').forEach(target=>cues.observe(target));
      cleanups.push(()=>cues.disconnect());
    }
    // Preview on pointer hover without losing the last explicit selection.
    scope.querySelectorAll('[data-inspector]').forEach(view=>{
      const buttons=[...view.querySelectorAll('button[data-item]')];
      const panels=[...view.querySelectorAll('.nm-reading .nm-panel')];
      const reading=view.querySelector('.nm-reading');
      // The paper door, the prop index and the guide below the picture share one hinge.
      const toggle=view.querySelector('.nm-toggle-door');
      const mother=toggle && view.querySelector('.nm-hit-mother');
      const door=toggle && view.querySelector('.nm-hit-door');
      const setDoor=open=>{
        mother.inert=!open;
        view.classList.toggle('nm-door-shut',!open);
        toggle.textContent=open?'Close the door':'Open the door';
        toggle.setAttribute('aria-expanded',String(open));
        for(const b of buttons){
          if(b.dataset.item===door.dataset.item)b.setAttribute('aria-expanded',String(open));
        }
      };
      if(mother)setDoor(true);
      let pinned='0', shown='0';
      const show=(item,pointing=false)=>{
        for(const b of buttons)b.classList.toggle('nm-pointed',pointing&&b.dataset.item===item);
        if(shown===item)return;
        shown=item;
        panels.forEach((panel,n)=>{panel.hidden=String(n)!==item;});
      };
      const choose=(button,reveal=false)=>{
        if(!button)return;
        view.querySelector('.nm-frame').classList.add('is-used');
        pinned=button.dataset.item;
        if(mother){
          if(pinned===mother.dataset.item) setDoor(true);
          else if(reveal && pinned===door.dataset.item) setDoor(mother.inert);
        }
        for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.item===pinned));
        show(pinned,true);
        if(reveal){
          const rect=reading.getBoundingClientRect();
          const nav=scope.querySelector('.nm-jump')?.offsetHeight||scope.querySelector('.case-navigation')?.offsetHeight||0;
          if(rect.top<nav-4||rect.top>innerHeight-70){
            const stage=view.querySelector('.nm-inspection');
            const into=stage.offsetHeight<innerHeight-nav?stage:reading;
            into.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
          }else if(rect.bottom>innerHeight&&rect.height<innerHeight-nav){
            reading.scrollIntoView({block:'nearest',behavior:'instant'});
          }
        }
      };
      listen(view,'click',ev=>{
        const target=toggle && ev.target.closest('.nm-toggle-door') ? door : ev.target.closest('button[data-item]');
        choose(target,true);
      });
      listen(view,'keydown',ev=>{
        if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
        const target=ev.target.closest('button[data-item]');
        if(!target)return;
        const siblings=buttons.filter(b=>b.parentElement===target.parentElement&&!b.inert);
        const i=siblings.indexOf(target),last=siblings.length-1;
        const next={ArrowLeft:i===0?last:i-1,ArrowRight:i===last?0:i+1,Home:0,End:last};
        if(!Object.hasOwn(next,ev.key))return;
        ev.preventDefault();
        const b=siblings[next[ev.key]];
        b.focus({preventScroll:true});
        choose(b);
      });
      listen(view,'pointerover',ev=>{
        if(ev.pointerType!=='mouse')return;
        const b=ev.target.closest('button[data-item]');
        show(b?b.dataset.item:pinned,!!b);
      });
      listen(view,'pointerleave',()=>show(pinned));
      listen(view,'focusin',ev=>{
        const b=ev.target.closest('button[data-item]');
        if(b?.matches(':focus-visible'))show(b.dataset.item,true);
      });
      listen(view,'focusout',()=>show(pinned));
    });
    initRig(scope,listen);
    initTimeline(scope,listen,cleanups);

    initPlacementComparison(scope,listen,cleanups);
    initTimingTest(scope,listen);
    initSubway(scope,listen,cleanups);
    initPaperFlowers(scope,cleanups);

    const updateImage = (stage, item) => {
      let img = stage.querySelector('img');
      if (!img) {
        img = document.createElement('img');
        stage.prepend(img);
      }
      img.removeAttribute('srcset');
      img.removeAttribute('sizes');
      const size = originalSizes[item.src.split('?')[0]];
      if (size) [img.width, img.height] = size;
      img.src = item.src;
      img.alt = item.alt || item.caption || item.label;
      let caption = stage.querySelector('figcaption');
      if (!caption) {
        caption = document.createElement('figcaption');
        caption.className = 'caption';
        stage.append(caption);
      }
      caption.textContent = item.caption || item.label;
    };

    const setupExplorer = (root, items, attribute, stageSelector, statusSelector, index) => {
      const stage = root.querySelector(stageSelector);
      if (!stage || !items.length) return;
      const buttons = [...root.querySelectorAll(`[${attribute}]`)].filter(button => items.some(item => item.id === button.getAttribute(attribute)));
      if (!buttons.length) return;
      const status = root.querySelector(statusSelector);
      if (status) {
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        status.setAttribute('aria-atomic', 'true');
      }
      if (!stage.id) stage.id = `portfolio-${attribute.slice(5)}-stage-${index}`;
      buttons.forEach(button => {
        if (button.tagName === 'BUTTON') button.type = 'button';
        button.setAttribute('aria-controls', stage.id);
      });
      let selectedId = null;
      const select = (button, announce) => {
        const id = button.getAttribute(attribute);
        const item = items.find(entry => entry.id === id);
        if (!item) return;
        buttons.forEach(control => {
          const selected = control === button;
          control.setAttribute('aria-pressed', String(selected));
          control.classList.toggle('is-active', selected);
          if (control.getAttribute('role') === 'tab') {
            control.setAttribute('aria-selected', String(selected));
            control.tabIndex = selected ? 0 : -1;
          }
        });
        if (id === selectedId) return;
        selectedId = id;
        updateImage(stage, item);
        if (announce && status) status.textContent = `${button.textContent.trim() || item.label} selected`;
      };
      const initial = buttons.find(button => button.getAttribute('aria-pressed') === 'true') || buttons[0];
      select(initial, false);
      listen(root, 'click', event => {
        const button = event.target.closest(`[${attribute}]`);
        if (!buttons.includes(button)) return;
        event.preventDefault();
        select(button, true);
      });
      listen(root, 'keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const current = event.target.closest(`[${attribute}]`);
        const currentIndex = buttons.indexOf(current);
        if (currentIndex < 0) return;
        let nextIndex;
        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % buttons.length;
        else if (event.key === 'ArrowLeft') nextIndex = (currentIndex + buttons.length - 1) % buttons.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = buttons.length - 1;
        else return;
        event.preventDefault();
        buttons[nextIndex].focus({ preventScroll: true });
        select(buttons[nextIndex], true);
      });
    };

    scope.querySelectorAll('.detail-explorer').forEach((root, index) => {
      setupExplorer(root, CASE_DETAILS[root.dataset.project] || [], 'data-detail', '.detail-stage', '.detail-status', index);
    });
    const studyImages = PROJECTS.authorship?.sections?.[0]?.images || [];
    const studies = studyImages.map((item, index) => ({
      id: String(index), label: item.caption || `Study ${index + 1}`, src: item.src,
      caption: item.caption || `Study ${index + 1}`, alt: item.alt || item.caption || `Study ${index + 1}`
    }));
    scope.querySelectorAll('.study-explorer').forEach((root, index) => {
      setupExplorer(root, studies, 'data-study', '.study-stage', '.study-status', index);
    });

    const authorship = scope.querySelector('.case-v2-authorship');
    if (authorship) window.AuthorshipStudy.setup(authorship, listen);
    const stopNotes = window.setupResearchNotes?.(scope);
    if (typeof stopNotes === 'function') cleanups.push(stopNotes);
    const chapterNav = scope.querySelector('.case-nav');
    if (chapterNav) {
      // Secondary sections belong to their preceding chapter. Keep layout reads together.
      const chapters = [...chapterNav.querySelectorAll('[data-scroll]')].map(button =>
        ({button, section: document.getElementById(button.dataset.scroll)})).filter(c => c.section);
      const mobileNav = scope.querySelector('.nm-jump');
      const menu = mobileNav?.querySelector('select');
      const title = mobileNav?.querySelector('.nm-current');
      const projectTitle = title?.textContent;
      if (menu) listen(menu,'change',()=>{
        const chapter = chapters.find(item=>item.section.id===menu.value);
        if (chapter) goToSection(chapter.section, true, false);
        else {
          scope.focus({preventScroll:true});
          window.scrollTo({top:0,behavior:'instant'});
        }
      });
      const bar = scope.querySelector('.case-progress-bar');
      const mobileLine = mobileNav?.querySelector('.nm-chapter-line');
      const opening = scope.querySelector('.case-opening');
      const end = scope.querySelector('.case-closing') || scope.querySelector('.case-story');
      let active = null, percent = -1, fraction = -1;
      const updateReading = () => {
        pageFrame = 0;
        if (disposed) return;
        const line = (mobileNav?.offsetHeight || chapterNav.offsetHeight) + 34;
        const startY = opening.getBoundingClientRect().top;
        const endY = end.getBoundingClientRect().bottom;
        const distance = endY - startY - window.innerHeight;
        const tops = chapters.map(item=>item.section.getBoundingClientRect().top);
        const index = tops.reduce((prev, y, i)=>y <= line ? i : prev,-1);
        const current = chapters[index]?.button;
        const at = distance > 0 ? clamp(-startY / distance, 0, 1) : 1;
        if (mobileLine) {
          // Each desktop line spans one chapter, however long its content is.
          const until = tops[index+1] ?? endY - window.innerHeight + line;
          const part = index < 0 ? 0 : clamp((line-tops[index])/Math.max(1,until-tops[index]),0,1);
          if (current !== active) {
            chapters.forEach(({button},i)=>{
              button.classList.toggle('is-read',i<index);
              button.classList.toggle('is-reading',i===Math.max(0,index));
              button.style.removeProperty('--chapter-part');
            });
          }
          current?.style.setProperty('--chapter-part',(part*100).toFixed(2)+'%');
          mobileLine.style.setProperty('--chapter-part',(at*100).toFixed(2)+'%');
        }
        if (current !== active) {
          active?.removeAttribute('aria-current');
          current?.setAttribute('aria-current', 'location');
          active = current;
          if (menu) {
            menu.value = current?.dataset.scroll || '';
            title.textContent = current ? menu.selectedOptions[0].textContent : projectTitle;
          }
        }
        if (bar && at !== fraction) {
          fraction = at;
          bar.style.setProperty('--progress', at.toFixed(4));
          const next = Math.round(at * 100);
          if (percent !== next) { bar.setAttribute('aria-valuenow', String(next)); percent = next; }
        }
      };
      const scheduleReading = () => {
        if (!pageFrame && !disposed) pageFrame = requestAnimationFrame(updateReading);
      };
      listen(window,'scroll', scheduleReading, {passive:true});
      listen(window,'resize', scheduleReading, {passive:true});
      if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(scheduleReading);
        observer.observe(scope);
        observer.observe(chapterNav);
        cleanups.push(() => observer.disconnect());
      }
      updateReading();
    }

    const cleanup = () => {
      if (disposed) return;
      disposed = true;
      if (pageFrame) cancelAnimationFrame(pageFrame);
      cleanups.forEach(stop => stop());
      if (previousCleanup === cleanup) previousCleanup = null;
    };
    previousCleanup = cleanup;
    return cleanup;
  };
})();
