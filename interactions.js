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

function initRig(scope, listen, cleanups) {
  const rig = scope.querySelector('.nm-pose-study');
  if (!rig) return;
  const stage = rig.querySelector('.nm-pose-study-stage');
  const profile = stage.querySelector('[data-profile]');
  const bones = new Map();
  let level = 0;
  const joints = [...stage.querySelectorAll('[data-joint]')].map(dot => {
    const bone = stage.querySelector('[data-bone="' + dot.dataset.joint + '"]');
    const {e:x,f:y} = dot.transform.baseVal.getItem(0).matrix;
    const [ax,ay] = dot.dataset.axis.split(' ').map(Number);
    const example = +dot.dataset.example;
    const min = +dot.getAttribute('aria-valuemin'), max = +dot.getAttribute('aria-valuemax');
    const joint = {dot,bone,x,y,ax,ay,example,min,max,angle:0,view:dot.dataset.joint[0]};
    bones.set(bone,joint);
    return joint;
  });
  // Apply the same rotations to artwork and handles. A hand follows its
  // elbow and shoulder, even when the two joints are adjusted separately.
  function draw() {
    profile.setAttribute('transform','translate(0 '+level+')');
    for (const joint of joints) {
      const {dot,bone,angle,x,y} = joint;
      bone.setAttribute('transform','rotate(' + angle + ' ' + x + ' ' + y + ')');
      const degrees=Math.round(angle);
      if (+dot.getAttribute('aria-valuenow')!==degrees) {
        dot.setAttribute('aria-valuenow',degrees);
        dot.setAttribute('aria-valuetext',degrees + ' degrees');
      }
      let px=x, py=y;
      for(let link=bones.get(bone.parentNode);link;link=bones.get(link.bone.parentNode)) {
        const r=link.angle*Math.PI/180, dx=px-link.x, dy=py-link.y;
        px=link.x+dx*Math.cos(r)-dy*Math.sin(r);
        py=link.y+dx*Math.sin(r)+dy*Math.cos(r);
      }
      if (joint.view==='s') py+=level;
      dot.setAttribute('transform','translate(' + px + ' ' + py + ')');
    }
  }
  function turn(joint,value) {
    edited.add(joint.view);
    rig.classList.add('is-used');
    joint.angle=Math.max(joint.min,Math.min(joint.max,Math.round(value)));
    draw();
  }
  // The shoulder and wrist hit areas can overlap at small sizes. Highlight
  // the same pivot that a press at this position would pick up.
  function nearestJoint(point) {
    const local=point.matrixTransform(stage.getScreenCTM().inverse());
    let nearest, distance=Infinity;
    for (const j of joints) {
      const {e:x,f:y}=j.dot.transform.baseVal.getItem(0).matrix;
      const d=Math.hypot(x-local.x,y-local.y);
      if (d<distance) { nearest=j; distance=d; }
    }
    return nearest;
  }
  let drag = null, hovered = null;
  // These studies use the same Illustrator pivots as the controls. Freeze the
  // current frame on approach and preserve any pose the visitor has changed.
  const edited = new Set();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const byId = new Map(joints.map(j=>[j.dot.dataset.joint,j]));
  const pose = (id,degrees)=>{
    const joint = byId.get(id);
    joint.angle = clamp(degrees,joint.min,joint.max);
  };
  // Hip, knee, ankle at contact, support, toe-off, swing and the next contact.
  const stride = [[18,-4,-12],[9,-10,1],[1,-4,4],[-9,-3,11],
    [-15,-9,11],[-8,-25,14],[10,-33,14],[21,-22,2]];
  function step(phase,hip,knee,ankle) {
    const i = Math.floor(phase), t=phase-i;
    // The drawn hips are offset in profile. Open the stance slightly so the
    // two ankles stay independently selectable, even at the passing pose.
    const stance = hip==='s4' ? -13 : 12;
    // Interpolate through each pose without a stop at the passing position.
    [hip,knee,ankle].forEach((id,k)=>{
      const at=n=>stride[(i+n+stride.length)%stride.length][k];
      const a=at(-1),b=at(0),c=at(1),d=at(2);
      const degrees=b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
      pose(id,degrees+[stance,0,-stance][k]);
    });
  }
  function animatePose(time) {
    if (!edited.has('f')) {
      const t=time%4100;
      const rise=clamp(Math.min((t-360)/760,(3180-t)/960),0,1);
      const palm=rise*rise*(3-2*rise);
      pose('f3',34-37*palm);
      pose('f4',7-48*palm);
      pose('f10',-16+42*palm);
      pose('f1',2+5*palm);
    }
    if (!edited.has('s')) {
      const phase=(time%2040)/2040;
      const swing=Math.cos(phase*2*Math.PI);
      level=3.6*Math.cos(phase*4*Math.PI);
      step(phase*8,'s4','s8','s11');
      step(phase*8+4,'s5','s6','s12');
      pose('s1',-21-9*swing);
      pose('s7',31+5*swing);
      pose('s2',-32+14*swing);
      pose('s3',10+5*swing);
    }
    draw();
  }
  let frame=0, elapsed=0, last=0, inside=false, inView=false, disposed=false;
  function tick(now) {
    elapsed+=last?Math.min(64,now-last):0;
    last=now;
    animatePose(elapsed);
    frame=requestAnimationFrame(tick);
  }
  function syncMotion() {
    const play = !disposed && !document.hidden && inView && !inside && !drag &&
      !reduced.matches && edited.size<2 && !stage.contains(document.activeElement);
    if (play && !frame) frame=requestAnimationFrame(tick);
    if (!play && frame) {
      cancelAnimationFrame(frame);
      frame=last=0;
    }
  }
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncMotion()});
    observer.observe(rig);
    cleanups.push(()=>observer.disconnect());
  } else inView=true;
  listen(rig,'pointerenter',ev=>{if(ev.pointerType!=='touch'){inside=true;syncMotion()}});
  listen(rig,'pointerleave',()=>{inside=false;syncMotion()});
  listen(stage,'focusin',syncMotion);
  listen(stage,'focusout',()=>queueMicrotask(syncMotion));
  listen(document,'visibilitychange',syncMotion);
  listen(reduced,'change',syncMotion);
  cleanups.push(()=>{disposed=true;syncMotion()});
  syncMotion();

  function highlight(joint) {
    if (hovered===joint) return;
    hovered?.dot.classList.remove('is-hovered');
    hovered=joint;
    hovered?.dot.classList.add('is-hovered');
  }
  listen(stage,'pointerleave',()=>highlight(null));
  listen(stage,'pointerdown',event=>{
    if(drag || event.button!==0 || !event.target.closest('[data-joint]')) return;
    event.preventDefault();
    const origin=new DOMPoint(event.clientX,event.clientY);
    const j=nearestJoint(origin);
    highlight(null);
    // The grab point is the hinge itself. Rotate the segment using its
    // screen-space direction, including the current pose of its parent.
    const axis=new DOMPoint(j.ax,j.ay,0,0).matrixTransform(j.bone.getScreenCTM());
    const size=Math.hypot(axis.x,axis.y);
    const scale=Math.max(size,23)/size;
    drag={id:event.pointerId,j,origin,start:j.angle,dx:axis.x*scale,dy:axis.y*scale,moved:false};
    syncMotion();
    stage.setPointerCapture(event.pointerId);
    j.dot.classList.add('is-posing');
  });
  listen(stage,'pointermove',event=>{
    if (!drag && event.pointerType!=='touch') {
      const hit=event.target.closest('[data-joint]');
      highlight(hit ? nearestJoint(new DOMPoint(event.clientX,event.clientY)) : null);
      return;
    }
    if(drag?.id!==event.pointerId) return;
    const {origin,dx,dy,j,start}=drag;
    const mx=event.clientX-origin.x,my=event.clientY-origin.y;
    if(!drag.moved && Math.hypot(mx,my)<3) return;
    drag.moved=true;
    const x=dx+mx,y=dy+my;
    if(Math.hypot(x,y)<3) return;
    turn(j,start+Math.atan2(dx*y-dy*x,dx*x+dy*y)*180/Math.PI);
  });
  // A tap can catch the motion midway. Use the farther pose so that the
  // change is still visible when a joint is just a few degrees from rest.
  const tapAngle=({angle,example})=>Math.abs(angle-example)>Math.abs(angle)?example:0;
  const finish=event=>{
    if(drag?.id!==event.pointerId) return;
    const {j,moved}=drag;
    if(!moved && event.type==='pointerup') turn(j,tapAngle(j));
    j.dot.classList.remove('is-posing');
    drag=null;
    syncMotion();
  };
  for(const type of ['pointerup','pointercancel','lostpointercapture']) listen(stage,type,finish);
  listen(stage,'keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey) return;
    const j=joints.find(joint=>joint.dot===event.target);
    if(!j)return;
    const n=event.shiftKey?1:5;
    const values={ArrowLeft:j.angle-n,ArrowRight:j.angle+n,ArrowUp:j.angle+n,ArrowDown:j.angle-n,
      Home:j.min,End:j.max,Escape:0,Enter:tapAngle(j),' ':tapAngle(j)};
    if(!Object.hasOwn(values,event.key))return;
    event.preventDefault();
    turn(j,values[event.key]);
  });

}

