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
  const buildFigure = (file, alt, caption, width, height, mark = '') => {
    const src = 'assets/p1-build/' + (file.includes('.') ? file : file + '.webp');
    return `<figure class="case-figure">
      <span class="mk-image${mark ? ' mk-mark-' + mark : ''}"><img src="${src}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async"></span>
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
            ${buildFigure(file+'-slack', material+' at rest', 'Slack', 920, 460)}
            ${buildFigure(file+'-taut', material+' pulled taut', 'Under tension', 920, 460)}
            ${buildFigure(file+'-fit', use, 'In use', 920, 460)}
          </div>
        </div>`).join('')}
    </div>
    <div class="in-block mk-design">
      <h3>Groove Design for the Printed Hand</h3>
      <p>I wanted the viewer to see the <strong>pressure of the thread</strong> at the instant the hands met. The printed fingers couldn’t yield, so I cut a groove and stretched a <strong>white glove</strong> over it. The fabric hides the cut at rest and sinks into it under tension, like a mark pressed into skin.</p>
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
      ${photo('wiring.webp','Arduino Uno Rev3 wiring diagram. Four analogue sliders, six servos, two lift drives and a thread spool drive share a common signal ground. The host computer connects over USB at 9600 baud. Board photo from Electronix Express.')}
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
            <h4>${name}</h4>
            <p>${[
              'Both drivers receive the same pulse count. I checked that the two sides of the platform travelled <strong>equal distances</strong> and <strong>stayed level</strong>.',
              'I aligned the pivot and tilt servo with the <strong>printed socket</strong> so the heads could <strong>turn independently</strong> of the lift.',
              'I routed the <strong>four slider leads</strong> to the Uno beneath the console, keeping them clear of the <strong>moving carriage</strong> and thread guides.'
            ][i]}</p>
            <div class="mk-strip mk-photos mk-${file}">
              ${photo(file+'.jpg', description)}
              ${photos.map(([key, alt]) => photo('p1-'+key+'.webp',alt)).join('')}
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="in-block eng-program" id="eng-program">
      <div class="eng-title">
        <h3>Programming the Installation</h3>
        <button type="button" data-open-file="app.js" data-start-line="427" data-end-line="433" aria-haspopup="dialog">View source code</button>
      </div>
      <p>I wanted the two figures to <strong>look to the screen for permission</strong> before they touched. I split the work between the browser, which controls what the visitor sees, a local <strong>Node.js</strong> service that decides the match, and an <strong>Arduino Uno</strong> that reads the sliders and times the motors.</p>
      <div class="eng-studies">
        <article class="eng-study">
          <div>
            <h4><span>01</span> From voltage to a fixed profile</h4>
            <p>Every <strong>5 ms</strong>, the Uno averages four readings per slider, then moves the filtered value a quarter of the way towards that average. It sends the browser a <strong>Web Serial</strong> frame roughly every 70 ms, even at rest.</p>
            <p>In automatic mode I wait for <strong>five seconds of stability</strong> after all four sliders have moved. If frames stop for over <strong>1.5 seconds</strong>, I clear the input so a disconnection can’t look like a finished rating.</p>
          </div>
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
        <article class="eng-study">
          <div>
            <h4><span>02</span> From a decision to a cue</h4>
            <p>Once the sliders settle and the camera has framed one face for <strong>900 ms</strong>, I freeze the ratings and turn the heads towards the screen. The browser posts the <strong>four ratings</strong>, role and partner ID to <code>/api/evaluate</code>. The portrait stays in the browser.</p>
            <p>Node.js computes the <strong>weighted totals</strong> and tests the rules in order, before rounding for display. I hold the heads still until the visitor sees the result. Then <strong>one command</strong> sends them towards each other (pose 3) or apart (pose 1).</p>
            ${excerpt('app.js', 433, [433], `  onOutcome: matched => servo.requestPose(matched?3:1,{clearQueued:!matched}),`)}
          </div>
          <figure class="eng-screen-time">
            <div class="eng-stages" role="img" aria-label="The screen shows weighted scores from 0 to 2.8 seconds, checks rules until 4.8 seconds, then shows the result. The heads face the screen until at least 5.5 seconds.">
              <div><span>0 s</span><span>2.8 s</span><span>4.8 s</span><span>5.5 s</span></div>
              ${['Weights','Rule checks','Result','Heads facing screen'].map(label=>`<div><b>${label}</b><i></i></div>`).join('')}
            </div>
            <figcaption>The verdict is already in. I give visitors at least <strong>5.5 seconds</strong> to follow the calculation before a head turn gives away the result.</figcaption>
          </figure>
        </article>
        <article class="eng-study">
          <div>
            <h4><span>03</span> From one command to nine motors</h4>
            <p>For a match, <strong>four neck servos</strong> establish eye contact, then <strong>two wrist servos</strong> close the hands. Only then do the two lift motors lower the platform as the spool winds the thread. A rejection ends with the heads turned away.</p>
            <p>The Uno times each phase independently of the browser’s frame rate. I check the <strong>command token</strong> and pose on reply. If the first acknowledgement times out, I stop the queue so a retry can’t <strong>wind the thread twice</strong>.</p>
          </div>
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
            <figcaption class="eng-caption">These curves show the <strong>programmed motion</strong>. A <code>DONE</code> reply confirms that the timer finished. I still check the lift by eye because the thread can stall it halfway.</figcaption>
          </figure>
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
    const range = lines.length === 1 ? `Line ${first}` : `Lines ${first}–${first + lines.length - 1}`;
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
