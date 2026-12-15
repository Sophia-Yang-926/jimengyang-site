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
    const controls = (kind,label,choices,active=0) => `<div class="nm-controls ${kind==='board'?'board-switch':''}" data-nm-switch="${kind}" role="group" aria-label="${e(label)}">${choices.map((content,i)=>`<button type="button" data-${kind}="${i}" aria-controls="nm-${kind}-${i}" aria-pressed="${i===active}">${content}</button>`).join('')}</div>`;
    const panels = (kind,entries,render,active=0) => `<div class="nm-panels nm-${kind}-panels" aria-live="polite">${entries.map((entry,i)=>`<div class="nm-panel" id="nm-${kind}-${i}" ${i===active?'':'hidden'}>${render(entry,i)}</div>`).join('')}</div>`;
    const part = (title, text, id='') => `<header class="nm-part"${id?` id="${id}"`:''}><h3>${title}</h3><p>${text}</p></header>`;
    const chapter = (id, body) => {
      const index = chapters['not-mine'].findIndex(([anchor])=>anchor===id) + 1;
      const [, label] = chapters['not-mine'][index - 1];
      return `<section class="story-section case-chapter nm-chapter" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title"><span aria-hidden="true">0${index}</span>${e(label)}</h2>
        ${body}
      </section>`;
    };
    const study = [
      [file('routes'),'A bus stop for people with low vision','Red marks trace a route along the curb to a bus stop.'],
      [file('water'),'A market for older shoppers','A flight of stairs separates the shopper from the market.'],
      [file('plant'),'Library access for wheelchair users','The path curves around the entrance to a community library.'],
      ['assets/not-mine/pocket-park.png','Paths through a pocket park','An early plan for a pocket park with curved paths and seating.'],
      ['assets/not-mine/playground.png','A playground beside a pond','A slide, a swing and a fence along the water’s edge.']
    ];
    const routes = [
      ['Inclusive design','Redraw a route', '<path d="M5 38h11V23h12V10h11M5 32h5V17h12V4"/><circle cx="39" cy="10" r="3"/>'],
      ['Water management','Direct the flow of water','<path d="M22 3C18 12 10 19 10 26a12 12 0 0 0 24 0C34 18 26 12 22 3ZM16 26q0 5 5 6"/>'],
      ['Recycling','Sort discarded materials','<path d="M13 15 19 5q3-4 6 0l6 10m-9-3 10 4 2-10M34 20l6 10q2 6-5 6H23m6-7-7 7 7 6M16 36H8q-7 0-4-6l6-11m3 10-3-11-9 4"/>'],
      ['Economic inequality','Live on unequal budgets','<ellipse cx="11" cy="30" rx="8" ry="3"/><ellipse cx="32" cy="9" rx="8" ry="3"/><path d="M3 30v6c0 4 16 4 16 0v-6M24 9v26c0 4 16 4 16 0V9M24 15c0 4 16 4 16 0M24 22c0 4 16 4 16 0M24 29c0 4 16 4 16 0"/>']
    ];
    const equipment=[
      [767,79,'A3 magnetic board','Holds the props in place with magnets'],
      [914,202,'Camera','Sends live video to the laptop'],
      [914,317,'Tripod','Keeps the camera aligned'],
      [971,413,'Projector','Projects the animation'],
      [1041,536,'Paper props','Signal a choice'],
      [306,544,'Laptop','Runs p5.js and the model']
    ];
    const start = chapter('not-mine-premise',`
      <div class="nm-ideas-intro">
        <h3>Choosing a subject</h3>
        <p>I began with five possible subjects, from inclusive design to environmental protection. In my first sketches, I imagined how a person with low vision might find a bus stop or how a wheelchair user might enter a library.</p>
        <p>I chose <strong>sexual harassment</strong> because of something I had experienced as a child. For me, the most urgent <strong>feminist question</strong> was who gets heard. Why should a girl have to explain her discomfort before anyone takes it seriously?</p>
      </div>
      <div class="nm-origins">
        <figure class="nm-topics" aria-label="Five possible subjects. I chose sexual harassment.">
          <ul>
            ${routes.map(([topic,,icon])=>`<li><svg viewBox="0 0 44 44" aria-hidden="true">${icon}</svg><span>${topic}</span></li>`).join('')}
            <li class="nm-chosen"><svg viewBox="0 0 44 44" aria-hidden="true">
              <path d="M14 24V10a2 2 0 0 1 4 0v9V6a2 2 0 0 1 4 0v13V8a2 2 0 0 1 4 0v12-8a2 2 0 0 1 4 0v13c0 8-3 10-7 13H13c-1-8-6-10-8-15q0-4 4-2l5 5zM35 12l3-4m-3 10 5-1m-6 6 4 2"/>
            </svg><span>Sexual harassment</span>
              <svg viewBox="0 0 180 122" preserveAspectRatio="none" aria-hidden="true" class="nm-pencil-ring"><path d="M130 9C36 -10 -1 31 6 76S152 140 174 69C189 12 80 -16 43 22"/></svg>
            </li>
          </ul>
          <figcaption><svg class="nm-margin-arrow" viewBox="0 0 60 42" aria-hidden="true"><path d="M56 16Q39 40 6 25l9-2M6 25l7 9"/></svg>${pic('assets/not-mine/choice-ink.svg','I knew how it felt. I wanted girls to be heard.')}</figcaption>
        </figure>
        <div class="nm-sketchbook">
          <div class="nm-five">${study.map(([src,caption,alt])=>image(src,caption,'',alt)).join('')}</div>
        </div>
      </div>
      <div class="nm-begin">
        <h3>Personal experience</h3>
        <p>As a child, I struggled to describe unwanted touching by a boy I knew. One day on the subway, a woman noticed him put his hand on my shoulder. She spoke up and asked how I felt. Her response helped me <strong>trust my own discomfort</strong>.</p>
        <p>I knew when someone was too close long before I could say so. I wanted girls to have a way to express that feeling and people nearby to recognize when they might need support.</p>
      </div>
      <div class="nm-paper-study">
        <h3>Choosing the form</h3>
        <p>I wanted a gentler way to talk about sexual harassment. In <strong>interactive picture books</strong>, lifting a flap or moving a figure changes what happens on the page.</p>
        <p>I borrowed those gestures so people of different ages could feel comfortable joining in. Moving a paper prop gives them <strong>a say in how the scene unfolds</strong>, even before they find the words to respond.</p>
        <div class="nm-gestures">
          <figure>
            ${pic(file('gesture-lifting'),'A hand lifts the paper door from the living room scene.')}
            <figcaption>
              <svg aria-hidden="true" viewBox="0 0 134 88"><use href="#nm-book-pages"/><path d="M83 25h25v37H83z" fill="#fae2d8"/><path fill="#ecc5b6" d="M83 25l-15-12v36l15 13z"/><path class="nm-book-arc" d="M112 38C131 10 109 1 87 11M95 12l-9 0 5-8"/></svg>
              <span><strong>Lifting a flap</strong>Opening the paper door lets the girl’s mother into the room.</span>
            </figcaption>
          </figure>
          <figure>
            ${pic(file('gesture-moving'),'A player moves the paper friend closer to the two women at the party.')}
            <figcaption>
              <svg aria-hidden="true" viewBox="0 0 134 88"><use href="#nm-book-pages"/><path fill="#ecc5b6" d="M28 43c-9-5-5-17 3-17s10 12 2 17l8 16H20Z"/><path class="nm-book-arc" d="M46 41Q65 19 91 36m-9 0 10 1-4-10"/><path d="M99 44c-8-4-6-17 2-17s11 13 2 17l8 16H91Z" stroke-dasharray="4 4"/></svg>
              <span><strong>Moving a figure</strong>Bringing a friend closer gives the guest a chance to ask him to stay.</span>
            </figcaption>
          </figure>
          <svg class="nm-defs" aria-hidden="true" width="0" height="0"><defs><g id="nm-book-pages"><path d="M7 22l1 53q35-5 58 6 20-10 59-7l1-52M66 76V23Q41 9 12 17v51q32-4 54 8 19-11 54-8V17q-27-8-54 6"/></g></defs></svg>
        </div>

      </div>`);
    const scenes = [
      {
        key:'home',name:'At Home',
        ask:'How can I set a boundary with someone I trust?',
        context:'At home, children are still learning what feels comfortable. When a friend or relative crosses a boundary, a child may worry that speaking up will hurt someone they love.',
        story:'On the sofa, a boy edges closer to his friend. She wants <strong>more space</strong> and still wants to play with him.',
        cast:[
          ['girl-color','Girl',"She wears a simple coral dress. A neat bob frames her face, and she folds both hands in her lap.","She represents young girls who can feel that something is wrong long before they have <strong>the words to say no</strong> to someone they trust."],
          ['playmate','Playmate',"His hair is neatly combed to one side. A clean red shirt and dark shorts give him the unassuming look of a boy who’s come over to play.","Children are still exploring what closeness means. I wanted to show how a friend or relative can <strong>cross a child’s boundary</strong> and pass it off as play or affection."],
          ['mother','Mother',"Her hair is swept up. A pink blouse tucked into tailored brown trousers gives her a crisp, independent air.","She is direct and protective. By asking the boy to step outside, she gives her daughter <strong>privacy to speak</strong> without having to confront him first."]
        ]
      },
      {
        key:'subway',name:'On the Subway',
        ask:'How can I respond to unwanted touch in a crowded space?',
        context:'On a packed train, someone can use the crowd as an excuse. A passenger may hesitate to speak because she expects others to dismiss what happened as an accident.',
        story:'A man touches an older passenger and blames the crowd. A younger rider beside them is <strong>looking down at her phone</strong>.',
        cast:[
          ['older-woman','Passenger',"A silver bob curves around her cheeks. A cream collar stands out against her red dress, and she holds one arm close to her chest.","I chose an older passenger to question <strong>whose discomfort we notice</strong>. Focusing on younger women can make it easier to overlook the harassment older women face."],
          ['subway-man','Man',"His hair is swept to one side. In a burgundy polo and pale trousers, he blends in with the other commuters.","He uses the crowded carriage to <strong>pass off unwanted touch as an accident</strong>. The woman has to reckon with the possibility that others will believe him."],
          ['passerby','Bystander',"Her hair is pulled into a high bun. She wears a bright pink dress and holds a phone close to her chest.","She represents a bystander close enough to help, yet absorbed in her own routine. I made <strong>looking up from the phone</strong> the first step in her intervention."]
        ]
      },
      {
        key:'party',name:'At a Party',
        ask:'What if someone I know ignores my refusal?',
        context:'At a party, pressure can look like a friendly invitation. People who know both guests may assume that everyone is comfortable.',
        story:'One woman takes another by the hand and pulls her toward a quieter room. The guest has <strong>already said no</strong>.',
        cast:[
          ['party-protagonist','Guest',"Soft auburn waves frame her face. She wears a pink dress with a fitted bodice, a flared skirt and matching heels.","She enjoys dressing up and has already said no. I wanted to challenge the idea that <strong>what she wears</strong> tells anyone what she wants."],
          ['acquaintance','Acquaintance',"A fitted blush top and yellow trousers with a high waist accentuate her figure. Sleek dark hair and black flats complete the look of a stylish partygoer.","By casting a beautiful woman who ignores another woman’s refusal, I wanted to question the idea that <strong>someone who commits harassment</strong> must be male or look unattractive."],
          ['friend','Friend',"His pink shirt picks up the color of the guest’s dress. His yellow shorts echo the other woman’s trousers.","He represents the friend who <strong>asks before stepping in</strong>. His offer to stay leaves the guest free to decide what kind of support she wants."]
        ]
      },
      {
        key:'rain',name:'After the Rain',
        ask:'How do I stop blaming myself for what happened?',
        context:'After harassment, a person may replay what she wore, where she went or why she froze. Those questions can turn into accusations long after the encounter has ended.',
        story:'Inside a young woman’s mind, a dark figure gives voice to <strong>self-blame</strong>. She sits in the rain, separated by bars from a friend with an umbrella.',
        cast:[
          ['rain-girl','Young woman',"Her short hair frames a tearful face. She draws her knees to her chest, a red cross covering her folded arms.","She represents survivors who <strong>turn blame inward</strong>, questioning where they went, what they wore or why they froze. I gave those doubts a voice outside her."],
          ['monster','Monster',"Two bright eyes peer out from a dark silhouette. Its body looms over the seated woman.","I gave <strong>self-blame</strong> a body she could face. Moving the cross onto the monster lets her separate what happened to her from what she believes she did wrong."],
          ['umbrella','Friend',"Her hair is tied in a low ponytail. She waits patiently outside the bars under a red umbrella, watching her friend through the rain.","She represents friends and family who <strong>wait without pressing for answers</strong>. They stay close, ready to listen and offer comfort when a survivor feels able to open up."]
        ]
      }
    ];
    // Coordinates on the 16:9 frame at the first player decision, in percent.
    const propsByScene = {
      home:[
        ['door','Door',[21.6,10.6,19.1,65.9],"A closed door keeps the encounter out of sight. By opening it, the girl can <strong>bring her mother into the room</strong> without having to explain what happened first."],
        ['cushion','Cushion',[48.2,50,11.7,22.6],"The cushion makes a <strong>personal boundary</strong> visible. Placing it between the children lets the girl ask for space while staying on the sofa with her friend."],
        ['mouth','Mouth',[40.4,76,5.5,11.5],"The mouth gives the girl a way to <strong>voice a refusal</strong>. Moving it lets a player try saying no through the character, even if the words are hard to say aloud."]
      ],
      subway:[
        ['mouth','Mouth',[92.6,62.7,5.6,11.3],"I let the mouth land on either passenger. A player might point to the woman speaking or the man she addresses. In both cases, <strong>the woman keeps her voice</strong> and tells him to stop."],
        ['phone','Phone',[42.4,61.3,3.7,7.6],"The phone holds the younger rider’s attention. Lifting it changes <strong>what the bystander notices</strong>. In this storyboard, she looks up and intervenes."],
        ['train','Doors',[7.8,22.9,24.6,61.8],"Sliding the doors apart gives the passenger <strong>a way to leave</strong>. I wanted her to be able to put distance between herself and the man without having to confront him."]
      ],
      party:[
        ['friend','Friend',[4.7,26.8,17.1,69.7],"Moving the paper figure closer brings <strong>support within reach</strong>. The friend offers to stay and waits for the guest’s answer."],
        ['mouth','Mouth',[33.2,31.2,4.3,8.6],"The guest has already said no. The mouth lets her <strong>call someone else over</strong> when the person holding her hand ignores her refusal."],
        ['door','Door',[46.8,20.4,14.3,50.2],"The door marks the threshold between the party and a more private room. The guest can <strong>choose her own exit</strong> when someone tries to lead her away."],
        ['lamp','Lamp',[88.7,-14,11.1,68.6],"From across the room, the two women might seem to be holding hands. Pulling the cord <strong>brings the grip into view</strong> so other guests can see one woman trying to pull away."]
      ],
      rain:[
        ['cross','Cross',[39.1,68.1,10.5,18.8],"The cross gives the accusation a physical form. Moving it away from the young woman and onto the monster lets her <strong>reject the blame</strong> she has taken on."],
        ['bandage','Bandage',null,"The bandage is hidden on the back of the cross. Turning the same piece over lets a player replace <strong>self-blame with care</strong> and bring it back to the young woman."],
        ['cloud','Rain cloud',[30.5,4.7,26.2,28.9],"Only the young woman sits in the rain. Moving the cloud aside gives her <strong>a moment of relief</strong> while the rest of the scene stays the same."],
        ['bar','Bar',[65.9,-1.8,4.2,96.3],"I made one bar removable so <strong>the invitation comes from her</strong>. Lifting it opens a path for the friend who has been waiting outside."]
      ]
    };
    const hitAreas={
      home:[[55,26,16.4,51.5],[68.4,23.5,17.1,60.6],[22.5,14.4,17.15,60.357]],
      subway:[[53,30.6,17.5,61.2],[67.5,26.8,15.6,65.6],[36.8,18,15.6,78]],
      party:[[76.2,24,16.5,63],[63,24.5,16.5,61.5],null],
      rain:[[36.7,41.7,17.4,48.2],[1.3,9,31.7,64.5],[67,12,32.5,79]]
    };
    const scenesAlt = {
      home:'The girl sits beside her playmate on the sofa. The paper door opens to reveal her mother.',
      subway:'A man stands close to the older passenger. The younger woman beside her is looking down at her phone.',
      party:'An acquaintance holds the guest’s hand. A movable paper friend stands across the room.',
      rain:'A young woman sits under a cloud, between a dark figure and a friend holding an umbrella.'
    };
    const castPic = id => pic('assets/cases/p2-cast-'+id+'.png');
    const piece = id => id==='friend' ? castPic('friend') :
      id==='train' ? piece('train-r')+piece('train-l') :
      ['cross','bandage'].includes(id) ? prop(id) : pic(`assets/not-mine/piece-${id}.png`);

    // The transparent handwriting stays in the sketch coordinates as the drawing scales.
    const annotations={
      home:{
        marks:[[187,186,61,108],[310,213,42,38],[369,205,14,9]],
        lines:'M96 183Q104 164 131 159l-9 -3 M131 159l-7 7 M303 111Q309 149 358 194l-4 -10 M358 194l-11 -2 M407 409Q302 361 304 255l-5 10 M304 255l7 9',
        labels:[['door','lets mom in',10.4,23.4,11.7,['lets','mom-in']],['mouth','a way to say no',41,18,24,['note2-home']],['cushion','gives her more space',55,101,41,['note-home']]]
      },
      subway:{
        marks:[[499,309,35,30],[410,128,34,94],[256,120,31,14]],
        lines:'M523 -11Q475 5 442 62l1 -11 M442 62l10 -5 M405 409Q457 389 482 337l-8 6 M482 337l2 10 M161 -10Q142 57 221 115l-4 -10 M221 115l-11 -2',
        labels:[['train','leave',78,-17,16,['leave']],['phone','a rider looks up',42,99,34,['note2-subway']],['mouth','she tells him to stop',7,-14,43,['note-subway']]]
      },
      party:{
        marks:[[121,246,38,100],[314,149,29,28],[338,164,55,87],[518,191,15,21]],
        lines:'M145 406Q118 380 122 345l-5 9 M122 345l6 9 M161 -9Q164 100 282 145l-8 -9 M282 145l-11 2 M445 -12Q385 -7 354 76l-2 -11 M354 76l8 -7 M490 406Q602 319 536 204l1 11 M536 204l10 6',
        labels:[['friend','offers company',7,99,32,['note-party']],['mouth','a call for help',11,-13,30,['note2-party']],['door','a way out',64,-16,24,['a-way','out']],['lamp','reveals the grip',55,98,35,['reveals','the-grip']]]
      },
      rain:{
        marks:[[247,112,98,62],[241,286,27,30],[364,188,20,153,0]],
        lines:'M199 301Q210 293 214 291l-9 -2 M214 291l-4 8 M389 16Q361 19 360 36l-4 -7 M360 36l7 -4',
        labels:[['cloud','distress',30,22,20,['distress']],['cross','rejects blame',10,71,23,['note-rain']],['bar','lets a friend in',66,-1,30,['note2-rain']]]
      }
    };
    const sketch=s=>{
      const study=annotations[s.key];
      return `<figure class="nm-blueprint">
        ${pic(file('pencil-'+s.key),'Early composition study for '+s.name)}
        <svg viewBox="0 0 600 412" preserveAspectRatio="none" aria-hidden="true">
          ${study.marks.map(([x,y,w,h,angle=-5])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${angle} ${x} ${y})"/>`).join('')}
          <path d="${study.lines}"/>
        </svg>
        ${study.labels.map(([id,note,x,y,w,words])=>`<span class="nm-hand nm-hand-${id}" style="left:${x}%;top:${y}%;width:${w}%" role="img" aria-label="${e(note)}">${words.map(word=>pic('assets/not-mine/'+(word.startsWith('note')?word:'ink-'+word)+'.png')).join('')}</span>`).join('')}
      </figure>`;
    };
    // The background stills have different poses from the cast sheets.
    // Trace the visible outer edges in the 1920 × 1080 scene coordinates.
    const outlines={
      'girl-color':'M1076 543C1056 466 1064 385 1097 345Q1135 302 1195 298C1243 293 1293 310 1320 345Q1350 373 1351 452Q1349 525 1347 545Q1313 565 1255 540L1244 544L1244 548Q1278 540 1275 575L1270 602L1276 663Q1286 665 1286 672Q1313 698 1299 702L1312 718Q1322 733 1333 770C1351 756 1370 777 1368 792Q1366 803 1326 816Q1303 824 1300 785L1277 738L1249 726L1252 784C1275 781 1283 809 1271 820Q1264 828 1225 825Q1203 824 1213 787L1208 746L1185 756Q1175 758 1174 749L1165 680L1167 601Q1145 538 1186 546L1186 542L1166 536Q1150 550 1076 543Z',
      playmate:'M1447 278Q1436 259 1445 262C1515 286 1577 283 1576 307Q1613 326 1621 402L1613 385Q1610 382 1610 421C1643 416 1638 480 1594 473Q1568 517 1520 527L1520 534C1555 535 1580 546 1579 566L1573 613L1570 612L1565 655L1565 691Q1579 720 1565 737L1551 771L1548 770L1536 790L1542 850Q1564 889 1531 894Q1482 912 1483 879Q1484 857 1507 857L1494 791L1498 748L1491 748L1450 770L1448 767L1435 773L1436 819Q1453 858 1426 863Q1374 878 1375 846Q1377 823 1400 825Q1384 747 1400 743L1451 700L1442 611L1439 622L1437 622L1416 671L1369 710C1363 719 1310 714 1326 698Q1337 688 1358 693L1394 658L1405 613L1401 613L1411 570Q1422 542 1467 536L1467 528Q1422 518 1390 489C1353 505 1338 456 1363 440C1341 350 1386 302 1436 286Q1448 284 1447 278Z',
      'older-woman':'M1059 448C1068 376 1106 349 1159 350C1225 315 1295 351 1321 428Q1328 451 1329 472C1298 469 1293 518 1337 525Q1348 566 1341 589L1328 610Q1335 590 1332 578Q1318 648 1211 613L1211 619L1220 617L1236 627C1264 626 1259 658 1256 705L1254 705L1252 724Q1251 734 1237 734L1238 746Q1265 819 1264 859L1246 860Q1250 900 1243 971L1240 971L1239 980Q1178 992 1174 980C1101 994 1108 965 1139 958L1136 857L1111 855Q1121 810 1140 753L1139 702L1120 778C1123 817 1091 827 1099 790L1116 691L1112 690Q1119 637 1138 629L1158 613L1165 617L1165 609L1148 622Q1098 637 1072 600Q1023 588 1026 534Q1028 493 1059 448ZM1185 860L1188 962L1196 960L1199 860Z',
      'subway-man':'M1327 417Q1331 373 1367 353C1390 336 1338 338 1352 325Q1358 320 1383 326Q1380 318 1398 320Q1405 313 1420 325L1423 317Q1393 307 1406 302Q1426 286 1472 314Q1555 330 1559 422L1558 471C1600 461 1592 531 1547 522Q1515 558 1477 568L1477 571Q1482 565 1485 578Q1533 585 1540 606L1556 643L1554 645Q1571 690 1564 699L1544 752Q1535 770 1513 777L1499 923L1504 923L1502 945L1497 945Q1513 974 1483 981Q1420 999 1411 984C1337 999 1324 967 1368 962L1398 948L1392 947L1393 924L1397 924L1391 776Q1374 766 1340 706Q1337 695 1348 648L1342 646L1362 602Q1368 590 1382 591L1413 578Q1415 567 1421 571L1421 568Q1376 559 1345 521C1303 540 1287 467 1335 473L1345 406ZM1385 668L1382 666L1369 703L1392 748L1397 713L1391 657ZM1513 655L1508 713L1513 748L1525 741L1537 690L1520 660L1515 662ZM1447 776L1435 925L1438 925L1435 948L1430 948L1434 964L1463 946L1459 945L1458 923L1461 923L1455 780Z',
      passerby:'M769 407Q755 382 785 369L794 369L794 363C752 344 797 302 817 326Q829 314 844 326C858 300 885 319 884 333Q904 333 918 354Q937 351 929 372Q948 379 940 402Q980 443 971 526C1004 517 1011 591 955 577Q923 615 878 625L878 642L898 642Q921 641 928 666L939 741Q943 783 902 760L902 772Q921 827 905 875L901 903Q904 935 898 974Q909 973 899 1009L891 1009L889 995Q881 1016 847 1008L846 1006L840 1006L837 993Q828 1017 797 1012Q785 1005 817 977L799 891L800 877L796 872Q780 833 801 768L804 683L762 747Q750 765 738 748L730 687Q706 645 745 652L748 678L754 704L783 653Q798 637 819 645L833 644L833 626Q788 618 754 578C716 594 698 531 738 526Q724 457 769 407ZM840 878L837 898L844 972Q851 971 849 992L873 977L862 879Z',
      'party-protagonist':'M1473 326Q1512 249 1609 272C1706 249 1740 370 1742 447L1746 448Q1758 481 1750 493C1738 519 1741 552 1760 564C1777 574 1774 621 1757 615C1740 608 1719 590 1727 620Q1734 643 1709 643L1709 651Q1701 684 1684 701Q1682 708 1672 717Q1706 823 1706 874L1634 874L1647 903L1639 907L1637 917L1629 916L1629 911Q1604 941 1596 923Q1580 923 1583 910L1607 890L1594 874L1518 874Q1518 802 1554 680L1552 646L1527 689Q1509 712 1497 723Q1485 729 1484 716Q1499 716 1489 702L1499 693L1507 668L1518 652L1518 624Q1505 636 1490 633L1486 514L1491 514L1494 503Q1536 478 1496 448Q1504 373 1473 326ZM1653 626L1658 678L1665 696L1669 692L1680 652Z',
      acquaintance:'M1234 430C1222 215 1521 211 1496 448Q1534 476 1494 503L1491 514L1486 514L1490 644L1479 643L1477 606L1475 643L1454 642L1448 605L1444 645L1473 687C1511 710 1482 743 1424 664L1403 608L1395 662L1400 681L1399 686L1414 729Q1417 741 1400 815L1389 825L1401 886Q1470 908 1364 916L1360 907L1355 908L1345 873L1331 886Q1359 953 1285 875L1289 865L1287 861L1331 810L1294 753Q1286 741 1291 728L1306 681L1311 679L1314 654L1310 632L1298 632L1289 649L1288 694C1299 741 1269 747 1269 705L1265 645L1268 628L1234 625Q1225 606 1243 505L1235 505L1237 484Q1199 452 1234 430Z',
      'rain-girl':'M730 625C708 406 1019 404 1007 621C1042 625 1039 672 1003 682Q1011 716 1002 724L968 724L971 703L963 723L936 730L937 722Q920 730 906 733L906 750L923 751Q936 748 946 762L974 812Q985 836 964 841L934 839Q972 921 936 934C950 956 898 967 878 955C840 967 819 949 834 935Q786 926 825 837L798 841Q770 843 780 813L807 762Q816 749 828 752L847 750L847 733Q823 728 805 718L806 727L766 729L764 707L764 729L738 729Q726 724 736 681C710 672 708 637 730 625Z',
      monster:'M288 195C328 99 431 88 479 132Q515 163 507 217L498 253L489 263C546 340 583 418 605 495C617 540 622 585 617 630C616 650 610 670 601 690Q587 706 562 692Q554 752 543 786L153 786L144 708Q108 732 82 700C48 652 44 603 40 555C42 495 50 435 86 375C120 315 173 255 288 195Z',
      umbrella:'M1385 268C1531 137 1825 173 1904 436Q1846 429 1822 456Q1793 413 1676 443L1664 424L1665 470C1704 477 1685 540 1648 525L1625 550Q1631 574 1643 591Q1653 611 1644 635Q1641 646 1653 655Q1660 660 1649 665Q1643 672 1651 679Q1633 673 1622 657L1627 700Q1628 717 1611 716L1584 699L1583 711Q1611 733 1614 810L1603 812L1598 868L1597 934Q1604 947 1598 961Q1539 973 1531 961Q1460 974 1476 950Q1483 942 1507 934L1500 866L1497 814L1484 813L1485 807Q1469 809 1470 761Q1458 683 1466 624L1464 622Q1465 600 1493 595L1517 589L1517 576Q1458 566 1427 527C1396 537 1370 484 1403 473Q1391 389 1448 335Q1434 330 1419 331Q1413 297 1385 268ZM1543 817L1540 867L1540 931L1543 947L1565 936L1559 869L1555 817Z'
    };
    const outline=(id,coords)=>{
      const box=coords.map((v,i)=>+(v*(i%2?10.8:19.2)).toFixed(2)).join(' ');
      return `<svg aria-hidden="true" class="nm-contour" viewBox="${box}" preserveAspectRatio="none"><path fill-rule="evenodd" d="${outlines[id]}"/></svg>`;
    };
    // The cutout and its outline share the source PNG's coordinates.
    const motherArt = () => `${castPic('mother')}
      <svg class="nm-contour" aria-hidden="true" viewBox="0 0 933 1847" preserveAspectRatio="none">
        <path d="M145 271C171 135 310 -21 499 40C670 -24 863 133 830 438C938 419 931 580 846 594C824 598 803 590 789 578Q712 702 567 730L568 759L632 772C691 767 722 803 717 856L710 969L701 965Q685 1088 672 1125L662 1197Q673 1241 661 1453Q673 1515 627 1656Q646 1688 633 1690Q634 1736 668 1741C830 1754 780 1852 558 1799Q531 1835 392 1810L343 1795Q326 1787 338 1694Q328 1586 335 1452Q317 1209 346 1173L341 1150Q322 1137 323 1114Q308 1065 299 967L290 973L270 851C265 808 297 761 361 771L423 758L424 730Q277 694 203 583Q142 624 87 539Q32 510 43 469Q66 486 86 488Q92 453 130 440Q51 415 41 397C-6 304 54 164 145 271ZM478 1381L518 1381L526 1454Q520 1596 529 1695L535 1695L533 1750L468 1741Q443 1739 436 1691Q461 1685 436 1655Q472 1518 473 1453Z" fill-rule="evenodd"/>
      </svg>`;
    const scenePanel = s => {
      const pieces=propsByScene[s.key];
      const group='inspect-'+s.key;
      const people=s.cast.map(([id,label,visual,intent],i)=>[id,label,hitAreas[s.key][i],visual,intent]);
      const choices=[...people,...pieces];
      const figureFor=i=>i<3?castPic(choices[i][0]):piece(choices[i][0]);
      const control=(i,visual=false)=>{
        const [id,label,area]=choices[i];
        const person=i<3;
        const prefix=person?'Character':'Prop';
        const data=`data-item="${i}" aria-controls="nm-${group}-${i}" aria-pressed="${i===0}"`;
        if(!visual)return `<button type="button" ${data}>${figureFor(i)}<span>${label}</span></button>`;
        if(!area)return '';
        const [x,y,w,h]=area;
        const art=id==='mother'?motherArt():person?outline(id,area):figureFor(i);
        return `<button type="button" class="nm-hit nm-hit-${id}" ${data}${id==='mother'?' id="nm-doorway-mother"':''} aria-label="${prefix}, ${label}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">${art}</button>`;
      };
      const profile=([id,label,area,visual,intent],i)=>`
        <div class="nm-model-art">${figureFor(i)}</div>
        <div class="nm-profile">
          <h4>${label}</h4>
          <span class="nm-kind">${i<3?'Character':'Prop'}</span>
          <p>${visual}</p>${intent?`<p>${intent}</p>`:''}
        </div>`;
      return `<div class="nm-scene nm-view-${s.key}" data-inspector>
        <div class="nm-question">
          <h3>${s.ask}</h3><p>${s.context} ${s.story}</p>
        </div>
        <div class="nm-inspection">
          <div class="nm-picture">
            <div class="nm-frame" role="group" aria-label="${s.name} opening scene">
              ${pic(file('ready-'+s.key),scenesAlt[s.key])}
              ${choices.map((_,i)=>control(i,true)).join('')}
            </div>
            <p class="nm-guide"><span>Hover over a character or prop to preview it. Click to keep its design notes open.</span><span>Tap a character or prop to see its design.</span>${s.key==='home'?'<button class="nm-toggle-door" type="button" aria-expanded="true" aria-controls="nm-doorway-mother">Close the door</button>':''}</p>
          </div>
          <div class="nm-reading">
            ${panels(group,choices,profile)}
          </div>
        </div>
        <div class="nm-notebook">
          <div class="nm-keys">
            <h4>Characters</h4>
            <div role="group" class="nm-pick" aria-label="${s.name} characters">${people.map((_,i)=>control(i)).join('')}</div>
            <h4>Props</h4>
            <div role="group" class="nm-pick nm-items" aria-label="${s.name} props">${pieces.map((_,i)=>control(i+3)).join('')}</div>
          </div>
          ${sketch(s)}
        </div>
        ${s.key==='rain'?`<div class="nm-reverse">
          ${part('Two sides of one prop','I drew the cross and the bandage on opposite sides of one piece. Sliding it away from the young woman rejects blame. Flipping it over and bringing it back to her turns that gesture into one of care.')}
          <div class="nm-prop">
            ${photo('prop-study','Designing the two sides','Handwritten study of the cross and two strips of gauze.')}
            ${photo('lift','Lifting the 39 mm cross','A hand lifts the red cross.')}
            ${photo('flip','Unfolding the 43 mm bandage','The paper piece unfolds into a bandage.')}
          </div>
        </div>`:''}
      </div>`;
    };
    const design = chapter('nm-scenes',`
      ${part('Character design','My sketch set the cast’s <strong>chibi style</strong>. The figures are <strong>2½ heads tall</strong>, with large heads, simple bodies, and oversized eyes for clear expressions. I refined the silhouettes in grayscale and set <strong>joint pivots</strong> for animation before adding color and detail.')}
      <div class="nm-draw">
        <figure>${pic('assets/not-mine/study-drawing.png','Pencil study of the girl with notes about her proportions, eyes and hands.')}<figcaption>Early concept sketches</figcaption></figure>
        <figure class="nm-joint-art"><div class="nm-pose-study">
