// Keep the one-point experiment independent of the live role comparison.
const scaleTraceProfile = [85,20,47,52];
const scaleOpening = [80,50,20,35];
// The introduction, code walkthrough and live comparison share the same footage.
function scaleGestureFile(participant,matched,extension) {
  const take=participant+'-'+(matched?'match':'apart');
  const version=take==='male-match' ? '?v='+({mp4:'01ee08058e2f',webp:'2cc5d2bcc224'})[extension] : '';
  return 'p1-narrative/trial-'+take+'.'+extension+version;
}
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
// Aggregated post-installation ratings only, in score order 1–5.
// The earlier partner-preference survey is a different study.
const scaleExitRatings = {
  hesitation: [0, 2, 1, 4, 3],
  consideration: [4, 3, 2, 1, 0],
  expectations: [0, 1, 1, 5, 3],
  fairness: [3, 3, 2, 2, 0]
};

function scaleExitSection(ratings) {
  const groups = [
    ['The fourth slider', [
      ['hesitation', 'I <strong>hesitated</strong> before rating my willingness to yield.'],
      ['consideration', 'To me, <strong>being considerate</strong> means letting my partner make the decision.']
    ]],
    ['Gender and scoring', [
      ['expectations', 'I recognize the pressure on <strong>men to earn more</strong> and on <strong>women to look attractive</strong>.'],
      ['fairness', 'It felt <strong>fair</strong> to score the same profile differently depending on <strong>gender</strong>.']
    ]]
  ];
  const levels = ['Strongly disagree','Disagree','Neutral','Agree','Strongly agree'];
  const complete = row => Array.isArray(row) && row.length === levels.length &&
    Array.from(row).every(n => Number.isInteger(n) && n >= 0) &&
    row.reduce((total,n) => total + n, 0) === 10;
  const hasCounts = ratings && groups.every(([,items]) => items.every(([key]) => complete(ratings[key])));
  if (!hasCounts) {
    let number = 0;
    return `<section class="sc-exit sc-prompts" id="intimacy-statements" aria-labelledby="sc-prompts-title">
      <h3 id="sc-prompts-title">Which statements do you agree with?</h3>
      ${groups.map(([title,items]) => `<div class="sc-prompt-pair">
        <h4>${title}</h4>
        <div>${items.map(([,statement]) => `<p><span aria-hidden="true">${String(++number).padStart(2, '0')}</span>${statement}</p>`).join('')}</div>
      </div>`).join('')}
    </section>`;
  }

  function plot([key, statement]) {
    const row = ratings[key];
    const summary = row.map((n,i) => `${levels[i]} ${n}`).join(', ');
    return `<div class="sc-exit-row">
      <p>${statement}</p>
      <div class="sc-exit-plot" role="img" aria-label="${summary}">
        ${row.map(n => `<span aria-hidden="true"><b>${n || ''}</b>${'<i></i>'.repeat(n)}</span>`).join('')}
      </div>
    </div>`;
  }
  const axis = levels.map((label,i) => `<span><b>${i+1}</b>${label}</span>`).join('');
  return `<div class="sc-exit" id="intimacy-statements">
    <p>In a follow-up survey, <strong>all 10 participants</strong> rated four statements about what it means to yield and how the installation scores men and women. Each dot shows one person’s response on a <strong>five-point scale</strong>.</p>
    ${groups.map(([title,items]) => `<div class="sc-exit-group">
      <div class="sc-exit-head"><h4>${title}</h4><div class="sc-exit-scale" aria-hidden="true">${axis}</div></div>
      ${items.map(plot).join('')}
    </div>`).join('')}
  </div>`;
}

