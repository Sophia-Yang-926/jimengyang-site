/* A Scale for Intimacy follows the artist's final eight-page case study.
 * Load after projects.js and interactions.js. The app owns routing, focus,
 * gallery navigation and setupPortfolioInteractions() / cleanup.
 */
function titlePlate(id) {
  if (id === 'intimacy') return 'A Scale for <em>Intimacy</em>';
  if (id === 'authorship') return 'Authorship <em>in the Making</em>';
  return 'NOT MINE';
}

function projectMark(id) {
  if (id === 'intimacy') return `<svg class="project-mark thread-mark" viewBox="0 0 145 70" aria-hidden="true" fill="none" stroke="#c42728" stroke-linecap="round" stroke-width="1.85">
    <path d="M3 49C27 54 40 20 67 29C79 34 85 54 75 56C64 60 64 24 85 11C110 -5 115 23 91 33C73 41 42 32 42 48C43 68 73 58 79 33C83 16 62 6 56 23C50 44 118 63 142 28"/>
  </svg>`;
  const src = id === 'not-mine' ? 'assets/cases/p2-evidence-mouth.png' : 'assets/p3-botanical-clean/branch-clean.webp';
  return `<img class="project-mark" aria-hidden="true" src="${src}" alt=""${sizeFor(src)} decoding="async">`;
}

