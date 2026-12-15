function intimacyResearch(chapter) {
  const base = 'assets/p1-research/';
  const photo = (file, caption, width, height) => `<span class="rs-photo"><img src="${base + file}" alt="${caption}" width="${width}" height="${height}" loading="lazy" decoding="async"></span>`;
  const periods = [
    ['Ming–Qing China', '1368–1912', 'Families arranged marriages to protect <b>property and reputation</b>, preserve social standing and continue the family line.'],
    ['Republican China', '1912–1949', 'As <b>individual choice</b> gained ground, modern schooling and study abroad became new markers of bourgeois status.'],
    ['Early PRC', '1950s–1970s', 'The 1950 Marriage Law promoted <b>free choice</b> and monogamy. Under the planned economy, class, political identity and family origin still shaped partner choice.'],
    ['Reform Era', '1980s–1990s', 'As markets expanded, a <b>steady income</b> and household goods such as a TV or washing machine signalled financial security.'],
    ['Platform Era', '2010s–Present', 'Dating apps make <b>income, education and appearance</b> easy to compare before a first meeting. Rising living costs give material security greater weight in choosing a partner.']
  ];
  // Each cutout is the corresponding group in the original timeline PSD.
  const scenes = ['ming-qing','republic','early-prc','reform','platform'];
  const ratings = [
    ['Personality, emotional stability and communication', 4.50],
    ['Values and life goals', 4.37],
    ['Income and career stability', 4.02],
    ['Family background and local resources', 3.66],
    ['Property, cars and savings', 3.45]
  ];
  const shares = [
    ['80.73', 'Couldn’t ignore material needs', 'Even if I do not want to be materialistic, it is difficult for me to ignore practical conditions when choosing a partner.'],
    ['79.82', 'Saw scores as guidance only', 'I believe a platform’s or algorithm’s compatibility score can only serve as a reference. It cannot tell whether two people are suited to an intimate relationship.'],
    ['44.04', 'Said scores could clarify priorities', 'I believe translating dating conditions into scores can help me see what I truly value.']
  ];
  // Repeat folded petals around a solid paper centre. The printed figures carry the values.
  function paperCut(i) {
    const petals = [
      'M-16-34 Q-16-48-8-48 Q-4-54 0-60 Q4-54 8-48 Q16-48 16-34Z M0-54 Q-9-43 0-41 Q9-43 0-54Z',
      'M-13-35 Q-21-53-7-51 L0-59 7-51 Q21-53 13-35Z M0-53 L-5-46 0-41 5-46Z',
      'M-16-35 Q-21-53-10-49 Q0-67 10-49 Q21-53 16-35Z M0-43 C-17-54-2-53 0-49 C2-53 17-54 0-43Z'
    ];
    return `<svg viewBox="-61 -61 122 122" aria-hidden="true" fill="currentColor">
      <circle r="39"/>
      ${Array.from({length:10},(_,n)=>`<g transform="rotate(${36*n})">
        <path fill-rule="evenodd" d="${petals[i]}"/>
        <g transform="rotate(18)"><path d="M-4-39Q-3-46 0-49Q3-46 4-39Z"/><circle cy="-51" r="1.8"/></g>
        <path d="M-9-37Q0-34 9-37Q0-31-9-37Z" fill="var(--paper)"/>
        <circle cy="-36" r="1.15" transform="rotate(18)" fill="var(--paper)"/>
      </g>`).join('')}
    </svg>`;
  }
  const voices = [
    ['Emma', 'University student', 'The Rule Believer', 'Anticipatory Internalization', 'Before she began dating, Emma already valued <strong>current income</strong> over a partner’s future earning potential.', 'In today’s world, turning conditions into numbers feels more efficient. That is what people need.'],
    ['Ivy', 'Sociology student', 'The Critical Resister', 'Boundary-Making', 'Ivy said she might end a relationship if a partner’s <strong>income</strong> fell far below what she expected.', 'I do not want marriage to feel like selling my body for someone else’s resources.'],
    ['Alex', 'Seeking steady work', 'The Measured Outsider', 'Wounded Exclusion', 'Alex had faced rejection over <strong>family background</strong>. He preferred that such judgments remain private.', 'I respect being measured by conditions, as long as it is not said directly to me.']
  ];
  const capital = [
    ['appadurai','Arjun Appadurai','The Social Life of Things',1986,'Symbolic Assets',
      'Appadurai follows objects as they move between people and acquire value. On a dating profile, a home can become a <strong>sign of status</strong> that strangers compare.',
      'https://www.cambridge.org/core/books/abs/social-life-of-things/introduction-commodities-and-the-politics-of-value/B93E149DA4FA8E92F342ABBF7302E1B4'],
    ['illouz','Eva Illouz','Cold Intimacies',2007,'Emotional Capitalism',
      'Illouz describes how the language of the market enters intimate life. I see this in Emma’s choice to weigh <strong>current income</strong> more heavily than a partner’s future prospects.',
      'https://www.wiley.com/en-gb/cold-intimacies-the-making-of-emotional-capitalism-p-9780745639055'],
    ['gould','Stephen Jay Gould','The Mismeasure of Man',1981,'The Violence of Measurement',
      'Gould questions the idea that a single number can capture a person’s abilities. A compatibility score carries a similar risk when it turns a <strong>judgment about someone’s worth</strong> into a seemingly objective rank.',
      'https://catalog.library.tamu.edu/Record/in00000071112/Description']
  ];
  // The first reading in each stage follows the PDF. Select it to explore the Figma analysis.
  const circuit = [
    ['Profile data and behavior', 'What can a pause reveal?', [
      ['Capture','Jodi Dean','Blog Theory',2010,'jodi-dean.png','Each swipe helps rank the profiles that influence our next swipe.'],
      ['Behavioral data','Shoshana Zuboff','The Age of Surveillance Capitalism',2019,'theory-zuboff.webp','An app can record how long I pause on a profile. It can only guess what caught my eye.']
    ]],
    ['Algorithmic filtering', 'Which rules stay hidden?', [
      ['Opacity','Frank Pasquale','The Black Box Society',2015,'frank-pasquale.png','When ranking rules stay hidden, we can mistake a filtered feed for consensus.'],
      ['Technological solutionism','Evgeny Morozov','To Save Everything, Click Here',2013,'theory-morozov.webp','A system that optimizes a match can give a job title more weight than the ease of a conversation.']
    ]],
    ['Ranked feed', 'How does the loop repeat?', [
      ['Reification','Stephen Jay Gould','The Mismeasure of Man',1981,'stephen-jay-gould.png','A score can make a social judgment look like a fact about a person.'],
      ['The filter bubble','','',null,'','If I see more people with prestigious jobs, I choose from a narrower pool. My next swipe reinforces the same ranking.']
    ]]
  ];
  const evidence = (file, width, height, caption, alt) => `<figure>
    ${photo(file+'.png',alt,width,height)}
    <figcaption>${caption}</figcaption>
  </figure>`;
  const field = [
    {name:'Livestreams', layout:'broadcast',
      finding:'Aoye judges men by their <strong>income and assets</strong>, and women by their <strong>youth, appearance and obedience</strong>. In one clip, “US PhD” signals <strong>status</strong> before the caller speaks.',
      plates:`${evidence('call-form',988,956,'Before the call','The intake form asks for appearance, height, weight, annual income and assets.')}
        ${evidence('phd-clip',722,1024,'“US PhD” as the hook','A clip announces the caller’s degree across the cover image.')}`,
      note:'The form asks about appearance, education, income and assets. It has no question about personality.'},
    {name:'In-Person Events', layout:'events',
      finding:'Men had to show <strong>proof of assets</strong>. Women 28 or younger could also qualify on looks and family status. At this event, gendered preferences became <strong>conditions of entry</strong>.',
      plates:`${evidence('shanghai-entry',646,1024,'Shanghai · Entry rules differ by gender','Shanghai registration notice showing the proof of wealth required and an alternative route for women.')}
        ${evidence('beijing-floor',574,1024,'Beijing · Participants meet','People seated together in the meeting space in Beijing.')}
        ${evidence('beijing-host',577,1024,'Beijing · Host’s advice','The host addresses participants seated at tables during the Beijing event.')}`,
      note:'The Shanghai notice offered an interview in place of financial proof for some women. The photographs document a separate event in Beijing.'},
    {name:'Fan-made AI Tool',layout:'tool',
      finding:'A fan built a tool based on Aoye’s advice. Viewers enter their age and income and <strong>rate themselves</strong>. The tool predicts who might date them and suggests what to change.',
      plates:`${evidence('rating-question',1932,1140,'Rate your profile using numbers','The appearance question offers numeric labels for different assessments of attractiveness.')}
        ${evidence('sample-report',1920,710,'Who might date you and what to improve','An example report ranks possible partners, describes bargaining power and gives recommendations.')}`,
      note:'The form assigns numbers to appearance, from 3 for “ordinary” to 10 for “top tier.” The report tells the user what it considers their strongest advantage.'}
  ];
  // Geometry from the final PDF, page 3. Both strokes broaden towards the filtering box.
  const arrows = [
    ['42 591 131 22','M42 611C67 595 111 591 152 599L153.5 593.5 173 606.5 150 611.7 151 606C114 597 73 598 42 611Z'],
    ['320 591 131 22','M320 599C358 591 404 594 438 606L439.5 602 451 611 436 612.5 437.5 608C401 598 358 598 320 606Z']
  ];
  const flowArrow = i => `<svg aria-hidden="true" class="rs-arrow" viewBox="${arrows[i][0]}" preserveAspectRatio="none"><path fill="currentColor" d="${arrows[i][1]}"/></svg>`;
  const roof = `<svg class="rs-roof" aria-hidden="true" viewBox="0 0 147 13" preserveAspectRatio="none">
    <path d="M0 13L16 0H131L147 13" fill="#ecc0be" stroke="#c4726d" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>
  </svg>`;
  const inspiration = `
    <div id="rs-0" class="in-block rs-origin">
      <section><h3>Starting Point</h3>
        <p>On Chinese social media, I watched people <strong>rate potential partners by income, assets and status</strong>. Conversations with friends made me wonder how much of my own anxiety about dating came from those judgments.</p>
      </section>
      <section><h3>Why It Matters</h3>
        <p>Standards for choosing a partner can become <strong>measures of our own worth</strong>. A score can obscure the needs and differences that matter in a relationship.</p>
      </section>
      <section><h3>Matchmaking as Public Entertainment</h3>
        <p>On Chinese matchmaking livestreams, hosts ask callers about <strong>income, housing and family assets</strong>. A private search for a partner becomes a public appraisal. Viewers can then apply the host’s judgments to themselves through online quizzes.</p>
      </section>
    </div>
    <figure class="rs-panorama">
      <img src="${base}market-collage.webp" width="3172" height="1417" alt="In a wedding collage, a couple balances against a car, property, money and the rise and fall of the market." loading="lazy" decoding="async">
      <figcaption class="rs-question"><span>“</span>This project examines how <em>algorithmic matchmaking</em> reshapes intimate <em>relationships</em> and <em>self-worth</em>.<span>”</span></figcaption>
    </figure>
    <div id="rs-1" class="in-block rs-history">
      <h3>The Evolution of Marriage Practices in China</h3>
      <p>Marriage in China has long involved an <strong>exchange of resources and status</strong>. Consumer culture and dating algorithms make that exchange faster, more visible and easier to measure.</p>
      <div class="era-layout">
        <svg class="era-lines" aria-hidden="true">${periods.map(()=>'<path/>').join('')}</svg>
        <div class="era-map" role="group" aria-label="Select one of the five scenes to explore its period">
          ${periods.map(([name,date],i)=>`<button type="button" class="era-scene" data-era="${i}" aria-expanded="false" aria-controls="era-account-${i}" aria-label="0${i+1} ${name}, ${date}">
            <span class="era-cutout" aria-hidden="true" style="background-image:url('${base}era-${scenes[i]}.webp')"></span>
            <span class="era-no" aria-hidden="true">0${i+1}</span>
          </button>`).join('')}
        </div>
        ${periods.map(([name,date,copy],i) => `<section class="era-entry" data-period="${i}">
          <h4><button type="button" data-era="${i}" aria-expanded="false" aria-controls="era-account-${i}">
            <span class="era-label"><b>0${i+1}</b> ${name}</span><small>${date}</small>
          </button></h4>
          <p id="era-account-${i}" hidden>${copy}</p>
        </section>`).join('')}
      </div>
    </div>`;

  const research = `
    <div id="rs-2" class="in-block rs-survey">
      <header class="rs-interviews"><h3>Survey</h3><small>209 respondents</small></header>
      <p>In an anonymous survey, I asked people to rate ten criteria for choosing a partner on a five-point scale.</p>
      <div class="rs-charts">
        <div>
          <div class="rs-axis"><b>When choosing a partner, how important is each of the following to you?</b><span>Mean rating (1–5)</span></div>
          <ol aria-label="Selected partner preferences by mean rating on a scale of one to five">
            ${ratings.map(([name,value]) => `<li style="--rating:${value*20}%"><span>${name}</span><i aria-hidden="true"></i><b>${value.toFixed(2)}</b></li>`).join('')}
          </ol>
        </div>
        <div>
          <div class="rs-axis"><b>How strongly do you agree with each statement?</b><span>Agree or strongly agree · 109 responses per item</span></div>
          <ul class="rs-shares" aria-label="Share who agreed or strongly agreed">
            ${shares.map(([share,copy,question],i) => `<li>
              <span class="rs-cut">${paperCut(i)}<b>${share}%</b></span>
              <strong>${copy}</strong><span>“${question}”</span>
            </li>`).join('')}
          </ul>
          <p>Respondents put <strong>personality</strong> and <strong>communication</strong> first, yet most felt they could not set <strong>material concerns</strong> aside.</p>
        </div>
      </div>
    </div>
    <div id="rs-3" class="in-block">
      <header class="rs-interviews"><h3>Interviews</h3><small>Three representative accounts from eight in-depth interviews</small></header>
      <p>These young adults’ <strong>social positions</strong> and <strong>experiences</strong> shaped how they viewed the practice of rating partners. Whether they accepted or resisted it, all three set <strong>more boundaries</strong> in their intimate relationships.</p>
      <div class="rs-voices">${voices.map(([name,background,role,theme,view,quote]) => `<article aria-label="${name}">
        <header class="rs-person">
          <h4><span>${name}</span>${role}<small>${background}</small></h4>
          <img src="${base}${name.toLowerCase()}.png" alt="" loading="lazy" decoding="async">
        </header>
        <blockquote>“${quote}”</blockquote>
        <div class="rs-analysis"><h5>${theme}</h5><p>${view}</p></div>
      </article>`).join('')}</div>
    </div>
    <div id="rs-theory" class="in-block">
      <h3>Theoretical Framework</h3>
      <p>These theories explain how seemingly objective <strong>algorithmic feedback loops</strong> can <strong>shape our values</strong>.</p>
      <section class="rs-capital">
        <h4>The Political Economy of Quantified Intimacy</h4>
        <div class="rs-scholars" role="group" aria-label="Choose a scholar to explore their work">
          <svg class="rs-band" aria-hidden="true" viewBox="0 0 1200 230" preserveAspectRatio="none">
            <image href="${base}scholar-ribbon.webp" transform="translate(1210 0) skewY(-6) rotate(90)" width="226" height="1220" preserveAspectRatio="none"/>
          </svg>
          ${capital.map(([file,author,book,year],i)=>`<button type="button" class="rs-scholar" aria-controls="rs-reading-${i}" aria-pressed="${i===0}">
            <span class="rs-portrait"><img src="${base}scholar-${file}.webp" alt="" loading="lazy" decoding="async"></span>
            <b>${author}</b><span><cite>${book}</cite> (${year})</span>
          </button>`).join('')}
        </div>
        <div class="rs-readings" aria-live="polite">
          ${capital.map(([,author,book,year,title,copy,url],i)=>`<article id="rs-reading-${i}" aria-hidden="${i!==0}">
            <div><h5>${title}</h5><a href="${url}" target="_blank" rel="noopener">${author}${i===0?' (ed.)':''}, ${year}</a></div>
            <p>${copy}</p>
          </article>`).join('')}
        </div>
      </section>
      <section class="rs-circuit">
        <h4>The Cybernetic Circuit of Algorithmic Control</h4>
        <figure class="rs-framework" aria-label="Profile data passes through algorithmic filtering and returns as a ranked feed. Select a stage for another reading.">
          ${circuit.map(([label,question,items],i)=>`<button type="button" class="rs-stage" aria-pressed="false" aria-label="${label}. ${question}" aria-describedby="rs-stage-${i}-0">
            <span class="rs-step">
              ${i===1 ? roof : ''}
              <b>${label}</b>
              ${i===1 ? '<span>Inside the Black Box</span>' : flowArrow(i/2)}
            </span>
            <span class="rs-faces" aria-live="polite">
              ${items.map(([topic,author,book,year,file,copy],j)=>`<span class="rs-face" id="rs-stage-${i}-${j}" aria-hidden="${j===1}">
                ${file ? `<span class="rs-source"><img src="${base}${file}" alt="" loading="lazy" decoding="async"><span>${author}<span><cite>${book}</cite> (${year})</span></span></span>` : `<span class="rs-return" aria-hidden="true">
                  <svg viewBox="0 0 200 48" fill="none" stroke="currentColor" stroke-width="1.35">
                    <path d="M16 19H175Q190 19 190 31T175 43H23Q8 43 8 31V25M3 30L8 24L13 30"/>
                    ${[23,73,123,173].map(x=>`<rect x="${x-10}" y="2" width="20" height="28" rx="2" fill="var(--paper)"/><circle cx="${x}" cy="13" r="4"/><path d="M${x-6} 25a6 6 0 1 1 12 0" fill="currentColor"/>`).join('')}
                  </svg>
                </span>`}
                <strong>${topic}</strong><span>${copy}</span>
              </span>`).join('')}
            </span>
            <span class="rs-prompt" data-question="${question}">${question}</span>
          </button>`).join('')}
        </figure>
      </section>
    </div>
    <div id="rs-4" class="in-block">
      <h3>Field Research</h3>
      <div class="rs-field-intro">
        <p>Aoye, a mainstream Chinese matchmaking influencer, presents a <strong>patriarchal double standard</strong> as marriage advice. Livestreams, in-person events and a fan-made AI tool spread this advice as <strong>entertainment</strong> in <strong>youth culture</strong>.</p>
        ${evidence('aoye-profile',1028,410,'Large audiences across Chinese social media','Aoye’s social media profile, showing the number of followers.')}
      </div>
      <div class="rs-field">${field.map(({name,layout,plates,finding,note}) => `<article>
        <div><h4>${name}</h4><p>${finding}</p><p class="rs-note">${note}</p></div>
        <div class="rs-evidence rs-${layout}">${plates}</div>
      </article>`).join('')}</div>
      <p class="rs-insight">Young people are encouraged to <strong>objectify and rate themselves</strong>, then change to <strong>fit these standards</strong>.</p>
    </div>`;
  return chapter('intimacy-inspiration', inspiration) + chapter('intimacy-research', research);
}