<svg xmlns="http://www.w3.org/2000/svg" class="nm-pose-study-stage" viewBox="697 248 830 677" role="group" aria-label="Grayscale joint studies in front and profile views">
  <g stroke="#231815" stroke-width="2" stroke-linejoin="round" pointer-events="none" aria-hidden="true">
  <path fill="#515050" d="M913.5 599.04 C913.5 616.07 899.7 629.87 882.68 629.87 C865.65 629.87 851.85 616.07 851.85 599.04 C851.85 582.02 865.65 568.22 882.68 568.22 C899.7 568.22 913.5 582.02 913.5 599.04 Z"/><path fill="#515050" d="M969.99 595.93 C969.99 612.95 956.19 626.75 939.17 626.75 C922.14 626.75 908.34 612.95 908.34 595.93 C908.34 578.9 922.14 565.1 939.17 565.1 C956.19 565.1 969.99 578.9 969.99 595.93 Z"/><g data-bone="f3"><path fill="#515050" d="M962.77 574.54 C962.77 574.54 1010.09 591.66 1028.84 602.8 L1020.25 622.89 C1020.25 622.89 969.27 612.93 965.34 609.35 C961.42 605.77 962.77 574.54 962.77 574.54 Z"/><g data-bone="f4"><path fill="#ffffff" d="M1063.86 616.61 C1063.86 616.61 1064.32 592.33 1074.79 586.52 C1085.25 580.72 1086.34 600.49 1086.34 600.49 C1086.34 600.49 1085.57 621.53 1076.16 628.9 C1066.76 636.26 1063.86 616.61 1063.86 616.61 Z"/><path fill="#515050" d="M1021.36 599.04 C1021.36 599.04 1067.7 609.4 1072.95 614.08 C1074.4 615.38 1070.07 631.36 1070.07 631.36 C1070.07 631.36 1026.58 626.03 1020.93 623.61 C1015.28 621.19 1021.36 599.04 1021.36 599.04 Z"/></g><path fill="#515050" d="M1033.32 611.39 C1033.32 618.21 1027.79 623.73 1020.98 623.73 C1014.16 623.73 1008.63 618.21 1008.63 611.39 C1008.63 604.57 1014.16 599.04 1020.98 599.04 C1027.79 599.04 1033.32 604.57 1033.32 611.39 Z"/></g><path fill="#515050" d="M882.68 559.87 C882.68 559.87 859.12 574.24 860.51 637.3 C861.9 700.36 860.46 689.2 860.46 689.2 L971.51 689.96 C971.51 689.96 963.94 599.84 953.67 580.93 C942.12 559.66 944.74 564.6 944.74 564.6 C944.74 564.6 924.6 539.91 882.68 559.87 Z"/><path fill="#777575" d="M859.99 689.96 L971.69 689.96 C971.69 689.96 975.71 723.09 952.82 742.96 C929.93 762.84 897.41 752 897.41 752 C897.41 752 863.53 751.39 859.99 689.96 Z"/><path fill="#777575" d="M971.95 719.58 C971.95 735.04 959.42 747.57 943.96 747.57 C928.51 747.57 915.98 735.04 915.98 719.58 C915.98 704.12 928.51 691.59 943.96 691.59 C959.42 691.59 971.95 704.12 971.95 719.58 Z"/><path fill="#777575" d="M917.37 719.58 C917.37 735.04 904.84 747.57 889.39 747.57 C873.93 747.57 861.4 735.04 861.4 719.58 C861.4 704.12 873.93 691.59 889.39 691.59 C904.84 691.59 917.37 704.12 917.37 719.58 Z"/><g data-bone="f5"><g data-bone="f6"><path fill="#777575" d="M867.71 784.82 L908.38 780.68 C908.38 780.68 909.05 821.54 900.81 843.36 L869.99 838.23 C869.99 838.23 864.72 819.22 867.71 784.82 Z"/><path fill="#373838" d="M870.68 835.18 C870.68 835.18 862.57 855.56 870.68 867.56 C878.79 879.56 920.43 876.76 925.8 870.76 C931.17 864.76 934.03 853.56 925.8 837.97 C925.8 837.97 912.44 826.78 899.01 837.17 C885.59 847.57 870.68 835.18 870.68 835.18 Z"/></g><path fill="#777575" d="M913.5 710.17 C913.5 710.17 916.86 727.14 906.17 775.95 C906.17 775.95 904.3 781.8 896.79 787.71 C889.27 793.61 868.71 769.85 868.71 769.85 C868.71 769.85 858.39 721.93 865.46 716.44 C865.46 716.44 891.95 710.99 913.5 710.17 Z"/><path fill="#777575" d="M908.34 778.19 C908.34 789.65 899.05 798.93 887.59 798.93 C876.13 798.93 866.85 789.65 866.85 778.19 C866.85 766.73 876.13 757.44 887.59 757.44 C899.05 757.44 908.34 766.73 908.34 778.19 Z"/></g><g data-bone="f7"><g data-bone="f8"><path fill="#777575" d="M926.57 785.82 L967.24 781.68 C967.24 781.68 967.9 822.54 959.67 844.36 L928.85 839.23 C928.85 839.23 923.57 820.22 926.57 785.82 Z"/><path fill="#373838" d="M928.65 835.18 C928.65 835.18 920.54 855.56 928.65 867.56 C936.76 879.56 978.41 876.76 983.77 870.76 C989.14 864.76 992 853.56 983.77 837.97 C983.77 837.97 970.41 826.78 956.99 837.17 C943.56 847.57 928.65 835.18 928.65 835.18 Z"/></g><path fill="#777575" d="M971.46 711.78 C971.46 711.78 974.82 728.75 964.13 777.55 C964.13 777.55 962.26 783.4 954.75 789.31 C947.23 795.21 926.67 771.45 926.67 771.45 C926.67 771.45 916.35 723.53 923.41 718.05 C923.41 718.05 949.91 712.59 971.46 711.78 Z"/><path fill="#777575" d="M967.2 778.19 C967.2 789.65 957.91 798.93 946.45 798.93 C934.99 798.93 925.71 789.65 925.71 778.19 C925.71 766.73 934.99 757.44 946.45 757.44 C957.91 757.44 967.2 766.73 967.2 778.19 Z"/></g><g data-bone="f1"><path fill="#515050" d="M851.88 593.99 C851.88 593.99 832.44 640.4 827.94 661.74 L848.54 669.04 C848.54 669.04 875.73 624.77 875.76 619.46 C875.78 614.15 851.88 593.99 851.88 593.99 Z"/><g data-bone="f2"><path fill="#ffffff" d="M833.5 720.89 C833.5 720.89 840.91 744.02 832.89 752.9 C824.86 761.77 817.44 743.42 817.44 743.42 C817.44 743.42 811.37 723.25 817.89 713.25 C824.41 703.24 833.5 720.89 833.5 720.89 Z"/><path fill="#515050" d="M826.54 661.59 C826.54 661.59 814.19 707.44 815.9 714.26 C816.37 716.15 832.54 719.74 832.54 719.74 C832.54 719.74 848.01 678.75 848.5 672.62 C848.98 666.49 826.54 661.59 826.54 661.59 Z"/></g><path fill="#515050" d="M850.44 666.61 C850.44 673.43 844.91 678.96 838.09 678.96 C831.27 678.96 825.75 673.43 825.75 666.61 C825.75 659.8 831.27 654.27 838.09 654.27 C844.91 654.27 850.44 659.8 850.44 666.61 Z"/></g><path fill="#ffffff" d="M1023.94 454.92 C1023.94 511.44 972.9 557.26 909.94 557.26 C846.98 557.26 795.94 511.44 795.94 454.92 C795.94 398.4 846.98 352.59 909.94 352.59 C915.67 352.59 936.65 351.81 959.99 362.95 C992.04 378.24 1023.94 413.3 1023.94 454.92 Z"/><path fill="#ffffff" d="M1008.75 458.85 C1008.75 480.84 990.01 498.67 966.9 498.67 C943.78 498.67 925.05 480.84 925.05 458.85 C925.05 436.85 943.78 419.03 966.9 419.03 C990.01 419.03 1008.75 436.85 1008.75 458.85 Z"/><path fill="#ffffff" d="M894.9 458.85 C894.9 480.84 876.16 498.67 853.05 498.67 C829.94 498.67 811.2 480.84 811.2 458.85 C811.2 436.85 829.94 419.03 853.05 419.03 C876.16 419.03 894.9 436.85 894.9 458.85 Z"/><path fill="#343535" d="M1007.46 460.61 C1007.46 479.79 992.67 495.34 974.43 495.34 C956.19 495.34 941.4 479.79 941.4 460.61 C941.4 441.43 956.19 425.88 974.43 425.88 C992.67 425.88 1007.46 441.43 1007.46 460.61 Z"/><path fill="#343535" d="M894.9 460.61 C894.9 479.79 880.11 495.34 861.87 495.34 C843.63 495.34 828.84 479.79 828.84 460.61 C828.84 441.43 843.63 425.88 861.87 425.88 C880.11 425.88 894.9 441.43 894.9 460.61 Z"/><path fill="#d5d5d5" d="M774.96 556.98 C774.96 556.98 827.16 573.39 840.18 559.88 C840.18 559.88 844.28 538.64 832.67 529.7 C802.6 506.56 800.74 450.69 800.74 450.69 L928.51 315.59 C928.51 315.59 859.69 289.76 797.79 353.07 C778.27 373.04 766.37 425.07 763.49 459.36 C759.14 511.05 774.96 556.98 774.96 556.98 Z"/><path fill="#d5d5d5" d="M966.9 366.56 C966.9 366.56 945.52 406.78 909.94 419.03 C909.94 419.03 925.89 398.84 923.58 388.36 C923.58 388.36 845.41 443.25 803.49 446.25 C803.49 446.25 791.96 509.13 811.2 534.58 C811.2 534.58 731.99 446.16 817.2 352.58 C892.05 270.37 998 326.03 1014.88 356.32 C1014.88 356.32 1037.97 369.45 1046.86 437.06 C1053.12 484.69 1051.15 472.62 1045.96 552.53 C1045.96 552.53 1035.2 574.24 992.68 562.47 C992.68 562.47 984.9 558.79 978.14 552.53 C957.89 533.79 993.4 565.43 1008.75 479.25 C1019.19 420.63 1019.02 471.14 966.9 366.56 Z"/><path fill="#ffffff" d="M931.96 530.59 C931.96 535.35 924.31 539.21 914.86 539.21 C905.42 539.21 897.76 535.35 897.76 530.59 C897.76 525.83 905.42 521.98 914.86 521.98 C924.31 521.98 931.96 525.83 931.96 530.59 Z"/>
  <path fill="#515050" d="M1369.61 585.46 C1369.61 602.48 1355.81 616.29 1338.78 616.29 C1321.75 616.29 1307.95 602.48 1307.95 585.46 C1307.95 568.43 1321.75 554.63 1338.78 554.63 C1355.81 554.63 1369.61 568.43 1369.61 585.46 Z"/><g data-bone="s1"><path fill="#515050" d="M1334.62 562.62 C1334.62 562.62 1285.8 578.54 1266.58 589.01 L1276.08 608.3 C1276.08 608.3 1328.93 599.25 1332.91 595.87 C1336.9 592.49 1334.62 562.62 1334.62 562.62 Z"/><path fill="#ffffff" d="M1235.49 630.39 C1235.49 630.39 1220.5 649.49 1208.64 647.82 C1196.79 646.15 1207.84 629.72 1207.84 629.72 C1207.84 629.72 1221.13 613.38 1233.07 613.17 C1245.01 612.96 1235.49 630.39 1235.49 630.39 Z"/><path fill="#515050" d="M1272.07 584.91 C1272.07 584.91 1231.11 608.93 1227.54 614.98 C1226.55 616.66 1235.56 630.56 1235.56 630.56 C1235.56 630.56 1275.34 612.2 1279.98 608.17 C1284.63 604.14 1272.07 584.91 1272.07 584.91 Z"/><path fill="#515050" d="M1288.95 599.04 C1288.95 605.86 1283.43 611.39 1276.61 611.39 C1269.79 611.39 1264.27 605.86 1264.27 599.04 C1264.27 592.23 1269.79 586.7 1276.61 586.7 C1283.43 586.7 1288.95 592.23 1288.95 599.04 Z"/></g><path fill="#515050" d="M1340.92 559.68 C1340.92 559.68 1316.86 573.21 1316.02 636.28 C1315.17 699.35 1314.13 688.14 1314.13 688.14 L1425.09 692.84 C1425.09 692.84 1420.71 602.5 1411.12 583.25 C1400.33 561.58 1402.78 566.61 1402.78 566.61 C1402.78 566.61 1383.52 541.22 1340.92 559.68 Z"/><path fill="#515050" d="M1402.06 585.46 C1402.06 602.48 1388.25 616.29 1371.23 616.29 C1354.2 616.29 1340.4 602.48 1340.4 585.46 C1340.4 568.43 1354.2 554.63 1371.23 554.63 C1388.25 554.63 1402.06 568.43 1402.06 585.46 Z"/><path fill="#777575" d="M1314.66 683.39 L1426.18 689.73 C1426.18 689.73 1428.3 723.03 1404.33 741.58 C1380.35 760.12 1348.49 747.45 1348.49 747.45 C1348.49 747.45 1314.71 744.92 1314.66 683.39 Z"/><path fill="#777575" d="M1315.77 729.06 C1315.77 744.52 1328.3 757.05 1343.76 757.05 C1359.22 757.05 1371.74 744.52 1371.74 729.06 C1371.74 713.61 1359.22 701.08 1343.76 701.08 C1328.3 701.08 1315.77 713.61 1315.77 729.06 Z"/><path fill="#777575" d="M1361.43 723.69 C1361.43 739.15 1373.96 751.68 1389.41 751.68 C1404.87 751.68 1417.4 739.15 1417.4 723.69 C1417.4 708.23 1404.87 695.7 1389.41 695.7 C1373.96 695.7 1361.43 708.23 1361.43 723.69 Z"/><g data-bone="s4"><path fill="#777575" d="M1413.99 794.35 L1373.32 790.21 C1373.32 790.21 1372.66 831.07 1380.89 852.89 L1411.71 847.76 C1411.71 847.76 1416.99 828.76 1413.99 794.35 Z"/><path fill="#373838" d="M1411.02 844.71 C1411.02 844.71 1419.14 865.1 1411.02 877.09 C1402.91 889.09 1361.27 886.29 1355.9 880.29 C1350.53 874.29 1347.67 863.1 1355.9 847.5 C1355.9 847.5 1369.26 836.31 1382.69 846.71 C1396.12 857.1 1411.02 844.71 1411.02 844.71 Z"/><path fill="#777575" d="M1368.2 719.71 C1368.2 719.71 1364.84 736.68 1375.54 785.49 C1375.54 785.49 1377.4 791.34 1384.92 797.24 C1392.43 803.14 1412.99 779.38 1412.99 779.38 C1412.99 779.38 1423.32 731.46 1416.25 725.98 C1416.25 725.98 1389.75 720.52 1368.2 719.71 Z"/><path fill="#777575" d="M1373.37 787.72 C1373.37 799.18 1382.65 808.47 1394.11 808.47 C1405.57 808.47 1414.86 799.18 1414.86 787.72 C1414.86 776.27 1405.57 766.98 1394.11 766.98 C1382.65 766.98 1373.37 776.27 1373.37 787.72 Z"/></g><g data-bone="s5"><g data-bone="s6"><path fill="#777575" d="M1361.15 795.3 L1320.48 791.16 C1320.48 791.16 1319.82 832.02 1328.05 853.84 L1358.87 848.71 C1358.87 848.71 1364.15 829.7 1361.15 795.3 Z"/><path fill="#373838" d="M1359.07 844.66 C1359.07 844.66 1367.18 865.04 1359.07 877.04 C1350.96 889.04 1309.32 886.24 1303.95 880.24 C1298.58 874.24 1295.72 863.04 1303.95 847.45 C1303.95 847.45 1317.31 836.26 1330.74 846.65 C1344.17 857.05 1359.07 844.66 1359.07 844.66 Z"/></g><path fill="#777575" d="M1316.26 721.26 C1316.26 721.26 1312.9 738.23 1323.6 787.03 C1323.6 787.03 1325.46 792.88 1332.98 798.79 C1340.49 804.69 1361.05 780.93 1361.05 780.93 C1361.05 780.93 1371.38 733.01 1364.31 727.53 C1364.31 727.53 1337.82 722.07 1316.26 721.26 Z"/><path fill="#777575" d="M1320.53 787.67 C1320.53 799.13 1329.81 808.41 1341.27 808.41 C1352.73 808.41 1362.02 799.13 1362.02 787.67 C1362.02 776.21 1352.73 766.92 1341.27 766.92 C1329.81 766.92 1320.53 776.21 1320.53 787.67 Z"/></g><g data-bone="s2"><path fill="#515050" d="M1376.7 606.32 C1376.7 606.32 1335.51 635.23 1315.63 644.19 L1304.1 625.62 C1304.1 625.62 1341.53 589.6 1346.72 588.44 C1351.9 587.28 1376.7 606.32 1376.7 606.32 Z"/><g data-bone="s3"><path fill="#515050" d="M1310.21 645.59 C1310.21 645.59 1263.15 651.91 1256.61 649.33 C1254.8 648.62 1253.33 632.13 1253.33 632.13 C1253.33 632.13 1295.97 622.08 1302.12 622.39 C1308.26 622.71 1310.21 645.59 1310.21 645.59 Z"/><path fill="#ffffff" d="M1232.36 626.64 C1232.36 626.64 1256.63 627.37 1262.36 637.78 C1268.09 648.19 1248.32 649.03 1248.32 649.03 C1248.32 649.03 1227.29 648.03 1220 638.66 C1212.71 629.28 1232.36 626.64 1232.36 626.64 Z"/></g><path fill="#515050" d="M1320.3 633.96 C1320.3 640.78 1314.77 646.3 1307.95 646.3 C1301.13 646.3 1295.61 640.78 1295.61 633.96 C1295.61 627.14 1301.13 621.61 1307.95 621.61 C1314.77 621.61 1320.3 627.14 1320.3 633.96 Z"/></g><path fill="#d5d5d5" d="M1252.77 469.76 C1252.77 469.76 1238.4 452.01 1241.27 418.24 C1244.13 384.46 1270.28 355.86 1270.28 355.86 L1313.79 355.86 L1327.76 374.04 L1252.77 469.76 Z"/><path fill="#ffffff" d="M1255.17 430.73 C1255.17 430.73 1249.27 465.67 1255.95 485.03 C1255.95 485.03 1247.36 513.77 1263.86 534.55 C1288.15 559.81 1320.96 560.99 1345.65 556.15 C1371.08 551.18 1389.41 528.44 1389.41 528.44 L1386.38 433.27 L1337.84 374.04 C1320.81 377.39 1303.77 380.74 1286.74 384.09 C1282.15 386.7 1275.81 391.05 1269.84 397.97 C1261.05 408.15 1256.66 424.8 1255.17 430.73 Z"/><path fill="#ffffff" d="M1346.98 454.92 C1346.98 476.91 1328.24 494.74 1305.13 494.74 C1282.01 494.74 1263.28 476.91 1263.28 454.92 C1263.28 432.92 1282.01 415.1 1305.13 415.1 C1328.24 415.1 1346.98 432.92 1346.98 454.92 Z"/><path fill="#343535" d="M1329.33 458.85 C1329.33 478.03 1314.55 493.57 1296.3 493.57 C1278.06 493.57 1263.28 478.03 1263.28 458.85 C1263.28 439.67 1278.06 424.12 1296.3 424.12 C1314.55 424.12 1329.33 439.67 1329.33 458.85 Z"/><path fill="#d5d5d5" d="M1273.2 368.6 C1273.2 368.6 1278.71 396.22 1376.41 457.4 C1376.41 457.4 1364.49 553.43 1340.36 575.47 C1340.36 575.47 1431.46 605.05 1471.8 574.54 C1471.8 574.54 1494.9 553.52 1492.66 436.95 C1490.04 299.97 1365.11 313.19 1365.11 313.19 C1365.11 313.19 1287.42 314.14 1269.28 349.22 C1269.28 349.22 1271.09 363.14 1273.2 368.6 Z"/><path fill="#ffffff" d="M1256.88 521.92 L1276.76 518.3 C1276.76 518.3 1288.03 538.79 1276.76 545.34"/>
  </g>
  <g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Front view, right shoulder" aria-valuemin="-30" aria-valuemax="57" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="f1" data-pivot="882.68 599.04 34" transform="translate(838.09 666.61)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="12.5" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Front view, right elbow" aria-valuemin="-97" aria-valuemax="16" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="f2" data-pivot="838.09 666.61 -54" transform="translate(824 718)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="10" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Front view, left shoulder" aria-valuemin="-5" aria-valuemax="47" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="f3" data-pivot="939.17 595.93 31" transform="translate(1020.98 611.39)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="12.5" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Front view, left elbow" aria-valuemin="-51" aria-valuemax="41" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="f4" data-pivot="1020.98 611.39 -46" transform="translate(1070 621)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="10" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Front view, right hip" aria-valuemin="-6" aria-valuemax="28" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="f5" data-pivot="889.39 719.58 20" transform="translate(887.59 778.19)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="12.5" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Front view, right knee" aria-valuemin="-13" aria-valuemax="23" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="f6" data-pivot="887.59 778.19 16" transform="translate(887 836)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="10" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Front view, left hip" aria-valuemin="-28" aria-valuemax="6" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="f7" data-pivot="943.96 719.58 -20" transform="translate(946.45 778.19)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="12.5" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Front view, left knee" aria-valuemin="-23" aria-valuemax="13" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="f8" data-pivot="946.45 778.19 -16" transform="translate(945 836)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="10" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Profile, far shoulder" aria-valuemin="-59" aria-valuemax="14" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="s1" data-pivot="1338.78 585.46 -32" transform="translate(1276.61 599.04)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="12.5" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Profile, near shoulder" aria-valuemin="-26" aria-valuemax="22" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="s2" data-pivot="1371.23 585.46 -23" transform="translate(1307.95 633.96)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="12.5" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Profile, near elbow" aria-valuemin="-24" aria-valuemax="24" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="s3" data-pivot="1307.95 633.96 22" transform="translate(1256 640)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="10" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Profile, far hip" aria-valuemin="-31" aria-valuemax="5" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="s4" data-pivot="1389.41 723.69 -21" transform="translate(1394.11 787.72)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="12.5" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Profile, near hip" aria-valuemin="-8" aria-valuemax="64" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="s5" data-pivot="1343.76 729.06 42" transform="translate(1341.27 787.67)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="12.5" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
