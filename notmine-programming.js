/* NOT MINE. The installation sketch is displayed as source text, never run here.
   The comparisons below use its dialogue, timings and clips without requesting a camera. */
window.NotMineProgramming = (() => {
  'use strict';

  const base = 'assets/not-mine/';
  const sketchURL = base + 'sketch-1cee2f3f.txt';
  const stages = [
    {
      label:'Animation clips', short:'Clips', tool:'After Effects', image:'ready-subway',
      title:'Where the animation pauses',
      text:'I split the subway animation into <strong>five clips</strong>. That gave the protagonist time to speak between raising her hand and the man stepping away.',
      lines:[106,127], focus:[109,110]
    },
    {
      label:'Click prototype', short:'Clicks', tool:'First p5.js sketch', image:'click-prototype',
      title:'Testing the story with a click',
      text:'Before I connected the camera, a click stood in for a prop. I let the sketch accept it <strong>only at a decision point</strong> so a stray tap couldn’t skip a line of dialogue.',
      lines:[1491,1511], focus:[1495,1497], file:'Click prototype'
    },
    {
      label:'Debugging', short:'Debug', tool:'Timing and retry',
      title:'Returning to the same choice',
      text:'For each retry, I <strong>clear the timers</strong> and replay the last two lines. Players see the exchange that led to the choice without sitting through the whole scene again.',
      lines:[1194,1217], focus:[1205,1207]
    },
    {
      label:'Model training', short:'Train', tool:'Teachable Machine', image:'class',
      title:'Teaching the camera where to look',
      text:'I trained <strong>one model per scene</strong>. The subway model distinguishes four positions for the paper mouth. Two let the protagonist speak. The others tell the program to keep waiting.',
      lines:[1,16], focus:[10,13], file:'metadata.json'
    },
    {
      label:'Camera input', short:'Input', tool:'Revised p5.js sketch', image:'subway-place-retouched',
      title:'Connecting the props to the story',
      text:'I replaced the click with a <strong>confirmed placement</strong>. The sketch checks which scene is waiting and which prop moved before it plays the next clip.',
      lines:[1486,1497], focus:[1487,1489]
    }
  ];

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

  const sequence = [
    {
      image:'start', alt:'The subway scene waits for a choice on the magnetic board.',
      title:'Wait for a choice', lines:[1430,1440], focus:[1437,1438],
      text:'After the prompt, the sketch holds the last frame. The subway scene is now in <code>WAIT_VOICE</code>.'
    },
    {
      image:'place', alt:'A hand places the paper mouth on the protagonist’s dress.',
      title:'Check the placement', lines:[2471,2474], focus:[2472,2473],
      text:'Once the mouth stays in place, <code>onMouthPlaced</code> checks that the subway scene is still waiting.'
    },
    {
      image:'response', alt:'The protagonist raises her palm as her response appears below the projection.',
      title:'Cue the reply', lines:[1486,1497], focus:[1496],
      text:'The protagonist raises her hand. When the clip ends, a callback runs <code>startDialogue</code> to display her words.'
    }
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
      label:'Bandage', name:'Finding My Strength', file:'rain', poster:'care',
      art:'bandage', focus:[834,838],
      title:'The protagonist considers how she would care for a friend.',
      reply:'If this happened to a friend, what would I tell her?'
    },
    {
      label:'Red X', name:'Not My Fault', file:'quiet', poster:'quiet',
      art:'cross', focus:[839,843],
      title:'The shadow disappears while the protagonist sits in the rain.',
      reply:'It’s quiet now.'
    }
  ];
  const studies = [
    {
      id:'dialogue', title:'Giving players time to read',
      text:'Players look down to move a prop. I leave the full line on screen for at least <strong>0.8 seconds</strong> so they can look back up. I also estimate reading time at <strong>170 words per minute</strong> and use whichever duration is longer.',
      lines:[1385,1393], focus:[1390]
    },
    {
      id:'countdown', title:'When the timer reaches zero',
      text:'The player can act as soon as the prompt appears. I start the <strong>seven-second countdown</strong> once the clock reaches the corner. Only the party scene plays an alternate sequence when time runs out.',
      lines:[1509,1518], focus:[1515,1517]
    },
    {
      id:'branch', title:'One prop, two endings',
      text:'The bandage prompts the protagonist to care for herself. Placing the red X on the shadow shifts blame away from her. Each choice has its own clips and dialogue. I <strong>lock the first confirmed choice</strong> so a second reading can’t change the ending.',
      lines:[833,844], focus:[834,838]
    },
    {
      id:'camera', title:'Discarding late predictions',
      text:'A prediction can arrive after the scene has changed. Before sending a frame to the model, I save the current <strong>version number</strong>. The sketch checks it again when the result comes back. Switch scenes to see why that matters.',
      lines:[3395,3404], focus:[3397,3399]
    }
  ];

  function render({e, p, pic, file}) {
    const external = `href="${e(p.links[2].url)}" target="_blank" rel="noopener noreferrer"`;
    const reference = ({lines:[from,to],focus}) =>
      `data-nm-lines="${from}-${to}" data-focus="${focus.join('-')}"`;
    const link = (ref,name) => `<button type="button" class="nmp-link" ${reference(ref)} aria-haspopup="dialog"
      aria-label="${name} in sketch.js, lines ${ref.lines.join(' to ')}">${name}</button>`;
    const block = (id,item) => {
      const name = item.file || 'sketch.js';
      const type = item.file === 'metadata.json' ? 'file' : 'code';
      const span = 'Lines ' + item.lines.join('–');
      return `<div class="nm-code-window" ${reference(item)} data-file="${name}">
        <div class="nm-code-bar">
          ${item.file ? `<span>${name}</span>` :
            `<button type="button" data-read-source aria-haspopup="dialog" aria-label="Open sketch.js at ${span} for ${e(item.title)}">sketch.js <span>${span}</span></button>`}
          <button type="button" data-expand-code="${type}" aria-expanded="false" aria-controls="nmp-code-${id}">Expand ${type}</button>
        </div>
        <pre id="nmp-code-${id}" tabindex="0" role="region" aria-label="${e(item.title)} Source excerpt"><code>Loading ${name}…</code></pre>
      </div>`;
    };
    const choices = (name,options,selected=0) => `<div class="nmp-options" role="group" aria-label="${name}">
      ${options.map(({label,art},i)=>`<button type="button" data-option="${i}" aria-pressed="${i===selected}">${art?pic('assets/cases/p2-evidence-'+art+'.png'):''}${label}</button>`).join('')}
    </div>`;
    const build = `<div class="nm-build-heading">
        <h3>Five stages of development</h3>
        <a class="nm-follow nm-source" ${external}>p5.js source code</a>
      </div>
      <p>I built a <strong>clickable prototype</strong> in p5.js to test where the animations should pause for dialogue or a decision. After training four models, I replaced each click with a <strong>physical gesture</strong>.</p>
      <div class="nm-build" data-nm-switch="build" role="group" aria-label="Five stages of development">
        ${stages.map((stage,i)=>`<div class="nm-build-stage">
          <button type="button" data-build="${i}" aria-pressed="${i===0}" aria-controls="nm-build-${i}" aria-label="Stage ${i+1}, ${stage.label}">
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
          </button>
          <div class="nm-build-detail" id="nm-build-${i}" ${i===0?'':'hidden'}>
            <div class="nm-build-note">
              <span class="nm-build-meta">${stage.tool}</span>
              <h4><span>0${i+1}</span> ${stage.title}</h4>
              <p>${stage.text}</p>
            </div>
            ${block('stage-'+i,stage)}
          </div>
        </div>`).join('')}
      </div>`;
    const trace = `<div class="nmp-sequence">
      <h3>How a paper prop cues a reply</h3>
      <div class="nmp-frames">
        ${sequence.map(frame=>`<figure>
          ${pic(file('subway-'+frame.image+'-retouched'),frame.alt)}
          <figcaption><h4>${frame.title}</h4><p>${frame.text}</p>
          ${link(frame,'View lines '+frame.lines.join('–'))}</figcaption>
        </figure>`).join('')}
      </div>
    </div>`;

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
        <input type="range" min="0" max="9.3" step="0.1" value="9.3" aria-label="Seconds since the choice appeared">
        <span data-duration></span>
      </div>
      <p class="nmp-status" aria-live="polite" aria-atomic="true"></p>`;

    const branch = `${choices('Compare the two sides of the paper prop',endings)}
      ${endings.map((item,i)=>`<div class="nmp-ending" ${i?'hidden':''}>
        <video src="${base}${item.file}.mp4" poster="${file(item.poster)}" muted playsinline preload="none"
          aria-label="${item.title}"></video>
        <div class="nmp-demo-line">
          <strong>${item.name}</strong>
          <button class="nmp-link" type="button" data-clip aria-label="Play clip for ${item.name}">Play clip</button>
        </div>
        <p class="nmp-status">“${item.reply}”</p>
      </div>`).join('')}<span class="nmp-branch-result" role="status"></span>`;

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

    const demos = {dialogue,countdown,branch,camera};
    return `${build}
      ${trace}
      <div class="nmp-studies">
        <h3>Programming the four scenes</h3>
        ${studies.map(({id,title,text},i)=>`<article class="nmp-study" data-study="${id}" aria-labelledby="nmp-${id}">
          <div class="nmp-explanation">
            <h4 id="nmp-${id}"><span aria-hidden="true">0${i+1}</span> ${title}</h4>
            <p>${text}</p>
            ${id==='countdown'?`<ol class="nmp-phases" aria-label="Timing from the moment a player can act">
              <li>Prompt<strong>1.0 s</strong></li>
              <li>Clock enters<strong>1.3 s</strong></li>
              <li>Countdown<strong>7.0 s</strong></li>
            </ol>`:''}
            ${id==='branch'?link({lines:[1499,1507],focus:[1500,1503]},'See how the code locks the first choice'):''}
          </div>
          ${block(id,studies[i])}
          <div class="nmp-demo">${demos[id]}</div>
        </article>`).join('')}
      </div>
      <div class="nmp-testing">
        <h3>Testing the transitions</h3>
        <p>The sketch passed <strong>21 story checks</strong> and <strong>58 camera checks</strong> using simulated video events and camera readings. I used these tests to check how the program handles interruptions and repeated input.</p>
        <div class="nmp-tests">
          <div><h4>The door stays open</h4><p>The camera keeps seeing the open doorway. The response plays once.</p>${link({lines:[2560,2574],focus:[2570,2571]},'View detection code')}</div>
          <div><h4>A clip ends after a restart</h4><p>The old clip can’t advance the new scene.</p>${link({lines:[1307,1321],focus:[1308,1310]},'View playback code')}</div>
          <div><h4>The camera disconnects</h4><p>The animation pauses so the story can’t move on without the player.</p>${link({lines:[1638,1651],focus:[1645,1647]},'View pause code')}</div>
        </div>
      </div>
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
  function focusCode(study,range) {
    const block = study.querySelector('.nm-code-window');
    block.dataset.focus = range.join('-');
    markLines(block.querySelector('pre'),range);
  }

  function initSource(root,listen,cleanups) {
    const dialog = root.querySelector('dialog');
    const pre = dialog.querySelector('pre');
    const windows = root.querySelectorAll('.nm-code-window');
    const controller = new AbortController();
    let sketch;
    // A running timer uses the timing constants. At zero, follow the
    // decision in onActionTimeout instead of highlighting an inactive guard.
    function selectLines(study,lines,focus) {
      const view=study.querySelector('.nm-code-window');
      if (view.dataset.nmLines!==lines.join('-')) {
        view.dataset.nmLines=lines.join('-');
        const read=view.querySelector('[data-read-source]');
        const label='Lines '+lines.join('–');
        read.querySelector('span').textContent=label;
        read.setAttribute('aria-label','Open sketch.js at '+label+' for the timer');
        if (sketch) showLines(view.querySelector('code'),sketch.slice(lines[0]-1,lines[1]),lines[0]);
      }
      focusCode(study,focus);
    }
    const show = ref=>{
      const [start,end] = rangeOf(ref.dataset.nmLines);
      dialog.querySelector('strong').textContent = `sketch.js   ${start}–${end}`;
      if (!pre.querySelector('[data-number]')) showLines(pre.firstElementChild,sketch);
      dialog.showModal();
      pre.scrollLeft = 0;
      markLines(pre,rangeOf(ref.dataset.focus));
      pre.focus({preventScroll:true});
    };
    listen(dialog.querySelector('[data-close]'),'click',()=>dialog.close());
    listen(dialog,'click',event=>{
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    const sourceButtons = root.querySelectorAll('[data-read-source],button[data-nm-lines]');
    sourceButtons.forEach(button=>{
      button.disabled = true;
      listen(button,'click',()=>show(button.closest('[data-nm-lines]')));
    });
    cleanups.push(()=>{
      controller.abort();
      if (dialog.open) dialog.close();
    });
    listen(root.querySelector('.nm-build'),'click',event=>{
      const button = event.target.closest('[data-build]');
      if (button) scrollToFocus();
    });
    listen(root.querySelector('.nm-build'),'keydown',event=>{
      if (event.defaultPrevented) scrollToFocus();
    });

    listen(root,'click',event=>{
      const collapsed = event.target.closest('[data-expand-code][aria-expanded="false"]');
      if (collapsed) {
        const block = collapsed.closest('.nm-code-window');
        markLines(block.querySelector('pre'),rangeOf(block.dataset.focus));
      }
    });

    function scrollToFocus() {
      const view = root.querySelector('.nm-build-detail:not([hidden]) .nm-code-window');
      if (view) markLines(view.querySelector('pre'),rangeOf(view.dataset.focus));
    }

    fetch(sketchURL,{signal:controller.signal})
      .then(response=>{
        if (!response.ok) throw new Error('Sketch unavailable');
        return response.text();
      })
      .then(text=>{
        if (controller.signal.aborted) return;
        const rows = text.trimEnd().split(/\r?\n/);
        if (!rows[3394]?.includes('await predict')) throw new Error('Sketch version mismatch');
        const encoded = text.match(/const ACT2_CAMERA_MODEL = [\s\S]*?base64,([^"]+)/)[1];
        const metadata = JSON.stringify(JSON.parse(atob(encoded)),null,2).split('\n');
        windows.forEach(view=>{
          const [from,to] = rangeOf(view.dataset.nmLines);
          const lines = view.dataset.file==='metadata.json' ? metadata :
            view.dataset.file==='Click prototype' ? prototype.split('\n') : rows.slice(from-1,to);
          showLines(view.querySelector('code'),lines,from);
          markLines(view.querySelector('pre'),rangeOf(view.dataset.focus));
        });
        sketch = rows;
        sourceButtons.forEach(button=>button.disabled=false);
      })
      .catch(()=>{
        if (controller.signal.aborted) return;
        windows.forEach(view=>{
          view.querySelector('code').textContent = 'Use the p5.js source code link above to view the sketch.';
          view.querySelector('[data-expand-code]').hidden = true;
        });
        sourceButtons.forEach(button=>button.hidden=true);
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
    listen(document,'visibilitychange',()=>{ if (document.hidden && frame) pause(); });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry])=>{
        if (!entry.isIntersecting && frame) pause();
      });
      observer.observe(study);
      cleanups.push(()=>observer.disconnect());
    }
    cleanups.push(pause);
    return (total,progress=total)=>{
      duration=total;
      elapsed=progress;
      pause();
      paint(elapsed,duration);
    };
  }

  function initDialogue(study,choose,listen,cleanups) {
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
      focusCode(study,[1390+longer]);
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
    const phases=study.querySelectorAll('.nmp-phases li');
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
        selectLines(study,[1509,1518],[1515,1517]);
      } else {
        status.innerHTML=`<strong>The clock stops.</strong> The player can still ${scene.prop}. The scene stays in <code>${scene.state}</code>.`;
        selectLines(study,[1509,1518],[1513]);
      }
    },listen,cleanups);
    listen(range,'input',()=>set(total,Math.round(range.valueAsNumber*1000)));
    choose(study,2,i=>{
      scene=scenes[i];
      phase=undefined;
      study.querySelectorAll('.nmp-clock-scene > div').forEach((el,n)=>el.hidden=n!==i);
      set(total);
    });
  }

  function initBranches(study,choose,listen,cleanups) {
    const views=study.querySelectorAll('.nmp-ending');
    const announce=study.querySelector('.nmp-branch-result');
    const videos=study.querySelectorAll('video');
    const stop=()=>videos.forEach(movie=>movie.pause());
    cleanups.push(stop);
    listen(document,'visibilitychange',()=>{ if (document.hidden) stop(); });
    if ('IntersectionObserver' in window) {
      const observer=new IntersectionObserver(([entry])=>{ if (!entry.isIntersecting) stop(); });
      observer.observe(study);
      cleanups.push(()=>observer.disconnect());
    }
    videos.forEach((movie,i)=>{
      const button=views[i].querySelector('[data-clip]');
      const label=action=>{
        button.textContent=action+' clip';
        button.setAttribute('aria-label',button.textContent+' for '+endings[i].name);
      };
      listen(movie,'play',()=>label('Pause'));
      listen(movie,'pause',()=>label(movie.ended ? 'Replay' : movie.currentTime ? 'Resume' : 'Play'));
      listen(movie,'ended',()=>label('Replay'));
      listen(button,'click',async()=>{
        if (!movie.paused) return movie.pause();
        try {
          await movie.play();
        } catch (error) {
          if (error.name!=='AbortError') {
            movie.controls=true;
            button.hidden=true;
          }
        }
      });
    });
    choose(study,0,index=>{
      stop();
      views.forEach((view,i)=>view.hidden=i!==index);
      const movie=videos[index];
      if (movie.currentTime>0) {
        movie.load();
        const button=views[index].querySelector('[data-clip]');
        button.textContent='Play clip';
        button.setAttribute('aria-label','Play clip for '+endings[index].name);
      }
      announce.textContent=endings[index].name+'. '+endings[index].reply;
      focusCode(study,endings[index].focus);
    });
  }

  function initCamera(study,choose,file) {
    const target=study.querySelector('.nmp-snapshots figure:last-child img');
    const status=study.querySelector('.nmp-status');
    choose(study,1,index=>{
      const changed=index===1;
      const scene=scenes[changed ? 3 : 2];
      target.src=file('ready-'+scene.image);
      target.alt=scene.label+' at the choice point';
      study.querySelector('[data-destination]').textContent=scene.label;
      study.querySelector('[data-version]').textContent=changed ? 'generation = 2' : 'generation = 1';
      status.innerHTML=changed ?
        '<strong>Versions differ.</strong> The program discards the friend’s placement. The new scene is waiting for the cross.' :
        '<strong>Versions match.</strong> This reading can count toward the 0.8 seconds the friend needs to stay in place.';
      focusCode(study,changed ? [3397,3399] : [3402,3404]);
    });
  }

  function init(root,listen,cleanups) {
    function choose(study,initial,update) {
      const buttons=[...study.querySelectorAll('[data-option]')];
      const select=index=>{
        buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
        update(index);
      };
      buttons.forEach((button,i)=>{
        listen(button,'click',()=>{ if (button.getAttribute('aria-pressed')!=='true') select(i); });
        listen(button,'keydown',event=>{
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          const last=buttons.length-1;
          const to={ArrowLeft:i===0?last:i-1,ArrowRight:i===last?0:i+1,Home:0,End:last}[event.key];
          if (to===undefined) return;
          event.preventDefault();
          buttons[to].focus({preventScroll:true});
          select(to);
        });
      });
      select(initial);
    }
    const study=name=>root.querySelector(`[data-study="${name}"]`);
    const selectLines=initSource(root,listen,cleanups);
    initDialogue(study('dialogue'),choose,listen,cleanups);
    initCountdown(study('countdown'),choose,listen,cleanups,selectLines);
    initBranches(study('branch'),choose,listen,cleanups);
    initCamera(study('camera'),choose,id=>base+id+'.webp');
  }
  return {render,init};
})();
