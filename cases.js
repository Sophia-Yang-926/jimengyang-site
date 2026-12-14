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
    const project = PROJECTS['not-mine'];
    const sketch = (key, caption) => {
      const src = key === 'subway' ? asset('p2-storyboard') : `assets/cases/p2-sketch-${key}.jpg`;
      return image(src, caption).replace(/<img [^>]+>/, tag => `<span class="sketch-frame" data-sketch="${key}">${tag}</span>`);
    };
    const cast = (id, caption) => image(`assets/cases/p2-cast-${id}.png`, caption);
    const prop = name => `<img src="assets/cases/p2-evidence-${name}.png" alt="" loading="lazy">`;
    const still = (id, caption, alt, ext = 'jpg') => image(`assets/not-mine/${id}.${ext}`, caption, 'nm-still', alt);
    const controls = (kind, label, choices) => `
      <div class="nm-controls ${kind === 'board' ? 'board-switch' : ''}" data-nm-switch="${kind}" role="group" aria-label="${e(label)}">
        ${choices.map((content, i) => `<button type="button" data-${kind}="${i}" aria-controls="${kind}-${i}" aria-pressed="${i === 0}">${content}</button>`).join('')}
      </div>`;
    const panels = (kind, entries, render) => `
      <div class="nm-panels nm-${kind}-panels" aria-live="polite" aria-atomic="true">
        ${entries.map((entry, i) => `<div class="nm-panel" id="${kind}-${i}" ${i ? 'hidden' : ''}>${render(entry)}</div>`).join('')}
      </div>`;

    const premise = section('not-mine-premise', '01', 'Starting point', 'Who gets to come closer?',
      'As a child, I struggled to explain why a boy I knew made me uncomfortable when he touched me. On another day, a passenger on the subway saw him standing very close to me and spoke up. I remember how much it mattered that someone else had noticed.', `
      <div class="case-two-col case-text-columns">
        <div><h3>A place to start talking</h3><p>I made these four stories for girls and young women to explore with friends or caregivers. They can talk about what a character wants, even when they have no words yet for an experience of their own.</p></div>
        <div><h3>A decision everyone can see</h3><p>I projected the scenes onto an A3 magnetic board. When the animation pauses, someone can reach into the light and move a paper cutout. Everyone watching can see the gesture, hear each other’s ideas and revisit the scene.</p></div>
      </div>
      <div class="case-three-col nm-sequence">
        ${still('subway-start', 'The woman has already asked the man to stop. The mouth rests on the bench.', 'The projected subway scene pauses with a paper mouth at the far right.')}
        ${still('subway-place', 'A participant moves the mouth onto her dress.', 'A hand places the cutout on the older passenger in red.')}
        ${still('subway-response', '“Take your hand off me. Now.”', 'The woman raises her hand and the man steps away.')}
      </div>`);

    const boards = [
      {
        key: 'home', name: 'At Home', title: 'A familiar playmate', action: 'Remove the door',
        copy: 'A girl wants her playmate to move away. She worries that asking him to stop would be mean. In my first sketches, I placed a cushion within reach so she could put some space between them.',
        outcome: 'The camera watches for the paper door to disappear. When the participant lifts it away, the girl’s mother enters. She asks the boy to step outside and gives her daughter time to speak.',
        rough: 'I drew a line of sight from the sofa to the doorway.', scene: 'The girl can reach help beyond the edge of the sofa.',
        quote: 'Take your time. I’m listening.', speaker: 'Mother',
        people: [['girl-color', 'Girl'], ['playmate', 'Playmate'], ['mother', 'Mother']]
      },
      {
        key: 'subway', name: 'On the Subway', title: 'Being heard in a crowd', action: 'Place the mouth',
        copy: 'I cast an older woman because age can shape whose account of harassment people take seriously. In the crowded carriage, a man uses the lack of space to dismiss what she says.',
        outcome: 'Place the mouth on the woman or on the man she is addressing. In both cases, she speaks. I wanted the listener to be as visible a part of that exchange as the speaker.',
        rough: 'The first sketch set the encounter on a bus.', scene: 'On the train, a passenger stands within earshot.',
        quote: 'I’ve already asked you to stop. Move away.', speaker: 'Woman',
        people: [['older-woman', 'Woman'], ['subway-man', 'Man'], ['passerby', 'Bystander']]
      },
      {
        key: 'party', name: 'At a Party', title: 'An invitation she declined', action: 'Bring the friend closer',
        copy: 'A woman keeps pulling another guest toward a quieter room. “We’re both girls,” she says. I wrote the scene around how easily familiarity can become an excuse to ignore a refusal.',
        outcome: 'Moving the friend next to the two women lets him ask the guest what she wants. He waits for her answer before asking the acquaintance to let go.',
        rough: 'I sketched a path for the friend to approach.', scene: 'The open floor leaves space for someone to join them.',
        quote: 'Do you want me to stay?', speaker: 'Friend',
        people: [['party-protagonist', 'Guest'], ['acquaintance', 'Acquaintance'], ['friend', 'Friend']]
      },
      {
        key: 'rain', name: 'After the Rain', title: 'The voice that lingers', action: 'Move or turn the X',
        copy: 'The girl keeps hearing the questions other people asked about what she wore or why she froze. I gave those questions a body. The dark figure behind the bars speaks them back to her.',
        outcome: 'Put the red X on the figure to interrupt its accusations, or turn the X over to uncover two crossed bandages. The order in which the girl and the figure change depends on that gesture.',
        rough: 'The first drawing separates the girl from the umbrella.', scene: 'A person holding an umbrella waits outside the bars.',
        quote: 'If this happened to a friend, what would I tell her?', speaker: 'Girl',
        people: [['rain-girl', 'Girl'], ['monster', 'Blame'], ['umbrella', 'Umbrella holder']]
      }
    ];
    const chapters = section('not-mine-chapters', '02', 'Storyboards and props', 'Four scenes within reach',
      'I started each drawing by deciding who could see what was happening. I then chose which parts to cut out and put in the participant’s hands. Select a scene to compare the sketch, the projection and the action I built.', `
      ${controls('board', 'Choose a scene', boards.map(b => `<img src="${asset('p2-evidence-' + b.key)}" alt="" width="480" height="270" loading="lazy" decoding="async"><span>${b.name}</span>`))}
      ${panels('board', boards, b => `
        <div class="board-images">${sketch(b.key, b.rough)}${figure('p2-evidence-' + b.key, b.scene)}</div>
        <div class="case-two-col nm-notes"><div><h3>${b.title}</h3><p>${b.copy}</p></div>
          <div><h3>${b.action}</h3><p>${b.outcome}</p></div>
        </div>
        <div class="nm-voices"><div class="nm-lineup">${b.people.map(pair => cast(...pair)).join('')}</div>
          <blockquote><p>“${b.quote}”</p><footer>${b.speaker} · ${b.name}</footer></blockquote>
        </div>`)}
      <div class="nm-subhead"><h3>What if nobody moves?</h3><p>Only the party scene changes when the seven seconds run out. I kept the guest’s refusal in the replay. She has already made her choice. What can still change is whether someone comes to stand beside her.</p></div>
      <div class="case-three-col nm-sequence">
        ${still('party-timeout', 'The acquaintance pulls her away. The scene fades to “Not the End of Her Story.”', 'The projected party fades to black with the friend still on the far left.')}
        ${still('party-retry', 'The story invites another attempt and replays the last two lines before the choice.', 'The narration asks how support could reach her, keeping responsibility with the person who ignored her refusal.')}
        ${still('party-friend', 'She asks to stay a little longer. Her friend answers, “Of course. I’ll stay with you.”', 'The printed friend now stands beside the party guest.')}
      </div>`);

    const animation = section('not-mine-animation', '03', 'Drawing and animation', 'When her hands let go',
      'In the last scene, a girl sits with her arms wrapped around her knees. I wanted the smallest change in that grip to show when she begins to feel safe. I built her shoulders, elbows and hands as separate moving parts in After Effects.', `
      <div class="nm-studies">
        ${sketch('character', 'Pencil studies in two views.')}
        ${cast('girl-bw', 'I separated the arm shapes in Illustrator.')}
        ${cast('girl-color', 'A warm dress against gray scenery.')}
        ${cast('girl-profile', 'A second pose tests the reach of her hand.')}
      </div>
      <div class="nm-subhead"><h3>Keeping the outline continuous</h3><p>As the forearms crossed, a stray line cut through one elbow and the far hand disappeared. I adjusted the overlap and redrew the joint contours, then checked the outline again as both hands reached the ground.</p></div>
      <div class="case-three-col nm-sequence nm-arms">
        ${still('arms-first', 'Early pose · A seam crosses the elbow.', 'The forearm cuts into the upper arm and hides the other hand.', 'png')}
        ${still('arms-revised', 'Revised pose · Both hands remain visible.', 'The elbows bend smoothly around the knees and the hands overlap.', 'png')}
        ${still('arms-released', 'Release · The hands settle on the ground.', 'The girl has opened her arms and placed her palms beside her.', 'png')}
      </div>
      <div class="case-expression-row">
        <div class="case-three-col">${figure('p2-face-neutral', 'Neutral')}${figure('p2-face-displeased', 'Displeased')}${figure('p2-face-surprised', 'Surprised')}</div>
        <div><h3>Holding a pause</h3><p>I paired each line with a speaker and a facial expression in p5.js. While someone reaches for a prop, the last frame stays on screen. I checked all five transitions across the six clips in After the Rain so each new clip would begin in exactly the same pose.</p></div>
      </div>
      <div class="nm-motion">
        <figure class="case-local-video"><video controls playsinline preload="none" poster="assets/p2-game-scene.webp" aria-label="Animated subway scene" aria-describedby="nm-video-caption"><source src="assets/p2-speaking-animation.mp4" type="video/mp4"></video><figcaption id="nm-video-caption">On the Subway · The woman raises her hand and the man moves away.</figcaption></figure>
        ${image('assets/cases/p2-cast.png', 'Character studies across the four stories.', 'cast-strip', 'Line drawings of the children, passengers, party guests and figures in the rain.')}
      </div>`);

    const samples = [
      ['ready', 'Starting position', 27, 'Wait for a move', 'The mouth rests on the bench. The program first confirms this starting position so a prop left over from a previous attempt cannot start the scene.', 'The mouth is near the left edge of the bench in the mirrored training image.'],
      ['action', 'On the woman', 157, 'The woman speaks', 'The participant places the mouth on the older woman. Once the placement holds, she raises her hand and tells the man to move away.', 'The mouth rests against the older woman’s red dress.'],
      ['misplaced', 'On the man', 158, 'The woman speaks', 'Here the mouth lands on the person she is addressing. I add the scores for the two people because either placement calls for the woman’s line.', 'The mouth rests on the man’s shirt in the training image.'],
      ['absent', 'Elsewhere', 183, 'Keep the scene open', 'The mouth is above the carriage. I included misplaced props in training so the program can wait while a participant adjusts the cutout.', 'The mouth sits above the train windows.']
    ];
    const endings = [
      ['bandage', 'Turn the X over', 'rain-care', 'Finding My Strength', 'I can choose where I go from here.', 'The girl speaks to herself as she would to a friend. She lets go of her knees while the figure is still there.', 'The girl sits with her hands by her sides, the bandages over her knees and the dark figure behind her.'],
      ['cross', 'Move the X onto the figure', 'rain-quiet', 'Not My Fault', 'It’s quiet now.', 'The accusations stop first. The girl is still crying when the figure disappears. Only afterward does she begin to relax her grip.', 'The X has moved to the left. The dark figure is gone and the girl is still holding her knees.']
    ];
    const system = section('not-mine-system', '04', 'Physical interaction', 'What the camera sees',
      'I began by holding a printed scene up to the camera. As I moved the paper, the whole frame shifted. I fixed the board and camera in place so that a moving hand or a small change in a cutout’s position would be easier to isolate.', `
      <div class="nm-setup">
        ${still('installation', 'Aligning the projected image with the board during filming.', 'A hand reaches toward the projected train scene. A laptop, projector and tripod are visible in the foreground.')}
        <div><h3>One camera, four models</h3>
          <p>I trained a separate image classifier for each scene in Teachable Machine. The four sets contain 2,092 images, including starting positions and incomplete moves.</p>
          <dl class="nm-counts" aria-label="Training images per scene">${['Door', 'Mouth', 'Friend', 'Two-sided X'].map((name, i) => `<div><dt>${boards[i].name} <span>· ${name}</span></dt><dd>${[234, 525, 363, 970][i]}</dd></div>`).join('')}</dl>
        </div>
      </div>
      <div class="nm-subhead"><h3>Two placements, one voice</h3><p>I sorted 525 subway images by where the paper mouth landed. Select a training image to see how the program interprets that placement.</p></div>
      <div class="nm-classifier">
        ${controls('sample', 'Choose a subway training image', samples.map(([id, label, count]) => `<img src="${asset('p2-recognition-' + id)}" alt="" loading="lazy" width="224" height="224"><span>${label}</span><small>${count} images</small>`))}
        ${panels('sample', samples, ([id, label, count, title, text, alt]) => `
          ${figure('p2-recognition-' + id, label, 'nm-example', alt)}
          <div><span class="case-section-label">Program response</span><h3>${title}</h3><p>${text}</p></div>`)}
      </div>
      <div class="nm-rule nm-formula"><h3>How the camera distinguishes a placement from a passing hand</h3>
        <p>In the subway scene, either person can receive the paper mouth. I add the model’s confidence for both placements so the model can recognize the gesture even when it is uncertain which person received the cutout.</p>
        <div class="gesture-math"><span>Placement score</span><code>min(1, P(woman) + P(man))</code><span>Positive reading at <b>0.80 or above</b></span></div>
        <p>TensorFlow.js runs the current scene’s model in the browser. In a 1.2-second window, p5.js waits for at least three positive readings spanning 0.8 seconds or more. At least 75% of readings in that window must agree. After one response, the program locks the input until the next choice.</p>
        ${external(project.links[2].url,project.links[2].label)}
      </div>
      <div class="nm-subhead"><h3>Two sides of the same cutout</h3><p>In the rain scene, turning the X over and moving it onto the figure lead to different endings. I kept the predictions separate. If the participant switches gestures, the program starts counting again.</p></div>
      <div class="case-four-col nm-film">
        ${[['lift','Lift the red X.'], ['turn','Turn it on its edge.'], ['place','Reveal the bandages.'], ['release','Leave the cutout in place.']].map(([id, caption]) => figure('p2-evidence-' + id, caption)).join('')}
      </div>
      <section class="nm-endings" aria-label="Compare the two filmed endings">
        <div><span class="case-section-label">Compare the filmed endings</span>
        ${controls('ending', 'Choose a gesture in After the Rain', endings.map(([id, label]) => `${prop(id)}<span>${label}</span>`))}
        </div>
        ${panels('ending', endings, ([id, label, photo, title, quote, copy, alt]) => `
          <div><h3>${title}</h3><blockquote><p>“${quote}”</p></blockquote><p>${copy}</p></div>
          ${still(photo, 'After the Rain · ' + title, alt)}`)}
      </section>
      <div class="case-prototype-callout"><div><span class="case-section-label">Installation prototype</span><h3>Play all four scenes</h3><p>The prototype needs a camera and the matching printed props. With the board in place, select <b>Start camera</b>, then <b>Start / resume story</b>. The film shows the installation in use.</p></div><div class="case-actions">${project.links.slice(0,2).reverse().map(l => external(l.url,l.label)).join('')}</div></div>`);
    const notes = `<section class="nm-rule nm-credits"><h3>Production and testing notes</h3>
      <p>I ran 54 simulated checks of camera input and 21 of story transitions, including brief placements, repeated triggers and delayed readings. These checks cover the program’s behavior. Camera accuracy across different rooms remains an open question.</p>
      <p>I used ChatGPT and Codex to help with code, animation revisions, testing, editing and layout. The film score adapts four recordings by <a href="https://freesound.org/people/ValentinSosnitskiy/" target="_blank" rel="noopener noreferrer">Valentin Sosnitskiy</a> under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</p></section>`;
    return [premise, chapters, animation, system, notes].join('');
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
    'not-mine': [['not-mine-premise','Overview'],['not-mine-chapters','Scenes'],['not-mine-animation','Animation'],['not-mine-system','Interaction']],
    authorship: [['authorship-directions','Directions'],['authorship-revision','Revision'],['authorship-models','Models'],['authorship-clay','Clay']]
  };
  const bodies = {intimacy, 'not-mine':notMine, authorship};
  const closingTitles = {'not-mine':'Who decides what help looks like?', authorship:'Authorship as decisions'};

  function openingActions(id,p) {
    if (id === 'intimacy') return `<a class="case-link" href="#project/intimacy/try">Try the match</a>
      ${external(p.source.url,p.source.label)}`;
    if (id === 'not-mine') return external(p.links[0].url,'Camera prototype') + external(p.links[2].url,p.links[2].label);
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
      ${id === 'intimacy' ? '' : `<div class="case-central-question"><span class="case-section-label">Design question</span><p>${e(p.note)}</p></div>`}
      <div class="case-story">${bodies[id]()}</div>
      ${id === 'intimacy' ? '' : `<section class="explore-section case-closing"><div><span class="case-section-label">Reflection & next steps</span><h2>${closingTitles[id]}</h2></div><div><p>${e(p.reflection)}</p>${id === 'authorship' ? `<div class="case-actions">${external(p.links[2].url,p.links[2].label)}</div>` : ''}</div></section>`}
      <a class="next-project" href="#project/${e(p.next)}"><div><span class="eyebrow">Next project / ${e(next.number)}</span><h3>${e(next.title)}</h3><span class="next-label">Explore the project</span></div><img src="${e(next.cover)}"${sizeFor(next.cover)} alt="${e(next.coverAlt)}" loading="lazy"></a>
    </article>`;
  };
})();