(() => {
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const asset = name => `assets/cases/${name}.webp`;
  const external = (url, label) => `<a class="case-link" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
  const image = (src, caption, cls = '', alt = caption, eager = false) =>
    `<figure class="case-figure ${cls}"><span class="case-plate"><img src="${e(src)}"${sizeFor(src)} alt="${e(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"></span>${caption ? `<figcaption>${e(caption)}</figcaption>` : ''}</figure>`;
  const figure = (name, caption, cls = '', alt = caption) => image(asset(name), caption, cls, alt);
  const section = (id, n, label, title, intro, body, cls = '') => `<section id="${id}" class="story-section case-chapter ${cls}"><header class="case-chapter-heading"><div><span class="case-section-label">${n} / ${label}</span><h2>${title}</h2></div><p>${intro}</p></header>${body}</section>`;
  const projectFilm = (p) => {
    const {id, time, poster, alt} = p.film;
    const url = `https://youtu.be/${id}`;
    return `<figure class="feature-film">
      <div class="feature-frame">
        <a href="${url}" target="_blank" rel="noopener noreferrer" data-film="${id}" aria-label="Play ${e(p.title)} project film, ${time}">
          <img src="${poster}"${sizeFor(poster)} alt="${e(alt)}" decoding="async" fetchpriority="high">
          <span class="play-label"><i aria-hidden="true"></i>Play film <span>${time}</span></span>
        </a>
      </div>
      <figcaption hidden>${external(url,'Open on YouTube')}</figcaption>
    </figure>`;
  };
  const steps = items => `<ol class="case-steps">${items.map(([title, copy]) => `<li><h3>${title}</h3><p>${copy}</p></li>`).join('')}</ol>`;
  const gallery = (id, labels, initial) => {
    const available = window.CASE_DETAILS?.[id] || [];
    const items = available.filter(item => Object.prototype.hasOwnProperty.call(labels, item.id));
    if (!items.length) return '';
    const first = items.find(item => item.id === initial) || items[0];
    return `<div class="detail-explorer case-view-explorer" data-project="${id}"><div class="explorer-top"><span class="case-section-label">${id === 'intimacy' ? 'Installation views' : 'From paper to projection'}</span><span class="detail-status" role="status" aria-live="polite">${e(labels[first.id])}</span></div><div class="detail-options" aria-label="Project views">${items.map(item => `<button type="button" data-detail="${item.id}" aria-pressed="${item.id === first.id}"><img src="${e(item.src)}"${sizeFor(item.src)} alt="" loading="lazy"><span>${e(labels[item.id])}</span></button>`).join('')}</div>${image(first.src, first.caption, 'detail-stage', first.alt)}</div>`;
  };
  const studyExplorer = () => {
    const items = PROJECTS.authorship.sections[0].images;
    const labels = ['Original painting', 'Horizontal exploration', 'Vertical continuation'];
    return `<div class="study-explorer case-study-explorer"><div class="explorer-top"><span class="case-section-label">Follow one branch</span><span class="study-status" role="status" aria-live="polite">Original painting</span></div><div class="study-options" aria-label="Painting study stages">${items.map((item, index) => `<button type="button" data-study="${index}" aria-pressed="${index === 0}"><img src="${e(item.src)}"${sizeFor(item.src)} alt="" loading="lazy"><span>${e(labels[index])}</span></button>`).join('')}</div>${image(items[0].src, items[0].caption, 'study-stage')}</div>`;
  };

  const intimacy = () => {
    const pic = (name, alt, eager=false) => image('assets/p1-narrative/'+name+'.jpg','','',alt,eager);
    const studies = entries => entries.map(([n,label,description])=>`<div>${pic('4-'+n,label)}<div><h4>${label}</h4><p>${description}</p></div></div>`).join('');
    return `<section class="in-overview" aria-labelledby="overview-question">
      ${pic('1-3','Two mechanical heads face one another above clasped hands, a matching screen and four physical sliders.',true)}
      <div class="in-overview-copy"><span class="case-section-label">Project overview</span>
        <h2 id="overview-question">What happens when we rate ourselves?</h2>
        <p>On Chinese social media, I watched people judge potential partners by their income, assets and status. In conversations with friends, I recognised the same anxieties in how we saw ourselves.</p>
        <p>I turned the questions back on the visitor. The sliders describe the person standing at the machine. The program supplies a fictional partner and decides how much each rating counts. When the scores fall outside its rules, the heads turn away and the hands stay apart.</p>
        <p>The installation asks which of those standards we have come to apply to ourselves.</p>
        <div class="in-overview-views">
          ${image('assets/p1-narrative/participant.jpg','Side view with participant','','A participant stands beside the installation, facing its screen.')}
          ${image('assets/p1-narrative/thread-tension.jpg','Thread tension','','Red threads press into the fingers of two white gloves.')}
          ${image('assets/p1-narrative/belt-drive.jpg','Belt drive','','A toothed belt runs beneath the white spool.')}
        </div>
      </div>
    </section>
    ${intimacyResearch()}
    <section id="intimacy-concept" class="story-section case-chapter in-concept">
      <span class="case-section-label">02 Design</span><h2>From interviews to a machine</h2>
      ${renderResearchNotes()}
      <div class="in-hmw"><strong>Design question</strong><p>${e(PROJECTS.intimacy.note)}</p></div>
      <div class="in-studies">
        <div><h3>Early concepts</h3>${studies([
          [4,'Intimacy Coin Machine','A press marks a silicone coin when a profile is rejected. <em>Let pressure leave a mark.</em>'],
          [7,'Eden Machine','A blade cuts each apple to fit a chosen shape. <em>Show how rules reshape us.</em>'],
          [3,'Grain Processing Terminal','A mill grinds different grains into the same powder. <em>Draw on Chinese folklore.</em>']
        ])}</div>
        <div><h3>Final concept</h3>
          ${image('assets/p1-concept/mechanism.webp','','','Annotated mechanical sketch showing the head servos, profile display, take-up reel, guide pulleys, winding drum, hand closure and lift.')}
          <p>I chose <b>heads</b> to show mutual attention and <b>hands</b> to show the desire for touch. In Chinese folklore, a red thread binds two people destined to meet. Here the mechanism pulls their hands together until the thread leaves a mark.</p>
        </div>
        <div><h3>Participation studies</h3>${studies([
          [8,'Automatic demo','Watch the system pair two preset profiles.'],
          [6,'Partner search','Choose the traits you want in a partner.'],
          [0,'Self-assessment','Rate your own traits with four sliders.']
        ])}<p>I chose <b>self-assessment</b> so the audience could feel what it means to turn a life into a score.</p></div>
      </div>
    </section>
    ${intimacySystems()}`;
  };

  const notMine = () => {
    const p = PROJECTS['not-mine'];
    const file = id => `assets/not-mine/${id}.webp`;
    const photo = (id, caption, alt = caption, cls='') => image(file(id), caption, cls, alt);
    const pic = (src, alt='') => `<img src="${src}"${sizeFor(src)} alt="${e(alt)}" loading="lazy" decoding="async">`;
    const prop = id => pic(`assets/cases/p2-evidence-${id}.png`);
    const video = (src,poster,caption) => `<figure class="case-local-video"><video controls playsinline muted preload="none" poster="${poster}" aria-label="${e(caption)}"><source src="${src}" type="video/mp4"></video><figcaption>${e(caption)}</figcaption></figure>`;
    const controls = (kind,label,choices) => `<div class="nm-controls ${kind==='board'?'board-switch':''}" data-nm-switch="${kind}" role="group" aria-label="${e(label)}">${choices.map((content,i)=>`<button type="button" data-${kind}="${i}" aria-controls="nm-${kind}-${i}" aria-pressed="${i===0}">${content}</button>`).join('')}</div>`;
    const panels = (kind,entries,render) => `<div class="nm-panels nm-${kind}-panels" aria-live="polite">${entries.map((entry,i)=>`<div class="nm-panel" id="nm-${kind}-${i}" ${i?'hidden':''}>${render(entry,i)}</div>`).join('')}</div>`;
    const part = (title, text, id='') => `<header class="nm-part"${id?` id="${id}"`:''}><h3>${title}</h3><p>${text}</p></header>`;
    const start = section('not-mine-premise','01','Overview','When someone noticed',
      'As a child, I struggled to describe unwanted touching by a boy I knew. One day on the subway, a woman noticed him put his hand on my shoulder. She spoke up and asked how I felt. Her response helped me trust my own discomfort.',`
      <div class="nm-pair nm-intro">
        <div class="nm-two">${photo('projection-test','Testing the projection','A camera faces the projected scene while a laptop displays the camera feed.')}${photo('table','Paper props and equipment','Paper cutouts arranged beside the laptop, projector and camera.')}</div>
        <div class="nm-text">
          <h3>Who I made it for</h3>
          <p>I made <em>NOT MINE</em> for girls and young women to play alongside their peers and caregivers. A player can move a piece before finding the words to explain what feels wrong. The people watching can ask what the character wants and what they could do to help.</p>
          <p>I wrote and illustrated the four stories, animated the characters in After Effects and trained a separate image classifier for each scene. In p5.js, I linked the camera readings to the characters’ movements and dialogue.</p>
        </div>
      </div>`);
    const issues = [
      ['Inclusive design','Draw accessible routes.'],
      ['Water management','Use tiles to route water to farms and cities.'],
      ['Recycling','Guide discarded materials through a factory.'],
      ['Economic inequality','Manage daily expenses on unequal budgets.'],
      ['Gender bias','Move paper figures to help a girl set a boundary.']
    ];
    const cast = {
      home:['girl-color','playmate','mother'],
      subway:['passerby','older-woman','subway-man'],
      party:['friend','acquaintance','party-protagonist'],
      rain:['monster','rain-girl','umbrella']
    };
    const scenes = [
      {key:'home',name:'At Home',ask:'How can a child set limits with family?',sketch:'A girl on the sofa looks toward the door.',act:'Remove the door',why:'A young girl wants more space on the sofa. She worries that asking her playmate to move would be unkind.',response:'Lifting the paper door brings her mother into the room. She asks the boy to step outside and gives her daughter time to speak.',line:'Take your time. I’m listening.',speaker:'Mother',clip:'at-home'},
      {key:'subway',name:'On the Subway',ask:'Will another passenger step in?',sketch:'I first drew the encounter on a crowded bus.',act:'Place the paper mouth',why:'An older passenger asks a man to stop touching her. He blames the crowded carriage. The rider beside them is looking at her phone.',response:'Place the mouth on the woman or on the man she is addressing. Either placement cues the woman’s reply. She turns her palm out as she speaks.',line:'Take your hand off me. Now.',speaker:'Woman',clip:'subway'},
      {key:'party',name:'At a Party',ask:'What if a friend ignores a refusal?',sketch:'I drew a path for a friend to approach.',act:'Bring a friend closer',why:'A woman pulls a guest toward a quieter room. The guest has already declined. Being close to someone doesn’t give you permission to take her by the arm.',response:'Slide the friend across the room. He asks the guest whether she wants him to stay and waits for her answer. If time runs out, the scene gives the player another chance to help.',line:'Do you want me to stay?',speaker:'Friend',clip:'party'},
      {key:'rain',name:'After the Rain',ask:'How can she let go of self-blame?',sketch:'A friend with an umbrella stands on the other side of the bars.',act:'Move the X or turn it over',why:'The young woman keeps hearing questions about what she wore and why she froze. I gave those accusations a voice and a shape in the monster behind her.',response:'Cover the monster with the X to quiet its voice. Turn the piece over to reveal a bandage and offer the young woman comfort.',line:'If this happened to a friend, what would I tell her?',speaker:'Young woman',clip:'rain'}
    ];
    const endings = [
      ['cross','Cover the monster','Not My Fault','The accusations stop. The young woman is still holding her knees as the figure disappears.','quiet'],
      ['bandage','Turn the X over','Finding My Strength','She speaks to herself as she would to a friend. Her hands begin to loosen while the figure is still there.','care']
    ];
    const design = section('not-mine-chapters','02','Design','Early explorations',
      'I began with five issues and a simple question for each one. What could a player do with their hands? As a girl, I could feel when someone was too close long before I could say so. That memory drew me to the paper theater.',`
      <div class="nm-pair nm-explore">
        <dl class="nm-ideas">${issues.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
        <div><div class="nm-sketches">${[['routes','A wheelchair route across an intersection.'],['water','A station with stairs and an elevator.'],['plant','A route through the station for a wheelchair user.']].map(([id,alt])=>pic(file(id),alt)).join('')}</div>
        <p class="nm-small">Early sketches for a game about accessible routes.</p>
        <h3>Playing with blocks</h3><p>I borrowed the familiar rhythm of picking up a block, trying a position and moving it again. I wanted players to be able to pause and try a different response to a difficult situation.</p></div>
      </div>
      ${part('Four scenes','The first three stories take place at home, on a train and at a party. The fourth turns inward to the self-blame that can follow sexual harassment. I varied the characters’ ages, body types and clothing to challenge assumptions about who is at risk. Drawing them as cartoons gave players some emotional distance.','nm-scenes')}
      ${controls('board','Explore a scene',scenes.map((s,i)=>`${pic(asset('p2-evidence-'+s.key))}<span><i>0${i+1}</i> ${s.name}</span>`))}
      ${panels('board',scenes,s=>`<div class="nm-script">
         <div class="nm-script-text"><h4>${s.ask}</h4><p>${s.why}</p><h5>${s.act}</h5><p>${s.response}</p>
         <blockquote><p>“${s.line}”</p><footer>${s.speaker}</footer></blockquote>
         <div class="nm-cast-strip" aria-hidden="true">${cast[s.key].map(id=>pic('assets/cases/p2-cast-'+id+'.png')).join('')}</div></div>
         <div class="nm-footage">
         ${video(s.key==='subway'?'assets/p2-speaking-animation.mp4':`assets/not-mine/${s.clip}.mp4`,asset('p2-evidence-'+s.key),s.name+' · Animation excerpt')}
         ${photo('pencil-'+s.key,s.sketch,s.sketch,'nm-rough')}</div></div>`)}
      ${part('One prop, two gestures','I drew the shapes in Illustrator and watched players handle the paper cutouts. For After the Rain, I printed an X and a bandage on opposite sides. The flat ends of the X become the rounded edges of a bandage when the player flips the piece.')}
      <div class="nm-prop">
        ${photo('prop-study','My first sketch of the two sides.','Handwritten notes compare the flat ends of the cross and rounded ends of the bandages.')}
        ${photo('lift','Lifting the X · 39 mm wide','A hand lifts the red X from the magnetic board.')}
        ${photo('flip','Revealing the bandage · 43 mm wide','The reverse shows two crossed strips of gauze.')}
      </div>
      <div class="nm-pair nm-flip"><div>
        ${controls('ending','Compare the endings of After the Rain',endings.map(([id,label])=>`${prop(id)}<span>${label}</span>`))}
        ${panels('ending',endings,([id,label,title,copy])=>`<h4>${title}</h4><p>${copy}</p>`)}
      </div><div class="nm-reels">${endings.map(([id,label,title,copy,name],i)=>`<div data-reel="${i}" ${i?'hidden':''}>${video(`assets/not-mine/${name}.mp4`,file(name),title+' · '+label)}</div>`).join('')}</div></div>`);
    const poses = [
      ['100','Hand at chest','Her hand is still close to her chest. At frame 101, I switch her expression from surprise to displeasure.'],
      ['137','Arm extends','The shoulder lifts the arm and the elbow opens. Her palm still faces down.'],
      ['150','Palm turns out','In the last 13 frames, the hand rotates 71° relative to the controller. The forearm moves just 4°. The turn at the wrist makes the stop gesture legible.']
    ];
    const samples = [
      ['ready','At rest',27,'Wait for a move','The paper mouth rests on the bench. The system needs 400 ms here before it will accept a new placement.'],
      ['absent','Off target',183,'Keep waiting','A hand crossing the board or a mouth above the window belongs to this class. The story stays on the same frame.'],
      ['action','On the woman',157,'The woman speaks','The mouth sits on the older passenger. When the reading holds, she raises her palm and tells him to stop.'],
      ['misplaced','On the man',158,'The woman speaks','The player points to the person she is addressing. I gave both placements the same reply so that she keeps her voice.']
    ];
    const making = section('not-mine-animation','03','Making','Character design',
      'My first sketch of the girl set the cast’s chibi proportions. At 2½ heads tall, the characters have large heads, simple bodies and oversized eyes. I refined their silhouettes in grayscale and marked the joints before adding color.',`
      <div class="nm-trio nm-draw">
        ${photo('drawing','Head and body proportions','A pencil sketch of the girl with notes on her eyes, hands and proportions.')}
        ${photo('pivots','Grayscale studies and joint pivots','Pivot points at the shoulders, elbows, hips and knees.')}
        ${photo('poses','Final character design','Two color studies of the girl in her red dress.')}
      </div>
      <div class="nm-pair nm-faces">
        <div><h3>Five expressions</h3><p>I changed the angle of the eyebrows and the shape of the mouth. The difference between surprise and displeasure matters on the train, where her expression changes before she raises her hand.</p></div>
        <div>${pic(file('eyes'),'Five close-ups of the girl’s eyes and mouth.')}<div class="nm-labels">${['Neutral','Surprised','Displeased','Sad','Happy'].map(t=>`<span>${t}</span>`).join('')}</div></div>
      </div>
      ${part('Animating a refusal','In After Effects, I placed the anchor points at the joints and linked the upper arm, forearm and hand to a null at the shoulder. Moving the shoulder lifts the whole arm. Rotating each part separately lets the wrist finish the gesture.')}
      <div class="nm-rig">
        ${photo('rig','After Effects rig','Joint controls over the passenger’s body in After Effects.')}
        <div>${controls('pose','Inspect a frame at 25 frames per second',poses.map(([n])=>`Frame ${n}`))}
        ${panels('pose',poses,([n,title,text],i)=>`${pic(file('palm'+i),title)}<div><span class="nm-tag">Frame ${n} · 25 fps</span><h4>${title}</h4><p>${text}</p></div>`)}</div>
      </div>
      ${part('What the camera sees','I trained one classifier per scene in Google Teachable Machine. For the subway, I sorted 525 webcam images into four classes. Select a sample to see how its position affects the story.','not-mine-system')}
      <div class="nm-model">
        ${controls('sample','Compare training classes',samples.map(([id,label,count])=>`${pic(asset('p2-recognition-'+id))}<span>${label}</span><small>${count} images</small>`))}
        ${panels('sample',samples,([id,label,count,title,desc])=>`${pic(asset('p2-recognition-'+id),'Mirrored camera view · '+label)}<div><span class="nm-tag">${label} · ${count} of 525</span><h4>${title}</h4><p>${desc}</p></div>`)}
      </div>
      <div class="nm-pair nm-class">
        <div class="nm-training">${pic(file('class'),'The class for the older passenger includes 157 images.')}${pic(file('readout'),'The test frame scores highest for the older passenger.')}</div>
        <div><h3>Testing a single frame</h3><p>I replayed a training image. The model gave “on the woman” the highest score. This let me check that the label matched the placement. I still needed a way to tell a passing hand from a deliberate move during play.</p>
        <dl class="nm-stats"><div><dt>Epochs</dt><dd>50</dd></div><div><dt>Batch size</dt><dd>16</dd></div><div><dt>Learning rate</dt><dd>0.001</dd></div></dl></div>
      </div>
      ${part('Programming the interaction', 'In p5.js, I built a state machine to coordinate the camera, animation and dialogue. On the subway, it waits for a steady placement before it lets the exchange continue.')}
      <ol class="nm-code">
        <li><div><h4>Hold the scene</h4><p>When the opening clips finish, the dialogue begins. At the prompt, <code>WAIT_VOICE</code> holds the last frame.</p></div>
          <pre><code>playClipSequence(scene.openingClips, () =&gt;
    startDialogue(scene.openingSegment));</code></pre></li>
        <li><div><h4>Confirm the placement</h4><p>After 400 ms at rest, I add the two placement scores. A sum of at least 0.80 counts as a hit. I require three or more hits spanning at least 800 ms, with 75% agreement in a 1.2-second window.</p></div>
          <div class="nm-equation"><span>Placement score</span><div><var>P</var>(woman) + <var>P</var>(man) ≥ 0.80</div><small>Both positions cue the woman’s reply.</small></div></li>
        <li><div><h4>Time the reply</h4><p>She raises her hand. After their exchange, the man leaves the carriage. A callback starts her next line once he has gone.</p></div>
          <pre><code>playClip(scene.departClip, () =&gt;
    startDialogue(scene.departSegment));</code></pre></li>
      </ol>
      ${external(p.links[2].url,'View the full p5.js code')}`);

    const paths = [
      ['speak','Move the mouth','Prototype','The woman speaks up','She raises her palm and tells him to stop. He steps away and leaves the carriage.'],
      ['rider','Lift the phone','Storyboard','A bystander intervenes','The rider looks up from her phone and notices the woman’s distress. She confronts the man. The older woman relaxes and smiles.'],
      ['platform','Slide the doors','Storyboard','The woman leaves','With the doors open, she steps onto the platform and folds her arms across her chest.'],
      ['time','Wait 7 seconds','Storyboard','He ignores her refusal','He reaches behind her. She pulls away. The story returns to the same choice, so the player can try another response.']
    ];
    const narrative = section('nm-stories','04','Stories','One pause, four paths',
      'The woman has already asked him to stop. In the installation, the paper mouth still works after the countdown ends. I storyboarded three alternatives to ask what could change if another passenger looked up, the doors opened or nobody moved.',`
      <div class="nm-play" data-subway>
        <div class="nm-left">
          <div class="nm-stage">
            ${pic(asset('p2-evidence-subway'),'Subway scene. From left to right, a rider with a phone, an older woman, a man and the paper mouth on the bench.')}
            <div data-objects>
              <button type="button" class="nm-hot nm-doors" data-path="2" aria-label="Slide the subway doors"></button>
              <button type="button" class="nm-hot nm-phone" data-path="1" aria-label="Lift the rider’s phone"></button>
              <button type="button" class="nm-hot nm-woman" data-path="0" aria-label="Place the mouth on the woman"></button>
              <button type="button" class="nm-hot nm-man" data-path="0" aria-label="Place the mouth on the man"></button>
              <button type="button" class="nm-hot nm-mouth" data-token data-path="0" aria-label="Move the paper mouth" aria-describedby="nm-help">${prop('mouth')}</button>
            </div>
            ${paths.map(([id,label,type,title,description],i)=>`<div data-result="${i}" hidden>${pic(file(id),description)}</div>`).join('')}
          </div>
          <p id="nm-help" class="nm-small">Drag the mouth from the bench onto either person beside it, tap the phone or doors, or choose an action. No camera needed.</p>
        </div>
        <div class="nm-choices">
          <div class="nm-actions" role="group" aria-label="Subway actions">
            ${paths.map(([id,label,type],i)=>`<button type="button" data-path="${i}" aria-pressed="false">${i===0?prop('mouth'):pic(file(['','phone','door','clock'][i]))}<span>${label}<small>${type}</small></span></button>`).join('')}
          </div>
          <div class="nm-outcome" role="status" aria-live="polite" aria-atomic="true">
            <h4>What could happen next?</h4>
            <p>Move a prop to see who acts and how the woman responds.</p>
          </div>
          <div class="nm-reset"><button type="button" data-again hidden>↺ &nbsp;Return to the scene</button><button type="button" data-skip hidden>Skip the wait →</button><span data-count aria-hidden="true"></span></div>
          ${paths.map(([,label,type,title,text],i)=>`<template data-reply="${i}"><h4>${title}</h4><p>${text}</p></template>`).join('')}
        </div>
      </div>
      ${part('The installation','The A3 magnetic board is both the controller and the screen. A player can keep watching the character while reaching in to move a prop.')}
      <div class="nm-pair nm-room">
        ${photo('room','A player, the board and the camera during a projection test.','A player reaches toward the projected subway scene. A tripod keeps the camera level with the board.')}
        <div class="nm-text">
          <h4>Paper and magnets</h4><p>Magnets hold each cutout where the player leaves it, even after their hand moves away.</p>
          <h4>Camera and laptop</h4><p>A camera on a tripod keeps the board in frame. The laptop runs the scene’s classifier and p5.js checks whether the placement holds.</p>
          <h4>Projection</h4><p>The projector returns the animation and dialogue to the same surface, right under the player’s hand.</p>
          ${external(p.links[0].url,'Play the installation game (camera and props required)')}
        </div>
      </div>
      <div class="nm-pair nm-reflection">
        <div><h3>After playtesting</h3><p>${e(p.reflection)}</p>
          <blockquote><p>I want players to feel they can speak up without feeling they have to.</p></blockquote>
          <p>For those who couldn’t, I hope the game offers reassurance that it was never their fault.</p></div>
        <div><h3>Future workshops</h3><p>I’d bring <em>NOT MINE</em> to schools and community centers for co-design workshops. Players could invent new scenes, make props and try one another’s endings. Each group could leave the next one a new way to respond.</p>
        ${photo('together','','The four protagonists stand together, holding hands.')}</div>
      </div>
      <div class="nm-notes">
        <h3>Production notes</h3>
        <p>I ran 54 simulated checks of camera input and 21 of story transitions, including brief placements, repeated triggers and delayed readings. Camera accuracy across different rooms remains an open question.</p>
        <p>I used ChatGPT and Codex for help with code, animation revisions, testing, editing, layout and reducing glare in the cover photograph. The film score adapts four recordings by <a href="https://freesound.org/people/ValentinSosnitskiy/" target="_blank" rel="noopener noreferrer">Valentin Sosnitskiy</a> under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</p>
      </div>`);

    return [start, design, making, narrative].join('');
  };

  const authorship = () => {
    const directions = section('authorship-directions', '01', 'Exploration directions', 'Continue a relationship, change its role',
      'I call a study vertical when I keep the subject and change the composition. In a horizontal study, I give a familiar relationship a new role. Here, white blossoms become strokes of paint connecting two bands of color.', `
      <div class="case-three-col case-art-sequence">${figure('p3-wall-original', 'Original painting: white blossoms cross a wall-like grid.')}${figure('p3-wall-color-blocks', 'Color-block study: relationships become easier to isolate.')}${figure('p3-wall-vertical', 'Vertical exploration: the subject remains within a developed composition.')}</div>
      <div class="case-three-col case-art-sequence">${figure('p3-wall-horizontal', 'Horizontal exploration: blossoms become marks joining diagonal bands.')}${figure('p3-wall-underglaze', 'The selected relationship is redrawn and painted on clay.')}${figure('p3-wall-fired', 'The fired surface introduces new color and material decisions.')}</div>
      <div class="case-two-col case-branch-row"><div class="case-prose"><h3>One proposal can become another starting point</h3><p>With the fruit painting, I tried a horizontal change first. I saved that study and used it for the next vertical one. You can follow the three images here to see which decisions carried through.</p></div>${studyExplorer()}</div>`);
    const revision = section('authorship-revision', '02', 'Local revision', 'Keep the change, recover the drawing',
      'In the blue-band study, I asked Gemini to open a closed outline while retaining fine hatching. The revision opened the shape but removed the hatching, so I used a mask to apply the edit locally while preserving the source proposal elsewhere.', `
      <div class="case-two-col case-source-pair">${figure('p3-blue-original', 'Original painting')}${figure('p3-blue-horizontal', 'Selected horizontal proposal')}</div>
      <div class="case-workbench-flow"><div><span class="case-section-label">Three aligned inputs</span><h3>My Workbench</h3><ul><li>The source proposal</li><li>The saved Gemini revision</li><li>A mask defining the edit area</li></ul><p>I first ran the composite locally, then replayed the same workflow through the Workbench.</p></div><div class="case-mask">${figure('p3-edit-mask', 'Mask for the local edit')}</div><div><span class="case-section-label">Local processing</span><h3>ComfyUI</h3><p>The mask determines where the revision is applied. Outside that area, the original proposal remains; the Workbench saves the returned composite for review.</p></div></div>
      <div class="case-two-col case-comparison">${figure('p3-gemini-detail', 'Gemini edit: the shape opens, but fine hatching is lost.')}${figure('p3-composite-detail', 'Masked composite: the open shape and restored hatching can coexist.')}</div>
      <p class="case-takeaway">Review remains part of the loop: I can narrow the mask for a smaller change or return to Gemini when the composition needs a different direction.</p>`);
    const models = section('authorship-models', '03', 'Model experiments', 'Test what carries across',
      'I trained a small LoRA on complete paintings paired with captions, asking whether recurring color groupings and curved edges could carry into new subjects. A separate image-reference experiment let me compare changes in color and floral marks without changing the reference image.', `
      <div class="case-experiment"><div class="case-experiment-heading"><h3>Training updates</h3><p>The base model and checkpoints after 40, 80 and 120 updates use the same still-life prompt and starting noise.</p></div><div class="case-four-col case-model-grid">${figure('p3-lora-base', 'Base model')}${figure('p3-lora-40', '40 updates')}${figure('p3-lora-80', '80 updates')}${figure('p3-lora-120', '120 updates')}</div><p class="case-observation">In the later versions, adjacent yellow fruits lengthen and touch while the table edge remains level. The comparison shows how the image changes over time. It does not establish a best checkpoint.</p></div>
      <div class="case-experiment"><div class="case-experiment-heading"><h3>Reference strength</h3><p>I varied the IP-Adapter image weight while keeping the text prompt and a separate bowl-edge guide active.</p></div><div class="case-four-col case-reference-grid">${figure('p3-reference-0', 'Reference off (0.00)')}${figure('p3-reference-020', 'Light guidance (0.20)')}${figure('p3-reference-035', 'Stronger guidance (0.35)')}${figure('p3-reference-100', 'Node default (1.00)')}</div><p class="case-observation">From 0.20 to 0.35, the violet shadow deepens; at 1.00, yellows brighten and floral marks build in layers. At 0.00, text still supplies the floral motif and the edge guide supplies the bowl outline.</p></div>
      <aside class="training-note"><h3>What changes during LoRA training?</h3><p>The model sees a digital copy of a painting with noise added. Guided by the caption, it tries to predict the noise. Each error adjusts a small set of parameters in the adapter. The base model stays fixed.</p></aside>`);
    const clay = section('authorship-clay', '04', 'Material translation', 'Let clay change the proposal',
      'I redraw selected proposals within a circular rim and adapt their palettes to the studio’s underglazes. Clay draws water from the brush, changing how I build a mark; firing then introduces another transformation that an image alone cannot settle.', `
      <div class="case-two-col case-making-pair">${figure('p3-cutting-clay', 'Cutting the tile establishes the scale and circular boundary.')}${figure('p3-painting-clay', 'Redrawing and painting adapt the proposal to a new surface.')}</div>
      <div class="case-firing-note"><span class="case-section-label">Two material stages</span><p><strong>Cone 04 bisque</strong> prepares the ceramic body; <strong>cone 6 glaze firing</strong> develops the glazed surface. I compare these stages as part of the work rather than treating the digital proposal as a final color specification.</p></div>
      <div class="case-three-col case-lily-sequence">${figure('p3-lily-contours', 'Drawn contours of the lily')}${figure('p3-lily-underglaze', 'Underglaze before the clear glaze was applied')}${figure('p3-lily-fired', 'After clear glaze and firing')}</div>
      <p class="case-takeaway">After firing, the lily’s upper petals appeared brighter yellow and its blue fields deeper, giving me a material result to evaluate alongside the earlier image.</p>`);
    return [directions, revision, models, clay].join('');
  };

  const chapters = {
    intimacy: [['intimacy-research','Research'],['intimacy-concept','Design'],['intimacy-control','System'],['intimacy-final','Experience']],
    'not-mine': [['not-mine-premise','Overview'],['not-mine-chapters','Design'],['not-mine-animation','Making'],['nm-stories','Stories']],
    authorship: [['authorship-directions','Directions'],['authorship-revision','Revision'],['authorship-models','Models'],['authorship-clay','Clay']]
  };
  const bodies = {intimacy, 'not-mine':notMine, authorship};
  const closingTitles = {authorship:'Authorship as decisions'};

  function openingActions(id,p) {
    if (id === 'intimacy') return `<a class="case-link" href="#project/intimacy/try">Try the match</a>
      ${external(p.source.url,p.source.label)}`;
    if (id === 'not-mine') return `<a class="case-link" href="#project/not-mine/subway">Try the subway scene</a>` + external(p.links[0].url,'Play the game with props') + external(p.links[2].url,p.links[2].label);
    return [p.links[0],p.links[1],p.links[3]].map((link,i) => external(link.url,['Workbench','Process archive','GitHub'][i])).join('');
  }

  window.renderCase = function renderCase(id) {
    const p = PROJECTS[id];
    if (!p || !bodies[id]) return '';
    const next = PROJECTS[p.next];
    const cover = p.film ? projectFilm(p) :
      `<div class="case-opening-pair">${image(p.cover, 'Original painting', '', p.coverAlt, true)}${image(p.secondary, 'Glaze-fired ceramic', '', p.secondaryCaption, true)}</div>`;
    const metadata = [['Date',p.dates],['Role',p.role],['Tools and materials',p.tools]];
    const navigation = `<div class="case-navigation">
      <a class="back-link" href="#hci"><svg aria-hidden="true" viewBox="0 0 17 17" width="15" height="15" fill="currentColor"><path d="M1 1h6v6H1zM10 1h6v6h-6zM1 10h6v6H1zM10 10h6v6h-6z"/></svg>All HCI work</a>
      <nav class="case-nav" aria-label="Project chapters">${chapters[id].map(([anchor,label],n) =>
        `<button type="button" data-scroll="${anchor}" aria-controls="${anchor}"><small>0${n+1}</small><span>${e(label)}</span></button>`).join('')}</nav>
      <div class="case-progress-bar" role="progressbar" aria-label="Project reading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div></div>`;
    return `<article class="case-page case-page-v2 case-v2-${id}">
      ${navigation}
      <section class="case-opening">
        <div class="case-opening-copy">
          <div class="case-imprint"><span class="case-section-label">${e(p.type)}</span>${projectMark(id)}</div>
          <h1>${titlePlate(id)}</h1>
          <p class="case-deck">${e(p.intro)}</p>
        </div>
        <div class="case-opening-media">${cover}</div>
        <div class="case-actions">${openingActions(id,p)}</div>
        <dl class="case-meta">${metadata.map(([key,value])=>`<div><dt>${key}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>
        ${p.credits ? `<p class="case-credit">${e(p.credits)}</p>` : ''}
      </section>
      ${id !== 'authorship' ? '' : `<div class="case-central-question"><span class="case-section-label">Design question</span><p>${e(p.note)}</p></div>`}
      <div class="case-story">${bodies[id]()}</div>
      ${id !== 'authorship' ? '' : `<section class="explore-section case-closing"><div><span class="case-section-label">Reflection & next steps</span><h2>${closingTitles[id]}</h2></div><div><p>${e(p.reflection)}</p>${id === 'authorship' ? `<div class="case-actions">${external(p.links[2].url,p.links[2].label)}</div>` : ''}</div></section>`}
      <a class="next-project" href="#project/${e(p.next)}"><div><span class="eyebrow">Next project / ${e(next.number)}</span><h3>${e(next.title)}</h3><span class="next-label">Explore the project</span></div><img src="${e(next.cover)}"${sizeFor(next.cover)} alt="${e(next.coverAlt)}" loading="lazy"></a>
    </article>`;
  };
})();
