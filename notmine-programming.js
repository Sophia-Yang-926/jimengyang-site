/* NOT MINE. A scene's video, timing and camera events share one source pane.
   References are line numbers in the archived sketch or the earlier prototype. */
window.NotMineProgramming = (() => {
  'use strict';

  const base = 'assets/not-mine/';
  const sketchURL = base + 'sketch-1cee2f3f.txt';
  const stages = [
    {id:'clips',label:'Video playback',short:'Clips',tool:'After Effects and p5.js',
      title:'From video files to a scene',
      text:'I exported the subway scene as <strong>five clips</strong>. In p5.js, I used <code>createVideo()</code> to load each file and drew its frames onto the canvas. The <code>onended</code> callback holds the last frame so a character can speak or wait for a move.'},
    {id:'branch',label:'Click prototype',short:'Clicks',tool:'First p5.js sketch',
      title:'Testing two endings with a click',
      text:'I tested the two endings of <em>After the Rain</em> before connecting the camera. The sketch checks <strong>which half of the screen</strong> the player clicked, then looks up the animation and dialogue for that choice.'},
    {id:'timing',label:'Scene timing',short:'Timing',tool:'Dialogue and decisions',
      title:'Time to read and respond',
      text:'Players look down to move the props. I allowed time to read at <strong>170 words per minute</strong> and left the full line visible for at least <strong>0.8 seconds</strong>. Players can act as soon as the prompt appears, before the seven-second countdown begins.'},
    {id:'model',label:'Model integration',short:'Models',tool:'Teachable Machine in p5.js',
      title:'Connecting the models to p5.js',
      text:'I loaded each scene’s <strong>model, weights and labels</strong> with <code>tmImage.loadFromFiles()</code>. The model scores each camera frame. My p5.js code checks for a steady move, plays the matching animation and starts the dialogue <strong>when the clip ends</strong>.'},
    {id:'camera',label:'Camera input',short:'Camera',tool:'Scene changes',
      title:'Keeping camera input in sync',
      text:'A prediction can arrive after the story has moved on. I save the <strong>scene version</strong> before asking the model to read a frame, then check it when the result comes back. If the scene has changed, p5.js discards the result.'}
  ];

  // The source menu doubles as the readout for the active playback event.
  const sources = {
    clips:[
      ['Video files',106,112,109],
      ['Load videos',976,993,979,985],
      ['Play in order',1176,1187,1181,1186],
      ['Scene cues',773,795,778,779],
      ['Play a clip',1263,1297,1286,1288],
      ['Hold the last frame',1307,1321,1313,1315],
      ['Draw to the canvas',2051,2061,2058,2060]
    ],
    branch:[
      ['Read the click',1491,1511,1495,1497,'prototype'],
      ['Choose an ending',767,775,768,770,'branches']
    ],
    timing:[
      ['Reading time',1385,1394,1389,1392],
      ['Reveal letters',1367,1384,1379,1381],
      ['Advance dialogue',1099,1111,1100,1103],
      ['Clock settings',85,94,86,89],
      ['Start the timer',1156,1169,1164,1168],
      ['Time runs out',1509,1527,1515,1517],
      ['Retry the scene',1194,1217,1200,1208],
      ['Dialogue settings',69,79,70,73],
      ['Dialogue text',430,434,433],
      ['Show the prompt',2280,2285,2283,2285]
    ],
    model:[
      ['Load the model',3184,3211,3196,3200],
      ['Select a model',2446,2455,2446,2453],
      ['Check labels',3184,3211,3205,3210],
      ['Read a frame',3388,3413,3395,3396],
      ['Confirm the move',2559,2576,2566,2572],
      ['Send the event',3445,3452,3448],
      ['Handle the move',2467,2486,2471,2474],
      ['Play the response',1486,1497,1496],
      ['Start dialogue',1332,1350,1333,1336],
      ['Match clip to line',773,795,778,779],
      ['First spoken line',349,354,351,353],
      ['Call the classifier',3112,3124,3116,3117]
    ],
    camera:[
      ['Save the version',3388,3404,3395],
      ['Check the result',3395,3404,3397,3399],
      ['Match the speaker',2578,2599,2591,2593],
      ['Check the scene',2467,2478,2471,2474],
      ['Play once',1486,1497,1496],
      ['Change scenes',1219,1242,1223],
      ['Crop the frame',2722,2728,2726,2727]
    ]
  };

  function sourceFor(id,index) {
    const [label,from,to,first,last=first,file='sketch']=sources[id][index];
    return {label,lines:[from,to],focus:first===last?[first]:[first,last],file};
  }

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
  const placements = [
    {label:'Seat', x:93.5, y:66, focus:[2586,2587]},
    {label:'Protagonist', x:62.5, y:65, focus:[2591,2593]},
    {label:'Man', x:77.5, y:63, focus:[2591,2593]},
    {label:'Off target', x:37, y:36, focus:[2588,2589]}
  ];
  const scenes = [
    {name:'At home', key:'home', face:'home-question', line:209, words:'I don’t want you touching me. Stop.', prop:'remove the door'},
    {name:'On the subway', key:'subway', face:'subway-question', line:336, words:'I’m asking you to stop.', prop:'place the mouth'},
    {name:'At a party', key:'party', face:'party-question', line:433, words:'I don’t want to go. Let go of my arm.', prop:'bring the friend closer'},
    {name:'After the Rain', key:'rain', face:'rain-sad', line:612, words:'I keep hearing those words.', prop:'move the cross'}
  ];
  // Both the first version (mouse) and the later camera callbacks use these
  // same action clips and first lines. Time comes from the sketch, not subtitles.
  const moves = [
    {name:'Remove the door', art:'door', scene:1, still:'move-home.webp', clip:'at-home.mp4', input:'open',
      actionClip:'clip2', segment:'afterDoorOpens',
      event:'onDoorRemoved', callback:2467, face:'home-mother', speaker:'Mother', line:226,
      words:'What’s going on?'},
    {name:'Place the paper mouth', art:'mouth', scene:2, still:'subway-place-retouched.webp', clip:'../p2-speaking-animation.mp4', input:'woman',
      actionClip:'subwayVoice', segment:'subwayAfterVoice',
      event:'onMouthPlaced', callback:2471, face:'subway-answer', speaker:'Protagonist', line:353,
      words:'Take your hand off me. Now.'},
    {name:'Bring the friend closer', art:'friend', scene:3, still:'move-party.webp', clip:'clips/3-HE-1.mp4', input:'friend',
      actionClip:'partySupport', segment:'partyAfterSupport',
      event:'onFriendPlaced', callback:2475, face:'party-friend', speaker:'Friend', line:492,
      words:'Hey. Are you okay?'},
    {name:'Turn the X into a bandage', art:'bandage', scene:4, still:'rain-care.jpg', clip:'rain.mp4', input:'bandage',
      actionClip:'rainBandage', segment:'rainAfterBandage',
      event:'onBandagePlaced', callback:2479, face:'rain-neutral', speaker:'Protagonist', line:626,
      words:'If this happened to a friend, what would I tell her?'},
    {name:'Put the X on the monster', art:'cross', scene:4, still:'rain-quiet.jpg', clip:'quiet.mp4', input:'cross',
      actionClip:'rainResponsibility', segment:'rainAfterResponsibility',
      event:'onXOnMonster', callback:2483, face:'rain-sad', speaker:'Protagonist', line:648,
      words:'It’s quiet now.'}
  ];
  const endings = [
    {label:'Bandage', name:'Finding My Strength', art:'bandage', focus:[768,770],move:moves[3]},
    {label:'Red X', name:'Not My Fault', art:'cross', focus:[771,773],move:moves[4]}
  ];

  function render({e, p, pic, file, piece}) {
    const external = `href="${e(p.links[2].url)}" target="_blank" rel="noopener noreferrer"`;
    const reference = ({lines,focus}) =>
      `data-nm-lines="${lines.join('-')}" data-focus="${focus.join('-')}"`;

    const picker = (label,items,index,attr) =>
      `<label class="nmp-picker">
        <select aria-label="${label}" ${attr}>
          ${items.map((name,i)=>`<option value="${i}" ${i===index?'selected':''}>${e(name)}</option>`).join('')}
        </select><span aria-hidden="true">${e(items[index])}</span>
      </label>`;
    const block = ({id,label},i) => {
      const item=sourceFor(id,0);
      const span='Lines '+item.lines.join('–');
      return `<div class="nm-code-window" ${reference(item)} data-file="${item.file}">
        <div class="nm-code-bar">
          ${picker('Code for '+label,sources[id].map(source=>source[0]),0,'data-source')}
          <button type="button" data-read-source aria-haspopup="dialog" aria-label="Open source at ${span}"><span>${span}</span></button>
          <button type="button" data-expand-code="code" aria-expanded="false" aria-controls="nmp-code-${i}">Expand code</button>
        </div>
        <pre id="nmp-code-${i}" tabindex="0" role="region" aria-label="${e(label)} source excerpt"><code>Loading source…</code></pre>
      </div>`;
    };
    // Each selector is a small storyboard of the example it opens.
    const portrait = name=>pic(base+name+'.png');
    const clockArt = ['face','hour','minute'].map(layer=>portrait('alarm-'+layer)).join('');
    const drawings = {
      clips:`<span class="nmp-strip">${pic(file('ready-subway'))}${pic(file('speak'))}</span>`,
      branch:`<svg viewBox="0 0 160 96"><path d="M24 60Q24 41 59 39M135 60Q136 43 102 39"/></svg>
        ${portrait('rain-sad')}${piece('bandage')}${piece('cross')}`,
      timing:`${portrait('party-question')}<span class="nmp-dial">${clockArt}</span>`,
      model:`<svg viewBox="0 0 160 96"><path d="M29 59C62 4 95 29 113 56"/></svg>
        ${pic(file('map-passenger'))}${piece('mouth')}`,
      camera:`<span class="nmp-finder">${pic(file('subway-place-retouched'))}</span>`
    };
    const flow = `<div class="nm-build-heading">
        <h3>Five stages of development</h3>
        <a class="nm-follow nm-source" ${external}>p5.js source code</a>
      </div>
      <p>I built a <strong>state machine in p5.js</strong> so each scene could play a clip, reveal dialogue and wait for a move. I tested those transitions with clicks before connecting <strong>four trained models</strong> to the same story logic.</p>
      <div class="nm-build" data-nm-switch="build" role="group" aria-label="Five stages of development">
        ${stages.map((stage,i)=>`<button type="button" data-build="${i}" aria-pressed="${i===0}"
          aria-controls="nm-build-${i}" aria-label="Stage ${i+1}, ${stage.label}">
          <span class="nm-build-stop">0${i+1}</span>
          <span class="nm-build-still nmp-art-${stage.id}" aria-hidden="true">${drawings[stage.id]}</span>
          <span class="nm-build-label"><strong>${stage.label}</strong><small>${stage.tool}</small></span>
          <strong class="nm-build-short">${stage.short}</strong>
        </button>`).join('')}
      </div>`;

    // Playback and seeking sit on the image, including the simulated clock.
    const transport = (label,hidden=false)=>`<div class="nmp-transport" ${hidden?'hidden':''}>
      <button type="button" data-playback aria-label="Play ${label}">
        <span class="nmp-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3.7Q6 2.1 7.5 3L21 11.1Q22.4 12 21 12.9L7.5 21Q6 21.9 6 20.3Z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="3.5" width="5.1" height="17" rx=".95"/><rect x="14" y="3.5" width="5.1" height="17" rx=".95"/></svg>
        </span>
      </button>
      <div class="nmp-track">
        <input type="range" min="0" max="1" step=".01" value="0" aria-label="Position in ${label}">
        <span data-elapsed aria-hidden="true"></span>
      </div>
    </div>`;
    const film='<video muted playsinline preload="none" hidden></video>';
    const paper=`<div class="nmp-dialogue-paper" hidden>
      <img alt="" width="1240" height="1167">
      <div><strong></strong><span data-speech></span></div>
    </div>`;
    const info=`<p class="nmp-status" role="status" aria-atomic="true"></p>`;
    const feedback=`<div class="nmp-feedback">${paper}${info}</div>`;
    const clipsDemo=`<div class="nmp-tools nmp-options" role="group" aria-label="Select a subway clip">
      ${clips.map(({label},i)=>`<button type="button" data-option="${i}" aria-pressed="${i===2}">${label}</button>`).join('')}
      </div>
      <div class="nmp-screen">
        <video src="${clips[2].src}" poster="${file('speak')}" muted playsinline preload="metadata"
          aria-label="${clips[2].description}"></video>
        ${transport('clip')}
      </div>${info}`;
    const branch=`<div class="nmp-choice" role="group" aria-label="Choose the left or right half of the scene">
        <div class="nmp-screen">
          ${pic(file('ready-rain'),'The protagonist sits in the rain with the shadow behind her.')}
          ${film}${transport('ending',true)}
        </div>
        ${endings.map(({art,label},i)=>`<button type="button" data-side="${i}"
          aria-label="${i?'Right':'Left'} half, ${label}">
          <span>${pic('assets/cases/p2-evidence-'+art+'.png')}${label}</span>
        </button>`).join('')}
        <div class="nmp-tools" data-result hidden>
          <strong></strong><button type="button" class="nmp-link" data-retry-branch>Try again</button>
        </div>
      </div>${feedback}`;
    const timing=`<div class="nmp-tools">
        ${picker('Scene to time',scenes.map(s=>s.name),2,'data-scene')}
        <button type="button" data-jump class="nmp-link">Skip to countdown</button>
      </div>
      <div class="nmp-screen">
        ${scenes.map((s,i)=>`<div data-timing-frame ${i===2?'':'hidden'}>${pic(file('ready-'+s.key),s.name+' at the choice point')}</div>`).join('')}
        <span class="nmp-clock" aria-hidden="true">
          ${['face','minute','hour'].map(layer=>`<img src="${base}alarm-${layer}.png" width="368" height="360" alt="">`).join('')}
        </span>
        ${transport('scene')}
      </div>
      <div class="nmp-feedback">
        ${paper}
        <div class="nmp-prompt" hidden>
          <strong>What would you like to try?</strong>
          ${info}
        </div>
      </div>`;

    const model=`<div class="nmp-tools">
        ${picker('Choose a move to run',moves.map(s=>s.name),1,'data-move')}
        <span data-model-state></span>
      </div>
      <div class="nmp-screen">
        <img data-view width="1600" height="900" alt="">
        ${film}${transport('response')}
      </div>
      <div class="nmp-feedback">
        ${paper}
        <div class="nmp-placement">
          <span class="nmp-prop-cue" aria-hidden="true">
            ${moves.map(({art})=>`<span data-cue="${art}" hidden>${piece(art)}</span>`).join('')}
            <svg viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="28" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" stroke="currentColor" stroke-width="2"/>
            </svg>
          </span>
          ${info}
        </div>
      </div>`;

    const camera=`<div class="nmp-tools">
        ${picker('Scene when the prediction returns',['Stay on the subway','Switch scenes mid-move'],0,'data-mode')}
        <button type="button" class="nmp-link" data-reset-move hidden>Try again</button>
      </div>
      <div class="nmp-screen">
        <div class="nmp-mouth-scene">
          ${pic(file('ready-subway'),'A subway scene with the protagonist between two passengers.')}
          <span class="nmp-mouth" aria-hidden="true">${pic(base+'piece-mouth.png')}</span>
        </div>
        <img data-view width="1600" height="900" hidden alt="">
      </div>
      <div class="nmp-tools nmp-options nmp-targets" role="group" aria-label="Place the paper mouth">
        ${placements.map(({label},i)=>`<button type="button" data-option="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}
      </div>${info}`;

    const demo={clips:clipsDemo,branch,timing,model,camera};
    const panels=stages.map((stage,i)=>{
      const {label,tool,title,text,id}=stage;
      return `<div class="nm-build-detail" id="nm-build-${i}" role="region" aria-label="${label}" ${i===0?'':'hidden'}>
        <div class="nm-build-note">
          <span class="nm-build-meta">${tool}</span>
          <div class="nmp-heading"><span aria-hidden="true">0${i+1}</span><h4>${title}</h4></div>
          <p>${text}</p>
        </div>
        ${block(stage,i)}
        <div class="nmp-demo" data-study="${id}" id="nmp-demo-${id}">${demo[id]}</div>
      </div>`;
    }).join('');
    return `${flow}
      ${panels}
      <p class="nmp-testing">In December 2026, I simulated repeated gestures, restarts and interruptions. The sketch passed <strong>58 camera input checks</strong> and <strong>21 story logic checks</strong>. I have yet to measure recognition accuracy on new images.</p>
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
    const names = {prototype:'Prototype', branches:'Prototype', sketch:'sketch.js'};

    function draw(view) {
      const {file,nmLines,focus}=view.dataset;
      if (!files[file]) return;
      const [from,to]=rangeOf(nmLines);
      const rows=file==='sketch' ? files.sketch.slice(from-1,to) : files[file];
      showLines(view.querySelector('code'),rows,from);
      markLines(view.querySelector('pre'),rangeOf(focus));
      sizeButton(view);
    }

    // Short extracts may already fit in the space beside the demo.
    // Keep the line-number link available even without an expand action.
    function sizeButton(view) {
      const snippet=view.querySelector('pre');
      if (!snippet.clientHeight || !files[view.dataset.file]) return;
      const button=view.querySelector('[data-expand-code]');
      button.hidden=!snippet.classList.contains('is-expanded') &&
        snippet.scrollHeight<=snippet.clientHeight+1;
    }

    function selectLines(study,index,focus) {
      const item=sourceFor(study.dataset.study,index);
      const id=study.dataset.study;
      if (id==='clips') {
        const i=+study.querySelector('[data-option][aria-pressed=true]').dataset.option;
        if (index===0) item.focus=[107+i];
        if (index===3) item.focus=clips[i].cue;
      }
      if (id==='branch' && index===1) item.focus=endings[study.dataset.side||0].focus;
      if (id==='timing') {
        const scene=scenes[study.querySelector('[data-scene]').selectedIndex];
        if (index===5 && scene.key!=='party') item.focus=[1513];
        if (index===8) {
          item.lines=[scene.line-3,scene.line+1];
          item.focus=[scene.line-2,scene.line];
        }
      }
      if (id==='model') {
        const i=study.querySelector('[data-move]').selectedIndex;
        const move=moves[i];
        if (index===5) item.focus=[3447+i];
        if (index===9) {
          // Scene 4 has separate clip and dialogue names on each side of the prop.
          const [from,to,first,last]=[
            [751,769,756,757],[773,795,778,779],[796,819,800,801],
            [833,843,834,834],[833,843,839,839]
          ][i];
          item.lines=[from,to];
          item.focus=[first,last];
        }
        if (index===10) {
          item.lines=[move.line-4,move.line+1];
          item.focus=[move.line-2,move.line];
        }
        if (index===6) item.focus=[move.callback,move.callback+3];
        if (index===7 && move.scene===4) {
          item.lines=[1499,1507];
          item.focus=[1506];
        }
      }
      if (id==='camera' && index===2) {
        const i=study.querySelector('[aria-pressed=true][data-option]').dataset.option;
        item.focus=placements[i].focus;
      }
      const {lines,file}=item;
      const view=study.closest('.nm-build-detail').querySelector('.nm-code-window');
      setPicker(view.querySelector('[data-source]'),index);
      study.dataset.sourceIndex=index;
      study.dataset.focus=(focus||item.focus).join('-');
      view.dataset.focus=study.dataset.focus;
      if (view.dataset.nmLines!==lines.join('-') || view.dataset.file!==file) {
        view.dataset.nmLines=lines.join('-');
        view.dataset.file=file;
        const read=view.querySelector('[data-read-source]');
        const label='Lines '+lines.join('–');
        read.querySelector('span').textContent=label;
        read.setAttribute('aria-label','Open '+names[file]+' at '+label);
        draw(view);
      } else {
        markLines(view.querySelector('pre'),rangeOf(study.dataset.focus));
      }
    }

    const show = ref=>{
      const {file,nmLines,focus}=ref.dataset;
      const [start,end]=rangeOf(nmLines);
      const title=names[file]+'   '+start+'–'+end;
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
    const buttons=root.querySelectorAll('[data-read-source]');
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
    if ('ResizeObserver' in window) {
      const observer=new ResizeObserver(entries=>{
        for (const {target} of entries) sizeButton(target.parentElement);
      });
      windows.forEach(view=>observer.observe(view.querySelector('pre')));
      cleanups.push(()=>observer.disconnect());
    }
    windows.forEach(view=>{
      const menu=view.querySelector('[data-source]');
      const demo=view.closest('.nm-build-detail').querySelector('[data-study]');
      listen(menu,'change',()=>{
        const index=menu.selectedIndex;
        demo.dispatchEvent(new Event('nmp-pause'));
        selectLines(demo,index);
      });
      draw(view);
    });
    fetch(sketchURL,{signal:controller.signal})
      .then(response=>{
        if (!response.ok) throw new Error('Sketch unavailable');
        return response.text();
      })
      .then(text=>{
        if (controller.signal.aborted) return;
        const rows=text.trimEnd().split(/\r?\n/);
        if (!rows[3394]?.includes('await predict')) throw new Error('Sketch version mismatch');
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

  // Reproduce the character, punctuation and reading clocks in the sketch.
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

  function setPicker(menu,index) {
    menu.selectedIndex=index;
    menu.nextElementSibling.textContent=menu.options[index].text;
  }

  function listenPicker(menu,listen,update) {
    listen(menu,'change',()=>{
      setPicker(menu,menu.selectedIndex);
      update(menu.selectedIndex);
    });
    update(menu.selectedIndex);
  }

  function speechPanel(study) {
    const paper=study.querySelector('.nmp-dialogue-paper');
    const face=paper.querySelector('img');
    const speech=paper.querySelector('[data-speech]');
    let current;
    return (line,now)=>{
      paper.hidden=!line;
      if (!line) return;
      if (current!==line) {
        current=line;
        face.src=base+line.face+'.png';
        const name=paper.querySelector('strong');
        name.textContent=line.speaker||'Protagonist';
        if (study.dataset.study==='timing') {
          const duration=document.createElement('small');
          duration.textContent=(line.timing.duration/1000).toFixed(2)+' s';
          duration.setAttribute('aria-label','Reading time '+duration.textContent);
          name.appendChild(duration);
        }
        speech.setAttribute('aria-label',line.words);
        speech.replaceChildren(...line.timing.letters.map(({ch})=>{
          const letter=document.createElement('span');
          letter.setAttribute('aria-hidden','true');
          letter.textContent=ch;
          return letter;
        }));
      }
      line.timing.letters.forEach(({at},i)=>{
        speech.children[i].style.opacity=Math.min(1,Math.max(0,(now-at)/90));
      });
    };
  }

  const timedLine=item=>({...item,timing:lineTiming(item.words)});
  const seconds=ms=>(ms/1000).toFixed(1);

  // One play/pause target on the image. The slider seeks in the same units
  // for actual clips, their timed replies and the virtual decision clock.
  function controls(study,listen,toggle,seek) {
    const bar=study.querySelector('.nmp-transport');
    const play=bar.querySelector('[data-playback]');
    const name=play.getAttribute('aria-label').slice(5);
    const slider=bar.querySelector('input');
    const time=bar.querySelector('[data-elapsed]');
    let state='';
    listen(play,'click',toggle);
    listen(slider,'input',()=>seek(slider.valueAsNumber));
    function paint(elapsed,total,playing,loading=false) {
      const finished=total>0 && elapsed>=total;
      const verb=loading?'Cancel':playing?'Pause':finished?'Replay':elapsed>0?'Resume':'Play';
      if (verb!==state) {
        state=verb;
        play.setAttribute('aria-label',verb+' '+name);
        bar.dataset.state=verb.toLowerCase();
      }
      const progress=total?Math.min(1,elapsed/total):0;
      slider.value=progress;
      slider.style.setProperty('--played',progress*100+'%');
      slider.disabled=loading||!total;
      const output=seconds(elapsed)+(total?' / '+seconds(total):'')+' s';
      if (time.textContent!==output) {
        time.textContent=output;
        slider.setAttribute('aria-valuetext',output);
      }
    }
    return {paint,show:on=>{bar.hidden=!on;}};
  }

  // A millisecond clock for dialogue, countdowns and the held final frame.
  function timeline(study,listen,cleanups,paint) {
    let now=0, duration=0, frame=0, origin=0;
    function stop() {
      cancelAnimationFrame(frame);
      frame=0;
    }
    function tick(time) {
      now=Math.min(duration,Math.max(0,time-origin));
      frame=now<duration?requestAnimationFrame(tick):0;
      paint(now,duration,!!frame);
    }
    function start() {
      stop();
      if (now>=duration) now=0;
      origin=performance.now()-now;
      tick(performance.now());
    }
    function pause() {
      if (!frame) return;
      stop();
      paint(now,duration,false);
    }
    function set(total,progress=0) {
      stop();
      duration=total;
      now=Math.min(progress,total);
      paint(now,duration,false);
    }
    listen(study,'nmp-pause',pause);
    cleanups.push(stop);
    return {set,stop,pause,start,get running(){return !!frame;},get now(){return now;}};
  }

  // The player follows three successive clocks. The optional lead-in explains
  // the measured model result, the video runs on its native clock, and only
  // its ended event starts the scripted line. All three share one scrubber.
  function videoPlayer(study,listen,cleanups,options={}) {
    const movie=study.querySelector('video');
    const paper=study.querySelector('.nmp-dialogue-paper')?speechPanel(study):null;
    let reply=null, intro=null, phase='clip';
    const duration=()=>Number.isFinite(movie.duration)?movie.duration*1000:0;
    const lead=()=>intro?.duration||0;
    const length=()=>duration()?lead()+duration()+(reply?.timing.duration||0):0;
    const ui=controls(study,listen,toggle,seek);
    const timer=timeline(study,listen,cleanups,(now,ms,running)=>{
      if (phase==='intro') {
        if (now>=ms) return startClip();
        intro.show(now);
        ui.paint(now,length(),running);
      } else if (phase==='reading') {
        paper(reply,now);
        ui.paint(lead()+duration()+now,length(),running);
        if (now>=ms) options.onRead?.();
      }
    });
    function update() {
      if (phase==='clip') ui.paint(lead()+movie.currentTime*1000,length(),!movie.paused);
    }
    function pause() {
      movie.pause();
      timer.pause();
      if (phase==='pending') options.cancel?.();
    }
    function startIntro(now,run) {
      const entering=phase!=='intro';
      phase='intro';
      if (entering) intro.step=-1;
      movie.hidden=true;
      paper(null);
      intro.still.hidden=false;
      timer.set(lead(),now);
      if (run) timer.start();
    }
    function speak(now=0,run=false) {
      phase='reading';
      movie.hidden=false;
      if (intro) intro.still.hidden=true;
      options.onLine?.(reply);
      timer.set(reply.timing.duration,now);
      if (run) timer.start();
    }
    function reset(next) {
      timer.stop();
      phase=next;
      movie.pause();
      paper?.(null);
      intro=null;
      reply=null;
      ui.paint(0,0,false,phase==='pending');
    }
    function showClip() {
      phase='clip';
      movie.hidden=false;
      if (intro) intro.still.hidden=true;
      paper?.(null);
      options.onClip?.(reply);
    }
    async function startClip() {
      showClip();
      try {
        await movie.play();
      } catch(error) {
        if (error.name!=='AbortError') update();
      }
    }
    function toggle() {
      if (phase==='pending') return options.cancel?.();
      if (phase==='idle') return options.run?.();
      if (phase==='intro'||phase==='reading') {
        if (timer.running) return timer.pause();
        if (phase==='intro'||timer.now<reply.timing.duration) return timer.start();
        movie.currentTime=0;
        if (intro) return startIntro(0,true);
      }
      if (movie.paused) startClip();
      else movie.pause();
    }
    function seek(fraction) {
      if (!length()||phase==='idle'||phase==='pending') return;
      movie.pause();
      timer.stop();
      const ms=fraction*length();
      if (intro && ms<lead()) {
        if (movie.currentTime!==0) movie.currentTime=0;
        startIntro(ms,false);
      } else if (reply && ms>=lead()+duration()) {
        movie.currentTime=Math.max(0,movie.duration-.02);
        speak(fraction===1?reply.timing.duration:ms-lead()-duration());
      } else {
        if (phase!=='clip') showClip();
        movie.currentTime=(ms-lead())/1000;
        update();
      }
    }
    listen(movie,'ended',()=>{
      if (phase!=='clip'||!movie.ended) return;
      if (reply) speak(0,!study.closest('[hidden]')&&!document.hidden);
      else {
        options.onEnd?.();
        update();
      }
    });
    for (const type of ['loadedmetadata','play','pause','timeupdate','seeked']) listen(movie,type,update);
    listen(movie,'error',()=>{
      if (movie.hasAttribute('src') && phase!=='idle') {
        timer.stop();
        if (options.cancel) options.cancel();
        study.querySelector('.nmp-status').textContent='This clip could not load. Select the scene again to retry.';
      }
    });
    listen(study,'nmp-pause',pause);
    cleanups.push(pause);
    update();
    return {
      play(src,alt,line,leadIn=null) {
        reset('clip');
        reply=line?timedLine(line):null;
        intro=leadIn;
        movie.removeAttribute('poster');
        movie.setAttribute('aria-label',alt);
        movie.preload='auto';
        movie.src=src;
        movie.load();
        ui.show(true);
        if (intro) startIntro(0,true);
        else startClip();
      },
      hide(showPlay=false) {
        reset('idle');
        movie.hidden=true;
        ui.show(showPlay);
      },
      pending() {reset('pending');ui.show(true);}
    };
  }

  function initClips(study,choose,listen,cleanups,selectLines) {
    const status=study.querySelector('.nmp-status');
    const launch=videoPlayer(study,listen,cleanups,{
      onClip:()=>selectLines(study,4),
      onEnd:()=>selectLines(study,5)
    });
    choose(study,2,(i,user)=>{
      const clip=clips[i];
      status.textContent=clip.description;
      if (user) launch.play(clip.src,clip.description);
      selectLines(study,user?3:1,user?clip.cue:undefined);
    });
  }

  function initBranches(study,listen,cleanups,selectLines) {
    const sides=study.querySelectorAll('[data-side]');
    const still=study.querySelector('.nmp-screen > img');
    const result=study.querySelector('[data-result]');
    const retry=result.querySelector('[data-retry-branch]');
    const status=study.querySelector('.nmp-status');
    const launch=videoPlayer(study,listen,cleanups,{
      onClip:()=>{status.hidden=false;},
      onLine:()=>{status.hidden=true;}
    });
    let current=-1;
    function reset() {
      const prior=current;
      current=-1;
      delete study.dataset.side;
      launch.hide();
      still.hidden=false;
      result.hidden=true;
      sides.forEach(button=>{button.hidden=false;});
      status.hidden=false;
      status.textContent='Choose the left half for the bandage or the right half for the red X';
      selectLines(study,0);
      if (prior>=0) sides[prior].focus({preventScroll:true});
    }
    listen(retry,'click',reset);
    sides.forEach((button,i)=>listen(button,'click',()=>{
      if (current!==-1) return;
      current=i;
      study.dataset.side=i;
      const ending=endings[i];
      sides.forEach(side=>{side.hidden=true;});
      still.hidden=true;
      result.hidden=false;
      result.querySelector('strong').textContent=ending.name;
      status.textContent=i?'The shadow disappears.':'The protagonist thinks about how she would comfort a friend.';
      selectLines(study,1,ending.focus);
      launch.play(base+ending.move.clip,ending.name,ending.move);
      retry.focus({preventScroll:true});
    }));
    reset();
  }

  // An excerpt from each opening. Show the last spoken line and then the
  // decision, omitting the intervening narration from this short comparison.
  function initTiming(study,listen,cleanups,selectLines) {
    const menu=study.querySelector('[data-scene]');
    const jump=study.querySelector('[data-jump]');
    const clock=study.querySelector('.nmp-clock');
    const prompt=study.querySelector('.nmp-prompt');
    const status=study.querySelector('.nmp-status');
    const frames=study.querySelectorAll('[data-timing-frame]');
    const paper=speechPanel(study);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const grace=1000, fade=650, move=650, countdown=7000;
    const enter=grace+fade+move;
    const ease=value=>{
      const k=Math.max(0,Math.min(1,value));
      return k*k*(3-2*k);
    };
    let scene,stage,cut,total,preview;
    const ui=controls(study,listen,()=>{
      preview=false;
      if (timer.running) timer.pause();
      else timer.start();
    },fraction=>{
      preview=false;
      timer.set(total,total*fraction);
    });
    const timer=timeline(study,listen,cleanups,(elapsed,ms,running)=>{
      ui.paint(elapsed,ms,running);
      const now=elapsed-cut;
      const travel=reduced.matches?1:ease((now-grace-fade)/move);
      const destination=scene.key==='subway'?1024:96;
      const progress=Math.max(0,(now-enter)/countdown);
      const phase=now<0?0:now<grace?1:now<enter?2:elapsed<ms-.001?3:4;
      if (phase===0) paper(scene,preview?cut:elapsed);
      clock.style.opacity=ease((now-grace)/fade);
      clock.style.left=(560+(destination-560)*travel)/1120*100+'%';
      clock.style.top=(317+(112-317)*travel)/634*100+'%';
      clock.style.width=(280-152*travel)*2346/1692/1120*100+'%';
      clock.children[1].style.transform=`rotate(${720*progress}deg)`;
      clock.children[2].style.transform=`rotate(${60*progress}deg)`;
      if (phase===stage) return;
      stage=phase;
      jump.textContent=phase===0?'Skip to countdown':'Back to dialogue';
      if (phase!==0) paper(null);
      prompt.hidden=phase===0;
      prompt.querySelector('strong').textContent=phase===4?'Time’s up':'What would you like to try?';
      if (phase===0) {
        const {reading,reveal}=scene.timing;
        selectLines(study,0,[reading>reveal?1391:1390]);
      } else if (phase===1) {
        status.textContent='The player can already '+scene.prop+'.';
        selectLines(study,9);
      } else if (phase===2) {
        status.textContent='The clock moves into place before the countdown starts.';
        selectLines(study,3,[87,88]);
      } else if (phase===3) {
        status.textContent='The player has seven seconds to '+scene.prop+'.';
        selectLines(study,4,[1165,1168]);
      } else if (scene.key==='party') {
        status.textContent='The party scene plays a short sequence and returns to this choice.';
        selectLines(study,5,[1515,1517]);
      } else {
        status.textContent='The player can still '+scene.prop+'.';
        selectLines(study,5,[1513]);
      }
    });
    listen(jump,'click',()=>{
      const toClock=stage===0;
      preview=!toClock;
      timer.set(total,toClock?cut+enter:0);
      if (toClock) timer.start();
    });
    listenPicker(menu,listen,i=>{
      // Keep a scrubbed position relative to the decision, not the preceding line.
      const position=scene?timer.now-cut:-1;
      const atEnd=stage===4;
      scene=timedLine(scenes[i]);
      cut=scene.timing.duration;
      total=cut+enter+countdown;
      frames.forEach((el,n)=>el.hidden=i!==n);
      stage=-1;
      preview=position<0;
      timer.set(total,preview?0:atEnd?total:cut+position);
    });
  }

  // Only the two saved 224 px inputs are read. The larger board photograph
  // documents the move visually and is never used as the model input.
  async function cameraPixels(scene,frame) {
    const img=new Image();
    const name=scene===2?'subway-'+frame:`recognition/${scene}/${frame}`;
    img.src=base+name+'.jpg';
    await img.decode();
    if (img.naturalWidth!==224||img.naturalHeight!==224) throw new Error('Unexpected frame size');
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=224;
    const ctx=canvas.getContext('2d');
    ctx.drawImage(img,0,0);
    return new Uint8Array(ctx.getImageData(0,0,224,224).data.buffer);
  }

  // Reject obsolete predictions when a visitor changes scene or leaves
  // Programming. Tear down TensorFlow with its worker after each pair of frames.
  function inference(cleanups) {
    let version=0,worker=null,timeout=0;
    function cancel() {
      version++;
      clearTimeout(timeout);
      worker?.terminate();
      worker=null;
    }
    cleanups.push(cancel);
    return {
      cancel,
      async run(scene,input,{loaded,ready,failed}) {
        cancel();
        const id=version;
        const fail=()=>{
          if (id!==version) return;
          cancel();
          failed();
        };
        try {
          timeout=setTimeout(fail,30000);
          const [rest,move]=await Promise.all([cameraPixels(scene,'rest'),cameraPixels(scene,input)]);
          if (id!==version) return;
          worker=new Worker(base+'recognition/test-move.js');
          worker.onerror=fail;
          worker.onmessage=({data})=>{
            if (id!==version) return;
            if (data.error) return fail();
            if (data.loaded) return loaded();
            cancel();
            ready(data);
          };
          worker.postMessage({scene,rest,move},[rest.buffer,move.buffer]);
        } catch (error) { fail(); }
      }
    };
  }

  function initModel(study,listen,cleanups,selectLines) {
    const picker=study.querySelector('[data-move]');
    const tag=study.querySelector('[data-model-state]');
    const still=study.querySelector('[data-view]');
    const status=study.querySelector('.nmp-status');
    const cues=study.querySelectorAll('[data-cue]');
    const arc=study.querySelector('.nmp-prop-cue circle');
    const hold=800;
    function showProp(move) {
      for (const cue of cues) cue.hidden=cue.dataset.cue!==move.art;
    }
    const model=inference(cleanups);
    let selected;
    const player=videoPlayer(study,listen,cleanups,{
      run, cancel:reset,
      onClip(move) {
        tag.textContent='Animation';
        arc.setAttribute('stroke-dashoffset','0');
        status.hidden=false;
        const clip=document.createElement('code');
        const dialogue=document.createElement('code');
        clip.textContent=move.actionClip;
        dialogue.textContent=move.segment;
        status.replaceChildren('When ',clip,' ends, p5.js reads the first line of ',dialogue,'.');
        selectLines(study,7);
      },
      onLine() {
        tag.textContent='Dialogue';
        status.hidden=true;
        selectLines(study,8);
      },
      onRead:()=>selectLines(study,10)
    });
    function reset() {
      model.cancel();
      player.hide(true);
      showProp(selected);
      arc.setAttribute('stroke-dashoffset','1');
      still.hidden=false;
      tag.textContent=scenes[selected.scene-1].name;
      status.hidden=false;
      status.textContent='Press play to run the model on two saved camera frames. The demo simulates the 0.8-second hold.';
    }
    function error(message) {
      reset();
      status.textContent=message;
    }
    function run() {
      player.pending();
      const {scene,input}=selected;
      tag.textContent='Loading model';
      selectLines(study,0);
      status.textContent='Loading the scene’s model, weights and labels…';
      model.run(scene,input,{
        loaded() {
          tag.textContent='Reading frames';
          status.textContent='Comparing the starting position with the player’s move…';
          selectLines(study,3);
        },
        ready({fired,scores}) {
          if (!fired) return error('The model could not confirm this placement. Play again to retry.');
          // For the two-sided prop, the model decides which ending to play.
          const result=scene===4?moves[fired==='bandage'?3:4]:selected;
          showProp(result);
          const best=scores.reduce((a,b)=>a.probability>b.probability?a:b);
          // Keep the p5.js hold at 800 ms. The extra time is for reading
          // the event and its handler, not additional recognition latency.
          player.play(base+result.clip,result.name,result,{
            still, duration:3400,
            show(ms) {
              // Draw the same hold as the storyboard using the player's
              // timeline so a pause or seek also moves the ring.
              const step=ms<hold?0:ms<2000?1:2;
              if (step===0 || this.step!==step) arc.setAttribute('stroke-dashoffset',String(Math.max(0,1-ms/hold)));
              if (step===this.step) return;
              this.step=step;
              status.hidden=false;
              if (step===0) {
                tag.textContent='Checking hold';
                status.textContent=`The model returned “${best.className}”. The sketch checks for a steady 0.8-second hold.`;
                selectLines(study,4);
              } else if (step===1) {
                tag.textContent='Move confirmed';
                status.textContent=`The move matches “${best.className}”. The sketch calls ${result.event}() once.`;
                selectLines(study,5);
              } else {
                tag.textContent='Checking scene';
                status.textContent=`${result.event}() checks that the scene is still waiting for this move.`;
                selectLines(study,6);
              }
            }
          });
        },
        failed:()=>error('The model couldn’t load. Press play to try again.')
      });
    }
    listenPicker(picker,listen,i=>{
      selected=moves[i];
      reset();
      still.src=base+selected.still;
      still.alt=selected.name+' on the projected board.';
      selectLines(study,0);
    });
  }

  // A live response race. The mouth can be dragged or placed with the
  // destination buttons. Switch the scene while the same model is working.
  function initCamera(study,choose,listen,cleanups,selectLines) {
    const scene=study.querySelector('.nmp-mouth-scene');
    const mouth=scene.querySelector('.nmp-mouth');
    const picker=study.querySelector('[data-mode]');
    const retry=study.querySelector('[data-reset-move]');
    const status=study.querySelector('.nmp-status');
    const still=study.querySelector('[data-view]');
    const buttons=study.querySelector('.nmp-targets');
    const model=inference(cleanups);
    let active=0,drag=null,generation=0,pending=false,delay;
    const move=(x,y)=>{
      mouth.style.setProperty('--mouth-x',x+'%');
      mouth.style.setProperty('--mouth-y',y+'%');
    };
    const photo=(image,alt)=>{
      scene.hidden=true;
      still.src=base+image+'.webp';
      still.alt=alt;
      still.hidden=false;
    };
    function stop() {
      model.cancel();
      clearTimeout(delay);
      delay=0;
      pending=false;
    }
    const pick=choose(study,0,(index,user)=>{
      stop();
      active=index;
      const option=placements[index];
      move(option.x,option.y);
      buttons.hidden=false;
      retry.hidden=true;
      still.hidden=true;
      scene.hidden=false;
      selectLines(study,0);
      if (!user||index===0) {
        status.textContent='Drag the mouth onto either passenger to test a saved camera frame';
        return;
      }
      pending=true;
      const stamp=++generation;
      const changed=picker.selectedIndex===1;
      status.textContent='The subway model is reading the saved frame…';
      retry.hidden=false;
      const input=['rest','woman','man','off'][index];
      const switchScene=()=>{
        if (!changed) return;
        generation++;
        photo('ready-party','The party scene replaces the subway while a prediction is pending.');
        status.textContent='The scene has changed. The subway model is still working.';
      };
      model.run(2,input,{
        loaded() {
          if (changed) switchScene();
          else {
            selectLines(study,2,option.focus);
            if (index===1) photo('subway-place-retouched','A player holds the paper mouth against the protagonist.');
          }
        },
        ready({fired}) {
          pending=false;
          if (generation!==stamp) {
            buttons.hidden=true;
            status.textContent='The result belongs to the subway. The sketch drops it, so the party scene keeps waiting for the friend.';
            selectLines(study,1);
            return;
          }
          if (!fired) {
            status.textContent='The model reads this as off target. The sketch keeps waiting.';
            selectLines(study,2,[2588,2589]);
            return;
          }
          buttons.hidden=true;
          selectLines(study,3);
          status.textContent='The subway scene is still waiting. The move can trigger a reply.';
          delay=setTimeout(()=>{
            delay=0;
            photo('subway-response-retouched','The protagonist raises her hand and speaks on the projected board.');
            status.textContent='The gesture plays once. The protagonist’s line appears as the animation ends.';
            selectLines(study,4);
          },1200);
        },
        failed() {
          pick(0);
          status.textContent='The model couldn’t load. Place the mouth again to retry.';
        }
      });
    });
    listen(retry,'click',()=>pick(0));
    listenPicker(picker,listen,()=>pick(0));
    listen(study,'nmp-pause',()=>{
      if (pending||delay) pick(0);
    });
    cleanups.push(stop);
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
        pick(resolve(x,y),true);
      } else pick(active);
    }
    for (const type of ['pointercancel','pointerup','lostpointercapture']) listen(mouth,type,finish);
    listen(study,'nmp-pause',finish);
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
    initClips(study('clips'),choose,listen,cleanups,selectLines);
    initBranches(study('branch'),listen,cleanups,selectLines);
    initTiming(study('timing'),listen,cleanups,selectLines);
    initModel(study('model'),listen,cleanups,selectLines);
    initCamera(study('camera'),choose,listen,cleanups,selectLines);

    function sync(demo) {
      selectLines(demo,Number(demo.dataset.sourceIndex),rangeOf(demo.dataset.focus));
    }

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
    listen(root,'click',event=>{
      if (event.target.closest('[aria-haspopup="dialog"],[data-expand-code]')) pauseAll();
    });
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
