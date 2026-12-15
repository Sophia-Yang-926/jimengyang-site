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
    const src = 'assets/p1-build/' + (file.endsWith('.svg') ? file : file + '.webp');
    return `<figure class="case-figure">
      <span class="mk-image${mark ? ' mk-mark-' + mark : ''}"><img src="${src}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async"></span>
      <figcaption>${caption}</figcaption>
    </figure>`;
  };
  const samples = [
    ['latex', '0.8 mm latex', 'The cut ends frayed.'],
    ['elastic', '0.8 mm elastic', 'It recovered its length after each pull.', true],
    ['cord', '1 mm nylon cord', 'The braid was bulky at the joints.'],
    ['thin', '0.4 mm nylon', 'Hard to see against white.'],
    ['nylon', '1 mm nylon thread', 'It left a clear indentation in the glove.', true]
  ];
  const threads = [
    ['Heads', 'head', 'Elastic cord', 'Red elastic cord emerging from the eyes of a printed head',
      'Each turn changes the path of the thread running down from each eye. I chose <strong>0.8 mm elastic cord</strong> because it stretches as the heads turn and recovers as they return to centre.'],
    ['Hands', 'hand', 'Nylon thread', 'Nylon thread around the fingers of a printed hand',
      'At the hands, a stretchy line would absorb part of the spool’s pull. I chose <strong>1 mm nylon thread</strong> for its low stretch, which lets the spool pull the glove into the groove.']
  ];
  const body4 = `
    <div class="in-block mk-model">
      <h3>Mechanical Design</h3>
      <p>I modelled the full installation in <strong>Blender</strong> to assess its <strong>overall proportions</strong>, position the heads and hands relative to the screen, and coordinate their movement with the lift.</p>
      <div class="mk-strip mk-views">
        ${buildFigure('front', 'Front elevation of the two heads, screen, hands and central lift', '<strong>Front view</strong> H 2018 × W 1300 mm', 773, 1190)}
        ${buildFigure('side', 'Side elevation showing the clearances between the hands, screen and frame', '<strong>Side view</strong> D 1317 mm', 781, 1189)}
        ${buildFigure('top', 'Plan of the supporting frame, screen and paired heads', '<strong>Top view</strong> W 1300 × D 1317 mm', 773, 783)}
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
        <p>I checked the guides with a spirit level. I aligned the lift rails, mounted the head and wrist servos, and tightened the <strong>diagonal brace clamps</strong> to secure the frame.</p>
        <div class="mk-strip mk-frame">
          ${buildFigure('frame', 'Assembled frame with the two lift guides aligned', 'Frame', 580, 630)}
          ${buildFigure('mount', 'The servo mount and its support rods', 'Servo mount', 620, 630)}
          ${buildFigure('brace', 'Tightening the clamp that locks a diagonal support to the frame', 'Brace clamp', 720, 630, 'brace')}
        </div>
      </div>
      <div>
        <h3>Motion Testing</h3>
        <p>I first ran the lift without thread. The lift <strong>stalled midway</strong> under tension. I <strong>rerouted the threads</strong> and added slack so the platform could complete its descent.</p>
        <div class="mk-strip mk-motion">
          ${buildFigure('raised', 'The spool at the upper end of the lift travel', 'Platform raised', 756, 519)}
          ${buildFigure('lowered', 'The spool after the lift completes its descent', 'Platform lowered', 756, 519)}
        </div>
      </div>
    </div>
    <div class="in-block mk-materials">
      <h3>Thread Selection</h3>
      <p>I tensioned and released five samples to compare <strong>stretch and recovery</strong>, then assessed how clearly each red line stood out against the white forms.</p>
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
      <p>I wanted the glove to look smooth at rest and show the pressure of the thread only when it tightened.</p>
      <div class="mk-strip mk-effect">
        ${buildFigure('groove-rest.svg', 'Cross-section of the slack thread resting on the glove above the groove', 'Slack', 88, 35)}
        ${buildFigure('groove-pull.svg', 'Cross-section of the taut thread pressing the glove into the groove', 'Under tension', 88, 35)}
        ${buildFigure('groove-contact', 'Indentation where the red thread presses into the white glove', 'Glove under tension', 888, 798, 'contact')}
      </div>
      <p>Rigid plastic resists indentation, so I printed hands with two groove widths.</p>
      <div class="mk-options">
        <div>
          <h4>Broad groove</h4>
          <div class="mk-strip">
            ${buildFigure('broad', 'Bare print with a wide channel across the palm', 'Bare print', 960, 415)}
            ${buildFigure('broad-glove', 'The outline of the broad channel is visible through the glove before the thread tightens', 'With glove', 960, 415)}
          </div>
          <p>The broad groove showed through the glove at rest. The hand already looked compressed before the spool began to turn.</p>
        </div>
        <div>
          <h4>Fine groove</h4>
          <div class="mk-strip">
            ${buildFigure('fine', 'Bare print with a narrow channel across the palm', 'Bare print', 960, 415)}
            ${buildFigure('fine-glove', 'The glove bridges the fine groove and stays smooth at rest', 'With glove', 960, 415, 'groove')}
          </div>
          <p>The <strong>fine groove</strong> stays hidden until the thread pulls the <strong>white glove</strong> into it. I chose it so the indentation would appear as the spool took up the slack.</p>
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
  const source = PROJECTS.intimacy.source;
  const body5 = `
    <div class="in-block mk-hardware">
      <h3>Hardware Connections</h3>
      <p>The <strong>two lift motors</strong> lower the platform together while a third motor winds the red thread onto the spool.</p>
      ${photo('wiring.webp','Arduino Uno Rev3 wiring diagram. Four analogue sliders, six servos, two lift drives and a thread spool drive share a common signal ground. The host computer connects over USB at 9600 baud. Board photo from Electronix Express.')}
    </div>
    <div class="in-block mk-bench">
      <h3>Bench and Assembly Tests</h3>
      <p>I tested the lift drives on the bench before assembling the neck joints and routing the wiring. Each test isolated a different way the mechanism could bind as the figures moved.</p>
      <div class="mk-workbench">
        ${tests.map(([name, file, description, photos], i) => `
          <div id="mk-test-${i}">
            <h4>${name}</h4>
            <p>${[
              'I paired each motor with its own driver, then checked that both rails carried the platform down together. A difference in travel would tilt the platform.',
              'I aligned the pivot, tilt servo and printed socket so that a change in gaze could happen independently of the vertical lift.',
              'The four slider leads run back to the Uno beneath the console. I kept the cable path clear of the moving carriage and the thread guides.'
            ][i]}</p>
            <div class="mk-strip mk-photos mk-${file}">
              ${photo(file+'.jpg', description)}
              ${photos.map(([key, alt]) => photo('p1-'+key+'.webp',alt)).join('')}
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="in-block eng-program" id="eng-program">
      <div class="eng-title"><h3>Programming the Installation</h3>
        <div><button type="button" data-open-file="app.js" aria-haspopup="dialog">Browse all code</button>
        <a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label} (PDF)</a>
        <a href="${source.download}" download>Download source (ZIP)</a></div>
      </div>
      <p>How could I keep four live signals, a camera and nine motors in step while giving a visitor time to read a decision? I separated the work across the Arduino, the browser and a local server. The browser coordinates each round. The Arduino keeps sampling the sliders while it moves the figures.</p>
      <div class="eng-studies">
        <article class="eng-study" id="mk-step-0">
          <div><h4><span>01</span> Filtering a moving signal</h4><p>A stationary slider still produces small voltage changes. I sample A0–A3 every <strong>5 ms</strong>, discard the first reading after switching channels and average the next four. A fixed-point filter closes a quarter of the remaining gap per update. I send the four ratings every <strong>70 ms</strong>, leaving the main loop free to advance the motors.</p></div>
          <div class="eng-excerpt">
            <button type="button" data-open-file="MatchmakingSliders.ino" data-start="212" data-end="216" aria-haspopup="dialog"><span>MatchmakingSliders.ino <small>L212–216</small></span> <b>Open file</b></button>
            <pre tabindex="0" aria-label="MatchmakingSliders.ino lines 212 to 216"><code><span data-line="212"><i>for</i> (<wbr><i>uint8_t</i> i =<wbr> <i>0</i>; i &lt; SLIDER_COUNT; ++i)<wbr> {</span><span data-line="213">  <i>const</i> <i>int32_t</i> target =<wbr> (<wbr><i>int32_t</i>)<wbr>readAveraged(<wbr>SLIDER_PINS[i])<wbr> * <i>256</i>;</span><span data-line="214">  <i>// EMA in fixed point: smoothing without blocking or float arithmetic.</i></span><span data-line="215">  filteredQ8[i] +=<wbr> (<wbr>target - filteredQ8[i])<wbr> / <i>4</i>;</span><span data-line="216">}</span></code></pre>
          </div>
        </article>
        <article class="eng-study" id="mk-step-1">
          <div><h4><span>02</span> Deciding when a profile is ready</h4><p>A visitor can pause halfway through a decision. In automatic mode, each slider has to move at least <strong>two points</strong> from its starting value. After the fourth moves, another two-point change restarts a <strong>five-second</strong> wait. In parallel, a local MediaPipe worker must track one full face for 900 ms. Both conditions have to hold before I freeze the ratings and capture a portrait.</p></div>
          <div class="eng-excerpt">
            <button type="button" data-open-file="matching-flow.mjs" data-start="119" data-end="125" aria-haspopup="dialog"><span>matching-flow.mjs <small>L119–125</small></span> <b>Open file</b></button>
            <pre tabindex="0" aria-label="matching-flow.mjs lines 119 to 125"><code><span data-line="119"><i>if</i>(<wbr>!input.<wbr>attributes||<wbr>!movement.<wbr>allMoved||<wbr>!movement.<wbr>settled</span><span data-line="120">    ||<wbr>!tracking.<wbr>running||<wbr>tracking.<wbr>faceCount!=<wbr>=<wbr><i>1</i>||<wbr>!tracking.<wbr>ready||<wbr>tracking.<wbr>phase!=<wbr>=<wbr><i>'tracking'</i>)<wbr><i>return</i>;</span><span data-line="121"><i>const</i> portrait=<wbr><i>this</i>.<wbr>capturePortrait(<wbr>)<wbr>;</span><span data-line="122"><i>if</i>(<wbr>!portrait)<wbr><i>return</i>;</span><span data-line="123"><i>this</i>.<wbr>subjectRole=<wbr>&#36;(<wbr><i>'role-model'</i>)<wbr>.<wbr>value;<i>this</i>.<wbr>candidate=<wbr>defaultCandidate(<wbr><i>this</i>.<wbr>subjectRole)<wbr>;</span><span data-line="124"><i>this</i>.<wbr>snapshot=<wbr>Object.<wbr>freeze(<wbr>{attributes:Object.<wbr>freeze(<wbr>validateAttributes(<wbr>input.<wbr>attributes)<wbr>)<wbr>,<wbr></span><span data-line="125">  source:input.<wbr>source,<wbr>subjectRole:<i>this</i>.<wbr>subjectRole,<wbr>candidateId:<i>this</i>.<wbr>candidate.<wbr>id,<wbr>capturedAt:new Date(<wbr>)<wbr>.<wbr>toISOString(<wbr>)<wbr>})<wbr>;</span></code></pre>
          </div>
        </article>
        <article class="eng-study" id="mk-step-2">
          <div><h4><span>03</span> Keeping the portrait out of the score</h4><p>A face fills the screen, yet the camera never rates appearance. The visitor does. The browser sends only the role, the four ratings and a candidate ID to <code>POST /api/evaluate</code>. My Node.js service checks that ID against the preset profile and applies the weights. I compare scores as ratios of integers so a value exactly on a threshold cannot slip across it through rounding.</p></div>
          <div class="eng-excerpt">
            <button type="button" data-open-file="matching-model.mjs" data-start="100" data-end="104" aria-haspopup="dialog"><span>matching-model.mjs <small>L100–104</small></span> <b>Open file</b></button>
            <pre tabindex="0" aria-label="matching-model.mjs lines 100 to 104"><code><span data-line="100"><i>const</i> candidate =<wbr> defaultCandidate(<wbr>input.<wbr>subjectRole)<wbr>;</span><span data-line="101"><i>if</i> (<wbr>input.<wbr>candidateId !=<wbr>=<wbr> candidate.<wbr>id)<wbr> throw new TypeError(<wbr><i>'Candidate profile does not match'</i>)<wbr>;</span><span data-line="102"><i>const</i> subject =<wbr> validateAttributes(<wbr>input.<wbr>attributes)<wbr>;</span><span data-line="103"><i>const</i> result =<wbr> input.<wbr>subjectRole =<wbr>=<wbr>=<wbr> <i>'male'</i> ? evaluatePair(<wbr>subject,<wbr> candidate.<wbr>attributes)<wbr></span><span data-line="104">  : evaluatePair(<wbr>candidate.<wbr>attributes,<wbr> subject)<wbr>;</span></code></pre>
          </div>
        </article>
        <article class="eng-study" id="mk-step-3">
          <div><h4><span>04</span> Coordinating the screen and the mechanism</h4><p>If I turn the heads as soon as the server replies, the gesture gives away the verdict. I first turn both figures towards the screen. Once the result arrives, I allow <strong>2.8 s</strong> for the weighted contributions and <strong>2 s</strong> for the rule checks. The final pose waits at least another <strong>700 ms</strong> and a visible animation frame. A generation counter invalidates a pending callback when the round resets.</p></div>
          <div class="eng-excerpt">
            <button type="button" data-open-file="matching-flow.mjs" data-start="209" data-end="215" aria-haspopup="dialog"><span>matching-flow.mjs <small>L209–215</small></span> <b>Open file</b></button>
            <pre tabindex="0" aria-label="matching-flow.mjs lines 209 to 215"><code><span data-line="209"><i>if</i>(<wbr><i>this</i>.<wbr>phase=<wbr>=<wbr>=<wbr><i>'evaluation'</i>&amp;&amp;<wbr>elapsed&gt;=<wbr><i>2800</i>)<wbr><i>this</i>.<wbr>setPhase(<wbr><i>'check'</i>,<wbr><i>this</i>.<wbr>startedAt+<i>2800</i>)<wbr>;</span><span data-line="210"><i>if</i>(<wbr><i>this</i>.<wbr>phase=<wbr>=<wbr>=<wbr><i>'check'</i>&amp;&amp;<wbr>elapsed&gt;=<wbr><i>4800</i>)<wbr><i>this</i>.<wbr>setPhase(<wbr><i>'result'</i>,<wbr><i>this</i>.<wbr>startedAt+<i>4800</i>)<wbr>;</span><span data-line="211"><i>this</i>.<wbr>render(<wbr>now)<wbr>;</span><span data-line="212"><i>// Let the final result paint: match -&gt; mutual gaze, unmet -&gt; outward.</i></span><span data-line="213"><i>if</i>(<wbr><i>this</i>.<wbr>phase=<wbr>=<wbr>=<wbr><i>'result'</i>&amp;&amp;<wbr><i>this</i>.<wbr>result&amp;&amp;<wbr>!<i>this</i>.<wbr>resultPresented&amp;&amp;<wbr>!<i>this</i>.<wbr>resultFrame</span><span data-line="214">    &amp;&amp;<wbr>!document.<wbr>hidden&amp;&amp;<wbr>now-<i>this</i>.<wbr>phaseStarted&gt;=<wbr><i>700</i>)<wbr> {</span><span data-line="215">  <i>const</i> token=<wbr><i>this</i>.<wbr>generation;</span></code></pre>
          </div>
        </article>
        <article class="eng-study" id="mk-step-4">
          <div><h4><span>05</span> Rejecting stale motor replies</h4><p>Each Web Serial command carries a token and a target pose at <strong>9,600 baud</strong>. I ignore replies from an earlier command and check the reported pose before accepting completion. If the board fails to acknowledge within 2.5 s, or stops reporting progress for 30 s during motion, the interface reports the fault. Replaying the command blindly could wind the thread a second time.</p></div>
          <div class="eng-excerpt">
            <button type="button" data-open-file="servo-control.mjs" data-start="106" data-end="110" aria-haspopup="dialog"><span>servo-control.mjs <small>L106–110</small></span> <b>Open file</b></button>
            <pre tabindex="0" aria-label="servo-control.mjs lines 106 to 110"><code><span data-line="106">} <i>else</i> <i>if</i>(<wbr>status=<wbr>=<wbr>=<wbr><i>'DONE'</i>)<wbr> {</span><span data-line="107">  <i>if</i>(<wbr><i>this</i>.<wbr>active&amp;&amp;<wbr><i>this</i>.<wbr>active.<wbr>token!=<wbr>=<wbr>token)<wbr><i>return</i>;</span><span data-line="108">  <i>if</i>(<wbr><i>this</i>.<wbr>active&amp;&amp;<wbr><i>this</i>.<wbr>active.<wbr>pose!=<wbr>=<wbr>pose)<wbr>{<i>this</i>.<wbr>timeout(<wbr><i>this</i>.<wbr>active,<wbr><i>'The requested pose was not confirmed. Check the installation.'</i>)<wbr>;<i>return</i>;}</span><span data-line="109">  <i>this</i>.<wbr>boardBusy=<wbr><i>false</i>;<i>this</i>.<wbr>pose=<wbr>pose;<i>this</i>.<wbr>targetPose=<wbr>pose;<i>this</i>.<wbr>token=<wbr>token;</span><span data-line="110">  <i>const</i> active=<wbr><i>this</i>.<wbr>active;<i>this</i>.<wbr>active=<wbr>null;<i>this</i>.<wbr>finish(<wbr>active,<wbr><i>true</i>)<wbr>;</span></code></pre>
          </div>
        </article>
        <article class="eng-study" id="mk-step-5">
          <div><h4><span>06</span> Turning a match into a gesture</h4><p>I split the matched pose into three five-second phases. For the head and hand servos I update the target angle every <strong>20 ms</strong>. The cubic curve 3t² − 2t³ gives each turn zero velocity at both ends. Only after the hands close does Timer2 ramp the lift and spool drives from 100 to 250 pulses per second.</p></div>
          <div class="eng-excerpt">
            <button type="button" data-open-file="MatchmakingSliders.ino" data-start="466" data-end="469" aria-haspopup="dialog"><span>MatchmakingSliders.ino <small>L466–469</small></span> <b>Open file</b></button>
            <pre tabindex="0" aria-label="MatchmakingSliders.ino lines 466 to 469"><code><span data-line="466"><i>const</i> <i>float</i> t =<wbr> (<wbr><i>float</i>)<wbr>elapsed / MOVE_MS;</span><span data-line="467"><i>const</i> <i>float</i> smooth =<wbr> t * t * (<wbr><i>3.0f</i> - <i>2.0f</i> * t)<wbr>;</span><span data-line="468"><i>for</i> (<wbr><i>uint8_t</i> i =<wbr> <i>0</i>; i &lt; AXIS_COUNT; ++i)<wbr></span><span data-line="469">  writeAngle(<wbr>i,<wbr> (<wbr><i>int</i>)<wbr>(<wbr>from[i] + (<wbr>target[i] - from[i])<wbr> * smooth + <i>0.5f</i>)<wbr>)<wbr>;</span></code></pre>
          </div>
        </article>
      </div>
      <div class="eng-timing">
        <h4>Matched pose timing</h4>
        <div class="eng-motion" role="img" aria-label="Matched response. Head rotation from zero to five seconds. Wrist rotation from five to ten. Platform and spool step pulses from ten to fifteen.">
          <div class="eng-axis"><span>0 s</span><span>5 s</span><span>10 s</span><span>15 s</span></div>
          ${[
            ['Turn both heads inward', 'Servo travel', 'M0 52 C100 52 200 8 300 8 H900'],
            ['Close both hands', '45° per wrist', 'M0 52 H300 C400 52 500 8 600 8 H900'],
            ['Lower the platform and wind the spool', '100 to 250 pulses/s', 'M0 52 H600 V34.4'+Array.from({length:120},(_,j)=>` H${600+(j+1)/2} V${(52-44*80/(199-j)).toFixed(2)}`).join('')+' H900 V52']
          ].map(([label,value,d],i)=>`<div class="eng-trace">
            <div><b>${label}</b><small>${value}</small></div>
            <svg viewBox="0 0 900 60" preserveAspectRatio="none" aria-hidden="true">
              <rect x="${300*i}" y="0" width="300" height="60" fill="#f5dfda"/>
              <path d="M0 0V60 M300 0V60 M600 0V60 M900 0V60" stroke="#d5b6ac" stroke-dasharray="4 3" fill="none"/>
              <path d="${d}" stroke="currentColor" fill="none" stroke-width="2" vector-effect="non-scaling-stroke"/>
            </svg>
          </div>`).join('')}
        </div>
        <p class="eng-caption">I plotted the programmed motion from the moment the board accepts pose 3. The first two curves show the fraction of each turn completed. The last shows the pulse rate I send to all three stepper drivers.</p>
        <p><code>DONE</code> tells me that the controller finished its timed sequence. It cannot tell me whether the thread snagged or a motor stalled. When the lift stalled under tension, I changed the thread path and added slack. Resetting the head and hand angles leaves the lift and spool where they stopped.</p>
      </div>
      <dialog class="eng-reader" aria-label="Installation source code">
        <div><select aria-label="Source file"></select><button type="button">Close</button></div>
        <pre tabindex="0" aria-label="Full file"></pre>
      </dialog>
    </div>`;
  return chapter('intimacy-form', body4) + chapter('intimacy-control', body5);
}