// Both the cutout and its caption control the same paragraph. No image viewer here.
function setupResearchDiagrams(page) {
  const layout = page.querySelector('.era-layout');
  const map = layout.querySelector('.era-map');
  const buttons = [...layout.querySelectorAll('[data-era]')];
  const entries = [...layout.querySelectorAll('.era-entry')];
  const lines = [...layout.querySelectorAll('.era-lines path')];
  const narrow = matchMedia('(max-width: 760px)');
  // Measure the rotated figure and unrotated captions separately, including after a font swap.
  function connectPeriods() {
    if (!layout.isConnected) return;
    const box = layout.getBoundingClientRect();
    const paths = entries.map((entry,i) => {
      const dot = map.querySelector(`[data-era="${i}"] .era-no`).getBoundingClientRect();
      const label = entry.querySelector('button').getBoundingClientRect();
      const x = dot.left + dot.width/2 - box.left, y = dot.top + dot.height/2 - box.top;
      if (narrow.matches) {
        const a = label.left + label.width/2 - box.left;
        const b = (i<3 ? label.bottom+5 : label.top-5) - box.top;
        // Pass around the outside of the silk tail, not behind the print.
        if (i===4) return `M${a} ${b}V${b-14}H${box.width-2}V${y}H${x}`;
        const bend = i===2 ? y : b+(y-b)*.48;
        return `M${a} ${b}V${bend}H${x}V${y}`;
      }
      const left = i===0 || i===3;
      const a = (left ? label.right+9 : label.left-9) - box.left;
      const b = label.top + label.height/2 - box.top;
      // Stagger the two right-hand elbows when a long account pushes 03 below 05.
      const bend = i===2 ? a-box.width*.009 : i===4 ? a-box.width*.022 : a+(x-a)*.4;
      return `M${a} ${b}H${bend}V${y}H${x}`;
    });
    paths.forEach((d,i)=>lines[i].setAttribute('d',d));
  }
  const watcher = new ResizeObserver(() => {
    if (layout.isConnected) connectPeriods();
    else watcher.disconnect();
  });
  [layout,map,...layout.querySelectorAll('h4 button,.era-no')].forEach(el=>watcher.observe(el));
  document.fonts.ready.then(connectPeriods);
  const preview = era => {
    buttons.forEach(button => button.classList.toggle('is-lit',button.dataset.era===era));
    lines.forEach((line,i)=>line.classList.toggle('is-lit',String(i)===era));
  };
  map.addEventListener('contextmenu',event=>event.preventDefault());
  for (const button of buttons) {
    const era = button.dataset.era;
    button.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch') preview(era);});
    button.addEventListener('pointerleave',()=>preview(null));
    button.addEventListener('focus',()=>{if(button.matches(':focus-visible')) preview(era);});
    button.addEventListener('blur',()=>preview(null));
    button.addEventListener('click',()=>{
      const open = button.getAttribute('aria-expanded')!=='true';
      for (const other of buttons) other.setAttribute('aria-expanded',String(open && other.dataset.era===era));
      for (const entry of entries) entry.querySelector('p').hidden = !(open && entry.dataset.period===era);
      map.classList.toggle('has-choice',open);
      lines.forEach((line,i)=>line.classList.toggle('is-selected',open && i===Number(era)));
      connectPeriods();
      if (open && narrow.matches) {
        const item = entries[Number(era)].querySelector('p');
        if (item.getBoundingClientRect().bottom>innerHeight-16) item.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      }
    });
  }
  const scholars = [...page.querySelectorAll('.rs-scholar')];
  const readings = [...page.querySelectorAll('.rs-readings article')];
  scholars.forEach((button,i)=>button.addEventListener('click',()=>{
    scholars.forEach((other,k)=>{
      other.setAttribute('aria-pressed',String(k===i));
      readings[k].setAttribute('aria-hidden',String(k!==i));
    });
  }));

  // Each part of the circuit changes in place without shifting the next section.
  page.querySelectorAll('.rs-stage').forEach(stage=>{
    const faces = stage.querySelectorAll('.rs-face');
    const prompt = stage.querySelector('.rs-prompt');
    stage.addEventListener('click',()=>{
      const next = stage.getAttribute('aria-pressed')==='true' ? 0 : 1;
      stage.setAttribute('aria-pressed',String(Boolean(next)));
      stage.setAttribute('aria-describedby',faces[next].id);
      faces.forEach((face,i)=>face.setAttribute('aria-hidden',String(i!==next)));
      prompt.textContent = next ? 'Back to '+faces[0].querySelector('strong').textContent : prompt.dataset.question;
      stage.setAttribute('aria-label',stage.querySelector('.rs-step b').textContent+'. '+prompt.textContent);
    });
  });
}

