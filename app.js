const main = document.getElementById('main');
const CV_URL = 'assets/Sophia-Yang-CV.pdf?v=f3395f4a452c';
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url,label,external=false) => `<a class="text-link" href="${url}"${external?' target="_blank" rel="noopener noreferrer"':''}>${esc(label)}</a>`;
const projectLink = id => '#project/'+id;
// Shared frames keep the overview and the home index aligned without stretching the works.
function projectPlate(id, eager=false) {
  const p = PROJECTS[id];
  const frame = (src,alt) => `<img src="${src}"${sizeFor(src)} alt="${esc(alt)}" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  const still = id === 'authorship'
    ? frame('assets/authorship/new_right-o.jpg', 'Pink and Violet Flowers, the original painting reinterpreted in a digital study and a hand-painted ceramic tile.')
    : frame(p.cover,p.coverAlt);
  const preview = p.preview
    ? `<video muted playsinline preload="none" aria-hidden="true" src="${esc(p.preview)}"></video>`
    : '';
  return `<span class="work-plate plate-${id}">${still}${preview}</span>`;
}

// This sequence tells a complete story. Let it run while the cover is in view.
function setupPaintingCover(clip) {
  const plate = clip.parentElement, link = plate.closest('a'), host = link.parentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false, manual = null;
  clip.loop = true;
  clip.muted = true;

  // Keep the control out of the project link and its caption grid.
  const control = document.createElement('button');
  control.type = 'button';
  control.className = 'painting-playback';
  link.after(control);
  function position() {
    const bounds = plate.getBoundingClientRect(), box = host.getBoundingClientRect();
    control.style.left = (bounds.right - box.left) + 'px';
    control.style.top = (bounds.bottom - box.top) + 'px';
  }
  const sizes = new ResizeObserver(position);
  sizes.observe(plate);
  sizes.observe(host);
  position();

  function label(play) {
    control.dataset.action = play ? 'play' : 'pause';
    control.textContent = play ? 'Play' : '';
    control.setAttribute('aria-label', (play ? 'Play' : 'Pause') + ' the painting to clay animation');
  }
  function sync() {
    if (control.hidden) return;
    const enabled = manual ?? !(motion.matches || navigator.connection?.saveData);
    label(!enabled);
    if (!enabled || !visible || document.hidden || !clip.isConnected) {
      clip.pause();
      return;
    }
    clip.play().catch(error => {
      if (error.name !== 'AbortError' && clip.isConnected && clip.paused) {
        manual = false;
        label(true);
      }
    });
  }
  control.addEventListener('click', () => {
    manual = control.dataset.action === 'play';
    if (manual) visible = true;
    sync();
  });
  clip.addEventListener('playing', () => clip.classList.add('is-playing'));
  clip.addEventListener('error', () => {
    clip.classList.remove('is-playing');
    control.hidden = true;
    clip.pause();
  });
  function preferenceChanged() {
    manual = null;
    if (motion.matches) clip.classList.remove('is-playing');
    sync();
  }
  const observer = new IntersectionObserver(([entry]) => {
    // Start once most of the image is visible, then tolerate a small scroll.
    const start = entry.boundingClientRect.height > innerHeight ? .35 : .78;
    visible = entry.intersectionRatio >= (visible ? .12 : start);
    sync();
  }, {threshold:[0,.12,.35,.78]});
  observer.observe(plate);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', preferenceChanged);
  sync();
  return () => {
    observer.disconnect();
    sizes.disconnect();
    document.removeEventListener('visibilitychange', sync);
    motion.removeEventListener('change', preferenceChanged);
    clip.pause();
    control.remove();
  };
}

// The other projects play one gesture on hover or keyboard focus.
function setupCoverPreview(clip) {
  if (clip.closest('.plate-authorship')) return setupPaintingCover(clip);
  const link = clip.closest('a');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = false;
  let observer, dwell;
  function start() {
    if (active || motion.matches || document.hidden || !clip.isConnected) return;
    active = true;
    clip.muted = true;
    clip.currentTime = 0;
    clip.play().catch(error => { if (error.name !== 'AbortError') stop(); });
  }
  function stop() {
    clearTimeout(dwell);
    active = false;
    clip.pause();
    clip.classList.remove('is-playing');
  }
  function onMotion() { if (motion.matches) stop(); }
  clip.addEventListener('playing', () => {
    if (active) clip.classList.add('is-playing');
  });
  clip.addEventListener('error', stop);
  link.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') start(); });
  link.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') stop(); });
  link.addEventListener('focus', () => { if (link.matches(':focus-visible')) start(); });
  link.addEventListener('blur', stop);
  motion.addEventListener('change', onMotion);
  // Touch visitors can watch the scene without spending their first tap on playback.
  if (clip.closest('.plate-not-mine') && matchMedia('(hover: none)').matches &&
      'IntersectionObserver' in window && !navigator.connection?.saveData) {
    observer = new IntersectionObserver(([entry]) => {
      clearTimeout(dwell);
      if (entry.intersectionRatio >= .65) dwell = setTimeout(start, 350);
      else if (!entry.isIntersecting) stop();
    }, {threshold:[0, .65]});
    observer.observe(clip.parentElement);
  }
  return () => {
    observer?.disconnect();
    stop();
    motion.removeEventListener('change', onMotion);
  };
}
// Keep the short index date separate from the full production period in the case study.
function projectLabel(project, id) {
  const title = `<span class="project-title"><em>${esc(project.title)}</em>,</span> <span class="project-year">${esc(project.year)}</span>`;
  const heading = id
    ? `<h2 class="project-name" id="title-${id}">${title}</h2>`
    : `<span class="project-name">${title}</span>`;
  return `${heading}<small class="project-medium"${id ? ` id="medium-${id}"` : ''}>${esc(project.type)}</small>`;
}
function hci(){
  return `<section class="page-heading"><h1>HCI Work</h1></section>
    <section class="hci-index" aria-label="Human–computer interaction projects">
    ${Object.entries(PROJECTS).map(([id,p],i)=>`
      <article class="hci-entry entry-${id}">
        <a href="${projectLink(id)}" aria-labelledby="title-${id}" aria-describedby="medium-${id} description-${id}">
          ${projectPlate(id,i===0)}
          <div class="entry-text">
            ${projectLabel(p,id)}
            <div id="description-${id}" class="entry-description">
              ${p.short.split('\n\n').map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}
            </div>
          </div>
        </a>
      </article>`).join('')}
    </section>`;
}
function artViews(views,version=''){
  return views.map(([file,label,alt,thumb=file])=>({src:'assets/art/'+file+'.webp'+version,thumb:'assets/art/'+thumb+'-thumb.webp'+version,label,alt}));
}
const ART = [
  {id:'pond',dimensions:'24 × 30 in.',medium:'Acrylic on canvas',category:'painting',title:'Overgrown All at Once',date:'February 2026',images:[{src:'assets/art/pond-web.jpg',alt:'Layered green lily pads, cut paper and a grid of pink marks'}]},
  {id:'papaya',dimensions:'48 × 24 in.',medium:'Acrylic and oil on canvas',category:'painting',title:'And the Gold of Our Bodies',date:'April 2026',images:[{src:'assets/art/papaya-web.jpg',alt:'Green and ripening papayas against a vivid blue sky'}]},
  {id:'red-bridge',category:'painting',title:'Giverny, Missouri',date:'December 2026',medium:'Oil on canvas',dimensions:'26 × 54 in.',images:[
    plate('giverny-missouri','A red arched bridge reflected in green water beneath pale gold drips and loose strokes of turquoise and cream.')
  ]},
  {id:'abstract-flowers',category:'painting',title:'The Best Age',date:'December 2026',medium:'Oil and pastel over matte medium transfers on canvas',dimensions:'50 × 25 in. each',format:'Diptych',panels:true,images:[
    plate('the-best-age','Two tall flower paintings hang side by side, with white blooms at left and a tangle of ochre and lavender at right.','Both panels'),
    {src:'assets/art/abstract-flowers.jpg?v=a4829d332c9d',alt:'White flower outlines and dark teal leaves over rose, burgundy and ochre.',label:'Left panel'},
    {src:'assets/art/abstract-flowers-ii.jpg',alt:'Yellow and orange pastel lines trace flowers across layers of mauve and olive paint.',label:'Right panel'}
  ]},
  {id:'lychees',date:'September 2026',dimensions:'16 × 16 in.',category:'painting',title:'Wedding Song, Second Stanza',medium:'Oil on canvas',images:[
    plate('wedding-song-second-stanza','Pink and green fruit beneath sweeping dark leaves on a peach ground.')
  ]},
  panelArt, filmArt,
  {id:'sofa',medium:'Acrylic on wood panel with sofa',category:'painting',title:'“The Carpet”',date:'November 2025',note:'The sofa casts its shadow across the painted panel.',images:[{src:'assets/art/sofa.webp',alt:'A painted floral rug extending beneath a sofa'}]},
  {id:'bowls',singleView:true,category:'ceramics',title:'Tableware: Eastern Lace',medium:'Glazed ceramic',date:'March 2026',images:[
    [9,'Place setting','A pink-lined bowl on a blue plate with an ochre cup behind it'],
    [3,'Interior and foot','Two ochre bowls showing the pink interior glaze and the unglazed foot ring'],
    [6,'Cobalt plates','Two plates with cobalt patterns beneath a glossy glaze'],
    [8,'Glaze and signature','A maker’s mark beside ochre glaze and cobalt brushwork'],
  ].map(([id,label,alt])=>({label,alt,src:'assets/art/vessels-'+id+'.webp',thumb:'assets/art/vessels-'+id+'-thumb.webp'}))},
  {id:'vase',category:'ceramics',title:'Chrysanthemums on a Vase (after Sanyu)',date:'April 2026',medium:'Glazed ceramic',singleView:true,images:artViews([
    ['vase-profile','Profile','Black flowers wrap around the curved sides of a vase with a rust-red foot.'],
    ['vase-interior','Interior','View through the flared rim into the red-glazed interior.']
  ],'?v=15')},
  {id:'cups',category:'ceramics',title:'Two Cups with Mushroom Feet',date:'April 2026',medium:'Glazed ceramic',singleView:true,images:artViews([
    ['cups-interiors','View from above','Ivory and coral cups seen from above, showing both rims and the mushroom-shaped feet.'],
    ['cups-pair','Side view','The cream and coral cups standing side by side on their mushroom feet.'],
    ['cups-bases','Underside','Clusters of cream and coral mushrooms form the feet of the two cups.'],
    ['cups-detail','Glaze detail','Close view of the two cups stacked foot to foot.']
  ],'?v=15')},
  {id:'taming',title:'Taming',category:'ceramics',also:'sculpture',date:'December 2024',medium:'Glazed ceramic',dimensions:'19 × 8 × 9 in.',singleView:true,images:[
    ['Front view','A glazed ceramic sheep with its front legs in blue cuffs'],
    ['Side view','The curled body and short tail seen in profile'],
    ['Cuff detail','Dark blue ceramic links and cuffs against the pale glaze']
  ].map(([label,alt],i)=>({label,alt,src:'assets/art/taming-'+[0,2,3][i]+'.webp?v=10',thumb:'assets/art/taming-'+[0,2,3][i]+'-thumb.webp'}))},
  {id:'peach',also:'ceramics',category:'sculpture',title:'Care',date:'December 2025',medium:'Metal and ceramic',singleView:true,images:artViews([
    ['peach','Installation view','A pink ceramic peach in a suspended metal cage with two fragments below.','care-installation'],
    ['care-enclosed','Peach inside the cage','A single glazed peach seen through the black steel bars.'],
    ['care-cage','Alternate arrangement','All three peach fragments gathered inside the suspended cage.'],
    ['care-fragments','Fragments inside the cage','Three ceramic pieces pressed together inside the lower ring.'],
    ['care-arches','Cage crown','Two curved metal straps cross at the suspension point.'],
    ['care-join','Joint detail','A bolt and exposed welds at the upper ring of the cage.'],
    ['care-pit','Pit detail','The textured pit in the glazed cut surface of a peach half.'],
    ['care-slice','Slice in profile','A peach slice standing on its edge on a plinth.']
  ])},
  {id:'chipboard',category:'painting',title:'Invasive Species, Green Tide, Standing Practice',date:'September 2025',medium:'Oil on chipboard',dimensions:'10 × 10 in.',format:'Triptych',series:true,images:[
    {src:'assets/art/triptych-02.webp',alt:'A corrugated red pipe emerging through broken ground',label:'Invasive Species'},
    {src:'assets/art/triptych-01.webp',alt:'Pale green forms curling through a dark interior',label:'Green Tide'},
    {src:'assets/art/triptych-03.webp',alt:'Pink flamingos standing against a heavily textured brown ground',label:'Standing Practice'}
  ]},
  {id:'diptych',format:'Diptych',medium:'Oil on canvas',category:'painting',title:'Through the Looking',dimensions:'24 × 24 in. each',date:'November 2024',images:[{src:'assets/art/alice-diptych.webp',alt:'Two painted panels in violet and crimson, shown together'}]},
];
const CATEGORIES = {all:'All work',painting:'Painting',photography:'Photography',ceramics:'Ceramics',sculpture:'Sculpture'};
const studioNote = `I’m an interdisciplinary artist exploring the relationship between <span>personal agency</span> and <span>social expectations</span> <span class="studio-media">through <a href="#art">traditional art forms</a> and <a href="#hci">interactive media</a>.</span>`;
const owns = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
const fallPaintings = ['red-bridge','abstract-flowers','lychees'];
// The artist's display order is independent of the dates printed on the labels.
const featuredArtRows = [
  ['transfers'],
  ['abstract-flowers','lychees'],
  ['red-bridge','as-i-found-it'],
  ['bowls','vase','cups']
];
const displayOrder = new Map([...featuredArtRows.flat(),'pond','papaya'].map((id,i)=>[id,i]));
// One label for work lists, featured work, series and the image viewer.
function artLabel(work, { image, heading, id, side, view } = {}) {
  const tag = heading ? 'div' : 'span';
  const nameTag = heading ? 'h3' : 'span';
  let title = work.title;
  let medium = work.medium;
  let dimensions = work.dimensions;
  let format = work.format?.toLowerCase();
  let details;

  if (work === filmArt) {
    if (image) title += ', ' + image.label;
    else {
      medium = work.images.length + ' gelatin silver prints';
      dimensions += ' each';
    }
  } else if (work === panelArt) {
    if (image?.sides) {
      title += ', ' + image.label;
      details = image.sides.map((part, i) => {
        if (side !== undefined && side !== i) return '';
        const position = side === undefined ? (i ? 'Right' : 'Left') : (i ? 'Transfer' : 'Original');
        return `<span class="art-facts"><b>${position}</b> ${esc(part.medium)}, ${esc(part.dimensions)}</span>`;
      }).join('');
    } else {
      dimensions = work.dimensions;
    }
  } else if (work.series) {
    if (image) {
      title = image.label;
      format = '';
    } else if (dimensions) dimensions += ' each';
  } else if (work.panels && image && image !== work.images[0]) {
    format = '';
    dimensions = dimensions.replace(/ each$/, '');
    view = image.label;
  } else if (work.singleView && image) {
    view = image.label;
  }

  // The series spans several months. Individual exposures are dated to the year.
  const labelDate = work === filmArt && image ? (image.date || artYear(work)) : work.date;
  const date = labelDate ? ', ' + esc(labelDate) : '';
  const facts = [medium, format, dimensions].filter(Boolean).map(esc).join(', ');
  return `<${tag} class="art-label">
    <${nameTag} class="art-name"${id ? ' id="' + esc(id) + '"' : ''}><em>${esc(title)}</em>${date}</${nameTag}>
    ${details || `<span class="art-facts">${facts}</span>`}
    ${view ? `<span class="art-view">${esc(view)}</span>` : ''}
  </${tag}>`;
}


// The original photograph stays intact for magnification and download.
function carePlate(item, photo) {
  const match = /\/care-(pit|slice)\.webp(?:[?#]|$)/.exec(item.src);
  return match ? `<span class="care-plate care-${match[1]}">${photo}</span>` : photo;
}

function artworkImage(item, lazy = true) {
  if (item.scaleScreen) return item.scaleScreen;
  const preview = lazy && item.src.startsWith('assets/art/2026/') && item.thumb;
  const src = preview || item.src;
  // Keep the small plate visible while the full-resolution print loads.
  const previewStyle = !lazy && item.thumb && item.thumb !== src
    ? ` style="background: center / contain no-repeat url('${esc(item.thumb)}')"` : '';
  const photo = `<img src="${src}"${sizeFor(src)}${previewStyle} alt="${esc(item.alt)}" decoding="async"${lazy ? ' loading="lazy"' : ''}>`;
  const painting = item.src.match(/\/(papaya|pond)-web\.jpg$/);
  if (!painting) return carePlate(item, photo);
  return `<span class="studio-wall wall-${painting[1]}"><span class="studio-shadow">${photo}</span></span>`;
}

function selectedCard(id) {
  const project = PROJECTS[id];
  const artwork = ART.find(item => item.id === id);
  const cover = artwork===filmArt ? 7 : 0;
  const picture = project ? {src:project.cover, alt:project.coverAlt} : artwork.images[cover];
  const destination = project ? projectLink(id) : artwork===filmArt ? '#art/photography' : '';
  const element = destination ? 'a' : 'button';
  const action = destination ? `href="${destination}"` : `type="button" data-artwork="${id}" data-index="${cover}"`;
  const label = project ? projectLabel(project) : artLabel(artwork);
  return `<${element} class="selection-piece select-${id}" ${action}>
    ${project ? projectPlate(id) : `<span class="selection-image">${artworkImage(picture)}</span>`}
    <span class="selection-caption">${label}</span>
  </${element}>`;
}

function home(){
  const row = ids => `<div class="selection-row">${ids.map(selectedCard).join('')}</div>`;
  return `<section class="home-hero">
    <h1 class="studio-note">${studioNote}</h1>
    ${gardenMarkup()}
  </section>
  <section id="selection" class="selected" aria-label="Selected work">
    <section class="work-group hci-group" aria-labelledby="home-hci-heading">
      <h2 class="group-title" id="home-hci-heading"><a href="#hci">HCI Work</a></h2>
      ${row(Object.keys(PROJECTS))}
    </section>
    <section class="work-group">
      <h2 class="group-title"><a href="#art">Artwork</a></h2>
      ${featuredArtRows.map(row).join('')}
    </section>
  </section>`;
}

function seriesImages(work, lazy) {
  return `<span class="painting-series series-${work.id}">${work.images.map(image =>
    `<span>${artworkImage(image, lazy)}</span>`).join('')}</span>`;
}

// Supply the original proportion so CSS can fit the picture and caption as a unit.
function plateSize(image) {
  const size = originalSizes[image.src.split('?')[0]];
  return size ? ` style="--plate-ratio:${size[0]/size[1]}"` : '';
}

function artPiece(a) {

  const photos = a.panels || a.singleView ? artworkImage(a.images[0]) : a.series ? seriesImages(a, true) : a.images.map(i => artworkImage(i)).join('');
  const painting = fallPaintings.includes(a.id);
  return `<figure${a.images.length===1 || a.panels || a.singleView ? plateSize(a.images[0]) : ''}${a.panels?' id="the-best-age"':''} class="art-piece art-${a.id}${painting?' fall-painting':''}">
    <button type="button" class="art-image-group" data-artwork="${a.id}" aria-label="View ${esc(a.title)}${a.format && !a.panels ? ', '+a.format : ''}">
      ${photos}
    </button>
    <figcaption>${artLabel(a, {heading:true})}</figcaption>
  </figure>`;
}

const monthOrder = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function artYear(a){return a.date?.match(/\d{4}/)?.[0] || 'More Paintings'}
function artMonth(a){const m=a.date?.split(' ')[0];return ({Spring:4,Summer:7,Fall:10,Winter:1})[m]||monthOrder.indexOf(m)+1}
function folioButton(work,index) {
  const item=work.images[index];
  return `<button type="button" class="folio-plate" data-artwork="${work.id}" data-index="${index}" aria-label="View ${esc(work.title)}, ${esc(item.label)}">${artworkImage(item)}</button>`;
}
function printSeries(dedicated) {
  // Keep the original plate numbers for opening and navigating the full series.
  const indices = dedicated ? filmArt.images.keys() : [5,7,8,13];
  const plates = Array.from(indices, i => {
    const image = filmArt.images[i];
    return `<figure${plateSize(image)}>
      ${folioButton(filmArt,i)}
      <figcaption>${dedicated ? artLabel(filmArt, {image}) : esc(image.label)}</figcaption>
    </figure>`;
  });
  return `<section class="print-series ${dedicated?'full-series':'print-contact'}" aria-labelledby="print-heading">
    <div class="folio-heading">${artLabel(filmArt, {heading:true, id:'print-heading'})}</div>
    <div class="print-grid">${plates.join('')}</div>
    ${dedicated ? '' : `<a class="print-link" id="print-link" href="#art/photography">View all ${filmArt.images.length} photographs</a>`}
  </section>`;
}
function transferSeries() {
  return `<section id="after-sophia-yang" class="transfer-series" aria-labelledby="transfer-heading">
    ${folioButton(panelArt,0)}
    <div class="installation-spread">
      ${folioButton(panelArt,1)}
      <div class="folio-heading">${artLabel(panelArt, {heading:true, id:'transfer-heading'})}</div>
    </div>
  </section>`;
}
function exhibit(items,year,category){
  const rows=[];
  const widths={'abstract-flowers':1.047,cups:.75,lychees:1,bowls:1.5,peach:1.25,sofa:1.33,pond:1.25,papaya:.55};
  const standalone=new Set(['red-bridge','transfers','as-i-found-it','chipboard','taming','diptych']);
  for(let i=0;i<items.length;){
    const a=items[i++],b=items[i],pair=b && !standalone.has(a.id) && !standalone.has(b.id) && !(a.id==='bowls' && b.id==='vase');
    if(a===panelArt){ rows.push(transferSeries()); continue; }
    if(a===filmArt){ rows.push(printSeries(category==='photography')); continue; }
    if(pair)i++;
    const ratio=x=>widths[x.id]||.75;
    rows.push(`<div class="exhibition-row${pair?'':' solo'}" style="--left:${ratio(a)}fr;--right:${pair?ratio(b):1}fr">${artPiece(a)}${pair?artPiece(b):''}</div>`);
  }
  return `<section class="art-year" id="year-${year.slice(0,4)}" aria-labelledby="heading-${year.slice(0,4)}"><h2 id="heading-${year.slice(0,4)}" tabindex="-1">${year}</h2><div class="year-works">${rows.join('')}</div></section>`;
}
function art(category='all'){
  if (!owns(CATEGORIES, category)) category = 'all';
  const items = ART.filter(a => category === 'all' || a.category === category || a.also === category);
  const years=[...new Set(items.map(artYear))].sort((a,b)=>(Number(b)||0)-(Number(a)||0));
  const dated=years.filter(y=>Number(y));
  const withinYear = (a,b) => {
    const idx = work => displayOrder.get(work.id) ?? displayOrder.size;
    return idx(a)-idx(b) || artMonth(b)-artMonth(a);
  };
  return `<section class="page-heading"><h1>${category==='all'?'Artwork':CATEGORIES[category]}</h1>${category==='all'?'':backLink()}</section>
    <nav class="art-tabs" aria-label="Art categories">${Object.entries(CATEGORIES).filter(([id]) =>
      id!=='all' || category==='all' || originView?.route==='home').map(([id,name]) =>
      `<a href="#art${id==='all'?'':'/'+id}"${id===category?' aria-current="page"':''}>${name}</a>`).join('')}
      ${dated.length>1?`<span class="year-jumps" role="group" aria-label="Jump to year">${dated.map(y=>`<button data-scroll="year-${y}">${y}</button>`).join('')}</span>`:''}</nav>
    <div class="exhibition">${years.map(y=>exhibit(items.filter(a=>artYear(a)===y).sort(withinYear),y,category)).join('')}</div>
    ${items.includes(panelArt)||items.includes(filmArt)?'<p class="documentation-credit">All photographs by Sophia Yang</p>':''}`;
}

function about(){
  return `<article class="profile">
    <div class="profile-spread">
      <header>
        <h1>About</h1>
        <p class="profile-lead">I’m an <strong>interdisciplinary artist and designer</strong> from China, currently based in St. Louis.</p>
      </header>
      <img class="profile-studio" src="assets/sophia-yang-studio.webp" width="2048" height="1536" alt="Sophia Yang examining a ceramic piece at her worktable." decoding="async">
      <div class="profile-copy">
        <p>My practice is rooted in painting and extends to sculpture, ceramics, photography, and interactive installation. At Washington University in St. Louis, I study studio art alongside art history and human–computer interaction.</p>
        <p>I’m interested in how we make decisions <strong>with and for one another</strong>. My work explores how social expectations and unequal access to resources shape whose needs are recognized and whose voices carry weight. I aim to create tools and experiences that help people express themselves <strong>on their own terms</strong> and respond to one another with care.</p>
      </div>
    </div>
  </article>`;
}

function closeMenu(){document.getElementById('main-nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false')}
let cleanupInteractions=()=>{};
let openRoute = '';
// Each detail view knows the index it came from, even across Next, an
// in-project chapter link or a refresh. Direct links use their own index.
let originView = null;
function rememberOrigin(group, route) {
  const saved = history.state?.workOrigin;
  if (saved?.group === group && (saved.route === group || saved.route === 'home')) {
    originView = saved;
    return;
  }
  if (openRoute === group || openRoute === 'home') {
    originView = {group,route:openRoute,scroll:scrollY,work:route,linkId:document.activeElement?.id};
  } else if (originView?.group !== group) {
    originView = {group,route:group,scroll:0};
  }
  history.replaceState({...history.state,workOrigin:originView},'');
}

// Keep the reading position for the collection that opened the work.
function backLink() {
  const dest = {home:'Selected work', hci:'All HCI Work', art:'All artwork'}[originView.route];
  return `<a class="case-back" href="#${originView.route}" aria-label="Back to ${dest}">${dest}</a>`;
}

function setupReaderReturns() {
  const readers = [main, ...Array.from(main.querySelectorAll('template[id^="am-note-"]'), t => t.content)];
  for (const reader of readers) {
    for (const button of reader.querySelectorAll('.eng-reader button,.nmp-reader [data-close],[data-am-close]')) {
      button.classList.add('project-return');
      button.textContent = 'Back to Project';
      button.parentElement.prepend(button);
    }
  }
}

const chapterAliases = {
  intimacy:{
    overview:'intimacy-overview', experiment:'intimacy-point', research:'intimacy-research', inspiration:'intimacy-inspiration', history:'rs-1', survey:'rs-2',
    interviews:'rs-3', theory:'rs-theory', field:'rs-4', concept:'intimacy-concept',
    fabrication:'intimacy-form', hardware:'intimacy-control', programming:'eng-program',
    matching:'intimacy-rules', rules:'sc-policies', example:'sc-example', flow:'sc-flow',
    try:'intimacy-trial', experience:'intimacy-final', installation:'intimacy-photos', responses:'intimacy-responses',
    statements:'intimacy-statements', reflection:'intimacy-reflection'
  },
  'not-mine':{exploration:'not-mine-premise',overview:'not-mine-premise',scenes:'nm-scenes',
    design:'nm-scenes',props:'nm-props',animation:'not-mine-animation',training:'not-mine-system',interaction:'not-mine-system',
    timing:'nm-timing-test',programming:'nm-programming',experience:'nm-stories',subway:'nm-subway',stories:'nm-stories',
    ethics:'nm-ethics',feedback:'nm-feedback',reflection:'nm-reflection'},
  authorship:{
    archive:'authorship-archive',translate:'authorship-translate',language:'authorship-language',directions:'authorship-directions',revision:'authorship-revision',iteration:'authorship-iteration',
    models:'authorship-models',workbench:'authorship-workbench',clay:'authorship-clay',
    reflection:'authorship-reflection',study:'authorship-study',transfer:'authorship-transfer',fish:'authorship-fish',stones:'authorship-stones',
    swan:'authorship-swan',tools:'authorship-tools',reading:'authorship-reading',
    'line-color':'am-line',firing:'authorship-firing'
  }
};
// The first alias for each section is its canonical URL. Reading progress never writes history.
function rememberChapter(sectionId) {
  if (openRoute !== 'project/intimacy' && openRoute !== 'project/not-mine') return;
  const aliases = chapterAliases[openRoute.split('/')[1]];
  const key = Object.keys(aliases).find(k => aliases[k] === sectionId);
  if (sectionId && !key) return;
  const hash = '#' + openRoute + (key ? '/' + key : '');
  if (hash !== location.hash) history.pushState(history.state, '', hash);
}
function goToSection(target,keyboard=false,animate=true) {
  if (!target) return;
  if (keyboard) {
    const heading = target.querySelector('h1,h2,h3') || target;
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
  // Long jumps should not send a visitor flying through the entire article.
  const nearby = Math.abs(target.getBoundingClientRect().top) < window.innerHeight * 2.2;
  const smooth = animate && nearby && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({behavior:smooth?'smooth':'instant',block:'start'});
}
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function render(){
  const [page,id,chapter]=(location.hash.slice(1)||'home').split('/');
  const route = [page,id].filter(Boolean).join('/');
  const targetId = page==='art' && id==='painting' && ['the-best-age','transfers'].includes(chapter)
    ? (chapter==='transfers' ? 'after-sophia-yang' : chapter)
    : page === 'project' && owns(chapterAliases,id) && owns(chapterAliases[id],chapter)
    ? chapterAliases[id][chapter] : '';
  if(page==='cv'){location.replace(CV_URL);return;}
  const group = page==='project' && owns(PROJECTS,id) ? 'hci'
    : page==='art' && id && id!=='all' && owns(CATEGORIES,id) ? 'art' : '';
  const returning = originView?.route === route ? originView : null;
  if (group) rememberOrigin(group,route);
  else originView = null;
  if (route === openRoute && (page==='project'||targetId)) {
    if (targetId) goToSection(document.getElementById(targetId),true);
    else scrollTo({top:0,behavior:'instant'});
    return;
  }
  if (viewer.open) viewer.close();
  cleanupInteractions();
  openRoute = route;
  // Keep the existing menu and its keyboard handling on the compact project bar.
  const header = document.querySelector('.site-header');
  if (main.contains(header)) main.before(header);
  main.innerHTML=page==='hci'?hci():page==='project'?(owns(PROJECTS,id)?renderCase(id,backLink()):home()):page==='art'?art(id):page==='about'?about():home();
  document.documentElement.lang='en';
  document.title=(page==='project'&&PROJECTS[id]?PROJECTS[id].title:page==='hci'?'HCI Work':page==='art'?(CATEGORIES[id]||'Artwork'):page==='about'?'About':'Selected work')+' by Sophia Yang';
  const activeNav = page==='project'?'hci':page;
  document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===activeNav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.querySelectorAll('.cv-link').forEach(a=>a.href=CV_URL);
  closeMenu();
  if (page==='project') {
    const bar = main.querySelector('.case-navigation');
    if (bar) bar.append(bar.querySelector('.case-back'), header);
    setupReaderReturns();
  }
  const scale = main.querySelector('.case-v2-intimacy');
  const stopScale = scale ? setupIntimacy(scale) : null;
  const stopInteractions = setupPortfolioInteractions();
  const stopGarden = setupGarden(main);
  const stopPreviews = Array.from(main.querySelectorAll('.work-plate video'), setupCoverPreview);
  if (returning?.work) {
    const links = [...main.querySelectorAll('a[href]')].filter(a => a.hash === '#'+returning.work);
    const link = links.find(a => a.id === returning.linkId) || links[0];
    link?.focus({preventScroll:true});
    // Restore after the index and its interaction cues have settled, before paint.
    const index = main.firstElementChild;
    requestAnimationFrame(() => {
      if (!index.isConnected) return;
      scrollTo({top:returning.scroll,behavior:'instant'});
      // After a rotation the old position may be in an entirely different row.
      const bounds = link?.getBoundingClientRect();
      if (bounds && (bounds.bottom <= 0 || bounds.top >= innerHeight)) {
        link.scrollIntoView({block:'center',behavior:'instant'});
      }
    });
  } else {
    scrollTo({top:0,behavior:'instant'});
    if (!targetId && location.hash) main.focus({preventScroll:true});
  }
  // Recompute only after font metrics settle. A late load must never override manual scrolling.
  if (targetId) {
    const target = document.getElementById(targetId);
    // Font swaps above a deep link can move the browser's scroll anchor.
    // Keep the scroll position stable so a real scroll still cancels our correction.
    const article = target?.closest('.case-v2-not-mine,.case-v2-intimacy,.case-v2-authorship');
    if (article) article.style.overflowAnchor = 'none';
    goToSection(target,true,false);
    const top = window.scrollY;
    document.fonts.ready.then(()=>{
      if(target?.isConnected && Math.abs(window.scrollY-top) < 2) goToSection(target,false,false);
      article?.style.removeProperty('overflow-anchor');
    });
  }
  cleanupInteractions = () => {
    stopScale?.();
    stopInteractions();
    stopGarden();
    stopPreviews.forEach(stop => stop());
  };
}
document.addEventListener('pointerdown',event=>{
  if (!event.target.closest('.site-header') && document.querySelector('#main-nav.open')) closeMenu();
});
document.querySelector('.menu-toggle').addEventListener('click',e=>{const opened=document.getElementById('main-nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(opened))});
const viewer=document.getElementById('image-viewer');
let activeView='all';
let viewerImages=[];
let viewerWork;
function displayView(chosen) {
  activeView=chosen;
  const stage = document.getElementById('viewer-images');
  const all = chosen === 'all';
  const images = all ? viewerImages : [viewerImages[Number(chosen)]];
  const series = viewerWork?.series;
  stage.classList.toggle('multiple', !series && images.length > 1);
  stage.innerHTML = series && all ? seriesImages(viewerWork, false) : images.map(i => artworkImage(i, false)).join('');
  if (viewerWork) {
    const image = all ? undefined : images[0];
    document.getElementById('large-caption').innerHTML = artLabel(viewerWork, {image});
  }
  updateArrows();
  document.querySelectorAll('[data-panel]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.panel === chosen));
  });
}
let viewerOpener=null;
function showImages(images,caption,opener){
  viewerOpener=opener;
  if (!viewer.open) opener.focus({preventScroll:true});
  viewerImages=images;
  viewerWork = ART.find(a => a.id === opener.dataset.artwork);
  viewer.classList.toggle('transfer-viewer',viewerWork===panelArt);
  document.getElementById('viewer-images').classList.remove('zoom-panel');
  viewer.classList.toggle('photo-gallery',!!viewerWork?.singleView);
  document.getElementById('filmstrip').innerHTML='';
  activeView='all';
  const start = Math.min(Math.max(Number(opener.dataset.index)||0,0),images.length-1);
  const allLabel = viewerWork?.series ? (viewerWork.format || 'Full series') : 'Both views';
  const hasPanels=images.length>1 && !viewerWork?.singleView && viewerWork!==panelArt;
  document.getElementById('viewer-panels').innerHTML = hasPanels
    ? (viewerWork?.panels?'':`<button data-panel="all">${allLabel}</button>`) + images.map((image, n) =>
      `<button data-panel="${n}">${esc(image.label)}</button>`).join('')
    : '';
  if (!viewerWork) document.getElementById('large-caption').textContent = caption;
  if (viewerWork===panelArt) startTransfers(start);
  else {
    if(viewerWork?.singleView) buildStrip(images.map((i,n)=>[n,i.thumb||i.src,i.label]));
    displayView(viewerWork?.singleView||viewerWork?.panels?String(start):'all');
  }
  if (!viewer.open) viewer.showModal();
  const strip = document.getElementById('filmstrip');
  const selected = strip.querySelector('[aria-pressed="true"]');
  if (selected) strip.scrollLeft=selected.offsetLeft - strip.offsetLeft - (strip.clientWidth-selected.offsetWidth)/2;
  viewer.scrollTop = 0;
}
function buildStrip(entries){
  document.getElementById('filmstrip').innerHTML=entries.map(([n,src,label])=>
    `<button data-thumb="${n}" aria-label="${esc(label)}"><img loading="lazy" alt="" src="${src}"></button>`).join('');
}
function updateArrows(){
  refreshImageTools();
  const transfers=viewerWork===panelArt;
  const overview=transfers && installationModes.includes(activeView);
  const count=transfers?pairCount:viewerImages.length;
  const index=transfers?activePair:Number(activeView);
  for(const b of viewer.querySelectorAll('[data-slide]')){
    b.hidden=count<2;
    b.setAttribute('aria-label',b.dataset.slide==='1'?'Next image':'Previous image');
  }
  document.getElementById('view-count').textContent=count<2||overview||activeView==='all'?'':(transfers?'Pair ':'')+(index+1)+' of '+count;
  for(const b of viewer.querySelectorAll('[data-thumb]')){
    const on=!overview&&Number(b.dataset.thumb)===index;
    b.setAttribute('aria-pressed',String(on));
    if(on && viewer.open) b.scrollIntoView({block:'nearest',inline:'nearest'});
  }
}
function advance(direction){
  if(viewerWork===panelArt) return advanceTransfers(direction);
  if(viewerImages.length>1){
    const n=viewerImages.length;
    const current=activeView==='all'?(direction>0?-1:n):Number(activeView);
    displayView(String((current+direction+n)%n));
  }
}
viewer.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.slide)return advance(+b.dataset.slide);
  if(b.hasAttribute('data-thumb')){
    if(viewerWork===panelArt){activePair=+b.dataset.thumb;transferView('compare')}
    else displayView(b.dataset.thumb);
    return;
  }
  if(viewerWork===panelArt)handleTransfers(e);
});
viewer.addEventListener('keydown',e=>{
  if(e.defaultPrevented || !['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();advance(e.key==='ArrowLeft'?-1:1);
});
 document.addEventListener('click',e=>{
  const work=e.target.closest('[data-artwork]');if(work){const a=ART.find(a=>a.id===work.dataset.artwork);showImages(a.images,a.title,work)}
  const panel = e.target.closest('[data-panel]');
  if (panel) displayView(panel.dataset.panel);
  const anchor=e.target.closest('[data-scroll]');
  if (anchor) {
    if (anchor.closest('.case-nav')) rememberChapter(anchor.dataset.scroll);
    goToSection(document.getElementById(anchor.dataset.scroll),!e.detail);
  }
  const internal = e.target.closest('a[href^="#"]');
  const followHere = internal && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
  // The inline series link and category tab share a URL. Remember which one opened it.
  if (followHere && internal.matches('.print-link')) internal.focus({preventScroll:true});
  // Clicking the artist's name goes to the introduction. Back still restores the gallery.
  if (followHere && internal.hash === '#home' && !internal.matches('.case-back')) originView = null;
  if (followHere && internal.hash === location.hash) {
    e.preventDefault();
    closeMenu();
    const key = location.hash.split('/')[2];
    const dest = chapterAliases[location.hash.split('/')[1]]?.[key];
    if (dest) goToSection(document.getElementById(dest), !e.detail);
    else scrollTo({top:0, behavior:'instant'});
  }
  if(e.target.closest('.skip')){e.preventDefault();main.focus();main.scrollIntoView()}
});
 document.querySelector('.close-viewer').addEventListener('click',()=>viewer.close());
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
 viewer.addEventListener('close',()=>viewerOpener?.focus({preventScroll:true}));
 document.addEventListener('keydown',event=>{
   if (event.key==='Escape' && document.querySelector('#main-nav.open')) {
     closeMenu();
     document.querySelector('.menu-toggle').focus({preventScroll:true});
   }
 });
 window.addEventListener('hashchange',render);render();
