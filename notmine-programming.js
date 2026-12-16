/* NOT MINE. Only one stage and one code sample are visible at a time.
   The archived sketch is displayed as text. Its demos never request a camera. */
window.NotMineProgramming = (() => {
  'use strict';

  const base = 'assets/not-mine/';
  const sketchURL = base + 'sketch-1cee2f3f.txt';
  const stages = [
    {label:'Animation clips', short:'Clips', tool:'After Effects', image:'ready-subway', demos:['clips']},
    {label:'Click prototype', short:'Clicks', tool:'First p5.js sketch', image:'click-prototype', demos:['branch']},
    {label:'Debugging', short:'Debug', tool:'Timing and retry', demos:['countdown','dialogue']},
    {label:'Model training', short:'Train', tool:'Teachable Machine', image:'class', demos:['mouth']},
    {label:'Camera input', short:'Input', tool:'Revised p5.js sketch', image:'subway-place-retouched', demos:['sequence','camera']}
  ];
  const examples = {
    clips:{
      title:'Where the animation pauses',
      text:'I split the subway animation into <strong>five clips</strong> so I could time the dialogue between them. The protagonist raises her hand and finishes speaking before the man leaves.',
      lines:[773,795], focus:[778,779]
    },
    branch:{
      title:'Two choices on one screen',
      text:'Before I connected the camera, I tested both endings of <em>After the Rain</em> with a click. The sketch checks <strong>which half of the screen</strong> the player chose and plays the corresponding sequence.',
      lines:[1491,1511], focus:[1495,1497], file:'prototype'
    },
    countdown:{
      title:'Decision timer',
      text:'I start the <strong>seven-second countdown</strong> once the clock reaches the corner. Only the party scene takes a different path when time runs out.',
      lines:[85,94], focus:[86]
    },
    dialogue:{
      title:'Dialogue timing',
      text:'Players look down to move a prop. I leave the full line visible for at least <strong>0.8 seconds</strong> so they can look back up. I also estimate reading time at <strong>170 words per minute</strong> and use the longer duration.',
      lines:[1385,1393], focus:[1390]
    },
    mouth:{
      title:'Two placements, one response',
      text:'I trained the model to distinguish <strong>four placements</strong>. Players can put the paper mouth on the speaker or the listener. I add those two confidence scores and reuse the door’s timing check to decide when to play the reply.',
      lines:[2578,2599], focus:[2586,2587]
    },
    sequence:{
      title:'A confirmed move',
      text:'I replaced the click with a <strong>confirmed placement</strong>. The sketch checks which scene is waiting, plays the matching clip once and then displays the dialogue.',
      lines:[1430,1440], focus:[1437,1438]
    },
    camera:{
      title:'Late predictions',
      text:'A prediction can arrive after a scene has changed. I save a <strong>version number</strong> before I send the frame to the model. The sketch checks it again when the result comes back.',
      lines:[3395,3404], focus:[3397,3399]
    }
  };

  // From the earlier click-enabled version, before the camera took over.
  const prototype = `// A click can unlock the action pause only; it never skips clips or dialogue.
function prototypeAction(x, y) {
  if (operatorPaused) return false;
  if (PROTOTYPE_CLICK_TO_CONTINUE && x >= 0 && x <= CANVAS_W && y >= 0 && y <= CANVAS_H) {
    if (isWaitingForAction()) {
      if (sceneConfig().branches) onHealingAction(x < CANVAS_W / 2 ? "A" : "B");
      else onSceneAction();
    }
    else if (state === "TIMEOUT_PREVIEW") resumeTimeoutPreview();
  }
  return false;
}
function mousePressed(event) {
  if (operatorConsumesEvent(event)) return;
  return prototypeAction(mouseX, mouseY);
}
function touchStarted(event) {
  if (operatorConsumesEvent(event)) return;
  const touchPoint = touches && touches[0];
  return prototypeAction(touchPoint ? touchPoint.x : mouseX, touchPoint ? touchPoint.y : mouseY);
}`;

  const prototypeBranches = `    branches: {
      A: { actionLabel: "x_to_bandage", actionClip: "rainBandage", actionSegment: "rainAfterBandage",
        departClip: "rainCareClosing", departSegment: "rainCareEndingDialogue",
        endingSegment: "rainCareNarration", endingName: "Finding My Strength" },
      B: { actionLabel: "x_on_monster", actionClip: "rainResponsibility", actionSegment: "rainAfterResponsibility",
        departClip: "rainResponsibilityClosing", departSegment: "rainResponsibilityEndingDialogue",
        endingSegment: "rainResponsibilityNarration", endingName: "Not My Fault" }
    },
    closingClip: null,`;

  // These are the five exports from SCENE2_FILES (106–112). The gesture
  // already appears in the Animation section as p2-speaking-animation.mp4.
  const clips = [
    {label:'Title', cue:[775], src:base+'clips/2-case.mp4', description:'The title settles above the subway doors.'},
    {label:'Opening', cue:[775,776], src:base+'clips/2-clip1.mp4', description:'The man steps closer. The scene pauses for a choice.'},
    {label:'Gesture', cue:[778,779], src:'assets/p2-speaking-animation.mp4', description:'The protagonist raises her palm. Her reply follows this clip.'},
    {label:'Departure', cue:[780,781], src:base+'clips/2-clip3.mp4', description:'Once she finishes speaking, the man leaves the carriage.'},
    {label:'Closing', cue:[782,783], src:base+'clips/2-clip4.mp4', description:'The protagonist lowers her hands before the final dialogue.'}
  ];
  const sequence = [
    {
      label:'Wait', image:'start', alt:'The subway scene waits for a choice on the magnetic board.',
      lines:[1430,1440], focus:[1437,1438],
      text:'The last frame stays on the board while the sketch waits for the paper mouth.'
    },
    {
      label:'Place the mouth', image:'place', alt:'A hand places the paper mouth on the protagonist’s dress.',
      lines:[2467,2478], focus:[2471,2474],
      text:'Once the mouth stays in place, the sketch checks that the subway scene is still waiting.'
    },
    {
      label:'Reply', image:'response', alt:'The protagonist raises her palm as her response appears beneath the projection.',
      lines:[1486,1497], focus:[1496],
      text:'The protagonist raises her hand. When the clip ends, the sketch displays her words.'
    }
  ];
  const placements = [
    {label:'Seat', x:93.5, y:66, code:10, focus:[2586,2587], text:'The mouth is at rest. The program waits for a move.'},
    {label:'Protagonist', x:62.5, y:65, code:11, focus:[2591,2593], text:'The protagonist speaks when the player places the mouth on her.'},
    {label:'Man', x:77.5, y:63, code:12, focus:[2591,2593], text:'Placing the mouth on the listener cues the same line from the protagonist.'},
    {label:'Off target', x:37, y:36, code:13, focus:[2588,2589], text:'The mouth is out of place. The program keeps waiting.'}
  ];
  const lines = [
    {label:'Short reply', words:'Yes, please.', face:'neutral'},
    {label:'Longer reply', words:'I told you I didn’t want to.', face:'unhappy'}
  ];
  const scenes = [
    {label:'Home', image:'home', state:'WAIT_DOOR', prop:'remove the door'},
    {label:'Subway', image:'subway', state:'WAIT_VOICE', prop:'place the mouth'},
    {label:'Party', image:'party', state:'WAIT_FRIEND', prop:'bring the friend closer', timeout:true},
    {label:'After the Rain', image:'rain', state:'WAIT_HEALING', prop:'choose a side of the cross'}
  ];
  const endings = [
    {
      label:'Bandage', name:'Finding My Strength', file:'rain',
      art:'bandage', focus:[768,770],
      title:'The protagonist considers how she would care for a friend.',
      reply:'If this happened to a friend, what would I tell her?'
    },
    {
      label:'Red X', name:'Not My Fault', file:'quiet',
      art:'cross', focus:[771,773],
      title:'The shadow disappears while the protagonist sits in the rain.',
      reply:'It’s quiet now.'
    }
  ];

  function render({e, p, pic, file}) {
    const external = `href="${e(p.links[2].url)}" target="_blank" rel="noopener noreferrer"`;
    const reference = ({lines,focus}) =>
      `data-nm-lines="${lines.join('-')}" data-focus="${focus.join('-')}"`;
    const link = (ref,name) => `<button type="button" class="nmp-link" ${reference(ref)}
      data-file="${ref.file || 'sketch'}" aria-haspopup="dialog">${name}</button>`;
    const block = (id,item) => {
      const name = item.file==='prototype' ? 'Prototype' : 'sketch.js';
      const span = 'Lines ' + item.lines.join('–');
      return `<div class="nm-code-window" ${reference(item)} data-file="${item.file || 'sketch'}">
        <div class="nm-code-bar">
          <button type="button" data-read-source aria-haspopup="dialog" aria-label="Open ${name} at ${span}">${name} <span>${span}</span></button>
          <button type="button" data-expand-code="code" aria-expanded="false" aria-controls="nmp-code-${id}">Expand code</button>
        </div>
        <pre id="nmp-code-${id}" tabindex="0" role="region" aria-label="${e(stages[id].label)} source excerpt"><code>Loading ${name}…</code></pre>
      </div>`;
    };
    const choices = (name,options,selected=0) => `<div class="nmp-options" role="group" aria-label="${name}">
      ${options.map(({label},i)=>`<button type="button" data-option="${i}" aria-pressed="${i===selected}">${label}</button>`).join('')}
    </div>`;
    const flow = `<div class="nm-build-heading">
        <h3>Five stages of development</h3>
        <a class="nm-follow nm-source" ${external}>p5.js source code</a>
      </div>
      <p>I built a <strong>clickable prototype</strong> in p5.js to test where the animations should pause for dialogue or a decision. After training four models, I replaced each click with a <strong>physical gesture</strong>.</p>
      <div class="nm-build" data-nm-switch="build" role="group" aria-label="Five stages of development">
        ${stages.map((stage,i)=>`<button type="button" data-build="${i}" aria-pressed="${i===0}"
          aria-controls="nm-build-${i}" aria-label="Stage ${i+1}, ${stage.label}">
          <span class="nm-build-stop">0${i+1}</span>
          <span class="nm-build-still">${stage.image ? pic(file(stage.image)) :
            `<span class="nm-build-code" aria-hidden="true"><code>dialogueIndex = 0;
pageIndex = 0;
textPages = [];
lineElapsed = 0;
actionElapsed = 0;
endingElapsed = 0;</code></span>`}</span>
          <span class="nm-build-label"><strong>${stage.label}</strong><small>${stage.tool}</small></span>
          <strong class="nm-build-short">${stage.short}</strong>
        </button>`).join('')}
      </div>`;

    const demoClips = `${choices('Select a subway clip',clips,2)}
      <video class="nmp-film" src="${clips[2].src}" poster="${file('speak')}" muted playsinline preload="none"
        aria-label="${clips[2].description}"></video>
      <div class="nmp-demo-line nmp-clock-run">
        <button type="button" data-clip class="nmp-link">Play clip</button>
        <input type="range" min="0" max="1" step=".001" value="0" aria-label="Position in the selected clip">
        <span data-elapsed></span>
      </div>
      <p class="nmp-status" role="status">${clips[2].description}</p>`;

    const branch = `<div class="nmp-choice" role="group" aria-label="Choose the left or right half of the scene">
        <div class="nmp-choice-picture">
          ${pic(file('ready-rain'),'The protagonist sits in the rain with the shadow behind her.')}
          <video muted playsinline preload="none" hidden></video>
        </div>
        ${endings.map((item,i)=>`<button type="button" data-side="${i}"
          aria-label="${i?'Right':'Left'} half, ${item.label}">
          <span>${pic('assets/cases/p2-evidence-'+item.art+'.png')}${item.label}</span>
        </button>`).join('')}
      </div>
      <div class="nmp-demo-line" data-result hidden>
        <strong></strong>
        <button type="button" class="nmp-link" data-clip>Play clip</button>
        <button type="button" class="nmp-link" data-retry-branch>Try again</button>
      </div>
      <p class="nmp-status" role="status">Click the left half of the scene for the bandage or the right half for the red X</p>`;

    const dialogue = `${choices('Compare two lines from the party',lines)}
      <div class="nmp-dialogue-paper">
        ${lines.map((line,i)=>`<img src="${base}party-${line.face}.png" width="1240" height="1167" loading="lazy" decoding="async" alt="" ${i?'hidden':''}>`).join('')}
        <div><strong>Protagonist</strong><span data-speech></span></div>
      </div>
      <div class="nmp-demo-line">
        <button type="button" data-run class="nmp-link">Play line</button>
        <span data-duration></span>
      </div>
      <div class="nmp-bars">
        ${['Text reveal and hold','Reading time'].map(title=>`<div><span>${title}</span><span class="nmp-track"><span></span></span><strong></strong></div>`).join('')}
      </div>
      <p class="nmp-status" aria-live="polite" aria-atomic="true"></p>`;

    const countdown = `${choices('Compare scenes at the end of the countdown',scenes,2)}
      <div class="nmp-clock-scene">
        ${scenes.map((scene,i)=>`<div ${i===2?'':'hidden'}>${pic(file('ready-'+scene.image),scene.label+' at the choice point')}</div>`).join('')}
        <span class="nmp-clock" aria-hidden="true">
          ${['face','minute','hour'].map(layer=>`<img src="${base}alarm-${layer}.png" width="368" height="360" loading="lazy" alt="">`).join('')}
        </span>
      </div>
      <div class="nmp-demo-line nmp-clock-run">
        <button type="button" data-run class="nmp-link">Play timer</button>
        <input type="range" min="0" max="9.3" step="0.1" value="0" aria-label="Seconds since the choice appeared">
        <span data-duration></span>
      </div>
      <p class="nmp-status" aria-live="polite" aria-atomic="true"></p>`;

    const mouth = `${choices('Move the mouth to a training position',placements)}
      <div class="nmp-mouth-scene">
        ${pic(file('ready-subway'),'A subway scene with the protagonist between two passengers.')}
        <span class="nmp-mouth" aria-hidden="true">${pic(base+'piece-mouth.png')}</span>
      </div>
      <div class="nmp-placement"><span>Drag the paper mouth</span><code data-label></code></div>
      <p class="nmp-status" role="status"></p>`;

    const trace = `${choices('Follow the paper mouth through the sketch',sequence)}
      <div class="nmp-steps">
        ${sequence.map(({image,alt},i)=>`<div ${i?'hidden':''}>${pic(file('subway-'+image+'-retouched'),alt)}</div>`).join('')}
      </div>
      <p class="nmp-status" role="status"></p>`;

    const camera = `${choices('Simulate the moment a prediction returns',[{label:'Stay at the party'},{label:'Switch scenes'}],1)}
      <div class="nmp-snapshots">
        <figure>${pic(file('move-party'),'The friend prop enters the party scene.')}
          <figcaption>Frame sent<strong>Party</strong></figcaption>
        </figure>
        <figure>
          ${pic(file('ready-rain'),'After the Rain is now on screen.')}
          <figcaption>Result arrives<strong data-destination></strong></figcaption>
        </figure>
      </div>
      <div class="nmp-comparison">
        <span><code>stamp = 1</code></span>
        <span><code data-version>generation = 2</code></span>
      </div>
      <p class="nmp-status" aria-live="polite" aria-atomic="true"></p>`;

    const demo = {clips:demoClips,branch,countdown,dialogue,mouth,sequence:trace,camera};
    const extra = {
      clips:link({lines:[106,112],focus:[109]},'View the clip filenames'),
      countdown:`<ol class="nmp-phases" aria-label="Timing from the moment a player can act">
          <li>Prompt<strong>1.0 s</strong></li>
          <li>Clock enters<strong>1.3 s</strong></li>
          <li>Countdown<strong>7.0 s</strong></li>
        </ol>${link({lines:[1194,1217],focus:[1205,1207]},'View the retry code')}`,
      branch:link({lines:[1499,1507],focus:[1500,1503]},'How the installation locks a choice'),
      mouth:link({file:'metadata',lines:[1,16],focus:[10,13]},'View the exported model labels')
    };
    const panels = stages.map(({label,tool,demos},i)=>{
      const main = examples[demos[0]];
      const heading = demos.length===1 ? `<h4>${main.title}</h4>` :
        `<div class="nmp-topics" role="group" aria-label="${label} examples">
          ${demos.map((id,j)=>`<button type="button" data-topic="${id}" aria-pressed="${j===0}"
            aria-controls="nmp-description-${id} nmp-demo-${id}">${examples[id].title}</button>`).join('')}
        </div>`;
      return `<div class="nm-build-detail" id="nm-build-${i}" role="region" aria-label="${label}" ${i===0?'':'hidden'}>
        <div class="nm-build-note">
          <span class="nm-build-meta">${tool}</span>
          <div class="nmp-heading"><span aria-hidden="true">0${i+1}</span>${heading}</div>
          ${demos.map((id,j)=>`<div id="nmp-description-${id}" data-note="${id}" ${j?'hidden':''}>
            <p>${examples[id].text}</p>${extra[id]||''}
          </div>`).join('')}
        </div>
        ${block(i,main)}
        ${demos.map((id,j)=>`<div class="nmp-demo" data-study="${id}" id="nmp-demo-${id}" ${j?'hidden':''}>${demo[id]}</div>`).join('')}
      </div>`;
    }).join('');
    return `${flow}
      ${panels}
      <p class="nmp-testing">I tested repeated gestures, restarts and interruptions with simulated inputs. The sketch passed <strong>21 story checks</strong> and <strong>58 camera checks</strong>.</p>
      <dialog class="nmp-reader" aria-labelledby="nmp-reader-title">
        <div class="nmp-reader-head">
          <strong id="nmp-reader-title">sketch.js</strong>
          <a ${external}>Open in p5.js</a>
          <button type="button" data-close>Close</button>
        </div>
        <pre tabindex="0" role="region" aria-label="Complete p5.js sketch"><code></code></pre>
      </dialog>`;
  }

  function showLines(code, rows, first=1) {
    const source = document.createDocumentFragment();
    rows.forEach((text,i)=>{
      const row = document.createElement('span');
      row.dataset.number = first+i;
      row.textContent = text + (i===rows.length-1 ? '' : '\n');
      source.append(row);
    });
    code.replaceChildren(source);
  }

  function markLines(pre,range) {
    const [start,end=start] = range;
    pre.querySelectorAll('.nmp-hit').forEach(row=>row.classList.remove('nmp-hit'));
    for (let i=start;i<=end;i++) pre.querySelector(`[data-number="${i}"]`)?.classList.add('nmp-hit');
    const hit = pre.querySelector('.nmp-hit');
    if (!hit || !pre.clientHeight) return;
    // Scroll the code pane alone, without moving the page or the active example.
    const limit = pre.querySelector(`[data-number="${end}"]`) || hit;
    const bounds = hit.getBoundingClientRect();
    const offset = bounds.top - pre.getBoundingClientRect().top - pre.clientTop + pre.scrollTop;
    const height = limit.getBoundingClientRect().bottom - bounds.top;
    const line = parseFloat(getComputedStyle(pre).lineHeight);
    // Keep the first visible statement intact, even when a line wraps on mobile.
    const roomAbove = Math.max(0,(pre.clientHeight-height)/2)+line*.55;
    let first = hit;
    while (first.previousElementSibling &&
        bounds.top-first.previousElementSibling.getBoundingClientRect().top <= roomAbove) {
      first=first.previousElementSibling;
    }
    pre.scrollTop = Math.max(0,offset + first.getBoundingClientRect().top - bounds.top);
  }

  const rangeOf = value => value.split('-').map(Number);

  function initSource(root,listen,cleanups) {
    const dialog = root.querySelector('dialog');
    const pre = dialog.querySelector('pre');
    const windows = root.querySelectorAll('.nm-code-window');
    const controller = new AbortController();
    const files = {prototype:prototype.split('\n'), branches:prototypeBranches.split('\n')};
    const names = {prototype:'Prototype', branches:'Prototype', metadata:'metadata.json', sketch:'sketch.js'};

    function draw(view) {
      const {file,nmLines,focus}=view.dataset;
      if (!files[file]) return;
      const [from,to]=rangeOf(nmLines);
      const rows=file==='sketch' ? files.sketch.slice(from-1,to) : files[file];
      showLines(view.querySelector('code'),rows,from);
      markLines(view.querySelector('pre'),rangeOf(focus));
    }

    // Each stage has just one code pane. Remember the active source lines
    // for each demo so a paused example also restores its matching code.
    function selectLines(study,lines,focus,file='sketch') {
      study.dataset.range=lines.join('-');
      study.dataset.focus=focus.join('-');
      study.dataset.file=file;
      if (study.hidden) return;
      const view=study.closest('.nm-build-detail').querySelector('.nm-code-window');
      view.dataset.focus=study.dataset.focus;
      if (view.dataset.nmLines!==study.dataset.range || view.dataset.file!==file) {
        view.dataset.nmLines=study.dataset.range;
        view.dataset.file=file;
        const read=view.querySelector('[data-read-source]');
        const label='Lines '+lines.join('–');
        read.querySelector('span').textContent=label;
        read.setAttribute('aria-label','Open '+names[file]+' at '+label);
        draw(view);
      } else {
        markLines(view.querySelector('pre'),focus);
      }
    }

    const show = ref=>{
      const {file,nmLines,focus}=ref.dataset;
      const [start,end]=rangeOf(nmLines);
      const title=file==='metadata'?names[file]:names[file]+'   '+start+'–'+end;
      dialog.querySelector('strong').textContent=title;
      dialog.querySelector('a').hidden=file!=='sketch';
      pre.setAttribute('aria-label',file==='sketch'?'Complete p5.js sketch':title);
      if (pre.dataset.file!==file) {
        showLines(pre.firstElementChild,files[file],file==='prototype'||file==='branches'?start:1);
        pre.dataset.file=file;
      }
      dialog.showModal();
      pre.scrollLeft=0;
      markLines(pre,rangeOf(focus));
      pre.focus({preventScroll:true});
    };
    listen(dialog.querySelector('[data-close]'),'click',()=>dialog.close());
    listen(dialog,'click',event=>{
      if (event.target!==dialog) return;
      const rect=dialog.getBoundingClientRect();
      if (event.clientX<rect.left || event.clientX>rect.right ||
          event.clientY<rect.top || event.clientY>rect.bottom) dialog.close();
    });
    const buttons=root.querySelectorAll('[data-read-source],button[data-nm-lines]');
    buttons.forEach(button=>{
      const ref=button.closest('[data-nm-lines]');
      button.disabled=!files[ref.dataset.file];
      listen(button,'click',()=>show(ref));
    });
    cleanups.push(()=>{
      controller.abort();
      if (dialog.open) dialog.close();
    });
    listen(root,'click',event=>{
      const collapsed=event.target.closest('[data-expand-code][aria-expanded="false"]');
      if (collapsed) {
        const block=collapsed.closest('.nm-code-window');
        markLines(block.querySelector('pre'),rangeOf(block.dataset.focus));
      }
    });
    windows.forEach(draw);
    fetch(sketchURL,{signal:controller.signal})
      .then(response=>{
        if (!response.ok) throw new Error('Sketch unavailable');
        return response.text();
      })
      .then(text=>{
        if (controller.signal.aborted) return;
        const rows=text.trimEnd().split(/\r?\n/);
        if (!rows[3394]?.includes('await predict')) throw new Error('Sketch version mismatch');
        const encoded=text.match(/const ACT2_CAMERA_MODEL = [\s\S]*?base64,([^"]+)/)[1];
        files.metadata=JSON.stringify(JSON.parse(atob(encoded)),null,2).split('\n');
        files.sketch=rows;
        windows.forEach(draw);
        buttons.forEach(button=>button.disabled=false);
      })
      .catch(()=>{
        if (controller.signal.aborted) return;
        windows.forEach(view=>{
          if (files[view.dataset.file]) return;
          view.querySelector('code').textContent='Use the p5.js source code link above to view the sketch.';
          view.querySelector('[data-expand-code]').hidden=true;
        });
        buttons.forEach(button=>{if (button.disabled) button.hidden=true;});
      });
    return selectLines;
  }

  // The two replies fit on one line in the game. Use its character and reading
  // clocks (sketch.js 69–79, 1368–1393) without instantiating a p5 canvas.
  function lineTiming(text) {
    let next = 180;
    const letters = Array.from(text,ch=>{
      const at = next;
      next += 1000 / 32;
      if (/[.!?…]/.test(ch)) next += 170;
      else if (/[,;:]/.test(ch)) next += 90;
      return {ch,at};
    });
    const reveal = letters[letters.length-1].at + 90 + 800;
    const reading = 180 + text.trim().split(/\s+/).length / 170 * 60000 + 350;
    return {letters,reveal,reading,duration:Math.max(reveal,reading)};
  }

  // Both clocks run only on request and suspend on navigation or a hidden tab.
  function player(study,name,paint,listen,cleanups) {
    const button = study.querySelector('[data-run]');
    let elapsed = 0, duration = 0, frame = 0, start;
    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
      button.textContent = (elapsed && elapsed<duration ? 'Resume ' : 'Play ')+name;
    }
    function tick(now) {
      elapsed = Math.min(duration,Math.max(0,now-start));
      paint(elapsed,duration);
      if (elapsed<duration) frame=requestAnimationFrame(tick);
      else {
        pause();
        button.textContent='Replay '+name;
      }
    }
    listen(button,'click',()=>{
      if (frame) return pause();
      if (elapsed>=duration) elapsed=0;
      start=performance.now()-elapsed;
      button.textContent='Pause '+name;
      tick(performance.now());
    });
    listen(study,'nmp-pause',()=>{ if (frame) pause(); });
    cleanups.push(pause);
    return (total,progress=total)=>{
      duration=total;
      elapsed=progress;
      pause();
      paint(elapsed,duration);
    };
  }

  function initDialogue(study,choose,listen,cleanups,selectLines) {
    const paper=study.querySelector('.nmp-dialogue-paper');
    const speech=paper.querySelector('[data-speech]');
    const barRows=study.querySelectorAll('.nmp-bars > div');
    const time=study.querySelector('[data-duration]');
    const status=study.querySelector('.nmp-status');
    const seconds=ms=>(ms/1000).toFixed(2)+' s';
    const timings=lines.map(line=>lineTiming(line.words));
    const maximum=Math.max(...timings.map(t=>t.duration));
    let timing;
    const set = player(study,'line',(now,total)=>{
      timing.letters.forEach(({at},i)=>{
        speech.children[i].style.opacity=Math.min(1,Math.max(0,(now-at)/90));
      });
      time.textContent=seconds(now)+' of '+seconds(total);
      barRows.forEach((bar,i)=>{
        const limit=i ? timing.reading : timing.reveal;
        bar.style.setProperty('--elapsed',Math.min(now/limit,1));
      });
    },listen,cleanups);
    choose(study,0,index=>{
      const line=lines[index];
      timing=timings[index];
      speech.setAttribute('aria-label',line.words);
      paper.querySelectorAll('img').forEach((im,i)=>im.hidden=i!==index);
      speech.replaceChildren(...timing.letters.map(({ch})=>{
        const letter=document.createElement('span');
        letter.setAttribute('aria-hidden','true');
        letter.textContent=ch;
        return letter;
      }));
      const longer=timing.reveal>timing.reading ? 0 : 1;
      [timing.reveal,timing.reading].forEach((ms,i)=>{
        barRows[i].classList.toggle('is-longer',i===longer);
        barRows[i].style.setProperty('--length',ms/maximum);
        barRows[i].querySelector('strong').textContent=seconds(ms);
      });
      status.textContent=longer ?
        `The reading time is longer, so this line stays on screen for ${seconds(timing.duration)}.` :
        `The extra hold after the last letter brings this reply to ${seconds(timing.duration)}.`;
      selectLines(study,examples.dialogue.lines,[1390+longer]);
      set(timing.duration);
    });
  }

  // Reproduce the canvas clock from sketch.js 85–94 and 2359–2393. The
  // seven seconds begin only after the clock has reached its corner.
  function initCountdown(study,choose,listen,cleanups,selectLines) {
    const range=study.querySelector('input');
    const clock=study.querySelector('.nmp-clock');
    const time=study.querySelector('[data-duration]');
    const status=study.querySelector('.nmp-status');
    const phases=study.closest('.nm-build-detail').querySelectorAll('.nmp-phases li');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const grace=1000, fade=650, move=650, countdown=7000;
    const start=grace+fade+move, total=start+countdown;
    const ease=value=>{
      const k=Math.max(0,Math.min(1,value));
      return k*k*(3-2*k);
    };
    let scene,phase;
    const set = player(study,'timer',now=>{
      const travel=reduce.matches ? 1 : ease((now-grace-fade)/move);
      const destination=scene.image==='subway' ? 1120-96 : 96;
      const progress=Math.max(0,(now-start)/countdown);
      const position=now<grace ? 0 : now<start ? 1 : now<total ? 2 : 3;
      range.value=now/1000;
      range.style.setProperty('--run',now/total*100+'%');
      time.textContent=(Math.floor(now/100)/10).toFixed(1)+' / 9.3 s';
      range.setAttribute('aria-valuetext',range.value+' seconds elapsed');
      clock.style.opacity=ease((now-grace)/fade);
      clock.style.left=(560+(destination-560)*travel)/1120*100+'%';
      clock.style.top=(317+(112-317)*travel)/634*100+'%';
      clock.style.width=(280-152*travel)*2346/1692/1120*100+'%';
      clock.children[1].style.transform=`rotate(${720*progress}deg)`;
      clock.children[2].style.transform=`rotate(${60*progress}deg)`;
      if (phase===position) return;
      phase=position;
      phases.forEach((el,i)=>el.classList.toggle('is-current',i===Math.min(phase,2)));
      if (phase<3) {
        const message=['The prompt appears.','The clock fades in and moves to the corner.','The seven-second countdown begins.'][phase];
        status.innerHTML=`<strong>${message}</strong> The player can ${scene.prop}.`;
        selectLines(study,[85,94],[[86],[87,88],[89]][phase]);
      } else if (scene.timeout) {
        status.innerHTML='<strong>The story continues.</strong> The acquaintance leads the protagonist away. The scene then returns to the choice.';
        selectLines(study,[1509,1527],[1515,1517]);
      } else {
        status.innerHTML=`<strong>The clock stops.</strong> The player can still ${scene.prop}. The scene stays in <code>${scene.state}</code>.`;
        selectLines(study,[1509,1527],[1513]);
      }
    },listen,cleanups);
    listen(range,'input',()=>set(total,Math.round(range.valueAsNumber*1000)));
    choose(study,2,i=>{
      scene=scenes[i];
      phase=undefined;
      study.querySelectorAll('.nmp-clock-scene > div').forEach((el,n)=>el.hidden=n!==i);
      // Keep the same moment visible when the reader compares scenes.
      set(total,Math.round(range.valueAsNumber*1000));
    });
  }

  // Source clips are requested on demand. One control drives the visible
  // movie, even when the selected clip or prototype branch changes.
  function clipPlayer(study,listen) {
    const movie=study.querySelector('video');
    const play=study.querySelector('[data-clip]');
    const slider=study.querySelector('input[type="range"]');
    const time=study.querySelector('[data-elapsed]');
    let target=null;
    const update=()=>{
      play.textContent=movie.ended ? 'Replay clip' : !movie.paused ? 'Pause clip' :
        movie.currentTime ? 'Resume clip' : 'Play clip';
      if (!slider) return;
      const total=movie.duration;
      const percent=Number.isFinite(total) && total>0 ? movie.currentTime/total : 0;
      slider.value=percent;
      slider.style.setProperty('--run',percent*100+'%');
      const elapsed=movie.currentTime.toFixed(1)+' s';
      time.textContent=elapsed;
      slider.setAttribute('aria-valuetext',elapsed);
    };
    const start=async()=>{
      try { await movie.play(); }
      catch (error) {
        if (error.name!=='AbortError' && !movie.paused) movie.pause();
        update();
      }
    };
    const toggle=()=>movie.paused?start():movie.pause();
    listen(play,'click',toggle);
    listen(movie,'click',toggle);
    for (const type of ['loadedmetadata','play','pause','ended','timeupdate','seeked']) listen(movie,type,update);
    if (slider) {
      const seek=()=>{
        if (target===null || !Number.isFinite(movie.duration)) return;
        movie.currentTime=target*movie.duration;
        target=null;
        update();
      };
      listen(movie,'loadedmetadata',seek);
      listen(slider,'input',()=>{
        movie.pause();
        target=slider.valueAsNumber;
        if (!movie.readyState) movie.preload='auto';
        seek();
      });
    }
    listen(movie,'error',()=>{
      if (movie.hasAttribute('src')) study.querySelector('.nmp-status').textContent='This clip could not load. Select it again to retry.';
    });
    listen(study,'nmp-pause',()=>movie.pause());
    update();
    return (src,label)=>{
      movie.pause();
      target=null;
      movie.removeAttribute('poster');
      movie.setAttribute('aria-label',label);
      movie.src=src;
      movie.load();
      update();
      start();
    };
  }

  function initClips(study,choose,listen,selectLines) {
    const play=clipPlayer(study,listen);
    choose(study,2,(index,user)=>{
      const clip=clips[index];
      study.querySelector('.nmp-status').textContent=clip.description;
      study.closest('.nm-build-detail').querySelector('[data-note="clips"] button').dataset.focus=107+index;
      selectLines(study,examples.clips.lines,clip.cue);
      if (user) play(clip.src,clip.description);
    });
  }

  function initBranches(study,listen,selectLines) {
    const play=clipPlayer(study,listen);
    const stage=study.querySelector('.nmp-choice');
    const sides=stage.querySelectorAll('button');
    const movie=stage.querySelector('video');
    const still=stage.querySelector('.nmp-choice-picture img');
    const result=study.querySelector('[data-result]');
    const retry=result.querySelector('[data-retry-branch]');
    const caption=study.querySelector('.nmp-status');
    const prompt=caption.textContent;
    let current=-1;
    const initial=()=>{
      const prior=current;
      current=-1;
      movie.pause();
      movie.hidden=true;
      still.hidden=false;
      result.hidden=true;
      sides.forEach(button=>{ button.hidden=false; });
      caption.textContent=prompt;
      selectLines(study,examples.branch.lines,examples.branch.focus,'prototype');
      if (prior>=0) sides[prior].focus({preventScroll:true});
    };
    listen(retry,'click',initial);
    sides.forEach((button,i)=>listen(button,'click',()=>{
      if (current!==-1) return;
      current=i;
      const ending=endings[i];
      sides.forEach(side=>{ side.hidden=true; });
      still.hidden=true;
      movie.hidden=false;
      result.hidden=false;
      result.querySelector('strong').textContent=ending.name;
      caption.textContent='“'+ending.reply+'”';
      selectLines(study,[767,775],ending.focus,'branches');
      play(base+ending.file+'.mp4',ending.title);
      retry.focus({preventScroll:true});
    }));
    initial();
  }

  // Only the paper piece captures a drag. The four placement buttons give
  // keyboard and touch users the same destinations without requiring precision.
  function initMouth(study,choose,listen,selectLines) {
    const scene=study.querySelector('.nmp-mouth-scene');
    const mouth=scene.querySelector('.nmp-mouth');
    const label=study.querySelector('[data-label]');
    const status=study.querySelector('.nmp-status');
    const metadata=study.closest('.nm-build-detail').querySelector('[data-file="metadata"]');
    const labels=['mouth_idle','mouth_on_grandma','mouth_on_man','mouth_invalid'];
    let active=0, drag=null;
    const move=(x,y)=>{
      mouth.style.setProperty('--mouth-x',x+'%');
      mouth.style.setProperty('--mouth-y',y+'%');
    };
    const pick=choose(study,0,index=>{
      active=index;
      const option=placements[index];
      move(option.x,option.y);
      label.textContent=labels[index];
      status.textContent=option.text;
      metadata.dataset.focus=option.code;
      selectLines(study,examples.mouth.lines,option.focus);
    });
    const resolve=(x,y)=>{
      if (x>86 && y>48 && y<80) return 0;
      if (y>29 && y<86) {
        if (x>=55 && x<70) return 1;
        if (x>=70 && x<=84) return 2;
      }
      return 3;
    };
    function position(event) {
      const box=scene.getBoundingClientRect();
      return {
        x:Math.max(4,Math.min(96,100*(event.clientX-box.left)/box.width)),
        y:Math.max(7,Math.min(93,100*(event.clientY-box.top)/box.height))
      };
    }
    listen(mouth,'pointerdown',event=>{
      if (event.button!==0 || !event.isPrimary || drag!==null) return;
      event.preventDefault();
      drag=event.pointerId;
      mouth.setPointerCapture(drag);
      mouth.classList.add('is-moving');
    });
    listen(mouth,'pointermove',event=>{
      if (drag!==event.pointerId) return;
      const {x,y}=position(event);
      move(x,y);
    });
    function finish(event) {
      if (drag===null || (event.pointerId!==undefined && drag!==event.pointerId)) return;
      const id=drag;
      drag=null;
      if (mouth.hasPointerCapture(id)) mouth.releasePointerCapture(id);
      mouth.classList.remove('is-moving');
      if (event.type==='pointerup') {
        const {x,y}=position(event);
        pick(resolve(x,y));
      } else pick(active);
    }
    for (const type of ['pointercancel','pointerup','lostpointercapture']) listen(mouth,type,finish);
    listen(study,'nmp-pause',finish);
  }

  function initSequence(study,choose,selectLines) {
    const frames=study.querySelectorAll('.nmp-steps > div');
    choose(study,0,index=>{
      const step=sequence[index];
      frames.forEach((frame,i)=>frame.hidden=i!==index);
      study.querySelector('.nmp-status').textContent=step.text;
      selectLines(study,step.lines,step.focus);
    });
  }

  function initCamera(study,choose,selectLines) {
    const target=study.querySelector('.nmp-snapshots figure:last-child img');
    const status=study.querySelector('.nmp-status');
    choose(study,1,index=>{
      const changed=index===1;
      const scene=scenes[changed ? 3 : 2];
      target.src=base+'ready-'+scene.image+'.webp';
      target.alt=scene.label+' at the choice point';
      study.querySelector('[data-destination]').textContent=scene.label;
      study.querySelector('[data-version]').textContent=changed ? 'generation = 2' : 'generation = 1';
      status.innerHTML=changed ?
        '<strong>Versions differ.</strong> The program discards the friend’s placement. The new scene is waiting for the cross.' :
        '<strong>Versions match.</strong> This reading can count toward the 0.8 seconds the friend needs to stay in place.';
      selectLines(study,examples.camera.lines,changed ? [3397,3399] : [3402,3404]);
    });
  }

  function init(root,listen,cleanups) {
    const selectLines=initSource(root,listen,cleanups);
    const studies=[...root.querySelectorAll('[data-study]')];
    const study=name=>root.querySelector(`[data-study="${name}"]`);
    const pause=el=>el.dispatchEvent(new Event('nmp-pause'));
    const pauseAll=()=>studies.forEach(pause);

    function selectGroup(buttons,initial,update) {
      const select=(index,user=false)=>{
        buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
        update(index,user);
      };
      buttons.forEach((button,i)=>{
        listen(button,'click',()=>select(i,true));
        listen(button,'keydown',event=>{
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          const last=buttons.length-1;
          const to={ArrowLeft:i===0?last:i-1,ArrowRight:i===last?0:i+1,Home:0,End:last}[event.key];
          if (!Number.isInteger(to)) return;
          event.preventDefault();
          buttons[to].focus({preventScroll:true});
          select(to,true);
        });
      });
      select(initial);
      return select;
    }
    const choose=(demo,initial,update)=>selectGroup([...demo.querySelectorAll('[data-option]')],initial,update);
    initClips(study('clips'),choose,listen,selectLines);
    initBranches(study('branch'),listen,selectLines);
    initDialogue(study('dialogue'),choose,listen,cleanups,selectLines);
    initCountdown(study('countdown'),choose,listen,cleanups,selectLines);
    initMouth(study('mouth'),choose,listen,selectLines);
    initSequence(study('sequence'),choose,selectLines);
    initCamera(study('camera'),choose,selectLines);

    function sync(demo) {
      const {range,focus,file}=demo.dataset;
      selectLines(demo,rangeOf(range),rangeOf(focus),file);
    }
    root.querySelectorAll('.nmp-topics').forEach(group=>{
      const buttons=[...group.querySelectorAll('button')];
      selectGroup(buttons,0,index=>{
        buttons.forEach(({dataset:{topic}},i)=>{
          const demo=study(topic);
          if (i!==index && !demo.hidden) pause(demo);
          demo.hidden=i!==index;
          root.querySelector(`[data-note="${topic}"]`).hidden=demo.hidden;
        });
        sync(study(buttons[index].dataset.topic));
      });
    });

    // The shared case navigation activates the stage before these handlers.
    const flow=root.querySelector('.nm-build');
    function activate() {
      for (const demo of studies) {
        if (demo.closest('[hidden]')) pause(demo);
        else sync(demo);
      }
    }
    listen(flow,'click',event=>{ if (event.target.closest('[data-build]')) activate(); });
    listen(flow,'keydown',event=>{ if (event.defaultPrevented) activate(); });
    listen(document,'visibilitychange',()=>{ if (document.hidden) pauseAll(); });
    listen(root,'click',event=>{ if (event.target.closest('[aria-haspopup="dialog"]')) pauseAll(); });
    if ('IntersectionObserver' in window) {
      const observer=new IntersectionObserver(entries=>{
        for (const entry of entries) if (!entry.isIntersecting) pause(entry.target);
      });
      studies.forEach(el=>observer.observe(el));
      cleanups.push(()=>observer.disconnect());
    }
    cleanups.push(pauseAll);
  }
  return {render,init};
})();