// Both After Effects timelines use 25 fps source frames. Only playback is sped up.
function createFramePlayer(button,listen,cleanups,rate=1) {
  const framesPerMs = 25 * rate / 1000;
  let tick = null;
  function transport(playing) {
    button.querySelector('span').textContent = playing ? 'Pause' : 'Play';
    button.querySelector('path').setAttribute('d',playing ? 'M2 1h4v14H2zM10 1h4v14h-4z' : 'M3 1L15 8 3 15Z');
  }
  function stop() {
    if (tick===null) return;
    cancelAnimationFrame(tick);
    tick = null;
    transport(false);
  }
  function play(from,last,render) {
    const start = performance.now();
    let frame = from;
    function draw(now) {
      const next = Math.min(last,from+Math.floor(Math.max(0,now-start)*framesPerMs));
      if (next===last) stop();
      else tick = requestAnimationFrame(draw);
      if (next!==frame) {
        frame = next;
        render(frame);
      }
    }
    transport(true);
    tick = requestAnimationFrame(draw);
    render(from);
  }
  listen(document,'visibilitychange',()=>{if(document.hidden)stop()});
  cleanups.push(stop);
  return {play,stop,get playing(){return tick!==null}};
}

// The expression study and the arm excerpt read the same layer in/out points.
function initExpressions(scope,listen,cleanups) {
  const study = scope.querySelector('[data-faces]');
  const layers = [...study.querySelectorAll('[data-first]')];
  const slider = study.querySelector('input'), output = study.querySelector('output');
  const head = study.querySelector('[data-current-face]');
  const button = study.querySelector('.nm-playback');
  const playback = createFramePlayer(button,listen,cleanups,Number(study.dataset.previewRate));
  function showLayer(target, frame) {
    const active = layers.find(el=>frame>=+el.dataset.first && frame<+el.dataset.out);
    const href = '#nm-face-' + active.dataset.first;
    if (target.getAttribute('href') !== href) target.setAttribute('href',href);
    return active;
  }
  function preview(frame) {
    slider.value = frame;
    const active = showLayer(head, frame);
    output.value = 'Frame ' + frame;
    slider.setAttribute('aria-valuetext', output.value+', '+active.firstElementChild.textContent);
    const progress = (frame-slider.min)/(slider.max-slider.min);
    study.style.setProperty('--frame-position', (100*progress)+'%');
    layers.forEach(layer=>layer.setAttribute('aria-pressed',String(layer===active)));
  }
  listen(button,'click',()=>{
    if (playback.playing) return playback.stop();
    const frame = slider.valueAsNumber;
    playback.play(frame===+slider.max ? +slider.min : frame,+slider.max,preview);
  });
  layers.forEach(layer=>listen(layer,'click',()=>{
    playback.stop();
    preview(+layer.dataset.first);
  }));
  listen(slider,'pointerdown',playback.stop);
  listen(slider,'input',()=>{
    playback.stop();
    preview(slider.valueAsNumber);
  });
  preview(slider.valueAsNumber);
  return showLayer;
}

