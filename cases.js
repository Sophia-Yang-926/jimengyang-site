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
    const start = chapter(1,`
      <div class="nm-ideas-intro">
        <h3>Choosing a subject</h3>
        <p>My first ideas ranged from inclusive design to environmental protection. I sketched a bus stop, a market and a library to see how different people might navigate them.</p>
        <p>My own experience made <strong>sexual harassment</strong> feel more urgent. I wanted to explore it from a <strong>feminist perspective</strong>, starting with whose discomfort is taken seriously and who is expected to speak up.</p>
      </div>
      <div class="nm-origins">
        <figure class="nm-map" aria-label="Four early ideas and the subject I chose, sexual harassment">
          <div class="nm-branches">
            ${routes.map(([topic,action,icon])=>`<div><svg aria-hidden="true" viewBox="0 0 44 44">${icon}</svg><strong>${topic}</strong><span>${action}</span></div>`).join('')}
          </div>
          <svg class="nm-thread" aria-hidden="true" viewBox="0 0 400 86" preserveAspectRatio="none">
            <path d="M50 2 C49 58 175 16 198 80M150 2 C145 52 195 48 199 80M250 2 C246 55 203 38 201 80M350 2 C352 58 230 15 202 80"/>
            <path d="M190 70 Q195 74 200 82 L209 70"/>
          </svg>
          <figcaption><svg aria-hidden="true" viewBox="0 0 260 82" preserveAspectRatio="none"><path d="M204 11C153 -4 19 3 7 45S236 87 253 42C266 7 135 -1 65 16"/></svg>Sexual harassment</figcaption>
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
            ${pic(file('move-home'),'A hand lifts the paper door from the living room scene.')}
            <figcaption>
              <svg aria-hidden="true" viewBox="0 0 134 88"><use href="#nm-book-pages"/><path d="M83 25h25v37H83z" fill="#fae2d8"/><path fill="#ecc5b6" d="M83 25l-15-12v36l15 13z"/><path class="nm-book-arc" d="M112 38C131 10 109 1 87 11M95 12l-9 0 5-8"/></svg>
              <span><strong>Lifting a flap</strong>Opening the paper door lets the girl’s mother into the room.</span>
            </figcaption>
          </figure>
          <figure>
            ${pic(file('move-party'),'A player moves the paper friend closer to the two women at the party.')}
            <figcaption>
              <svg aria-hidden="true" viewBox="0 0 134 88"><use href="#nm-book-pages"/><path fill="#ecc5b6" d="M28 43c-9-5-5-17 3-17s10 12 2 17l8 16H20Z"/><path class="nm-book-arc" d="M46 41Q65 19 91 36m-9 0 10 1-4-10"/><path d="M99 44c-8-4-6-17 2-17s11 13 2 17l8 16H91Z" stroke-dasharray="4 4"/></svg>
              <span><strong>Moving a figure</strong>Bringing a friend closer gives the guest a chance to ask him to stay.</span>
            </figcaption>
          </figure>
          <svg class="nm-defs" aria-hidden="true" width="0" height="0"><defs><g id="nm-book-pages"><path d="M7 22l1 53q35-5 58 6 20-10 59-7l1-52M66 76V23Q41 9 12 17v51q32-4 54 8 19-11 54-8V17q-27-8-54 6"/></g></defs></svg>
        </div>
        <div class="nm-installation">
          <h3>Playing on the magnetic board</h3>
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
          <div class="nm-in-use">
            <figure>
              <div>${pic('assets/not-mine/installation.jpg','Sophia reaches for a movable paper door over the projected subway scene.')}
                <svg viewBox="0 0 400 300" aria-hidden="true"><path d="M170 95L150 51H133"/><circle cx="170" cy="95" r="3"/></svg>
                <span>Paper doors</span>
              </div>
              <figcaption>The paper doors sit over the projected carriage. Magnets hold each piece in place.</figcaption>
            </figure>
            <figure>
              <div>${pic(file('rain-board'),'Sophia’s hand reaches toward the projected young woman in the rain. The camera is in the foreground.')}
                <svg viewBox="0 0 400 300" aria-hidden="true"><path d="M109 136L71 208H37"/><circle cx="109" cy="136" r="3"/></svg>
                <span>Projection</span>
              </div>
              <figcaption>As I move a prop, the camera records its position. The next animation plays on the same surface.</figcaption>
            </figure>
          </div>
        </div>
      </div>`);
    const scenes = [
      {
        key:'home',name:'At Home',
        ask:'How can I set a boundary with someone I trust?',
        context:'At home, children are still learning what feels comfortable. When a friend or relative crosses a boundary, a child may worry that speaking up will hurt someone they love.',
        story:'On the sofa, a boy edges closer to his friend. She wants <strong>more space</strong> and still wants to play with him.',
        cast:[
          ['girl-color','Girl','A coral dress and wide eyes give her the innocence of a storybook heroine.','I drew her <strong>hands folded tightly</strong> in her lap. Her body shows how uneasy she feels before she can say it.'],
          ['playmate','Playmate','A brick red shirt, shorts and a smile make him look like an ordinary playmate.','His smile stays the same as he moves closer. I wanted the <strong>shrinking gap</strong> on the sofa to draw attention to how she feels.'],
          ['mother','Mother','With her hair pulled back, a pink blouse and tailored brown trousers, she looks composed and independent.','I imagined her as <strong>direct and protective</strong>. She asks the boy to step outside, then gives her daughter time to speak.']
        ]
      },
      {
        key:'subway',name:'On the Subway',
        ask:'How can I respond to unwanted touch in a crowded space?',
        context:'On a packed train, someone can use the crowd as an excuse. A passenger may hesitate to speak because she expects others to dismiss what happened as an accident.',
        story:'A man touches an older passenger and blames the crowd. A younger rider beside them is <strong>looking down at her phone</strong>.',
        cast:[
          ['older-woman','Passenger','A silver bob and a deep red tunic give her a quiet elegance.','I chose an older passenger to <strong>question assumptions about age</strong> and who experiences harassment. A raised palm makes her refusal clear.'],
          ['subway-man','Man','His burgundy polo and white trousers blend in with everyday commuter clothes.','He looks relaxed as he dismisses her objection. That ease makes it harder for anyone nearby to <strong>recognize what he has done</strong>.'],
          ['passerby','Bystander','A high bun and bright pink dress make her easy to spot across the carriage.','I used <strong>the direction of her gaze</strong> to show when she notices the other passenger. Her phone is the first thing that moves.']
        ]
      },
      {
        key:'party',name:'At a Party',
        ask:'What if someone I know ignores my refusal?',
        context:'At a party, pressure can look like a friendly invitation. People who know both guests may assume that everyone is comfortable.',
        story:'One woman takes another by the hand and pulls her toward a quieter room. The guest has <strong>already said no</strong>.',
        cast:[
          ['party-protagonist','Guest','I drew her with auburn curls, a full figure, a pink dress and heels.','She enjoys dressing up and being around people. I wanted to separate the <strong>pleasure of being seen</strong> from consent to go anywhere with someone.'],
          ['acquaintance','Acquaintance','Straight black hair and yellow trousers distinguish her from the guest in pink.','I drew two women holding hands because the gesture can look affectionate. The <strong>grip that persists after a refusal</strong> changes its meaning.'],
          ['friend','Friend','A pink shirt and yellow shorts pick up the colors of both women’s clothes.','His paper figure can move closer. He <strong>asks before stepping in</strong>, so the guest can decide whether she wants him to stay.']
        ]
      },
      {
        key:'rain',name:'After the Rain',
        ask:'How do I stop blaming myself for what happened?',
        context:'After harassment, a person may replay what she wore, where she went or why she froze. Those questions can turn into accusations long after the encounter has ended.',
        story:'Inside a young woman’s mind, a dark figure gives voice to <strong>self-blame</strong>. She sits in the rain, separated by bars from a friend with an umbrella.',
        cast:[
          ['rain-girl','Young woman','Her short hair frames a tearful face. She wraps both arms around her knees.','Her pose makes her as small as possible. I let <strong>her hands relax</strong> as she begins to offer herself some kindness.'],
          ['monster','Monster','Two white eyes are the only features on a dark silhouette.','The figure gives <strong>self-blame</strong> a body. Placing the cross on it lets the young woman challenge the accusations she hears.'],
          ['umbrella','Friend','A friend in a red dress waits with an umbrella on the other side of the bars.','I used the red canopy to make her easy to find in the rain. She <strong>waits to be invited in</strong>, leaving the timing to her friend.']
        ]
      }
    ];
    // Coordinates on the 16:9 frame at the first player decision, in percent.
    const propsByScene = {
      home:[
        ['door','Door',[21.6,10.6,19.1,65.9],'Moving the door out of its frame lets the girl’s mother in. She asks the boy to step outside and gives her daughter time to talk.'],
        ['cushion','Cushion',[48.2,50,11.7,22.6],'I drew a cushion the girl could put between herself and her playmate. A familiar object on the sofa gives her a quiet way to ask for more space.'],
        ['mouth','Mouth',[40.4,76,5.5,11.5],'The paper mouth gives the girl a way to say no. A child can choose that response without having to say the words aloud.']
      ],
      subway:[
        ['mouth','Mouth',[92.6,62.7,5.6,11.3],'A player can put the mouth on the older passenger or on the man she is addressing. Either placement lets her speak. She raises her palm and tells him to stop.'],
        ['phone','Phone',[42.4,61.3,3.7,7.6],'In this storyboard branch, lifting the phone draws the younger rider’s attention to the passenger beside her. She looks up and steps in.'],
        ['train','Doors',[7.8,22.9,24.6,61.8],'I drew two sliding doors so the passenger could leave the train. In this version of the story, getting away is a choice she can make without confronting anyone.']
      ],
      party:[
        ['friend','Friend',[4.7,26.8,17.1,69.7],'The friend in the pink shirt and yellow shorts is a movable paper figure. Bringing him closer lets him ask the guest whether she wants him to stay. The decision is hers.'],
        ['mouth','Mouth',[33.2,31.2,4.3,8.6],'I placed the mouth on a shelf, within reach of the other guests. Bringing it to the woman gives her a way to call for help.'],
        ['door','Door',[46.8,20.4,14.3,50.2],'The door offers a way out. Leaving is one response the guest can choose even if the other woman keeps insisting.'],
        ['lamp','Lamp',[88.7,-14,11.1,68.6],'I drew a cord long enough to pull. Turning on the light would let the other guests see the grip on the woman’s hand.']
      ],
      rain:[
        ['cross','Cross',[39.1,68.1,10.5,18.8],'The cross starts in front of the young woman. Moving it to the monster lets her reject the blame it directs at her. The monster disappears.'],
        ['bandage','Bandage',null,'The bandage is the reverse of the cross. A player turns it over, unfolds the four ends and places it on the young woman. Her hands relax as she offers herself the kindness she would give a friend.'],
        ['cloud','Rain cloud',[30.5,4.7,26.2,28.9],'The rain falls in one small patch around her. I wanted a player to be able to move the cloud aside and give her a moment of relief.'],
        ['bar','Bar',[65.9,-1.8,4.2,96.3],'I made one bar removable. Moving it aside gives the young woman a way to invite her friend in when she feels ready.']
      ]
    };
    const hitAreas = {
      home:[[55,23,16.8,54],[72.5,22,17.6,63],null],
      subway:[[54,30,14.4,61],[69,28,14.8,62],[37,29,15,40]],
      party:[[76.9,26,15.5,61],[60.7,26,16.1,62],null],
      rain:[[36.8,40.3,16.7,50],[1.8,9,29,72],[71.6,25,20,66]]
    };
    const scenesAlt = {
      home:'The girl sits beside her playmate on the sofa. A cushion, a paper mouth and a closed door are on the board.',
      subway:'A man stands close to the older passenger. The younger woman beside her is looking down at her phone.',
      party:'An acquaintance holds the guest’s hand. A movable paper friend stands across the room.',
      rain:'A young woman sits under a cloud, between a dark figure and a friend holding an umbrella.'
    };
    const castPic = id => pic('assets/cases/p2-cast-'+id+'.png');
    const piece = id => id==='friend' ? castPic('friend') :
      id==='train' ? piece('train-l')+piece('train-r') :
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
    // Outlines follow the visible poses in the four 16:9 stills, in 528 by 297 coordinates.
    // They appear as a light edge only during inspection, never on the printed sketches.
    const outlines={
      'girl-color':'M319 150L295 150Q282 81 332 81Q379 81 370 150L349 152L349 178L371 210Q387 225 358 226L349 206Q362 232 333 227L330 207L321 209Z',
      playmate:'M390 147Q363 135 375 100Q377 83 395 77L393 70L430 79Q451 89 447 125L429 147L435 151L432 193L426 214L427 241Q410 258 406 240L403 216L395 213L397 235Q382 248 375 229L384 224L382 205L390 192L391 178L375 198L363 196L367 188L382 183Z',
      'older-woman':'M309 173Q271 169 287 125Q294 92 328 92Q364 94 370 149Q371 171 344 173L348 190L345 200L349 237L344 238L344 271L306 272L313 263L311 238L305 236L309 218L302 226L307 180Z',
      'subway-man':'M379 158L358 143Q350 130 363 127L366 105L361 96L372 90L370 85L382 87Q398 72 420 92Q431 105 429 129Q443 135 429 145L410 159L421 164L431 196L420 213L414 269L372 273L381 262L381 213L367 196L371 169Z',
      passerby:'M220 171Q188 161 203 130Q207 112 214 100Q206 86 221 87Q254 79 263 111L269 145Q281 156 248 172L257 190L258 210L250 216L252 242L249 279L216 279L222 268L215 242L219 204L202 213L198 179L208 179L210 192Z',
      'party-protagonist':'M407 76Q454 59 479 110L479 144Q500 181 475 175L463 198L471 240L455 244L451 256L433 255L431 243L414 241L420 195L410 203L402 196L426 166L409 153Z',
      acquaintance:'M340 140Q328 126 339 119Q349 57 401 82Q417 96 411 177L396 174L414 195L406 202L390 186L383 211L380 236L397 249L375 254L366 249L365 253L351 239L359 221L352 203L344 201L348 174L337 173Z',
      'rain-girl':'M221 201L200 201L199 189Q188 181 200 171Q200 124 240 125Q279 128 279 172Q288 184 278 192L276 201L259 202L270 227L265 239L260 237L256 263L226 264L216 238L210 233L214 221Z',
      monster:'M86 45Q106 18 135 36Q148 44 140 72Q181 119 161 189L153 222L41 222L37 198Q12 204 10 154Q15 87 78 58Z',
      umbrella:'M383 71Q420 35 479 69Q512 88 524 123Q511 116 499 129Q485 114 454 120Q470 153 450 156L455 184L448 187L446 223L442 227L440 267L401 268L409 259L408 228L400 196L403 165Q369 142 391 114L395 93Z'
    };
    const outline = (id, coords) => {
      const box=coords.map((n,i)=>n*(i%2?2.97:5.28)).join(' ');
      return `<svg aria-hidden="true" viewBox="${box}" preserveAspectRatio="none"><path d="${outlines[id]}"/></svg>`;
    };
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
        return `<button type="button" class="nm-hit nm-hit-${id}" ${data} aria-label="${prefix}, ${label}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">${person?outline(id,area):figureFor(i)}</button>`;
      };
      const profile=([id,label,area,visual,intent],i)=>`
        <div class="nm-model-art">${figureFor(i)}</div>
        <div class="nm-profile">
          <h4>${label}</h4>
          <span class="nm-kind">${i<3?'Character':'Paper prop'}</span>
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
            <p class="nm-guide"><span>Hover over a character or prop to preview it. Click to keep its design notes open.</span><span>Tap a character or prop to see its design.</span></p>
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
    const design = chapter(2,`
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
<div class="nm-pose-study-tools"><span>Drag the red dots to pose her.</span><button type="button" aria-label="Reset both poses"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v5h5M3.3 8A7.1 7.1 0 1 1 4 14"/></svg>Reset</button></div>
</div><figcaption>Grayscale studies</figcaption></figure>
        <figure>${pic('assets/not-mine/study-poses.png','Two views of the girl in her coral dress.')}<figcaption>Final design</figcaption></figure>
      </div>
      <div class="nm-faces">
        <h3>Five expressions</h3>
        <p>I designed five core expressions for each character. I varied the angle of the <strong>eyebrows</strong> and the shape of the <strong>mouth</strong> to convey each emotion.</p>
        <div class="nm-expressions">${['Neutral','Surprised','Displeased','Sad','Happy'].map(t=>`<figure>${pic('assets/not-mine/face-'+t.toLowerCase()+'.png','The girl’s eyes and mouth showing a '+t.toLowerCase()+' expression.')}<figcaption>${t}</figcaption></figure>`).join('')}</div>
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
      ['not-mine-premise','Early explorations'], ['nm-scenes','Characters & scenes'],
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
