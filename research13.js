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
  // Coordinates are percentages of the original five-period collage and each hit area.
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
    [80.73, 'Couldn’t ignore material needs'],
    [79.82, 'Saw scores as guidance only'],
    [44.04, 'Said scores could clarify priorities']
  ];
  const voices = [
    ['Emma', 'University student', 'Anticipatory Internalization', 'Before she began dating, Emma already valued <strong>current income</strong> over a partner’s future earning potential.', 'In today’s world, turning conditions into numbers feels more efficient. That is what people need.'],
    ['Ivy', 'Sociology student', 'Boundary-Making', 'Ivy said she might end a relationship if a partner’s <strong>income</strong> fell far below what she expected.', 'I do not want marriage to feel like selling my body for someone else’s resources.'],
    ['Alex', 'Seeking steady work', 'Wounded Exclusion', 'Alex had faced rejection over <strong>family background</strong>. He preferred that such judgments remain private.', 'I respect being measured by conditions, as long as it is not said directly to me.']
  ];
  const framework = [
    ['Profile data and behavior', 'Capture', 'Each swipe helps rank the profiles that influence our next swipe.', 'Jodi Dean', 'Blog Theory', 'jodi-dean.png'],
    ['Algorithmic filtering', 'Opacity', 'When ranking rules stay hidden, we can mistake a filtered feed for consensus.', 'Frank Pasquale', 'The Black Box Society', 'frank-pasquale.png'],
    ['Ranked feed', 'Reification', 'A score can make a social judgment look like a fact about a person.', 'Stephen Jay Gould', 'The Mismeasure of Man', 'stephen-jay-gould.png']
  ];
  const field = [
    {name: 'Livestreams', photos: [
      ['clip-hook.jpg', '“US PhD” as the hook', 180, 223],
      ['social-profile.jpg', 'Large audiences across Chinese social media', 288, 115]
    ], finding: 'Aoye judges men by their <strong>income and assets</strong>, and women by their <strong>youth, appearance and obedience</strong>. In one clip, “US PhD” signals <strong>status</strong> before the caller speaks.'},
    {name: 'In-Person Events', photos: [
      ['event-rules.jpg', 'Entry rules differ by gender', 141, 224],
      ['offline-event.jpg', 'Aoye speaks at an in-person matchmaking event.', 340, 163]
    ], finding: 'Men had to show <strong>proof of assets</strong>. Women 28 or younger could also qualify on looks and family status. At this event, gendered preferences became <strong>conditions of entry</strong>.'},
    {name: 'Fan-made AI Tool', photos: [
      ['assessment-form.jpg', 'Rate your profile using numbers', 249, 149],
      ['assessment-result.jpg', 'Who might date you and what to improve', 253, 149]
    ], finding: 'A fan built a tool based on Aoye’s advice. Viewers enter their age and income and <strong>rate themselves</strong>. The tool predicts who might date them and suggests what to change.'}
  ];
  const periodButton = ([name, date], i, map) => {
    const [left,top,width,height,x,y] = historyAreas[i];
    const style = map ? ` style="left:${left}%;top:${top}%;width:${width}%;height:${height}%;--x:${x}%;--y:${y}%"` : '';
    return `<button type="button" data-era="${i}"${style} aria-label="${name}, ${date}" aria-controls="era-copy" aria-pressed="${i===0}">
      ${era(i)}${map ? '' : `<span>${name}</span><small>${date}</small>`}
    </button>`;
  };
  const inspiration = `
    <div id="rs-0" class="in-block rs-lead">
      <div><h3>Matchmaking as Public Entertainment</h3>
        <p>On Chinese matchmaking livestreams, hosts ask callers about <strong>income, housing and family assets</strong>. A private search for a partner becomes a public appraisal. Viewers can then apply the host’s judgements to their own lives through online self-assessments.</p>
        <p class="rs-question">This project examines how <em>algorithmic matchmaking</em> reshapes intimate <em>relationships</em> and <em>self-worth</em>.</p>
      </div>
      ${photo('compatibility.png','A couple in wedding dress balanced against property, currency and market prices.',1137,671)}
    </div>
    <div id="rs-1" class="in-block rs-history">
      <h3>The Evolution of Marriage Practices in China</h3>
      <p>Marriage in China has long involved an <strong>exchange of resources and status</strong>. Consumer culture and dating algorithms make that exchange faster, more visible and easier to measure.</p>
      <div class="era-layout">
        <div>
          <div class="era-map" role="group" aria-label="Choose a period in the collage">
            <img src="${base}history.png" alt="Marriage customs from a family shrine to a smartphone, joined by a red ribbon." width="1493" height="950" loading="lazy" decoding="async">
            ${periods.map((period,i) => periodButton(period,i,true)).join('')}
          </div>
          <small class="era-help">Choose a scene to explore its era.</small>
        </div>
        <div class="era-reader">
          <div class="era-list" role="group" aria-label="Historical periods">${periods.map((period,i) => periodButton(period,i,false)).join('')}</div>
          <div id="era-copy" aria-live="polite" aria-atomic="true">
            ${periods.map(([name,date,theme,copy],i) => `<div aria-hidden="${i!==0}">
              <small>${name} · ${date}</small><h4>${theme}</h4><p>${copy}</p>
            </div>`).join('')}
          </div>
        </div>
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
      <header class="rs-interviews"><h3>Interviews</h3><small>Three representative accounts from eight in-depth interviews</small></header>
      <p>These young adults’ <strong>social positions</strong> and <strong>experiences</strong> shaped how they viewed the practice of rating partners. Whether they accepted or resisted it, all three set <strong>more boundaries</strong> in their intimate relationships.</p>
      <div class="rs-voices">${voices.map(([name,role,theme,view,quote]) => `<article aria-label="${name}">
        <blockquote>“${quote}”</blockquote>
        <header><div><h4>${name}</h4><small>${role}</small></div>
          <div class="rs-portrait"><img src="${base}${name.toLowerCase()}.png" alt="" loading="lazy" decoding="async"></div>
        </header>
        <div class="rs-analysis"><h5>${theme}</h5><p>${view}</p></div>
      </article>`).join('')}</div>
    </div>
    <div id="rs-theory" class="in-block">
      <h3>Theoretical Framework</h3>
      <p>These theories explain how seemingly objective <strong>algorithmic feedback loops</strong> can <strong>shape our values</strong>.</p>
      <div class="rs-framework">
        ${framework.map(([label,concept,meaning,author,book,file]) => `<article>
          <div class="rs-step">${label}</div>
          <div class="rs-source"><img src="${base}${file}" alt="" loading="lazy" decoding="async"><span>${author}<cite>${book}</cite></span></div>
          <h4>${concept}</h4><p>${meaning}</p>
        </article>`).join('')}
      </div>
    </div>
    <div id="rs-4" class="in-block">
      <h3>Field Research</h3>
      <p>Aoye, a mainstream Chinese matchmaking influencer, presents a <strong>patriarchal double standard</strong> as marriage advice. Livestreams, in-person events and a fan-made AI tool spread this advice as <strong>entertainment</strong> in <strong>youth culture</strong>.</p>
      <div class="rs-field">${field.map(({name,photos,finding},i) => `<article>
        <h4>${name}</h4>
        <figure>
          <div>${photos.map(args => photo(...args)).join('')}</div>
          <figcaption>${photos.filter((_,j)=>i!==1||j===0).map(([,label])=>`<span>${label}</span>`).join('')}</figcaption>
        </figure>
        <p>${finding}</p>
      </article>`).join('')}</div>
      <p class="rs-insight">Young people are encouraged to <strong>objectify and rate themselves</strong>, then change to <strong>fit these standards</strong>.</p>
    </div>`;
  return chapter('intimacy-inspiration', inspiration) + chapter('intimacy-research', research);
}

