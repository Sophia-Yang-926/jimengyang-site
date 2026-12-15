function intimacyResearch(chapter) {
  const base = 'assets/p1-research/';
  const photo = (file, caption, width, height) => `<span class="rs-photo"><img src="${base + file}" alt="${caption}" width="${width}" height="${height}" loading="lazy" decoding="async"></span>`;
  const periods = [
    ['Ming–Qing China', '1368–1912', 'Kinship Alliance and Lineage Continuity', 'Families arranged marriages to protect <b>property and reputation</b>, preserve social standing and continue the family line.'],
    ['Republican China', '1912–1949', 'Free Love and Bourgeois Asset Matching', 'As <b>individual choice</b> gained ground, modern schooling and study abroad became new markers of bourgeois status.'],
    ['Early PRC', '1950s–1970s', 'Political Safety and Class Alignment', 'The 1950 Marriage Law promoted <b>free choice</b> and monogamy. Under the planned economy, class, political identity and family origin still shaped partner choice.'],
    ['Reform Era', '1980s–1990s', 'Consumerism and Economic Security', 'As markets expanded, a <b>steady income</b> and household goods such as a TV or washing machine signalled financial security.'],
    ['Platform Era', '2010s–Present', 'Algorithmic Matching and Datafied Intimacy', 'Dating apps make <b>income, education and appearance</b> easy to compare before a first meeting. Rising living costs give material security greater weight in choosing a partner.']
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
    [80.73, 'Couldn’t ignore material needs'],
    [79.82, 'Saw scores as guidance only'],
    [44.04, 'Said scores could clarify priorities']
  ];
  const voices = [
    ['Emma', 'The Rule Believer', 'Anticipatory Internalization', 'Before she began dating, Emma already valued <strong>current income</strong> over a partner’s future earning potential.', 'In today’s world, turning conditions into numbers feels more efficient. That is what people need.'],
    ['Ivy', 'The Critical Resister', 'Boundary-Making', 'Ivy said she might end a relationship if a partner’s <strong>income</strong> fell far below what she expected.', 'I do not want marriage to feel like selling my body for someone else’s resources.'],
    ['Alex', 'The Measured Outsider', 'Wounded Exclusion', 'Alex had faced rejection over <strong>family background</strong>. He preferred that such judgments remain private.', 'I respect being measured by conditions, as long as it is not said directly to me.']
  ];
  const capital = [
    ['Symbolic Assets','Arjun Appadurai','The Social Life of Things','A home or a degree can mean many things to its owner. As profiles circulate, these details become <strong>signs of status</strong> that people compare and trade against one another.'],
    ['Emotional Capitalism','Eva Illouz','Cold Intimacies','A search for affection can start to resemble a calculation of <strong>benefit and risk</strong>. I see this shift when someone weighs a partner’s current income against the uncertainty of building a life together.'],
    ['The Violence of Measurement','Stephen Jay Gould','The Mismeasure of Man','A compatibility score can make a <strong>social judgment look like a fact</strong> about a person. A preference for wealth can then appear to justify excluding people who have less.']
  ];
  // Interpretations from the final Figma spread, distinct from participant quotations.
  const circuit = [
    ['Input Stage','Profile data and behavior',[
      ['Enclosing User Engagement','Jodi Dean','Blog Theory','dean','I see <strong>platform capture</strong> in the way a swipe both expresses a preference and shapes the next set of profiles. With repetition, the platform’s categories can begin to feel natural.'],
      ['Extracting Behavioral Inputs','Shoshana Zuboff','The Age of Surveillance Capitalism','zuboff','A platform can turn a pause, a click or a reply into <strong>behavioral data</strong> to predict desire. Giving certain profiles more visibility can also change what users come to want.']
    ]],
    ['Inside the Black Box','Algorithmic filtering',[
      ['Algorithmic Rationalization','Evgeny Morozov','To Save Everything, Click Here','morozov','<strong>Technological solutionism</strong> treats finding a partner as an optimization problem. A score has little room for chance encounters or the way a conversation feels.'],
      ['Structural Black Box Opacity','Frank Pasquale','The Black Box Society','pasquale','Users see a match without seeing <strong>which signals counted</strong>, how much each mattered or who was screened out. That imbalance makes it difficult to question a ranking.']
    ]],
    ['The Output','Ranked feed',[
      ['Curated Romantic Reality','','','','The feed presents only a selection of potential partners. Repeated exposure to the same traits can make the platform’s priorities look like a shared definition of desirability.'],
      ['The Filter Bubble','','','','Choosing from that limited pool sends fresh signals back into the ranking system. A narrow range of possibilities can come to feel like the full range of people we might love.']
    ]]
  ];
  const swipe = [
    'Suppose I linger on a profile that lists a prestigious job. The app records my pause, but it cannot tell what caught my eye.',
    'The system might read that pause as a preference for professional status. I cannot see the weight it gives that guess.',
    'More profiles with prestigious jobs appear. My next choice comes from that narrower pool and feeds the same assumption back into the system.'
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
    </figure>
    <p class="rs-question">This project examines how <em>algorithmic matchmaking</em> reshapes intimate <em>relationships</em> and <em>self-worth</em>.</p>
    <div id="rs-1" class="in-block rs-history">
      <h3>The Evolution of Marriage Practices in China</h3>
      <p>Marriage in China has long involved an <strong>exchange of resources and status</strong>. Consumer culture and dating algorithms make that exchange faster, more visible and easier to measure.</p>
      <div class="era-layout">
        <div class="era-map" role="group" aria-label="Select one of the five scenes to explore its period">
          ${periods.map(([name,date],i)=>`<button type="button" class="era-scene" data-era="${i}" aria-expanded="false" aria-controls="era-account-${i}" aria-label="0${i+1} ${name}, ${date}">
            <span class="era-cutout" aria-hidden="true" style="background-image:url('${base}era-${scenes[i]}.webp')"></span>
            <span class="era-no" aria-hidden="true">0${i+1}</span>
          </button>`).join('')}
        </div>
        ${periods.map(([name,date,theme,copy],i) => `<section class="era-entry" data-period="${i}">
          <h4><button type="button" data-era="${i}" aria-expanded="false" aria-controls="era-account-${i}">
            <span class="era-label"><b>0${i+1}</b> ${name}</span><small>${date}</small>
            <span class="era-theme">${theme}</span>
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
          <div class="rs-axis"><b>Selected partner preferences</b><span>Mean rating (1–5)</span></div>
          <ol aria-label="Selected partner preferences by mean rating on a scale of one to five">
            ${ratings.map(([name,value]) => `<li style="--rating:${value*20}%"><span>${name}</span><i aria-hidden="true"></i><b>${value.toFixed(2)}</b></li>`).join('')}
          </ol>
        </div>
        <div>
          <ul class="rs-shares" aria-label="Survey responses">
            ${shares.map(([share,copy]) => `<li><b style="--share:${share}%">${share}%</b> ${copy}</li>`).join('')}
          </ul>
          <p>Respondents put <strong>personality</strong> and <strong>communication</strong> first, yet most felt they could not set <strong>material concerns</strong> aside.</p>
        </div>
      </div>
    </div>
    <div id="rs-3" class="in-block">
      <header class="rs-interviews"><h3>Interviews</h3><small>Three of eight in-depth interviews</small></header>
      <p>Emma accepted the rules, Ivy challenged them and Alex felt their cost. All three drew <strong>firmer boundaries</strong> in their relationships.</p>
      <div class="rs-voices">${voices.map(([name,role,theme,view,quote]) => `<article aria-label="${name}">
        <header class="rs-person">
          <h4><span>${name}</span>${role}</h4>
          <img src="${base}${name.toLowerCase()}.png" alt="" loading="lazy" decoding="async">
        </header>
        <blockquote>“${quote}”</blockquote>
        <div class="rs-analysis"><h5>${theme}</h5><p>${view}</p></div>
      </article>`).join('')}</div>
    </div>
    <div id="rs-theory" class="in-block">
      <h3>Theoretical Framework</h3>
      <p>How does a platform learn what we want, and how might its recommendations <strong>change what we want</strong>?</p>
      <section class="rs-capital">
        <h4>The Political Economy of Quantified Intimacy</h4>
        <div class="rs-capital-body">
          <img src="${base}theory-intimate-capital.webp" loading="lazy" decoding="async" width="920" height="1078" alt="Arjun Appadurai, Eva Illouz and Stephen Jay Gould along a red wedding ribbon.">
          <div>${capital.map(([title,author,book,copy])=>`<article>
            <h5>${title}</h5><div class="rs-byline">${author} <cite>${book}</cite></div>
            <p>${copy}</p>
          </article>`).join('')}</div>
        </div>
      </section>
      <section class="rs-circuit">
        <h4>The Cybernetic Circuit of Algorithmic Control</h4>
        <p>A dating platform can turn a gesture into a prediction, use that prediction to rank profiles and <strong>learn again from the choices it has shaped</strong>.</p>
        <figure class="rs-framework" aria-label="User behavior passes through a black box of algorithmic filtering and returns as a ranked feed.">
          ${circuit.map(([label,sub,items],i) => `<section class="rs-stage${i===0?' is-traced':''}">
            <header class="rs-step">
              ${i===1 ? roof : ''}
              <h5>${label}</h5><span>${sub}</span>
              ${i===1 ? '' : flowArrow(i/2)}
            </header>
            ${items.map(([topic,author,book,file,copy])=>`<article>
              <h6>${topic}</h6>
              ${file ? `<div class="rs-source"><img src="${base}theory-${file}.webp" alt="" width="420" height="420" loading="lazy" decoding="async"><span>${author}<cite>${book}</cite></span></div>` : ''}
              <p>${copy}</p>
            </article>`).join('')}
          </section>`).join('')}
        </figure>
        <div class="rs-trace">
          <div class="rs-track" role="group" aria-label="Trace one hypothetical swipe through the system">
            <h5>Follow one swipe</h5>
            ${['Input','Filtering','Feed'].map((label,i)=>`<button type="button" data-trace="${i}" aria-controls="rs-swipe-example" aria-pressed="${i===0}"><span>0${i+1}</span> ${label}</button>`).join('')}
          </div>
          <div id="rs-swipe-example" aria-live="polite">${swipe.map((copy,i)=>`<p${i?' hidden':''}>${copy}</p>`).join('')}</div>
        </div>
        <div class="rs-inference">
          <p><strong>Conclusion</strong> When the rules stay hidden, a curated feed can look like a consensus. A preference that the platform helped shape may feel entirely our own.</p>
          <p><strong>Hypothesis</strong> I expect people to give economic status and measurable traits more weight after using a structured matching system than they did before.</p>
        </div>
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
  const preview = era => buttons.forEach(button => button.classList.toggle('is-lit',button.dataset.era===era));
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
      if (open && matchMedia('(max-width: 979px)').matches) {
        const item = entries[Number(era)];
        const r = item.getBoundingClientRect();
        if (r.bottom>innerHeight-16 || r.top<90) item.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      }
    });
  }
  const controls = [...page.querySelectorAll('[data-trace]')];
  const stages = [...page.querySelectorAll('.rs-stage')];
  const examples = [...page.querySelectorAll('#rs-swipe-example p')];
  controls.forEach((button,i)=>button.addEventListener('click',()=>{
    controls.forEach((b,k)=>{
      b.setAttribute('aria-pressed',String(k===i));
      stages[k].classList.toggle('is-traced',k===i);
      examples[k].hidden=k!==i;
    });
  }));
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
