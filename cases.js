/* A Scale for Intimacy follows the artist's final eight-page case study.
 * Load after projects.js and interactions.js. The app owns routing, focus,
 * gallery navigation and setupPortfolioInteractions() / cleanup.
 */
function titlePlate(id) {
  if (id === 'intimacy') return 'A Scale for <em>Intimacy</em>';
  if (id === 'authorship') return 'Authorship <em>in the Making</em>';
  return 'NOT MINE';
}

(() => {
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const asset = name => `assets/cases/${name}.webp`;
  const external = (url, label) => `<a class="case-link" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
  const image = (src, caption, cls = '', alt = caption, eager = false) =>
    `<figure class="case-figure ${cls}"><span class="case-plate"><img src="${e(src)}"${sizeFor(src)} alt="${e(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"></span>${caption ? `<figcaption>${e(caption)}</figcaption>` : ''}</figure>`;
  const figure = (name, caption, cls = '', alt = caption) => image(asset(name), caption, cls, alt);
  const section = (id, n, label, title, intro, body, cls = '') => `<section id="${id}" class="story-section case-chapter ${cls}"><header class="case-chapter-heading"><div><span class="case-section-label">${n} ${label}</span><h2>${title}</h2></div><p>${intro}</p></header>${body}</section>`;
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
    const controls = (kind,label,choices) => `<div class="nm-controls ${kind==='board'?'board-switch':''}" data-nm-switch="${kind}" role="group" aria-label="${e(label)}">${choices.map((content,i)=>`<button type="button" data-${kind}="${i}" aria-controls="nm-${kind}-${i}" aria-pressed="${i===0}">${content}</button>`).join('')}</div>`;
    const panels = (kind,entries,render) => `<div class="nm-panels nm-${kind}-panels" aria-live="polite">${entries.map((entry,i)=>`<div class="nm-panel" id="nm-${kind}-${i}" ${i?'hidden':''}>${render(entry,i)}</div>`).join('')}</div>`;
    const part = (title, text, id='') => `<header class="nm-part"${id?` id="${id}"`:''}><h3>${title}</h3><p>${text}</p></header>`;
    const chapter = (index, body) => {
      const [id, label] = chapters['not-mine'][index - 1];
      return `<section class="story-section case-chapter nm-chapter" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title"><span aria-hidden="true">0${index}</span>${e(label)}</h2>
        ${body}
      </section>`;
    };
    const issues = [
      ['Inclusive design','Draw an accessible route.'],
      ['Water management','Lay tiles to bring water to farms and cities.'],
      ['Recycling','Guide discarded materials through a factory.'],
      ['Economic inequality','Cover daily expenses on different budgets.'],
      ['Gender bias','Move a paper figure to help a girl set a boundary.']
    ];
    const study = [
      [file('routes'),'A bus stop for people with low vision','Red marks trace a route along the curb to a bus stop.'],
      [file('water'),'A market for older shoppers','A flight of stairs separates the shopper from the market.'],
      [file('plant'),'Library access for wheelchair users','The path curves around the entrance to a community library.'],
      ['assets/not-mine/pocket-park.png','Paths through a pocket park','An early plan for a pocket park with curved paths and seating.'],
      ['assets/not-mine/playground.png','A playground beside a pond','A slide, a swing and a fence along the water’s edge.']
    ];
    const start = chapter(1,`
      <div class="nm-pair nm-start">
        <div>
          <h3>Personal experience</h3>
          <p>As a child, I struggled to describe unwanted touching by a boy I knew. One day on the subway, a woman noticed him put his hand on my shoulder. She spoke up and asked how I felt. Her response helped me trust my own discomfort.</p>
          <p>I knew when someone was too close long before I could say so. Of the five ideas I explored, I chose this one because I wanted children to have a way to express that feeling. I also wanted people nearby to notice when a child goes quiet and ask what she needs.</p>
        </div>
        <div class="nm-focus">
          <h3>Five ideas for a game</h3>
          <dl class="nm-ideas">${issues.map(([topic,action])=>`<div><dt>${topic}</dt><dd>${action}</dd></div>`).join('')}</dl>
        </div>
      </div>
      <div class="nm-early-art">
        <p>For the inclusive design game, I sketched five public spaces and marked possible changes in red.</p>
        <div class="nm-five">${study.map(([src,caption,alt])=>image(src,caption,'',alt)).join('')}</div>
      </div>
      <div class="nm-pair nm-paper-study">
        <div>
          <h3>Why a paper theater?</h3>
          <p>I borrowed the rhythm of playing with blocks. Pick up a piece, put it down, try another position. That familiar gesture gives a child a way into a difficult conversation.</p>
          <p>A child can move a friend closer to a character who looks uncomfortable. The projection shows what the friend does next. A caregiver playing alongside her can ask how that felt, even if she isn’t ready to talk about herself.</p>
        </div>
        <div class="nm-paper-pair">
          ${image('assets/p2-props.webp','Paper props drawn in Illustrator','A sheet of props including a mouth, a friend, a phone and a bandage.')}
          ${image('assets/not-mine/installation.jpg','Playing on the magnetic board','A player reaches toward the projected scene while a camera reads the board.')}
        </div>
      </div>`);

    const scenes = [
      {
        key:'home',name:'At Home',
        ask:'How can I set a boundary with someone I trust?',
        context:'At home, children are still learning how close they want others to be. A familiar person may cross a boundary during play or take advantage of a child’s uncertainty. Speaking up can feel especially hard when the child cares about that person.',
        story:'A boy sits too close to his friend on the sofa. She wants more room and worries that asking him to move will hurt his feelings.',
        still:'The girl and her playmate sit on the sofa as her mother enters the room.',
        draft:'I drew the door across from the sofa so a player could bring the mother into the room while the girl stayed seated.',
        notes:['a way to say no','gives her more space'],
        cast:[
          ['girl-color','Girl','She is shy and usually happy to play with him. I drew her in a coral dress, with her hands held together on her lap. Her posture is the first sign that she feels uneasy.'],
          ['playmate','Playmate','The boy in the brick red shirt and dark shorts is a familiar playmate. He smiles as he edges closer. The gap between them tells us more about her discomfort than his expression does.'],
          ['mother','Mother','Her hair is tied up, and she wears a pink blouse and brown trousers. When she comes in, she asks the boy to step outside and gives her daughter time to speak.']
        ]
      },
      {
        key:'subway',name:'On the Subway',
        ask:'How can I stay safe when someone gets too close in public?',
        context:'On a crowded train, it can be hard to tell an accidental brush from a deliberate touch. Someone who speaks up risks being told that the carriage is simply too full.',
        story:'A man touches an older passenger and blames the crowd. A younger rider stands beside them, looking down at her phone.',
        still:'The older passenger raises her hand toward the man beside her. Another rider stands to her left.',
        draft:'I first drew a crowded bus. In the subway version, I kept three people in view so we can follow the passenger’s hand and the other rider’s gaze.',
        notes:['a rider looks up','she tells him to stop'],
        cast:[
          ['older-woman','Passenger','I gave her a silver bob, a deep red tunic and a reserved manner. An older woman is rarely the person people picture in this situation. Her raised palm makes her refusal visible.'],
          ['subway-man','Man','His burgundy polo and white trousers could belong to any commuter. His casual expression contrasts with the way he dismisses the passenger’s discomfort.'],
          ['passerby','Bystander','The younger rider wears a bright pink dress and a high bun. Her phone holds her attention. A small change in where she looks tells us when she notices the other passenger.']
        ]
      },
      {
        key:'party',name:'At a Party',
        ask:'What happens when someone I know ignores my refusal?',
        context:'Among friends, pressure can look like an invitation. When everyone knows each other, a guest may be afraid of causing a scene, and others may assume she is comfortable.',
        story:'A woman takes another guest by the hand and pulls her toward a quieter room. The guest has already said she doesn’t want to go.',
        still:'Two women stand at the right of the party room. The open space on the left is for the paper friend.',
        draft:'In the sketch, two guests stand apart from the pair in front. In the final scene, a player can move a paper friend across the open floor toward them.',
        notes:['a call for help','offers company'],
        cast:[
          ['party-protagonist','Guest','She is sociable and enjoys dressing up. I drew her with a full figure, auburn curls, a pink dress and heels. Wanting to be at the party says nothing about whether she wants to leave with someone.'],
          ['acquaintance','Acquaintance','She has straight black hair, a pale pink top and yellow trousers. Her gesture looks friendly at first. She keeps pulling even after the guest declines.'],
          ['friend','Friend','The friend in the pink shirt and yellow shorts is a paper figure. When a player brings him closer, he asks the guest whether she would like him to stay. She gets to decide.']
        ]
      },
      {
        key:'rain',name:'After the Rain',
        ask:'How do I stop blaming myself for what happened?',
        context:'After harassment, a person may replay what she wore, where she went or why she froze. Those questions can turn into accusations long after the encounter has ended.',
        story:'Inside a young woman’s mind, a dark figure voices those accusations. She sits in the rain, separated by bars from a friend with an umbrella.',
        still:'A tearful young woman sits between a shadow behind the bars and a friend holding a red umbrella.',
        draft:'I used the bars to show how far away a friend can feel. The umbrella is in sight, just beyond reach.',
        notes:['rejects blame','lets a friend in'],
        cast:[
          ['rain-girl','Young woman','Her short hair frames a face wet with tears. She wears pink and wraps both arms around her knees. As she begins to comfort herself, her hands loosen.'],
          ['monster','Monster','I gave the dark silhouette two white eyes and no other features. It gives a body to the accusations she keeps hearing in her own mind.'],
          ['umbrella','Friend','A blonde friend in a red dress and dark boots waits beyond the bars. The red umbrella makes her easy to find in the rain, even while the young woman feels alone.']
        ]
      }
    ];
    const character = id => pic('assets/cases/p2-cast-'+id+'.png');
    const scenePanel = s => {
      const group = 'cast-'+s.key;
      return `<div class="nm-scene">
        <div class="nm-question">
          <h3>${s.ask}</h3>
          <p>${s.context}</p><p>${s.story}</p>
        </div>
        <figure class="nm-final">${pic(file('final-'+s.key),s.still)}</figure>
        <div class="nm-cast">
          <h4>Character design</h4>
          ${controls(group,s.name+' characters',s.cast.map(([id,name])=>`${character(id)}<span>${name}</span>`))}
          ${panels(group,s.cast,([id,name,text])=>`<p>${text}</p>`)}
        </div>
        <figure class="nm-study">
          <div class="nm-pencil">${pic(file('pencil-'+s.key),'Early drawing for '+s.name)}</div>
          <figcaption>
            ${pic('assets/not-mine/note2-'+s.key+'.png',s.notes[0])}
            <span>${s.draft}</span>
            ${pic('assets/not-mine/note-'+s.key+'.png',s.notes[1])}
          </figcaption>
        </figure>
      </div>`;
    };
    const objects = [
      ['Door',pic('assets/not-mine/home-door.png'),'move-home','A player lifts the brown door away from the doorway.','Letting her mother in','I made the door a separate piece so a child could ask for help without having to say it aloud. Moving it away from the frame lets the mother come in. She asks the boy to step outside and stays with her daughter.'],
      ['Mouth',prop('mouth'),'move-subway','A player places the red mouth on the older passenger.','Giving the passenger a voice','Players can put the mouth on the person speaking or on the person she is addressing. In both cases the older passenger raises her palm and tells the man to stop.'],
      ['Friend',character('friend'),'move-party','A hand moves a paper friend toward the two women.','Offering company','The friend is a whole paper figure. Moving him across the room brings him close enough to ask the guest if she wants him to stay. If no one moves him in time, the story shows what happens and returns to the choice.'],
      ['X',prop('cross'),'quiet','The figure behind the bars vanishes while the young woman remains seated.','Rejecting blame','The red X starts in front of the young woman. Moving it onto the monster silences the accusations. The monster disappears, but she is still holding her knees.'],
      ['Bandage',prop('bandage'),'care','The young woman relaxes her hands beside her.','Caring for herself','Turn the X over and unfold the four ends to reveal a bandage. Placing it on the young woman lets her offer herself the kindness she would give a friend. Her hands relax even though the monster is still there.']
    ];

    const design = chapter(2,`
      <div class="nm-premise">
        <p>I set three stories about sexual harassment in familiar places. A playmate crosses a boundary at home, an older woman faces unwanted touching on the subway, and a woman ignores another woman’s refusal at a party.</p>
        <p>I varied the characters’ ages, body types, clothing and relationships to question who we imagine might be harmed and who might cause harm. The fourth scene takes place inside a young woman’s mind as she works through self-blame.</p>
      </div>
      ${controls('board','Scenes',scenes.map((s,i)=>`<span aria-hidden="true">0${i+1}</span>${s.name}`))}
      ${panels('board',scenes,scenePanel)}

      ${part('Drawing the cast','I used my first sketch of the girl to set the cast’s chibi proportions. Each figure is 2½ heads tall, with a simple body and oversized eyes. Small changes in expression are easy to read, while the cartoon style gives players some emotional distance. I refined the silhouettes in grayscale and marked the joint pivots before adding color.')}
      <div class="nm-trio nm-draw">
        ${photo('drawing','Head and body proportions','A pencil sketch of the girl with notes on her eyes, hands and proportions.')}
        ${photo('pivots','Grayscale studies and joint pivots','Pivot points at the shoulders, elbows, hips and knees.')}
        ${photo('poses','Final character design','Two color studies of the girl in her red dress.')}
      </div>
      <div class="nm-pair nm-faces">
        <div><h3>Five expressions</h3><p>I changed the angle of the eyebrows and the shape of the mouth. The difference between surprise and displeasure matters on the train, where her expression changes before she raises her hand.</p></div>
        <div>${pic(file('eyes'),'Five close-ups of the girl’s eyes and mouth.')}<div class="nm-labels">${['Neutral','Surprised','Displeased','Sad','Happy'].map(t=>`<span>${t}</span>`).join('')}</div></div>
      </div>
      <div class="nm-objects" id="nm-props">
        ${part('Prop design','I sketched the movement of each prop, drew it in Illustrator and cut it out of paper. Watching people pick up the pieces helped me refine their shapes.')}
        ${controls('object','Paper props',objects.map(([label,icon])=>`${icon}<span>${label}</span>`))}
        ${panels('object',objects,([label,icon,id,alt,title,text],i)=>`
          <div><h4>${title}</h4><p>${text}</p></div>
          ${pic(file(id),alt)}`)}
      </div>
      ${part('Two sides of one prop','In After the Rain, I wanted the player to feel the difference between rejecting blame and offering comfort. Sliding the X across the board directs it away from the young woman. Turning it over takes a moment longer and brings the player’s hand back to her.')}
      <div class="nm-prop">
        ${photo('prop-study','My sketch of the flat and rounded ends','A handwritten study of a cross and two strips of gauze.')}
        ${photo('lift','Lifting the 39 mm cross','A hand lifts the red X from the magnetic board.')}
        ${photo('flip','Unfolding the 43 mm bandage','The reverse shows two crossed strips of gauze.')}
      </div>`);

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
    const animation = chapter(3,`
      ${part('How a wrist says ‘stop’','In After Effects, I placed the anchor points at the joints and linked the upper arm, forearm and hand to a null at the shoulder. Moving the shoulder lifts the whole arm. Rotating each part separately lets the wrist finish the gesture.')}
      <div class="nm-rig">
        ${photo('rig','After Effects rig','Joint controls over the passenger’s body in After Effects.')}
        <div>${controls('pose','Inspect a frame at 25 frames per second',poses.map(([n])=>`Frame ${n}`))}
        ${panels('pose',poses,([n,title,text],i)=>`${pic(file('palm'+i),title)}<div><span class="nm-tag">Frame ${n} at 25 fps</span><h4>${title}</h4><p>${text}</p></div>`)}</div>
      </div>
      ${part('Redrawing an elbow','In <em>After the Rain</em>, a line cut across one elbow as the young woman crossed her arms. Her other hand disappeared. I redrew the overlap and checked the outline again as she let go of her knees.')}
      <div class="nm-trio nm-arm-study">
        ${['first','revised','released'].map((key,i)=>image(`assets/not-mine/arms-${key}.png`,['A seam crosses the elbow in the first pose.','Both hands stay visible in the revision.','Her palms reach the ground as she lets go.'][i])).join('')}
      </div>`);

    const training = chapter(4,`
      ${part('Where did the paper mouth land?','I trained a separate image classifier for each scene in Google Teachable Machine. For the subway, I sorted <strong>525 webcam images into four classes</strong>. A hand passing across the board can look like a move, so the training set includes those moments too.')}
      <p class="nm-tip">Select a camera sample to compare the four readings.</p>
      <div class="nm-model">
        ${controls('sample','Compare training classes',samples.map(([id,label,count])=>`${pic(asset('p2-recognition-'+id))}<span>${label}</span><small>${count} images</small>`))}
        ${panels('sample',samples,([id,label,count,title,desc])=>`${pic(asset('p2-recognition-'+id),'Mirrored camera view, '+label.toLowerCase())}<div><span class="nm-tag">${count} of 525 images</span><h4>${title}</h4><p>${desc}</p></div>`)}
      </div>
      <div class="nm-pair nm-class">
        <div><h3>Checking a prediction</h3><p>When I replayed a training image, the model gave “on the woman” the highest score. That checked one label. To tell a deliberate move from a passing hand, I needed to follow the prediction over time.</p>
        <dl class="nm-stats"><div><dt>Epochs</dt><dd>50</dd></div><div><dt>Batch size</dt><dd>16</dd></div><div><dt>Learning rate</dt><dd>0.001</dd></div></dl></div>
        <div class="nm-training">${pic(file('class'),'The class for the older passenger includes 157 images.')}${pic(file('readout'),'The test frame scores highest for the older passenger.')}</div>
      </div>`);
    const programming = chapter(5,`
      ${part('From a prediction to a reply','I built a state machine in p5.js to coordinate camera input, animation and dialogue. On the train, players might place the mouth on the woman speaking or on the man she addresses. I made both gestures cue <strong>her</strong> reply.')}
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
      <a class="nm-follow" href="${e(p.links[2].url)}" target="_blank" rel="noopener noreferrer">Read the full p5.js code <span aria-hidden="true">↗</span></a>`);

    const paths = [
      ['speak','Move the mouth','Prototype','The woman speaks up','She raises her palm and tells him to stop. He steps away and leaves the carriage.'],
      ['rider','Lift the phone','Storyboard','A bystander intervenes','The rider looks up from her phone and notices the woman’s distress. She confronts the man. The older woman relaxes and smiles.'],
      ['platform','Slide the doors','Storyboard','The woman leaves','With the doors open, she steps onto the platform and folds her arms across her chest.'],
      ['time','Wait 7 seconds','Storyboard','He ignores her refusal','He reaches behind her. She pulls away. The story returns to the same choice, so the player can try another response.']
    ];
    const experience = chapter(6,`
      ${part('Try the subway scene','The woman has already asked him to stop. Move the mouth, lift the rider’s phone, open the doors or wait. <strong>The paper mouth works in the installation.</strong> I drew the other three paths as storyboards so you can compare what changes when the bystander acts or time runs out.')}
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
          <p id="nm-help" class="nm-small">Drag the mouth onto the woman or the man, tap the phone or doors, or use the four controls. No camera needed.</p>
        </div>
        <div class="nm-choices">
          <div class="nm-actions" role="group" aria-label="Subway actions">
            ${paths.map(([id,label,type],i)=>`<button type="button" data-path="${i}" aria-pressed="false">${i===0?prop('mouth'):pic(file(['','phone','door','clock'][i]))}<span>${label}<small>${type}</small></span></button>`).join('')}
          </div>
          <div class="nm-outcome" role="status" aria-live="polite" aria-atomic="true">
            <h4>Who could step in?</h4>
            <p>Move a prop to see who acts and how the woman responds.</p>
          </div>
          <div class="nm-reset"><button type="button" data-again hidden>↺ &nbsp;Return to the scene</button><button type="button" data-skip hidden>Skip the wait →</button><span data-count aria-hidden="true"></span></div>
          ${paths.map(([,label,type,title,text],i)=>`<template data-reply="${i}"><h4>${title}</h4><p>${text}</p></template>`).join('')}
        </div>
      </div>
      <p class="nm-small nm-difference">In the installation, the player can still place the mouth after the countdown ends.</p>
      ${part('The installation','The A3 magnetic board doubles as the controller and the screen. Players can watch the character’s face while their hand is still on the prop.')}
      <div class="nm-pair nm-room">
        <div class="nm-text">
          <h4>Paper and magnets</h4><p>A magnet holds the piece where the player leaves it, even after their hand moves away.</p>
          <h4>Camera and laptop</h4><p>A camera on a tripod keeps the board in frame. The laptop runs the scene’s classifier and p5.js checks how long the prop stays in place.</p>
          <h4>Projection</h4><p>The projector returns the animation and dialogue to the board, right under the player’s hand.</p>
          <a class="nm-follow" href="${e(p.links[0].url)}" target="_blank" rel="noopener noreferrer">Play with a camera and paper props <span aria-hidden="true">↗</span></a>
        </div>
        <div class="nm-room-views">
          ${photo('room','A player reaches into the scene.','A player, the magnetic board and a tripod-mounted camera.')}
          ${photo('projection-test','Checking the camera’s view.','A laptop displays the projected scene during a camera test.')}
        </div>
      </div>`);
    const reflection = chapter(7,`
      <div class="nm-pair nm-reflection">
        <div>
          <h3>What stayed with me</h3>
          <p>${e(p.reflection)}</p>
          <blockquote><p>I want players to feel they can speak up without feeling they have to.</p></blockquote>
          <p>For those who couldn’t, I hope the game offers reassurance that it was never their fault.</p>
        </div>
        <div>
          <h3>Writing the next scene together</h3>
          <p>I’d like to bring <em>NOT MINE</em> to schools and community centers. In small workshops, players could draw a scene, make a prop and try one another’s endings. Each group could leave the next one a new way to respond.</p>
          ${photo('together','','The four protagonists stand together, holding hands.')}
        </div>
      </div>
      <div class="nm-notes">
        <h3>Production notes</h3>
        <p>I wrote and illustrated the stories, animated the characters in After Effects, trained the models and programmed the interaction in p5.js.</p>
        <p>I ran 54 simulated checks of camera input and 21 of story transitions, including brief placements, repeated triggers and delayed readings. Camera accuracy across different rooms remains an open question.</p>
        <p>I used ChatGPT and Codex for help with code, animation revisions, testing, editing, layout and reducing glare in the cover photograph. The film score adapts four recordings by <a href="https://freesound.org/people/ValentinSosnitskiy/" target="_blank" rel="noopener noreferrer">Valentin Sosnitskiy</a> under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</p>
      </div>`);

    return [start, design, animation, training, programming, experience, reflection].join('');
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
    'not-mine': [
      ['not-mine-premise','Early explorations'], ['nm-scenes','Scenes & characters'],
      ['not-mine-animation','Animation'], ['not-mine-system','Machine learning'],
      ['nm-programming','Programming'], ['nm-stories','Player experience'], ['nm-reflection','Reflection']
    ],
    authorship: [['authorship-directions','Directions'],['authorship-revision','Revision'],['authorship-models','Models'],['authorship-clay','Clay']]
  };
  const bodies = {intimacy, 'not-mine':notMine, authorship};
  const closingTitles = {authorship:'Authorship as decisions'};

  function openingActions(id,p) {
    if (id === 'intimacy') return `<a class="case-link" href="#project/intimacy/try">Try the match</a>
      ${external(p.source.url,p.source.label)}`;
    if (id === 'not-mine') {
      const plate = src => `<img src="${src}"${sizeFor(src)} alt="" decoding="async">`;
      const entrances = [
        ['#project/not-mine/subway','Try the subway scene','Move the paper mouth and explore four paths. No camera needed.',plate('assets/not-mine/final-subway.webp')],
        [p.links[0].url,'Play all four stories','Open the installation game with a camera and paper props.',plate('assets/not-mine/table.webp')],
        [p.links[2].url,p.links[2].label,'Read how a placement triggers an animation and a line of dialogue.',plate('assets/not-mine/projection-test.webp')]
      ];
      return entrances.map(([url,title,desc,visual],i)=>`<a class="nm-entry" href="${e(url)}"${i?' target="_blank" rel="noopener noreferrer"':''}>
        <span class="nm-entry-art">${visual}</span>
        <span class="nm-entry-text"><strong>${e(title)} <span aria-hidden="true">${i?'↗':'↓'}</span></strong><span>${e(desc)}</span></span>
      </a>`).join('');
    }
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
      ${id === 'not-mine' ? '' : navigation}
      <section class="case-opening">
        <div class="case-opening-copy">
          ${id === 'not-mine' ? `
            <h1>${titlePlate(id)}</h1>
            <p class="nm-definition">An interactive game installation for girls and young women</p>
            <p class="case-deck">${e(p.intro)}</p>
          ` : `
            <div class="case-imprint"><span class="case-section-label">${e(p.type)}</span></div>
            <h1>${titlePlate(id)}</h1>
            <p class="case-deck">${e(p.intro)}</p>`}
        </div>
        <div class="case-opening-media">${cover}</div>
        ${id === 'not-mine' ? `<dl class="nm-purpose">
          <div><dt>Aim</dt><dd>${e(p.aim)}</dd></div>
          <div><dt>Audience</dt><dd>${e(p.audience)}</dd></div>
        </dl>` : ''}
        <div class="case-actions">${openingActions(id,p)}</div>
        <dl class="case-meta">${metadata.map(([key,value])=>`<div><dt>${key}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>
        ${p.credits ? `<p class="case-credit">${e(p.credits)}</p>` : ''}
      </section>
      ${id === 'not-mine' ? navigation : ''}

      ${id !== 'authorship' ? '' : `<div class="case-central-question"><span class="case-section-label">Design question</span><p>${e(p.note)}</p></div>`}
      <div class="case-story">
        ${id === 'not-mine' ? `<label class="nm-jump">
          <span aria-hidden="true" class="nm-current">01 Early explorations</span>
          <span aria-hidden="true" class="nm-menu">Chapters <svg width="13" height="8" viewBox="0 0 13 8" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 1.5 6.5 7 12 1.5"/></svg></span>
          <select aria-label="Jump to a chapter">
            <option value="">Back to NOT MINE</option>
            ${chapters[id].map(([anchor,label],n)=>`<option value="${anchor}" ${n ? '' : 'selected'}>0${n+1} ${e(label)}</option>`).join('')}
          </select>
        </label>` : ''}
        ${bodies[id]()}
      </div>
      ${id !== 'authorship' ? '' : `<section class="explore-section case-closing"><div><span class="case-section-label">Reflection & next steps</span><h2>${closingTitles[id]}</h2></div><div><p>${e(p.reflection)}</p>${id === 'authorship' ? `<div class="case-actions">${external(p.links[2].url,p.links[2].label)}</div>` : ''}</div></section>`}
      <a class="next-project" href="#project/${e(p.next)}"><div><span class="eyebrow">Next project ${e(next.number)}</span><h3>${e(next.title)}</h3><span class="next-label">Explore the project</span></div><img src="${e(next.cover)}"${sizeFor(next.cover)} alt="${e(next.coverAlt)}" loading="lazy"></a>
    </article>`;
  };
})();