// Read the entire synthesis before choosing whether to enlarge the handwritten board.
window.renderResearchNotes = function renderResearchNotes() {
  const entries = [
    ['2', 'People with fewer resources were filtered out early.'],
    ['3', 'The system turns gender roles into market rules.'],
    ['4', 'Matching criteria give users a sense of direction.'],
    ['2 5', 'Someone repeatedly excluded may stop seeing intimacy as possible.'],
    ['1 4', 'Matchmaking forms reduce uncertainty quickly.'],
    ['5', 'Repeated comparison can produce shame and resentment.'],
    ['1', 'The logic of dating begins to affect friendships and family relationships.'],
    ['5', 'Romantic rejection becomes a judgement of personal worth.'],
    ['1', 'A livestream consultation can reduce a complex case to a single value.'],
    ['3 5', 'Emotional hurt can turn into distrust of people of another gender.'],
    ['1 4', 'People begin to describe themselves like market profiles.'],
    ['4', 'People call it personal choice after the system teaches them what counts.'],
    ['1', 'A sketch shows different kinds of assets entering the same funnel.'],
    ['1', 'Compatibility becomes a calculation of matching conditions.'],
    ['2', 'An asset requirement decides who can enter an event before anyone meets.'],
    ['4', 'People feel safer when the standards are visible.'],
    ['1', 'Platforms reward what is visible at a glance. Some qualities take time to understand.'],
    ['1 4', 'People ask what an everyday relationship can give them in return.'],
    ['2 3', 'Marriage becomes a way to protect social position.'],
    ['1', 'Personality appears late in a profile and only in vague or brief terms.'],
    ['3', 'Men are asked to prove income, assets and career stability.'],
    ['3', 'Women are asked to prove youth, beauty and family respectability.'],
    ['1 4', 'AI agents make self-evaluation more accessible.'],
    ['2 5', 'Some people withdraw before trying.']
  ];
  const filters = [
    ['Quantification', 'Profiles turn personal traits into scores.'],
    ['Social exclusion', 'Entry rules screen people out before they meet.'],
    ['Gendered standards', 'Men had to prove wealth. Some women could qualify on youth and appearance.'],
    ['Cognitive dissonance', 'People can internalize the very standards they question.'],
    ['Rejection and self-worth', 'A rejected match can feel like a judgement of personal worth.']
  ];

  return `<section class="rn-study" aria-labelledby="rn-title">
    <h3 id="rn-title">Research Synthesis</h3>
    <p>I grouped <strong>24 observations</strong> from interviews and fieldwork into <strong>five themes</strong>.</p>
    <div class="rn-layout">
      <figure class="case-figure rn-board">
        <img src="assets/p1-concept/coded-observations.webp" width="1574" height="610" loading="lazy" decoding="async" alt="Twenty-four handwritten and illustrated field notes, each tagged with one or more of the five numbered themes.">
        <figcaption>Interview and fieldwork notes grouped by theme</figcaption>
      </figure>
      <div class="rn-funnel">
        <span class="rn-illustration"><img src="assets/p1-concept/screening.webp" width="2074" height="800" decoding="async" loading="lazy"
          alt="Faces pass through narrower filters. Rejected profiles leave the funnel at different stages.">
          <span class="rn-markers" aria-hidden="true">${filters.map((_,i)=>`<span>${i+1}</span>`).join('')}</span>
        </span>
      </div>
    </div>
    <ol class="rn-themes">${filters.map(([title,description],i)=>`<li>
      <h4><span>${i+1}</span>${title}</h4><p>${description}</p>
    </li>`).join('')}</ol>
    <details class="rn-transcript">
      <summary>Read all 24 observations</summary>
      <ol>${entries.map(([tags,copy])=>`<li>${copy}<small>${tags.split(' ').map(n=>filters[n-1][0]).join(' · ')}</small></li>`).join('')}</ol>
    </details>
  </section>`;
};