// Both groups point to the same reading. Keep focus on the control the reader used.
function chooseIntimacyEra(current) {
  const history = current.closest('.rs-history');
  history.querySelectorAll('[data-era]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.era === current.dataset.era)));
  history.querySelectorAll('#era-copy > div').forEach((panel,i) => panel.setAttribute('aria-hidden', String(i !== Number(current.dataset.era))));
}
document.addEventListener('click', event => {
  const button = event.target.closest('.rs-history [data-era]');
  if (button) chooseIntimacyEra(button);
});
document.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const button = event.target.closest('.rs-history [data-era]');
  if (!button) return;
  const items = [...button.parentElement.querySelectorAll('[data-era]')];
  const index = items.indexOf(button);
  const next = {ArrowLeft:index-1, ArrowRight:index+1, ArrowUp:index-1, ArrowDown:index+1, Home:0, End:items.length-1}[event.key];
  if (next === undefined) return;
  event.preventDefault();
  const target = items[(next + items.length) % items.length];
  chooseIntimacyEra(target);
  target.focus();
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
    ['Gendered standards', 'Men had to prove wealth. Some women could qualify on youth and appearance.'],
    ['Cognitive dissonance', 'People can internalize the very standards they question.'],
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
  const overview = 'I grouped 24 observations from interviews and fieldwork into five themes.';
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
        <h3 id="rn-title">Research Synthesis</h3>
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
        index.textContent = note.codes.map(titleFor).join(', ');
        copy.textContent = note.copy;
      } else if (theme) {
        index.textContent = titleFor(theme)+' ('+related.length+' notes)';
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