<g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="Profile, near knee" aria-valuemin="-64" aria-valuemax="5" aria-valuenow="0" aria-valuetext="0 degrees" data-joint="s6" data-pivot="1341.27 787.67 -36" transform="translate(1340 847)">
    <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
    <circle class="nm-pose-study-pin" r="10" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
  </g>
</svg>
<div class="nm-pose-study-tools"><span>Drag the red dots to pose her.</span></div>
</div><figcaption>Grayscale studies</figcaption></figure>
        <figure>${pic('assets/not-mine/study-poses.png','Two views of the girl in her coral dress.')}<figcaption>Final design</figcaption></figure>
      </div>
      <div class="nm-faces">
        <h3>Five expressions</h3>
        <p>I designed five core expressions for each character. I varied the angle of the <strong>eyebrows</strong> and the shape of the <strong>mouth</strong> to convey each emotion.</p>
        <div class="nm-expressions">${['Neutral','Surprised','Displeased','Sad','Happy'].map(t=>`<figure>${pic('assets/not-mine/girl-'+t.toLowerCase()+'.svg','The girl’s '+t.toLowerCase()+' expression.')}<figcaption>${t}</figcaption></figure>`).join('')}</div>
      </div>
      <div class="nm-premise">
        <h3>Scene design</h3>
        <p>The first three stories explore <strong>sexual harassment</strong> at home, on the subway and at a party. The fourth takes place in a young woman’s mind as she works through <strong>self-blame</strong>.</p>
        <p>By varying the characters’ <strong>ages, body types, clothing and relationships</strong>, I wanted to challenge assumptions about who might experience harassment and who might cause harm.</p>
      </div>
      <div id="nm-props">
        ${controls('board','Scenes',scenes.map((s,i)=>`<span class="nm-bust" aria-hidden="true">${castPic(s.cast[0][0])}</span><span class="nm-board-name"><span aria-hidden="true">0${i+1}</span>${s.name}<svg aria-hidden="true" viewBox="0 0 230 66" preserveAspectRatio="none"><path d="M190 11C148 0 21 2 6 31S91 65 160 60C245 55 247 14 164 6C116 1 66 7 45 14"/></svg></span>`))}
        ${panels('board',scenes,scenePanel)}
      </div>
    `);
    const animation = chapter('not-mine-animation',`
      ${part('Animating a refusal','On the subway, the passenger draws her hand to her chest before raising her palm. I anchored each joint in After Effects and linked the arm layers to a <strong>shoulder null</strong>, an invisible control that moves the whole arm.')}
      <p>Between frames 137 and 150, I rotated the hand by <strong>71° at the wrist</strong> and the forearm by just <strong>4°</strong> relative to that control. The turn of the palm makes her refusal clear.</p>
      <div class="nm-motion" data-motion>
        ${photo('rig','After Effects rig','The original controls and anchor points over the passenger’s body in After Effects.')}
        <figure class="nm-puppet">
          <div class="nm-passenger"><svg viewBox="990 310 450 700" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="The older passenger lifting her arm. Drag the joint handles or use the arrow keys to change each rotation."><g aria-hidden="true" pointer-events="none"><g transform="translate(906 216)"><path fill="#828286" d="M161.67 252.84 L406.67 256.77 L303.36 156.41 L191.19 165.27 L161.67 252.84 Z"/><path fill="none" stroke="#716f70" d="M161.67 252.84 L406.67 256.77 L303.36 156.41 L191.19 165.27 L161.67 252.84 Z"/><path fill="#828286" d="M143.47 348.37 C143.47 348.37 153.92 400.69 191.46 408.37 C241.06 418.52 243.07 396.36 243.07 396.36 C243.07 396.36 267.19 409.34 266.47 400.69 C265.75 392.04 237.31 371.14 237.31 371.14 L200.2 303.18 L137.72 292.25 L143.47 348.37 Z"/><path fill="none" stroke="#716f70" d="M143.47 348.37 C143.47 348.37 153.92 400.69 191.46 408.37 C241.06 418.52 243.07 396.36 243.07 396.36 C243.07 396.36 267.19 409.34 266.47 400.69 C265.75 392.04 237.31 371.14 237.31 371.14 L200.2 303.18 L137.72 292.25 L143.47 348.37 Z"/><path fill="#828286" stroke="#716f70" d="M299.28 395.7 C299.28 395.7 351.12 422.55 386.29 404.03 C421.47 385.52 416.84 354.97 416.84 354.97 C416.84 354.97 423.32 387.37 412.21 395.7 C412.21 395.7 433.12 385.35 431.65 348.49 C431.65 348.49 428.19 301.26 420.8 297.1"/></g><g transform="translate(906 216)"><path fill="none" stroke="#8c6a5d" d="M237.7 649.17 L240.19 673.81"/><path fill="none" stroke="#8c6a5d" d="M276.68 649.27 L274.61 675.94"/><path fill="#2d2b29" d="M238.36 673.79 C238.36 673.79 265.35 670.34 276.14 674.93 L274.37 734.37 C274.32 736.2 274.84 737.99 275.87 739.51 C277.56 742.01 279.45 748.11 275.34 762.06 C275.34 762.06 222.42 774.05 213.45 763.13 C204.48 752.2 241.86 740.36 244.27 738.65 C246.67 736.93 238.36 673.79 238.36 673.79"/><path fill="none" stroke="#060101" d="M238.36 673.79 C238.36 673.79 265.35 670.34 276.14 674.93 L274.37 734.37 C274.32 736.2 274.84 737.99 275.87 739.51 C277.56 742.01 279.45 748.11 275.34 762.06 C275.34 762.06 222.42 774.05 213.45 763.13 C204.48 752.2 241.86 740.36 244.27 738.65 C246.67 736.93 238.36 673.79 238.36 673.79 Z"/><path fill="#424046" d="M277.99 652.86 C277.99 666.36 267.55 677.29 254.68 677.29 C241.8 677.29 231.37 666.36 231.37 652.86 C231.37 639.37 241.8 628.43 254.68 628.43 C267.55 628.43 277.99 639.37 277.99 652.86"/><path fill="none" stroke="#07060b" d="M277.99 652.86 C277.99 666.36 267.55 677.29 254.68 677.29 C241.8 677.29 231.37 666.36 231.37 652.86 C231.37 639.37 241.8 628.43 254.68 628.43 C267.55 628.43 277.99 639.37 277.99 652.86 Z"/><path fill="#424046" d="M231.92 652.08 C231.92 652.08 231.72 722.75 233.46 728.56 C235.21 734.38 236.13 742.57 236.13 742.57 C236.13 742.57 276.89 752.39 279.04 751.96 C281.18 751.53 282.9 750.86 282.9 750.86 C282.9 750.86 288.72 707.93 277.77 648.88"/><path fill="#424046" stroke="#07060b" d="M231.4 652.98 C231.4 652.98 230.7 732.18 235.3 736.58 C235.3 736.58 234.16 741.72 236.13 742.57 C238.11 743.42 276.59 751.78 279.04 751.96 C281.48 752.14 282.9 750.86 282.9 750.86 C282.9 750.86 285.64 678.77 278.54 652.98"/><path fill="#f2d7cd" d="M280.24 596.7 C280.24 596.7 278.15 650.78 276.05 652.91 L233.6 653.76 C233.6 653.76 228.36 600.53 228.36 597.97 C228.36 595.42 280.24 596.7 280.24 596.7"/><path fill="#424046" d="M226.24 581.65 C226.24 597.11 238.77 609.64 254.22 609.64 C269.68 609.64 282.21 597.11 282.21 581.65 C282.21 566.2 269.68 553.67 254.22 553.67 C238.77 553.67 226.24 566.2 226.24 581.65"/><path fill="none" stroke="#07060b" d="M226.24 581.65 C226.24 597.11 238.77 609.64 254.22 609.64 C269.68 609.64 282.21 597.11 282.21 581.65 C282.21 566.2 269.68 553.67 254.22 553.67 C238.77 553.67 226.24 566.2 226.24 581.65 Z"/><path fill="#424046" d="M277.43 654.26 L231.74 653.95 C231.74 653.95 226.04 593.62 226.88 583.57 L282.19 584.41 C282.19 584.41 282.23 648.11 277.43 654.26"/><path fill="#424046" stroke="#07060b" d="M226.24 581.65 C226.24 581.65 230.28 651.06 231.74 653.96"/><path fill="#424046" stroke="#07060b" d="M282.19 584.41 C282.19 584.41 281.56 652.01 277.43 654.26"/><path fill="#424046" d="M340.29 656.63 C340.29 670.13 329.86 681.06 316.98 681.06 C304.11 681.06 293.67 670.13 293.67 656.63 C293.67 643.14 304.11 632.2 316.98 632.2 C329.86 632.2 340.29 643.14 340.29 656.63"/><path fill="none" stroke="#07060b" d="M340.29 656.63 C340.29 670.13 329.86 681.06 316.98 681.06 C304.11 681.06 293.67 670.13 293.67 656.63 C293.67 643.14 304.11 632.2 316.98 632.2 C329.86 632.2 340.29 643.14 340.29 656.63 Z"/><path fill="#f0d6cb" d="M341.88 640.39 C341.88 651.86 332.4 661.15 320.7 661.15 C309 661.15 299.51 651.86 299.51 640.39 C299.51 628.93 309 619.64 320.7 619.64 C332.4 619.64 341.88 628.93 341.88 640.39"/><path fill="none" stroke="#8e6a5e" d="M341.88 640.39 C341.88 651.86 332.4 661.15 320.7 661.15 C309 661.15 299.51 651.86 299.51 640.39 C299.51 628.93 309 619.64 320.7 619.64 C332.4 619.64 341.88 628.93 341.88 640.39 Z"/><path fill="#f2d7cd" d="M300.72 645.49 L302.4 674.3 L338.4 674.78 L340.56 645.91"/><path fill="none" stroke="#07060b" d="M293.97 651.56 L296.46 676.2"/><path fill="none" stroke="#07060b" d="M332.95 651.66 L330.87 678.33"/><path fill="#2d2b29" d="M294.63 676.18 C294.63 676.18 321.61 672.73 332.41 677.32 L330.64 736.76 C330.58 738.59 331.11 740.38 332.14 741.9 C333.83 744.4 335.72 750.5 331.61 764.45 C331.61 764.45 278.68 776.44 269.72 765.52 C260.75 754.59 298.13 742.75 300.53 741.04 C302.94 739.32 294.63 676.18 294.63 676.18"/><path fill="none" stroke="#060101" d="M294.63 676.18 C294.63 676.18 321.61 672.73 332.41 677.32 L330.64 736.76 C330.58 738.59 331.11 740.38 332.14 741.9 C333.83 744.4 335.72 750.5 331.61 764.45 C331.61 764.45 278.68 776.44 269.72 765.52 C260.75 754.59 298.13 742.75 300.53 741.04 C302.94 739.32 294.63 676.18 294.63 676.18 Z"/><path fill="#424046" d="M293.95 653.09 C293.95 653.09 288.61 723.55 289.93 729.48 C291.25 735.41 291.58 743.65 291.58 743.65 C291.58 743.65 331.51 756.4 333.69 756.13 C335.86 755.86 337.62 755.31 337.62 755.31 C337.62 755.31 346.54 712.91 339.91 653.23"/><path fill="#424046" stroke="#07060b" d="M293.37 653.94 C293.37 653.94 286.92 732.88 291.18 737.61 C291.18 737.61 289.67 742.66 291.58 743.65 C293.49 744.64 331.26 755.77 333.68 756.13 C336.11 756.48 337.62 755.31 337.62 755.31 C337.62 755.31 345.59 683.61 340.38 657.38"/><path fill="#424046" d="M291.93 597.45 C291.93 597.45 294.03 651.53 296.12 653.66 L338.58 654.51 C338.58 654.51 343.82 601.28 343.82 598.72 C343.82 596.17 291.93 597.45 291.93 597.45"/><path fill="#424046" d="M345.94 582.41 C345.94 597.86 333.41 610.39 317.95 610.39 C302.49 610.39 289.96 597.86 289.96 582.41 C289.96 566.95 302.49 554.42 317.95 554.42 C333.41 554.42 345.94 566.95 345.94 582.41"/><path fill="none" stroke="#07060b" d="M345.94 582.41 C345.94 597.86 333.41 610.39 317.95 610.39 C302.49 610.39 289.96 597.86 289.96 582.41 C289.96 566.95 302.49 554.42 317.95 554.42 C333.41 554.42 345.94 566.95 345.94 582.41 Z"/><path fill="none" stroke="#07060b" d="M291.68 613.66 L296.4 654.57"/><path fill="#424046" d="M294.75 655.01 L340.43 654.71 C340.43 654.71 346.13 594.37 345.3 584.32 L289.99 585.16 C289.99 585.16 289.95 648.86 294.75 655.01"/><path fill="#424046" stroke="#07060b" d="M345.94 582.41 C345.94 582.41 341.89 651.81 340.43 654.71"/><path fill="#424046" stroke="#07060b" d="M289.99 585.16 C289.99 585.16 290.61 652.76 294.75 655.01"/><path fill="#fbdcd1" d="M239.96 521.61 C239.96 521.61 237.4 531.86 237.86 533.95 C238.33 536.05 237.21 531.76 237.21 531.76 L329.6 533.02 C329.6 533.02 327.5 522.31 324.94 519.28 C322.38 516.26 239.96 521.61 239.96 521.61"/><path fill="none" stroke="#8e6a5e" d="M239.96 521.61 C239.96 521.61 237.4 531.86 237.86 533.95 C238.33 536.05 237.21 531.76 237.21 531.76 L329.6 533.02 C329.6 533.02 327.5 522.31 324.94 519.28 C322.38 516.26 239.96 521.61 239.96 521.61 Z"/><path fill="#424046" d="M236.28 531.06 C236.28 531.06 230.31 565.47 228.74 570.19 L283.87 592.73 C285.6 593.56 287.61 593.57 289.36 592.77 L342.28 568.52 C342.28 568.52 332.26 532.67 330.24 531.06 L236.28 531.06 Z"/><path fill="none" stroke="#07060b" d="M281.49 591.8 C281.49 591.8 286.36 594.94 291.57 591.69"/><path fill="#424046" stroke="#07060b" d="M228.67 570.85 C228.93 567.71 236.87 531.04 236.87 531.04 L330.24 531.06 C330.24 531.06 342.16 565.97 342.42 569.12"/><path fill="#a72532" d="M336.63 548.59 C336.63 572.05 313.44 591.07 284.83 591.07 C256.23 591.07 233.04 572.05 233.04 548.59 C233.04 525.14 256.23 506.12 284.83 506.12 C313.44 506.12 336.63 525.14 336.63 548.59"/><path fill="none" stroke="#361f25" d="M336.63 548.59 C336.63 572.05 313.44 591.07 284.83 591.07 C256.23 591.07 233.04 572.05 233.04 548.59 C233.04 525.14 256.23 506.12 284.83 506.12 C313.44 506.12 336.63 525.14 336.63 548.59 Z"/><path fill="#a72532" stroke="#361f25" d="M335.87 544.04 C336.19 548.54 358.44 586.1 359.23 643.6 C359.23 643.6 339.33 645.05 336.02 644.97 C336.02 644.97 331.84 602.39 328.96 597.69 C328.96 597.69 331.52 645.77 328.53 645.7 C328.53 645.7 222.08 644.58 205.15 639.43 C205.15 639.43 228.04 552.92 234.11 544.19"/><path fill="#fbdcd1" d="M258.88 406.94 L232.71 415.24 L238.7 456.17 L324.12 455.01 L340.66 416.1 L306.77 407.58 L258.88 406.94 Z"/><path fill="#fbdcd1" d="M259.84 391.93 L259.84 412.5 L306.06 412.15 L306.06 386.89"/><path fill="none" stroke="#8c6a5d" d="M306.14 390.81 C306.14 390.81 304.14 408.8 308.17 407.98"/><path fill="none" stroke="#8c6a5d" d="M234.4 415.58 L258.88 406.94 C261.38 404.22 259.89 392.85 259.89 392.85"/><path fill="none" stroke="#8c6a5d" d="M338.7 415.17 L307.44 407.88"/><path fill="#a72532" stroke="#361f25" d="M235.79 534.6 L233.3 461.64 L232.88 455.13 C232.88 455.13 233.01 415.57 231.42 414.3 L240.4 412.48 L247.3 413.57 L276.55 454.28 L294.74 454.28 L317.66 412.78 L324.78 411.99 C324.78 411.99 337.49 413.13 339.98 414.06 C342.46 414.99 335.36 451.22 335.36 464.18 C335.36 464.18 331.12 525.81 331.49 530.3"/></g><g data-rest="0" transform="translate(1144.0 645.75) rotate(-22.0)"><g data-hidden="" transform="translate(-65.284466 106.301165) rotate(-33.0)"><g transform="translate(-173.9 -538.75)"></g></g><g data-rest="2" transform="translate(-48.57407 55.442588) rotate(-17.0)"><g transform="translate(-203.4 -496.1)"><path fill="#fbdcd1" d="M190.59 505.58 C193.2 511.29 199.88 513.91 205.5 511.42 C211.12 508.93 213.55 502.29 210.94 496.58 C208.32 490.87 201.64 488.26 196.03 490.74 C190.41 493.23 187.97 499.87 190.59 505.58"/><path fill="none" stroke="#8e6a5e" d="M190.59 505.58 C193.2 511.29 199.88 513.91 205.5 511.42 C211.12 508.93 213.55 502.29 210.94 496.58 C208.32 490.87 201.64 488.26 196.03 490.74 C190.41 493.23 187.97 499.87 190.59 505.58 Z"/><path fill="#fbdcd1" d="M210.14 508.24 C210.14 508.24 184.93 543.56 178.8 546.12 C177.1 546.82 165.65 537.09 165.65 537.09 C165.65 537.09 187.99 498.14 190.48 497.61 C198.32 495.94 210.14 508.24 210.14 508.24"/><path fill="none" stroke="#8e6a5e" d="M190.11 497.24 C190.11 497.24 173.57 521.27 165.32 537.35"/><path fill="none" stroke="#8e6a5e" d="M210.23 507.53 C210.23 507.53 189.96 535.01 185.86 539.41 C181.76 543.82 180.53 544.91 178.85 546.57"/></g></g><g data-rest="1" transform="translate(9.05249 -2.854584) rotate(10.0)"><g transform="translate(-248.4 -430.9)"><path fill="#fbdcd1" d="M251.92 442.43 C249.46 451.34 240.11 456.5 231.02 453.95 C221.94 451.4 216.57 442.11 219.03 433.2 C221.48 424.29 230.84 419.13 239.92 421.67 C249.01 424.22 254.38 433.51 251.92 442.43"/><path fill="none" stroke="#8e6a5e" d="M251.92 442.43 C249.46 451.34 240.11 456.5 231.02 453.95 C221.94 451.4 216.57 442.11 219.03 433.2 C221.48 424.29 230.84 419.13 239.92 421.67 C249.01 424.22 254.38 433.51 251.92 442.43 Z"/><path fill="#fbdcd1" d="M219.54 430.62 C219.54 430.62 195.31 477.45 191.18 497.5 L210.19 506.04 C210.19 506.04 244.15 455.53 246.54 450.74 C248.76 446.28 219.54 430.62 219.54 430.62"/><path fill="none" stroke="#8e6a5e" d="M219.54 430.62 C219.54 430.62 194.86 477.18 190.73 497.24"/><path fill="none" stroke="#8e6a5e" d="M246.54 450.74 C246.54 450.74 232.75 470.29 226.7 480.32 C220.22 491.08 210.92 505.86 210.92 505.86"/><path fill="#a72532" d="M197.92 467.53 C197.92 467.53 224.71 480.58 225.07 486.57 L240.2 465.69 C240.2 465.69 234.77 421.72 239.35 415.86 C239.35 415.86 218.39 410.93 197.92 467.53"/><path fill="none" stroke="#361f25" d="M197.92 467.53 C197.92 467.53 224.71 480.58 225.07 486.57 L240.2 465.69 C240.2 465.69 234.77 421.72 239.35 415.86 C239.35 415.86 218.39 410.93 197.92 467.53 Z"/></g></g></g><g transform="translate(906 216)"><path fill="#a72532" stroke="#361f25" d="M235.79 534.6 L233.3 461.64 L232.88 455.13 C232.88 455.13 233.01 415.57 231.42 414.3 L240.4 412.48 L247.3 413.57 L276.55 454.28 L294.74 454.28 L317.66 412.78 L324.78 411.99 C324.78 411.99 337.49 413.13 339.98 414.06 C342.46 414.99 335.36 451.22 335.36 464.18 C335.36 464.18 331.12 525.81 331.49 530.3"/></g><g data-palm="" transform="translate(1144 645.75) rotate(-22)"><g data-rest="3" transform="translate(-65.284466 106.301165) rotate(-33)"><g transform="translate(-173.9 -538.75)"><path fill="#fbdcd1" d="M165.89 549.75 C169.63 552.42 174.79 551.57 177.41 547.86 C180.03 544.15 179.13 538.98 175.39 536.31 C171.66 533.65 166.5 534.5 163.88 538.21 C161.26 541.92 162.16 547.09 165.89 549.75"/><path fill="none" stroke="#8e6a5e" d="M165.89 549.75 C169.63 552.42 174.79 551.57 177.41 547.86 C180.03 544.15 179.13 538.98 175.39 536.31 C171.66 533.65 166.5 534.5 163.88 538.21 C161.26 541.92 162.16 547.09 165.89 549.75 Z"/><path fill="#fbdcd1" stroke="#8e6a5e" d="M162.84 540.23 C162.84 540.23 145.38 560.12 150.32 570.63 C154.58 579.69 169.43 565.74 169.43 565.74 C169.43 565.74 180.92 552.93 179.45 541.46"/></g></g></g><g data-arm="0" transform="translate(1239.0 643.25) rotate(9.0)"><g data-arm="3" transform="translate(-29.560887 73.765325) rotate(90.0)"><g transform="translate(-343.6 -546.7)"><path fill="#fbdcd1" d="M342.15 563.53 C346.93 564.86 351.63 561.97 352.66 557.07 C353.69 552.18 350.65 547.13 345.87 545.8 C341.1 544.47 336.4 547.36 335.37 552.26 C334.34 557.15 337.38 562.2 342.15 563.53"/><path fill="none" stroke="#8e6a5e" d="M342.15 563.53 C346.93 564.86 351.63 561.97 352.66 557.07 C353.69 552.18 350.65 547.13 345.87 545.8 C341.1 544.47 336.4 547.36 335.37 552.26 C334.34 557.15 337.38 562.2 342.15 563.53 Z"/><path fill="#fbdcd1" stroke="#8e6a5e" d="M335.47 555.3 C335.47 555.3 329.92 581.58 339.31 589.04 C347.39 595.47 353.46 575.58 353.46 575.58 C353.46 575.58 357.18 558.32 350.33 548.35"/></g></g><g data-arm="2" transform="translate(20.290476 77.885025) rotate(90.0)"><g transform="translate(-346.75 -497.34)"><path fill="#fbdcd1" d="M340.93 511.76 C346.27 515.61 353.46 514.71 356.99 509.75 C360.52 504.78 359.05 497.63 353.71 493.77 C348.37 489.92 341.18 490.82 337.65 495.78 C334.12 500.75 335.59 507.9 340.93 511.76"/><path fill="none" stroke="#8e6a5e" d="M340.93 511.76 C346.27 515.61 353.46 514.71 356.99 509.75 C360.52 504.78 359.05 497.63 353.71 493.77 C348.37 489.92 341.18 490.82 337.65 495.78 C334.12 500.75 335.59 507.9 340.93 511.76 Z"/><path fill="#fbdcd1" d="M358.6 503.91 C358.6 503.91 355.8 547.7 351.88 552.95 C350.79 554.41 335.71 551.25 335.71 551.25 C335.71 551.25 334.09 505.59 335.95 503.92 C341.81 498.63 358.6 503.91 358.6 503.91"/><path fill="none" stroke="#8e6a5e" d="M358.88 503.05 C358.88 503.05 356.13 537.44 354.96 543.36 C353.78 549.29 353.31 550.86 352.75 553.16"/><path fill="none" stroke="#8e6a5e" d="M335.43 503.76 C335.43 503.76 334.05 533.27 335.57 551.64"/></g></g><g data-arm="1" transform="translate(-2.393814 -8.920578) rotate(0.0)"><g transform="translate(-331.33 -421.28)"><path fill="#fbdcd1" d="M313.65 431 C313.56 440.4 321.26 448.1 330.85 448.19 C340.45 448.28 348.31 440.74 348.4 431.34 C348.49 421.94 340.79 414.24 331.2 414.15 C321.6 414.06 313.75 421.6 313.65 431"/><path fill="none" stroke="#8e6a5e" d="M313.65 431 C313.56 440.4 321.26 448.1 330.85 448.19 C340.45 448.28 348.31 440.74 348.4 431.34 C348.49 421.94 340.79 414.24 331.2 414.15 C321.6 414.06 313.75 421.6 313.65 431 Z"/><path fill="#fbdcd1" d="M348.62 428.68 C348.62 428.68 359.2 481.27 357.61 502.03 L336.63 504.96 C336.63 504.96 317.57 446 316.58 440.65 C315.66 435.66 348.62 428.68 348.62 428.68"/><path fill="none" stroke="#8e6a5e" d="M348.62 428.68 C348.62 428.68 359.71 481.14 358.13 501.9"/><path fill="none" stroke="#8e6a5e" d="M316.58 440.65 C316.58 440.65 324.59 463.65 327.7 475.16 C331.02 487.5 335.97 504.58 335.97 504.58"/><path fill="#a72532" d="M328.43 413.76 C328.43 413.76 298.72 418.37 321.86 465.06 L329.38 492.6 C329.38 492.6 354.77 485.8 360.5 486.88 C360.5 486.88 355.49 431.43 350.84 425.35 C350.84 425.35 343.49 410.08 328.43 413.76"/><path fill="none" stroke="#361f25" d="M328.43 413.76 C328.43 413.76 298.72 418.37 321.86 465.06 L329.38 492.6 C329.38 492.6 354.77 485.8 360.5 486.88 C360.5 486.88 355.49 431.43 350.84 425.35 C350.84 425.35 343.49 410.08 328.43 413.76 Z"/></g></g></g><g transform="translate(906 216)"><path fill="#f2e4cf" d="M253.82 399.42 C253.82 399.42 243.3 401.74 239.23 409.72 C239.23 409.72 233.26 409.66 232 415.32 C232 415.32 252.98 444.05 289.09 434.6 C289.09 434.6 313.05 444.05 321.15 432.24 C329.25 420.43 328.91 411.65 328.91 411.65 C328.91 411.65 325.87 404.23 320.81 405.24 C320.81 405.24 315.07 401.19 312.04 403.89 C309 406.59 277.95 411.97 267.11 410.38 C267.11 410.38 256.16 403.77 253.82 399.42"/><path fill="none" stroke="#746454" d="M253.82 399.42 C253.82 399.42 243.3 401.74 239.23 409.72 C239.23 409.72 233.26 409.66 232 415.32 C232 415.32 252.98 444.05 289.09 434.6 C289.09 434.6 313.05 444.05 321.15 432.24 C329.25 420.43 328.91 411.65 328.91 411.65 C328.91 411.65 325.87 404.23 320.81 405.24 C320.81 405.24 315.07 401.19 312.04 403.89 C309 406.59 277.95 411.97 267.11 410.38 C267.11 410.38 256.16 403.77 253.82 399.42 Z"/><path fill="#fbdcd1" d="M420.58 327.95 C414.34 341.83 399.59 348.9 387.64 343.75 C375.69 338.59 371.06 323.16 377.29 309.28 C383.53 295.4 398.28 288.32 410.23 293.48 C422.19 298.63 426.82 314.06 420.58 327.95"/><path fill="none" stroke="#8e6a5e" d="M420.58 327.95 C414.34 341.83 399.59 348.9 387.64 343.75 C375.69 338.59 371.06 323.16 377.29 309.28 C383.53 295.4 398.28 288.32 410.23 293.48 C422.19 298.63 426.82 314.06 420.58 327.95 Z"/><path fill="#cfa89b" d="M411.64 324.09 C408.17 331.81 400.83 336.12 395.23 333.7 C389.64 331.29 387.92 323.08 391.39 315.36 C394.86 307.64 402.2 303.33 407.8 305.74 C413.39 308.16 415.11 316.37 411.64 324.09"/><path fill="#fbdcd1" d="M139 329.06 C145.24 342.94 159.99 350.02 171.94 344.86 C183.9 339.71 188.53 324.27 182.29 310.39 C176.05 296.51 161.3 289.43 149.35 294.59 C137.4 299.74 132.77 315.17 139 329.06"/><path fill="none" stroke="#8e6a5e" d="M139 329.06 C145.24 342.94 159.99 350.02 171.94 344.86 C183.9 339.71 188.53 324.27 182.29 310.39 C176.05 296.51 161.3 289.43 149.35 294.59 C137.4 299.74 132.77 315.17 139 329.06 Z"/><path fill="#cfa89b" d="M148.68 324.98 C152.15 332.7 159.5 337.01 165.09 334.59 C170.69 332.18 172.41 323.97 168.94 316.25 C165.47 308.53 158.12 304.22 152.53 306.63 C146.94 309.05 145.21 317.26 148.68 324.98"/><path fill="#fbdcd1" d="M395.37 291.65 C395.37 348.1 343.33 393.17 279.13 393.87 C216.03 394.55 163.59 348.54 162.89 291.65 C162.19 235.2 197.19 196.45 246.72 198.71 C256.49 199.16 313.08 187.19 336.89 198.32 C369.56 213.59 395.37 250.07 395.37 291.65"/><path fill="none" stroke="#8e6a5e" d="M395.37 291.65 C395.37 348.1 343.33 393.17 279.13 393.87 C216.03 394.55 163.59 348.54 162.89 291.65 C162.19 235.2 197.19 196.45 246.72 198.71 C256.49 199.16 313.08 187.19 336.89 198.32 C369.56 213.59 395.37 250.07 395.37 291.65 Z"/><path fill="#ecbaa7" d="M231.87 331.25 C231.87 343.91 221.4 354.18 208.47 354.18 C195.54 354.18 185.06 343.91 185.06 331.25 C185.06 318.59 195.54 308.32 208.47 308.32 C221.4 308.32 231.87 318.59 231.87 331.25"/><path fill="#ecbaa7" d="M379.33 328 C379.33 340.67 368.85 350.93 355.92 350.93 C342.99 350.93 332.51 340.67 332.51 328 C332.51 315.34 342.99 305.07 355.92 305.07 C368.85 305.07 379.33 315.34 379.33 328"/><g transform="translate(557.6 0) scale(-1 1)"><path fill="#ffffff" d="M263.79 295.57 C263.79 317.53 244.69 335.34 221.12 335.34 C197.55 335.34 178.45 317.53 178.45 295.57 C178.45 273.6 197.55 255.79 221.12 255.79 C244.69 255.79 263.79 273.6 263.79 295.57"/><path fill="none" stroke="#231916" d="M263.79 295.57 C263.79 317.53 244.69 335.34 221.12 335.34 C197.55 335.34 178.45 317.53 178.45 295.57 C178.45 273.6 197.55 255.79 221.12 255.79 C244.69 255.79 263.79 273.6 263.79 295.57 Z"/><path fill="#1c1811" d="M251.37 298.77 C251.37 317.93 236.29 333.46 217.69 333.46 C199.1 333.46 184.02 317.93 184.02 298.77 C184.02 279.61 199.1 264.08 217.69 264.08 C236.29 264.08 251.37 279.61 251.37 298.77"/><path fill="none" stroke="#231916" d="M251.37 298.77 C251.37 317.93 236.29 333.46 217.69 333.46 C199.1 333.46 184.02 317.93 184.02 298.77 C184.02 279.61 199.1 264.08 217.69 264.08 C236.29 264.08 251.37 279.61 251.37 298.77 Z"/><path fill="#ffffff" d="M209.02 306.98 C207.95 309.37 205.11 310.45 202.67 309.4 C200.23 308.35 199.13 305.56 200.2 303.18 C201.27 300.79 204.12 299.71 206.55 300.76 C208.99 301.81 210.1 304.59 209.02 306.98"/><path fill="#ffffff" d="M379.88 295.57 C379.88 317.53 360.78 335.34 337.21 335.34 C313.64 335.34 294.53 317.53 294.53 295.57 C294.53 273.6 313.64 255.79 337.21 255.79 C360.78 255.79 379.88 273.6 379.88 295.57"/><path fill="none" stroke="#231916" d="M379.88 295.57 C379.88 317.53 360.78 335.34 337.21 335.34 C313.64 335.34 294.53 317.53 294.53 295.57 C294.53 273.6 313.64 255.79 337.21 255.79 C360.78 255.79 379.88 273.6 379.88 295.57 Z"/><path fill="#1c1811" d="M365.03 297.4 C365.03 316.56 349.95 332.09 331.35 332.09 C312.75 332.09 297.68 316.56 297.68 297.4 C297.68 278.24 312.75 262.71 331.35 262.71 C349.95 262.71 365.03 278.24 365.03 297.4"/><path fill="none" stroke="#231916" d="M365.03 297.4 C365.03 316.56 349.95 332.09 331.35 332.09 C312.75 332.09 297.68 316.56 297.68 297.4 C297.68 278.24 312.75 262.71 331.35 262.71 C349.95 262.71 365.03 278.24 365.03 297.4 Z"/><path fill="#ffffff" d="M320.03 305.08 C320.03 307.69 317.87 309.8 315.21 309.8 C312.54 309.8 310.38 307.69 310.38 305.08 C310.38 302.47 312.54 300.36 315.21 300.36 C317.87 300.36 320.03 302.47 320.03 305.08"/></g><g data-brow="0"><path fill="#b19f96" d="M190.65 248.92 C190.65 248.92 204.03 234.41 243.56 241.53 L244.1 244.53 L190.65 248.92 Z"/><path fill="none" stroke="#a7968c" d="M190.65 248.92 C190.65 248.92 204.03 234.41 243.56 241.53 L244.1 244.53 L190.65 248.92 Z"/></g><g data-brow="1"><path fill="#b19f96" d="M360.94 244.91 C360.94 244.91 346.71 231.24 307.69 240.72 L307.33 243.76 L360.94 244.91 Z"/><path fill="none" stroke="#a7968c" d="M360.94 244.91 C360.94 244.91 346.71 231.24 307.69 240.72 L307.33 243.76 L360.94 244.91 Z"/></g><path fill="#d05347" d="M298.72 366.92 C298.72 369.94 291.33 370.71 282.72 370.71 C274.11 370.71 267.06 369.76 267.06 366.74 C267.06 363.72 274.11 359.76 282.72 359.76 C291.33 359.76 298.72 363.9 298.72 366.92"/><g data-lip=""><path fill="none" stroke="#8e6a5e" d="M265.05 367.93 C265.05 367.93 281.08 358.57 300.39 367.93"/></g><g transform="translate(8 0) rotate(5 270 255)"><path fill="#aaa9a9" stroke="#716f70" d="M403.34 288.14 C403.34 288.14 418.07 360.41 393.21 364.55 C393.21 364.55 436.02 363.17 429.57 308.86"/><path fill="#aaa9a9" d="M246.72 198.71 C246.72 198.71 205.06 153.48 173.49 282.17 C150.39 376.37 194.82 396.81 194.82 396.81 C194.82 396.81 144.77 394.15 130.34 371.46 C105.16 331.85 128.66 277.16 139.78 255.71 C142.84 249.8 144.76 243.36 145.27 236.72 C147.34 210.3 159.9 139.64 235.22 137.36 L246.72 198.71 Z"/><path fill="none" stroke="#716f70" d="M246.72 198.71 C246.72 198.71 205.06 153.48 173.49 282.17 C150.39 376.37 194.82 396.81 194.82 396.81 C194.82 396.81 144.77 394.15 130.34 371.46 C105.16 331.85 128.66 277.16 139.78 255.71 C142.84 249.8 144.76 243.36 145.27 236.72 C147.34 210.3 159.9 139.64 235.22 137.36 L246.72 198.71 Z"/><path fill="#aaa9a9" stroke="#716f70" d="M246.72 198.71 C246.72 198.71 284.14 163.15 315.17 206.59 C346.19 250.03 366.33 285.31 387.5 296.63 C417.19 312.51 432.25 312.86 432.25 312.86 C432.25 312.86 428.87 280.08 425.77 265.6 C422.67 251.12 400.75 163.32 351.3 134.25 C322.05 117.05 274.27 112.55 235.22 137.36"/></g></g></g><g class="nm-arm-controls"><polyline class="nm-arm-line" vector-effect="non-scaling-stroke" fill="none"/><g data-control="0" role="slider" aria-label="Shoulder pivot rotation in degrees" aria-valuemin="-180" aria-valuemax="180" tabindex="0"><circle r="9" class="nm-arm-dot" vector-effect="non-scaling-stroke"/><circle r="16" class="nm-arm-target" fill="transparent" stroke="transparent" stroke-width="10" vector-effect="non-scaling-stroke"/></g><g data-control="1" role="slider" aria-label="Upper arm rotation in degrees" aria-valuemin="-180" aria-valuemax="180" tabindex="0"><circle r="9" class="nm-arm-dot" vector-effect="non-scaling-stroke"/><circle r="16" class="nm-arm-target" fill="transparent" stroke="transparent" stroke-width="10" vector-effect="non-scaling-stroke"/></g><g data-control="2" role="slider" aria-label="Forearm rotation in degrees" aria-valuemin="-180" aria-valuemax="180" tabindex="0"><circle r="9" class="nm-arm-dot" vector-effect="non-scaling-stroke"/><circle r="16" class="nm-arm-target" fill="transparent" stroke="transparent" stroke-width="10" vector-effect="non-scaling-stroke"/></g><g data-control="3" role="slider" aria-label="Hand rotation in degrees" aria-valuemin="-180" aria-valuemax="180" tabindex="0"><circle r="9" class="nm-arm-dot" vector-effect="non-scaling-stroke"/><circle r="16" class="nm-arm-target" fill="transparent" stroke="transparent" stroke-width="10" vector-effect="non-scaling-stroke"/></g></g></svg></div>
          <figcaption>Drag the red dots to move her arm.</figcaption>
        </figure>
        <section class="nm-timeline" aria-label="Passenger animation">
          <div class="nm-transport">
            <button type="button" class="nm-playback"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1L15 8 3 15Z"/></svg><span>Play</span></button>
            <div class="nm-key-step">
              <button type="button" aria-label="Previous keyframe" data-step="-1"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16"><path d="M11 2L5 8l6 6"/></svg></button>
              <output aria-live="off" class="nm-number">Frame 100</output>
              <button type="button" aria-label="Next keyframe" data-step="1"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16"><path d="M5 2l6 6-6 6"/></svg></button>
            </div>
            <span>25 fps</span>
          </div>
          <div class="nm-editor">
            <div class="nm-ruler">
              <span>Rotation</span>
              <div class="nm-strip">
                ${[100,115,137,150].map(n=>`<span style="left:${(n-100)*2}%">${n}</span>`).join('')}
                <input type="range" aria-label="Animation frame" min="100" max="150" step="1" value="100">
                <i aria-hidden="true"></i>
              </div>
            </div>
            <div class="nm-rows"></div>
          </div>
          <div class="nm-inspect-key" aria-live="off">
            <div><strong></strong><span></span></div>
            <p></p>
          </div>
          <p class="nm-timing-help">Drag the playhead or select a diamond to inspect a keyframe.</p>
        </section>
      </div>`);


    // The four Teachable Machine projects saved 224 px inputs. The crops show
    // the paper boards. Each score vector comes from replaying that full frame
    // through its exported model, in the display order of the classes below.
    const models = [
      { key:'home', name:'At Home', cover:1, samples:[
        {id:'door-rest', name:'Door in place', count:78, ring:[137,57,24,42], scores:[.9999675,.0000102,.0000223],
          title:'A closed room', alt:'The paper door covers the doorway beside the two children.',
          text:'I recorded the closed door first. The program needs to see it in place before it can register its removal.'},
        {id:'door-hand', name:'In motion', count:78, ring:[75,93,31,27], scores:[.0000101,.999945,.0000449],
          title:'Moving the door', alt:'A hand moves the small paper door in front of the room.',
          text:'The mother is already visible while my hand is moving the door. I labeled that moment separately so the scene waits for my hand to clear.'},
        {id:'door-open', name:'Door removed', count:78, ring:[139,57,24,40], scores:[.0002304,.0000095,.9997601],
          title:'An open doorway', alt:'Removing the paper door reveals the mother.',
          text:'I trained the model on the uncovered doorway. Once the view stays clear, the program can bring the mother into the room.'}
      ]},
      { key:'subway', name:'On the Subway', cover:2, samples:[
        {id:'rest', name:'At rest', count:27, ring:[15,88,12,12], scores:[.6937333,.000489,.2018427,.103935],
          title:'A starting point on the seat', alt:'The paper mouth rests beside the man on the left of the mirrored frame.',
          text:'I set a <strong>65% threshold</strong> for the mouth on the seat. This frame clears it at 69.4%. The program still waits for three readings over at least <strong>400 ms</strong> before it accepts a move.'},
        {id:'off', name:'Off target', count:183, ring:[53,24,12,12], scores:[0,.9992378,.0000514,.0007109],
          title:'Room to move', alt:'The paper mouth is above the window, away from both passengers.',
          text:'A player might try several positions. I grouped misplaced props and passing hands in one class so the story can pause while the player decides.'},
        {id:'woman', name:'On the woman', count:157, ring:[72,86,12,12], scores:[.0000301,.0000182,.9994171,.0005347],
          title:'Pointing to the speaker', alt:'The mouth sits on the older woman’s red dress.',
          text:'I recorded the mouth both near her face and on her dress. Players can choose where to put it without having to line it up exactly with her lips.'},
        {id:'man', name:'On the man', count:158, ring:[38,83,12,12], scores:[.0000003,.0075999,.0000082,.9923916],
          title:'Pointing to the listener', alt:'The mouth rests on the man’s burgundy shirt.',
          text:'A player might choose the person who needs to listen. I trained this position separately, then combined the two passenger scores in code. <strong>Both placements give the woman a voice.</strong>'}
      ]},
      { key:'party', name:'At a Party', cover:2, samples:[
        {id:'friend-rest', name:'At rest', count:53, ring:[191,87,22,43], scores:[.9995967,.0000295,.0003738],
          title:'Across the room', alt:'The paper friend stands to the far right, away from the two women.',
          text:'I recorded the friend across the room from the women. This starting position lets the program recognize when a player brings him closer.'},
        {id:'friend-high', name:'Off target', count:182, ring:[105,56,36,34], scores:[.0000042,.9999772,.0000186],
          title:'Off the floor', alt:'The friend is tilted above the heads of the two women.',
          text:'The figure can pass close to the women as the player lifts it. I included tilted and misplaced examples so proximity alone would not count.'},
        {id:'friend-near', name:'Beside them', count:128, ring:[25,86,22,44], scores:[.0000171,.0000879,.9998951],
          title:'Within reach', alt:'The paper friend stands next to the women on the left.',
          text:'I labeled the friend standing beside the women as a separate class. The change in his position makes support available to the protagonist.'}
      ]},
      { key:'rain', name:'After the Rain', cover:3, samples:[
        {id:'x-rest', name:'At rest', count:209, ring:[117,86,18,18], scores:[.904887,.0818321,.0132802,.0000007],
          title:'The starting mark', alt:'The red X is on the young woman behind the bars.',
          text:'The red X begins on the young woman. I used this image as the starting point for two different ways of responding to blame.'},
        {id:'x-bars', name:'Off target', count:341, ring:[190,34,15,15], scores:[0,.9999539,.0000347,.0000114],
          title:'A misplaced bandage', alt:'The bandage is above the monster, near the top of the bars.',
          text:'Turning the X over reveals the bandage. I included examples like this one so the model also has to recognize where the bandage lands.'},
        {id:'x-care', name:'Bandage', count:209, ring:[115,111,16,16], scores:[.0000099,.0000972,.999893,0],
          title:'Offering care', alt:'The player has turned the X into a bandage and placed it on the young woman.',
          text:'The bandage on the young woman begins a sequence in which she grows calmer while the monster is still present.'},
        {id:'x-blame', name:'On the monster', count:211, ring:[183,88,17,17], scores:[.0000995,.0313596,.0046884,.9638524],
          title:'Returning the blame', alt:'The red X sits on the dark figure to the right.',
          text:'Placing the X on the monster begins a different sequence. I kept these two scores separate so that switching targets starts a fresh check.'}
      ]}
    ];
    const sampleSrc = (model,s) => model.key === 'subway' ? `assets/not-mine/subway-${s.id}.jpg` : file('training-'+s.id);
    const percent = value => value<.001?'&lt;0.1%':value>.999?'&gt;99.9%':(100*value).toFixed(1)+'%';
    const trainingFrame = (model,s) => {
      const [x,y,rx,ry]=s.ring;
      const [width,height]=model.key==='subway'?[224,146]:originalSizes[sampleSrc(model,s)];
      return `<div class="nm-camera${model.key==='subway'?' is-square':''}">
        ${pic(sampleSrc(model,s),s.alt)}
        <svg viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false">
          <g transform="translate(${x} ${y}) rotate(-8) scale(${rx/12} ${ry/12})" stroke-linecap="round" fill="none">
            <path d="M6 -10 C-3 -15 -13 -8 -12 2 C-11 13 4 15 11 6 C17 -3 7 -15 -4 -11" vector-effect="non-scaling-stroke" stroke="#fffaf1" stroke-width="5"/>
            <path d="M6 -10 C-3 -15 -13 -8 -12 2 C-11 13 4 15 11 6 C17 -3 7 -15 -4 -11" vector-effect="non-scaling-stroke" stroke="#a33e30" stroke-width="2.4"/>
          </g>
        </svg>
      </div>`;
    };
    const modelStudy = model => {
      const kind=model.key==='subway'?'sample':'sample-'+model.key;
      return `<div class="nm-route" style="--stops:${model.samples.length}">
        ${controls(kind,model.name+' training classes',model.samples.map(s=>`<span>${s.name}</span><small>${s.count} images</small>`))}
        ${panels(kind,model.samples,(s,current)=>`<div class="nm-example">
          ${trainingFrame(model,s)}
          <div class="nm-diagnosis">
            <h4>${s.title}</h4>
            <p>${s.text}</p>
            <div class="nm-readout">
              <h5>Model scores for this frame</h5>
              <dl>${model.samples.map(({name},i)=>`<div class="${i===current?'nm-likely':''}">
                <dt>${name}</dt><dd><span aria-hidden="true" style="--score:${s.scores[i]*100}%"></span>${percent(s.scores[i])}</dd>
              </div>`).join('')}</dl>
            </div>
          </div>
        </div>`)}
      </div>`;
    };

    const checks = [
      {name:'Door',art:piece('door'),change:'Cover the doorway',
       text:'I count a match when the score for an open door reaches 80%. A hand covering the doorway interrupts the count.'},
      {name:'Mouth',art:piece('mouth'),change:'Move the mouth to the man',
       text:'Both positions cue the same reply. I add the two passenger scores and count a match at 80%. Moving between them keeps the timer running.'},
      {name:'Friend',art:piece('friend'),change:'Tilt the friend off the floor',
       text:'The friend must stand beside the women with a score of 80% or higher. A clear off-target reading interrupts the count.'},
      {name:'X / bandage',art:piece('cross')+piece('bandage'),change:'Switch from the bandage to the X',
       text:'The bandage and X lead to different endings. I check each score against 80% separately. Switching targets starts a fresh count.'}
    ];

    const trialPhoto = (id,alt) => {
      const src = `assets/not-mine/subway-${id}`;
      return `<div class="nm-trial-photo"><img src="${src}.jpg"${sizeFor(src+'.jpg')}
        data-fallback="${src}.webp" alt="${e(alt)}" decoding="async" fetchpriority="low"></div>`;
    };
    const placementLeaf = (ms,label,result) => `
      <div class="nm-leaf" data-hold-ms="${ms}">
        <span class="nm-leaf-art" aria-hidden="true">
          ${pic(file('map-passenger'))}
          <svg viewBox="0 0 200 180" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 130 Q55 104 100 109 ${ms===400?'T181 86':''}" stroke-dasharray="4 6"/>
            ${ms===400?'<path d="M137 118 Q149 116 154 111 M148 122 L159 116"/>':
              '<path class="nm-held-rays" d="M68 96 L59 88 M65 110 L51 109 M70 124 L60 131 M130 95 L139 87 M134 108 L148 106 M131 122 L142 129"/>'}
          </svg>
          <span class="nm-demo-mouth">${pic(file('map-mouth'))}</span>
        </span>
        <div class="nm-leaf-copy">
          <h4>${label}</h4>
          <div class="nm-leaf-time"><span class="nm-gauge" aria-hidden="true"></span><span data-on-target>${ms/1000} s</span></div>
          <p><span aria-hidden="true">${result}</span><span data-clip-status>${result}</span></p>
        </div>
      </div>`;
    const training = chapter('not-mine-system',`
      ${part('Training with paper props','I moved paper cutouts across four printed scenes in front of a webcam. In <strong>Google Teachable Machine</strong>, I trained one image classifier per scene. I labeled the starting positions, the possible placements and the moments when my hand was still in the way.')}
      <div class="nm-dataset">
        <div class="nm-setting-line">
          <span>Training settings</span>
          <dl>${[['Input','224 × 224 px'],['Epochs','50'],['Batch size','16'],['Learning rate','0.001']].map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        </div>
        ${controls('model','Choose a scene to inspect its training set',models.map(m=>`
          <span class="nm-set-image">${pic(sampleSrc(m,m.samples[m.cover]))}</span>
          <span class="nm-set-name">${m.name}</span>
          <small>${m.samples.reduce((total,s)=>total+s.count,0)} images · ${m.samples.length} classes</small>`),1)}
        <p class="nm-instruction">Choose a scene, then a position. The circles mark what changed in the mirrored webcam view.</p>
        ${panels('model',models,modelStudy,1)}
        <p class="nm-evidence">I replayed each original training frame through its model. The scores describe that one image. Performance with new players or different lighting needs a separate test.</p>
        <details class="nm-training-views">
          <summary>Subway training in Teachable Machine</summary>
          <div>
            <figure>
              ${pic(file('class'),'The mouth_on_grandma class in Teachable Machine contains 157 webcam samples.')}
              <figcaption><h4>Recording a class</h4><p>I kept the mouth on the woman as I shifted the paper board in front of the camera. I saved 157 examples under <code>mouth_on_grandma</code>.</p></figcaption>
            </figure>
            <figure>
              ${pic(file('readout'),'Teachable Machine preview showing the mouth on the woman and four class scores.')}
              <figcaption><h4>Checking a placement</h4><p>In this frame the mouth is near her face. The preview rounds the score for her class to 100%. The next frame could show a hand moving the mouth away.</p></figcaption>
            </figure>
          </div>
        </details>
      </div>
      ${part('Preventing false triggers','A prop can pass over a valid target on its way to another one. I tested the paper mouth on the printed subway scene and under projection. I used a <strong>time check in p5.js</strong> to distinguish a brief pass from a deliberate placement.')}
      <div class="nm-trials">
        <figure>
          ${trialPhoto('hand','A hand crosses the mirrored training frame and obscures the passengers.')}
          <figcaption><h4>Hand in view</h4><p>My hand obscures the passengers. The model gives this frame an <strong>off-target score above 99.9%</strong>, so p5.js clears the timer.</p></figcaption>
        </figure>
        <figure>
          ${trialPhoto('reach','During a projection test, I reach for the phone while the mouth stays on the seat.')}
          <figcaption><h4>A different prop moves</h4><p>Here I reach for the phone. The mouth stays on the seat, so the program keeps waiting.</p></figcaption>
        </figure>
        <figure>
          ${trialPhoto('monitor','The projected train, the camera facing the board and the same scene on my laptop.')}
          <figcaption><h4>Light and shadow</h4><p>Under projection, my hand also casts a shadow. I checked the camera view against the scene on the laptop as I moved the props.</p></figcaption>
        </figure>
      </div>

      <div class="nm-comparison" data-comparison>
        <div class="nm-comparison-head">
          <h3>Why the game waits 0.8 seconds</h3>
          <button type="button" data-compare aria-controls="nm-paper-demo">Play in slow motion</button>
        </div>
        <p>The camera sees the paper mouth on the woman’s dress in both examples. Watch what happens when the player moves it away too soon.</p>
        <div class="nm-foldout" id="nm-paper-demo">
          ${placementLeaf(400,'Passing by','The scene waits.')}
          ${placementLeaf(800,'Holding still','The next clip plays once.')}
        </div>
        <span class="nm-announcement" role="status"></span>
      </div>
      <details class="nm-timing-details">
        <summary>Test the timing rules for all four props</summary>
        <div class="nm-timing-test" data-hold-test>
          <header>
            <p>Once the prop is in its starting position, p5.js can begin checking for a move. It needs at least <strong>three matches</strong> spanning <strong>800&nbsp;ms</strong> or more. Across the last 1.2 seconds, at least <strong>75%</strong> of the readings must match, including the latest one.</p>
          </header>
          <div class="nm-test-prop">
            ${controls('rule','Compare the timing rules for four props',checks.map(({name,art})=>`<span>${art}</span>${name}`),1)}
            ${panels('rule',checks,({text,change},i)=>`
              <p>${text}</p>
              <label><input type="checkbox" data-change="${i}"><span>${change} at 400&nbsp;ms</span></label>`,1)}
          </div>
          <div class="nm-hold">
            <label for="nm-duration">Time on target <output for="nm-duration" data-duration>800 ms</output></label>
            <div class="nm-duration-track">
              <input type="range" id="nm-duration" min="0" max="1200" step="200" value="800" aria-describedby="nm-interval">
              <div aria-hidden="true"><span>0</span><span>400</span><span>800 ms</span><span>1,200</span></div>
            </div>
            <div class="nm-readings" role="group" aria-label="Simulated readings. Switch a hit off to simulate an uncertain frame.">
              ${Array.from({length:7},(_,i)=>`<button type="button" data-reading aria-label="Hit at ${i*200} milliseconds" aria-pressed="true"><i></i></button>`).join('')}
            </div>
            <div class="nm-vote">
              <div role="status"><span data-verdict></span><span data-timing-note></span></div>
              <small id="nm-interval">Drag the slider to change the duration. The dots show simulated readings taken every 200 ms. Tap a dot to change a match into an uncertain reading.</small>
            </div>
          </div>
        </div>
      </details>`);


    // Excerpts from the click prototype, the subway export and the camera sketch.
    // The first example shows how the exported After Effects clips enter p5.js.
    const buildSteps = [
      {label:'Animation clips',tool:'After Effects',src:'ready-subway',title:'Where to pause the film',
       text:'I exported the subway scene in five clips so I could pause for dialogue between the woman’s gesture and the man’s departure. In p5.js, I named each file for the moment it plays.',
       code:`const SCENE2_FILES = {
  subwayTitle: "2-case.mp4",
  subwayOpening: "2-clip1.mp4",
  subwayVoice: "2-clip2.mp4",
  subwayDeparture: "2-clip3.mp4",
  subwayClosing: "2-clip4.mp4"
};

function playClipSequence(names, onComplete) {
  if (!names.length) { onComplete(); return; }
  playClip(names[0], () =>
    playClipSequence(names.slice(1), onComplete));
}

function beginSceneClips() {
  const scene = sceneConfig();
  playClipSequence(scene.openingClips, () =>
    startDialogue(scene.openingSegment));
}`},
      {label:'Click prototype',tool:'p5.js · first version',src:'click-prototype',title:'Testing a choice with a click',
       text:'Before connecting the camera, I used a click to stand in for a paper prop. The sketch checks whether the scene is waiting for input. Clicking during dialogue leaves the line on screen.',
       code:`function prototypeAction(x, y) {
  if (operatorPaused) return false;
  if (PROTOTYPE_CLICK_TO_CONTINUE &&
      x >= 0 && x <= CANVAS_W && y >= 0 && y <= CANVAS_H) {
    if (isWaitingForAction()) {
      if (sceneConfig().branches)
        onHealingAction(x < CANVAS_W / 2 ? "A" : "B");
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
  return prototypeAction(touchPoint ? touchPoint.x : mouseX,
    touchPoint ? touchPoint.y : mouseY);
}`},
      {label:'Debugging',tool:'Timing and retry',title:'Returning to the decision',
       text:'On retry, I wanted players to hear the last two lines again. I cleared the timers and restored the frame just before the choice. I ran 22 checks across four scenes, including repeated clicks, pauses and restarts.',
       code:`function beginSceneRetry() {
  const scene = sceneConfig();
  if (!scene.retryClip || !scene.retrySegment ||
      !scene.retryInstructionSegment) {
    enterScene(activeScene);
    return;
  }
  selectedHealingBranch = null;
  currentSegment = null;
  dialogueIndex = 0;
  pageIndex = 0;
  textPages = [];
  lineElapsed = 0;
  actionElapsed = 0;
  endingElapsed = 0;
  clipElapsed = 0;
  sceneTransitionElapsed = 0;
  stageHasFrame = false;
  sceneFrame.background(0);

  return seekOperatorFrame(scene.retryClip, () => {
    sceneTransitionElapsed = 0;
    state = "REPLAY_FADE_IN";
  });
}`},
      {label:'Model training',tool:'Teachable Machine',src:'class',title:'Defining what the camera can see',
       text:'I trained a separate model for each scene in Teachable Machine. The subway model exports four labels. It distinguishes the two passengers and also recognizes the mouth at rest or off target.',
       filename:'metadata.json',code:`{
  "labels": [
    "mouth_idle",
    "mouth_on_grandma",
    "mouth_on_man",
    "mouth_invalid"
  ],
  "imageSize": 224,
  "modelName": "tm-my-image-model",
  "packageName": "@teachablemachine/image",
  "packageVersion": "0.8.4-alpha2",
  "tmVersion": "2.4.18",
  "tfjsVersion": "1.7.4"
}`},
      {label:'Camera input',tool:'p5.js · second version',src:'subway-place.jpg',title:'Replacing the click with a prop',
       text:'I connected each model to its own scene. When the camera confirms a placement, the sketch checks which scene is active and whether it is waiting. The next clip starts once, even if the player leaves the prop in place.',
       code:`function onSceneAction(source = "prototype") {
  if (activeScene === 1 && source !== "physical-door") return;
  if (activeScene === 2 && source !== "physical-mouth") return;
  if (activeScene === 3 && source !== "physical-friend") return;
  if (operatorPaused || document.hidden ||
      !physicalCameraReadyForScene() || !isWaitingForAction())
    return;
  const scene = sceneConfig();
  if (scene.branches) return;
  noCursor();
  playClip(scene.actionClip, () =>
    startDialogue(scene.actionSegment));
}

function onHealingAction(branch, source = "prototype") {
  if (source !== "physical-healing" || activeScene !== 4 ||
      operatorPaused || document.hidden ||
      !physicalCameraReadyForScene() || state !== "WAIT_HEALING" ||
      selectedHealingBranch !== null) return;
  if (!Object.prototype.hasOwnProperty.call(
      SCENES[4].branches, branch)) return;
  selectedHealingBranch = branch;
  noCursor();
  const scene = sceneConfig();
  playClip(scene.actionClip, () =>
    startDialogue(scene.actionSegment));
}`}
    ];
    const trace = [
      {label:'Pause for input', photo:'start', title:'Hold the final frame',
       alt:'The subway scene waits at the prompt on the magnetic board.',
       text:'I play the opening clips in order. When the dialogue reaches the prompt, I set the scene to <code>WAIT_VOICE</code>. The last frame stays on the board while the player decides.',
       code:`function beginSceneClips() {
  const scene = sceneConfig();
  playClipSequence(
    scene.openingClips,
    () => startDialogue(scene.openingSegment)
  );
}`},
      {label:'Confirm the move', photo:'place', title:'Accept one placement',
       alt:'A hand places the paper mouth on the woman’s dress.',
       text:'I compare the latest frame with the last 1.2 seconds of readings. When the mouth stays on either passenger long enough, I switch off the trigger. Leaving the prop in place cannot replay the clip.',
       code:`if (positive &&
  coveredMs >= this.options.positiveMs &&
  positives >= this.options.minPositiveSamples &&
  positives / this.removalWindow.length >=
    this.options.positiveFraction
) {
  this.fired = true;
  this.armed = false;
  return true;
}`},
      {label:'Play the response', photo:'response', title:'Keep dialogue in sync',
       alt:'The projected woman raises her palm and her line appears beneath the train.',
       text:'The program accepts a mouth placement only while the subway scene is waiting. I use callbacks to start each line when its clip ends, first after the woman raises her hand and later after the man leaves.',
       code:`if (activeScene === 2 &&
  physicalCameraBridge?.isReady(2) &&
  state === "WAIT_VOICE" &&
  !operatorPaused && !document.hidden)
  onSceneAction("physical-mouth");`,
       next:`playClip(scene.actionClip, () =>
  startDialogue(scene.actionSegment));`}
    ];
    const source = code => `<code>${code.split('\n').map(line => {
      const formatted = e(line)
        .replace(/\b(function|const|if|else|return|this|true|false|null)\b/g,'<b>$1</b>')
        .replace(/\b([A-Za-z]+)(?=\()/g,'<i>$1</i>')
        .replace(/&quot;.*?&quot;/g,'<em>$&</em>')
        .replace(/\((?=scene\.)/g,'(<wbr>');
      return `<span>${formatted}</span>`;
    }).join('')}</code>`;
    const programming = chapter('nm-programming',`
      <div class="nm-build-heading">
        <h3>Five stages of development</h3>
        <a class="nm-follow nm-source" href="${e(p.links[2].url)}" target="_blank" rel="noopener noreferrer">p5.js source code</a>
      </div>
      <p>I tested the animated scenes with <strong>clicks</strong> before training the four models. Then I returned to p5.js to connect <strong>physical props</strong> to the same choices. Select a stage to explore the code and model files.</p>
      <div class="nm-build" data-nm-switch="build" role="group" aria-label="Explore five stages of development">
        ${buildSteps.map(({label,tool,src,title,text,filename,code},i)=>`
          <div class="nm-build-stage">
            <button type="button" data-build="${i}" aria-pressed="${i===0}" aria-controls="nm-build-${i}">
              <span class="nm-build-still">${src?pic(src.includes('.')?'assets/not-mine/'+src:file(src)):
                `<span class="nm-build-code" aria-hidden="true">${source(`dialogueIndex = 0;
pageIndex = 0;
textPages = [];
lineElapsed = 0;
actionElapsed = 0;
endingElapsed = 0;`)}</span>`}</span>
              <span class="nm-build-label"><strong>${label}</strong><small>${tool}</small></span>
            </button>
            <div class="nm-build-detail" id="nm-build-${i}" ${i===0?'':'hidden'}>
              <div class="nm-build-note">
                <h4 id="nm-note-${i}"><span>0${i+1}</span> ${title}</h4>
                <p>${text}</p>
              </div>
              <div class="nm-code-window">
                <div class="nm-code-bar">
                  <span>${filename||'sketch.js'} <small>${code.split('\n').length}-line excerpt</small></span>
                  <button type="button" data-expand-code="${filename?'file':'code'}" aria-expanded="false" aria-controls="nm-code-${i}">Expand ${filename?'file':'code'}</button>
                </div>
                <pre id="nm-code-${i}" tabindex="0" role="region" aria-labelledby="nm-note-${i}">${source(code)}</pre>
              </div>
            </div>
          </div>`).join('')}
      </div>
      ${part('Inside the subway scene','The model reports where it sees the paper mouth. My <strong>p5.js state machine</strong> decides when that input can change the story. Follow one move from the board to the projected reply.')}
      <div class="nm-trace">
        ${controls('trace','Follow a move through the p5.js sketch',trace.map((step,i)=>`<span>0${i+1}</span> ${step.label}`))}
        ${panels('trace',trace,step=>`
          <figure>${pic('assets/not-mine/subway-'+step.photo+'.jpg',step.alt)}</figure>
          <div class="nm-inside">
            <h4>${step.title}</h4>
            <p>${step.text}</p>
            <pre>${source(step.code)}${step.next?source(step.next):''}</pre>
          </div>`)}
      </div>`);


    // Harvard portfolio, page 12. Each row opens independently, keeping
    // each previous discovery in place for comparison.
    const paths = [
      {image:'final-subway', action:'Move the paper mouth', caption:'She can speak for herself.',
       id:'HE 1', title:'The woman speaks up', type:'Prototype',
       reply:'She raises her palm and tells him to stop. He steps away and leaves the carriage.'},
      {image:'rider', action:'Lift the phone away', caption:'The rider looks up and notices her distress.',
       id:'HE 2', title:'A bystander intervenes', type:'Storyboard',
       reply:'The rider confronts the man. The older woman relaxes and smiles.'},
      {image:'platform', action:'Slide the subway doors', caption:'An open doorway gives her a way out.',
       id:'HE 3', title:'The woman leaves', type:'Storyboard',
       reply:'She steps onto the platform, folding her arms across her chest.'},
      {image:'time', action:'Wait seven seconds', caption:'Seven seconds pass without a move.',
       id:'NE', title:'He ignores her refusal', type:'Storyboard',
       reply:'He reaches behind her. She pulls away. The scene returns to the same choice.'}
    ];
    const mapImage = (id,alt='') => pic(file('map-'+id),alt);
    const mapArt = [
      `<span class="move-mouth">${mapImage('mouth')}</span><i class="mouth-line"></i>
        <span class="move-passenger">${mapImage('passenger')}</span>
        <span class="mouth-placed">${mapImage('mouth')}</span>`,
      `<span class="move-rider">${mapImage('rider')}</span>
        <span class="phone-held">${mapImage('phone')}</span><i class="phone-line"></i>
        <span class="move-phone">${mapImage('phone')}</span>`,
      `<span class="move-door-left">${mapImage('doors')}</span>
        <span class="move-door-right">${mapImage('doors')}</span><i class="door-line"></i>`,
      `<span class="move-clock">${['face','minute','hour'].map(layer=>
        `<img class="alarm-${layer}" src="assets/not-mine/alarm-${layer}.png" width="368" height="360" alt="">`
      ).join('')}</span><i class="ring-lines"></i>`
    ];
    const branch = (path,index) => `<li class="nm-branch" data-branch="${index}">
      <button type="button" class="nm-choose" data-path="${index}" aria-controls="nm-ending-${index}" aria-expanded="false">
        ${index===3 ? `<span class="nm-clock-control">
          <span class="nm-move" aria-hidden="true">${mapArt[index]}</span>
          <span class="nm-clock-button" data-play>Play</span>
        </span>` : `<span class="nm-move" aria-hidden="true">${mapArt[index]}</span>`}
        <span class="nm-action-copy"><strong>${path.action}</strong><span data-caption hidden>${path.caption}</span></span>
        <span class="nm-link-line" aria-hidden="true"></span>
      </button>
      <span class="nm-fold" aria-hidden="true">
        <span>0${index+1}</span><i></i>
      </span>
      ${index===3?`<div class="nm-wait" hidden>
        <span><strong data-count>7</strong> <span data-units>seconds</span></span>
        <button type="button" data-skip>Skip the wait</button>
      </div>`:''}
      <div class="nm-reveal" id="nm-ending-${index}" data-result="${index}" hidden>
        <div class="nm-film-frame">${pic(file(path.image),path.title)}</div>
        <div class="nm-ending">
          <h4><span>${path.id}</span> ${path.title}</h4>
          <p>${path.reply}</p>
          <small>${path.type}</small>
        </div>
      </div>
    </li>`;

    // The playable scene uses a different drawing from the production still.
    const gameShapes={
      woman:'M1260 491C1265 413 1301 375 1357 374C1398 346 1462 345 1499 384C1542 429 1563 489 1568 561L1565 560Q1572 633 1546 650Q1555 640 1552 608Q1540 688 1433 655L1433 660Q1446 651 1459 667C1490 667 1484 696 1491 746L1488 747Q1492 779 1483 818Q1488 836 1481 850Q1490 881 1490 914L1470 915Q1475 967 1466 1034L1463 1034L1461 1043Q1399 1054 1393 1042C1333 1055 1310 1039 1358 1019Q1352 997 1353 913L1326 910Q1341 849 1358 800L1356 733L1347 747L1345 746Q1315 794 1298 810C1295 836 1243 863 1279 804L1309 759L1322 729L1318 727Q1335 683 1355 673Q1356 661 1373 654L1384 659L1384 647L1365 645Q1366 657 1360 661Q1323 677 1280 646C1216 633 1230 551 1260 491ZM1405 915Q1412 958 1410 1024L1418 1020Q1414 976 1419 915Z',
      man:'M1605 450Q1609 398 1648 383C1667 367 1614 364 1633 351Q1636 348 1664 354Q1664 347 1679 347Q1693 340 1703 352L1707 345Q1669 333 1696 323Q1717 315 1759 340Q1849 354 1852 455L1851 508C1895 501 1888 581 1838 560Q1817 596 1766 611Q1772 610 1773 621Q1817 628 1825 647L1844 689L1841 691Q1859 734 1853 748L1833 797Q1825 822 1804 830L1793 990L1798 990L1796 1014L1791 1014Q1808 1044 1770 1055Q1717 1070 1702 1057C1624 1071 1615 1037 1663 1032L1691 1016L1686 1015L1685 992L1691 992L1678 827Q1668 821 1662 814L1628 758Q1623 753 1637 696L1630 692L1649 650Q1656 634 1697 622Q1698 610 1705 615L1705 612Q1658 602 1623 562C1582 583 1560 502 1606 509L1605 450ZM1672 713L1657 751L1678 787L1680 769L1674 714ZM1803 710L1798 768L1804 798L1810 795L1823 739L1807 707ZM1739 837L1732 992L1736 992L1733 1016L1728 1016L1732 1031L1757 1014L1750 1014L1748 990L1751 990L1744 838Z'
    };
    const gameOutline = id => {
      const box=id==='woman'?'1208.32 311.04 348.16 737.28':'1556.48 311.04 296.96 737.28';
      return `<svg aria-hidden="true" class="nm-contour" viewBox="${box}" preserveAspectRatio="none"><path fill-rule="evenodd" d="${gameShapes[id]}"/></svg>`;
    };

    const experience = chapter('nm-stories',`
      <div class="nm-storymap" data-subway>
        <div class="nm-map-head">
          <h3>On the subway</h3>
          <div class="nm-explored">
            <span class="nm-progress" aria-hidden="true">${paths.map(()=>'<i></i>').join('')}</span>
            <span data-score>0 of 4 paths explored</span>
            <button type="button" data-again hidden>Start over</button>
          </div>
        </div>
        <p id="nm-help">Drag the paper mouth onto the woman or the man, lift the phone, or slide the doors. You can also choose an illustrated action or press <strong>Play</strong> under the clock.</p>
        <div class="nm-map">
          <svg class="nm-rails" aria-hidden="true" focusable="false"><path data-fork/><path data-loop/></svg>
          <div class="nm-start">
            <div class="nm-stage">
              ${pic(asset('p2-evidence-subway'),'A woman in red stands between a rider holding a phone and a man. A paper mouth rests on the seat.')}
              <div data-objects>
                <span class="nm-slide" aria-hidden="true"></span>
                <span class="nm-vacant" aria-hidden="true"></span>
                <span class="nm-ring doors" aria-hidden="true"></span>
                <span class="nm-ring phone" aria-hidden="true"></span>
                <span class="nm-ring mouth" aria-hidden="true"></span>
                <button type="button" class="nm-hot nm-doors" data-path="2" aria-label="Slide the subway doors"></button>
                <button type="button" class="nm-hot nm-phone" data-path="1" aria-label="Lift the rider’s phone">${mapImage('phone')}</button>
                <span class="nm-target nm-woman" aria-hidden="true">${gameOutline('woman')}</span>
                <span class="nm-target nm-man" aria-hidden="true">${gameOutline('man')}</span>
                <button type="button" class="nm-hot nm-mouth" data-token data-path="0" aria-label="Move the paper mouth" aria-describedby="nm-help">${mapImage('mouth')}</button>
              </div>
            </div>
            <div class="nm-start-label"><span>Start</span> The scene pauses</div>
            <p data-hint>She has already asked him to stop. You can move a prop or wait.</p>
          </div>
          <ol class="nm-branches" aria-label="Subway story paths">${paths.map(branch).join('')}</ol>
          <div class="nm-return" hidden>
            <button type="button" data-return>Return to Start</button>
          </div>
        </div>
        <span class="nm-announcement" role="status" aria-atomic="true"></span>
        <p class="nm-difference" hidden>I connected the mouth to the installation and storyboarded three more paths to explore who else could act. In the installation, players can still move the mouth after the countdown.</p>
      </div>

        <div class="nm-installation">
          <div class="nm-setup-heading">
            <h3>Physical installation diagram</h3>
            <a class="nm-follow nm-setup-link" href="${e(p.links[0].url)}" target="_blank" rel="noopener noreferrer">Play with a camera and paper props</a>
          </div>
          <p>Players move magnetic paper pieces on an <strong>A3 board</strong>. The camera sends each move to the laptop, where p5.js selects the next clip. The projector plays it back on the same board.</p>
          <figure class="nm-setup">
            <div class="nm-setup-photo">
              ${pic(file('room'),'I move a prop on the projected subway scene while a camera on a tripod faces the board.')}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1279 644" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
  <path d="M537 250V184H676V215M676 231V297H537V266"/>
  <path d="M669 216L706 215 715 207 722 205 727 197 737 192 752 193 758 200 781 201 787 206V246L761 248 760 258H725L723 250 707 247 679 246Z"/>
  <path d="M730 258L729 267 718 273V287L728 290 734 310V362L729 372V391L719 401V407M752 258V267L761 274 759 294 752 295 746 308V362L750 370V393L766 398 771 415H729"/>
  <path d="M771 415L821 474 818 530 767 533M820 475L701 481M686 541L738 536"/>
  <path d="M443 528L598 504 659 365 731 407 662 593 666 604V610L453 625Z M598 504L662 593 454 608"/>
  <path d="M931 507L941 506 950 491 966 488 985 493 986 506 977 512 965 523 948 524 931 519Z"/>
  <path stroke-width="1.9" stroke-dasharray="6 6" stroke-linecap="butt" d="M599 184V96H751M787 219H894M746 334H894M821 494L892 430H954M965 521L992 551H1031M445 562H324"/>
</svg>

            </div>
            <figcaption>${equipment.map(([x,y,title,description],n)=>`<span class="nm-annotation" style="--x:${x/12.79}%;--y:${y/6.44}%"><strong>${title}</strong>${description}</span>`).join('')}</figcaption>
          </figure>
        </div>`);
    const reflection = chapter('nm-reflection',`
      ${part('Who has to act?',e(p.reflection))}
      <p>A player might put the mouth on the woman to help her speak, or on the man to ask him to listen. I trained the model to tell those gestures apart, then combined their scores in code. Either way, <strong>she has to repeat a refusal he has already heard.</strong></p>
      <p>When a stranger intervened for me on the subway as a child, she asked how I felt. In my storyboard, I drew the woman smiling as soon as the rider stepped in. I had already decided for her what kind of help she wanted.</p>
      ${part('Designing for the bystander','I would connect the phone next. Lifting it could prompt the rider to look up and offer help. In workshops at schools and community centers, I’d ask one group to make paper props that let the woman accept, decline or suggest a different response. A second group would try the scene without instructions.')}
      <p>I’d ask when they felt the woman had a choice and what they thought her silence meant. If the countdown made hesitation feel like failure, I’d revise it. I want players who froze in a similar situation to know it was never their fault.</p>
      <div class="nm-finale">
        <div class="nm-paper-fall" aria-hidden="true"></div>
        ${pic(file('protagonists'),'The four protagonists stand together, smiling and holding hands.')}
      </div>`);


    return [experience, start, design, animation, training, programming, reflection].join('');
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
      ['nm-stories','Player experience'], ['not-mine-premise','Early explorations'], ['nm-scenes','Characters & scenes'],
      ['not-mine-animation','Animation'], ['not-mine-system','Machine learning'],
      ['nm-programming','Programming'], ['nm-reflection','Reflection']
    ],
    authorship: [['authorship-directions','Directions'],['authorship-revision','Revision'],['authorship-models','Models'],['authorship-clay','Clay']]
  };
  const bodies = {intimacy, 'not-mine':notMine, authorship};
  const closingTitles = {authorship:'Authorship as decisions'};

  function openingActions(id,p) {
    if (id === 'intimacy') return `<a class="case-link" href="#project/intimacy/try">Try the match</a>
      ${external(p.source.url,p.source.label)}`;
    return [p.links[0],p.links[1],p.links[3]].map((link,i) => external(link.url,['Workbench','Process archive','GitHub'][i])).join('');
  }

  window.renderCase = function renderCase(id) {
    const p = PROJECTS[id];
    if (!p || !bodies[id]) return '';
    const next = PROJECTS[p.next];
    const cover = p.film ? projectFilm(p) :
      `<div class="case-opening-pair">${image(p.cover, 'Original painting', '', p.coverAlt, true)}${image(p.secondary, 'Glaze-fired ceramic', '', p.secondaryCaption, true)}</div>`;
    const metadata = [['Date',p.dates],[p.role==='Individual project'?'Project type':'Role',p.role],['Tools and materials',p.tools]];
    const facts = `<dl class="case-meta">${metadata.map(([key,value])=>`<div><dt>${key}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>`;
    const navigation = `<div class="case-navigation">
      <a class="back-link" href="#hci"><svg aria-hidden="true" viewBox="0 0 17 17" width="15" height="15" fill="currentColor"><path d="M1 1h6v6H1zM10 1h6v6h-6zM1 10h6v6H1zM10 10h6v6h-6z"/></svg>All HCI work</a>
      <nav class="case-nav" aria-label="Project chapters">${chapters[id].map(([anchor,label],n) =>
        `<button type="button" data-scroll="${anchor}" aria-controls="${anchor}"><small>0${n+1}</small><span>${e(label)}</span></button>`).join('')}</nav>
      <div class="case-progress-bar" role="progressbar" aria-label="Project reading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div></div>`;
    return `<article class="case-page case-page-v2 case-v2-${id}">
      ${navigation}
        ${id === 'not-mine' ? `<label class="nm-jump">
          <span aria-hidden="true" class="nm-current">NOT MINE</span>
          <span aria-hidden="true" class="nm-menu">Chapters <svg width="13" height="8" viewBox="0 0 13 8" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 1.5 6.5 7 12 1.5"/></svg></span>
          <select aria-label="Jump to a chapter">
            <option value="">Back to NOT MINE</option>
            ${chapters[id].map(([anchor,label],n)=>`<option value="${anchor}">0${n+1} ${e(label)}</option>`).join('')}
          </select>
        </label>` : ''}

      <section class="case-opening">
        ${id==='not-mine'?facts:''}
        <div class="case-opening-copy">
          ${id === 'not-mine' ? `
            <h1>${titlePlate(id)}</h1>
            <p class="nm-definition">An interactive storytelling installation exploring bodily boundaries, support, and moving beyond shame.</p>
            <p class="case-deck">${e(p.intro)}</p>
          ` : `
            <div class="case-imprint"><span class="case-section-label">${e(p.type)}</span></div>
            <h1>${titlePlate(id)}</h1>
            <p class="case-deck">${e(p.intro)}</p>`}
        </div>
        <div class="case-opening-media">${cover}</div>
        ${id === 'not-mine' ? `<dl class="nm-purpose">
          <div><dt>Audience</dt><dd>${e(p.audience)}</dd></div>
          <div><dt>Aim</dt><dd>${e(p.aim)}</dd></div>
        </dl>` : ''}
        ${id==='not-mine'?'':`<div class="case-actions">${openingActions(id,p)}</div>`}
        ${id==='not-mine'?'':facts}
        ${p.credits ? `<p class="case-credit">${e(p.credits)}</p>` : ''}
      </section>


      ${id !== 'authorship' ? '' : `<div class="case-central-question"><span class="case-section-label">Design question</span><p>${e(p.note)}</p></div>`}
      <div class="case-story">
        ${bodies[id]()}
      </div>
      ${id !== 'authorship' ? '' : `<section class="explore-section case-closing"><div><span class="case-section-label">Reflection & next steps</span><h2>${closingTitles[id]}</h2></div><div><p>${e(p.reflection)}</p>${id === 'authorship' ? `<div class="case-actions">${external(p.links[2].url,p.links[2].label)}</div>` : ''}</div></section>`}
      <a class="next-project" href="#project/${e(p.next)}"><div><span class="eyebrow">Next project ${e(next.number)}</span><h3>${e(next.title)}</h3><span class="next-label">Explore the project</span></div><img src="${e(next.cover)}"${sizeFor(next.cover)} alt="${e(next.coverAlt)}" loading="lazy"></a>
    </article>`;
  };
})();
