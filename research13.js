function intimacyResearch() {
  const base = 'assets/p1-research/';
  const photo = (file, caption, width, height) => `<span class="rs-photo"><img src="${base + file}" alt="${caption}" width="${width}" height="${height}" loading="lazy" decoding="async"></span>`;
  const periods = [
    ['Ming–Qing China', '1368–1912', 'Kinship Alliance and Lineage Continuity', 'Families arranged marriages to protect <b>property and reputation</b>, preserve social standing and continue the family line.'],
    ['Republican China', '1912–1949', 'Free Love and Bourgeois Asset Matching', 'As <b>individual choice</b> gained ground, modern schooling and study abroad became new markers of bourgeois status.'],
    ['Early PRC', '1950s–1970s', 'Political Safety and Class Alignment', 'The 1950 Marriage Law promoted <b>free choice</b> and monogamy. Under the planned economy, class, political identity and family origin still shaped partner choice.'],
    ['Reform Era', '1980s–1990s', 'Consumerism and Economic Security', 'As markets expanded, a <b>steady income</b> and household goods such as a TV or washing machine signalled financial security.'],
    ['Platform Era', '2010s–Present', 'Algorithmic Matching and Datafied Intimacy', 'Dating apps make <b>income, education and appearance</b> easy to compare before a first meeting. Rising living costs give material security greater weight in choosing a partner.']
  ];
  const historyAreas = [[0,5,30,42,21,5],[31,0,20,36,91,12],[51,24,25,32,87,22],[26,56,32,38,8,81],[64,58,28,38,89,32]];
  const era = (i) => `<span class="era-no">0${i+1}</span>`;
  const ratings = [
    ['Personality, emotional stability and communication', 4.50],
    ['Values and life goals', 4.37],
    ['Income and career stability', 4.02],
    ['Family background and local resources', 3.66],
    ['Property, cars and savings', 3.45]
  ];
  const shares = [
    [80.73, 'couldn’t ignore material needs.'],
    [79.82, 'treated scores as guidance.'],
    [44.04, 'said scoring clarified their priorities.']
  ];
  const voices = [
    ['Emma', 'The Rule Believer', 'Anticipatory Internalization', 'Before using an app, Emma already sees screening by income as the <b>responsible choice</b>.', 'In today’s world, turning conditions into numbers feels more efficient. That is what people need.'],
    ['Ivy', 'The Critical Resister', 'Boundary-Making', 'Ivy draws a <b>moral boundary</b> at trading her appearance for a partner’s wealth.', 'I do not want marriage to feel like selling my body for someone else’s resources.'],
    ['Alex', 'The Measured Outsider', 'Wounded Exclusion', 'Alex accepts job stability as a filter. Rejection makes insecure work feel like a <b>personal failing</b>.', 'I respect being measured by conditions, as long as it is not said directly to me.']
  ];
  const framework = [
    ['Profile data and behavior', 'Capture', 'Apps collect age and education alongside the profiles people like or skip.', 'Jodi Dean', 'Blog Theory', 'jodi-dean.png'],
    ['Algorithmic filtering', 'Opacity', 'Past likes help rank profiles. Users rarely see how much each like counts.', 'Frank Pasquale', 'The Black Box Society', 'frank-pasquale.png'],
    ['Ranked feed', 'Reification', 'Rankings can make social inequality look like a gap in personal worth.', 'Stephen Jay Gould', 'The Mismeasure of Man', 'stephen-jay-gould.png']
  ];
  const field = [
    {name: 'Livestream clips', photos: [
      ['clip-hook.jpg', 'A livestream clip uses “US PhD” as its hook.', 180, 223],
      ['social-profile.jpg', 'Aoye’s social media profile shows the size of his audience.', 288, 115]
    ], finding: 'Aoye cuts live calls into short clips. A “US PhD” title draws the eye, and his <b>blunt verdicts</b> reach large audiences across Chinese social media. Repetition can make one person’s opinions sound like common sense.'},
    {name: 'Event admission', photos: [
      ['event-rules.jpg', 'Admission notice with different requirements for men and women.', 141, 224],
      ['offline-event.jpg', 'Aoye speaks at an in-person matchmaking event.', 340, 163]
    ], finding: 'Men had to prove wealth. Women 28 or younger could also qualify on looks and family background. These <b>patriarchal standards</b> exclude people before they meet.'},
    {name: 'AI self-assessment', photos: [
      ['assessment-form.jpg', 'A fan-made tool asks users to rate their profiles.', 249, 149],
      ['assessment-result.jpg', 'The tool suggests who might date the user and what to improve.', 253, 149]
    ], finding: 'The AI uses age, income and <b>self-ratings</b> to suggest potential partners and ways to improve. The tool spreads Aoye’s opinions under the guise of AI objectivity.'}
  ];
  const index = [['Inspiration','rs-0'], ['Historical context','rs-1'], ['Survey','rs-2'], ['Interviews','rs-3'], ['Theoretical framework','rs-theory'], ['Field research','rs-4']];

  return `<section id="intimacy-research" class="story-section case-chapter" aria-label="Research">
    <span class="case-section-label">01 Research</span>
    <nav class="rs-index" aria-label="Explore the research">${index.map(([name,id]) => `<button type="button" data-scroll="${id}">${name}</button>`).join('')}</nav>
    <div id="rs-0" class="rs-spread rs-lead">
      <div><span class="case-section-label">Inspiration</span><h2>Matchmaking as Public Entertainment</h2>
      <p>On Chinese matchmaking livestreams, hosts ask callers about <b>income, housing and family assets</b>. A private search for a partner becomes a public appraisal. Viewers can then apply the host’s judgements to their own lives through online self-assessments.</p></div>
      ${photo('compatibility.png','Wedding portraits, property and market prices balanced on a scale',1137,671)}
    </div>
    <p class="rs-question">This project examines how <em>algorithmic matchmaking</em> reshapes intimate <em>relationships</em> and <em>self-worth</em>.</p>
    <div id="rs-1" class="rs-history">
      <span class="case-section-label">Historical context</span><h3>The Evolution of Marriage Practices in China</h3>
      <p>Marriage in China has long involved an <b>exchange of resources and status</b>. Consumer culture and dating algorithms make that exchange faster, more visible and easier to measure.</p>
      <div class="era-layout">
        <div><div class="era-map" role="group" aria-label="Choose a period in the collage">
          <img src="${base}history.png" alt="Marriage customs from a family shrine to a smartphone, joined by a red ribbon." width="1493" height="950" loading="lazy" decoding="async">
          ${periods.map(([name,date],i) => {
            const [left,top,width,height,x,y] = historyAreas[i];
            return `<button type="button" data-era="${i}" style="left:${left}%;top:${top}%;width:${width}%;height:${height}%;--x:${x}%;--y:${y}%" aria-label="${name}, ${date}" aria-controls="era-copy" aria-pressed="${i===0}">${era(i)}</button>`;
          }).join('')}
        </div><small class="era-help">Choose a scene to explore its era.</small></div>
        <div class="era-reader">
          <div class="era-list" role="group" aria-label="Historical periods">${periods.map(([name,date],i) => `<button type="button" data-era="${i}" aria-controls="era-copy" aria-pressed="${i===0}" aria-label="${name}, ${date}">${era(i)}<span>${name}</span><small>${date}</small></button>`).join('')}</div>
          <div id="era-copy" aria-live="polite" aria-atomic="true">${periods.map(([name,date,theme,copy],i) => `<div ${i?'hidden':''}><h4>${name}</h4><small>${date}</small><p><b>${theme}</b><br>${copy}</p></div>`).join('')}</div>
        </div>
      </div>
    </div>
    <div id="rs-2" class="rs-spread rs-survey">
      <div><span class="case-section-label">Survey</span><h3>Selected partner preferences</h3>
      <p>I surveyed <b>109 respondents</b> to find out how people balance emotional connection and financial security.</p>
      <ol aria-label="Selected partner preferences, mean ratings on a scale of one to five">${ratings.map(([name,value]) => `<li style="--rating:${value*20}%"><span>${name}</span><strong>${value.toFixed(2)}</strong></li>`).join('')}</ol>
      <small>Mean rating on a scale of 1–5.</small></div>
      <div><span class="case-section-label">Survey responses</span><h3>Material needs and scoring</h3>
      ${shares.map(([share,copy]) => `<p class="rs-share"><strong style="--share:${share}%">${share}%</strong> <span>${copy}</span></p>`).join('')}
      <small>Percentages refer to separate questions in the same survey.</small></div>
    </div>
    <p class="rs-insight"><b>Emotional stability and communication</b> ranked highest. Yet most felt they had to weigh material needs.</p>
    <div id="rs-3"><span class="case-section-label">Interviews</span><h3>Whose standards become our own?</h3>
      <p>From <b>eight interviews</b> with young adults, I selected three accounts that show how matchmaking standards shaped their choices and self-worth.</p>
      <div class="rs-voices">${voices.map(([name,role,theme,view,quote]) => `<article>
      <blockquote>“${quote}”</blockquote><header><div><h4>${name}</h4><small>${role}</small></div><div class="rs-portrait"><img src="${base}${name.toLowerCase()}.png" alt="" loading="lazy"></div></header>
      <div class="rs-analysis"><h5>${theme}</h5><p>${view}</p></div></article>`).join('')}</div>
    </div>
    <div id="rs-theory">
      <span class="case-section-label">Theoretical framework</span><h3>Inside a dating app’s black box</h3>
      <p>I studied how a dating app can shape <b>who seems desirable</b> by repeatedly showing certain profiles.</p>
      <div class="rs-framework">
        ${framework.map(([label, concept, meaning, author, book, file]) => `<article class="rs-reading">
          <h4>${concept}</h4><p><b>${label}.</b> ${meaning}</p>
          <div class="rs-source"><img src="${base}${file}" alt="" width="70" height="70" loading="lazy"><span>${author}<cite>${book}</cite></span></div>
        </article>`).join('')}
      </div>
    </div>
    <div id="rs-4"><span class="case-section-label">Field research</span><h3>How a matchmaker’s standards travel</h3>
      <p>In China, matchmaking influencers rate callers on <b>income, age and appearance</b>. I traced how Aoye, one of these influencers, reaches audiences through video clips, offline events and a fan-made AI tool.</p>
      <div class="rs-field">${field.map(({name,photos,finding}) => `<article><h4>${name}</h4><div>${photos.map(args => photo(...args)).join('')}</div><p>${finding}</p></article>`).join('')}</div>
      <p class="rs-insight">What starts as entertainment can <b>determine access</b> to potential partners and shape how people <b>judge themselves</b>.</p>
    </div>
  </section>`;
}

