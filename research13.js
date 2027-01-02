function intimacyResearch(chapter) {
  const base = 'assets/p1-research/';
  const photo = (file, caption, width, height) => `<span class="rs-photo"><img src="${base + file}" alt="${caption}" width="${width}" height="${height}" loading="lazy" decoding="async"></span>`;
  const periods = [
    ['Ming–Qing China', '1368–1912', 'Families arranged marriages to protect <b>property</b> and <b>reputation</b>, preserve social standing and continue the family line.'],
    ['Republican China', '1912–1949', 'As <b>individual choice</b> gained ground, modern schooling and study abroad became new markers of <b>bourgeois status</b>.'],
    ['Early PRC', '1950s–1970s', 'The 1950 Marriage Law promoted <b>free choice</b> and monogamy. Under the planned economy, class, political identity and <b>family origin</b> still shaped partner choice.'],
    ['Reform Era', '1980s–1990s', 'As markets expanded, a <b>steady income</b> and <b>household goods</b> such as a TV or washing machine signalled financial security.'],
    ['Platform Era', '2010s–Present', 'Dating apps make income, education and appearance easy to compare <b>before a first meeting</b>. Rising living costs give <b>material security</b> greater weight in choosing a partner.']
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
    ['80.86', 'Couldn’t ignore material needs', 'Even if I do not want to be materialistic, it is difficult for me to ignore practical conditions when choosing a partner.'],
    ['79.90', 'Saw scores as guidance only', 'I believe a platform’s or algorithm’s compatibility score can only serve as a reference. It cannot tell whether two people are suited to an intimate relationship.'],
    ['44.02', 'Said scores could clarify priorities', 'I believe translating dating conditions into scores can help me see what I truly value.']
  ];
  // Keep the original paper-cut pattern on each wedge. The other sector shows its outline.
  function paperCut(i,percentage) {
    const angle = Number(percentage)*Math.PI/50;
    const edge = `M0 0V-92A92 92 0 ${percentage>50?1:0} 1 ${92*Math.sin(angle)} ${-92*Math.cos(angle)}Z`;
    const id = 'survey-pie-'+i;
    const petals = [
      'M-16-34 Q-16-48-8-48 Q-4-54 0-60 Q4-54 8-48 Q16-48 16-34Z M0-54 Q-9-43 0-41 Q9-43 0-54Z',
      'M-13-35 Q-21-53-7-51 L0-59 7-51 Q21-53 13-35Z M0-53 L-5-46 0-41 5-46Z',
      'M-16-35 Q-21-53-10-49 Q0-67 10-49 Q21-53 16-35Z M0-43 C-17-54-2-53 0-49 C2-53 17-54 0-43Z'
    ];
    const flower = filled => `<g fill="${filled?'currentColor':'none'}" stroke="${filled?'none':'currentColor'}" stroke-width=".85">
      <circle r="39"/>
      ${Array.from({length:10},(_,n)=>`<g transform="rotate(${36*n})">
        <path fill-rule="evenodd" d="${petals[i]}"/>
        <g transform="rotate(18)"><path d="M-4-39Q-3-46 0-49Q3-46 4-39Z"/><circle cy="-51" r="1.8"/></g>
        <path d="M-9-37Q0-34 9-37Q0-31-9-37Z" fill="${filled?'var(--paper)':'currentColor'}" stroke="none"/>
        <circle cy="-36" r="1.15" transform="rotate(18)" fill="${filled?'var(--paper)':'currentColor'}" stroke="none"/>
      </g>`).join('')}
    </g>`;
    const value = `<text x="0" y="5.5" text-anchor="middle">${percentage}%</text>`;
    return `<svg viewBox="-62 -62 124 124" aria-hidden="true">
      <defs><clipPath id="${id}"><path d="${edge}"/></clipPath></defs>
      ${flower(false)}<g fill="currentColor">${value}</g>
      <g clip-path="url(#${id})">${flower(true)}<g fill="var(--paper)">${value}</g></g>
    </svg>`;
  }
  const voices = [
    ['Emma', 'Emma loved watching <strong>matchmaking livestreams</strong>. She often heard hosts judge potential partners by how much they earned.', 'The Rule Believer', 'Anticipatory Internalization', 'Before she’d even started dating, Emma had <strong>adopted the hosts’ priorities</strong>. She put more weight on a partner’s <strong>current income</strong> than on what he might earn later.', 'In today’s world, turning conditions into numbers feels more efficient. That is what people need.'],
    ['Ivy', 'Ivy’s <strong>feminist beliefs</strong> shaped how she thought about marriage. She wanted to earn her own living so she could <strong>choose whom to marry</strong>.', 'The Critical Resister', 'Boundary-Making', 'Ivy questioned why women should trade their independence for money. Yet she expected a boyfriend to <strong>earn a high income</strong> and said she might <strong>leave</strong> if he fell far short of that expectation.', 'I do not want marriage to feel like selling my body for someone else’s resources.'],
    ['Alex', 'Alex dated throughout his studies. After graduation, <strong>unstable work</strong> led to <strong>repeated rejection</strong> in matchmaking.', 'The Measured Outsider', 'Wounded Exclusion', 'Alex had faced rejection over <strong>family background</strong>. He preferred that such judgments <strong>remain private</strong>.', 'I respect being measured by conditions, as long as it is not said directly to me.']
  ];
  // A continuous strand wraps each quotation. Its tip follows the portrait column.
  const speechThread = `<svg class="rs-thread" viewBox="0 0 360 132" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
    <path d="M161 128 C114 128 51 134 22 120 C2 110 2 89 3 62 C4 22 12 5 48 4 C121 1 216 6 289 3 C340 1 358 10 357 58 C356 95 361 125 308 127 Q268 129 251 128"/>
    <path class="rs-tail-right" d="M161 128 Q192 127 213 128 C229 129 248 137 257 147 Q255 137 240 128 L251 128"/>
    <path class="rs-tail-centre" d="M161 128 Q177 132 186 147 Q186 138 180 128 Q205 126 251 128"/>
  </svg>`;
  const capital = [
    ['appadurai','Arjun Appadurai','The Social Life of Things',1986,'Symbolic Assets',
      'Appadurai follows objects as they move between people and <strong>acquire value</strong>. On a dating profile, a home can become a <strong>sign of status</strong> that strangers compare.',
      'https://www.cambridge.org/core/books/abs/social-life-of-things/introduction-commodities-and-the-politics-of-value/B93E149DA4FA8E92F342ABBF7302E1B4'],
    ['illouz','Eva Illouz','Cold Intimacies',2007,'Emotional Capitalism',
      'Illouz describes how the <strong>language of the market</strong> enters intimate life. I see this in Emma’s choice to weigh <strong>current income</strong> more heavily than a partner’s future prospects.',
      'https://www.wiley.com/en-gb/cold-intimacies-the-making-of-emotional-capitalism-p-9780745639055'],
    ['gould','Stephen Jay Gould','The Mismeasure of Man',1981,'The Violence of Measurement',
      'Gould questions the idea that a <strong>single number</strong> can capture a person’s abilities. A compatibility score carries a similar risk when it turns a <strong>judgment about someone’s worth</strong> into a seemingly <strong>objective rank</strong>.',
      'https://catalog.library.tamu.edu/Record/in00000071112/Description']
  ];
  // Each row is one part of the circuit. All three parts turn to their second reading together.
  const circuit = [
    ['Profile data and behavior', [
      ['Capture','Jodi Dean','Blog Theory',2010,'dean','Each swipe helps rank the profiles that influence our <b>next swipe</b>.'],
      ['Behavioral data','Shoshana Zuboff','The Age of Surveillance Capitalism',2019,'zuboff','A dating app can turn the <b>time we spend</b> on a profile into a <b>prediction</b> about whom we want to meet.']
    ]],
    ['Algorithmic filtering', [
      ['Opacity','Frank Pasquale','The Black Box Society',2015,'pasquale','When ranking rules stay hidden, we can mistake a <b>filtered feed</b> for <b>consensus</b>.'],
      ['Technological solutionism','Evgeny Morozov','To Save Everything, Click Here',2013,'morozov','Reducing compatibility to a <b>ranking</b> leaves little room for <b>chance encounters</b> or the ease of a conversation.']
    ]],
    ['Ranked feed', [
      ['Reification','Stephen Jay Gould','The Mismeasure of Man',1981,'gould','A score can make a <b>social judgment</b> look like a <b>fact</b> about a person.'],
      ['The filter bubble','Eli Pariser','The Filter Bubble',2011,'pariser','If I pause on a profile with a prestigious job, I may see more people with similar jobs. The <b>fewer alternatives</b> I see, the more natural that preference feels.']
    ]]
  ];
  // Eli Pariser's high-resolution portrait is from https://concordia.net/community/eli-pariser/
  const portrait = file => {
    if (file === 'appadurai') return `<span class="rs-lens" data-portrait="appadurai"><img src="${base}appadurai-studio.webp" alt="" decoding="async"></span>`;
    const ext = file === 'pariser' ? 'jpg' : 'webp';
    return `<span class="rs-lens" data-portrait="${file}"><img src="${base}portrait-${file}.${ext}" alt="" loading="eager" decoding="async"></span>`;
  };
  // The annotation layer is registered to the source image, independently of the caption.
  const fieldEvents = [
    ['shanghai','webp',1160,1842,19.07,'Proof of wealth',
      'A Shanghai event notice lists financial requirements and an alternative interview for women.',
      'Men had to document <strong>¥50 million in family assets</strong> or <strong>¥5 million in annual income</strong>. Women could qualify on the same terms for ¥5,000. A second route offered free entry to women aged 28 or younger who passed a screening for appearance and background.'],
    ['july','jpg',1080,1516,37.32,'The entry fee',
      'The July notice lists a fee of 998 yuan and a separate interview route.',
      'A separate July notice for several cities lists a <strong>¥998 fee</strong>. Women under 30 could enter free if the organiser approved their looks and at least one other qualification, such as an advanced degree, a respectable job or a well-off family.'],
    ['height','jpg',540,960,0,'Height',
      'The sign behind the speaker reads “Beijing event for tall singles.”',
      'The screen reads <strong>“Beijing event for tall singles.”</strong> Before anyone spoke, the organiser had already made height a basis for deciding who could meet.'],
    ['floor','webp',1070,1911,0,'Introductions',
      'A guest introduces himself to strangers at a microphone.',
      'A guest takes the microphone. Everyone listening has already <strong>passed a screening</strong>. What might look like a spontaneous preference for similar partners can begin with the guest list.'],
    ['host','webp',1070,1900,0,'The host’s role',
      'Aoye addresses a group of guests seated around tables.',
      'Aoye hosts the introductions and sells access to the gathering. That gives the organiser the power to <strong>set the price of entry</strong> and define which qualities can stand in for money.']
  ];
  function eventFan() {
    return `<div class="rs-fan">
      <div class="rs-fan-tools"><span>Select an image to read my field notes.</span>
        <button type="button" disabled>Show all</button>
      </div>
      <div class="rs-fan-layout">
        <div role="group" aria-label="Event photographs and notices" class="rs-leaves">
          ${fieldEvents.map(([key,ext,w,h,top,title,alt],i)=>`<button type="button" class="rs-leaf" aria-label="${title}" aria-controls="rs-event-${key}" aria-expanded="false">
            <span class="rs-fold">
              <span class="rs-frame" style="--top:${top/100}">
                ${photo('field-'+key+'.'+ext,alt,w,h)}
                <img class="rs-ink" src="${base}note-${key}.svg${noteVersions[key]?'?v='+noteVersions[key]:''}" loading="lazy" alt="">
              </span>
            </span>
            <span class="rs-leaf-name"><b>0${i+1}</b> <span>${title}</span></span>
          </button>`).join('')}
        </div>
        <div class="rs-fan-notes" aria-live="polite">
          ${fieldEvents.map(([key,,,,,title,,detail],i)=>`<div id="rs-event-${key}" hidden>
            <h5>0${i+1} &nbsp; ${title}</h5><p>${detail}</p>
            ${key==='height'?'<a target="_blank" rel="noopener noreferrer" href="https://www.douyin.com/user/MS4wLjABAAAAHKzU5_DK0yuxdbYMcFb61CqleHmLDGHzUSiV6rYzeR8">Aoye’s event footage on Douyin</a>':''}
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  }
  const noteVersions = { floor:'99d3eb5bf2bd', host:'6c9f9e8321c9', choice:'2a521adcf386', report:'149a06efe2df' };
  function plate(key,file,w,h,top,caption,alt) {
    const version = noteVersions[key] ? '?v=' + noteVersions[key] : '';
    return `<figure class="rs-plate rs-${key}">
      <div class="rs-sheet" style="padding-top:${top}%">
        ${photo(file,alt,w,h)}
        <img class="rs-ink" src="${base}note-${key}.svg${version}" alt="" loading="lazy" decoding="async">
      </div>
      ${caption ? `<figcaption>${caption}</figcaption>` : ''}
    </figure>`;
  }
  // Geometry from the final PDF, page 3. Both strokes broaden towards the filtering box.
  const arrows = [
    ['42 591 131 22','M42 611C67 595 111 591 152 599L153.5 593.5 173 606.5 150 611.7 151 606C114 597 73 598 42 611Z'],
    ['320 591 131 22','M320 599C358 591 404 594 438 606L439.5 602 451 611 436 612.5 437.5 608C401 598 358 598 320 606Z']
  ];
  const flowArrow = i => `<svg aria-hidden="true" class="rs-arrow" viewBox="${arrows[i][0]}" preserveAspectRatio="none"><path fill="currentColor" d="${arrows[i][1]}"/></svg>`;
  const inspiration = `
    <div id="rs-0" class="in-block rs-origin">
      <section><h3>Starting Point</h3>
        <p>As my friends and I began thinking seriously about relationships, dating apps, matchmaking events and livestreams were gaining popularity in China. When we got together, we’d often debate how much <strong>income, property and family background</strong> mattered to us in a partner. We’d also wonder <strong>how we measured up by those same standards</strong>.</p>
      </section>
      <section><h3>Why It Matters</h3>
        <p>The standards built into matchmaking platforms can shape <strong>who we’re willing to date</strong> and <strong>how we judge our own worth</strong>. I studied how these social expectations become matching rules and recreated that logic in my installation. I wanted visitors to experience the tension of <strong>rating themselves on someone else’s terms</strong>.</p>
      </section>
    </div>
    <figure class="rs-panorama">
      <img src="${base}market-collage.webp" width="3172" height="1417" alt="In a wedding collage, a couple balances against a car, property, money and the rise and fall of the market." loading="lazy" decoding="async">
      <figcaption class="rs-question"><span>“</span>This project examines how <em>algorithmic matchmaking</em> reshapes intimate <em>relationships</em> and <em>self-worth</em>.<span>”</span></figcaption>
    </figure>
    <div id="rs-1" class="in-block rs-history">
      <div class="rs-prompt"><h3>The Evolution of Marriage Practices in China</h3><span><span class="rs-click">Click</span><span class="rs-tap">Tap</span> any period for more details</span></div>
      <p>Marriage in China has long involved an exchange of <strong>resources</strong> and <strong>status</strong>. Consumer culture and dating algorithms make that exchange faster, more visible and <strong>easier to measure</strong>.</p>
      <div class="era-layout">
        <svg class="era-lines" aria-hidden="true">${periods.map(()=>'<path/>').join('')}</svg>
        <div class="era-map" role="group" aria-label="Five periods in the history of marriage in China">
          ${periods.map(([name,date],i)=>`<button type="button" class="era-scene" data-era="${i}" aria-expanded="false" aria-controls="era-account-${i}" aria-label="0${i+1} ${name}, ${date}">
            <span class="era-collage" aria-hidden="true">
              <span class="era-cutout" style="background-image:url('${base}era-${scenes[i]}.webp')"></span>
            </span>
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
      <h3>Survey</h3>
      <p>In my anonymous survey, <strong>209 respondents</strong> rated <strong>ten criteria</strong> for choosing a partner on a five-point scale and reflected on how <strong>compatibility scores</strong> influence their choices.</p>
      <div class="rs-charts">
        <div>
          <div class="rs-axis"><b>When choosing a partner, how important is each of the following to you?</b><span>Five of ten criteria, mean rating (1–5)</span></div>
          <ol aria-label="Selected partner preferences by mean rating on a scale of one to five">
            ${ratings.map(([name,value]) => `<li style="--rating:${value*20}%"><span>${name}</span><i aria-hidden="true"></i><b>${value.toFixed(2)}</b></li>`).join('')}
          </ol>
        </div>
        <div>
          <div class="rs-axis"><b>How strongly do you agree with each statement?</b><span>Share who agreed or strongly agreed</span></div>
          <ul class="rs-shares" aria-label="Share who agreed or strongly agreed">
            ${shares.map(([share,copy,question],i) => `<li>
              <span class="rs-cut">${paperCut(i,share)}<b>${share}%</b></span>
              <strong>${copy}</strong><span>“${question}”</span>
            </li>`).join('')}
          </ul>
          <p class="rs-finding">Respondents gave the highest rating to <strong>personality, emotional stability</strong> and <strong>communication</strong> (4.50 out of 5). Yet four in five also said they found it hard to set <strong>material needs</strong> aside.</p>
        </div>
      </div>
    </div>
    <div id="rs-3" class="in-block">
      <h3>Interviews</h3>
      <p>I selected these <strong>three accounts</strong> from <strong>eight in-depth interviews</strong>. Each person spoke about what it meant to set a standard for a partner or to fall short of someone else’s.</p>
      <div class="rs-voices">
        ${voices.map(([name,background,role,theme,view,quote]) => `<article aria-label="${name}">
          <blockquote>${speechThread}<span>“${quote}”</span></blockquote>
          <header class="rs-person">
            <h4><span>${name}</span>${role}</h4>
            <span class="rs-sitter" aria-hidden="true"></span>
          </header>
          <p class="rs-background">${background}</p>
          <div class="rs-analysis"><h5>${theme}</h5><p>${view}</p></div>
        </article>`).join('')}
      </div>
      <p class="rs-interview-finding">The interviews helped me understand how a question about salary could also be a question about <strong>building a stable life together</strong>. What happens when a platform turns that concern into a <strong>cutoff</strong> and rules someone out before the two people meet?</p>
    </div>
    <div id="rs-theory" class="in-block">
      <h3>Theoretical Framework</h3>
      <p>These theories explain how seemingly objective <strong>algorithmic feedback loops</strong> can <strong>shape our values</strong>.</p>
      <section class="rs-capital">
        <div class="rs-prompt"><h4>The Political Economy of Quantified Intimacy</h4><span>Select a portrait to read each perspective.</span></div>
        <div class="rs-scholars" role="group" aria-label="Choose a scholar to explore their work">
          <svg class="rs-band" aria-hidden="true" viewBox="0 0 1200 230" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rs-silk" x2="1" y2=".08">
                <stop stop-color="#8a121b"/><stop offset=".14" stop-color="#a53133"/>
                <stop offset=".26" stop-color="#a94749"/><stop offset=".36" stop-color="#90101a"/>
                <stop offset=".52" stop-color="#a23339"/><stop offset=".68" stop-color="#ad4445"/>
                <stop offset=".77" stop-color="#951423"/><stop offset=".9" stop-color="#ab3439"/><stop offset="1" stop-color="#ad1c1c"/>
              </linearGradient>
            </defs>
            <path fill="#e7a398" opacity=".42" d="M0 174C182 203 236 16 442 79S804 213 971 139S1114 92 1200 103V153C1076 112 976 216 786 201S507 101 341 132S81 249 0 214Z"/>
            <path fill="url(#rs-silk)" d="M0 148C179 135 298 27 466 81S750 203 934 143S1135 60 1200 80V137C1082 105 986 212 809 201S557 112 405 130S89 222 0 202Z"/>
            <path fill="#8d101b" opacity=".7" d="M297 78Q385 51 466 81C413 69 411 135 344 139C385 125 349 76 297 78M819 166Q913 159 1014 111C958 127 979 175 917 192C946 155 873 174 819 166"/>
            <path fill="#e9b7b3" opacity=".35" d="M0 163C148 158 304 51 393 74C286 63 125 173 0 178ZM484 88C645 128 743 224 923 148C752 233 623 153 484 88"/>
          </svg>
          ${capital.map(([file,author,book,year],i)=>`<button type="button" class="rs-scholar" aria-controls="rs-reading-${i}" aria-pressed="${i===0}">
            <span class="rs-portrait">${portrait(file)}</span>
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
        <div class="rs-instructions"><p class="rs-direction" id="rs-direction"><strong><span class="rs-click">Click</span><span class="rs-tap">Tap</span> the black box to rotate it</strong> and see how a dating app can shape your preferences.</p>
          <button type="button" class="rs-play" aria-controls="rs-readings-1">Pause rotation</button>
        </div>
        <figure class="rs-framework" data-side="0" aria-label="The black box of algorithmic matching">
          ${circuit.map(([label,items],i)=>`<div class="rs-stage">
            ${i===1 ? '' : `<div class="rs-step">${label}${flowArrow(i/2)}</div>`}
            <div class="rs-faces" id="rs-readings-${i}">
              ${items.map(([topic,author,book,year,file,copy],j)=>`<div class="rs-face" id="rs-stage-${i}-${j}" aria-hidden="${j===1}">
                ${i===1 ? `<div class="rs-step">${label}</div>` : ''}
                <div class="rs-source">
                  ${portrait(file)}<div>${author}<span><cite>${book}</cite> (${year})</span></div>
                </div>
                <strong>${topic}</strong><span>${copy}</span>
              </div>`).join('')}
              ${i===1?`<svg class="rs-solid" aria-hidden="true" focusable="false">
                <defs>
                  <linearGradient id="rs-plum" x2="1" y2="1"><stop stop-color="#382930"/><stop offset="1" stop-color="#201a1e"/></linearGradient>
                  <linearGradient id="rs-wine" x2="1" y2="1"><stop stop-color="#49242b"/><stop offset="1" stop-color="#281820"/></linearGradient>
                  <linearGradient id="rs-lid" x2=".25" y2="1"><stop stop-color="#694751"/><stop offset="1" stop-color="#453039"/></linearGradient>
                  <linearGradient id="rs-edge" x2="1" y2=".2"><stop stop-color="#302128"/><stop offset="1" stop-color="#130d10"/></linearGradient>
                </defs>
                <path fill="url(#rs-plum)"/><path fill="url(#rs-lid)"/><path fill="url(#rs-edge)"/>
              </svg>`:''}
            </div>
            ${i===1 ? `<button type="button" class="rs-turn" aria-pressed="false" aria-label="Rotate the black box" aria-controls="rs-readings-0 rs-readings-1 rs-readings-2" aria-describedby="rs-direction"></button>`:''}
          </div>`).join('')}
        </figure>
        <span class="rs-announcement" role="status" aria-atomic="true"></span>
      </section>
    </div>
    <div id="rs-4" class="in-block">
      <h3>Field Research</h3>
      <p>In China, matchmaking livestreams can draw <a href="https://m.thepaper.cn/newsDetail_forward_22426762" target="_blank" rel="noopener noreferrer">millions of views</a>. What do people learn about themselves from watching strangers get rated? I chose <strong>Aoye</strong>, a popular matchmaker, because I could trace the same <strong>gender double standard</strong> through his on-air advice, the <strong>entry requirements</strong> for his events and a fan-made AI tool that lets viewers <strong>rate themselves</strong>.</p>
      <section class="rs-field">
        <h4>Livestreams</h4>
        <p>Before callers can ask for advice, they have to <strong>audition for an audience</strong>. Aoye asks men about <strong>income</strong> and <strong>assets</strong> and judges women on <strong>youth</strong>, <strong>appearance</strong> and <strong>obedience</strong>. He rates looks live, then posts <strong>edited calls</strong> on Douyin and Xiaohongshu.</p>
        <div class="rs-evidence rs-broadcast">
          ${plate('intake','field-intake.webp',988,956,0,'<b>Getting on air</b><strong>“Camera on”</strong> and <strong>“a compelling reason to call”</strong> move you up the queue. The form asks about looks, height, weight, income, education and work. The final question asks what will make the host want to take your call.','Application for a livestream call. The last field asks what would persuade the matchmaker to take the call.')}
          <div class="rs-onair">
            <div>
              ${plate('profile','aoye-profile.png',1028,410,0,'Aoye’s Xiaohongshu profile.','Aoye’s Xiaohongshu profile shows 99,000 followers on that platform.')}
              ${plate('notice','field-notice.webp',1020,440,15.51,'Livestream notice stating that calls will be posted as clips.','The sign reads “Calls will be made into clips.”')}
            </div>
            <p><b>Nearly 1 million followers</b>Aoye’s total across platforms includes 99,000 on Xiaohongshu. By applying, callers agree to have clips posted with <strong>no face blurring</strong> and <strong>no voice masking</strong>.</p>
          </div>
          ${plate('douyin','field-douyin.webp',323,430,21.05,'<b><a href="https://www.douyin.com/video/7712080370153426195" target="_blank" rel="noopener">Douyin</a></b>“A woman’s looks set her ceiling. Her job sets her floor. For men, it’s the reverse.”','A clip title assigns different values to looks and work depending on gender.')}
          ${plate('xhs','field-xhs.webp',1000,1420,21.04,'<b>Xiaohongshu</b>“A US PhD’s dating prospects, assessed.” The caption says “a girl with a great personality.” Her degree gets the headline.','Aoye’s post puts a caller’s doctorate in the headline.')}
        </div>
      </section>
      <section class="rs-field">
        <h4>In-Person Events</h4>
        <p>Strangers took turns introducing themselves. Before they met, the organiser had already screened them for <strong>wealth</strong>, <strong>appearance</strong> or even <strong>height</strong>. Men paid to enter. Some women could attend for free if they passed an interview.</p>
        <p>When guests choose partners like themselves, how much of that choice did the <strong>organiser</strong> make when drawing up the <strong>guest list</strong>?</p>
        ${eventFan()}
      </section>
      <section class="rs-field">
        <h4>Fan-made AI Tool</h4>
        <p>A fan turned Aoye’s advice into <a href="https://yuelao-webapp.pages.dev/" target="_blank" rel="noopener">a 15-question assessment</a>. The first person you learn to <strong>evaluate</strong> is <strong>yourself</strong>.</p>
        <div class="rs-evidence rs-tool">
          ${plate('choice','rating-question.png',1932,1140,0,'<b>“Rate your appearance”</b>On question 5, <strong>3/10</strong> means “ordinary.” The selected answer, <strong>5</strong>, means “good-looking without makeup.” The best-looking person in the class gets <strong>6</strong>. The best-looking person in the entire school gets <strong>6.5</strong>. To reach <strong>7</strong>, you have to be “one in ten thousand.”','Ten appearance ratings from ordinary to celebrity looks. The buttons label 6 as best in class and 6.5 as best in school.')}
          ${plate('report','sample-report.png',1920,710,11.2,'<b>“Time is your biggest bargaining chip”</b>The sample describes a <strong>21-year-old</strong> with an Ivy League master’s degree and a tech job in Beijing. Her “ceiling” is a wealthy tech entrepreneur. Her “floor” is a partner whose parents have pensions and who won’t hold back her career. It gives her <strong>“at least seven years” to “cash in”</strong> and advises her to <strong>screen dates by family wealth</strong>.','The sample report turns age into a deadline and sets upper and lower limits on a young woman’s prospective partners.')}
        </div>
      </section>
      <p class="rs-insight">I see a loop of <strong>self-objectification</strong>. The tool asks young people to <strong>score themselves</strong>. If they use that score to <strong>limit whom they approach</strong>, the choices left can seem to confirm <strong>what they think they’re worth</strong>.</p>
    </div>`;
  const cite = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const endnotes = `<ul>
      <li>Arjun Appadurai. ${cite('https://m.media-amazon.com/images/I/71uqdvK-nDL._AC_UF1000,1000_QL80_.jpg','Black-and-white portrait')} via Amazon. Colorized with AI.</li>
      <li>Eva Illouz. Portrait via ${cite('https://e01-elmundo.uecdn.es/assets/multimedia/imagenes/2024/09/13/17262302160427.jpg','El Mundo')}.</li>
      <li>Stephen Jay Gould. Portrait via the ${cite('https://achievement.org/achiever/stephen-jay-gould/','American Academy of Achievement')}.</li>
      <li>Jodi Dean. Portrait via ${cite('https://www.hws.edu/faculty/dean-jodi.aspx','Hobart and William Smith Colleges')}.</li>
      <li>Evgeny Morozov. Photograph by ${cite('https://commons.wikimedia.org/wiki/File%3AWer_kann_die_neue_Zukunft_machen%3F_%2817333061348%29.jpg','Rosa Luxemburg-Stiftung')}, 2015. ${cite('https://creativecommons.org/licenses/by/2.0/','CC BY 2.0')}. Resized for this page.</li>
      <li>Eli Pariser. Portrait via ${cite('https://concordia.net/community/eli-pariser/','Concordia')}.</li>
      <li>Frank Pasquale. Portrait via ${cite('https://tech.cornell.edu/people/frank-pasquale/','Cornell Tech')}.</li>
      <li>Shoshana Zuboff. Photograph by David Levene for <cite>The Guardian</cite>, via ${cite('https://time.com/5930790/shoshana-zuboff-interview/','TIME')}.</li>
    </ul>`;
  return {chapters:chapter('intimacy-inspiration', inspiration) + chapter('intimacy-research', research), endnotes};
}

function setupEventFan(fan) {
  const leaves=[...fan.querySelectorAll('.rs-leaf')];
  const notes=[...fan.querySelectorAll('.rs-fan-notes>div')];
  const reset=fan.querySelector('.rs-fan-tools button');
  let active=-1;
  function spread(next) {
    active=next;
    reset.disabled=next<0;
    fan.classList.toggle('is-folded',next>=0);
    leaves.forEach((leaf,i)=>{
      leaf.setAttribute('aria-expanded',String(i===next));
      notes[i].hidden=i!==next;
    });
    if(next>=0) {
      const rect=fan.getBoundingClientRect();
      if(rect.bottom>window.innerHeight && rect.top>window.innerHeight*.38) {
        fan.scrollIntoView({block:'center',behavior:'instant'});
      }
    }
  }
  function restore(){
    if(active<0)return;
    const selected=leaves[active];
    spread(-1);
    selected.focus({preventScroll:true});
  }
  reset.addEventListener('click',restore);
  leaves.forEach((leaf,i)=>leaf.addEventListener('click',()=>spread(active===i?-1:i)));
  fan.addEventListener('keydown',event=>{
    if(event.key==='Escape'){restore();return;}
    const i=leaves.indexOf(event.target);
    if(i<0||!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    const next=(i+(event.key==='ArrowLeft'?-1:1)+leaves.length)%leaves.length;
    leaves[next].focus({preventScroll:true});
    spread(next);
  });
}

// Both the cutout and its caption control the same paragraph. No image viewer here.
function setupResearchDiagrams(page) {
  setupResearchNotes(page);
  setupEventFan(page.querySelector('.rs-fan'));
  const layout = page.querySelector('.era-layout');
  const map = layout.querySelector('.era-map');
  const buttons = [...layout.querySelectorAll('[data-era]')];
  const entries = [...layout.querySelectorAll('.era-entry')];
  const lines = [...layout.querySelectorAll('.era-lines path')];
  const narrow = matchMedia('(max-width: 760px)');
  const labels = entries.map(entry => entry.querySelector('button'));
  const markers = [...map.querySelectorAll('.era-no')];
  // Every caption starts level with its subject. Reserve room only for an expanded paragraph.
  function connectPeriods() {
    if (!layout.isConnected) return;
    const mobile = narrow.matches;
    const gap = 14;
    const sets = [[0,3],[1,2,4]];
    const tablet = !mobile && entries[0].offsetWidth===0;
    const positions = tablet ? labels.map(label=>label.parentElement) : entries;
    const sizes = positions.map(entry=>entry.offsetHeight);
    const min = Math.max(...sets.map(ids=>ids.reduce((h,i)=>h+sizes[i]+gap,0)));
    layout.style.minHeight = mobile ? '' : min+'px';
    const box = layout.getBoundingClientRect();
    const points = markers.map(el=>{
      const rect = el.getBoundingClientRect();
      return {x:rect.left+rect.width/2-box.left,y:rect.top+rect.height/2-box.top,r:rect.width/2};
    });
    if (!mobile) {
      const offsets = labels.map(label=>label.offsetHeight/2);
      for (const ids of sets) {
        let bottom = tablet ? map.offsetHeight : box.height;
        const tops = [];
        for (const i of [...ids].reverse()) {
          tops[i] = Math.min(bottom-sizes[i],points[i].y-offsets[i]);
          bottom = tops[i]-gap;
        }
        let top = 0;
        for (const i of ids) {
          top = Math.max(top,tops[i]);
          positions[i].style.top = top+'px';
          top += sizes[i]+gap;
        }
      }
    }
    const paths = labels.map((label,i)=>{
      const {x,y,r} = points[i];
      const rect = label.getBoundingClientRect();
      if (mobile) {
        const a = rect.left + rect.width/2 - box.left;
        const b = (i<3 ? rect.bottom+5 : rect.top-5) - box.top;
        return `M${a} ${b}H${x}V${y+(i<3?-r:r)}`;
      }
      const side = i===0 || i===3 ? -1 : 1;
      const a = (side<0 ? rect.right+10 : rect.left-10) - box.left;
      const b = rect.top + rect.height/2 - box.top;
      // Keep each connector clear of any expanded text, even when its title is short.
      const block = positions[i].getBoundingClientRect();
      const outer = (side<0 ? block.right+10 : block.left-10) - box.left;
      if (Math.abs(b-y)<1) return `M${a} ${y}H${x+side*r}`;
      const angle = Math.atan2(b-y,outer-x);
      return `M${a} ${b}H${outer}L${x+r*Math.cos(angle)} ${y+r*Math.sin(angle)}`;
    });
    paths.forEach((d,i)=>lines[i].setAttribute('d',d));
  }
  const watcher = new ResizeObserver(() => {
    if (layout.isConnected) connectPeriods();
    else watcher.disconnect();
  });
  [layout,map,...labels,...markers,...entries].forEach(el=>watcher.observe(el));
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

  const stopBox = setupResearchBox(page.querySelector('.rs-framework'));
  return ()=>{watcher.disconnect();stopBox();};
}

// A single SVG silhouette sits behind all the faces. Every shared edge uses
// the same projected vertices, so no seam can expose the page as it turns.
function setupResearchBox(diagram) {
  const rotate = diagram.querySelector('.rs-turn');
  const pause = diagram.parentElement.querySelector('.rs-play');
  const notice = diagram.parentElement.querySelector('.rs-announcement');
  const stages = [...diagram.querySelectorAll('.rs-faces')];
  const faces = stages.map(el=>[...el.querySelectorAll('.rs-face')]);
  const body = stages[1];
  const [shell,lid,flank] = body.querySelectorAll('svg.rs-solid > path');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const rest = 14*Math.PI/180, readingTime = 14000;
  let width=0, height=0, side=0, angle=rest, idle=0, turn=null;
  let visible=false, paused=false, hovering=false, frame=0, last=0;

  function draw(a) {
    angle=a;
    const next=Number(Math.cos(a)<0);
    if(next!==side) {
      side=next;
      diagram.dataset.side=String(side);
      rotate.setAttribute('aria-pressed',String(Boolean(side)));
      faces.forEach(pair=>pair.forEach((face,i)=>face.setAttribute('aria-hidden',String(i!==side))));
      shell.setAttribute('fill',side?'url(#rs-wine)':'url(#rs-plum)');
    }
    if(!width || !height)return;
    // Orthographic projection. Use the very same basis for live, reflowable type.
    const c=Math.abs(Math.cos(a)), s=Math.sin(a)*(side?-1:1);
    const depth=width*.275, pitch=.14;
    const lift=Math.sin(pitch), down=Math.cos(pitch);
    const dx=depth*s, dy=-depth*c*lift;
    const x=(width-width*c-dx)/2, y=(height-height*down-width*s*lift-dy)/2;
    const left=[x,y], right=[x+width*c,y+width*s*lift];
    const base=([u,v])=>[u,v+height*down];
    const rear=([u,v])=>[u+dx,v+dy];
    const [near,far]=dx>=0?[left,right]:[right,left];
    const path=(...points)=>'M'+points.join('L')+'Z';
    shell.setAttribute('d',path(base(near),near,rear(near),rear(far),base(rear(far)),base(far)));
    lid.setAttribute('d',path(left,right,rear(right),rear(left)));
    flank.setAttribute('d',path(far,rear(far),base(rear(far)),base(far)));
    faces[1][side].style.transform='matrix('+[c,s*lift,0,down,x,y].join(',')+')';
    // Fade the two accompanying readings only as the box passes edge-on.
    if(turn) stages[0].style.opacity=stages[2].style.opacity=String(Math.min(1,c*1.8));
  }

  function finish() {
    const {end,manual}=turn;
    draw(end);
    turn=null;
    idle=0;
    if(manual) {
      const topics=faces.map(pair=>pair[side].querySelector('strong').textContent);
      notice.textContent='Reading '+(side+1)+' of 2. '+topics.join('. ')+'.';
    }
  }
  function flip(manual) {
    if(turn)finish();
    turn={start:angle,end:rest-(1-side)*Math.PI,elapsed:0,manual};
    // Both half turns travel in the same direction.
    if(side)turn.start+=2*Math.PI;
    if(reduce.matches || !visible)finish();
    sync();
  }
  function moving() {
    return visible && !document.hidden && !reduce.matches &&
      (turn || (!paused && !hovering && !rotate.matches(':focus-visible')));
  }
  function tick(now) {
    const delta=Math.min(100,Math.max(0,now-last));
    last=now;
    frame=0;
    if(turn) {
      const t=Math.min(1,(turn.elapsed+=delta)/850);
      if(t===1)finish();
      else draw(turn.start+(turn.end-turn.start)*(1-Math.cos(Math.PI*t))/2);
    } else {
      idle+=delta;
      if(idle>=readingTime)flip(false);
      else draw(rest-side*Math.PI+.125*Math.sin(4*Math.PI*idle/readingTime));
    }
    if(!frame && moving())frame=requestAnimationFrame(tick);
  }
  function sync() {
    if(!moving()) {
      cancelAnimationFrame(frame);
      frame=0;
    } else if(!frame) {
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  function preference() {
    pause.hidden=reduce.matches;
    if(reduce.matches) {
      if(turn)finish();
      idle=0;
      draw(rest-side*Math.PI);
    }
    sync();
  }
  pause.addEventListener('click',()=>{
    paused=!paused;
    pause.textContent=paused?'Resume rotation':'Pause rotation';
    sync();
  });
  rotate.addEventListener('click',()=>flip(true));
  rotate.addEventListener('pointerenter',e=>{hovering=e.pointerType==='mouse';sync();});
  rotate.addEventListener('pointerleave',()=>{hovering=false;sync();});
  rotate.addEventListener('focus',sync);
  rotate.addEventListener('blur',sync);
  const size=new ResizeObserver(([entry])=>{
    ({width,height}=entry.contentRect);
    draw(angle);
  });
  const view=new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.4;
    if(!visible && turn)finish();
    sync();
  },{threshold:.4});
  size.observe(body);
  view.observe(body);
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',preference);
  preference();
  return ()=>{
    cancelAnimationFrame(frame);
    size.disconnect();
    view.disconnect();
    document.removeEventListener('visibilitychange',sync);
    reduce.removeEventListener('change',preference);
  };
}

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

  // Pixel boundaries between notes on the original board. The rows slope
  // slightly, so each column has its own two breaks, clear of the number tags.
  const x = [0,197,393,590,787,984,1180,1377,1574];
  const breaks = [[197,393],[198,392],[204,403],[211,407],[216,409],[209,411],[206,406],[196,399]];
  const note = ([tags,copy],i) => {
    const c = i%8, r = Math.floor(i/8);
    const y = [0,...breaks[c],610];
    const names = tags.split(' ').map(n=>filters[n-1][0]).join(', ');
    const bounds = `left:${x[c]*100/1574}%;top:${y[r]*100/610}%;width:${(x[c+1]-x[c])*100/1574}%;height:${(y[r+1]-y[r])*100/610}%`;
    return `<button type="button" class="rn-note" data-tags="${tags}" style="${bounds}"
      aria-label="Note ${i+1}. ${copy} ${names}." aria-pressed="false" tabindex="${i===0 ? 0 : -1}"><span>${copy}</span></button>`;
  };
  const number = i => `<span class="rn-number" aria-hidden="true">${i+1}</span>`;
  return `<section class="rn-study in-block" aria-labelledby="rn-title">
    <h3 id="rn-title">Research Synthesis</h3>
    <p>I grouped <strong>24 observations</strong> from interviews and fieldwork into <strong>five themes</strong>.</p>
    <div class="rn-layout">
      <figure class="rn-board">
        <div class="rn-sheet" role="group" aria-label="Field notes. Use the arrow keys to move between notes.">
          <img src="assets/p1-concept/coded-observations.webp" width="1574" height="610" loading="lazy" decoding="async"
            alt="Twenty-four handwritten and illustrated field notes, each tagged with one or more numbered themes.">
          ${entries.map(note).join('')}
        </div>
        <figcaption class="rn-reading" aria-live="polite" aria-atomic="true">
          <span class="rn-cue">Choose a number to highlight related notes. Select a note to read it.</span>
          <span class="rn-result"></span>
        </figcaption>
      </figure>
      <div class="rn-funnel" role="group" aria-label="Explore themes in the screening process">
        <div class="rn-illustration">
          <img src="assets/p1-concept/screening.webp" width="2074" height="800" decoding="async" loading="lazy"
            alt="Faces pass through narrower filters. Rejected profiles leave the funnel at different stages.">
        </div>
        <div class="rn-markers">${filters.map(([title],i)=>`<button type="button" data-rn-theme="${i+1}"
          aria-label="Theme ${i+1}. ${title}" aria-pressed="false">${number(i)}</button>`).join('')}</div>
      </div>
      <div class="rn-themes" role="group" aria-label="Five themes">
        ${filters.map(([title,description],i)=>`<button type="button" data-rn-theme="${i+1}" aria-pressed="false">
          <span class="rn-title">${number(i)}<span>${title}</span></span>
          <span class="rn-summary">${description}</span>
        </button>`).join('')}
      </div>
    </div>
  </section>`;
};

function setupResearchNotes(page) {
  const study = page.querySelector('.rn-study');
  if (!study || study.dataset.rnReady) return;
  study.dataset.rnReady = 'true';
  const notes = [...study.querySelectorAll('.rn-note')];
  const controls = [...study.querySelectorAll('[data-rn-theme]')];
  const descriptions = [...study.querySelectorAll('.rn-summary')];
  const cue = study.querySelector('.rn-cue');
  const result = study.querySelector('.rn-result');
  const matches = (note,theme) => note.dataset.tags.split(' ').includes(theme);
  let selectedTheme = '', selectedNote = null;

  function show(preview) {
    const theme = preview?.dataset.rnTheme || selectedTheme;
    const note = preview?.dataset.tags ? preview : preview ? null : selectedNote;
    const related = note ? note.dataset.tags.split(' ') : [theme];
    let count = 0;
    for (const item of notes) {
      const match = theme && matches(item,theme);
      if (match) count++;
      item.classList.toggle('is-muted',Boolean(theme && !match && item!==note));
      item.classList.toggle('is-current',item===note);
      item.setAttribute('aria-pressed',String(item===selectedNote));
    }
    for (const button of controls) {
      button.classList.toggle('is-lit',related.includes(button.dataset.rnTheme));
      button.setAttribute('aria-pressed',String(button.dataset.rnTheme===selectedTheme));
    }
    cue.hidden = Boolean(note || theme);
    result.textContent = note ? note.textContent : theme
      ? `${count} notes. ${descriptions[Number(theme)-1].textContent}` : '';
  }

  function activate(button) {
    const theme = button.dataset.rnTheme;
    if (theme) {
      selectedTheme = selectedTheme===theme ? '' : theme;
      selectedNote = null;
    } else {
      if (!matches(button,selectedTheme)) selectedTheme = '';
      selectedNote = selectedNote===button ? null : button;
    }
    show();
  }

  for (const button of [...controls,...notes]) {
    button.addEventListener('pointerenter',e=>{if (e.pointerType!=='touch') show(button);});
    button.addEventListener('pointerleave',e=>{if (e.pointerType!=='touch') show();});
    button.addEventListener('focus',()=>{if (button.matches(':focus-visible')) show(button);});
    button.addEventListener('blur',()=>show());
    button.addEventListener('click',()=>activate(button));
  }
  // Keep the whole board one Tab stop, with spatial navigation inside it.
  const board = study.querySelector('.rn-sheet');
  board.addEventListener('focusin',e=>{
    for (const note of notes) note.tabIndex = note===e.target ? 0 : -1;
  });
  study.addEventListener('keydown',e=>{
    if (e.key==='Escape') {
      selectedTheme = '';
      selectedNote = null;
      show();
      return;
    }
    const n = notes.indexOf(e.target);
    if (n<0) return;
    const next = {ArrowLeft:n-1,ArrowRight:n+1,ArrowUp:n-8,ArrowDown:n+8,Home:0,End:notes.length-1}[e.key];
    if (next===undefined) return;
    e.preventDefault();
    notes[next]?.focus();
  });
}
