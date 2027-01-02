/* A Scale for Intimacy follows the artist's final eight-page case study.
 * Load after projects.js and interactions.js. The app owns routing, focus,
 * gallery navigation and setupPortfolioInteractions() / cleanup.
 */
function titlePlate(id) {
  if(id==='after-the-exhibition') return 'After the <em>Exhibition</em>';
  if (id === 'intimacy') return 'A Scale for <em>Intimacy</em>';
  if (id === 'authorship') return 'Authorship <em>in the Making</em>';
  return 'NOT MINE';
}

// The reading list sits outside the numbered chapters, just before the project links.
function caseSources(content, title) {
  if (!content) return '';
  return `<footer class="case-sources">
    <details>
      <summary>${title}</summary>
      <div class="case-source-list">${content}</div>
    </details>
  </footer>`;
}

(() => {
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const asset = name => `assets/cases/${name}.webp`;
  const external = (url, label) => `<a class="case-link" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
  // Keep translation overlays off the drawings and projection photos, leaving the captions translatable.
  const artAttrs = src => /^assets\/(?:cases\/p2-cast-|not-mine\/(?:ready-|move-|gesture-))/.test(src)
    ? ' translate="no" class="notranslate"' : '';
  const image = (src, caption, cls = '', alt = caption, eager = false) =>
    `<figure class="case-figure ${cls}"><span class="case-plate"><img src="${e(src)}"${sizeFor(src)} alt="${e(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${artAttrs(src)}></span>${caption ? `<figcaption>${e(caption)}</figcaption>` : ''}</figure>`;
  const figure = (name, caption, cls = '', alt = caption) => image(asset(name), caption, cls, alt);
  const section = (id, n, label, title, intro, body, cls = '') => `<section id="${id}" class="story-section case-chapter ${cls}"><header class="case-chapter-heading"><div><span class="case-section-label">${n} ${label}</span><h2>${title}</h2></div><p>${intro}</p></header>${body}</section>`;
  const projectFilm = (p) => {
    const {id, time, poster, alt} = p.film;
    const title = `${e(p.title)} project film, ${e(time)}`;
    const media = poster
      ? `<a href="https://youtu.be/${id}" target="_blank" rel="noopener noreferrer" data-film="${id}" aria-label="Play ${title}">
          <img src="${poster}"${sizeFor(poster)} alt="${e(alt)}" decoding="async" fetchpriority="high">
          <span class="play-label"><i aria-hidden="true"></i>Play film <span>${time}</span></span>
        </a>`
      : `<iframe title="${title}" src="https://www.youtube-nocookie.com/embed/${id}?playsinline=1&amp;rel=0"
          referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    return `<figure class="feature-film"><div class="feature-frame">${media}</div></figure>`;
  };
  const steps = items => `<ol class="case-steps">${items.map(([title, copy]) => `<li><h3>${title}</h3><p>${copy}</p></li>`).join('')}</ol>`;
  const gallery = (id, labels, initial) => {
    const available = window.CASE_DETAILS?.[id] || [];
    const items = available.filter(item => Object.prototype.hasOwnProperty.call(labels, item.id));
    if (!items.length) return '';
    const first = items.find(item => item.id === initial) || items[0];
    return `<div class="detail-explorer case-view-explorer" data-project="${id}"><div class="explorer-top"><span class="case-section-label">${id === 'intimacy' ? 'Installation views' : 'From paper to projection'}</span><span class="detail-status" role="status" aria-live="polite">${e(labels[first.id])}</span></div><div class="detail-options" aria-label="Project views">${items.map(item => `<button type="button" data-detail="${item.id}" aria-pressed="${item.id === first.id}"><img src="${e(item.src)}"${sizeFor(item.src)} alt="" loading="lazy"><span>${e(labels[item.id])}</span></button>`).join('')}</div>${image(first.src, first.caption, 'detail-stage', first.alt)}</div>`;
  };
  // Use the same profiles, weights and unrounded decisions as the technical walkthrough.
  const openingExperiment = () => {
    const states = [85,86].map(wealth => {
      const his = [wealth,...scaleTraceProfile.slice(1)], hers = scaleDefaults[1];
      return { wealth, his, hers, ...scaleEngine.evaluate(his, hers) };
    });
    const product = (rating, weight) => `<td>${rating} <span>× ${weight}%</span></td>`;
    const outcome = ({wealth, his, hers, matched, male, female, scoreGap, socialGap}, i) =>
      `<div data-result="${wealth}"${i?' hidden':''}>
        <table class="in-profiles" aria-label="Weighted ratings for the same pair, with his income and assets at ${wealth}">
          <caption>Gap between totals <span>${male.total.toFixed(2)} − ${female.total.toFixed(2)} = <strong>${scoreGap.toFixed(2)}</strong></span></caption>
          <thead><tr><th scope="col">Rating × weight</th><th scope="col">His</th><th scope="col">Hers</th></tr></thead>
          <tbody>${scaleDimensions.map(([key,,label], k)=>`<tr>
            <th scope="row">${e(label)}<span>&nbsp;(${key})</span></th>
            ${product(his[k],male.weights[k])}${product(hers[k],female.weights[k])}
          </tr>`).join('')}</tbody>
          <tfoot><tr><th scope="row">Weighted total</th><td>${male.total.toFixed(2)}</td><td>${female.total.toFixed(2)}</td></tr></tfoot>
        </table>
        <div class="in-verdict">
          <div class="in-reel">
            <video muted playsinline preload="none" poster="assets/${scaleGestureFile('male',matched,'webp')}"
              src="assets/${scaleGestureFile('male',matched,'mp4')}"
              aria-label="${matched?'The two figures clasp hands.':'The hands remain apart.'}"></video>
          </div>
          <div>
            <h3>${matched?'Match':'No match'}</h3>
            <p>${matched
              ? `His extra point puts him <strong>above 85</strong> for income and assets. The system now overlooks the <strong>${socialGap}-point gap</strong> in education and career, even as their totals move farther apart.`
              : `Their totals are within 10 points of each other. But their ratings for education and career are <strong>${socialGap} points apart</strong> (${hers[1]}&nbsp;−&nbsp;${his[1]}), over the limit of <strong>30</strong>.`}</p>
          </div>
        </div>
      </div>`;
    return `<section id="intimacy-point" aria-labelledby="point-question">
      <figure class="in-full-view">
        <img data-overview="85" src="assets/p1-final-system/installation.jpg" width="1041" height="1302" loading="lazy" alt="The heads turn outwards and the hands stay apart above the slider console.">
        <img data-overview="86" hidden src="assets/p1-final-system/installation-joined.jpg" width="1121" height="1403" loading="lazy" alt="The heads face one another and the hands clasp above the console.">
        <figcaption>Installation view, 2026.</figcaption>
      </figure>
      <div class="in-point-study">
        <h2 id="point-question">Can one point decide a match?</h2>
        <p>Slide from <strong>85 to 86</strong>. Only his <strong>income and assets&nbsp;(E)</strong> rating changes.</p>
        ${wealthSwitch(true)}
        <div class="in-announcement" role="status"></div>
        <div id="point-result">${states.map(outcome).join('')}</div>
      </div>
      <p class="in-point-reflection">Would <em>one point</em> change your mind about this pair?</p>
      <nav class="in-paths" aria-label="Follow the decision">
        <a href="#project/intimacy/example">See how the rule works</a>
        <a href="#project/intimacy/research">Explore the research</a>
      </nav>
    </section>`;
  };

  const intimacy = () => {
    const chapter = (id, content) => {
      const index = chapters.intimacy.findIndex(([key]) => key === id);
      const [, label, title = label] = chapters.intimacy[index];
      return `<section class="story-section case-chapter nm-chapter" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title"><span aria-hidden="true">0${index+1}</span>${e(title)}</h2>
        ${content}
      </section>`;
    };
    const sketch = (key, label, alt, description) => `<figure>
      <div class="in-sketch">
        <img src="assets/p1-concept/p1-${key}-concept.webp" loading="lazy" alt="${e(alt)}">
        <img src="assets/p1-concept/${key}-notes.svg" loading="lazy" alt="">
      </div>
      <figcaption><h4>${e(label)}</h4><p>${description}</p></figcaption>
    </figure>`;
    const study = (key, title, alt, description) => {
      const chosen = key === 'self';
      return `<figure class="case-figure${chosen?' in-chosen':''}">
        <div class="in-study-art" translate="no">
          <img src="assets/p1-concept/participation-${key}.webp" width="440" height="320" alt="${e(alt)}" loading="lazy" decoding="async">
          <img src="assets/p1-concept/participation-${key}-notes.svg" width="440" height="320" alt="" loading="lazy" decoding="async">
        </div>
        <figcaption><h4>${e(title)}</h4><p>${description}</p></figcaption>
        ${chosen?`<svg class="in-ink-ring" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#ac221e" stroke-linecap="round">
          <path stroke-width="2.15" d="M297 25C165 -19 13 34 10 175C5 291 42 390 208 390C342 392 405 312 387 171C377 78 326 23 241 12"/>
          <path stroke-width="1.12" d="M93 29C23 57 -2 138 15 260C29 343 107 403 233 385C329 376 396 311 391 195C389 102 354 42 293 25"/>
        </svg>`:''}
      </figure>`;
    };
    const concept = chapter('intimacy-concept', `
      ${renderResearchNotes()}
      <div class="in-block in-questions">
        <h3>How Might We</h3>
        <p>A platform can <strong>limit whom we meet</strong>, then treat our choices as proof of what we want. In my interviews, I heard people question the very standards they used to assess a partner. I wanted visitors to feel that tension by having to <strong>judge themselves</strong> before the system <strong>judges them</strong>.</p>
        <p>How might we use a mechanical installation to reveal the <em>feedback loop</em> in algorithmic matchmaking?</p>
        <p>How might we expose the <em>cognitive dissonance</em> and <em>systemic violence</em> behind the illusion of romantic choice?</p>
      </div>
      <div class="in-block">
        <h3>Early Concepts</h3>
        <div class="in-sketches">
          ${sketch('coin','Intimacy Coin Machine','A rejected coin travels past the press and cycles back for another try.','A press stamps each <strong>rejection</strong> onto a <strong>silicone coin</strong>.')}
          ${sketch('eden','Eden Machine','A blade cuts one of two apples to a chosen shape.','The machine <strong>cuts your apple</strong> to fit the <strong>standards</strong> you set for others.')}
          ${sketch('grain','Grain Processing Terminal','Different grains pass through a filter and come out of the mill as powder.','Each grain stands for a <strong>trait</strong>, and the mill <strong>grinds up</strong> those you reject.')}
        </div>
      </div>
      <div class="in-block in-final">
        <h3>Final Concept</h3>
        <p>I chose <strong>heads</strong> and <strong>hands</strong> because we read eye contact and clasped hands as signs of <strong>mutual choice</strong>. In my installation, an <strong>algorithm controls</strong> both gestures.</p>
        <p>I borrowed the <strong>red thread of fate</strong> from Chinese folklore. Once the hands meet, the thread <strong>tightens</strong> and <strong>indents</strong> both gloves. Even a successful match leaves a <strong>visible mark</strong>.</p>
        ${renderScaleConcept()}
      </div>
      <div class="in-block">
        <h3>Participation Studies</h3>
        <p>I chose <strong>self-assessment</strong> because I wanted visitors to feel what it’s like to be judged by the same standards they might use to <strong>choose a partner</strong>.</p>
        <div class="in-studies">
          ${study('demo','Automatic demo','A spectator watches the mechanical figures and leaves the controls untouched.','Watch the installation compare two preset profiles.')}
          ${study('partner','Partner search','A hand sets a preference on one of three potential partners’ profiles.','Set the criteria you want a partner to meet.')}
          ${study('self','Self-assessment','A visitor moves one of four sliders to rate herself as the camera frames her face.','Rate yourself and see how the system judges you.')}
        </div>
      </div>`);
    const research = intimacyResearch(chapter);
    return research.chapters + concept + intimacyMaking(chapter) + intimacySystems(chapter) + caseSources(research.endnotes, 'Portrait credits');
  };


  const notMineHeart = `<svg viewBox="0 0 24 22" focusable="false"><path fill="currentColor" d="M12 20.5C8 18 1.4 12.2 1.4 6.8 1.4.7 8.6-.4 12 5.2 15.5-1 22.6.5 22.6 6.5 22.6 11.5 16.8 17.3 12 20.5Z"/><path d="M5 7c.3-1.7 1.1-2.4 2.5-2.5" fill="none" stroke="#fff8ed" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  const notMine = () => {
    const p = PROJECTS['not-mine'];
    const file = id => `assets/not-mine/${id}.webp`;
    const photo = (id, caption, alt = caption, cls='') => image(file(id), caption, cls, alt);
    const pic = (src, alt='') => `<img src="${src}"${sizeFor(src)} alt="${e(alt)}" loading="lazy" decoding="async"${artAttrs(src)}>`;
    // A hidden face wouldn't lazy-load until the flip was already halfway over.
    const prop = id => {
      const src=`assets/cases/p2-evidence-${id}.png`;
      return `<img src="${src}"${sizeFor(src)} alt="" fetchpriority="low" decoding="async">`;
    };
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
    const ethics = `<section class="nm-ethics" id="nm-ethics" aria-labelledby="nm-ethics-title">
      <header class="nm-ethics-note">
        <div>
          <h2 id="nm-ethics-title">Ethics and privacy</h2>
          <p>From the first interview through playtesting, I kept participants’ identities private. They decided what to discuss with me and what I could share publicly.</p>
        </div>
        <p class="nm-ethics-principle"><strong>Freezing or staying silent does not mean consent.</strong> The person who crosses a boundary is responsible for the harm.</p>
        ${pic('assets/not-mine/ethics-protagonists.svg','The four protagonists stand side by side, facing forward.')}
      </header>
      <div class="nm-ethics-copy">
        <div>
          <h3>Interviews</h3>
          <p>I interviewed women of different ages in my circle of friends. Before each interview, I explained the project’s purpose and obtained consent. I began with questions unrelated to their personal experiences. When someone chose to tell her own story, <strong>she guided the conversation</strong>.</p>
        </div>
        <div>
          <h3>Writing the stories</h3>
          <p>I drew on my memories, accounts I read online and what friends chose to share. I wove recurring experiences into <strong>four fictional stories</strong>, changing the settings and characters to protect people’s privacy.</p>
        </div>
        <div>
          <h3>Playtesting and feedback</h3>
          <p>Every playtester could <strong>stop at any time</strong>, including during feedback. If someone felt uncomfortable or chose to stop, I kept that private.</p>
          <p>I <strong>anonymized all playtest responses and feedback</strong>. With permission, I shared only illustrations and paraphrases, omitting names, audio and video.</p>
          <p>Before a child took part, I obtained her assent and her parent’s consent. Her parent stayed nearby.</p>
        </div>
        <div>
          <h3>Camera privacy</h3>
          <p id="nm-camera-privacy">During play, the camera faces the board. My p5.js sketch processes the images in the browser <strong>without recording or uploading</strong> the live feed.</p>
          <p>I collected training images separately. The examples on this page use those images and illustrations, so visitors can explore the stories without turning on a camera.</p>
        </div>
      </div>
    </section>`;
    const gestures = [
      {
        action:'remove', title:'Remove a prop', subject:'paper door',
        description:'Taking a prop away reveals a hidden layer or opens up a new space in the scene.',
        videoVersion:'4a83272f0205',
        art:`<path d="M80 64V28h23v36" stroke-dasharray="3 4"/>
          <circle cx="91.5" cy="42" r="6.5" fill="#fae2d8"/><path d="M83 64q0-15 8.5-15T100 64" fill="#fae2d8"/>
          <g transform="rotate(-10 39 41)"><path d="M27 23h24v36H27z" fill="#ecc5b6"/><circle cx="32" cy="42" r="1.4"/></g>
          <path class="nm-book-arc" d="M90 19Q78 -1 50 13m2-8-3 9 10 1"/>`,
        still:`<div class="nm-grip nm-grip-door">
          ${pic(file('move-home'),'A player lifts the paper door from the projected living room.')}
          ${pic(file('gesture-lifting')+'?v=d1935bc53218')}
        </div>`
      },
      {
        action:'move', title:'Move a prop', subject:'paper friend',
        description:'Where you place a prop can change how the protagonist or someone nearby responds.',
        videoVersion:'fb352f24ea77',
        art:`<use href="#nm-book-friend" fill="#ecc5b6"/>
          <use href="#nm-book-friend" x="64" stroke-dasharray="3 4"/>
          <path class="nm-book-arc" d="M46 41Q65 19 88 36m-9 0 10 1-4-10"/>`,
        still:`<div class="nm-grip nm-grip-friend">
          ${pic(file('move-party'),'A player moves the paper friend from the left of the projected party scene toward the two guests.')}
          ${pic(file('gesture-moving')+'?v=9c5659f773e6')}
        </div>`
      },
      {
        action:'flip', title:'Flip a prop', subject:'two-sided prop',
        description:'Each side of the same prop represents a different way to respond.',
        videoVersion:'0c3a9e47a78c',
        art:`<g transform="rotate(-40 38 44)"><path fill="#d87969" d="M33 26h10v13h13v10H43v13H33V49H20V39h13Z"/></g>
          <g transform="rotate(40 94 45)" fill="#fae2d8">
            <rect x="88" y="25" width="12" height="40" rx="6"/><rect x="74" y="39" width="40" height="12" rx="6"/>
            <rect x="88" y="41.5" width="12" height="7" rx="2" fill="#fff8ee" stroke-width="1.3"/>
          </g>
          <path class="nm-book-arc" d="M46 26C47 8 74 6 72 19C69 30 55 22 67 14Q80 6 91 25m-9-3 10 4-1-10"/>`,
        still:`<div class="nm-grip">${pic(file('gesture-flip')+'?v=e77fb36dbd10','A player turns the red X over to show the bandage in front of the seated protagonist in After the Rain.')}</div>`
      }
    ];
    const start = chapter('not-mine-premise',`
      <div class="nm-ideas-intro">
        <h3>Choosing a subject</h3>
        <p>Early sketches of a bus stop, a market entrance and a playground helped me explore subjects ranging from inclusive design to environmental protection. I chose <strong>sexual harassment</strong>, an urgent feminist issue for women and girls of all ages. What set it apart for me was how quickly a bystander’s <strong>chance to intervene</strong> can pass and how long <strong>fear and self-blame</strong> can last. We often picture a woman fighting off a stranger. In <em>NOT MINE</em>, I ask players to consider how they could offer support when someone freezes or knows the person who hurt her.</p>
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
          <figcaption><svg class="nm-margin-arrow" viewBox="0 0 60 42" aria-hidden="true"><path d="M56 16Q39 40 6 25l9-2M6 25l7 9"/></svg><span class="nm-handwritten-choice">${pic('assets/not-mine/choice-ink.svg?v=3','Immediate risk, lasting harm')}</span></figcaption>
        </figure>
        <div class="nm-sketchbook">
          <svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">
            <defs>
              <!-- Match the darker pen to the bus stop sketch. Each row sums to one so neutral ink stays neutral. -->
              <filter id="nm-study-ink" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values="2.4 -1.4 0 0 0
                                                     .22  .78 0 0 0
                                                     .50 -.50 1 0 0
                                                       0    0 0 1 0"/>
              </filter>
            </defs>
          </svg>
          <div class="nm-five">${study.map(([src,caption,alt])=>image(src,caption,'',alt)).join('')}</div>
        </div>
      </div>
      <div class="nm-begin">
        <h3>Personal experience</h3>
        <p>When I was in elementary school, a boy my age kept touching me. I asked him to stop, but he acted as if he couldn’t hear me. I felt embarrassed. I told my mother, and neither of us knew what to do next.</p>
        <p>One day on the subway, he put his hand on my shoulder. A Black woman saw him, told him firmly that what he was doing was wrong, and <strong>asked how I felt</strong>. I felt relieved. Hearing someone else say it was wrong helped me <strong>trust my own discomfort</strong>. She showed me the kind of bystander I want to be.</p>
        <p>That moment led me to create <em>NOT&nbsp;MINE</em>, where players can decide what help they would welcome and practice offering it to someone else.</p>
      </div>
      <section class="nm-literature" aria-labelledby="nm-literature-title">
        <h3 id="nm-literature-title">Research and design decisions</h3>
        <p>I revisited three design decisions in light of research on autonomy and support.</p>
        <div class="nm-readings">
          <div>
            <h4>${pic('assets/not-mine/piece-cushion.png')}Bodily autonomy</h4>
            <p>To measure bodily autonomy, UNFPA asks women whether they can refuse sex and who makes decisions about contraception and health care. I wondered how a child could <strong>set a boundary</strong> before she could explain her discomfort. In the first story, she can say no or put a cushion between herself and her playmate.</p>
            <a class="nm-follow" href="https://www.unfpa.org/sowp-2021/measure" target="_blank" rel="noopener noreferrer">UNFPA (2021)</a>
          </div>
          <div>
            <h4>${pic('assets/not-mine/piece-phone.png')}Bystander intervention</h4>
            <p>A review of 15 studies on campus sexual assault prevention examined bystanders’ confidence, intentions and actions separately. I wanted players to explore the <strong>gap between willingness and action</strong>. In the subway storyboard, players draw a passenger’s attention away from her phone. She notices the protagonist’s distress and intervenes.</p>
            <a class="nm-follow" href="https://pubmed.ncbi.nlm.nih.gov/30264210/" target="_blank" rel="noopener noreferrer">Kettrey &amp; Marx (2019)</a>
          </div>
          <div>
            <h4>${pic('assets/cases/p2-cast-umbrella.png')}Support after disclosure</h4>
            <p>A review of 51 studies found that survivors who faced controlling reactions after disclosing violence reported greater distress. I considered how to offer support without taking over. In <em>After the Rain</em>, a friend waits outside the bars under a red umbrella, leaving the protagonist to decide <strong>when to open up</strong>.</p>
            <a class="nm-follow" href="https://pubmed.ncbi.nlm.nih.gov/31260816/" target="_blank" rel="noopener noreferrer">Dworkin, Brill &amp; Ullman (2019)</a>
          </div>
        </div>
      </section>
      <div class="nm-paper-study">
        <h3>Choosing the form</h3>
        <p>I took inspiration from <strong>children’s interactive picture books</strong> to make a difficult subject easier to approach. With three familiar gestures, players of different ages can discover how a piece of paper changes a story.</p>
        <div class="nm-gestures">
          <svg class="nm-defs" aria-hidden="true" width="0" height="0"><defs>
            <path id="nm-book-pages" d="M7 22l1 53q35-5 58 6 20-10 59-7l1-52M66 76V23Q41 9 12 17v51q32-4 54 8 19-11 54-8V17q-27-8-54 6"/>
            <path id="nm-book-friend" d="M28 43c-9-5-5-17 3-17s10 12 2 17l8 16H20Z"/>
          </defs></svg>
          ${gestures.map(({action,title,subject,description,art,still,videoVersion})=>`<figure>
            <figcaption>
              <svg aria-hidden="true" viewBox="0 0 134 88"><use href="#nm-book-pages"/>${art}</svg>
              <span><strong>${e(title)}</strong><span>${e(description)}</span></span>
            </figcaption>
            <div class="nm-gesture-film">
              ${still}
              <video id="nm-clip-${action}" muted playsinline preload="none" src="assets/not-mine/gesture-${action}.mp4${videoVersion?'?v='+videoVersion:''}" aria-label="${e(description)}"></video>
              <button type="button" data-gesture="${e(subject)}" aria-controls="nm-clip-${action}" aria-label="Play the ${e(subject)} demonstration">
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path class="nm-film-play" d="M12 8.5 24 16 12 23.5Z"/>
                  <path class="nm-film-pause" d="M10 9h4v14h-4zm8 0h4v14h-4z"/>
                </svg>
              </button>
            </div>
          </figure>`).join('')}
        </div>
      </div>`);
    const scenes = [
      {
        key:'home',name:'At Home',
        ask:'What if a friend uses my trust to get too close?',
        context:'This story grew out of my childhood experience with a boy my age. I chose a family living room to show how a playmate can exploit <strong>a child’s trust</strong> in a place where she expects to feel safe.',
        cast:[
          ['girl-color','Protagonist',"A neat bob and a little round collar frame her face. She’s shy and eager to please, with her hands folded in her lap.","I drew her for children who <strong>know a touch feels wrong</strong> before they have the words to explain why."],
          ['playmate','Playmate',"I gave him neatly parted hair, a red T-shirt and a friendly smile so he would look like someone a child would trust.","He takes advantage of <strong>the protagonist’s trust</strong> by passing off unwanted touching as play while she is still learning what she can refuse."],
          ['mother','Mother',"Her low bun, soft pink blouse and tailored brown trousers give her a calm, reassuring presence.","I placed her in another room to show how even a caring, dependable parent can <strong>miss signs of a child’s distress</strong> while busy with everyday tasks."]
        ]
      },
      {
        key:'subway',name:'On the Subway',
        ask:'How can I respond to unwanted touch in a crowded space?',
        context:'A friend told me about a man on a bus who pressed close and mocked her when she asked for more space. I moved the story to a crowded subway car to show how someone can <strong>pass off deliberate contact as an accident</strong>.',
        cast:[
          ['older-woman','Protagonist',"Her silver bob suggests her age. The delicate cream collar on her burgundy dress reflects the care she takes with her appearance.","Cautious by nature, she shows little of her unease. I wanted to draw attention to how easily people overlook <strong>sexual harassment of older women</strong>."],
          ['subway-man','Man',"His hair is swept to one side. In a burgundy polo and pale trousers, he blends in with the other commuters.","He uses the crowded carriage to <strong>pass off unwanted touch as an accident</strong>. The protagonist worries that others might believe him."],
          ['passerby','Bystander',"I gave her a high bun, a bright pink dress and an upright stance to convey <strong>confidence and independence</strong>.","I based her on the stranger who spoke up for me. Her phone holds her attention at first, showing how easily even a willing bystander can miss the signs."]
        ]
      },
      {
        key:'party',name:'At a Party',
        ask:'What if someone I know ignores my refusal?',
        context:'In a sex education class at university, we discussed parties where everyone knows each other and people have been drinking. I wondered how often friends <strong>mistake pressure for flirting</strong> and hesitate to step in.',
        cast:[
          ['party-protagonist','Protagonist',"She’s full-figured and loves fashion. She wears her auburn hair in soft waves and matches her heels to her flared pink dress.","I wanted to challenge the idea that dressing more plainly could prevent harassment. Whatever she wears, <strong>the person who ignores her refusal</strong> is responsible."],
          ['acquaintance','Acquaintance',"I gave her sleek dark hair, a fitted top and high-waisted yellow trousers to convey confidence and style.","I wanted to challenge the idea that the protagonist <strong>should feel flattered</strong> by unwanted attention from someone attractive. That assumption dismisses her discomfort and her right to say no."],
          ['friend','Friend',"His pink shirt matches the protagonist’s dress, and his yellow shorts echo the other guest’s trousers. I used these colors to suggest a shared social circle.","He represents both <strong>the support a friend can offer</strong> and the hesitation a bystander may feel when they know both people involved."]
        ]
      },
      {
        key:'rain',name:'After the Rain',
        ask:'How do I stop blaming myself for what happened?',
        context:'I wanted the final story to stay with the protagonist after the harassment. Other people’s judgments can turn into <strong>self-blame</strong>. She deserves time to care for herself and to open up when she feels ready.',
        cast:[
          ['rain-girl','Protagonist',"I drew her with blunt bangs, a pale pink top and light yellow shoes. She pulls her knees to her chest as if giving herself a hug.","I wanted this gesture to show how vulnerable she feels. Even as she wonders what she did wrong, she is finding <strong>a way to comfort herself</strong>."],
          ['monster','Monster',"Two bright eyes peer out from a dark silhouette. It towers over the seated protagonist.","The monster gives a voice to <strong>her own self-blame</strong> and to the judgments of people who know little about what happened."],
          ['umbrella','Friend',"Her hair is tied in a low ponytail. She waits patiently outside the bars under a red umbrella, watching her friend through the rain.","She represents friends and family who <strong>wait without pressing for answers</strong>. They stay close, ready to listen and offer comfort when a survivor feels able to open up."]
        ]
      }
    ];
    // Coordinates on the 16:9 frame at the first player decision, in percent.
    const propsByScene = {
      home:[
        ['door','Door',[21.6,10.6,19.1,65.9],"The protagonist can <strong>bring her mother into the room</strong> by removing the door. She can ask for help before she’s ready to explain what happened."],
        ['cushion','Cushion',[48.2,50,11.7,22.6],"Slipping a cushion between two people creates a soft barrier. It gives the protagonist <strong>an indirect way to set a boundary</strong>."],
        ['mouth','Mouth',[40.4,76,5.5,11.5],"The mouth stands for <strong>speaking up for herself</strong>. She can name what feels wrong, say no or ask someone she trusts for help."]
      ],
      subway:[
        ['mouth','Mouth',[92.6,62.7,5.6,11.3],"A player can place the mouth on the protagonist or on the man she addresses. Either way, <strong>she tells him to stop</strong>."],
        ['phone','Phone',[42.4,61.3,3.7,7.6],"The phone holds the younger rider’s attention. Lifting it changes <strong>what the bystander notices</strong>. In this storyboard, she looks up and intervenes."],
        ['train','Doors',[7.8,22.9,24.6,61.8],"Sliding the doors apart gives the protagonist <strong>a way to leave</strong>. I wanted her to be able to put distance between herself and the man without having to confront him."]
      ],
      party:[
        ['friend','Friend',[4.7,26.8,17.1,69.7],"Moving the paper figure closer makes the <strong>reassurance of a friend’s presence</strong> visible. He can stand beside her and let her decide what help she wants."],
        ['mouth','Mouth',[33.2,31.2,4.3,8.6],"The mouth gives the protagonist a voice in a room full of people she knows. Speaking up can mean <strong>insisting on a boundary</strong> or asking a friend to stand with her."],
        ['door','Door',[46.8,20.4,14.3,50.2],"The door marks the threshold between the party and a more private room. The protagonist can <strong>choose her own exit</strong> when someone tries to lead her away."],
        ['lamp','Lamp',[72.25,-25,11.1,68.6],"From across the room, it looks like they’re holding hands. The light <strong>reveals the acquaintance’s grip</strong> as the protagonist tries to pull away."]
      ],
      rain:[
        ['cross','Cross',[39.1,68.1,10.5,18.8],"Moving the red cross from her arms onto the monster lets her <strong>reject the blame</strong>. I drew a bandage on the back so the player could offer her care with the same piece of paper."],
        ['bandage','Bandage',null,"Turn the paper over and the same two strokes become a bandage. When the player places it on her folded arms, she begins to calm down. She can <strong>care for herself</strong> while the monster is still there."],
        ['cloud','Rain cloud',[30.5,4.7,26.2,28.9],"It rains only over the protagonist. The cloud makes <strong>her lingering sadness</strong> visible, even when the rest of the world seems to have moved on."],
        ['bar','Bar',[65.9,-1.8,4.2,96.3],"I made one bar removable so <strong>the invitation comes from her</strong>. Rolling it up opens a path for the friend who has been waiting outside."]
      ]
    };
    const hitAreas={
      home:[[55,26,16.4,51.5],[68.4,23.5,17.1,60.6],[22.5,14.4,17.15,60.357]],
      subway:[[53,30.6,17.5,61.2],[67.5,26.8,15.6,65.6],[36.8,18,15.6,78]],
      party:[[76.2,24,16.5,63],[63,24.5,16.5,61.5],null],
      rain:[[36.7,41.7,17.4,48.2],[1.3,9,31.7,64.5],[67,12,32.5,79]]
    };
    // The optional last pair offsets a pin by a fraction of its own diameter.
    // Small props keep the badge against their edge at every screen size.
    const markerPoints={
      home:[[57.4,30.5],[82.8,29],[25.7,19.3],[30.6,25],[49.6,54],[45.2,80.6,38,-12]],
      party:[[84.7,25.4],[69.2,27.1],null,[8.2,29.5],[33.9,33.8,-35,-15],[51,28.1],[74.2,8.3,-12,0]],
      rain:[[40.2,44.4],[15.1,17.7],[90.1,22],[48.7,73.7,32,0],null,[54,13.5],[68.9,52]]
    };
    const scenesAlt = {
      home:'The protagonist sits beside her playmate on the sofa. The paper door opens to reveal her mother.',
      subway:'A man stands close to the protagonist. The bystander looks down at her phone.',
      party:'An acquaintance holds the protagonist’s hand. A movable paper friend stands across the room.',
      rain:'The protagonist sits under a cloud, between a dark figure and a friend holding an umbrella.'
    };
    const castPic = id => pic('assets/cases/p2-cast-'+id+'.png');
    // Trace the missing edge in the source cushion's 252 × 272 coordinates.
    // All three sizes (stage, prop list and detail) share the same silhouette.
    const cushion = `<svg class="nm-cushion-art" viewBox="0 0 252 272" aria-hidden="true">
      <image href="assets/not-mine/piece-cushion.png" width="252" height="272"/>
      <path fill="none" stroke="#944839" stroke-width="2.3" stroke-linejoin="round"
        d="M7 36Q5 27 17 32L49 49C89 60 119 32 150 20Q168 3 172 3Q177 5 180 15C195 38 208 35 219 65Q226 82 219 106Q214 119 224 132C237 150 254 191 246 197C229 188 211 218 142 225Q110 251 90 253Q61 282 39 257Q33 251 40 234Q44 220 26 183Q7 143 20 80Q19 72 7 36Z"/>
    </svg>`;
    const piece = id => id==='cushion' ? cushion : id==='friend' ? castPic('friend') :
      id==='train' ? piece('train-r')+piece('train-l') :
      ['cross','bandage'].includes(id) ? prop(id) : pic(`assets/not-mine/piece-${id}.png`);

    // The transparent handwriting stays in the sketch coordinates as the drawing scales.
    const annotations={
      home:{
        caption:'Removing the paper door reveals the protagonist’s mother.',
        marks:[[187,186,61,108],[310,213,42,38],[369,205,14,9]],
        lines:'M96 183Q104 164 131 159l-9 -3 M131 159l-7 7 M303 111Q309 149 358 194l-4 -10 M358 194l-11 -2 M407 409Q302 361 304 255l-5 10 M304 255l7 9',
        labels:[['door','lets mom in',10.4,23.4,11.7,['lets','mom-in']],['mouth','a way to say no',41,18,24,['note2-home']],['cushion','gives her more space',55,101,41,['note-home']]]
      },
      subway:{
        caption:'Lifting the phone draws the bystander’s attention to the encounter.',
        marks:[[499,309,35,30],[410,128,34,94],[256,120,31,14]],
        lines:'M523 -11Q475 5 442 62l1 -11 M442 62l10 -5 M405 409Q457 389 482 337l-8 6 M482 337l2 10 M161 -10Q142 57 221 115l-4 -10 M221 115l-11 -2',
        labels:[['train','leave',78,-17,16,['leave']],['phone','a rider looks up',42,99,34,['note2-subway']],['mouth','she tells him to stop',7,-14,43,['note-subway']]]
      },
      party:{
        caption:'The lamp reveals a grip that looks like handholding from across the room.',
        marks:[[121,246,38,100],[314,149,29,28],[338,164,55,87],[518,191,15,21]],
        lines:'M145 406Q118 380 122 345l-5 9 M122 345l6 9 M161 -9Q164 100 282 145l-8 -9 M282 145l-11 2 M445 -12Q385 -7 354 76l-2 -11 M354 76l8 -7 M490 406Q602 319 536 204l1 11 M536 204l10 6',
        labels:[['friend','offers company',7,99,32,['note-party']],['mouth','a call for help',11,-13,30,['note2-party']],['door','a way out',64,-16,24,['a-way','out']],['lamp','reveals the grip',55,98,35,['reveals','the-grip']]]
      },
      rain:{
        caption:'Removing a bar lets the protagonist invite her friend in.',
        marks:[[247,112,98,62],[241,286,27,30],[364,188,20,153,0]],
        lines:'M199 301Q210 293 214 291l-9 -2 M214 291l-4 8 M389 16Q361 19 360 36l-4 -7 M360 36l7 -4',
        labels:[['cloud','distress',30,22,20,['distress']],['cross','rejects blame',10,71,23,['note-rain']],['bar','lets a friend in',66,-1,30,['note2-rain']]]
      }
    };
    const sketch=s=>{
      const study=annotations[s.key];
      return `<figure class="nm-pencil-study">
        <div class="nm-blueprint">
          ${pic(file('pencil-'+s.key),'Early composition study for '+s.name)}
          <svg viewBox="0 0 600 412" preserveAspectRatio="none" aria-hidden="true">
            ${study.marks.map(([x,y,w,h,angle=-5])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${angle} ${x} ${y})"/>`).join('')}
            <path d="${study.lines}"/>
          </svg>
          ${study.labels.map(([id,note,x,y,w,words])=>`<span class="nm-hand nm-hand-${id}" style="left:${x}%;top:${y}%;width:${w}%" role="img" aria-label="${e(note)}">${words.map(word=>pic('assets/not-mine/'+(word.startsWith('note')?word:'ink-'+word)+'.png')).join('')}</span>`).join('')}
        </div>
        <figcaption>Pencil study for <i>${e(s.name)}</i>, 2026. ${study.caption}</figcaption>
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
    // Keep the printed room in shadow outside the cone. Reuse the two
    // character outlines so the light falls behind them, clear of their faces.
    const stageEffects = {
      party:`<svg class="nm-light" viewBox="0 0 1000 562.5" aria-hidden="true">
        <defs>
          <g id="nm-guests" transform="scale(.52083333)" fill-rule="evenodd">
            <path d="${outlines.acquaintance}"/>
            <path d="${outlines['party-protagonist']}"/>
          </g>
          <path id="nm-light-cone" d="M732 62Q778 53 824 62L970 474Q778 514 586 474Z"/>
          <linearGradient id="nm-beam" x1="0" y1="0" x2="0" y2="1">
            <stop stop-color="#fff3ad" stop-opacity=".65"/>
            <stop offset=".32" stop-color="#ffedac" stop-opacity=".24"/>
            <stop offset=".8" stop-color="#ffebb0" stop-opacity=".1"/>
            <stop offset="1" stop-color="#ffeb9d" stop-opacity=".17"/>
          </linearGradient>
          <radialGradient id="nm-bulb">
            <stop stop-color="#fffbd7"/>
            <stop offset=".32" stop-color="#fff3a9" stop-opacity=".78"/>
            <stop offset="1" stop-color="#ffec83" stop-opacity="0"/>
          </radialGradient>
          <filter id="nm-soft-light"><feGaussianBlur stdDeviation="3"/></filter>
          <mask id="nm-room-shade">
            <rect width="1000" height="563" fill="white"/>
            <g filter="url(#nm-soft-light)" fill="black">
              <use href="#nm-light-cone"/>
              <ellipse cx="778" cy="474" rx="192" ry="23"/>
            </g>
            <use href="#nm-guests" fill="black"/>
          </mask>
          <mask id="nm-cast-light">
            <rect width="1000" height="563" fill="white"/>
            <use href="#nm-guests" fill="#404040"/>
          </mask>
        </defs>
        <rect width="1000" height="563" mask="url(#nm-room-shade)" fill="#271d35" opacity=".37"/>
        <g mask="url(#nm-cast-light)">
          <use href="#nm-light-cone" fill="url(#nm-beam)" filter="url(#nm-soft-light)"/>
          <ellipse fill="#fff1b2" opacity=".15" cx="778" cy="474" rx="192" ry="23"/>
        </g>
        <use href="#nm-guests" fill="#ffdfa1" opacity=".05"/>
        <ellipse fill="url(#nm-bulb)" cx="778" cy="62" rx="61" ry="33"/>
        <ellipse fill="#fffcdc" cx="778" cy="62" rx="15.7" ry="7"/>
      </svg>`,
      rain:`<svg class="nm-dry" viewBox="0 0 1920 1080" aria-hidden="true">
        <g fill="#e0e0e0">
          <path d="M611 532h33v54h-33z M687 331h44v43h-44z M859 362h35v57h-35z M977 331h42v38h-42z M1047 530h33v55h-33z M1103 389h36v56h-36z M1103 724h36v57h-36z M686 654h25l16 25v30h-41z M772 491l16-22 8 8-20 15Z M1003 684l13-4 2 17-12 3Z"/>
          <path d="M600 331h17v60h-17z M600 668h12l6 57h-18Z"/>
        </g>
        <path fill="#535353" d="M605 485Q626 564 619 594Q617 641 605 684Z"/>
        <path fill="#666" d="M574 330h31v57q-16 0-31-6Z M771 829l7 2q5 13 25 10l3 20-38-3Z"/>
        <path fill="#8c8c8c" d="M574 666h25v59h-25z M832 363h23v59h-23z M1071 525h24v65h-24z"/>
        <path fill="#f9f9f9" d="M599 666h6v59h-6z M855 363h6v59h-6z"/>
        <path d="M605.4 327v62m0 273v63m256.1-364v61m209.4 105v64m32.2-207v64m0 271v62" stroke="#292929" stroke-width="1.65"/>
      </svg>`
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
    // The same paper mouth appears in several storyboards. Only its subway
    // placement has a camera callback in the installation.
    const cameraProps = {home:['door'],subway:['mouth'],party:['friend'],rain:['cross','bandage']};
    const scenePanel = s => {
      const pieces=propsByScene[s.key];
      const group='inspect-'+s.key;
      const people=s.cast.map(([id,label,visual,intent],i)=>[id,label,hitAreas[s.key][i],visual,intent]);
      const choices=[...people,...pieces];
      // The cross and bandage share one physical piece and one detail view.
      const front=choices.findIndex(([id])=>id==='cross');
      const back=choices.findIndex(([id])=>id==='bandage');
      const profiles=choices.map((_,i)=>i).filter(i=>i!==back);
      const figureFor=i=>i<3?castPic(choices[i][0]):piece(choices[i][0]);
      const reversiblePaper=kind=>`<span class="nm-paper-faces ${kind}" aria-hidden="true">
        <span>${figureFor(front)}</span><span hidden>${figureFor(back)}</span>
      </span>`;
      const control=(i,visual=false)=>{
        const [id,label,area]=choices[i];
        const person=i<3;
        const prefix=person?'Character':'Prop';
        const panel=profiles.indexOf(i===back?front:i);
        const data=`data-item="${i}" ${person?'':'data-piece="'+id+'" '}aria-controls="nm-${group}-${panel}" aria-pressed="${i===0}"`;
        if(!visual)return `<button type="button" ${data}>${figureFor(i)}<span>${label}</span></button>`;
        if(!area)return '';
        const [x,y,w,h]=area;
        const [mx,my,dx=0,dy=0]=markerPoints[s.key]?.[i]||[];
        const marker=mx==null?'':`<i aria-hidden="true" class="nm-marker" style="--pin-x:${((mx-x)/w*100).toFixed(2)}%;--pin-y:${((my-y)/h*100).toFixed(2)}%;transform:translate(${dx-50}%,${dy-50}%);--beat:${i*.12}s"></i>`;
        const art=id==='mother'?motherArt():person?outline(id,area):
          id==='bar'?`<span class="nm-bar-strip" aria-hidden="true">
            <span class="nm-bar-stock">${piece('bar')}</span>
            <svg class="nm-roll" viewBox="0 0 52 30">
              <defs>
                <linearGradient id="nm-coil" x2="0" y2="1">
                  <stop stop-color="#a9564f"/><stop offset=".3" stop-color="#db9080"/>
                  <stop offset=".46" stop-color="#edb5a7"/><stop offset=".57" stop-color="#bd6a5e"/>
                  <stop offset="1" stop-color="#773b36"/>
                </linearGradient>
              </defs>
              <g stroke="#61312e" stroke-width="1.8">
                <path d="M10 2H41V28H10C-1 28-1 2 10 2Z" fill="url(#nm-coil)"/>
                <ellipse cx="41" cy="15" rx="9" ry="13" fill="#f1b9aa"/>
                <g transform="translate(41 15) scale(.69 1)">
                  <path class="nm-coil-edge" fill="none" stroke-width="2.1" stroke-linecap="round"
                    d="M0-12C-13-12-16 9-1 10C10 11 11-6 0-6C-7-6-7 4 0 4Q3 4 2 0"/>
                </g>
              </g>
            </svg>
          </span>`:
          i===front?reversiblePaper('nm-token'):figureFor(i);
        return `<button type="button" class="nm-hit nm-hit-${id}" ${data}${id==='mother'?' id="nm-doorway-mother"':''} aria-label="${prefix}, ${label}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">${art}${marker}</button>`;
      };
      const kind=i=>i<3?'Character':cameraProps[s.key].includes(choices[i][0])?'Camera input':'Web storyboard';
      const profile=i=>{
        const [,label,,visual,intent]=choices[i];
        if(i===front && back!==-1)return `
          <button class="nm-flip" type="button" data-front="${front}" data-back="${back}">
            <span class="nm-model-art" aria-hidden="true">
              ${reversiblePaper('nm-flip-piece')}
            </span>
            <span class="nm-flip-action">Flip to see the other side</span>
          </button>
          <div class="nm-sides">
            ${[front,back].map(side=>`<div class="nm-profile" data-side="${side}" ${side===back?'hidden':''}>
              <h4>${choices[side][1]}</h4><span class="nm-kind">${kind(side)}</span><p>${choices[side][3]}</p>
            </div>`).join('')}
          </div>`;
        return `
          <div class="nm-model-art">${figureFor(i)}</div>
          <div class="nm-profile">
            <h4>${label}</h4>
            <span class="nm-kind">${kind(i)}</span>
            <p>${visual}</p>${intent?`<p>${intent}</p>`:''}
          </div>`;
      };
      const cue=markerPoints[s.key]?'<i class="nm-marker" aria-hidden="true"></i> ':'';
      return `<div class="nm-scene nm-view-${s.key}${s.key==='home'?' nm-door-shut':''}" data-inspector>
        <div class="nm-question">
          <h3>${s.ask}</h3><p>${s.context}</p>
        </div>
        <div class="nm-inspection">
          <div class="nm-picture">
            <div class="nm-frame" role="group" aria-label="${s.name} opening scene">
              ${pic(file('ready-'+s.key),scenesAlt[s.key])}
              ${stageEffects[s.key]||''}
              ${choices.map((_,i)=>control(i,true)).join('')}
            </div>
            <p class="nm-guide"><span>${cue}Click a prop to try it or a character to read their story</span><span>${cue}Tap a prop to try it or a character for their story</span>${s.key==='home'?'<button class="nm-toggle-door" type="button" aria-expanded="false" aria-controls="nm-doorway-mother">Open the door</button>':''}</p>
          </div>
          <div class="nm-reading">
            ${panels(group,profiles,profile)}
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
      </div>`;
    };
    // Each handle sits on its pivot. The second point follows the attached limb.
    const poseJoints = [
      ["f1","right shoulder",882.68,599.04,838.09,666.61,-30,57,34],
      ["f2","right elbow",838.09,666.61,824,717,-97,16,-54],
      ["f9","right wrist",824,717,827,751,-43,36,-31],
      ["f3","left shoulder",939.17,595.93,1020.98,611.39,-5,47,31],
      ["f4","left elbow",1020.98,611.39,1069,621,-51,41,-46],
      ["f10","left wrist",1069,621,1079,589,-40,34,29],
      ["f5","right hip",889.39,719.58,887.59,778.19,-6,28,20],
      ["f6","right knee",887.59,778.19,886,839,-13,23,16],
      ["f11","right ankle",886,839,925,857,-24,20,-20],
      ["f7","left hip",943.96,719.58,946.45,778.19,-28,6,-20],
      ["f8","left knee",946.45,778.19,945,839,-23,13,-16],
      ["f12","left ankle",945,839,983,857,-25,22,19],
      ["s1","far shoulder",1338.78,585.46,1276.61,599.04,-59,14,-32],
      ["s7","far elbow",1276.61,599.04,1232,622,-29,63,39],
      ["s9","far wrist",1232,622,1207,643,-44,43,33],
      ["s2","near shoulder",1371.23,585.46,1307.95,633.96,-54,22,-23],
      ["s3","near elbow",1307.95,633.96,1256,640,-24,24,22],
      ["s10","near wrist",1256,640,1222,635,-38,45,-30],
      ["s4","far hip",1389.41,723.69,1394.11,787.72,-31,10,-21],
      ["s8","far knee",1394.11,787.72,1397,849,-54,6,-32],
      ["s11","far ankle",1397,849,1354,868,-20,25,21],
      ["s5","near hip",1343.76,729.06,1341.27,787.67,-8,64,42],
      ["s6","near knee",1341.27,787.67,1340,849,-64,5,-36],
      ["s12","near ankle",1340,849,1305,868,-23,28,-18]
    ];
    const design = chapter('nm-scenes',`
      ${part('Character design','I wanted players to empathize with each protagonist without feeling overwhelmed by what happens to her. To create that <strong>aesthetic distance</strong>, I drew the characters in a <strong>chibi style</strong>, just 2½ heads tall. Their large eyes and simple silhouettes make a sideways glance or a small step back easy to read.')}
      <div class="nm-draw">
        <figure>${pic('assets/not-mine/study-drawing.png','Pencil study of the protagonist with notes about her proportions, eyes and hands.')}<figcaption>Early concept sketches</figcaption></figure>
        <figure class="nm-joint-art"><div class="nm-pose-study">
            <svg xmlns="http://www.w3.org/2000/svg" class="nm-pose-study-stage" viewBox="697 248 830 677" role="group" aria-label="Grayscale joint studies in front and profile views">
              <g stroke="#231815" stroke-width="2" stroke-linejoin="round" pointer-events="none" aria-hidden="true">
                <path fill="#515050" d="M913.5 599.04 C913.5 616.07 899.7 629.87 882.68 629.87 C865.65 629.87 851.85 616.07 851.85 599.04 C851.85 582.02 865.65 568.22 882.68 568.22 C899.7 568.22 913.5 582.02 913.5 599.04 Z"/>
                <path fill="#515050" d="M969.99 595.93 C969.99 612.95 956.19 626.75 939.17 626.75 C922.14 626.75 908.34 612.95 908.34 595.93 C908.34 578.9 922.14 565.1 939.17 565.1 C956.19 565.1 969.99 578.9 969.99 595.93 Z"/>
                <g data-bone="f3">
                  <path fill="#515050" d="M962.77 574.54 C962.77 574.54 1010.09 591.66 1028.84 602.8 L1020.25 622.89 C1020.25 622.89 969.27 612.93 965.34 609.35 C961.42 605.77 962.77 574.54 962.77 574.54 Z"/>
                  <g data-bone="f4">
                    <g data-bone="f10">
                      <path fill="#ffffff" d="M1063.86 616.61 C1063.86 616.61 1064.32 592.33 1074.79 586.52 C1085.25 580.72 1086.34 600.49 1086.34 600.49 C1086.34 600.49 1085.57 621.53 1076.16 628.9 C1066.76 636.26 1063.86 616.61 1063.86 616.61 Z"/>
                    </g>
                    <path fill="#515050" d="M1021.36 599.04 C1021.36 599.04 1067.7 609.4 1072.95 614.08 C1074.4 615.38 1070.07 631.36 1070.07 631.36 C1070.07 631.36 1026.58 626.03 1020.93 623.61 C1015.28 621.19 1021.36 599.04 1021.36 599.04 Z"/>
                  </g>
                  <path fill="#515050" d="M1033.32 611.39 C1033.32 618.21 1027.79 623.73 1020.98 623.73 C1014.16 623.73 1008.63 618.21 1008.63 611.39 C1008.63 604.57 1014.16 599.04 1020.98 599.04 C1027.79 599.04 1033.32 604.57 1033.32 611.39 Z"/>
                </g>
                <path fill="#515050" d="M882.68 559.87 C882.68 559.87 859.12 574.24 860.51 637.3 C861.9 700.36 860.46 689.2 860.46 689.2 L971.51 689.96 C971.51 689.96 963.94 599.84 953.67 580.93 C942.12 559.66 944.74 564.6 944.74 564.6 C944.74 564.6 924.6 539.91 882.68 559.87 Z"/>
                <path fill="#777575" d="M859.99 689.96 L971.69 689.96 C971.69 689.96 975.71 723.09 952.82 742.96 C929.93 762.84 897.41 752 897.41 752 C897.41 752 863.53 751.39 859.99 689.96 Z"/>
                <path fill="#777575" d="M971.95 719.58 C971.95 735.04 959.42 747.57 943.96 747.57 C928.51 747.57 915.98 735.04 915.98 719.58 C915.98 704.12 928.51 691.59 943.96 691.59 C959.42 691.59 971.95 704.12 971.95 719.58 Z"/>
                <path fill="#777575" d="M917.37 719.58 C917.37 735.04 904.84 747.57 889.39 747.57 C873.93 747.57 861.4 735.04 861.4 719.58 C861.4 704.12 873.93 691.59 889.39 691.59 C904.84 691.59 917.37 704.12 917.37 719.58 Z"/>
                <g data-bone="f5">
                  <g data-bone="f6">
                    <path fill="#777575" d="M867.71 784.82 L908.38 780.68 C908.38 780.68 909.05 821.54 900.81 843.36 L869.99 838.23 C869.99 838.23 864.72 819.22 867.71 784.82 Z"/>
                    <g data-bone="f11">
                      <path fill="#373838" d="M870.68 835.18 C870.68 835.18 862.57 855.56 870.68 867.56 C878.79 879.56 920.43 876.76 925.8 870.76 C931.17 864.76 934.03 853.56 925.8 837.97 C925.8 837.97 912.44 826.78 899.01 837.17 C885.59 847.57 870.68 835.18 870.68 835.18 Z"/>
                    </g>
                  </g>
                  <path fill="#777575" d="M913.5 710.17 C913.5 710.17 916.86 727.14 906.17 775.95 C906.17 775.95 904.3 781.8 896.79 787.71 C889.27 793.61 868.71 769.85 868.71 769.85 C868.71 769.85 858.39 721.93 865.46 716.44 C865.46 716.44 891.95 710.99 913.5 710.17 Z"/>
                  <path fill="#777575" d="M908.34 778.19 C908.34 789.65 899.05 798.93 887.59 798.93 C876.13 798.93 866.85 789.65 866.85 778.19 C866.85 766.73 876.13 757.44 887.59 757.44 C899.05 757.44 908.34 766.73 908.34 778.19 Z"/>
                </g>
                <g data-bone="f7">
                  <g data-bone="f8">
                    <path fill="#777575" d="M926.57 785.82 L967.24 781.68 C967.24 781.68 967.9 822.54 959.67 844.36 L928.85 839.23 C928.85 839.23 923.57 820.22 926.57 785.82 Z"/>
                    <g data-bone="f12">
                      <path fill="#373838" d="M928.65 835.18 C928.65 835.18 920.54 855.56 928.65 867.56 C936.76 879.56 978.41 876.76 983.77 870.76 C989.14 864.76 992 853.56 983.77 837.97 C983.77 837.97 970.41 826.78 956.99 837.17 C943.56 847.57 928.65 835.18 928.65 835.18 Z"/>
                    </g>
                  </g>
                  <path fill="#777575" d="M971.46 711.78 C971.46 711.78 974.82 728.75 964.13 777.55 C964.13 777.55 962.26 783.4 954.75 789.31 C947.23 795.21 926.67 771.45 926.67 771.45 C926.67 771.45 916.35 723.53 923.41 718.05 C923.41 718.05 949.91 712.59 971.46 711.78 Z"/>
                  <path fill="#777575" d="M967.2 778.19 C967.2 789.65 957.91 798.93 946.45 798.93 C934.99 798.93 925.71 789.65 925.71 778.19 C925.71 766.73 934.99 757.44 946.45 757.44 C957.91 757.44 967.2 766.73 967.2 778.19 Z"/>
                </g>
                <g data-bone="f1">
                  <path fill="#515050" d="M851.88 593.99 C851.88 593.99 832.44 640.4 827.94 661.74 L848.54 669.04 C848.54 669.04 875.73 624.77 875.76 619.46 C875.78 614.15 851.88 593.99 851.88 593.99 Z"/>
                  <g data-bone="f2">
                    <g data-bone="f9">
                      <path fill="#ffffff" d="M833.5 720.89 C833.5 720.89 840.91 744.02 832.89 752.9 C824.86 761.77 817.44 743.42 817.44 743.42 C817.44 743.42 811.37 723.25 817.89 713.25 C824.41 703.24 833.5 720.89 833.5 720.89 Z"/>
                    </g>
                    <path fill="#515050" d="M826.54 661.59 C826.54 661.59 814.19 707.44 815.9 714.26 C816.37 716.15 832.54 719.74 832.54 719.74 C832.54 719.74 848.01 678.75 848.5 672.62 C848.98 666.49 826.54 661.59 826.54 661.59 Z"/>
                  </g>
                  <path fill="#515050" d="M850.44 666.61 C850.44 673.43 844.91 678.96 838.09 678.96 C831.27 678.96 825.75 673.43 825.75 666.61 C825.75 659.8 831.27 654.27 838.09 654.27 C844.91 654.27 850.44 659.8 850.44 666.61 Z"/>
                </g>
                <path fill="#ffffff" d="M1023.94 454.92 C1023.94 511.44 972.9 557.26 909.94 557.26 C846.98 557.26 795.94 511.44 795.94 454.92 C795.94 398.4 846.98 352.59 909.94 352.59 C915.67 352.59 936.65 351.81 959.99 362.95 C992.04 378.24 1023.94 413.3 1023.94 454.92 Z"/>
                <path fill="#ffffff" d="M1008.75 458.85 C1008.75 480.84 990.01 498.67 966.9 498.67 C943.78 498.67 925.05 480.84 925.05 458.85 C925.05 436.85 943.78 419.03 966.9 419.03 C990.01 419.03 1008.75 436.85 1008.75 458.85 Z"/>
                <path fill="#ffffff" d="M894.9 458.85 C894.9 480.84 876.16 498.67 853.05 498.67 C829.94 498.67 811.2 480.84 811.2 458.85 C811.2 436.85 829.94 419.03 853.05 419.03 C876.16 419.03 894.9 436.85 894.9 458.85 Z"/>
                <path fill="#343535" d="M1007.46 460.61 C1007.46 479.79 992.67 495.34 974.43 495.34 C956.19 495.34 941.4 479.79 941.4 460.61 C941.4 441.43 956.19 425.88 974.43 425.88 C992.67 425.88 1007.46 441.43 1007.46 460.61 Z"/>
                <path fill="#343535" d="M894.9 460.61 C894.9 479.79 880.11 495.34 861.87 495.34 C843.63 495.34 828.84 479.79 828.84 460.61 C828.84 441.43 843.63 425.88 861.87 425.88 C880.11 425.88 894.9 441.43 894.9 460.61 Z"/>
                <path fill="#d5d5d5" d="M774.96 556.98 C774.96 556.98 827.16 573.39 840.18 559.88 C840.18 559.88 844.28 538.64 832.67 529.7 C802.6 506.56 800.74 450.69 800.74 450.69 L928.51 315.59 C928.51 315.59 859.69 289.76 797.79 353.07 C778.27 373.04 766.37 425.07 763.49 459.36 C759.14 511.05 774.96 556.98 774.96 556.98 Z"/>
                <path fill="#d5d5d5" d="M966.9 366.56 C966.9 366.56 945.52 406.78 909.94 419.03 C909.94 419.03 925.89 398.84 923.58 388.36 C923.58 388.36 845.41 443.25 803.49 446.25 C803.49 446.25 791.96 509.13 811.2 534.58 C811.2 534.58 731.99 446.16 817.2 352.58 C892.05 270.37 998 326.03 1014.88 356.32 C1014.88 356.32 1037.97 369.45 1046.86 437.06 C1053.12 484.69 1051.15 472.62 1045.96 552.53 C1045.96 552.53 1035.2 574.24 992.68 562.47 C992.68 562.47 984.9 558.79 978.14 552.53 C957.89 533.79 993.4 565.43 1008.75 479.25 C1019.19 420.63 1019.02 471.14 966.9 366.56 Z"/>
                <path fill="#ffffff" d="M931.96 530.59 C931.96 535.35 924.31 539.21 914.86 539.21 C905.42 539.21 897.76 535.35 897.76 530.59 C897.76 525.83 905.42 521.98 914.86 521.98 C924.31 521.98 931.96 525.83 931.96 530.59 Z"/>
              </g>
              <g data-profile stroke="#231815" stroke-width="2" stroke-linejoin="round" pointer-events="none" aria-hidden="true">
                <path fill="#515050" d="M1369.61 585.46 C1369.61 602.48 1355.81 616.29 1338.78 616.29 C1321.75 616.29 1307.95 602.48 1307.95 585.46 C1307.95 568.43 1321.75 554.63 1338.78 554.63 C1355.81 554.63 1369.61 568.43 1369.61 585.46 Z"/>
                <g data-bone="s1">
                  <path fill="#515050" d="M1334.62 562.62 C1334.62 562.62 1285.8 578.54 1266.58 589.01 L1276.08 608.3 C1276.08 608.3 1328.93 599.25 1332.91 595.87 C1336.9 592.49 1334.62 562.62 1334.62 562.62 Z"/>
                  <g data-bone="s7">
                    <g data-bone="s9">
                      <path fill="#ffffff" d="M1235.49 630.39 C1235.49 630.39 1220.5 649.49 1208.64 647.82 C1196.79 646.15 1207.84 629.72 1207.84 629.72 C1207.84 629.72 1221.13 613.38 1233.07 613.17 C1245.01 612.96 1235.49 630.39 1235.49 630.39 Z"/>
                    </g>
                    <path fill="#515050" d="M1272.07 584.91 C1272.07 584.91 1231.11 608.93 1227.54 614.98 C1226.55 616.66 1235.56 630.56 1235.56 630.56 C1235.56 630.56 1275.34 612.2 1279.98 608.17 C1284.63 604.14 1272.07 584.91 1272.07 584.91 Z"/>
                  </g>
                  <path fill="#515050" d="M1288.95 599.04 C1288.95 605.86 1283.43 611.39 1276.61 611.39 C1269.79 611.39 1264.27 605.86 1264.27 599.04 C1264.27 592.23 1269.79 586.7 1276.61 586.7 C1283.43 586.7 1288.95 592.23 1288.95 599.04 Z"/>
                </g>
                <path fill="#515050" d="M1340.92 559.68 C1340.92 559.68 1316.86 573.21 1316.02 636.28 C1315.17 699.35 1314.13 688.14 1314.13 688.14 L1425.09 692.84 C1425.09 692.84 1420.71 602.5 1411.12 583.25 C1400.33 561.58 1402.78 566.61 1402.78 566.61 C1402.78 566.61 1383.52 541.22 1340.92 559.68 Z"/>
                <path fill="#515050" d="M1402.06 585.46 C1402.06 602.48 1388.25 616.29 1371.23 616.29 C1354.2 616.29 1340.4 602.48 1340.4 585.46 C1340.4 568.43 1354.2 554.63 1371.23 554.63 C1388.25 554.63 1402.06 568.43 1402.06 585.46 Z"/>
                <path fill="#777575" d="M1314.66 683.39 L1426.18 689.73 C1426.18 689.73 1428.3 723.03 1404.33 741.58 C1380.35 760.12 1348.49 747.45 1348.49 747.45 C1348.49 747.45 1314.71 744.92 1314.66 683.39 Z"/>
                <path fill="#777575" d="M1315.77 729.06 C1315.77 744.52 1328.3 757.05 1343.76 757.05 C1359.22 757.05 1371.74 744.52 1371.74 729.06 C1371.74 713.61 1359.22 701.08 1343.76 701.08 C1328.3 701.08 1315.77 713.61 1315.77 729.06 Z"/>
                <path fill="#777575" d="M1361.43 723.69 C1361.43 739.15 1373.96 751.68 1389.41 751.68 C1404.87 751.68 1417.4 739.15 1417.4 723.69 C1417.4 708.23 1404.87 695.7 1389.41 695.7 C1373.96 695.7 1361.43 708.23 1361.43 723.69 Z"/>
                <g data-bone="s4">
                  <g data-bone="s8">
                    <path fill="#777575" d="M1413.99 794.35 L1373.32 790.21 C1373.32 790.21 1372.66 831.07 1380.89 852.89 L1411.71 847.76 C1411.71 847.76 1416.99 828.76 1413.99 794.35 Z"/>
                    <g data-bone="s11">
                      <path fill="#373838" d="M1411.02 844.71 C1411.02 844.71 1419.14 865.1 1411.02 877.09 C1402.91 889.09 1361.27 886.29 1355.9 880.29 C1350.53 874.29 1347.67 863.1 1355.9 847.5 C1355.9 847.5 1369.26 836.31 1382.69 846.71 C1396.12 857.1 1411.02 844.71 1411.02 844.71 Z"/>
                    </g>
                  </g>
                  <path fill="#777575" d="M1368.2 719.71 C1368.2 719.71 1364.84 736.68 1375.54 785.49 C1375.54 785.49 1377.4 791.34 1384.92 797.24 C1392.43 803.14 1412.99 779.38 1412.99 779.38 C1412.99 779.38 1423.32 731.46 1416.25 725.98 C1416.25 725.98 1389.75 720.52 1368.2 719.71 Z"/>
                  <path fill="#777575" d="M1373.37 787.72 C1373.37 799.18 1382.65 808.47 1394.11 808.47 C1405.57 808.47 1414.86 799.18 1414.86 787.72 C1414.86 776.27 1405.57 766.98 1394.11 766.98 C1382.65 766.98 1373.37 776.27 1373.37 787.72 Z"/>
                </g>
                <g data-bone="s5">
                  <g data-bone="s6">
                    <path fill="#777575" d="M1361.15 795.3 L1320.48 791.16 C1320.48 791.16 1319.82 832.02 1328.05 853.84 L1358.87 848.71 C1358.87 848.71 1364.15 829.7 1361.15 795.3 Z"/>
                    <g data-bone="s12">
                      <path fill="#373838" d="M1359.07 844.66 C1359.07 844.66 1367.18 865.04 1359.07 877.04 C1350.96 889.04 1309.32 886.24 1303.95 880.24 C1298.58 874.24 1295.72 863.04 1303.95 847.45 C1303.95 847.45 1317.31 836.26 1330.74 846.65 C1344.17 857.05 1359.07 844.66 1359.07 844.66 Z"/>
                    </g>
                  </g>
                  <path fill="#777575" d="M1316.26 721.26 C1316.26 721.26 1312.9 738.23 1323.6 787.03 C1323.6 787.03 1325.46 792.88 1332.98 798.79 C1340.49 804.69 1361.05 780.93 1361.05 780.93 C1361.05 780.93 1371.38 733.01 1364.31 727.53 C1364.31 727.53 1337.82 722.07 1316.26 721.26 Z"/>
                  <path fill="#777575" d="M1320.53 787.67 C1320.53 799.13 1329.81 808.41 1341.27 808.41 C1352.73 808.41 1362.02 799.13 1362.02 787.67 C1362.02 776.21 1352.73 766.92 1341.27 766.92 C1329.81 766.92 1320.53 776.21 1320.53 787.67 Z"/>
                </g>
                <g data-bone="s2">
                  <path fill="#515050" d="M1376.7 606.32 C1376.7 606.32 1335.51 635.23 1315.63 644.19 L1304.1 625.62 C1304.1 625.62 1341.53 589.6 1346.72 588.44 C1351.9 587.28 1376.7 606.32 1376.7 606.32 Z"/>
                  <g data-bone="s3">
                    <path fill="#515050" d="M1310.21 645.59 C1310.21 645.59 1263.15 651.91 1256.61 649.33 C1254.8 648.62 1253.33 632.13 1253.33 632.13 C1253.33 632.13 1295.97 622.08 1302.12 622.39 C1308.26 622.71 1310.21 645.59 1310.21 645.59 Z"/>
                    <g data-bone="s10">
                      <path fill="#ffffff" d="M1232.36 626.64 C1232.36 626.64 1256.63 627.37 1262.36 637.78 C1268.09 648.19 1248.32 649.03 1248.32 649.03 C1248.32 649.03 1227.29 648.03 1220 638.66 C1212.71 629.28 1232.36 626.64 1232.36 626.64 Z"/>
                    </g>
                  </g>
                  <path fill="#515050" d="M1320.3 633.96 C1320.3 640.78 1314.77 646.3 1307.95 646.3 C1301.13 646.3 1295.61 640.78 1295.61 633.96 C1295.61 627.14 1301.13 621.61 1307.95 621.61 C1314.77 621.61 1320.3 627.14 1320.3 633.96 Z"/>
                </g>
                <path fill="#d5d5d5" d="M1252.77 469.76 C1252.77 469.76 1238.4 452.01 1241.27 418.24 C1244.13 384.46 1270.28 355.86 1270.28 355.86 L1313.79 355.86 L1327.76 374.04 L1252.77 469.76 Z"/>
                <path fill="#ffffff" d="M1255.17 430.73 C1255.17 430.73 1249.27 465.67 1255.95 485.03 C1255.95 485.03 1247.36 513.77 1263.86 534.55 C1288.15 559.81 1320.96 560.99 1345.65 556.15 C1371.08 551.18 1389.41 528.44 1389.41 528.44 L1386.38 433.27 L1337.84 374.04 C1320.81 377.39 1303.77 380.74 1286.74 384.09 C1282.15 386.7 1275.81 391.05 1269.84 397.97 C1261.05 408.15 1256.66 424.8 1255.17 430.73 Z"/>
                <path fill="#ffffff" d="M1346.98 454.92 C1346.98 476.91 1328.24 494.74 1305.13 494.74 C1282.01 494.74 1263.28 476.91 1263.28 454.92 C1263.28 432.92 1282.01 415.1 1305.13 415.1 C1328.24 415.1 1346.98 432.92 1346.98 454.92 Z"/>
                <path fill="#343535" d="M1329.33 458.85 C1329.33 478.03 1314.55 493.57 1296.3 493.57 C1278.06 493.57 1263.28 478.03 1263.28 458.85 C1263.28 439.67 1278.06 424.12 1296.3 424.12 C1314.55 424.12 1329.33 439.67 1329.33 458.85 Z"/>
                <path fill="#d5d5d5" d="M1273.2 368.6 C1273.2 368.6 1278.71 396.22 1376.41 457.4 C1376.41 457.4 1364.49 553.43 1340.36 575.47 C1340.36 575.47 1431.46 605.05 1471.8 574.54 C1471.8 574.54 1494.9 553.52 1492.66 436.95 C1490.04 299.97 1365.11 313.19 1365.11 313.19 C1365.11 313.19 1287.42 314.14 1269.28 349.22 C1269.28 349.22 1271.09 363.14 1273.2 368.6 Z"/>
                <path fill="#ffffff" d="M1256.88 521.92 L1276.76 518.3 C1276.76 518.3 1288.03 538.79 1276.76 545.34"/>
              </g>
              ${poseJoints.map(([id,name,x,y,tx,ty,min,max,example])=>`
                <g class="nm-pose-study-dot" tabindex="0" role="slider" aria-label="${id[0]==='f'?'Front view':'Profile'}, ${name}"
                  aria-valuemin="${min}" aria-valuemax="${max}" aria-valuenow="0" aria-valuetext="0 degrees"
                  data-joint="${id}" data-axis="${tx-x} ${ty-y}" data-example="${example}" transform="translate(${x} ${y})">
                  <circle class="nm-pose-study-target" r="21" stroke="transparent" stroke-width="8" fill="transparent" vector-effect="non-scaling-stroke"/>
                  <circle class="nm-pose-halo" r="20" fill="#f55639" stroke="#b34235" stroke-width="2" opacity="0" pointer-events="none"/>
                  <circle class="nm-pose-study-pin" r="${/wrist|ankle/.test(name)?9.5:11.5}" fill="#b34235" stroke="#fffaf4" stroke-width="4"/>
                </g>`).join('')}
            </svg>
          </div>
          <figcaption>
            Grayscale studies
            <span class="nm-pose-study-tools">Tap or drag a joint to explore how she moves</span>
          </figcaption>
        </figure>
        <figure>${pic('assets/not-mine/study-poses.png','Two views of the protagonist in her coral dress.')}<figcaption>Final design</figcaption></figure>
      </div>
      <div class="nm-faces">
        <h3>Five expressions</h3>
        <p>For each character, I drew five expressions by varying the angle of the <strong>eyebrows</strong> and the shape of the <strong>mouth</strong>.</p>
        <div class="nm-expressions">${['Neutral','Surprised','Displeased','Sad','Happy'].map(t=>`<figure>${pic('assets/not-mine/girl-'+t.toLowerCase()+'.svg','The protagonist’s '+t.toLowerCase()+' expression.')}<figcaption>${t}</figcaption></figure>`).join('')}</div>
      </div>
      <div class="nm-premise">
        <h3>Scene design</h3>
        <p>I chose three settings where people might overlook harassment. At home, a playmate can exploit <strong>trust</strong>. In a crowded subway car, deliberate contact can look accidental. At a party, friends may mistake <strong>pressure</strong> for affection. The fourth story turns to <strong>self-blame</strong> afterward. I varied the characters’ ages, body types, clothing and relationships to challenge assumptions about who might experience harassment or cause harm.</p>
      </div>
      <div id="nm-props">
        <div class="nm-pick-scene">Select a character to explore her scene</div>
        ${controls('board','Scenes',scenes.map((s,i)=>`
          <svg class="nm-scene-ring" aria-hidden="true" viewBox="0 0 280 100" preserveAspectRatio="none">
            <path vector-effect="non-scaling-stroke" stroke-dashoffset="-3.5" d="M2.875 48.25C2.5 64.5 11 81 29 87C74 101 218 98 254 85C286 74 288 27 252 14C231 6 186 3.5 140 3.5S53 4.5 30 11C12.5 16 3.25 32 2.875 48.25Z"/>
          </svg>
          <span class="nm-bust" aria-hidden="true">${castPic(s.cast[0][0])}</span>
          <span class="nm-board-name"><span aria-hidden="true">0${i+1}</span>${s.name}</span>`))}
        ${panels('board',scenes,scenePanel)}
      </div>
    `);
    // Subway composition at 25 fps. Each Illustrator layer ends just before
    // its out point. The first two faces look in the opposite direction.
    const expressions = [
      {name:'Surprised', start:31, end:101, mirrored:true, art:`
        <path fill="#b19f96" stroke="#a7968c" d="M194.92 250.67C194.92 250.67 207.3 235.3 247.22 239.78L247.95 242.75Z"/>
        <path fill="#b19f96" stroke="#a7968c" d="M361.63 243.39C361.63 243.39 347.81 229.3 308.52 237.61L308.07 240.63Z"/>
        <path fill="#d05347" d="M298.71 366.92C298.71 369.94 291.32 370.71 282.72 370.71C274.11 370.71 267.06 369.76 267.06 366.74C267.06 363.72 274.11 359.77 282.72 359.77C291.32 359.77 298.71 363.9 298.71 366.92"/>
        <path fill="#e2a38f" stroke="#986d61" d="M267.8 366.12C272.58 363.87 285.12 359.4 298.38 366.58C298.91 366.87 298.7 367.69 298.09 367.68L268.05 367.22C267.43 367.21 267.25 366.38 267.8 366.12"/>`},
      {name:'Displeased', start:101, end:194, mirrored:true, art:`
        <path fill="#b19f96" stroke="#a7968c" d="M198.91 242.47C198.91 242.47 215.03 231.08 252.19 246.31L252.09 249.37Z"/>
        <path fill="#b19f96" stroke="#a7968c" d="M358.17 238.83C358.17 238.83 341.62 228.09 305.09 244.78L305.31 247.83Z"/>
        <path fill="#d05347" d="M298.71 366.92C298.71 369.94 291.32 370.71 282.71 370.71C274.11 370.71 267.06 369.76 267.06 366.74C267.06 363.72 274.11 359.77 282.71 359.77C291.32 359.77 298.71 363.9 298.71 366.92"/>`},
      {name:'Sad', start:194, end:316, mirrored:false, art:`
        <path fill="#b19f96" stroke="#a7968c" d="M191.34 251.64C191.34 251.64 203.14 235.82 243.19 238.79L244.04 241.73Z"/>
        <path fill="#b19f96" stroke="#a7968c" d="M360.11 248.79C360.11 248.79 348.04 233.17 308.05 236.83L307.25 239.78Z"/>
        <path fill="#d05347" d="M298.63 367.68C298.63 370.7 291.31 366.98 282.7 366.98C274.09 366.98 266.98 370.52 266.98 367.5C266.98 364.48 274.03 360.52 282.63 360.52C291.24 360.52 298.63 364.65 298.63 367.68"/>`},
      {name:'Neutral', start:316, end:500, mirrored:false, art:`
        <path fill="#b19f96" stroke="#a7968c" d="M195.42 249.33C195.42 249.33 208.26 234.34 248.02 239.98L248.67 242.97Z"/>
        <path fill="#b19f96" stroke="#a7968c" d="M360.94 244.92C360.94 244.92 346.71 231.24 307.68 240.73L307.32 243.77Z"/>
        <path fill="#d05347" d="M298.71 365.79C298.71 362.77 291.32 362.01 282.71 362.01C274.11 362.01 267.06 362.95 267.06 365.97C267.06 368.99 274.11 372.95 282.71 372.95C291.32 372.95 298.71 368.82 298.71 365.79"/>
        <path fill="none" stroke="#8e6a5e" d="M265.16 366.05C265.16 366.05 280.87 368.95 300.51 366.05"/>`}
    ];
    const faceStart = expressions[0].start, faceEnd = expressions.at(-1).end;
    const facePreviewRate = 5;
    const faceTrack = frame => 100*(frame-faceStart)/(faceEnd-faceStart);
    const playbackButton = `<button type="button" class="nm-playback"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1L15 8 3 15Z"/></svg><span>Play</span></button>`;
    const animation = chapter('not-mine-animation',`
      ${part('Rigging the characters','I drew each body part on a separate layer in Illustrator. In After Effects, I placed <strong>anchor points at the joints</strong> and linked the pieces to shared controls. Moving a shoulder control carries the whole arm with it. I can still rotate the forearm at the elbow and turn the hand at the wrist.')}
      <section class="nm-face-study" data-faces data-preview-rate="${facePreviewRate}" aria-labelledby="nm-face-title">
        <div class="nm-face-text">
          <h3 id="nm-face-title">Switching expressions</h3>
          <p>I linked each expression to <strong>the same head control</strong> and trimmed the layers so one drawing takes over as the previous one ends. In the subway scene, surprise lasts through frame 100. At <strong>frame 101</strong>, the eyebrows and mouth change together.</p>
        </div>
        <svg class="nm-head-study" viewBox="96 96 366 323" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The protagonist’s expression changes with the selected layer.">
          <defs>
            <g id="nm-head-back"><path fill="#828286" d="M161.67 252.84 L406.67 256.77 L303.36 156.41 L191.19 165.27 L161.67 252.84 Z"/><path fill="none" stroke="#716f70" d="M161.67 252.84 L406.67 256.77 L303.36 156.41 L191.19 165.27 L161.67 252.84 Z"/><path fill="#828286" d="M143.47 348.37 C143.47 348.37 153.92 400.69 191.46 408.37 C241.06 418.52 243.07 396.36 243.07 396.36 C243.07 396.36 267.19 409.34 266.47 400.69 C265.75 392.04 237.31 371.14 237.31 371.14 L200.2 303.18 L137.72 292.25 L143.47 348.37 Z"/><path fill="none" stroke="#716f70" d="M143.47 348.37 C143.47 348.37 153.92 400.69 191.46 408.37 C241.06 418.52 243.07 396.36 243.07 396.36 C243.07 396.36 267.19 409.34 266.47 400.69 C265.75 392.04 237.31 371.14 237.31 371.14 L200.2 303.18 L137.72 292.25 L143.47 348.37 Z"/><path fill="#828286" stroke="#716f70" d="M299.28 395.7 C299.28 395.7 351.12 422.55 386.29 404.03 C421.47 385.52 416.84 354.97 416.84 354.97 C416.84 354.97 423.32 387.37 412.21 395.7 C412.21 395.7 433.12 385.35 431.65 348.49 C431.65 348.49 428.19 301.26 420.8 297.1"/></g>
            <g id="nm-head-front"><g transform="translate(8 0) rotate(5 270 255)"><path fill="#aaa9a9" stroke="#716f70" d="M403.34 288.14 C403.34 288.14 418.07 360.41 393.21 364.55 C393.21 364.55 436.02 363.17 429.57 308.86"/><path fill="#aaa9a9" d="M246.72 198.71 C246.72 198.71 205.06 153.48 173.49 282.17 C150.39 376.37 194.82 396.81 194.82 396.81 C194.82 396.81 144.77 394.15 130.34 371.46 C105.16 331.85 128.66 277.16 139.78 255.71 C142.84 249.8 144.76 243.36 145.27 236.72 C147.34 210.3 159.9 139.64 235.22 137.36 L246.72 198.71 Z"/><path fill="none" stroke="#716f70" d="M246.72 198.71 C246.72 198.71 205.06 153.48 173.49 282.17 C150.39 376.37 194.82 396.81 194.82 396.81 C194.82 396.81 144.77 394.15 130.34 371.46 C105.16 331.85 128.66 277.16 139.78 255.71 C142.84 249.8 144.76 243.36 145.27 236.72 C147.34 210.3 159.9 139.64 235.22 137.36 L246.72 198.71 Z"/><path fill="#aaa9a9" stroke="#716f70" d="M246.72 198.71 C246.72 198.71 284.14 163.15 315.17 206.59 C346.19 250.03 366.33 285.31 387.5 296.63 C417.19 312.51 432.25 312.86 432.25 312.86 C432.25 312.86 428.87 280.08 425.77 265.6 C422.67 251.12 400.75 163.32 351.3 134.25 C322.05 117.05 274.27 112.55 235.22 137.36"/></g></g>
            <g id="nm-face-skin"><path fill="#fbdcd1" d="M420.58 327.95 C414.34 341.83 399.59 348.9 387.64 343.75 C375.69 338.59 371.06 323.16 377.29 309.28 C383.53 295.4 398.28 288.32 410.23 293.48 C422.19 298.63 426.82 314.06 420.58 327.95"/><path fill="none" stroke="#8e6a5e" d="M420.58 327.95 C414.34 341.83 399.59 348.9 387.64 343.75 C375.69 338.59 371.06 323.16 377.29 309.28 C383.53 295.4 398.28 288.32 410.23 293.48 C422.19 298.63 426.82 314.06 420.58 327.95 Z"/><path fill="#cfa89b" d="M411.64 324.09 C408.17 331.81 400.83 336.12 395.23 333.7 C389.64 331.29 387.92 323.08 391.39 315.36 C394.86 307.64 402.2 303.33 407.8 305.74 C413.39 308.16 415.11 316.37 411.64 324.09"/><path fill="#fbdcd1" d="M139 329.06 C145.24 342.94 159.99 350.02 171.94 344.86 C183.9 339.71 188.53 324.27 182.29 310.39 C176.05 296.51 161.3 289.43 149.35 294.59 C137.4 299.74 132.77 315.17 139 329.06"/><path fill="none" stroke="#8e6a5e" d="M139 329.06 C145.24 342.94 159.99 350.02 171.94 344.86 C183.9 339.71 188.53 324.27 182.29 310.39 C176.05 296.51 161.3 289.43 149.35 294.59 C137.4 299.74 132.77 315.17 139 329.06 Z"/><path fill="#cfa89b" d="M148.68 324.98 C152.15 332.7 159.5 337.01 165.09 334.59 C170.69 332.18 172.41 323.97 168.94 316.25 C165.47 308.53 158.12 304.22 152.53 306.63 C146.94 309.05 145.21 317.26 148.68 324.98"/><path fill="#fbdcd1" d="M395.37 291.65 C395.37 348.1 343.33 393.17 279.13 393.87 C216.03 394.55 163.59 348.54 162.89 291.65 C162.19 235.2 197.19 196.45 246.72 198.71 C256.49 199.16 313.08 187.19 336.89 198.32 C369.56 213.59 395.37 250.07 395.37 291.65"/><path fill="none" stroke="#8e6a5e" d="M395.37 291.65 C395.37 348.1 343.33 393.17 279.13 393.87 C216.03 394.55 163.59 348.54 162.89 291.65 C162.19 235.2 197.19 196.45 246.72 198.71 C256.49 199.16 313.08 187.19 336.89 198.32 C369.56 213.59 395.37 250.07 395.37 291.65 Z"/><path fill="#ecbaa7" d="M231.87 331.25 C231.87 343.91 221.4 354.18 208.47 354.18 C195.54 354.18 185.06 343.91 185.06 331.25 C185.06 318.59 195.54 308.32 208.47 308.32 C221.4 308.32 231.87 318.59 231.87 331.25"/><path fill="#ecbaa7" d="M379.33 328 C379.33 340.67 368.85 350.93 355.92 350.93 C342.99 350.93 332.51 340.67 332.51 328 C332.51 315.34 342.99 305.07 355.92 305.07 C368.85 305.07 379.33 315.34 379.33 328"/></g>
            <g id="nm-face-eyes"><path fill="#ffffff" d="M263.79 295.57 C263.79 317.53 244.69 335.34 221.12 335.34 C197.55 335.34 178.45 317.53 178.45 295.57 C178.45 273.6 197.55 255.79 221.12 255.79 C244.69 255.79 263.79 273.6 263.79 295.57"/><path fill="none" stroke="#231916" d="M263.79 295.57 C263.79 317.53 244.69 335.34 221.12 335.34 C197.55 335.34 178.45 317.53 178.45 295.57 C178.45 273.6 197.55 255.79 221.12 255.79 C244.69 255.79 263.79 273.6 263.79 295.57 Z"/><path fill="#1c1811" d="M251.37 298.77 C251.37 317.93 236.29 333.46 217.69 333.46 C199.1 333.46 184.02 317.93 184.02 298.77 C184.02 279.61 199.1 264.08 217.69 264.08 C236.29 264.08 251.37 279.61 251.37 298.77"/><path fill="none" stroke="#231916" d="M251.37 298.77 C251.37 317.93 236.29 333.46 217.69 333.46 C199.1 333.46 184.02 317.93 184.02 298.77 C184.02 279.61 199.1 264.08 217.69 264.08 C236.29 264.08 251.37 279.61 251.37 298.77 Z"/><path fill="#ffffff" d="M209.02 306.98 C207.95 309.37 205.11 310.45 202.67 309.4 C200.23 308.35 199.13 305.56 200.2 303.18 C201.27 300.79 204.12 299.71 206.55 300.76 C208.99 301.81 210.1 304.59 209.02 306.98"/><path fill="#ffffff" d="M379.88 295.57 C379.88 317.53 360.78 335.34 337.21 335.34 C313.64 335.34 294.53 317.53 294.53 295.57 C294.53 273.6 313.64 255.79 337.21 255.79 C360.78 255.79 379.88 273.6 379.88 295.57"/><path fill="none" stroke="#231916" d="M379.88 295.57 C379.88 317.53 360.78 335.34 337.21 335.34 C313.64 335.34 294.53 317.53 294.53 295.57 C294.53 273.6 313.64 255.79 337.21 255.79 C360.78 255.79 379.88 273.6 379.88 295.57 Z"/><path fill="#1c1811" d="M365.03 297.4 C365.03 316.56 349.95 332.09 331.35 332.09 C312.75 332.09 297.68 316.56 297.68 297.4 C297.68 278.24 312.75 262.71 331.35 262.71 C349.95 262.71 365.03 278.24 365.03 297.4"/><path fill="none" stroke="#231916" d="M365.03 297.4 C365.03 316.56 349.95 332.09 331.35 332.09 C312.75 332.09 297.68 316.56 297.68 297.4 C297.68 278.24 312.75 262.71 331.35 262.71 C349.95 262.71 365.03 278.24 365.03 297.4 Z"/><path fill="#ffffff" d="M320.03 305.08 C320.03 307.69 317.87 309.8 315.21 309.8 C312.54 309.8 310.38 307.69 310.38 305.08 C310.38 302.47 312.54 300.36 315.21 300.36 C317.87 300.36 320.03 302.47 320.03 305.08"/></g>
            ${expressions.map(layer=>`<g id="nm-face-${layer.start}">
              <use href="#nm-face-skin"/>
              <g${layer.mirrored?' transform="translate(557.6 0) scale(-1 1)"':''}>
                <use href="#nm-face-eyes"/>${layer.art}
              </g>
            </g>`).join('')}
          </defs>
          <use href="#nm-head-back"/>
          <use data-current-face href="#nm-face-31"/>
          <use href="#nm-head-front"/>
        </svg>
        <div class="nm-face-tracks" role="group" aria-labelledby="nm-face-title">
          <div class="nm-face-ruler nm-transport">
            ${playbackButton}
            <output class="nm-number" for="nm-face-time" aria-live="off">Frame ${faceStart}</output>
            <input id="nm-face-time" type="range" min="${faceStart}" max="${faceEnd-1}" step="1" value="${faceStart}" aria-label="Expression frame" aria-describedby="nm-face-hint">
          </div>
          <div class="nm-face-layers">
            ${expressions.map(({name,start,end},i)=>`<button type="button" data-first="${start}" data-out="${end}" aria-pressed="${i===0}" aria-label="${name}, frames ${start} through ${end-1}">
              <span>${name}</span><span>${start}–${end-1}</span>
              <span aria-hidden="true"><i style="left:${faceTrack(start)}%;width:${faceTrack(end)-faceTrack(start)}%"></i></span>
            </button>`).join('')}
            <div class="nm-face-cursor" aria-hidden="true"></div>
          </div>
          <p id="nm-face-hint">Choose a layer or drag the playhead <span>${facePreviewRate}× preview</span></p>
        </div>
      </section>
      ${part('A gesture on the subway','As the protagonist raises her palm, the last turn comes almost entirely from her wrist. Between frames 137 and 150, her hand rotates <strong>71°</strong> while her forearm turns just <strong>4°</strong> relative to the shoulder control.')}
      <div class="nm-motion" data-motion>
        ${photo('rig','After Effects rig','The original controls and anchor points over the protagonist’s body in After Effects.')}
        <figure class="nm-puppet">
          <div class="nm-passenger"><svg viewBox="990 310 450 700" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="The protagonist raises her arm. Drag the joint handles or use the arrow keys to change each rotation."><g aria-hidden="true" pointer-events="none"><g transform="translate(906 216)"><use href="#nm-head-back"/></g><g transform="translate(906 216)"><path fill="none" stroke="#8c6a5d" d="M237.7 649.17 L240.19 673.81"/><path fill="none" stroke="#8c6a5d" d="M276.68 649.27 L274.61 675.94"/><path fill="#2d2b29" d="M238.36 673.79 C238.36 673.79 265.35 670.34 276.14 674.93 L274.37 734.37 C274.32 736.2 274.84 737.99 275.87 739.51 C277.56 742.01 279.45 748.11 275.34 762.06 C275.34 762.06 222.42 774.05 213.45 763.13 C204.48 752.2 241.86 740.36 244.27 738.65 C246.67 736.93 238.36 673.79 238.36 673.79"/><path fill="none" stroke="#060101" d="M238.36 673.79 C238.36 673.79 265.35 670.34 276.14 674.93 L274.37 734.37 C274.32 736.2 274.84 737.99 275.87 739.51 C277.56 742.01 279.45 748.11 275.34 762.06 C275.34 762.06 222.42 774.05 213.45 763.13 C204.48 752.2 241.86 740.36 244.27 738.65 C246.67 736.93 238.36 673.79 238.36 673.79 Z"/><path fill="#424046" d="M277.99 652.86 C277.99 666.36 267.55 677.29 254.68 677.29 C241.8 677.29 231.37 666.36 231.37 652.86 C231.37 639.37 241.8 628.43 254.68 628.43 C267.55 628.43 277.99 639.37 277.99 652.86"/><path fill="none" stroke="#07060b" d="M277.99 652.86 C277.99 666.36 267.55 677.29 254.68 677.29 C241.8 677.29 231.37 666.36 231.37 652.86 C231.37 639.37 241.8 628.43 254.68 628.43 C267.55 628.43 277.99 639.37 277.99 652.86 Z"/><path fill="#424046" d="M231.92 652.08 C231.92 652.08 231.72 722.75 233.46 728.56 C235.21 734.38 236.13 742.57 236.13 742.57 C236.13 742.57 276.89 752.39 279.04 751.96 C281.18 751.53 282.9 750.86 282.9 750.86 C282.9 750.86 288.72 707.93 277.77 648.88"/><path fill="#424046" stroke="#07060b" d="M231.4 652.98 C231.4 652.98 230.7 732.18 235.3 736.58 C235.3 736.58 234.16 741.72 236.13 742.57 C238.11 743.42 276.59 751.78 279.04 751.96 C281.48 752.14 282.9 750.86 282.9 750.86 C282.9 750.86 285.64 678.77 278.54 652.98"/><path fill="#f2d7cd" d="M280.24 596.7 C280.24 596.7 278.15 650.78 276.05 652.91 L233.6 653.76 C233.6 653.76 228.36 600.53 228.36 597.97 C228.36 595.42 280.24 596.7 280.24 596.7"/><path fill="#424046" d="M226.24 581.65 C226.24 597.11 238.77 609.64 254.22 609.64 C269.68 609.64 282.21 597.11 282.21 581.65 C282.21 566.2 269.68 553.67 254.22 553.67 C238.77 553.67 226.24 566.2 226.24 581.65"/><path fill="none" stroke="#07060b" d="M226.24 581.65 C226.24 597.11 238.77 609.64 254.22 609.64 C269.68 609.64 282.21 597.11 282.21 581.65 C282.21 566.2 269.68 553.67 254.22 553.67 C238.77 553.67 226.24 566.2 226.24 581.65 Z"/><path fill="#424046" d="M277.43 654.26 L231.74 653.95 C231.74 653.95 226.04 593.62 226.88 583.57 L282.19 584.41 C282.19 584.41 282.23 648.11 277.43 654.26"/><path fill="#424046" stroke="#07060b" d="M226.24 581.65 C226.24 581.65 230.28 651.06 231.74 653.96"/><path fill="#424046" stroke="#07060b" d="M282.19 584.41 C282.19 584.41 281.56 652.01 277.43 654.26"/><path fill="#424046" d="M340.29 656.63 C340.29 670.13 329.86 681.06 316.98 681.06 C304.11 681.06 293.67 670.13 293.67 656.63 C293.67 643.14 304.11 632.2 316.98 632.2 C329.86 632.2 340.29 643.14 340.29 656.63"/><path fill="none" stroke="#07060b" d="M340.29 656.63 C340.29 670.13 329.86 681.06 316.98 681.06 C304.11 681.06 293.67 670.13 293.67 656.63 C293.67 643.14 304.11 632.2 316.98 632.2 C329.86 632.2 340.29 643.14 340.29 656.63 Z"/><path fill="#f0d6cb" d="M341.88 640.39 C341.88 651.86 332.4 661.15 320.7 661.15 C309 661.15 299.51 651.86 299.51 640.39 C299.51 628.93 309 619.64 320.7 619.64 C332.4 619.64 341.88 628.93 341.88 640.39"/><path fill="none" stroke="#8e6a5e" d="M341.88 640.39 C341.88 651.86 332.4 661.15 320.7 661.15 C309 661.15 299.51 651.86 299.51 640.39 C299.51 628.93 309 619.64 320.7 619.64 C332.4 619.64 341.88 628.93 341.88 640.39 Z"/><path fill="#f2d7cd" d="M300.72 645.49 L302.4 674.3 L338.4 674.78 L340.56 645.91"/><path fill="none" stroke="#07060b" d="M293.97 651.56 L296.46 676.2"/><path fill="none" stroke="#07060b" d="M332.95 651.66 L330.87 678.33"/><path fill="#2d2b29" d="M294.63 676.18 C294.63 676.18 321.61 672.73 332.41 677.32 L330.64 736.76 C330.58 738.59 331.11 740.38 332.14 741.9 C333.83 744.4 335.72 750.5 331.61 764.45 C331.61 764.45 278.68 776.44 269.72 765.52 C260.75 754.59 298.13 742.75 300.53 741.04 C302.94 739.32 294.63 676.18 294.63 676.18"/><path fill="none" stroke="#060101" d="M294.63 676.18 C294.63 676.18 321.61 672.73 332.41 677.32 L330.64 736.76 C330.58 738.59 331.11 740.38 332.14 741.9 C333.83 744.4 335.72 750.5 331.61 764.45 C331.61 764.45 278.68 776.44 269.72 765.52 C260.75 754.59 298.13 742.75 300.53 741.04 C302.94 739.32 294.63 676.18 294.63 676.18 Z"/><path fill="#424046" d="M293.95 653.09 C293.95 653.09 288.61 723.55 289.93 729.48 C291.25 735.41 291.58 743.65 291.58 743.65 C291.58 743.65 331.51 756.4 333.69 756.13 C335.86 755.86 337.62 755.31 337.62 755.31 C337.62 755.31 346.54 712.91 339.91 653.23"/><path fill="#424046" stroke="#07060b" d="M293.37 653.94 C293.37 653.94 286.92 732.88 291.18 737.61 C291.18 737.61 289.67 742.66 291.58 743.65 C293.49 744.64 331.26 755.77 333.68 756.13 C336.11 756.48 337.62 755.31 337.62 755.31 C337.62 755.31 345.59 683.61 340.38 657.38"/><path fill="#424046" d="M291.93 597.45 C291.93 597.45 294.03 651.53 296.12 653.66 L338.58 654.51 C338.58 654.51 343.82 601.28 343.82 598.72 C343.82 596.17 291.93 597.45 291.93 597.45"/><path fill="#424046" d="M345.94 582.41 C345.94 597.86 333.41 610.39 317.95 610.39 C302.49 610.39 289.96 597.86 289.96 582.41 C289.96 566.95 302.49 554.42 317.95 554.42 C333.41 554.42 345.94 566.95 345.94 582.41"/><path fill="none" stroke="#07060b" d="M345.94 582.41 C345.94 597.86 333.41 610.39 317.95 610.39 C302.49 610.39 289.96 597.86 289.96 582.41 C289.96 566.95 302.49 554.42 317.95 554.42 C333.41 554.42 345.94 566.95 345.94 582.41 Z"/><path fill="none" stroke="#07060b" d="M291.68 613.66 L296.4 654.57"/><path fill="#424046" d="M294.75 655.01 L340.43 654.71 C340.43 654.71 346.13 594.37 345.3 584.32 L289.99 585.16 C289.99 585.16 289.95 648.86 294.75 655.01"/><path fill="#424046" stroke="#07060b" d="M345.94 582.41 C345.94 582.41 341.89 651.81 340.43 654.71"/><path fill="#424046" stroke="#07060b" d="M289.99 585.16 C289.99 585.16 290.61 652.76 294.75 655.01"/><path fill="#fbdcd1" d="M239.96 521.61 C239.96 521.61 237.4 531.86 237.86 533.95 C238.33 536.05 237.21 531.76 237.21 531.76 L329.6 533.02 C329.6 533.02 327.5 522.31 324.94 519.28 C322.38 516.26 239.96 521.61 239.96 521.61"/><path fill="none" stroke="#8e6a5e" d="M239.96 521.61 C239.96 521.61 237.4 531.86 237.86 533.95 C238.33 536.05 237.21 531.76 237.21 531.76 L329.6 533.02 C329.6 533.02 327.5 522.31 324.94 519.28 C322.38 516.26 239.96 521.61 239.96 521.61 Z"/><path fill="#424046" d="M236.28 531.06 C236.28 531.06 230.31 565.47 228.74 570.19 L283.87 592.73 C285.6 593.56 287.61 593.57 289.36 592.77 L342.28 568.52 C342.28 568.52 332.26 532.67 330.24 531.06 L236.28 531.06 Z"/><path fill="none" stroke="#07060b" d="M281.49 591.8 C281.49 591.8 286.36 594.94 291.57 591.69"/><path fill="#424046" stroke="#07060b" d="M228.67 570.85 C228.93 567.71 236.87 531.04 236.87 531.04 L330.24 531.06 C330.24 531.06 342.16 565.97 342.42 569.12"/><path fill="#a72532" d="M336.63 548.59 C336.63 572.05 313.44 591.07 284.83 591.07 C256.23 591.07 233.04 572.05 233.04 548.59 C233.04 525.14 256.23 506.12 284.83 506.12 C313.44 506.12 336.63 525.14 336.63 548.59"/><path fill="none" stroke="#361f25" d="M336.63 548.59 C336.63 572.05 313.44 591.07 284.83 591.07 C256.23 591.07 233.04 572.05 233.04 548.59 C233.04 525.14 256.23 506.12 284.83 506.12 C313.44 506.12 336.63 525.14 336.63 548.59 Z"/><path fill="#a72532" stroke="#361f25" d="M335.87 544.04 C336.19 548.54 358.44 586.1 359.23 643.6 C359.23 643.6 339.33 645.05 336.02 644.97 C336.02 644.97 331.84 602.39 328.96 597.69 C328.96 597.69 331.52 645.77 328.53 645.7 C328.53 645.7 222.08 644.58 205.15 639.43 C205.15 639.43 228.04 552.92 234.11 544.19"/><path fill="#fbdcd1" d="M258.88 406.94 L232.71 415.24 L238.7 456.17 L324.12 455.01 L340.66 416.1 L306.77 407.58 L258.88 406.94 Z"/><path fill="#fbdcd1" d="M259.84 391.93 L259.84 412.5 L306.06 412.15 L306.06 386.89"/><path fill="none" stroke="#8c6a5d" d="M306.14 390.81 C306.14 390.81 304.14 408.8 308.17 407.98"/><path fill="none" stroke="#8c6a5d" d="M234.4 415.58 L258.88 406.94 C261.38 404.22 259.89 392.85 259.89 392.85"/><path fill="none" stroke="#8c6a5d" d="M338.7 415.17 L307.44 407.88"/><path id="nm-bodice" fill="#a72532" stroke="#361f25" d="M235.79 534.6 L233.3 461.64 L232.88 455.13 C232.88 455.13 233.01 415.57 231.42 414.3 L240.4 412.48 L247.3 413.57 L276.55 454.28 L294.74 454.28 L317.66 412.78 L324.78 411.99 C324.78 411.99 337.49 413.13 339.98 414.06 C342.46 414.99 335.36 451.22 335.36 464.18 C335.36 464.18 331.12 525.81 331.49 530.3"/></g>
          <!-- Stroke the union of each arm’s layers behind the original fills. -->
          <g data-rest="0" transform="translate(1144.0 645.75) rotate(-22.0)">
            <use href="#nm-rest-skin" stroke="#8e6a5e" stroke-width="2" stroke-linejoin="round"/>
            <g id="nm-rest-skin">
              <g data-rest="3" transform="translate(-65.284466 106.301165) rotate(-33)"><g transform="translate(-173.9 -538.75)"><path fill="#fbdcd1" d="M165.89 549.75 C169.63 552.42 174.79 551.57 177.41 547.86 C180.03 544.15 179.13 538.98 175.39 536.31 C171.66 533.65 166.5 534.5 163.88 538.21 C161.26 541.92 162.16 547.09 165.89 549.75"/><path fill="#fbdcd1" d="M162.84 540.23 C162.84 540.23 145.38 560.12 150.32 570.63 C154.58 579.69 169.43 565.74 169.43 565.74 C169.43 565.74 180.92 552.93 179.45 541.46"/></g></g>
              <g data-rest="2" transform="translate(-48.57407 55.442588) rotate(-17.0)"><g transform="translate(-203.4 -496.1)"><path fill="#fbdcd1" d="M190.59 505.58 C193.2 511.29 199.88 513.91 205.5 511.42 C211.12 508.93 213.55 502.29 210.94 496.58 C208.32 490.87 201.64 488.26 196.03 490.74 C190.41 493.23 187.97 499.87 190.59 505.58"/><path fill="#fbdcd1" d="M210.14 508.24 C210.14 508.24 184.93 543.56 178.8 546.12 C177.1 546.82 165.65 537.09 165.65 537.09 C165.65 537.09 187.99 498.14 190.48 497.61 C198.32 495.94 210.14 508.24 210.14 508.24"/></g></g>
              <g data-rest="1" transform="translate(9.05249 -2.854584) rotate(10.0)"><g transform="translate(-248.4 -430.9)"><path fill="#fbdcd1" d="M251.92 442.43 C249.46 451.34 240.11 456.5 231.02 453.95 C221.94 451.4 216.57 442.11 219.03 433.2 C221.48 424.29 230.84 419.13 239.92 421.67 C249.01 424.22 254.38 433.51 251.92 442.43"/><path fill="#fbdcd1" d="M219.54 430.62 C219.54 430.62 195.31 477.45 191.18 497.5 L210.19 506.04 C210.19 506.04 244.15 455.53 246.54 450.74 C248.76 446.28 219.54 430.62 219.54 430.62"/><path fill="#a72532" d="M197.92 467.53 C197.92 467.53 224.71 480.58 225.07 486.57 L240.2 465.69 C240.2 465.69 234.77 421.72 239.35 415.86 C239.35 415.86 218.39 410.93 197.92 467.53"/><path fill="none" stroke="#361f25" stroke-width="1" d="M197.92 467.53 C197.92 467.53 224.71 480.58 225.07 486.57 L240.2 465.69 C240.2 465.69 234.77 421.72 239.35 415.86 C239.35 415.86 218.39 410.93 197.92 467.53 Z"/></g></g>
            </g>
          </g>
          <clipPath id="nm-shoulder-seam"><rect x="222" y="406" width="47" height="72"/></clipPath>
          <g transform="translate(906 216)" clip-path="url(#nm-shoulder-seam)"><use href="#nm-bodice"/></g>
          <g data-arm="0" transform="translate(1239.0 643.25) rotate(9.0)">
            <use href="#nm-reach-skin" stroke="#8e6a5e" stroke-width="2" stroke-linejoin="round"/>
            <g id="nm-reach-skin">
              <g data-arm="3" transform="translate(-29.560887 73.765325) rotate(90.0)"><g transform="translate(-343.6 -546.7)"><path fill="#fbdcd1" d="M342.15 563.53 C346.93 564.86 351.63 561.97 352.66 557.07 C353.69 552.18 350.65 547.13 345.87 545.8 C341.1 544.47 336.4 547.36 335.37 552.26 C334.34 557.15 337.38 562.2 342.15 563.53"/><path fill="#fbdcd1" d="M335.47 555.3 C335.47 555.3 329.92 581.58 339.31 589.04 C347.39 595.47 353.46 575.58 353.46 575.58 C353.46 575.58 357.18 558.32 350.33 548.35"/></g></g>
              <g data-arm="2" transform="translate(20.290476 77.885025) rotate(90.0)"><g transform="translate(-346.75 -497.34)"><path fill="#fbdcd1" d="M340.93 511.76 C346.27 515.61 353.46 514.71 356.99 509.75 C360.52 504.78 359.05 497.63 353.71 493.77 C348.37 489.92 341.18 490.82 337.65 495.78 C334.12 500.75 335.59 507.9 340.93 511.76"/><path fill="#fbdcd1" d="M358.6 503.91 C358.6 503.91 355.8 547.7 351.88 552.95 C350.79 554.41 335.71 551.25 335.71 551.25 C335.71 551.25 334.09 505.59 335.95 503.92 C341.81 498.63 358.6 503.91 358.6 503.91"/></g></g>
              <g data-arm="1" transform="translate(-2.393814 -8.920578) rotate(0.0)"><g transform="translate(-331.33 -421.28)"><path fill="#fbdcd1" d="M313.65 431 C313.56 440.4 321.26 448.1 330.85 448.19 C340.45 448.28 348.31 440.74 348.4 431.34 C348.49 421.94 340.79 414.24 331.2 414.15 C321.6 414.06 313.75 421.6 313.65 431"/><path fill="#fbdcd1" d="M348.62 428.68 C348.62 428.68 359.2 481.27 357.61 502.03 L336.63 504.96 C336.63 504.96 317.57 446 316.58 440.65 C315.66 435.66 348.62 428.68 348.62 428.68"/><path fill="#a72532" d="M328.43 413.76 C328.43 413.76 298.72 418.37 321.86 465.06 L329.38 492.6 C329.38 492.6 354.77 485.8 360.5 486.88 C360.5 486.88 355.49 431.43 350.84 425.35 C350.84 425.35 343.49 410.08 328.43 413.76"/><path fill="none" stroke="#361f25" stroke-width="1" d="M328.43 413.76 C328.43 413.76 298.72 418.37 321.86 465.06 L329.38 492.6 C329.38 492.6 354.77 485.8 360.5 486.88 C360.5 486.88 355.49 431.43 350.84 425.35 C350.84 425.35 343.49 410.08 328.43 413.76 Z"/></g></g>
            </g>
          </g>
          <g transform="translate(906 216)"><path fill="#f2e4cf" d="M253.82 399.42 C253.82 399.42 243.3 401.74 239.23 409.72 C239.23 409.72 233.26 409.66 232 415.32 C232 415.32 252.98 444.05 289.09 434.6 C289.09 434.6 313.05 444.05 321.15 432.24 C329.25 420.43 328.91 411.65 328.91 411.65 C328.91 411.65 325.87 404.23 320.81 405.24 C320.81 405.24 315.07 401.19 312.04 403.89 C309 406.59 277.95 411.97 267.11 410.38 C267.11 410.38 256.16 403.77 253.82 399.42"/><path fill="none" stroke="#746454" d="M253.82 399.42 C253.82 399.42 243.3 401.74 239.23 409.72 C239.23 409.72 233.26 409.66 232 415.32 C232 415.32 252.98 444.05 289.09 434.6 C289.09 434.6 313.05 444.05 321.15 432.24 C329.25 420.43 328.91 411.65 328.91 411.65 C328.91 411.65 325.87 404.23 320.81 405.24 C320.81 405.24 315.07 401.19 312.04 403.89 C309 406.59 277.95 411.97 267.11 410.38 C267.11 410.38 256.16 403.77 253.82 399.42 Z"/><use data-arm-face href="#nm-face-31"/><use href="#nm-head-front"/></g></g>
          <g class="nm-arm-controls">
            <polyline class="nm-arm-line" vector-effect="non-scaling-stroke" fill="none"/>
            ${['Shoulder pivot','Upper arm','Forearm','Hand'].map((name,i)=>`<g data-control="${i}" role="slider" aria-label="${name} rotation in degrees" aria-valuemin="-180" aria-valuemax="180" tabindex="0">
              <circle class="nm-arm-dot" r="6.4" vector-effect="non-scaling-stroke"/>
              <circle class="nm-arm-focus" r="10.3" vector-effect="non-scaling-stroke"/>
              <circle class="nm-arm-target" r="16" fill="transparent" stroke="transparent" stroke-width="13" vector-effect="non-scaling-stroke"/>
            </g>`).join('')}
          </g></svg></div>
          <figcaption>Drag the red dots to move her arm</figcaption>
        </figure>
        <section class="nm-timeline" aria-label="Animating the protagonist’s arm">
          <div class="nm-transport">
            ${playbackButton}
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
          <p class="nm-timing-help">Drag the playhead or select a diamond to inspect a keyframe</p>
        </section>
      </div>`);


    // The four Teachable Machine projects saved 224 px inputs. The crops show
    // the paper boards. Each score vector comes from replaying that full frame
    // through its exported model, in the display order of the classes below.
    const models = [
      { key:'home', samples:[
        {id:'door-open', ring:[139,57,24,40], alt:'Removing the paper door reveals the mother.'}
      ]},
      { key:'subway', samples:[
        {id:'woman', ring:[72,86,12,12], alt:'The mouth sits on the protagonist’s red dress.'},
        {id:'man', ring:[38,83,12,12], alt:'The mouth rests on the man’s burgundy shirt.'}
      ]},
      { key:'party', samples:[
        {id:'friend-high', ring:[105,56,36,34], alt:'The friend tilts above the protagonist and her acquaintance.'},
        {id:'friend-near', ring:[25,86,22,44], alt:'The paper friend stands to the left of the pair, with his feet on the floor.'}
      ]},
      { key:'rain', name:'After the Rain', files:'https://drive.google.com/drive/folders/1cBaEIuY8qAfuwhGvcdSSM59uIgAFr9DM', samples:[
        {id:'x-rest', name:'X at rest', count:209, ring:[117,86,18,18], scores:[.904887,.0818321,.0132802,.0000007],
          title:'Where the X starts', alt:'The red X rests on the protagonist’s folded arms behind the bars.',
          text:'I trained the model to recognize the X on her arms as the <strong>starting position</strong>. The program waits for this view before accepting a move.'},
        {id:'x-bars', name:'Off target', count:341, ring:[190,34,15,15], scores:[0,.9999539,.0000347,.0000114],
          title:'A misplaced bandage', alt:'The bandage is above the monster, near the top of the bars.',
          text:'The bandage is visible, but it’s above the monster. I included misplaced pieces so the model would learn <strong>where the bandage belongs</strong> as well as what it looks like.'},
        {id:'x-care', name:'Bandage', count:209, ring:[115,111,16,16], scores:[.0000099,.0000972,.999893,0],
          title:'Offering care', alt:'The player has flipped the X and placed the bandage on the protagonist’s arms.',
          text:'Here the bandage rests on her arms. The program can now distinguish <strong>offering care</strong> from simply turning the prop over.'},
        {id:'x-blame', name:'On the monster', count:211, ring:[183,88,17,17], scores:[.0000995,.0313596,.0046884,.9638524],
          title:'Returning the blame', alt:'The red X sits on the dark figure to the right.',
          text:'Moving the X to the monster lets the protagonist reject the blame. I kept this score <strong>separate from the bandage score</strong> because the two gestures lead to different endings.'}
      ]}
    ];
    const sampleSrc = (model,s) => model.key === 'subway' ? `assets/not-mine/subway-${s.id}.jpg` : file('training-'+s.id);
    const percent = value => value<.001?'&lt;0.1%':value>.999?'&gt;99.9%':(100*value).toFixed(1)+'%';
    const trainingFrame = (model,s,annotation='') => {
      const [x,y,rx,ry]=s.ring;
      const src=s.src||sampleSrc(model,s);
      const [width,height]=s.crop||(model.key==='subway'?[224,146]:originalSizes[src]);
      return `<div class="nm-camera${model.key==='subway'?' is-square':''}${s.id==='door-blocked'?' is-blocked':''}">
        ${pic(src,s.alt)}
        <svg viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false">
          <g transform="translate(${x} ${y}) rotate(-8) scale(${rx/12} ${ry/12})" stroke-linecap="round" fill="none">
            <path d="M6 -10 C-3 -15 -13 -8 -12 2 C-11 13 4 15 11 6 C17 -3 7 -15 -4 -11" vector-effect="non-scaling-stroke" stroke="#fffaf1" stroke-width="5"/>
            <path d="M6 -10 C-3 -15 -13 -8 -12 2 C-11 13 4 15 11 6 C17 -3 7 -15 -4 -11" vector-effect="non-scaling-stroke" stroke="#a33e30" stroke-width="2.4"/>
          </g>
          ${annotation}
        </svg>
      </div>`;
    };
    const rain = models.find(model=>model.key==='rain');
    const rainExample = (side,actor,sample,label) => {
      const target='nm-sample-rain-'+rain.samples.findIndex(s=>s.id===sample);
      return `<button class="nm-paper-choice nm-paper-${side}" type="button" data-training-link="${target}" aria-controls="${target}">
        <span class="nm-paper-pair" aria-hidden="true">${castPic(actor)}${piece(side)}</span>
        <span class="nm-paper-label">${label}</span>
      </button>`;
    };
    // Move a single illustration alongside the matching, mirrored camera crop.
    const rainStudy = `<div class="nm-route" style="--stops:${rain.samples.length}">
      ${controls('sample-rain',rain.name+' training classes',rain.samples.map(s=>`<i class="nm-class-marker" aria-hidden="true">${notMineHeart}</i><span>${s.name}</span><small>${s.count} images</small>`))}
      <div class="nm-sample-view">
        <figure class="nm-board-preview">
          <span class="nm-set-image nm-set-rain" data-position="0" aria-hidden="true">
            ${pic(file('ready-rain'))}
            <span class="nm-set-prop">${piece('cross')}${piece('bandage')}</span>
          </span>
          <figcaption>Player’s view</figcaption>
        </figure>
        ${panels('sample-rain',rain.samples,(s,current)=>`<div class="nm-example">
          <figure>
            ${trainingFrame(rain,s)}
            <figcaption>Mirrored camera image</figcaption>
          </figure>
          <div class="nm-diagnosis">
            <h4>${s.title}</h4>
            <p>${s.text}</p>
            <div class="nm-readout">
              <h5>Model scores for this frame</h5>
              <dl>${rain.samples.map(({name},i)=>`<div class="${i===current?'nm-likely':''}">
                <dt>${name}</dt><dd><span aria-hidden="true" style="--score:${s.scores[i]*100}%"></span>${percent(s.scores[i])}</dd>
              </div>`).join('')}</dl>
            </div>
          </div>
        </div>`)}
      </div>
    </div>`;

    // Each test reuses labeled training frames. The times describe a simulated
    // gesture, not the speed at which the original photographs were taken.
    const blockedDoor = {
      id:'door-blocked',src:'assets/not-mine/training-door-blocked.jpg',crop:[224,134],ring:[142,64,24,40],
      alt:'A hand slides the door across the mother. Only her eyes show above the paper.'
    };
    // Positions are in the mirrored 224 × 146 training crop. The dotted shape
    // stays at the old location even when the replay is paused or scrubbed.
    const transferMark = (from,trace,piece,reverse='')=>`
      <path class="nm-vacated" d="${from}" fill="#fff9ee" fill-opacity=".86"
        stroke="#862e27" stroke-width="1.45" stroke-linejoin="round" stroke-dasharray="3 1.8"/>
      <g class="nm-transfer" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="${trace}" stroke="#fff9eb" stroke-width="4.3"/>
        <path d="${trace}" stroke="#a9392b" stroke-width="2.15"/>
      </g>
      <g data-travelling opacity="0">${piece}${reverse}</g>`;
    const timingAnnotations = {
      man:transferMark(
        'M64 84Q67 77 76 78Q83 78 78 87L74 94Q67 98 64 84Z',
        'M73 98C68 116 43 116 38 99M34 107L38 99L46 104',
        '<path fill="#a53828" stroke="#fff6e4" stroke-width="1.1" d="M-9-2Q-6-10 4-9Q12-8 7 1L2 9Q-5 12-9-2Z"/><path fill="#35191b" d="M-6-2Q1-9 6-5L2 3Q-1-1-6 0Z"/><path fill="#f28a72" d="M-6 0Q2-1 3 4Q-2 12-6 0Z"/>'
      ),
      'x-care':transferMark(
        'M179 78L186 77L187 85L194 84L195 91L188 92L189 99L182 100L181 93L173 94L172 87L180 86Z',
        'M184 104C180 129 156 133 135 120M141 128L135 120L145 118',
        '<path fill="#c4544d" stroke="#fff5d9" stroke-width="1.2" d="M-4-11H4V-4H11V4H4V11H-4V4H-11V-4H-4Z"/>',
        '<g stroke="#a43f35" stroke-width="1.15" fill="#ffe3d8"><rect x="-4" y="-12" width="8" height="24" rx="4"/><rect x="-12" y="-4" width="24" height="8" rx="4"/><rect x="-3" y="-2" width="6" height="4" rx="1.5"/></g>'
      ),
      'door-blocked':`<path d="M126 56l9-9m-9 21 20-20m-20 32 30-31m-30 43 33-34m-25 37 25-26m-14 26 14-14"
        stroke="#fff4df" stroke-width="2" stroke-linecap="round" opacity=".88"/>`,
      'friend-high':`<path d="M22 48a11 11 0 1 0 0 22a11 11 0 1 0 0-22zM16 71l-5 19 4 1 1 30h5l1-22 2 22h5l-1-30 4-1-5-19z"
        stroke="#8b3025" stroke-width="1.45" stroke-dasharray="3 2" fill="#fffaf2" fill-opacity=".74"/>`
    };
    const checks = [
      {name:'Door',art:piece('door'),action:'Cover the doorway, then clear it',steps:[
        [0,'door-open','open','Open','The mother is in view','Removing the paper door reveals the mother. The game starts timing how long the doorway stays clear.'],
        [400,'door-blocked','','Blocked','The door hides the mother','The striped area shows where the paper covers her. The game clears the first <strong>0.4 seconds</strong> and waits at zero until she’s in view again.'],
        [800,'door-open','open','Clear','The doorway is clear again','With the door out of the way, the timer starts from zero. The mother needs to stay in view for a full <strong>0.8 seconds</strong>.'],
        [1600,'door-open','open','Confirmed','The mother steps in','The door blocked the first attempt. This time the mother stayed in view for <strong>0.8 seconds</strong>, so the game plays her entrance.']
      ]},
      {name:'Mouth',art:piece('mouth'),action:'Move the mouth to the man',steps:[
        [0,'woman','speak','Protagonist','The mouth is on her dress','When the paper mouth rests on the protagonist’s dress, the timer starts.'],
        [400,'man','speak','Man','Both positions count','The mouth moves <strong>from the protagonist to the man</strong>. Both placements let her speak, so the first <strong>0.4 seconds</strong> still count.'],
        [800,'man','speak','Confirmed','The protagonist speaks up','The mouth spent <strong>0.4 seconds on each character</strong>. Together they make up the full hold.']
      ]},
      {name:'Friend',art:piece('friend'),action:'Lift the friend and put him back',steps:[
        [0,'friend-near','support','Near','The friend is beside them','The timer starts when the friend stands to the left of the protagonist and her acquaintance, with his feet on the floor.'],
        [400,'friend-high','','Lifted','The friend is off the floor','The dashed outline marks the spot he left. Lifting him clears the first <strong>0.4 seconds</strong>. The timer stays at zero while he’s in the air.'],
        [800,'friend-near','support','Back','He’s back beside them','Putting him back on the floor starts a fresh hold. He needs to stay beside them for <strong>0.8 seconds</strong>.'],
        [1600,'friend-near','support','Confirmed','The friend offers support','Only the time since he returned counts. After <strong>0.8 seconds</strong> in place, the friend offers to stay with the protagonist.']
      ]},
      {name:'Cross',art:piece('cross')+piece('bandage'),action:'Flip the cross to reveal the bandage',steps:[
        [0,'x-blame','blame','Cross','The cross is on the monster','Moving the cross from the protagonist’s arms to the monster starts the timer for rejecting blame.'],
        [400,'x-care','care','Bandage','The bandage changes the choice','The cross leaves the monster and flips into a <strong>bandage on her arms</strong>. This changes the ending, so the timer clears the first <strong>0.4 seconds</strong> and starts over.'],
        [1200,'x-care','care','Confirmed','The protagonist relaxes','After <strong>0.8 seconds</strong> with the bandage on her arms, she begins to relax. The monster is still there.']
      ]}
    ];
    const timingStudy = ({steps},i) => steps.map(([at,id,choice,cue,title,text],n)=>{
      const model=models[i];
      const frame=id===blockedDoor.id ? blockedDoor : model.samples.find(sample=>sample.id===id);
      const shift=n===1 && (id==='x-care'||id==='man');
      const start=shift && model.samples.find(sample=>sample.id===steps[0][1]);
      const route=shift ? [...start.ring.slice(0,2),...frame.ring.slice(0,2)].join(' ') : '';
      return `<div class="nm-timing-frame" data-at="${at}" data-choice="${choice}" data-cue="${cue}"${route?` data-route="${route}"`:''} ${n===0?'':'hidden'}>
        ${trainingFrame(model,frame,timingAnnotations[id])}
        <div class="nm-timing-copy">
          <h4>${title}</h4>
          <p>${text}</p>
        </div>
      </div>`;
    }).join('');

    const trialPhoto = (id,alt) => {
      const src = `assets/not-mine/subway-${id}`;
      return `<div class="nm-trial-photo"><img src="${src}.jpg"${sizeFor(src+'.jpg')}
        data-fallback="${src}.webp" alt="${e(alt)}" decoding="async" fetchpriority="low"></div>`;
    };
    const placementExample = (ms,label,result) => `
      <div class="nm-placement" data-hold-ms="${ms}">
        <span class="nm-placement-art" aria-hidden="true">
          ${pic(file('map-passenger'))}
          <svg viewBox="0 0 200 180" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 130 Q55 104 100 109 ${ms===400?'T181 86':''}" stroke-dasharray="4 6"/>
            ${ms===400?'<path d="M137 118 Q149 116 154 111 M148 122 L159 116"/>':
              '<path class="nm-held-rays" d="M68 96 L59 88 M65 110 L51 109 M70 124 L60 131 M130 95 L139 87 M134 108 L148 106 M131 122 L142 129"/>'}
          </svg>
          <span class="nm-demo-mouth">${pic(file('map-mouth'))}</span>
        </span>
        <div class="nm-placement-copy">
          <h4>${label}</h4>
          <div class="nm-placement-time"><span class="nm-gauge" aria-hidden="true"></span><span data-on-target>${ms/1000} s</span></div>
          <p><span aria-hidden="true">${result}</span><span data-clip-status>${result}</span></p>
        </div>
      </div>`;
    const training = chapter('not-mine-system',`
      ${part('Training with Google Teachable Machine','I wanted players to be able to <strong>try out a gesture</strong> before committing to it. I trained a classifier for each scene using <strong>2,092 webcam images</strong> in total. The model estimates what’s on the board. My p5.js code decides when a placement is steady enough to change the story.')}
      <figure class="nm-training-views">
        <div class="nm-training-shot">
          ${pic(file('teachable-machine'),'Teachable Machine during training for After the Rain. The webcam preview shows the red X on the monster beside the protagonist.')}
          <small>An early training run for <em>After the Rain</em>. I expanded the set to <strong>970 images across four classes</strong>.</small>
        </div>
        <figcaption>
          <h4>After the Rain</h4>
          <p>In the fourth story, <strong>the same piece</strong> can return blame to the monster or offer care to the protagonist. I had to teach the model to recognize both the side facing up and where the player placed it.</p>
          <div class="nm-paper-choices" role="group" aria-label="View a training example from After the Rain">
            ${rainExample('cross','monster','x-blame','X on the monster')}
            ${rainExample('bandage','rain-girl','x-care','Bandage on her arms')}
          </div>
          <small class="nm-paper-guide">Choose a figure to see its training image and scores</small>
          <a class="nm-training-source nm-follow" href="https://drive.google.com/drive/folders/1HJ7OzgXwLd4r2-GwncOaSWZxQ88l_JtQ" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 26 22" width="25" height="21" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M2 17V3a1 1 0 0 1 1-1h7l3 3h9v4M2 19l3-10h20l-3 11H2z"/></svg>
            <span>Explore the original training files</span>
          </a>
          <small>Each scene has a .tm project you can open in Teachable Machine and three TensorFlow.js files for use in the browser.</small>
        </figcaption>
      </figure>
      <div class="nm-dataset">
        <div class="nm-setting-line">
          <span>Training settings</span>
          <dl>${[['Input','224 × 224 px'],['Epochs','50'],['Batch size','16'],['Learning rate','0.001']].map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        </div>
        ${part('Explore the training images','I sorted the images for <em>After the Rain</em> into four classes. Select a class to compare the drawing with a <strong>real training image</strong> and see how the exported model scored it.')}
        ${rainStudy}
        <p class="nm-evidence">These scores describe <strong>one image at a time</strong>. To measure accuracy, I’d need a separate set of images from new players and lighting conditions. <a class="nm-follow nm-scene-files" href="${rain.files}" target="_blank" rel="noopener noreferrer">View the <em>After the Rain</em> files</a></p>
      </div>
      ${part('Preventing false triggers','A player’s hand can block the camera, move another piece or cast a shadow. I used the subway scene to check what the model saw <strong>between placements</strong>, first on paper and then under projection.')}
      <div class="nm-trials">
        <figure>
          ${trialPhoto('hand','A hand obscures the protagonist and the man in the mirrored training frame.')}
          <figcaption><h4>Hand in view</h4><p>My hand blocks the camera’s view of the protagonist and the man. The model gives this frame an <strong>off-target score above 99.9%</strong>, so p5.js clears the timer.</p></figcaption>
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
          <h3>The 0.8-second hold threshold</h3>
          <button type="button" data-compare aria-controls="nm-placement-demo">Play in slow motion</button>
        </div>
        <p>A single frame can show the paper mouth over the protagonist’s dress even if the player is still moving it. To distinguish a passing gesture from a steady placement, I required <strong>at least three matches spanning 0.8 seconds</strong>.</p>
        <div class="nm-placements" id="nm-placement-demo">
          ${placementExample(400,'Moving past her','The scene stays paused.')}
          ${placementExample(800,'Holding it in place','The protagonist speaks up.')}
        </div>
        <span class="nm-announcement" role="status"></span>
      </div>
      <div class="nm-timing-test" id="nm-timing-test" data-hold-test>
        <header>
          <h3>Test the timing rules for all four props</h3>
          <p>I based each prop’s timing rule on its role in the story. The timer keeps running while successive readings indicate <strong>the same choice</strong>. It resets if the placement is interrupted or the player changes their choice. These replays use training photos and simulated timing.</p>
        </header>
        <div class="nm-test-prop">
          ${controls('rule','Choose a movement to replay',checks.map(({name,art,action})=>`
            <span class="nm-rule-art">${art}</span>
            <strong>${name}</strong><span class="nm-rule-text">${action}</span>`))}
        </div>
        <div class="nm-test-player" id="nm-test-player">
          ${panels('rule',checks,timingStudy)}
          <div class="nm-hold-meter">
            <strong data-hold-state>Hold timer running</strong>
            <span><s data-lost hidden></s><strong data-held>0.0 s</strong> of 0.8 s</span>
            <span class="nm-gauge" aria-hidden="true"></span>
          </div>
        </div>
        <div class="nm-hold">
          <div class="nm-test-controls">
            <button type="button" data-replay aria-controls="nm-test-player">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 3L21 12 6 21Z"/><path d="M5 4h5v16H5zm9 0h5v16h-5z"/>
              </svg>
              <span>Play test</span>
            </button>
            <label for="nm-duration">Replay time <output for="nm-duration" data-duration aria-live="off">0.0 s</output></label>
          </div>
          <div class="nm-duration-track">
            <input type="range" id="nm-duration" min="0" max="1600" step="10" value="0" aria-controls="nm-test-player" aria-describedby="nm-interval">
            <div class="nm-moments" role="group" aria-label="Pause the replay at a specific moment"></div>
          </div>
          <small id="nm-interval">Select a moment to pause there or drag the timeline</small>
        </div>
      </div>`);


    const programming = chapter('nm-programming', window.NotMineProgramming.render({e, p, pic, file, piece}));

    // The four branches from the portfolio's subway storyboard. Only the
    // mouth is connected to the physical installation's classifier.
    const paths = [
      {image:'final-subway', action:'Move the mouth', caption:'Drag it onto the protagonist or the man beside her',
       title:'The protagonist speaks up',
       reply:'She raises her palm and repeats her refusal. He steps away and leaves the carriage.'},
      {image:'rider', action:'Lift the phone', caption:'Pull it up and away from the rider’s hand',
       title:'A bystander intervenes',
       reply:'The rider confronts the man. The protagonist relaxes and smiles.'},
      {image:'platform', action:'Slide the doors', caption:'Drag either door sideways until the doorway opens',
       title:'The protagonist leaves',
       reply:'She steps onto the platform, folding her arms across her chest.'},
      {image:'time', action:'Wait', caption:'Start the clock and leave the props in place',
       title:'He ignores her refusal',
       reply:'The protagonist freezes. The man touches her despite her refusal. He is responsible for what happens.'}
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
    const branch = (path,i) => `<li class="nm-branch" data-branch="${i}">
      <span class="nm-station" aria-hidden="true">0${i+1}</span>
      <span class="nm-move" aria-hidden="true">${mapArt[i]}</span>
      <span class="nm-action-copy">
        <strong>${path.action}</strong>
        <span>${path.caption}</span>
      </span>
    </li>`;
    // Load these four small stills before the first gesture. On confirmation
    // the matching frame takes the place of the draggable board immediately.
    const responseFrame = (path,i) => `<img id="nm-ending-${i}" data-ending="${i}"
      src="${file(path.image)}"${sizeFor(file(path.image))} fetchpriority="low" decoding="async"
      alt="${e(path.reply)}" hidden>`;
    const outcome = (path,i) => `<li class="nm-reveal" data-result="${i}" hidden>
      <button type="button" aria-controls="nm-ending-${i}" aria-pressed="false">
        <span class="nm-film-frame">${pic(file(path.image))}</span>
        <strong class="nm-ending"><span>0${i+1}</span> ${path.title}</strong>
      </button>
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

    // First-person paraphrases, not interview transcripts.
    const responses = [
      {
        portrait:'mother', name:'A new mother', perspective:'Being there for my child',
        voice:'It struck me that my child might freeze, too. We’ll practice how to leave safely. Whatever happens, I want them to know I’ll believe them.'
      },
      {
        portrait:'girl', name:'A young girl', perspective:'Asking for help without words',
        voice:'If I move away and someone keeps coming closer, that’s not okay. Now I know I can stand by a grown-up I trust and point if I’m too scared to talk.'
      },
      {
        portrait:'man', name:'A young man', perspective:'A bystander’s responsibility',
        voice:'In public, I often missed the signs or hesitated to help a stranger. Now I’d speak up, ask what they need and get help from staff.'
      }
    ];
    const experience = chapter('nm-stories',`
      <div class="nm-installation">
        <div class="nm-setup-heading">
          <h3>Live demonstration</h3>
          <a class="nm-follow nm-setup-link" href="${e(p.links[0].url)}" target="_blank" rel="noopener noreferrer" aria-describedby="nm-camera-privacy nm-kit">Open the camera version and print kit</a>
        </div>
        <p>I project each scene onto a magnetic <strong>A3 board</strong>. As a player moves the paper props, a camera tracks them and p5.js plays the characters’ responses <strong>on the same board</strong>.</p>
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
        <ol class="nm-kit" id="nm-kit" aria-label="Setting up and playing the installation">
          <li><strong>Prepare the props</strong>Print and cut out the props, then attach a small magnet to the back of each one. Use a magnetic whiteboard or fridge door as the screen.</li>
          <li><strong>Align the projection</strong>Resize the projected scene to fit the cutouts. Frame the whole scene in the camera preview, keeping faces out of view.</li>
          <li><strong>Make a choice</strong>Set the props in place. When the story pauses, remove, move or flip a piece to see how the characters respond.</li>
        </ol>
      </div>

      <div class="nm-storymap" id="nm-subway" data-subway>
        <div class="nm-map-head">
          <h3>Interactive storyboard simulation</h3>
          <div class="nm-explored">
            <span data-score>0 of 4 paths explored</span>
            <button type="button" data-again disabled>Start over</button>
          </div>
        </div>
        <p id="nm-help">I built this storyboard so you can try <em>NOT&nbsp;MINE</em> without a projector or paper props. In the second story, <strong>On the Subway</strong>, a man uses the crowd as cover to reach for the protagonist. She has already told him to stop, but he keeps moving closer. Explore how different responses shape what happens next.</p>
        <div class="nm-map">
          <div class="nm-start">
            <div class="nm-transport-bar">
              <button type="button" class="nm-start-button" data-play aria-controls="nm-round-time">
                <svg viewBox="0 0 28 28" width="27" height="27" fill="currentColor" aria-hidden="true">
                  <circle cx="14" cy="14" r="14"/>
                  <path class="nm-play-icon" d="M11 7.8L21.2 14 11 20.2Z" fill="#fffaf4"/>
                  <path class="nm-pause-icon" d="M9.1 8.5h3.2v11H9.1zM15.7 8.5h3.2v11h-3.2z" fill="#fffaf4"/>
                </svg><span data-play-label>Start</span>
              </button>
              <span class="nm-timer-line" aria-hidden="true"><i></i></span>
              <span class="nm-seconds" id="nm-round-time" role="timer" aria-label="Time left"><span data-count>7</span>&nbsp;s</span>
            </div>
            <div class="nm-stage" role="group" aria-label="Subway scene" aria-describedby="nm-help nm-gesture">
              ${pic(asset('p2-evidence-subway'),'The protagonist in red stands between a rider holding a phone and a man. A paper mouth rests on the seat.')}
              <div data-objects>
                <span class="nm-slide" aria-hidden="true"></span>
                <span class="nm-vacant" aria-hidden="true"></span>
                <button type="button" class="nm-hot nm-doors" data-path="2" aria-label="Slide the doors" aria-describedby="nm-keys-2" aria-controls="nm-ending-2"></button>
                <button type="button" class="nm-hot nm-phone" data-path="1" aria-label="Lift the phone" aria-describedby="nm-keys-1" aria-controls="nm-ending-1">${mapImage('phone')}</button>
                <span class="nm-target nm-woman" aria-hidden="true">${gameOutline('woman')}</span>
                <span class="nm-target nm-man" aria-hidden="true">${gameOutline('man')}</span>
                <button type="button" class="nm-hot nm-mouth" data-token data-path="0" aria-label="Move the paper mouth" aria-describedby="nm-keys-0" aria-controls="nm-ending-0">${mapImage('mouth')}</button>
                <svg class="nm-prop-halos" viewBox="0 0 2048 1152" aria-hidden="true" focusable="false">
                  <path data-halo="0" d="M1854 759C1854 750 1886 713 1912 713Q1925 713 1932 719C1952 716 1958 732 1957 747C1945 768 1940 795 1934 810Q1926 830 1899 828C1871 828 1854 780 1854 759Z"/>
                  <path data-halo="1" d="M890 716L905 707Q914 701 920 711L943 751Q947 760 939 765L922 774Q914 777 909 770L885 727Q882 720 890 716Z"/>
                  <path data-halo="2" d="M165 975V303Q165 268 201 268H618Q655 268 655 303V975M414 268V975"/>
                </svg>
                <svg class="nm-hold-marker" viewBox="0 0 44 44" fill="none" aria-hidden="true" focusable="false">
                  <circle cx="22" cy="22" r="18" stroke="#452b31" stroke-opacity=".56" stroke-width="3.6"/>
                  <circle cx="22" cy="22" r="18" stroke="#fff6cf" stroke-width="3.6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" data-dwell/>
                </svg>
              </div>
              ${paths.map(responseFrame).join('')}
            </div>
            <strong class="nm-result-title" data-outcome-title hidden></strong>
            <p class="nm-gesture-hint">
              <span id="nm-gesture" data-hint>Drag a glowing prop and hold it still for 0.8 seconds, or press Start to wait</span>
              <span data-invitation hidden>You can return to this moment and explore another response.
                <button type="button" data-retry>Rewind</button>
              </span>
            </p>
            <span class="nm-announcement" id="nm-keys-0">Hold the left arrow key for the protagonist or the right arrow key for the man for 0.8 seconds.</span>
            <span class="nm-announcement" id="nm-keys-1">Hold the up arrow key for 0.8 seconds to lift the phone.</span>
            <span class="nm-announcement" id="nm-keys-2">Hold the left or right arrow key for 0.8 seconds to slide the doors.</span>
          </div>
          <ol class="nm-branches" aria-label="Four ways to explore this scene">${paths.map(branch).join('')}</ol>
        </div>
        <div class="nm-collection" hidden>
          <div class="nm-pick-scene" id="nm-revisit">Revisit a path</div>
          <ol class="nm-outcomes" aria-labelledby="nm-revisit">${paths.map(outcome).join('')}</ol>
        </div>
        <span class="nm-announcement" role="status" aria-atomic="true"></span>
        <p class="nm-play-note">In the installation, players can still move the paper mouth after the <strong>seven-second countdown</strong> ends. The web storyboard adds three paths, uses the same <strong>0.8-second hold</strong> for each prop and lets players rewind after waiting. I wanted to leave room for hesitation.</p>
      </div>

      <section class="nm-feedback" id="nm-feedback" aria-labelledby="nm-feedback-title">
        <h3 id="nm-feedback-title">Playtest feedback</h3>
        <p class="nm-feedback-note">I ran ten playtests. Below are anonymized accounts from three participants.</p>
        <ul>
          ${responses.map(({portrait,name,perspective,voice})=>`<li class="nm-player-${portrait}">
            <div class="nm-speaker">
              <h4>${e(name)}</h4>
              <span>${e(perspective)}</span>
              <img src="assets/not-mine/player-${portrait}.svg?v=5" width="240" height="240" loading="lazy" alt="">
            </div>
            <p class="nm-voice">
              <svg aria-hidden="true" focusable="false" viewBox="0 0 40 24">
                <path d="M0 24C14 24 28 16 35 3Q37 -1 37 4C37 13 34 20 28 24" vector-effect="non-scaling-stroke"/>
              </svg>
              ${e(voice)}
            </p>
          </li>`).join('')}
        </ul>
      </section>`);

    const reflection = chapter('nm-reflection',`
      ${part('Autonomy and support',e(p.reflection))}
      <p>In the subway storyboard, I drew the protagonist smiling with relief after a bystander confronted the man. That smile revealed my assumption that stopping the harassment also meant <strong>giving her the help she wanted</strong>.</p>
      <p><strong>Bodily autonomy extends to how we receive help.</strong> The protagonist should be able to decide whether to accept support, what form it takes and how involved she wants the bystander to be. I want to leave room for those choices while encouraging bystanders to act.</p>
      ${part('Future directions','I plan to run further playtests at <strong>schools and community centers</strong>. Participants will explore the same scene from the perspectives of the protagonist and a bystander. I’ll compare the support they would want to receive with the help they would offer.')}
      <p>I’ll then invite participants to design new paper props with me so the protagonist can <strong>accept help, decline it or ask for something else</strong>. In follow-up playtests, I’ll ask whether these interactions give her more say in what happens next.</p>
      <div class="nm-finale">
        <div class="nm-paper-fall" aria-hidden="true"></div>
        ${pic(file('protagonists'),'The four protagonists stand together, smiling and holding hands.')}
      </div>`);


    return [ethics, start, design, animation, training, programming, experience, reflection].join('');
  };

  const authorship = () => window.AuthorshipStudy.body({e, external});

  const chapters = {
    get 'after-the-exhibition'(){return window.AfterStudy.chapters},
    intimacy: [
      ['intimacy-inspiration','Inspiration','Inspiration & Background'],
      ['intimacy-research','Research','Exploratory Research'],
      ['intimacy-concept','Concept','Concept Development'],
      ['intimacy-form','Fabrication','Fabrication & Testing'],
      ['intimacy-control','System control','Hardware & System Control'],
      ['intimacy-rules','Formula design','Formula Design'], ['intimacy-final','Experience'], ['intimacy-reflection','Reflection']
    ],
    'not-mine': [
      ['not-mine-premise','Explorations'], ['nm-scenes','Characters'],
      ['not-mine-animation','Animation'], ['not-mine-system','Machine learning'],
      ['nm-programming','Programming'], ['nm-stories','Experience'], ['nm-reflection','Reflection']
    ],
    authorship: window.AuthorshipStudy.chapters
  };
  const bodies = {'after-the-exhibition':()=>window.AfterStudy.body(),intimacy, 'not-mine':notMine, authorship};

  window.renderCase = function renderCase(id, returnLink) {
    const p = PROJECTS[id];
    if (!p || !bodies[id]) return '';
    const next = PROJECTS[p.next];
    const isScale = id === 'intimacy';
    const isAfter = id === 'after-the-exhibition';
    const projectCopy = text => isAfter ? e(text).replace(/emerging artist|fixed budget/g,'<strong>$&</strong>') : isScale ? e(text).replace(
      /judge ourselves|rate themselves|clasp hands|turn away|whose standards|good enough/g,
      '<strong>$&</strong>'
    ) : e(text);
    const cover = isAfter ? window.AfterStudy.cover(p) : p.film ? projectFilm(p) :
      `<div class="case-opening-pair">${image(p.cover, 'Original painting', '', p.coverAlt, true)}${image(p.secondary, 'Glaze-fired ceramic', '', p.secondaryCaption, true)}</div>`;
    const metadata = [['Date',p.dates],[/^(individual|personal) project$/i.test(p.role)?'Project type':'Role',p.role],['Tools and materials',p.tools]];
    const fact = value => Array.isArray(value) ? value.map(([name,icon],i)=>
      `<span class="cover-tool">${e(name)}<img src="assets/${isAfter ? 'after/marks' : isScale ? 'p1-narrative' : id === 'authorship' ? 'authorship/marks' : 'not-mine'}/${e(icon)}" width="20" height="20" alt="">${i<value.length-1?',':''}</span>`
    ).join(' ') : e(value);
    const factPair = ([key,value]) => `<div><dt>${key}</dt><dd>${fact(value)}</dd></div>`;
    const facts = `<dl class="cover-signature">${metadata.slice(0,2).map(factPair).join('')}</dl>
          <dl class="cover-tools">${factPair(metadata[2])}</dl>`;
    const marker = isScale ? `<svg class="thread-knot" viewBox="0 0 32 30" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 14H31" stroke="var(--paper)" stroke-width="4"/>
        <path d="M10 27Q10.5 24 16 19L22 13C33 2 33 24 22 13L16 7C5 -3 27 -3 16 7L10 13C-1 24 -1 2 10 13L16 19Q21.5 24 22 27" stroke="currentColor" stroke-width="3.25"/>
        <path d="M13 4L19 10M25 10L19 16M19 22L13 16M7 16L13 10" stroke="var(--paper)" stroke-width="5.15"/>
        <path d="M12.8 3.8L19.2 10.2M25.2 9.8L18.8 16.2M19.2 22.2L12.8 15.8M6.8 16.2L13.2 9.8" stroke="currentColor" stroke-width="3.25"/>
      </svg>` : notMineHeart;
    const track = isAfter ? window.AfterStudy.track : id === 'authorship' ? `<i class="nm-chapter-line" aria-hidden="true">
      <svg class="am-bloom" viewBox="0 0 24 24" focusable="false">
        <path fill="currentColor" stroke="var(--paper)" stroke-width="1.2" stroke-linejoin="round" d="M8.2 7.1C6.9 4.3 8.1.7 11.6.7c3.4-.1 5 3.6 4.1 6.3 2.5-2 6.7-1.3 7.4 2.1.7 3.3-2.1 5.7-5.4 5.5 2.7 2.4 2.1 6.6-1.1 7.8-2.5.9-4.5-1-5.1-3.4-1.1 2.8-4.6 4.6-7.1 2.3-2.2-2.1-1.3-5.2 1.4-7.1-3.4.1-5.9-2.6-4.9-5.7C2 5.4 5.1 5 8.2 7.1Z"/>
        <path fill="#ffdc85" d="M11.7 8.8c4.9-.2 4.8 6.9 0 6.8-4.5-.1-4.6-6.5 0-6.8Z"/>
      </svg>
    </i>` :
      id === 'not-mine' || isScale ? `<i class="nm-chapter-line" aria-hidden="true">
      ${marker}
    </i>` : '';
    return `<article class="case-page case-page-v2 case-v2-${id}">
      <div class="case-navigation">
        <div class="case-origin">
          <a class="case-home" href="#home" aria-label="Sophia Yang, home">Sophia Yang</a>
          ${returnLink}
        </div>
        <button type="button" class="nm-jump" aria-controls="case-contents" aria-expanded="false">
          <span class="nm-selector"><span class="nm-current">${e(p.title)}</span><span class="nm-menu">Chapters</span></span>
          ${track}
        </button>
        <nav class="case-nav" id="case-contents" aria-label="Project chapters">
          <a class="case-overview" href="#project/${id}">Project overview</a>
          ${chapters[id].map(([anchor,label],n) =>
            `<button type="button" data-scroll="${anchor}" aria-controls="${anchor}"><small>${String(n+1).padStart(2,'0')}${track}</small><span>${e(label)}</span></button>`).join('')}
        </nav>
        <div class="case-progress-bar" role="progressbar" aria-label="Project reading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>
      </div>

      <section class="case-opening project-cover" aria-labelledby="cover-title"${isScale ? ' id="intimacy-overview"' : ''}>
        <header class="cover-heading">
          <h1 id="cover-title">${titlePlate(id)}</h1>
          <p class="cover-definition">${id === 'not-mine' ? 'An interactive storytelling installation exploring bodily boundaries, support, and moving beyond shame.' : e(p.definition)}</p>
        </header>
        <div class="cover-copy">
          <div class="cover-intro">
            <p>${projectCopy(p.intro)}</p>
            ${isAfter ? window.AfterStudy.consequence : ''}
            ${id === 'authorship' ? '<p>I based the workbench on my painting practice and trained its style adapter exclusively on my own work.</p>' : ''}
          </div>
          <dl class="cover-purpose">
            <div><dt>Audience</dt><dd>${e(p.audience)}</dd></div>
            <div><dt>My aim</dt><dd>${isAfter ? `<p>${e(p.aim)}</p><p>${e(p.aimLead)} <strong>${e(p.aimFocus)}</strong></p>` : projectCopy(p.aim)}</dd></div>
          </dl>
          <div class="cover-actions">
            ${isScale ? `<a href="#project/intimacy/experiment">Try the one-point experiment</a>
            <a href="#project/intimacy/try">Try all four sliders</a>` : ''}
            ${id === 'not-mine' ? `<a href="${e(p.links[0].url)}" target="_blank" rel="noopener noreferrer" aria-label="Open the p5.js project to play or view the code in a new tab" aria-describedby="nm-access-note">Open the p5.js project</a>
            <a href="#project/not-mine/ethics">Design ethics and participant privacy</a>
            <small id="nm-access-note">The full installation requires a camera and paper props. You can try the examples below without either.</small>` : ''}
            ${id === 'authorship' ? `<a href="/workbench/" target="_blank" rel="noopener noreferrer">Open the workbench</a>
            <a href="${e(p.links[0].url)}" target="_blank" rel="noopener noreferrer" aria-label="${e(p.links[0].label)}">GitHub</a>` : ''}
            ${isAfter ? window.AfterStudy.coverActions : ''}
          </div>
        </div>
        <div class="cover-media">
          <div class="cover-screen"${id === 'authorship' ? ' id="authorship-film"' : ''}>${cover}</div>
          ${facts}
          ${isAfter ? window.AfterStudy.coverCredit : ''}
          ${p.credits ? `<p class="cover-credit">${e(p.credits)}</p>` : ''}
        </div>
      </section>

      ${isScale ? openingExperiment() : ''}
      <div class="case-story">
        ${bodies[id]()}
      </div>
      <nav class="case-links" aria-label="HCI projects">
        <a href="#hci">All HCI Work</a>
        <a rel="next" href="#project/${e(p.next)}"><span>Next</span> <em>${e(next.title)}</em></a>
      </nav>
    </article>`;
  };
})();
