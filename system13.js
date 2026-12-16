// Each set uses the installation's fixed opposite profile. Only the participant's
// four ratings change. The last two wealth examples straddle the strict cutoff.
// At 85 the status gap blocks the opening pair for either role. At 86
// only the economic override changes that verdict.
const scaleOpening = [85,20,47,52];
const scaleDefaults = [[45,70,50,35],[70,55,50,35]];
const scaleTrials = [
  ['Standard Match', ...scaleDefaults],
  ['Economic Override', [86,0,0,0], [86,0,0,0]],
  ['Cross-Capital Exchange', [55,70,80,65], [40,70,80,65]],
  ['Unmatched', [85,0,0,0], [85,0,0,0]]
];
const scaleDimensions = [
  ['E','Economic capital','Income and assets'],
  ['S','Social status','Education and career'],
  ['P','Physical capital','Age and appearance'],
  ['R','Relational compliance','Willingness to yield']
];
function intimacySystems(chapter) {
  function photo(name, alt, caption = '') {
    const ext = ['mo','wu'].includes(name) ? 'png' : ['matched','unmatched'].includes(name) ? 'webp' : 'jpg';
    const src = `assets/p1-final-system/${name}.${ext}`;
    return `<figure class="case-figure"><img src="${src}"${sizeFor(src)} alt="${alt}" loading="lazy" decoding="async">${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
  }
  const weights = scaleEngine.weights;
  const rules = [
    ['ΔT ≤ 10 <small>and</small> ΔS ≤ 30',
      'Two similar totals can conceal a large <strong>status gap</strong>. I put a separate limit on that gap to reproduce the preference for a partner of <strong>similar socioeconomic standing</strong>.'],
    ['E<sub>A</sub> &gt; 85 <small>or</small> E<sub>B</sub> &gt; 85',
      'If the first test fails, either person’s <strong>wealth alone</strong> can override both limits. I made this exception to ask what happens when financial security takes priority over compatibility.'],
    ['ΔT ≤ 20, E<sub>A</sub> &gt; E<sub>B</sub>, P<sub>B</sub> &gt; P<sub>A</sub>, R<sub>B</sub> &gt; R<sub>A</sub>, P<sub>B</sub> ≥ 80, R<sub>B</sub> ≥ 65',
      'I double the permitted total gap when A brings more wealth and B scores higher on <strong>appearance</strong> and <strong>compliance</strong>. B must also reach 80 and 65 respectively. The program tests both orientations, requiring all six conditions in one direction.']
  ];
  const inputs = [
    ['portrait-capture',960,'Photo capture','A webcam frames the visitor’s portrait on the monitor.', 'The camera captures a <strong>portrait</strong> for this round.'],
    ['slider-input',1280,'Self-rating','A visitor sets a rating on the third of four sliders.', 'The visitor rates four traits from <strong>0 to 100</strong>.'],
    ['confirm-wide',1440,'Confirmation','A visitor moves the confirmation lever beside all four sliders on the console.', 'The visitor moves the <strong>lever</strong> and holds the ratings steady.']
  ];
  const screens = [['evaluation','Evaluation'],['check','Rule check'],['result','Result']];
  // Reuse the installation rules so the example and the live experience agree.
  const threshold = [85,86].map(wealth=>{
    const result = scaleEngine.evaluate([wealth,...scaleOpening.slice(1)],scaleDefaults[1]);
    return {wealth, ...result};
  });
  const sample=scaleEngine.evaluate(...scaleDefaults);
  const system = chapter('intimacy-rules', `
    <div class="in-block sc-formula">
      <h3>Weighted Score</h3>
      <p>My survey, interviews and review of dating profiles kept pointing to <strong>three criteria</strong> for choosing a partner. I grouped them into <strong>income</strong> and <strong>assets (E)</strong>, <strong>education</strong> and <strong>career (S)</strong>, and <strong>age</strong> and <strong>appearance (P)</strong>.</p>
      <p>I added <strong>willingness to yield (R)</strong> to model the unequal expectations behind Aoye’s praise of <strong>obedience</strong> in women.</p>
      <div class="sc-equation" aria-label="T equals the sum of the four ratings multiplied by their respective weights"><b>T</b> = ${scaleDimensions.map(([v])=>`<span>w<sub>${v}</sub>${v}</span>`).join(' + ')}</div>
      <table class="sc-weights" aria-label="Share of the total score assigned to each attribute">
        <thead><tr><th scope="col">Weights</th>${scaleDimensions.map(([v,label])=>`<th scope="col">w<sub>${v}</sub><small>${label}</small></th>`).join('')}</tr></thead>
        <tbody>${weights.map((row,i)=>`<tr><th scope="row">${i?'Women':'Men'}</th>${row.map(w=>`<td>${w===40?'<strong>40%</strong>':w+'%'}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <p>I assigned the weights to model a <strong>gender double standard</strong>. For men, a ten-point increase in <strong>wealth</strong> adds <strong>four points</strong> to the total. For women, the same increase adds only 2.5. A ten-point increase in <strong>appearance</strong> adds <strong>four points for women</strong> and two for men. I kept compliance at 15% for both because either partner can face pressure to yield.</p>
      <p class="sc-cite">Each rating ranges independently from 0 to 100. The <strong>weights sum to 1</strong>, keeping T between 0 and 100. I gave status more weight for men to reflect women’s stronger focus on education in online dating <a href="https://doi.org/10.1140/epjds/s13688-019-0192-x" target="_blank" rel="noopener noreferrer">(Su &amp; Hu, 2019)</a>.</p>
    </div>
    <div class="in-block sc-policies" id="sc-policies">
      <h3>Matching Rules</h3>
      <p>I translated three patterns I observed in contemporary Chinese matchmaking into a sequence of tests. The <strong>first rule a pair meets</strong> determines the outcome. If all three fail, the figures turn away.</p>
      <div class="sc-gaps"><span>ΔT = |T<sub>A</sub> − T<sub>B</sub>| <b>Weighted total gap</b></span><span>ΔS = |S<sub>A</sub> − S<sub>B</sub>| <b>Unweighted status gap</b></span></div>
      <ol class="sc-rules" role="list">
        ${rules.map(([math,description],i)=>`<li>
          <h4><b>0${i+1}</b> ${scaleTrials[i][0]}</h4>
          <div class="sc-rule">${math.split(', ').map(s=>`<span>${s}</span>`).join(', ')}</div>
          <p>${description}</p>
        </li>`).join('')}
      </ol>
    </div>
    <div class="in-block sc-threshold">
      <h3>When Wealth Overrides Status</h3>
      <p>I chose <strong>85</strong> as a cutoff to make the effect of a single point visible. The rule requires a wealth rating <strong>above 85</strong>. The slider moves in whole points, so <strong>86</strong> is the first value that qualifies.</p>
      <p>In these two simulations, I change only the man’s wealth rating. Their status ratings stay at <strong>20</strong> and <strong>55</strong>. The gap of <strong>${threshold[0].socialGap}</strong> rules out a standard match in both rounds.</p>
      <div class="sc-comparison">
        ${threshold.map(r=>`<section>
          <h4>E = ${r.wealth}</h4>
          <span>${r.male.total.toFixed(2)} − ${r.female.total.toFixed(2)} = <b>${r.scoreGap.toFixed(2)}</b> points apart</span>
          <p>${r.matched?'Wealth overrides the status limit. The <strong>hands meet</strong>.':'Neither exception applies. The <strong>figures turn away</strong>.'}</p>
        </section>`).join('')}
      </div>
      <p>The scores move <strong>further apart</strong>, yet the pair now qualifies. I gave wealth the power to decide whose differences the system would overlook.</p>
    </div>
    <div class="in-block" id="sc-flow">
      <div class="eng-title"><h3>Interaction Flow</h3><a href="https://drive.google.com/drive/folders/1q24hobGx06v3uVa8GtmZomTZX3pZ9-rd" class="nm-follow" target="_blank" rel="noopener noreferrer">View all screens</a></div>
      <div class="sc-loop">
        <section>
          <h4><span>01</span> Participant Input</h4>
          <div class="sc-inputs">${inputs.map(([file,w,heading,alt,copy])=>`<figure>
            <div class="sc-shots">
              ${file==='confirm-wide'?'<img src="assets/p1-narrative/confirm-full.webp" width="900" height="1600" loading="lazy" alt="The visitor reaches for the lever beneath the two heads and the portrait screen.">':''}
              <img src="assets/${file==='confirm-wide'?'p1-narrative':'p1-final-system'}/${file}.webp" width="${w}" height="${w*9/16}" loading="lazy" alt="${alt}">
            </div>
            <figcaption><b>${heading}</b>${copy}</figcaption>
          </figure>`).join('')}</div>
        </section>
        <section>
          <h4><span>02</span> System Decision</h4>
          <div class="sc-screens">${screens.map(([key,title],i)=>`<figure>
            ${scaleEngine.screen(sample,key,'female')}
            <figcaption><b>${title}</b>${[
              'The screen shows how each rating contributes to the two totals.',
              'The program compares the pair against the rules in order.',
              'The first rule they meet determines the result. If none applies, the pair separates.'
            ][i]}</figcaption>
          </figure>`).join('')}</div>
        </section>
        <section>
          <h4><span>03</span> Physical Response</h4>
          <div class="sc-outcomes">
            ${photo('matched','The two heads face each other and the hands meet.','<b>Matched</b>The figures <strong>meet each other’s gaze</strong>. Their hands clasp as the platform lowers and the thread tightens.')}
            ${photo('unmatched','The figures turn away and the hands remain apart.','<b>Unmatched</b>The figures <strong>turn away</strong>. Their hands stay apart and the spool stays still.')}
          </div>
          <div class="sc-reset"><b>Next round</b> After either outcome, the hands open and the heads face outwards. The system clears the portrait and ratings, ready for the next visitor.</div>
        </section>
      </div>
    </div>`);

  const voices = [
    ['Mo','PhD student in technology','Reading the gesture','Seeing the installation move felt more powerful than seeing ‘success’ on a screen.',
      'Mo noticed that moving one slider left the others in place. He could rate himself highly on <strong>all four traits</strong>, including how much he would <strong>yield to a partner</strong>. Pulling the lever felt like handing in an assignment.',
      'When the hands met and the red thread tightened, he knew he had a match. He still couldn’t tell <strong>which trait had counted most</strong>.'],
    ['Wu','Office worker','What a rating leaves out','It felt like confirming a version of myself, then handing it over for the system to judge.',
      'Wu hesitated at the <strong>fourth slider</strong>. “To me, <strong>being considerate</strong> and <strong>letting someone else decide</strong> are two different things.” Once she pulled the lever, she felt anxious waiting for the result.',
      'She would normally pay attention to <strong>how a conversation feels</strong>. There was nowhere to enter that. The red thread reminded her of fate, but she had just watched the system calculate it.']
  ];
  const closing = chapter('intimacy-final',`
    <div class="in-block" id="intimacy-trial">
      <div class="sc-invite">
        <h3>Would We Match?</h3>
        <div class="sc-progress"><span data-count-paths></span><button type="button" class="sc-restart">Start over</button></div>
      </div>
      <p>Who would the system choose for you? Set your <strong>four ratings</strong>, change partners or try a pairing below. Watch how the figures respond.</p>
      <div class="sc-examples" role="group" aria-label="Load a pair of example profiles"><b>Explore a pairing</b>${scaleTrials.map(([label],i)=>`<button type="button" data-trial="${i}" aria-pressed="false">${label}</button>`).join('')}</div>
      <div class="sc-lab">
        <div class="sc-panel">
          <div class="sc-pair">
            <div><h4>You</h4>
              <div class="sc-roles" role="group" aria-label="Weights for your profile"><button type="button" data-role="0" aria-pressed="true">Male</button><button type="button" data-role="1" aria-pressed="false">Female</button></div>
            </div>
            <div><h4 class="sc-partner"></h4><button type="button" class="sc-random">New partner</button></div>
          </div>
          <div class="sc-sliders">${scaleDimensions.map(([v,label,meaning],i)=>`
            <div>
              <label for="sc-slider-${i}"><b>${v}</b> ${meaning}</label>
              <input type="range" id="sc-slider-${i}" min="0" max="100" step="1" value="${scaleOpening[i]}" aria-label="Your rating for ${meaning}">
              <input type="number" inputmode="numeric" aria-label="Enter your rating for ${meaning}, 0 to 100" min="0" max="100" step="1" value="${scaleOpening[i]}">
              <span class="sc-other" aria-label="Partner’s ${label}"></span>
            </div>`).join('')}
          </div>
          <div class="sc-totals">
            <div>Your total <output></output></div>
            <svg class="sc-tie" aria-hidden="true" viewBox="0 0 240 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M2 24 C42 -3 77 46 120 24"/>
              <path d="M120 24 C163 2 198 51 238 24"/>
            </svg>
            <div>Their total <output></output></div>
          </div>
        </div>
        <div class="sc-film">
          <div class="sc-performance">
            <video muted playsinline preload="none" poster="assets/p1-narrative/trial-male-apart.webp" controlslist="nodownload" aria-label="The installation responds"></video>
          </div>
          <div class="sc-verdict" role="status" aria-atomic="true"><b></b><span></span></div>
          <p class="sc-reason"></p>
        </div>
      </div>
      <p class="sc-caption">The installation uses a fixed partner. Here you can change partners under the same rules. Your ratings stay in this browser. In each unmatched clip, I reconstructed one on-screen profile over the recorded movement.</p>
    </div>
    <div id="intimacy-photos" class="in-block">
      <h3>Installation in Use</h3>
      <div class="sc-gallery">
      <div>${photo('installation','The complete installation with the two figures turned away.','Unmatched result with hands apart')}</div>
      <div>${photo('profile','Mo enters his ratings at the installation.')}${photo('read','Mo steps back to read the result.','Entering a profile and reading the result')}</div>
      <div>${photo('thread-eye','Red threads emerge from the eyes of a printed head.')}${photo('guide-ring','Thread passes through the guide ring below the hands.','Thread path from eye to guide ring')}</div>
      </div>
    </div>
    <div class="in-block" id="intimacy-responses"><h3>Participant Responses</h3>
      <p>At the installation, <strong>two participants</strong> set their ratings and pulled the lever. After seeing the result, each answered the same <strong>four open-ended questions</strong> about the controls, the decision and the physical response.</p>
      <div class="sc-voices">${voices.map(([name,role,title,quote,story,after])=>`<article>
        ${photo(name.toLowerCase(),name+' reflecting on the installation.',`${name}<small>${role}</small>`)}
        <div><h4>${title}</h4><blockquote>“${quote}”</blockquote><p>${story}</p><p>${after}</p></div>
      </article>`).join('')}</div>
      <div class="sc-yield">
        <h4>What does the fourth slider reward?</h4>
        <p>To expose a double standard, I made <strong>wealth</strong> count for ${weights[0][0]}% of a man’s score and <strong>appearance</strong> for ${weights[1][2]}% of a woman’s. The fourth slider carries the same weight for both. Anyone can gain up to <strong>${weights[0][3]} points</strong> by saying they will yield. Wu’s hesitation made me question why I had treated giving up a decision as a sign of care.</p>
      </div>
    </div>
    ${scaleFeedback.markup()}
    `);
  const reflection = chapter('intimacy-reflection', `
    <div class="in-block sc-after">
      <figure class="case-figure">
        <img src="assets/p1-narrative/score-and-gesture.jpg" width="1672" height="941" alt="Red threads tighten around clasped fingers as the screen displays MATCHED." loading="lazy">
      </figure>
      <div>
        <h3>Defining Compatibility</h3>
        <p>I chose the <strong>criteria</strong>, assigned their <strong>weights</strong> and decided when wealth could override everything else. I made the calculation visible so visitors could question my choices.</p>
        <p>Mo understood the clasped hands before he understood the formula. Wu had to give <strong>care</strong> and <strong>compliance</strong> a single score. I had made the verdict easier to read than the assumptions behind it.</p>
      </div>
    </div>
    <blockquote class="sc-question">If clasped hands feel like a <em>reward</em>, have I given people another reason to <em>chase a higher score</em>?</blockquote>
    <div class="in-block sc-future">
      <h3>Further Explorations</h3>
      <p>At a <strong>railway station</strong>, I would invite two strangers to rewrite one rule each. They could run the <strong>same profiles</strong> through both sets of rules and see whose definition of compatibility brought the figures together.</p>
      <p>I would also let the score gap change the <strong>duration of eye contact</strong>, the <strong>depth of a nod</strong> or the <strong>tension in the thread</strong>. At what point would a visitor read a slight turn as rejection?</p>
    </div>`);
  return system + closing + reflection;
}

// The two source rows are the counts for items 2 and 4 of the final survey
// section. Follow-up observations are separate, held only in this page instance.
const scaleFeedback = (() => {
  const limit = 10;
  const levels = ['Strongly disagree','Disagree','Neutral','Agree','Strongly agree'];
  const questions = [
    'I believe a platform’s or algorithm’s compatibility score can only serve as a reference. It cannot tell whether two people are suited to an intimate relationship.',
    'I believe translating dating conditions into scores can help me see what I truly value.',
    'I would keep the different weights for men and women.'
  ];
  const survey = [[0,1,21,38,49],[10,16,35,33,15]];
  const sum = row => row.reduce((total, count) => total + count, 0);
  // 209 is the questionnaire total. Item percentages use the valid ratings for that item.
  function chart(rows, percentages=false) {
    const peak = Math.max(1, ...rows.flat());
    return rows.map((row,i) => {
      const value = n => percentages ? (100*n/sum(row)).toFixed(2)+'%' : n;
      const agreed = value(sum(row.slice(3)));
      return `<figure class="fb-row">
      <figcaption><b>${percentages ? agreed : agreed+" of "+sum(row)} agreed</b><span>“${questions[i]}”</span></figcaption>
      <ol class="fb-bars" aria-label="Ratings from strongly disagree to strongly agree">
        ${row.map((count,k) => `<li>
          <span class="fb-count" style="--bar:${100*count/peak}%"><b>${value(count)}</b></span>
          <span>${levels[k]}</span>
        </li>`).join('')}
      </ol>
    </figure>`;
    }).join('');
  }

  function rating(text,i) {
    return `<fieldset class="fb-row">
      <legend>${text}</legend>
      <div class="fb-options">${levels.map((name,k) => `<label>
        <input type="radio" name="item${i}" value="${k}" required><span>${name}</span>
      </label>`).join('')}</div>
    </fieldset>`;
  }

  function markup() {
    return `<section class="in-block fb-study" aria-labelledby="fb-heading">
      <h3 id="fb-heading">Revisiting the Survey</h3>
      <p>Mo wanted to know what went into his score. Wu noticed what it left out. Their comments led me back to two questions from my <a href="#project/intimacy/survey">original survey</a>, which received <strong>209 responses</strong>.</p>
      <p>In a follow-up session, I would invite <strong>${limit} visitors</strong> to try the installation individually in the studio. I would record their first reaction to the fourth slider, reveal the <strong>gender weights</strong>, then ask them to <strong>set the slider again</strong> and explain their choice.</p>
      <div class="fb-views" role="group" aria-label="Feedback views">
        <button type="button" aria-controls="fb-survey" aria-pressed="true">Survey ratings</button>
        <button type="button" aria-controls="fb-entry" aria-pressed="false">Observation form</button>
        <button type="button" aria-controls="fb-session" aria-pressed="false" hidden>Session ratings</button>
      </div>
      <div id="fb-survey">
        <p class="fb-note">Each bar shows the share of valid answers for that statement. Agreement includes “agree” and “strongly agree”.</p>
        ${chart(survey,true)}
      </div>
      <form id="fb-entry" hidden autocomplete="off">
        <div class="fb-form-head">
          <h4>Visitor <span data-fb-next>1</span> of ${limit}</h4>
          <span>Responses stay on this page and clear when you leave.</span>
        </div>
        <div class="fb-observe">
          <label>Fourth slider before seeing the weights<input required name="before" type="number" min="0" max="100" step="1" inputmode="numeric" placeholder="0–100"></label>
          <label>Fourth slider after seeing the weights<input required name="after" type="number" min="0" max="100" step="1" inputmode="numeric" placeholder="0–100"></label>
          <label>First reaction at slider four<select name="reaction" required>
            <option value="">Choose an observation</option>
            <option value="set">Set it straight away</option>
            <option value="paused">Paused before choosing</option>
            <option value="asked">Asked what yielding meant</option>
            <option value="other">Other or unclear</option>
          </select></label>
        </div>
        <p class="fb-note">Ask the visitor to rate each statement after the second round.</p>
        ${questions.map(rating).join('')}
        <div class="fb-actions"><button type="submit">Add to session</button><button type="reset">Clear this form</button></div>
      </form>
      <div id="fb-session" hidden>
        <p class="fb-note" role="status"></p>
        <div class="fb-summary"></div>
        <div class="fb-actions">
          <button type="button" data-fb-more>Next visitor</button>
          <button type="button" data-fb-undo>Undo last entry</button>
        </div>
      </div>
    </section>`;
  }

  function setup(page) {
    const root=page.querySelector('.fb-study');
    const form=root.querySelector('form'), summary=root.querySelector('#fb-session');
    const entries=[];
    const views=[...root.querySelectorAll('.fb-views button')];
    const more=root.querySelector('[data-fb-more]');
    function show(id,focus=false) {
      for (const button of views) {
        const active=button.getAttribute('aria-controls')===id;
        button.setAttribute('aria-pressed', String(active));
        root.querySelector('#'+button.getAttribute('aria-controls')).hidden=!active;
        if (focus && active) button.focus({preventScroll:true});
      }
      if (focus || root.getBoundingClientRect().bottom > window.innerHeight - 8) {
        root.querySelector('.fb-views').scrollIntoView({block:'start',behavior:'instant'});
      }
    }
    function update() {
      const n=entries.length;
      views[1].hidden=more.hidden=n===limit;
      views[2].hidden=n===0;
      root.querySelector('[data-fb-next]').textContent=Math.min(limit,n+1);
      if (!n) { show(form.id,true); return; }
      const rows=questions.map((_,i)=>levels.map((_,k)=>entries.filter(r=>r.values[i]===k).length));
      const count=test=>entries.filter(test).length;
      summary.querySelector('.fb-note').textContent=
        `This session has ${n} of ${limit} entries. At the fourth slider, ${count(r=>r.reaction==='paused')} paused and ${count(r=>r.reaction==='asked')} asked about yielding. After seeing the weights, ${count(r=>r.after>r.before)} raised their rating, ${count(r=>r.after<r.before)} lowered it and ${count(r=>r.after===r.before)} kept it the same.`;
      summary.querySelector('.fb-summary').innerHTML=chart(rows);
      show(summary.id,true);
    }
    for (const button of views) button.addEventListener('click',()=>show(button.getAttribute('aria-controls')));
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(entries.length>=limit) return;
      const fields=new FormData(form);
      entries.push({before:Number(fields.get('before')),after:Number(fields.get('after')),
        reaction:fields.get('reaction'),values:questions.map((_,i)=>Number(fields.get('item'+i)))});
      form.reset();
      update();
    });
    more.addEventListener('click',()=>show(form.id,true));
    root.querySelector('[data-fb-undo]').addEventListener('click',()=>{entries.pop();update();});
  }
  return {markup,setup};
})();

function setupIntimacy(page) {
  scaleFeedback.setup(page);
  setupResearchDiagrams(page);
  setupScaleConcept(page);
  // The longest line sets a cap in units of the opening column's width.
  const title=page.querySelector('#intimacy-overview h1');
  function fitTitle() {
    if(!title?.isConnected)return;
    const style=getComputedStyle(title);
    const ctx=document.createElement('canvas').getContext('2d');
    if(!ctx)return;
    ctx.font=style.fontWeight+' 100px '+style.fontFamily;
    const widest=Math.max(...Array.from(title.childNodes,n=>ctx.measureText(n.textContent.trim()).width));
    if(widest>0)title.style.setProperty('--line-fit',9000/widest+'cqi');
  }
  if(document.fonts)document.fonts.ready.then(fitTitle);
  else fitTitle();

  // Open the examples at the decision being discussed. Keep the surrounding
  // source scrollable in both directions in the full-file reader.
  page.querySelectorAll('.eng-excerpt pre').forEach(pre=>{
    const focus = pre.querySelector('[data-line="' + pre.dataset.focusLine + '"]');
    if(focus && focus !== pre.querySelector('[data-line]')) pre.scrollTop = Math.max(0, focus.offsetTop-6);
  });
  const cases = page.querySelectorAll('.eng-choice [data-wealth]');
  for(const choice of cases) {
    choice.addEventListener('click',()=>{
      for(const button of cases) {
        const active = button === choice;
        button.setAttribute('aria-pressed',String(active));
        page.querySelector('#'+button.getAttribute('aria-controls')).hidden = !active;
      }
      page.querySelector('.eng-notice').textContent = page.querySelector('.eng-round:not([hidden]) figcaption').innerText;
    });
  }

  const reader=page.querySelector('.eng-reader');
  const select=reader.querySelector('select');
  const sourcePane=reader.querySelector('pre');
  let files;
  function showFile(name, start=1, end=0, focus=start) {
    select.value=name;
    const lines=files[name].split('\n').map((text,i)=>{
      const line=document.createElement('span');
      line.dataset.line=i+1;
      if(i+1>=start && i+1<=end)line.className="eng-selected";
      line.textContent=text+'\n';
      return line;
    });
    sourcePane.replaceChildren(...lines);
    sourcePane.scrollLeft=0;
    const first = sourcePane.querySelector('[data-line="'+focus+'"]');
    sourcePane.scrollTop = first ? first.offsetTop - sourcePane.clientHeight * .2 : 0;
  }
  reader.querySelector('button').addEventListener('click',()=>reader.close());
  select.addEventListener('change',()=>showFile(select.value));
  page.querySelectorAll('#eng-program [data-open-file], #eng-program .eng-file').forEach(button=>button.addEventListener('click',async()=>{
    const {file,openFile,startLine,endLine,focusLine}=button.dataset;
    reader.showModal();
    sourcePane.textContent='Loading source…';
    try{
      if(!files){
        const res=await fetch('assets/p1-engineering/source-v4.json');
        if(!res.ok)throw new Error('File unavailable');
        files=await res.json();
        select.replaceChildren(...Object.keys(files).map(name=>new Option(name,name)));
      }
      if(reader.open)showFile(file||openFile,Number(startLine),Number(endLine),Number(focusLine||startLine));
    }catch{sourcePane.textContent='Could not load the source files. Close this window and try again.';}
  }));

  const trial=page.querySelector('#intimacy-trial');
  const one=q=>trial.querySelector(q);
  const all=q=>[...trial.querySelectorAll(q)];
  const sliders=all('input[type=range]'), numbers=all('input[type=number]');
  const roles=all('[data-role]'), presets=all('[data-trial]');
  const video=one('video'), verdict=one('.sc-verdict');
  const scores=all('output');
  const paths=['standard','economic','exchange','unmet'];
  const seen=new Set();
  let role=0, partner=scaleDefaults[1], fixed=true, example=null;
  let clip, visible=false, pending=true, run=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // Play one response on arrival or after a decision. Dragging within the same
  // outcome must not keep interrupting the movement of the hands.
  function respond(){
    if(!visible || !pending || !trial.isConnected)return;
    pending=false;
    const ticket=++run;
    if(video.ended)video.currentTime=0;
    video.muted=true;
    video.preload="auto";
    video.play().catch(()=>{
      if(ticket===run && visible)video.controls=true;
    });
  }
  // Layout changes and rapid switches can queue both exit and entry at once.
  // Only the latest intersection should decide whether this clip can play.
  const visibility=new IntersectionObserver(entries=>{
    const entry=entries[entries.length-1];
    visible=entry.isIntersecting && entry.intersectionRatio>=.24;
    if(visible)respond();
    else if(!video.ended && !video.paused){run++;pending=true;video.pause();}
  },{threshold:[0,.24]});
  visibility.observe(video);
  function setFilm(matched,replay){
    const participant=role?'female':'male';
    const next='assets/p1-narrative/trial-'+participant+'-'+(matched?'match':'apart');
    if(next!==clip){
      run++;
      video.pause();
      video.controls=false;
      video.preload=visible?'auto':'none';
      video.poster=next+'.webp';
      video.src=next+'.mp4';
      video.setAttribute('aria-label','A '+participant+' participant. '+(matched?'The heads turn towards each other and the hands clasp.':'The heads turn away and the hands remain apart.'));
      pending=clip!==undefined || !reduced.matches;
      clip=next;
    }else if(replay){
      video.currentTime=0;
      pending=true;
    }
    respond();
  }
  function refresh(replay=false){
    const row=sliders.map(s=>Number(s.value));
    const result=role?scaleEngine.evaluate(partner,row):scaleEngine.evaluate(row,partner);
    const profiles=[result.male,result.female];
    const path=paths.indexOf(result.path);
    seen.add(path);
    trial.dataset.matched=String(result.matched);
    one('[data-count-paths]').textContent=seen.size+' of 4 outcomes explored';
    one('.sc-partner').textContent=role?'Male partner':'Female partner';
    all('.sc-other').forEach((cell,i)=>{
      cell.textContent=partner[i];
      cell.style.setProperty('--rating',partner[i]+'%');
      sliders[i].style.setProperty('--level',row[i]+'%');
    });
    scores[0].textContent=profiles[role].total.toFixed(2);
    scores[1].textContent=profiles[1-role].total.toFixed(2);
    verdict.firstElementChild.textContent=result.matched?'Matched':'No match';
    verdict.lastElementChild.textContent=result.matched?result.pathName:'All three rules failed';
    presets.forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===example));
      b.classList.toggle('is-seen',seen.has(i));
      b.classList.toggle('is-current',i===path);
    });
    roles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===role)));
    const mine=result.economicRole===(role?'female':'male');
    const reasons={
      standard:'Your totals differ by '+result.scoreGap.toFixed(2)+' points and your status ratings by '+result.socialGap+'. Both gaps fit the limits, so the hands meet.',
      economic:(row[0]>85 && partner[0]>85?'Both wealth ratings exceed 85':row[0]>85?'Your wealth rating exceeds 85':'Your partner’s wealth rating exceeds 85')+'. Wealth overrides the gap. The hands meet.',
      exchange:(mine?'You have the higher wealth rating. Your partner':'Your partner has the higher wealth rating. You')+' score'+(mine?'s':'')+' higher on appearance and willingness to yield. The exchange brings the hands together.',
      unmet:'The '+(result.socialGap>30?'status gap is '+result.socialGap+' points, above the limit of 30':'total gap is '+result.scoreGap.toFixed(2)+' points, above the limit of 10')+'. Neither exception applies, so the figures turn away.'
    };
    one('.sc-reason').textContent=reasons[result.path];
    setFilm(result.matched,replay);
  }
  function loadRatings(row){
    sliders.forEach((s,n)=>numbers[n].value=s.value=row[n]);
  }
  function useExample(i){
    fixed=true;
    example=i;
    partner=scaleDefaults[1-role];
    loadRatings(scaleTrials[i][role+1]);
    refresh(true);
  }
  roles.forEach((b,i)=>b.addEventListener('click',()=>{
    if(i===role)return;
    role=i;
    if(fixed)partner=scaleDefaults[1-role];
    if(example!==null)useExample(example);
    else refresh(true);
  }));
  one('.sc-random').addEventListener('click',()=>{
    const pick=(low,count)=>low+Math.floor(Math.random()*count);
    const high=pick(0,4);
    partner=scaleDimensions.map((_,i)=>i===high?pick(80,21):pick(20,56));
    fixed=false;
    example=null;
    refresh(true);
  });
  one('.sc-restart').addEventListener('click',()=>{
    role=0;fixed=true;partner=scaleDefaults[1];example=null;
    seen.clear();
    loadRatings(scaleOpening);
    refresh(true);
  });
  presets.forEach((b,i)=>b.addEventListener('click',()=>useExample(i)));
  sliders.forEach((s,i)=>{
    const field=numbers[i];
    s.addEventListener('input',()=>{field.value=s.value;example=null;refresh();});
    field.addEventListener('input',()=>{
      if(field.value==='' || !Number.isFinite(field.valueAsNumber))return;
      const value=Math.min(100,Math.max(0,Math.round(field.valueAsNumber)));
      if(value!==field.valueAsNumber)field.value=value;
      s.value=value;example=null;refresh();
    });
    // Let a gesture finish during a drag. A new committed value can replay it.
    const commit=()=>{if(video.ended){pending=true;respond();}};
    s.addEventListener('change',commit);
    field.addEventListener('change',commit);
    field.addEventListener('blur',()=>{field.value=s.value;});
  });
  refresh();
  return ()=>{visible=false;run++;visibility.disconnect();video.pause();};
}
