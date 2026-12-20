/* Authorship in the Making. The essay uses saved studio records. All image
   inspection runs in the browser. Each study stays tied to its own source. */
(() => {
  const chapterHref = id => '#project/authorship/' +
    (id === 'am-line' ? 'line-color' : id.slice('authorship-'.length));
  const chapters = [
    ['authorship-language', 'Co-creation', 'Authorship in AI-assisted painting'],
    ['authorship-directions', 'Workflow', 'The co‑creation workflow'],
    ['authorship-reading', 'Visual language', 'Defining a visual language'],
    ['authorship-tools', 'Composition', 'From observation to prompt'],
    ['authorship-models', 'Rendering', 'Controlling image generation'],
    ['authorship-workbench', 'Revision', 'Judgment and revision'],
    ['authorship-clay', 'Ceramics', 'Selective translation to clay'],
    ['authorship-study', 'Feedback', 'Artist feedback'],
    ['authorship-reflection', 'Reflection', 'Reflection']
  ];
  const dimensions = {"lotus-leaves.png":[512,896],"rain-street.png":[512,512],"fish-v3.png":[512,896],"fish-v4.png":[512,896],"flower-arc.png":[512,896],"flower-leaf.png":[512,896],"swan-theatre.png":[512,512],"swan-base.png":[512,512],"swan-text.png":[512,512],"lotus-source.jpg":[640,1200],"fish-source.jpg":[627,1200],"swan-weight.png":[512,512],"swan-mode.png":[512,512],"swan-guide.png":[512,512],"stones-source.png":[512,512],"stones-edges.png":[512,512],"stones-09.png":[512,512],"stones-ip.png":[512,512],"stones-control.png":[512,512],"lotus-c.jpg":[1472,2760],"flower-c.jpg":[1491,2752],"fish-c.jpg":[1471,2816],"lines-o.jpg":[1500,1489],"lines-c.jpg":[2031,2016],"new_right-o.jpg":[480,912],"new_right-s1.jpg":[640,768],"painted-05.webp":[1200,1200],"fired-05.webp":[1200,1200]};
  Object.assign(dimensions, {"studio/fish-original.jpg":[627,1200],"studio/fish-a.png":[512,896],"studio/fish-b.png":[512,896],"studio/fish-first-pass.png":[512,896],"studio/fish-revised.png":[512,896],"studio/fish-guide-1.png":[512,896],"studio/fish-guide-2.png":[512,896],"studio/fish-mask.png":[512,896],"studio/fish-full.png":[512,896],"studio/fish-alternate.png":[512,896],"studio/stones-original.jpg":[1200,1127],"studio/stones-a.png":[512,512],"studio/stones-b.png":[512,512],"studio/stones-test.png":[512,512],"studio/lotus-reference.png":[512,896],"studio/lotus-a.png":[512,896],"studio/lotus-b.png":[512,896],"studio/fish-color-text.png":[512,896],"studio/fish-color-target.png":[512,896],"studio/lotus-vertical.png":[512,896],"studio/lotus-horizontal.png":[512,896],"studio/fish-flat.jpg":[1471,2816],"studio/pear-original.jpg":[1400,2400],"studio/pear-flat.jpg":[1536,2634],"studio/crane-original.jpg":[1367,2400],"studio/crane-flat.jpg":[1530,2688],"studio/lotus-flat.jpg":[1472,2760],"studio/white-original.jpg":[1500,1420],"studio/white-flat.jpg":[2080,1968],"studio/lines-flat.jpg":[2031,2016],"studio/stone-flat.jpg":[2111,1984],"studio/flower-original.jpg":[814,1500],"studio/flower-flat.jpg":[1491,2752],"studio/img8053-original.jpg":[1500,1421],"studio/img8053-flat.jpg":[2080,1970],"studio/img8065-original.jpg":[1500,1394],"studio/img8065-flat.jpg":[2099,1952],"studio/painted-01.webp":[1200,1200],"studio/fired-01.webp":[1200,1200],"studio/painted-02.webp":[1200,1200],"studio/fired-02.webp":[1200,1200],"studio/painted-03.webp":[1200,1200],"studio/fired-03.webp":[1200,1200],"studio/painted-04.webp":[1200,1200],"studio/fired-04.webp":[1200,1200],"studio/painted-06.webp":[1200,1200],"studio/fired-06.webp":[1200,1200],"studio/painted-07.webp":[1200,1200],"studio/fired-07.webp":[1200,1200],"studio/painted-08.webp":[1200,1200],"studio/fired-08.webp":[1200,1200],"studio/stones-weight-high.png":[512,512],"studio/stones-weight-low.png":[512,512],"studio/stones-uniform.png":[512,512],"studio/stones-overlap.png":[512,512],"studio/stones-noise.png":[512,512],"studio/stones-patches.png":[512,512]});
  Object.assign(dimensions, {
    'decisions/painting.jpg':[3024,4032], 'decisions/abstract.png':[765,1024], 'decisions/landscape.png':[765,1024],
    'decisions/vines.jpg':[1792,2400], 'decisions/curls.png':[765,1024], 'decisions/fragments.png':[765,1024], 'decisions/intervals.png':[765,1024]
  });
  Object.assign(dimensions, {"process/matisse.jpg":[1085,1290],"process/boden.jpg":[3201,3246],"process/suchman.png":[187,220],"process/stones-first.jpg":[2111,1984],"process/stones-retest.jpg":[2111,1984],"process/swan-paper.jpg":[1200,1191],"process/lotus-corrected.png":[1472,2760],"process/lotus-before.png":[512,896],"process/lotus-after.png":[512,896],"studio/stone-flat.jpg":[2111,1984],"studio/stones-original.jpg":[1200,1127],"studio/lotus-flat.jpg":[1472,2760],"lotus-source.jpg":[640,1200],"studio/fish-revised.png":[512,896],"studio/lotus-reference.png":[512,896],"studio/lotus-a.png":[512,896],"studio/lotus-b.png":[512,896],"studio/lotus-vertical.png":[512,896],"studio/lotus-horizontal.png":[512,896],"studio/fish-guide-2.png":[512,896],"studio/fish-mask.png":[512,896],"fish-v3.png":[512,896],"fish-v4.png":[512,896]});
  Object.assign(dimensions, {"studio44/table-view.webp": [1659, 588], "studio44/slab.jpg": [1700, 1275], "studio44/circles.jpg": [1700, 1275], "studio44/rim.jpg": [1700, 1275], "studio44/bisque.jpg": [1275, 1700]});
  Object.assign(dimensions, {"sequence/flowers-flat.jpg": [784, 1500], "sequence/bowl-guide.png": [640, 768], "sequence/bowl-light.png": [640, 768], "sequence/bowl-final.png": [640, 768], "sequence/stones-final.jpg": [2111, 1984]});
  Object.assign(dimensions, {"study50/h1-shared.webp":[741,1550],"study50/hvhv-both-2.webp":[741,1550],"study50/hvhv-both-3.webp":[741,1550],"study50/hvhv-both-4.webp":[741,1550],"study50/hvhv-last-2.webp":[741,1550],"study50/hvhv-last-3.webp":[741,1550],"study50/hvhv-last-4.webp":[741,1550],"study50/layout.png":[512,512],"study50/painting.webp":[842,1750],"study50/peony.png":[960,982],"study50/review-1.webp":[600,1200],"study50/review-2.webp":[675,1200],"study50/review-3.webp":[675,1200],"study50/review-4.webp":[675,1200],"study50/review-5.webp":[675,1200],"study50/review-6.webp":[675,1200],"study50/review-7.webp":[675,1200],"study50/review-8.webp":[675,1200],"study50/studio-sequence.webp":[1774,887],"study50/training-1.webp":[1600,1515],"study50/training-2.webp":[1600,1588],"study50/training-3.webp":[868,1600],"study50/training-4.webp":[1594,1600],"study50/training-5.webp":[1600,1600],"study50/unguided.png":[512,512],"study50/v1-shared.webp":[741,1550],"study50/vhvh-both-2.webp":[775,1550],"study50/vhvh-both-3.webp":[775,1550],"study50/vhvh-both-4.webp":[775,1550],"study50/vhvh-last-2.webp":[741,1550],"study50/vhvh-last-3.webp":[741,1550],"study50/vhvh-last-4.webp":[741,1550]});
  Object.assign(dimensions, {"lotus-center.png":[512,896],"studio/stones-layout-34.png":[512,512]});
  const trainingWindows = [[0, 0, 1, 1], [0.28, 0.02, 0.98, 0.68], [0, 0.06, 0.99, 0.58], [0.03, 0.03, 0.96, 0.96], [0.113, 0.1, 0.883, 0.88]];
  const source = name => name.startsWith('p3-') ? 'assets/cases/'+name+'.webp'
    : name.startsWith('assets/') ? name : 'assets/authorship/'+name;
  const picture = (e,name,alt,early=false) => {
    const src = source(name);
    const [w,h] = dimensions[name] || originalSizes[src];
    const img = `<img src="${e(src)}" width="${w}" height="${h}" alt="${e(alt)}" loading="${early?'eager':'lazy'}" decoding="async">`;
    const clockwise = /(^|\/)lotus-/.test(name) || name === 'fish-c.jpg';
    if (!clockwise && !/(^|\/)fish-/.test(name)) return img;
    return `<span class="am-landscape${clockwise?' am-clockwise':''}" style="--am-ratio:${h/w};--am-turn:${100*w/h}%">${img}</span>`;
  };
  function plate(e, [name,label,alt], early=false) {
    return `<figure class="case-figure am-figure">
      <button class="am-image" data-am-image type="button" aria-label="Enlarge ${e(label)}">${picture(e,name,alt,early)}</button>
      <figcaption>${e(label)}</figcaption>
    </figure>`;
  }
  // One complete record stays in view. Only the six stage names navigate.
  // Photo, translation and guide are distinct records in this early study.
  const stageLinks = [
    ['authorship-reading','Photograph & translate','Translate a painting into flat color'],
    ['am-line','Analyze','Examine line, color and overlap'],
    ['authorship-tools','Compose','Propose new arrangements'],
    ['authorship-models','Render','Guide local image generation in ComfyUI'],
    ['authorship-workbench','Revise','Compare versions and record decisions'],
    ['authorship-clay','Repaint & fire','Recompose by hand and compare the fired tile']
  ];
  function cover(e) {
    const surfaces=[
      ['canvas','Painting','my flowers','new_right-o.jpg','A spray of pink, ochre and purple flowers in my original painting.'],
      ['revision','Digital study','inside the bowl','sequence/bowl-final.png','Two of the flowers now sit inside an oval bowl, below a cluster of blue leaves.'],
      ['fired','Ceramic tile','follow the rim','fired-05.webp','On the fired tile, the stem curves along the rim and dark leaves draw the eye to the bowl.']
    ];
    const media=[['flat','sequence/flowers-flat.jpg'],['render','sequence/bowl-light.png'],['wash','painted-05.webp'],['times','sequence/surface-times.png']];
    return `<am-process class="am-archive" role="region" id="authorship-archive" aria-labelledby="am-archive-heading">
      <div class="am-archive-head">
        <h2 id="am-archive-heading">From painting to fired clay</h2>
        <button type="button" class="am-run-loop" data-play-loop aria-controls="am-art-sequence" disabled>Pause loop</button>
      </div>
      <p class="am-leadin">In <cite>Flowers and a Vessel</cite>, I kept the bowl and bent a stem to follow the tile’s rim.</p>
      <div class="am-triptych" id="am-art-sequence">
        <svg class="am-tendril" aria-hidden="true" viewBox="0 0 1200 458" preserveAspectRatio="none" fill="none" stroke-linecap="round">
          <path fill="#eddae4" opacity=".64" d="M51 82Q144 74 268 37Q298 116 305 290L278 440Q210 456 77 430Q42 243 51 82"/>
          <path fill="#f3e5cf" opacity=".78" d="M392 57Q551 78 692 52Q716 148 714 303T725 425Q654 440 382 425Q402 292 392 57"/>
          <path fill="#d8e9e3" opacity=".83" d="M806 218C828 81 989 34 1097 110C1242 213 1175 443 986 439C851 440 769 363 806 218"/>
          <g stroke-width="1.65">
            <path stroke="#a35c81" d="M54 183C52 151 38 92 51 77Q153 71 229 48M274 434Q156 457 70 422Q72 394 65 358"/>
            <path stroke="#a76c42" d="M393 133Q394 73 385 55Q463 62 547 60M668 53L705 50Q714 156 712 177M721 373L724 424Q680 439 595 431"/>
            <path stroke="#427c75" d="M1019 436C1132 428 1186 324 1169 238M1123 129Q1092 97 1043 87M796 237Q787 270 796 311"/>
            <path stroke="#99535c" d="M224 202C293 219 302 114 350 154C386 183 334 208 328 180C324 157 383 149 444 228"/>
            <path stroke="#4b7e77" d="M656 305C703 332 766 326 769 291C775 254 726 272 742 302C761 331 820 298 861 249"/>
          </g>
        </svg>
        ${surfaces.map(([key,label,note,file,alt],i)=>{
          const img=picture(e,file,alt,true).replace('<img ',`<img data-sheet="${key}" `);
          return `<figure class="am-art-view am-art-${key}">
            <div class="am-inkline" aria-hidden="true">${studioHandwriting(i,note)}</div>
            <div class="am-art-frame"><div class="am-leaf-image">${img}<canvas aria-hidden="true"></canvas></div></div>
            <figcaption>${label}</figcaption>
          </figure>`;
        }).join('')}
        <span hidden>${media.map(([key,file])=>`<span data-sheet="${key}" data-src="${source(file)}"></span>`).join('')}</span>
      </div>
      <div class="am-timebar">
        <div class="am-time-ink" aria-hidden="true">
          <svg viewBox="0 0 1000 22" preserveAspectRatio="none">
            <path d="M2 9Q98 2 218 9T473 9T783 10Q915 5 998 9L992 12Q893 10 786 15T493 13Q299 20 175 11L7 14Z"/>
          </svg>
          <span><svg viewBox="0 0 1000 22" preserveAspectRatio="none"><path d="M2 9Q98 2 218 9T473 9T783 10Q915 5 998 9L992 12Q893 10 786 15T493 13Q299 20 175 11L7 14Z"/></svg></span>
          <i><svg viewBox="0 0 32 32" fill="none"><path d="M15.9 9.4C11.7-.3 2.9 5.2 7.9 13.4C-1.4 11-.6 22 9.6 20.1C3 26.7 14.8 33.4 16.8 23.1C22.4 32.1 30.6 21.7 22.7 18.7C33.7 19.5 32.5 7.7 22.8 11.6C28.1 1.6 17.8.2 15.9 9.4Z" stroke="#fcfaf7" stroke-width="2" fill="#815274"/><path d="M13.1 15.2C13.8 10.2 21.4 11.3 20 16.7C18.6 22 11.1 20 13.1 15.2Z" fill="#f4ce7a"/></svg></i>
        </div>
        <input type="range" data-playhead min="0" max="600" value="0" step="1" aria-label="Scrub through the painting and ceramic process" aria-controls="am-art-sequence" disabled>
      </div>
      <nav class="am-journey" aria-label="Explore six stages of the process">
        <ol>${stageLinks.map(([target,label,desc],i)=>`<li><a class="am-station am-station-${i+1}" href="${chapterHref(target)}" aria-controls="${target}" aria-label="${e(label)}, ${e(desc)}">
          <span class="am-stage-name">${e(label)}</span>
        </a></li>`).join('')}</ol>
      </nav>
      <p class="am-archive-key"><span>Drag the flower or choose a stage.</span> Motion reconstructed from stills.</p>
    </am-process>`;
  }
  // The lettering in the artist's NOT MINE annotations is already on a transparent ground.
  // Each glyph below is a window onto one of those source strips. No font download.
  const noteSheets = ["note-home", "note-party", "note-rain", "note-subway", "note2-home", "note2-party", "note2-rain", "note2-subway"];
  const inkBounds = {"y":[[1, 382, 27], [4, 139, 26], [4, 311, 35]],"a":[[0,459,37],[1,315,37],[2,245,37]],"b":[[2,201,28]],"c":[[0,498,21],[1,190,21],[2,107,22]],"d":[[6,306,30],[7,103,30]],"e":[[0,88,27],[0,189,26],[0,361,26]],"f":[[1,27,32],[1,60,32],[5,167,31]],"h":[[0,157,31],[3,22,31],[3,232,38]],"i":[[0,43,14],[3,271,15],[6,233,15]],"k":[[7,279,28]],"l":[[2,231,13],[3,161,13],[3,175,14]],"m":[[0,264,43],[1,241,44],[2,283,44]],"n":[[1,354,27],[4,367,28],[6,277,28]],"o":[[0,309,24],[1,2,24],[1,213,27]],"p":[[0,430,28],[1,286,28],[3,507,28]],"r":[[0,217,25],[0,334,25],[1,122,25]],"s":[[0,116,19],[0,409,20],[1,149,19]],"t":[[2,130,29],[3,103,28],[3,353,27]],"u":[[7,349,30]],"v":[[0,59,27]],"w":[[4,61,43]]};
  const tileCaptions = ["cut the soft slab", "leave room at the rim", "fire to set the line", "build up the color", "let the colors show", "check the contrast"];
  function studioHandwriting(index,phrase=tileCaptions[index]) {
    const labels=phrase.split(' ').map((word,w)=>word.split('').map((c,j)=>{
      const choices=inkBounds[c];
      const [image,x,width]=choices[(j+w+index)%choices.length];
      return `<i style="width:${width/90}em;background-image:url('assets/not-mine/${noteSheets[image]}.png');background-position:${-x/90}em 0"></i>`;
    }).join(''));
    return `<span class="am-studio-ink" role="img" aria-label="${phrase}">${labels.join('<i class="am-word-gap"></i>')}</span>`;
  }
  // The archive is fetched only when opened. The original line endings and
  // metadata are retained for download. The translations are for readers.
  let library;
  function loadInstructions() {
    if (!library) {
      library = fetch('assets/authorship/gemini-instructions.json?v=5b7a85754766')
        .then(response => {
          if (!response.ok) throw new Error('Instructions unavailable');
          return response.json();
        })
        .catch(error => { library = null; throw error; });
    }
    return library;
  }

  function openInstructions(folio, initialFile) {
    const host = folio.querySelector('[data-am-library]');
    let selected = 0, chinese = false, url;
    const active = () => folio.open && folio.contains(host);
    const release = () => {
      if (url) URL.revokeObjectURL(url);
      url = undefined;
    };
    const goTo = destination => {
      destination.focus({preventScroll:true});
      folio.scrollTop += destination.getBoundingClientRect().top -
        folio.querySelector('header').getBoundingClientRect().bottom - 18;
    };

    // Present each document separately. The section index follows the long
    // painting protocol in both languages, including the artist's correction.
    function display(docs) {
      if (!active()) return;
      selected = Math.max(0, docs.findIndex(doc => doc.file === initialFile));
      const nav = host.querySelector('.am-doc-index');
      const rail = host.querySelector('.am-doc-rail');
      const paper = host.querySelector('.am-doc-page');
      const jumpList = host.querySelector('.am-doc-toc');
      const body = paper.querySelector('.am-doc-copy');
      const languages = paper.querySelector('.am-languages');
      const download = paper.querySelector('[data-am-document]');
      const original = paper.querySelector('.am-original-en');
      const make = (type,text) => {
        const node = document.createElement(type);
        node.textContent = text;
        return node;
      };
      const choices = docs.map((doc,i)=>{
        const b=make('button',doc.label);
        b.type='button';
        b.setAttribute('aria-controls','am-document');
        b.addEventListener('click',()=>{
          selected=i;
          read();
          folio.scrollTop=0;
        });
        nav.append(b);
        return b;
      });
      const contents=make('button','Contents');
      contents.type='button';
      contents.className='am-doc-contents';
      contents.setAttribute('aria-controls','am-documents');
      folio.querySelector('[data-am-close]').after(contents);
      contents.addEventListener('click',()=>{
        rail.classList.add('am-show-contents');
        folio.scrollTop=0;
        choices[selected].focus({preventScroll:true});
      });
      // Emphasis is for the reading view only. Leave both downloads intact.
      function paragraph(text,cues){
        const p=make('p','');
        const marks=cues.map(cue=>[text.indexOf(cue),cue]).filter(([at])=>at>=0);
        let offset=0;
        for(const [at,cue] of marks.sort((a,b)=>a[0]-b[0])){
          if(at<offset)continue;
          p.append(text.slice(offset,at),make('strong',cue));
          offset=at+cue.length;
        }
        p.append(text.slice(offset));
        return p;
      }
      function read(){
        rail.classList.remove('am-show-contents');
        const doc=docs[selected];
        const translated=Boolean(doc.english)&&!chinese;
        const lines=translated ? doc.english : doc.original;
        const isChinese=Boolean(doc.english)&&chinese;
        const lang=isChinese?'zh-Hans':'en';
        const ext=doc.file.split('.').at(-1);
        choices.forEach((option,i)=>option.setAttribute('aria-pressed',String(i===selected)));
        languages.hidden=!doc.english;
        original.hidden=Boolean(doc.english);
        for (const b of languages.children) b.setAttribute('aria-pressed',String(b.dataset.language===lang));
        host.querySelector('.am-doc-name').textContent=doc.title;
        host.querySelector('.am-doc-context').textContent=(doc.file==='painting-cocreation-0.33.md'?'Version 0.33 identifies this revision of my written instructions. ':'')+doc.context;
        host.querySelector('.am-doc-announcement').textContent=doc.title+' · '+
          (translated?'English translation':isChinese?'Chinese original':'English original');

        release();
        const filename=translated?doc.file.replace(/\.(md|txt)$/,'.en.$1'):doc.file;
        const text=lines.join('\n');
        const mime=ext==='md'?'text/markdown':'text/plain';
        url=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}));
        download.download=filename;
        download.href=url;
        download.hreflang=lang;
        download.textContent='Download .'+ext;
        download.setAttribute('aria-label','Download '+(translated?'English translation of ':isChinese?'Chinese original of ':'English original of ')+doc.label+' (.'+ext+')');
        download.title=filename;

        body.lang=lang;
        body.replaceChildren();
        jumpList.replaceChildren();
        jumpList.hidden=!doc.sections;
        if (doc.sections) jumpList.append(make('span','In this document'));
        const sections=new Map(doc.sections);
        const hasHeader=lines[0]==='---';
        for (const [index,line] of lines.entries()) {
          const n=index+1;
          if (!line.trim() || (hasHeader&&n<=4) || (doc.sections&&n===6)) continue;
          const first=sections.has(n)&&n===8;
          const heading=(sections.has(n)&&!first) || (doc.sections&&n===11);
          const value=line.replace(/^## /,'').replace(/^(?:- |• )/,'');
          let start;
          if(heading) {
            start=make('h5',value.replace(/^【|】$/g,''));
            body.append(start);
          } else if (!doc.english&&line.startsWith('{"ticket":')) {
            body.append(make('pre',JSON.stringify(JSON.parse(line),null,2)));
          } else {
            const group=make('div','');
            if (doc.sections&&n===20) group.className='am-quoted-brief';
            if (doc.sections&&n>=25&&n<=31) group.className='am-request';
            for (const part of value.split('\n\n')) group.append(paragraph(part,isChinese?[]:doc.cues));
            body.append(group);
            start=group;
          }
          if (sections.has(n)){
            start.tabIndex=-1;
            const entry=make('button',sections.get(n));
            entry.type='button';
            entry.addEventListener('click',()=>{
              rail.classList.remove('am-show-contents');
              goTo(start);
            });
            jumpList.append(entry);
          }
        }
      }
      for (const button of languages.children) {
        button.addEventListener('click',()=>{
          chinese=button.dataset.language==='zh-Hans';
          read();
          folio.scrollTop=0;
        });
      }
      read();
      host.querySelector('.am-doc-loading').remove();
      host.querySelector('.am-doc-layout').hidden=false;
    }
    function load(){
      loadInstructions().then(display).catch(()=>{
        if(!active())return;
        const status=host.querySelector('.am-doc-loading');
        status.textContent='The instruction files could not be loaded. ';
        const retry=document.createElement('button');
        retry.type='button';
        retry.textContent='Try again';
        retry.addEventListener('click',()=>{
          status.textContent='Loading instructions…';
          load();
        },{once:true});
        status.append(retry);
      });
    }
    load();
    return release;
  }

    // CIELAB (D65) to sRGB. Keep the teaching samples inside the sRGB gamut.
    function sampleColor(lightness,chroma=0,hue=0) {
      const r=hue*Math.PI/180;
      const t=(lightness+16)/116;
      const inv=v=>v>6/29 ? v*v*v : (v-16/116)*3*(6/29)**2;
      const x=.95047*inv(t+Math.cos(r)*chroma/500);
      const y=inv(t), z=1.08883*inv(t-Math.sin(r)*chroma/200);
      const gamma=v=>Math.round(255*(v>.0031308 ? 1.055*v**(1/2.4)-.055 : 12.92*v));
      return 'rgb('+[3.2404542*x-1.5371385*y-.4985314*z,-.969266*x+1.8760108*y+.041556*z,.0556434*x-.2040259*y+1.0572252*z].map(gamma).join(',')+')';
    }
    function colorBench() {
      const range=(name,label,value,min,max,unit='')=>`<label class="am-adjust">
        <span>${label}</span><input type="range" aria-label="${label}" min="${min}" max="${max}" value="${value}" name="${name}">
        <span class="am-counter"><span data-read="${name}">${value}</span>${unit}</span></label>`;
      const disc=(i)=>`<circle cx="0" cy="0" r="4.2" transform="rotate(${i*10}) translate(0 -60)" fill="${sampleColor(68,30,i*10)}"/>`;
      return `<div class="am-color-bench" data-am-lab>
        <section>
          <h5>Hue and chroma</h5>
          <p><strong>Hue</strong> names the color family. <strong>Chroma</strong> measures how far a color is from gray at the same lightness.</p>
          <svg viewBox="0 0 308 146" aria-hidden="true">
            <g transform="translate(154 73)">${Array.from({length:36},(_,i)=>disc(i)).join('')}
              <g data-pointer transform="rotate(172)"><path d="M0 -60 V0" stroke="#67425a" stroke-width="1.25"/><circle r="7" cy="-60" stroke="#573647" stroke-width="1.5" fill="none"/></g>
              <circle r="43" fill="${sampleColor(68,27,172)}" data-sample/>
            </g>
          </svg>
          ${range('h','Hue',172,0,359,'°')}
          ${range('c','Chroma C*',27,0,30)}
          <p class="am-note">Lightness stays at 68. Set chroma to zero and every hue becomes the same gray.</p>
        </section>
        <section>
          <h5>Value and contrast</h5>
          <p><strong>Value</strong> is how light or dark a mark looks. I measure the <strong>contrast</strong> at an edge by comparing its two sides.</p>
          <svg viewBox="0 0 308 146" aria-hidden="true">
            <path data-left fill="${sampleColor(35)}" d="M42 34Q53 12 114 17L164 19Q178 38 151 75T163 128Q62 140 40 108Q23 79 42 34Z"/>
            <path data-right fill="${sampleColor(78)}" d="M164 19Q267 8 272 58T246 115Q222 131 163 128Q124 112 151 75T164 19Z"/>
          </svg>
          ${range('a','Left L*',35,0,100)}
          ${range('b','Right L*',78,0,100)}
          <p class="am-note">Lightness difference <strong>ΔL* = <span data-difference>43</span></strong>. Match the values to make the edge disappear.</p>
        </section>
        <section>
          <h5>Layers and edges</h5>
          <p><strong>Overlap</strong> gives clues to depth. I follow a line across two washes and look for the color that shows through.</p>
          <svg viewBox="0 0 308 146" aria-hidden="true">
            <path fill="#66a59d" d="M22 82C12 30 89 2 145 19S182 93 154 114C102 153 33 116 22 82Z"/>
            <path fill="none" stroke="#3d3447" stroke-width="2.7" stroke-linecap="round" d="M42 95C70 73 112 84 148 60S207 42 261 64"/>
            <path data-veil opacity=".54" fill="#ba75a0" d="M116 71C132 37 166 14 219 21S307 103 236 127C182 143 98 115 116 71Z"/>
          </svg>
          ${range('opacity','Top layer',54,0,100,'%')}
          <p class="am-note">This is a digital overlay. A photograph can show a crossing, but cannot tell me the exact opacity or order of the paint.</p>
        </section>
      </div>`;
    }
    function connectColorBench(article,listen) {
      const lab=article.querySelector('[data-am-lab]');
      if (!lab) return;
      const get=key=>lab.querySelector('input[name="'+key+'"]').valueAsNumber;
      const update=()=>{
        for (const field of lab.querySelectorAll('[data-read]')) field.textContent=get(field.dataset.read);
        lab.querySelector('[data-sample]').setAttribute('fill',sampleColor(68,get('c'),get('h')));
        lab.querySelector('[data-pointer]').setAttribute('transform','rotate('+get('h')+')');
        for (const side of ['left','right']) lab.querySelector('[data-'+side+']').setAttribute('fill',sampleColor(get(side==='left'?'a':'b')));
        lab.querySelector('[data-difference]').textContent=Math.abs(get('a')-get('b'));
        lab.querySelector('[data-veil]').setAttribute('opacity',get('opacity')/100);
      };
      listen(lab,'input',update);
      update();
    }

  // Sources in the research archive, in display order: lotus-source.jpg,
  // 04V1layout, r17-layout-461204, r31-layout-461204. The measurements use the
  // original files, with analysis cells rotated into their viewing orientation.
  // Each point stores a bin position and the square root of its teal fraction.
  const lotusRecords = [{"file":"lotus-source.jpg","grid":[10.347,11.91,12.396,12.206,12.15,13.972,10.026,8.009,8.985],"teal":10.872005208333333,"ny":36,"points":[[17,3,0.638],[18,3,0.626],[19,3,0.128],[32,3,0.5],[33,3,0.649],[34,3,0.434],[35,3,0.319],[53,3,0.081],[54,3,0.351],[55,3,0.056],[16,4,0.311],[17,4,0.941],[18,4,1.0],[19,4,0.846],[20,4,0.171],[32,4,0.782],[33,4,0.698],[34,4,0.979],[35,4,0.987],[36,4,0.723],[37,4,0.471],[53,4,0.294],[54,4,0.943],[55,4,0.916],[56,4,0.363],[16,5,0.081],[17,5,0.946],[18,5,1.0],[19,5,1.0],[20,5,0.705],[32,5,0.941],[33,5,0.798],[34,5,0.995],[35,5,1.0],[36,5,1.0],[37,5,0.988],[38,5,0.401],[53,5,0.206],[54,5,0.896],[55,5,0.989],[56,5,0.784],[57,5,0.096],[17,6,0.494],[18,6,0.956],[19,6,1.0],[20,6,0.567],[30,6,0.314],[31,6,0.7],[32,6,1.0],[33,6,0.927],[34,6,0.997],[35,6,0.986],[36,6,1.0],[37,6,0.925],[38,6,0.309],[53,6,0.151],[54,6,0.347],[55,6,0.731],[56,6,0.428],[57,6,0.157],[18,7,0.356],[19,7,0.478],[20,7,0.309],[30,7,0.626],[31,7,0.79],[32,7,0.861],[33,7,0.514],[34,7,0.437],[35,7,0.434],[36,7,0.485],[37,7,0.208],[30,8,0.686],[31,8,0.804],[32,8,0.457],[33,8,0.102],[14,9,0.396],[15,9,0.437],[30,9,0.77],[31,9,0.681],[32,9,0.77],[33,9,0.181],[12,10,0.324],[13,10,0.536],[14,10,0.948],[15,10,0.975],[16,10,0.82],[17,10,0.248],[29,10,0.2],[30,10,0.925],[31,10,0.784],[32,10,0.926],[33,10,0.895],[34,10,0.192],[11,11,0.357],[12,11,0.918],[13,11,1.0],[14,11,1.0],[15,11,1.0],[16,11,1.0],[17,11,0.768],[29,11,0.079],[30,11,0.633],[31,11,0.854],[32,11,0.72],[33,11,0.75],[34,11,0.236],[53,11,0.291],[54,11,0.079],[59,11,0.081],[11,12,0.838],[12,12,1.0],[13,12,1.0],[14,12,1.0],[15,12,1.0],[16,12,1.0],[17,12,0.85],[31,12,0.081],[37,12,0.261],[38,12,0.124],[42,12,0.099],[52,12,0.215],[53,12,0.814],[54,12,0.689],[55,12,0.512],[57,12,0.136],[58,12,0.724],[59,12,0.591],[60,12,0.521],[63,12,0.079],[10,13,0.262],[11,13,0.99],[12,13,1.0],[13,13,1.0],[14,13,1.0],[15,13,1.0],[16,13,1.0],[17,13,0.856],[36,13,0.311],[37,13,0.932],[38,13,0.931],[39,13,0.549],[42,13,0.343],[46,13,0.28],[47,13,0.323],[52,13,0.478],[53,13,0.998],[54,13,0.99],[55,13,0.796],[56,13,0.634],[57,13,0.308],[58,13,0.992],[59,13,0.828],[60,13,0.286],[61,13,0.61],[62,13,0.256],[63,13,0.081],[10,14,0.674],[11,14,1.0],[12,14,1.0],[13,14,1.0],[14,14,0.95],[15,14,1.0],[16,14,1.0],[17,14,0.707],[36,14,0.323],[37,14,0.92],[38,14,1.0],[39,14,0.988],[40,14,0.333],[42,14,0.206],[44,14,0.208],[45,14,0.454],[46,14,0.671],[47,14,0.289],[52,14,0.423],[53,14,0.97],[54,14,1.0],[55,14,1.0],[56,14,0.816],[57,14,0.575],[58,14,0.899],[59,14,0.98],[60,14,0.906],[61,14,0.556],[62,14,0.737],[63,14,0.509],[10,15,0.653],[11,15,1.0],[12,15,1.0],[13,15,0.928],[14,15,0.985],[15,15,0.898],[16,15,0.705],[17,15,0.364],[28,15,0.081],[36,15,0.667],[37,15,1.0],[38,15,1.0],[39,15,0.997],[40,15,0.764],[41,15,0.739],[42,15,0.151],[44,15,0.111],[45,15,0.274],[46,15,0.5],[47,15,0.373],[49,15,0.136],[50,15,0.871],[51,15,0.864],[52,15,0.758],[53,15,0.92],[54,15,1.0],[55,15,1.0],[56,15,0.974],[57,15,0.441],[58,15,0.904],[59,15,1.0],[60,15,1.0],[61,15,1.0],[62,15,0.861],[63,15,0.711],[10,16,0.369],[11,16,0.83],[12,16,0.931],[13,16,0.664],[14,16,0.566],[15,16,0.222],[16,16,0.557],[36,16,0.624],[37,16,0.994],[38,16,1.0],[39,16,1.0],[40,16,1.0],[41,16,0.998],[42,16,0.539],[45,16,0.657],[46,16,0.491],[49,16,0.356],[51,16,0.385],[52,16,0.977],[53,16,1.0],[54,16,0.992],[55,16,0.997],[56,16,0.723],[58,16,0.167],[59,16,0.566],[60,16,0.726],[61,16,0.957],[62,16,1.0],[63,16,0.918],[64,16,0.329],[12,17,0.524],[14,17,0.059],[15,17,0.221],[16,17,0.102],[35,17,0.408],[36,17,0.952],[37,17,1.0],[38,17,0.998],[39,17,0.926],[40,17,0.977],[41,17,0.931],[42,17,0.6],[43,17,0.128],[45,17,0.767],[49,17,0.328],[50,17,0.317],[51,17,0.893],[52,17,0.863],[53,17,0.874],[54,17,0.597],[55,17,0.236],[61,17,0.236],[62,17,0.594],[63,17,0.723],[35,18,0.176],[36,18,0.834],[37,18,0.92],[38,18,0.815],[39,18,0.804],[40,18,0.544],[41,18,0.364],[45,18,0.756],[51,18,0.147],[34,19,0.412],[35,19,0.544],[36,19,0.243],[37,19,0.347],[38,19,0.603],[39,19,0.318],[40,19,0.2],[45,19,0.725],[35,20,0.079],[38,20,0.304],[39,20,0.114],[45,20,0.716],[11,21,0.181],[45,21,0.551],[8,22,0.333],[9,22,0.19],[10,22,0.236],[11,22,0.204],[45,22,0.282],[8,23,0.769],[9,23,0.772],[10,23,0.904],[11,23,0.73],[8,24,0.828],[9,24,0.873],[10,24,0.984],[11,24,0.243],[43,24,0.136],[45,24,0.214],[46,24,0.208],[47,24,0.124],[7,25,0.056],[8,25,0.709],[9,25,0.903],[10,25,0.935],[42,25,0.128],[43,25,0.79],[44,25,0.664],[45,25,0.848],[46,25,0.506],[47,25,0.079],[6,26,0.236],[7,26,0.758],[8,26,0.673],[9,26,0.948],[10,26,0.274],[25,26,0.481],[26,26,0.464],[27,26,0.057],[40,26,0.151],[41,26,0.181],[42,26,0.84],[43,26,1.0],[44,26,0.695],[45,26,0.979],[46,26,0.741],[6,27,0.147],[7,27,0.948],[8,27,0.461],[9,27,1.0],[10,27,0.946],[11,27,0.832],[12,27,0.461],[24,27,0.66],[25,27,0.979],[26,27,1.0],[27,27,0.923],[28,27,0.848],[29,27,0.385],[40,27,0.294],[41,27,0.743],[42,27,1.0],[43,27,0.997],[44,27,0.923],[45,27,1.0],[46,27,0.758],[47,27,0.079],[6,28,0.124],[7,28,1.0],[8,28,0.693],[9,28,1.0],[10,28,1.0],[11,28,1.0],[12,28,0.994],[13,28,0.799],[14,28,0.629],[15,28,0.096],[24,28,0.184],[25,28,0.82],[26,28,0.994],[27,28,1.0],[28,28,0.974],[29,28,0.889],[30,28,0.261],[41,28,0.698],[42,28,1.0],[43,28,1.0],[44,28,1.0],[45,28,0.974],[46,28,0.737],[47,28,0.299],[7,29,0.722],[8,29,0.613],[9,29,0.792],[10,29,0.868],[11,29,1.0],[12,29,0.913],[13,29,0.743],[14,29,0.243],[15,29,0.136],[26,29,0.157],[27,29,0.377],[28,29,0.443],[29,29,0.261],[38,29,0.079],[39,29,0.439],[40,29,0.192],[41,29,0.813],[42,29,1.0],[43,29,1.0],[44,29,1.0],[45,29,0.857],[46,29,0.266],[57,29,0.176],[58,29,0.2],[60,29,0.184],[61,29,0.147],[62,29,0.313],[63,29,0.689],[64,29,0.606],[65,29,0.206],[9,30,0.444],[10,30,0.72],[11,30,0.647],[12,30,0.619],[13,30,0.079],[37,30,0.329],[38,30,0.797],[39,30,0.734],[40,30,0.93],[41,30,0.903],[42,30,0.887],[43,30,1.0],[44,30,1.0],[45,30,1.0],[46,30,0.609],[55,30,0.468],[56,30,0.618],[57,30,0.711],[58,30,0.096],[60,30,0.491],[61,30,0.79],[62,30,0.794],[63,30,0.588],[64,30,0.564],[65,30,0.379],[35,31,0.352],[36,31,0.678],[37,31,0.913],[38,31,0.684],[39,31,0.668],[40,31,1.0],[41,31,0.78],[42,31,0.794],[43,31,1.0],[44,31,1.0],[45,31,1.0],[46,31,0.915],[47,31,0.686],[54,31,0.081],[55,31,0.719],[56,31,0.744],[57,31,0.343],[58,31,0.162],[59,31,0.452],[60,31,0.634],[61,31,0.698],[62,31,0.608],[63,31,0.869],[64,31,0.898],[65,31,0.467],[34,32,0.208],[35,32,0.887],[36,32,0.995],[37,32,1.0],[38,32,1.0],[39,32,0.734],[40,32,1.0],[41,32,1.0],[42,32,1.0],[43,32,1.0],[44,32,1.0],[45,32,1.0],[46,32,1.0],[47,32,1.0],[48,32,0.527],[55,32,0.056],[56,32,0.229],[58,32,0.242],[59,32,0.114],[60,32,0.056],[64,32,0.147],[35,33,0.304],[36,33,0.907],[37,33,1.0],[38,33,0.935],[39,33,0.826],[40,33,1.0],[41,33,0.93],[42,33,0.995],[43,33,1.0],[44,33,0.994],[45,33,1.0],[46,33,1.0],[47,33,1.0],[48,33,0.521],[35,34,0.124],[36,34,0.92],[37,34,1.0],[38,34,0.948],[39,34,0.404],[40,34,0.722],[41,34,0.157],[42,34,0.545],[43,34,0.648],[44,34,0.733],[45,34,0.439],[46,34,0.626],[47,34,0.497],[35,35,0.057],[36,35,0.906],[37,35,1.0],[38,35,1.0],[39,35,0.459]]},{"file":"lotus-center.png","grid":[10.703,13.552,5.863,14.338,16.099,10.118,8.472,11.722,9.131],"teal":4.782322474888393,"ny":39,"points":[[23,1,0.077],[24,1,0.455],[25,1,0.615],[26,1,0.709],[27,1,0.172],[23,2,0.298],[24,2,1.0],[25,2,1.0],[26,2,1.0],[27,2,0.857],[28,2,0.148],[10,3,0.218],[11,3,0.852],[12,3,0.606],[23,3,0.57],[24,3,1.0],[25,3,1.0],[26,3,1.0],[27,3,0.951],[28,3,0.196],[7,4,0.688],[8,4,0.807],[9,4,0.722],[10,4,0.799],[11,4,0.277],[12,4,0.57],[23,4,0.243],[24,4,0.606],[25,4,0.353],[26,4,0.392],[27,4,0.218],[7,5,0.606],[8,5,0.688],[9,5,0.926],[10,5,0.657],[48,6,0.188],[49,6,0.544],[50,6,0.361],[61,6,0.277],[50,7,0.105],[61,7,0.074],[11,8,0.469],[12,8,0.606],[1,9,0.133],[2,9,0.449],[3,9,0.369],[11,9,0.348],[12,9,0.243],[53,9,0.243],[0,10,0.809],[1,10,0.976],[2,10,0.933],[3,10,0.353],[11,10,0.128],[16,10,0.335],[17,10,0.616],[18,10,0.344],[29,10,0.188],[30,10,0.109],[53,10,0.449],[0,11,0.457],[1,11,0.51],[2,11,0.154],[4,11,0.317],[5,11,0.105],[16,11,0.923],[17,11,1.0],[18,11,0.923],[29,11,0.154],[30,11,0.218],[53,11,0.499],[54,11,0.231],[57,11,0.784],[58,11,0.843],[59,11,0.109],[3,12,0.172],[4,12,0.951],[5,12,0.457],[15,12,0.277],[16,12,0.945],[17,12,1.0],[18,12,0.839],[54,12,0.51],[57,12,0.836],[58,12,0.976],[59,12,0.298],[3,13,0.172],[4,13,0.442],[9,13,0.218],[10,13,0.277],[15,13,0.455],[16,13,0.828],[17,13,0.994],[18,13,0.468],[54,13,0.255],[55,13,0.504],[57,13,0.188],[58,13,0.377],[9,14,0.615],[16,14,0.077],[17,14,0.607],[55,14,0.266],[58,14,0.133],[1,15,0.469],[49,15,0.234],[50,15,0.074],[55,15,0.469],[1,16,0.596],[49,16,0.904],[50,16,0.634],[54,16,0.154],[55,16,0.442],[59,16,0.533],[60,16,0.421],[1,17,0.449],[11,17,0.222],[12,17,0.639],[13,17,0.56],[14,17,0.414],[15,17,0.468],[34,17,0.196],[49,17,0.615],[50,17,0.392],[54,17,0.109],[55,17,0.4],[58,17,0.392],[59,17,1.0],[60,17,0.979],[61,17,0.377],[9,18,0.709],[10,18,0.188],[11,18,0.917],[12,18,1.0],[13,18,0.997],[14,18,0.887],[15,18,0.951],[34,18,0.514],[35,18,0.493],[55,18,0.172],[59,18,0.877],[60,18,1.0],[61,18,0.499],[3,19,0.317],[8,19,0.243],[9,19,0.942],[10,19,0.625],[11,19,1.0],[12,19,1.0],[13,19,1.0],[14,19,1.0],[15,19,0.884],[34,19,0.182],[35,19,0.606],[36,19,0.335],[37,19,0.133],[59,19,0.335],[60,19,0.596],[3,20,0.154],[4,20,0.133],[9,20,0.133],[10,20,0.188],[11,20,0.88],[12,20,1.0],[13,20,1.0],[14,20,0.734],[34,20,0.21],[35,20,0.48],[36,20,0.828],[37,20,0.653],[3,21,0.109],[4,21,0.407],[11,21,0.074],[12,21,0.428],[13,21,0.581],[14,21,0.133],[25,21,0.077],[34,21,0.182],[35,21,0.188],[36,21,0.62],[37,21,0.344],[3,22,0.544],[4,22,0.994],[5,22,0.883],[6,22,0.86],[25,22,0.077],[34,22,0.555],[35,22,0.836],[36,22,0.4],[37,22,0.188],[38,22,0.172],[61,22,0.407],[62,22,0.246],[63,22,0.942],[64,22,0.814],[3,23,0.392],[4,23,1.0],[5,23,0.875],[6,23,0.848],[25,23,0.182],[28,23,0.202],[29,23,0.842],[30,23,0.371],[34,23,0.457],[35,23,0.671],[36,23,0.625],[37,23,0.802],[38,23,0.914],[39,23,0.175],[47,23,0.413],[54,23,0.074],[61,23,0.196],[62,23,0.505],[63,23,0.54],[64,23,0.519],[4,24,0.62],[5,24,0.445],[6,24,0.077],[25,24,0.825],[26,24,0.684],[27,24,0.204],[28,24,0.234],[29,24,0.807],[30,24,0.468],[36,24,0.109],[37,24,0.133],[38,24,0.243],[46,24,0.679],[47,24,0.746],[53,24,0.109],[54,24,0.266],[62,24,0.385],[25,25,0.361],[26,25,0.945],[27,25,0.973],[28,25,0.815],[29,25,0.522],[46,25,0.897],[47,25,0.414],[54,25,0.266],[18,26,0.73],[19,26,0.857],[26,26,0.188],[27,26,0.601],[28,26,0.802],[29,26,0.904],[30,26,0.449],[45,26,0.475],[46,26,0.671],[18,27,0.428],[19,27,0.538],[45,27,0.128],[42,28,0.077],[43,28,0.527],[44,28,0.255],[63,28,0.154],[65,28,0.172],[66,28,0.172],[41,29,0.308],[42,29,0.474],[43,29,0.109],[50,29,0.077],[65,29,0.204],[66,29,0.734],[14,30,0.133],[15,30,0.713],[16,30,0.549],[41,30,0.204],[60,30,0.243],[61,30,0.243],[66,30,0.836],[67,30,0.428],[14,31,0.074],[15,31,0.842],[16,31,1.0],[17,31,0.848],[18,31,0.21],[48,31,0.182],[49,31,0.105],[60,31,0.535],[61,31,0.616],[62,31,0.124],[66,31,0.781],[67,31,0.234],[16,32,0.939],[17,32,0.989],[18,32,0.298],[38,32,0.109],[39,32,0.419],[40,32,0.462],[41,32,0.428],[42,32,0.077],[44,32,0.298],[45,32,0.514],[46,32,0.56],[47,32,0.555],[48,32,0.4],[58,32,0.109],[60,32,0.662],[61,32,0.077],[66,32,0.077],[15,33,0.522],[16,33,0.671],[17,33,0.593],[43,33,0.527],[44,33,0.533],[46,33,0.218],[47,33,0.784],[48,33,0.63],[57,33,0.154],[58,33,0.361],[60,33,0.684],[62,33,0.196],[63,33,0.697],[64,33,0.929],[65,33,0.344],[14,34,0.154],[15,34,0.951],[16,34,0.936],[17,34,0.914],[18,34,0.353],[23,34,0.154],[42,34,0.51],[43,34,1.0],[44,34,0.994],[45,34,0.348],[46,34,0.499],[47,34,1.0],[48,34,0.951],[57,34,0.653],[58,34,0.308],[60,34,0.601],[61,34,0.421],[62,34,0.868],[63,34,0.951],[64,34,0.51],[15,35,0.392],[16,35,0.788],[17,35,1.0],[18,35,0.758],[23,35,0.853],[24,35,0.648],[42,35,0.231],[43,35,0.92],[44,35,0.942],[45,35,0.296],[46,35,0.344],[47,35,0.982],[48,35,0.799],[55,35,0.326],[56,35,0.519],[57,35,0.468],[60,35,0.133],[61,35,0.781],[62,35,0.852],[63,35,0.172],[16,36,0.204],[17,36,0.92],[18,36,1.0],[19,36,0.455],[23,36,0.353],[24,36,0.154],[47,36,0.298],[48,36,0.109],[17,37,0.257],[18,37,0.487]]},{"file":"studio/lotus-vertical.png","grid":[10.677,13.454,11.154,16.474,9.602,11.456,8.481,9.653,9.048],"teal":4.004560198102679,"ny":39,"points":[[24,8,0.773],[25,8,0.487],[23,9,0.077],[24,9,0.945],[25,9,0.435],[23,10,0.653],[24,10,0.818],[25,10,0.077],[15,11,0.109],[16,11,0.799],[17,11,0.855],[18,11,0.75],[19,11,0.761],[20,11,0.625],[21,11,0.828],[22,11,0.503],[23,11,0.335],[24,11,0.109],[40,11,0.077],[15,12,0.317],[16,12,0.97],[17,12,1.0],[18,12,1.0],[19,12,1.0],[20,12,0.832],[21,12,1.0],[22,12,0.923],[23,12,0.421],[15,13,0.442],[16,13,0.788],[17,13,0.868],[18,13,0.843],[19,13,0.803],[20,13,0.586],[21,13,0.522],[22,13,0.074],[6,14,0.392],[4,15,0.267],[5,15,0.728],[6,15,0.784],[20,15,0.128],[21,15,0.234],[22,15,0.071],[26,15,0.074],[27,15,0.246],[28,15,0.101],[3,16,0.255],[4,16,0.172],[5,16,0.128],[6,16,0.133],[18,16,0.154],[19,16,0.48],[20,16,0.576],[21,16,0.4],[27,16,0.133],[28,16,0.277],[3,17,0.326],[4,17,0.516],[5,17,0.287],[11,17,0.074],[12,17,0.565],[13,17,0.648],[14,17,0.615],[15,17,0.414],[17,17,0.196],[18,17,0.63],[19,17,0.188],[22,17,0.234],[28,17,0.222],[29,17,0.109],[2,18,0.769],[3,18,0.951],[4,18,0.988],[5,18,0.893],[11,18,0.745],[12,18,1.0],[13,18,1.0],[14,18,0.997],[15,18,0.982],[16,18,0.255],[17,18,0.128],[19,18,0.109],[20,18,0.077],[21,18,0.765],[22,18,0.457],[23,18,0.298],[24,18,0.133],[28,18,0.166],[58,18,0.172],[59,18,0.077],[1,19,0.657],[2,19,1.0],[3,19,0.734],[4,19,0.288],[5,19,0.569],[10,19,0.421],[11,19,1.0],[12,19,1.0],[13,19,1.0],[14,19,1.0],[15,19,0.777],[19,19,0.231],[20,19,0.62],[21,19,0.799],[22,19,0.584],[23,19,0.773],[40,19,0.298],[41,19,0.57],[42,19,0.549],[43,19,0.188],[58,19,0.109],[1,20,0.863],[2,20,0.9],[3,20,0.277],[4,20,0.133],[5,20,0.323],[6,20,0.109],[10,20,0.133],[11,20,0.893],[12,20,1.0],[13,20,0.994],[14,20,0.662],[18,20,0.154],[19,20,0.353],[20,20,0.705],[21,20,0.487],[22,20,0.88],[23,20,0.243],[29,20,0.077],[39,20,0.182],[40,20,0.88],[41,20,0.991],[42,20,1.0],[43,20,0.697],[1,21,0.154],[2,21,0.077],[3,21,0.133],[4,21,0.662],[5,21,0.835],[6,21,0.586],[11,21,0.182],[12,21,0.527],[13,21,0.4],[18,21,0.109],[19,21,0.565],[21,21,0.172],[22,21,0.497],[28,21,0.277],[40,21,0.657],[41,21,0.86],[42,21,0.839],[43,21,0.917],[0,22,0.378],[1,22,0.172],[3,22,0.392],[4,22,0.967],[5,22,0.941],[6,22,0.565],[18,22,0.077],[19,22,0.948],[20,22,0.414],[23,22,0.392],[26,22,0.335],[27,22,0.788],[28,22,0.306],[39,22,0.419],[40,22,0.961],[41,22,0.982],[42,22,0.926],[43,22,1.0],[44,22,0.077],[59,22,0.077],[0,23,0.258],[1,23,0.363],[3,23,0.432],[4,23,0.975],[5,23,0.83],[6,23,0.34],[19,23,0.77],[20,23,0.896],[21,23,0.745],[22,23,0.434],[23,23,0.593],[24,23,0.331],[25,23,0.659],[26,23,0.902],[27,23,0.598],[39,23,0.782],[40,23,1.0],[41,23,1.0],[42,23,1.0],[43,23,0.989],[1,24,0.442],[4,24,0.48],[5,24,0.306],[20,24,0.361],[21,24,0.692],[22,24,0.625],[23,24,0.644],[24,24,0.361],[25,24,0.407],[26,24,0.204],[39,24,0.385],[40,24,0.88],[41,24,1.0],[42,24,1.0],[43,24,0.884],[1,25,0.133],[2,25,0.154],[19,25,0.442],[41,25,0.455],[42,25,0.601],[43,25,0.288],[2,26,0.172],[3,26,0.109],[18,26,0.277],[19,26,0.821],[40,26,0.172],[41,26,0.344],[42,26,0.344],[43,26,0.133],[18,27,0.133],[19,27,0.853],[40,27,0.634],[41,27,0.863],[42,27,0.788],[43,27,0.742],[44,27,0.204],[19,28,0.853],[39,28,0.148],[40,28,0.897],[41,28,0.955],[42,28,0.792],[43,28,0.639],[44,28,0.308],[16,29,0.204],[17,29,0.451],[18,29,0.527],[19,29,0.077],[39,29,0.257],[40,29,0.821],[41,29,0.945],[42,29,0.877],[43,29,0.586],[44,29,0.298],[11,30,0.074],[14,30,0.266],[15,30,0.961],[16,30,1.0],[17,30,1.0],[18,30,0.942],[40,30,0.726],[41,30,0.894],[42,30,0.648],[43,30,0.639],[44,30,0.255],[15,31,0.877],[16,31,1.0],[17,31,1.0],[18,31,0.774],[41,31,0.196],[42,31,0.314],[43,31,0.378],[44,31,0.074],[5,32,0.074],[15,32,0.188],[16,32,0.973],[17,32,0.972],[18,32,0.288],[16,33,0.625],[17,33,0.469]]},{"file":"studio/lotus-horizontal.png","grid":[11.468,8.156,11.724,14.694,6.847,12.6,14.509,8.904,11.099],"teal":1.89056396484375,"ny":39,"points":[[3,8,0.077],[25,14,0.204],[39,14,0.105],[23,15,0.463],[24,15,0.914],[25,15,0.861],[23,16,0.62],[24,16,1.0],[25,16,0.991],[26,16,0.326],[23,17,0.266],[24,17,1.0],[25,17,1.0],[26,17,0.701],[23,18,0.353],[24,18,0.997],[25,18,1.0],[26,18,0.991],[27,18,0.421],[23,19,0.516],[24,19,1.0],[25,19,1.0],[26,19,1.0],[27,19,0.904],[28,19,0.166],[38,19,0.277],[39,19,0.48],[40,19,0.326],[41,19,0.353],[42,19,0.133],[23,20,0.51],[24,20,1.0],[25,20,1.0],[26,20,1.0],[27,20,1.0],[28,20,0.687],[38,20,0.421],[39,20,0.711],[40,20,0.504],[41,20,0.792],[42,20,0.586],[43,20,0.231],[4,21,0.133],[5,21,0.148],[23,21,0.48],[24,21,1.0],[25,21,1.0],[26,21,1.0],[27,21,1.0],[28,21,0.745],[38,21,0.56],[39,21,0.633],[40,21,0.709],[41,21,0.897],[42,21,0.788],[43,21,0.499],[3,22,0.266],[4,22,0.988],[5,22,0.966],[6,22,0.709],[23,22,0.385],[24,22,0.997],[25,22,1.0],[26,22,0.997],[27,22,0.726],[28,22,0.105],[38,22,0.335],[39,22,0.475],[40,22,0.857],[41,22,0.967],[42,22,0.887],[43,22,0.392],[3,23,0.419],[4,23,1.0],[5,23,1.0],[6,23,0.707],[23,23,0.128],[24,23,0.871],[25,23,1.0],[26,23,0.812],[38,23,0.105],[39,23,0.539],[40,23,0.842],[41,23,0.815],[42,23,0.871],[43,23,0.514],[4,24,0.57],[5,24,0.392],[24,24,0.255],[25,24,0.487],[39,24,0.182],[40,24,0.421],[41,24,0.784],[42,24,0.929],[43,24,0.709],[41,25,0.493],[42,25,0.81],[43,25,0.385],[42,26,0.133],[43,26,0.077]]}];
  function connectLotus(article,listen) {
    const panel=article.querySelector('.am-inspect');
    if (!panel) return;
    const buttons=Array.from(panel.querySelectorAll('button[data-pigment]'));
    const captions=Array.from(panel.querySelectorAll('div[id^="am-look-"]:not(#am-look-plates)'));
    let painted=false;
    function reveal(mode) {
      if (mode==='teal'&&!painted) {
        panel.querySelectorAll('.am-look canvas').forEach((canvas,i)=>{
          const context=canvas.getContext('2d');
          if(!context) return;
          context.fillStyle='#146d65';
          for(const [x,y,r] of lotusRecords[i].points){
            context.beginPath();
            context.arc(12*x+6,12*y+6,5.93*r,0,Math.PI*2);
            context.fill();
          }
        });
        painted=true;
      }
      for (const b of buttons) {
        if (mode===b.dataset.pigment) b.setAttribute('aria-current','true');
        else b.removeAttribute('aria-current');
      }
      panel.dataset.amMode=mode;
      for(const block of captions) block.hidden=(block.id!=='am-look-'+mode);
    }
    for (const b of buttons) listen(b,'click',()=>reveal(b.dataset.pigment));
  }

  function body({e,external}) {
    const p = PROJECTS.authorship;
    const kilnPairs = [
      ["studio/painted-01.webp", "studio/fired-01.webp"],
      ["studio/painted-02.webp", "studio/fired-02.webp"],
      ["studio/painted-03.webp", "studio/fired-03.webp"],
      ["studio/painted-04.webp", "studio/fired-04.webp"],
      ["painted-05.webp", "fired-05.webp"],
      ["studio/painted-06.webp", "studio/fired-06.webp"],
      ["studio/painted-07.webp", "studio/fired-07.webp"],
      ["studio/painted-08.webp", "studio/fired-08.webp"]
    ];
    const tileNames = ['Lilies and color planes','Blue landscape','Flowers across blue bands','Koi and green planes','Flowers and a vessel','Lines and color fields','Leaves and looping lines','Flowers and a red grid'];
    const images = (layout,rows) => `<div class="am-plates ${layout}">${rows.map(row=>plate(e,row)).join('')}</div>`;
    const chapter = (number,content) => {
      const [id,,title] = chapters[number-1];
      return `<section class="story-section case-chapter nm-chapter am-chapter" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title"><span aria-hidden="true">0${number}</span>${title}</h2>
        ${content}
      </section>`;
    };
    const notebook = [];
    function note(id,label,title,content) {
      notebook.push(`<template id="am-note-${id}"><header><h3>${e(title)}</h3>
        <button type="button" data-am-close>Close</button></header><div class="am-leaf">${content}</div></template>`);
      return `<button type="button" class="am-text-link" data-am-open="${id}" aria-haspopup="dialog">${e(label)}</button>`;
    }
    // The research is readable in place. The source list is for credits and further reading.
    // The three studio applications and closing experiments share the same
    // brush shapes. Lettering remains selectable and reflows with the copy.
    const paperMark = i => `<svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
              <path class="am-wash" d="${[
                'M10 36Q60 10 141 21T300 12Q368 1 383 38L391 186Q400 260 366 270Q207 289 43 282Q12 281 16 253T10 36Z',
                'M18 11Q60 30 247 13Q382 -3 378 39Q391 120 382 152T392 263Q361 291 230 283Q54 301 14 264Q6 170 18 11Z',
                'M10 52Q15 8 66 20Q156 32 337 12Q395 8 388 67Q395 279 370 282Q296 274 153 288Q18 300 12 250Z'
              ][i]}"/>
              <path class="am-scribble" d="${[
                'M23 105Q27 9 7 21Q113 9 233 18T376 9L383 141M391 222Q408 281 361 276Q247 270 115 288L40 286Q9 286 11 232',
                'M5 174Q12 104 10 18Q65 1 263 16Q385 32 389 3Q375 87 393 227M369 267Q348 283 268 282L90 275Q-6 275 18 209',
                'M16 75Q-1 7 68 10L208 22M259 23Q379 20 372 4Q390 30 380 151L385 269Q334 302 98 275Q2 269 14 293L10 164'
              ][i]}"/>
            </svg>`;
    const thinkers = [
      ['matisse','Henri Matisse','Notes of a Painter','La Grande Revue',1908,'Expression through composition',
        'For Matisse, expression depends on the <strong>position, proportion and spacing</strong> of forms across a surface.',
        'Describe visual relationships','I decide which gaps, proportions and crossings give a painting its character before asking AI to change the subject.'],
      ['boden','Margaret A. Boden','Creativity and Artificial Intelligence','Artificial Intelligence, 103',1998,'Exploration and transformation',
        'Boden distinguishes <strong>exploring a set of possibilities</strong> from altering the constraints that define it.',
        'Set the scope of change','I ask for two kinds of proposal. One develops a composition within my constraints. The other changes the role a form can play.'],
      ['suchman','Lucy A. Suchman','Plans and Situated Actions','Cambridge University Press',1987,'Situated action',
        'Suchman describes plans as resources for action. People <strong>revise their intentions</strong> as a situation unfolds.',
        'Trace a decision','I save my initial intention alongside my response to a draft. An unexpected result can change the question I ask next.']
    ];
    const research = chapter(1,`
      <div class="am-reading-line am-premise">
        <p>I gave AI my earlier paintings hoping it would suggest directions I had overlooked. Some drafts reproduced my palette and composition so faithfully that they left me with little to explore. <strong>A draft I rejected could still change what I wanted to paint.</strong></p>
        <p>The final choice was mine, yet AI could influence <strong>how I judged my own work</strong>. When was I making an unfamiliar idea my own, and when was I adopting the model’s standards? I began looking for evidence of authorship in the decisions between an initial proposal and the marks I painted on clay.</p>
      </div>
      <div class="am-space am-theory">
        <h3>Theoretical framework</h3>
        <div class="am-thinkers">
          <svg class="am-thread" aria-hidden="true" viewBox="0 0 1200 138" preserveAspectRatio="none">
            <path d="M0 83 C102 37 189 45 353 77 S571 117 741 62 S1030 9 1200 68" stroke="#e7c3a3" stroke-width="2"/>
            <path d="M0 86 C122 17 205 62 362 81 S553 104 780 57 S1064 11 1200 64" stroke="#86739c" stroke-width="1.8"/>
            <path d="M0 92 C125 38 241 52 360 75 S603 113 776 74 S1050 15 1200 75" stroke="#88aaa4" stroke-width="1.35"/>
          </svg>
          ${thinkers.map(([id,name,title,venue,year,idea,claim,action,practice],i)=>`
            <article class="am-thinker">
              <div class="am-attribution">
                <div class="am-face am-face-${id}">${picture(e,'process/'+id+(id==='suchman'?'.png':'.jpg'),name,true)}</div>
                <h4>${name}</h4>
                <p><cite>${title}</cite><br>${venue}, <b>${year}</b></p>
              </div>
              <h5>${idea}</h5>
              <p>${claim}</p>
              <div class="am-field-slip am-paint-${i}">${paperMark(i)}
                <h5>${action}</h5><p>${practice}</p>
              </div>
            </article>`).join('')}
        </div>
      </div>
      <div class="am-space am-precedent">
        <h3>Drawing with a machine</h3>
        <p>In Nono Martínez Alonso’s <cite>Suggestive Drawing</cite> (2017), drawing bots respond to a person’s marks. Marc Dunand’s <cite>Collaborative Drawing Machine</cite> (2025) turns a drawn line into a landscape. I wanted to follow the exchange <strong>one turn further</strong>, to see how the machine’s response would change the artist’s next decision.</p>
      </div>
      <section class="am-space am-hci" aria-labelledby="am-hci-title">
        <h3 id="am-hci-title">Human–computer interaction</h3>
        <p>Both the painter and the model can suggest a new direction. <strong>The artist decides which suggestions can shape the next work.</strong></p>
        <div class="am-lenses">
          <article>
            <svg viewBox="0 0 244 112" aria-hidden="true">
              <g transform="rotate(-7 54 57)">
                <path fill="#f8e4bd" d="M20 14L81 11 84 97 20 98Z"/>
                <path fill="#fffaf3" stroke="#73546a" d="M23 82L22 12 85 13 83 102 23 101V86"/>
                <path fill="#e6afbe" d="M29 19H78L77 87 29 86Z"/>
                <path fill="#8d5779" d="M29 54Q42 47 48 29T78 33L77 65 55 57 29 80Z"/>
                <path fill="#759a90" d="M29 76Q36 50 57 59T77 47L77 86 29 86Z"/>
                <path stroke="#775263" d="M42 86Q68 60 53 37M49 76Q33 77 33 55Q45 56 49 76ZM57 61Q70 43 77 48Q69 63 57 61"/>
                <path fill="#f9e3af" stroke="#8e5264" d="M43 33C32 23 51 18 54 28C60 16 71 25 63 35C75 40 63 50 57 42C56 57 42 52 45 43C33 49 29 35 43 33Z"/>
                <path stroke="#9d5275" d="M45 36Q52 28 56 36T48 39Q48 34 53 36"/>
              </g>
              <path stroke="#478583" d="M74 74C110 80 100 31 120 38C132 42 116 67 111 52C107 40 143 29 155 39"/>
              <path fill="#dacbb3" d="M148 41C166 3 230 17 229 57C230 103 161 117 147 80Q139 62 148 41Z"/>
              <path stroke="#765565" fill="#fbefd8" d="M149 34C166 7 213 8 223 43C237 84 183 116 153 88Q129 66 149 34Z"/>
              <path fill="#a6c6b9" d="M151 38Q183 18 214 37L222 52Q189 44 178 75Q166 87 150 74Q137 53 151 38Z"/>
              <path fill="#f1b9b0" d="M148 69Q183 41 214 51Q220 75 196 87Q172 99 148 69"/>
              <path stroke="#745269" d="M164 53C150 48 156 38 165 44C161 29 176 32 172 44C185 38 184 49 174 51C182 63 168 67 167 55L151 68M168 51Q160 46 169 46Q175 46 170 51M155 69C166 61 214 43 213 58C215 73 180 94 155 69ZM156 69Q191 84 211 56M191 55Q186 45 187 31Q198 38 194 54Q198 35 211 38Q209 51 194 53"/>
              <path stroke="#fbf6df" stroke-width="3" d="M155 32Q173 14 198 23M201 26L206 29"/>
            </svg>
            <h4><span>Creativity support tools</span></h4>
            <p class="am-author">Shneiderman, 2007</p>
            <p>Tools can support the artist from gathering material through exploring, testing and sharing ideas.</p>
            <p>My <strong>process archive</strong> connects the photograph and flat study to proposed compositions, rendered drafts, revisions and the tile I repainted and fired.</p>
          </article>
          <article>
            <svg viewBox="0 0 244 112" aria-hidden="true">
              <path stroke="#965c78" d="M14 72C44 94 63 34 87 41Q103 46 91 60"/>
              <path fill="#edd8e1" d="M39 24L156 10 163 86 49 101Z"/>
              <path fill="#f5e7bd" stroke="#805b67" d="M51 94L46 19 158 13 163 38 154 89Z"/>
              <path fill="#fffaf4" stroke="#80596c" d="M61 52L67 13 173 23 167 99 57 89 60 57"/>
              <path fill="#b8d6c9" d="M93 9L137 13 136 26 91 21Z"/>
              <path stroke="#775869" d="M77 32Q97 35 115 35L139 38M76 41L110 44M122 46L147 47"/>
              <path fill="#a5b9a8" d="M72 58Q93 47 108 56T155 57L152 82Q106 72 70 79Z"/>
              <path stroke="#427371" d="M72 65Q85 58 105 66T156 64M72 72Q91 68 109 73T154 73"/>
              <path fill="#fed370" d="M79 63Q82 53 91 56Q95 65 84 67Z M134 66L146 65Q149 72 137 72Z"/>
              <path stroke="#ae602e" d="M75 64Q84 47 93 57T107 69T145 63"/>
              <path fill="#ecc87d" stroke="#794c63" d="M131 87L146 69 209 18 217 28 155 78Z"/>
              <path fill="#b67488" d="M201 25L209 18 217 28 208 35Z"/>
              <path stroke="#784f66" d="M198 28L206 37M202 25L210 34M147 68L155 77M151 72L196 35"/>
              <path fill="#613d55" d="M130 88L136 79 141 84Z"/>
              <path stroke="#97607c" d="M125 91Q122 98 97 95"/>
            </svg>
            <h4><span>Computer as coach</span></h4>
            <p class="am-author">Lubart, 2005</p>
            <p>Lubart describes four roles for a computer in creative work. It can act as a nanny, pen pal, coach or colleague.</p>
            <p>During review, my workbench acts as <strong>a coach</strong>. It helps me notice patterns in my choices. I decide what enters the next prompt. Saving notes never retrains the model.</p>
          </article>
          <article>
            <svg viewBox="0 0 244 112" aria-hidden="true">
              <path fill="#ebb2bd" d="M52 64C22 83 13 36 40 49Q19 14 49 20Q68 20 62 47C87 11 111 56 76 58C106 84 66 97 62 67Q42 98 35 77Z"/>
              <path stroke="#8c536e" d="M31 95Q41 72 55 61C20 82 4 37 41 50C11 9 76 2 61 44C87 10 108 53 74 57C109 73 72 97 62 66C48 97 26 77 46 66M39 28Q55 35 57 57Q35 51 24 58M59 56Q82 44 79 36M58 61Q73 68 75 78"/>
              <path fill="#f8d692" stroke="#ac6556" d="M53 46Q64 42 67 53T54 64Q43 62 45 55T53 46Z"/>
              <path stroke="#b16a83" d="M93 31Q104 12 117 30M88 55Q109 33 130 57M91 70Q100 58 116 68"/>
              <path fill="#9fb9c8" d="M114 65Q134 23 150 41Q186 8 223 52L225 86 121 87Z"/>
              <path fill="#6f919e" d="M132 66Q154 23 178 59Q197 29 224 52L225 83 132 83Z"/>
              <path fill="#ecc4c1" d="M113 84Q121 56 149 62T181 68Q218 45 225 79L225 90 117 91Z"/>
              <path fill="#c77e97" d="M118 88Q158 49 191 76T225 88L225 93Z"/>
              <path stroke="#72526d" d="M115 65Q138 19 164 56M150 39Q180 9 214 47M128 72Q134 45 157 45Q170 45 182 64M174 53Q195 32 226 57M109 81Q128 45 174 72Q194 51 218 66M114 92Q149 52 184 76T224 84M128 92Q156 78 172 88"/>
              <path stroke="#fff9ee" stroke-width="2" d="M156 38Q180 21 199 38M199 57L215 58M134 77L144 73"/>
            </svg>
            <h4><span>Mixed initiative</span></h4>
            <p class="am-author">Deterding et al., 2017</p>
            <p>In a mixed-initiative interface, people and computers take turns proposing, evaluating and revising ideas.</p>
            <p>I asked the model to break petals into arcs. The shapes suggested a change of scale. <strong>I proposed a landscape.</strong> In the next draft, the curves became distant ridges.</p>
          </article>
          <article>
            <svg viewBox="0 0 244 112" aria-hidden="true">
              <path fill="#e2d7e4" d="M23 23L90 11 99 89 32 95Z"/>
              <path fill="#f8f1df" stroke="#7c526c" d="M29 33L30 17 106 22 101 97 28 92Z"/>
              <path fill="#936e8b" d="M37 24L99 27 95 89 34 86Z"/>
              <path fill="#fffaf1" d="M47 45Q67 26 81 43T83 66L90 76 74 72Q55 81 46 64Q41 54 47 45"/>
              <path stroke="#966985" stroke-dasharray="3 4" d="M89 35C124 37 102 79 127 80C145 81 155 55 136 48"/>
              <path fill="#a6cfc3" d="M127 23L223 17 227 88 132 95Z"/>
              <path fill="#588988" d="M127 39C156 5 178 66 224 37L225 56Q181 80 171 61T128 62Z"/>
              <path stroke="#644665" d="M128 42L125 24 223 16 228 90 130 97 128 46M137 34Q155 25 171 37T205 40M142 86Q165 92 180 77T219 70"/>
              <path fill="#fffbef" stroke="#795367" d="M145 50C154 37 171 56 178 61Q189 72 204 64Q201 69 198 70L204 78Q193 79 185 73C167 70 137 68 145 50Z"/>
              <path fill="#ef946b" d="M146 50Q152 42 161 49Q166 60 158 63Q145 60 146 50M172 56Q182 61 185 72L171 69Q163 62 172 56"/>
              <path fill="#fff9ef" stroke="#795367" d="M198 25C218 25 206 48 194 51C177 55 172 50 165 43L152 45 155 40 150 33Q155 32 168 38C187 48 188 28 198 25Z"/>
              <path fill="#e87e55" d="M193 29Q211 20 205 38Q197 46 187 38ZM179 40Q190 46 185 51L174 48Z"/>
              <path stroke="#664c65" d="M160 53Q161 60 157 64M195 32Q195 39 202 41M145 76L158 75M212 48L221 46"/>
              <path stroke="#50374e" stroke-width="3" d="M151 52h.4M200 32h.4"/>
            </svg>
            <h4><span>Research through design</span></h4>
            <p class="am-author">Zimmerman et al., 2007</p>
            <p>Building and testing a prototype can turn an open design question into knowledge others can use.</p>
            <p>In <em>Koi</em>, a single yes or no would erase my choice to <strong>keep only the water</strong>. I built a mask and checked every pixel outside it to verify the water stayed intact.</p>
          </article>
        </div>
      </section>
      <div class="am-hmw am-paper-phrase">
        <h3>How Might We</h3>
        <p>How might we make <em>artistic authorship visible</em> by tracing what AI proposes, how artists respond and <em>what their decisions change in the work</em>?</p>
      </div>`);

    // Adjacent comparisons share a viewing area. Keep their captions, figures
    // and controls together in the DOM so the work remains usable by keyboard.
    const gallery=(id,name,labels,views,current=0)=>`
      <div class="am-studies am-studies-${id}" data-am-chain>
        <div class="am-rounds am-comparison-index" role="group" aria-label="${e(name)}">
          ${labels.map((label,i)=>`<button type="button" data-am-round="${i+1}" aria-controls="am-${id}-panel-${i}" ${i===current?'aria-current="step"':''}>${e(label)}</button>`).join('')}
        </div>
        ${views.map((view,i)=>`<div class="am-page" id="am-${id}-panel-${i}" ${i===current?'':'hidden'}>${view}</div>`).join('')}
      </div>`;
    // A read-only, English version of the workbench's linked comparison.
    // The record is frozen at the artist's review. R39 is a test, never a vote.
    // These are the two archived layout inputs for the runs shown in Compare.
    // The first plate switches from the shared flat reference to the painting.
    const studiesById={
      flat:['sequence/stones-final.jpg','Flat study','','The layered color reference shared by the two renders.'],
      guide32:['study50/layout.png','21 paths','','Overlapping planes with heavy uprights and hatching at lower right.','R32'],
      guide34:['studio/stones-layout-34.png','18 paths','','Tapered uprights and fine crossed lines over a broad gray ground.','R34'],
      source:['studio/stones-original.jpg','My painting','','Translucent blues and pinks crossed by dark lines in the original painting.'],
      R32:['studio/stones-a.png','Kept','kept','Fine diagonals cross a sloping ochre band between planes of blue and violet.'],
      R34:['studio/stones-b.png','Set aside','declined','Scattered black strokes cross a hazy blue and violet ground.'],
      R39:['studio/stones-test.png','Unrated','open','A test revision with broader planes and a dark diagonal across the lower half.']
    };
    const benchSteps=[
      ['Guides','lines and color',['flat','guide32','guide34'],
        'The flat study supplies the shared palette. Gemini proposed <strong>two arrangements</strong> of the planes and hatching. Both the prompt and the drawing change between these runs.'],
      ['Compare','keep the rhythm',['source','R32','R34'],
        'I chose R32 before seeing the measurements. Its diagonals <strong>connect the color planes</strong>. In R34, the marks fragment the composition and the ground loses definition.'],
      ['Inspect','follow the lines',['source','R32','R34'],
        'In the lower right, the lines in R32 connect pink and ochre. In R34, similar marks sit in a blue haze. My code measured <strong>how often lightness changed sharply</strong>. I judged how the marks connected the shapes.'],
      ['Revise','try wider planes',['source','R34','R39'],
        'I tested a new prompt and layout for broader planes. With the same starting noise, the share of sharp contrasts fell from 5.82% to <strong>3.79%</strong>. R39 remains an unreviewed test.']
    ];
    function reviewPlate(id,inspect){
      const [file,label,tone,alt,run]=studiesById[id];
      const number=run || (id.startsWith('R')?id:'');
      const title=(number?number+', ':'')+label;
      const img=picture(e,file,alt);
      const rate={R32:'3.94%',R34:'5.82%'}[id];
      return `<figure class="am-desk-plate" data-study="${id}">
        <div class="am-plate-field">
          ${inspect?`<button class="am-scan" type="button" aria-label="Inspect ${e(title)}" aria-describedby="am-scan-help">
            ${img}<span aria-hidden="true" class="am-aperture"></span>
          </button>`:`<button class="am-image" type="button" data-am-image data-am-label="Cliff Face, ${e(title)}" aria-label="Enlarge ${e(title)}">${img}</button>`}
        </div>
        ${inspect?`<div class="am-sample" aria-hidden="true">${img}</div>`:''}
        <figcaption>
          <span class="am-choice ${tone}">${inspect&&rate?rate:label}</span>
          ${number?`<span class="am-id">${number}</span>`:''}
        </figcaption>
      </figure>`;
    }
    const desk=`<section class="am-desk am-small-space" id="authorship-stones" data-am-chain aria-labelledby="am-desk-heading">
      <header class="am-desk-top">
        <div>
          <h3 id="am-desk-heading"><em>Cliff Face</em> in the workbench</h3>
          <p class="am-ledger">Two proposals, one reference and the same starting noise</p>
        </div>
        <div class="am-desk-steps" role="group" aria-label="Views of the saved experiments">
          ${benchSteps.map(([name],i)=>`<button type="button" data-am-round="${i+1}" aria-controls="am-desk-${i}" ${name==='Compare'?'aria-current="step"':''}><span>${name}</span></button>`).join('')}
        </div>
      </header>
      <div class="am-desk-view">
        ${benchSteps.map(([name,mark,files,comment],i)=>`<div id="am-desk-${i}" class="am-notesheet" role="group" aria-label="${name} studies" ${name==='Compare'?'':'hidden'}>
          ${name==='Inspect'?'<p class="am-scan-help" id="am-scan-help">Tap a painting or use the arrow keys to move all three close-ups.</p>':''}
          <div class="am-desk-plates">${files.map(id=>reviewPlate(id,name==='Inspect')).join('')}</div>
          <div class="am-desk-comment"><span class="am-desk-ink" aria-hidden="true">${studioHandwriting(i,mark)}</span><p>${comment}</p></div>
          ${name==='Guides'?'<p class="am-parameters">Shared settings <span>Starting noise (seed) 806423</span><span>IP-Adapter 0.60</span><span>ControlNet 0.50</span></p>':''}
          ${name==='Inspect'?'<p class="am-parameters">I counted adjacent pixel pairs at least 12 lightness units (L*) apart, horizontally and vertically. The percentages cover the whole image.</p>':''}
        </div>`).join('')}
      </div>
    </section>`;

    // A sketch of the operations, separate from the historical plates. Each
    // branch uses the same shapes, so changes of role are visible at a glance.
    const fieldSketch = `
      <path fill="#e9b4be" d="M14 24Q39 13 83 25Q68 33 72 50L57 76L18 66Z"/>
      <path fill="#a1cfbf" d="M46 23Q90 15 117 21L122 69Q94 85 59 78L64 47Z"/>
      <path fill="#527e78" opacity=".88" d="M63 44Q71 14 104 25Q112 38 86 53L76 42L73 55Z"/>
      <path fill="#975172" fill-opacity=".85" d="M22 55Q24 31 55 33Q66 48 43 58L41 48L35 61Z"/>
      <path fill="#ffdb81" d="M50 61L82 49L97 72L60 77Z"/>
      <path stroke="#65485f" d="M91 31Q69 44 61 84M40 41Q45 51 38 73M14 47C52 70 57 23 95 43S126 58 120 33"/>
      <path stroke="#fffcf4" stroke-width="2" d="M17 39Q52 33 50 46Q45 62 69 70M95 46L101 34M92 46L97 34"/>`;
    const sketch = (content)=>`<svg aria-hidden="true" viewBox="0 0 140 106" focusable="false" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <g stroke="none">${content}</g>
    </svg>`;
    const paper = `<path fill="#fffcf5" stroke="#745368" d="M12 89L9 16Q42 10 124 13L129 86Q88 90 12 89M14 93Q64 90 117 91"/>`;
    const outline = `<path stroke="#795f70" stroke-width="1.3" d="M20 77C44 74 59 23 119 35M18 87Q40 92 73 58T119 55M46 49Q67 56 76 25M76 81Q88 61 114 70"/>`;
    const stations=[
      ['source','authorship-reading','My painting','Photograph the work',`
        <path fill="#f4e3df" d="M16 65Q5 26 48 13Q110-3 120 45Q132 86 80 91Q22 94 16 65"/>
        <g stroke="#765361" stroke-width="1.45" fill="#f0d3ac">
          <path d="M32 100L61 6L67 6L37 100M100 101L72 6L78 5L105 100ZM66 6L68 88L73 86L72 3Z"/>
          <path fill="#fffbef" d="M20 18L114 13L117 73L23 79Z"/>
          <path d="M17 79L122 73L122 77Q83 78 18 83Z"/>
        </g>
        <g transform="translate(14 6) rotate(-3 68 50) scale(.78 .88)">
          ${fieldSketch}
          <path stroke="#9a506d" stroke-width="3.3" opacity=".72" d="M14 31L36 24M20 43L46 34M23 51L55 38M34 53L50 46M46 32L61 26M20 60L30 63M64 73L73 72M85 80L115 64"/>
          <path stroke="#316c69" stroke-width="2.6" d="M26 70Q47 29 63 27M37 63L53 47M58 50L77 26M61 57L86 28M94 62L112 39M107 63L119 46M110 66L121 54"/>
          <path stroke="#ffe39c" stroke-width="3" d="M45 55L74 70M59 55L72 59M80 68L93 72M15 37L25 36"/>
          <path stroke="#fdf6e1" d="M12 56L41 61M101 42L114 26M108 42L119 30M24 31L41 25M45 28L61 22"/>
        </g>
        <g stroke="#754c60" stroke-width="1.25" transform="rotate(34 111 65)">
          <path fill="#eba156" d="M108 46L115 46Q115 102 111 104Q107 101 108 46Z"/>
          <path fill="#f9edcf" d="M107 45L115 46L115 57L108 57Z"/>
          <path fill="#89415b" d="M107 45C101 36 110 31 108 23Q121 35 115 46Z"/>
          <path stroke="#f6b4ac" d="M109 40L111 32"/>
        </g>`],
      ['study','authorship-translate','Flat study','Check shapes and colors',`
        <path fill="#daebe7" d="M11 19L134 15L129 95L7 92Z"/>
        <path fill="#fffdf6" stroke="#5e545e" stroke-width="1.4" d="M6 12Q69 10 128 12L129 90L5 89ZM6 23L127 22M93 23L94 89"/>
        <path stroke="#925377" stroke-width="3" d="M13 17h.6M19 17h.6M25 17h.6"/>
        <path fill="#eab3bd" d="M11 30H65L48 81L11 70Z"/>
        <path fill="#9acebb" d="M42 30H87V71L59 82L51 60Z"/>
        <path fill="#4a7c77" d="M43 54Q47 29 79 33L67 57L58 49L55 61Z"/>
        <path fill="#975172" d="M16 63Q14 39 41 40Q47 54 34 63L30 55L23 67Z"/>
        <path fill="#ffdb81" d="M33 66L58 54L74 77L40 82Z"/>
        <path stroke="#67405c" stroke-width="1.4" d="M11 54Q24 68 47 51T86 55M27 47L22 75M42 83Q49 49 67 39"/>
        <path fill="#eab3bd" d="M101 30H121V41H101Z"/><path fill="#975172" d="M101 44H121V55H101Z"/>
        <path fill="#4a7c77" d="M101 58H121V69H101Z"/><path fill="#ffdb81" d="M101 72H121V83H101Z"/>`],
      ['vertical','authorship-tools','Vertical','Vary the arrangement',`
        <path fill="#dcece5" d="M16 44Q25 2 91 9Q137 14 119 58Q93 110 31 91Z"/>
        <path fill="#b9dace" d="M21 24L112 16L123 90L29 84Z"/>
        <path fill="#448280" d="M24 38Q32 14 60 27L71 57L44 44L47 62Q27 61 24 38M69 76Q84 38 112 49Q124 84 99 76L94 63L88 88Z"/>
        <path fill="#df95aa" d="M77 31Q93 10 114 17Q111 53 72 52L87 36Z"/>
        <path fill="#edbe60" d="M22 61L63 56L83 80L27 83Z"/>
        <path stroke="#66415b" stroke-width="1.4" d="M11 73C60 82 67 17 100 36S89 68 132 66M19 32C8 73 73 21 56 86M42 39L66 94M107 24Q86 33 72 77"/>
        <path stroke="white" stroke-width="2.4" d="M74 54L102 63M51 42L56 34M54 46L61 35"/>`],
      ['horizontal','authorship-tools','Horizontal','Change a form’s role',`
        <path fill="#f4e5eb" d="M6 62Q18 22 51 14Q122 13 135 77Q97 112 20 83Z"/>
        <path fill="#efb2b9" d="M13 41L59 18L82 41L111 26Q123 35 129 56L93 84L24 87Z"/>
        <path fill="#669b92" d="M9 47Q34 41 68 66Q100 28 123 47L128 66Q50 58 34 86L13 79Z"/>
        <path fill="#f5ce79" d="M45 86Q50 56 107 42L86 59L79 76Z"/>
        <path fill="#965370" d="M91 85Q103 59 127 52L133 78Z"/>
        <path stroke="#6b3e54" d="M8 41Q42 33 70 60Q97 28 122 47M18 87Q44 58 108 43M66 68Q96 38 117 51M18 49L44 62M16 54L35 64M21 59L30 66"/>
        <path stroke="#fff9ee" stroke-width="1.8" d="M120 51Q81 40 74 61T25 54M29 80Q71 43 83 64"/>`],
      ['render','authorship-models','Local render','ComfyUI combines inputs',`
        <path fill="#e6e0ee" d="M29 6L138 17L125 84L22 95Z"/>
        <g transform="translate(9 -4) rotate(5 70 53)">${paper}${outline}</g>
        <g transform="translate(-4 7) rotate(-4 70 53)">${paper}
        <path fill="#c6dfd4" d="M16 20L120 16L122 81L19 86Z"/>
        <path fill="#c47791" d="M16 49Q43 69 89 32L121 53L122 75L79 83L18 74Z"/>
        <path fill="#f2ca74" d="M25 84Q41 68 117 34Q99 57 98 82Z"/>${outline}
        <path stroke="#fdfbf0" stroke-width="2" d="M18 73Q68 65 88 37Q106 21 119 26M80 57L103 61M77 62L100 66"/>
        </g>`],
      ['review','authorship-workbench','My review','Keep, revise or stop',`
        <g transform="rotate(-4 65 53)">${paper}
        <path fill="#b8dcd0" d="M20 21L64 16L65 80L20 81Z"/>
        <path fill="#e8b1c1" d="M74 21L116 22L119 82L73 82Z"/>
        <path fill="#518680" d="M19 57L63 31L61 69L19 79M74 46L114 32L119 63L74 80"/>
        <path fill="#f7d47c" d="M19 76Q48 52 65 57L61 66L20 80M77 75Q93 54 118 44L117 60L83 77"/>
        <path stroke="#764460" d="M19 56L61 29M74 49L115 32M76 61Q87 40 116 30M77 70Q96 50 112 49"/>
        </g>
        <g stroke="#9d4539" stroke-width="1.7"><path d="M108 26C75 31 62 75 96 81C125 86 146 32 110 27C100 23 89 28 83 36"/>
        <path fill="#fcf2de" d="M79 81L85 70L125 16L131 20L91 76Z"/><path fill="#ab4938" d="M86 71L125 16L132 21L91 76M80 80L83 75L85 78Z"/></g>`],
      ['fire','authorship-clay','Fired clay','Repaint by hand and fire',`
        <path fill="#ebd5bc" d="M29 55C31 18 68 8 91 18C134 38 115 101 74 100C44 99 29 82 29 55Z"/>
        <circle cx="68" cy="51" r="45" fill="#faf1d8" stroke="#8b573d" stroke-width="1.3"/>
        <path fill="#72a89b" d="M27 55C35 42 55 35 75 42Q92 46 109 33C117 86 73 99 45 84Z"/>
        <path fill="#e6aaac" d="M32 38Q40 10 71 12Q85 18 93 32Q54 26 32 38M44 78L78 47L105 58Q86 99 44 78"/>
        <path fill="#f2c75d" d="M29 58Q55 64 105 34Q83 56 41 76Z"/>
        <path stroke="#7f4b55" stroke-width="1.25" d="M31 57Q83 29 100 33M32 58Q53 78 105 34M48 82Q67 61 112 52M49 19C102 -7 140 77 80 91C45 96 20 66 28 40"/>
        <path stroke="#fffdf2" stroke-width="2" d="M36 37Q46 25 52 29M39 45Q43 36 53 35M36 61L72 54"/>`]
    ];
    const protocol = note('skill','Read my Gemini skill','My instructions for Gemini',`
      <div data-am-library>
        <p role="status" class="am-doc-loading">Loading instructions…</p>
        <div class="am-doc-layout" hidden>
          <div class="am-doc-rail" id="am-documents">
            <div class="am-doc-index" role="group" aria-label="Instruction documents"></div>
            <nav class="am-doc-toc" aria-label="Sections of the painting protocol"></nav>
          </div>
          <article class="am-doc-page" id="am-document" aria-labelledby="am-document-title">
            <div class="am-doc-tools">
              <div class="am-languages" role="group" aria-label="Document language">
                <button type="button" data-language="en" aria-controls="am-doc-copy">English translation</button>
                <button type="button" data-language="zh-Hans" aria-controls="am-doc-copy">Chinese original</button>
              </div>
              <span class="am-original-en" hidden>English original</span>
              <a class="am-file" data-am-document download></a>
            </div>
            <span role="status" class="am-doc-announcement"></span>
            <h4 class="am-doc-name" id="am-document-title"></h4>
            <p class="am-doc-context"></p>
            <div class="am-doc-copy" id="am-doc-copy"></div>
          </article>
        </div>
      </div>`);
    const workflow = chapter(2,`
      <div class="am-reading-line">
        <p>I separated <strong>reading a painting, proposing a change and judging the result</strong>. If a draft loses a relationship I value, I can return to the step where it disappeared.</p>
        <p>I wrote and tested a <strong>Gemini skill</strong> on my own paintings. Its instructions guide the first color study. A separate brief asks Gemini to propose compositions and write an image prompt for each.</p>
        <div class="am-sources-inline am-skill-link">${protocol}<span>Painting protocol, line and color tests, and composition brief</span></div>
      </div>
      <nav class="am-tree" aria-label="Workflow diagram, open a stage">
        <svg class="am-bough am-wide" aria-hidden="true" viewBox="0 0 1200 420" preserveAspectRatio="none">
          <path d="M135 162Q205 142 267 167M342 165C445 171 386 61 450 58M345 166C447 173 372 265 454 260M545 59C630 48 577 165 649 163M552 262C634 263 575 161 652 166M751 167Q799 156 851 165M957 165Q999 156 1048 165"/>
          <path class="am-branch-color" d="M353 171C446 165 385 75 453 63M555 60C617 60 584 155 646 157M744 161Q815 165 869 156"/>
          <path class="am-branch-back" d="M904 280C935 354 817 344 815 320C814 288 872 343 778 376Q738 390 693 387M503 387C364 400 243 372 291 281M274 299Q283 290 291 281L294 308"/>
        </svg>
        <svg class="am-bough am-narrow" aria-hidden="true" viewBox="0 0 360 700" preserveAspectRatio="none">
          <path d="M116 66Q163 51 223 65M269 157C266 186 113 155 91 205M269 157Q265 169 273 198M89 337C90 355 190 365 269 337M179 353Q94 348 90 379M121 409Q189 390 241 411M269 512Q276 574 212 598"/>
          <path class="am-branch-back" d="M320 419Q361 421 359 315M359 194Q364 69 331 66M343 60L331 66L344 74"/>
        </svg>
        ${stations.map(([key,to,title,caption,glyph])=>`<a class="am-bud am-bud-${key}" href="${chapterHref(to)}" aria-controls="${to}">
          ${sketch(glyph)}<strong>${title}</strong><span>${caption}</span>
        </a>`).join('')}
        <span class="am-tree-note am-desk-ink" aria-hidden="true">${studioHandwriting(0,'revise the plan')}</span>
      </nav>
      <p class="am-tree-caption">I can edit the prompt, drawing or render before choosing what to repaint on clay.</p>`);

    const crops = [
      ['The whole painting','Upper left, a long arc connects the two darker heads. Lower left, a few short marks suggest the smaller bird.',0,0,1],
      ['At the eye','Crossed strokes gather around the eye. The blue-green field beside it stays open.',31,24,3.85],
      ['Along the neck','The long curve breaks. Shorter strokes pick it up and leave the color underneath visible.',19,42,3.85]
    ];
    const tests = [
      ['studio/stones-original.jpg','Original','Fine diagonals cross a violet wash. Blue shows through.'],
      ['process/stones-first.jpg','First study','The dark bands remain, but most of the fine lines disappear.'],
      ['process/stones-retest.jpg','Line test','The diagonals return, but the violet becomes a single flat color.'],
      ['sequence/stones-final.jpg','Layer test','I kept this version. The lines stay visible as violet shifts over blue and pink.']
    ];
    const reading = chapter(3,`
      <div class="am-reading-line" id="authorship-translate" role="group" aria-labelledby="am-translation-method">
        <h3 id="am-translation-method">Translating paint into flat color</h3>
        <p>I use a flat color study to <strong>compare new compositions without asking AI to imitate every brushstroke</strong>. Drawing on Matisse, I first preserve the placement, proportions and spacing that give the original its rhythm.</p>
        <p>I ask Gemini to merge similar colors without moving the forms. I compare the study with my painting and decide <strong>which lines, gaps and overlaps carry its structure</strong>. I use the same revised study for vertical and horizontal exploration.</p>
      </div>
      <div class="am-space am-trial" role="group" aria-labelledby="am-translation-title">
        <h4 class="am-example-title" id="am-translation-title"><em>After Sophia Yang: Cliff Face &nbsp;·&nbsp; No. 04</em>Preserving lines and layers</h4>
        <p class="am-trial-rule">My first rule preserved lines that cross color boundaries. The diagonals returned, but the violet wash became uniform. I added a second rule to sample <strong>each region’s midtone</strong> so the blue and pink underneath remained distinct.</p>
        <div class="am-strata">
          ${tests.map(([file,title,desc])=>`
            <figure class="case-figure am-figure">
              <button type="button" class="am-image" data-am-image data-am-label="Cliff Face, ${title.toLowerCase()}" aria-label="Enlarge Cliff Face, ${title.toLowerCase()}">
                <span class="am-test-paint">${picture(e,file,desc)}<i aria-hidden="true"></i></span>
                <span class="am-magnified" aria-hidden="true">${picture(e,file,'')}</span>
              </button>
              <figcaption><strong>${title}</strong> ${desc}</figcaption>
            </figure>`).join('')}
        </div>
      </div>
      <div class="am-space" id="am-line">
        <h3>Reading line and color</h3>
        <p>I describe a line by its <strong>direction, length, spacing and endpoints</strong>. For color I look at lightness, intensity and how one layer affects another. Before proposing a rule for the next image, I look for <strong>another occurrence or a counterexample</strong> in the same work.</p>
      </div>
      <div class="am-space am-line-analysis">
        <h4 class="am-example-title"><em>After Sophia Yang: Swan Lake &nbsp;·&nbsp; No. 08</em>Where a contour breaks</h4>
        <p>Short strokes cross to darken the eye and beak. At the neck, I let the contour break so the bare paper completes the curve.</p>
        <div class="am-plates am-three am-swan-samples am-small-space">
          ${crops.map(([name,desc,x,y,zoom],i)=>`<figure class="case-figure am-figure">
            <button class="am-image" type="button" data-am-image data-am-label="Swan Lake, ${name}" aria-label="Enlarge Swan Lake, ${name.toLowerCase()}">
              <span class="am-detail" style="--detail-left:${-x*zoom}%;--detail-top:${-y*zoom}%;--detail-scale:${zoom*100}%">${picture(e,'process/swan-paper.jpg',desc)}${i?`<i class="am-window" aria-hidden="true" style="left:${(((i===1?484:374)-20)/1200*100-x)*zoom}%;top:${(((i===1?396:665)-20)/1191*100-y)*zoom}%;width:${40/1200*zoom*100}%;height:${40/1191*zoom*100}%"></i>`:'<i class="am-eye-frame"></i><i class="am-neck-frame"></i>'}</span>
            </button><figcaption>${name}</figcaption>
          </figure>`).join('')}
        </div>
        <p class="am-example-copy">Dark marks cover <strong>45.8% of the sample near the eye</strong> and <strong>5.0% at the neck</strong>. That contrast gave me a specific instruction for a new drawing. Let strokes gather at the turn of a form and leave parts of the contour open.</p>
        <p class="am-note">Each sample spans 40 × 40 units on a 1,200 × 1,191 grid. I counted pixels with CIELAB lightness below 25 in the corresponding areas of the full photograph. The two larger frames on the full painting show the areas I enlarged.</p>
      </div>
      <div class="am-space" id="am-value">
        <h4 class="am-example-title"><em>Color study</em>Value, intensity and overlap</h4>
        <p>I describe color in <strong>CIELAB</strong>, a color space that separates lightness from color. Move the controls to see which relationship changes. These diagrams use illustrative colors. The measurements below come from the paintings.</p>
        ${colorBench()}
      </div>
      <div class="am-space am-proof">
          <div class="am-columns am-cue">
            <h3>Review before generation</h3>
            <p>A color shift in the reference can carry into every proposal. Before generation, I compare the study with my original and can <strong>adjust a color range, revise the instructions or return to an earlier version</strong>. Saving both versions lets me test how a correction affects the next image.</p>
          </div>
          <h4 class="am-example-title am-small-space"><em>After Sophia Yang: Withered Lotus &nbsp;·&nbsp; No. 09</em>Adjusting the midtones</h4>
          <p>Much of the gray ground had fallen into shadow. I wrote a lightness curve that treated the gray separately from teal and pale green. It restored the proportion of midtones. I tested <strong>both references</strong> with the same composition in the rendering stage.</p>
          <div class="am-plates am-three am-value-strip am-small-space">
            ${[
              ['lotus-source.jpg','Photograph',63.2,'Pale loops and broken green strokes against gray brushwork.'],
              ['studio/lotus-flat.jpg','Flat study',15.4,'Dark gray replaces the middle values behind the leaves.'],
              ['process/lotus-corrected.png','Adjusted study',65.1,'The spaces between the pale leaves return to a softer gray.']
            ].map(([file,name,pct,alt])=>`<figure class="case-figure am-figure">
              <button class="am-image" data-am-image type="button" data-am-label="Withered Lotus, ${name.toLowerCase()}" aria-label="Enlarge Withered Lotus, ${name.toLowerCase()}">${picture(e,file,alt)}</button>
              <figcaption><span>${name}</span><strong>${pct}% midtones</strong></figcaption>
            </figure>`).join('')}
          </div>
          <p class="am-note">Midtones are pixels in the middle lightness range. I counted pixels with 35 ≤ L* &lt; 75 across each full image. L* runs from black at 0 to white at 100.</p>
      </div>`);
    const studies = [
      ['Scale','From petals to a landscape','Horizontal',
        'I asked the model to keep the pink and blue-gray contrast as it broke the petals into arcs. The fragments suggested a change of scale. <strong>I proposed a landscape.</strong> I kept the repeated arcs where the pink foreground gives way to smaller, distant ridges.',[
        ['decisions/painting.jpg','After Sophia Yang · No. 07','Pink and orange flowers on blue-gray.'],
        ['decisions/abstract.png','Petals become arcs','Curved fragments preserve the contrast.'],
        ['decisions/landscape.png','Arcs become ridges','A sweep of pink opens onto distant hills.']]],
      ['Density','Fewer stems, still curling','Vertical',
        'When I asked for fewer vines, the curls and leaves disappeared too. I specified which kinds of marks I wanted to keep. <strong>The curls returned beside the small grid.</strong> That revision changed the density and kept the character of the line.',[
        ['decisions/vines.jpg','Curls disappear','Long stems with few leaves.'],
        ['decisions/curls.png','Curls return','Small curling lines and leaves return along the right.']]],
      ['Line','A boundary or a stem','Horizontal request',
        'I asked the lines to define the edges of the colored areas. The stems broke apart and the flowers moved. I liked the new spacing, but <strong>the lines still connected the flowers</strong>. The requested change of function never happened.',[
        ['decisions/fragments.png','A stem breaks','A blue branch splits into several shapes.'],
        ['decisions/intervals.png','The flowers move','Thin lines connect flowers to scattered petals.']]],
      ['Sequence','Developing a new subject','Horizontal, then vertical',
        'I let the rounded edges of fruit become folds. Once I accepted the change, <strong>the fold became my new starting point.</strong> I could develop how it turned and where the dark surface met the pink ground.',[
        [p.sections[0].images[0].src,'After Sophia Yang · No. 01','Rounded fruit and dark leaves on pink.'],
        [p.sections[0].images[1].src,'Fruit becomes folds','Dark folds against pink.'],
        [p.sections[0].images[2].src,'A larger curve','The folds gather around a dark curve.']]]
    ];
    // One shared first image per starting direction. The two continuations
    // have different reference histories. Round numbers index saved outputs.
    const floralRecords = [
      {
        id:'hvhv', first:'Horizontal', heading:'From petals to bands',
        firstAlt:'Pale contours separate undulating rose, olive and violet bands.',
        observations:[
          ['Vertical','A pale pink opening narrows to a seam between folded bands.','The bands curl around a small spiral in the left half.','A pale line that once enclosed a petal now separates two bands. With the previous study alone, a channel opens at the top. With the painting in view, a small curl interrupts the bands at left.'],
          ['Horizontal','An open pink field sits above two slopes meeting in a dark valley.','Olive and pink bands continue across the surface around a magenta curl.','The channel deepens into a valley in the first branch. In the second, my eye can still travel across the width of the image along an olive band.'],
          ['Vertical','Folded bands of paint descend toward a dark central valley.','Pale contours gather around small flower shapes threaded through the bands.','The valley from round two still organizes the first image. In the second, pale lines close around small clusters again. I can recognize flowers by what the line encloses.']
        ]
      },
      {
        id:'vhvh', first:'Vertical', heading:'From a cluster to an opening',
        firstAlt:'A diagonal cluster of flowers with green leaves and curling pale lines.',
        observations:[
          ['Horizontal','Rose and olive marks collect in a column near the middle.','A slanting cluster of flowers separates open pink fields.','The first branch gathers the flowers into a column. The other tilts a cluster across the middle, leaving pink above and below it.'],
          ['Vertical','A central column of green, red and cream flowers.','A diagonal cluster runs between two large pink openings.','The column barely moves. In the second branch, two areas of pink widen on opposite sides of the diagonal. The spaces around the flowers begin to determine their shape.'],
          ['Horizontal','The flowers remain closely grouped along a central axis.','Two garlands enclose a continuous band of empty pink.','The first branch barely shifts across three rounds. In the second, the upper and lower garlands leave a strip of pink between them. My eye follows that opening across the image.']
        ]
      }
    ];
    const sequence = ({id,first,heading,firstAlt,observations})=>`
      <article class="am-chain" data-am-chain>
        <div class="am-chain-images">
          ${images('am-parents',[
            ['study50/painting.webp','Original painting','Pale contours catch on the edges of pink and yellow flowers among green leaves.'],
            ['study50/'+id[0]+'1-shared.webp','First '+first.toLowerCase()+' study',firstAlt]
          ])}
          ${observations.map(([move,left,right],i)=>`<div class="am-endpoints" id="am-${id}-${i+2}" ${i===2?'':'hidden'}>
            ${images('am-descendants', [
              ['study50/'+id+'-last-'+(i+2)+'.webp','Previous image only',left],
              ['study50/'+id+'-both-'+(i+2)+'.webp','Previous image and original',right]
            ])}
          </div>`).join('')}
        </div>
        <div class="am-chain-notes">
          <h5>${heading}</h5>
          <div class="am-rounds" role="group" aria-label="${first} start, choose a round">
            ${observations.map((_,i)=>`<button type="button" data-am-round="${i+2}" aria-controls="am-${id}-${i+2} am-${id}-reading-${i+2}" ${i===2?'aria-current="step"':''}>Round ${i+2}</button>`).join('')}
          </div>
          <div aria-live="polite" aria-atomic="true">${observations.map(([move,,,note],i)=>`
            <div id="am-${id}-reading-${i+2}" class="am-observation" ${i===2?'':'hidden'}>
              <p><strong>${move} request</strong> ${note}</p>
            </div>`).join('')}</div>
        </div>
      </article>`;
    const reviewed = [
      ['painting','Original','Dense clusters of flowers cover a green and pink ground.'],
      ['review-1','01 Horizontal','A wide pink field opens between olive and deep wine.'],
      ['review-2','02 Vertical','Pink wraps around an olive island below a dark plane.'],
      ['review-3','Color study','The same shapes reduced to flat patches of color.'],
      ['review-4','03 Vertical','The olive field separates into two lobes.'],
      ['review-5','04 Vertical','The curved pink passage narrows between olive and wine.'],
      ['review-6','05 Horizontal','Loose clumps of olive and wine break across a pale field.'],
      ['review-7','06 Vertical','A larger opening separates the painted marks.'],
      ['review-8','07 Horizontal','Translucent rectangular strokes cross dark planes and pink marks.']
    ];
    // Raw English and the ordered coordinates are from the two saved
    // Gemini returns. The grouping below is my annotation, not new geometry.
    const proposalDrawings=[
      {"number":32,"bg":215,"text":"An abstract composition of overlapping translucent colored stones in pale yellow, sky blue, and muted rose-purple washes, intersected by dark-navy gouache bands and clusters of fine black parallel hatching and cross-hatched lines cutting across the layered edges.","paths":[[188,0,"M 40 60 L 210 45 L 235 165 L 65 180 Z"],
        [162,0,"M 165 95 L 345 80 L 365 215 L 185 230 Z"],
        [198,0,"M 285 45 L 470 55 L 455 195 L 270 185 Z"],
        [145,0,"M 55 155 L 225 145 L 245 285 L 45 295 Z"],
        [176,0,"M 195 190 L 385 175 L 405 320 L 210 335 Z"],
        [152,0,"M 320 230 L 480 220 L 475 385 L 310 375 Z"],
        [184,0,"M 65 275 L 240 265 L 225 435 L 50 420 Z"],
        [138,0,"M 185 315 L 355 305 L 370 465 L 195 475 Z"],
        [168,0,"M 295 360 L 465 350 L 475 480 L 305 475 Z"],
        [42,0,"M 25 25 L 48 25 L 55 245 L 28 245 Z"],
        [38,0,"M 115 165 L 265 155 L 270 182 L 118 190 Z"],
        [45,0,"M 345 15 L 368 15 L 375 210 L 352 210 Z"],
        [35,0,"M 215 265 L 252 260 L 262 445 L 218 448 Z"],
        [48,0,"M 75 415 L 385 435 L 382 455 L 72 435 Z"],
        [18,2,"M 22 15 L 65 45 M 20 28 L 62 58 M 18 41 L 58 71 M 35 12 L 22 55 M 48 18 L 35 62"],
        [22,2,"M 235 20 L 330 42 M 238 32 L 332 54 M 240 44 L 335 66 M 242 56 L 338 78"],
        [20,2,"M 245 75 L 285 115 M 255 72 L 295 112 M 265 70 L 305 110 M 288 72 L 252 115 M 298 78 L 262 120"],
        [25,2,"M 65 195 L 145 205 M 75 190 L 70 225 M 88 191 L 83 226 M 101 193 L 96 228 M 114 195 L 109 230"],
        [18,2,"M 225 280 L 275 345 M 222 295 L 272 360 M 220 310 L 268 375 M 218 325 L 265 390"],
        [20,2,"M 320 345 L 395 445 M 332 342 L 407 442 M 344 340 L 419 440 M 385 355 L 330 425 M 398 368 L 342 438"],
        [22,2,"M 425 405 L 485 475 M 438 402 L 495 470 M 450 400 L 502 465 M 475 405 L 435 472 M 488 415 L 448 480"]],
        "parts":["colored stones","gouache bands","hatching"],
        "limits":[9,14],
        "title":"Rearranging the planes","risk":"Edges between neighboring planes may disappear if their gray values are too close.","alt":"Nine overlapping planes with five dark bars and seven groups of hatching."},
      {"number":34,"bg":235,"text":"A luminous botanical greenhouse interior where translucent washes of sky-blue, warm amber, and rose-violet glass panels overlap across the center, intersected by dark-navy hanging planters and cascading vine tendrils rendered with delicate black cross-hatched wire grids curving down from the upper corners.","paths":[[205,0,"M 40 30 L 310 10 L 340 260 L 60 280 Z"],
        [220,0,"M 180 70 L 470 50 L 490 320 L 160 340 Z"],
        [190,0,"M 90 190 L 380 170 L 410 470 L 70 485 Z"],
        [215,0,"M 240 220 L 495 200 L 480 495 L 220 480 Z"],
        [175,0,"M 140 120 L 330 110 L 350 310 L 130 320 Z"],
        [65,0,"M 55 20 Q 95 140 75 290 L 105 295 Q 125 140 85 20 Z"],
        [55,0,"M 365 15 Q 345 160 385 330 L 415 325 Q 375 155 395 15 Z"],
        [70,0,"M 210 290 Q 230 390 205 495 L 245 495 Q 265 390 240 285 Z"],
        [45,5,"M 45 75 Q 130 95 195 135"],
        [45,4,"M 325 90 Q 395 110 475 85"],
        [50,5,"M 145 365 Q 255 345 360 385"],
        [35,2,"M 40 35 L 125 65 M 45 50 L 120 80 M 50 65 L 115 95 M 65 25 L 55 95 M 85 25 L 75 95 M 105 30 L 95 95"],
        [35,2,"M 340 30 L 435 60 M 345 45 L 430 75 M 350 60 L 425 90 M 365 20 L 355 90 M 385 20 L 375 90 M 405 25 L 395 90"],
        [40,2,"M 75 150 Q 115 210 95 280 M 95 145 Q 135 205 115 275 M 65 180 L 135 195 M 65 205 L 130 220 M 65 230 L 125 245"],
        [40,2,"M 355 175 Q 395 245 375 320 M 375 170 Q 415 240 395 315 M 345 205 L 420 220 M 345 235 L 415 250 M 345 265 L 410 280"],
        [35,2,"M 195 320 L 275 335 M 190 340 L 270 355 M 185 360 L 265 375 M 215 305 L 200 410 M 235 305 L 220 410 M 255 310 L 240 410"],
        [50,3,"M 160 115 L 335 105 M 155 130 L 330 120 M 240 85 L 255 185 M 260 85 L 275 185"],
        [45,2,"M 365 365 L 455 415 M 355 380 L 445 430 M 345 395 L 435 445 M 390 355 L 365 445 M 415 365 L 390 455"]],
        "parts":["glass panels","planters","vine tendrils","wire grids"],
        "limits":[5,8,11],
        "title":"Recasting the planes as glass","risk":"Dense hatching could merge into a dark mass and obscure the glass behind it.","alt":"Five overlapping panes with three dark hanging forms and ten paths for tendrils and hatching."}
    ];
    const promptPlate = ({number,bg,paths,text,parts,limits,title,risk,alt})=>{
      const panel='am-plan-'+number;
      const i=parts.map(word=>text.indexOf(word));
      const excerpt=parts.map((word,j)=>
        e(text.slice(j?i[j-1]+parts[j-1].length:0,i[j]))+
        `<button type="button" data-ink="${j}" aria-pressed="false" aria-controls="${panel}">${e(word)}</button>`
      ).join('')+e(text.slice(i.at(-1)+parts.at(-1).length));
      return `<div class="am-prompt-plate" data-am-plan>
        <div class="am-word-plate">
          <h4>${title}</h4>
          <h5>Gemini’s prompt</h5>
          <blockquote lang="en">“${excerpt}”</blockquote>
          <p class="am-note am-prompt-help">Select a phrase to see the paths I matched to it. Select again to reset.</p>
          <p class="am-risk"><strong>Risk to check</strong> ${risk}</p>
        </div>
        <figure>
          ${picture(e,'sequence/stones-final.jpg','The flat study of Cliff Face, with dark bands crossing violet, blue and yellow.')}
          <figcaption>Shared color reference</figcaption>
        </figure>
        <figure>
          <svg viewBox="0 0 512 512" role="img" id="${panel}" aria-label="${alt}" focusable="false">
            <rect width="512" height="512" fill="rgb(${bg},${bg},${bg})"/>
            ${paths.map(([gray,width,d],k)=>{
              const color=`rgb(${gray},${gray},${gray})`;
              const group=limits.filter(cut=>k>=cut).length;
              return `<path d="${d}" data-set="${group}" ${width?`stroke="${color}" stroke-width="${width}" fill="none"`:`fill="${color}"`}/>`;
            }).join('')}
          </svg>
          <figcaption aria-live="polite" data-full="R${number} · ${paths.length} paths">R${number} · ${paths.length} paths</figcaption>
        </figure>
      </div>`;
    };
    // A schematic comparison of pictorial roles, independent of the archived generations.
    const petal = (x,y,s,angle)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">
      <path d="M-2 3Q-54 9-39-19Q-31-29-14-23Q-17-47 4-40Q23-37 20-15Q49-25 44-2Q41 13 21 15Q28 37 8 34Q-1 29-7 18Q-32 34-43 16Q-43 4-2 3" fill="#edabb5"/>
      <path d="M-9-6Q-31-34-15-38Q-3-39 3-21Q20-35 25-22Q29-11 14-3Q39 4 28 15Q17 23 4 8Q-8 30-20 16Q-26 10-13 0Z" fill="#b36780"/>
      <path d="M-5 6Q-50 4-41-17Q-33-29-15-23Q-18-44 5-41Q25-35 20-16Q47-26 45-3Q44 12 21 15Q28 37 8 35Q-3 31-7 16Q-32 35-42 16Q-44 9-31 4M4-1Q-22-14-16-28M9 6Q17 16 16 21M21-7Q12-7 4-3" stroke="#553444" stroke-width="1.5"/>
      <path d="M-10 2Q-11-11 3-10Q19-4 8 7Q-6 16-10 2" fill="#f5c365"/>
      <path d="M-31-20Q-17-23-9-13M7 11Q18 19 15 25" stroke="#fff6de" stroke-width="3"/>
    </g>`;
    const motifOrigin = `<path fill="#d6e7e4" d="M5 24Q42 15 119 20L116 104L8 110Z"/>
      <path fill="#8baab7" d="M11 27L116 24L109 105L13 101Z"/>
      <path d="M60 69Q61 99 82 111Q62 73 91 68Q86 86 69 95" stroke="#3f746d" stroke-width="2.8"/>
      ${petal(63,61,1.02,8)}
      <path stroke="#947994" stroke-width="1.15" d="M116 62Q160 42 164 65C168 80 147 78 155 63Q165 46 202 64"/>
      <path stroke="#dea5a1" d="M118 65Q142 53 157 59"/>`;
    const composition = chapter(4,`
      <div class="am-reading-line">
        <p>I can recognize my visual language in an unfamiliar subject. To find out what carries over, I vary <strong>where a form appears</strong> or <strong>what it does in the picture</strong>.</p>
        <p>Boden (1998) distinguishes exploring within constraints from changing them. In sketching, Vinod Goel (1995) calls refinement <strong>vertical</strong> and a move to a different idea <strong>lateral</strong>. I use <strong>horizontal</strong> for this second move. I distinguish the two by the function of a mark, regardless of canvas orientation.</p>
      </div>
      <div class="am-dual am-motif-pair">
        <div class="am-direction-ink">
          <h3>Vertical exploration</h3>
          <p><strong>The subject and the mark’s function stay the same.</strong> I ask Gemini to vary the scale, spacing or density of the forms.</p>
          <figure>
            <svg viewBox="0 0 444 127" fill="none" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
              ${motifOrigin}
              <path fill="#e6f0e8" d="M197 20Q263 0 429 11L435 108Q348 124 204 116Z"/>
              <path fill="#96b6bc" d="M212 22Q296 11 425 20L427 108L208 110Z"/>
              <path fill="#447572" d="M216 92Q243 88 258 103Q275 69 313 91L340 111L213 110M383 108Q391 69 428 57L427 107Z"/>
              ${petal(242,47,.77,-22)}${petal(304,66,1.1,13)}${petal(383,39,.64,-9)}
              <path d="M244 55Q244 78 213 108M302 65Q336 79 348 116M384 40Q367 70 386 103M253 87Q217 70 224 45Q249 56 253 87M372 81Q412 65 412 45Q386 49 372 81" stroke="#403a4b" stroke-width="1.25"/>
            </svg>
            <figcaption>The repeated curve still outlines a petal. New intervals change the rhythm of the cluster.</figcaption>
          </figure>
        </div>
        <div class="am-direction-ink">
          <h3>Horizontal exploration</h3>
          <p><strong>A familiar relationship takes on a new function.</strong> I ask Gemini to use it to organize a different subject or sense of space.</p>
          <figure>
            <svg viewBox="0 0 444 127" fill="none" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
              ${motifOrigin}
              <path fill="#f5e4de" d="M195 14Q311 2 432 15L439 108L202 118Z"/>
              <path fill="#fbe7c0" d="M207 19L425 16L428 103L206 111Z"/>
              <path fill="#c28394" d="M207 91Q243 4 297 41Q331 69 360 48Q409 18 426 34L426 98L209 103Z"/>
              <path fill="#edb0b6" d="M209 62Q241 20 302 77Q337 95 379 61Q398 57 426 72L426 107L205 107Z"/>
              <path fill="#a2bbc5" d="M202 106Q236 73 280 79Q330 97 357 66Q385 47 429 75L429 112L203 109Z"/>
              <path fill="#456e77" d="M264 110Q313 88 368 99Q394 101 428 77L428 110Z"/>
              <path d="M207 89Q245 4 297 41Q333 68 358 49Q404 18 430 34M218 57Q249 26 303 76M315 83Q334 92 357 67Q382 47 430 75M251 114Q308 89 368 99Q400 100 426 79" stroke="#5e384b" stroke-width="1.45"/>
              <path d="M212 90Q245 10 296 44M315 93Q339 95 367 67" stroke="#fff1da" stroke-width="3"/>
              <path d="M234 88L244 79M242 87L254 77M252 84L262 77M321 108L381 105" stroke="#584457"/>
            </svg>
            <figcaption>The curve now separates near and distant ridges. The contrast of pink against blue-gray carries over.</figcaption>
          </figure>
        </div>
      </div>
      <p class="am-direction-test"><strong>I classify the result by looking at the painting.</strong> If a prompt asks for ridges and I still see the outline of a flower, I record the horizontal request and the unchanged role separately.</p>
      <div class="am-space am-writing">
        <h3>How the skill turns observations into prompts</h3>
        <p>I let Gemini propose the arrangement and keep the drawing editable. My early scripts fixed the arrangement too soon, while text alone left the position of each form uncertain. I separated the task into three steps.</p>
        <div class="am-brief-excerpt">
          <blockquote>“Make the prompt a concrete short English visual instruction with its own spatial decision and the carried relation, ready without artist input.”</blockquote>
          <div class="am-sources-inline"><button type="button" class="am-text-link" data-am-open="skill" data-am-file="visual-reading.txt" aria-haspopup="dialog">Read the composition brief</button><span>From instruction 6</span></div>
        </div>
        <ol class="am-requests">
          <li><h4>Read the painting</h4><p>I give Gemini the photograph and the flat study before sharing my preferences. It describes a change at the same location in both.</p></li>
          <li><h4>Write four prompts</h4><p>Gemini proposes two layouts per direction. Each prompt specifies what moves and what stays. I ask for visual evidence and one risk with each proposal.</p></li>
          <li><h4>Specify the layout</h4><p>Once I select a proposal, I ask Gemini for coordinates in a separate step. My workbench draws each line and shape in the specified order.</p></li>
        </ol>
      </div>
      <div class="am-space am-translation-brief">
        <h3>From words to an editable drawing</h3>
        <p><strong>A useful prompt identifies the relationship to preserve and describes the new arrangement.</strong> For <em>Cliff Face</em>, I asked to keep fine lines visible across translucent layers. I saved Gemini’s two proposals as runs R32 and R34.</p>
        ${gallery('plans','Compare the two prompts',['Vertical · R32','Horizontal · R34'],proposalDrawings.map(promptPlate))}
        <p class="am-plan-check">My TypeScript workbench checks the coordinates, rejects open outlines for filled shapes and draws the layers in gray. <strong>I can move a line without changing the prompt.</strong></p>
      </div>`);

    const codeBlock = (name,lines) => `<figure class="am-code">
      <figcaption>${e(name)}</figcaption>
      <pre><code>${e(lines)}</code></pre>
    </figure>`;
    const models = chapter(5,`
      <div class="am-reading-line">
        <p>A line can stay in place while the color underneath it changes. I use separate inputs for <strong>subject, appearance and placement</strong> so I can test their effects individually.</p>
        <p>My Python code runs <strong>Stable Diffusion 1.5</strong> locally in ComfyUI. The prompt describes the subject. <strong>IP-Adapter</strong> draws visual cues from the color study. <strong>ControlNet</strong> guides placement using the edges I extract from the drawing with a Canny filter.</p>
      </div>
      <div class="am-space am-tests">
        <h3>Testing the drawing’s influence</h3>
        <p>To isolate the effect of the drawing, I rendered each proposal with and without edge guidance. I kept the prompt, reference, sampling settings and <strong>seed</strong> (starting noise) fixed within each pair. The images below show <em>Cliff Face</em>, R32.</p>
        <div class="am-guide-study">
        ${images('am-three am-guide-plates',[
          ['study50/layout.png','The proposed layout','Dark uprights, a low horizontal stroke and small groups of crosshatching cut across rectangular planes.'],
          ['study50/unguided.png','Without the guide','Thin curves and blue and violet bands bend around a yellow shape.'],
          ['studio/stones-a.png','With the guide','A dark vertical at left and a hatched diagonal at lower right reappear against more angular planes.']
        ])}
        <div class="am-guide-stats">
          <div>
            <h4>What the guide recovered</h4>
            <p>Without a guide, the lower right becomes a pale fold. With the guide, the diagonals cross pink and ochre again. <strong>Edge alignment improved in all four pairs.</strong></p>
            <p>I measured how closely the edges followed the drawing. The score cannot tell me whether I can still see a wash beneath a line.</p>
          </div>
          <figure class="am-distribution am-guide-table">
            <figcaption>Edge alignment with the drawing</figcaption>
            <table>
              <thead><tr><th scope="col">Proposal</th><th scope="col">Without guide</th><th scope="col">With guide</th></tr></thead>
              <tbody>${[['Cliff Face R32',.26345,.71115],['Koi R33',.18932,.41963],['Cliff Face R34',.32485,.56331],['Koi R35',.11979,.54857]].map(([label,a,b])=>`<tr><th scope="row">${label}</th><td>${a.toFixed(3)}</td><td><strong>${b.toFixed(3)}</strong></td></tr>`).join('')}</tbody>
            </table>
            <p class="am-note">The F1 score combines the share of drawn edges recovered with the share of rendered edges near the drawing. A score of 1 means a match in both directions within four pixels. One seed per pair.</p>
          </figure>
        </div>
      </div>
      </div>
      <div class="am-space am-desk-study">
        <h3>Comparing the two proposals</h3>
        <p>Edge alignment tells me where lines landed. To judge <strong>how the lines hold the picture together</strong>, I compared two guided layouts and followed the hatching from one color plane to the next.</p>
        ${desk}
      </div>
      <div class="am-space am-reference-test">
        <h3>Testing the color reference</h3>
        <p>A closer match to the original’s overall lightness can still weaken a color relationship. I checked <strong>where a color returned across the composition</strong> after correcting the reference.</p>
          <div class="am-output-proof am-small-space">
            <div>
              <h4 class="am-example-title"><em>Withered Lotus</em>How midtone correction affected teal</h4>
              <p>For the <strong>same vertical proposal</strong>, I switched the reference image and kept the prompt, drawing, reference strength and starting noise fixed.</p>
              <p>The corrected study matched the photograph’s midtones more closely. In the render, teal coverage fell from 4.35% to 0.31%. <strong>I returned to the first reference</strong> to keep the rhythm between leaves.</p>
              <p class="am-note">I counted teal at the center of each cell in a 512 × 512 grid. I used the same CIELAB hue range in both images (155° to below 230°, chroma ≥ 12).</p>
            </div>
            <div class="am-plates am-two am-teal-pair">${[
              ['process/lotus-before.png','From the flat study','4.35%','Pockets of teal recur among the narrow shapes.'],
              ['process/lotus-after.png','From the adjusted study','0.31%','A muted gray field takes the place of much of the teal.']
            ].map(([file,label,n,alt])=>`<figure class="case-figure am-figure">
              <button class="am-image" type="button" data-am-image data-am-label="Withered Lotus, ${label.toLowerCase()}" aria-label="Enlarge render, ${label.toLowerCase()}">${picture(e,file,alt)}</button>
              <figcaption><span>${label}</span><strong>${n} teal</strong></figcaption>
            </figure>`).join('')}</div>
          </div>
      </div>
      <div class="am-space am-lora">
        <h3>Testing a personal LoRA</h3>
        <p>In a separate experiment, I tested whether a model could learn how I draw lines across translucent color. I trained a <strong>LoRA</strong>, a small set of adjustments to the image model, on my paintings and captions. I ran more than forty studies. Some were incomplete, so I based this comparison on a matched pair.</p>
        ${gallery('adapter','LoRA experiments',['Strength','Guides','Training data','Method'],[
      `<div class="am-strength">
          <h4>The diagonals in <em>Cliff Face</em></h4>
          <div class="am-columns">
            <p>I kept the drawing, reference and starting noise fixed. I varied <strong>LoRA strength</strong>, the influence of the learned adjustments.</p>
            <p>At the lower setting I could follow long diagonals across the washes. At the higher setting, <strong>the lines I wanted to preserve dissolved into rounded patches.</strong></p>
          </div>
          ${images('am-three am-small-space am-stones-line',[
            ['stones-source.png','My painting','Layers of color with dense lines crossing the upper field.'],
            ['studio/stones-weight-low.png','LoRA strength 0.65','Long dark marks remain over colored washes.'],
            ['studio/stones-weight-high.png','LoRA strength 1.85','Dark marks dissolve into rounded color patches.']
          ])}
        </div>`,
      `<div class="am-selection">
          <div>
            <h4>What the guides preserved</h4>
            <p>The <em>Cliff Face</em> study I preferred used the edge guide and the image reference together, with LoRA switched off.</p>
            <p>I tested each input separately with the same starting noise. The edges held the planes together. The reference brought back diagonal strokes. Even with both inputs, I missed the color showing through the upper layer.</p>
            <p class="am-note">I had used this painting during development. A test of generalization would require new work.</p>
          </div>
          ${images('am-two',[
            ['stones-edges.png','Edge map','The outlines used as a guide.'],
            ['stones-control.png','Edges alone','The edges organize the composition into panels.'],
            ['stones-ip.png','Image reference alone','The reference brings back diagonal marks.'],
            ['stones-09.png','Both guides, without LoRA','Broad bands of color crossed by sharp lines.']
          ])}
        </div>`,
      `<div class="am-training-study">
          <h4>Learning from a detail</h4>
          <p>A crossing of pen strokes occupies very little of a full painting. I trained on <strong>whole works and enlarged details</strong> so the model could encounter the same mark at different scales.</p>
          <ol class="am-training-examples">
            ${[
              ['Whole paintings','White flowers break the seams of a dark grid.'],
              ['Hatching','Short strokes turn with the curve of a neck.'],
              ['Local color','Vermilion touches olive through a pink gap.'],
              ['Line direction','A ribbed red line threads through scattered shapes.'],
              ['Overlapping forms','A dark leaf cuts across two pink fruits.']
            ].map(([name,alt],i)=>{
              const file='study50/training-'+(i+1)+'.webp';
              const [a,b,c,d]=trainingWindows[i], [width,height]=dimensions[file];
              const style=`--window-ratio:${width*(c-a)/(height*(d-b))};--art-width:${100/(c-a)}%;--art-x:${-100*a/(c-a)}%;--art-y:${-100*b/(d-b)}%`;
              return `<li>
                <button type="button" class="am-image" data-am-image data-am-label="${name}, full painting" aria-label="Enlarge the painting for ${name.toLowerCase()}">
                  <span class="am-training-window" style="${style}">${picture(e,file,alt)}</span>
                </button>
                <div><h5>${name}</h5><p>${alt}</p></div>
              </li>`;
            }).join('')}
          </ol>
          <p class="am-lesson">I also gave selected details more weight when measuring training error. To isolate its effect, I would need to test the resulting model on paintings I kept out of development.</p>
        </div>`,
      `<div class="am-columns am-cue">
          <div>
            <h4>How I trained the adapter</h4>
            <p>I added noise to images of my paintings and asked the model to predict the noise. In each <strong>training step</strong>, the prediction error adjusted the LoRA while the underlying model stayed fixed. Here I used the same prompt and starting noise to check how the image changed during training.</p>
          </div>
          ${codeBlock('Attaching LoRA to the model in Python', "unet.add_adapter(LoraConfig(\n    r=args.rank,\n    lora_alpha=args.alpha,\n    init_lora_weights=\"gaussian\",\n    target_modules=[\n        \"to_q\", \"to_k\",\n        \"to_v\", \"to_out.0\"\n    ]\n))")}
        </div>
        ${images('am-four am-fruit-sequence am-small-space',[
          ['p3-lora-base','Without LoRA','A still life generated before the adapter was trained.'],
          ['p3-lora-40','After 40 steps','Fruit forms begin to change in the same still life.'],
          ['p3-lora-80','After 80 steps','Two yellow forms grow longer.'],
          ['p3-lora-120','After 120 steps','The two forms meet above the table edge.']
        ])}
        <p class="am-example-copy">With the prompt and seed fixed, the fruit lengthened until the forms touched. To test whether LoRA could also learn how I drew a contour, <strong>I trained on enlarged details</strong> in a separate run.</p>`
    ],0)}
        <p class="am-takeaway"><strong>I paused training.</strong> I used an early LoRA for the bowl studies. The choices of crop, emphasis on fine marks and rendering strength created too many combinations for me to isolate what would transfer to new work. I chose editable guides for later revisions so I could test one line at a time.</p>
      </div>`);

    const lotus = [
      ['studio/lotus-reference.png','Shared reference','An olive field with long, wavering lines and a denser cluster on the left.'],
      ['studio/lotus-a.png','Accents concentrated on the left','Orange and yellow gather around the forms at the left edge.'],
      ['studio/lotus-b.png','Accents across the field','Small warm marks recur farther along the parallel bands.']
    ];
    const lens = `<div class="am-lens" data-am-lens role="group" aria-label="Withered Lotus, synchronized details">
      <div class="am-focus-points" role="group" aria-label="Compare a detail across the three paintings">
        ${[['Left cluster',.157,.79],['Middle accent',.39,.434],['Right echo',.806,.608]].map(([label,x,y],i)=>`<button type="button" data-am-point="${x},${y}" aria-controls="am-lens-plates" aria-pressed="${i===2}">${label}</button>`).join('')}
      </div>
      <div class="am-plates am-three" id="am-lens-plates">${lotus.map(([name,label,alt],i)=>`<figure class="case-figure am-figure">
        <button type="button" class="am-lens-surface" aria-label="Inspect ${e(label.toLowerCase())}" aria-describedby="am-help">
          ${picture(e,name,alt)}<span class="am-frame" aria-hidden="true"></span>
        </button>
        <div class="am-detail" aria-hidden="true">${picture(e,name,'')}</div>
        <figcaption><span>${e(label)}</span>${i?`<strong>${i===1?'2.54%':'1.85%'} changed</strong>`:''}</figcaption>
      </figure>`).join('')}</div>
      <p id="am-help" class="am-note">Choose a detail or tap a painting to move all three frames. You can also use the arrow keys.</p>
    </div>`;
    const feedback = chapter(6,`
      <div class="am-inspect" data-am-mode="art">
        <h3>Classifying the result after generation</h3>
        <p>A draft can be worth keeping even when it takes an unexpected direction. Following Suchman’s account of how plans change in practice, I record <strong>what I requested, what I saw and what I chose</strong> separately.</p>
        <p>In <em>Withered Lotus</em>, a central ring held my eye in one place. I asked Gemini to redistribute the emphasis and classified the new drafts <strong>with their labels hidden</strong>.</p>
        <div class="am-rounds am-comparison-index am-map-controls" role="group" aria-label="Compare Withered Lotus">
          ${[['art','Paintings'],['center','Contrast map'],['teal','Teal marks']].map(([key,label],i)=>`<button type="button" aria-controls="am-look-plates am-look-${key}" data-pigment="${key}" ${i===0?'aria-current="true"':''}>${label}</button>`).join('')}
        </div>
        <div class="am-look-plates" id="am-look-plates">
          ${lotusRecords.map(({file,grid,teal,ny},i)=>{
            const [title,desc,alt]=[
              ['Original painting','Broken white contours link patches of teal across the gray ground. This was the relationship I wanted to keep.','Pale loops and dots link separate patches of teal on a gray ground.'],
              ['Rejected study','A dark ring pulls the scattered marks into a single center. I asked for an open middle.','A brown ring surrounds the center with white curves and small gold marks outside it.'],
              ['Vertical','Leaf forms remain legible. Stems link separate clusters and pale marks repeat across the field.','Three white strokes cross a green leaf. Slender stems link an open arrangement of leaves.'],
              ['Horizontal','The gaps become open water. The same marks now suggest distance between islands.','A diagonal separates distant green forms from a scattering of amber marks.']
            ][i];
            const lotName='Withered Lotus, '+title.toLowerCase();
            return `<figure class="case-figure am-look">
              <button class="am-image" data-am-image aria-label="Enlarge ${lotName}" data-am-label="${lotName}" type="button">
                ${picture(e,file,alt)}
                <span class="am-map-grid" aria-hidden="true">
                  ${grid.map((v,j)=>`<span ${j===4?'class="am-map-middle"':''} style="--depth:${(v*.034).toFixed(3)}"><i>${v.toFixed(j===4?2:1)}%</i></span>`).join('')}
                </span>
                <canvas width="816" height="${ny*12}" aria-hidden="true"></canvas>
              </button>
              <figcaption>
                <strong>${title}</strong>
                <span class="am-look-desc">${desc}</span>
                <span class="am-look-score am-look-center"><b>${grid[4].toFixed(2)}%</b> of contrast in the center</span>
                <span class="am-look-score am-look-teal"><b>${teal.toFixed(2)}%</b> of the image in teal</span>
              </figcaption>
            </figure>`;
          }).join('')}
        </div>
        <div class="am-map-reading" aria-live="polite" aria-atomic="true">
          <div id="am-look-art">
            <p><strong>Both studies I kept had less contrast at the center.</strong> On a three-by-three grid, the middle cell accounted for 16.10% of total contrast in the rejected image, 9.60% in the vertical study and 6.85% in the horizontal study.</p>
          </div>
          <div id="am-look-center" hidden>
            <p><strong>The center was the strongest region only in the study I rejected.</strong> In both versions I kept, the largest share moved to the left. I could test a specific concern about this painting without assuming that a strong center is always a problem.</p>
            <p class="am-note">I measured differences in lightness and color at three scales, from small marks to broad shapes. Each scale counts equally. The nine cells divide the total contrast among them. I recorded my own impression separately and did no eye tracking.</p>
          </div>
          <div id="am-look-teal" hidden>
            <p><strong>The two studies I kept contain less teal than the one I rejected.</strong> The vertical study gathers it around the leaves on the left. The horizontal study carries most of it into the middle distance. The palette alone would have missed that change of role.</p>
            <p class="am-note">Larger dots indicate a higher proportion of teal in that patch. I counted every pixel in the four images using the same range, with CIELAB hue from 155° to below 230° and chroma of at least 12.</p>
          </div>
        </div>
        <p class="am-note">For the horizontal study I reused an earlier drawing with a new prompt. The maps measure image contrast. My account of attention comes from looking at the paintings.</p>
      </div>
      <div class="am-space am-field-notes" data-am-chain>
        <h3>Checking a change of role</h3>
        <p>A change of subject can leave the composition intact. I check <strong>what each mark does in the new image</strong> before calling the change horizontal.</p>
        <div class="am-rounds am-example-index" role="group" aria-label="Composition studies">
          ${studies.map(([label],i)=>`<button type="button" data-am-round="${i+1}" aria-controls="am-case-${i}" ${i?'':'aria-current="step"'}>${label}</button>`).join('')}
        </div>
        <div aria-live="polite">
          ${studies.map(([label,title,direction,body,items],i)=>`
            <article id="am-case-${i}" class="am-mini-study" ${i?'hidden':''}>
              ${images('am-mini-pictures am-count-'+items.length,items)}
              <div><span class="am-direction">${direction}</span><h4>${title}</h4><p>${body}</p></div>
            </article>`).join('')}
        </div>
      </div>
      <div class="am-code-row am-link-back">
        <div>
          <h4>Linking feedback to a draft</h4>
          <p>I record what I see before checking the numbers. The workbench saves <strong>my words, the region and a fingerprint of the file</strong> (SHA-256). If a different file has the same name, the fingerprint prevents my note from following it.</p>
          <p>I can decline a whole draft and still use one observation to direct the next attempt.</p>
        </div>
        ${codeBlock('Matching feedback to a saved version in JavaScript', "export function nextWords(e, sha) {\n  const r = latest(e), f = e.first\n  if (!r || !hex(sha) ||\n      chosen(f, r.later) !== sha ||\n      !r.reflection.trim()) return ''\n  return r.reflection\n}")}
      </div>
      <div class="am-space am-revisit" id="authorship-revision">
        <h3>Controlling visual rhythm with color accents</h3>
        <p>I judge the rhythm of accent colors by <strong>where they recur and how the surrounding marks vary</strong>. I tested this by editing small groups of marks within the broad color bands.</p>
        <p>In <em>Withered Lotus</em>, I asked Gemini to locate accents and assign pale yellow or orange. My code grouped connected pixels into masks. I kept six regions of each color because <strong>smaller accents echoed the dense cluster on the left</strong>.</p>
        ${lens}
        <div class="am-evidence-ledger">
          <div>
            <h4>Placement and area</h4>
            <p>I compared every pixel with the shared reference. My preferred revision changed <strong>less area across more locations</strong>. I now record the position, spacing and local density of accent colors alongside their hue.</p>
          </div>
          <figure class="am-distribution">
            <figcaption>Pixels changed in each third of the image</figcaption>
            <table><thead><tr><th>Revision</th><th>Left</th><th>Middle</th><th>Right</th></tr></thead>
            <tbody><tr><th>Clustered</th><td>11,646</td><td>0</td><td>0</td></tr><tr><th>Distributed</th><td>6,651</td><td>527</td><td>1,308</td></tr></tbody></table>
            <p class="am-note">A pixel counts if any color channel changed. The second revision began from a different draft. I would hold color and area fixed in a test of placement alone.</p>
          </figure>
        </div>
      </div>
      <div class="am-space am-graph" id="authorship-fish">
        <h3>Revising form inside a boundary</h3>
        <p>Accepting part of a draft means deciding <strong>what the next revision must leave untouched</strong>. I use a mask, a black-and-white image that marks where the model can redraw.</p>
        <h4 class="am-example-title am-small-space"><em>After Sophia Yang: Koi &nbsp;·&nbsp; No. 03</em>Separating the fish</h4>
        <p class="am-graph-lead">In the second revision I asked for distinct bodies and protected the water from the earlier draft.</p>
        <div class="am-input-row">
          ${[
            ['fish-c.jpg','Image reference','IP-Adapter Plus','The flat study guides color and form. I set its influence to <strong>0.60</strong>.','The color study used as the image input for R42.'],
            ['studio/fish-guide-2.png','Composition','ControlNet','The revised paths guide three overlapping bodies. I set the drawing’s influence to <strong>0.50</strong>.','Three tapering silhouettes drawn from the revised paths.'],
            ['studio/fish-mask.png','Edit boundary','Noise mask','White allows changes to the bodies. Black protects the surrounding water.','White editable area inside a protected black field.']
          ].map(([img,label,tool,desc,alt])=>`<div class="am-input">
            <button class="am-image" type="button" data-am-image data-am-label="Koi, ${label.toLowerCase()}" aria-label="Enlarge Koi, ${label.toLowerCase()}">${picture(e,img,alt)}</button>
            <h4>${label}</h4><p><strong>${tool}</strong></p><p>${desc}</p>
          </div>`).join('')}
        </div>
        <svg class="am-merge" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true" fill="none">
          <path d="M186 0V7 Q186 30 213 30H567Q600 30 600 61"/><path d="M1014 0V7Q1014 30 987 30H633Q600 30 600 61"/><path d="M600 0V62"/>
        </svg>
        <div class="am-node">
          <h4>Stable Diffusion 1.5 in ComfyUI</h4>
          <p>My code combines the revised area with the saved draft. The feathered transition stays inside the mask, so the water outside it comes directly from the earlier image.</p>
        </div>
      </div>
      <div class="am-revision-series am-small-space">
        ${gallery('redraw','Compare the two revisions of Koi',['Paintings','Mask and drawings','Boundary check'],[
          images('am-three am-redraw',[
            ['studio/fish-a.png','R35 · Starting image','Small pink forms sit in a dark, closed hull, surrounded by turquoise water.'],
            ['studio/fish-first-pass.png','R41 · One enclosing shape','A common outline still surrounds a cluster of scales.'],
            ['studio/fish-revised.png','R42 · Three distinct bodies','I can follow each body through the overlap in the same turquoise water.']
          ]),
          images('am-three am-redraw',[
            ['studio/fish-mask.png','R35 · White marks the edit area','The same mask protects the outer water in both revisions.'],
            ['studio/fish-guide-1.png','R41 · First drawing','One continuous outline encloses three shapes.'],
            ['studio/fish-guide-2.png','R42 · Revised drawing','The guide breaks the enclosing shape into overlapping contours.']
          ]),
          `<div class="am-code-row">
          ${codeBlock('Restricting the sampler in Python', "latent = node(\n    31, 'VAEEncode',\n    pixels=parent, vae=['1', 2]\n)\nrestricted = node(\n    32, 'SetLatentNoiseMask',\n    samples=latent, mask=mask\n)\ngraph['14']['inputs'].update(\n    denoise=r['denoise'],\n    latent_image=restricted\n)")}
          <div>
            <h4>Protecting the water</h4>
            <p>I restricted the sampler to the white area, then copied the protected water from the source into the final image. <strong>Seven masked runs preserved every pixel outside the mask.</strong> Two unmasked controls changed every one. This checks the boundary of the edit. I evaluated the contours separately.</p>
          </div>
        </div>`
        ])}
        <div class="am-fish-reading">
          <p>Gemini first described <strong>overlapping scales</strong> on one fish. After seeing R41, it proposed <strong>overlapping fish</strong> and redrew the contours. In R42 I could follow three bodies. The words and drawing changed together.</p>
          <p>Both runs started from <strong>R35 with the same mask and seed</strong>. My code copied the water back from R35. All 347,182 pixels outside the mask matched the original draft in both results.</p>
        </div>
      </div>
      <div class="am-space am-regions">
        <h3>Testing a local judgment</h3>
        <p>A measurement can describe a difference in one pair of images and fail to explain my preference. I compare <strong>the selected region with the whole painting</strong>, then repeat the comparison with different starting noise.</p>
        ${gallery('regions','Four checks on a local decision',["Local contrast", "Color accuracy", "Protecting lines", "Different starting points"],[
      `<div class="am-space am-fish-values">
        <h4>Checking the part that mattered</h4>
        <p>Changing only the words for water in <em>Koi</em> also changed the fish. The second render came closer to the painting’s <strong>15.4% dark area</strong>. I kept the first for the pinks and oranges crossing the dark curve.</p>
        <div class="am-plates am-two am-small-space">
          ${[
            ['fish-v3.png','The version I kept','4.7%','23.0%','67.5%','Pink and orange patches break through a dark curve.'],
            ['fish-v4.png','After changing the water prompt','10.0%','52.4%','26.5%','Dark brown occupies a larger share of the fish.']
          ].map(([file,label,globalDark,localDark,localWarm,alt])=>`<figure class="case-figure am-figure">
            <button class="am-image" data-am-image type="button" data-am-label="${label}" aria-label="Enlarge ${label}">
              ${picture(e,file,alt)}${[[174,194,302,242],[273,252,332,509]].map(([x,y,x1,y1])=>`<span aria-hidden="true" class="am-window" style="left:${100*y/896}%;top:${100*(512-x1)/512}%;width:${100*(y1-y)/896}%;height:${100*(x1-x)/512}%"></span>`).join('')}
            </button>
            <figcaption>${label}</figcaption>
            <dl class="am-values">
              <div><dt>Dark pixels in the image</dt><dd>${globalDark}</dd></div>
              <div><dt>Dark pixels in the two regions</dt><dd>${localDark}</dd></div>
              <div><dt>Pink and orange in the two regions</dt><dd>${localWarm}</dd></div>
            </dl>
          </figure>`).join('')}
        </div>
        <p class="am-note"><strong>I sampled the same two regions outlined above.</strong> Dark pixels have L* below 35. The regional percentages use the combined area of both samples.</p>
      </div>`,
      `<div class="am-space am-swatch-test">
        <div class="am-columns am-cue">
          <div>
            <h4>Testing a local color target</h4>
            <p>For a separate color study, Gemini identified connected patches and proposed three target colors. At the same seed I compared wording alone with a second pass that also used target swatches inside the mask. The same 6,709 pixels were open to revision.</p>
          </div>
          <div class="am-swatches">
            <h5 class="am-small-head">Colors requested for the fish</h5>
            <ul>${[['#F3B212','Golden yellow'],['#E55026','Vermilion'],['#ECA0B2','Rose pink']].map(([color,name])=>`<li><i style="background:${color}"></i><span>${name}</span><small>${color}</small></li>`).join('')}</ul>
          </div>
        </div>
        ${images('am-two am-small-space am-swatch-plates',[
          ['studio/fish-color-text.png','Color described in words','A dark fish with coral and pink marks against a pale ground.'],
          ['studio/fish-color-target.png','Color specified by swatches','Warm accents added to the same fish with the same mask and seed.']
        ])}
        <div class="am-code-row am-audit-read">
          <div>
            <h5 class="am-small-head">Rechecking every selected pixel</h5>
            <p>I measured the distance from each pixel to its target in CIELAB before and after the edit. The code compares distances before (u) and after (v). I counted how often v was smaller than u and how often it was within 12 units of the target, a tolerance I chose for this test.</p>
            ${codeBlock('Comparing each region in Python',"selected = m > 0\nswatch = lab(np.array(\n    list(bytes.fromhex(code[1:])),\n    np.uint8\n))\nu = np.linalg.norm(\n    orig[selected] - swatch,\n    axis=1\n)\nv = np.linalg.norm(\n    revision[selected] - swatch,\n    axis=1\n)")}
          </div>
          <div class="am-recheck">
            <div><span>Moved toward the target</span><b>98.33%</b></div>
            <div><span>Within tolerance (ΔE76 ≤ 12)</span><b>44.09%</b></div>
            <p><strong>Nearly every selected pixel moved closer. Fewer than half reached the target range.</strong> I still had to judge whether the orange punctuated the dark shape or filled it in.</p>
            <p class="am-note">Seed 112916. At seed 112917, 48.28% reached the same tolerance. All 452,043 pixels outside this color mask stayed unchanged in both runs.</p>
          </div>
        </div>
      </div>`,
      `<div class="am-split am-space am-control">
        <div>
          <h4>When an edit erased my lines</h4>
          <p>In another work I asked Gemini to open a closed contour. It also erased the hatching beside it. <strong>I wanted the opening from the new version and the lines from the old one.</strong></p>
          <p>I built a way to <strong>protect the drawing outside a chosen region</strong>. The workbench uses the new pixels inside the white area of a mask and keeps the original everywhere else.</p>
        </div>
        ${images('am-blue',[
          ['p3-blue-horizontal','Before the edit','Blue bands cross washes of color and diagonal lines.'],
          ['p3-gemini-detail','Lost hatching','The edited area no longer has hatching.'],
          ['p3-edit-mask','Edit mask','White marks where I allowed the revision through.'],
          ['p3-composite-detail','Restored lines','Hatching survives next to the open contour in the composite.']
        ])}
      </div>`,
      `<div class="am-space am-assumption">
        <div>
          <h4>When the pattern reversed</h4>
          <p>In the first <em>Koi</em> comparison, the water I liked had a wider range of color around the edge. With two new seeds, the order reversed. <strong>I had judged only the first pair.</strong> I treated the others as tests of the two layouts.</p>
          <p class="am-note">I measured the spread of CIELAB a* and b* in the outer 15% of each image. These two proposals used the same seed within each row.</p>
        </div>
        <figure class="am-distribution">
          <figcaption>Color variation around the edge</figcaption>
          <table><thead><tr><th>Seed</th><th>First layout</th><th>Other layout</th></tr></thead>
            <tbody><tr><th>112916</th><td><strong>20.30</strong></td><td>17.16</td></tr><tr><th>112917</th><td>13.03</td><td><strong>24.31</strong></td></tr><tr><th>112918</th><td>13.43</td><td><strong>14.15</strong></td></tr></tbody>
          </table>
          <p class="am-note">Bold marks the larger value in each pair.</p>
        </figure>
      </div>`
    ],0)}
      </div>
      <div class="am-space am-series" id="authorship-iteration">
        <h3>Continuity across transformations</h3>
        <p>A series of small changes can gradually erase the original subject. I wondered <strong>which relationships could persist if the process continued indefinitely</strong>. To study this in a finite sequence, I compared each draft with both its predecessor and the original.</p>
        <p>I gave Gemini two possible instructions at each step. <strong>0 (vertical)</strong> rearranges existing forms. <strong>1 (horizontal)</strong> gives a relationship a new function. I followed selected paths from the same flower painting and recorded my request separately from my reading of the result.</p>
        ${gallery('sequences','Experiments in repeated transformation',['Seven decisions','Horizontal start','Vertical start'],[
      `<div class="am-reviewed">
        <h4>One path through the possible sequences</h4>
        <div class="am-track" role="group" aria-label="Each image is followed by the request and my reading. Zero means vertical, one means horizontal.">
          ${reviewed.map(([file,label,alt],i)=>{
            const step=i>3?i-1:i;
            const ask=i===0||i===3?null:[1,1,1,1,1,0,1][step-1];
            const seen=ask===null?null:Number(label.includes('Horizontal'));
            const bit=(val,row)=>`<span class="am-bit am-bit-${val}"><span>${row} </span><b>${val}</b> ${val?'H':'V'}</span>`;
            return `${i===5?'<div class="am-repeat-keys" aria-hidden="true"><span>Request</span><span>My reading</span></div>':''}<figure class="am-frame${ask!==seen?' am-changed':''}">
              <button type="button" class="am-image" data-am-image data-am-label="${e(label)}" aria-label="Enlarge ${e(label)}">${picture(e,'study50/'+file+'.webp',alt)}</button>
              <figcaption>
                <strong>${i===0?'Original':i===3?'Flat study':'0'+step}</strong>
                ${i===0?'<span class="am-keys">Request</span><span class="am-keys">My reading</span>':
                  i===3?'<span class="am-insert">New input</span>':bit(ask,'Request')+bit(seen,'I saw')}
              </figcaption>
            </figure>`;
          }).join('')}
        </div>
        <p>At steps 2, 3 and 4, <strong>I asked for a new function and saw a rearrangement</strong>. I paused after step 2 to study the gap between olive and dark red in flat color. By step 7, the flowers had disappeared, yet the pink and olive still defined each other’s edges.</p>
      </div>`,
      `<div class="am-chains">
        <h4>Four rounds from a horizontal start</h4>
        <p>I alternated the direction at every round and split the first study into two branches. <strong>One branch saw only its previous image. The other also saw my original painting every time.</strong></p>
        ${sequence(floralRecords[0])}
        <p class="am-note">I ran each continuation once. After the split, the branches had different histories, so I cannot isolate the effect of restoring the original.</p>
      </div>`,
      `<div class="am-chains">
        <h4>Four rounds from a vertical start</h4>
        <p>I alternated the direction at every round and split the first study into two branches. <strong>One branch saw only its previous image. The other also saw my original painting every time.</strong></p>
        ${sequence(floralRecords[1])}
        <p class="am-note">I ran each continuation once. After the split, the branches had different histories, so I cannot isolate the effect of restoring the original.</p>
      </div>`
    ],0)}
        <p class="am-takeaway"><strong>A sequence of choices can establish where an image came from. It cannot tell me how much of the painting survives.</strong> In the same sequence I lost the subject and retained a color relationship. To trace continuity, I need two comparisons at each step, one with the previous image to locate the change and one with the original to detect gradual losses.</p>
      </div>
`);

    const studioScenes = [
      ['Cut the clay','I cut tiles from a clay slab and left them to dry on paper.','A cutter beside two circles in a clay slab.'],
      ['Draw on the clay','I drew the oval and stems in underglaze on unfired clay.','At a table with a brush in hand and a tile beside a jar.'],
      ['Fire the outline','The first bisque firing at cone 04 fixed the lines. I could still see the clay between them.','A shelf of discs in an open pottery kiln.'],
      ['Build the color','I mixed and brushed on the leaf colors. A second cone 04 firing set them before dipping.','Applying the second layer of underglaze at the painting table.'],
      ['Dip in clear glaze','I dipped the tile to cover the brushwork with a layer that would turn transparent in the kiln.','Dipping the painted disc into a bucket of glaze.'],
      ['Read the surface','At cone 6 the glaze melted. Once the tile cooled, I turned it in the light to see which marks stood out.','A floral tile beside a drawing on the studio table.']
    ];
    const ceramicPlate = (name,rows,copy)=>`<article class="am-space am-ceramic-study">
        <h4 class="am-ceramic-name">${name}</h4>
        ${images('am-ceramic-sequence',rows)}
        <div class="am-potter-notes">${copy}</div>
      </article>`;
    const ceramics = chapter(7,`
      <div class="am-studio-open">
        <div>
          <h3>Choosing what to repaint</h3>
          <p>On clay, I had to decide <strong>which relationships to rebuild by hand</strong>. Drawing on John Dewey’s account of how making and perception shape each other, I compared the digital study, painted clay and fired tile to see where the material changed my plans.</p>
          <p>At WashU I used <strong>Mayco Fundamentals underglaze</strong>, a ceramic color that dries matte. I could mix a new hue or adjust the gaps between strokes to let the clay show through.</p>
        </div>
        ${plate(e,['studio44/table-view.webp','At my worktable in the WashU ceramics studio','Two details of my studio table. I lean over a clay tile beside brushes and jars of underglaze.'])}
      </div>
      ${images('am-workroom',[
        ['studio44/slab.jpg','The slab table','A metal cutter on a slab with two openings.'],
        ['studio44/circles.jpg','Drying the clay','Rows of freshly cut clay discs drying on boards.'],
        ['studio44/rim.jpg','Marks in the clay','Parallel tool marks run across the slab.'],
        ['p3-painting-clay','Painting a disc','A small disc, a drawing and my brushes.'],
        ['studio44/bisque.jpg','The bisque shelf','Pale discs on a shared shelf marked for bisque-fired work.']
      ])}
      <div class="am-space am-studio-story" id="authorship-firing">
        <h3>When to fire the drawing</h3>
        <p>Firing order determines <strong>which marks I can still revise together</strong>. A bisque firing hardens the clay and leaves it porous. In <em>White Blossoms</em>, I adjusted bands and white marks together before firing. In <em>Flowers and a Vessel</em>, I fired the outline first so I could brush color over fixed lines without lifting them.</p>
        <figure class="am-storyboard">
          <ol>${studioScenes.map(([title,text,alt],i)=>`
            <li>
              ${studioHandwriting(i)}
              <span class="am-scene" style="--x:${(i%3)*-100}%;--y:${i<3?-11:-112.5}%">${picture(e,'study50/studio-sequence.webp',alt)}</span>
              <h4><i aria-hidden="true">0${i+1}</i>${title}</h4>
              <p>${text}</p>
            </li>`).join('')}</ol>
          <figcaption><em>Flowers and a Vessel</em> · Studio sequence illustrated with AI from my sketches and photos. Cones measure the combined effect of heat and time. Cone 6 is a higher firing than cone 04.</figcaption>
        </figure>
      </div>
      <div class="am-space am-surface-views">
        <h3>Reading color through clear glaze</h3>
        <p>I chose the studio’s <strong>clear glaze</strong> to keep my painted layers visible under a reflective surface. Because that surface changes how light reaches the paint, I photographed each tile before dipping it. The photographs let me distinguish the colors I mixed from those I saw after firing.</p>
        ${gallery('ceramics','Ceramic studies',["Flowers and a Vessel", "White Blossoms", "Before and after"],[
      `${ceramicPlate('Flowers and a Vessel',[
        ['new_right-o.jpg','Original painting','A tall, densely painted cluster of pink and violet flowers.'],
        ['sequence/bowl-final.png','Selected study','An oval bowl holds two flowers below a fan of dark blue leaves.'],
        ['painted-05.webp','Underglaze','Pale blue-green leaves rise above a low oval in a violet field.'],
        ['fired-05.webp','Glazed tile','The leaves are nearly black against cream, and the oval has a yellow-green center.']
        ],`<p><strong>I chose the study that left space around the two flowers.</strong> The blue leaves drew my eye back to the yellow center. I redrew the oval and bent the lower stem to lead the eye back into that space.</p>
         <p>The leaves looked almost black after firing. <strong>The center still held my attention.</strong> The contrast between light and dark now did the work I had expected blue and yellow to do.</p>`)}`,
      `${ceramicPlate('White Blossoms',[
        ['p3-wall-original','After Sophia Yang · No. 06','White blossoms interrupt the seams of a painted wall.'],
        ['p3-wall-horizontal','Selected study','Small white shapes follow a dark seam between diagonal bands.'],
        ['p3-wall-underglaze','Underglaze','Pale marks are spaced along a blue diagonal on clay.'],
        ['p3-wall-fired','Glazed tile','A chain of white marks remains visible among ochre, olive and violet bands.']
      ],`<p><strong>I chose the intervals between the white marks.</strong> In the digital study I could follow them diagonally across the bands, even where a blossom had become a small square.</p>
         <p>I spread the marks apart as I painted the bands. One bisque firing set the entire composition before I dipped it in clear glaze and fired it to cone 6. <strong>The blues shifted toward ochre and olive, yet the white intervals still lead my eye across the tile.</strong></p>`)}`,
      `<div class="am-space am-fired">
        <h4>Underglaze and fired surfaces</h4>
        <figure class="am-kiln-wall">
          <figcaption>Underglaze on the left, fired glaze on the right. The photographs record visible differences. Pigment, glaze thickness, firing and lighting all varied, so I cannot attribute a shift to the glaze alone.</figcaption>
          <div class="am-kiln-pairs">${kilnPairs.map(([first,last],i)=>`<div class="am-fired-pair" role="group" aria-label="${e(tileNames[i])}">${[first,last].map((file,j)=>`<button class="am-image" type="button" data-am-image data-am-label="${e(tileNames[i])}, ${j?'after firing':'before clear glaze'}" aria-label="Enlarge ${e(tileNames[i])}, ${j?'after firing':'before clear glaze'}">${picture(e,file,(j?'Fired surface of ':'Underglaze on ')+tileNames[i])}</button>`).join('')}</div>`).join('')}</div>
        </figure>
      </div>`
    ],0)}
      </div>`);
    const references = `
      <h4>Authorship and artistic judgment</h4>
      <p>Henri Matisse, <cite>Notes of a Painter</cite>, <cite>La Grande Revue</cite>, 25 December 1908. Margaret A. Boden, <cite>${external('https://www.sciencedirect.com/science/article/pii/S0004370298000551','Creativity and Artificial Intelligence')}</cite>, <cite>Artificial Intelligence</cite> 103, 1998, pp. 347–356. Lucy A. Suchman, <cite>Plans and Situated Actions</cite>, Cambridge University Press, 1987.</p>
      <p>John Dewey’s <cite>Art as Experience</cite> (1934) informed how I followed a gesture through its consequences. Roland Barthes’s <cite>The Death of the Author</cite> (<cite>Aspen</cite>, 1967) helped me distinguish the choices I recorded from the meanings a viewer might find.</p>
      <p>Lucy Suchman, <cite>Located Accountabilities in Technology Production</cite> (2002), informed how I recorded the roles of the artist, models and programming assistance.</p>
      <h4>Human–computer interaction</h4>
      <p>Ben Shneiderman (2007). ${external('https://doi.org/10.1145/1323688.1323689','Creativity Support Tools: Accelerating Discovery and Innovation')}. <cite>Communications of the ACM</cite>, 50(12), 20–32.</p>
      <p>Todd Lubart (2005). ${external('https://doi.org/10.1016/j.ijhcs.2005.04.002','How can computers be partners in the creative process: Classification and commentary on the Special Issue')}. <cite>International Journal of Human-Computer Studies</cite>, 63(4–5), 365–369.</p>
      <p>Sebastian Deterding, Jonathan Hook, Rebecca Fiebrink, Marco Gillies, Jeremy Gow, Memo Akten, Gillian Smith, Antonios Liapis and Kate Compton (2017). ${external('https://doi.org/10.1145/3027063.3027072','Mixed-Initiative Creative Interfaces')}. <cite>CHI Extended Abstracts</cite>, 628–635.</p>
      <p>John Zimmerman, Jodi Forlizzi and Shelley Evenson (2007). ${external('https://doi.org/10.1145/1240624.1240704','Research through Design as a Method for Interaction Design Research in HCI')}. <cite>Proceedings of CHI</cite>, 493–502.</p>
      <h4>Design transformations and interview method</h4>
      <p>Vinod Goel, <cite>${external('https://mitpress.mit.edu/9780262071635/sketches-of-thought/','Sketches of Thought')}</cite> (1995), and ${external('https://chunk.cc.gatech.edu/AY2013/cs7601_spring/papers/VGoel-DesignCognition.pdf#page=8','Dissociation of Design Knowledge, p. 8')}. Goel’s distinction between vertical and lateral moves offers a parallel in sketching. The two tests of pictorial function are my own.</p>
      <p>Douglas Harper, ${external('https://doi.org/10.1080/14725860220137345','Talking about pictures')}, <cite>Visual Studies</cite> 17(1), 2002. A methodological reference for interviews that use images to elicit discussion. Here the artists and I compared their paintings with drafts.</p>
      <h4>Studio materials</h4>
      <p>${external('https://www.maycocolors.com/color/fired/fundamentals-underglazes/','Mayco Fundamentals Underglazes')} covers application on greenware and bisque and the effect of a clear coat. I used the studio’s own clear glaze. ${external('https://www.ortonceramic.com/pyrometric-cones-faq','Orton’s guide to pyrometric cones')} explains heatwork. ${external('https://ceramicartsnetwork.org/ceramics-monthly/ceramics-monthly-article/techno-file-clear-glaze-clarity','Clear Glaze Clarity')} discusses how glaze thickness and firing affect transparency.</p>
      <h4>Design and policy</h4>
      <p>Nono Martínez Alonso, <cite>${external('https://nono.ma/suggestive-drawing','Suggestive Drawing')}</cite>, Harvard Graduate School of Design, 2017. Marc Dunand, <cite>${external('https://marcdunand.com/work/major-works/collaborative-drawing-machine/','Collaborative Drawing Machine')}</cite>, 2025.</p>
      <p>U.S. Copyright Office, <cite>Copyright and Artificial Intelligence, Part 2: Copyrightability</cite>, January 2025.</p>
      <h4>Portrait credits</h4>
      <p>Henri Matisse by Alvin Langdon Coburn, 1913, New York Public Library, public domain. ${external('https://commons.wikimedia.org/wiki/File:Margaret_Boden_01.JPG','Margaret Boden by Bengt Oberger')}, 2015, displayed in a circular monochrome crop under ${external('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}. Lucy Suchman, Lancaster University profile, monochrome detail.</p>
      <h4>Subject and style</h4>
      <p>${external('https://openaccess.thecvf.com/content/ICCV2025/papers/Fu_Co-Painter_Fine-Grained_Controllable_Image_Stylization_via_Implicit_Decoupling_and_Adaptive_ICCV_2025_paper.pdf','Co-Painter')} and ${external('https://arxiv.org/abs/2412.04465','UnZipLoRA')} led me to evaluate color, stroke and subject separately.</p>
      <h4>Models and image guidance</h4>
      <p>Rombach et al., ${external('https://arxiv.org/abs/2112.10752','High-Resolution Image Synthesis with Latent Diffusion Models')}, 2022. Hu et al., ${external('https://arxiv.org/abs/2106.09685','LoRA')}, 2021 preprint. Zhang et al., ${external('https://arxiv.org/abs/2302.05543','ControlNet')}, 2023. Ye et al., ${external('https://arxiv.org/abs/2308.06721','IP-Adapter')}, 2023.</p>
      <p>${external('https://paircustomization.github.io/','Pair Customization')} and ${external('https://arxiv.org/abs/2302.08453','T2I-Adapter')} informed how I tested each input in paired renders.</p>
      <h4>Training objectives</h4>
      <p>I used ${external('https://arxiv.org/abs/2303.09556','Min-SNR')} weighting in the later paired runs. ${external('https://arxiv.org/abs/2411.04873','Boosting Latent Diffusion with Perceptual Objectives')} prompted my test with decoded patches.</p>
      <h4>Layers and feedback</h4>
      <p>${external('https://arxiv.org/abs/2505.21541','DiffDecompose')} raised the question of how much a photograph can reveal about layers of paint. ${external('https://styledrop.github.io/','StyleDrop')} made me consider when feedback should influence a new image.</p>`;
    // The same outline keeps the figures anonymous. Only the paint varies.
    const artistProfile = (key, reverse = false) => {
      const id = 'am-profile-' + key;
      const body = 'M79 12C101 12 119 24 121 44C122 50 119 54 119 57C119 61 125 68 130 74Q134 79 128 80L121 82C120 85 124 88 120 90L116 91Q122 94 118 97C115 100 119 105 115 109C110 114 96 108 93 115Q89 127 111 132Q133 139 141 151C114 161 56 158 21 150C21 141 32 135 45 129Q59 123 56 105C55 95 38 87 34 68C26 32 48 11 79 12Z';
      return `<svg class="am-sitter" aria-hidden="true" focusable="false" viewBox="0 0 164 166">
        <defs>
          <path id="${id}" d="${body}"/>
          <clipPath id="${id}-crop"><use href="#${id}"/></clipPath>
        </defs>
        <g${reverse?' transform="translate(164 0) scale(-1 1)"':''}>
          <use href="#${id}" transform="translate(-7 1) rotate(-3 78 80)" fill="var(--am-dye)"/>
          <image href="assets/authorship/voices/${key}.webp" width="164" height="164" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}-crop)"/>
          <g stroke="var(--am-trace)" fill="none" stroke-width="1.08" stroke-linecap="round" stroke-linejoin="round">
            <path d="M45 94C21 70 25 33 57 17C90 0 124 21 125 46Q126 53 124 57Q125 62 135 74Q140 81 127 83Q126 88 124 91M116 114Q107 116 101 115Q96 115 97 119Q98 126 118 130Q136 136 145 150"/>
            <path d="M16 149Q59 165 129 156Q143 154 151 150M58 161Q90 164 112 160"/>
          </g>
        </g>
      </svg>`;
    };
    const nextStudies = [
      ['Independent review','I’ll ask artists to trace one change from proposal to final mark, before and after reading their notes. I’ll check both accounts against dated drafts.'],
      ['Personal LoRA','On new paintings, I’ll vary only the presence of LoRA. With labels hidden, I’ll assess whether lines stay legible across color changes.'],
      ['Fired color','I’ll fire matching overlaps together, one with clear glaze. Under the same light, I’ll measure contrast and record which layer appears closer.']
    ];
    // These are later technical checks. The sessions ran from October into November.
    const checkImage = (key,label,alt)=>`<figure>
      <button type="button" data-am-image class="am-image" aria-label="Enlarge ${e(label)}" data-am-label="${e(label)}">
        <img loading="lazy" decoding="async" src="assets/authorship/fieldnotes/${key}.webp" width="384" height="384" alt="${e(alt)}">
      </button>
    </figure>`;
    const pairCheck = (key,subject,addition,details)=>`<div class="am-outputs">
      ${['','-light'].map((suffix,i)=>`<div class="am-run">
        <div class="am-results">
          ${checkImage(key+'-0'+suffix, subject+' · Base prompt · '+(i?'0.22':'0.56'),details[2*i])}
          ${checkImage(key+'-1'+suffix, subject+' · '+addition+' · '+(i?'0.22':'0.56'),details[2*i+1])}
        </div>
        <div class="am-run-caption">${i?'Less influence':'More influence'} · ${i?'0.22':'0.56'}</div>
      </div>`).join('')}
    </div>`;
    const technicalChecks = [
      `<h5>Local check</h5>
       <p>I added a bed beside a window to a prompt about colored planes. <strong>Both revisions kept the palette. I could identify neither a bed nor a window.</strong></p>
       ${pairCheck('slate','Subject choice','Bed and window',[
         'Blue, ochre and cream planes form a grid with no clear bed.',
         'A cream diamond fills the center, without a recognizable bedroom.',
         'Four muted blocks overlap a pale oval.','A red seam divides a pale diamond from a dark plane.'
       ])}`,
      `<h5>Local check</h5>
       <p>I asked for a crisp pitcher against a swirling curtain. <strong>At 0.22 the pitcher emerged. The added instruction sharpened the rim, but the swirl still crossed the body.</strong></p>
       ${pairCheck('amber','Selective brushwork','Defined rim and loose curtain',[
         'Orange brushstrokes form a deep swirl across the foreground.',
         'The white arc remains inside the swirl. The pitcher is hard to identify.',
         'A violet pitcher emerges against a broad orange swirl.','A white rim and two curved handles frame a violet swirl on the pitcher.'
       ])}`,
      `<h5>Local check</h5>
       <p>I asked for wider gaps. <strong>The washes still touch.</strong> In the first image, the orange band spans 7 of 384 pixels at the circled point. Change the tile width to see that band in a fixed <strong>8 mm detail</strong>, assuming the image fills the tile before firing.</p>
       <div class="am-outputs am-single-run">
         <div class="am-run">
           <div class="am-results">
             ${checkImage('coral-0','Scale · Base prompt','An orange band separates the blue from the yellow wash. I sampled it near the top of the image.')}
             ${checkImage('coral-1','Scale · Wider gap requested','A thin cream line follows the pink shape. No wide opening separates it from the green.')}
           </div>
           <div class="am-run-caption">Base and revised · 0.56</div>
         </div>
         <div class="am-scale-fact">
           <label for="am-tile-width">Tile width <span id="am-print-width">10 cm</span></label>
           <input type="range" min="6" max="24" step="1" value="10" id="am-tile-width" aria-describedby="am-band-note">
           <div class="am-band-detail" aria-hidden="true">
             <img src="assets/authorship/fieldnotes/coral-0.webp" alt="" width="384" height="384" loading="lazy" decoding="async">
             <span class="am-band-measure"></span>
           </div>
           <p id="am-band-note">Orange band <output for="am-tile-width" id="am-band">1.8 mm</output></p>
         </div>
       </div>`,
      `<h5>Local check</h5>
       <p>I rendered a neutral scene and separately simulated a missing output. The log marked generation as failed and <strong>left the artist’s decision open</strong>. This check cannot explain the original errors.</p>
       <div class="am-outputs am-output-state">
         <div class="am-run">
           ${checkImage('indigo-0','Separate, non-sensitive control','Two windows and a deep blue awning on a yellow wall.')}
           <div class="am-run-caption">Control</div>
         </div>
         <dl class="am-stoplog">
           <dt>Simulated return</dt><dd>No image</dd>
           <dt>Generation</dt><dd>Failed</dd>
           <dt>Artist decision</dt><dd>None recorded</dd>
         </dl>
       </div>`
    ];
    const sessions = chapter(8,`
      <section class="am-followup" aria-labelledby="authorship-transfer">
        <h3 id="authorship-transfer" class="am-study-thesis">I could trace <em>authorship</em> through decisions. Each artist set <span><em>different criteria.</em></span></h3>
        <p class="am-method">From October through late November 2026, I met individually with four artists to see how well my decision record captured their ways of working. <strong>Each brought three paintings of their own.</strong> I explained the study, obtained written consent and demonstrated the workbench.</p>
        <div class="am-session-key">
          <h4>Observation and interviews</h4>
          <p><strong>About 2½ hours</strong> for two trials and a discussion, plus the introduction and closing feedback.</p>
        </div>
        <ol class="am-interview" aria-label="Typical session, with approximate durations">
          <li>
            <h4>First trial</h4><span class="am-duration">About 60 minutes</span>
            <p>I operated the software and took notes by hand. The artist directed the work. I held back my suggestions.</p>
          </li>
          <li>
            <h4>Joint review</h4><span class="am-duration">About 30 minutes</span>
            <p>I used the images as interview prompts. With versions side by side, I asked what the artist would keep, change or discard and why. Then I shared my reading.</p>
          </li>
          <li>
            <h4>Second trial</h4><span class="am-duration">About 60 minutes</span>
            <p>The artist tried changes we had discussed. Afterwards we revisited what might carry over to a new painting.</p>
          </li>
        </ol>
        <p class="am-protocol-note"><strong>Three artists reviewed new compositions.</strong> One received no new composition to judge. The number of proposals varied. My notes document individual decisions and reasons without a complete tally of proposals each artist saw, kept, revised or declined.</p>
        <div class="am-docspread">
          <div class="am-consent">
            <h4>Consent and records</h4>
            <p>This English summary reconstructs our agreement and my notes. The signed forms and handwritten notes remain private paper records.</p>
            <table aria-label="Consent and handling of study materials">
              <thead><tr><th scope="col">Record</th><th scope="col">Handling and permitted use</th></tr></thead>
              <tbody>
                <tr><th scope="row">Consent</th><td>Each artist signed a form agreeing to an anonymous account of the session.</td></tr>
                <tr><th scope="row">Paintings</th><td>The artists retained photos of their work. We agreed that the original photographs would stay private.</td></tr>
                <tr><th scope="row">Notes</th><td>I recorded choices and reasons by hand. The English versions separate the artists’ feedback from my interpretation.</td></tr>
                <tr><th scope="row">Silhouettes</th><td>These contain approved, anonymous AI variations based on the artists’ work. I reused those variations in later technical checks.</td></tr>
              </tbody>
            </table>
          </div>
          <figure class="am-notestack">
            <div class="am-stackprint">
              <img src="assets/authorship/fieldnotes/sheet-1.webp?v=ca5366f49b6c" width="620" height="802" loading="lazy" alt="Reconstructed note on keeping an idea while setting the image aside.">
              <img src="assets/authorship/fieldnotes/sheet-2.webp?v=e6f19d57a814" width="620" height="802" loading="lazy" alt="Reconstructed note on recognizing a brushwork habit through feedback.">
            </div>
            <figcaption>Two reconstructed records in my lettering. Each follows a proposal, the artist’s response, the reason and the outcome.</figcaption>
          </figure>
        </div>
        <div class="am-reading-key">
          <h3>From artist feedback to model tests</h3>
          <p>I paired each account with a <strong>separate technical check</strong> I ran in December. I used the anonymous variations as references. The artists did not evaluate these later images.</p>
          <p class="am-control-key">Each pair starts with the same noise. I added one instruction on the right. For subject and brushwork, I repeated the test with less influence from the reference image, reducing its weight from 0.56 to 0.22.</p>
        </div>
        <div class="am-practices">
          <article aria-labelledby="am-practice-subject">
            <h4 id="am-practice-subject"><span>The choice of subject</span></h4>
            <div class="am-portrait">${artistProfile('slate')}</div>
            <p class="am-reaction"><span class="am-practice-description">Everyday interiors in softly blended color, from small studies to large canvases.</span>The palette felt familiar. The invented scene felt far removed from daily life. The artist <strong>kept the idea as inspiration</strong>, declined the image as a painting reference and asked to start with an observed scene. Subject choice was part of this artist’s visual language.</p>
            <div class="am-trial-record">${technicalChecks[0]}</div>
            <figure class="am-test-sketch">
              <svg viewBox="0 0 336 140" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Two scenes share the same pink, ochre and slate palette. A window in an invented room becomes a mirror above a sink.">

                <g id="am-room">
                  <path fill="#f0d8d2" d="M3 17L155 8L159 126L8 132Z"/>
                  <path fill="#d09a8c" d="M4 18L44 30L46 90L8 124Z"/>
                  <path fill="#f0c273" d="M34 14L78 12L83 104L42 98Z"/>
                  <path fill="#9fbab5" d="M84 22L143 18L144 86L86 84Z"/>
                  <path fill="#f7e4bf" d="M86 62L142 24L143 43L86 70Z"/>
                  <path fill="#795368" d="M7 117L73 87L157 86L158 127L8 133Z"/>
                  <path fill="#425565" d="M10 127L73 102L106 107L82 129Z"/>
                  <path stroke="#673f51" stroke-width="2" d="M5 56L3 17L155 8L158 122M154 127L8 133L6 67M85 23L142 18L144 85L86 84L84 28M8 115L75 86L156 87M77 13L75 86"/>
                </g>
                <use href="#am-room"/>
                <path fill="#324c5a" d="M45 40Q26 40 28 64L29 104L61 92V60Q61 40 45 40"/>
                <path fill="#e9bc72" d="M76 78L126 65L150 72L99 87L100 115L76 110Z"/>
                <path fill="#c37677" d="M99 87L150 72L150 99L100 115Z"/>
                <path fill="#f9e7ca" d="M77 78L126 65L150 72L99 87Z"/>
                <path stroke="#573b46" stroke-width="2.2" d="M23 101L23 61Q24 33 45 35T66 64L66 89M77 78L126 65L150 72L150 99L100 115L76 110ZM77 78L100 87L149 72M100 88L100 115M110 21L111 65"/>
                <use href="#am-room" transform="translate(173 1)"/>
                <path fill="#f9e6ca" d="M180 99L233 76L330 82L330 105L289 129L183 131Z"/>
                <path fill="#a87471" d="M217 107C218 83 302 81 303 102C300 126 219 128 217 107"/>
                <path fill="#eab49e" d="M227 112Q257 87 297 107Q278 125 227 112"/>
                <path fill="#466477" d="M263 95V77Q265 63 251 68Q242 72 244 82L251 83Q250 73 256 75V96Z"/>
                <path fill="#c2786d" d="M202 42L233 43L228 79L199 83Z"/>
                <path stroke="#694358" stroke-width="2" d="M181 98L233 76L329 82M179 106L182 131L290 129L328 107M217 105C217 85 300 82 303 102S224 131 217 107M192 42L236 41M202 43L199 85L228 79L232 42M254 95Q259 62 250 81L243 80C242 61 265 58 265 78V94L252 96"/>
                <path stroke="#fff1da" stroke-width="3" d="M203 53L229 51M209 44L205 76M223 44L220 79M204 68L225 66"/>
                <path fill="#8fa9aa" d="M293 70L307 71L311 96L295 97Z"/>
                <path stroke="#3d4b58" stroke-width="2.5" d="M290 62L303 61L302 71M293 70L307 71L311 96L295 97Z"/>
              </svg>
              <figcaption><span>Invented space</span><span>Daily routine</span></figcaption>
            </figure>
            <div class="am-validation">
              <h5>Next test</h5>
              <p>Compare a text prompt with a layout from the artist’s own photograph. Ask the artist to rate familiarity and surprise separately.</p>
            </div>
          </article>
          <article aria-labelledby="am-practice-brushwork">
            <h4 id="am-practice-brushwork"><span>Selective abstraction</span></h4>
            <div class="am-portrait">${artistProfile('amber',true)}</div>
            <p class="am-reaction"><span class="am-practice-description">Small and midsize paintings from film stills, with precise details and swirling strokes.</span>The artist declined the image. Reading a summary of their corrections <strong>made a habit visible</strong>. The subject guided where to sharpen an edge, shift color or let a form dissolve. The artist wanted to use that insight to plan future work.</p>
            <div class="am-trial-record">${technicalChecks[1]}</div>
            <figure class="am-test-sketch">
              <svg viewBox="0 0 336 140" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="The light and background dissolve into similar swirls on the left. On the right, the shade has a sharp edge against the loose strokes.">

                <g id="am-lamp">
                  <path fill="#4d4868" d="M4 11L153 14L158 129L6 126Z"/>
                  <path fill="#577e94" d="M7 14Q80 73 51 95T9 123ZM70 13Q124 47 155 83L153 15Z"/>
                  <path fill="#cb5f40" d="M5 48Q46 61 29 80C14 101 105 71 157 93L158 126L7 127Z"/>
                  <path fill="#ed993a" d="M6 96Q37 67 52 85C72 115 141 76 157 107L158 127L6 125Z"/>
                  <path stroke="#aeabba" stroke-width="6" d="M9 27C26 80 58 26 19 23Q9 23 22 39M110 28C148 53 159 20 125 21M138 73Q117 49 139 56L152 70"/>
                  <path stroke="#6c3540" stroke-width="6" d="M9 113C35 82 60 104 100 104Q127 101 152 89"/>
                  <path stroke="#ffcc70" stroke-width="4" d="M19 119Q39 101 56 112T93 120Q148 96 140 114Q137 121 124 119M13 61Q38 65 22 85M101 85Q120 72 146 82"/>
                  <path stroke="#382d41" stroke-width="2" d="M4 38L4 11L153 14L158 129L6 126L4 46M12 95Q30 85 49 88M102 96Q125 96 151 85"/>
                </g>
                <use href="#am-lamp"/>
                <path fill="#f9c262" d="M30 68C76 46 37 27 85 31C122 35 95 58 138 64Q121 88 84 75Q70 91 103 100Q82 119 49 101Q88 97 67 78Q44 84 30 68"/>
                <path stroke="#ce5443" stroke-width="7" d="M49 66C81 55 47 32 84 42S85 63 118 62M42 77C85 44 81 89 112 75M70 104Q92 96 80 84"/>
                <path stroke="#fff2ad" stroke-width="4" d="M41 69C59 47 92 74 90 49Q87 35 72 46M95 65Q118 77 131 68"/>
                <use href="#am-lamp" transform="translate(173 1)"/>
                <path fill="#592d47" d="M248 63L260 62L263 99Q287 100 288 109L224 110Q226 100 248 99Z"/>
                <path fill="#faac46" d="M229 31L275 30L297 73L211 76Z"/>
                <path fill="#ffe6a2" d="M235 33L253 32L250 74L220 76Z"/>
                <path fill="#d85a3f" d="M263 31L276 30L297 73L275 74Z"/>
                <path fill="#ffdc87" d="M209 74Q248 68 297 72Q259 88 209 74"/>
                <path stroke="#492439" stroke-width="2.8" d="M229 31L275 30L297 73Q258 88 210 75ZM211 74Q249 69 296 73M246 82L248 98Q228 100 224 110L287 109Q284 100 263 98L261 81M277 81V93"/>
                <path stroke="#ffdf83" stroke-width="2.5" d="M251 84L252 101L236 106"/>
              </svg>
              <figcaption><span>Uniform swirls</span><span>Selective edges</span></figcaption>
            </figure>
            <div class="am-validation">
              <h5>Next test</h5>
              <p>Save the artist’s rule with an exception. On a new scene, compare text alone with a mask that limits swirls to selected areas. Ask the artist to mark mismatches.</p>
            </div>
          </article>
          <article aria-labelledby="am-practice-scale">
            <h4 id="am-practice-scale"><span>Physical scale</span></h4>
            <div class="am-portrait">${artistProfile('coral')}</div>
            <p class="am-reaction"><span class="am-practice-description">Large abstract canvases with organic forms, translucent washes and a limited palette.</span>The artist valued the way the proposal preserved overlapping washes. Moving to a tile small enough for the kiln meant <strong>rethinking the space between marks</strong>. The workbench had no way to account for the size of the tile.<span class="am-critique">In a later studio critique, I noted how the weight of dark paint played against the depth of the washes.</span></p>
            <div class="am-trial-record">${technicalChecks[2]}</div>
            <figure class="am-test-sketch">
              <svg viewBox="0 0 336 140" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Two discs show the same translucent fields. Three strokes merge on the first. Wider spacing keeps all three distinct on the second.">

                <defs>
                  <clipPath id="am-tile-edge"><path d="M80 8C165 9 169 129 80 129C4 130-6 11 80 8"/></clipPath>
                  <g id="am-tile-plan">
                    <path fill="#ccaf9d" d="M12 78C0 2 146 -29 148 69C155 150 29 164 12 78"/>
                    <g clip-path="url(#am-tile-edge)">
                      <image href="assets/authorship/voices/coral.webp" x="10" y="6" width="139" height="130" preserveAspectRatio="xMidYMid slice"/>
                      <path fill="#fbe19a" fill-opacity=".62" d="M58 5Q105 27 49 62C13 90 44 117 20 130L9 92Q66 37 58 5"/>
                      <path fill="#266467" fill-opacity=".47" d="M4 6L144 21L117 39Q57 18 18 107Z"/>
                      <path fill="#fef2d0" fill-opacity=".61" d="M48 116Q62 39 116 45Q163 58 138 106L68 128Z"/>
                    </g>
                    <path stroke="#753c40" stroke-width="1.6" d="M64 10C146 -10 186 111 95 128C10 146-24 35 60 11M23 110Q51 144 104 132"/>
                  </g>
                </defs>
                <use href="#am-tile-plan"/>
                <use href="#am-tile-plan" x="176"/>
                <g stroke="#173238" stroke-width="12" stroke-opacity=".85">
                  <path d="M58 91Q66 59 97 52M65 99Q75 67 104 60M72 106Q79 81 113 68"/>
                  <path d="M219 75Q230 46 261 40M233 93Q246 64 277 57M253 105Q262 86 295 75"/>
                </g>
                <path stroke="#fff7e0" stroke-width="2.8" d="M50 77Q58 53 79 49M215 66Q228 38 250 35M249 94Q263 74 287 70"/>
              </svg>
              <figcaption><span>Reduced</span><span>Respaced</span></figcaption>
            </figure>
            <div class="am-validation">
              <h5>Next test</h5>
              <p>Enter tile and brush dimensions. Recompose narrow gaps, then fire both versions together and compare which gaps remain open.</p>
            </div>
          </article>
          <article aria-labelledby="am-practice-interruption">
            <h4 id="am-practice-interruption"><span>Interrupted session</span></h4>
            <div class="am-portrait">${artistProfile('indigo',true)}</div>
            <p class="am-reaction"><span class="am-practice-description">Mostly midsize figurative paintings. Thick layers and color contrasts give forms weight.</span>The artist <strong>refined the flat study’s colors</strong> and rewrote the prompt to keep the intended subject. Generation failed repeatedly. We stopped in mid-October. The artist raised concerns about privacy and whose subject matter the tool could support.</p>
            <div class="am-trial-record">${technicalChecks[3]}</div>
            <figure class="am-test-sketch">
              <svg viewBox="0 0 336 132" fill="none" role="img" aria-label="An empty image frame and an optional local sketchbook show how an artist could record an intention without uploading a painting." focusable="false" stroke-linejoin="round" stroke-linecap="round">
                <path fill="#ddd7e8" d="M14 21L133 5L146 108L27 124Z"/>
                <path fill="#faf2de" d="M16 8L144 17L135 115L7 106Z"/>
                <path fill="#f5f0f7" d="M24 15L138 23L130 98L18 91Z"/>
                <path stroke="#756184" stroke-width="1.6" d="M9 83L16 8L141 17M143 21L135 115L8 107L9 92M19 91L126 98M23 17L25 15L135 23M71 104L93 105"/>
                <path stroke="#8b799d" stroke-dasharray="5 4" stroke-width="1.45" d="M34 25L128 31L123 88L29 81Z"/>
                <path fill="#e5bd83" opacity=".76" d="M62 5L100 4L98 8L100 11L98 18L60 19L62 14L60 11Z"/>
                <path fill="#b6a9ce" opacity=".65" d="M190 30Q224 13 249 25Q292 10 317 22L323 106Q299 98 257 116Q224 104 191 115Z"/>
                <path fill="#79618d" d="M188 28Q225 15 251 24L256 110Q218 96 187 110Z"/>
                <path fill="#fff3dc" d="M191 19Q223 10 249 21Q277 4 312 14L318 99Q276 93 256 107Q219 94 186 103Z"/>
                <path fill="#ebe2eb" d="M249 21L256 107Q267 97 277 97T318 99L313 13Q283 5 249 21Z"/>
                <path fill="#eec6ac" d="M196 33Q223 23 241 34L241 61L196 61Z"/>
                <path fill="#907d9d" d="M196 39Q202 33 214 46Q230 58 241 46L242 61L196 62Z"/>
                <path fill="#567374" d="M196 58Q207 47 217 48L242 53L241 62L196 61Z"/>
                <circle cx="231" cy="40" r="6" fill="#ffdf8a"/>
                <path stroke="#625171" stroke-width="1.65" d="M187 101L191 19Q225 7 249 21Q279 3 312 14L318 98Q283 93 256 108Q224 95 187 103M250 24L255 103M195 69Q213 66 239 70M196 76Q212 73 234 76M194 84Q213 82 228 84M263 33Q284 26 302 29M265 40Q283 34 303 36M263 48Q280 42 292 44M265 64Q278 59 304 60M267 72L285 69M266 80Q292 72 299 76"/>
                <path fill="#f5ce86" d="M278 88L296 76L321 17L310 12L283 71Z"/>
                <path stroke="#725177" stroke-width="1.4" d="M278 88L295 76L321 17L310 12L283 71ZM284 70L294 75M290 72L315 16"/>
                <path fill="#624868" d="M277 89L281 78L287 82Z"/>
                <path stroke="#956576" stroke-width="2.5" d="M308 18L318 23"/>
              </svg>
              <figcaption><span>No proposal</span><span>Private note</span></figcaption>
            </figure>
            <div class="am-validation">
              <h5>Next test</h5>
              <p>Save color edits before generating. Test that a restriction, an error or a voluntary stop preserves those edits. Count a rejection only when the artist declines a draft.</p>
            </div>
          </article>
        </div>
        <p class="am-note am-attribution">The sketches illustrate proposed tests. I ran the December checks in ComfyUI with Stable Diffusion 1.5 and IP-Adapter at 384 × 384 pixels. I used a single starting noise pattern (seed 173), so the results apply to these runs.</p>
        <section class="am-access" aria-labelledby="am-access-title">
          <h3 id="am-access-title">When a filter limits artistic choice</h3>
          <p>The artist could refine the colors in a flat study. Once the subject became specific, the interface restricted what the artist could explore. <strong>An archive that begins with a completed composition would erase the artist’s earlier decisions.</strong> The record needs to distinguish the artist’s response from the system’s response.</p>
          <dl>
            <div><dt>Content restriction</dt><dd>On some attempts the interface flagged sensitive content. The system blocked the proposal before the artist could evaluate it.</dd></div>
            <div><dt>Unexplained error</dt><dd>Other attempts returned an error without a reason. I could not determine whether a filter caused those failures.</dd></div>
            <div><dt>Artist rejection</dt><dd>A rejection requires a proposal the artist saw and declined. Here I can document color revisions. There was no composition to reject.</dd></div>
          </dl>
        </section>
      </section>`);

    const reflection = chapter(9,`
      <div class="am-synthesis">
      <div class="am-botanical" aria-hidden="true">
        ${picture(e,'study50/peony.png','')}
        <img alt="" width="437" height="583" loading="lazy" src="assets/authorship/study50/swan-line.svg">
      </div>
      <div class="am-reflection-lead">
        <h3>How my intentions changed</h3>
        <p>The record showed me two ways a proposal could shape my work. I could carry a mark into the next painting, or I could <strong>change the criteria I used to judge it</strong>.</p>
      </div>
      <div class="am-split am-space am-reflect" id="authorship-swan">
        <div>
          <p>In <em>Swan Lake</em>, I let the birds disappear once I recognized the rhythm of their necks in rows of theater seats. In <em>Koi</em>, I rejected the way the fish clustered together and kept the surrounding water.</p>
          <p>With <em>Withered Lotus</em>, I asked for yellow and orange. Comparing two versions showed me that I cared about how distant marks answered one another. <strong>A rejected image could still contribute to the work by changing what I looked for next.</strong></p>
        </div>
        ${images('am-two',[
          ['swan-base.png','Neck study for Swan Lake','A wing and the long curve of a neck are difficult to separate.'],
          ['swan-theatre.png','The same curve in a theater','Rows of seats repeat the arcs of the swan drawing.']
        ])}
      </div>
      <div class="am-study-finding">
        <h3>What I can attribute to my hand</h3>
        <p>The difference between intention and outcome became clearest on clay. I widened the gaps in <em>White Blossoms</em> to lead the eye across the tile. In <em>Flowers and a Vessel</em>, the leaves appeared darker after firing and the center came forward. <strong>I could attribute the spacing to my hand. The contrast surprised me.</strong> The earlier versions kept me from confusing the two.</p>
        <h3 class="am-small-space">Whose criteria the workbench should learn</h3>
        <p><strong>What carried across practices was a method for tracing decisions. The criteria for recognizing a visual language belonged to each artist.</strong> I often start with composition. The interviews left open whether others do too. One artist recognized the palette yet rejected the subject. Another valued the translucent layers but needed more space between marks on a smaller surface.</p>
        <p>One artist declined a draft and kept a way of deciding where to loosen a stroke. This suggests a second use for the archive. <strong>It can preserve a way of looking</strong> even when the artist carries no part of the generated image into the next work.</p>
        <p>To carry a discovery into the next painting, I added a note for <strong>what to preserve, when it matters and an exception</strong>. After Gemini reads a new painting independently, the artist can apply the note to one proposal.</p>
        <h3 class="am-small-space">Who the study leaves out</h3>
        <p>I heard only from artists willing to try AI. Even these artists wanted control over how their images were used. Requiring an image at the outset may exclude artists whose concerns are strongest. I want artists to be able to <strong>record a decision without uploading a painting</strong> and to choose separately whether an image may be used for generation, training or public display.</p>
        <h3 class="am-small-space">Limits of the study</h3>
        <p>Zimmerman and colleagues ask what others can build on. My contribution is a <strong>record of what the system offered, how the artist responded and what changed, if anything</strong>. I followed that sequence through firing in my own practice. The four sessions documented responses to drafts and system limits. They leave open what would survive in each artist’s finished work.</p>
        <p class="am-study-limit">My reading may have influenced the second trial. I tested the one-use note with sample records. Whether artists can independently reconstruct a decision from their own records remains open.</p>
      </div>
      </div>
      <div class="am-space am-future">
        <h3>Next experiments</h3>
        <ol class="am-sketchbook">
          ${nextStudies.map(([title,body],i)=>`<li>
            ${paperMark(i)}
            <h4>${title}</h4><p>${body}</p>
          </li>`).join('')}
        </ol>
      </div>
      <div class="am-sources-inline am-end">
        <button type="button" class="am-text-link" aria-controls="am-references" aria-expanded="false" data-am-credits>Research sources and image credits</button>
      </div>
      <div id="am-references" hidden>${references}</div>`);
    return [research,workflow,reading,composition,models,feedback,ceramics,sessions,reflection,
      '<dialog class="am-folio" aria-labelledby="am-folio-title"></dialog>',...notebook].join('');
  }


  // Match coordinates in the three source files without cropping the original
  // painting to a square. The detail strip below each uses its own aspect.
  function connectStudies(article,listen) {
    const panel=article.querySelector('#authorship-stones .am-scan').closest('.am-notesheet');
    const areas=Array.from(panel.querySelectorAll('.am-scan'));
    const w=.34,h=.185;
    let x,y;
    function move(a,b) {
      x=Math.max(w/2,Math.min(1-w/2,a));
      y=Math.max(h/2,Math.min(1-h/2,b));
      for(const [k,n] of Object.entries({x:x-w/2,y:y-h/2,w,h,dx:-(x-w/2)/w,dy:-(y-h/2)/h,sw:1/w,sh:1/h})) {
        panel.style.setProperty('--scan-'+k,(n*100)+'%');
      }
    }
    move(.716,.753);
    for(const button of areas) {
      const at=event=>{
        const r=button.getBoundingClientRect();
        if(r.width&&r.height) move((event.clientX-r.left)/r.width,(event.clientY-r.top)/r.height);
      };
      listen(button,'pointermove',event=>{if(event.pointerType==='mouse')at(event)});
      listen(button,'click',event=>{
        if(event.detail) at(event);
        else if(x>.5) move(.34,.29);
        else move(.716,.753);
      });
      listen(button,'keydown',event=>{
        const d=event.shiftKey ? .1 : .025;
        const by={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[event.key];
        if(!by)return;
        event.preventDefault();
        move(x+by[0],y+by[1]);
      });
    }
  }

  function setup(article,listen) {
    connectStudies(article,listen);
    const tileWidth=article.querySelector('#am-tile-width');
    if (tileWidth) {
      const span=article.querySelector('#am-band');
      const detail=article.querySelector('.am-band-detail');
      const value=article.querySelector('#am-print-width');
      // Full-width transfer before firing. Sample pixels 186–192 on row 60.
      // The same 8 mm window stays centered on the sample as the tile changes.
      const pixels=384, sample=7, viewMM=8;
      const updateWidth=()=>{
        const cm=tileWidth.valueAsNumber, widthMM=cm*10;
        const mm=widthMM*sample/pixels;
        value.textContent=cm+' cm';
        tileWidth.setAttribute('aria-valuetext',cm+' centimeters');
        detail.style.setProperty('--image-width',(100*widthMM/viewMM)+'%');
        detail.style.setProperty('--mark-width',(100*mm/viewMM)+'%');
        span.textContent=mm.toFixed(1)+' mm';
      };
      listen(tileWidth,'input',updateWidth);
      updateWidth();
    }
    for (const panel of article.querySelectorAll('[data-am-plan]')) {
      const caption = panel.querySelector('figcaption[data-full]');
      const controls = panel.querySelectorAll('[data-ink]');
      for (const part of controls) listen(part,'click',()=>{
        const active = part.getAttribute('aria-pressed') !== 'true';
        controls.forEach(b=>b.setAttribute('aria-pressed',String(active && b===part)));
        const paths=panel.querySelectorAll('[data-set]');
        let count=0;
        paths.forEach(path=>{
          const selected=active && path.dataset.set===part.dataset.ink;
          path.classList.toggle('am-ink-hit',selected);
          if(selected) count++;
        });
        panel.classList.toggle('am-isolate',active);
        caption.textContent=active ? `${count} of ${paths.length} paths highlighted` : caption.dataset.full;
      });
    }
    connectColorBench(article,listen);
    connectLotus(article,listen);
    // Only explicit navigation changes the address. Reading and scrolling never add entries.
    const remember = id => {
      const url = id ? chapterHref(id) : '#project/authorship';
      if (location.hash !== url) history.pushState(null, '', url);
    };
    const folio = article.querySelector('.am-folio');
    let returnTo = null;
    let releaseFiles = () => {};
    listen(article,'click',event=>{
      const chapter = event.target.closest('.case-nav [data-scroll]');
      if (chapter) remember(chapter.dataset.scroll);
      // Back returns to the diagram the reader used, even after scrolling into it.
      const stage = event.target.closest('.am-journey a.am-station,.am-tree a');
      if (stage && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        remember(stage.closest('.am-tree') ? 'authorship-directions' : 'authorship-archive');
      }
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-am-credits')) {
        const credits=article.querySelector('#am-references');
        credits.hidden=!credits.hidden;
        button.setAttribute('aria-expanded',String(!credits.hidden));
        return;
      }
      if (button.hasAttribute('data-am-round')) {
        const chain=button.closest('[data-am-chain]');
        for (const step of chain.querySelectorAll('[data-am-round]')) {
          if (step.closest('[data-am-chain]')!==chain) continue;
          const selected=button===step;
          if (selected) step.setAttribute('aria-current','step');
          else step.removeAttribute('aria-current');
          for (const id of step.getAttribute('aria-controls').split(' ')) {
            chain.querySelector('#'+id).hidden=!selected;
          }
        }
        return;
      }
      if (button.hasAttribute('data-am-image')) {
        const image = button.querySelector('img');
        const label = button.dataset.amLabel || button.closest('figure').querySelector('figcaption').textContent;
        const landscape = button.querySelector('.am-landscape');
        const item = {src:image.getAttribute('src'),alt:image.alt,label};
        const detail = button.querySelector('.am-detail');
        if (landscape) item.scaleScreen = landscape.outerHTML;
        if (detail) item.scaleScreen = detail.outerHTML;
        showImages([item],label,button);
      } else if (button.dataset.amOpen) {
        const entry = article.querySelector('#am-note-'+button.dataset.amOpen);
        if (!entry || folio.open) return;
        returnTo = button;
        releaseFiles();
        folio.replaceChildren(entry.content.cloneNode(true));
        folio.querySelector('h3').id='am-folio-title';
        folio.showModal();
        if (button.dataset.amOpen==='skill') releaseFiles = openInstructions(folio, button.dataset.amFile);
        folio.scrollTop = 0;
      } else if (button.hasAttribute('data-am-close')) folio.close();
    });
    listen(folio,'click',event=>{
      if (event.target!==folio) return;
      const r=folio.getBoundingClientRect();
      if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) folio.close();
    });
    listen(folio,'close',()=>{
      if (folio.open) return;
      releaseFiles();
      releaseFiles = () => {};
      // Preserve the sheet during the native dialog's brief exit transition.
      const fade = folio.getAnimations?.().find(a=>a.transitionProperty==='opacity');
      const clear = ()=>{ if (!folio.open) folio.replaceChildren(); };
      if (fade) fade.finished.then(clear,clear);
      else clear();
      if (returnTo?.isConnected) returnTo.focus({preventScroll:true});
      returnTo=null;
    });
    // A single normalized sampling rectangle drives all three registered views.
    // The full images remain visible. Crops are CSS views into the same files.
    const lens=article.querySelector('[data-am-lens]');
    const w=.30, h=w*(896/512)*(9/16);
    const points=Array.from(lens.querySelectorAll('[data-am-point]'));
    let x,y;
    function position(cx,cy,active) {
      for (const button of points) button.setAttribute('aria-pressed',String(button===active));
      x=Math.max(w/2,Math.min(1-w/2,cx));
      y=Math.max(h/2,Math.min(1-h/2,cy));
      lens.style.setProperty('--am-x',(100*(x-w/2))+'%');
      lens.style.setProperty('--am-y',(100*(y-h/2))+'%');
      lens.style.setProperty('--am-w',100*w+'%');
      lens.style.setProperty('--am-h',100*h+'%');
      lens.style.setProperty('--am-lens-width',100/w+'%');
      lens.style.setProperty('--am-zoom-x',-100*(x-w/2)/w+'%');
      lens.style.setProperty('--am-zoom-y',-100*(y-h/2)/h+'%');
    }
    function inspect(button) {
      const [cx,cy]=button.dataset.amPoint.split(',').map(Number);
      position(cx,cy,button);
    }
    for (const button of points) listen(button,'click',()=>inspect(button));
    inspect(points[2]);
    for (const pane of lens.querySelectorAll('.am-lens-surface')) {
      const atPointer=event=>{
        const rect=pane.getBoundingClientRect();
        if (rect.width && rect.height) position((event.clientX-rect.left)/rect.width,(event.clientY-rect.top)/rect.height);
      };
      listen(pane,'pointermove',event=>{if(event.pointerType!=='touch') atPointer(event)});
      listen(pane,'click',event=>{
        if (event.detail) atPointer(event);
        else inspect(points[x>.5 ? 0 : 2]);
      });
      listen(pane,'keydown',event=>{
        const step = event.shiftKey ? .1 : .025;
        const delta={ArrowUp:[0,-step],ArrowDown:[0,step],ArrowLeft:[-step,0],ArrowRight:[step,0]}[event.key];
        if (!delta) return;
        event.preventDefault();
        position(x+delta[0],y+delta[1]);
      });
    }
  }
  window.AuthorshipStudy = {chapters,cover,body,setup};
})();