document.addEventListener('click', event => {
  const eraButton = event.target.closest('.rs-history [data-era]');
  if (eraButton) {
    const history = eraButton.closest('.rs-history');
    history.querySelectorAll('[data-era]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.era === eraButton.dataset.era)));
    history.querySelectorAll('#era-copy > div').forEach((panel,i) => panel.hidden = i !== Number(eraButton.dataset.era));
  }
});

(() => {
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
    ['Gendered exchange', 'Men had to prove wealth. Some women could qualify on youth and appearance.'],
    ['Cognitive dissonance', 'People can value affection yet screen by income.'],
    ['Rejection and self-worth', 'A rejected match can feel like a judgement of personal worth.']
  ];

  // Each slip occupies a slightly different rectangle on the original board.
  // A single WebP stays sharp while the notes can reflow on a narrow screen.
  const slips = [
    [9,0,195,199], [202,0,391,197], [396,5,587,203], [591,12,785,206],
    [785,18,981,217], [982,13,1178,207], [1178,9,1374,198], [1374,0,1574,199],
    [6,200,195,392], [197,201,389,393], [396,204,587,400], [592,215,785,405],
    [788,217,978,404], [980,211,1177,405], [1185,206,1380,404], [1380,199,1574,399],
    [0,393,195,594], [195,393,390,594], [395,400,587,602], [591,407,785,604],
    [789,405,978,606], [989,408,1183,610], [1197,407,1382,610], [1387,402,1574,606]
  ];

  // The diagram’s right-hand drawing stays intact. Type is set separately
  // so each label and its illustrated stage are one native button.
  const stages = [
    '0 0,100% 0,100% 32%,0 32%',
    '0 32%,100% 32%,100% 46%,69% 61%,0 61%',
    '0 61%,69% 61%,64% 78%,0 78%',
    '0 78%,64% 78%,64% 100%,0 100%',
    '69% 61%,100% 46%,100% 100%,64% 100%,64% 78%'
  ];
  const notes = entries.map(([codes,copy], index) => ({
    codes: codes.split(' '), copy, rect: slips[index]
  }));
  const titleFor = code => filters[Number(code)-1][0];
  const overview = 'I sorted 24 observations from interviews and fieldwork into five themes. Some notes belong to two.';
  const slip = ({codes,copy,rect}, index) => {
    const [x,y,x2,y2] = rect;
    const w = x2-x, h = y2-y;
    const label = codes.map(titleFor).join(' and ');
    return `<button type="button" class="rn-slip" data-note="${index}" data-themes="${codes.join(' ')}" aria-pressed="false"
      aria-label="Note ${index+1}. ${copy} ${label}." aria-controls="rn-transcript" tabindex="${index===0?0:-1}">
      <span style="aspect-ratio:${w}/${h}"><img src="assets/p1-concept/coded-observations.webp" width="1574" height="610" alt="" loading="lazy" decoding="async"
        style="width:${157400/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>
    </button>`;
  };

  window.renderResearchNotes = () => `
    <section class="rn-study" aria-labelledby="rn-title" data-research-notes>
      <div class="rn-key">
        <h3 id="rn-title">From field notes to a filter</h3>
        <p class="rn-guide">Choose a layer of the funnel to trace its notes, or select a note to read it and find its themes.</p>
        <div class="rn-map" role="group" aria-label="Five themes of matchmaking">
          <span class="rn-illustration"><img src="assets/p1-concept/screening.webp" width="2074" height="800" decoding="async" loading="lazy"
            alt="Faces pass through narrower and narrower filters. Arrows carry rejected profiles out of the funnel."></span>
          ${filters.map(([title,description],i) => `<button type="button" class="rn-layer" data-theme="${i+1}"
            aria-controls="rn-board rn-transcript" aria-pressed="false" aria-label="${i+1}. ${title}. ${description}">
              <span class="rn-num" aria-hidden="true">${i+1}</span><span>${title}</span>
              <span class="rn-zone" aria-hidden="true" style="clip-path:polygon(${stages[i]})"></span>
            </button>`).join('')}
        </div>
      </div>
      <div class="rn-reading">
        <div id="rn-transcript" role="status" aria-atomic="true">
          <span class="rn-index">All 24 notes</span>
          <span class="rn-copy">${overview}</span>
        </div>
        <button type="button" class="rn-reset" hidden>Show all</button>
      </div>
      <div id="rn-board" class="rn-board" role="group" aria-label="Handwritten observations. Use arrow keys to move between notes. Escape clears the selection.">
        ${notes.map(slip).join('')}
      </div>
    </section>`;

  window.setupResearchNotes = scope => {
    const study = scope.querySelector('[data-research-notes]');
    if (!study) return () => {};
    const layers = [...study.querySelectorAll('[data-theme]')];
    const cards = [...study.querySelectorAll('[data-note]')];
    const board = study.querySelector('.rn-board');
    const index = study.querySelector('.rn-index');
    const copy = study.querySelector('.rn-copy');
    const reset = study.querySelector('.rn-reset');
    let current = null;

    function select(target) {
      current = target;
      const theme = current?.dataset.theme;
      const note = current && !theme ? notes[Number(current.dataset.note)] : null;
      const codes = note ? note.codes : theme ? [theme] : [];
      const connected = card => notes[Number(card.dataset.note)].codes.some(code => codes.includes(code));
      const related = cards.filter(connected);
      const tabStop = note ? current : related[0] || cards[0];

      for (const layer of layers) {
        layer.setAttribute('aria-pressed',String(codes.includes(layer.dataset.theme)));
      }
      for (const card of cards) {
        card.tabIndex = card===tabStop ? 0 : -1;
        card.setAttribute('aria-pressed',String(card===current));
        card.classList.toggle('rn-muted',!!current && !related.includes(card));
      }
      study.classList.toggle('rn-active',!!current);
      reset.hidden = !current;
      if (note) {
        index.textContent = note.codes.map(titleFor).join(' · ');
        copy.textContent = note.copy;
      } else if (theme) {
        index.textContent = titleFor(theme)+' · '+related.length+' notes';
        copy.textContent = filters[Number(theme)-1][1];
      } else {
        index.textContent = 'All 24 notes';
        copy.textContent = overview;
      }
    }

    const click = event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button===reset) {
        const previous = current;
        select(null);
        previous?.focus({preventScroll:true});
      } else if (cards.includes(button) || layers.includes(button)) {
        select(button===current ? null : button);
      }
    };
    const keydown = event => {
      if (event.metaKey || event.altKey || event.ctrlKey) return;
      if (event.key==='Escape' && current) {
        event.preventDefault();
        select(null);
        if (event.target===reset) layers[0].focus({preventScroll:true});
        return;
      }
      const isCard = cards.includes(event.target);
      const group = isCard ? cards : layers;
      const position = group.indexOf(event.target);
      if (position<0 || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) return;
      const columns = isCard ? getComputedStyle(board).gridTemplateColumns.split(' ').length : 1;
      const next = {ArrowLeft:position-1,ArrowRight:position+1,ArrowUp:position-columns,ArrowDown:position+columns,Home:0,End:group.length-1}[event.key];
      event.preventDefault();
      if (group[next]) {
        select(group[next]);
        group[next].focus();
      }
    };
    study.addEventListener('click',click);
    study.addEventListener('keydown',keydown);
    return () => {
      study.removeEventListener('click',click);
      study.removeEventListener('keydown',keydown);
    };
  };
})();
