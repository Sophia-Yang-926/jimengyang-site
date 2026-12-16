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
  const rules = [
    ['ΔT ≤ 10 <small>and</small> ΔS ≤ 30',
      'Two similar totals can conceal a large difference in education and career. I put a separate limit on that gap to reproduce the preference for a partner of <strong>similar socioeconomic standing</strong>.'],
    ['E<sub>A</sub> &gt; 85 <small>or</small> E<sub>B</sub> &gt; 85',
      'If the first test fails, either person’s <strong>wealth alone</strong> can override both limits. At 85 the exception is still closed. At 86 it overrides every other rating. I wanted one small movement of the slider to reveal how much power I had given money.'],
    ['ΔT ≤ 20, E<sub>A</sub> &gt; E<sub>B</sub>, P<sub>B</sub> &gt; P<sub>A</sub>, R<sub>B</sub> &gt; R<sub>A</sub>, P<sub>B</sub> ≥ 80, R<sub>B</sub> ≥ 65',
      'I double the permitted total gap when A brings more wealth and B scores higher on <strong>both appearance and compliance</strong>. I also set absolute minimums for B, so a small relative advantage alone cannot qualify. All six conditions must hold. The program tests each person in the role of A.']
  ];
  const inputs = [
    ['approach','Photo capture','A visitor steps into view. The camera frames a portrait.'],
    ['rate','Self-rating','Four sliders set independent ratings from 0 to 100.'],
    ['wait','Confirmation','The visitor holds the sliders steady. Both figures turn to the screen.']
  ];
  const screens = [['evaluation','Evaluation'],['check','Rule check'],['result','Result']];
  const system = chapter('intimacy-rules', `
    <div class="in-block sc-formula">
      <h3>Weighted Score</h3>
      <p>I chose <strong>income and assets (E)</strong>, <strong>education and career (S)</strong> and <strong>age and appearance (P)</strong> because they consistently emerged as criteria for partner selection across my survey, interviews and review of dating profiles. I added <strong>willingness to yield (R)</strong> to reflect how influencers like Aoye reinforce unequal gender roles by promoting female obedience.</p>
      <div class="sc-equation" aria-label="T equals the sum of the four ratings multiplied by their respective weights"><b>T</b> = ${scaleDimensions.map(([v])=>`<span>w<sub>${v}</sub>${v}</span>`).join(' + ')}</div>
      <table class="sc-weights" aria-label="Share of the total score assigned to each attribute">
        <thead><tr><th scope="col">Weights</th>${scaleDimensions.map(([v,label])=>`<th scope="col">w<sub>${v}</sub><small>${label}</small></th>`).join('')}</tr></thead>
        <tbody>${weights.map((row,i)=>`<tr><th scope="row">${i?'Women':'Men'}</th>${row.map(w=>`<td>${w===40?'<strong>40%</strong>':w+'%'}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <p>I assigned the weights to model a <strong>gender double standard</strong>. For men, a ten-point increase in wealth adds four points to the total. For women, the same increase adds only 2.5. A ten-point increase in appearance adds four points for women and two for men. I kept compliance at 15% for both because either partner can face pressure to yield.</p>
      <p class="sc-cite">Each rating ranges independently from 0 to 100. The weights sum to 1, keeping T between 0 and 100. I gave status more weight for men to reflect women’s stronger focus on education in online dating <a href="https://doi.org/10.1140/epjds/s13688-019-0192-x" target="_blank" rel="noopener noreferrer">(Su &amp; Hu, 2019)</a>.</p>
    </div>
    <div class="in-block sc-policies" id="sc-policies">
      <h3>Matching Rules</h3>
      <p>I translated three patterns I observed in contemporary Chinese matchmaking into a sequence of tests. <strong>The first rule a pair meets determines the outcome.</strong> If all three fail, the figures turn away.</p>
      <div class="sc-gaps"><span>ΔT = |T<sub>A</sub> − T<sub>B</sub>| <b>Weighted total gap</b></span><span>ΔS = |S<sub>A</sub> − S<sub>B</sub>| <b>Unweighted status gap</b></span></div>
      <ol class="sc-rules" role="list">
        ${rules.map(([math,description],i)=>`<li>
          <h4><b>0${i+1}</b> ${scaleTrials[i][0]}</h4>
          <div class="sc-rule">${math.split(', ').map(s=>`<span>${s}</span>`).join(', ')}</div>
          <p>${description}</p>
        </li>`).join('')}
      </ol>
    </div>
    <div class="in-block" id="sc-flow">
      <div class="eng-title"><h3>Interaction Flow</h3><a href="https://drive.google.com/drive/folders/1q24hobGx06v3uVa8GtmZomTZX3pZ9-rd" class="nm-follow" target="_blank" rel="noopener noreferrer">View all screens</a></div>
      <div class="sc-loop">
        <section>
          <h4>01 &nbsp; Participant Input</h4>
          <div class="sc-inputs">${inputs.map(([file,heading,copy])=>photo(file,copy,`<b>${heading}</b> ${copy}`)).join('')}</div>
        </section>
        <section>
          <h4>02 &nbsp; System Decision</h4>
          <div class="sc-screens">${screens.map(([key,title])=>`<button type="button" data-screen="${key}" aria-label="View ${title} screen"><span></span>${title}</button>`).join('')}</div>
          <p>The system compares the locked ratings with a <strong>preset profile</strong>. Each failed test leads to the next rule.</p>
          <ol class="sc-branch" role="list">
            ${rules.map((_,i)=>`<li><strong>${scaleTrials[i][0]}</strong><span>Yes</span>${i===2?'':'<small>↓ &nbsp; No</small>'}</li>`).join('')}
          </ol>
          <div class="sc-ends"><b>No to all three → Unmatched</b><b>Yes → Matched</b></div>
        </section>
        <section>
          <h4>03 &nbsp; Physical Response</h4>
          <div class="sc-outcomes">
            <div><b>Matched</b>${photo('matched','The two heads face each other and the hands meet.','Their eyes meet. The hands clasp, the platform descends and the spool pulls the red threads taut.')}</div>
            <div><b>Unmatched</b>${photo('unmatched','Two figures turn away from one another.','The figures turn away. The hands remain apart and the spool stays still.')}</div>
          </div>
        </section>
        <div class="sc-reset"><span><b>Next round</b> The program clears the portrait and ratings. The hands open and the heads face outwards again.</span></div>
      </div>
    </div>`);

  const voices = [
    ['Mo','Reading the gesture','Seeing the installation move felt more powerful than seeing ‘success’ on a screen.',
      'Mo raised one slider and watched the others. When none fell, he realised he could give himself high marks on all four. Submitting his ratings reminded him of handing in an assignment.',
      'He recognised the match as soon as the hands met and the thread tightened. What he could not tell was <strong>how much each rating had counted</strong>. The gesture made the verdict easier to read than the calculation behind it.'],
    ['Wu','What a rating leaves out','It felt like confirming a version of myself, then handing it over for the system to judge.',
      'Wu paused at the fourth slider. Being considerate and letting a partner make decisions meant different things to her. She had to give both a single number. Once the ratings locked, she felt anxious about the verdict.',
      'In person, she pays attention to <strong>how a conversation feels</strong>. None of the sliders captured that. After watching a program calculate the result, she found it hard to see the red thread as a sign of fate.']
  ];
  const closing = chapter('intimacy-final',`
    <div class="in-block" id="intimacy-trial">
      <h3>Try the Installation</h3>
      <p>Choose a role and rate yourself. The installation uses a fixed profile. Here you can draw a <strong>random fictional partner</strong> and keep your own ratings constant. The same three rules decide each round. Your inputs stay in this browser.</p>
      <div class="sc-lab">
        <div class="sc-panel">
          <div class="sc-pair">
            <div><h4>Your profile</h4>
              <div class="sc-roles" role="group" aria-label="Your scoring role"><button type="button" data-role="0" aria-pressed="true">Male</button><button type="button" data-role="1" aria-pressed="false">Female</button></div>
            </div>
            <div><h4 class="sc-partner"></h4><button type="button" class="sc-random">New candidate</button></div>
          </div>
          <div class="sc-sliders">${scaleDimensions.map(([v,label,meaning],i)=>`
            <div>
              <label for="sc-slider-${i}"><b>${v}</b> ${meaning}</label>
              <input type="range" id="sc-slider-${i}" min="0" max="100" step="1" value="${scaleDefaults[0][i]}">
              <input type="number" inputmode="numeric" aria-label="${label}, 0 to 100" min="0" max="100" step="1" value="${scaleDefaults[0][i]}">
              <span class="sc-other" aria-label="Partner’s ${label}"></span>
            </div>`).join('')}
          </div>
          <div class="sc-totals"><div>Your total <output></output></div><div>Partner’s total <output></output></div></div>
          <div class="sc-verdict" role="status" aria-atomic="true"><b></b><span></span></div>
          <ol class="sc-checks">${rules.map((_,i)=>`<li><span>${scaleTrials[i][0]}</span><b></b></li>`).join('')}</ol>
        </div>
        <div class="sc-film">
          <div class="sc-performance">
            <video muted playsinline preload="metadata" aria-label="Recorded motion of the installation"></video>
            <button type="button" class="sc-play">Play response</button>
          </div>
          <h4></h4><p></p><p class="sc-reason"></p>
        </div>
      </div>
      <div class="sc-examples" role="group" aria-label="Test a preset pair"><b>Try a preset pair</b>${scaleTrials.map(([label],i)=>`<button type="button" data-trial="${i}" aria-pressed="false">${label}</button>`).join('')}</div>
    </div>
    <div class="in-block sc-gallery">
      <div>${photo('installation','The complete installation with the two figures turned away.','Unmatched result with hands apart')}</div>
      <div>${photo('profile','Mo enters his ratings at the installation.')}${photo('read','Mo steps back to read the result.','Entering a profile and reading the result')}</div>
      <div>${photo('thread-eye','Red threads emerge from the eyes of a printed head.')}${photo('guide-ring','Thread passes through the guide ring below the hands.','Thread path from eye to guide ring')}</div>
    </div>
    <div class="in-block"><h3>Participant Responses</h3>
      <div class="sc-voices">${voices.map(([name,title,quote,story,after])=>`<article>
        ${photo(name.toLowerCase(),'',name)}
        <div><h4>${title}</h4><blockquote>“${quote}”</blockquote><p>${story}</p><p>${after}</p></div>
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
      const caption=img.closest('figure')?.querySelector('figcaption');
      const label=caption?.innerText || img.alt;
      const item={src:img.getAttribute('src'),alt:img.alt,label};
      const sheet=img.closest('.rs-events .rs-sheet, .rs-tool .rs-sheet');
      if (sheet) {
        // Reuse the registered ink in the zoomable view. Downloads still use the source photo.
        const ink=sheet.querySelector('.rs-ink');
        const bounds=sheet.getBoundingClientRect();
        const inset=(img.getBoundingClientRect().top-bounds.top)/bounds.height;
        item.label=caption?.querySelector('b')?.textContent || label;
        item.scaleScreen=`<span class="rs-enlarged" style="--ratio:${bounds.width/bounds.height};--top:${inset*100}%;--notes:url('${esc(ink.getAttribute('src'))}')"><img src="${esc(item.src)}" alt="${esc(item.alt)}"></span>`;
      }
      showImages([item],label,img);
    });
  });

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

  const reader=page.querySelector('.eng-reader');
  const select=reader.querySelector('select');
  const sourcePane=reader.querySelector('pre');
  let files;
  function showFile(name,start=1,end=0) {
    select.value=name;
    const lines=files[name].split('\n').map((text,i)=>{
      const line=document.createElement('span');
      line.dataset.line=i+1;
      line.textContent=text+'\n';
      if(i+1>=start && i+1<=end)line.className='eng-selected';
      return line;
    });
    sourcePane.replaceChildren(...lines);
    sourcePane.scrollLeft=0;
    sourcePane.scrollTop=Math.max(0,lines[start-1].offsetTop-sourcePane.clientHeight*.27);
  }
  reader.querySelector('button').addEventListener('click',()=>reader.close());
  select.addEventListener('change',()=>showFile(select.value));
  page.querySelectorAll('[data-open-file]').forEach(b=>b.addEventListener('click',async()=>{
    reader.showModal();
    sourcePane.textContent='Loading source…';
    try{
      if(!files){
        const res=await fetch('assets/p1-engineering/source-v4.json');
        if(!res.ok)throw new Error('File unavailable');
        files=await res.json();
        select.replaceChildren(...Object.keys(files).map(name=>new Option(name,name)));
      }
      if(reader.open)showFile(b.dataset.openFile,Number(b.dataset.start)||1,Number(b.dataset.end)||0);
    }catch{sourcePane.textContent='Could not load the files. The complete code is also available as a PDF or ZIP.';}
  }));

  // The flow always depicts the physical installation with its own fixed candidate.
  const sample=scaleEngine.evaluate(...scaleDefaults);
  page.querySelectorAll('[data-screen]').forEach(b=>{
    b.firstElementChild.innerHTML=scaleEngine.screen(sample,b.dataset.screen,'male');
    b.addEventListener('click',()=>{
      const label=b.lastChild.textContent;
      showImages([{scaleScreen:b.firstElementChild.innerHTML,label}],label,b);
    });
  });

  const trial=page.querySelector('#intimacy-trial');
  const one=q=>trial.querySelector(q);
  const all=q=>[...trial.querySelectorAll(q)];
  const sliders=all('input[type=range]'), numbers=all('input[type=number]');
  const roles=all('[data-role]'), presets=all('[data-trial]');
  const video=one('video'), play=one('.sc-play');
  const verdict=one('.sc-verdict');
  const scores=all('output');
  const types=['High income','High status','High appearance rating','High compliance'];
  let role=0, partner, example=null, type=-1, clip;

  function drawPartner(){
    const pick=(low,length)=>low+Math.floor(Math.random()*length);
    type=type<0?pick(0,4):(type+pick(1,3))%4;
    partner=scaleDimensions.map((_,i)=>i===type?pick(80,21):pick(20,56));
    example=null;
  }
  function setFilm(matched) {
    if(clip===matched)return;
    clip=matched;
    video.pause();
    video.controls=false;
    play.hidden=false;
    video.poster='assets/'+(matched?'p1-hands-polished.webp':'p1-narrative/turned-out.webp');
    video.src='assets/p1-narrative/'+(matched?'console-response':'heads-outward')+'.mp4';
    video.load();
    const label=matched?'Matched':'Unmatched';
    play.textContent='Play recorded response';
    one('.sc-film h4').textContent=label;
    one('.sc-film p').textContent=matched
      ?'The figures face each other and clasp hands. In the final phase the platform descends and the spool tightens the threads.'
      :'The heads turn away from each other. The hands stay apart. The program skips the lift and spool phase.';
    video.setAttribute('aria-label',label+' response, recorded excerpt from the installation');
  }
  play.addEventListener('click',()=>{
    const active=clip;
    video.controls=true;
    play.hidden=true;
    video.play().catch(()=>{
      if(active===clip){play.hidden=false;play.textContent='Retry playback';}
    });
  });
  function refresh(){
    const row=sliders.map(s=>Number(s.value));
    const result=role?scaleEngine.evaluate(partner,row):scaleEngine.evaluate(row,partner);
    const profiles=[result.male,result.female];
    one('.sc-partner').textContent=(role?'Male':'Female')+', '+(type>=0?types[type].toLowerCase():'fixed profile');
    all('.sc-other').forEach((cell,i)=>{cell.textContent=partner[i];cell.style.setProperty('--rating',partner[i]+'%');});
    scores[0].textContent=profiles[role].total.toFixed(2);
    scores[1].textContent=profiles[1-role].total.toFixed(2);
    verdict.firstElementChild.textContent=result.matched ? result.pathName : 'Unmatched';
    verdict.lastElementChild.textContent=`ΔT = ${result.scoreGap.toFixed(2)}     ΔS = ${result.socialGap}`;
    all('.sc-checks li').forEach((li,i)=>{
      const status=result.checks[i].status;
      li.dataset.status=status;
      li.lastElementChild.textContent=({passed:'Applied',failed:'Not met','not-required':'Skipped'})[status];
    });
    presets.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===example)));
    roles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===role)));
    setFilm(result.matched);
    const [myE]=row;
    const name=result.economicRole===(role?'female':'male')?'You bring':'Your partner brings';
    const reasons={
      standard:'Both gaps are within the limits, so the first rule settles this round.',
      economic:(myE>85 && partner[0]>85?'Both wealth ratings exceed 85':myE>85?'Your wealth rating exceeds 85':'Your partner’s wealth rating exceeds 85')+'. This overrides both gaps.',
      exchange:name+' the higher wealth rating. The other profile meets both minimums for appearance and compliance, and the total gap is at most 20.',
      unmet:'The '+(result.scoreGap>10?'total gap exceeds 10':'status gap exceeds 30')+'. Neither wealth rating exceeds 85. '+(result.scoreGap>20?'The total gap also exceeds 20.':'Neither profile meets all the conditions for an exchange.')
    };
    one('.sc-reason').textContent=reasons[result.path];
  }
  function useExample(i){
    type=-1;
    example=i;
    partner=scaleDefaults[1-role];
    sliders.forEach((s,n)=>numbers[n].value=s.value=scaleTrials[i][role+1][n]);
    refresh();
  }
  roles.forEach((b,i)=>b.addEventListener('click',()=>{
    if(i===role)return;
    role=i;
    if(type<0)partner=scaleDefaults[1-role];
    if(example!==null)useExample(example);
    else refresh();
  }));
  one('.sc-random').addEventListener('click',()=>{drawPartner();refresh();});
  presets.forEach((b,i)=>b.addEventListener('click',()=>useExample(i)));
  sliders.forEach((s,i)=>{
    const field=numbers[i];
    s.addEventListener('input',()=>{field.value=s.value;example=null;refresh();});
    field.addEventListener('input',()=>{
      if(field.value==='')return;
      const value=Math.min(100,Math.max(0,Math.round(field.valueAsNumber)));
      if(value!==field.valueAsNumber)field.value=value;
      s.value=value;example=null;refresh();
    });
    field.addEventListener('blur',()=>{field.value=s.value;});
  });
  drawPartner();
  refresh();
}
