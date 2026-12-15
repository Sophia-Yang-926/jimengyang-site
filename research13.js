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
    ['Emma', 'With little dating experience, Emma already saw material security as a prerequisite for marriage.', 'The Rule Believer', 'Anticipatory Internalization', 'Before she began dating, Emma already valued <strong>current income</strong> over a partner’s future earning potential.', 'In today’s world, turning conditions into numbers feels more efficient. That is what people need.'],
    ['Ivy', 'Drawing on her own relationships and her feminist perspective, Ivy opposed trading autonomy for financial security.', 'The Critical Resister', 'Boundary-Making', 'Ivy said she might end a relationship if a partner’s <strong>income</strong> fell far below what she expected.', 'I do not want marriage to feel like selling my body for someone else’s resources.'],
    ['Alex', 'Alex dated throughout his studies. After graduation, unstable work led to repeated rejection in matchmaking.', 'The Measured Outsider', 'Wounded Exclusion', 'Alex had faced rejection over <strong>family background</strong>. He preferred that such judgments remain private.', 'I respect being measured by conditions, as long as it is not said directly to me.']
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
  // Each row is one part of the circuit. All three parts turn to their second reading together.
  const circuit = [
    ['Profile data and behavior', [
      ['Capture','Jodi Dean','Blog Theory',2010,'dean','Each swipe helps rank the profiles that influence our next swipe.'],
      ['Behavioral data','Shoshana Zuboff','The Age of Surveillance Capitalism',2019,'zuboff','A dating app can turn the time we spend on a profile into a prediction about whom we want to meet.']
    ]],
    ['Algorithmic filtering', [
      ['Opacity','Frank Pasquale','The Black Box Society',2015,'pasquale','When ranking rules stay hidden, we can mistake a filtered feed for consensus.'],
      ['Technological solutionism','Evgeny Morozov','To Save Everything, Click Here',2013,'morozov','Reducing compatibility to a ranking leaves little room for chance encounters or the ease of a conversation.']
    ]],
    ['Ranked feed', [
      ['Reification','Stephen Jay Gould','The Mismeasure of Man',1981,'gould','A score can make a social judgment look like a fact about a person.'],
      ['The filter bubble','','',null,'','If the feed favors prestigious jobs, we choose from a narrower pool. Our next swipe reinforces the same ranking.']
    ]]
  ];
  const portrait = file=>`<span class="rs-lens" data-portrait="${file}"><img src="${base}portrait-${file}.webp" alt="" loading="lazy" decoding="async"></span>`;
  // The annotation layer is registered to the source image, independently of the caption.
  function plate(key,file,w,h,top,caption,alt) {
    return `<figure class="rs-plate rs-${key}">
      <div class="rs-sheet" style="padding-top:${top}%">
        ${photo(file,alt,w,h)}
        <img class="rs-ink" src="${base}ink-${key}.svg" alt="" loading="lazy" decoding="async">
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
  const returnLoop = `<svg class="rs-return" aria-hidden="true" viewBox="0 0 200 48" fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M16 19H175Q190 19 190 31T175 43H23Q8 43 8 31V25M3 30L8 24L13 30"/>
    ${[23,73,123,173].map(x=>`<rect x="${x-10}" y="2" width="20" height="28" rx="2" fill="var(--paper)"/><circle cx="${x}" cy="13" r="4"/><path d="M${x-6} 25a6 6 0 1 1 12 0" fill="currentColor"/>`).join('')}
  </svg>`;
  const turn = `<svg viewBox="0 0 56 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M33 25C44 24 51 21 51 16C51 6 5 6 5 16Q5 23 24 25M17 19L25 25 16 30"/>
    <path d="M22 14v4l6 3 6-3v-4M28 21v-4" opacity=".8"/>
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
      <h3>Survey</h3>
      <p>In an anonymous survey with <strong>209 respondents</strong>, I asked people to rate ten criteria for choosing a partner on a five-point scale and to reflect on how compatibility scores influence their choices.</p>
      <div class="rs-charts">
        <div>
          <div class="rs-axis"><b>When choosing a partner, how important is each of the following to you?</b><span>Mean rating (1–5)</span></div>
          <ol aria-label="Selected partner preferences by mean rating on a scale of one to five">
            ${ratings.map(([name,value]) => `<li style="--rating:${value*20}%"><span>${name}</span><i aria-hidden="true"></i><b>${value.toFixed(2)}</b></li>`).join('')}
          </ol>
        </div>
        <div>
          <div class="rs-axis"><b>How strongly do you agree with each statement?</b></div>
          <ul class="rs-shares" aria-label="Share who agreed or strongly agreed">
            ${shares.map(([share,copy,question],i) => `<li>
              <span class="rs-cut">${paperCut(i,share)}<b>${share}%</b></span>
              <strong>${copy}</strong><span>“${question}”</span>
            </li>`).join('')}
          </ul>
          <p class="rs-finding">Respondents put <strong>personality</strong> and <strong>communication</strong> first, yet most felt they could not set <strong>material concerns</strong> aside. These responses shifted my focus towards how people negotiate <strong>external standards</strong>, even when they recognize that those standards cannot fully describe a relationship.</p>
        </div>
      </div>
    </div>
    <div id="rs-3" class="in-block">
      <h3>Interviews</h3>
      <p>I selected <strong>three representative accounts from eight in-depth interviews</strong>. These young adults’ <strong>social positions</strong> and <strong>experiences</strong> shaped how they viewed the practice of rating partners. Whether they accepted or resisted it, all three set <strong>more boundaries</strong> in their intimate relationships.</p>
      <div class="rs-voices">
        ${voices.map(([name,background,role,theme,view,quote]) => `<article aria-label="${name}">
          <header class="rs-person">
            <h4><span>${name}</span>${role}</h4>
            <span class="rs-sitter">
              <img src="${base}${name.toLowerCase()}.png" alt="" loading="lazy" decoding="async">
            </span>
          </header>
          <blockquote>“${quote}”</blockquote>
          <p class="rs-background">${background}</p>
          <div class="rs-analysis"><h5>${theme}</h5><p>${view}</p></div>
        </article>`).join('')}
      </div>
    </div>
    <div id="rs-theory" class="in-block">
      <h3>Theoretical Framework</h3>
      <p>These theories explain how seemingly objective <strong>algorithmic feedback loops</strong> can <strong>shape our values</strong>.</p>
      <section class="rs-capital">
        <h4>The Political Economy of Quantified Intimacy</h4>
        <div class="rs-scholars" role="group" aria-label="Choose a scholar to explore their work">
          <svg class="rs-band" aria-hidden="true" viewBox="0 0 1200 230" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rs-silk" x2="1" y2=".08">
                <stop stop-color="#8a121b"/><stop offset=".14" stop-color="#bf2220"/>
                <stop offset=".26" stop-color="#d84035"/><stop offset=".36" stop-color="#90101a"/>
                <stop offset=".52" stop-color="#ce302a"/><stop offset=".68" stop-color="#dd4238"/>
                <stop offset=".77" stop-color="#951423"/><stop offset=".9" stop-color="#c92c23"/><stop offset="1" stop-color="#ad1c1c"/>
              </linearGradient>
            </defs>
            <path fill="#e7a398" opacity=".42" d="M0 174C182 203 236 16 442 79S804 213 971 139S1114 92 1200 103V153C1076 112 976 216 786 201S507 101 341 132S81 249 0 214Z"/>
            <path fill="url(#rs-silk)" d="M0 148C179 135 298 27 466 81S750 203 934 143S1135 60 1200 80V137C1082 105 986 212 809 201S557 112 405 130S89 222 0 202Z"/>
            <path fill="#8d101b" opacity=".7" d="M297 78Q385 51 466 81C413 69 411 135 344 139C385 125 349 76 297 78M819 166Q913 159 1014 111C958 127 979 175 917 192C946 155 873 174 819 166"/>
            <path fill="#ffb4a3" opacity=".35" d="M0 163C148 158 304 51 393 74C286 63 125 173 0 178ZM484 88C645 128 743 224 923 148C752 233 623 153 484 88"/>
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
        <figure class="rs-framework" data-side="0" aria-label="The black box of algorithmic matching">
          ${circuit.map(([label,items],i)=>`<div class="rs-stage">
            ${i===1 ? '' : `<div class="rs-step">${label}${flowArrow(i/2)}</div>`}
            <div class="rs-faces" aria-live="polite">
              ${items.map(([topic,author,book,year,file,copy],j)=>`<div class="rs-face" id="rs-stage-${i}-${j}" aria-hidden="${j===1}">
                ${i===1 ? `<div class="rs-step">${label}</div>` : ''}
                <div class="rs-source">
                  ${file ? `${portrait(file)}<div>${author}<span><cite>${book}</cite> (${year})</span></div>` : returnLoop}
                </div>
                <strong>${topic}</strong><span>${copy}</span>
              </div>`).join('')}
              ${i===1?`<i class="rs-side" aria-hidden="true"></i><i class="rs-side" aria-hidden="true"></i><i class="rs-top" aria-hidden="true"></i>`:''}
            </div>
            ${i===1 ? `<button type="button" class="rs-turn" aria-pressed="false" aria-label="Rotate the black box and switch all three stages">${turn}<span>Rotate</span></button>`:''}
          </div>`).join('')}
        </figure>
      </section>
    </div>
    <div id="rs-4" class="in-block">
      <h3>Field Research</h3>
      <p>Aoye, a mainstream Chinese matchmaking influencer, presents a <strong>patriarchal double standard</strong> as marriage advice. Livestreams, in-person events and a fan-made AI tool spread this advice as <strong>entertainment</strong> in <strong>youth culture</strong>.</p>
      <section class="rs-field">
        <h4>Livestreams</h4>
        <p>Aoye judges men by their <strong>income and assets</strong>, and women by their <strong>youth, appearance and obedience</strong>. Before going live, applicants fill out a form and explain what would make their story worth watching. Aoye later posts edited clips on <strong>Douyin</strong> and <strong>Xiaohongshu</strong>.</p>
        <div class="rs-evidence rs-broadcast">
          ${plate('intake','field-intake.webp',988,956,0,'The form says callers who turn on their camera and offer a compelling story are more likely to get a slot.','The application asks for appearance, height, weight, annual income, education and a reason to put the caller on air.')}
          <div class="rs-onair">
            ${plate('profile','aoye-profile.png',1028,410,0,'','Aoye’s verified Xiaohongshu profile and follower count.')}
            ${plate('notice','field-notice.webp',1020,440,15.51,'The notice in the livestream tells callers that their conversations will be edited into clips.','Notice in the livestream announcing that calls will become short video clips.')}
          </div>
          <div class="rs-clips">
            ${plate('douyin','field-douyin.webp',323,430,21.05,'<a href="https://www.douyin.com/video/7712080370153426195" target="_blank" rel="noopener">Douyin</a>','A Douyin cover compares the weight given to appearance and employment for women and men.')}
            ${plate('xhs','field-xhs.webp',1000,1420,21.04,'Xiaohongshu','A Xiaohongshu clip opens with the title “US PhD” above the host.')}
            <p>In one clip, “US PhD” signals <strong>status</strong> before the caller speaks.</p>
          </div>
        </div>
      </section>
      <section class="rs-field">
        <h4>In-Person Events</h4>
        <p>Men had to show <strong>proof of assets</strong>. Women 28 or younger could also qualify on looks and family status. At this event, gendered preferences became <strong>conditions of entry</strong>.</p>
        <div class="rs-evidence rs-events">
          ${plate('shanghai','field-shanghai.webp',1160,1842,19.07,'Shanghai · The notice lists two routes for women. An interview could replace financial verification.','Shanghai event poster listing income and family asset thresholds and a separate interview route for women.')}
          ${plate('floor','field-floor.webp',1070,1911,0,'Beijing · Participants introduce themselves to the group.','A participant stands to speak to the guests seated at a Beijing matchmaking event.')}
          ${plate('host','field-host.webp',1070,1900,0,'Beijing · Aoye offers advice in front of the other guests.','Aoye addresses attendees at the table. The screen identifies the Beijing event.')}
        </div>
      </section>
      <section class="rs-field">
        <h4>Fan-made AI Tool</h4>
        <p>A fan built <a href="https://yuelao-webapp.pages.dev/" target="_blank" rel="noopener">a tool based on Aoye’s advice</a>. Viewers enter their age and income and <strong>rate themselves</strong>. The tool predicts who might date them and suggests what to change.</p>
        <div class="rs-evidence rs-tool">
          ${plate('choice','rating-question.png',1932,1140,0,'Question 5 of 15 asks users to rate their appearance. The scale assigns 3 to “ordinary” and 10 to “top tier.”','The user chooses among ten descriptions of appearance, each assigned a numerical value.')}
          ${plate('report','sample-report.png',1920,710,11.2,'The sample report calls age the applicant’s strongest bargaining chip and suggests whom she could attract.','Report highlighting a suggested match and describing a 21-year-old applicant’s age as leverage.')}
        </div>
      </section>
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

  const diagram = page.querySelector('.rs-framework');
  const rotate = diagram.querySelector('.rs-turn');
  const stages = diagram.querySelectorAll('.rs-faces');
  // The arrow is a keyboard control. Tapping a face or either flow arrow turns the same model.
  diagram.addEventListener('click',()=>{
    const next = diagram.dataset.side==='0' ? 1 : 0;
    diagram.dataset.side = String(next);
    rotate.setAttribute('aria-pressed',String(Boolean(next)));
    rotate.querySelector('span').textContent = next ? 'Rotate back' : 'Rotate';
    stages.forEach(stage=>stage.querySelectorAll('.rs-face').forEach((face,i)=>{
      face.setAttribute('aria-hidden',String(i!==next));
    }));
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
