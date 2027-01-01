// Keep related photographs and code excerpts together in the reading order.
function intimacyMaking(chapter) {
  const media = 'assets/p1-final-system/';
  const photo = (file, alt, caption = '') => {
    const detail = file.startsWith('p1-');
    const src = (detail ? 'assets/' : media) + file;
    const size = detail ? ' width="1080" height="1440"' :
      file === 'nylon.jpg' ? ' width="219" height="93"' :
      file === 'elastic.jpg' ? ' width="190" height="93"' : sizeFor(src);
    return `<figure class="case-figure"><img src="${src}"${size} loading="lazy" decoding="async" alt="${alt}">${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
  };
  // Keep each original photograph and drawing independently inspectable.
  const buildFigure = (file, alt, caption, width, height, mark = '', backup = '') => {
    const src = 'assets/p1-build/' + (file.includes('.') ? file : file + '.webp');
    const loading = backup ? `loading="eager" data-backup="${media + backup}"` : 'loading="lazy"';
    return `<figure class="case-figure">
      <span class="mk-image${mark ? ' mk-mark-' + mark : ''}"><img src="${src}" width="${width}" height="${height}" alt="${alt}" ${loading} decoding="async"></span>
      <figcaption>${caption}</figcaption>
    </figure>`;
  };
  // Keep dimension lines on the edges of the drawing, even as its column changes size.
  const elevation = (view, alt, width, height, across, upright = '') => `
    <figure class="case-figure">
      <div class="mk-drawing" style="--drawing-ratio:${width}/${height}">
        <img src="assets/p1-build/${view}.webp" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async">
        <svg class="mk-across" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
          <path vector-effect="non-scaling-stroke" d="M1 0V10 M1 5H99 M99 0V10"/>
        </svg>
        ${upright ? `<svg class="mk-upright" viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true">
          <path vector-effect="non-scaling-stroke" d="M0 1H10 M5 1V99 M0 99H10"/>
        </svg><span class="mk-height">${upright}</span>` : ''}
      </div>
      <figcaption>${across}<strong>${view[0].toUpperCase() + view.slice(1)} view</strong></figcaption>
    </figure>`;
  const samples = [
    ['latex', '0.8 mm latex', 'The cut ends frayed.'],
    ['elastic', '0.8 mm elastic', 'Regained its length.', true],
    ['cord', '1 mm nylon cord', 'The braid was bulky at the joints.'],
    ['thin', '0.4 mm nylon', 'Hard to see against white.'],
    ['nylon', '1 mm nylon thread', 'Indented the glove.', true]
  ];
  const threads = [
    ['Elastic Cord for the Heads', 'head', 'Elastic cord', 'Red elastic cord emerging from the eyes of a printed head',
      'Each turn changes the length of the thread path from each eye. I chose <strong>0.8 mm elastic cord</strong> because it <strong>stretches</strong> as the heads turn and <strong>recovers its length</strong> as they return to centre.'],
    ['Nylon Thread for the Hands', 'hand', 'Nylon thread', 'Nylon thread around the fingers of a printed hand',
      'Elastic would absorb part of the spool’s pull. I chose <strong>1 mm nylon thread</strong> for its <strong>low stretch</strong>, which lets the spool pull the glove into the groove.']
  ];
  const body4 = `
    <div class="in-block mk-model">
      <h3>Mechanical Design</h3>
      <p>I modelled the full installation in <strong>Blender</strong> to check its <strong>overall proportions</strong>, position the heads and hands relative to the screen, and coordinate their movement with the <strong>central lift</strong>.</p>
      <div class="mk-strip mk-views">
        ${elevation('front', 'Front elevation of the two heads, screen, hands and central lift', 773, 1190, 'W 1300 mm', 'H 2018 mm')}
        ${elevation('side', 'Side elevation showing the clearances between the hands, screen and frame', 781, 1189, 'D 1317 mm')}
        ${elevation('top', 'Plan of the supporting frame, screen and paired heads', 773, 783, 'W 1300 mm', 'D 1317 mm')}
      </div>
      <div class="mk-strip mk-parts">
        ${buildFigure('head-mount', 'Arrows at the neck joint indicate tilt and turn', '<strong>Head mount</strong> Pitch and yaw', 426, 294)}
        ${buildFigure('wrist', 'Two servos rotate the wrists in opposite directions', '<strong>Wrist servos</strong> Hand rotation', 426, 294)}
        ${buildFigure('belt', 'A belt connects the drive pulley to the spool pulley', '<strong>Belt drive</strong> Spool rotation', 426, 294)}
        ${buildFigure('lift', 'The platform moves between two upright guides', '<strong>Lifting platform</strong> Vertical travel', 426, 294)}
      </div>
    </div>
    <div class="in-block mk-process">
      <div>
        <h3>Frame Assembly</h3>
        <p>I checked the guides with a <strong>spirit level</strong>, aligned the <strong>lift rails</strong> and mounted the head and wrist servos. I tightened the <strong>diagonal brace clamps</strong> to secure the frame.</p>
        <div class="mk-strip mk-frame">
          ${buildFigure('frame', 'Assembled frame with the two lift guides aligned', 'Frame', 580, 630)}
          ${buildFigure('mount', 'The servo mount and its support rods', 'Servo mount', 620, 630)}
          ${buildFigure('brace-clamp.jpg', 'Tightening the clamp that locks a diagonal support to the frame', 'Brace clamp', 1275, 1700, 'brace')}
        </div>
      </div>
      <div>
        <h3>Motion Testing</h3>
        <p>I first ran the lift without thread. Under tension it <strong>stalled midway</strong>. I <strong>rerouted the threads</strong> and <strong>added slack</strong> so the platform could complete its descent.</p>
        <div class="mk-strip mk-motion">
          ${buildFigure('raised', 'The spool at the upper end of the lift travel', 'Platform raised', 756, 519)}
          ${buildFigure('lowered', 'The spool after the lift completes its descent', 'Platform lowered', 756, 519)}
        </div>
      </div>
    </div>
    <div class="in-block mk-materials">
      <h3>Thread Selection</h3>
      <p>I tensioned and released five samples to compare <strong>stretch</strong> and <strong>recovery</strong>. I also checked each red line’s <strong>visibility</strong> against the white forms.</p>
      <div class="mk-strip mk-samples">
        ${samples.map(([file, name, result, chosen]) => buildFigure(file, name + ' sample',
          `<strong>${name}</strong> ${result}`, 900, 450, chosen ? file : '')).join('')}
      </div>
      ${threads.map(([title, file, material, use, reason]) => `
        <div class="mk-comparison">
          <div><h4>${title}</h4><p>${reason}</p></div>
          <div class="mk-strip mk-states">
            ${buildFigure(file+'-slack', material+' at rest', 'Slack', 920, 460, '', file+'-slack.jpg')}
            ${buildFigure(file==='hand'?'hand-taut.webp?v=c352a9822aa2':'head-taut', material+' pulled taut', 'Under tension', 920, 460, '', file+'-tension.jpg')}
            ${buildFigure(file+'-fit', use, 'In use', 920, 460, '', file+'-fit.jpg')}
          </div>
        </div>`).join('')}
    </div>
    <div class="in-block mk-design">
      <h3>Groove Design for the Printed Hand</h3>
      <p>I wanted viewers to see the <strong>pressure of the thread</strong> on the clasped hands. The printed fingers couldn’t yield, so I cut a groove and stretched a <strong>white glove</strong> over it. The fabric hides the cut at rest and sinks into it under tension, like a mark pressed into skin.</p>
      <div class="mk-strip mk-effect">
        ${buildFigure('groove-rest.svg', 'Cross-section of the slack thread resting on the glove above the groove', 'Slack', 88, 35)}
        ${buildFigure('groove-pull.svg', 'Cross-section of the taut thread pressing the glove into the groove', 'Under tension', 88, 35)}
        ${buildFigure('groove-contact', 'Indentation where the red thread presses into the white glove', 'Glove under tension', 888, 798, 'contact')}
      </div>
      <p>I compared <strong>two groove widths</strong> to see how long I could keep that mark hidden.</p>
      <div class="mk-options">
        <div>
          <h4>Broad groove</h4>
          <div class="mk-strip">
            ${buildFigure('broad', 'Bare print with a wide channel across the palm', 'Bare print', 960, 415)}
            ${buildFigure('broad-glove', 'The outline of the broad channel is visible through the glove before the thread tightens', 'With glove', 960, 415)}
          </div>
          <p>The <strong>broad groove</strong> showed through the glove at rest. The hand already looked <strong>compressed</strong> before the spool began to turn.</p>
        </div>
        <div>
          <h4>Fine groove</h4>
          <div class="mk-strip">
            ${buildFigure('fine', 'Bare print with a narrow channel across the palm', 'Bare print', 960, 415)}
            ${buildFigure('fine-glove', 'The glove bridges the fine groove and stays smooth at rest', 'With glove', 960, 415, 'groove')}
          </div>
          <p>The <strong>fine groove</strong> stays hidden until the thread pulls the white glove into it. I chose it so the <strong>indentation</strong> would appear as the spool took up the slack.</p>
        </div>
      </div>
    </div>`;
  const tests = [
    ['Lift motor and driver test', 'bench', 'Lift motors, drivers and power supply connected on the workbench', [
      ['lift-drivers','Two motor drivers and their power supply on the bench'],
      ['lift-rail','Lower end of a lift rail inside the aluminium frame'],
      ['lift-bracket','Fastening the platform bracket to the rail']
    ]],
    ['Neck joint alignment', 'joint', 'Adjusting a joint on the frame alongside the motor drivers', [
      ['neck-pivot','Tightening the pivot on the rotating base'],
      ['neck-servo','Securing the tilt servo to its bracket'],
      ['neck-socket','Aligning the socket of the printed head with the neck joint']
    ]],
    ['Lift frame wiring', 'lift', 'The lift frame connected to the power supply and drivers below', [
      ['wiring-board','Connecting leads to the Arduino board'],
      ['wiring-panel','Wires running from the four sliders behind the console'],
      ['wiring-frame','Cables routed along the frame beside the platform']
    ]]
  ];
  const body5 = `
    <div class="in-block mk-hardware">
      <h3>Hardware Connections</h3>
      <p>I used an <strong>Arduino Uno Rev3</strong> to read four sliders on <strong>A0–A3</strong> and coordinate nine motors. With <strong>six servos</strong> I can set each head’s pan and tilt and each wrist’s angle independently. I used <strong>three stepper motors</strong> to time the pull of the spool with the descent of the platform.</p>
      ${photo('wiring.webp','Arduino Uno Rev3 wiring diagram. Four analogue sliders, six servos, two lift drives and a thread spool drive share a common signal ground. The host computer connects over USB at 9600 baud.','Wiring diagram by Sophia Yang, 2026. Arduino Uno Rev3 photograph from Electronix Express.')}
      <div class="mk-circuit">
        <div>
          <h4>Power distribution</h4>
          <p>A <strong>24 V supply</strong> feeds the three stepper drivers. A separate <strong>5 V supply</strong> powers the servos and sliders. This keeps motor current off the Uno. A <strong>common signal ground</strong> gives the board, sliders and driver inputs the same voltage reference.</p>
        </div>
        <div>
          <h4>Motor timing</h4>
          <p>I gave each lift motor its own <strong>HPD322 driver</strong> and the spool a <strong>DM542S</strong>. The Servo library uses <strong>Timer1</strong>, so I used <strong>Timer2</strong> to pulse all three drivers together. The step timing stays independent of slider sampling and serial traffic.</p>
        </div>
      </div>
    </div>
    <div class="in-block mk-bench">
      <h3>Bench and Assembly Tests</h3>
      <p>I tested the <strong>lift drives</strong> on the bench first, then checked the <strong>neck joints</strong> and <strong>cable clearance</strong> on the frame.</p>
      <div class="mk-workbench">
        ${tests.map(([name, file, description, photos], i) => `
          <div id="mk-test-${i}">
            <div class="mk-strip mk-photos mk-photos-${file}">
              ${photo(file+'.jpg', description)}
              ${photos.map(([key, alt]) => photo('p1-'+key+'.webp',alt)).join('')}
            </div>
            <h4>${name}</h4>
            <p>${[
              'Both drivers receive the same pulse count. I checked that the two sides of the platform travelled <strong>equal distances</strong> and <strong>stayed level</strong>.',
              'I aligned the pivot and tilt servo with the <strong>printed socket</strong> so the heads could <strong>turn independently</strong> of the lift.',
              'I routed the <strong>four slider leads</strong> to the Uno beneath the console, keeping them clear of the <strong>moving carriage</strong> and thread guides.'
            ][i]}</p>
          </div>`).join('')}
      </div>
    </div>
    <div class="in-block eng-program" id="eng-program">
      <div class="eng-title">
        <h3>Programming the Installation</h3>
        <button type="button" data-open-file="app.js" data-start-line="427" data-end-line="433" aria-haspopup="dialog">View source code</button>
      </div>
      <p>I wanted visitors to see the figures <strong>consult the screen</strong> before turning towards each other or away. The <strong>Arduino Uno</strong> reads the sliders and times the motors. The <strong>browser</strong> sends a fixed set of ratings to a local <strong>Node.js</strong> service, then turns its verdict into a motion command.</p>
      <div class="eng-studies">
        <article class="eng-study" id="mk-step-0">
          <div>
            <h4><span>01</span> Reading a steady hand</h4>
            <p>Every <strong>5 ms</strong>, I average four readings per slider and move the filtered value a quarter of the way towards that average. This damps electrical noise without making a deliberate adjustment feel sluggish.</p>
            <p>The browser receives <strong>S1</strong> packets over <strong>Web Serial</strong> at 9,600 baud roughly every 70 ms, even at rest. If valid packets stop for over <strong>1.5 seconds</strong>, the browser clears the live input. Otherwise a lost connection could look like a finished rating.</p>
          </div>
          ${excerpt('MatchmakingSliders.ino', 208, [215, 222], `void tickSliders() {
  const unsigned long now = millis();
  if ((unsigned long)(now - lastSampleMs) >= SAMPLE_INTERVAL_MS) {
    lastSampleMs = now;
    for (uint8_t i = 0; i < SLIDER_COUNT; ++i) {
      const int32_t target = (int32_t)readAveraged(SLIDER_PINS[i]) * 256;
      // EMA in fixed point: smoothing without blocking or float arithmetic.
      filteredQ8[i] += (target - filteredQ8[i]) / 4;
    }
  }
  if ((unsigned long)(now - lastSendMs) >= SEND_INTERVAL_MS) {
    lastSendMs = now;
    // Repeat unchanged values too: the browser uses these frames as a heartbeat.
    // Keep ADC and servo updates responsive if a control reply is transmitting.
    if (Serial.availableForWrite() >= 51) sendAttributes();
  }
}`, 212)}
          <figure class="eng-signal">
            <div class="eng-legend"><span>Four-read average</span><span>Filtered value</span></div>
            <div class="eng-plot" role="img" aria-label="Simulated change in ADC counts. A single spike at 15 milliseconds decays quickly. A sustained change at 60 milliseconds brings the filtered signal close to the new level.">
              <span>+32</span><span>+8</span><span>0</span>
              <svg viewBox="0 0 480 128" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0H480 M0 96H480 M0 128H480 M120 0V128 M240 0V128 M360 0V128" stroke="var(--case-border)" stroke-dasharray="3 4"/>
                <path d="M0 128H60V0H80V128H240V0H480" stroke="var(--case-muted)" stroke-width="2" stroke-dasharray="6 3"/>
                <path d="${filterTrace()}" stroke="var(--case-accent)" stroke-width="2.5"/>
              </svg>
              <div><span>0</span><span>30</span><span>60</span><span>90</span><span>120 ms</span></div>
            </div>
            <figcaption>In this simulation, a 32-count spike in the analogue input moves the filtered value by just 8 counts.</figcaption>
          </figure>
        </article>
        <article class="eng-study eng-logic" id="mk-step-1">
          <div>
            <h4><span>02</span> Sending a complete profile</h4>
            <p>The installation software defaults to <strong>automatic matching</strong>. Once visitors move each slider at least <strong>two points</strong> from its starting value, a <strong>five-second countdown</strong> begins. A change of two points or more restarts it. A one-point fluctuation doesn’t.</p>
            <p>In parallel, MediaPipe checks that exactly <strong>one full face</strong> stays in frame for <strong>900 ms</strong>. When both checks pass, the software captures the portrait and locks the ratings. It displays the profile for at least <strong>1.8 seconds</strong> while the heads turn towards the screen, then submits the ratings automatically.</p>
            <p>The browser sends only the ratings, evaluation role and candidate ID to <code>/api/evaluate</code>. The <strong>portrait stays in the browser</strong> and plays no part in the score.</p>
            <p>The server uses <strong>exact fractions</strong> to check each matching rule. I round the scores only when displaying them so a rounding error can’t change the <strong>motion command</strong>.</p>
          </div>
          ${excerpt('matching-model.mjs', 49, [52, 58, 66, 67, 68, 81, 87], `  const mc = ma.map((value, index) => weighted(value, WEIGHTS.male[index]));
  const fc = fa.map((value, index) => weighted(value, WEIGHTS.female[index]));
  const mt = mc.reduce(add, { n: 0n, d: 1n }), ft = fc.reduce(add, { n: 0n, d: 1n });
  const dt = gap(mt, ft), ds = gap(ma[1], fa[1]);
  const checks = [];
  let path = 'unmet', economicRole = null;

  // 1. Standard Match allows a total gap of up to 10 and a status gap of up to 30.
  const scoreWithin10 = le(dt, 10), socialWithin30 = le(ds, 30);
  const standard = scoreWithin10 && socialWithin30;
  checks.push({ key: 'standard', status: standard ? 'passed' : 'failed', scoreWithin10, socialWithin30 });
  if (standard) {
    path = 'standard';
    checks.push({ key: 'economic', status: 'not-required' }, { key: 'exchange', status: 'not-required' });
  } else {

    // 2. Economic Override requires E > 85 for either profile, regardless of both gaps.
    const maleOverride = gt(ma[0], decimal(85));
    const femaleOverride = gt(fa[0], decimal(85));
    const economic = maleOverride || femaleOverride;
    checks.push({ key: 'economic', status: economic ? 'passed' : 'failed',
      maleOverride, femaleOverride });
    if (economic) {
      path = 'economic';
      checks.push({ key: 'exchange', status: 'not-required' });
    } else {

      // 3. Cross-Capital Exchange allows a total gap of up to 20. Either profile can be A.
      // A leads in E. B leads in both P and R, with P >= 80 and R >= 65.
      const scoreWithin20 = le(dt, 20);
      const maleEconomic = crossCapitalExchange(ma, fa);
      const femaleEconomic = crossCapitalExchange(fa, ma);
      const exchange = scoreWithin20 && (maleEconomic || femaleEconomic);
      if (exchange) { path = 'exchange'; economicRole = maleEconomic ? 'male' : 'female'; }
      checks.push({ key: 'exchange', status: exchange ? 'passed' : 'failed', scoreWithin20, maleEconomic, femaleEconomic });
    }
  }
  return {
    modelVersion: MODEL_VERSION, path, pathName: PATH_NAMES[path], matched: path !== 'unmet',`, 49)}
        </article>
        <article class="eng-study" id="mk-step-2">
          <div>
            <h4><span>03</span> Timing the reveal</h4>
            <p>By the time the scores appear, the server has already returned a verdict. I keep the heads facing the screen for <strong>2.8 seconds</strong> of scores, <strong>2 seconds</strong> of rule checks and at least <strong>700 ms</strong> of the result. An earlier turn would give the verdict away.</p>
            <p>On the next visible frame, <code>onOutcome</code> maps <strong>true</strong> to pose 3 and <strong>false</strong> to pose 1. One pose command lets the Uno time the entire gesture independently of the browser’s frame rate.</p>
          </div>
          ${excerpt('app.js', 427, [431, 433], `matchFlow = new MatchingFlow({
  onInput: () => servo.requestPose(1,{clearQueued:true,rearm:true}),
  onProcessing: async () => {
    const available=servo.connected&&servo.supported;
    return {available,ready:await servo.requestPose(2)};
  },
  onOutcome: matched => servo.requestPose(matched?3:1,{clearQueued:!matched}),
  getInput: () => ({ attributes, source: attributeSource }),
  getTracking: () => ({ phase, running, faceCount, ...fullFace.getState(performance.now()) }),`, 431)}
          <figure class="eng-screen-time">
            <div class="eng-stages" role="img" aria-label="The screen shows weighted scores from 0 to 2.8 seconds, checks rules until 4.8 seconds, then shows the result. The heads face the screen until at least 5.5 seconds.">
              <div><span>0 s</span><span>2.8 s</span><span>4.8 s</span><span>5.5 s</span></div>
              ${['Weights','Rule checks','Result','Heads facing screen'].map(label=>`<div><b>${label}</b><i></i></div>`).join('')}
            </div>
            <figcaption>The <strong>5.5 seconds</strong> are reading time. Before sending the command, I check that the result is still visible and the round hasn’t been reset.</figcaption>
          </figure>
        </article>
        <article class="eng-study" id="mk-step-3">
          <div>
            <h4><span>04</span> Sequencing nine motors</h4>
            <p>If the match fails, the heads simply turn away. If it succeeds, four neck servos bring the figures face to face. I wanted the <strong>red thread</strong> to look as if it drew their hands together. Relying on tension alone could <strong>jam the mechanism</strong>, so I used two <strong>wrist servos</strong> to turn the hands inwards by 45° each. Once the hands meet, the platform descends and the spool tightens the thread.</p>
            <p>I update servo angles every <strong>20 ms</strong> with cubic easing. A separate timer pulses the two lift drivers and spool driver together, ramping from <strong>100 to 250 pulses per second</strong> over the first second.</p>
          </div>
          ${excerpt('MatchmakingSliders.ino', 356, [358, 359, 361, 362, 366], `void finishPhase() {
  if (motionPhase == HAND_OPEN) { beginPhase(HEAD_MOVE); return; }
  if ((motionPhase == HEAD_MOVE || motionPhase == INITIAL_SETTLE) && activeState == 3) {
    beginPhase(HAND_CLOSE); return;
  }
  if (motionPhase == HAND_CLOSE && activeState == 3) {
    beginPhase(POST_MATCH); return;
  }
  moving = false;
  handReportPending = true;
  queueReply(activeToken, activeState, DONE);
}`)}
          <figure class="eng-timing">
            <div class="eng-motion" role="img" aria-label="Matched pose. The heads turn in the first five seconds. The wrists turn in the next five. The lift and spool run together for the final five seconds.">
              <div class="eng-axis"><span>0 s</span><span>5 s</span><span>10 s</span><span>15 s</span></div>
              ${[
                ['Heads turn', 'Inward', 'M0 52 C100 52 200 8 300 8 H900'],
                ['Hands close', '45° per wrist', 'M0 52 H300 C400 52 500 8 600 8 H900'],
                ['Lift and spool', '100–250 pulses/s', 'M0 52 H600 V34.4'+Array.from({length:120},(_,j)=>` H${600+(j+1)/2} V${(52-44*80/(199-j)).toFixed(2)}`).join('')+' H900 V52']
              ].map(([label,value,d],i)=>`<div class="eng-trace">
                <div><b>${label}</b><small>${value}</small></div>
                <svg viewBox="0 0 900 60" preserveAspectRatio="none" aria-hidden="true">
                  <rect x="${300*i}" y="0" width="300" height="60" fill="#f5dfda"/>
                  <path d="M0 0V60 M300 0V60 M600 0V60 M900 0V60" stroke="#d5b6ac" stroke-dasharray="4 3" fill="none"/>
                  <path d="${d}" stroke="currentColor" fill="none" stroke-width="2" vector-effect="non-scaling-stroke"/>
                </svg>
              </div>`).join('')}
            </div>
            <figcaption class="eng-caption">The motion clock starts when the Uno accepts <strong>pose 3</strong>. The curves show programmed turn progress and pulse rate across three five-second phases.</figcaption>
          </figure>
        </article>
        <article class="eng-study eng-logic eng-feedback" id="mk-step-4">
          <div>
            <h4><span>05</span> Confirming a single pull</h4>
            <p>Repeating a command could wind the thread twice. Each <strong>P2</strong> request carries a random token and a target pose. I check both in the <strong>V2</strong> reply. If the first acknowledgement takes more than <strong>2.5 seconds</strong>, the browser stops the queue without resending the command.</p>
            <p>In testing, thread tension once <strong>stalled the lift</strong> halfway down. <strong>DONE</strong> confirms that the timer finished. Without <strong>position sensors</strong>, I still have to check the travel myself. A reset opens the hands and turns the heads outwards, leaving the platform and spool in place.</p>
          </div>
          ${excerpt('servo-control.mjs', 96, [97, 98, 103, 106, 107, 108], `    } else if(status==='STARTED'||status==='MOVING') {
      if(this.active&&this.active.token!==token)return;
      if(this.active&&this.active.pose!==pose){this.timeout(this.active,'Controller reported a different target pose. Check the installation.');return;}
      this.boardBusy=true;this.targetPose=pose;this.token=token;
      if(this.active) {
        this.active.started=true;clearTimeout(this.active.timer);
        const active=this.active;
        active.timer=setTimeout(()=>this.timeout(active,'Pose completion not confirmed. Check the controller; no automatic replay.'),30000);
      }
      this.setState('running',\`Moving to pose \${pose}: \${names[pose]}. Each segment takes 5 seconds; steppers start after hand closure in pose 3.\`);
    } else if(status==='DONE') {
      if(this.active&&this.active.token!==token)return;
      if(this.active&&this.active.pose!==pose){this.timeout(this.active,'The requested pose was not confirmed. Check the installation.');return;}
      this.boardBusy=false;this.pose=pose;this.targetPose=pose;this.token=token;
      const active=this.active;this.active=null;this.finish(active,true);
      this.setState('done',\`Pose \${pose} complete: \${names[pose]}. Step pulses stopped; servo PWM remains active.\`);`)}
        </article>
      </div>
      <dialog class="eng-reader" aria-label="Installation source code">
        <div><select aria-label="Source file"></select><button type="button">Close</button></div>
        <pre tabindex="0" aria-label="Full file"></pre>
      </dialog>
    </div>`;

  // The excerpts match contiguous lines in source-v4.json and render before the full reader loads.
  function excerpt(file, first, highlights, source, focus=first) {
    const lines = source.split('\n');
    const range = `Lines ${first}–${first + lines.length - 1}`;
    return `<div class="eng-excerpt">
      <button type="button" class="eng-file" data-file="${file}" data-focus-line="${focus}" data-start-line="${first}" data-end-line="${first+lines.length-1}" aria-haspopup="dialog" aria-label="View ${file} in context, ${range}">${file} <small>${range}</small></button>
      <pre tabindex="0" data-focus-line="${focus}" role="region" aria-label="${file}, ${range}"><code>${lines.map((line, i) => {
        const number = first + i;
        return `<span data-line="${number}"${highlights.includes(number) ? ' class="eng-key"' : ''}>${esc(line)}</span>`;
      }).join('')}</code></pre>
    </div>`;
  }

  // Synthetic ADC deltas at 5 ms intervals, using the firmware’s Q8 integer update.
  function filterTrace() {
    let q8 = 0, path = 'M0 128';
    for (let i = 1; i < 24; i++) {
      const input = i === 3 || i >= 12 ? 32 : 0;
      q8 += Math.trunc((input * 256 - q8) / 4);
      path += ` H${i * 20} V${128 - q8 / 64}`;
    }
    return path + ' H480';
  }
  return chapter('intimacy-form', body4) + chapter('intimacy-control', body5);
}

// A time-compressed, five-stop explanation. The example packets in the
// diagram and the illustrated walkthrough are built from the same round.
function signalWalk(wealth, adc, result, pose, token) {
  const photo = (source,alt) => `<img loading="lazy" src="assets/${source}" alt="${alt}">`;
  const steps = [
    ['Input',`S1,137,${wealth},20,47,52,${adc.join(",")}`,
      `The Uno reads <strong>${adc[0]}</strong> out of 1,023. The browser saves all four ratings, with wealth at <strong>${wealth}</strong>.`,
      photo('p1-final-system/slider-input.webp','A visitor sets the physical sliders.'),'MatchmakingSliders.ino',208,222],
    ['Gaze',`P2,${token-1},2`,
      'I wait for the heads to face the screen before the server scores the pair.',
      photo('p1-final-system/read.jpg','A participant faces the screen between the two figures.'),'app.js',427,433],
    ['Decision',`POST /api/evaluate`,
      `The status gap is <strong>${result.socialGap}</strong> in both rounds. ${result.matched?'At 86, wealth overrides the 30-point limit.':'At 85, the 30-point limit still holds.'} The screen reveals the verdict first.`,
      scaleEngine.screen(result,'check','male'),'matching-model.mjs',52,69],
    ['Motion',`P2,${token},${pose}`,
      result.matched?'The Uno turns the heads inward, closes the hands, then starts the lift and spool. Three five-second stages make <strong>15 seconds</strong>.':'The heads turn away over <strong>five seconds</strong>. The hands stay apart and the spool stays still.',
      photo(scaleGestureFile('male',result.matched,'webp'), result.matched?'The hands touch under tension.':'The hands stay open.'),'MatchmakingSliders.ino',356,371],
    ['Reset','onInput()',
      'Reset clears the portrait and requests the open pose. I check the lift and spool myself. Neither rewinds.',
      photo('p1-narrative/belt-drive.jpg','The belt and pulley beneath the winding drum.'),'matching-flow.mjs',235,245]
  ];
  return `<div class="eng-walk" hidden>
    <div class="eng-stops" role="group" aria-label="Inspect a stage">
      ${steps.map(([name],i)=>`<button type="button" data-stop="${i}" aria-pressed="${!i}">${name}</button>`).join('')}
    </div>
    <div class="eng-frames">
      ${steps.map(([,signal,text,media,file,start,end],i)=>`<div class="eng-frame"${i?' hidden':''}>
        <div>${media}</div>
        <div>
          <code>${signal}</code>
          <p>${text}</p>
          <button type="button" data-open-file="${file}" data-start-line="${start}" data-end-line="${end}" aria-haspopup="dialog">${file} &nbsp; L${start}–${end}</button>
        </div>
      </div>`).join('')}
    </div>
  </div>`;
}

function setupSignalWalk(page) {
  const block = page.querySelector('.eng-pair');
  const play = block.querySelector('[data-run-signal]');
  const diagram = block.querySelector('[data-all-signals]');
  const current = () => block.querySelector('.eng-round:not([hidden]) .eng-walk');
  let timer, step=0;
  function pause() {
    clearTimeout(timer);
    timer=null;
    play.textContent = step===4 ? 'Replay' : 'Resume';
  }
  function show(index) {
    step = index;
    const walk = current();
    walk.hidden=false;
    diagram.hidden=false;
    walk.querySelectorAll('[data-stop]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
    walk.querySelectorAll('.eng-frame').forEach((f,i)=>f.hidden=i!==step);
  }
  function restore() {
    pause();
    block.querySelectorAll('.eng-walk').forEach(w=>w.hidden=true);
    diagram.hidden=true;
    play.textContent='Play 15-second walkthrough';
  }
  function run(index) {
    show(index);
    play.textContent='Pause';
    timer = setTimeout(()=>step===4 ? pause() : run(step+1),3000);
  }
  play.addEventListener('click',()=>{
    if (timer) pause();
    else {
      const opening=current().hidden;
      run(opening || step===4 ? 0 : step);
      // On a narrow display, bring both playback controls and the illustration into view.
      if(opening && current().getBoundingClientRect().bottom > window.innerHeight - 8) {
        const bar=block.querySelector('[data-wealth]');
        const top=bar.getBoundingClientRect().top-page.querySelector('.case-navigation').getBoundingClientRect().height-8;
        if (top>0) window.scrollBy({top,behavior:'instant'});
      }
    }
  });
  diagram.addEventListener('click',()=>{restore();play.focus({preventScroll:true});});
  block.querySelectorAll('[data-stop]').forEach(b=>b.addEventListener('click',()=>{show(+b.dataset.stop);pause();}));
  block.querySelectorAll('.eng-walk [data-open-file]').forEach(b=>b.addEventListener('click',pause));
  return {restore, sync() {
    if (diagram.hidden) return;
    pause();
    show(step);
  }};
}

// Two snapshots of the opening experiment. The S1 values
// here are filtered ADC counts. The sequence and pose tokens are illustrative.
function engineeringRound(wealth) {
  const adc = [wealth,...scaleTraceProfile.slice(1)].map(n=>Math.round(n*1023/100));
  const ratings = adc.map(count => Math.round(count * 100 / 1023));
  const candidate = scaleDefaults[1];
  const result = scaleEngine.evaluate(ratings, candidate);
  const pose = result.matched ? 3 : 1;
  const token = wealth === 85 ? 42 : 44;
  const fixed = value => value.toFixed(2);
  const scoreRow = (label, scores, profile) => `<tr>
    <th scope="row">${label}</th>
    ${scores.map((score,i)=>`<td>${profile===result.male && i===0 ? `<strong>${score}</strong>` : score} × ${profile.weights[i]}%</td>`).join('')}
    <td><strong>${fixed(profile.total)}</strong></td>
  </tr>`;
  const message = (from, to, text) =>
    `<span class="eng-wire${from > to ? ' eng-back' : ''}">
      <span class="eng-direction">${['Uno','Browser','Node.js'][from]} to ${['Uno','Browser','Node.js'][to]}</span>
      <code>${text}</code>
    </span>`;
  const exchange = (side, lines, note) =>
    `<li class="eng-${side}"><div>${lines.join('')}</div><span>${note}</span></li>`;

  return `<div class="eng-round" id="eng-round-${wealth}" ${wealth === 85 ? '' : 'hidden'}>
    ${signalWalk(wealth,adc,result,pose,token)}
    <table class="eng-totals" aria-label="Each total is the sum of four ratings multiplied by their weights">
      <thead><tr>
        <th scope="col">Rating × weight</th>
        ${scaleDimensions.map(([key,,label])=>`<th scope="col">${label}&nbsp;(${key})</th>`).join('')}
        <th scope="col">Total</th>
      </tr></thead>
      <tbody>
        ${scoreRow('His', ratings, result.male)}
        ${scoreRow('Hers', candidate, result.female)}
      </tbody>
    </table>
    <div class="eng-diagram">
      <div class="eng-machines"><span>Arduino Uno</span><span>Browser</span><span>Node.js</span></div>
      <ol class="eng-traffic" role="list">
        ${exchange('device', [
          message(0, 1, `<span class="eng-packet"><span><small>Packet</small>S1,137,</span><span><small>Ratings</small><b>${ratings[0]}</b>,${ratings.slice(1)},</span><span><small>ADC counts</small><b>${adc[0]}</b>,${adc.slice(1)}</span></span>`)
        ], `The first slider reads <strong>${adc[0]} out of 1,023</strong>. The Uno converts that to <strong>${ratings[0]}/100</strong>. The other sliders rate status, appearance and willingness to yield.`)}
        ${exchange('device', [
          message(1, 0, `P2,${token - 1},<b>2</b>`),
          message(0, 1, `V2,${token - 1},2,DONE`)
        ], 'Once the ratings settle and a face is in frame, the browser locks all four ratings. It waits for <strong>pose&nbsp;2</strong> to finish so both heads face the screen before scoring.')}
        ${exchange('service', [
          message(1, 2, 'POST /api/evaluate'),
          message(2, 1, `matched = <b>${result.matched}</b>`)
        ], `The total scores differ by <strong>${fixed(result.scoreGap)} points</strong>. The status gap is <strong>${result.socialGap}</strong>, above the limit of 30. ${result.matched ? 'The second rule overrides that limit.' : 'Neither exception applies.'}`)}
        ${exchange('device', [
          message(1, 0, `P2,${token},<b>${pose}</b>`),
          message(0, 1, `V2,${token},${pose},DONE`)
        ], `The browser reveals the result, then sends command ${token} for <strong>pose&nbsp;${pose}</strong>. After ${result.matched ? '15' : '5'} seconds the Uno returns <strong>DONE</strong> with the same ID.`)}
      </ol>
    </div>
    <figure class="eng-gesture">
      <img src="assets/p1-final-system/${result.matched ? 'matched' : 'unmatched'}.webp" width="${result.matched ? 475 : 473}" height="647" loading="lazy" alt="${result.matched ? 'The heads face one another and the two hands clasp.' : 'The heads turn away and the two hands stay open.'}">
      <figcaption><b>${result.matched ? 'Economic override' : 'No match'}</b>${result.matched ? 'The heads turn in, the hands close and the spool tightens the thread as the platform descends.' : 'The heads turn away. The hands stay open. Neither the platform nor the spool moves.'}</figcaption>
    </figure>
    <p class="eng-takeaway">${result.matched
      ? `His total rises by <strong>0.40</strong>, widening the gap from 2.45 to ${fixed(result.scoreGap)} points. The hands meet because his wealth rating now <strong>exceeds 85</strong>.`
      : `The rule requires a wealth rating <strong>above 85</strong>. A score of exactly 85 leaves the 30-point limit in place, so the figures turn away.`}</p>
  </div>`;
}

// Both examples use the same two stops. The labels are also click targets.
function wealthSwitch(intro) {
  const scope = intro ? 'point' : 'wealth';
  const stop = value => `<button type="button" data-${scope}="${value}" aria-pressed="${value===85}"
    aria-controls="${intro?'point-result':'eng-round-'+value}" aria-label="Income and assets, ${value} out of 100">${value}</button>`;
  return `<div class="score-switch${intro?' in-wealth':''}" role="group" aria-label="His income and assets rating">
    ${stop(85)}
    <input type="range" min="85" max="86" step="1" value="85" aria-label="Adjust his income and assets rating" aria-valuetext="85 out of 100">
    ${stop(86)}
  </div>`;
}

function engineeringSequence() {
  return `<section class="in-block eng-program" id="sc-example" aria-labelledby="sc-example-title">
    <div class="eng-pair">
      <div class="eng-choice">
        <h3 id="sc-example-title">How the Wealth Cutoff Works</h3>
        ${wealthSwitch(false)}
        <div class="eng-actions">
          <button type="button" data-run-signal>Play 15-second walkthrough</button>
          <button type="button" data-all-signals hidden>Show diagram</button>
        </div>
      </div>
      <p class="eng-context">My <a href="#project/intimacy/rules">matching rules</a> let wealth override a gap in education and career when <strong>E &gt; 85</strong>. In code, a threshold I chose can look like a mathematical fact.</p>
      <span class="eng-notice" role="status"></span>
      ${engineeringRound(85)}${engineeringRound(86)}
    </div>
  </section>`;
}