function intimacySystems(chapter) {
  const film = name => `<video data-clip="${name}" muted playsinline preload="none" aria-hidden="true" tabindex="-1" disablepictureinpicture></video>`;
  function photo(name, alt, caption = '') {
    const ext = ['mo','wu'].includes(name) ? 'png' : ['matched','unmatched'].includes(name) ? 'webp' : 'jpg';
    const src = `assets/p1-final-system/${name}.${ext}`;
    const still = `<img src="${src}"${sizeFor(src)} alt="${alt}" loading="lazy" decoding="async">`;
    const media = ext==='webp' ? `<span class="sc-shot">${still}${film(name)}</span>` : still;
    return `<figure class="case-figure">${media}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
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
    ['portrait-capture',960,'Photo capture','A webcam frames the visitor’s portrait on the monitor.', 'The camera takes a <strong>portrait</strong>.'],
    ['slider-input',1280,'Self-rating','A visitor sets a rating on the third of four sliders.', 'Visitors rate four traits from <strong>0 to 100</strong>.'],
    ['confirm-wide',1440,'Confirmation','A visitor moves the confirmation lever beside all four sliders on the console.', 'Pulling the <strong>lever</strong> locks in the ratings.']
  ];
  const screens = [['evaluation','Evaluation'],['check','Rule check'],['result','Result']];
  const sample=scaleEngine.evaluate(...scaleDefaults);
  const system = chapter('intimacy-rules', `
    <div class="in-block sc-formula">
      <h3>Weighted Score</h3>
      <p>Income, education and appearance came up repeatedly in my <strong>survey</strong>, <strong>interviews</strong> and the dating profiles I reviewed. I chose the weights to make a <strong>double standard</strong> visible. In my model, a man gains the most points for wealth and a woman for appearance.</p>
      <p>The first three sliders cover income and assets <strong>(E)</strong>, education and career <strong>(S)</strong>, and age and appearance <strong>(P)</strong>. Aoye’s praise of obedience in women prompted a fourth question. How willing are you to <strong>yield (R)</strong>?</p>
      <div class="sc-equation" aria-label="T equals the sum of the four ratings multiplied by their respective weights"><b>T</b> = ${scaleDimensions.map(([v])=>`<span>w<sub>${v}</sub>${v}</span>`).join(' + ')}</div>
      <table class="sc-weights" aria-label="Share of the total score assigned to each attribute">
        <thead><tr><th scope="col">Weights</th>${scaleDimensions.map(([v,label])=>`<th scope="col">w<sub>${v}</sub><small>${label}</small></th>`).join('')}</tr></thead>
        <tbody>${weights.map((row,i)=>`<tr><th scope="row">${i?'Women':'Men'}</th>${row.map(w=>`<td>${w===40?'<strong>40%</strong>':w+'%'}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <p>Ten more points in <strong>wealth</strong> add four to a man’s total and 2.5 to a woman’s. Ten more in <strong>appearance</strong> add two for men and four for women. I kept <strong>willingness to yield at 15%</strong> for both because either partner can feel pressure to give in.</p>
      <p class="sc-cite">Each rating ranges independently from 0 to 100. The <strong>weights sum to 1</strong>, keeping T between 0 and 100. I gave status more weight for men to reflect women’s stronger focus on education in online dating <a href="https://doi.org/10.1140/epjds/s13688-019-0192-x" target="_blank" rel="noopener noreferrer">(Su &amp; Hu, 2019)</a>.</p>
    </div>
    <div class="in-block sc-policies" id="sc-policies">
      <h3>Matching Rules</h3>
      <p>I based these rules on the <strong>three patterns I encountered most often</strong> in my research on matchmaking in China today. I chose the numerical cutoffs. The algorithm stops at the <strong>first rule the pair satisfies</strong>. If none applies, the figures turn away.</p>
      <div class="sc-gaps"><span>ΔT = |T<sub>A</sub> − T<sub>B</sub>| <b>Weighted total gap</b></span><span>ΔS = |S<sub>A</sub> − S<sub>B</sub>| <b>Unweighted status gap</b></span></div>
      <ol class="sc-rules" role="list">
        ${rules.map(([math,description],i)=>`<li>
          <h4><b>0${i+1}</b> ${scaleTrials[i][0]}</h4>
          <div class="sc-rule">${math.split(', ').map(s=>`<span>${s}</span>`).join(', ')}</div>
          <p>${description}</p>
        </li>`).join('')}
      </ol>
    </div>
    ${engineeringSequence()}
    <div class="in-block" id="sc-flow">
      <div class="eng-title">
        <h3>Interaction Flow</h3>
        <div><p>Select a rule or outcome to trace the matching process</p>
          <button type="button" class="sc-play">Play flow</button>
        </div>
      </div>
      <div class="sc-loop">
        <svg class="sc-wires" aria-hidden="true"></svg>
        <section class="sc-input">
          <h4><span>01</span> Participant Input</h4>
          <div class="sc-inputs">${inputs.map(([file,w,heading,alt,copy],i)=>`<figure>
            <button type="button" class="sc-shots" aria-label="Play from ${heading}">
              ${file==='confirm-wide'?'<img src="assets/p1-narrative/confirm-full.webp" width="900" height="1600" loading="lazy" alt="The visitor reaches for the lever beneath the two heads and the portrait screen.">':''}
              <span class="sc-shot"><img src="assets/${file==='confirm-wide'?'p1-narrative':'p1-final-system'}/${file}.webp" width="${w}" height="${w*9/16}" loading="lazy" alt="${alt}">
                ${film(['camera','rating','lever'][i])}</span>
            </button>
            <figcaption><b>${heading}</b>${copy}</figcaption>
          </figure>`).join('')}</div>
        </section>
        <section class="sc-logic">
          <h4><span>02</span> Matching Logic</h4>
          <div class="sc-interface"><b>Interface</b><a href="https://drive.google.com/drive/folders/1q24hobGx06v3uVa8GtmZomTZX3pZ9-rd" class="nm-follow" target="_blank" rel="noopener noreferrer">View all screens</a></div>
          <div class="sc-screens">${screens.map(([key,title])=>key==='result' ? `<button type="button" data-screen="result" aria-label="Switch result to unmatched">
            ${scaleEngine.screen(sample,key,'female')}
            <span>Switch result</span>
          </button>` : `<figure data-screen="${key}">
            ${scaleEngine.screen(sample,key,'female')}
            <figcaption>${title}</figcaption>
          </figure>`).join('')}</div>
          <p class="sc-decision" role="status" aria-atomic="true">The system tests the visitor against a <strong>preset profile</strong>. It stops at the <strong>first match</strong>.</p>
          <ol class="sc-branch" aria-label="Trace an example for each matching rule">
            ${rules.map((_,i)=>`<li>
              <button type="button" data-route="${i}" aria-pressed="false">${scaleTrials[i][0]}</button>
              <span>Yes</span><small>No</small>
            </li>`).join('')}
          </ol>
        </section>
        <section class="sc-physical">
          <h4><span>03</span> Physical Response</h4>
          <div class="sc-outcomes">
            <div><button type="button" data-route="0" aria-pressed="false">Matched</button>${photo('matched','The two heads face each other and the hands meet.','The figures <strong>meet each other’s gaze</strong>. Their hands clasp as the platform lowers and the threads tighten.')}</div>
            <div><button type="button" data-route="3" aria-pressed="false">Unmatched</button>${photo('unmatched','The figures turn away and the hands remain apart.','The figures <strong>turn away</strong>. Their hands stay apart and the spool stays still.')}</div>
          </div>
        </section>
        <button class="sc-reset" type="button"><b>Next round</b><span>The portrait and ratings clear. The hands open and the heads turn outwards.</span></button>
      </div>
    </div>`);

  const voices = [
    ['Mo','PhD student in technology','Reading the gesture','Seeing the installation move felt more powerful than seeing ‘success’ on a screen.',
      'Mo noticed he could raise one slider <strong>without lowering another</strong>. Pulling the lever felt like handing in an assignment. All he could do then was wait.',
      'When the hands met and the red thread tightened, he knew he had a match. “I couldn’t quite tell <strong>which rating mattered most</strong> to the system.”'],
    ['Wu','Office worker','Pausing at the fourth slider','To me, being considerate and letting someone else decide are two different things.',
      'Wu found the first three ratings straightforward. She paused at <strong>“willingness to yield.”</strong> Pulling the lever made her anxious. “It felt like confirming a <strong>version of myself</strong>, then handing it over for the system to judge.”',
      'She would normally pay attention to <strong>how a conversation feels</strong>. There was nowhere to enter that. The red thread reminded her of fate, but she had just watched the system calculate it.']
  ];
  const closing = chapter('intimacy-final',`
    <div class="in-block" id="intimacy-trial">
      <div class="sc-invite">
        <h3>Would We Match?</h3>
        <div class="sc-progress"><span data-count-paths></span><button type="button" class="sc-restart">Start over</button></div>
      </div>
      <p>Choose an example or <strong>drag the sliders</strong> to rate yourself. Switch between <strong>Male</strong> and <strong>Female</strong> to compare the same ratings.</p>
      <div class="sc-examples" role="group" aria-label="Load a pair of example profiles">
        ${scaleTrials.map(([label],i)=>`<button type="button" data-trial="${i}" aria-pressed="false">
          <span aria-hidden="true">0${i+1}</span>${label}
        </button>`).join('')}
      </div>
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
            <video muted playsinline preload="none" poster="assets/${scaleGestureFile('male',true,'webp')}" controlslist="nodownload" aria-label="The installation responds"></video>
          </div>
          <div class="sc-verdict" role="status" aria-atomic="true"><b></b><span></span></div>
          <p class="sc-reason"></p>
        </div>
      </div>
      <div class="sc-compare">
        <div>
          <h4 id="sc-compare-title">Same ratings, different weights</h4>
          <p id="sc-compare-detail">I gave wealth the most weight for men and appearance the most for women. The two rows show what that choice does to this pair.</p>
        </div>
        <table aria-labelledby="sc-compare-title" aria-describedby="sc-compare-detail">
          <thead><tr><th scope="col">Your model</th><th scope="col">You</th><th scope="col">Partner</th><th scope="col">Gap</th><th scope="col">Outcome</th></tr></thead>
          <tbody>${['Male','Female'].map((label,i)=>`
            <tr>
              <th scope="row">${label} <small>${scaleEngine.weights[i][i?2:0]}% ${i?'appearance':'wealth'}</small></th>
              <td></td><td></td><td></td><td><b></b> <span></span></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="sc-caption">The physical installation uses a preset partner. This web version also lets you try other profiles. Ratings stay in your browser. The videos show recorded gestures. I reconstructed one on-screen profile in each unmatched clip.</p>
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
      <p>I tested the installation with <strong>10 participants</strong>. In their answers to four open-ended questions, <strong>Mo and Wu</strong> described how they chose their ratings and what the movement of the hands meant to them.</p>
      <div class="sc-voices">${voices.map(([name,role,title,quote,story,after])=>`<article>
        ${photo(name.toLowerCase(),name+' reflecting on the installation.',`${name}<small>${role}</small>`)}
        <div><h4>${title}</h4><blockquote>“${quote}”</blockquote><p>${story}</p><p>${after}</p></div>
      </article>`).join('')}</div>
      ${scaleExitSection(scaleExitRatings)}
    </div>`);
  const reflection = chapter('intimacy-reflection', `
    <div class="in-block sc-after">
      <figure class="case-figure">
        <img src="assets/p1-narrative/score-and-gesture.jpg" width="1672" height="941" alt="Red threads tighten around clasped fingers as the screen displays MATCHED." loading="lazy">
      </figure>
      <div>
        <h3>Who Defines a Match?</h3>
        <p>I showed visitors how I calculated their scores so they could <strong>question my rules</strong>. Wu made me see the limits of that invitation. She could adjust all four sliders and still have no way to tell the system <strong>how a conversation felt</strong>. I had already decided which parts of her experience counted.</p>
        <p>When the red thread tightened, I wanted people to notice that <strong>neither hand had chosen</strong> to reach for the other. One participant saw <strong>a bond forming</strong>. The same pull that felt restrictive to me suggested closeness to someone else.</p>
      </div>
    </div>
    <blockquote class="sc-question">Visitors could decide <em>what the gesture meant</em>. I still held the power to decide <em>what counted as a match</em>.</blockquote>
    <div class="in-block sc-future">
      <h3>Further Explorations</h3>
      <div class="sc-proposals">
        <section>
          <h4>How expectations take shape</h4>
          <p>Matchmaking livestreams taught Emma to judge potential partners by their income before she had even started dating. I want to reach young adults while those expectations are still forming. In <strong>public spaces</strong> like a university library lobby in China, students could encounter the work by chance and question how someone else’s preferences become a measure of <strong>their own worth</strong>.</p>
        </section>
        <section>
          <h4>When a score feels personal</h4>
          <p>I’d use the <strong>gap between scores</strong> to vary the depth of a nod, the length of a gaze and the tension in the red thread. Two matches could look very different. Would a fleeting glance feel like <strong>personal rejection</strong> even when the screen says “Matched”? I’d ask visitors how their reading changes once they see the rule behind the gesture.</p>
        </section>
        <section>
          <h4>Who controls the encounter?</h4>
          <p>I’d invite two visitors to decide <strong>what counts toward a match</strong> and <strong>which gestures they control</strong>. They might let the algorithm turn the figures toward each other, then each guide one hand. Even with a match on the screen, the hands would meet only if both visitors reached out. Where should a recommendation end and a mutual decision begin?</p>
        </section>
      </div>
    </div>`);
  return system + closing + reflection;
}

// Use the edges of the rendered photographs and rule buttons as anchors.
// The same circuit stacks vertically when the three stages no longer fit.
function setupInteractionFlow(block) {
  const loop = block.querySelector('.sc-loop');
  const wires = loop.querySelector('.sc-wires');
  const all = s => [...loop.querySelectorAll(s)];
  const shots = all('.sc-shots'), rules = all('.sc-branch button');
  const outcomes = all('.sc-outcomes button'), stages = all('h4');
  const decision = loop.querySelector('.sc-decision'), reset = loop.querySelector('.sc-reset');
  const screens = all('[data-screen]');
  const intro = decision.innerHTML;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let selection = null;
  let resetTimer, lastLayout;
  const play = block.querySelector('.sc-play');
  const clips = all('video[data-clip]');
  let cursor, wireMap;
  const arrow = '<g class="sc-cursor" visibility="hidden"><path d="M-6 -4.5 0 0 -6 4.5"/></g>';

  function connect(animate = false) {
    if (!loop.isConnected) return;
    const origin = loop.getBoundingClientRect();
    if (!origin.width) return;
    const box = node => {
      const r = node.getBoundingClientRect();
      const l=r.left-origin.left, t=r.top-origin.top;
      return {l,t,r:l+r.width,b:t+r.height,x:l+r.width/2,y:t+r.height/2};
    };
    const [start,feed,lever]=shots.map(box), checks=rules.map(box);
    const [matched,apart]=all('.sc-outcomes img').map(box);
    const [first,logic,response]=stages.map(box);
    const top=box(screens[0]), bottom=box(reset), last=checks[2];
    const stacked=logic.t>first.b, row=feed.l>start.r;
    const x0=stacked?4:3, size=5;
    const parts=[];
    function wire(key, points, dashed=false, tip=true, dot=false) {
      const [x,y]=points.at(-1), [a,b]=points.at(-2);
      const angle=Math.atan2(y-b,x-a)*180/Math.PI;
      const d='M'+points.join(' L');
      parts.push(`<g data-step="${key}" class="${dashed?'sc-dashed':''}">
        <path class="sc-wire" d="${d}"/>
        ${tip?`<path transform="translate(${x} ${y}) rotate(${angle})" d="M-${size} -${size} 0 0 -${size} ${size}"/>`:''}
        ${dot?`<circle cx="${x}" cy="${y}" r="2.45"/>`:''}
      </g>`);
    }
    [start,feed].forEach((from,i)=>{
      const to=[feed,lever][i];
      wire('input'+i,row?[[from.r+2,from.y],[to.l-4,from.y]]:[[from.x,from.b+2],[from.x,to.t-4]]);
    });
    if(stacked){
      const turn=logic.t-(logic.t-box(shots[2].parentElement).b)/2;
      const stem=row?box(shots[2].parentElement):lever;
      wire('submit',[[stem.x,stem.b+2],[stem.x,turn],[origin.width/2,turn],[origin.width/2,logic.t-3]]);
    }else{
      const turn=bottom.t-14, lane=(top.l+box(shots[2].parentElement).r)/2;
      wire('submit',[[lever.x,lever.b+2],[lever.x,turn],[lane,turn],[lane,top.y],[top.l-4,top.y]]);
    }
    wire('test',[[checks[0].x,box(decision).b+3],[checks[0].x,checks[0].t-4]]);
    // All positive branches join one rail. Only a failed check advances to the next rule.
    const rail=stacked?top.l+2:box(screens[2]).r;
    checks.forEach((c,i)=>{
      wire('yes'+i,[[stacked?c.l:c.r,c.y],[rail,c.y]],false,false,true);
      if(i<2){
        wire('no'+i,[[c.x,c.b],[c.x,checks[i+1].t-4]],true);
        wire('rail'+i,stacked?[[rail,c.y],[rail,checks[i+1].y]]:[[rail,checks[i+1].y],[rail,c.y]],false,false);
      }
    });
    if(stacked){
      const y=response.t-9;
      const [left,right]=outcomes.map(box);
      wire('match',[[rail,last.y],[rail,y-4],[matched.x,y-4],[matched.x,response.t-3]]);
      wire('miss',[[last.x,last.b],[last.x,y-4],[apart.x,y-4],[apart.x,response.t-3]],true);
      wire('match',[[matched.x,response.b],[matched.x,left.t-5]]);
      wire('miss',[[apart.x,response.b],[apart.x,right.t-5]],true);
    }else{
      const fork=box(loop.querySelector('.sc-physical')).b+21;
      const gap=(matched.r+apart.l)/2;
      const hit=matched.t+(matched.b-matched.t)*.3, miss=apart.t+(apart.b-apart.t)*.49;
      wire('match',[[rail,checks[0].y],[rail,hit],[matched.l-4,hit]]);
      const out=last.l+(last.r-last.l)*.878;
      wire('miss',[[out,last.b],[out,fork],[gap,fork],[gap,miss],[apart.l-4,miss]],true);
    }
    const edge=box(loop.querySelector('.sc-physical')).b;
    const join=bottom.t-13;
    const from=edge+(stacked?4:27);
    wire('together',[[matched.x,from],[matched.x,join],[bottom.x,join]],true,false);
    wire('apart',[[apart.x,from],[apart.x,join],[bottom.x,join]],true,false);
    wire('reset',[[bottom.x,join],[bottom.x,bottom.t-3]],true);
    wire('return',[[bottom.l,bottom.y],[x0,bottom.y],[x0,start.y],[start.l-4,start.y]],true);
    const diagram=parts.join('');
    // The same geometry can carry a different route after autoplay or replay.
    const layout = (selection?.path || selection || '') + diagram;
    if (!animate && layout===lastLayout) return;
    lastLayout=layout;
    wires.innerHTML=diagram+arrow;
    cursor=wires.lastElementChild;
    wireMap=new Map();
    for (const line of wires.querySelectorAll('.sc-wire')) {
      const key=line.parentNode.dataset.step;
      if (!wireMap.has(key)) wireMap.set(key,[]);
      wireMap.get(key).push({line,length:line.getTotalLength()});
    }
    if (!selection) return;
    const trace=[];
    if (selection==='return') trace.push('return');
    else {
      trace.push('input0','input1','submit','test');
      const passed=selection.checks.findIndex(c=>c.status==='passed');
      for(let n=0;n<2 && (passed<0 || n<passed);n++)trace.push('no'+n);
      if(passed<0) trace.push('miss','apart');
      else {
        trace.push('yes'+passed);
        if(stacked) for(let n=passed;n<2;n++) trace.push('rail'+n);
        else for(let n=passed-1;n>=0;n--) trace.push('rail'+n);
        trace.push('match','together');
      }
      trace.push('reset');
    }
    let delay=0;
    // Follow the decision in order, including the upward return on the wide layout.
    [...wires.querySelectorAll('g[data-step]')].sort((a,b)=>trace.indexOf(a.dataset.step)-trace.indexOf(b.dataset.step)).forEach(g=>{
      const used=trace.includes(g.dataset.step);
      g.classList.add(used?'sc-used':'sc-unused');
      if (!used || !animate || reduce.matches) return;
      const line=g.querySelector('.sc-wire');
      const length=line.getTotalLength(), duration=Math.min(350,Math.max(80,length*.57));
      line.animate([{strokeDasharray:length,strokeDashoffset:length},{strokeDasharray:length,strokeDashoffset:0}],
        {duration,delay,fill:'backwards',easing:'ease-out'});
      delay+=duration*.6;
    });
  }

  const swap = loop.querySelector('[data-screen="result"]');
  const defaultMatch = scaleEngine.evaluate(...scaleDefaults);
  let shown = defaultMatch, lastMatch = defaultMatch;
  function showScreens(example) {
    shown=example;
    if(example.matched) lastMatch=example;
    swap.setAttribute('aria-label',example.matched ? 'Switch result to unmatched' : 'Switch result to matched');
    screens.forEach(f=>f.querySelector('svg').outerHTML=scaleEngine.screen(example,f.dataset.screen,'female'));
  }
  function display(result, animate=false) {
    clearTimeout(resetTimer);
    selection=result;
    rules.forEach((button,k)=>{
      const status=result?.checks[k].status;
      button.setAttribute('aria-pressed',String(status==='passed'));
      button.parentElement.classList.toggle('checked',status==='failed');
      button.parentElement.classList.toggle('passed',status==='passed');
    });
    outcomes.forEach((button,k)=>button.setAttribute('aria-pressed',String(result?.matched===(k===0))));
    const details={
      standard:'The gaps in <strong>total score</strong> and <strong>status</strong> fall within the limits. The hands meet.',
      economic:'A <strong>wealth rating above 85</strong> overrides both gaps. The hands meet.',
      exchange:'The system trades <strong>wealth</strong> for <strong>appearance and compliance</strong>. The hands meet.',
      unmet:'The pair fails <strong>all three checks</strong>. The heads turn away and the hands stay apart.'
    };
    decision.innerHTML=result ? details[result.path] : intro;
    showScreens(result || defaultMatch);
    connect(animate);
  }

  // The arrow uses the actual SVG segments, including any bends added by
  // the stacked layout. Recompute only the geometry on a resize.
  function follow(keys, fraction) {
    if(!cursor || !keys.length) return;
    const segments=keys.flatMap(k=>wireMap.get(k)||[]);
    let distance=fraction*segments.reduce((sum,s)=>sum+s.length,0);
    for(const {line,length} of segments) {
      if(distance>length){distance-=length;continue;}
      const point=line.getPointAtLength(distance);
      const before=line.getPointAtLength(Math.max(0,distance-1));
      const angle=Math.atan2(point.y-before.y,point.x-before.x)*180/Math.PI;
      cursor.setAttribute('visibility',distance>1?'visible':'hidden');
      cursor.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${angle})`);
      break;
    }
  }

  let queue=[], step=null, frame=0, elapsed=0, previous=0;
  let paused=false, started=false;
  const visible=new Set();
  const wealthPair = e => scaleEngine.evaluate([e,...scaleTraceProfile.slice(1)],scaleDefaults[1]);
  const observed = target => target.matches('.sc-outcomes button')
    ? target.parentElement.querySelector('.sc-shot') : target;
  const stack = () => stages[1].getBoundingClientRect().top>stages[0].getBoundingClientRect().bottom;
  function label(){
    play.textContent=!started?'Play flow':!step?'Replay flow':paused?'Resume flow':'Pause flow';
  }
  function finishStep(){
    if(!step) return;
    step.target.classList.remove('sc-playing');
    if(step.target.matches('.sc-shots')) step.target.setAttribute('aria-label','Play from '+step.target.nextElementSibling.querySelector('b').textContent);
    if(step.video) {
      step.video.pause();
      step.video.classList.remove('sc-show');
    }
    if(cursor)cursor.setAttribute('visibility','hidden');
    step=null;
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    finishStep();
    queue=[];
    paused=false;
    loop.classList.remove('sc-running','sc-paused');
    label();
  }
  function next(){
    finishStep();
    step=queue.shift();
    if(!step){stop();return;}
    step.begin?.();
    step.target.classList.add('sc-playing');
    if(step.target.matches('.sc-shots'))step.target.setAttribute('aria-label','Pause flow');
    elapsed=0;
    if(step.video) {
      const v=step.video;
      if(!v.hasAttribute('src')) v.src='assets/p1-final-system/flow-'+v.dataset.clip+'.mp4';
      v.muted=true;
      v.currentTime=0;
    }
    syncPlayback();
  }
  function syncPlayback(){
    if (!step) return;
    const target=observed(step.target);
    if(paused || document.hidden || !visible.has(target)) {
      cancelAnimationFrame(frame);
      frame=0;
      step.video?.pause();
      // A reader can reach the next stage before the previous film ends.
      // Never scroll the page for them or keep a film running above the fold.
      if(!paused && !document.hidden && target.getBoundingClientRect().bottom<90 &&
         queue.some(item=>visible.has(observed(item.target))))next();
      return;
    }
    if(frame) return;
    previous=performance.now();
    // On a restricted network the original photograph stays visible.
    // A blocked play() must never stop the rest of the diagram.
    if(step.video) step.video.play().catch(()=>{});
    frame=requestAnimationFrame(tick);
  }
  function tick(now){
    frame=0;
    elapsed+=Math.max(0,now-previous);
    previous=now;
    const {video:v,ms,keys}=step;
    const playing=v && v.currentTime>0 && v.readyState>=2;
    if(playing) v.classList.add('sc-show');
    const progress=playing ? v.currentTime/v.duration : elapsed/ms;
    if(!reduce.matches && keys && progress>.18)follow(keys(),Math.min(1,(progress-.18)/.82));
    if(v ? (v.ended || elapsed>ms+1800 || (!playing && elapsed>=ms)) : elapsed>=ms)next();
    else frame=requestAnimationFrame(tick);
  }
  function start(parts){
    started=true;
    stop();
    queue=parts;
    loop.classList.add('sc-running');
    next();
    label();
  }
  function response(hit){
    const n=hit?0:1;
    return {target:outcomes[n],video:clips[3+n],ms:3600,keys:()=>[hit?'together':'apart','reset']};
  }
  function tour(from=0){
    // Start with the exception unless the visitor has already chosen a
    // rating in either walkthrough. Both routes use the actual model.
    const e=Number(block.closest('.case-v2-intimacy')?.querySelector('.score-switch.has-tried input')?.value || 86);
    const paired=wealthPair(e);
    display(null);
    const film=shots.map((target,i)=>({target,video:clips[i],ms:2600,keys:()=>[['input0','input1','submit'][i]]}));
    const screenSteps=screens.map((target,i)=>({target,ms:650,begin:()=>{
      if(i===0) {
        showScreens(paired);
        decision.innerHTML=`His wealth rating is <strong>${e}</strong>. Their status scores differ by <strong>35 points</strong>, five over the limit.`;
        connect();
      }
    },keys:()=>i===2?['test']:[]}));
    const tests=[
      {target:rules[0],ms:1050,keys:()=>['no0']},
      {target:rules[1],ms:1350,keys:()=>paired.matched?['yes1',stack()?'rail1':'rail0','match']:['no1']}
    ];
    if(!paired.matched)tests.push({target:rules[2],ms:1600,keys:()=>['miss']});
    tests.at(-1).begin=()=>display(paired);
    start([...film.slice(from),...screenSteps,...tests,response(paired.matched)]);
  }
  function toggle(){
    if(!step){tour();return;}
    paused=!paused;
    loop.classList.toggle('sc-paused',paused);
    if(step.target.matches('.sc-shots'))step.target.setAttribute('aria-label',paused?'Resume flow':'Pause flow');
    syncPlayback();
    label();
  }
  play.addEventListener('click',toggle);
  shots.forEach((shot,i)=>shot.addEventListener('click',()=>{
    if(step?.target===shot) toggle();
    else tour(i);
  }));
  function choose(result){
    display(result,true);
    start([response(result.matched)]);
  }
  // Compare either outcome without losing the last successful rule.
  const unmatched = wealthPair(85);
  swap.addEventListener('click',()=>choose(shown.matched ? unmatched : lastMatch));
  outcomes[0].addEventListener('click',()=>choose(lastMatch));
  outcomes[1].addEventListener('click',()=>choose(unmatched));
  rules.forEach((button,i)=>button.addEventListener('click',()=>{
    choose(i===1 ? wealthPair(86) : scaleEngine.evaluate(scaleDefaults[0],scaleTrials[i][2]));
  }));
  reset.addEventListener('click',()=>{
    stop();
    display(null);
    selection='return';
    connect(true);
    resetTimer=setTimeout(()=>{selection=null;connect(true);},reduce.matches?0:710);
    if(stages[0].getBoundingClientRect().top<0)block.scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
  });
  function motionChanged(){
    if(reduce.matches)stop();
  }
  const visibility=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(entry.isIntersecting && entry.intersectionRatio>=.42)visible.add(entry.target);
      else visible.delete(entry.target);
    }
    if(!started && visible.has(shots[0]) && visible.has(shots[1]) && !reduce.matches && !navigator.connection?.saveData)tour();
    else syncPlayback();
  },{threshold:[0,.42],rootMargin:'-70px 0px 0px'});
  const observer=new ResizeObserver(()=>connect());
  [loop,...shots,...rules,...screens,decision,reset,...all('.sc-outcomes img')].forEach(el=>observer.observe(el));
  connect();
  for (const target of [...shots,...screens,...rules,...outcomes]) visibility.observe(observed(target));
  document.addEventListener('visibilitychange',syncPlayback);
  reduce.addEventListener('change',motionChanged);
  return ()=>{
    clearTimeout(resetTimer);
    stop();
    observer.disconnect();
    visibility.disconnect();
    document.removeEventListener('visibilitychange',syncPlayback);
    reduce.removeEventListener('change',motionChanged);
  };
}

function setupIntimacy(page) {
  const stopFlow = setupInteractionFlow(page.querySelector("#sc-flow"));
  const stopResearch = setupResearchDiagrams(page);
  setupScaleConcept(page);
  // The original JPEGs show the same thread tests at a lower resolution.
  for (const photo of page.querySelectorAll('.mk-states img[data-backup]')) {
    const recover = () => { photo.src = photo.dataset.backup; };
    if (photo.complete && !photo.naturalWidth) recover();
    else photo.addEventListener('error',recover,{once:true});
  }
  // Start each invitation as its controls come into view, without changing a choice.
  const cues = new IntersectionObserver(entries=>{
    for (const entry of entries) {
      entry.target.classList.toggle('is-in-view',entry.intersectionRatio>=.2);
    }
  },{threshold:.2});
  page.querySelectorAll('.era-map,.in-mechanism-map,.score-switch').forEach(el=>cues.observe(el));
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
    if(focus && focus !== pre.querySelector('[data-line]')) pre.scrollTop = Math.max(0, focus.offsetTop);
  });
  // Selecting a value anywhere in the case study keeps the same example in view.
  const cases = [...page.querySelectorAll('.eng-choice [data-wealth], .in-wealth [data-point]')];
  const rails = [...page.querySelectorAll('.score-switch input')];
  const walk = setupSignalWalk(page);
  const reels = page.querySelectorAll('#point-result video');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  function showPoint(wealth, fromIntro) {
    if (fromIntro) walk.restore();
    page.querySelector(fromIntro ? '.in-wealth' : '.eng-choice .score-switch').classList.add('has-tried');
    reels.forEach(clip => clip.pause());
    page.querySelectorAll('[data-overview]').forEach(image=>image.hidden = image.dataset.overview !== wealth);
    for (const rail of rails) {
      rail.value = wealth;
      rail.setAttribute('aria-valuetext',wealth+' out of 100');
    }
    for (const button of cases) {
      const selected = (button.dataset.wealth || button.dataset.point) === wealth;
      button.setAttribute('aria-pressed',String(selected));
      const panel = button.dataset.point ? page.querySelector('[data-result="'+button.dataset.point+'"]')
        : page.querySelector('#'+button.getAttribute('aria-controls'));
      panel.hidden = !selected;
    }
    if (fromIntro) {
      const result = page.querySelector('#point-result [data-result]:not([hidden])');
      page.querySelector('.in-announcement').textContent = result.querySelector('h3').textContent + '. ' + result.querySelector('p').textContent;
      if (!motionPreference.matches) {
        const clip = result.querySelector('video');
        clip.muted = true;
        clip.currentTime = 0;
        clip.play().catch(()=>{}); // The still and the verdict also work without playback.
      }
    } else {
      walk.sync();
      page.querySelector('.eng-notice').textContent = page.querySelector('.eng-round:not([hidden]) figcaption').textContent;
    }
  }
  for (const rail of rails) {
    rail.addEventListener('input',()=>showPoint(rail.value, !!rail.closest('.in-wealth')));
  }
  for(const choice of cases) {
    choice.addEventListener('click',()=>showPoint(choice.dataset.wealth || choice.dataset.point, !!choice.dataset.point));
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
  page.querySelectorAll('.eng-program [data-open-file], .eng-program .eng-file').forEach(button=>button.addEventListener('click',async()=>{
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
  let role=0, partner=scaleDefaults[1], example=null;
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
    const next='assets/'+scaleGestureFile(participant,matched,'mp4');
    if(next!==clip){
      run++;
      video.pause();
      video.controls=false;
      video.preload=visible?'auto':'none';
      video.poster='assets/'+scaleGestureFile(participant,matched,'webp');
      video.src=next;
      video.setAttribute('aria-label','Response for the '+participant+' profile. '+(matched?'The heads turn towards each other and the hands clasp.':'The heads turn away and the hands remain apart.'));
      pending=clip!==undefined || !reduced.matches;
      clip=next;
    }else if(replay){
      video.currentTime=0;
      pending=true;
    }
    respond();
  }
  const comparison=all('.sc-compare tbody tr');
  function compareWeights(result,i){
    const line=comparison[i];
    const [,you,them,gap,outcome]=line.cells;
    line.setAttribute('aria-current',String(i===role));
    you.textContent=(i?result.female:result.male).total.toFixed(2);
    them.textContent=(i?result.male:result.female).total.toFixed(2);
    gap.textContent=result.scoreGap.toFixed(2);
    outcome.firstElementChild.textContent=result.matched?'Matched':'No match';
    outcome.lastElementChild.textContent=result.matched?result.pathName:
      result.socialGap>30?'Status gap > 30':'Score gap > 10';
  }
  function refresh(replay=false){
    const row=sliders.map(s=>Number(s.value));
    // Reversing the arguments swaps weights without loading a new partner.
    // Only the selected role changes the film or counts towards progress.
    const pair=[scaleEngine.evaluate(row,partner),scaleEngine.evaluate(partner,row)];
    pair.forEach(compareWeights);
    const result=pair[role];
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
      b.setAttribute('aria-current',String(i===path));
    });
    roles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===role)));
    const mine=result.economicRole===(role?'female':'male');
    const reasons={
      standard:(result.scoreGap===0?'Your totals are equal':'Your totals differ by '+result.scoreGap.toFixed(2)+' points')+
        (result.socialGap===0?' and your status ratings are equal.':' and your status ratings differ by '+result.socialGap+'.')+
        ' Both gaps fit the limits, so the hands meet.',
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
    example=i;
    partner=scaleDefaults[1-role];
    loadRatings(scaleTrials[i][role+1]);
    refresh(true);
  }
  roles.forEach((b,i)=>b.addEventListener('click',()=>{
    if(i===role)return;
    role=i;
    // Presets load two profiles. A role switch must change neither of them.
    example=null;
    refresh(true);
  }));
  one('.sc-random').addEventListener('click',()=>{
    const pick=(low,count)=>low+Math.floor(Math.random()*count);
    const high=pick(0,4);
    partner=scaleDimensions.map((_,i)=>i===high?pick(80,21):pick(20,56));
    example=null;
    refresh(true);
  });
  one('.sc-restart').addEventListener('click',()=>{
    role=0;partner=scaleDefaults[1];example=null;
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
  return ()=>{cues.disconnect();stopFlow();stopResearch();walk.restore();visible=false;run++;visibility.disconnect();video.pause();reels.forEach(clip=>clip.pause());};
}
