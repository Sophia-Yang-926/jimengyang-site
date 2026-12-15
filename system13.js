// Each set uses the installation's fixed opposite profile. Only the participant's
// four ratings change. The last two wealth examples straddle the strict cutoff.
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
  const ruleDescriptions = [
    ['ΔT ≤ 10 and ΔS ≤ 30', 'The system pairs people of <strong>similar socioeconomic standing</strong>.'],
    ['E<sub>A</sub> &gt; 85 or E<sub>B</sub> &gt; 85','<strong>Wealth alone</strong> can secure a match, regardless of other attributes.'],
    ['ΔT ≤ 20, E<sub>A</sub> &gt; E<sub>B</sub>, P<sub>B</sub> &gt; P<sub>A</sub>, R<sub>B</sub> &gt; R<sub>A</sub>, P<sub>B</sub> ≥ 80, R<sub>B</sub> ≥ 65', "One partner’s <strong>wealth</strong> is exchanged for the other’s <strong>appearance and compliance</strong>."]
  ];
  const inputs = [
    ['approach','Photo capture','The camera takes a portrait of the participant.'],
    ['rate','Self-rating','Participants rate four traits from 0 to 100.'],
    ['wait','Confirmation','The participant moves the lever to lock all ratings.']
  ];
  const screens = [['evaluation','Evaluation'],['check','Rule check'],['result','Result']];
  const system = chapter('intimacy-rules', `
    <div class="in-block">
      <h3>Weighted Score</h3>
      <div class="sc-explain">
        <p>I chose <strong>income, education and appearance</strong> because they consistently emerged as criteria for partner selection across my survey, interviews and review of dating profiles. I added <strong>compliance</strong> to reflect how influencers like Aoye reinforce unequal gender roles by promoting female obedience.</p>
        <p>To model a <strong>gender double standard</strong>, I weighted men’s wealth (w<sub>E</sub>) and women’s appearance (w<sub>P</sub>) at <strong>40%</strong>. A lower score on either can be offset by 0.25S + 0.20P for men or 0.25E + 0.20S for women. I set w<sub>R</sub> = 15% for both, as either partner may face pressure to yield.</p>
      </div>
      <table class="sc-weights" aria-label="Weighted total from 0 to 100">
        <thead><tr>
          <th scope="col"><span>T</span>Weighted total<small>0 to 100</small></th>
          ${scaleDimensions.map(([symbol,label,sub],i)=>`<th scope="col"><span><i>${i?'+':'='}</i>w<sub>${symbol}</sub>${symbol}</span>${label}<small>${sub}</small></th>`).join('')}
        </tr></thead>
        <tbody>${weights.map((row,k)=>`<tr><th scope="row">Weights for ${k?'women':'men'}</th>${row.map(w=>`<td>${w===40?'<strong>40%</strong>':w+'%'}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <p class="sc-cite">I gave status more weight for men to reflect women’s stronger focus on education in online dating <a href="https://doi.org/10.1140/epjds/s13688-019-0192-x" target="_blank" rel="noopener noreferrer">(Su &amp; Hu, 2019)</a>.</p>
    </div>
    <div class="in-block">
      <h3>Matching Rules</h3>
      <p>These rules reflect the three matching patterns I observed most frequently in my research on contemporary Chinese matchmaking.</p>
      <div class="sc-gaps"><span>ΔT = total score gap</span><span>ΔS = status gap</span></div>
      <ol class="sc-rules">
        ${ruleDescriptions.map(([math,description],i)=>`<li>
          <h4>${scaleTrials[i][0]}</h4>
          <div class="sc-rule">${math.split(', ').map(s=>`<span>${s}</span>`).join(', ')}</div>
          <p>${description}${i===2?' <small>Either partner can be A.</small>':''}</p>
        </li>`).join('')}
      </ol>
    </div>
    <div class="in-block">
      <h3>Interaction Flow</h3>
      <h4 class="sc-step"><span>01</span> Participant Input</h4>
      <div class="sc-inputs">${inputs.map(([file,heading,copy])=>photo(file,copy,`<b>${heading}</b> ${copy}`)).join('')}</div>
    </div>
    <div class="in-block" id="intimacy-trial">
      <h4 class="sc-step"><span>02</span> Matching Logic</h4>
      <p>The system compares each participant with a <strong>preset profile</strong>. The <strong>first rule</strong> they meet applies.</p>
      <div class="sc-live">
        <div class="sc-model">
          <div class="sc-head"><h5>Try the match</h5>
            <div role="group" aria-label="Participant profile" class="sc-roles">
              <button type="button" data-role="0" aria-pressed="true">Male</button>
              <button type="button" data-role="1" aria-pressed="false">Female</button>
            </div>
          </div>
          <p class="sc-guide">Move the four sliders or choose an example.</p>
          <div class="sc-examples" role="group" aria-label="Example ratings">${scaleTrials.map(([label],i)=>`<button type="button" data-trial="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
          <div class="sc-sliders">${scaleDimensions.map(([symbol,label],i)=>`<label>
            <span><b>${symbol}</b> ${label}</span><input type="range" min="0" max="100" step="1" value="${scaleDefaults[0][i]}" aria-label="${label}">
            <span class="sc-product"></span>
          </label>`).join('')}</div>
        </div>
        <div class="sc-analysis">
          <div class="sc-totals"><div>Weighted score <output></output></div><div>Preset profile <output></output></div></div>
          <div class="sc-verdict" role="status" aria-atomic="true"><b></b><span></span></div>
          <ol class="sc-checks">${scaleTrials.slice(0,3).map(([label])=>`<li><span>${label}</span><b></b></li>`).join('')}</ol>
        </div>
      </div>
      <div class="sc-interface">
        <div class="sc-head"><h5>Interface</h5><a href="https://drive.google.com/drive/folders/1q24hobGx06v3uVa8GtmZomTZX3pZ9-rd" class="nm-follow" target="_blank" rel="noopener noreferrer">View all screens</a></div>
        <div class="sc-screens">${screens.map(([key,title])=>`<button type="button" data-screen="${key}" aria-label="Enlarge ${title}"><span></span>${title}</button>`).join('')}</div>
      </div>
      <div class="sc-answer">
        <h4 class="sc-step"><span>03</span> Physical Response</h4>
        <div class="sc-outcomes">
          <div data-outcome="yes" aria-current="true">${photo('matched','Two heads turn inwards and the hands meet.','<b>Matched</b> Their eyes meet. The red threads tighten, drawing their arms together until their hands clasp.')}</div>
          <div data-outcome="no" aria-current="false">${photo('unmatched','The heads are turned away and the hands remain apart.','<b>Unmatched</b> The figures return to their starting positions without making eye contact or touching.')}</div>
        </div>
        <p class="sc-next"><b>Next round</b> The hands open and the heads turn outwards.</p>
      </div>
    </div>`);

  const voices = [
    ['Mo','Interpreting the gesture','Seeing the installation move felt more powerful than seeing ‘success’ on a screen.',
      'Mo set the four sliders and submitted his profile. The joined hands and red thread told him he had a match. He still wondered <strong>how much each rating counted</strong>.'],
    ['Wu','Judging compatibility','It felt like confirming a version of myself, then handing it over for the system to judge.',
      'Wu hesitated at the fourth slider. Submitting her ratings made her anxious about being judged. No slider captured <strong>how a conversation felt</strong>, which mattered to her in person.']
  ];
  const closing = chapter('intimacy-final',`
    <div class="in-block sc-gallery">
      <div>${photo('installation','The complete installation with the two figures turned away.','Unmatched result with hands apart')}</div>
      <div>${photo('profile','Mo enters his ratings at the installation.')}${photo('read','Mo steps back to read the result.','Entering a profile and reading the result')}</div>
      <div>${photo('thread-eye','Red threads emerge from the eyes of a printed head.')}${photo('guide-ring','Thread passes through the guide ring below the hands.','Thread path from eye to guide ring')}</div>
    </div>
    <div class="in-block"><h3>Participant Responses</h3>
      <div class="sc-voices">${voices.map(([name,title,quote,story])=>`<article>
        <div class="sc-dialogue">
          ${photo(name.toLowerCase(),'',name)}
          <div><h4>${title}</h4><blockquote>“${quote}”</blockquote></div>
        </div>
        <p>${story}</p>
      </article>`).join('')}</div>
    </div>
    <div class="in-block" id="intimacy-reflection">
      <h3>Reflection</h3>
      <div class="sc-explain">
        <div><h4>Defining Compatibility</h4><p>${PROJECTS.intimacy.reflection}</p></div>
        <div><h4>Further Explorations</h4><p>Ideally, I would install the work in more <strong>public spaces</strong>, where people could encounter it by chance. Visitors could shape the experience by choosing what to rate and how the figures respond. I would use score gaps to vary nod depth, gaze duration and thread tension.</p></div>
      </div>
    </div>`);
  return system + closing;
}

function setupIntimacy(page) {
  setupResearchDiagrams(page);
  // Reuse the site's existing zoom dialog for the photographs, schematics and live screens.
  page.querySelectorAll('.case-figure img[alt]:not([alt=""]),.rs-photo img').forEach(img=>{
    if(img.closest('button,a')) return;
    img.tabIndex=0;
    img.dataset.inZoom='';
    img.setAttribute('role','button');
    img.setAttribute('aria-label','Enlarge image. '+img.alt);
    img.setAttribute('aria-haspopup','dialog');
    img.addEventListener('keydown',event=>{
      if(event.key==='Enter'||event.key===' '){event.preventDefault(); img.click();}
    });
    img.addEventListener('click',()=>{
      const label=img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt;
      showImages([{src:img.getAttribute('src'),alt:img.alt,label}],label,img);
    });
  });

  const trial=page.querySelector('#intimacy-trial');
  const sliders=[...trial.querySelectorAll('input[type=range]')];
  const roles=[...trial.querySelectorAll('[data-role]')];
  const presets=[...trial.querySelectorAll('[data-trial]')];
  const screens=[...trial.querySelectorAll('[data-screen]')];
  const outcomes=trial.querySelectorAll('[data-outcome]');
  const scores=trial.querySelectorAll('.sc-totals output');
  const verdict=trial.querySelector('.sc-verdict');
  let role=0, example=0;
  let frame=0;
  function refresh() {
    const pair=scaleDefaults.slice();
    pair[role]=sliders.map(s=>Number(s.value));
    const result=scaleEngine.evaluate(...pair);
    const profiles=[result.male,result.female];
    const current=profiles[role];
    sliders.forEach((input,i)=>{
      input.style.setProperty('--position',input.value+'%');
      input.nextElementSibling.innerHTML=`<b>${input.value}</b> × ${current.weights[i]}% = ${current.contributions[i]}`;
    });
    scores[0].textContent=current.total.toFixed(2);
    scores[1].textContent=profiles[1-role].total.toFixed(2);
    verdict.firstElementChild.textContent=result.matched ? result.pathName : 'Unmatched';
    verdict.lastElementChild.textContent=`ΔT = ${result.scoreGap}   ·   ΔS = ${result.socialGap}`;
    trial.querySelectorAll('.sc-checks li').forEach((row,i)=>{
      const status=result.checks[i].status;
      row.dataset.status=status;
      row.lastElementChild.textContent=({passed:'Applied',failed:'Not met','not-required':'Skipped'})[status];
    });
    // The physical record remains visible for both outcomes while the example changes.
    outcomes.forEach(view=>view.setAttribute('aria-current',String(view.dataset.outcome===(result.matched?'yes':'no'))));
    presets.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===example)));
    roles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===role)));
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      if(!trial.isConnected)return;
      screens.forEach(b=>{
        b.firstElementChild.innerHTML=scaleEngine.screen(result,b.dataset.screen,role?'female':'male');
      });
    });
  }
  function choose(i) {
    example=i;
    if(i!==null) sliders.forEach((s,n)=>s.value=scaleTrials[i][role+1][n]);
    refresh();
  }
  roles.forEach((b,i)=>b.addEventListener('click',()=>{role=i;choose(example)}));
  presets.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));
  sliders.forEach(s=>s.addEventListener('input',()=>choose(null)));
  screens.forEach(b=>b.addEventListener('click',()=>{
    const label=b.lastChild.textContent;
    showImages([{scaleScreen:b.firstElementChild.innerHTML,label}],label,b);
  }));
  refresh();
}
