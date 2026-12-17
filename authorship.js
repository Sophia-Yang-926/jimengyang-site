/* Authorship in the Making. The essay uses saved studio records. All image
   inspection runs in the browser. Each study stays tied to its own source. */
(() => {
  const chapterHref = id => '#project/authorship/' +
    (id === 'am-line' ? 'line-color' : id.slice('authorship-'.length));
  const chapters = [
    ['authorship-language', 'Co-creation', 'Discovering a visual language with AI'],
    ['authorship-directions', 'Workflow', 'The co‑creation workflow'],
    ['authorship-reading', 'Visual language', 'From a painting to its visual relationships'],
    ['authorship-tools', 'Composition', 'Two directions for creative exploration'],
    ['authorship-models', 'Models', 'Guiding and testing image generation'],
    ['authorship-workbench', 'Feedback', 'Learning from my decisions'],
    ['authorship-clay', 'Ceramics', 'Repainting on clay'],
    ['authorship-reflection', 'Reflection', 'Reflection and artist feedback']
  ];
  const dimensions = {"lotus-leaves.png":[512,896],"rain-street.png":[512,512],"fish-v3.png":[512,896],"fish-v4.png":[512,896],"flower-arc.png":[512,896],"flower-leaf.png":[512,896],"swan-theatre.png":[512,512],"swan-base.png":[512,512],"swan-text.png":[512,512],"lotus-source.jpg":[640,1200],"fish-source.jpg":[627,1200],"swan-weight.png":[512,512],"swan-mode.png":[512,512],"swan-guide.png":[512,512],"stones-source.png":[512,512],"stones-edges.png":[512,512],"stones-09.png":[512,512],"stones-ip.png":[512,512],"stones-control.png":[512,512],"lotus-c.jpg":[1472,2760],"flower-c.jpg":[1491,2752],"fish-c.jpg":[1471,2816],"lines-o.jpg":[1500,1489],"lines-c.jpg":[2031,2016],"new_right-o.jpg":[480,912],"new_right-s1.jpg":[640,768],"painted-05.webp":[1200,1200],"fired-05.webp":[1200,1200]};
  Object.assign(dimensions, {"studio/fish-original.jpg":[627,1200],"studio/fish-a.png":[512,896],"studio/fish-b.png":[512,896],"studio/fish-first-pass.png":[512,896],"studio/fish-revised.png":[512,896],"studio/fish-guide-1.png":[512,896],"studio/fish-guide-2.png":[512,896],"studio/fish-mask.png":[512,896],"studio/fish-full.png":[512,896],"studio/fish-alternate.png":[512,896],"studio/stones-original.jpg":[1200,1127],"studio/stones-a.png":[512,512],"studio/stones-b.png":[512,512],"studio/stones-test.png":[512,512],"studio/lotus-reference.png":[512,896],"studio/lotus-a.png":[512,896],"studio/lotus-b.png":[512,896],"studio/fish-color-text.png":[512,896],"studio/fish-color-target.png":[512,896],"studio/lotus-vertical.png":[512,896],"studio/lotus-horizontal.png":[512,896],"studio/fish-flat.jpg":[1471,2816],"studio/pear-original.jpg":[1400,2400],"studio/pear-flat.jpg":[1536,2634],"studio/crane-original.jpg":[1367,2400],"studio/crane-flat.jpg":[1530,2688],"studio/lotus-flat.jpg":[1472,2760],"studio/white-original.jpg":[1500,1420],"studio/white-flat.jpg":[2080,1968],"studio/lines-flat.jpg":[2031,2016],"studio/stone-flat.jpg":[2111,1984],"studio/flower-original.jpg":[814,1500],"studio/flower-flat.jpg":[1491,2752],"studio/img8053-original.jpg":[1500,1421],"studio/img8053-flat.jpg":[2080,1970],"studio/img8065-original.jpg":[1500,1394],"studio/img8065-flat.jpg":[2099,1952],"studio/painted-01.webp":[1200,1200],"studio/fired-01.webp":[1200,1200],"studio/painted-02.webp":[1200,1200],"studio/fired-02.webp":[1200,1200],"studio/painted-03.webp":[1200,1200],"studio/fired-03.webp":[1200,1200],"studio/painted-04.webp":[1200,1200],"studio/fired-04.webp":[1200,1200],"studio/painted-06.webp":[1200,1200],"studio/fired-06.webp":[1200,1200],"studio/painted-07.webp":[1200,1200],"studio/fired-07.webp":[1200,1200],"studio/painted-08.webp":[1200,1200],"studio/fired-08.webp":[1200,1200],"studio/stones-weight-high.png":[512,512],"studio/stones-weight-low.png":[512,512],"studio/stones-uniform.png":[512,512],"studio/stones-overlap.png":[512,512],"studio/stones-noise.png":[512,512],"studio/stones-patches.png":[512,512]});
  Object.assign(dimensions, {
    'decisions/painting.jpg':[3024,4032], 'decisions/abstract.png':[765,1024], 'decisions/landscape.png':[765,1024],
    'decisions/vines.jpg':[1792,2400], 'decisions/curls.png':[765,1024], 'decisions/fragments.png':[765,1024], 'decisions/intervals.png':[765,1024]
  });
  Object.assign(dimensions, {"process/matisse.jpg":[1085,1290],"process/boden.jpg":[3201,3246],"process/suchman.png":[187,220],"process/stones-first.jpg":[2111,1984],"process/stones-retest.jpg":[2111,1984],"process/swan-paper.jpg":[1200,1191],"process/lotus-corrected.png":[1472,2760],"process/lotus-before.png":[512,896],"process/lotus-after.png":[512,896],"studio/stone-flat.jpg":[2111,1984],"studio/stones-original.jpg":[1200,1127],"studio/lotus-flat.jpg":[1472,2760],"lotus-source.jpg":[640,1200],"studio/fish-revised.png":[512,896],"studio/lotus-reference.png":[512,896],"studio/lotus-a.png":[512,896],"studio/lotus-b.png":[512,896],"studio/lotus-vertical.png":[512,896],"studio/lotus-horizontal.png":[512,896],"studio/fish-guide-2.png":[512,896],"studio/fish-mask.png":[512,896],"fish-v3.png":[512,896],"fish-v4.png":[512,896]});
  Object.assign(dimensions, {"studio44/slab.jpg": [1700, 1275], "studio44/circles.jpg": [1700, 1275], "studio44/rim.jpg": [1700, 1275], "studio44/bisque.jpg": [1275, 1700]});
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
    const lotus = /(^|\/)lotus-/.test(name);
    if (!lotus && !/(^|\/)fish-/.test(name)) return img;
    return `<span class="am-landscape${lotus?' am-lotus':''}" style="--am-ratio:${h/w};--am-turn:${100*w/h}%">${img}</span>`;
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
      <p class="am-leadin">In <cite>Flowers and a Vessel</cite>, I moved two blooms into a bowl and bent the stem around the rim.</p>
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
      library = fetch('assets/authorship/gemini-instructions.json?v=8bb630c0455e')
        .then(response => {
          if (!response.ok) throw new Error('Instructions unavailable');
          return response.json();
        })
        .catch(error => { library = null; throw error; });
    }
    return library;
  }

  function openInstructions(folio) {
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
        host.querySelector('.am-doc-context').textContent=doc.context;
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
    const tileNames = ['Lilies and color planes','Blue landscape','Flowers across blue bands','Fish and green planes','Flowers and a vessel','Lines and color fields','Leaves and looping lines','Flowers and a red grid'];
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
        'Matisse locates expression in the <strong>placement, proportions and intervals</strong> of forms.',
        'Read the relationships','I trace the gaps between petals and the lines that cross a wash. I can then ask the model to preserve the spacing while letting the subject change.'],
      ['boden','Margaret A. Boden','Creativity and Artificial Intelligence','Artificial Intelligence, 103',1998,'Exploration and transformation',
        'Boden distinguishes <strong>exploring possibilities within rules</strong> from changing the rules that define what is possible.',
        'Open two directions','I call a new arrangement of petals a vertical move. A horizontal move gives their curves another role, such as describing the depth of a landscape.'],
      ['suchman','Lucy A. Suchman','Plans and Situated Actions','Cambridge University Press',1987,'Situated action',
        'For Suchman, plans guide action. <strong>What people encounter as they act</strong> shapes what they do next.',
        'Record a change of mind','I save my first intention beside the proposal, my response and the next image. That sequence lets me see when a suggestion changed what I wanted to paint.']
    ];
    const research = chapter(1,`
      <div class="am-reading-line am-premise">
        <p>When a model can imitate the surface of my paintings, resemblance alone tells me little about <strong>what makes the work my own</strong>. A close imitation can lose the rhythm of my lines. A landscape can preserve the spacing of petals. I wanted to use that gap to discover new directions for my work.</p>
        <p>I built a workbench that lets me <strong>change the composition while holding the color reference fixed</strong>. I save each proposal alongside my response and the next version. Comparing that record with the marks I paint on clay shows me where my intentions changed.</p>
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
        <h3>From a suggestion to an exchange</h3>
        <p>In <cite>Suggestive Drawing</cite> (Harvard GSD, 2017), Nono Martínez Alonso built drawing bots that responded to an artist’s marks. I wanted to follow the exchange further. My workbench keeps the rejected version beside the revision so I can see <strong>where a suggestion opened a possibility and where I took it somewhere else</strong>.</p>
      </div>
      <div class="am-hmw am-paper-phrase">
        <h3>How Might We</h3>
        <p>How might we help artists <em>explore new directions with AI</em> and use a record of their decisions to recognize their visual language and <em>trace their authorship</em>?</p>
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
        'I varied the prompts and layouts together. I gave <strong>IP-Adapter</strong> the same flat study for both runs. The <strong>Canny</strong> edge detector traced each layout so <strong>ControlNet</strong> could guide the placement of shapes.'],
      ['Compare','keep the rhythm',['source','R32','R34'],
        'I chose R32 before looking at the numbers. Its diagonals <strong>hold the color planes together</strong>. R34 had more sharp contrasts, yet its marks seemed to float over a hazy ground.'],
      ['Inspect','follow the lines',['source','R32','R34'],
        'In the lower right, the lines in R32 connect pink and ochre. In R34, similar marks sit in a blue haze. My code measured <strong>how often lightness changed sharply</strong>. I judged how the marks connected the shapes.'],
      ['Revise','try wider planes',['source','R34','R39'],
        'I asked for broader color planes and tried a new prompt and layout with the same seed. The share of sharp contrasts fell from 5.82% to <strong>3.79%</strong>. I left R39 unrated. I still need to judge the translucency.']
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
          </button>`:`<button class="am-image" type="button" data-am-image data-am-label="Colored Stones, ${e(title)}" aria-label="Enlarge ${e(title)}">${img}</button>`}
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
          <h3 id="am-desk-heading"><em>Colored Stones</em> in the workbench</h3>
          <p class="am-ledger">Two proposals share a color reference and the same starting noise</p>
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

    const workflow = chapter(2,`
      <div class="am-reading-line">
        <p>I ask <strong>Gemini</strong> to simplify a photograph of my painting into flat color. After I check that study, Gemini proposes compositions. I bring its prompts and coordinates into my workbench. My code checks that each filled shape has a closed outline and <strong>builds a drawing I can edit</strong>. I render locally in <strong>ComfyUI</strong> and record my response.</p>
      </div>
      ${desk}
      <div class="am-space am-reading-line am-clay-reason">
        <h3>Why I made the layout editable</h3>
        <p>An early script fixed two flowers inside a bowl in <em>Flowers and a Vessel</em>. When I painted the round tile, I redrew the oval and bent a stem along the rim. I wanted the same freedom to <strong>move a curve before rendering</strong>.</p>
        <p>I tested four proposals for <em>Colored Stones</em> and <em>Fish</em> twice each, switching only the edge guide on and off. <strong>In all four pairs, the guide improved edge alignment.</strong> I still had to judge what happened to the color beneath each line.</p>
      </div>`);

    const protocol = note('skill','My instructions for Gemini','My instructions for Gemini',`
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
      <div class="am-reading-line">
        <h3>Translating paint into flat color</h3>
        <p>Light catching a ridge of paint can look like a drawn line. I use a flat color study to <strong>separate the drawing from the texture of the paint</strong>. I first tested my instructions (v0.33) on eight paintings. Gemini turned a tentative line into a beak in <em>Swan</em> and erased the hatching in <em>Colored Stones</em>.</p>
      </div>
      <div class="am-space am-trial" id="authorship-translate" role="group" aria-labelledby="am-translation-title">
        <h4 class="am-example-title" id="am-translation-title"><em>Colored Stones</em>Preserving lines and layers</h4>
        <p class="am-trial-rule">I checked the same detail after each revision. First I asked Gemini to <strong>follow the lines across color boundaries</strong>. Then I asked it to <strong>keep each overlap distinct</strong>, using the local midtone instead of the brightest stroke.</p>
        <div class="am-strata">
          ${tests.map(([file,title,desc])=>`
            <figure class="case-figure am-figure">
              <button type="button" class="am-image" data-am-image data-am-label="Colored Stones, ${title.toLowerCase()}" aria-label="Enlarge Colored Stones, ${title.toLowerCase()}">
                <span class="am-test-paint">${picture(e,file,desc)}<i aria-hidden="true"></i></span>
                <span class="am-magnified" aria-hidden="true">${picture(e,file,'')}</span>
              </button>
              <figcaption><strong>${title}</strong> ${desc}</figcaption>
            </figure>`).join('')}
        </div>
        <div class="am-sources-inline">${protocol}<span>English translations and original files</span></div>
      </div>
      <div class="am-space" id="am-line">
        <h3>Reading line and color</h3>
        <p>I describe a line by its <strong>direction, length, spacing and endpoints</strong>. For color I look at lightness, intensity and how one layer affects another. Before proposing a rule for the next image, I look for <strong>another occurrence or a counterexample</strong> in the same work.</p>
      </div>
      <div class="am-space am-line-analysis">
        <h4 class="am-example-title"><em>Swan</em>Where a contour breaks</h4>
        <p>Short strokes cross to darken the eye and beak. At the neck, I let the contour break so the bare paper completes the curve.</p>
        <div class="am-plates am-three am-swan-samples am-small-space">
          ${crops.map(([name,desc,x,y,zoom],i)=>`<figure class="case-figure am-figure">
            <button class="am-image" type="button" data-am-image data-am-label="Swan, ${name}" aria-label="Enlarge Swan, ${name.toLowerCase()}">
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
            <h3>Checking the translation against the painting</h3>
            <p>A flat study can preserve the contours and still change the composition. In <em>Lotus Leaves</em>, a darker ground isolated the pale strokes. I adjusted lightness, then corrected the <strong>pale leaves, teal passages and brown lines</strong> separately.</p>
          </div>
          <div class="am-plates am-three am-value-strip am-small-space">
            ${[
              ['lotus-source.jpg','Photograph',63.2,'Pale loops and broken green strokes against gray brushwork.'],
              ['studio/lotus-flat.jpg','Flat study',15.4,'Dark gray replaces the middle values behind the leaves.'],
              ['process/lotus-corrected.png','Adjusted study',65.1,'The spaces between the pale leaves return to a softer gray.']
            ].map(([file,name,pct,alt])=>`<figure class="case-figure am-figure">
              <button class="am-image" data-am-image type="button" data-am-label="Lotus Leaves, ${name.toLowerCase()}" aria-label="Enlarge ${name.toLowerCase()}">${picture(e,file,alt)}</button>
              <figcaption><span>${name}</span><strong>${pct}% midtones</strong></figcaption>
            </figure>`).join('')}
          </div>
          <p class="am-note">I counted midtone pixels (35 ≤ L* &lt; 75) at full resolution. The adjustment brought their share within 1.9 percentage points of the photograph.</p>
          <div class="am-output-proof am-space">
            <div>
              <h4 class="am-example-title"><em>Lotus Leaves</em>Where the teal went</h4>
              <p>I generated an image from each study with the same instructions, outline and starting noise. <strong>Teal dropped from 4.35% to 0.31% of the sampled area.</strong> My eye could no longer move between patches of green.</p>
              <p><strong>I kept the first render.</strong> I now check where a color recurs as well as how much remains.</p>
              <p class="am-note">I sampled 512 × 512 points per render using the same teal range in both, with CIELAB hue from 155° to below 230° and chroma of at least 12.</p>
            </div>
            <div class="am-plates am-two am-teal-pair">${[
              ['process/lotus-before.png','From the flat study','4.35%','Pockets of teal recur among the narrow shapes.'],
              ['process/lotus-after.png','From the adjusted study','0.31%','A muted gray field takes the place of much of the teal.']
            ].map(([file,label,n,alt])=>`<figure class="case-figure am-figure">
              <button class="am-image" type="button" data-am-image data-am-label="Lotus Leaves, ${label.toLowerCase()}" aria-label="Enlarge render, ${label.toLowerCase()}">${picture(e,file,alt)}</button>
              <figcaption><span>${label}</span><strong>${n} teal</strong></figcaption>
            </figure>`).join('')}</div>
          </div>
      </div>`);
    const studies = [
      ['Scale','From petals to a landscape','Horizontal',
        'I asked the model to keep the pink and blue-gray contrast as it broke the petals into arcs. The fragments suggested a change of scale. <strong>I proposed a landscape.</strong> I kept the repeated arcs where the pink foreground gives way to smaller, distant ridges.',[
        ['decisions/painting.jpg','Original painting','Pink and orange flowers on blue-gray.'],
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
        [p.sections[0].images[0].src,'Original painting','Rounded fruit and dark leaves on pink.'],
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
    const composition = chapter(4,`
      <div class="am-reading-line">
        <p>I ask Gemini to describe a relationship it can point to in the painting, then propose <strong>two ways to develop it</strong>. These directions describe how an idea develops. Both can take place on a canvas of any shape.</p>
      </div>
      <div class="am-dual">
        <div class="am-direction-ink">
          <h3>Vertical exploration</h3>
          <p><strong>Develop a relationship within the subject.</strong> I can vary the scale, spacing and density of the leaves while keeping the way their edges break into lines and dots.</p>
        </div>
        <div class="am-direction-ink">
          <h3>Horizontal exploration</h3>
          <p><strong>Give the relationship a different role.</strong> A gap between leaves might become the distance between two banks. A new object alone would tell me little about the composition.</p>
        </div>
      </div>
      <div class="am-space am-inspect" data-am-mode="art">
        <h3>One painting, two directions</h3>
        <p>In <em>Lotus Leaves</em>, I wanted my eye to keep moving. I set aside a study dominated by one central loop. I asked for the emphasis to shift across the painting. <strong>With the labels hidden, I read one new proposal as leaves and the other as a landscape.</strong> I kept both.</p>
        <div class="am-rounds am-comparison-index am-map-controls" role="group" aria-label="Compare Lotus Leaves">
          ${[['art','Paintings'],['center','Contrast map'],['teal','Teal marks']].map(([key,label],i)=>`<button type="button" aria-controls="am-look-plates am-look-${key}" data-pigment="${key}" ${i===0?'aria-current="true"':''}>${label}</button>`).join('')}
        </div>
        <div class="am-look-plates" id="am-look-plates">
          ${lotusRecords.map(({file,grid,teal,ny},i)=>{
            const [title,desc,alt]=[
              ['Original painting','The white loops disappear into gray, then pick up again beside the green.','Pale loops and dots link separate patches of teal on a gray ground.'],
              ['Rejected study','A dark ring holds my eye in the middle. The marks at the edge feel isolated.','A brown ring surrounds the center with white curves and small gold marks outside it.'],
              ['Vertical','Three pale strokes inside a leaf echo the lighter marks on the right. I can still follow the stems.','Three white strokes cross a green leaf. Slender stems link an open arrangement of leaves.'],
              ['Horizontal','A diagonal cuts through the gray. The gap between leaves has opened into a stretch of water.','A diagonal separates distant green forms from a scattering of amber marks.']
            ][i];
            const lotName='Lotus Leaves, '+title.toLowerCase();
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
            <p><strong>Both images let my eye travel.</strong> The center held 16.10% of the contrast in the rejected study, 9.60% in the vertical study and 6.85% in the horizontal one. Measuring the shift helped me explain my choice. I still had to decide what the lines had become.</p>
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
      </div>
      <div class="am-space am-field-notes" data-am-chain>
        <h3>Testing what a form can do</h3>
        <p>For each trial I specify <strong>what can change and what I want to recognize afterward</strong>. A line can move across the page and still act as a stem. If I asked for a boundary, the test is whether that line now separates two color fields.</p>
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
      <div class="am-space am-series">
        <h3>Repeated transformation</h3>
        <p>I ran two studies in Gemini. In one, I chose the next image after each round. In the other, I changed which references the model could see. <strong>My request and my reading of the result often differed.</strong></p>
        ${gallery('sequences','Two ways of developing the flower painting',["Seven decisions", "Horizontal start", "Vertical start"],[
      `<div class="am-reviewed">
        <h4>Following one branch through seven decisions</h4>
        <p>A request for a new composition gave me two chairs. I returned to the second study and reduced it to flat color. <strong>I wanted the space between the colors to change.</strong> The next proposals could now be judged without the distraction of a new object.</p>
        <div class="am-reel">
          ${[[0,'The opening','The flowers dissolve into three large fields. The pink begins to wrap around an island of green.'],[3,'The return to color','<strong>In rounds 2, 3 and 4 I asked for a horizontal move and saw a vertical one.</strong> The pink passage bends and narrows, but it still threads between green and wine.'],[6,'A change of structure','In round 5, scattered marks take the place of solid fields. I rejected a nearly identical sixth draft and opened the center. For round 7 I supplied three details. Overlapping planes now hold the marks together.']].map(([start,title,desc])=>`
            <div class="am-reel-part">
              ${images('am-strip',reviewed.slice(start,start+3).map(([file,label,alt])=>['study50/'+file+'.webp',label,alt]))}
              <h5>${title}</h5><p>${desc}</p>
            </div>`).join('')}
        </div>
        <p class="am-note">The labels record my reading of seven selected results. The extra color study between rounds 2 and 3 was an intermediate translation. The branches include revisions and changes of reference.</p>
      </div>`,
      `<div class="am-chains">
        <h4>Four rounds from a horizontal start</h4>
        <p>I alternated the direction at every round and split the first study into two branches. <strong>One branch saw only its previous image. The other also saw my original painting every time.</strong></p>
        ${sequence(floralRecords[0])}
        <p class="am-note">Across both starts, four sequences share two first studies, giving 14 distinct generations. These are requests and visual observations from one painting. Each branch began with one shared study. Later images also differed in their starting conditions, so I cannot isolate the effect of including the original.</p>
      </div>`,
      `<div class="am-chains">
        <h4>Four rounds from a vertical start</h4>
        <p>I alternated the direction at every round and split the first study into two branches. <strong>One branch saw only its previous image. The other also saw my original painting every time.</strong></p>
        ${sequence(floralRecords[1])}
        <p class="am-note">Across both starts, four sequences share two first studies, giving 14 distinct generations. These are requests and visual observations from one painting. Each branch began with one shared study. Later images also differed in their starting conditions, so I cannot isolate the effect of including the original.</p>
      </div>`
    ],0)}
      </div>
    `);
    const codeBlock = (name,lines) => `<figure class="am-code">
      <figcaption>${e(name)}</figcaption>
      <pre><code>${e(lines)}</code></pre>
    </figure>`;
    const models = chapter(5,`
      <div class="am-reading-line">
        <h3>Making the layout reproducible</h3>
        <p>An early layout placed four umbrellas on a rainy street. A separate script held their positions, so the words alone could not reproduce the arrangement. <strong>I needed the workbench to keep a drawing with each proposal.</strong></p>
        <p>I now ask Gemini for a description and <strong>editable paths</strong>, a set of points that make up each line or shape. I paste both into my React and TypeScript workbench. It checks the coordinates and saves my changes alongside the proposal. A local Python service sends the drawing to ComfyUI and records the settings.</p>
      </div>
      <div class="am-space am-graph">
        <h3>Three controls for a local revision</h3>
        <p class="am-graph-lead">In <em>Fish</em>, three bodies merged into a single shape. To separate them and keep the water, I combined an <strong>image reference</strong> (Ye et al., 2023), a <strong>drawing</strong> (Zhang et al., 2023) and an <strong>edit mask</strong>.</p>
        <div class="am-input-row">
          ${[
            ['fish-c.jpg','Image reference','IP-Adapter Plus','I set the influence of my color study to <strong>0.60</strong>. IP-Adapter uses its colors and shapes to guide the new image.','The color study used as the image input for R42.'],
            ['studio/fish-guide-2.png','Composition','ControlNet','I turned the proposed paths into a map of edges with a Canny filter. I set the influence of that drawing to <strong>0.50</strong>.','Three tapering silhouettes drawn from the revised paths.'],
            ['studio/fish-mask.png','Edit boundary','Noise mask','The model can redraw the white area. I soften the edge inside the mask and copy only the edited area back onto the painting.','White editable area inside a protected black field.']
          ].map(([img,label,tool,desc,alt])=>`<div class="am-input">
            <button class="am-image" type="button" data-am-image data-am-label="${label}" aria-label="Enlarge ${label.toLowerCase()}">${picture(e,img,alt)}</button>
            <h4>${label}</h4><p><strong>${tool}</strong></p><p>${desc}</p>
          </div>`).join('')}
        </div>
        <svg class="am-merge" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true" fill="none">
          <path d="M186 0V7 Q186 30 213 30H567Q600 30 600 61"/><path d="M1014 0V7Q1014 30 987 30H633Q600 30 600 61"/><path d="M600 0V62"/>
        </svg>
        <div class="am-node">
          <h4>Stable Diffusion 1.5 in ComfyUI</h4>
          <p>For <em>Fish</em> R42 I combined these three controls without my personal LoRA. I saved the <strong>seed</strong>, the number that sets the initial noise pattern, so I could repeat the test from the same starting point.</p>
        </div>
      </div>
      <div class="am-space am-tests">
        <h3>Testing control over the image</h3>
        <p>I held the prompt, image reference and seed fixed and switched the edge guide on and off. This let me compare <strong>how closely the same proposal followed a drawing</strong>. I tested the area outside the mask separately.</p>
        ${gallery('controls','Rendering tests',["Image placement", "Protected pixels"],[
      `<div class="am-guide-study">
        ${images('am-three am-guide-plates',[
          ['study50/layout.png','The proposed layout','Dark uprights, a low horizontal stroke and small groups of crosshatching cut across rectangular planes.'],
          ['study50/unguided.png','Without the guide','Thin curves and blue and violet bands bend around a yellow shape.'],
          ['studio/stones-a.png','With the guide','A dark vertical at left and a hatched diagonal at lower right reappear against more angular planes.']
        ])}
        <div class="am-guide-stats">
          <div>
            <h4>Reading the lower right</h4>
            <p>Without guidance, that corner dissolves into a fold of pale yellow. With the guide, a bundle of diagonal lines cuts across the orange and pink again. <strong>The location came back more convincingly than the translucency.</strong></p>
            <p>In all four pairs the generated edges followed the drawing more closely when I enabled the guide. The score measures <strong>where edges fall</strong>. I looked at the painting to judge what happened to the wash underneath.</p>
          </div>
          <figure class="am-distribution am-guide-table">
            <figcaption>Edge alignment with the drawing</figcaption>
            <table>
              <thead><tr><th scope="col">Proposal</th><th scope="col">Without guide</th><th scope="col">With guide</th></tr></thead>
              <tbody>${[['Colored Stones R32',.26345,.71115],['Fish R33',.18932,.41963],['Colored Stones R34',.32485,.56331],['Fish R35',.11979,.54857]].map(([label,a,b])=>`<tr><th scope="row">${label}</th><td>${a.toFixed(3)}</td><td><strong>${b.toFixed(3)}</strong></td></tr>`).join('')}</tbody>
            </table>
            <p class="am-note">An alignment score of 1 means the edges match in both directions within four pixels. I used F1 to combine how many proposed edges appeared and how many generated edges followed the guide. Each pair used one seed.</p>
          </figure>
        </div>
      </div>`,
      `<div class="am-code-row">
          ${codeBlock('Restricting the sampler in Python', "latent = node(\n    31, 'VAEEncode',\n    pixels=parent, vae=['1', 2]\n)\nrestricted = node(\n    32, 'SetLatentNoiseMask',\n    samples=latent, mask=mask\n)\ngraph['14']['inputs'].update(\n    denoise=r['denoise'],\n    latent_image=restricted\n)")}
          <div>
            <h4>Protecting the water</h4>
            <p>I restricted the sampler to the white area, then copied the protected water from the source into the final image. <strong>Seven masked runs preserved every pixel outside the mask.</strong> Two unmasked controls changed every one. This checks my compositing code. The next chapter shows how I judged the fish themselves.</p>
          </div>
        </div>`
    ],0)}
      </div>
      <div class="am-space am-lora">
        <h3>Testing a personal LoRA</h3>
        <p>I trained a <strong>personal LoRA</strong>, a set of adjustments I could switch on and off without changing the base model. I wanted to see whether it could carry a habit, like drawing across a transparent wash, into a new painting.</p>
        ${gallery('adapter','LoRA experiments',["First test", "Training examples", "Strength", "Blind review"],[
      `<div class="am-columns am-cue">
          <div>
            <h4>What the model practiced</h4>
            <p>I trained on seven paintings and their descriptions, used two more to refine the method and kept one aside. I added random noise to the examples and asked the model to predict it. <strong>One training step</strong> uses the prediction error to adjust the LoRA once.</p>
          </div>
          ${codeBlock('Attaching LoRA to the model in Python', "unet.add_adapter(LoraConfig(\n    r=args.rank,\n    lora_alpha=args.alpha,\n    init_lora_weights=\"gaussian\",\n    target_modules=[\n        \"to_q\", \"to_k\",\n        \"to_v\", \"to_out.0\"\n    ]\n))")}
        </div>
        ${images('am-four am-fruit-sequence am-small-space',[
          ['p3-lora-base','Without LoRA','A still life generated before the adapter was trained.'],
          ['p3-lora-40','After 40 steps','Fruit forms begin to change in the same still life.'],
          ['p3-lora-80','After 80 steps','Two yellow forms grow longer.'],
          ['p3-lora-120','After 120 steps','The two forms meet above the table edge.']
        ])}
        <p class="am-example-copy">I used the same prompt and seed at each stage. The fruit lengthened until the forms touched, while the table edge stayed level. <strong>The model changed the image.</strong> To find out which of my habits carried over, I needed to look at individual marks.</p>`,
      `<div class="am-training-study">
          <h4>Learning from a detail</h4>
          <p>The strokes at a bird’s neck occupy very little of a painting. For a separate training run I used <strong>44 full views and details from 17 paintings</strong>. I showed the same work at different scales so that a small crossing could fill the frame.</p>
          <ol class="am-training-examples">
            ${[
              ['Whole paintings',360,'White flowers break the seams of a dark grid.'],
              ['Hatching',300,'Short strokes turn with the curve of a neck.'],
              ['Local color',200,'Vermilion touches olive through a pink gap.'],
              ['Eight more paintings',200,'A ribbed red line threads through scattered shapes.'],
              ['Overlapping forms',240,'A dark leaf cuts across two pink fruits.']
            ].map(([name,count,alt],i)=>{
              const file='study50/training-'+(i+1)+'.webp';
              const [a,b,c,d]=trainingWindows[i], [width,height]=dimensions[file];
              const style=`--window-ratio:${width*(c-a)/(height*(d-b))};--art-width:${100/(c-a)}%;--art-x:${-100*a/(c-a)}%;--art-y:${-100*b/(d-b)}%`;
              return `<li>
                <button type="button" class="am-image" data-am-image data-am-label="${name}, full painting" aria-label="Enlarge the painting for ${name.toLowerCase()}">
                  <span class="am-training-window" style="${style}">${picture(e,file,alt)}</span>
                </button>
                <div><h5>${name}</h5><p>${alt}</p><span class="am-run">${count} <small>training steps</small></span></div>
              </li>`;
            }).join('')}
          </ol>
          <p class="am-note">The five stages add up to 1,300 training steps. A step is one adjustment to the LoRA. I reused paintings and details across steps. These images are examples I trained on.</p>
          <p class="am-lesson">ComfyUI initially skipped parts of my LoRA because the training and rendering programs named them differently. I corrected the conversion, checked all 256 sets of numbers and excluded results from incomplete loads.</p>
        </div>`,
      `<div class="am-strength">
          <h4>How strongly the LoRA shapes a new image</h4>
          <div class="am-columns">
            <p>I used the same trained LoRA twice. The <strong>strength setting</strong> controls how much influence it has when generating an image. I kept the reference, drawing and starting noise fixed. At 0.65 I could follow the diagonals in <em>Colored Stones</em>. At 1.85 they dissolved into soft patches.</p>
            <p>A thin line counts for little when errors are averaged across a whole image. I tried giving selected areas more importance during training. I still need to test whether that helps on paintings the model has never seen.</p>
          </div>
          ${images('am-three am-small-space am-stones-line',[
            ['stones-source.png','My painting','Layers of color with dense lines crossing the upper field.'],
            ['studio/stones-weight-low.png','LoRA strength 0.65','Long dark marks remain over colored washes.'],
            ['studio/stones-weight-high.png','LoRA strength 1.85','Dark marks dissolve into rounded color patches.']
          ])}
          <p class="am-note">Both images used seed 806423, reference strength 0.60 and edge guidance 0.40. In two separate follow-up tests I compared whole-image training with extra attention to local errors, first over 48 more steps and then with two new LoRAs trained for 112 steps each.</p>
        </div>`,
      `<div class="am-selection">
          <div>
            <h4>I chose a study made without LoRA</h4>
            <p>I reviewed <strong>twelve studies with their settings hidden</strong>. My pick, image 09, combined an edge guide with my painting as a reference.</p>
            <p>I tested each input alone with the same seed. The guide held the planes together. The reference brought back diagonal strokes. Even with both, I missed the colors showing through underneath.</p>
            <p class="am-note">I kept all twelve as studies. This comparison captures one choice and cannot establish which setting will work best on another painting.</p>
          </div>
          ${images('am-two',[
            ['stones-edges.png','Edge map','The outlines used as a guide.'],
            ['stones-control.png','Edges alone','The edges organize the composition into panels.'],
            ['stones-ip.png','Image reference alone','The reference brings back diagonal marks.'],
            ['stones-09.png','Image 09 with both inputs','Broad bands of color crossed by sharp lines.']
          ])}
        </div>`
    ],3)}
        <p class="am-takeaway"><strong>I kept LoRA optional.</strong> I used it for the two early bowl studies and switched it off for <em>Lotus Leaves</em> and <em>Fish</em> R42. The training images showed my marks. My decision records could tell me why I chose them.</p>
      </div>`);

    const lotus = [
      ['studio/lotus-reference.png','Shared reference','An olive field with long, wavering lines and a denser cluster on the left.'],
      ['studio/lotus-a.png','Accents concentrated on the left','Orange and yellow gather around the forms at the left edge.'],
      ['studio/lotus-b.png','Accents across the field','Small warm marks recur farther along the parallel bands.']
    ];
    const lens = `<div class="am-lens" data-am-lens role="group" aria-label="Lotus Leaves, synchronized details">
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
      <div id="authorship-fish" class="am-revision-series">
        <h3>Keeping the water, redrawing the fish</h3>
        <p>In <em>Fish</em> R35, I wanted to keep the turquoise water. The shapes at its center reminded me of <strong>a plate of dumplings floating on the surface</strong>. I sent that observation back to Gemini with the draft.</p>
        ${gallery('redraw','Compare the two revisions of Fish',['Paintings','Mask and drawings'],[
          images('am-three am-redraw',[
            ['studio/fish-a.png','R35 · The water I kept','Small pink forms sit in a dark, closed hull, surrounded by turquoise water.'],
            ['studio/fish-first-pass.png','R41 · One enclosing shape','A common outline still surrounds a cluster of scales.'],
            ['studio/fish-revised.png','R42 · Three distinct bodies','I can follow each body through the overlap in the same turquoise water.']
          ]),
          images('am-three am-redraw',[
            ['studio/fish-mask.png','R35 · White marks the edit area','The same mask protects the outer water in both revisions.'],
            ['studio/fish-guide-1.png','R41 · First drawing','One continuous outline encloses three shapes.'],
            ['studio/fish-guide-2.png','R42 · Revised drawing','The guide breaks the enclosing shape into overlapping contours.']
          ])
        ])}
        <div class="am-fish-reading">
          <p>Gemini first described <strong>overlapping scales</strong> on one fish. After seeing R41, it proposed <strong>overlapping fish</strong> and redrew the contours. In R42 I could follow three bodies. The words and drawing changed together.</p>
          <p>Both runs started from <strong>R35 with the same mask and seed</strong>. My code copied the water back from R35. All 347,182 pixels outside the mask matched the original draft in both results.</p>
        </div>
      </div>
      <div class="am-code-row am-link-back">
        <div>
          <h4>How a note finds the right draft</h4>
          <p>I record what I see before checking the numbers. The workbench saves <strong>my words, the region and a fingerprint of the file</strong> (SHA-256). If a different file has the same name, the fingerprint prevents my note from following it.</p>
          <p>I can disagree with an earlier reading, keep it private or approve it for a revision.</p>
        </div>
        ${codeBlock('Matching feedback to a saved version in JavaScript', "export function nextWords(e, sha) {\n  const r = latest(e), f = e.first\n  if (!r || !hex(sha) ||\n      chosen(f, r.later) !== sha ||\n      !r.reflection.trim()) return ''\n  return r.reflection\n}")}
      </div>
      <div class="am-space am-revisit" id="authorship-revision">
        <h3>How a little yellow travels through <em>Lotus Leaves</em></h3>
        <p>I asked for touches of pale yellow and orange. I chose the last study. <strong>A small accent on the right echoes a denser cluster on the left.</strong> The colors vary more in that cluster, and I can follow them across the painting.</p>
        ${lens}
        <div class="am-evidence-ledger">
          <div>
            <h4>Fewer pixels, a wider reach</h4>
            <p>The version I chose changed <strong>8,486 pixels spread from left to right</strong>. The other changed 11,646, all on the left. My idea of a “pop” depended on how the marks answered each other.</p>
          </div>
          <figure class="am-distribution">
            <figcaption>Pixels changed in each third of the image</figcaption>
            <table><thead><tr><th>Revision</th><th>Left</th><th>Middle</th><th>Right</th></tr></thead>
            <tbody><tr><th>Clustered</th><td>11,646</td><td>0</td><td>0</td></tr><tr><th>Distributed</th><td>6,651</td><td>527</td><td>1,308</td></tr></tbody></table>
            <p class="am-note">I compared both revisions with the same reference. Their inputs also differed. To test placement alone, I would move the same marks without changing their color or area.</p>
          </figure>
        </div>
      </div>
      <div class="am-space am-regions">
        <h3>Checking a preference against the image</h3>
        <p>I compared details with the whole image, then varied the starting noise or the area open to revision. <strong>Local measurements let me test my explanation for a choice.</strong></p>
        ${gallery('regions','Four checks on a local decision',["Local contrast", "Color accuracy", "Protecting lines", "Different starting points"],[
      `<div class="am-space am-fish-values">
        <h4>Checking the part that mattered</h4>
        <p>Changing only the words for water in <em>Fish</em> also changed the fish. The second render came closer to the painting’s <strong>15.4% dark area</strong>. I kept the first for the pinks and oranges crossing the dark curve.</p>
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
          <p>In the first <em>Fish</em> comparison, the water I liked had a wider range of color around the edge. With two new seeds, the order reversed. <strong>I had judged only the first pair.</strong> I treated the others as tests of the two layouts.</p>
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
`);

    const studioScenes = [
      ['Cut the clay','I pressed a cookie cutter into the slab and left the discs to dry on paper.','A cutter beside two circles in a clay slab.'],
      ['Draw on the clay','I brushed in the oval and the stems with Mayco Fundamentals underglaze.','At a table with a brush in hand and a tile beside a jar.'],
      ['Fire the outline','A first bisque firing at cone 04 fixed the drawing before I chose the colors.','A shelf of discs in an open pottery kiln.'],
      ['Build the color','I mixed the leaf colors, painted over the bisque and sent the tile through a second cone 04 firing.','Applying the second layer of underglaze at the painting table.'],
      ['Dip in clear glaze','I used the studio’s clear glaze so light could reach the painted layers.','Dipping the painted disc into a bucket of glaze.'],
      ['Read the surface','After the cone 6 glaze firing I turned the tile in the light to see which marks came forward.','A floral tile beside a drawing on the studio table.']
    ];
    const ceramicPlate = (name,rows,copy)=>`<article class="am-space am-ceramic-study">
        <h4 class="am-ceramic-name">${name}</h4>
        ${images('am-ceramic-sequence',rows)}
        <div class="am-potter-notes">${copy}</div>
      </article>`;
    const ceramics = chapter(7,`
      <div class="am-studio-open">
        <div>
          <h3>In the WashU ceramics studio</h3>
          <p>I cut <strong>sixteen discs</strong> from a slab of studio clay. At the painting table, the porous surface drew water from my brush before I could finish a curve. A line I could move freely on screen now had to stop at the rim.</p>
          <p>I made these tiles while the workbench was evolving. I kept the digital study, the underglaze and the fired surface together for each of eight works. <strong>Moving between them let me see which decisions I made again, even as the material changed.</strong></p>
        </div>
      </div>
      ${images('am-workroom',[
        ['studio44/slab.jpg','The slab table','A metal cutter on a slab with two openings.'],
        ['studio44/circles.jpg','Drying the sixteen discs','Two boards with eight fresh clay discs on each.'],
        ['studio44/rim.jpg','Marks in the clay','Parallel tool marks run across the slab.'],
        ['p3-painting-clay','Painting a disc','A small disc, a drawing and my brushes.'],
        ['studio44/bisque.jpg','The bisque shelf','Pale discs on a shared shelf marked for bisque-fired work.']
      ])}
      <div class="am-space am-studio-story" id="authorship-firing">
        <h3>From a slab to a fired surface</h3>
        <p>For <em>Flowers and a Vessel</em> I wanted time to look at the drawing before adding color. I separated those decisions with a firing. The first layer of matte underglaze let me follow the direction of the strokes and the gaps between them.</p>
        <figure class="am-storyboard">
          <ol>${studioScenes.map(([title,text,alt],i)=>`
            <li>
              ${studioHandwriting(i)}
              <span class="am-scene" style="--x:${(i%3)*-100}%;--y:${i<3?-11:-112.5}%">${picture(e,'study50/studio-sequence.webp',alt)}</span>
              <h4><i aria-hidden="true">0${i+1}</i>${title}</h4>
              <p>${text}</p>
            </li>`).join('')}</ol>
          <figcaption>Studio sequence reconstructed with AI assistance from my sketches and photographs. The comparisons below show the actual tiles. Cone numbers indicate the combined effect of time and temperature in the kiln.</figcaption>
        </figure>
      </div>
      <div class="am-space am-surface-views">
        <h3>Decisions at the rim</h3>
        <p>I photographed the underglaze before applying the clear coat so I could compare <strong>what I redrew for the circle</strong> with what changed during firing.</p>
        ${gallery('ceramics','Ceramic studies',["Flowers and a Vessel", "White Blossoms", "Eight fired pairs"],[
      `${ceramicPlate('Flowers and a Vessel',[
        ['new_right-o.jpg','Original painting','A tall, densely painted cluster of pink and violet flowers.'],
        ['sequence/bowl-final.png','Selected study','An oval bowl holds two flowers below a fan of dark blue leaves.'],
        ['painted-05.webp','Underglaze','Pale blue-green leaves rise above a low oval in a violet field.'],
        ['fired-05.webp','Glazed tile','The leaves are nearly black against cream, and the oval has a yellow-green center.']
        ],`<p><strong>I chose the space around the two flowers in the bowl.</strong> Both versions used the same early LoRA at 0.60. I increased the influence of the original painting from 0.20 to 0.35. The blue in the leaves drew my eye back to the yellow center. On clay, I reshaped the oval and curved the lower stem along the rim.</p>
         <p>The clear glaze formed a glassy surface. After firing, the leaves looked almost black and the yellow-green center came forward. <strong>I had used blue to bring my eye back to the center. The darker contrast now did that work.</strong></p>`)}`,
      `${ceramicPlate('White Blossoms',[
        ['p3-wall-original','Original painting','White blossoms interrupt the seams of a painted wall.'],
        ['p3-wall-horizontal','Selected study','Small white shapes follow a dark seam between diagonal bands.'],
        ['p3-wall-underglaze','Underglaze','Pale marks are spaced along a blue diagonal on clay.'],
        ['p3-wall-fired','Glazed tile','A chain of white marks remains visible among ochre, olive and violet bands.']
      ],`<p><strong>I chose the intervals between the white marks.</strong> One proposal gathered the flowers together. In this one I could follow them from the lower left to the upper right, even where a blossom had become a small square.</p>
         <p>I spread the marks apart and carried the bands all the way to the rim. I finished the underglaze before the first bisque firing, then dipped the tile in clear glaze and fired it at cone 6. The blues shifted toward ochre and olive. The white intervals still take my eye across the tile.</p>`)}`,
      `<div class="am-space am-fired">
        <h4>Eight surfaces before and after firing</h4>
        <figure class="am-kiln-wall">
          <figcaption>Each pair shows the underglaze on the left and the glazed surface on the right. The photographs let me compare marks and color, although pigment, glaze thickness, heat and lighting can all affect the change I see.</figcaption>
          <div class="am-kiln-pairs">${kilnPairs.map(([first,last],i)=>`<div class="am-fired-pair" role="group" aria-label="${e(tileNames[i])}">${[first,last].map((file,j)=>`<button class="am-image" type="button" data-am-image data-am-label="${e(tileNames[i])}, ${j?'after firing':'before clear glaze'}" aria-label="Enlarge ${e(tileNames[i])}, ${j?'after firing':'before clear glaze'}">${picture(e,file,(j?'Fired surface of ':'Underglaze on ')+tileNames[i])}</button>`).join('')}</div>`).join('')}</div>
        </figure>
      </div>`
    ],0)}
      </div>`);
    const references = `
      <h4>Authorship and artistic judgment</h4>
      <p>Henri Matisse, <cite>Notes of a Painter</cite>, <cite>La Grande Revue</cite>, 25 December 1908. Margaret A. Boden, <cite>Creativity and Artificial Intelligence</cite>, <cite>Artificial Intelligence</cite> 103, 1998, pp. 347–356. Lucy A. Suchman, <cite>Plans and Situated Actions</cite>, Cambridge University Press, 1987.</p>
      <p>John Dewey’s <cite>Art as Experience</cite> (1934) informed how I followed a gesture through its consequences. Roland Barthes’s <cite>The Death of the Author</cite> (<cite>Aspen</cite>, 1967) helped me distinguish the choices I recorded from the meanings a viewer might find.</p>
      <p>Lucy Suchman, <cite>Located Accountabilities in Technology Production</cite> (2002), informed how I recorded the roles of the artist, models and programming assistance.</p>
      <h4>Studio materials</h4>
      <p>${external('https://www.maycocolors.com/color/fired/fundamentals-underglazes/','Mayco Fundamentals Underglazes')} covers application on greenware and bisque and the effect of a clear coat. I used the studio’s own clear glaze. ${external('https://www.ortonceramic.com/pyrometric-cones-faq','Orton’s guide to pyrometric cones')} explains heatwork. ${external('https://ceramicartsnetwork.org/ceramics-monthly/ceramics-monthly-article/techno-file-clear-glaze-clarity','Clear Glaze Clarity')} discusses how glaze thickness and firing affect transparency.</p>
      <h4>Design and policy</h4>
      <p>Nono Martínez Alonso, <cite>Suggestive Drawing Along Human and Artificial Intelligences</cite>, Harvard Graduate School of Design, 2017. U.S. Copyright Office, <cite>Copyright and Artificial Intelligence, Part 2: Copyrightability</cite>, January 2025.</p>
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
          ${key==='scale' ? `<g fill="var(--am-dye)" stroke="var(--am-trace)" stroke-width="1.25">
            <use href="#${id}" fill-opacity=".6"/>
            <use href="#${id}" transform="translate(21 33) scale(.74)" fill="#f9f8ed" stroke-width="1.6"/>
            <use href="#${id}" transform="translate(42 66) scale(.48)" stroke-width="2.3"/>
          </g>` : `<image href="assets/authorship/voices/${key}.webp" width="164" height="164" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}-crop)"/>`}
          <g stroke="var(--am-trace)" fill="none" stroke-width="1.08" stroke-linecap="round" stroke-linejoin="round">
            <path d="M45 94C21 70 25 33 57 17C90 0 124 21 125 46Q126 53 124 57Q125 62 135 74Q140 81 127 83Q126 88 124 91M116 114Q107 116 101 115Q96 115 97 119Q98 126 118 130Q136 136 145 150"/>
            <path d="M16 149Q59 165 129 156Q143 154 151 150M58 161Q90 164 112 160"/>
          </g>
        </g>
      </svg>`;
    };
    const nextStudies = [
      ['Independent review','I’ll ask artists to trace one change from proposal to final mark, before and after reading their notes. I’ll check both accounts against dated drafts.'],
      ['Personal LoRA','On unseen paintings, I’ll switch LoRA on and off, hold the other settings fixed and judge contour clarity before revealing the labels.'],
      ['Fired color','I’ll fire matching overlaps together, one with clear glaze. Under the same light, I’ll measure contrast and record which layer appears closer.']
    ];
    const reflection = chapter(8,`
      <div class="am-botanical" aria-hidden="true">
        ${picture(e,'study50/peony.png','')}
        <img alt="" width="437" height="583" loading="lazy" src="assets/authorship/study50/swan-line.svg">
      </div>
      <div class="am-reflection-lead">
        <p><strong>Trying to teach a model how I paint taught me how I look.</strong> I asked for more yellow and discovered that I wanted one small mark to answer another across the painting.</p>
      </div>
      <div class="am-split am-space am-reflect" id="authorship-swan">
        <div>
          <h3>Recognizing my work in a new subject</h3>
          <p>After seven attempts at <em>Swan</em>, I could recover the hatching but still lost track of which neck belonged to which bird. I kept a proposal that turned the curves into rows of theater seats. <strong>I could let the swans go and keep the way the lines gathered and opened.</strong></p>
          <p>On clay I found myself making those choices again, this time with a brush. I can trace my authorship through the relationships I pursued, changed and painted by hand.</p>
        </div>
        ${images('am-two',[
          ['swan-base.png','The curve of a neck','A wing and the long curve of a neck are difficult to separate.'],
          ['swan-theatre.png','The same curve in a theater','Rows of seats repeat the arcs of the swan drawing.']
        ])}
      </div>
      <section class="am-space am-followup" id="authorship-study" aria-labelledby="authorship-transfer">
        <h3 id="authorship-transfer">Tracing authorship across four practices</h3>
        <p class="am-study-thesis">I could <em>trace decisions</em> with the same method. <span>Each artist defined <em>visual language</em> differently.</span></p>
        <p class="am-method">I ran the workbench for four artists individually, using their own paintings. We compared proposals in three sessions. One ended early.</p>
        <div class="am-practices">
          <article aria-labelledby="am-practice-subject">
            <h4 id="am-practice-subject"><span>Subject as style</span></h4>
            <div class="am-portrait">${artistProfile('slate')}</div>
            <p class="am-reaction">The painter liked the palette but wanted <strong>scenes drawn from daily life</strong>. The drafts could inspire ideas without serving as painting references.</p>
            <figure class="am-test-sketch">
              <svg viewBox="0 0 336 132" fill="none" role="img" aria-label="A mountain landscape and a cup on a windowsill share the same rose, gold and slate palette. The subject changes." focusable="false" stroke-linejoin="round" stroke-linecap="round">
                <path fill="#f3d9da" d="M6 10Q37 4 93 9L150 5L153 41L151 118L49 123L9 119Z"/>
                <path fill="#f1beae" d="M7 59Q73 29 152 38L152 86L7 78Z"/>
                <path fill="#f8cb76" d="M99 31C107 10 141 17 136 39C131 59 95 55 99 31Z"/>
                <path stroke="#98556b" d="M102 27C110 14 132 16 137 31M138 38Q133 55 112 51"/>
                <path fill="#bf8693" d="M7 38L27 44L53 21L92 62L117 47L153 66L151 111L10 107Z"/>
                <path fill="#edb7a5" d="M53 21L40 48L55 40L62 53L81 63L92 62ZM117 47L109 68L130 60Z"/>
                <path fill="#8ea6a4" d="M7 82L51 65L75 73L92 65L117 80L152 64L152 119L10 119Z"/>
                <path fill="#496774" d="M8 66Q42 64 99 105L117 110L150 115L151 118L21 123L8 112Z"/>
                <path fill="#794659" d="M60 120Q91 92 116 93Q138 91 152 80L150 118Z"/>
                <path stroke="#613a53" stroke-width="1.4" d="M9 40L27 45L52 21Q70 41 94 63L117 46L149 65M48 62L59 48M102 78L116 52M11 67Q48 67 89 100M49 119Q81 96 102 96Q134 94 150 82M11 13L60 9L143 10M149 8L151 89M143 117L8 120L9 68"/>
                <path stroke="#fbdfbc" stroke-width="1.7" d="M16 87L32 93M16 98L55 106M65 33L79 49M40 27L53 17M106 71L126 76M121 104L145 95"/>
                <path fill="#f2d7d6" d="M184 6L327 9L330 78L326 121L182 120L186 76Z"/>
                <path fill="#f0b4a6" d="M185 6L217 7L214 76L184 89ZM311 9L326 8L329 85L304 76Z"/>
                <path fill="#faf0db" d="M215 9L305 9L306 69L215 77Z"/>
                <path fill="#88a3a5" d="M215 37C239 44 250 48 263 58Q283 54 307 34L305 76L215 77Z"/>
                <path fill="#fac875" d="M273 30C274 12 299 12 299 29C297 47 270 48 273 30Z"/>
                <path fill="#985d6c" d="M185 76L329 67L329 81L184 96ZM213 8L221 8L215 78L211 78ZM254 8L261 8L259 74L252 74ZM302 8L309 8L310 69L305 73Z"/>
                <path fill="#d99997" d="M185 89L328 77L326 122L183 118Z"/>
                <path fill="#4e6d79" d="M219 93L216 83L193 106L221 112L267 94L262 81Z"/>
                <path fill="#734657" d="M222 91Q251 82 280 84L322 120H260Z" opacity=".64"/>
                <path stroke="#4b6570" stroke-width="9" d="M278 60C313 40 302 82 276 77"/>
                <path stroke="#f6ddbf" stroke-width="3.1" d="M277 58C309 43 305 77 279 76"/>
                <path fill="#f6dfbf" d="M224 51L282 51L278 86C276 101 232 100 229 86Z"/>
                <path fill="#526d77" d="M224 51Q239 55 242 62L245 95Q229 94 228 83Z"/>
                <path fill="#f6be70" d="M269 54L281 52L277 87L265 91Z"/>
                <path fill="#faf0db" d="M224 51C223 42 280 40 282 50C281 60 227 61 224 51Z"/>
                <ellipse cx="253" cy="52" rx="24" ry="4.2" fill="#864d60" transform="rotate(-2 253 52)"/>
                <path stroke="#5f4053" stroke-width="1.4" d="M186 12L231 9L325 10L328 89M185 120L266 122L326 120M186 83L221 81M284 75L325 70M214 13L211 73M257 11L256 39M302 9L305 50M224 51C221 41 284 40 282 50C281 60 225 60 224 51L229 86Q233 98 255 96M282 50L279 84Q278 93 266 94M284 54C307 43 310 72 280 79M226 102L256 100"/>
                <path stroke="#fff1db" stroke-width="1.6" d="M228 20L223 33M235 15L225 35M268 61L265 75M287 99L319 90"/>
              </svg>
              <figcaption><span>Distant hills</span><span>A cup at home</span></figcaption>
            </figure>
            <div class="am-validation">
              <h5>Proposed test</h5>
              <p>Hold the palette and seed constant. Add an everyday reference to one draft. Rate plausibility and surprise separately.</p>
            </div>
          </article>
          <article aria-labelledby="am-practice-brushwork">
            <h4 id="am-practice-brushwork"><span>Selective abstraction</span></h4>
            <div class="am-portrait">${artistProfile('amber',true)}</div>
            <p class="am-reaction">The painter declined the image. An AI summary of their corrections revealed <strong>an instinctive habit</strong>. The subject guided where to let strokes swirl and where to sharpen edges.</p>
            <figure class="am-test-sketch">
              <svg viewBox="0 0 336 132" fill="none" role="img" aria-label="A sharp edge follows the overlap of two leaves as it shifts from left to right. Loose strokes break up the outer edge." focusable="false" stroke-linecap="round" stroke-linejoin="round">
              <g transform="translate(-22 14) scale(.60)">
                <path d="M40 27C122 15 179 50 195 125C124 151 64 105 40 27Z" fill="#e7b4bc"/>
                <path d="M44 28C103 42 117 76 155 88C119 92 79 81 44 28Z" fill="#efccad"/>
                <path d="M63 55C97 91 131 97 167 117C138 128 84 108 63 55Z" fill="#bd7788" opacity=".47"/>
                <path d="M41 27Q98 14 143 49M43 35C72 104 117 141 180 128M49 30C102 75 163 99 214 144M79 54L75 39M98 65L78 66M126 81L109 46" stroke="#925369" stroke-width="1.3"/>
                <path d="M118 119C149 40 222 52 285 32C250 99 203 147 118 119Z" fill="#91c9b4"/>
                <path d="M120 117Q191 98 283 34C252 95 190 148 120 117Z" fill="#609f95" opacity=".8"/>
                <path d="M131 107C158 46 230 58 275 38Q195 70 131 107Z" fill="#d1dfac"/>
                <path d="M79 147C129 105 211 92 279 37M151 101L166 78M168 94L188 98M201 79L214 59M211 73L236 73" stroke="#2e6767" stroke-width="1.65"/>
                <path d="M167 65C207 47 245 43 285 32C249 104 188 143 118 119" stroke="#416d6d" stroke-width="1.55"/>
                <path d="M118 119C129 91 146 75 167 65" stroke="#fcf9ed" stroke-width="7"/>
                <path d="M118 119C129 91 146 75 167 65" stroke="#73364e" stroke-width="4"/>
                <path d="M50 133Q76 135 137 87" stroke="#783c52" stroke-width="1.5"/>
                <circle cx="137" cy="87" r="3.9" fill="#fcf9ed" stroke="#783c52" stroke-width="1.7"/>
                <path d="M180 128C207 108 248 63 263 70C291 81 222 140 186 137C177 136 176 131 181 126Z" fill="#f5d794" fill-opacity=".35" stroke="#986124" stroke-width="1.6" stroke-dasharray="4 4"/>
                <path d="M229 106Q243 137 285 139" stroke="#986124" stroke-width="1.4"/>
              </g>
              <g transform="translate(152 14) scale(.60)">
                <path d="M150 123C147 65 210 9 306 32C278 98 218 132 150 123Z" fill="#e7b4bc"/>
                <path d="M163 111Q191 28 296 34Q231 39 163 111Z" fill="#efccad"/>
                <path d="M154 121C198 97 246 78 293 44Q230 115 154 121Z" fill="#bf7588" opacity=".55"/>
                <path d="M151 116C151 63 217 8 306 32M306 34Q241 141 151 123M301 34Q228 76 137 132M251 62L270 61M235 72L251 46M217 84L246 79M193 99L209 61" stroke="#925369" stroke-width="1.35"/>
                <path d="M41 43C87 14 176 32 219 108C187 128 151 131 123 115Q72 92 41 43Z" fill="#9dceba"/>
                <path d="M46 44Q162 59 218 108C183 125 134 118 103 96Q79 81 46 44Z" fill="#56988d"/>
                <path d="M55 37C125 15 195 67 204 93Q120 41 55 37Z" fill="#cee0ac"/>
                <path d="M37 44C43 60 59 86 101 95S155 135 188 117C137 131 142 95 85 85Q61 78 37 44Z" fill="#397e78"/>
                <path d="M63 83Q67 113 112 111C148 109 144 146 180 123C146 132 160 103 113 104Q83 110 63 83Z" fill="#a0c6aa"/>
                <path d="M56 88Q72 116 97 115C133 111 137 136 159 135Q145 141 128 129C106 115 69 134 56 88Z" fill="#e6ac55"/>
                <path d="M50 63Q87 89 113 83T169 112Q148 82 124 87T65 80" stroke="#ece4ad" stroke-width="3.7"/>
                <path d="M44 43Q97 15 173 57M46 44Q151 62 219 108Q241 123 267 128M137 70L125 48M166 82L140 86M193 94L179 75" stroke="#2e6767" stroke-width="1.55"/>
                <path d="M169 56Q198 74 219 108" stroke="#fcf9ed" stroke-width="7"/>
                <path d="M169 56Q198 74 219 108" stroke="#73364e" stroke-width="4"/>
                <path d="M281 137Q262 134 197 79" stroke="#783c52" stroke-width="1.4"/>
                <circle cx="197" cy="79" r="3.9" fill="#fcf9ed" stroke="#783c52" stroke-width="1.7"/>
                <path d="M38 81C52 59 85 91 125 96Q176 104 174 133C157 153 121 129 94 127Q41 124 38 81Z" stroke="#986124" stroke-width="1.6" stroke-dasharray="4 4"/>
                <path d="M51 141Q91 130 101 106" stroke="#986124" stroke-width="1.4"/>
              </g>
              </svg>
              <figcaption><span>First overlap</span><span>New overlap</span></figcaption>
            </figure>
            <div class="am-validation">
              <h5>Proposed test</h5>
              <p>Record why an edge matters. On a new painting, compare the edges AI protects with and without that note against the artist’s markings.</p>
            </div>
          </article>
          <article aria-labelledby="am-practice-scale">
            <h4 id="am-practice-scale"><span>Physical scale</span></h4>
            <div class="am-portrait">${artistProfile('scale')}</div>
            <p class="am-reaction">The tool recognized translucent strokes. It missed what the painter saw when moving from canvas to tile. <strong>Smaller surfaces called for different spacing.</strong></p>
            <figure class="am-test-sketch">
              <svg viewBox="0 0 336 132" fill="none" role="img" aria-label="On two tiles of equal size, moving the lower shapes apart reopens a gap. The translucent layers still overlap above." focusable="false" stroke-linejoin="round" stroke-linecap="round">
                <defs>
                  <g id="am-test-porcelain">
                    <path fill="#c9dfd9" d="M20 68C20 32 47 8 79 8C114 7 139 36 137 69C134 106 110 125 77 125C41 125 18 103 20 68Z"/>
                    <path fill="#fff8e8" d="M23 64C25 28 49 5 82 5C117 6 141 32 140 66C139 98 114 121 80 121C47 122 20 98 23 64Z"/>
                    <path stroke="#38716c" stroke-width="1.45" d="M24 68C19 35 48 3 83 6C113 6 139 31 139 63C139 94 116 119 82 121Q34 122 24 77"/>
                    <path stroke="#69968c" d="M31 59C34 24 64 9 90 14M134 62Q131 106 91 113M75 114Q41 110 34 85"/>
                    <path fill="#eca874" fill-opacity=".8" d="M59 67C37 57 45 20 73 21C95 21 98 54 79 78Z"/>
                    <path fill="#c67182" fill-opacity=".76" d="M72 27C79 14 112 29 112 46C105 69 74 60 68 50Q63 38 72 27Z"/>
                    <path stroke="#964d58" stroke-width="1.4" d="M57 62Q36 35 63 23M74 22Q94 24 88 52M72 29Q53 61 97 59Q120 55 107 37M74 64L62 39"/>
                    <path fill="#8ab1a1" fill-opacity=".73" d="M56 34Q31 39 39 70C63 75 72 64 56 34Z"/>
                    <path stroke="#f9dbaa" stroke-width="2" d="M49 43Q56 59 54 61M77 30L95 50M82 29L97 44"/>
                    <path stroke="#673d53" stroke-width="1.2" d="M75 40Q99 76 128 49M53 70Q33 68 40 49"/>
                  </g>
                  <g id="am-test-cluster-left">
                    <path fill="#70a79d" d="M37 73Q58 39 81 68Q89 90 78 104C54 108 35 91 37 73Z"/>
                    <path fill="#386d75" opacity=".66" d="M41 78C46 68 67 79 78 100Q51 107 41 78Z"/>
                    <path stroke="#24565c" stroke-width="1.6" d="M42 66Q65 45 80 69Q86 83 78 102M48 78L72 97M62 74L70 91"/>
                  </g>
                  <g id="am-test-cluster-right">
                    <path fill="#8b7497" fill-opacity=".85" d="M83 64Q110 47 120 74Q117 99 81 104Q71 75 83 64Z"/>
                    <path fill="#6d537e" opacity=".7" d="M82 101Q83 83 115 70Q109 92 82 101Z"/>
                    <path stroke="#634163" stroke-width="1.5" d="M110 61Q72 49 80 96M90 92Q104 74 117 70M94 91L109 88"/>
                  </g>
                </defs>
                <use href="#am-test-porcelain"/><use href="#am-test-cluster-left"/><use href="#am-test-cluster-right"/>
                <use href="#am-test-porcelain" x="174"/><use href="#am-test-cluster-left" x="166"/><use href="#am-test-cluster-right" x="181"/>
                <path stroke="#bf8445" stroke-width="1.6" stroke-dasharray="3 4" d="M95 83C97 110 67 111 66 85S95 61 95 83ZM270 83C272 110 242 111 241 85S270 61 270 83Z"/>
              </svg>
              <figcaption><span>Scaled down</span><span>Redrawn</span></figcaption>
            </figure>
            <div class="am-validation">
              <h5>Proposed test</h5>
              <p>Flag gaps too narrow for the brush at tile scale. Fire both layouts together and compare which gaps survive.</p>
            </div>
          </article>
          <article aria-labelledby="am-practice-interruption">
            <h4 id="am-practice-interruption"><span>Interrupted session</span></h4>
            <div class="am-portrait">${artistProfile('indigo',true)}</div>
            <p class="am-reaction">Repeated errors with sensitive content left <strong>no image to judge</strong>. The artist questioned who could participate and how to protect private work.</p>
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
              <h5>Proposed test</h5>
              <p>Allow private notes without uploading art. Simulate errors and voluntary stops. Verify that neither counts as a rejection.</p>
            </div>
          </article>
        </div>
        <p class="am-note am-attribution">Paraphrased with permission. Three silhouettes use AI variations of the artists’ paintings. The paired sketches illustrate proposed tests.</p>
        <div class="am-study-finding">
          <h4>What survives a rejected image</h4>
          <p>I could trade swans for theater seats and still recognize my lines. Another painter needed a familiar subject. <strong>Recording why we declined an image</strong> showed what each of us valued.</p>
          <p>I added a way to record what to preserve, when it matters and an exception. Once Gemini reads a new work independently, the artist can apply the note to one proposal.</p>
          <p class="am-study-limit">I tested this feature with sample notes. Its effect on new paintings remains unknown. Our joint reviews could not establish whether artists start with composition, weigh details as I do, or trace authorship independently.</p>
        </div>
      </section>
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
    return [research,workflow,reading,composition,models,feedback,ceramics,reflection,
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
      // A visitor may have scrolled into the guide. Back should return to the six stages.
      const stage = event.target.closest('.am-journey a.am-station');
      if (stage && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        remember('authorship-archive');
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
        if (button.dataset.amOpen==='skill') releaseFiles = openInstructions(folio);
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