function initPassenger(root,listen,showLayer,onChange) {
  const stage = root.querySelector('.nm-passenger svg');
  if (!stage) return;
  const nodes = key => [0,1,2,3].map(i=>stage.querySelector('[data-'+key+'="'+i+'"]'));
  const arm=nodes('arm'), rest=nodes('rest'), knobs=nodes('control');
  const face=stage.querySelector('[data-arm-face]');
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
    // The exported layer anchors are offset from the centres of the drawn
    // joints. Carry the visible handles with the artwork, keeping AE pivots.
    const onLayer=(i,dx,dy)=>{
      const [x,y]=joints[i];
      return toWorld(turn([x+dx,y+dy],joints[i],angles[i]));
    };
    tips[0]=joints[0];
    tips[1]=onLayer(2,.57,5.42);
    tips[2]=onLayer(3,.41,7.97);
    tips[3]=onLayer(3,.2,31);
    arm.forEach((node,i)=>{
      place(node,joints[i],angles[i]);
      pivots[i]=i?toWorld(joints[i]):joints[0];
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
      place(rest[i],restXY,restR);
    }
    showLayer(face,frame);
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
  // Neighbouring wrist and palm hit areas overlap at phone sizes. Hover
  // and press must identify the same handle even where the targets cross.
  const nearest=origin=>{
    const distances=tips.map(t=>distance(t,origin));
    return distances.indexOf(Math.min(...distances));
  };
  function highlight(index) {
    knobs.forEach((knob,i)=>knob.classList.toggle('is-hovered',i===index));
  }
  listen(stage,'pointerleave',()=>highlight(-1));
  listen(stage,'pointerdown',e=>{
    if(drag || e.button!==0 || !e.target.closest('[data-control]')) return;
    e.preventDefault();
    const origin=point(e);
    const i=nearest(origin);
    highlight(-1);
    drag={i,origin,id:e.pointerId,pivot:pivots[i],tip:tips[i],start:angles[i]};
    stage.setPointerCapture(e.pointerId);
    knobs[i].classList.add('is-posing');
    select(i);
    onChange(i);
  });
  listen(stage,'pointermove',e=>{
    if(!drag) return highlight(e.pointerType!=='touch' && e.target.closest('[data-control]') ? nearest(point(e)) : -1);
    if(e.pointerId!==drag.id) return;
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
    let frame=100, selected=0, preview=null, manual=false, scrub=null;
    const playback = createFramePlayer(player,listen,cleanups);
    const showLayer = initExpressions(scope,listen,cleanups);
    const rig=initPassenger(root,listen,showLayer,i=>{
      playback.stop();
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
      const note=!free && f===101 ? 'At frame 101 the displeased expression replaces the surprised one.' :
        free||k<0||playback.playing?description:notes[t][k];
      if(detail.lastElementChild.textContent!==note)detail.lastElementChild.textContent=note;
    }
    function seek(n,t=selected){
      playback.stop();
      manual=false;
      preview=null;
      selected=t;
      frame=clamp(Math.round(n),100,150);
      render(frame,selected);
    }
    function play(){
      if(playback.playing){playback.stop();render(frame,selected);return}
      if(frame===150||manual)frame=100;
      manual=false;preview=null;
      playback.play(frame,150,f=>{
        frame=f;
        if(frame===150)selected=3;
        render(frame,selected);
      });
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
      if(playback.playing||scrub||manual||preview===b)return;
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
      announcement.textContent = 'The mouth moved away at 0.4 seconds, so the scene waited. After a steady 0.8 seconds the protagonist spoke.';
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
  const holdMs = 800;
  function initTimingTest(scope, listen, cleanups) {
    const demo = scope.querySelector('[data-hold-test]');
    if (!demo) return;
    const group = demo.querySelector('[data-nm-switch="rule"]');
    const player = demo.querySelector('.nm-test-player');
    const range = demo.querySelector('input[type="range"]');
    const duration = demo.querySelector('[data-duration]');
    const held = demo.querySelector('[data-held]');
    const state = demo.querySelector('[data-hold-state]');
    const lost = demo.querySelector('[data-lost]');
    const moments = demo.querySelector('.nm-moments');
    const play = demo.querySelector('[data-replay]');
    const label = play.querySelector('span');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const interval = Number(range.step);
    // In slow motion the playhead moves continuously, while the two clocks
    // show completed tenths. A label must not announce 0.8 s before it counts.
    const seconds = ms => (Math.floor(ms/100)/10).toFixed(1)+' s';
    let frame = null, steps = [], active, end, preview;

    // The moving paper follows replay time, including pause and seek. Keep
    // the old outline and destination on screen after the short transition.
    function movePiece(step,ms) {
      const {paper,route}=step;
      const t=clamp((ms-step.at)/200,0,1);
      if (reduced.matches || t===0 || t===1) return paper.setAttribute('opacity',0);
      const [x,y,u,v]=route;
      const turn=step.choice==='care';
      const arc=4*t*(1-t);
      // Keep the paper edge visible if a reader pauses halfway through the flip.
      const width=turn ? Math.max(.14,Math.abs(Math.cos(t*Math.PI))) : 1;
      paper.setAttribute('opacity',Math.min(1,arc*2.6));
      paper.setAttribute('transform',`translate(${x+(u-x)*t} ${y+(v-y)*t+arc*26}) rotate(${turn?42*t-7:0}) scale(${width} 1)`);
      if (turn) {
        paper.firstElementChild.setAttribute('opacity',t<.5?1:0);
        paper.lastElementChild.setAttribute('opacity',t<.5?0:1);
      }
    }
    function paint(ms) {
      range.valueAsNumber = ms;
      const elapsed = range.valueAsNumber;
      const step = steps.find(s=>s.at<=elapsed);
      const kept = step.choice ? Math.min(holdMs,elapsed-step.since) : 0;
      if (step.paper) movePiece(step,elapsed);
      if (step!==active) {
        active = step;
        for (const s of steps) {
          s.el.hidden = s!==active;
          s.button.setAttribute('aria-current',s===active?'step':'false');
        }
        player.classList.toggle('is-interrupted',!step.choice);
        lost.hidden = !step.lost;
        lost.textContent = step.lost ? seconds(step.lost) : '';
        state.textContent = !step.choice ? 'Hold timer stopped'
          : kept===holdMs ? 'Choice confirmed'
          : step.at===0 ? 'Hold timer running'
          : step.since===0 ? 'Hold continues'
          : 'Hold timer restarted';
      }
      if (duration.textContent!==seconds(elapsed)) duration.textContent = seconds(elapsed);
      if (held.textContent!==seconds(kept)) held.textContent = seconds(kept);
      player.style.setProperty('--fill',kept/holdMs);
      player.classList.toggle('is-held',kept===holdMs);
      demo.style.setProperty('--held',elapsed/end*100+'%');
      const description = seconds(elapsed)+', '+step.title+', '+state.textContent+', '+seconds(kept)+' counted';
      if (range.getAttribute('aria-valuetext')!==description) range.setAttribute('aria-valuetext',description);
    }
    function pause() {
      cancelAnimationFrame(frame);
      frame = null;
      demo.classList.remove('is-replaying');
      label.textContent = preview || range.valueAsNumber===0 ? 'Play test' : range.valueAsNumber===end ? 'Replay' : 'Resume';
    }
    function run(start) {
      cancelAnimationFrame(frame);
      preview = false;
      demo.classList.add('is-replaying');
      label.textContent = 'Pause';
      const origin = performance.now();
      paint(start);
      const tick = now => {
        const ms = start+Math.max(0,now-origin)/4;
        const time = Math.floor(ms/interval)*interval;
        if (time!==range.valueAsNumber) paint(Math.min(end,time));
        if (ms>=end) pause();
        else frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }
    function select(autoplay=false) {
      // A change of training label can still mean the same choice. Only a
      // change of response, or a gap with no response, clears the hold.
      const panel = player.querySelector('.nm-panel:not([hidden])');
      const frames = [...panel.querySelectorAll('[data-at]')];
      end = Number(frames[frames.length-1].dataset.at);
      range.max = end;
      steps = [];
      moments.replaceChildren();
      for (const el of frames) {
        const {choice,cue} = el.dataset;
        const at = Number(el.dataset.at), last = steps[steps.length-1];
        const since = last?.choice===choice ? last.since : at;
        const lost = last?.choice && choice!==last.choice ? at-last.since : 0;
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.moment = at;
        button.style.setProperty('--when',at/end*100+'%');
        button.setAttribute('aria-controls',player.id);
        const time = document.createElement('span');
        time.textContent = at ? seconds(at) : '0 s';
        button.append(time,cue);
        moments.append(button);
        const route=el.dataset.route?.split(' ').map(Number);
        const paper=route && el.querySelector('[data-travelling]');
        steps.push({el,choice,at,since,lost,button,route,paper,title:el.querySelector('h4').textContent});
      }
      // Start with the cause of the interruption visible. Play runs the
      // whole demonstration unless the visitor seeks to a specific moment.
      const change = steps[1].at;
      steps.reverse();
      if (autoplay) return run(0);
      preview = true;
      paint(change);
      pause();
    }
    function seek(ms) {
      preview = false;
      paint(ms);
      pause();
    }
    // These tabs control the local demo, independently of the training
    // gallery above. The shared switch handler has already selected the panel.
    const timeline = demo.querySelector('.nm-hold');
    listen(group,'click',ev=>{
      if (!ev.target.closest('[data-rule]')) return;
      select(!reduced.matches);
      if (ev.isTrusted && timeline.getBoundingClientRect().bottom>innerHeight) {
        timeline.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
      }
    });
    listen(group,'keydown',ev=>{ if (ev.defaultPrevented) select() });
    listen(moments,'click',ev=>{
      const button = ev.target.closest('[data-moment]');
      if (button) seek(Number(button.dataset.moment));
    });
    listen(play,'click',()=>{
      if (frame!==null) pause();
      else run(preview || range.valueAsNumber===end ? 0 : range.valueAsNumber);
    });
    listen(range,'pointerdown',pause);
    listen(range,'keydown',ev=>{
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const delta = {ArrowLeft:-100,ArrowDown:-100,ArrowRight:100,ArrowUp:100,PageDown:-400,PageUp:400}[ev.key];
      if (!delta) return;
      ev.preventDefault();
      seek(clamp(Math.floor(range.valueAsNumber/100)*100+delta,0,end));
    });
    listen(range,'input',()=>{
      // Snap manual scrubbing to the same tenths shown on the clock.
      seek(Math.round(range.valueAsNumber/100)*100);
    });
    listen(document,'visibilitychange',()=>{ if (document.hidden && frame!==null) pause() });
    cleanups.push(()=>cancelAnimationFrame(frame));
    select();
  }


  function initSubway(scope, listen, cleanups) {
    const board = scope.querySelector('[data-subway]');
    if (!board) return;
    const find = sel => board.querySelector(sel);
    const all = sel => [...board.querySelectorAll(sel)];
    const stage = find('.nm-stage');
    const play = find('[data-play]');
    const invitation = find('[data-invitation]');
    const retry = find('[data-retry]');
    const reset = find('[data-again]');
    const clock = find('[data-count]');
    const timeline = find('.nm-timer-line');
    const marker = find('.nm-hold-marker');
    const arc = find('[data-dwell]');
    const props = all('.nm-hot');
    const halos = all('[data-halo]');
    const hint = find('[data-hint]');
    const initial = hint.textContent;
    const announcement = find('[role="status"]');
    const branches = all('[data-branch]');
    const results = all('[data-result]');
    const collection = find('.nm-collection');
    const opening = stage.querySelector('img');
    const objects = find('[data-objects]');
    const endings = all('[data-ending]');
    const title = find('[data-outcome-title]');
    const timer = find('.nm-seconds');
    const targets = all('.nm-target');
    const minutes = all('.alarm-minute'), hours = all('.alarm-hour');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const modes = ['carrying','lifting','sliding'];
    const prompts = [
      'Drag the mouth onto the protagonist or the man beside her',
      'Pull the phone up and away from the rider’s hand',
      'Slide either door farther to the side'
    ];
    const keys = [
      'Hold ← for the protagonist or → for the man',
      'Hold ↑ to lift the phone',
      'Hold ← or → to slide the doors'
    ];
    const roundMs = 7000;
    let phase = 'idle', frame = 0, remaining = roundMs, deadline = 0;
    let drag = null, stable = null;
    const say = text => {
      if (text !== hint.textContent) hint.textContent = text;
    };
    // Extend the light a little beyond the prop without enlarging the
    // draggable area over a passenger. The paths follow the original board.
    function light(index,proximity=1) {
      for (const path of halos) {
        const next = +path.dataset.halo===index ? String(proximity) : '';
        if (path.style.getPropertyValue('--proximity')!==next) path.style.setProperty('--proximity',next);
      }
    }
    listen(stage,'pointermove',event=>{
      if (drag || objects.hidden || event.pointerType==='touch') return;
      const reach = clamp(stage.clientWidth*.038,14,44);
      let nearest=-1, distance=reach;
      for (const button of props) {
        const r=button.getBoundingClientRect();
        const dx=event.clientX-clamp(event.clientX,r.left,r.right);
        const dy=event.clientY-clamp(event.clientY,r.top,r.bottom);
        const d=Math.hypot(dx,dy);
        if (d<distance) { distance=d; nearest=+button.dataset.path; }
      }
      light(nearest,1-distance/reach);
    });
    listen(stage,'pointerleave',()=>light(-1));
    function showFrame(index) {
      const showingResult = index>=0;
      if (showingResult && objects.contains(document.activeElement)) play.focus({preventScroll:true});
      opening.hidden = objects.hidden = timer.hidden = showingResult;
      invitation.hidden = index!==3;
      title.hidden = !showingResult;
      title.replaceChildren();
      if (showingResult) {
        const ending=results[index].querySelector('.nm-ending');
        title.append(...ending.cloneNode(true).childNodes);
      }
      endings.forEach((still,i)=>{
        const active = i===index;
        still.hidden = !active;
        branches[i].classList.toggle('is-latest',active);
        results[i].querySelector('button').setAttribute('aria-pressed',String(active));
      });
    }
    function setPhase(state,index=-1) {
      const updateFrame = phase==='complete' || state==='complete';
      phase = state;
      board.classList.toggle('is-running',state === 'running');
      board.classList.toggle('is-complete',state === 'complete');
      find('[data-play-label]').textContent = {
        idle:'Start',running:'Pause',paused:'Resume',complete:'Play again'
      }[state];
      reset.disabled = state === 'idle' && results.every(result=>result.hidden);
      if (updateFrame) showFrame(index);
    }
    function paintClock(left) {
      const seconds = Math.ceil(left/1000);
      if (clock.textContent !== String(seconds)) clock.textContent = seconds;
      const fraction = reduced.matches ? seconds/7 : left/roundMs;
      timeline.style.setProperty('--remaining',fraction);
      const turn = reduced.matches ? 0 : 720*(1-fraction);
      minutes.forEach(el=>el.style.transform = 'rotate('+turn+'deg)');
      hours.forEach(el=>el.style.transform = 'rotate('+(60+turn/12)+'deg)');
    }
    function clearHold() {
      stable = null;
      arc.setAttribute('stroke-dashoffset',1);
      board.classList.remove('is-steady');
      targets.forEach(el=>el.classList.remove('ready'));
    }
    function release() {
      const current = drag;
      drag = null;
      light(-1);
      clearHold();
      if (!current) return;
      const {button,index,id} = current;
      if (id != null && button.hasPointerCapture(id)) button.releasePointerCapture(id);
      button.style.removeProperty('transform');
      button.classList.remove('is-moving');
      stage.style.removeProperty('--slide');
      stage.classList.remove(modes[index]);
      branches[index].classList.remove('is-tracking');
    }
    function pause() {
      if (phase !== 'running') { release(); return; }
      remaining = Math.max(0,deadline-performance.now());
      cancelAnimationFrame(frame);
      release();
      setPhase('paused');
      say('Resume the clock or drag a prop to continue');
      announcement.textContent = 'Paused.';
    }
    function score() {
      const count = results.filter(result=>!result.hidden).length;
      find('[data-score]').textContent = count+' of 4 paths explored';
      collection.hidden = !count;
    }
    // Only a completed gesture or a real timeout can add to the collection.
    // Reviewing an unlocked path just swaps the large frame in place.
    function showResult(index) {
      cancelAnimationFrame(frame);
      release();
      setPhase('complete',index);
      say(endings[index].alt);
      const invite = invitation.hidden ? '' : invitation.textContent.trim().replace(/\s+/g,' ')+'. ';
      announcement.textContent = title.textContent+'. '+hint.textContent+' '+invite+find('[data-score]').textContent;
    }
    function reveal(index) {
      results[index].hidden = false;
      branches[index].classList.add('is-found');
      score();
      showResult(index);
    }
    results.forEach((item,i)=>listen(item.querySelector('button'),'click',()=>{
      if (item.hidden) return;
      showResult(i);
      const rect = stage.getBoundingClientRect();
      const nav = scope.querySelector('.case-navigation')?.offsetHeight || 0;
      if (rect.top<nav+60 || rect.bottom>innerHeight)
        stage.closest('.nm-map').scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
    }));

    // Use the same hold duration as the classifier. Here the pointer supplies
    // position directly. Leaving the target or shaking it clears the hold.
    function tick(now) {
      if (phase !== 'running') return;
      const confirmed = stable && stable.since + holdMs <= Math.min(deadline,now);
      paintClock(clamp(deadline-(confirmed ? stable.since + holdMs : now),0,roundMs));
      if (confirmed) return reveal(drag.index);
      if (now >= deadline) return reveal(3);
      if (stable) arc.setAttribute('stroke-dashoffset',1-clamp((now-stable.since)/holdMs,0,1));
      frame = requestAnimationFrame(tick);
    }
    function start() {
      if (phase === 'running') return;
      if (phase !== 'paused') remaining = roundMs;
      deadline = performance.now() + remaining;
      setPhase('running');
      say('Move a prop and hold it still for 0.8 seconds');
      announcement.textContent = Math.ceil(remaining/1000)+' seconds remaining.';
      tick(performance.now());
    }
    function keepStageInView() {
      // Keep the clock and all three handles in the viewport.
      const rect = stage.getBoundingClientRect();
      const nav = scope.querySelector('.case-navigation')?.offsetHeight || 0;
      if (rect.top<nav+52 || rect.bottom>innerHeight-36) {
        stage.closest('.nm-map').scrollIntoView({block:'start',behavior:'instant'});
      }
    }
    listen(play,'click',()=>{
      if (phase === 'running') return pause();
      start();
      keepStageInView();
    });
    listen(retry,'click',()=>{
      // Rewind to the choice. Keep the collection and wait for the next
      // gesture or Start before spending any of the seven seconds.
      play.focus({preventScroll:true});
      setPhase('idle');
      paintClock(roundMs);
      say(initial);
      announcement.textContent = 'Back at the choice. '+initial+'.';
      keepStageInView();
    });
    listen(reset,'click',()=>{
      cancelAnimationFrame(frame);
      release();
      results.forEach((item,i)=>{
        item.hidden = true;
        branches[i].classList.remove('is-found');
      });
      setPhase('idle');
      paintClock(roundMs);
      score();
      say(initial);
      play.focus({preventScroll:true});
      announcement.textContent = 'All four paths are ready to explore.';
    });

    function grasp(button,extra) {
      const rect = button.getBoundingClientRect();
      light(+button.dataset.path);
      const {width,height,left,top} = stage.getBoundingClientRect();
      drag = {button,index:+button.dataset.path,width,height,
        x:rect.left+rect.width/2-left,y:rect.top+rect.height/2-top,moved:false,...extra};
    }
    // Test the cutout centre against the two original character silhouettes,
    // with a small allowance for its edges. The people have no click handler.
    function passengerAt(x,y) {
      const pathPoint = new DOMPoint(x*2048,y*1152);
      return targets.find(el=>{
        const path = el.querySelector('path');
        if (path.isPointInFill(pathPoint)) return true;
        return [[33,0],[-33,0],[0,33],[0,-33]].some(([a,b])=>
          path.isPointInFill(new DOMPoint(pathPoint.x+a,pathPoint.y+b)));
      });
    }
    function move(dx,dy) {
      const {button,index,width:w,height:h} = drag;
      if (!drag.moved) {
        if (Math.hypot(dx,dy)<6) return;
        drag.moved = true;
        light(-1);
        start();
        stage.classList.add(modes[index]);
        button.classList.add('is-moving');
        branches[index].classList.add('is-tracking');
      }
      const x = drag.x+dx, y = drag.y+dy;
      let valid;
      if (index===2) {
        const opening = Math.abs(dx)/w;
        stage.style.setProperty('--slide',Math.min(opening*100,12.4)+'%');
        valid = opening>=.085;
      } else {
        button.style.transform = `translate(${dx}px,${dy}px)`;
        if (index===0) {
          const passenger = passengerAt(x/w,y/h);
          targets.forEach(el=>el.classList.toggle('ready',el===passenger));
          valid = !!passenger;
        } else {
          valid = dy <= -.20*h && x>=0 && x<=w && y>=0;
        }
      }
      // Follow the lifted cutout. For opening doors the feedback belongs in
      // the gap, independent of which leaf the player pulls.
      const radius=clamp(w*.0975,34,108)/2;
      marker.style.left = (index===2 ? 20.2 : clamp(x,radius,w-radius)/w*100)+'%';
      marker.style.top = (index===2 ? 54 : clamp(y,radius,h-radius)/h*100)+'%';
      if (!valid) {
        clearHold();
        say(prompts[index]);
        return;
      }
      const tolerance = Math.max(6,w*.014);
      if (!stable || Math.hypot(x-stable.x,y-stable.y)>tolerance) {
        stable = {x,y,since:performance.now()};
        arc.setAttribute('stroke-dashoffset',1);
      }
      board.classList.add('is-steady');
      say('Hold still for 0.8 seconds');
    }
    function finish() {
      if (!drag) return;
      // A release may land between animation frames at the 800 ms boundary.
      if (phase === 'running') {
        cancelAnimationFrame(frame);
        tick(performance.now());
        if (!drag) return;
      }
      const {index,moved} = drag;
      const early = !!stable;
      release();
      say(early ? 'Hold a little longer until the circle fills' :
        moved ? prompts[index] : prompts[index]+' and hold for 0.8 seconds');
    }
    for (const button of props) {
      const index = +button.dataset.path;
      listen(button,'pointerdown',event=>{
        if (drag || !event.isPrimary || event.button!==0) return;
        const rect = button.getBoundingClientRect();
        const pad = event.pointerType==='touch' ? Math.max(0,(41-rect.width)/2) : 0;
        if (event.clientX<rect.left-pad || event.clientX>rect.right+pad ||
            event.clientY<rect.top-pad || event.clientY>rect.bottom+pad) return;
        event.preventDefault();
        grasp(button,{id:event.pointerId,px:event.clientX,py:event.clientY});
        button.setPointerCapture(event.pointerId);
      });
      listen(button,'pointermove',event=>{
        if (drag?.id===event.pointerId) move(event.clientX-drag.px,event.clientY-drag.py);
      });
      for (const type of ['pointerup','pointercancel','lostpointercapture']) {
        listen(button,type,event=>{
          if (drag?.id!==event.pointerId) return;
          if (type==='pointerup' && drag.moved) move(event.clientX-drag.px,event.clientY-drag.py);
          finish();
        });
      }
      // A held key moves a piece for the same time as a pointer drag.
      // Single taps, key repeats and synthesized clicks cannot skip the hold.
      listen(button,'focus',()=>{
        if (!drag && button.matches(':focus-visible')) say(keys[index]);
      });
      listen(button,'keydown',event=>{
        const key = event.key;
        if (event.ctrlKey || event.altKey || event.metaKey) return;
        const arrow = index===1 ? key==='ArrowUp' : ['ArrowLeft','ArrowRight'].includes(key);
        if (!arrow && key!==' ' && key!=='Enter') return;
        event.preventDefault();
        if (event.repeat || drag) return;
        grasp(button,{key});
        const {width:w,height:h,x,y} = drag;
        if (index===0) move((key==='ArrowRight' ? .844 : .684)*w-x,.62*h-y);
        if (index===1) move(.14*w,-.41*h);
        if (index===2) move((key==='ArrowLeft' ? -.115 : .115)*w,0);
      });
      listen(button,'keyup',event=>{
        if (drag?.key===event.key) { event.preventDefault(); finish(); }
      });
      listen(button,'blur',()=>{
        if (drag?.key && drag.button===button) finish();
      });
    }
    // WebKit does not focus a button on pointer activation.
    listen(document,'keydown',e=>{
      if (e.key==='Escape' && phase==='running' && !document.querySelector('dialog[open]')) pause();
    });
    listen(document,'visibilitychange',()=>{if(document.hidden) pause()});
    listen(window,'blur',pause);
    listen(window,'resize',()=>{if(drag && stage.offsetWidth!==Math.round(drag.width)) pause()});
    if ('IntersectionObserver' in window) {
      const away = new IntersectionObserver(entries=>{
        const offscreen = !entries.at(-1).isIntersecting;
        board.classList.toggle('is-offscreen',offscreen);
        if (offscreen) pause();
      });
      away.observe(find('.nm-start'));
      cleanups.push(()=>away.disconnect());
    }
    cleanups.push(()=>{cancelAnimationFrame(frame);release()});
  }


  // Rotate one sheet, exchanging the visible artwork only when it is edge-on.
  // A second press reverses the turn from the current angle.
  function paperTurn(sheet,cleanups) {
    const [front,back]=sheet.children;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let position=0, target=0, frame=0, last=0;
    function draw() {
      const reverse=position>=.5;
      front.hidden=reverse;
      back.hidden=!reverse;
      const t=position*position*(3-2*position);
      sheet.style.transform=position===target ? '' : 'rotateY('+((t-Number(reverse))*180)+'deg)';
    }
    function advance(now) {
      const step=Math.max(0,now-last)/520;
      position+=clamp(target-position,-step,step);
      last=now;
      draw();
      frame=position===target ? 0 : requestAnimationFrame(advance);
    }
    cleanups.push(()=>cancelAnimationFrame(frame));
    return (reverse,animate=true)=>{
      target=Number(reverse);
      if (!animate || reduced.matches) {
        cancelAnimationFrame(frame);
        frame=0;
        position=target;
        draw();
      } else if (!frame && position!==target) {
        last=performance.now();
        frame=requestAnimationFrame(advance);
      }
    };
  }

  function initPaperFlowers(scope,cleanups) {
    const field=scope.querySelector('.nm-paper-fall');
    if (!field) return;
    // Stagger the loops so there are always a few pieces mid-flight.
    const positions=[[4,48],[10,25],[15,70],[17,12],[25,28],[33,10],[42,20],[51,9],[61,8],[70,12],[81,16],[85,10],[90,46],[95,20],[97,72],[7,84],[87,78],[55,35],[24,5],[12,53],[85,51],[92,64]];
    field.innerHTML=positions.map(([x,y],i)=>{
      const duration=5600+(i*743)%3700;
      return `<i class="${['is-flower','is-petal','is-confetti'][i%3]}" style="left:${x}%;--rest:${y}%;--tilt:${(i*89)%220-110}deg;--fall:${duration}ms;--delay:-${Math.round(duration*y/100)}ms;--drift:${i%2?-1:1};--scale:${.68+(i%5)/10}"></i>`;
    }).join('');
    if (!('IntersectionObserver' in window)) return field.classList.add('is-floating');
    const observer=new IntersectionObserver(entries=>{
      field.classList.toggle('is-floating',entries[0].isIntersecting);
    });
    observer.observe(field);
    cleanups.push(()=>observer.disconnect());
  }


  // The compact menu and the desktop strip share their chapter buttons,
  // current location and links. Listeners are removed with the case page.
  function initChapterIndex(nav, trigger, listen) {
    const compact = matchMedia('(max-width:78em)');
    const overview = nav.querySelector('.case-overview');
    const rows = [overview, ...nav.querySelectorAll('button[data-scroll]')];
    const isOpen = () => trigger.getAttribute('aria-expanded') === 'true';

    function close(restoreFocus = false) {
      if (!isOpen()) return;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus({preventScroll: true});
    }
    function show(keyboard, last = false) {
      if (!compact.matches) return;
      const header = trigger.closest('.case-navigation');
      header.querySelector('.menu-toggle[aria-expanded="true"]')?.click();
      trigger.setAttribute('aria-expanded', 'true');
      const row = last ? rows.at(-1) : nav.querySelector('[aria-current]') || overview;
      nav.scrollTop = Math.max(0, row.offsetTop - (nav.clientHeight - row.offsetHeight) / 2);
      if (keyboard) row.focus({preventScroll: true});
    }
    listen(trigger, 'click', event => isOpen() ? close(true) : show(!event.detail));
    listen(trigger, 'keydown', event => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      show(true, event.key === 'ArrowUp');
    });
    listen(nav, 'keydown', event => {
      if (!isOpen() || event.altKey || event.ctrlKey || event.metaKey) return;
      const i = rows.indexOf(event.target);
      const moves = {
        Home: 0, End: rows.length - 1,
        ArrowDown: (i + 1) % rows.length,
        ArrowUp: (i + rows.length - 1) % rows.length
      };
      const row = rows[moves[event.key]];
      if (!row) return;
      event.preventDefault();
      row.focus({preventScroll: true});
      // Only scroll inside the menu, never the article below the sticky bar.
      if (row.offsetTop < nav.scrollTop) nav.scrollTop = row.offsetTop;
      const bottom = row.offsetTop + row.offsetHeight;
      if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight;
    });
    listen(nav, 'click', event => {
      const row = event.target.closest('button[data-scroll],.case-overview');
      if (!isOpen() || !row || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      close();
      if (row === overview) {
        const title = nav.closest('.case-page-v2').querySelector('h1');
        title.tabIndex = -1;
        title.focus({preventScroll: true});
      }
    });
    const outside = event => {
      if (isOpen() && !trigger.contains(event.target) && !nav.contains(event.target)) close();
    };
    listen(document, 'pointerdown', outside);
    listen(document, 'focusin', outside);
    listen(document, 'keydown', event => {
      if (event.key === 'Escape' && isOpen()) {
        event.preventDefault();
        close(true);
      }
    });
    listen(window, 'hashchange', () => close());
    listen(compact, 'change', () => close());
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

    // Preserve the full-board still until the requested clip has a frame to show.
    const gestures = [...scope.querySelectorAll('.nm-gesture-film video')];
    if (gestures.length) {
      const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries=>{
        for (const entry of entries) if (!entry.isIntersecting) entry.target.pause();
      });
      gestures.forEach(movie=>{
        const frame = movie.parentElement;
        const button = frame.querySelector('[data-gesture]');
        const update = () => {
          const playing = !movie.paused && !movie.ended;
          frame.classList.toggle('is-playing',playing);
          const verb = playing ? 'Pause' : movie.ended ? 'Replay' : movie.currentTime ? 'Resume' : 'Play';
          button.setAttribute('aria-label',`${verb} the ${button.dataset.gesture} demonstration`);
        };
        const fallback = () => {
          frame.classList.remove('is-live','is-playing');
          button.hidden = true;
        };
        listen(button,'click',()=>{
          if (!movie.paused) { movie.pause(); return; }
          gestures.forEach(other=>{ if (other!==movie) other.pause(); });
          if (movie.ended) movie.currentTime = 0;
          movie.play().catch(error=>{ if (error.name!=='AbortError') fallback(); });
        });
        listen(movie,'playing',()=>{frame.classList.add('is-live');update();});
        listen(movie,'pause',update);
        listen(movie,'ended',update);
        listen(movie,'error',fallback);
        if (observer) observer.observe(movie);
      });
      cleanups.push(()=>{
        if (observer) observer.disconnect();
        gestures.forEach(movie=>movie.pause());
      });
    }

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
    const resetScenes = new WeakMap();
    scope.querySelectorAll('[data-nm-switch]').forEach(group => {
      const controls = [...group.querySelectorAll(`button[data-${group.dataset.nmSwitch}]`)];
      const drawing = group.closest('.nm-route')?.querySelector('.nm-set-image');
      const activate = (target,userInput) => {
        if (!controls.includes(target)) return;
        const build = group.dataset.nmSwitch==='build';
        if (!build && target.getAttribute('aria-pressed') === 'true') return;
        if (drawing) drawing.dataset.position = controls.indexOf(target);
        controls.forEach(control => {
          control.setAttribute('aria-pressed', String(control === target));
          const panel = document.getElementById(control.getAttribute('aria-controls'));
          if (control !== target && !panel.hidden) {
            panel.querySelectorAll('video').forEach(movie=>movie.pause());
            resetScenes.get(panel)?.();
          }
          panel.hidden = control !== target;
        });
        if (userInput && build) {
          const stepBox = group.getBoundingClientRect();
          const top = scope.querySelector('.case-navigation')?.offsetHeight || 0;
          const detail = document.getElementById(target.getAttribute('aria-controls')).getBoundingClientRect();
          if (stepBox.top < top || (detail.bottom > innerHeight && stepBox.top > top + 24))
            group.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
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

    // The two sides of the prop link directly to their matching example.
    scope.querySelectorAll('[data-training-link]').forEach(link=>{
      listen(link,'click',()=>{
        const sample = scope.querySelector(`.nm-route button[aria-controls="${link.dataset.trainingLink}"]`);
        if (!sample) return;
        sample.click();
        sample.focus({preventScroll:true});
        const top = scope.querySelector('.case-navigation')?.offsetHeight || 0;
        const heading = sample.closest('.nm-dataset').querySelector('.nm-part');
        const route = sample.closest('.nm-route');
        const anchor = route.getBoundingClientRect().bottom - heading.getBoundingClientRect().top > innerHeight - top - 28 ? route : heading;
        const at = anchor.getBoundingClientRect().top + window.scrollY - top - 16;
        window.scrollTo({top:at,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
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
    // Moving over a study shows notes only. An explicit selection moves
    // one paper piece and restores the previous one, including on touch.
    scope.querySelectorAll('[data-inspector]').forEach(view=>{
      const stage=view.querySelector('.nm-frame');
      const buttons=[...view.querySelectorAll('button[data-item]')];
      const panels=[...view.querySelectorAll('.nm-reading .nm-panel')];
      const reading=view.querySelector('.nm-reading');
      const flip=reading.querySelector('.nm-flip');
      const token=stage.querySelector('.nm-hit-cross');
      const sides=[...reading.querySelectorAll('[data-side]')];
      const isSide=item=>flip && (item===flip.dataset.front || item===flip.dataset.back);
      const itemButton=item=>buttons.find(b=>b.dataset.item===item);
      const face=b=>b===token && view.dataset.preview==='bandage' ? flip.dataset.back : b.dataset.item;
      const turnOnBoard=token && paperTurn(token.querySelector('.nm-token'),cleanups);
      const turnDetail=flip && paperTurn(flip.querySelector('.nm-flip-piece'),cleanups);
      const toggle=view.querySelector('.nm-toggle-door');
      const mother=stage.querySelector('.nm-hit-mother');
      const door=stage.querySelector('.nm-hit-door');
      let pinned='0', shown='0', clicked=null;
      function place(piece,animate=true) {
        view.dataset.preview=piece;
        if (token) {
          turnOnBoard(piece==='bandage',animate);
          token.setAttribute('aria-label',piece==='bandage'
            ? 'Prop, Bandage. Flip to the cross' : 'Prop, Cross. Flip to the bandage');
        }
        if (!door) return;
        const open=piece==='door';
        for(const b of buttons) {
          if(b.dataset.piece==='door') b.setAttribute('aria-expanded',String(open));
        }
        if (!mother) return;
        mother.inert=!open;
        view.classList.toggle('nm-door-shut',!open);
        toggle.textContent=open?'Close the door':'Open the door';
        toggle.setAttribute('aria-expanded',String(open));
      }
      function show(item,pointing=false) {
        for(const b of buttons)b.classList.toggle('nm-pointed',pointing&&face(b)===item);
        if(shown===item)return;
        if(isSide(item))turnDetail(item===flip.dataset.back,Boolean(isSide(shown)));
        shown=item;
        const panelId=itemButton(item).getAttribute('aria-controls');
        panels.forEach(panel=>{panel.hidden=panel.id!==panelId;});
        if(isSide(item)){
          flip.classList.toggle('is-flipped',item===flip.dataset.back);
          sides.forEach(side=>{side.hidden=side.dataset.side!==item;});
        }
      }
      function select(item,piece,pointing=true) {
        pinned=item;
        place(piece,pointing);
        for(const b of buttons)b.setAttribute('aria-pressed',String(face(b)===item));
        show(item,pointing);
      }
      place('');
      resetScenes.set(view.closest('.nm-panel'),()=>{
        clicked=null;
        select('0','',false);
      });
      function revealNotes() {
        const rect=reading.getBoundingClientRect();
        const nav=scope.querySelector('.case-navigation')?.offsetHeight||0;
        const box=stage.getBoundingClientRect();
        // Keep the moving prop on screen even in a short landscape window.
        const pair=view.querySelector('.nm-inspection');
        if (box.top<nav-4 || box.bottom>innerHeight || rect.top>innerHeight-70) {
          if (box.top<nav-4 && box.bottom>innerHeight) return;
          pair.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        } else if(rect.bottom>innerHeight && pair.offsetHeight<innerHeight-nav-10) {
          reading.scrollIntoView({block:'nearest',behavior:'instant'});
        }
      }
      listen(view,'click',ev=>{
        const detail=flip?.contains(ev.target);
        const button=toggle?.contains(ev.target) ? door : ev.target.closest('button[data-item]');
        if(!button && !detail)return;
        stage.classList.add('is-used');
        clicked={x:ev.clientX,y:ev.clientY};
        if (detail || button===token) {
          const from=detail ? shown : face(token);
          const next=from===flip.dataset.front ? flip.dataset.back : flip.dataset.front;
          select(next,itemButton(next).dataset.piece);
        } else {
          const item=button.dataset.item;
          let piece=button.dataset.piece || '';
          if (mother && item===mother.dataset.item) piece='door';
          else if (piece===view.dataset.preview && !isSide(item)) piece='';
          select(item,piece);
        }
        if (!detail) revealNotes();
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
        show(face(b),true);
      });
      listen(view,'pointermove',ev=>{
        if(ev.pointerType!=='mouse')return;
        // A moving cutout can expose a character under a stationary pointer.
        // Keep the chosen note there until the reader actually moves.
        if(clicked && Math.hypot(ev.clientX-clicked.x,ev.clientY-clicked.y)<6)return;
        clicked=null;
        const b=ev.target.closest('button[data-item]');
        if(isSide(shown) && (!b || flip.matches(':focus-visible')))return;
        show(b?face(b):pinned,!!b);
      });
      listen(view,'pointerleave',()=>{clicked=null;show(pinned)});
      listen(view,'focusin',ev=>{
        const b=ev.target.closest('button[data-item]');
        if(b?.matches(':focus-visible'))show(face(b),true);
      });
      listen(view,'focusout',ev=>{if(!flip || ev.relatedTarget!==flip)show(pinned)});
    });
    initRig(scope,listen,cleanups);
    initTimeline(scope,listen,cleanups);

    initPlacementComparison(scope,listen,cleanups);
    initTimingTest(scope,listen,cleanups);
    const programming = scope.querySelector('#nm-programming');
    if (programming) window.NotMineProgramming.init(programming,listen,cleanups);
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
    if (authorship) window.AuthorshipStudy.setup(authorship, listen, cleanups);
    const after=scope.querySelector('.case-v2-after-the-exhibition');
    if(after) window.AfterStudy.setup(after,listen,cleanups);
    const chapterNav = scope.querySelector('.case-nav');
    if (chapterNav) {
      // Secondary sections belong to their preceding chapter. Keep layout reads together.
      const chapters = [...chapterNav.querySelectorAll('[data-scroll]')].map(button =>
        ({button, section: document.getElementById(button.dataset.scroll)})).filter(c => c.section);
      const navigation = chapterNav.closest('.case-navigation');
      const signature = document.querySelector('.site-header .signature');
      const mobileNav = navigation.querySelector('.nm-jump');
      const title = mobileNav.querySelector('.nm-current');
      const projectTitle = title.textContent;
      const overview = chapterNav.querySelector('.case-overview');
      initChapterIndex(chapterNav, mobileNav, listen);
      const bar = scope.querySelector('.case-progress-bar');
      const mobileLine = mobileNav?.querySelector('.nm-chapter-line');
      const opening = scope.querySelector('.case-opening');
      const end = scope.querySelector('.case-closing') || scope.querySelector('.case-story');
      let active = null, percent = -1, fraction = -1;
      const updateReading = () => {
        pageFrame = 0;
        if (disposed) return;
        const line = navigation.offsetHeight + 34;
        const nameRect = signature.getBoundingClientRect();
        const startY = opening.getBoundingClientRect().top;
        const endY = end.getBoundingClientRect().bottom;
        const distance = endY - startY - window.innerHeight;
        const tops = chapters.map(item=>item.section.getBoundingClientRect().top);
        const index = tops.reduce((prev, y, i)=>y <= line ? i : prev,-1);
        const current = chapters[index]?.button;
        const at = distance > 0 ? clamp(-startY / distance, 0, 1) : 1;
        // Hand off the home link as the original signature scrolls out of view.
        navigation.classList.toggle('is-pinned', nameRect.bottom <= nameRect.height / 2);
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
          if (current) {
            title.textContent = current.querySelector('small').textContent.trim() + ' ' + current.querySelector('span').textContent;
            overview.removeAttribute('aria-current');
          } else {
            title.textContent = projectTitle;
            overview.setAttribute('aria-current', 'location');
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
