// These two chapters share the portfolio's chapter, image and switch controls.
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
  const samples = [
    ['latex', '0.8 mm latex', 'Cut ends frayed'],
    ['elastic', '0.8 mm elastic', 'Heads', true],
    ['cord', '1 mm nylon cord', 'Bulky at joints'],
    ['thin', '0.4 mm nylon', 'Low visibility'],
    ['nylon', '1 mm nylon thread', 'Hands', true]
  ];
  const comparison = [
    ['slack', 'Slack'],
    ['tension', 'Under tension'],
    ['fit', 'In use']
  ];
  const body4 = `
    <div class="in-block mk-design">
      <div><h3>Mechanical Design</h3>
        <p>I modelled the full installation in <strong>Blender</strong> to assess its <strong>overall proportions</strong>, position the heads and hands relative to the screen, and coordinate their movement with the lift.</p>
      </div>
      <div class="mk-plates">
        ${photo('blender-views.webp', 'Front, side and top views of the installation in Blender. Height 2018 mm, width 1300 mm, depth 1317 mm.')}
        ${photo('moving-parts.webp', 'The head mount controls pitch and yaw. Wrist servos rotate the hands, a belt drive rotates the spool and the lifting platform travels vertically.')}
      </div>
    </div>
    <div class="in-block mk-process">
      <div>
        <h3>Frame Assembly</h3>
        <p>I aligned the lift rails, mounted the head and wrist servos, and tightened the <strong>diagonal brace clamps</strong> to secure the frame.</p>
        <div class="mk-strip mk-frame">
          ${photo('frame.jpg', 'Aluminium frame with the lift rails aligned', 'Frame')}
          ${photo('servo-mount.jpg', 'A servo attached to the frame', 'Servo mount')}
          ${photo('brace.webp', 'Tightening a diagonal brace clamp', 'Brace clamp')}
        </div>
      </div>
      <div>
        <h3>Motion Testing</h3>
        <p>The lift <strong>stalled midway</strong> under tension. I <strong>rerouted the threads</strong> and added slack so the platform could complete its descent.</p>
        <div class="mk-strip mk-motion">
          ${photo('raised.jpg', 'The spool at the top of the lift rails', 'Platform raised')}
          ${photo('lowered.jpg', 'The spool after the lift completes its descent', 'Platform lowered')}
        </div>
      </div>
    </div>
    <div class="in-block mk-materials">
      <h3>Thread Selection</h3>
      <p>I tensioned and released five samples to compare <strong>stretch and recovery</strong>, then assessed how clearly each red line stood out against the white forms.</p>
      <div class="mk-strip mk-samples">
        ${samples.map(([file, name, finding, chosen]) => photo(file + '.jpg', name, `<strong>${name}</strong>${chosen ? `<b>${finding}</b>` : finding}`)).join('')}
      </div>
      <div class="nm-controls mk-modes" data-nm-switch="tension" role="group" aria-label="Compare both threads at each stage">
        ${comparison.map(([key,label],i) => `
          <button type="button" data-tension="${i}" aria-pressed="${i===0}" aria-controls="mk-${key}">
            ${label}
          </button>`).join('')}
      </div>
      <div aria-live="polite">
        ${comparison.map(([key,label],i) => `
          <div class="mk-pair" id="mk-${key}" ${i ? 'hidden' : ''}>
            ${photo('head-'+key+'.jpg', key === 'fit' ? 'Red elastic cord emerging from the eyes of a printed head' : 'Elastic cord for the heads, '+label.toLowerCase(), 'Heads')}
            ${photo('hand-'+key+'.jpg', key === 'fit' ? 'Nylon thread around the fingers of a printed hand' : 'Nylon thread for the hands, '+label.toLowerCase(), 'Hands')}
          </div>`).join('')}
      </div>
      <div class="mk-pair mk-decisions">
        <div><h4>Heads</h4><p>I chose <strong>0.8 mm elastic cord</strong> because it stretches as the heads turn and recovers as they return to centre.</p></div>
        <div><h4>Hands</h4><p>I chose <strong>1 mm nylon thread</strong> for its low stretch, which lets the spool pull the glove into the groove.</p></div>
      </div>
    </div>
    <div class="in-block mk-design">
      <div><h3>Groove Design for the Printed Hand</h3>
        <p>Rigid plastic resists indentation, so I printed hands with two groove widths. The broad groove showed through the glove at rest. The <strong>fine groove</strong> stays hidden until the thread pulls the <strong>white glove</strong> into it.</p>
      </div>
      ${photo('grooves.webp', 'Fine and broad grooves compared in the bare print and with a glove. Under tension, a thread pulls the glove into the fine groove.')}
    </div>`;

  const tests = [
    ['Lift motor and driver test', 'bench', [
      ['lift-drivers','Two motor drivers and their power supply on the bench'],
      ['lift-rail','Lower end of a lift rail inside the aluminium frame'],
      ['lift-bracket','Fastening the platform bracket to the rail']
    ]],
    ['Neck joint alignment', 'joint', [
      ['neck-pivot','Tightening the pivot on the rotating base'],
      ['neck-servo','Securing the tilt servo to its bracket'],
      ['neck-socket','Aligning the socket of the printed head with the neck joint']
    ]],
    ['Lift frame wiring', 'lift', [
      ['wiring-board','Connecting leads to the Arduino board'],
      ['wiring-panel','Wires running from the four sliders behind the console'],
      ['wiring-frame','Cables routed along the frame beside the platform']
    ]]
  ];
  const sequence = [
    ['Sliders', 'Slider sampling and filtering',
      'The Uno smooths each slider reading and maps its 0–1023 range to a <strong>0–100 rating</strong>.',
      ['raw[i] = (<i>filteredQ8</i>[i] + <em>128</em>) / <em>256</em>;', 'value[i] = <i>attributeValue</i>(i, raw[i]);']],
    ['Portrait', 'Profile capture',
      'Once all four sliders have moved, the browser captures a portrait when the settings hold for <strong>five seconds</strong> and the camera tracks <strong>one face</strong> steadily.',
      ['<b>const</b> portrait = this.<i>capturePortrait</i>();','<b>if</b> (!portrait) <b>return</b>;']],
    ['Match', 'Matching outcome and pose selection',
      'Only the <strong>four ratings</strong> enter the score. The portrait is for display. On a match, the heads <strong>face each other</strong> (pose 3). Otherwise, they turn away (pose 1).',
      ['onOutcome: matched =&gt; servo.<i>requestPose</i>(', '  matched ? <em>3</em> : <em>1</em>, { clearQueued: !matched }),']],
    ['Motors', 'Motor sequencing',
      'I programmed three <strong>five-second phases</strong> for a match. The heads turn inward, the hands close, then the platform descends as the spool tightens the threads.',
      ['<b>if</b> (motionPhase == <em>HAND_CLOSE</em> &amp;&amp; activeState == <em>3</em>) {','  <i>beginPhase</i>(<em>POST_MATCH</em>);','  <b>return</b>;','}']],
    ['Display', 'Display synchronisation',
      'The browser checks each <strong>command ID</strong> so a delayed reply cannot advance the display to the next round.',
      ['<b>if</b> (this.active &amp;&amp; this.active.<i>token</i>!==token) <b>return</b>;']]
  ];
  const link = (url, label) => `<a class="nm-follow nm-source" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const body5 = `
    <div class="in-block mk-hardware">
      <h3>Hardware Connections</h3>
      <p>The <strong>two lift motors</strong> lower the platform together while a third motor winds the red thread onto the spool.</p>
      ${photo('wiring.webp','Arduino Uno Rev3 wiring diagram. Four analogue sliders, six servos, two lift drives and a thread spool drive share a common signal ground. The host computer connects over USB at 9600 baud. Board photo from Electronix Express.')}
    </div>
    <div class="in-block mk-bench">
      <h3>Bench and assembly tests</h3>
      <div class="mk-workbench">
        <div class="nm-controls mk-index" data-nm-switch="bench" role="group" aria-label="Assembly photographs">
          ${tests.map(([name, key], i) => `
            <button type="button" data-bench="${i}" aria-pressed="${i===0}" aria-controls="mk-test-${i}">
              <img src="${media+key}.jpg"${sizeFor(media+key+'.jpg')} alt="" loading="lazy" decoding="async">
              <span>${name}</span>
            </button>`).join('')}
        </div>
        <div aria-live="polite">
          ${tests.map(([name, , photos], i) => `
            <div class="mk-strip mk-phases" role="group" aria-label="${name}" id="mk-test-${i}" ${i ? 'hidden' : ''}>
              ${photos.map(([key, alt])=>photo('p1-'+key+'.webp',alt)).join('')}
            </div>`).join('')}
        </div>
      </div>
    </div>
    <div class="in-block mk-code">
      <div class="nm-build-heading">
        <h3>Control Sequence</h3>
        <div class="mk-links">
          ${link(PROJECTS.intimacy.source.url, PROJECTS.intimacy.source.label)}
        </div>
      </div>
      <div class="nm-build" data-nm-switch="build" role="group" aria-label="Five steps in the control sequence">
        ${sequence.map(([short,title,copy,code],i)=>`
          <div class="nm-build-stage">
            <button type="button" data-build="${i}" aria-controls="mk-step-${i}" aria-pressed="${i===0}" aria-label="${short}, step ${i+1}. ${title}">
              <span class="nm-build-stop">0${i+1}</span>${short}
            </button>
            <div class="nm-build-detail" id="mk-step-${i}" ${i ? 'hidden' : ''}>
              <div class="nm-build-note">
                <h4 id="mk-name-${i}"><span>0${i+1}</span>${title}</h4>
                <p>${copy}</p>
              </div>
              <div class="nm-code-window">
                <pre aria-labelledby="mk-name-${i}"><code>${code.map(line=>`<span>${line}</span>`).join('')}</code></pre>
              </div>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
  return chapter('intimacy-form', body4) + chapter('intimacy-control', body5);
}
