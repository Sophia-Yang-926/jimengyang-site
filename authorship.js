/* Authorship in the Making. The essay uses saved studio records. All image
   inspection runs in the browser. Each study stays tied to its own source. */
(() => {
  const chapterHref = id => '#project/authorship/' +
    (id === 'am-line' ? 'line-color' : id.slice('authorship-'.length));
  const chapters = [
    ['authorship-language', 'Inspiration', 'Inspiration'],
    ['authorship-directions', 'Design', 'Design principles and workflow'],
    ['authorship-technology', 'Technology', 'Technical implementation'],
    ['authorship-reading', 'Color study', 'Creating a color study'],
    ['authorship-tools', 'Composition', 'Exploring new compositions'],
    ['authorship-models', 'Rendering', 'Controlling image generation'],
    ['authorship-workbench', 'Revision', 'Judgment and revision'],
    ['authorship-clay', 'Across media', 'Artistic practice beyond the workbench'],
    ['authorship-study', 'Feedback', 'Authorship across four practices'],
    ['authorship-reflection', 'Reflection', 'Reflection']
  ];
  const dimensions = {"studio44/painting-in-studio.webp":[1600,1200],"lotus-leaves.png":[512,896],"rain-street.png":[512,512],"fish-v3.png":[512,896],"fish-v4.png":[512,896],"flower-arc.png":[512,896],"flower-leaf.png":[512,896],"swan-theatre.png":[512,512],"swan-base.png":[512,512],"swan-text.png":[512,512],"lotus-source.jpg":[640,1200],"fish-source.jpg":[627,1200],"swan-weight.png":[512,512],"swan-mode.png":[512,512],"swan-guide.png":[512,512],"stones-source.png":[512,512],"stones-edges.png":[512,512],"stones-09.png":[512,512],"stones-ip.png":[512,512],"stones-control.png":[512,512],"lotus-c.jpg":[1472,2760],"flower-c.jpg":[1491,2752],"fish-c.jpg":[1471,2816],"lines-o.jpg":[1500,1489],"lines-c.jpg":[2031,2016],"new_right-o.jpg":[480,912],"new_right-s1.jpg":[640,768],"painted-05.webp":[1200,1200],"fired-05.webp":[1200,1200]};
  Object.assign(dimensions, {"studio/fish-original.jpg":[627,1200],"studio/fish-a.png":[512,896],"studio/fish-b.png":[512,896],"studio/fish-first-pass.png":[512,896],"studio/fish-revised.png":[512,896],"studio/fish-guide-1.png":[512,896],"studio/fish-guide-2.png":[512,896],"studio/fish-mask.png":[512,896],"studio/fish-full.png":[512,896],"studio/fish-alternate.png":[512,896],"studio/stones-original.jpg":[1200,1127],"studio/stones-a.png":[512,512],"studio/stones-b.png":[512,512],"studio/stones-test.png":[512,512],"studio/lotus-reference.png":[512,896],"studio/lotus-a.png":[512,896],"studio/lotus-b.png":[512,896],"studio/fish-color-text.png":[512,896],"studio/fish-color-target.png":[512,896],"studio/lotus-vertical.png":[512,896],"studio/lotus-horizontal.png":[512,896],"studio/fish-flat.jpg":[1471,2816],"studio/pear-original.jpg":[1400,2400],"studio/pear-flat.jpg":[1536,2634],"studio/crane-original.jpg":[1367,2400],"studio/crane-flat.jpg":[1530,2688],"studio/lotus-flat.jpg":[1472,2760],"studio/white-original.jpg":[1500,1420],"studio/white-flat.jpg":[2080,1968],"studio/lines-flat.jpg":[2031,2016],"studio/stone-flat.jpg":[2111,1984],"studio/flower-original.jpg":[814,1500],"studio/flower-flat.jpg":[1491,2752],"studio/img8053-original.jpg":[1500,1421],"studio/img8053-flat.jpg":[2080,1970],"studio/img8065-original.jpg":[1500,1394],"studio/img8065-flat.jpg":[2099,1952],"studio/painted-01.webp":[1200,1200],"studio/fired-01.webp":[1200,1200],"studio/painted-02.webp":[1200,1200],"studio/fired-02.webp":[1200,1200],"studio/painted-03.webp":[1200,1200],"studio/fired-03.webp":[1200,1200],"studio/painted-04.webp":[1200,1200],"studio/fired-04.webp":[1200,1200],"studio/painted-06.webp":[1200,1200],"studio/fired-06.webp":[1200,1200],"studio/painted-07.webp":[1200,1200],"studio/fired-07.webp":[1200,1200],"studio/painted-08.webp":[1200,1200],"studio/fired-08.webp":[1200,1200],"studio/stones-weight-high.png":[512,512],"studio/stones-weight-low.png":[512,512],"studio/stones-uniform.png":[512,512],"studio/stones-overlap.png":[512,512],"studio/stones-noise.png":[512,512],"studio/stones-patches.png":[512,512]});
  Object.assign(dimensions, {
    'decisions/painting.jpg':[3024,4032], 'decisions/abstract.png':[765,1024], 'decisions/landscape.png':[765,1024],
    'decisions/vines.jpg':[1792,2400], 'decisions/curls.png':[765,1024], 'decisions/fragments.png':[765,1024], 'decisions/intervals.png':[765,1024]
  });
  Object.assign(dimensions, {"process/matisse.jpg":[1085,1290],"process/boden.jpg":[3201,3246],"process/suchman.png":[187,220],"process/stones-first.jpg":[2111,1984],"process/stones-retest.jpg":[2111,1984],"process/swan-paper.jpg":[1200,1191],"process/lotus-corrected.png":[1472,2760],"process/lotus-before.png":[512,896],"process/lotus-after.png":[512,896],"studio/stone-flat.jpg":[2111,1984],"studio/stones-original.jpg":[1200,1127],"studio/lotus-flat.jpg":[1472,2760],"lotus-source.jpg":[640,1200],"studio/fish-revised.png":[512,896],"studio/lotus-reference.png":[512,896],"studio/lotus-a.png":[512,896],"studio/lotus-b.png":[512,896],"studio/lotus-vertical.png":[512,896],"studio/lotus-horizontal.png":[512,896],"studio/fish-guide-2.png":[512,896],"studio/fish-mask.png":[512,896],"fish-v3.png":[512,896],"fish-v4.png":[512,896]});
  Object.assign(dimensions, {"studio44/table-view.webp": [1659, 588], "studio44/slab.jpg": [1700, 1275], "studio44/circles.jpg": [1700, 1275], "studio44/rim.jpg": [1700, 1275], "studio44/bisque.jpg": [1275, 1700]});
  Object.assign(dimensions, {"sequence/flowers-flat.jpg": [784, 1500], "sequence/bowl-guide.png": [640, 768], "sequence/bowl-light.png": [640, 768], "sequence/bowl-final.png": [640, 768], "sequence/stones-final.jpg": [2111, 1984]});
  Object.assign(dimensions, {"study50/layout.png":[512,512],"study50/painting.webp":[842,1750],"study50/peony.png":[960,982],"study50/review-1.webp":[600,1200],"study50/review-2.webp":[675,1200],"study50/review-3.webp":[675,1200],"study50/review-4.webp":[675,1200],"study50/review-5.webp":[675,1200],"study50/review-6.webp":[675,1200],"study50/review-7.webp":[675,1200],"study50/review-8.webp":[675,1200],"study50/studio-sequence.webp":[1774,887],"study50/training-1.webp":[1600,1515],"study50/training-2.webp":[1600,1588],"study50/training-3.webp":[868,1600],"study50/training-4.webp":[1594,1600],"study50/training-5.webp":[1600,1600],"study50/unguided.png":[512,512],"study50/vhvh-last-4.webp":[741,1550]});
  Object.assign(dimensions, {"lotus-center.png":[512,896],"studio/stones-layout-34.png":[512,512]});
  Object.assign(dimensions, {'study50/r32-edges-off.png':[384,320], 'study50/r32-edges-on.png':[384,320], 'study50/r32-guide-detail.png':[384,320]});
  const trainingWindows = [[0, 0, 1, 1], [0.28, 0.02, 0.98, 0.68], [0, 0.06, 0.99, 0.58], [0.03, 0.03, 0.96, 0.96], [0.113, 0.1, 0.883, 0.88]];
  const source = name => name.startsWith('p3-') ? 'assets/cases/'+name+'.webp'
    : name.startsWith('assets/') ? name : 'assets/authorship/'+name;
  const lotusTile = ['studio/painted-07.webp','studio/fired-07.webp'];
  const picture = (e,name,alt,early=false) => {
    const src = source(name);
    const [w,h] = dimensions[name] || originalSizes[src];
    const img = `<img src="${e(src)}" width="${w}" height="${h}" alt="${e(alt)}" loading="${early?'eager':'lazy'}" decoding="async">`;
    const clockwise = /(^|\/)lotus-/.test(name) || lotusTile.includes(name) || name === 'fish-c.jpg';
    if (!clockwise && !/(^|\/)fish-/.test(name)) return img;
    return `<span class="am-landscape${clockwise?' am-clockwise':''}" style="--am-ratio:${h/w};--am-turn:${100*w/h}%">${img}</span>`;
  };
  function plate(e, [name,label,alt], early=false) {
    return `<figure class="case-figure am-figure">
      <button class="am-image" data-am-image type="button" aria-label="Enlarge ${e(label)}">${picture(e,name,alt,early)}</button>
      <figcaption>${e(label)}</figcaption>
    </figure>`;
  }
  // The last link follows this particular study into my ceramic practice.
  // Photo, translation and guide are distinct records in this early study.
  const stageLinks = [
    ['authorship-reading','Photograph & translate','Translate a painting into flat color'],
    ['am-line','Analyze','Examine line, color and overlap'],
    ['authorship-tools','Compose','Propose new arrangements'],
    ['authorship-models','Render','Set the level of guidance in ComfyUI'],
    ['authorship-workbench','Revise','Compare versions and record decisions'],
    ['authorship-clay','Beyond the workbench','My ceramic practice']
  ];
  function acrossMedia(e) {
    const surfaces=[
      ['canvas','Original painting','my flowers','new_right-o.jpg','A spray of pink, ochre and purple flowers in my original painting.'],
      ['revision','AI-assisted digital study','inside the bowl','sequence/bowl-final.png','Two of the flowers now sit inside an oval bowl, below a cluster of blue leaves.'],
      ['fired','Ceramic tile','follow the rim','fired-05.webp','On the fired tile, the stem curves along the rim and dark leaves draw the eye to the bowl.']
    ];
    const media=[['flat','sequence/flowers-flat.jpg'],['render','sequence/bowl-light.png'],['wash','painted-05.webp'],['times','sequence/surface-times.png']];
    return `<am-process class="case-chapter am-archive" role="region" id="authorship-archive" aria-labelledby="am-archive-heading">
      <div class="am-archive-head">
        <h2 id="am-archive-heading">Developing a composition across media</h2>
        <button type="button" class="am-run-loop" data-play-loop aria-controls="am-art-sequence" disabled>Pause loop</button>
      </div>
      <p class="am-leadin">For <cite>Study for a Floral Diptych</cite>, I explored variations on my painting in the workbench and chose a still life. I took that study into my ceramic practice, reconsidering which forms and color relationships to keep as I painted in underglaze.</p>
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
        <input type="range" data-playhead min="0" max="600" value="0" step="1" aria-label="Follow Study for a Floral Diptych from the workbench into my ceramic practice" aria-controls="am-art-sequence" disabled>
      </div>
      <nav class="am-journey" aria-label="Explore the workbench and my ceramic practice">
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
  const tileCaptions = ["cut the soft slab", "leave room at the rim", "fire the tile", "build up the color", "let the colors show", "check the contrast"];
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
        host.querySelector('.am-doc-announcement').textContent=doc.title+', '+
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
          <p>Compare <strong>hue</strong> and <strong>chroma</strong> to spot shifts in color or intensity. Hue names the color family. Chroma measures how far a color is from gray at the same lightness.</p>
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
          <p>Judge edge clarity by comparing <strong>lightness</strong> on either side.</p>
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
          <p>Trace a line to see if <strong>underlying colors</strong> still show through.</p>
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
    function connectColorBench(article,listen,cleanups) {
      const lab=article.querySelector('[data-am-lab]');
      if (!lab) return;
      const get=key=>lab.querySelector('input[name="'+key+'"]').valueAsNumber;
      const update=()=>{
        for (const field of lab.querySelectorAll('[data-read]')) {
          const value=String(get(field.dataset.read));
          if (field.textContent!==value) field.textContent=value;
        }
        lab.querySelector('[data-sample]').setAttribute('fill',sampleColor(68,get('c'),get('h')));
        lab.querySelector('[data-pointer]').setAttribute('transform','rotate('+get('h')+')');
        for (const side of ['left','right']) lab.querySelector('[data-'+side+']').setAttribute('fill',sampleColor(get(side==='left'?'a':'b')));
        lab.querySelector('[data-difference]').textContent=Math.abs(get('a')-get('b'));
        lab.querySelector('[data-veil]').setAttribute('opacity',get('opacity')/100);
      };
      update();
      // One brief demonstration, running only while each set of controls is visible.
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      const sweeps = {h:84, c:-11, a:24, b:-16, opacity:36};
      const groups = [...lab.querySelectorAll('section')].map(section=>({
        fields:[...section.querySelectorAll('input[type=range]')],
        elapsed:0, visible:false
      }));
      const duration = 4600;
      let frame = 0, previous = null, near = false, focused = false, manual = false;
      const canPlay = ()=>!manual && !near && !focused && !motion.matches && !document.hidden
        && groups.some(g=>g.visible && g.elapsed<duration);
      function tick(time) {
        frame=0;
        if(!canPlay() || !lab.isConnected) return;
        const delta=previous===null ? 0 : Math.min(60,time-previous);
        previous=time;
        let changed=false;
        for (const group of groups) {
          if (!group.visible || group.elapsed>=duration) continue;
          group.elapsed=Math.min(duration,group.elapsed+delta);
          const t=group.elapsed/duration;
          for (const input of group.fields) {
            // Ease back to the original reading, with slightly staggered movements.
            const phase=['c','b'].includes(input.name) ? Math.max(0,(t-.12)/.88) : t;
            const value=Number(input.defaultValue)+Math.round(sweeps[input.name]*Math.sin(phase*Math.PI)**2);
            if(value!==input.valueAsNumber) { input.valueAsNumber=value; changed=true; }
          }
        }
        if (changed) update();
        if (canPlay()) frame=requestAnimationFrame(tick);
      }
      function sync() {
        if (canPlay()) {
          if(!frame) { previous=null; frame=requestAnimationFrame(tick); }
        } else {
          cancelAnimationFrame(frame);
          frame=0;
        }
      }
      function stop() {
        manual=true;
        sync();
        observer.disconnect();
      }
      const observer=new IntersectionObserver(entries=>{
        for (const entry of entries) {
          const group=groups.find(g=>g.fields[0]===entry.target);
          group.visible=entry.isIntersecting && entry.intersectionRatio>=.65;
        }
        sync();
      }, {threshold:[0,.65],rootMargin:'-72px 0px -12px'});
      groups.forEach(g=>observer.observe(g.fields[0]));
      const proximity=event=>{
        if (manual || event.pointerType==='touch') return;
        const close=groups.some(g=>g.visible && g.fields.some(input=>{
          const r=input.closest('label').getBoundingClientRect();
          return event.clientX>=r.left-24 && event.clientX<=r.right+24 &&
            event.clientY>=r.top-32 && event.clientY<=r.bottom+32;
        }));
        if (near!==close) { near=close; sync(); }
      };
      listen(lab,'pointerover',proximity);
      listen(lab,'pointermove',proximity,{passive:true});
      listen(lab,'pointerleave',()=>{near=false;sync();});
      listen(lab,'pointerdown',event=>{if(event.target.closest('label'))stop();});
      listen(lab,'focusin',()=>{focused=true;sync();});
      listen(lab,'focusout',event=>{focused=lab.contains(event.relatedTarget);sync();});
      listen(lab,'input',()=>{stop();update();});
      listen(document,'visibilitychange',sync);
      listen(motion,'change',sync);
      cleanups.push(stop);
    }

  // Sources in the research archive, in display order: lotus-source.jpg,
  // 04V1layout, r17-layout-461204, r31-layout-461204. The measurements use the
  // original files, with analysis cells rotated into their viewing orientation.
  // Each point stores a bin position and the square root of its teal fraction.
  const lotusRecords = [{"file":"lotus-source.jpg","grid":[10.347,11.91,12.396,12.206,12.15,13.972,10.026,8.009,8.985],"teal":10.872005208333333,"ny":36,"points":[[17,3,0.638],[18,3,0.626],[19,3,0.128],[32,3,0.5],[33,3,0.649],[34,3,0.434],[35,3,0.319],[53,3,0.081],[54,3,0.351],[55,3,0.056],[16,4,0.311],[17,4,0.941],[18,4,1.0],[19,4,0.846],[20,4,0.171],[32,4,0.782],[33,4,0.698],[34,4,0.979],[35,4,0.987],[36,4,0.723],[37,4,0.471],[53,4,0.294],[54,4,0.943],[55,4,0.916],[56,4,0.363],[16,5,0.081],[17,5,0.946],[18,5,1.0],[19,5,1.0],[20,5,0.705],[32,5,0.941],[33,5,0.798],[34,5,0.995],[35,5,1.0],[36,5,1.0],[37,5,0.988],[38,5,0.401],[53,5,0.206],[54,5,0.896],[55,5,0.989],[56,5,0.784],[57,5,0.096],[17,6,0.494],[18,6,0.956],[19,6,1.0],[20,6,0.567],[30,6,0.314],[31,6,0.7],[32,6,1.0],[33,6,0.927],[34,6,0.997],[35,6,0.986],[36,6,1.0],[37,6,0.925],[38,6,0.309],[53,6,0.151],[54,6,0.347],[55,6,0.731],[56,6,0.428],[57,6,0.157],[18,7,0.356],[19,7,0.478],[20,7,0.309],[30,7,0.626],[31,7,0.79],[32,7,0.861],[33,7,0.514],[34,7,0.437],[35,7,0.434],[36,7,0.485],[37,7,0.208],[30,8,0.686],[31,8,0.804],[32,8,0.457],[33,8,0.102],[14,9,0.396],[15,9,0.437],[30,9,0.77],[31,9,0.681],[32,9,0.77],[33,9,0.181],[12,10,0.324],[13,10,0.536],[14,10,0.948],[15,10,0.975],[16,10,0.82],[17,10,0.248],[29,10,0.2],[30,10,0.925],[31,10,0.784],[32,10,0.926],[33,10,0.895],[34,10,0.192],[11,11,0.357],[12,11,0.918],[13,11,1.0],[14,11,1.0],[15,11,1.0],[16,11,1.0],[17,11,0.768],[29,11,0.079],[30,11,0.633],[31,11,0.854],[32,11,0.72],[33,11,0.75],[34,11,0.236],[53,11,0.291],[54,11,0.079],[59,11,0.081],[11,12,0.838],[12,12,1.0],[13,12,1.0],[14,12,1.0],[15,12,1.0],[16,12,1.0],[17,12,0.85],[31,12,0.081],[37,12,0.261],[38,12,0.124],[42,12,0.099],[52,12,0.215],[53,12,0.814],[54,12,0.689],[55,12,0.512],[57,12,0.136],[58,12,0.724],[59,12,0.591],[60,12,0.521],[63,12,0.079],[10,13,0.262],[11,13,0.99],[12,13,1.0],[13,13,1.0],[14,13,1.0],[15,13,1.0],[16,13,1.0],[17,13,0.856],[36,13,0.311],[37,13,0.932],[38,13,0.931],[39,13,0.549],[42,13,0.343],[46,13,0.28],[47,13,0.323],[52,13,0.478],[53,13,0.998],[54,13,0.99],[55,13,0.796],[56,13,0.634],[57,13,0.308],[58,13,0.992],[59,13,0.828],[60,13,0.286],[61,13,0.61],[62,13,0.256],[63,13,0.081],[10,14,0.674],[11,14,1.0],[12,14,1.0],[13,14,1.0],[14,14,0.95],[15,14,1.0],[16,14,1.0],[17,14,0.707],[36,14,0.323],[37,14,0.92],[38,14,1.0],[39,14,0.988],[40,14,0.333],[42,14,0.206],[44,14,0.208],[45,14,0.454],[46,14,0.671],[47,14,0.289],[52,14,0.423],[53,14,0.97],[54,14,1.0],[55,14,1.0],[56,14,0.816],[57,14,0.575],[58,14,0.899],[59,14,0.98],[60,14,0.906],[61,14,0.556],[62,14,0.737],[63,14,0.509],[10,15,0.653],[11,15,1.0],[12,15,1.0],[13,15,0.928],[14,15,0.985],[15,15,0.898],[16,15,0.705],[17,15,0.364],[28,15,0.081],[36,15,0.667],[37,15,1.0],[38,15,1.0],[39,15,0.997],[40,15,0.764],[41,15,0.739],[42,15,0.151],[44,15,0.111],[45,15,0.274],[46,15,0.5],[47,15,0.373],[49,15,0.136],[50,15,0.871],[51,15,0.864],[52,15,0.758],[53,15,0.92],[54,15,1.0],[55,15,1.0],[56,15,0.974],[57,15,0.441],[58,15,0.904],[59,15,1.0],[60,15,1.0],[61,15,1.0],[62,15,0.861],[63,15,0.711],[10,16,0.369],[11,16,0.83],[12,16,0.931],[13,16,0.664],[14,16,0.566],[15,16,0.222],[16,16,0.557],[36,16,0.624],[37,16,0.994],[38,16,1.0],[39,16,1.0],[40,16,1.0],[41,16,0.998],[42,16,0.539],[45,16,0.657],[46,16,0.491],[49,16,0.356],[51,16,0.385],[52,16,0.977],[53,16,1.0],[54,16,0.992],[55,16,0.997],[56,16,0.723],[58,16,0.167],[59,16,0.566],[60,16,0.726],[61,16,0.957],[62,16,1.0],[63,16,0.918],[64,16,0.329],[12,17,0.524],[14,17,0.059],[15,17,0.221],[16,17,0.102],[35,17,0.408],[36,17,0.952],[37,17,1.0],[38,17,0.998],[39,17,0.926],[40,17,0.977],[41,17,0.931],[42,17,0.6],[43,17,0.128],[45,17,0.767],[49,17,0.328],[50,17,0.317],[51,17,0.893],[52,17,0.863],[53,17,0.874],[54,17,0.597],[55,17,0.236],[61,17,0.236],[62,17,0.594],[63,17,0.723],[35,18,0.176],[36,18,0.834],[37,18,0.92],[38,18,0.815],[39,18,0.804],[40,18,0.544],[41,18,0.364],[45,18,0.756],[51,18,0.147],[34,19,0.412],[35,19,0.544],[36,19,0.243],[37,19,0.347],[38,19,0.603],[39,19,0.318],[40,19,0.2],[45,19,0.725],[35,20,0.079],[38,20,0.304],[39,20,0.114],[45,20,0.716],[11,21,0.181],[45,21,0.551],[8,22,0.333],[9,22,0.19],[10,22,0.236],[11,22,0.204],[45,22,0.282],[8,23,0.769],[9,23,0.772],[10,23,0.904],[11,23,0.73],[8,24,0.828],[9,24,0.873],[10,24,0.984],[11,24,0.243],[43,24,0.136],[45,24,0.214],[46,24,0.208],[47,24,0.124],[7,25,0.056],[8,25,0.709],[9,25,0.903],[10,25,0.935],[42,25,0.128],[43,25,0.79],[44,25,0.664],[45,25,0.848],[46,25,0.506],[47,25,0.079],[6,26,0.236],[7,26,0.758],[8,26,0.673],[9,26,0.948],[10,26,0.274],[25,26,0.481],[26,26,0.464],[27,26,0.057],[40,26,0.151],[41,26,0.181],[42,26,0.84],[43,26,1.0],[44,26,0.695],[45,26,0.979],[46,26,0.741],[6,27,0.147],[7,27,0.948],[8,27,0.461],[9,27,1.0],[10,27,0.946],[11,27,0.832],[12,27,0.461],[24,27,0.66],[25,27,0.979],[26,27,1.0],[27,27,0.923],[28,27,0.848],[29,27,0.385],[40,27,0.294],[41,27,0.743],[42,27,1.0],[43,27,0.997],[44,27,0.923],[45,27,1.0],[46,27,0.758],[47,27,0.079],[6,28,0.124],[7,28,1.0],[8,28,0.693],[9,28,1.0],[10,28,1.0],[11,28,1.0],[12,28,0.994],[13,28,0.799],[14,28,0.629],[15,28,0.096],[24,28,0.184],[25,28,0.82],[26,28,0.994],[27,28,1.0],[28,28,0.974],[29,28,0.889],[30,28,0.261],[41,28,0.698],[42,28,1.0],[43,28,1.0],[44,28,1.0],[45,28,0.974],[46,28,0.737],[47,28,0.299],[7,29,0.722],[8,29,0.613],[9,29,0.792],[10,29,0.868],[11,29,1.0],[12,29,0.913],[13,29,0.743],[14,29,0.243],[15,29,0.136],[26,29,0.157],[27,29,0.377],[28,29,0.443],[29,29,0.261],[38,29,0.079],[39,29,0.439],[40,29,0.192],[41,29,0.813],[42,29,1.0],[43,29,1.0],[44,29,1.0],[45,29,0.857],[46,29,0.266],[57,29,0.176],[58,29,0.2],[60,29,0.184],[61,29,0.147],[62,29,0.313],[63,29,0.689],[64,29,0.606],[65,29,0.206],[9,30,0.444],[10,30,0.72],[11,30,0.647],[12,30,0.619],[13,30,0.079],[37,30,0.329],[38,30,0.797],[39,30,0.734],[40,30,0.93],[41,30,0.903],[42,30,0.887],[43,30,1.0],[44,30,1.0],[45,30,1.0],[46,30,0.609],[55,30,0.468],[56,30,0.618],[57,30,0.711],[58,30,0.096],[60,30,0.491],[61,30,0.79],[62,30,0.794],[63,30,0.588],[64,30,0.564],[65,30,0.379],[35,31,0.352],[36,31,0.678],[37,31,0.913],[38,31,0.684],[39,31,0.668],[40,31,1.0],[41,31,0.78],[42,31,0.794],[43,31,1.0],[44,31,1.0],[45,31,1.0],[46,31,0.915],[47,31,0.686],[54,31,0.081],[55,31,0.719],[56,31,0.744],[57,31,0.343],[58,31,0.162],[59,31,0.452],[60,31,0.634],[61,31,0.698],[62,31,0.608],[63,31,0.869],[64,31,0.898],[65,31,0.467],[34,32,0.208],[35,32,0.887],[36,32,0.995],[37,32,1.0],[38,32,1.0],[39,32,0.734],[40,32,1.0],[41,32,1.0],[42,32,1.0],[43,32,1.0],[44,32,1.0],[45,32,1.0],[46,32,1.0],[47,32,1.0],[48,32,0.527],[55,32,0.056],[56,32,0.229],[58,32,0.242],[59,32,0.114],[60,32,0.056],[64,32,0.147],[35,33,0.304],[36,33,0.907],[37,33,1.0],[38,33,0.935],[39,33,0.826],[40,33,1.0],[41,33,0.93],[42,33,0.995],[43,33,1.0],[44,33,0.994],[45,33,1.0],[46,33,1.0],[47,33,1.0],[48,33,0.521],[35,34,0.124],[36,34,0.92],[37,34,1.0],[38,34,0.948],[39,34,0.404],[40,34,0.722],[41,34,0.157],[42,34,0.545],[43,34,0.648],[44,34,0.733],[45,34,0.439],[46,34,0.626],[47,34,0.497],[35,35,0.057],[36,35,0.906],[37,35,1.0],[38,35,1.0],[39,35,0.459]]},{"file":"lotus-center.png","grid":[10.703,13.552,5.863,14.338,16.099,10.118,8.472,11.722,9.131],"teal":4.782322474888393,"ny":39,"points":[[23,1,0.077],[24,1,0.455],[25,1,0.615],[26,1,0.709],[27,1,0.172],[23,2,0.298],[24,2,1.0],[25,2,1.0],[26,2,1.0],[27,2,0.857],[28,2,0.148],[10,3,0.218],[11,3,0.852],[12,3,0.606],[23,3,0.57],[24,3,1.0],[25,3,1.0],[26,3,1.0],[27,3,0.951],[28,3,0.196],[7,4,0.688],[8,4,0.807],[9,4,0.722],[10,4,0.799],[11,4,0.277],[12,4,0.57],[23,4,0.243],[24,4,0.606],[25,4,0.353],[26,4,0.392],[27,4,0.218],[7,5,0.606],[8,5,0.688],[9,5,0.926],[10,5,0.657],[48,6,0.188],[49,6,0.544],[50,6,0.361],[61,6,0.277],[50,7,0.105],[61,7,0.074],[11,8,0.469],[12,8,0.606],[1,9,0.133],[2,9,0.449],[3,9,0.369],[11,9,0.348],[12,9,0.243],[53,9,0.243],[0,10,0.809],[1,10,0.976],[2,10,0.933],[3,10,0.353],[11,10,0.128],[16,10,0.335],[17,10,0.616],[18,10,0.344],[29,10,0.188],[30,10,0.109],[53,10,0.449],[0,11,0.457],[1,11,0.51],[2,11,0.154],[4,11,0.317],[5,11,0.105],[16,11,0.923],[17,11,1.0],[18,11,0.923],[29,11,0.154],[30,11,0.218],[53,11,0.499],[54,11,0.231],[57,11,0.784],[58,11,0.843],[59,11,0.109],[3,12,0.172],[4,12,0.951],[5,12,0.457],[15,12,0.277],[16,12,0.945],[17,12,1.0],[18,12,0.839],[54,12,0.51],[57,12,0.836],[58,12,0.976],[59,12,0.298],[3,13,0.172],[4,13,0.442],[9,13,0.218],[10,13,0.277],[15,13,0.455],[16,13,0.828],[17,13,0.994],[18,13,0.468],[54,13,0.255],[55,13,0.504],[57,13,0.188],[58,13,0.377],[9,14,0.615],[16,14,0.077],[17,14,0.607],[55,14,0.266],[58,14,0.133],[1,15,0.469],[49,15,0.234],[50,15,0.074],[55,15,0.469],[1,16,0.596],[49,16,0.904],[50,16,0.634],[54,16,0.154],[55,16,0.442],[59,16,0.533],[60,16,0.421],[1,17,0.449],[11,17,0.222],[12,17,0.639],[13,17,0.56],[14,17,0.414],[15,17,0.468],[34,17,0.196],[49,17,0.615],[50,17,0.392],[54,17,0.109],[55,17,0.4],[58,17,0.392],[59,17,1.0],[60,17,0.979],[61,17,0.377],[9,18,0.709],[10,18,0.188],[11,18,0.917],[12,18,1.0],[13,18,0.997],[14,18,0.887],[15,18,0.951],[34,18,0.514],[35,18,0.493],[55,18,0.172],[59,18,0.877],[60,18,1.0],[61,18,0.499],[3,19,0.317],[8,19,0.243],[9,19,0.942],[10,19,0.625],[11,19,1.0],[12,19,1.0],[13,19,1.0],[14,19,1.0],[15,19,0.884],[34,19,0.182],[35,19,0.606],[36,19,0.335],[37,19,0.133],[59,19,0.335],[60,19,0.596],[3,20,0.154],[4,20,0.133],[9,20,0.133],[10,20,0.188],[11,20,0.88],[12,20,1.0],[13,20,1.0],[14,20,0.734],[34,20,0.21],[35,20,0.48],[36,20,0.828],[37,20,0.653],[3,21,0.109],[4,21,0.407],[11,21,0.074],[12,21,0.428],[13,21,0.581],[14,21,0.133],[25,21,0.077],[34,21,0.182],[35,21,0.188],[36,21,0.62],[37,21,0.344],[3,22,0.544],[4,22,0.994],[5,22,0.883],[6,22,0.86],[25,22,0.077],[34,22,0.555],[35,22,0.836],[36,22,0.4],[37,22,0.188],[38,22,0.172],[61,22,0.407],[62,22,0.246],[63,22,0.942],[64,22,0.814],[3,23,0.392],[4,23,1.0],[5,23,0.875],[6,23,0.848],[25,23,0.182],[28,23,0.202],[29,23,0.842],[30,23,0.371],[34,23,0.457],[35,23,0.671],[36,23,0.625],[37,23,0.802],[38,23,0.914],[39,23,0.175],[47,23,0.413],[54,23,0.074],[61,23,0.196],[62,23,0.505],[63,23,0.54],[64,23,0.519],[4,24,0.62],[5,24,0.445],[6,24,0.077],[25,24,0.825],[26,24,0.684],[27,24,0.204],[28,24,0.234],[29,24,0.807],[30,24,0.468],[36,24,0.109],[37,24,0.133],[38,24,0.243],[46,24,0.679],[47,24,0.746],[53,24,0.109],[54,24,0.266],[62,24,0.385],[25,25,0.361],[26,25,0.945],[27,25,0.973],[28,25,0.815],[29,25,0.522],[46,25,0.897],[47,25,0.414],[54,25,0.266],[18,26,0.73],[19,26,0.857],[26,26,0.188],[27,26,0.601],[28,26,0.802],[29,26,0.904],[30,26,0.449],[45,26,0.475],[46,26,0.671],[18,27,0.428],[19,27,0.538],[45,27,0.128],[42,28,0.077],[43,28,0.527],[44,28,0.255],[63,28,0.154],[65,28,0.172],[66,28,0.172],[41,29,0.308],[42,29,0.474],[43,29,0.109],[50,29,0.077],[65,29,0.204],[66,29,0.734],[14,30,0.133],[15,30,0.713],[16,30,0.549],[41,30,0.204],[60,30,0.243],[61,30,0.243],[66,30,0.836],[67,30,0.428],[14,31,0.074],[15,31,0.842],[16,31,1.0],[17,31,0.848],[18,31,0.21],[48,31,0.182],[49,31,0.105],[60,31,0.535],[61,31,0.616],[62,31,0.124],[66,31,0.781],[67,31,0.234],[16,32,0.939],[17,32,0.989],[18,32,0.298],[38,32,0.109],[39,32,0.419],[40,32,0.462],[41,32,0.428],[42,32,0.077],[44,32,0.298],[45,32,0.514],[46,32,0.56],[47,32,0.555],[48,32,0.4],[58,32,0.109],[60,32,0.662],[61,32,0.077],[66,32,0.077],[15,33,0.522],[16,33,0.671],[17,33,0.593],[43,33,0.527],[44,33,0.533],[46,33,0.218],[47,33,0.784],[48,33,0.63],[57,33,0.154],[58,33,0.361],[60,33,0.684],[62,33,0.196],[63,33,0.697],[64,33,0.929],[65,33,0.344],[14,34,0.154],[15,34,0.951],[16,34,0.936],[17,34,0.914],[18,34,0.353],[23,34,0.154],[42,34,0.51],[43,34,1.0],[44,34,0.994],[45,34,0.348],[46,34,0.499],[47,34,1.0],[48,34,0.951],[57,34,0.653],[58,34,0.308],[60,34,0.601],[61,34,0.421],[62,34,0.868],[63,34,0.951],[64,34,0.51],[15,35,0.392],[16,35,0.788],[17,35,1.0],[18,35,0.758],[23,35,0.853],[24,35,0.648],[42,35,0.231],[43,35,0.92],[44,35,0.942],[45,35,0.296],[46,35,0.344],[47,35,0.982],[48,35,0.799],[55,35,0.326],[56,35,0.519],[57,35,0.468],[60,35,0.133],[61,35,0.781],[62,35,0.852],[63,35,0.172],[16,36,0.204],[17,36,0.92],[18,36,1.0],[19,36,0.455],[23,36,0.353],[24,36,0.154],[47,36,0.298],[48,36,0.109],[17,37,0.257],[18,37,0.487]]},{"file":"studio/lotus-vertical.png","grid":[10.677,13.454,11.154,16.474,9.602,11.456,8.481,9.653,9.048],"teal":4.004560198102679,"ny":39,"points":[[24,8,0.773],[25,8,0.487],[23,9,0.077],[24,9,0.945],[25,9,0.435],[23,10,0.653],[24,10,0.818],[25,10,0.077],[15,11,0.109],[16,11,0.799],[17,11,0.855],[18,11,0.75],[19,11,0.761],[20,11,0.625],[21,11,0.828],[22,11,0.503],[23,11,0.335],[24,11,0.109],[40,11,0.077],[15,12,0.317],[16,12,0.97],[17,12,1.0],[18,12,1.0],[19,12,1.0],[20,12,0.832],[21,12,1.0],[22,12,0.923],[23,12,0.421],[15,13,0.442],[16,13,0.788],[17,13,0.868],[18,13,0.843],[19,13,0.803],[20,13,0.586],[21,13,0.522],[22,13,0.074],[6,14,0.392],[4,15,0.267],[5,15,0.728],[6,15,0.784],[20,15,0.128],[21,15,0.234],[22,15,0.071],[26,15,0.074],[27,15,0.246],[28,15,0.101],[3,16,0.255],[4,16,0.172],[5,16,0.128],[6,16,0.133],[18,16,0.154],[19,16,0.48],[20,16,0.576],[21,16,0.4],[27,16,0.133],[28,16,0.277],[3,17,0.326],[4,17,0.516],[5,17,0.287],[11,17,0.074],[12,17,0.565],[13,17,0.648],[14,17,0.615],[15,17,0.414],[17,17,0.196],[18,17,0.63],[19,17,0.188],[22,17,0.234],[28,17,0.222],[29,17,0.109],[2,18,0.769],[3,18,0.951],[4,18,0.988],[5,18,0.893],[11,18,0.745],[12,18,1.0],[13,18,1.0],[14,18,0.997],[15,18,0.982],[16,18,0.255],[17,18,0.128],[19,18,0.109],[20,18,0.077],[21,18,0.765],[22,18,0.457],[23,18,0.298],[24,18,0.133],[28,18,0.166],[58,18,0.172],[59,18,0.077],[1,19,0.657],[2,19,1.0],[3,19,0.734],[4,19,0.288],[5,19,0.569],[10,19,0.421],[11,19,1.0],[12,19,1.0],[13,19,1.0],[14,19,1.0],[15,19,0.777],[19,19,0.231],[20,19,0.62],[21,19,0.799],[22,19,0.584],[23,19,0.773],[40,19,0.298],[41,19,0.57],[42,19,0.549],[43,19,0.188],[58,19,0.109],[1,20,0.863],[2,20,0.9],[3,20,0.277],[4,20,0.133],[5,20,0.323],[6,20,0.109],[10,20,0.133],[11,20,0.893],[12,20,1.0],[13,20,0.994],[14,20,0.662],[18,20,0.154],[19,20,0.353],[20,20,0.705],[21,20,0.487],[22,20,0.88],[23,20,0.243],[29,20,0.077],[39,20,0.182],[40,20,0.88],[41,20,0.991],[42,20,1.0],[43,20,0.697],[1,21,0.154],[2,21,0.077],[3,21,0.133],[4,21,0.662],[5,21,0.835],[6,21,0.586],[11,21,0.182],[12,21,0.527],[13,21,0.4],[18,21,0.109],[19,21,0.565],[21,21,0.172],[22,21,0.497],[28,21,0.277],[40,21,0.657],[41,21,0.86],[42,21,0.839],[43,21,0.917],[0,22,0.378],[1,22,0.172],[3,22,0.392],[4,22,0.967],[5,22,0.941],[6,22,0.565],[18,22,0.077],[19,22,0.948],[20,22,0.414],[23,22,0.392],[26,22,0.335],[27,22,0.788],[28,22,0.306],[39,22,0.419],[40,22,0.961],[41,22,0.982],[42,22,0.926],[43,22,1.0],[44,22,0.077],[59,22,0.077],[0,23,0.258],[1,23,0.363],[3,23,0.432],[4,23,0.975],[5,23,0.83],[6,23,0.34],[19,23,0.77],[20,23,0.896],[21,23,0.745],[22,23,0.434],[23,23,0.593],[24,23,0.331],[25,23,0.659],[26,23,0.902],[27,23,0.598],[39,23,0.782],[40,23,1.0],[41,23,1.0],[42,23,1.0],[43,23,0.989],[1,24,0.442],[4,24,0.48],[5,24,0.306],[20,24,0.361],[21,24,0.692],[22,24,0.625],[23,24,0.644],[24,24,0.361],[25,24,0.407],[26,24,0.204],[39,24,0.385],[40,24,0.88],[41,24,1.0],[42,24,1.0],[43,24,0.884],[1,25,0.133],[2,25,0.154],[19,25,0.442],[41,25,0.455],[42,25,0.601],[43,25,0.288],[2,26,0.172],[3,26,0.109],[18,26,0.277],[19,26,0.821],[40,26,0.172],[41,26,0.344],[42,26,0.344],[43,26,0.133],[18,27,0.133],[19,27,0.853],[40,27,0.634],[41,27,0.863],[42,27,0.788],[43,27,0.742],[44,27,0.204],[19,28,0.853],[39,28,0.148],[40,28,0.897],[41,28,0.955],[42,28,0.792],[43,28,0.639],[44,28,0.308],[16,29,0.204],[17,29,0.451],[18,29,0.527],[19,29,0.077],[39,29,0.257],[40,29,0.821],[41,29,0.945],[42,29,0.877],[43,29,0.586],[44,29,0.298],[11,30,0.074],[14,30,0.266],[15,30,0.961],[16,30,1.0],[17,30,1.0],[18,30,0.942],[40,30,0.726],[41,30,0.894],[42,30,0.648],[43,30,0.639],[44,30,0.255],[15,31,0.877],[16,31,1.0],[17,31,1.0],[18,31,0.774],[41,31,0.196],[42,31,0.314],[43,31,0.378],[44,31,0.074],[5,32,0.074],[15,32,0.188],[16,32,0.973],[17,32,0.972],[18,32,0.288],[16,33,0.625],[17,33,0.469]]},{"file":"studio/lotus-horizontal.png","grid":[11.468,8.156,11.724,14.694,6.847,12.6,14.509,8.904,11.099],"teal":1.89056396484375,"ny":39,"points":[[3,8,0.077],[25,14,0.204],[39,14,0.105],[23,15,0.463],[24,15,0.914],[25,15,0.861],[23,16,0.62],[24,16,1.0],[25,16,0.991],[26,16,0.326],[23,17,0.266],[24,17,1.0],[25,17,1.0],[26,17,0.701],[23,18,0.353],[24,18,0.997],[25,18,1.0],[26,18,0.991],[27,18,0.421],[23,19,0.516],[24,19,1.0],[25,19,1.0],[26,19,1.0],[27,19,0.904],[28,19,0.166],[38,19,0.277],[39,19,0.48],[40,19,0.326],[41,19,0.353],[42,19,0.133],[23,20,0.51],[24,20,1.0],[25,20,1.0],[26,20,1.0],[27,20,1.0],[28,20,0.687],[38,20,0.421],[39,20,0.711],[40,20,0.504],[41,20,0.792],[42,20,0.586],[43,20,0.231],[4,21,0.133],[5,21,0.148],[23,21,0.48],[24,21,1.0],[25,21,1.0],[26,21,1.0],[27,21,1.0],[28,21,0.745],[38,21,0.56],[39,21,0.633],[40,21,0.709],[41,21,0.897],[42,21,0.788],[43,21,0.499],[3,22,0.266],[4,22,0.988],[5,22,0.966],[6,22,0.709],[23,22,0.385],[24,22,0.997],[25,22,1.0],[26,22,0.997],[27,22,0.726],[28,22,0.105],[38,22,0.335],[39,22,0.475],[40,22,0.857],[41,22,0.967],[42,22,0.887],[43,22,0.392],[3,23,0.419],[4,23,1.0],[5,23,1.0],[6,23,0.707],[23,23,0.128],[24,23,0.871],[25,23,1.0],[26,23,0.812],[38,23,0.105],[39,23,0.539],[40,23,0.842],[41,23,0.815],[42,23,0.871],[43,23,0.514],[4,24,0.57],[5,24,0.392],[24,24,0.255],[25,24,0.487],[39,24,0.182],[40,24,0.421],[41,24,0.784],[42,24,0.929],[43,24,0.709],[41,25,0.493],[42,25,0.81],[43,25,0.385],[42,26,0.133],[43,26,0.077]]}];
  const lotusCells = ['top left','top center','top right','middle left','center','middle right','bottom left','bottom center','bottom right'];
  // Shares are stored to a thousandth of a percentage point. Round only after subtraction.
  const lotusShare = value => (Math.round(Math.round(value*1000)/10)/100).toFixed(2)+'%';
  function lotusScore(image,cell) {
    const value = lotusRecords[image].grid[cell];
    if (!image) return [lotusShare(value), 'Baseline'];
    const delta = Math.round(value*1000) - Math.round(lotusRecords[0].grid[cell]*1000);
    const sign = delta > 0 ? '+' : delta < 0 ? '−' : '';
    return [lotusShare(value), sign+(Math.round(Math.abs(delta)/10)/100).toFixed(2)+' pp'];
  }
  function connectLotus(article,listen) {
    const panel=article.querySelector('.am-inspect');
    if (!panel) return;
    const buttons=Array.from(panel.querySelectorAll('button[data-pigment]'));
    const captions=Array.from(panel.querySelectorAll('div[id^="am-look-"]:not(#am-look-plates)'));
    const plates=Array.from(panel.querySelectorAll('.am-look'));
    const comparison=panel.querySelector('[data-am-comparison]');
    function compare(cell) {
      const changes=[];
      plates.forEach((plate,i)=>{
        const input=plate.querySelector('.am-map-grid input[value="'+cell+'"]');
        input.checked=true;
        plate.querySelector('.am-map-middle')?.classList.remove('am-map-middle');
        input.parentNode.classList.add('am-map-middle');
        const [share,change]=lotusScore(i,cell);
        plate.querySelector('.am-look-center b').textContent=share;
        plate.querySelector('.am-look-center span').textContent=change;
        if (i) changes.push(change);
      });
      comparison.textContent='For the '+lotusCells[cell]+' cell, the changes in Drafts 01, 02 and 03 are '+changes[0]+', '+changes[1]+' and '+changes[2]+'.';
    }
    listen(panel,'change',event=>{
      if (event.target.matches('.am-map-grid input')) compare(Number(event.target.value));
    });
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
      for (const plate of plates) plate.querySelector('.am-image').inert=mode==='center';
      for(const block of captions) block.hidden=(block.id!=='am-look-'+mode);
    }
    for (const b of buttons) listen(b,'click',()=>reveal(b.dataset.pigment));
  }

  function body({e,external}) {
    const p = PROJECTS.authorship;
    const labStandard = 'https://www.cie.co.at/publications/colorimetry-part-4-cie-1976-lab-colour-space-1';
    const kilnPairs = [
      ["studio/painted-01.webp", "studio/fired-01.webp"],
      ["studio/painted-02.webp", "studio/fired-02.webp"],
      ["studio/painted-03.webp", "studio/fired-03.webp"],
      ["studio/painted-04.webp", "studio/fired-04.webp"],
      ["painted-05.webp", "fired-05.webp"],
      ["studio/painted-06.webp", "studio/fired-06.webp"],
      lotusTile,
      ["studio/painted-08.webp", "studio/fired-08.webp"]
    ];
    const tileNames = ['Vases and Vessels', 'Apricot', 'Mondrian’s Garden', 'Koi', 'Study for a Floral Diptych', 'Cliff Face', 'Withered Lotus', 'Two Cranes'];
    const images = (layout,rows) => `<div class="am-plates ${layout}">${rows.map(row=>plate(e,row)).join('')}</div>`;
    const chapter = (number,content) => {
      const [id,,title] = chapters[number-1];
      return `<section class="story-section case-chapter nm-chapter am-chapter" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title"><span aria-hidden="true">${String(number).padStart(2,'0')}</span>${title}</h2>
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
                'M10 52Q15 8 66 20Q156 32 337 12Q395 8 388 67Q395 279 370 282Q296 274 153 288Q18 300 12 250Z',
                'M13 33Q22 8 137 13T369 20Q394 23 386 83Q380 171 392 253Q394 288 333 283Q205 276 91 289Q11 293 12 253Q21 138 13 33Z'
              ][i]}"/>
              <path class="am-scribble" d="${[
                'M23 105Q27 9 7 21Q113 9 233 18T376 9L383 141M391 222Q408 281 361 276Q247 270 115 288L40 286Q9 286 11 232',
                'M5 174Q12 104 10 18Q65 1 263 16Q385 32 389 3Q375 87 393 227M369 267Q348 283 268 282L90 275Q-6 275 18 209',
                'M16 75Q-1 7 68 10L208 22M259 23Q379 20 372 4Q390 30 380 151L385 269Q334 302 98 275Q2 269 14 293L10 164',
                'M10 192Q20 121 8 29Q24 2 125 14T338 17M371 12Q393 14 386 86Q381 163 395 270Q367 294 308 280T82 287Q8 299 12 226'
              ][i]}"/>
            </svg>`;
    const thinkers = [
      ['matisse','Henri Matisse','Notes of a Painter','La Grande Revue',1908,'Expression through composition',
        'For Matisse, expression depends on the <strong>position, proportion and spacing</strong> of forms across a surface.',
        'Placement, scale and spacing','Which relationships of placement, scale and spacing still organize the composition when the subject changes?'],
      ['boden','Margaret A. Boden','Creativity and Artificial Intelligence','Artificial Intelligence, 103',1998,'Exploration and transformation',
        'Boden distinguishes <strong>exploring a set of possibilities</strong> from altering the constraints that define it.',
        'A change of constraints','Does the proposal explore a possibility within my constraints, or does it change the constraints themselves?'],
      ['suchman','Lucy A. Suchman','Plans and Situated Actions','Cambridge University Press',1987,'Situated action',
        'Suchman describes plans as resources for action. People <strong>revise their intentions</strong> as a situation unfolds.',
        'Intention and outcome','Where does my reading of the result differ from my request, and how does that affect what I do next?']
    ];
    const research = chapter(1,`
      <div class="am-reading-line am-premise">
        <p>When developing a series of paintings, I use generative AI to explore new compositions by rearranging forms, colors and spatial relationships in my existing work.</p>
        <p>I found that my intentions guided what the model generated, while unexpected results could change the direction of my work. <span class="am-research-question">This exchange led me to ask, <strong>how does an artist exercise authorship when collaborating with AI?</strong></span></p>
      </div>
      <section class="am-space am-foundation" aria-labelledby="am-theory-title">
        <div class="am-precedent">
        <h3 id="am-theory-title">Drawing with a machine</h3>
        <p>In Nono Martínez Alonso’s <cite>Suggestive Drawing</cite> (2017), drawing bots respond to a person’s marks. Marc Dunand’s <cite>Collaborative Drawing Machine</cite> (2025) turns a drawn line into a landscape. I wanted to follow the exchange <strong>one turn further</strong>, to see how the machine’s response would change the artist’s next decision.</p>
      </div>

      </section>
      <div class="am-hmw am-paper-phrase">
        <h3>How Might We</h3>
        <p>How might we make <em>artistic authorship visible</em> by tracing what AI proposes, how artists respond and <em>what their decisions change in the work</em>?</p>
      </div>`);

    // Adjacent comparisons share a viewing area. Keep their captions, figures
    // and controls together in the DOM so the work remains usable by keyboard.
    const gallery=(id,name,labels,views,current=0)=>`
      <div class="am-studies am-studies-${id}" id="am-${id}-examples" data-am-chain>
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
      guide32:['study50/layout.png','Vertical','','Overlapping planes with heavy uprights and hatching at lower right.','R32'],
      guide34:['studio/stones-layout-34.png','Horizontal','','Tapered uprights and fine crossed lines over a broad gray ground.','R34'],
      source:['studio/stones-original.jpg','My painting','','Translucent blues and pinks crossed by dark lines in the original painting.'],
      R32:['studio/stones-a.png','Kept','kept','Fine diagonals cross a sloping ochre band between planes of blue and violet.'],
      R34:['studio/stones-b.png','Rejected','declined','Scattered black strokes cross a hazy blue and violet ground.'],
      R39:['studio/stones-test.png','Unrated','open','A test revision with broader planes and a dark diagonal across the lower half.']
    };
    const benchSteps=[
      ['Guides','lines and color',['flat','guide32','guide34'],
        'One color study guides both drafts. In R32, Gemini rearranges the stones. In R34, the same planes become greenhouse panes. Compare how each sketch uses <strong>lines that cross planes of color</strong>.'],
      ['Compare','keep the rhythm',['source','R32','R34'],
        'In R32, diagonals <strong>connect the color planes</strong>. In R34, the marks fragment the composition and the ground loses definition.'],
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
          <p class="am-ledger">Saved drafts with the same color study and seed</p>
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
      ['study','authorship-translate','Flat study','Check lines and colors',`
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
      ['render','authorship-models','ComfyUI render','Set the level of guidance',`
        <path fill="#e6e0ee" d="M29 6L138 17L125 84L22 95Z"/>
        <g transform="translate(9 -4) rotate(5 70 53)">${paper}${outline}</g>
        <g transform="translate(-4 7) rotate(-4 70 53)">${paper}
        <path fill="#c6dfd4" d="M16 20L120 16L122 81L19 86Z"/>
        <path fill="#c47791" d="M16 49Q43 69 89 32L121 53L122 75L79 83L18 74Z"/>
        <path fill="#f2ca74" d="M25 84Q41 68 117 34Q99 57 98 82Z"/>${outline}
        <path stroke="#fdfbf0" stroke-width="2" d="M18 73Q68 65 88 37Q106 21 119 26M80 57L103 61M77 62L100 66"/>
        </g>`],
      ['review','authorship-workbench','My review','Keep, revise or reject',`
        <g transform="rotate(-4 65 53)">${paper}
        <path fill="#b8dcd0" d="M20 21L64 16L65 80L20 81Z"/>
        <path fill="#e8b1c1" d="M74 21L116 22L119 82L73 82Z"/>
        <path fill="#518680" d="M19 57L63 31L61 69L19 79M74 46L114 32L119 63L74 80"/>
        <path fill="#f7d47c" d="M19 76Q48 52 65 57L61 66L20 80M77 75Q93 54 118 44L117 60L83 77"/>
        <path stroke="#764460" d="M19 56L61 29M74 49L115 32M76 61Q87 40 116 30M77 70Q96 50 112 49"/>
        </g>
        <g stroke="#9d4539" stroke-width="1.7"><path d="M108 26C75 31 62 75 96 81C125 86 146 32 110 27C100 23 89 28 83 36"/>
        <path fill="#fcf2de" d="M79 81L85 70L125 16L131 20L91 76Z"/><path fill="#ab4938" d="M86 71L125 16L132 21L91 76M80 80L83 75L85 78Z"/></g>`],
      ['fire','authorship-clay','Beyond the workbench','My ceramic practice',`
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
    // The ring was rejected before the two selected studies. Keep that order
    // here, even though the general diagram branches before rendering.
    const lotusSteps = [
      ['source',lotusRecords[0].file,'My painting','Broken white contours link teal patches across the gray brushwork.'],
      ['study','studio/lotus-flat.jpg','Flat study','The same contours cross flat areas of green and charcoal.'],
      ['render',lotusRecords[1].file,'ComfyUI render','A dark ring draws attention to the center of the composition.'],
      ['vertical',lotusRecords[2].file,'Vertical','Thin stems connect groups of leaves across an open center.'],
      ['horizontal',lotusRecords[3].file,'Horizontal','The gaps between green shapes suggest water between islands.'],
      ['paint',lotusTile[0],'Underglaze','Red-brown lines curve around pale shapes on the blue clay surface.'],
      ['fire',lotusTile[1],'Fired clay','Yellow marks stand out against the darker glazed surface.']
    ];
    const lotusStep = ([key,file,title,alt]) => {
      const label = 'Withered Lotus, '+title.toLowerCase();
      return `<button type="button" class="am-bud am-bud-${key} am-image" data-am-image data-am-label="${e(label)}" aria-label="Enlarge ${e(label)}" aria-haspopup="dialog">
        <span class="am-lotus-art">${picture(e,file,alt)}</span>
        <strong>${title}</strong>
      </button>`;
    };
    const lotusWorkflow = `<div class="am-tree am-lotus-tree" role="group" aria-label="Withered Lotus in the workbench and in my ceramic practice">
      <svg class="am-bough am-wide" aria-hidden="true" viewBox="0 0 1200 420" preserveAspectRatio="none">
        <path d="M145 159 Q196 146 258 160 M351 162 Q400 155 443 163 M556 162 C615 161 563 60 643 59 M556 163 C623 161 564 256 638 257 M758 59 C835 60 783 161 867 160 M759 259 C833 267 789 161 866 160 M946 159 Q993 151 1051 160"/>
        <path class="am-branch-color" d="M566 158 C615 135 572 63 640 64 M759 254 C825 264 789 167 863 165"/>
      </svg>
      <svg class="am-bough am-narrow" aria-hidden="true" viewBox="0 0 360 700" preserveAspectRatio="none">
        <path d="M100 62 Q179 55 266 61 M275 158 C272 181 181 170 181 211 M179 336 C180 365 84 345 84 390 M179 336 C180 365 275 345 275 390 M85 517 Q88 533 180 534 T275 517 M180 534 Q85 535 85 579 M129 584 Q187 573 231 584"/>
      </svg>
      ${lotusSteps.slice(0,-2).map(lotusStep).join('')}
      <div class="am-lotus-clay" role="group" aria-labelledby="am-lotus-beyond">
        <span id="am-lotus-beyond">Beyond the workbench</span>
        ${lotusSteps.slice(-2).map(lotusStep).join('')}
      </div>
    </div>`;
    const workflow = chapter(2,`
      <section class="am-hci" aria-labelledby="am-hci-title">
        <h3 id="am-hci-title">Principles from human–computer interaction</h3>
        <p>Four research principles guided how I designed tools for artists to <strong>revise AI proposals and trace the decisions behind each draft.</strong></p>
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
            <p class="am-principle"><strong>Process archive</strong></p>
            <p>I designed the workbench to record each color study, composition and revision alongside the artist’s decisions, so they can <strong>trace how an idea developed across versions</strong>.</p>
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
            <p class="am-principle"><strong>Reusable notes</strong></p>
            <p>I linked notes to each draft so I could <strong>spot recurring choices</strong> and decide which ones to reuse in the next prompt.</p>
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
            <p class="am-principle"><strong>Editable contours</strong></p>
            <p>I built a contour editor to revise the <strong>shapes and positions</strong> Gemini proposed. My drawing guides the next render.</p>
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
            <p class="am-principle"><strong>Decision records</strong></p>
            <p>I paired each proposal with the artist’s <strong>decision and reasons</strong> on a form to compare priorities across the four sessions.</p>
          </article>
        </div>
      </section>
      <div class="am-reading-line am-space">
        <h3>The co‑creation workflow</h3>
        <p>Artists upload a painting and use a <strong>Gemini skill I designed</strong> to make a flat color study and explore alternative compositions. For each proposal they can edit the prompt and sketch, then set how closely the render in ComfyUI follows the colors of the study and the contours of the sketch.</p>
        <p>Artists can compare drafts side by side, revise a selected area and save the reasons for each decision. Drawing on <em>Parallel Paths</em> (Terry et al., 2004), I kept earlier versions available so artists can <strong>try a new direction without losing work they want to revisit</strong>.</p>
        <p>After review, artists can take a draft into their own medium. I chose to reinterpret one composition in clay.</p>
        <div class="am-sources-inline am-skill-link">${protocol}<span>Painting protocol, line and color tests, and composition brief</span></div>
      </div>
      <div class="am-workflow-switch" role="group" aria-label="Workflow view">
        <button type="button" aria-controls="am-workflow-illustrated" aria-pressed="true"><span>Illustrated workflow</span></button>
        <button type="button" aria-controls="am-workflow-lotus" aria-pressed="false"><span>Workflow in practice</span></button>
      </div>
      <div class="am-workflow-views">
      <div id="am-workflow-illustrated">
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
      <p class="am-tree-caption">The return path lets me revise a proposal, keep an earlier version or begin again from the flat study.</p>
      </div>
      <div id="am-workflow-lotus" inert aria-hidden="true">
        ${lotusWorkflow}
        <p class="am-tree-caption">For <em>Withered Lotus</em>, I explored different compositions in the workbench, then chose one to develop in my ceramic practice.</p>
      </div>
      </div>`);

    const crops = [
      ['Original painting on paper','Upper left, a long arc connects the two darker heads. Lower left, a few short marks suggest the smaller bird.',0,0,1],
      ['At the eye','Crossed strokes gather around the eye. The blue-green field beside it stays open.',31,24,3.85],
      ['Along the neck','The long curve breaks. Shorter strokes pick it up and leave the color underneath visible.',19,42,3.85]
    ];
    const tests = [
      ['studio/stones-original.jpg','Original painting','Fine diagonals cross layers of paint, linking blue, pink and violet.'],
      ['process/stones-first.jpg','Simplify brushwork','Merging similar tones makes the main shapes and gaps easier to see.'],
      ['process/stones-retest.jpg','Preserve linework','The study restores the angle and spacing of hatching across color fields.'],
      ['sequence/stones-final.jpg','Preserve transparency','Shifts in tone at each overlap let the underlying colors show through.']
    ];
    const reading = chapter(4,`
      <div class="am-reading-line" id="authorship-translate" role="group" aria-labelledby="am-translation-method">
        <h3 id="am-translation-method">Defining a visual language</h3>
        <p>The workbench turns a painting into a flat color study so artists can compare <strong>how shapes fit together, overlap and leave space between them</strong>. Drawing on my studio practice, I prompt Gemini to simplify brushwork and keep lines that define or link forms.</p>
        <p>Winnemöller et al. (2006) simplify low-contrast detail while preserving prominent edges. In <em>Cliff Face</em>, even faint lines connect shapes, so my prompts ask Gemini to trace lines across color fields. Inspired by <em>Composer</em> (Huang et al., 2023), I separated the color study from the sketch so artists can compare color references while keeping the drawing fixed.</p>
        <p>Artists examine overlaps and compare <strong>${external(labStandard,'CIELAB')} color values</strong> to decide what to carry into a new composition.</p>
      </div>
      <div class="am-space am-trial" role="group" aria-labelledby="am-translation-title">
        <h4 class="am-example-title" id="am-translation-title"><em>Cliff Face</em>Preserving lines and layers</h4>
        <p class="am-trial-rule">Artists compare the original and the study to decide <strong>which lines and color relationships to carry forward.</strong></p>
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
        <h3>How Gemini reads a line</h3>
        <p>The workbench prompts Gemini to trace each stroke against the color around it. A stroke can <strong>outline a form, link adjacent shapes or stop where color completes the contour</strong>.</p>
      </div>
      <div class="am-space am-line-analysis">
        <h4 class="am-example-title"><em>Swan Lake</em>Hatching and negative space</h4>
        <p>In <em>Swan Lake</em>, I compared two small areas to decide where Gemini should preserve individual strokes and where the paper could complete a contour.</p>
        <div class="am-plates am-three am-swan-samples am-small-space">
          ${crops.map(([name,desc,x,y,zoom],i)=>`<figure class="case-figure am-figure">
            <button class="am-image" type="button" data-am-image data-am-label="Swan Lake, ${name}" aria-label="Enlarge Swan Lake, ${name.toLowerCase()}">
              <span class="am-detail" style="--detail-left:${-x*zoom}%;--detail-top:${-y*zoom}%;--detail-scale:${zoom*100}%">${picture(e,'process/swan-paper.jpg',desc)}${i?`<i class="am-window" aria-hidden="true" style="left:${(((i===1?484:374)-20)/1200*100-x)*zoom}%;top:${(((i===1?396:665)-20)/1191*100-y)*zoom}%;width:${40/1200*zoom*100}%;height:${40/1191*zoom*100}%"></i>`:'<i class="am-eye-frame"></i><i class="am-neck-frame"></i>'}</span>
            </button><figcaption>${name}</figcaption>
          </figure>`).join('')}
        </div>
        <div class="am-swan-proof">
          <div>
            <h4>Measuring dark coverage</h4>
            <p>The small squares mark the areas I sampled in the full photograph. Their pixel counts differ slightly, so I compared the <strong>percentage of pixels</strong> below the same CIELAB lightness cutoff (T).</p>
            <p class="am-coverage-equation">Dark coverage = <span><span>Pixels with L* &lt; T</span><span>All pixels in the sample</span></span> × 100%</p>
            <p>At a trial cutoff of 25, the eye sample contained <strong>7,679 dark pixels out of 16,770</strong> (45.8%). I shifted the cutoff by three units in each direction to see whether the difference persisted.</p>
          </div>
          <table class="am-coverage-table">
            <caption>Teal marks pixels below each cutoff.</caption>
            <thead><tr><th scope="col">Sample</th>${[22,25,28].map(t=>`<th scope="col">L* &lt; ${t}</th>`).join('')}</tr></thead>
            <tbody>${[['Eye',[7073,7679,8181],16770],['Neck',[525,837,1197],16641]].map(([region,counts,total],row)=>`
              <tr><th scope="row">${region}</th>${counts.map((count,col)=>`<td>
                <span aria-hidden="true" style="--col:${col};--row:${row}"></span>${(count*100/total).toFixed(1)}%
              </td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="am-example-copy">The eye had more dark coverage at every cutoff. A wash can also appear dark, so I checked the marks against the painting before asking Gemini to <strong>keep the hatching around the eye and let bare paper define the neck</strong>.</p>
      </div>
      <div class="am-space" id="am-value">
        <h4 class="am-example-title"><em>Color study</em>Value, intensity and overlap</h4>
        <p>The workbench compares CIELAB color values in corresponding areas of the original and the study to reveal shifts in <strong>lightness, chroma and hue</strong>. Move the controls to see how a boundary or an overlap changes.</p>
        ${colorBench()}
      </div>
      <div class="am-space am-proof" id="authorship-study-adjustments">
          <div class="am-columns am-cue">
            <h3>Review before generation</h3>
            <p>The workbench pairs each study with the original so artists can check color and form. Before choosing a reference, artists can <strong>adjust lightness across the study or by sampled color</strong>, or edit the instructions to generate a new study.</p>
          </div>
          <h4 class="am-example-title am-small-space"><em>Withered Lotus</em>Adjusting the midtones</h4>
          <p>In <em>Withered Lotus</em>, adjusting gray, teal and pale green restores lost midtones. The bars show the share of midtones (35 ≤ L* &lt; 75).</p>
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
          <p class="am-note">L* runs from 0 (black) to 100 (white). The comparison in Section 06 uses both studies to render the same composition.</p>
      </div>`);
    const studies = [
      ['Scale','From petals to a landscape','Horizontal',
        'I asked the model to keep the pink and blue-gray contrast as it broke the petals into arcs. The fragments suggested a change of scale. <strong>I proposed a landscape.</strong> I kept the repeated arcs where the pink foreground gives way to smaller, distant ridges.',[
        ['decisions/painting.jpg','Apricot','Pink and orange flowers on blue-gray.'],
        ['decisions/abstract.png','Petals become arcs','Curved fragments preserve the contrast.'],
        ['decisions/landscape.png','Arcs become ridges','A sweep of pink opens onto distant hills.']]],
      ['Density','Fewer stems, still curling','Vertical',
        'When I asked for fewer vines, the curls and leaves disappeared too. I specified which kinds of marks I wanted to keep. <strong>The curls returned beside the small grid.</strong> That revision changed the density and kept the character of the line.',[
        ['decisions/vines.jpg','Curls disappear','Long stems with few leaves.'],
        ['decisions/curls.png','Curls return','Small curling lines and leaves return along the right.']]],
      ['Line','A boundary or a stem','A horizontal proposal read as vertical',
        'I asked the lines to define the edges of the colored areas. The stems broke apart and the flowers moved. I liked the new spacing, but <strong>the lines still connected the flowers</strong>. The requested change of function never happened.',[
        ['decisions/fragments.png','A stem breaks','A blue branch splits into several shapes.'],
        ['decisions/intervals.png','The flowers move','Thin lines connect flowers to scattered petals.']]],
      ['Sequence','Developing a new subject','Horizontal, then vertical',
        'I let the rounded edges of fruit become folds. Once I accepted the change, <strong>the fold became my new starting point.</strong> I could develop how it turned and where the dark surface met the pink ground.',[
        [p.sections[0].images[0].src,'Fruit and Leaves','Rounded fruit and dark leaves on pink.'],
        [p.sections[0].images[1].src,'Fruit becomes folds','Dark folds against pink.'],
        [p.sections[0].images[2].src,'A larger curve','The folds gather around a dark curve.']]]
    ];
    // File, decision number (zero for inputs), requested operation, artist reading, description.
    const reviewed = [
      ['painting',0,null,null,'Dense clusters of flowers cover a green and pink ground.'],
      ['review-1',1,1,1,'A wide pink field opens between olive and deep wine.'],
      ['review-2',2,1,0,'Pink wraps around an olive island below a dark plane.'],
      ['review-3',0,null,null,'The same shapes reduced to flat patches of color.'],
      ['review-4',3,1,0,'The olive field separates into two lobes.'],
      ['review-5',4,1,0,'The curved pink passage narrows between olive and wine.'],
      ['review-6',5,1,1,'Loose clumps of olive and wine break across a pale field.'],
      ['review-7',6,0,0,'A larger opening separates the painted marks.'],
      ['review-8',7,1,1,'Translucent rectangular strokes cross dark planes and pink marks.'],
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
        "caption":"Overlapping stones","title":"Rearranging the planes","risk":"Edges between neighboring planes may disappear if their gray values are too close.","alt":"Nine overlapping planes with five dark bars and seven groups of hatching."},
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
        "caption":"Greenhouse panes","title":"Recasting the planes as glass","risk":"Dense hatching could merge into a dark mass and obscure the glass behind it.","alt":"Five overlapping panes with three dark hanging forms and ten paths for tendrils and hatching."}
    ];
    const promptPlate = ({number,bg,paths,text,parts,limits,title,risk,alt,caption})=>{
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
          <p class="am-note am-prompt-help">Select a phrase to highlight the shapes or lines it describes. Select it again to see the whole sketch.</p>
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
          <figcaption aria-live="polite" data-full="${e(caption)}">${e(caption)}</figcaption>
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
    const composition = chapter(5,`
      <div class="am-reading-line">
        <p>From one color study, the workbench proposes <strong>two ways to develop a composition</strong>. Each proposal pairs a written prompt with an editable sketch, so artists can change the subject in words or move a shape by hand.</p>
        <p>Goel (1995) calls refinement <strong>vertical</strong> and a shift to a new idea <strong>lateral</strong>. I call the latter <strong>horizontal</strong> and classify each draft by the role its forms play.</p>
      </div>
      <div class="am-dual am-motif-pair">
        <div class="am-direction-ink">
          <h3>Vertical exploration</h3>
          <p>The workbench varies the size, position and spacing of forms while preserving <strong>the subject and the role of each form</strong>.</p>
          <figure>
            <svg viewBox="0 0 444 127" fill="none" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
              ${motifOrigin}
              <path fill="#e6f0e8" d="M197 20Q263 0 429 11L435 108Q348 124 204 116Z"/>
              <path fill="#96b6bc" d="M212 22Q296 11 425 20L427 108L208 110Z"/>
              <path fill="#447572" d="M216 92Q243 88 258 103Q275 69 313 91L340 111L213 110M383 108Q391 69 428 57L427 107Z"/>
              ${petal(242,47,.77,-22)}${petal(304,66,1.1,13)}${petal(383,39,.64,-9)}
              <path d="M244 55Q244 78 213 108M302 65Q336 79 348 116M384 40Q367 70 386 103M253 87Q217 70 224 45Q249 56 253 87M372 81Q412 65 412 45Q386 49 372 81" stroke="#403a4b" stroke-width="1.25"/>
            </svg>
            <figcaption>Use this direction to compare how spacing shifts the focal point or changes the rhythm of a composition.</figcaption>
          </figure>
        </div>
        <div class="am-direction-ink">
          <h3>Horizontal exploration</h3>
          <p>The workbench gives <strong>a familiar form a new role</strong>. A line that outlined an object can divide a foreground from a background.</p>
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
            <figcaption>Use this direction to explore a new subject while carrying over a distinctive rhythm or color relationship.</figcaption>
          </figure>
        </div>
      </div>
      <p class="am-direction-test">In Review, artists can <strong>classify the result independently of the original proposal</strong>. The distinction depends on what the forms do in the new image.</p>
      <div class="am-space am-writing" id="authorship-proposals">
        <h3>From observation to proposal</h3>
        <p>I wrote the brief so <strong>Gemini proposes the arrangement</strong> and explains which relationship in the painting it carries forward. Artists can compare the proposals and add instructions to just one of them.</p>
        <div class="am-brief-excerpt">
          <blockquote>“Make the prompt a concrete short English visual instruction with its own spatial decision and the carried relation, ready without artist input.”</blockquote>
          <div class="am-sources-inline"><button type="button" class="am-text-link" data-am-open="skill" data-am-file="visual-reading.txt" aria-haspopup="dialog">Read the composition brief</button><span>From instruction 6</span></div>
        </div>
        <ol class="am-requests">
          <li><h4>Locate the evidence</h4><p>Gemini compares the same area in the painting and the flat study to identify a relationship between marks, colors or forms.</p></li>
          <li><h4>Propose alternatives</h4><p>Each prompt specifies what to move and which relationship to carry forward. Gemini also identifies what the change might cost.</p></li>
          <li><h4>Draw the proposal</h4><p>Artists can use the proposed sketch or ask Gemini to redraw it with their instructions. They can preview the new guide before replacing the sketch.</p></li>
        </ol>
      </div>
      <div class="am-space am-translation-brief" id="authorship-sketch">
        <h3>Shaping a composition with lines and forms</h3>
        <p>The drawing editor turns the proposed layout into <strong>movable shapes and lines</strong>. Artists can redraw a boundary or shift a group of forms, then use the edited sketch to guide the next render.</p>
        ${gallery('plans','Compare the two prompts',['Vertical exploration','Horizontal exploration'],proposalDrawings.map(promptPlate))}
        <p class="am-plan-check">I built the web editor in JavaScript to turn Gemini’s coordinates into editable paths. In the workbench, artists can <strong>drag control points</strong> to test a different contour with the same prompt and color study.</p>
      </div>
      <div class="am-edge-study">
        <div>
          <h4 class="am-example-title"><em>Cliff Face, R32</em>Tracing the sketch in the render</h4>
          <p>I kept the prompt, color study and seed fixed. Without line guidance, pale folds replaced the hatching. At a strength of 0.50, the diagonals reappeared.</p>
          <p>The maps show where edges in each render matched the sketch. Across the full image, the share of guide edges recovered rose from <strong>34.3% to 88.4%</strong>.</p>
        </div>
        <div>
          ${images('am-three',[
            ['study50/r32-guide-detail.png','Guide detail','Fine diagonals cross above a dark band in the lower right of the R32 sketch.'],
            ['study50/r32-edges-off.png','Guidance off','Most of the lower diagonals are rose, where the unguided render missed the hatching.'],
            ['study50/r32-edges-on.png','Guidance at 0.50','Nearly all the crossing lines in this detail are teal, indicating a match in the guided render.']
          ])}
          <div class="am-edge-key"><span>Matched guide edges</span><span>Missed guide edges</span></div>
        </div>
      </div>
    `);

    const codeBlock = (name,lines) => `<figure class="am-code">
      <figcaption>${e(name)}</figcaption>
      <pre><code>${e(lines)}</code></pre>
    </figure>`;
    const models = chapter(6,`
      <div class="am-reading-line">
        <p>Artists can adjust <strong>color and line guidance independently</strong>. The prompt describes the subject, the color study guides appearance and the sketch guides placement.</p>
        <p>In ComfyUI, I paired <strong>Stable Diffusion 1.5</strong> with two forms of guidance. <strong>IP-Adapter</strong> draws color from the study. Canny detects contours and hatching in the guide. <strong>ControlNet</strong> follows these edges. Artists can also use the reference image as the edge source.</p>
      </div>
      <div class="am-space am-tests" id="authorship-guidance">
        <h3>Adjusting line guidance</h3>
        <p>Adjust <strong>line guidance</strong> to control how closely a render follows the sketch. For each pair, I changed only the guidance strength, keeping the starting noise and other settings fixed.</p>
        <div class="am-guide-study">
        ${images('am-three am-guide-plates',[
          ['study50/layout.png','Composition guide','Dark uprights, a low horizontal stroke and small groups of crosshatching cut across rectangular planes.'],
          ['study50/unguided.png','Guidance off','Thin curves and blue and violet bands bend around a yellow shape.'],
          ['studio/stones-a.png','Guidance at 0.50','A dark vertical at left and a hatched diagonal at lower right reappear against more angular planes.']
        ])}
        <div class="am-guide-stats">
          <div>
            <h4>How I measured edge alignment</h4>
            <p>I used a Sobel filter to detect edges in each image. I allowed four pixels of drift so small shifts in the position of a line could still count as a match.</p>
            <p><strong>Recall (R)</strong> measures the share of guide edges recovered. Extra lines can raise this score, so I also measured <strong>precision (P)</strong>, the share of rendered edges near a guide edge. F1 combines both rates and falls when either is low.</p>
            <p class="am-edge-math" aria-label="F1 equals twice precision times recall divided by their sum">F1 = 2 × P × R / (P + R)</p>
          </div>
          <figure class="am-distribution am-guide-table">
            <figcaption>Edge alignment with the drawing (F1)</figcaption>
            <table>
              <thead><tr><th scope="col">Proposal</th><th scope="col">Without guide</th><th scope="col">With guide</th></tr></thead>
              <tbody>${[['Cliff Face R32',.26345,.71115],['Koi R33',.18932,.41963],['Cliff Face R34',.32485,.56331],['Koi R35',.11979,.54857]].map(([label,a,b])=>`<tr><th scope="row">${label}</th><td>${a.toFixed(3)}</td><td><strong>${b.toFixed(3)}</strong></td></tr>`).join('')}</tbody>
            </table>
            <p class="am-note">Guidance improved alignment in all four pairs, each tested with one seed. I kept R32 for the way the diagonals connected the pink and ochre planes.</p>
          </figure>
        </div>
      </div>
      </div>
      <div class="am-space am-desk-study" id="authorship-compare">
        <h3>Comparing the two proposals</h3>
        <p>Keep the reference colors and seed fixed to compare two layouts under the same conditions. Switch between the guides and the renders, then <strong>inspect the same area in both</strong>. A close match to the guide can still leave a shape hard to read.</p>
        ${desk}
      </div>
      <div class="am-space am-reference-test" id="authorship-references">
        <h3>Switching references</h3>
        <p>Keep the sketch, prompt, reference strength and seed fixed. Switching only the color study lets artists see <strong>which areas stand out or recede</strong> when the palette changes.</p>
          <div class="am-output-proof am-small-space">
            <div>
              <h4 class="am-example-title"><em>Withered Lotus</em>Balancing lightness and color rhythm</h4>
              <p>Adjusting the gray, teal and pale green brought the share of midtones in the study from 15.4% to 65.1%, close to the original painting’s 63.2%.</p>
              <p>In the resulting renders, however, <strong>teal coverage fell from 4.35% to 0.31%</strong>. I kept the first reference because the recurring teal carried my eye from leaf to leaf.</p>
              <p class="am-note">I counted teal at the center of each cell in a 512 × 512 grid. I used the same CIELAB hue range in both images (155° to below 230°, chroma ≥ 12).</p>
            </div>
            <div class="am-plates am-two am-teal-pair">${[
              ['process/lotus-before.png','Render from the flat study','4.35%','Pockets of teal recur among the narrow shapes.'],
              ['process/lotus-after.png','Render from the adjusted study','0.31%','A muted gray field takes the place of much of the teal.']
            ].map(([file,label,n,alt])=>`<figure class="case-figure am-figure">
              <button class="am-image" type="button" data-am-image data-am-label="Withered Lotus, ${label.toLowerCase()}" aria-label="Enlarge render, ${label.toLowerCase()}">${picture(e,file,alt)}</button>
              <figcaption><span>${label}</span><strong>${n} teal</strong></figcaption>
            </figure>`).join('')}</div>
          </div>
      </div>
      <div class="am-space am-lora" id="authorship-lora">
        <h3>Training and using a personal LoRA</h3>
        <p>Artists can <strong>switch between LoRA checkpoints, adjust the strength or turn LoRA off</strong> to compare how each setting affects lines and color. To see how my marks and colors carry over to new subjects, I trained a low-rank adapter (LoRA) on my paintings while keeping Stable Diffusion 1.5 fixed.</p>
        <dl class="am-training-sources">
          <div><dt><span>Gemini skill</span></dt><dd>My instructions guide how Gemini reads the painting and proposes a composition.</dd></div>
          <div><dt><span>IP-Adapter</span></dt><dd>A reference image supplies visual cues for the current draft.</dd></div>
          <div><dt><span>ControlNet</span></dt><dd>Edges from a drawing guide the placement of forms.</dd></div>
          <div><dt><span>Personal LoRA</span></dt><dd>I train a small set of additional parameters on my paintings and reuse them across compositions.</dd></div>
        </dl>
        <p>I varied <strong>the number of training steps</strong> and <strong>LoRA strength during generation</strong> in separate tests. I also compared drafts without seeing their settings.</p>
        ${gallery('adapter','LoRA experiments',['Initial trial','Training data','LoRA strength','Blind review'],[
      `<div class="am-columns am-cue">
          <div>
            <h4>Comparing training stages</h4>
            <p>In a separate trial, I trained a LoRA on seven captioned paintings. I added noise to each encoded image and trained the adapter to improve the model’s prediction of that noise. Each update to the adapter counts as one <strong>training step</strong>.</p>
            <p>With the prompt and seed fixed, I rendered the same still life every 40 steps to compare proportions and spacing.</p>
          </div>
          ${codeBlock('Attaching LoRA to the model in Python', "unet.add_adapter(LoraConfig(\n    r=args.rank,\n    lora_alpha=args.alpha,\n    init_lora_weights=\"gaussian\",\n    target_modules=[\n        \"to_q\", \"to_k\",\n        \"to_v\", \"to_out.0\"\n    ]\n))")}
        </div>
        ${images('am-four am-fruit-sequence am-small-space',[
          ['p3-lora-base','Without LoRA','The base model renders a still life without the adapter.'],
          ['p3-lora-40','After 40 steps','Fruit forms begin to change in the same still life.'],
          ['p3-lora-80','After 80 steps','Two yellow forms grow longer.'],
          ['p3-lora-120','After 120 steps','The two forms meet above the table edge.']
        ])}
        <p class="am-example-copy">By step 120, two yellow fruits had elongated until they touched. This comparison covers one prompt and one seed.</p>
        <p class="am-note">Each saved version of the adapter is a checkpoint. Comparing checkpoints shows how the same subject changes as training progresses.</p>`,
      `<div class="am-training-study">
          <h4>Full paintings and close-ups</h4>
          <p>Fine hatching can occupy a small part of a painting. Close-ups give these marks and overlapping washes more space in the training images. I used <strong>44 views of 17 paintings</strong> across five stages, updating the adapter’s weights at each of 1,300 steps.</p>
          <ol class="am-training-examples">
            ${[
              ['Whole paintings','White flowers break the seams of a dark grid.'],
              ['Hatching','Short strokes turn with the curve of a neck.'],
              ['Local color','Vermilion touches olive through a pink gap.'],
              ['Additional paintings','A ribbed red line threads through scattered shapes.'],
              ['Overlapping forms','A dark leaf cuts across two pink fruits.']
            ].map(([name,alt],i)=>{
              const file='study50/training-'+(i+1)+'.webp';
              const [a,b,c,d]=trainingWindows[i], [width,height]=dimensions[file];
              const style=`--window-ratio:${width*(c-a)/(height*(d-b))};--art-width:${100/(c-a)}%;--art-x:${-100*a/(c-a)}%;--art-y:${-100*b/(d-b)}%`;
              return `<li>
                <button type="button" class="am-image" data-am-image data-am-label="${name}, full painting" aria-label="Enlarge the painting for ${name.toLowerCase()}">
                  <span class="am-training-window" style="${style}">${picture(e,file,alt)}</span>
                </button>
                <div><h5>${name}</h5><p>${alt}</p><span class="am-run">${[360,300,200,200,240][i]} training steps</span></div>
              </li>`;
            }).join('')}
          </ol>
          <p class="am-lesson">The counts show steps added at each stage of one 1,300-step run. In follow-up tests I also gave selected details more weight in the training error.</p>
        </div>`,
      `<div class="am-strength">
          <h4>Adjusting style strength in <em>Cliff Face</em></h4>
          <div class="am-columns">
            <p>Artists can turn LoRA on or off and adjust how strongly my brushwork and colors shape a draft. Here I varied <strong>LoRA strength</strong> while keeping the reference, drawing and starting noise fixed.</p>
            <p>In <em>Cliff Face</em>, diagonals cross the washes at 0.65. At 1.85, <strong>rounded patches replace them</strong>.</p>
          </div>
          ${images('am-three am-small-space am-stones-line',[
            ['stones-source.png','My painting','Layers of color with dense lines crossing the upper field.'],
            ['studio/stones-weight-low.png','LoRA strength 0.65','Long dark marks remain over colored washes.'],
            ['studio/stones-weight-high.png','LoRA strength 1.85','Dark marks dissolve into rounded color patches.']
          ])}
        </div>`,
      `<div class="am-selection">
          <div>
            <h4>Reviewing drafts with settings hidden</h4>
            <p>I selected a draft before examining its settings. It combined the edge guide and image reference with <strong>LoRA switched off</strong>. In this separate test, lines are crisp and colors blend smoothly.</p>
            <p>I also tested the two guides separately with the same starting noise. The edges held the planes together. The reference restored diagonal strokes. With both guides, the upper layer still obscured the underlying color.</p>

          </div>
          ${images('am-two',[
            ['stones-edges.png','Edge map','The outlines used as a guide.'],
            ['stones-control.png','Edges alone','The edges organize the composition into panels.'],
            ['stones-ip.png','Image reference alone','The reference brings back diagonal marks.'],
            ['stones-09.png','Both guides, without LoRA','Broad bands of color crossed by sharp lines.']
          ])}
        </div>`
    ],0)}
        <div class="am-takeaway">
          <h4>Adjusting painting style with a personal LoRA</h4>
          <p>I trained a personal LoRA on 44 images of 17 of my paintings, including full views and close-ups. The workbench can now apply characteristics of my palette and brushwork to new compositions.</p>
          <p>The model can reproduce some distinctive features of my paintings, but it does so inconsistently across subjects and compositions. I came to see that <strong>personal style also lies in how a painter varies brushwork according to the subject, spatial relationships and position within the composition.</strong></p>
          <p>I plan to annotate the training images in greater detail so the model can learn these patterns and apply them more consistently across compositions. I also plan to simplify LoRA training so other artists can build their own style models in the workbench.</p>
        </div>
      </div>`);

    const lotus = [
      ['studio/lotus-reference.png','Reclassified study','An olive field with long, wavering lines and a denser cluster on the left.'],
      ['studio/lotus-a.png','Clustered','Orange and yellow gather around the forms at the left edge.'],
      ['studio/lotus-b.png','Dispersed (kept)','Small warm marks recur farther along the parallel bands.']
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
    // The same shapes recur in each sketch. Their roles and spacing change.
    const reviewTreeMarkup = `<figure class="am-review-tree" aria-label="Artist review and revision">
      <div class="am-root"><strong>Artist review</strong><span>What I asked for and what I saw</span></div>
      <svg class="am-fork" aria-hidden="true" viewBox="0 0 960 50" preserveAspectRatio="none" fill="none">
        <path d="M480 3C480 35 174 5 161 46M480 6Q482 25 479 46M480 3C495 36 780 2 799 46"/>
        <path stroke-opacity=".38" d="M210 28Q258 15 369 21M741 24Q700 18 652 20"/>
      </svg>
      <ul class="am-readings">
        <li>
          <svg viewBox="0 0 152 90" aria-hidden="true">
            <path fill="#cae5dd" d="M7 21Q41 14 142 12L139 78 86 77 9 81Z"/>
            <path d="M15 16L144 10 145 64M139 72L11 78 6 32"/>
            <path fill="#59908a" stroke="none" d="M26 36C16 22 64 18 62 35Q61 41 52 44L44 34 44 46Q32 49 26 36M91 54C81 43 119 25 127 42Q135 56 112 58L104 49 106 62Z"/>
            <path d="M30 43C3 23 60 16 64 31Q67 39 53 44L42 34 43 47Q36 49 30 43M49 76Q61 61 42 34M102 59Q83 57 89 46C95 31 129 26 130 43Q132 53 114 58L103 49Q119 68 112 81M73 55Q88 48 108 49"/>
            <path fill="#e8b555" stroke="none" d="M68 25q-1-9 8-4t-3 10q-6-1-5-6M19 63q1-7 7-4t-1 8q-6 1-6-4M117 21q7-2 6 4t-6 0Z"/>
            <path stroke="#fefbf3" stroke-width="2.4" d="M33 28l5 8M40 27l4 5M113 39l3 8"/>
          </svg>
          <div><strong>Keep</strong><span>The draft preserves the relationship I intended.</span></div>
        </li>
        <li>
          <svg viewBox="0 0 152 90" aria-hidden="true">
            <path fill="#efcddd" d="M14 13L148 18 138 81 9 74Z"/>
            <path d="M25 8L143 16 146 75 69 74M64 73L10 76 14 12"/>
            <path fill="#427d78" stroke="none" d="M12 59Q38 26 55 42T91 53L100 56 14 62ZM63 37Q82 11 103 27Q114 34 120 31L139 33 140 40Z"/>
            <path fill="#fffaf0" stroke="none" d="M17 63Q64 60 136 42Q116 51 67 62L24 68Z"/>
            <path d="M7 55Q29 31 43 36Q63 39 62 48Q66 55 93 53M53 39C96-1 101 37 121 30Q130 27 143 33M17 64Q96 49 132 42M68 64L127 54M99 65L122 61"/>
            <path fill="#e4a648" stroke="none" d="M36 23q5-9 11 0t-5 8q-8 0-6-8M101 44q4-7 8-2t-7 4M121 66q5-5 7 0t-6 2"/>
          </svg>
          <div><strong>Reclassify</strong><span>A form takes on a new role that I want to develop.</span></div>
        </li>
        <li>
          <svg viewBox="0 0 152 90" aria-hidden="true">
            <path fill="#f6e0b2" d="M10 20L138 10 145 78 12 76Z"/>
            <path d="M11 34L7 14 138 11 144 81 12 77 10 45"/>
            <path fill="#bf8095" stroke="none" d="M44 46C37 9 108 9 110 41C117 76 44 90 44 46M61 46Q68 68 88 54C110 25 59 24 61 46"/>
            <path stroke="#5b7172" stroke-width="3" d="M72 24C105 12 127 61 83 68C41 75 32 23 73 20C119 15 113 73 80 71"/>
            <path d="M50 33C72 1 107 18 105 46Q98 72 73 64Q42 55 58 32C68 19 93 18 97 38Q103 61 80 61M23 17Q19 33 34 43M115 61Q135 48 130 23"/>
            <path fill="#ac5b36" stroke="none" d="M22 54q5-6 8 0t-6 3M119 27q6-5 7 1t-7-1"/>
          </svg>
          <div><strong>Revise or reject</strong><span>If a key relationship is lost, I revise it or stop.</span></div>
        </li>
      </ul>
      <svg class="am-join" aria-hidden="true" viewBox="0 0 960 43" preserveAspectRatio="none" fill="none">
        <path d="M161 1C187 35 465 6 480 40M478 2Q484 22 480 40M799 1C784 34 505 5 480 40"/>
      </svg>
      <figcaption><strong>Decision record</strong><span>Request, interpretation, decision and reasons</span></figcaption>
      <svg class="am-return" aria-hidden="true" viewBox="0 0 500 360" preserveAspectRatio="none">
        <path d="M181 340C355 340 491 358 485 210S520 0 179 22M468 307Q487 279 481 227"/>
        <path d="M191 21Q199 7 209 12Q205 24 191 21M193 22Q202 36 217 29Q211 19 193 22" fill="#d2e9e1"/>
      </svg>
    </figure>`;
    const feedback = chapter(7,`
      <div class="am-first-read">
        <h3 class="am-stage"><span class="am-stage-no">1</span> Criteria for reviewing a draft</h3>
        <p>Artists compare <strong>visual emphasis across drafts</strong> to decide which relationships in form and color to keep. They then test palettes and local changes to see how the balance shifts.</p>
        ${reviewTreeMarkup}
      </div>
      <div class="am-space am-field-notes" data-am-chain>
      <div class="am-space am-theory">
        <h4 class="am-selected-route">Three questions for each draft</h4>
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
        <p>I classify a change as <strong>vertical</strong> when forms keep their roles and <strong>horizontal</strong> when they take on new ones.</p>
        <div class="am-rounds am-example-index" role="group" aria-label="Composition studies">
          ${studies.map(([label],i)=>`<button type="button" data-am-round="${i+1}" aria-controls="am-case-${i}" ${i?'':'aria-current="step"'}>${label}</button>`).join('')}
        </div>
        <div aria-live="polite">
          ${studies.map(([label,title,direction,body,items],i)=>`
            <article id="am-case-${i}" class="am-mini-study" ${i?'hidden':''}>
              ${images('am-mini-pictures am-count-'+items.length,items)}
              <div><span class="am-direction">${direction}</span><h5>${title}</h5><p>${body}</p></div>
            </article>`).join('')}
        </div>
      </div>
      <div class="am-code-row am-link-back" id="authorship-decisions">
        <div>
          <h4>Reusing a decision in a new prompt</h4>
          <p>Even a rejected draft can inform the next prompt. A file fingerprint (SHA-256) links <strong>my notes and the selected region</strong> to the exact draft I reviewed.</p>
          <p>In Process record, artists can save a <strong>three-part instruction</strong>. In Compose, they can review and edit the combined prompt before applying it to one proposal. Saving a note does not retrain the model.</p>
        </div>
        ${codeBlock('Matching feedback to a saved version in JavaScript', "export function nextWords(e, sha) {\n  const r = latest(e), f = e.first\n  if (!r || !hex(sha) ||\n      chosen(f, r.later) !== sha ||\n      !r.reflection.trim()) return ''\n  return r.reflection\n}")}
      </div>
      <dl class="am-judgment-example" aria-label="Example of a three-part instruction for overlapping washes">
        <div><dt>Condition</dt><dd>Two translucent washes overlap.</dd></div>
        <div><dt>Relationship to preserve</dt><dd>Keep the boundary visible so I can tell which shape is in front.</dd></div>
        <div><dt>Exception</dt><dd>Let the edge disappear where I intend the two shapes to merge.</dd></div>
      </dl>
      <div class="am-space am-inspect" id="authorship-contrast" data-am-mode="art">
        <h3 class="am-stage"><span class="am-stage-no">2</span> Check the visual evidence</h3>
        <p>Dense hatching and contrasts between broad areas of light and dark can yield similar shares. The workbench averages a cell’s share of lightness and color contrast at three scales to give <strong>fine lines, groups of forms and broad color fields</strong> equal weight.</p>
        <h4 class="am-selected-route">Comparing visual emphasis in <em>Withered Lotus</em></h4>
        <p>If only the fine-line share rises, artists can ask Gemini to <strong>vary hatching and keep the forms</strong>. If it rises for broad fields too, they can check tonal balance.</p>
        <div class="am-rounds am-comparison-index am-map-controls" role="group" aria-label="Compare Withered Lotus">
          ${[['art','Paintings'],['center','Contrast map'],['teal','Teal marks']].map(([key,label],i)=>`<button type="button" aria-controls="am-look-plates am-look-${key}" data-pigment="${key}" ${i===0?'aria-current="true"':''}>${label}</button>`).join('')}
        </div>
        <div class="am-look-plates" id="am-look-plates">
          ${lotusRecords.map(({file,grid,teal,ny},i)=>{
            const [title,desc,alt]=[
              ['Original painting','Broken white contours link patches of teal across the gray ground. This was the relationship I wanted to keep.','Pale loops and dots link separate patches of teal on a gray ground.'],
              ['Draft 01','I set this draft aside because the ring drew attention to the center. I wanted the eye to travel across the painting.','A brown ring surrounds the center with white curves and small gold marks outside it.'],
              ['Draft 02','Stems link separate clusters of leaves. I kept this arrangement as a vertical exploration.','Three white strokes cross a green leaf. Slender stems link an open arrangement of leaves.'],
              ['Draft 03','The gaps become open water between islands. I kept this change of subject as a horizontal exploration.','A diagonal separates distant green forms from a scattering of amber marks.']
            ][i];
            const lotName='Withered Lotus, '+title.toLowerCase();
            const [share,change]=lotusScore(i,4);
            return `<figure class="case-figure am-look">
              <div class="am-map-frame">
                <button class="am-image" data-am-image aria-label="Enlarge ${lotName}" data-am-label="${lotName}" type="button">
                  ${picture(e,file,alt)}
                  <canvas width="816" height="${ny*12}" aria-hidden="true"></canvas>
                </button>
                <div class="am-map-grid" role="radiogroup" aria-label="${title}, contrast by region">
                  ${grid.map((v,j)=>`<span ${j===4?'class="am-map-middle"':''} style="--depth:${(v*.034).toFixed(3)}">
                    <input type="radio" name="am-map-${i}" value="${j}" ${j===4?'checked':''} aria-label="${lotusCells[j]}, ${lotusShare(v)}">
                    <i aria-hidden="true">${lotusShare(v)}</i>
                  </span>`).join('')}
                </div>
              </div>
              <figcaption>
                <strong>${title}</strong>
                <span class="am-look-desc">${desc}</span>
                <span class="am-look-score am-look-center"><b>${share}</b> <span>${change}</span></span>
                <span class="am-look-score am-look-teal"><b>${teal.toFixed(2)}%</b> of the image in teal</span>
              </figcaption>
            </figure>`;
          }).join('')}
        </div>
        <div class="am-map-reading" aria-live="polite" aria-atomic="true">
          <div id="am-look-art">
            <p class="am-note">Original center share = (fine lines 12.48% + groups of forms 11.90% + broad color fields 12.07%) ÷ 3 = 12.15%.</p>
            <p>Select <strong>Contrast map</strong> to compare how contrast is distributed across the nine regions. In Draft 01 the center ranks first at all three scales.</p>
          </div>
          <div id="am-look-center" hidden>
            <p><strong>Select any cell</strong> to compare its share of total contrast across the four images. I subtract the original share from each draft’s share before rounding. Changes are in percentage points (pp).</p>
            <p class="am-note">The center holds the most contrast in Draft 01. In both later drafts, the highest share shifts to the middle left.</p>
            <span class="am-map-reader" data-am-comparison></span>
          </div>
          <div id="am-look-teal" hidden>
            <p>Compare <strong>where the teal appears</strong> as well as how much of it remains. It gathers around the leaves on the left in Draft 02 and shifts into the middle distance in Draft 03.</p>
            <p class="am-note">Larger dots indicate a higher proportion of teal in that patch. I counted every pixel in the four images using the same range, with CIELAB hue from 155° to below 230° and chroma of at least 12.</p>
          </div>
        </div>
        <p class="am-note">For the horizontal study, I paired an earlier drawing with a revised prompt.</p>
      </div>
      <div class="am-space am-revisit" id="authorship-revision">
        <h3 class="am-stage"><span class="am-stage-no">3</span> Choose a revision</h3>
        <p class="am-branches-note">Artists can <strong>switch color studies</strong> in Compose to compare palettes across the whole painting. In Review, they can <strong>isolate a color or form</strong> and leave the rest of the draft intact.</p>
        <h4 class="am-selected-route"><span>Color</span> &nbsp;Testing color accents</h4>
        <p>Gemini suggests accents based on the painting and draft. Artists can <strong>brush or erase parts of the resulting mask</strong> and vary opacity. In <em>Withered Lotus</em>, I kept the marks dispersed so the yellow at right echoes the cluster at left.</p>
        ${lens}
        <div class="am-evidence-ledger">
          <div>
            <h4>Placement and area</h4>
            <p>For the dispersed version, I selected six yellow and six orange regions. The accents reached <strong>all three sections of the painting</strong> while changing fewer pixels overall.</p>
          </div>
          <figure class="am-distribution">
            <figcaption>Pixels changed in each third of the image</figcaption>
            <table><thead><tr><th>Revision</th><th>Left</th><th>Middle</th><th>Right</th></tr></thead>
            <tbody><tr><th>Clustered</th><td>11,646</td><td>0</td><td>0</td></tr><tr><th>Distributed</th><td>6,651</td><td>527</td><td>1,308</td></tr></tbody></table>
            <p class="am-note">Percentages show the share of pixels that changed color relative to the same reference image. The revisions began from different drafts. To isolate placement, I would also hold the starting image, colors and area fixed.</p>
          </figure>
        </div>
      </div>
      <div class="am-space am-graph" id="authorship-fish">
        <h4 class="am-selected-route"><span>Form</span> &nbsp;Local redrawing</h4>
        <p>To redraw a form, brush over it or trace it with the lasso. Erase any strokes you want to protect from the selection. The workbench turns the selection into a <strong>mask</strong> and keeps the original pixels outside it.</p>
        <h4 class="am-example-title am-small-space"><em>Koi</em>Separating the fish</h4>
        <p class="am-graph-lead">With the mask fixed, change the prompt or redraw the guide to compare different contours over the same background. In <em>Koi</em>, white marks the area open to revision. Black protects the surrounding water.</p>
      </div>
      <div class="am-revision-series am-small-space">
        ${gallery('redraw','Compare the two revisions of Koi',['Drawings and results','Render settings','Boundary check'],[
          `<div class="am-mask-comparison"><div class="am-mask-pair">${plate(e,['studio/fish-mask.png','Shared mask','The same white mask protects the surrounding dark area in both revisions.'])}${plate(e,['studio/fish-a.png','Starting draft','Small pink forms sit inside a dark outline in turquoise water.'])}</div><div class="am-mask-pair">${plate(e,['studio/fish-guide-1.png','One enclosing contour','One continuous outline encloses three shapes.'])}${plate(e,['studio/fish-first-pass.png','A single silhouette','A common outline still surrounds a cluster of scales.'])}</div><div class="am-mask-pair">${plate(e,['studio/fish-guide-2.png','Overlapping contours','The drawing breaks the enclosing shape into overlapping contours.'])}${plate(e,['studio/fish-revised.png','Distinct fish','Each fish can be followed through the overlap in the same turquoise water.'])}</div></div>`,
          `<div class="am-mask-settings">${plate(e,['fish-c.jpg','Shared color reference','Color reference for the fish in both revisions.'])}<p>I used the same color reference (IP-Adapter Plus at 0.60) and line strength (ControlNet at 0.50) for both edits. ComfyUI applies Stable Diffusion 1.5 inside the mask. My code blends the edge of the edit on the inside of the selection.</p></div>`,
          `<div class="am-code-row">
          ${codeBlock('Restricting the sampler in Python', "latent = node(\n    31, 'VAEEncode',\n    pixels=parent, vae=['1', 2]\n)\nrestricted = node(\n    32, 'SetLatentNoiseMask',\n    samples=latent, mask=mask\n)\ngraph['14']['inputs'].update(\n    denoise=r['denoise'],\n    latent_image=restricted\n)")}
          <div>
            <h4>Protecting the water</h4>
            <p>I restricted the sampler to the white area, then copied the protected water from the source into the final image. <strong>Seven masked runs preserved every pixel outside the mask.</strong> Two unmasked controls changed every one. This checks the boundary of the edit. I evaluated the contours separately.</p>
          </div>
        </div>`
        ])}
        <div class="am-fish-reading">
          <p>The first drawing enclosed the fish in a single outline. In the revised guide, <strong>each fish has its own contour</strong>, so the eye can follow one body behind another.</p>
          <p>Both revisions used the same mask and seed. All <strong>347,182 pixels outside the mask</strong> matched the starting draft in both results.</p>
        </div>
      </div>
      <div class="am-space am-regions" id="authorship-checks">
        <h3 class="am-stage"><span class="am-stage-no">4</span> Choose what to verify</h3>
        <p>Choose a test to match the aim of the edit. The following <strong>four independent experiments</strong> show how to check the reach of a change, the accuracy of a color, the protection of a line and the consistency of a result.</p>
        ${gallery('regions','Four independent checks for different revision goals',["Local contrast", "Color accuracy", "Protecting lines", "Different starting points"],[
      `<div class="am-space am-fish-values">
        <h4>Comparing local and overall contrast</h4>
        <p>Compare the share of dark pixels in matching regions with the share across the image. This reveals changes a whole-image average can hide. In <em>Koi</em>, revising only the description of the water raised the dark share from 4.7% to 10.0% overall and from <strong>23.0% to 52.4%</strong> in two samples on the fish.</p>
        <div class="am-plates am-two am-small-space">
          ${[
            ['fish-v3.png','Original water prompt','4.7%','23.0%','67.5%','Pink and orange patches break through a dark curve.'],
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
            <h4>Local color control</h4>
            <p>Assign a target color to each region. With the same prompt and masks, compare text alone with text plus swatches. The share of pixels close to the target shows <strong>how precisely each method controls color</strong>. In <em>Koi</em>, adding swatches turned the brown line yellow and the dark patch pink.</p>
          </div>
          <div class="am-swatches">
            <h5 class="am-small-head">Colors requested for the fish</h5>
            <ul>${[['#F3B212','Golden yellow'],['#E55026','Vermilion'],['#ECA0B2','Rose pink']].map(([color,name])=>`<li><i style="background:${color}"></i><span>${name}</span><small>${color}</small></li>`).join('')}</ul>
          </div>
        </div>
        ${images('am-two am-small-space am-swatch-plates',[
          ['studio/fish-color-text.png','Text only','A dark fish with coral and pink marks against a pale ground.'],
          ['studio/fish-color-target.png','Text + swatches','Warm accents added to the same fish with the same mask and seed.']
        ])}
        <div class="am-code-row am-audit-read">
          <div class="am-color-results">
            <h5 class="am-small-head" id="am-color-caption">Share of pixels within tolerance</h5>
            <p>I used ${external(labStandard,'ΔE76')} to measure the distance in CIELAB between each of the <strong>6,709 selected pixels</strong> and its target color. For this test, I set the tolerance at ΔE76 ≤ 12.</p>
            <figure class="am-distribution am-koi-seeds">
              <table aria-labelledby="am-color-caption" aria-describedby="am-color-note">
                <thead><tr><th scope="col">Seed</th><th scope="col">Text only</th><th scope="col">Text and swatches</th></tr></thead>
                <tbody>
                  <tr><th scope="row">112916</th><td>0%</td><td><strong>44.09%</strong></td></tr>
                  <tr><th scope="row">112917</th><td>0%</td><td><strong>48.28%</strong></td></tr>
                </tbody>
              </table>
            </figure>
            <p>Swatches improved accuracy at both seeds, but <strong>fewer than half the pixels</strong> fell within tolerance in either case. I still had to judge whether the orange accented the dark shape or obscured it.</p>
            <p class="am-note" id="am-color-note">With swatches at seed 112916 (shown above), 98.33% of selected pixels moved closer to their targets relative to the initial draft. Only 44.09% reached the specified range. All four renders preserved every pixel outside the masks.</p>
          </div>
          ${codeBlock('Color distance before (u) and after (v) the edit',"selected = m > 0\nswatch = lab(np.array(\n    list(bytes.fromhex(code[1:])),\n    np.uint8\n))\nu = np.linalg.norm(\n    orig[selected] - swatch,\n    axis=1\n)\nv = np.linalg.norm(\n    revision[selected] - swatch,\n    axis=1\n)")}
        </div>
      </div>`,
      `<div class="am-split am-space am-control">
        <div>
          <h4>Protecting neighboring lines</h4>
          <p>Use a mask to <strong>combine parts of two versions</strong>. Keep the desired change inside the selection and exclude any nearby marks you want to recover from the original.</p>
          <p>Here, opening a closed contour also erased the hatching beside it. Restricting the edit to the opening <strong>restored the hatching</strong> without closing the gap.</p>
        </div>
        ${images('am-blue',[
          ['p3-blue-horizontal','Before the edit','Blue bands cross washes of color and diagonal lines.'],
          ['p3-gemini-detail','Lost hatching','The edited area no longer has hatching.'],
          ['p3-edit-mask','Edit mask','White marks where I allowed the revision through.'],
          ['p3-composite-detail','Restored lines','Hatching survives next to the open contour in the composite.']
        ])}
      </div>`,
      `<div class="am-space am-assumption">
        <div class="am-seed-pair">${[
              ['R35','studio/fish-a.png','A group of pink shapes enclosed by a dark contour in turquoise water.'],
              ['R33','studio/fish-b.png','A dark, tapered fish with pink and orange markings against a pale ground.']
            ].map(([id,file,alt])=>`<figure>
              <button type="button" class="am-image" data-am-image data-am-label="Koi, ${id}, seed 112916" aria-label="Enlarge Koi, ${id}, seed 112916">${picture(e,file,alt)}</button>
              <figcaption>${id}</figcaption>
            </figure>`).join('')}</div>
        <div>
          <h4>Testing consistency across seeds</h4>
          <p>Render two compositions with the same seed, then repeat with different seeds. A difference that persists is more useful when choosing a layout. In <em>Koi</em>, R35 showed more color variation at the edges in the first pair. <strong>The ranking reversed in the next two pairs.</strong></p>
          <p class="am-note">I measured the spread of CIELAB a* and b* values in a band extending 15% inward from each edge. Both images in each pair started from the same noise.</p>
        </div>
        <figure class="am-distribution am-koi-seeds">
          <figcaption id="am-koi-seed-caption">Color variation along the edges</figcaption>
          <table aria-labelledby="am-koi-seed-caption" aria-describedby="am-koi-seed-note">
            <thead><tr><th scope="col">Seed</th><th scope="col">R35</th><th scope="col">R33</th></tr></thead>
            <tbody>
              <tr><th scope="row">112916</th><td><strong>20.30</strong></td><td>17.16</td></tr>
              <tr><th scope="row">112917</th><td>13.03</td><td><strong>24.31</strong></td></tr>
              <tr><th scope="row">112918</th><td>13.43</td><td><strong>14.15</strong></td></tr>
            </tbody>
          </table>
          <p class="am-note" id="am-koi-seed-note">The images show the pair rendered with seed 112916. Bold values mark the larger measurement in each row.</p>
        </figure>
      </div>`
    ],0)}
      </div>
`);

    const studioScenes = [
      ['Forming and drying','forming',355,211,60,'A round cutter in a fresh clay slab.'],
      ['Bisque firing','bisque',787,1050,57,'An open kiln loaded with clay pieces.'],
      ['Underglaze painting','painting',618,463,46,'I apply underglaze by hand in the studio.'],
      ['Second firing','second-firing',787,1050,48,'Painted discs on the studio firing rack.'],
      ['Glaze application','glaze',720,720,69,'Five tiles on a wire shelf with the firing gloves.'],
      ['Finished tile','finished',787,1050,58,'Yellow flowers and deep blue underglaze on a finished tile.']
    ];
    const ceramicPlate = (name,rows,copy)=>`<article class="am-space am-ceramic-study">
        <h4 class="am-ceramic-name">${name}</h4>
        ${images('am-ceramic-sequence',rows)}
        <div class="am-potter-notes">${copy}</div>
      </article>`;
    const ceramics = chapter(8,`
      <div class="am-studio-text">
        <div>
          <p>Compositions developed in the workbench can become <strong>starting points for work in other media</strong>. As a ceramic artist, I chose to explore this possibility through freehand underglaze painting.</p>
          <h3>Continuing my painting practice in underglaze</h3>
          <p>Underglaze let me continue exploring line and layered color while introducing the <strong>material uncertainty of firing</strong>. I wanted to see how a change in scale, surface and material would affect the visual relationships I had established in the digital studies.</p>
          <p>In the workbench, I used contour guides to control the spacing between forms. On a round tile, I rearranged the forms to fit the rim and adjusted the gaps between marks to the width of my brush. The limited palette of <strong>Mayco Fundamentals underglazes</strong> shaped which color layers I kept.</p>
        </div>
      </div>
      <div class="am-studio-story" id="authorship-firing">
        <figure class="am-storyboard">
          <ol>${studioScenes.map(([title,file,w,h,focus,alt],i)=>`
            <li>
              <button type="button" class="am-image am-stage-photo" data-am-image data-am-label="${e(title)}" aria-label="Enlarge ${e(title)}">
                <img src="assets/authorship/ceramic-process/${file}.jpg" width="${w}" height="${h}" style="object-position:50% ${focus}%" loading="lazy" decoding="async" alt="${e(alt)}">
              </button>
              <h4><i aria-hidden="true">0${i+1}</i>${title}</h4>
            </li>`).join('')}</ol>
          <figcaption>I cut and dried clay discs, bisque-fired them and painted in underglaze. A <strong>second bisque firing</strong> fixed the pigments to reduce smudging when I dipped the tiles in clear glaze. I then glaze-fired them to cone 6.</figcaption>
        </figure>
      </div>
      <div class="am-space am-surface-views">
        <h3>Color before and after glaze firing</h3>
        <p>I used <strong>clear glaze</strong> to keep the brushwork and layers of color visible.</p>
        ${gallery('ceramics','Ceramic studies',['Before and after','Study for a Floral Diptych','Mondrian’s Garden'],[
      `<div class="am-space am-fired">
        <h4>Underglaze and fired surfaces</h4>
        <figure class="am-kiln-wall">
          <figcaption>Each column shows the same tile before glazing (top) and after firing (bottom). Differences in pigment formulation can affect how much each Mayco Fundamentals underglaze changes color. Glaze thickness, firing conditions and lighting also affect the colors in the photographs.</figcaption>
          <div class="am-kiln-pairs">${kilnPairs.map((pair,i)=>`
            ${i%2===0?'<div data-first="'+i+'" class="am-kiln-labels" aria-hidden="true"><span>Before glazing</span><span>After firing</span></div>':''}
            <div class="am-fired-pair" role="group" aria-label="${e(tileNames[i])}">
              ${pair.map((file,j)=>`<button class="am-image" type="button" data-am-image data-am-label="${e(tileNames[i])}, ${j?'after firing':'before clear glaze'}" aria-label="Enlarge ${e(tileNames[i])}, ${j?'after firing':'before clear glaze'}">${picture(e,file,(j?'Fired surface of ':'Underglaze on ')+tileNames[i])}</button>`).join('')}
              <span class="am-tile-title">${e(tileNames[i])}</span>
            </div>`).join('')}</div>
        </figure>
      </div>`,
      `${ceramicPlate('Study for a Floral Diptych',[
        ['new_right-o.jpg','Original painting','A tall, densely painted cluster of pink and violet flowers.'],
        ['sequence/bowl-final.png','AI-assisted digital study','An oval bowl holds two flowers below a fan of dark blue leaves.'],
        ['painted-05.webp','Before glazing','Pale blue-green leaves rise above a low oval in a violet field.'],
        ['fired-05.webp','After firing','The leaves are nearly black against cream, and the oval has a yellow-green center.']
        ],`<p class="am-firing-note"><strong>Two bisque firings at cone 04</strong></p>
         <p>I chose this study for the way blue leaves framed the yellow center. The leaves fired almost black. <strong>The focal point held, but the contrast shifted from hue to value.</strong></p>`)}`,
      `${ceramicPlate('Mondrian’s Garden',[
        ['p3-wall-original','Original painting','Mondrian’s Garden. White blossoms interrupt the seams of a painted wall.'],
        ['p3-wall-horizontal','AI-assisted digital study','Small white shapes follow a dark seam between diagonal bands.'],
        ['p3-wall-underglaze','Before glazing','Pale marks are spaced along a blue diagonal on clay.'],
        ['p3-wall-fired','After firing','A chain of white marks remains visible among ochre, olive and violet bands.']
      ],`<p class="am-firing-note"><strong>One bisque firing after painting</strong></p>
         <p>In <em>Mondrian’s Garden</em>, I let <strong>each form’s role determine its scale</strong>. As I reduced the composition to fit the tile, I enlarged the white blossoms to keep the two bands of color connected.</p>`)}`
    ],0)}
      </div>
      <p class="am-takeaway">I explored how the workbench can inspire new work across media. <strong>Artists exercise authorship</strong> in how they interpret and develop ideas that emerge from working with AI.</p>`);
    const references = `
      <h4>Authorship and artistic judgment</h4>
      <p>Henri Matisse, <cite>Notes of a Painter</cite>, <cite>La Grande Revue</cite>, 25 December 1908. Margaret A. Boden, <cite>${external('https://www.sciencedirect.com/science/article/pii/S0004370298000551','Creativity and Artificial Intelligence')}</cite>, <cite>Artificial Intelligence</cite> 103, 1998, pp. 347–356. Lucy A. Suchman, <cite>Plans and Situated Actions</cite>, Cambridge University Press, 1987.</p>
      <p>John Dewey’s <cite>Art as Experience</cite> (1934) informed how I followed a gesture through its consequences. Roland Barthes’s <cite>The Death of the Author</cite> (<cite>Aspen</cite>, 1967) helped me distinguish the choices I recorded from the meanings a viewer might find.</p>
      <p>Lucy Suchman, <cite>Located Accountabilities in Technology Production</cite> (2002), informed how I recorded the roles of the artist, models and programming assistance.</p>
      <p>Sol LeWitt (1995). <cite>${external('https://massmoca.org/event/walldrawing797/','Wall Drawing #797')}</cite>. MASS MoCA.</p>
      <h4>Human–computer interaction</h4>
      <p>Jimmy Secretan, Nicholas Beato, David B. D’Ambrosio, Adelein Rodriguez, Adam Campbell and Kenneth O. Stanley (2008). ${external('https://www.campbellssite.com/papers/secretan_chi08.pdf','Picbreeder: Evolving Pictures Collaboratively Online')}. <cite>CHI 2008</cite>.</p>
      <p>Ben Shneiderman (2007). ${external('https://doi.org/10.1145/1323688.1323689','Creativity Support Tools: Accelerating Discovery and Innovation')}. <cite>Communications of the ACM</cite>, 50(12), 20–32.</p>
      <p>Todd Lubart (2005). ${external('https://doi.org/10.1016/j.ijhcs.2005.04.002','How can computers be partners in the creative process: Classification and commentary on the Special Issue')}. <cite>International Journal of Human-Computer Studies</cite>, 63(4–5), 365–369.</p>
      <p>Sebastian Deterding, Jonathan Hook, Rebecca Fiebrink, Marco Gillies, Jeremy Gow, Memo Akten, Gillian Smith, Antonios Liapis and Kate Compton (2017). ${external('https://doi.org/10.1145/3027063.3027072','Mixed-Initiative Creative Interfaces')}. <cite>CHI Extended Abstracts</cite>, 628–635.</p>
      <p>John Zimmerman, Jodi Forlizzi and Shelley Evenson (2007). ${external('https://doi.org/10.1145/1240624.1240704','Research through Design as a Method for Interaction Design Research in HCI')}. <cite>Proceedings of CHI</cite>, 493–502.</p>
      <p>Michael Terry, Elizabeth D. Mynatt, Kumiyo Nakakoji and Yasuhiro Yamamoto (2004). ${external('https://ecl.cc.gatech.edu/sites/default/files/publications/C.47-Terry-CHI-2004.pdf','Variation in Element and Action: Supporting Simultaneous Development of Alternative Solutions')}. <cite>Proceedings of CHI</cite>.</p>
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
      <h4>Color measurement</h4>
      <p>ISO/CIE 11664-4:2019. <cite>${external(labStandard,'Colorimetry — Part 4: CIE 1976 L*a*b* colour space')}</cite>. I used the Euclidean distance between two colors in CIELAB (ΔE76) to compare sampled pixels with their target colors.</p>
      <h4>Image abstraction and control</h4>
      <p>Holger Winnemöller, Sven C. Olsen and Bruce Gooch (2006). ${external('https://cs.colby.edu/courses/S19/cs365/papers/winnemoller-videoAbstraction-SIG06.pdf','Real-Time Video Abstraction')}. <cite>ACM Transactions on Graphics</cite>, 25(3).</p>
      <p>Lianghua Huang and colleagues (2023). ${external('https://proceedings.mlr.press/v202/huang23b.html','Composer: Creative and Controllable Image Synthesis with Composable Conditions')}. <cite>Proceedings of ICML</cite>.</p>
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
      ["Creative intent", "Let artists update their goals, themes and visual priorities as they generate, compare and revise their drafts."],
      ["Style in context", "Study how artists vary line, color and brushwork by subject and region, then teach models to recognize those patterns."],
      ["Scale and materials", "Adapt shapes, marks and detail to size, medium and materials. Compare formats to find one that suits the composition."],
      ["Creative freedom", "Explore ways to explain limits on sensitive subjects and help artists continue their work if generation stops."],
      ["Personal LoRA", "Refine my LoRA and simplify training in the workbench so artists can build models from their own paintings."]
    ];
    const studyPair = (key,left,right) => {
      const [width,height] = key==='slate'?[384,384]:[544,464];
      return `<div class="am-record-pair am-record-pair-${key}">${[left,right].map(([label,alt],n)=>{
        const url='assets/authorship/fieldnotes/'+(key==='slate'?'slate-'+n+'-light':key+'-study-'+n)+'.webp';
        const im=`<img src="${url}" alt="${e(alt)}" loading="lazy" decoding="async" width="${width}" height="${height}">`;
        const pane=key==='slate'?im:`<button class="am-image" data-am-image data-am-label="${e(label)}" aria-label="Enlarge ${e(label)}" type="button">${im}</button>`;
        return `<figure>${pane}<figcaption>${e(label)}</figcaption></figure>`;
      }).join('')}</div>`;
    };
    // The mark identifies an artist's perspective. The notes are not verbatim quotations.
    const artistResponse = (profile, response) => `
      <div class="am-reaction">
        <p class="am-practice-description">${profile}</p>
        <div class="am-voice" role="group" aria-describedby="am-account-source">
          <h5>
            <svg viewBox="0 0 42 34" aria-hidden="true" focusable="false">
              <path fill="var(--am-dye)" d="M1 19Q12 13 23 15T41 11L39 29Q29 31 18 30T3 33Z"/>
              <path fill="currentColor" d="M18 1C10 4 2 12 2 21C2 27 5 30 10 30C15 30 18 26 17 22Q16 16 9 16C10 11 14 6 19 3Z M39 2C30 5 23 12 22 21C22 27 25 30 30 30C35 30 38 27 38 22C38 18 35 16 30 16C31 11 35 7 40 4Z"/>
            </svg>
            Artist’s response
          </h5>
          <p>${response}</p>
        </div>
      </div>`;
    const sessions = chapter(9,`
      <section class="am-followup" aria-labelledby="authorship-transfer">
        <h3 id="authorship-transfer" class="am-study-thesis">I invited four artists to try the workbench with <span><em>their own paintings.</em></span></h3>
        <p class="am-method">We discussed what they discovered as we explored color and composition. I used their feedback to <strong>refine the editing tools</strong> and identify new directions for the workbench.</p>
        <p class="am-method">Oct–Nov 2026. Each artist brought three paintings to an individual session and gave written consent. Three reviewed new drafts. One session ended early.</p>
        <h4 class="am-session-key">Typical session</h4>
        <ol class="am-interview" aria-label="Typical session, with approximate durations">
          <li>
            <h5>First trial</h5><span class="am-duration">About 60 minutes</span>
            <p>The artist directed each edit. I ran the software and wrote down their reasons.</p>
          </li>
          <li>
            <h5>Discussion</h5><span class="am-duration">About 30 minutes</span>
            <p>We compared drafts and discussed what to keep, revise or set aside and why.</p>
          </li>
          <li>
            <h5>Second trial</h5><span class="am-duration">About 60 minutes</span>
            <p>I adjusted the settings. We checked how well the new drafts met the artist’s goals.</p>
          </li>
        </ol>
        <figure class="am-docspread">
          <figcaption>
            <h4>Session records</h4>
            <p>These two anonymized records pair <strong>what the artist intended</strong> with the proposal and the artist’s response. I noted the reasons for each decision alongside my interpretation and the next test I proposed.</p>
          </figcaption>
          <div class="am-stackprint">
            <img src="assets/authorship/fieldnotes/sheet-1.webp?v=478a8c5c8097" width="816" height="1056" loading="lazy" alt="Artist 01. The proposal suggested an idea but fell outside the theme of the series.">
            <img src="assets/authorship/fieldnotes/sheet-2.webp?v=e1904aaf647e" width="816" height="1056" loading="lazy" alt="Artist 02. The feedback summary helped identify an intuitive decision about brushwork.">
          </div>
        </figure>
        <div class="am-reading-key">
          <h3>Artist feedback and visual studies</h3>
          <p><span id="am-account-source">I used my notes to paraphrase each artist’s feedback in the <strong>first person</strong>.</span> I made the image pairs after the trials using anonymized versions of the artists’ work.</p>
        </div>
        <div class="am-practices">
          <article aria-labelledby="am-practice-subject">
            <h4 id="am-practice-subject"><small>Artist 01</small><span>Sculptor &amp; Painter</span></h4>
            <div class="am-portrait">${artistProfile('slate')}</div>
            ${artistResponse(
              'Everyday scenes that combine organic forms with geometric structures.',
              "I’d start with a place I’ve seen. The scene can be imaginary as long as it still feels rooted in the everyday life I paint in this series."
            )}
            <div class="am-trial-record">
              <h5>Continuity of theme</h5>
              ${studyPair('slate',['Open prompt','Planes of ochre, slate and cream overlap.'],['Bed in the prompt','A red seam divides two planes. Neither object is distinct.'])}
              <h5 class="am-finding-label">Trial finding</h5>
              <p>The palette felt familiar, but the draft lost its link to everyday life, the theme of the series. The artist set the image aside and kept the idea for later work.</p>
              <p class="am-run-source">I kept the reference and seed fixed. Neither the bed nor the window is distinct in the second study.<br>Stable Diffusion 1.5 in ComfyUI, IP-Adapter 0.22, seed 173</p>
            </div>
            <div class="am-validation">
              <h5>Design implication</h5>
              <p>Subject choice is part of an artist’s visual language. I added tools to <strong>edit the prompt and give each proposal its own instructions</strong> so artists can explore different scenes within a theme.</p>
            </div>
          </article>
          <article aria-labelledby="am-practice-brushwork">
            <h4 id="am-practice-brushwork"><small>Artist 02</small><span>Painter</span></h4>
            <div class="am-portrait">${artistProfile('amber',true)}</div>
            ${artistResponse(
              'Small and midsize paintings based on film stills, with precise edges and swirling strokes.',
              "I keep some edges sharp and let other strokes swirl. Explaining why I rejected the draft made me notice how the subject guides my hand."
            )}
            <div class="am-trial-record">
              <h5>Selective brushwork</h5>
              ${studyPair('selective',['Whole image','The sweeping brushwork bends the window’s horizontal bar.'],['Frame protected','The frame stays straight while the curtain and the landscape curl.'])}
              <h5 class="am-finding-label">Trial finding</h5>
              <p>The model copied the strokes but missed where and how they varied. The artist recognized an intuitive pattern and used it deliberately in later paintings.</p>
              <p class="am-run-source">For this comparison, I masked the frame to keep its edges straight while the strokes on the curtain and hills curl.</p>
            </div>
            <div class="am-validation">
              <h5>Design implication</h5>
              <p>Artists vary their marks by subject. I added <strong>editable masks and reusable instructions</strong> so artists can specify where to apply a technique and when to make an exception.</p>
            </div>
          </article>
          <article aria-labelledby="am-practice-scale">
            <h4 id="am-practice-scale"><small>Artist 03</small><span>Printmaker &amp; Painter</span></h4>
            <div class="am-portrait">${artistProfile('coral')}</div>
            ${artistResponse(
              'Large abstract paintings with translucent washes and a limited palette.',
              "I like how the washes show through one another. For a canvas the size I usually paint, I need more detail in the sketch to give me a starting point."
            )}
            <div class="am-trial-record">
              <h5>Scale and detail</h5>
              <div class="am-scene-labels">
                 <h5>Small canvas</h5><h5>Large canvas</h5>
              </div>
              <div class="am-sizes" role="group" aria-describedby="am-scale-credit">
                <svg viewBox="0 0 510 247" xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
                  <path d="M4 215Q116 217 249 215T508 217L506 236Q265 232 0 238Z" fill="#e6e2d9" opacity=".35"/>
                  <path d="M1 215Q104 216 243 215Q343 214 509 216M8 232Q113 232 180 231M217 231L502 232" stroke="#b9b3a7" stroke-linecap="round" stroke-width=".9"/>
                  <g stroke-linecap="round" stroke-linejoin="round">
                    <path d="M27 201L120 203M56 209L129 211M302 226L484 225M327 222L465 220M405 223L497 222" stroke="#a99692" stroke-width=".7" opacity=".43"/>
                    <path d="M103 239Q168 233 204 234Q244 235 260 239L170 241Q92 245 103 239Z" fill="#a9b3ac" opacity=".33"/>
                    <g transform="translate(166 119)" stroke="#554254" stroke-width="1.3">
                      <path d="M9 12Q18 4 58 7L56 22Q27 20 12 28Z" fill="#b9d8cf"/>
                      <path d="M11 8Q24 5 54 4L54 21Q34 18 11 26Z M14 14Q27 10 51 10M9 6Q11 37 18 61L10 109L15 108L22 59L13 6Z M54 4L57 53L62 101L66 100L60 54L58 3Z" fill="#dfdfc9"/>
                      <path d="M13 13Q24 8 53 9L53 19Q29 18 14 24Z" fill="#9fcfc2" stroke="none"/>
                      <path d="M12 56Q33 50 58 49L80 60L29 69Z" fill="#c7e2da"/>
                      <path d="M11 55L29 69L80 60L79 65L29 74L13 61Z" fill="#f5e8d3"/>
                      <path d="M30 74L30 122L35 121L36 73M73 66L80 115L84 114L78 65" fill="#dfdfc9"/>
                      <path d="M32 95L79 86M32 98L79 89M14 83L30 91M14 87L30 95M22 57L50 54M28 60L66 55M34 63L72 57M9 18L11 29M11 32L14 46M18 4Q36 0 52 2M24 115L40 115M78 113L99 111" stroke-width=".8" opacity=".7"/>
                      <path d="M22 11Q41 6 52 9M23 14L47 10M14 18Q31 14 48 13M25 57L53 53" stroke="#4f8078" stroke-width="1.25" opacity=".55"/>
                    </g>
                  </g>
                </svg>
                <figure class="am-scale-sheet am-scale-small">
                  <button type="button" class="am-image am-format-art" data-am-image data-am-label="Small canvas" aria-label="Enlarge Small canvas"><img loading="lazy" decoding="async" alt="A compact study with broad transitions between washes." width="512" height="512" src="assets/authorship/fieldnotes/scale-study-0.webp"></button>
                  <i aria-hidden="true"></i>
                </figure>
                <figure class="am-scale-sheet am-scale-large">
                  <button type="button" class="am-image am-format-art" data-am-image data-am-label="Large canvas" aria-label="Enlarge Large canvas"><img loading="lazy" decoding="async" alt="The expanded composition retains the outer color fields and adds interlocking shapes at the center." width="512" height="512" src="assets/authorship/fieldnotes/scale-study-1.webp"></button>
                  <i aria-hidden="true"></i>
                </figure>
              </div>
              <div class="am-same-region" role="group" aria-describedby="am-scale-credit">
                <figure><div><img loading="lazy" decoding="async" alt="A continuous sweep of blue separates areas of coral." width="512" height="512" src="assets/authorship/fieldnotes/scale-study-0.webp"></div>
                  <figcaption>A broad curve separates the washes.</figcaption>
                </figure>
                <figure><div><img loading="lazy" decoding="async" alt="Narrow streaks of red, cream and ochre extend into the blue." width="512" height="512" src="assets/authorship/fieldnotes/scale-study-1.webp"></div>
                  <figcaption>Red and ivory shapes divide the curve.</figcaption>
                </figure>
              </div>
              <p class="am-run-source" id="am-scale-credit">Digital studies by Sophia Yang, 2026, in response to Artist 03. Canvas sizes are illustrative. Both details are shown at the same magnification.</p>
              <h5 class="am-finding-label">Trial finding</h5>
              <p>The drafts captured the transparency of overlapping washes. The model overlooked the canvas size, leaving too little detail to sustain a large painting.</p>
            </div>
            <div class="am-validation">
              <h5>Design implication</h5>
              <p>Canvas size shapes the number and spacing of forms and the distribution of detail from the first sketch. I plan to test how drafts made for a <strong>given size and medium</strong> read up close and from afar.</p>


            </div>
          </article>
          <article aria-labelledby="am-practice-interruption">
            <h4 id="am-practice-interruption"><small>Artist 04</small><span>Mixed Media Artist</span></h4>
            <div class="am-portrait">${artistProfile('indigo',true)}</div>
            ${artistResponse(
              'Mostly midsize paintings that build volume through thick layers of color.',
              "I wanted to keep my subject and explore how color could give it volume. I could adjust the colors in the study but never saw a new draft."
            )}
            <div class="am-trial-record">
              <h5>Limits of generation</h5>
              <div class="am-stop-summary">
                <p><strong>Session interrupted</strong></p>
                <dl><div><dt>Color study</dt><dd>Revised</dd></div><div><dt>New composition</dt><dd>No draft</dd></div></dl>
              </div>
              <h5 class="am-finding-label">Trial finding</h5>
              <p>The artist refined the colors in the study. When we tried a new composition, some requests triggered <strong>content warnings</strong>. Others failed without explanation.</p>
            </div>
            <div class="am-validation">
              <h5>Design implication</h5>
              <p>Content policies can limit subject choice before an artist sees a draft. I plan to distinguish <strong>content restrictions from unexplained errors</strong> and test ways to resume work from the last completed study.</p>
            </div>
          </article>
        </div>
      </section>`);
    const reflection = chapter(10,`
      <div class="am-synthesis">
      <div class="am-botanical" aria-hidden="true">
        ${picture(e,'study50/peony.png','')}
        <img alt="" width="437" height="583" loading="lazy" src="assets/authorship/study50/swan-line.svg">
      </div>
      <div class="am-reflection-lead">
        <h3>From studio practice to the workbench</h3>
        <p>I translated my judgments about line, color and composition into <strong>instructions a model could follow and artists could test and revise</strong>.</p>
        <p>I designed a Gemini skill to simplify brushwork while keeping lines that outline or connect forms. Artists can vary the palette with the sketch fixed to see how visual emphasis shifts.</p>
        <p>Explaining a rejection helped one painter see how the subject guided their brushwork. I see <strong>authorship</strong> in deciding when to follow a familiar pattern and when to depart from it.</p>
      </div>
      <div class="am-recall-set" id="authorship-swan">
        <div class="am-recall">
          <h4>A shift in subject<em>Swan Lake</em></h4>
          ${images('am-two',[
            ['swan-base.png','Digital study','The neck of one swan curves into a group of wings.'],
            ['swan-theatre.png','Theater variation','The arcs reappear as rows of seats.']
          ])}
          <p>I kept the theater scene for the way its rows of seats echoed the swans’ curved necks.</p>
        </div>
        <div class="am-recall">
          <h4>Value and color rhythm<em>Withered Lotus</em></h4>
          ${images('am-two',[
            ['process/lotus-before.png','Flat study render','Pockets of teal recur among the narrow shapes.'],
            ['process/lotus-after.png','Revised study render','A muted gray field takes the place of much of the teal.']
          ])}
          <p>The adjusted study was closer to the original in value. I kept the flat study because its teal linked scattered leaves.</p>
        </div>
        <div class="am-recall">
          <h4>Extending artistic practice<em>Mondrian’s Garden</em></h4>
          ${images('am-three',[
            ['p3-wall-horizontal','AI-assisted digital study','Small white marks cluster along a dark diagonal.'],
            ['p3-wall-underglaze','Underglaze','Wider intervals separate the white marks along the blue band.'],
            ['p3-wall-fired','Fired tile','A chain of white marks remains visible among ochre, olive and violet bands.']
          ])}
          <p>The value of the workbench extends beyond image generation. It helped me discover new directions within my paintings and develop them across media.</p>
        </div>
      </div>
      <section class="am-study-finding" id="authorship-iteration" aria-labelledby="am-continuity-title">
        <div class="am-cycle-heading">
          <h3 id="am-continuity-title">Continuity across transformations</h3>
          <div class="am-cycle-key"><p><b>V</b> Vertical</p><p><b>H</b> Horizontal</p></div>
        </div>
        <p>I transformed the image seven times, tracking whether visual elements <strong>kept their roles</strong> or <strong>took on new ones</strong>. I examined how these successive creative decisions shaped the work’s relationship to its initial state.</p>
        <div class="am-cycle-frames">
          ${reviewed.filter((item,i)=>i===0||item[1]).map(([file,step,,seen,alt])=>{
            const label=step?'Transformation '+step:'Original';
            return `<figure class="am-cycle-frame ${step?(seen?'am-cycle-h':'am-cycle-v'):''}">
              <button type="button" class="am-image" data-am-image data-am-label="${label}" aria-label="Enlarge ${label}">${picture(e,'study50/'+file+'.webp',alt)}</button>
              <figcaption>${!step?'Original':seen?'H':'V'}</figcaption>
            </figure>`;
          }).join('')}
        </div>
        <div class="am-cycle-insights">
          <div><h4>What seven transformations revealed</h4><p>The direction of each change <strong>did not directly predict resemblance</strong> to the original. Successive vertical explorations gradually altered the visual structure. A later horizontal exploration restored the <strong>original clustering and spacing of the flowers</strong>.</p></div>
          <div><h4>From two operations to infinite paths</h4><p>These seven transformations trace <strong>one of many possible paths</strong>. Every draft can start a new branch. Vertical and horizontal explorations can turn <strong>one painting into an open-ended series</strong>.</p><p>As artists refine a chance arrangement of forms across works, it can become a deliberate choice. <strong>Over time, working with AI can sustain an artist’s visual language and shape its evolution.</strong></p></div>
        </div>
      </section>
      </div>
      <div class="am-space am-future">
        <h3>Future directions</h3>
        <ol class="am-sketchbook">
          ${nextStudies.map(([title,body],i)=>`<li${i===4?' style="grid-column:1 / -1;padding-inline:7%"':''}>
            ${paperMark(i % 4)}
            <h4>${title}</h4><p>${body}</p>
          </li>`).join('')}
        </ol>
      </div>
      <div class="am-sources-inline am-end">
        <button type="button" class="am-text-link" aria-controls="am-references" aria-expanded="false" data-am-credits>Research sources and image credits</button>
      </div>
      <div id="am-references" hidden>${references}</div>`);
    const technology = buildTechnology({e,external,chapter});
    return [workbenchCover(),acrossMedia(e),research,workflow,technology,reading,composition,models,feedback,ceramics,sessions,reflection,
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

  function setup(article,listen,cleanups=[]) {
    connectStudies(article,listen);
    setupTechnology(article,listen,cleanups);

    for (const panel of article.querySelectorAll('[data-am-plan]')) {
      const caption = panel.querySelector('figcaption[data-full]');
      const controls = panel.querySelectorAll('[data-ink]');
      for (const part of controls) listen(part,'click',()=>{
        const active = part.getAttribute('aria-pressed') !== 'true';
        controls.forEach(b=>b.setAttribute('aria-pressed',String(active && b===part)));
        const paths=panel.querySelectorAll('[data-set]');

        paths.forEach(path=>{
          const selected=active && path.dataset.set===part.dataset.ink;
          path.classList.toggle('am-ink-hit',selected);

        });
        panel.classList.toggle('am-isolate',active);
        caption.textContent=active ? `Highlighted “${part.textContent}”` : caption.dataset.full;
      });
    }
    connectColorBench(article,listen,cleanups);
    connectLotus(article,listen);
    const workflowViews = article.querySelectorAll('.am-workflow-switch button');
    for (const view of workflowViews) listen(view,'click',()=>{
      for (const option of workflowViews) {
        const active = option === view;
        const panel = article.querySelector('#'+option.getAttribute('aria-controls'));
        option.setAttribute('aria-pressed', String(active));
        panel.toggleAttribute('inert', !active);
        if (active) panel.removeAttribute('aria-hidden');
        else panel.setAttribute('aria-hidden','true');
      }
    });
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
  // The four planes are spatial means from the saved encoder, in hundredths.
  const paintingRecord={"planes":[[757,146,102,59,52,245,-110,120,-100,-136,381,-429,-98,624,-84,-113,583,-244,617,-31,797,-471,-161,870,494,-233,-149,359,-1078,-175,-226,170,-293,-610,-80,-14,-612,-101,-536,319,-615,539,708,539,106,130,181,432,-113,-465,-474,741,436,-2,310,573,906,249,168,138,7,262,-15,-37,-49,197,582,468,648,93,106,-207,-132,-242,-256,-181,-574,-397,-248,290,123,510,40,-153,-449,-364,149,-660,-108,-583,-111,-790,-663,187,304,196,582,764,566,210,-363,464,853,669,995,290,744,682,190,50,78,-294,783,398,531,52,411,575,226,284,19,-73,561,516,332,306,-16,377,121,-170,228,-338,-216,-422,242,-340,540,584,312,76,-318,-718,108,-53,-157,-261,-169,-252,-50,-412,79,-723,368,466,311,791,180,448,506,573,508,-250,251,604,529,625,114,-138,338,-67,82,71,108,244,-4,-14,-232,-177,99,125,-462,70,-38,-337,42,-495,-370,-135,-317,-10,-172,-82,340,136,271,-554,-459,-483,-43,-433,-112,509,189,-111,331,128,641,210,486,169,263,-470,-406,183,189,617,64,374,872,334,-53,163,16,-417,535,599,252,513,621,412,301,694,73,72,-229,385,255,-215,68,6,-41,84,-15,250,331,452,179,482,369,-164,613,-215,-271,-719,-294,-607,113,4,149,34,-41,153,13,163,-633,392,9,231,-436,372,476,559,258,401,205,456,91,224,291,254,287,212,213,202,342,434,141,459,114,-308,610,140,-66,321,299,-27,-11,-61,62,-482,-333,-297,-233,-280,106,368,-186,-62,-99,-145,-226,-435,-331,283,-138,501,120,671,237,597,69,572,-472,100,-467,612,585,585,-151,621,747,483,642,197,270,-150,355,480,415,409,228,507,128,376,68,163,160,143,264,45,633,169,-84,263,-266,253,339,268,451,752,554,476,-225,43,35,-118,-353,512,82,-593,-189,30,449,231,386,413,656,695,-148,261,166,980,458,-287,511,522,-45,-273,471,131,414,30,287,259,511,546,104,570,208,87,266,388,-635,-176,45,-268,418,183,-454,-18,27,662,149,227,413,727,463,848,178,34,310,154,583,844,-240,227,-598,-456,601,-88,300,90,467,73,-627,538,-16,-57,164,351,210,510,-283,-629,0,810,522,736,202,306,242,327,257,168,198,-84,155,103,-586,281,376,-260,557,-254,-217,123,481,154,-66,432,-44,-450,220,-782,-64,-588,191,-671,77,11,-257,801,547,115,-119,404,560,249,207,521,-298,288,317,-52,-280,142,-310,456,-44,164,424,607,-34,277,456,484,299,160,-156,251,-310,35,-260,548,427,25,231,349,-858,372,600,70,348,-154,-571,480,486,683,138,593,-364,595,344,291,432,-40,229,1010,-274,289,31,432,-112,224,3,-330,-83,384,106,385,392,-112,118,89,487,-174,362,736,332,436,-154,-209,-114,759,-475,213,-179,405,274,-465,-47,-491,-690,-114,-593,125,-539,345,-816,-98,-462,-739,10,-372,-474,-896,-162,-531,317,-361,-686,-160,-773,340,62,-80,-561,-649,-839,-945,-1102,-487,-638,-369,700,743,248,291,-411,98,-81,334,-180,694,600,556,817,-333,524,-248,302,454,-328,-289,-23,669,287,175,98,-224,-404,452,510,517,-330,-311,-901,301,-543,-227,-693,-784,-154,-292,550,201,-396,36,165,57,318,28,-95,-614,-510,-744,-848,-853,-437,-710,454,653,283,513,-103,-233,112,-88,440,542,-139,727,276,424,553,476,709,641,-333,108,206,337,81,-236,244,54,639,651,178,829,440,559,297,453,278,-228,141,157,178,504,278,575,132,475,-324,235,423,-510,283,-199,2048,823,720,-62,246,507,730,470,185,140,704,713,166,569,618,735,572,260,717,-84,573,513,758,155,900,76,233,389,61,485,234,564,-141,613,675,-214,608,154,-132,662,843,-123,185,755,-44,101,396,378,209,510,562,-45,-63,-46,-158,35,997,742,610,289,-1013,280,46,-646,-446,-255,-288,412,-173,-399,-149,582,90,238,69,612,397,14,129,208,293,-214,2,319,-44,884,693,-70,641,70,360,502,483,504,517,-284,-24,443,-30,-39,-211,690,224,-288,218,-59,-534,185,60,-324,374,-560,516,426,660,809,530,380,-68,-162,215,970,540,87,-199,142,114,380,734,185,727,671,770,947,882,203,646,292,626,468,111,-226,257,112,624,-43,322,659,533,704,-254,-77,440,-125,463,536,156,540,96,-430,312,-328,-161,6,-426,535,292,-42,362,699,649,-718,135,210,655,79,-953,-207,-439,-38,-195,-659,-672,-94,-870,-238,40,705,363,395,865,197,296,536,918,315,-244,419,915,726,110,357,302,-375,59,690,-170,-36,-120,-246,184,119,43,131,-354,412,459,-73,-271,-53,369,155,242,-312,490,392,-289,347,575,530,-187,-216,-156,-130,865,627,57,620,-19,-75,506,135,82,253,-9,257,163,100,558,221,630,789,455,588,122,338,408,-174,786,20,-591,-22,-90,-68,-580,239,272,763,-256,615,-241,-22,563,-686,245,-2,150,312,338,-137,643,349,439,295,502,584,284,368,2,245,369,547,122,386,340,76,-32,299,78,350,504,536,746,434,85,287,-32,226,470,66,152,324,239,126,-239,31,205,-43,505,52,-206,-234,-348,293,162,736,-254,186,-284,124,501,58,-238,167,143,-511,342,699,765,352,-13,701,422,326,-51,114,670,-317,215,24,-237,151,267,305,-263,457,120,59,129,63,755,413,293,-39,801,-422,19,-196,-163,22,-203,-397,-801,-387,-1526,-463,-338,658,330,338,79,916,224,291,-187,512,-91,-531,45,-18,421,415,-25,376,662,857,393,817,81,-240,-451,3,277,-52,535,-197,464,291,494,238,-382,-894,-513,-1215,-1115,-510,-986,-7,-592,-4,-497,-41,6,-136,-450,-11,-11,-1122,-1188,-414,531,-66,209,333,-496,-348,421,-394,-121,-29,5,138,313,-306,7,366,-60,489,691,613,744,759,743,-2,751,186,57,586,209,361,-152,318,345,218,57,847,260,-49,-388,-541,-602,338,-424,-79,-458,-20,-107,151,273,-637,-180,-955,-831,-246,-604,-734,20,-143,-834,-312,363,388,1081,-288,1282,239,114,248,379,-230,180,102,409,433,421,478,252,419,585,304,748,583,-415,244,509,724,1044,-231,474,-120,314,185,-420,-61,-567,-916,-455,-731,-697,-1094,-454,-543,-165,-399,-796,-758,-454,-759,-564,-302,-450,-288,649,488,43,-1121,392,506,571,1124,470,114,4,341,236,-295,-24,351,-119,729,702,402,800,738,629,629,380,151,18,-311,-172,388,318,88,-111,902,-347,152,-287,-670,-400,238,-430,-449,-764,90,57,-138,-462,-571,-288,-393,108,3,-304,-533,-546,-418,-35,-725,-174,-261,572,465,-33,-163,143,-147,-43,56,197,-131,330,46,517,825,569,496,520,-47,443,-160,381,-94,-87,-89,-78,656,672,-199,-439,-502,-10,291,73,-514,152,155,-123,-360,1156,307,504,25,-860,-62,363,-580,310,-6,-19,53,-718,-251,385,1697,-318,365,94,550,-278,194,-236,-241,56,-286,-23,505,178,214,57,319,580,797,821,534,-64,695,492,203,-621,531,326,624,359,40,275,218,353,379,-440,-548,-475,-461,-141,100,122,-131,13,369,-285,16,-23,-52,-102,-3,-54,-127,-1327,-560,165,589,90,-68,740,140,208,-164,-19,284,-40,-458,-146,573,-68,-106,-263,-216,369,393,635,615,647,734,411,-60,-544,256,-10,-123,88,-586,-155,538,247,-357,113,-26,-137,-394,-27,61,222,-255,362,88,-238,-252,220,-161,305,-170,-590,211,-340,47,-762,-67,-224,-312,579,169,228,477,-102,313,86,46,560,-302,-745,31,-266,241,901,963,628,586,819,899,594,339,-833,-368,440,-56,-54,572,248,-383,488,528,-717,-491,-1009,-990,36,-614,2,-342,166,-381,-523,-498,56,-602,-833,-1225,-581,672,-191,44,-924,-6,-465,-673,232,-275,-101,-317,-88,-326,414,104,21,749,142,61,905,606,950,543,694,238,548,299,317,68,-196,-694,-540,-555,585,-674,285,-614,-496,-1065,-32,-331,-538,-466,234,319,-113,-319,-900,723,1003,394,407,806,-13,-507,-179,-559,385,-79,251,530,-13,-672,-137,168,577,150,194,-176,-285,312,168,-173,238,-113,667,951,790,791,536,381,389,623,460,186,-908,91,347,202,-148,364,-695,-234,292,62,605,559,52,155,518,293,-80,435,-873,561,372,327,556,424,324,82,269,150,536,636,447,177,-170,105,281,-221,249,-80,92,412,-106,494,418,17,505,-42,-148,-277,702,609,917,555,393,214,-131,57,-599,351,440,352,433,858,253,224,389,508,783,337,65,238,312,-4,651,391,573,839,-198,542,355,1025,-9,-10,188,429,629,369,338,587,-638,-684,194,164,-203,573,36,70,157,43,-4,444,440,91,453,416,662,609,618,461,470,317,580,399,-502,114,309,181,111,76,101,11,-208,308,719,528,-62,431,107,537,392,-62,440,367,276,15,494,374,36,-109,212,836,-17,661,374,472,69,-122,200,51,522,446,124,6,127,327,467,618,214,291,-192,-250,293,522,-104,38,-516,-410,229,-110,-314,340,451,869,276,535,650,135,401,709,857,334,183,125,896,266,428,185,566,363,427,86,203,262,-235,14,234,738,587,300,652,152,-206,-760,433,294,32,546,244,176,-28,392,369,75,398,3,19,-347,192,-153,521,214,396,188,85,661,296,175,540,375,169,688,398,191,327,13,509,485,492,358,403,475,57,607,425,385,765,-55,555,-202,-191,476,98,148,157,307,119,184,223,-610,360,186,227,506,-145,292,-51,35,229,169,106,64,105,-525,-953,-448,-788,-826,-692,-438,-591,-605,-221,189,163,227,203,539,399,580,131,64,154,554,788,145,457,391,263,127,408,498,67,397,959,-198,826,217,-21,153,160,103,321,17,-175,-520,476,-23,275,188,98,3,-189,-672,-505,-264,-358,-398,-140,-880,555,-62,431,-37,339,403,501,64,486,-145,-306,-641,-508,-244,-133,286,735,-258,177,272,366,251,515,281,205,378,198,307,1075,783,332,722,348,270,365,291,528,361,503,122,-245,-134,541,449,115,27,-102,-241,-387,-314,-863,-491,-404,255,-88,-184,-360,316,370,-100,-678,489,-209,-148,-280,-653,-206,-270,191,204,4,-462,-684,-312,572,276,209,293,271,568,388,458,-33,57,776,141,538,473,281,57,248,322,406,187,360,466,142,-395,531,282,179,302,-111,68,-625,322,197,-180,-214,210,-154,286,-242,-6,-54,576,45,-252,8,154,616,101,127,168,-246,-688,-638,242,520,489,253,161,336,36,187,81,364,277,269,577,53,236,-95,167,-17,112,117,-7,345,175,11,95,34,-548,178,276,-172,124,455,-318,-235,-36,403,461,513,762,385,233,14,-42,-207,504,-360,645,244,309,-152,-43,472,46,15,77,-465,-10,-598,-418,260,215,450,40,242,524,151,423,229,-38,-20,-333,-218,-333,-240,-548,-346,431,673,308,691,453,500,423,437,132,1,9,129,-125,141,310,578,88,238,-459,-1101,36,28,339,268,-330,93,453,-264,233,202,601,225,114,28,288,326,594,278,795,292,248,207,247,217,-24,350,466,281,76,-395,610,536,42,751,441,-187,49,569,261,659,557,-270,-41,40,95,58,287,-76,-40,-641,264,546,630,423,400,-65,-184,-394,-228,198,571,203,421,169,-212,128,-300,-560,-229,735,542,647,593,455,830,184,-32,113,92,237,300,518,240,140,-173,1,-165,690,572,697,201,252,-179,217,478,316,462,645,10,199,31,265,169,-85,-114,-830,59,537,346,-356,-87,555,528,-175,304,416,171,21,211,-204,-179,-518,-72,159,164,139,383,337,-326,176,-89,125,301,225,69,388,287,255,288,400,96,55,-49,703,747,310,577,-136,-99,381,123,172,625,327,-432,76,148,440,36,223,274,-580,246,246,-107,-58,79,344,383,-268,-333,265,356,90,388,111,-150,86,286,260,-174,332,634,-169,29,-260,53,189,102,388,169,54,114,312,254,253,249,-157,-166,427,527,296,-173,142,141,126,692,255,137,815,61,251,301,110,712,284,-64,-101,75,529,-83,-492,318,63,718,407,-250,68,-655,-614,92,-181,98,-34,-632,113,-478,423,401,288,599,-198,16,280,196,316,-89,273,141,119,503,382,84,-261,512,39,172,486,228,-161,-272,495,472,-19,-374,98,-601,-22,15,281,13,221,423,-51,243,779,562,187,-118,277,188,-58,90,362,-70,-117,324,-46,206,224,-298,468,146,48,564,545,-199,96,86,244,353,329,213,496,499,385,478,447,155,-24,-425,564,291,-449,311,-229,-125,265,365,56,498,424,-380,287,250,359,23,196,26,-410,47,149,155,-262,330,347,-14,142,377,539,574,329,-697,-547,-194,-87,510,456,-116,497,382,39,150,-113,34,119,349,28,392,200,351,239,502,386,258,181,827,377,-350,-309,104,-144,-251,434,463,-102,78,96,54,65,402,178,153,30,139,188,80,81,191,320,40,-345,237,-543,-241,-242,-392,-140,-17,394,-114,207,198,-18,454,-57,128,94,161,131,116,156,242,481,203,91,347,85,-263,360,195,-134,-541,286,-136,-246,-236,-46,600,329,469,153,524,-204,-28,355,510,388,205,150,176,129,-83,52,-580,-811,183,-508,-525,253,-9,290,-125,94,-280,43,-789,-326,-142,304,-15,-331,-286,-83,16,-399,266,217,113,189,286,120,308,259,408,384,107,-83,-108,-104,354,299,501,62,-202,221,270,320,218,59,-735,260,28,317,305,458,63,-1174,-696,301,278,-383,348,390,-125,531,-39,165,-33,221,183,583,-54,569,-304,904,-219,426,-204,453,71,12,-464,136,131,456,150,13,132,102,297,-52,47,43,-463,179,-101,512,185,-443,-443,527,697,239,602,274,452,42,138,606,209,207,93,-778,-238,3,145,187,-418,301,219,312,-32,301,143,88,346,437,123,-433,-749,378,-291,28,473,-126,-189,89,-359,227,297,485,347,270,463,156,463,324,-311,173,-28,283,-387,181,-153,-236,396,403,216,27,375,832,-45,643,232,368,360,216,319,61,-426,132,325,451,386,-21,519,-107,333,377,-284,-412,471,-248,398,-154,313,838,-495,632,122,55,176,43,310,257,85,355,438,144,435,299,375,90,251,175,-429,-786,-475,-297,-27,-222,-116,186,337,523,151,-631,-815,201,181,216,245,235,216,-167,251,171,-153,-446,312,-351,475,-358,97,44,-583,252,-140,-49,-148,-421,630,96,385,-126,772,-118,-344,158,550,320,160,386,107,274,121,-7,-95,-545,-138,495,-78,-227,408,-131,514,129,-218,248,269,437,4,207,397,99,209,9,146,189,-84,47,-533,292,-241,-207,106,-65,155,65,228,185,-544,-210,-421,0,224,168,109,681,110,-409,536,-10,-248,177,124,74,-82,53,58,20,75,-13,-182,852,21,-489,632,330,110,288,152,-692,43,-200,142,595,316,-72,845,181,98,255,37,380,177,-740,-309,259,-440,-81,185,162,-138,-440,-254,-315,76,188,119,-702,-976,-77,-514,573,531,218,306,60,119,307,195],[261,631,602,582,514,427,783,677,449,72,447,338,82,554,896,110,499,-266,146,-399,269,533,-187,-250,628,711,252,-47,-233,626,-406,237,149,-304,-329,-104,-42,153,225,-35,252,297,354,-414,-241,40,579,268,-98,-83,-133,-340,430,537,811,357,28,145,279,192,212,132,86,124,-96,348,683,-335,454,-114,672,-407,-15,198,-228,-260,-190,61,-258,337,-170,466,-524,160,-335,-337,256,-98,-411,-250,317,-188,188,-479,688,690,-113,584,190,-196,-495,537,660,600,509,-574,226,522,485,-40,773,496,223,248,331,540,48,503,51,597,278,514,-77,496,278,607,273,456,456,-79,259,247,30,330,449,615,134,768,372,617,575,-122,239,-161,510,500,402,-382,89,-559,371,629,-197,582,479,303,-84,686,761,578,216,79,197,859,90,593,207,-79,393,455,460,463,282,532,281,473,123,472,-60,507,-2,122,437,-57,239,453,466,214,494,640,-59,168,47,187,56,803,-181,-572,380,404,-250,467,876,-286,410,-440,-100,292,434,544,388,-158,-22,395,221,407,1138,-86,503,956,341,234,257,-1,478,475,308,335,218,369,24,341,569,344,363,253,605,719,360,490,258,234,536,239,50,435,167,174,762,597,481,906,415,-34,261,79,331,108,818,14,438,-370,135,793,161,412,24,-87,515,250,227,556,743,613,132,-266,263,293,369,-66,471,556,638,375,886,464,635,612,38,389,271,263,630,252,492,-222,-259,205,726,-268,-137,792,493,592,354,467,71,408,77,-260,-397,285,802,686,-3,610,424,152,-110,600,617,246,-173,263,180,524,492,690,716,254,57,84,764,266,29,-125,590,668,373,475,708,580,284,784,-251,336,730,329,490,319,158,672,219,338,503,-187,-22,552,430,454,179,-68,188,99,-209,560,204,124,703,-622,738,11,513,674,-119,780,567,806,-475,129,485,266,719,834,147,34,772,-24,327,83,426,215,505,520,300,435,741,419,619,449,-186,284,241,253,313,659,295,498,311,420,156,660,18,337,273,642,405,700,423,370,541,-325,-86,821,473,-446,92,657,1212,312,589,626,487,635,138,-213,230,1016,504,368,-22,617,785,372,614,104,551,236,375,667,346,399,471,331,521,216,283,9,78,236,650,165,361,106,91,658,262,385,401,250,143,355,71,517,373,-17,232,24,-40,339,289,172,-61,467,539,-244,188,522,587,311,514,-73,-46,716,-352,386,425,439,-107,57,673,-133,332,-190,135,708,612,731,640,536,582,576,1080,-167,221,552,327,348,278,63,564,924,814,551,470,-344,-260,297,-142,175,-209,-325,12,8,324,-659,282,-447,1059,294,1005,144,-448,652,394,-2,376,-436,69,-376,-354,-164,-162,-75,116,582,878,-187,259,0,-329,266,3,504,-170,462,13,-2,312,-203,557,630,-12,401,338,116,-124,242,-146,338,430,-17,228,-222,511,-197,-56,-626,93,408,-271,306,1075,275,827,535,1217,-479,-18,934,478,874,920,-193,438,681,539,716,738,1147,374,388,602,-249,181,-67,730,365,25,525,389,803,601,759,447,-173,430,477,463,653,87,-71,-283,544,113,540,605,275,783,846,1139,292,650,-400,-25,549,-33,211,329,-228,2,-534,-396,-145,671,613,827,731,257,-62,370,410,217,605,46,243,87,498,353,220,533,-160,375,617,483,383,530,-27,456,592,179,277,999,1216,668,401,267,420,426,692,617,357,67,83,546,-61,90,26,-89,235,-222,498,-324,570,533,-25,470,686,859,-377,805,271,395,432,311,84,461,284,606,1105,128,661,268,301,331,-177,61,324,459,465,255,733,744,367,37,341,449,695,434,407,644,421,50,623,939,516,150,651,942,313,680,799,480,750,194,659,363,642,379,463,645,639,750,215,692,322,1403,481,779,628,1168,263,204,195,287,783,330,571,597,408,883,-113,-6,424,882,252,586,833,995,373,752,475,412,823,406,204,926,539,643,242,225,388,113,46,112,584,19,630,538,662,157,586,749,646,-429,145,63,532,512,105,71,-519,403,466,560,138,669,605,-637,463,113,412,207,314,378,375,858,289,431,533,519,676,130,543,507,-4,505,405,795,865,869,265,58,216,249,382,-200,-215,-270,205,567,-18,497,246,65,33,-249,173,317,451,-274,411,404,454,185,106,591,-46,668,321,382,251,743,-559,-163,227,125,-421,883,794,484,821,618,672,372,440,557,552,215,-161,481,228,392,216,-22,277,524,217,94,564,972,585,227,486,-80,679,676,425,288,688,603,430,399,284,-173,84,274,712,239,477,801,255,817,254,385,619,815,-137,731,556,784,1006,-587,-65,304,61,-721,-65,405,-79,441,65,200,192,413,243,487,375,578,-51,106,727,428,548,291,308,513,-276,397,625,35,174,367,289,-44,715,437,178,235,4,146,-134,237,99,9,468,549,183,657,-402,198,737,399,716,707,884,758,1198,122,326,430,749,48,574,513,576,167,345,514,68,631,268,410,667,402,67,366,424,608,81,188,338,170,272,344,-4,222,381,466,109,366,503,393,401,1056,73,-206,107,199,24,455,378,375,46,267,393,263,650,86,602,577,335,215,97,-300,531,264,290,174,294,202,-279,86,369,220,338,627,-91,250,515,63,180,609,213,391,136,702,792,136,166,412,401,14,551,184,-28,763,-94,101,751,-150,907,-104,321,497,332,394,275,255,477,173,-61,578,638,359,556,567,721,526,509,229,526,662,265,272,64,-242,-374,451,341,546,-144,612,490,398,373,-593,-474,-946,-750,-1059,-1087,-250,641,-543,-886,-595,-420,-1095,-741,230,1060,534,584,550,139,621,-80,712,300,383,-40,487,73,-29,271,278,73,411,540,672,866,462,541,423,759,-48,669,19,-29,95,-101,-3,384,-403,585,-678,-98,37,-135,-341,-42,94,304,-256,-97,-163,-191,306,37,-282,22,-322,-561,-724,173,1528,227,-100,315,536,226,-166,332,1132,-217,378,355,67,-103,220,357,779,-139,365,401,378,508,662,627,439,416,-838,233,39,795,-33,-103,166,108,164,393,-144,13,-67,131,120,184,294,-404,-940,-121,-283,-310,-254,-360,86,184,-588,-286,-30,-141,-531,912,-574,-73,1815,715,677,99,173,25,453,237,596,375,352,-277,412,-557,262,730,428,727,261,532,648,436,-749,152,283,708,230,264,280,475,184,441,-380,390,-132,233,-1044,-313,-524,-431,-230,-185,-699,-142,-756,-91,-248,-284,-946,-374,-253,538,166,672,-129,-284,291,617,-198,579,-165,419,129,15,88,-58,217,371,307,73,195,335,524,400,678,819,474,506,163,272,474,532,-39,300,208,256,289,995,425,-71,-512,450,-189,133,-266,934,59,-209,-352,106,728,-376,-153,-138,-709,-491,-140,-206,634,543,718,-7,889,33,-92,-154,319,193,423,164,176,322,214,140,60,-235,299,613,791,284,783,219,318,295,-502,331,533,609,583,497,0,22,209,674,-186,-130,130,525,-485,765,480,54,658,11,402,274,-3,21,36,283,40,-282,-439,66,830,855,406,960,554,-302,375,523,151,555,456,396,-108,21,60,8,70,-322,308,249,357,532,113,203,566,375,112,-384,345,513,403,-262,338,37,444,743,219,-838,-128,-92,-107,407,381,294,150,687,-140,430,525,0,-227,280,142,191,-31,-743,-369,720,360,-257,-90,-272,138,-29,-307,-250,-170,251,1054,203,-154,318,-45,112,508,215,415,254,520,620,758,-18,81,-7,117,410,78,120,459,428,738,403,-234,-561,-615,26,121,966,-135,457,-1178,271,-152,-427,406,-687,-238,37,-416,101,219,-1206,-329,-602,-845,285,417,-149,349,277,639,-185,268,132,346,-775,181,201,439,515,142,363,362,368,-114,342,641,364,281,-224,535,-255,396,221,366,33,754,-58,49,-71,286,239,-522,215,973,-241,-614,-441,426,478,90,-451,-290,9,-22,-777,-458,-941,-202,-85,259,412,67,-276,476,-86,232,441,-120,280,311,727,54,-166,38,251,105,440,626,574,90,327,714,-276,391,-422,-472,-21,50,-974,-632,-429,273,-38,338,574,409,302,619,816,593,-406,187,867,283,1002,210,377,253,315,633,469,828,663,652,612,-45,52,373,172,174,168,70,261,31,207,185,132,35,470,256,257,525,427,459,501,677,707,952,-129,-7,568,872,961,270,569,719,594,614,375,-43,586,-63,1017,591,9,682,-6,-152,649,-12,516,888,-72,442,519,246,277,235,438,467,-719,-176,71,288,188,-14,-11,219,301,288,-67,250,205,180,406,-351,472,545,277,478,548,524,394,253,1,185,345,536,191,392,35,23,15,186,637,377,32,305,121,311,35,749,342,316,449,776,599,801,0,74,293,131,356,225,316,417,316,121,371,307,102,610,48,37,114,209,220,212,212,385,42,-537,734,365,319,406,439,612,197,476,-280,-55,388,478,338,198,283,123,70,-276,637,460,193,295,557,817,701,287,236,621,98,858,767,25,206,125,419,325,610,802,203,70,272,186,-346,289,356,423,-249,3,101,148,280,57,216,300,-98,-531,241,448,438,-21,583,453,-17,74,-188,595,484,346,641,174,422,523,763,485,477,54,50,516,43,9,354,727,601,643,47,746,39,252,-23,137,596,269,-55,-52,302,1238,-145,-126,-29,291,-36,295,-15,-57,197,-51,111,361,-259,283,-72,23,63,714,-458,160,795,778,784,-99,-134,504,166,435,168,141,881,375,338,70,203,613,393,260,641,540,319,127,753,145,401,-406,413,377,200,921,229,445,-13,102,225,335,-254,496,175,-46,323,592,69,-99,642,311,493,2,396,405,107,17,-166,-232,-131,304,-685,-784,-736,-73,78,313,556,599,401,373,504,729,587,651,433,378,169,161,795,322,129,381,285,206,443,-488,971,153,439,216,528,78,177,401,108,574,-445,62,317,578,116,30,34,177,250,-212,164,-718,-788,-23,-306,-761,-975,-365,-541,-279,-148,-877,-11,-243,-362,-1209,-143,-594,-434,-334,-57,-1007,-329,-485,-491,482,383,394,339,429,415,404,131,1,561,759,636,137,409,170,165,296,309,231,214,435,-590,21,226,37,195,288,242,-113,369,-326,-266,-635,-106,-523,-346,-628,398,33,89,-380,-138,-172,32,-150,-568,-118,-166,297,236,18,472,62,-259,14,-92,407,348,326,420,425,66,444,377,539,1229,331,-19,373,151,377,395,271,509,256,408,87,-508,-7,461,404,-21,395,-89,-25,110,-396,-188,-182,-567,-623,513,-381,-535,-75,321,88,180,241,303,-272,151,178,176,451,608,213,400,172,295,213,-412,266,191,113,437,511,307,91,381,469,472,680,638,512,522,311,468,714,510,147,-78,157,556,94,167,62,156,117,3,273,181,86,75,18,-91,270,194,-327,185,370,278,-305,-43,9,194,35,377,595,108,605,736,896,527,843,810,50,210,364,246,377,290,285,347,332,471,348,770,-179,-399,-172,-445,-401,220,-209,20,432,299,320,612,-501,3,301,294,153,208,307,346,-991,-83,451,290,305,444,354,148,-195,-1,-144,156,291,15,-80,340,-1099,98,217,515,278,-284,240,-134,-134,218,299,307,209,407,297,295,206,447,318,244,-448,-15,496,-187,88,1126,-80,212,72,182,-168,588,-317,405,268,-22,290,126,78,627,-513,303,-603,656,343,292,-639,-297,14,-360,417,810,141,-187,-110,-180,-444,84,-312,-85,-58,342,671,-259,40,-16,273,139,184,228,256,635,288,286,452,327,-457,674,560,139,436,470,23,323,237,416,54,215,-235,379,-2,173,185,54,302,-813,-402,10,371,653,34,-190,-227,94,-121,234,544,-403,656,215,-230,-177,58,207,269,648,66,395,587,-343,518,-300,337,286,240,66,429,459,169,383,222,-10,-158,110,518,492,448,506,-390,69,451,249,524,130,-80,7,133,90,93,-195,766,-503,-476,82,-185,490,185,406,343,-487,166,35,266,224,-491,18,-355,3,408,26,570,481,-124,162,259,191,-189,75,340,84,192,280,449,546,194,332,360,175,-57,656,1070,586,377,504,-171,374,240,450,703,-268,-203,304,406,12,-54,390,583,200,-223,135,-132,134,-162,287,-330,211,-154,143,-130,164,-484,187,97,-256,356,-90,-78,19,-318,-297,118,510,98,44,191,-15,274,235,337,170,194,370,253,89,405,695,428,469,444,559,-271,293,166,26,377,-62,-112,382,381,-133,167,-18,405,293,-762,131,-416,-338,-84,-128,442,-126,-222,518,-131,554,-289,14,75,-460,4,-178,523,-107,20,238,-274,155,123,-177,160,395,132,356,200,650,22,314,217,-209,294,27,580,563,346,-559,-126,275,118,124,101,318,-417,73,568,482,146,204,258,298,-136,36,-136,181,268,518,-37,332,578,411,477,493,-528,-96,184,-441,-57,295,112,536,437,490,79,485,118,-335,214,276,156,234,259,207,-13,484,355,58,-353,75,224,-424,216,315,-259,-44,134,470,257,330,-374,334,229,-386,228,232,215,53,-460,-323,264,367,-641,-200,269,16,-189,-95,143,-326,-221,-237,229,416,219,-206,-19,97,246,-261,288,-118,-280,99,129,31,471,305,494,397,162,265,255,56,203,587,815,35,85,-100,-632,551,-99,126,162,566,-573,436,212,279,-48,197,-88,130,-370,-78,-234,334,164,44,196,-22,-37,-235,-259,-415,-28,-16,24,139,-387,28,343,7,300,422,204,109,496,-42,381,199,400,202,157,225,463,209,440,-104,-282,285,209,107,-102,26,285,353,123,94,32,432,-544,-411,598,450,421,103,303,220,-592,-253,183,-203,355,-120,267,219,130,-344,298,173,-83,-119,184,4,328,-49,553,109,-165,154,370,-186,165,140,321,215,21,515,349,864,78,151,356,-420,337,-383,-184,-67,268,5,82,28,281,303,15,494,122,-48,-15,6,65,263,121,333,-665,-669,-194,-60,-231,-79,-237,327,-11,-392,301,-148,-268,57,-216,122,53,-368,303,-555,-129,-199,-123,-74,-24,-107,161,231,-51,128,48,-140,54,189,544,401,-348,-356,-403,-191,-622,66,-72,52,279,153,240,330,-677,-82,188,94,348,-232,163,202,-188,-86,141,456,-20,-37,-286,281,16,-850,79,-354,-57,-97,168,301,-71,310,7,-31,-111,66,243,272,-321,294,141,172,219,-108,399,263,230,-263,236,363,-167,374,425,-37,-368,128,136,152,329,234,118,231,-80,-239,378,127,537,180,316,298,-169,-365,383,-246,-697,234,-130,-278,-323,-223,-88,-332,6,-173,156,-256,-198,-163,11,286,87,-403,70,-176,-185,279,487,227,276,280,-95,-103,449,-441,-69,203,113,-16,724,29,-214,55,444,327,413,435,-227,726,400,-37,392,455,517,153,88,488,328,153,-44,54,-440,247,278,178,-325,-45,243,-76,304,-40,534,-39,633,-28,-187,241,-30,-316,60,-266,146,-12],[122,-134,-68,-52,83,1,-24,44,114,-394,37,238,-286,-84,-157,-590,-55,-396,-79,116,509,89,-145,-156,-61,-346,-224,467,18,-538,-27,302,226,-9,-303,612,-91,528,-408,-408,-309,-126,147,782,-96,-244,-654,512,-353,-101,-301,-119,-934,-133,-517,195,406,142,535,132,216,492,114,346,340,-199,3,-260,-211,25,193,527,-238,55,97,154,-53,223,15,-66,137,-121,388,354,382,-33,22,418,425,123,256,109,229,765,-649,-367,83,-335,175,-145,-288,-642,-468,-199,74,21,104,-336,-359,143,-521,-182,405,279,419,105,351,469,420,484,495,-470,233,-18,-174,297,-101,-31,-85,-14,77,9,485,-298,54,-296,120,-47,-356,171,-10,-284,-232,154,193,-109,-67,-149,1,574,-822,-392,-18,-343,801,317,201,-300,-336,175,-46,-227,317,-492,360,94,215,39,-286,429,58,356,261,337,380,724,525,-749,-146,-10,-67,-151,-21,12,-172,95,9,176,34,-99,-58,315,-101,-125,52,-114,-109,36,78,86,-79,210,-214,359,191,461,79,121,378,-413,51,164,-569,-683,-50,59,-208,-308,-251,-175,-148,354,-183,-311,113,369,180,451,477,429,344,306,73,-650,162,116,-149,133,-140,118,268,200,-273,-201,255,408,157,-148,15,27,-438,-73,122,55,20,207,-171,313,219,-100,-82,531,-784,-459,-266,157,262,-641,-106,-167,-70,-203,-45,-527,-143,230,-117,-43,99,464,-475,124,184,251,61,202,165,345,554,-545,349,382,-179,-181,-90,-281,211,38,-202,-6,-1,-390,-55,-356,-317,-48,-381,-224,195,134,300,373,-145,276,-36,-343,-429,61,-512,-95,-183,-50,26,-470,-718,-144,-433,1,-594,-129,88,-342,274,224,359,-2,149,397,356,432,113,340,276,429,478,-965,-397,-379,26,-528,-63,307,-170,67,-44,149,251,-206,-469,-33,-31,407,604,150,270,62,295,-375,88,-321,-872,-241,96,445,-676,-675,-434,-97,585,123,-606,-544,-395,-340,-204,357,-398,167,-42,-332,-125,-489,-218,280,391,157,345,230,355,324,797,-686,8,243,-410,-258,287,-358,-16,-348,-4,-209,383,-162,-705,137,-426,-129,55,-194,74,95,632,263,-623,-182,-652,-832,-114,295,-176,-166,-472,-99,240,-452,-332,-216,-34,187,-151,3,-139,-137,77,363,371,206,-117,149,384,414,337,377,301,259,-137,197,34,-236,-2,154,217,339,194,-6,28,408,-366,-149,313,261,254,68,66,32,83,-12,430,-671,-87,173,-106,-594,-270,-46,-816,-411,-362,160,117,705,-355,-566,238,-71,-103,-15,-152,248,-234,366,-367,103,149,616,343,353,343,426,-29,421,-115,-104,224,-246,-536,136,-164,26,-345,38,-403,404,22,92,525,394,-37,-70,183,460,488,293,-213,513,64,68,-232,200,-4,415,-611,84,310,349,-23,425,-672,-294,417,158,314,-291,67,-224,-402,62,-216,-203,328,-178,-117,209,-72,122,-75,206,75,23,0,-62,-283,380,50,-119,-268,168,-315,-46,-173,-506,99,-156,-170,-388,-94,-447,46,-344,-95,289,-690,537,-492,192,-111,158,-592,46,-65,-264,-512,148,-597,-490,-461,-299,-451,-404,-3,-461,-13,518,336,276,-248,-524,234,-162,-706,28,-671,-480,-184,62,-567,-502,-44,-169,-164,85,-17,-32,-169,-191,-175,-65,-130,-456,-119,-229,-128,-522,153,301,-432,312,98,-278,168,-126,232,-738,-246,-792,-30,-285,291,-208,-394,-288,360,-53,312,-70,-643,-353,-322,101,-176,13,413,-200,75,-585,64,-326,488,-276,-78,-342,-85,77,-67,-536,-131,-267,-186,-248,-385,-63,67,77,74,-139,81,111,-181,103,279,246,-233,126,-47,-139,113,137,75,-83,-2275,-1040,-288,-333,-672,307,-245,-74,87,-609,-290,6,244,-451,234,487,153,-518,-154,-484,-477,-282,-4,200,234,-174,-659,-515,-533,205,57,-153,158,-290,-184,-206,-275,-239,-2,-240,-427,-196,-310,-558,-81,-157,-74,253,-181,-121,-215,-66,-464,169,475,-303,-1855,-479,-153,50,-160,-297,-600,47,101,23,60,-14,-171,-76,-397,367,-340,-594,-328,-44,75,-461,-213,-293,47,366,98,-233,103,-43,122,-239,97,33,-167,488,625,581,342,42,-280,277,352,46,70,490,-194,-246,132,64,288,127,394,268,177,-15,-933,-47,307,-312,-56,538,-81,-203,-342,-190,-232,516,-240,94,6,673,185,57,-256,-277,-497,-413,-210,-80,341,-187,-210,-234,-55,-51,158,459,-50,213,-163,90,217,304,230,-54,180,127,20,-183,-54,206,682,294,251,227,79,119,126,268,669,222,-739,-159,-16,-399,-367,-48,-33,-24,-413,-115,-225,-762,-158,-239,-252,-20,-163,-141,154,37,117,-77,314,36,285,-381,-187,179,495,-67,-331,-184,203,48,341,355,149,273,-134,145,57,684,86,17,244,336,255,395,91,-97,385,-128,224,254,-5,104,-765,-92,-478,-98,-394,-189,-463,-668,228,-981,-414,-41,-187,240,-162,-533,131,-154,271,-394,-462,-168,401,359,-52,381,64,42,-146,-300,-112,512,1,141,143,-134,227,171,153,400,489,-232,402,215,-132,396,248,-109,282,161,498,243,140,396,457,-27,-550,-181,-153,-94,-294,-431,-236,-150,565,-359,-376,-655,-437,76,-383,-353,-200,72,-395,484,-275,122,-36,-161,-78,281,-72,-12,165,125,451,95,131,415,-22,184,130,386,-99,107,428,233,355,-557,-286,316,99,729,158,458,322,223,539,247,-4,-289,-163,-374,-399,-85,-388,-203,-83,220,-286,-275,6,-4,-115,123,-24,75,494,-458,-289,220,115,112,42,33,187,838,215,175,171,155,897,-68,-130,284,879,-173,271,752,74,563,-930,-39,210,621,351,276,22,36,96,112,340,180,17,-69,420,338,-791,-512,-315,-194,-416,-515,-1,-468,-426,-631,-81,-657,-221,-447,-422,-312,-179,-62,689,451,188,71,96,185,147,309,-107,517,156,457,443,-141,-96,272,908,594,746,1203,-1011,-637,-110,370,406,141,422,359,-326,-94,128,138,249,375,328,-526,40,391,-881,25,-231,-178,-335,-370,-442,-245,324,-300,173,-69,-118,247,352,-280,120,-466,266,-77,120,256,918,254,324,649,986,466,70,564,542,795,394,516,544,440,977,691,-889,133,69,-78,-1378,-602,271,-348,360,176,192,290,378,402,562,29,-145,636,-445,-277,-284,-563,-503,-164,-88,32,223,-143,239,-254,-223,-116,236,-152,-186,-89,295,-301,706,608,211,413,-25,859,758,398,357,1038,374,1025,399,652,1239,1113,578,318,432,-621,68,-246,-1376,-281,624,141,276,41,382,360,377,112,258,380,-188,96,-549,-207,-190,25,115,-74,-242,413,227,-514,-470,-264,139,-361,-527,-80,-122,-383,-107,-55,-126,211,1346,269,587,-47,911,421,763,410,377,182,928,-37,752,591,499,660,664,-892,-49,-751,208,213,-108,-108,-241,326,426,147,42,157,450,-9,379,758,-316,-590,-425,-61,-251,-264,-380,-73,6,-17,27,-337,-264,-273,-128,196,134,-681,602,834,267,-80,405,-235,290,-277,30,591,326,448,-249,613,1000,755,982,810,538,224,-3,-877,-881,-144,-43,555,470,99,120,231,464,223,268,135,411,465,31,62,-77,-235,-83,-14,-12,6,-329,91,-282,-190,-16,121,343,38,-475,159,-370,-615,-85,-141,398,208,745,-250,75,-8,148,483,-50,-36,34,49,165,-228,3,429,309,47,-893,-303,-45,-180,518,-215,324,115,84,470,216,538,-207,529,180,351,-387,-115,-635,-30,-159,-632,171,-107,-326,683,246,765,-554,-7,90,-393,-47,386,-212,-552,395,1152,411,-254,347,-564,509,762,34,-388,133,730,221,512,728,48,241,647,210,946,909,-94,340,235,-95,-44,230,-78,-144,202,318,182,-135,-367,-450,-170,409,-460,137,-108,87,-537,-295,-168,-46,368,-256,-420,-231,-657,45,-23,191,-92,12,490,90,774,1359,406,221,249,389,97,46,-510,290,-214,492,960,229,178,79,-49,254,1234,955,1173,-61,-37,72,16,154,57,130,476,300,467,-20,-227,-197,-173,680,58,-105,-456,-329,-555,566,-474,-11,244,-128,195,576,-110,-302,113,129,-454,544,-255,295,10,179,-160,402,297,129,-470,-749,-644,-240,190,35,-123,837,598,543,23,-247,74,588,320,551,80,170,150,367,-362,26,-144,-234,281,-95,-434,-346,19,823,-75,-175,-569,274,-149,-364,-250,-5,280,-468,-538,355,105,-388,-137,81,587,306,196,42,-157,328,-272,-301,34,87,-63,-702,-877,-153,-181,-379,-132,230,-50,118,-95,-268,-119,-349,-323,-523,-67,-137,-53,59,154,39,144,-8,148,-47,64,559,-139,-64,-725,-723,-238,-110,-544,-87,-338,-127,107,-630,46,121,-92,-275,-664,-510,-290,-198,-270,785,90,616,-33,349,378,-52,26,-422,-335,529,373,527,341,178,620,266,-84,-266,78,51,454,317,-151,374,492,158,554,156,522,193,391,-23,352,714,341,572,-847,42,112,-27,-242,203,509,347,495,-513,44,129,324,235,265,323,301,174,46,250,211,636,114,499,190,62,299,-297,582,23,47,30,180,414,277,462,-154,-217,32,-149,76,518,-145,164,614,-331,322,37,302,339,355,256,351,187,139,457,-922,-88,-334,-309,-166,-111,-202,-8,390,-596,62,289,499,-57,244,200,118,201,20,351,114,57,120,418,-163,350,172,294,396,170,21,212,574,657,360,409,227,276,-265,139,-297,-64,49,-89,465,135,237,110,437,191,343,154,68,329,132,117,-685,-312,-55,116,-157,-243,94,-62,431,-184,297,282,97,238,206,-62,85,94,-218,21,466,586,498,6,295,265,91,537,110,-586,571,350,575,112,330,-164,-48,235,107,311,172,312,639,100,158,224,507,214,280,257,371,700,459,206,476,489,305,-61,278,-414,-454,-25,-45,82,-247,-168,449,302,568,652,144,344,-22,50,281,211,384,65,53,234,124,155,117,92,595,369,158,376,-212,130,-119,177,388,212,271,40,470,-556,-39,-103,102,546,36,40,528,751,-16,-428,402,-12,-443,-563,-334,157,-96,315,159,-384,369,-97,68,233,729,-87,258,459,-57,-569,127,378,-4,58,167,232,-110,184,346,-23,405,440,135,400,-349,357,-64,73,332,561,148,224,317,239,631,759,94,397,197,-62,500,504,36,215,-157,527,937,-279,-119,-317,-201,-178,-417,-505,-515,-73,294,-606,-707,174,36,761,288,-503,-120,-120,296,-251,86,403,428,141,449,146,546,527,258,453,-267,89,-130,92,353,304,238,183,457,508,484,-96,546,130,-268,-57,379,114,362,571,-93,-393,-810,-210,-306,-277,159,-564,-31,-559,-619,-975,-329,-88,-86,-531,-336,343,-780,-177,3,-666,343,-875,-275,391,-235,217,161,505,2,172,287,240,629,226,72,25,153,281,293,224,493,205,145,200,-117,-122,-195,485,-329,465,-150,192,382,-165,470,380,-547,-652,30,307,-94,-156,306,-52,39,-60,-151,-411,-204,-45,-51,-259,-262,-425,-383,-237,-240,-348,-276,-263,-229,108,295,217,88,449,435,266,71,419,144,371,234,188,539,185,22,358,184,-34,-20,-181,-197,474,101,-66,458,217,68,491,-177,216,209,-236,-50,-184,-132,177,-317,124,122,315,-93,-86,-267,-63,-174,-620,500,-109,-643,-182,-558,-285,-660,58,50,437,399,479,200,26,221,437,251,322,366,145,-260,-660,-486,273,-72,224,-122,163,-48,-181,-64,553,-451,96,172,482,165,588,590,-6,-350,-549,12,-13,58,56,22,-320,312,-69,278,-272,-102,660,313,359,-37,21,-84,181,247,-158,182,322,15,141,286,96,292,319,341,305,348,239,177,-60,-1157,-366,-283,-171,29,-128,-1104,195,77,-194,-308,394,39,33,577,-52,403,402,182,918,-182,-58,36,63,-456,294,519,295,116,80,-471,-261,-34,177,-170,-96,139,-164,151,-186,-77,-250,-225,-459,-252,76,328,385,149,358,85,316,73,496,487,298,-492,-260,-138,-238,-29,520,-913,293,-166,-371,-166,672,-704,273,262,493,615,-80,78,62,-477,-722,-507,441,-277,-117,24,214,-28,-90,233,-98,165,663,72,-246,-14,352,-283,108,-267,-48,430,75,604,130,277,430,309,45,167,355,304,180,431,-40,-1038,-51,-111,204,-375,-137,-515,404,173,-143,-40,95,-133,176,518,403,241,453,629,395,-95,393,-475,-338,-427,-142,449,287,210,-23,-394,-513,-359,503,255,-60,-140,54,-267,379,565,-137,-191,-367,-537,512,431,123,290,-62,132,230,355,492,848,-678,-412,265,125,-424,345,550,-904,68,43,453,316,140,-541,688,127,244,148,65,555,-1124,-337,-667,251,176,-191,262,93,-47,496,-520,-236,117,-203,140,-45,-288,448,-308,-312,127,179,110,27,551,305,157,476,405,285,302,402,237,186,338,631,-642,-751,-217,-341,-230,-206,-239,-718,171,234,-67,33,562,-89,-170,214,438,316,443,509,-50,-120,212,434,-381,120,363,-365,233,-173,748,-324,137,-244,-29,-34,105,357,-38,-390,3,389,332,181,96,-243,336,119,422,315,62,234,800,217,349,409,-253,-215,24,-38,-342,564,398,-940,155,113,401,-334,-66,-404,400,407,-201,19,244,696,-26,-578,-96,-290,-110,-241,-142,10,68,312,-173,-321,167,349,-103,269,-320,-103,-225,-86,-94,-305,24,-191,-339,423,335,398,166,263,115,213,493,328,473,423,-268,-319,-478,147,-311,179,425,-750,-155,91,34,345,988,60,-54,232,170,388,305,410,251,-865,-482,-66,198,-126,200,-50,44,-32,-159,-300,416,-114,131,-113,-284,166,373,-174,26,36,369,-94,266,198,402,463,-110,400,232,440,157,423,172,664,-197,-159,118,-373,90,335,487,-533,322,307,-61,-326,193,-273,-176,390,149,307,482,265,-88,-269,-418,47,97,143,-55,-115,165,32,394,213,77,75,407,217,166,30,-577,-64,-174,-102,-40,-28,22,-147,197,567,310,101,223,448,209,268,403,344,-293,-282,-423,372,63,156,-385,-660,-118,-149,-17,-229,490,-331,-227,210,579,-132,357,653,362,-794,-78,-114,232,64,-122,-259,207,-35,369,136,-168,224,328,-638,-106,143,-544,66,-9,-150,-221,64,279,-41,448,435,123,244,390,381,137,248,418,465,-780,164,306,-116,94,52,-4,-222,251,247,75,335,523,267,-20,326,329,327,340,549,842,-135,-201,105,118,277,-245,-175,127,304,27,109,-51,139,103,291,-40,327,-432,-92,159,258,118,447,-200,78,308,128,281,362,23,274,334,572,215,162,332,-199,-12,-181,-122,-105,122,-673,178,398,8,-104,493,-391,-54,400,336,302,433,607,-719,-725,-338,-274,154,17,-278,306,210,530,408,71,449,-352,289,-142,81,220,-116,66,15,308,-284,110,17,292,368,347,404,278,309,497,240,534,541,283,203,-186,-277,546,19,36,176,-734,541,346,-226,44,-341,170,-163,362,360,273,353,271,751,-385,-98,-454,327,-140,-93,296,175,435,111,179,210,367,-122,-215,269,-153,-49,-61,124,430,-44,-61,259,-351,277,329,233,394,456,452,503,386,154,621,-858,-602,-110,233,85,312,-590,-814,334,254,191,48,734,389,-346,299,202,148,404,233,95,-412,-85,-183,278,354,7,-7,78,42,139,330,55,233,-201,-120,228,-401,16,-90,-167,506,-376,-89,177,79],[437,127,-50,-23,18,164,45,41,-27,204,-91,469,90,422,-46,-472,319,-663,490,-18,960,587,-90,306,84,-251,-4,469,-166,-1,-489,700,196,-408,207,311,-513,710,-42,-165,-376,227,286,930,342,-374,186,351,-295,34,8,-15,20,-161,14,281,645,-6,430,281,268,498,46,215,-68,694,450,10,256,-291,322,26,-216,30,-271,-9,-218,-256,-327,263,-22,358,-20,105,347,161,138,29,480,250,543,-163,185,1009,109,-371,543,151,-246,69,-316,125,221,486,347,3,600,-268,-219,-112,-110,-212,686,80,248,-39,69,432,104,111,42,478,-13,146,-226,91,-264,108,-82,-341,21,-218,-13,200,43,-144,25,335,-116,-40,136,-666,46,-125,-61,-44,-200,-304,-74,154,-360,-616,-69,124,154,659,691,140,-254,266,-203,-258,266,88,236,412,-39,463,184,61,223,324,-26,365,219,313,-116,90,-391,182,-489,19,113,-447,-34,-262,-263,224,-169,-85,-465,178,-228,51,49,-138,-148,-189,110,-245,-154,-527,-791,-73,282,270,24,266,413,-251,-247,-319,10,-146,-461,568,-35,-140,556,-33,-390,89,-366,-208,395,76,-57,414,299,473,114,291,-78,342,-12,97,-70,103,-218,-49,-96,-36,-80,-99,-52,532,23,261,57,291,-56,-38,19,-65,-68,-270,-252,-627,-363,133,15,601,-397,-107,-414,275,-225,-50,280,354,-3,238,-23,-243,-445,24,-230,72,-8,249,-30,-197,174,-178,-12,29,-43,78,21,50,614,134,-121,-183,-82,-342,-5,-11,-82,-401,-59,-186,-65,-370,-474,185,-606,-67,4,70,188,-203,152,70,-319,-657,-948,56,-227,100,425,242,-656,-293,33,541,-107,43,-280,-174,388,-173,269,438,53,-115,297,212,10,44,102,221,-101,86,124,173,-189,-261,104,-396,73,139,-62,79,-105,-60,-53,-26,337,347,67,836,65,-91,155,-48,-373,-98,-42,-545,142,-318,-718,3,-276,8,211,212,257,193,493,117,-96,-264,288,116,-217,-607,336,-184,15,-261,227,-155,154,42,168,43,82,-151,425,-174,-215,-177,-338,-65,294,-104,-636,-246,65,221,203,-93,-29,399,-178,257,227,-184,-36,-103,499,86,-146,481,-280,-665,-148,609,185,-251,-215,-323,-104,-232,-30,-291,390,226,-343,366,-81,-410,107,649,578,244,141,20,-14,143,-12,-156,103,-215,527,-39,-363,-71,-36,-148,171,-133,-181,187,94,-123,30,-141,-298,-24,-120,-270,-183,-596,12,-417,185,-803,-420,40,-31,-384,-517,129,-376,-193,-304,300,178,421,237,-104,-76,69,-415,18,-445,-16,207,228,-398,-96,155,324,-65,56,-180,-16,-342,108,353,184,249,-229,-322,120,-439,34,9,155,-103,-139,-154,-196,173,543,-211,263,-458,255,212,185,-320,99,183,77,-659,-628,-629,16,-631,322,-30,-598,167,222,-274,193,445,97,247,-188,464,-105,-189,143,-302,-204,35,332,-132,811,-272,413,-209,520,580,-332,501,234,-218,529,-98,11,-342,461,-424,325,45,-412,359,271,181,-431,313,-375,669,97,-170,513,162,275,-473,604,-321,210,239,105,-34,150,-379,416,431,-31,-233,-252,230,72,-96,200,-257,478,653,295,560,-276,385,-262,-179,210,-432,-179,-331,95,-39,-20,-28,-132,-438,-17,36,766,-308,102,-557,35,-123,-251,133,-476,90,-674,477,259,-668,203,144,-393,150,100,59,-510,453,-45,300,-303,-217,69,304,-195,-360,415,337,-524,-230,-72,-333,243,0,102,240,-105,-68,-15,599,23,363,66,-172,-39,106,169,40,-273,-2,168,-152,272,-140,91,143,209,323,-266,-2,78,-167,334,198,432,25,503,-224,-56,318,-284,-33,722,606,-187,57,-33,-136,476,640,-395,32,-98,263,-57,198,201,499,561,151,-361,212,-58,-167,59,589,-18,481,-186,-259,-164,-198,368,3,166,-397,391,377,-90,87,229,-142,390,-6,-307,-7,137,-191,-119,39,126,-201,31,-106,136,-240,-269,560,708,-334,-245,-118,104,-464,-291,-83,-438,5,-260,-353,-110,-143,-300,-42,291,-505,-7,-1,180,40,-197,25,-57,198,-84,-199,94,-86,321,413,-238,64,-98,-131,354,8,31,-36,270,-381,505,23,-179,-398,546,33,49,-283,-56,-441,406,-262,-104,187,-37,137,-212,134,141,144,493,-42,72,-271,292,-71,-95,-224,120,-309,382,256,-263,425,-53,-155,169,702,-285,323,-11,118,358,153,-299,89,39,198,295,-172,143,240,648,229,-82,517,142,206,58,-11,416,271,-64,2,51,241,212,-221,559,381,492,39,79,112,-802,428,15,695,519,-182,-36,4,147,119,-132,-236,288,-399,288,14,540,186,-58,522,-132,52,-90,508,39,-74,44,39,385,218,605,135,169,0,448,-71,113,-199,264,273,136,-19,307,-26,216,-78,472,-78,-435,-239,211,28,266,-167,-163,-295,324,446,5,-112,-396,427,-232,323,388,-65,618,120,-377,350,-33,-60,-219,226,-126,159,-1,142,235,239,468,123,-1,-124,207,51,-274,542,194,-275,164,239,200,-277,301,-148,-131,-55,650,-8,-47,698,-186,235,357,-84,500,304,-213,-178,-232,283,-189,123,-6,-243,-136,769,-285,-278,-257,-186,67,-166,-255,-429,-173,-112,371,191,98,265,86,-270,231,-227,66,175,-257,264,337,-112,420,5,118,-110,24,186,-166,3,-37,-311,-324,-526,89,-177,361,51,327,567,-137,-81,474,-252,249,111,254,-79,-231,-246,255,-184,-347,516,117,57,-425,-5,-134,-464,-469,-45,-42,-431,406,-108,-363,-218,-112,211,384,238,-268,351,-409,400,63,-177,85,517,-12,-111,283,-553,232,-517,-631,536,-228,-357,22,288,472,-67,287,126,-329,-31,202,345,723,-189,-150,-82,796,221,22,-386,-660,152,-88,59,-360,18,-529,-404,-162,120,-169,595,-35,386,-420,32,284,-415,570,-290,426,4,26,515,11,-337,298,657,119,-328,555,-66,-888,-336,-459,-62,150,36,6,-247,189,-95,85,486,-22,-206,77,-359,472,245,88,174,190,112,-377,212,-334,883,390,13,-138,-332,-30,-159,325,-239,-110,131,437,-254,-143,37,443,-217,354,349,589,-192,274,684,221,42,-150,-241,-14,10,210,-722,67,-623,-461,-349,-579,22,-268,552,133,85,204,118,11,211,266,542,727,-315,-152,-263,-187,193,-302,201,55,155,-177,277,332,217,-487,63,-320,-305,-16,-443,238,460,-230,194,47,-98,-245,73,177,-15,183,-210,10,13,62,495,450,121,176,128,-412,-642,2,-603,-781,-92,60,-15,341,404,179,234,15,434,-64,-281,556,-31,-14,167,54,193,258,-96,-371,633,-546,-197,117,119,-55,-172,263,-548,122,-207,400,-215,386,97,53,196,-19,662,613,-251,159,-154,369,389,49,193,134,-265,266,-193,-776,132,-221,-73,533,66,46,317,87,68,-155,-37,-61,223,121,395,863,128,-177,331,-206,-46,-64,-132,-276,614,-410,20,277,-267,-474,-121,-329,-168,58,386,566,714,-52,101,-129,350,-228,-551,321,-144,500,286,320,932,453,502,601,-206,180,554,-346,-561,-657,-565,152,221,169,-62,30,454,-76,112,209,97,370,-311,839,225,250,410,195,-176,556,-409,-379,-247,123,142,222,47,-182,-4,-165,-271,-22,-447,90,252,-139,289,-209,-441,-835,-366,-288,-422,-638,-429,-22,415,-52,-49,162,-522,43,266,-991,-826,-242,-47,154,401,65,9,475,191,-45,-289,592,-89,-292,-366,485,-300,57,-39,27,120,572,-80,370,489,74,-160,-411,32,-720,-128,443,-326,-252,460,721,520,-391,-89,-383,-417,-280,-343,-555,251,-106,-59,592,734,-121,-70,825,93,515,497,281,-260,455,652,187,355,190,-108,348,38,388,-414,-496,-275,-119,-26,832,403,418,-16,-188,35,292,82,82,-77,-208,-211,-235,-464,657,118,-397,-32,431,-465,558,51,-299,476,36,-34,-16,-388,-401,192,-270,-335,51,76,-653,118,461,-182,279,208,310,-510,261,728,-452,231,-26,297,-266,310,136,-268,340,51,-136,689,1124,335,-157,77,-242,134,162,-203,-94,931,-614,653,-633,338,-301,317,-665,377,-676,856,90,190,264,-19,-52,-379,-310,-647,-138,-155,-205,26,394,630,359,688,-99,-3,194,655,751,319,262,-111,29,812,-101,493,190,-79,763,-334,-6,326,-59,762,417,202,51,96,250,-267,361,-39,-129,118,-464,390,467,-179,282,-235,323,903,247,450,232,-173,-326,-257,-2,-359,537,-462,890,-383,-390,-654,269,151,-55,84,-160,66,108,50,133,-583,635,214,-82,352,9,84,169,-302,81,102,-255,3,-160,-60,-232,79,150,419,-142,141,-244,-209,-79,-201,120,-275,-46,-22,294,-416,-56,-285,-149,608,115,144,-395,-115,-37,195,-454,-230,-100,168,105,-108,347,27,114,-28,194,98,29,-140,368,-503,171,-60,20,-71,721,147,253,-145,26,-440,-19,-38,328,27,309,328,80,-33,-184,363,154,663,315,-269,-136,-169,0,-6,174,320,136,308,-259,230,517,111,220,-569,75,-542,-643,-581,-18,-487,-574,301,188,155,53,-59,-87,-86,387,14,-76,141,594,-140,188,-115,-89,246,12,301,196,117,-199,-174,200,-9,-182,518,-94,-260,-303,20,-576,-31,-164,-37,315,24,260,-244,33,-15,11,119,-82,789,561,54,76,-47,233,-342,-460,156,297,380,-328,469,474,350,140,-246,-117,-225,-439,89,-224,-440,-42,98,381,-83,568,294,142,151,41,162,68,-252,-32,-420,181,-123,-356,56,47,-126,-148,13,534,302,236,109,-38,-177,56,27,-89,-16,90,-152,677,322,224,240,277,-88,-379,-319,172,667,720,544,25,-61,341,46,-17,268,415,-369,-154,362,364,-44,-71,-1,345,49,131,117,-124,-66,-373,-180,124,76,884,207,435,227,-4,394,257,-249,318,209,-44,-112,11,-178,237,-212,-260,-216,9,-111,-126,452,-474,-11,206,175,7,76,334,336,477,-249,-20,489,101,-42,197,14,190,265,167,-307,317,92,9,141,352,-14,684,444,-184,-332,346,-176,-181,-265,-562,318,-473,545,-322,-62,495,474,-270,194,39,-201,-606,-144,-587,-350,-319,-143,-694,-107,-48,-1,179,292,188,57,83,-302,224,-273,172,-488,467,254,131,310,-110,448,-68,252,266,-79,296,-222,100,174,91,-58,-10,483,-130,-78,505,-242,279,-376,-102,-58,117,350,-89,-477,691,-180,-267,-287,63,373,250,-10,495,-187,215,-740,400,157,15,62,248,6,535,449,-22,-455,-251,43,-44,406,204,-75,115,59,341,158,-123,191,-20,-25,312,86,237,73,717,89,-245,-135,194,2,-57,-365,161,-347,247,-356,-59,-545,-32,-97,-87,-302,-240,42,-92,476,265,-344,-191,-567,-136,460,181,-11,50,213,-4,68,20,322,44,128,405,-43,-148,-318,9,-27,-162,-76,-26,217,-12,-257,-6,-149,43,-41,260,-54,-12,353,-425,678,-78,-263,-104,57,638,-247,-173,-142,192,-134,38,-217,307,-260,239,-38,-242,108,-270,-344,99,-316,136,-221,-478,9,-7,234,127,206,428,-63,14,114,-170,-184,50,70,70,-203,-330,-90,179,344,58,221,448,620,744,264,4,196,113,-100,-329,644,175,91,454,160,-43,-566,85,323,350,-43,-413,167,-120,-412,-164,-55,157,190,-101,-74,-183,7,-78,-391,187,177,270,206,142,-43,71,215,69,-184,91,409,173,84,-138,773,663,655,13,420,-143,71,120,-481,475,-150,176,457,222,16,302,232,230,-90,174,-104,-28,-47,-441,-319,-40,-133,224,328,-24,385,244,-43,-191,-359,-248,276,-111,195,-31,-82,454,28,-30,-39,41,749,164,206,129,144,-379,260,-167,579,-109,373,205,-179,-34,-154,336,-172,115,492,461,153,128,215,-186,-47,-316,428,341,66,513,-155,-521,468,352,-126,95,-725,-368,-750,-57,-520,-143,-418,96,-266,-13,-148,30,0,-415,-39,-297,-47,557,200,-100,66,21,157,65,259,-219,878,-35,84,211,-17,58,-255,43,479,173,-227,136,498,-96,-27,238,444,-44,-147,-230,294,193,147,-242,111,-126,38,133,-515,-119,-470,-13,-453,164,322,-250,-29,46,242,50,-11,-22,-82,-48,-116,300,131,-5,362,101,-138,-70,381,145,-228,-106,446,-59,-26,-137,76,-374,-109,255,-213,178,-70,367,401,405,145,391,272,380,-128,255,673,321,139,-279,-183,-150,-230,661,226,92,-141,-418,-281,-208,91,116,-56,-625,-2,-355,114,11,153,-397,-463,-123,407,49,59,-52,-176,-200,-50,247,114,-182,67,513,148,474,-47,403,59,-140,128,276,-7,-3,-431,10,344,153,149,81,-147,108,-274,220,-55,54,278,-423,358,90,-451,34,-361,538,-149,405,105,-171,-104,-203,264,-181,-284,-70,405,-301,194,129,135,421,95,232,-89,242,352,147,98,-232,62,-242,213,-43,-311,75,-445,431,-39,184,-152,318,294,241,360,89,373,268,427,160,-639,480,60,7,-173,150,509,-189,-138,384,-141,-343,-75,-604,-156,-528,52,426,322,-414,140,371,-116,243,-117,-339,1,229,163,50,-274,56,58,349,33,-351,609,386,45,-253,62,152,1,265,78,233,-166,109,-444,488,-3,509,-156,-102,-74,259,-5,30,146,-219,25,51,-345,131,-182,213,-543,-381,-168,56,327,-105,20,63,-279,-151,-141,-28,-267,132,-440,126,291,32,138,-113,-178,-133,-251,-46,-85,-139,451,-73,-76,66,12,-120,186,262,-38,198,-36,510,384,433,131,109,31,175,104,50,300,-300,63,-612,-133,-36,-126,-334,-58,-84,179,-400,111,-202,226,-368,-242,-532,185,58,-241,-404,103,-173,-400,30,229,12,-143,9,-68,89,-127,267,-176,-86,887,-286,241,-125,263,311,300,35,38,277,-120,43,-134,-103,-24,49,77,-6,137,-166,-139,-107,-210,80,189,166,268,-32,249,-235,-155,-56,118,-153,272,116,212,92,328,-432,111,-277,133,-245,-21,-545,145,305,173,-237,-272,-216,36,0,-255,-294,441,-503,-131,507,102,-124,93,-145,164,318,-263,480,125,486,-125,-127,579,-50,133,-66,-36,-277,329,-431,262,-181,-118,-168,207,-293,228,278,-276,-34,338,-326,-366,-316,-47,-134,-350,262,-156,-448,259,-463,117,275,-354,25,-41,201,-255,-230,-89,-560,478,367,549,-29,342,-342,-364,679,138,291,-298,658,861,464,111,-24,44,44,-111,116,455,-160,67,-54,435,262,-505,314,-116,-21,101,-161,-510,303,-352,322,-306,446,136,-270,96,-6,-269,77,-92,-114,83,145,331,300,43,111,161,496,-332,72,741,-87,-111,33,-324,48,41,-236,-136,-250,223,2,-518,222,-101,-9,231,233,59,-20,-123,-34,165,-224,-465,-20,-369,643,-192,-99,341,-454,218,-144,81,-28,-564,370,-288,324,-312,386,-113,-162,-330,389,251,80,144,124,238,316,226,443,500,368,912,-168,-9,586,317,293,-70,-109,8,137,123,-358,158,560,-232,40,-86,-165,-82,-205,674,-117,211,-660,-311,8,-83,360,-227,207,208,-458,24,153,9,-280,-15,-126,188,83,-391,137,214,-466,11,-106,59,-83,127,40,147,84,316,112,316,93,346,-160,147,479,223,171,-551,270,-352,-290,162,144,652,944,-416,-199,-65,-327,-71,-375,182,104,-100,-546,1,390,154,-64,-546,-20,-69,-3,104,381,-60,-625,280,-645,338,161,-213,210,17,-387,277,-60]]};
  // Each symbol identifies a technical component. The original artwork stays in the case studies.
  function atSymbol(key) {
    const paper='#fffdf6', green='#53938b', mint='#acd6c7', rose='#eaa4ae', lilac='#b9a6c7', gold='#f3cc71', clay='#b06158';
    const grid=(x,y,colors,s)=>colors.map((c,i)=>`<rect x="${x+i%3*s}" y="${y+Math.floor(i/3)*s}" width="${s}" height="${s}" fill="${c}"/>`).join('');
    const icons={
      input:`<path fill="${mint}" opacity=".66" stroke="none" d="M12 43Q-3 16 33 9T82 17Q102 47 61 52Z"/>
        <g transform="rotate(-7 41 28)">
        <path fill="${paper}" d="M14 6L65 5 66 48 14 49Z"/>
        <path fill="${lilac}" stroke="none" d="M18 10H62V43H18Z"/>
        <path fill="${gold}" stroke="none" d="M18 28Q20 12 43 20L62 11V43H18Z"/>
        <path fill="${green}" stroke="none" d="M18 38Q23 26 37 30T62 23V44H18Z"/>
        <path d="M30 42Q47 30 36 21M37 34Q27 24 25 29T39 34" fill="none"/>
        <path fill="${rose}" d="M37 24Q24 23 29 16Q36 9 38 16Q45 10 45 17Q48 24 37 24Z"/></g>
        <g transform="rotate(11 69 34)"><path fill="${paper}" d="M58 23H81V49H58Z"/><path d="M62 28H77V32H62Z" fill="${rose}"/><path d="M62 34H77V38H62Z" fill="${gold}"/><path d="M62 40H77V44H62Z" fill="${green}"/></g>`,
      gemini:`<path fill="${rose}" opacity=".34" stroke="none" d="M6 40Q-1 15 36 6Q75-3 86 38T6 40"/>
        <path fill="${mint}" d="M14 13L65 6 70 37 18 45Z"/>
        <path fill="${paper}" d="M20 10L77 15 75 45 58 44 49 52 47 43 17 40Z"/>
        <path d="M28 20L48 22M27 26L57 29M26 32L44 34" fill="none"/>
        <path fill="${gold}" d="M64 2Q65 17 82 21Q67 22 62 37Q61 22 47 19Q62 17 64 2Z"/>
        <path fill="${rose}" d="M24 31Q23 38 32 40Q25 40 22 48Q22 40 15 39Q22 38 24 31Z"/>`,
      regions:`<path fill="${gold}" opacity=".45" stroke="none" d="M10 10L81 4 74 49 15 53Z"/>
        <g transform="rotate(-4 45 28)"><path fill="${paper}" d="M16 7H72V47H16Z"/>
        <path fill="${mint}" d="M19 10H69V44H19Z" stroke="none"/>
        <path fill="${rose}" d="M19 10H52Q45 26 32 27L19 29Z" stroke="none"/>
        <path fill="${green}" stroke="none" d="M38 44Q65 34 57 10H69V44Z"/>
        <path d="M19 30Q38 29 57 12M23 10Q20 20 40 22T67 43" fill="none"/></g>
        <g transform="translate(55 23) rotate(8)">
        <circle r="16" fill="${paper}"/><path stroke-width="4" stroke="${clay}" d="M12 11L25 23"/><circle r="14" fill="none"/>${grid(-9,-9,[rose,rose,gold,rose,gold,mint,gold,mint,green],6)}</g>`,
      paths:`<path fill="${mint}" stroke="none" opacity=".62" d="M4 41Q15 5 52 4T86 31Q68 59 4 41Z"/>
        <path d="M12 41L23 11 61 12 79 41" fill="none" stroke-dasharray="3 3"/>
        <path d="M12 41C23 11 61 12 79 41" fill="none" stroke-width="2.5"/>
        <path fill="${paper}" d="M9 38H15V44H9ZM76 38H82V44H76Z"/>
        <circle cx="23" cy="11" r="3" fill="${rose}"/><circle cx="61" cy="12" r="3" fill="${rose}"/>
        <path fill="${gold}" d="M42 35L65 4 72 9 49 40 38 45Z"/><path fill="${paper}" d="M38 45L42 35 49 40Z"/><path d="M63 7L70 12M40 42L42 43" fill="none"/>`,
      train:`<path opacity=".39" fill="${lilac}" stroke="none" d="M11 9Q50-4 75 17Q99 40 54 52Q-1 54 11 9"/>
        <path fill="${mint}" d="M12 35L47 24 80 34 47 51Z"/>
        <path fill="${rose}" d="M11 26L43 15 79 24 45 41Z"/>
        <path fill="${paper}" d="M12 16L44 4 80 15 45 31Z"/>
        <path fill="${gold}" stroke="none" d="M19 16Q34 9 46 13T72 15L45 27Z"/>
        <path d="M28 16L45 13 56 17 66 14" fill="none"/>
        <circle cx="28" cy="16" r="2.6" fill="${green}"/><circle cx="45" cy="13" r="2.6" fill="${rose}"/><circle cx="56" cy="17" r="2.6" fill="${lilac}"/>`,
      render:`<path fill="${gold}" opacity=".44" stroke="none" d="M2 35Q7-1 38 6T88 21Q97 51 41 52Q15 51 2 35"/>
        <path d="M28 11C46 11 31 28 53 28M26 28H47M25 45C44 45 34 30 50 30" stroke="${green}" stroke-width="1.9" fill="none"/>
        <rect x="8" y="5" width="19" height="11" rx="2" fill="${lilac}"/><rect x="5" y="22" width="20" height="11" rx="2" fill="${mint}"/><rect x="8" y="39" width="19" height="11" rx="2" fill="${rose}"/>
        <path fill="${paper}" d="M46 9L83 10 82 47 45 46Z"/><path fill="${mint}" stroke="none" d="M50 14H79V42H50Z"/>
        <path fill="${green}" stroke="none" d="M50 36Q61 27 78 30V42H49Z"/><path fill="${rose}" d="M50 21Q60 29 77 19Q67 40 50 37Z"/>
        <path fill="none" d="M49 36Q60 34 73 22"/><circle cx="65" cy="20" r="4.2" fill="${gold}"/>`,
      mask:`<path fill="${rose}" stroke="none" opacity=".39" d="M15 6H77L85 42 11 52Z"/>
        <path fill="${paper}" d="M13 12L67 6 70 42 17 47Z"/>
        <path fill="${green}" stroke="none" d="M17 15L64 10 66 39 20 44Z"/>
        <path fill="${gold}" d="M27 29Q41 10 57 24Q57 38 40 37Q26 43 27 29Z" stroke-dasharray="3 3"/>
        <path fill="${lilac}" d="M50 32L78 4Q86 3 82 10L54 36Z"/><path fill="${paper}" d="M50 32L54 36Q48 43 37 40Q43 38 44 34Z"/><path d="M54 28L59 32"/>`,
      verify:`<ellipse cx="45" cy="28" rx="40" ry="22" fill="${mint}" opacity=".55" stroke="none"/>
        <g transform="rotate(5 43 28)"><path d="M13 6H56V49H13Z" fill="${paper}"/>${grid(17,10,[mint,gold,paper,rose,green,mint,lilac,paper,rose],11.6)}</g>
        <circle cx="62" cy="32" r="15" fill="${paper}"/><path d="M53 32L59 38 72 25" stroke="${green}" stroke-width="3.8" fill="none"/>`,
      record:`<path d="M8 42Q1 12 49 4Q97 9 85 45L53 51Z" fill="${lilac}" opacity=".43" stroke="none"/>
        <path fill="${gold}" d="M13 10L32 8 40 14 75 11 71 45 14 47Z"/>
        <path fill="${paper}" d="M23 15L66 4 72 37 31 47Z"/>
        <path fill="${rose}" d="M30 14L64 12 63 42H30Z"/>
        <path fill="${mint}" d="M11 22L79 18 72 47 16 48Z"/>
        <path d="M30 35H40L54 27M40 35L56 41" fill="none"/>
        <circle cx="30" cy="35" r="3.2" fill="${paper}"/><circle cx="54" cy="27" r="3.2" fill="${gold}"/><circle cx="56" cy="41" r="3.2" fill="${rose}"/>`
    };
    return `<svg viewBox="0 0 90 56" aria-hidden="true" stroke="#66465b" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${icons[key]}</svg>`;
  }

  function buildTechnology({e,external,chapter}){
    const repo='https://github.com/Sophia-Yang-926/authorship-in-the-making';
    const probes=paintingRecord.planes.map(()=>`<div class="at-plane">
       <canvas width="56" height="53" aria-hidden="true"></canvas><i></i></div>`).join('');
    const nodes=[["input","Image sampling","Canvas"],["gemini","Gemini skill","JSON"],["regions","Region analysis","CIELAB"],["paths","Path editor","SVG"],["train","LoRA training","PyTorch"],["render","Cloud rendering","ComfyUI"],["mask","Masked edits","Alpha mask"],["verify","Verification","CIELAB"],["record","Version history","JSON"]];
    const part=new URLSearchParams(location.search).get('part');
    const initial=nodes.some(([id])=>id===part)?part:'regions';
    const panelState=id=>id===initial?'':' hidden';
    const map=nodes.map(([id,name,tech])=>`<button id="at-tab-${id}" type="button" role="tab" aria-controls="at-view-${id}" aria-selected="${id===initial}" data-part="${id}" tabindex="${id===initial?0:-1}"><span class="ax-drawing">${atSymbol(id)}</span><span class="ax-name">${name}</span><small>${tech}</small></button>`).join('');
    return chapter(3,`
    <p class="at-intro">I built the workbench in <strong>JavaScript</strong> and <strong>Python</strong> to connect image analysis, composition editing and cloud rendering. It turns proposals from <strong>Gemini</strong> into editable paths and links each ComfyUI draft to its inputs so artists can trace how their decisions changed the image.</p>
    <div class="ax-guide"><span>Select a component to see how I built it. The dashed line marks the optional adapter.</span>${external(repo+'#readme','Browser code and training records on GitHub')}</div>
    <div class="ax-diagram" role="tablist" aria-label="Workbench architecture"><svg class="ax-edges" aria-hidden="true" width="100%" height="100%"></svg>${map}</div>
    <div class="ax-readout">
     <section class="ax-panel ax-input-view" id="at-view-input" role="tabpanel" tabindex="0" aria-labelledby="at-tab-input"${panelState('input')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How the workbench measures color coverage</h3>
        <p>Brush texture can split a single passage of paint into many shades. To measure how much of the painting a color occupies, the workbench first reduces and lightly blurs a copy of the study. The original stays available for rendering.</p>
        <p>I use <strong>k-means</strong> to group pixels by color, even when they lie far apart. Each pass assigns pixels to the nearest group in RGB space, then updates each group’s average color. Dividing the group’s pixel count by the total sample size gives its share of the image.</p>
        <div class="ax-snippet"><code>features.mjs</code><pre><code>share: +(count[i] * 100 / w / h)
  .toFixed(1)</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="ax-swatches">
         <div class="ax-pixelview">${picture(e,'studio/white-flat.jpg','A color study of green and ochre rectangles with white blossoms.')}<canvas aria-hidden="true"></canvas></div>
         <div><b>Color coverage</b><div class="ax-samples">${Array.from({length:6},()=>'<div role="button" tabindex="0" aria-pressed="false"><i></i><span aria-hidden="true"><i></i></span></div>').join('')}</div></div>
       </div>
       <p class="at-note">Hover over a swatch or tap it to see which pixels count toward its bar. Each track represents the full image. The palette omits near duplicates, but the calculation includes every sampled pixel.</p>
       </div>
      </div>
     </section>
     <section class="ax-panel ax-gemini-view" id="at-view-gemini" role="tabpanel" tabindex="0" aria-labelledby="at-tab-gemini"${panelState('gemini')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How a composition proposal becomes an editable sketch</h3>
        <p>A proposal needs to describe what a form will do and where it will go. I wrote instructions for Gemini to compare the original painting with the color study, identify relationships to preserve and propose a new arrangement or a new role for a form.</p>
        <p>Gemini returns the description and path coordinates together in <strong>JSON</strong>. The browser checks that each point lies within the canvas before drawing the sketch. Keeping the coordinates separate from the text lets the artist move a contour without rewriting the prompt.</p>
        <div class="ax-snippet"><code>api.mjs</code><pre><code>const parts = await generate(
  key, textModel,
  [{text: task}, inline(st.source),
   inline(st.flat)],
  {responseMimeType: 'application/json'}
);</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="ax-meta"><b>How the proposal describes a change</b><code>lotus-replay.mjs</code></div>
       <div class="ax-lotus">${picture(e,'studio/lotus-flat.jpg','Flat color study of Withered Lotus.')}${picture(e,'studio/lotus-horizontal.png','A horizontal exploration of Withered Lotus.')}</div>
       <dl class="ax-json">
         <div><dt><code>retained</code></dt><dd>The proposal keeps the green shapes and pale lines of Withered Lotus.</dd></div>
         <div><dt><code>previousRole</code></dt><dd>In the painting, the lines outlined leaves.</dd></div>
         <div><dt><code>newRole</code></dt><dd>In the new composition, the leaves become islands and the lines trace currents.</dd></div>
       </dl>
       </div>
      </div>
     </section>
     <section class="ax-panel ax-regions-view" id="at-view-regions" role="tabpanel" tabindex="0" aria-labelledby="at-tab-regions"${panelState('regions')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How the workbench distinguishes a stroke from a patch of color</h3>
        <p>A thin line may define a form, while a spot of the same color may simply be part of the texture. To decide which marks need their own editable paths, the workbench groups neighboring pixels by CIELAB color difference and examines the shape of each region.</p>
        <p>I start with the number of main shapes. For smaller shapes and fine strokes, I take the square root of each count so that dense textures have less influence on the path estimate. Edge patterns, hatching and the artist’s instructions refine the estimate sent to Gemini when it redraws the guide.</p>
        <div class="ax-snippet"><code>guide-analysis.mjs</code><pre><code>r.depth = size[r.id] /
  Math.max(1, r.perimeter);
r.span = Math.max(dx / w, dy / h);
r.compact = size[r.id] / (dx * dy);</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="at-structure">
         <div class="at-maps">
          <figure class="at-study-input">
            ${picture(e,'studio/white-flat.jpg','A flat color study of Mondrian’s Garden.')}
            <figcaption>Input color study</figcaption>

          </figure>
          <figure class="at-lines">
            <canvas class="at-map" width="480" height="454" role="img" aria-label="Color regions with the narrow strokes retained"></canvas>
            <figcaption>Keep the linework</figcaption>

          </figure>
          <figure class="at-fields">
            <canvas class="at-map" width="480" height="454" role="img" aria-label="Adjoining areas of color with no drawn outlines"></canvas>
            <figcaption>Large shapes only</figcaption>

          </figure>
        </div>
        </div>
       <p class="at-note">The diagrams show how the same study can guide a sketch with individual strokes or just the main shapes.</p>
        <dl class="ax-measures">
          <div><dt><svg viewBox="0 0 88 44" aria-hidden="true" fill="none" stroke-width="1.2"><path d="M13 31 Q18 11 35 18 T72 9 L74 13 Q59 33 34 22 T17 34Z" fill="#59988a" stroke="#316b65"/><path d="M47 4V16l-3 -4m3 4 3 -4M47 40V28l-3 4m3 -4 3 4" stroke="#9b435e" stroke-width="1.6"/></svg><span>Thickness</span></dt><dd>Area divided by perimeter estimates thickness. Fine lines enclose little area for their length.</dd></div>
          <div><dt><svg viewBox="0 0 88 44" aria-hidden="true" fill="none" stroke-width="1.2"><path d="M13 31 Q18 11 35 18 T72 9 L74 13 Q59 33 34 22 T17 34Z" fill="#59988a" stroke="#316b65"/><path d="M13 35v6m61 -27v27M13 38H74l-4 -3m4 3-4 3M13 38l4 -3m-4 3 4 3" stroke="#9b435e"/></svg><span>Span</span></dt><dd>I compare width and height relative to the canvas. The larger fraction tells me how far a mark extends and helps rule out dots.</dd></div>
          <div><dt><svg viewBox="0 0 88 44" aria-hidden="true" fill="none" stroke-width="1.2"><rect x="13" y="9" width="61" height="25" fill="#f5e7da" stroke="#a9637c" stroke-dasharray="3 2"/><path d="M13 31 Q18 11 35 18 T72 9 L74 13 Q59 33 34 22 T17 34Z" fill="#59988a" stroke="#316b65"/></svg><span>Fill ratio</span></dt><dd>I divide the area by the area of its bounding box. Curved strokes usually leave more empty space than solid shapes.</dd></div>
        </dl>
       </div>
      </div>
     </section>
     <section class="ax-panel ax-paths-view" id="at-view-paths" role="tabpanel" tabindex="0" aria-labelledby="at-tab-paths"${panelState('paths')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How moving a control point changes the render guide</h3>
        <p>To keep a contour in place when the canvas changes size, I store each point as a fraction of the canvas width and height. The browser multiplies those fractions by the new dimensions to draw both the editable SVG and the PNG guide.</p>
        <p>With line guidance enabled, Canny detects edges in the PNG. ControlNet uses that edge map to guide the placement of forms in the render. Moving a point changes this map without changing the prompt or the color reference.</p>
        <div class="ax-snippet"><code>path-editor.mjs</code><pre><code>const d = style.smooth
  ? lineD(points,w,h)
  : 'M ' + points.map(([x,y]) =&gt;
      [x*w,y*h].join(' ')
    ).join(' L ');</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="ax-points">
        <figure><img width="512" height="896" alt="A gray composition guide for Withered Lotus." loading="lazy" src="workbench/samples/lotus-archive/horizontal.png"><figcaption>Original guide</figcaption></figure>
        <figure><svg viewBox="0 0 512 896" aria-hidden="true"></svg><figcaption>Editable path</figcaption></figure>
        <figure><img width="512" height="896" alt="Raster guide"><figcaption>Raster guide</figcaption></figure>
       </div>
       <div class="ax-axis"><span>Point position</span><input aria-label="Horizontal position of the middle point" type="range" min="7" max="93" value="51"></div>
       <p class="at-note">Hover to pause, then drag the yellow point. The guide updates as you move, before a new image is rendered.</p>
       </div>
      </div>
     </section>
     <section class="ax-panel ax-train-view" id="at-view-train" role="tabpanel" tabindex="0" aria-labelledby="at-tab-train"${panelState('train')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How I trained a style adapter on my paintings</h3>
        <p>To carry my brushwork into new compositions, I trained LoRA on captioned views of my paintings. Full images show the arrangement of forms. Close-ups preserve the spacing of strokes that can disappear when the image is reduced.</p>
        <p>The VAE encodes the image on a smaller grid. CLIP encodes its caption. My PyTorch script adds known noise to a sample of the image encoding, then asks the model to predict that noise using the caption.</p>
        <p>I square each prediction error and average the results so larger errors weigh more. Training updates only the <strong>LoRA weights</strong> in the attention layers. The base model stays fixed, so the artist can vary the influence of my brushwork or turn it off.</p>
        <div class="ax-snippet"><code>training/lines.py</code><pre><code>noisy_latents = scheduler.add_noise(
    latents, noise, timesteps
)
loss = functional.mse_loss(
    predicted.float(), target.float(),
    reduction="mean"
)</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="ax-meta"><b>How the encoder represents a painting</b></div>
          <div class="at-pair at-inspector">
            <figure>
              <div class="at-original" tabindex="0" role="slider" aria-label="Sample the original with the arrow keys" aria-valuemin="1" aria-valuemax="2968" aria-valuenow="1">
                ${picture(e,'studio/white-original.jpg','White blossoms crossing a grid of green and yellow paint.')}<i></i>
              </div>
              <figcaption><em>Mondrian’s Garden</em></figcaption>
            </figure>
            <figure>
              <div class="at-planes">${probes}</div>
              <figcaption>Latent channels</figcaption>
            </figure>
          </div>

          <div class="at-key"><span>Channel mean</span><span>Negative</span><i></i><span>Positive</span></div>
          <p class="at-note">Move across the painting to follow the same location in each channel. The colors show the sign and magnitude of the encoded mean at that position. Together the channels preserve spatial relationships on a smaller grid.</p>
          <div class="at-caption"><b>From the training caption</b><q>Small white blossoms overlap the seams of unequal sage, yellow and dark green rectangles.</q></div>
       </div>
      </div>
     </section>
     <section class="ax-panel ax-render-view" id="at-view-render" role="tabpanel" tabindex="0" aria-labelledby="at-tab-render"${panelState('render')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How the renderer balances color and structure</h3>
        <p>Artists may want to change a composition while retaining its palette. My Python service builds a ComfyUI graph that routes the reference image through IP-Adapter and the sketch’s edges through ControlNet. Each has its own strength control.</p>
        <p>Turning off line guidance routes text directly to the sampler, bypassing ControlNet. The artist can still use a color reference and the optional LoRA while leaving the layout open to reinterpretation.</p>
        <div class="ax-snippet"><code>study_adapter.py</code><pre><code>if strength == 0:
    sampler.update(
        positive=control['positive'],
        negative=control['negative']
    )</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="ax-meta"><b>Simplified render graph with both guides enabled</b></div>
       <div class="ax-wires">
         <div class="ax-lane"><span>Model weights</span><em>Stable Diffusion</em><em>Optional LoRA</em></div>
         <div class="ax-lane"><span>Color reference</span><em>CLIP Vision</em><em>IP-Adapter</em></div>
         <div class="ax-lane"><span>Drawing</span><em>Canny</em><em>ControlNet</em></div>
         <div class="ax-lane"><span>Text prompt</span><em>CLIP</em><em>Conditioning</em></div>
         <div class="ax-funnel"><svg viewBox="0 0 80 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C56 60 42 80 80 80M0 100C56 100 42 80 80 80"/><path d="M73 75L79 80 73 85"/></svg></div>
         <div class="ax-out"><b>KSampler</b><i>VAE</i><strong>PNG</strong></div>
       </div>
       <p class="at-note">KSampler removes noise in successive steps under the selected conditions. The VAE decodes the result into an image.</p>
       </div>
      </div>
     </section>
     <section class="ax-panel ax-mask-view" id="at-view-mask" role="tabpanel" tabindex="0" aria-labelledby="at-tab-mask"${panelState('mask')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How a local redraw preserves the surrounding brushwork</h3>
        <p>A soft edge can help new brushwork blend into a painting, but blurring a mask spreads it beyond the selection. I multiply the blurred mask by the original so the transition stays inside the boundary.</p>
        <p>For each color channel, the browser takes the difference between the new and original values, multiplies it by the mask weight and adds it to the original. It reopens the PNG before saving and checks that every pixel outside the selection still matches.</p>
        <div class="ax-snippet"><code>region.mjs</code><pre><code>after.data[i]=Math.round(
  before.data[i]+alpha[n]*
  (after.data[i]-before.data[i])
);</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="ax-meta"><b>Cross section of a mask boundary (schematic)</b></div>
       <div class="ax-bound"><span>Outside the selection</span><span>Inside the selection</span></div>
       <svg class="ax-alpha" viewBox="0 0 490 150" aria-hidden="true">
         <path d="M15 18H468 M15 72H468 M15 126H468" stroke="#ddd2c7" fill="none"/>
         <path d="M242 6V140" stroke="#866f7a" stroke-dasharray="3 4"/>
         <path d="M242 126V72L271 40 299 23 326 18H468V126Z" fill="#a9d6c8" opacity=".53"/>
         <path d="M15 126H159L187 121 215 104 242 72 271 40 299 23 326 18H468" stroke="#a45878" stroke-width="2.6" stroke-dasharray="6 4" fill="none"/>
         <path d="M15 126H242V72L271 40 299 23 326 18H468" stroke="#206d68" stroke-width="3" fill="none"/>
       </svg>
       <div class="ax-bound ax-legend"><span>Blurred mask</span><span>Final blend</span></div>
       <p class="at-note">Outside the selection the weight is zero, so the original pixel remains unchanged.</p>
       </div>
      </div>
     </section>
     <section class="ax-panel ax-verify-view" id="at-view-verify" role="tabpanel" tabindex="0" aria-labelledby="at-tab-verify"${panelState('verify')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How the workbench compares two drafts</h3>
        <p>To isolate the effect of a setting, the workbench changes that setting and reuses the other inputs. It checks the settings returned by the renderer against the source draft and flags unexpected differences. A new seed, for example, would also change the starting noise.</p>
        <p>I divide each draft into a grid. At each scale I compare two versions of that draft with different amounts of Gaussian blur. The CIELAB color difference at each pixel captures fine marks at small scales and broad shapes at larger ones. Each cell’s share is its sum of differences divided by the total at that scale.</p>
        <div class="ax-snippet"><code>contrast.mjs</code><pre><code>return cells.map(v =&gt;
  sum ? 100 * v / sum : 0
);</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="ax-meta"><b>Comparing contrast at different scales</b></div>
        <div class="ax-scan" tabindex="0" role="group" aria-label="Use the arrow keys to follow a region across both drafts">
          <div class="ax-field-row ax-fields-header"><span>Draft</span><span>Fine marks</span><span>Forms</span><span>Broad areas</span><span>Mean</span></div>
          <div class="ax-field-row">
           <div class="ax-scan-art">${picture(e,'sequence/bowl-light.png','Same guide and seed, lower reference weight.')}<i aria-hidden="true"></i></div>
           ${'<div class="ax-scan-grid" aria-hidden="true"></div>'.repeat(4)}
           <span>Less influence from the color study</span>
          </div>
          <div class="ax-field-row">
           <div class="ax-scan-art">${picture(e,'sequence/bowl-final.png','Same guide and seed, higher reference weight.')}<i aria-hidden="true"></i></div>
           ${'<div class="ax-scan-grid" aria-hidden="true"></div>'.repeat(4)}
           <span>More influence from the color study</span>
          </div>
        </div>
        <p class="at-note">Move across either draft to compare the same area in both rows. Darker cells account for more contrast. Averaging the shares gives each scale equal weight, so fine marks have no extra weight just because they are numerous.</p>
       </div>
      </div>
     </section>
     <section class="ax-panel ax-record-view" id="at-view-record" role="tabpanel" tabindex="0" aria-labelledby="at-tab-record"${panelState('record')}>
      <div class="at-study ax-detail">
       <div class="at-text">
        <h3>How a draft keeps its revision history</h3>
        <p>An artist may try several edits to the same draft. A timeline alone can make these parallel experiments look like successive revisions. I store how each version relates to its source so the artist can retrace each branch.</p>
        <p>The browser assigns each draft an ID. A revision points to its parent and copies the plan as it stood when the edit began. A comparison names the baseline draft and the setting under test. Decision notes stay attached to the draft the artist reviewed.</p>
        <div class="ax-snippet"><code>app.mjs</code><pre><code>id: crypto.randomUUID(),
parent: d.id,
plan: structuredClone(d.plan),</code></pre></div>
       </div>
       <div class="ax-proof">
        <div class="ax-meta"><b>Revision and comparison links in the project file (schematic)</b></div>
        <div class="ax-tree">
          <div><span>Source draft</span><code>id</code></div>
          <svg viewBox="0 0 80 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 75C48 75 25 36 79 36 M0 75C48 75 25 114 79 114"/></svg>
          <div><span>Local revision</span><code>parent</code><code>plan</code></div>
          <div><span>Controlled test</span><code>controlled.sourceId</code><code>controlled.field</code></div>
        </div>
        <p class="at-note">Copying the plan preserves the composition at the time of the edit, even if the artist later redraws the sketch.</p>
       </div>
      </div>
     </section>
     <p class="at-fail" hidden>Data preview unavailable. Reload to try again.</p>
    </div>`);
  }
  function setupTechnology(article,listen,cleanups){
    const host=article.querySelector('#authorship-technology');
    if(!host)return;
    const get=s=>host.querySelector(s),all=s=>[...host.querySelectorAll(s)];
    const {planes}=paintingRecord;
    const limit=(v,max)=>Math.max(0,Math.min(max-1,v));
    const point=(ev,node,w,h)=>{
      const r=node.getBoundingClientRect();
      return [limit(Math.floor((ev.clientX-r.left)*w/r.width),w),limit(Math.floor((ev.clientY-r.top)*h/r.height),h)];
    };
    const color=v=>{
      const a=[250,245,233],b=v<0?[21,95,99]:[140,50,81],t=Math.min(1,Math.abs(v)/1000);
      return a.map((x,i)=>Math.round(x+t*(b[i]-x)));
    };
    const origin=get('.at-original'),boxes=all('.at-plane');
    boxes.forEach((box,i)=>{
      const ctx=box.querySelector('canvas').getContext('2d');
      const bitmap=ctx.createImageData(56,53);
      planes[i].forEach((v,j)=>bitmap.data.set([...color(v),255],j*4));
      ctx.putImageData(bitmap,0,0);
    });
    let x=0,y=0;
    function probe(a,b){
      x=limit(a,56);y=limit(b,53);
      const idx=y*56+x;
      const panel=get('.at-inspector');
      panel.style.setProperty('--u',(x+.5)*100/56+'%');
      panel.style.setProperty('--v',(y+.5)*100/53+'%');
      origin.setAttribute('aria-valuenow',idx+1);
      origin.setAttribute('aria-valuetext',[(x+1)+'/56',(y+1)+'/53'].join(', '));
    }
    probe(23,19);
    const arrow={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
    listen(origin,'keydown',ev=>{
      const d=arrow[ev.key];
      if(d){ev.preventDefault();probe(x+d[0],y+d[1])}
    });
    for(const node of [origin,...boxes.map(b=>b.querySelector('canvas'))]){
      const move=ev=>probe(...point(ev,node,56,53));
      listen(node,'pointermove',move);listen(node,'pointerdown',move);
    }
    let disposed=false;
    cleanups.push(()=>{disposed=true});
    // A demonstration is only a pilot for the actual controls. Stop the clock
    // outside the viewport and yield control for the rest of a manual edit.
    function demonstrate(node,frame,interval=42){
      const reduce=matchMedia('(prefers-reduced-motion: reduce)');
      let onscreen=false,hover=node.matches(':hover'),manual=false,id=0;
      let elapsed=0,previous=0,painted=0;
      function tick(now){
        if(!id||disposed)return;
        if(previous)elapsed+=Math.min(90,now-previous);
        previous=now;
        if(now-painted>=interval){painted=now;frame(elapsed)}
        id=requestAnimationFrame(tick);
      }
      function refresh(){
        if(id)cancelAnimationFrame(id);
        previous=id=0;
        const run=onscreen&&!disposed&&!manual&&!document.hidden&&!hover&&!reduce.matches&&!node.matches(':focus-within');
        node.dataset.demo=run?'running':manual?'manual':'paused';
        if(run)id=requestAnimationFrame(tick);
      }
      const io=new IntersectionObserver(entries=>{
        onscreen=entries[entries.length-1].isIntersecting;
        if(onscreen)hover=node.matches(':hover');
        refresh();
      });
      io.observe(node);
      listen(node,'pointerenter',()=>{hover=true;refresh()});
      listen(node,'pointerleave',()=>{hover=false;refresh()});
      listen(node,'focusin',refresh);
      listen(node,'focusout',()=>queueMicrotask(refresh));
      for(const e of ['pointerdown','keydown','input','click'])listen(node,e,ev=>{
        if(ev.type==='keydown'&&ev.key==='Tab')return;
        if(ev.target.closest('input,button,svg,[role="slider"],[role="button"],canvas')){
          manual=true;refresh();
        }
      });
      listen(document,'visibilitychange',refresh);
      listen(reduce,'change',refresh);
      cleanups.push(()=>{io.disconnect();cancelAnimationFrame(id);id=0});
    }
    demonstrate(get('.at-inspector'),ms=>{
      const u=Math.round(27+19*Math.sin(ms/1850)),v=Math.round(26+14*Math.sin(ms/1130-.52));
      if(u!==x||v!==y)probe(u,v);
    },85);
    async function inspectStudy(){
      const art=get('.at-original img'),study=get('.at-study-input img');
      art.loading='eager';study.loading='eager';
      const [{samplePlate,inspectStructure,depthFor},{componentHex}]=await Promise.all([
        import('./workbench/guide-analysis.mjs?v=adaptive10'),import('./workbench/color-lab.mjs?v=adaptive10'),
        art.decode(),study.decode()
      ]);
      if(disposed)return;
      const scan=inspectStructure(samplePlate(art),samplePlate(study));
      const {w,h,regions,labels}=scan.regions;
      const lines=depthFor(scan.summary,['Keep the linework.']);
      const fields=depthFor(scan.summary,['Use only a few large shapes. Remove all lines and outlines.']);
      if(!fields.planes||!fields.minimal||lines.planes)throw Error('Inconsistent drawing instructions');
      // The guide request suggests a path budget. These are local diagrams
      // of that instruction, never represented as generated sketches.
      const n=w*h;
      function mapRegions(canvas,selected,core){
        const ids=new Map(selected.map((r,i)=>[r.id,i]));
        const colors=selected.map(r=>componentHex(r).slice(1).match(/../g).map(v=>parseInt(v,16)));
        const out=new Int16Array(n).fill(-1),queue=new Int32Array(n);
        let count=0;
        // Keep only thick interiors for planes. A thin branch can share the
        // same component label as a much wider patch of the same pigment.
        const interior=(p,id)=>{
          if(!core)return true;
          const x=p%w,y=Math.floor(p/w);
          for(let v=Math.max(0,y-core);v<=Math.min(h-1,y+core);v++)
            for(let u=Math.max(0,x-core);u<=Math.min(w-1,x+core);u++)
              if(labels[v*w+u]!==id)return false;
          return true;
        };
        for(let p=0;p<n;p++){
          const id=labels[p],j=ids.get(id);
          if(j===undefined||!interior(p,id))continue;
          out[p]=j;queue[count++]=p;
        }
        if(!count)throw Error('No color fields in diagram');
        // Spread from the remaining interiors until no gaps or old edges remain.
        for(let k=0;k<count;k++){
          const p=queue[k],x=p%w;
          for(const t of [p-w,p+w,x?p-1:-1,x<w-1?p+1:-1]){
            if(t<0||t>=n||out[t]!==-1)continue;
            out[t]=out[p];queue[count++]=t;
          }
        }
        if(core){
          const votes=new Uint16Array(colors.length),temp=new Int16Array(n);
          for(let pass=0;pass<3;pass++){
            for(let p=0;p<n;p++){
              const x=p%w,y=Math.floor(p/w);
              votes.fill(0);
              for(let v=Math.max(0,y-2);v<=Math.min(h-1,y+2);v++)
                for(let u=Math.max(0,x-2);u<=Math.min(w-1,x+2);u++)
                  votes[out[v*w+u]]++;
              let j=out[p];
              for(let i=0;i<votes.length;i++)if(votes[i]>votes[j])j=i;
              temp[p]=j;
            }
            out.set(temp);
          }
        }
        // There is no stroke layer. Every pixel belongs to a filled region.
        canvas.width=w;canvas.height=h;
        const ctx=canvas.getContext('2d'),bitmap=ctx.createImageData(w,h);
        for(let p=0;p<n;p++)bitmap.data.set([...colors[out[p]],255],p*4);
        ctx.putImageData(bitmap,0,0);
      }
      const broad=regions.filter(r=>!r.fine&&r.area>=.012).sort((a,b)=>b.area-a.area).slice(0,fields.target);
      mapRegions(get('.at-lines canvas'),regions.slice(0,lines.target),0);
      mapRegions(get('.at-fields canvas'),broad,4);
      get('.at-maps').classList.add('at-ready');
    }
    const diagram=get('.ax-diagram'), tabs=all('[data-part]'), edges=get('.ax-edges');
    let selected;
    function drawLinks(){
      const frame=diagram.getBoundingClientRect();
      if(!frame.width||disposed)return;
      const mobile=getComputedStyle(diagram).getPropertyValue('--ax-mobile').trim()==='1';
      const cells=Object.fromEntries(tabs.map(t=>{
        const icon=t.querySelector('.ax-drawing').getBoundingClientRect(), label=t.querySelector('small').getBoundingClientRect();
        const x=icon.x-frame.x+icon.width/2,y=icon.y-frame.y+icon.height/2;
        return [t.dataset.part,{x,y,top:icon.y-frame.y-3,bottom:label.bottom-frame.y+5,left:x-icon.width*.52,right:x+icon.width*.52}];
      }));
      const routes=[
        ['input','gemini'],['input','regions'],['gemini','regions'],['gemini','paths'],['regions','paths'],
        ['paths','render'],['train','render'],['render','mask'],['render','verify'],['mask','record'],['verify','record']
      ];
      const marks=routes.map(([a,b])=>{
        const s=cells[a],t=cells[b],v=Math.abs(s.x-t.x)<2,d=t.x>s.x?1:-1;
        let path='',tip='';
        if(mobile&&a==='input'&&b==='regions'){
          const y=s.top-6,u=t.x-6,z=t.top+2;
          path=`M${s.x+7} ${s.top+2} Q${s.x+7} ${y} ${s.x+24} ${y} H${u-18} Q${u} ${y} ${u} ${z}`;
          tip=`M${u-3} ${z-4} l3 4 3 -4`;
        }else if(mobile&&((a==='render'&&(b==='mask'||b==='verify'))||(a==='gemini'&&b==='paths'))){
          const x=s.x+(d*4),y=s.bottom-2,u=t.x-(a==='gemini'?15:0),z=t.top+2,k=(z+y)/2;
          path=`M${x} ${y} Q${x} ${k} ${x+d*18} ${k} H${u-d*18} Q${u} ${k} ${u} ${z}`;
          tip=`M${u-3} ${z-4} l3 4 3 -4`;
        }else if(v){
          const x=s.x,y=t.top;
          path=`M${x} ${s.bottom} V${y}`;
          tip=`M${x-3.5} ${y-5} l3.5 5 3.5 -5`;
        }else{
          let x=d>0?s.right:s.left,u=d>0?t.left:t.right,y=s.y,z=t.y;
          if(a==='regions'&&b==='paths'){y-=5;z+=5}
          const f=(u-x)*.52;
          path=`M${x} ${y} C${x+f} ${y} ${u-f} ${z} ${u} ${z}`;
          tip=`M${u-d*5} ${z-3.3} l${d*5} 3.3 ${-d*5} 3.3`;
        }
        return `<g class="${a===selected||b===selected?'ax-lit':''}"><path d="${path}" ${a==='train'?'stroke-dasharray="4 4"':''}/><path d="${tip}"/></g>`;
      });
      edges.innerHTML=marks.join('');
    }
    const observer=new ResizeObserver(drawLinks);
    observer.observe(diagram);
    for(const tab of tabs)observer.observe(tab);
    cleanups.push(()=>observer.disconnect());
    document.fonts.ready.then(drawLinks);
    // The same sampling routine used by the workbench. No calls to its hosted services.
    async function loadPalette(){
      // Use intrinsic image dimensions, independent of the layout.
      const pixels=new Image();
      pixels.src=get('.ax-swatches img').src;
      const [{read},{clusters,nearest}]=await Promise.all([
        import('./workbench/api.mjs'),import('./workbench/features.mjs?v=21'),pixels.decode()]);
      if(disposed)return;
      const palette=read(pixels).palette;
      // Replay api.mjs draw() on a temporary copy. Match the assignments
      // to the public readout before displaying any region overlay.
      const canvas=get('.ax-pixelview canvas');
      const scale=Math.min(1,162/Math.max(pixels.width,pixels.height));
      const w=canvas.width=Math.round(pixels.width*scale);
      const h=canvas.height=Math.round(pixels.height*scale);
      const g=canvas.getContext('2d',{willReadFrequently:true});
      g.fillStyle='#fcfaf6';g.fillRect(0,0,w,h);
      g.filter='blur(0.8px)';g.drawImage(pixels,0,0,w,h);g.filter='none';
      const rgba=g.getImageData(0,0,w,h).data,rgb=new Uint8Array(w*h*3);
      for(let n=0;n<w*h;n++)for(let c=0;c<3;c++)rgb[3*n+c]=rgba[4*n+c];
      const centers=clusters(rgb);
      const ids=Uint8Array.from({length:w*h},(_,p)=>nearest(rgb,p*3,centers));
      g.clearRect(0,0,w,h);
      const rows=all('.ax-samples>div'), masks=[];
      let pinned=-1,active=-2;
      function highlight(i){
        if(active===i)return;
        active=i;
        if(i<0)g.clearRect(0,0,w,h);
        else g.putImageData(masks[i],0,0);
        rows.forEach((row,k)=>{
          row.classList.toggle('ax-marked',k===i);
          row.setAttribute('aria-pressed',String(k===pinned));
        });
      }
      rows.forEach((box,i)=>{
        const entry=palette[i];box.hidden=!entry;
        if(!entry)return;
        const id=centers.findIndex(q=>q.every((v,k)=>v===entry.rgb[k]));
        const mask=masks[i]=g.createImageData(w,h);
        let count=0;
        for(let n=0;n<ids.length;n++){
          if(ids[n]===id)count++;
          else mask.data.set([253,250,245,196],n*4);
        }
        if(+((count*100/w/h).toFixed(1))!==entry.share)throw Error('Color group mismatch');
        box.dataset.count=count;
        box.firstElementChild.style.backgroundColor=entry.hex;
        const bar=box.querySelector('span i');
        bar.style.width=(100*count/ids.length)+'%';
        bar.style.backgroundColor=entry.hex;
        box.setAttribute('aria-label',entry.name);
        listen(box,'pointerenter',ev=>{if(ev.pointerType==='mouse')highlight(i)});
        listen(box,'pointerleave',()=>highlight(pinned));
        listen(box,'focus',()=>highlight(i));
        listen(box,'blur',()=>highlight(pinned));
        listen(box,'click',()=>{pinned=pinned===i?-1:i;active=-2;highlight(pinned)});
        listen(box,'keydown',ev=>{
          if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();box.click()}
          if(ev.key==='Escape'){pinned=-1;active=-2;highlight(-1)}
        });
      });
      highlight(-1);
      demonstrate(get('.ax-input-view .ax-proof'),ms=>{
        const phase=Math.floor(ms/1850)%(palette.length+1);
        highlight(phase-1);
      },150);
    }
    async function loadPaths(){
      const [{archivePlan},{renderPaths,guideImage}]=await Promise.all([
        import('./workbench/lotus-replay.mjs'),import('./workbench/path-editor.mjs?v=research3')]);
      if(disposed)return;
      const sample=archivePlan({archiveKey:'h'}), points=sample.paths[12];
      const control=get('.ax-axis input');
      const draw=get('.ax-points svg'), raster=get('.ax-points figure:last-child img');
      const original=points[2][0];
      control.value=Math.round(original*100);
      function update(){
        const val=Number(control.value);
        points[2][0]=val===Math.round(100*original)?original:val/100;
        draw.innerHTML=renderPaths(sample,512,896);
        draw.querySelector('[data-contour="12"]').setAttribute('stroke','#a74a56');
        draw.querySelector('[data-contour="12"]').setAttribute('stroke-width','7');
        draw.insertAdjacentHTML('beforeend',`<polyline points="${points.map(([a,b])=>[512*a,896*b].join(',')).join(' ')}" fill="none" stroke="#fff9eb" stroke-width="2.2" stroke-dasharray="6 5"/>`+
          points.map(([a,b],i)=>`<circle cx="${512*a}" cy="${896*b}" r="${i===2?17:10}" fill="${i===2?'#ffd67d':'#fffaf5'}" stroke="#67384e" stroke-width="4"/>`).join(''));
        raster.src=guideImage(sample,512,896);
      }
      listen(control,'input',update);
      listen(draw,'pointerdown',ev=>{draw.setPointerCapture(ev.pointerId);move(ev)});
      function move(ev){
        if(!draw.hasPointerCapture(ev.pointerId))return;
        const mat=draw.getScreenCTM();
        if(!mat)return;
        const local=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(mat.inverse());
        control.value=Math.round(local.x*100/512);
        update();
      }
      listen(draw,'pointermove',move);
      update();
      demonstrate(get('.ax-paths-view .ax-proof'),ms=>{
        const v=Math.round(50+31*Math.sin(ms/1190+Math.asin(Math.max(-1,Math.min(1,(original*100-50)/31)))));
        if(Number(control.value)!==v){control.value=v;update()}
      });
    }
    async function compareScales(){
      const board=get('.ax-scan');
      const drafts=all('.ax-scan-art img');
      drafts.forEach(img=>img.loading='eager');
      const [{measureContrast}]=await Promise.all([import('./workbench/contrast.mjs'),...drafts.map(img=>img.decode())]);
      if(disposed)return;
      const cells=[];
      for(const img of drafts){
        const surface=document.createElement('canvas');
        const w=surface.width=img.naturalWidth,h=surface.height=img.naturalHeight;
        const g=surface.getContext('2d',{willReadFrequently:true});
        g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(img,0,0);
        const data=g.getImageData(0,0,w,h).data;
        const rgb=new Uint8Array(w*h*3);
        for(let src=0,to=0;src<data.length;src+=4){
          rgb[to++]=data[src];rgb[to++]=data[src+1];rgb[to++]=data[src+2];
        }
        const [mean,fine,forms,broad]=measureContrast(rgb,w,h);
        const groups=[fine,forms,broad,mean];
        const fields=img.closest('.ax-field-row').querySelectorAll('.ax-scan-grid');
        groups.forEach((values,k)=>values.forEach((share,i)=>{
          const tile=document.createElement('i');
          fields[k].append(tile);
          cells.push({tile,share,i});
        }));
      }
      // Use the same scale across both rows and all bands.
      const peak=Math.max(...cells.map(c=>c.share),1);
      for(const {tile,share} of cells)tile.style.background='rgba(27,106,102,'+(share/peak)+')';
      let pos=-1;
      function focusCell(index){
        if(pos===index)return;
        pos=index;
        board.style.setProperty('--col',index%3);
        board.style.setProperty('--row',Math.floor(index/3));
        for(const {tile,i} of cells)tile.classList.toggle('ax-hit',i===pos);
      }
      focusCell(4);
      listen(board,'keydown',ev=>{
        const d=arrow[ev.key];
        if(!d)return;
        ev.preventDefault();
        focusCell(limit(pos%3+d[0],3)+3*limit(Math.floor(pos/3)+d[1],3));
      });
      for(const area of all('.ax-scan-art,.ax-scan-grid')){
        const sync=ev=>{const [col,row]=point(ev,area,3,3);focusCell(col+row*3)};
        listen(area,'pointermove',sync);listen(area,'pointerdown',sync);
      }
      demonstrate(board,ms=>focusCell([4,1,2,5,8,7,6,3,0,1][Math.floor(ms/1650)%10]),125);
    }
    const jobs={input:loadPalette,regions:inspectStudy,paths:loadPaths,verify:compareScales}, cache=new Map();
    function select(tab,keyboard=false){
      selected=tab.dataset.part;
      const name=selected;
      for(const b of tabs){
        const on=b===tab;
        b.setAttribute('aria-selected',on);
        b.tabIndex=on?0:-1;
        get('#'+b.getAttribute('aria-controls')).hidden=!on;
      }
      if(keyboard)tab.focus({preventScroll:true});
      get('.at-fail').hidden=true;
      drawLinks();
      if(jobs[name]&&!cache.has(name)){
        const view=get('#at-view-'+name);
        view.setAttribute('aria-busy','true');
        const task=jobs[name]().then(()=>{
          if(disposed)return;
          view.removeAttribute('aria-busy');
          view.dataset.ready='true';
        }).catch(err=>{
          if(disposed)return;
          cache.delete(name);
          view.removeAttribute('aria-busy');
          if(name===selected)get('.at-fail').hidden=false;
          console.error(err);
        });
        cache.set(name,task);
      }
    }
    tabs.forEach((tab,i)=>{
      listen(tab,'click',()=>select(tab));
      listen(tab,'keydown',ev=>{
        let id;
        if(['ArrowLeft','ArrowUp'].includes(ev.key))id=(i+tabs.length-1)%tabs.length;
        if(['ArrowRight','ArrowDown'].includes(ev.key))id=(i+1)%tabs.length;
        if(ev.key==='Home')id=0;
        if(ev.key==='End')id=tabs.length-1;
        if(id!==undefined){ev.preventDefault();select(tabs[id],true)}
      });
    });
    select(get('[data-part][aria-selected="true"]'));
  }

  function workbenchCover() {
    return `<section class="story-section case-chapter nm-chapter am-chapter am-workbench-cover" aria-labelledby="am-workbench-title">
      <h2 id="am-workbench-title">Workbench</h2>
      <p id="am-workbench-intro">This interactive prototype supports color study generation and adjustment, composition exploration, sketch editing, rendering and local revisions. Start with one of my paintings or upload your own to try the full workflow. Compare versions and review the process record to trace each change.</p>
      <a class="am-workbench-entry" href="/workbench/" target="_blank" rel="noopener noreferrer"
         aria-label="Open the workbench in a new tab" aria-describedby="am-workbench-intro">
        <span class="am-workbench-open">Open the workbench</span>
        <picture class="am-workbench-screen">
          <source media="(min-width: 700px)" srcset="assets/authorship/workbench-home.jpg" width="2560" height="1800">
          <img src="assets/authorship/workbench-home-mobile.jpg" width="900" height="1720" loading="lazy" decoding="async"
               alt="Authorship in the Making home screen, with a painted peony and options to upload a painting, try a sample or reopen a saved project.">
        </picture>
      </a>
    </section>`;
  }
  window.AuthorshipStudy = {chapters,body,setup};
})();
