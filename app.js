const main = document.getElementById('main');
const CV_URL = 'assets/Sophia-Yang-CV.pdf';
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url,label,external=false) => `<a class="text-link" href="${url}"${external?' target="_blank" rel="noopener noreferrer"':''}>${esc(label)}</a>`;
const projectLink = id => '#project/'+id;
// Shared frames keep the overview and the home index aligned without stretching the works.
function projectPlate(id, eager=false) {
  const p = PROJECTS[id];
  const frame = (src,alt) => `<img src="${src}"${sizeFor(src)} alt="${esc(alt)}" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  const detail = id === 'intimacy' ? frame('assets/p1-hands-polished.webp','The red threads press into the clasped hands.')
    : id === 'authorship' ? frame(p.secondary,p.secondaryCaption) : '';
  return `<span class="work-plate plate-${id}">${frame(p.cover,p.coverAlt)}${detail}</span>`;
}
function hci(){
  return `<section class="page-heading hci-heading">
      <h1>HCI Work</h1>
      <p>When I put a choice in someone’s hands, what have I already decided for them?</p>
    </section>
    <section class="hci-index" aria-label="Human–computer interaction projects">
    ${Object.entries(PROJECTS).map(([id,p],i)=>`
      <article class="hci-entry entry-${id}">
        <a href="${projectLink(id)}" aria-labelledby="title-${id}" aria-describedby="description-${id}">
          ${projectPlate(id,i===0)}
          <div class="entry-text">
            <div class="entry-type"><span>${p.number}</span>${esc(p.type)}</div>
            <h2 id="title-${id}">${titlePlate(id)}</h2>
            <p id="description-${id}">${esc(p.short)}</p>
            <div class="entry-end"><span>${esc(p.dates)}</span></div>
          </div>
        </a>
      </article>`).join('')}
    </section>`;
}
function artViews(views,version=''){
  return views.map(([file,label,alt,thumb=file])=>({src:'assets/art/'+file+'.webp'+version,thumb:'assets/art/'+thumb+'-thumb.webp'+version,label,alt}));
}
const ART = [
  {id:'pond',dimensions:'24 × 30 in.',medium:'Acrylic on canvas',category:'painting',title:'Lily Pond',images:[{src:'assets/art/pond-web.jpg',alt:'Layered green lily pads, cut paper and a grid of pink marks'}]},
  {id:'papaya',dimensions:'24 × 48 in.',medium:'Acrylic and oil on canvas',category:'painting',title:'Papaya',images:[{src:'assets/art/papaya-web.jpg',alt:'Green and ripening papayas against a vivid blue sky'}]},
  {id:'red-bridge',category:'painting',title:'Giverny, Missouri',date:'2026',medium:'Oil on canvas',dimensions:'26 × 54 in.',images:[
    plate('giverny-missouri','A red arched bridge reflected in green water beneath pale gold drips and loose strokes of turquoise and cream.')
  ]},
  {id:'abstract-flowers',category:'painting',title:'The Best Age',date:'2026',medium:'Oil and pastel over matte medium transfers on canvas',dimensions:'Two panels, 50 × 25 in. each',format:'Diptych',panels:true,images:[
    plate('the-best-age','Two tall flower paintings hang side by side, with white blooms at left and a tangle of ochre and lavender at right.','Both panels'),
    {src:'assets/art/abstract-flowers.jpg?v=a4829d332c9d',alt:'White flower outlines and dark teal leaves over rose, burgundy and ochre.',label:'Left panel'},
    {src:'assets/art/abstract-flowers-ii.jpg',alt:'Yellow and orange pastel lines trace flowers across layers of mauve and olive paint.',label:'Right panel'}
  ]},
  {id:'lychees',date:'2026',dimensions:'16 × 16 in.',category:'painting',title:'Wedding Song, Second Stanza',medium:'Oil on canvas',images:[
    plate('wedding-song-second-stanza','Pink and green fruit beneath sweeping dark leaves on a peach ground.')
  ]},
  panelArt, filmArt,
  {id:'sofa',medium:'Acrylic on wood panel with sofa',category:'painting',title:'“The Carpet”',date:'November 2025',note:'The sofa casts its shadow across the painted panel.',images:[{src:'assets/art/sofa.webp',alt:'A painted floral rug extending beneath a sofa'}]},
  {id:'bowls',singleView:true,category:'ceramics',title:'Tableware',medium:'Glazed ceramic',date:'Spring 2026',images:[
    [9,'Place setting','A pink-lined bowl on a blue plate with an ochre cup behind it'],
    [3,'Interior and foot','Two ochre bowls showing the pink interior glaze and the unglazed foot ring'],
    [6,'Cobalt plates','Two plates with cobalt patterns beneath a glossy glaze'],
    [8,'Glaze and signature','A maker’s mark beside ochre glaze and cobalt brushwork'],
  ].map(([id,label,alt])=>({label,alt,src:'assets/art/vessels-'+id+'.webp',thumb:'assets/art/vessels-'+id+'-thumb.webp'}))},
  {id:'vase',category:'ceramics',title:'Vase',date:'Spring 2026',medium:'Glazed ceramic',singleView:true,images:artViews([
    ['vase-profile','Profile','Black flowers wrap around the curved sides of a vase with a rust-red foot.'],
    ['vase-interior','Interior','View through the flared rim into the red-glazed interior.']
  ],'?v=15')},
  {id:'cups',category:'ceramics',title:'Mushroom Cups',date:'Spring 2026',medium:'Glazed ceramic',singleView:true,images:artViews([
    ['cups-studies','Side views','Two photographs showing the ivory and coral mushroom cups in profile.'],
    ['cups-bases','Mushroom feet','Clusters of cream and coral mushrooms form the feet of two cups.'],
    ['cups-detail','Glaze detail','Close view of the two cups stacked foot to foot.'],
    ['cups-interiors','View from above','The cream and pink cups viewed from above.']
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
  {id:'chipboard',category:'painting',title:'Invasive Species, Green Tide, Standing Practice',date:'September 2025',medium:'Oil on chipboard',dimensions:'approx. 10 × 10 in.',format:'Triptych',series:true,images:[
    {src:'assets/art/triptych-02.webp',alt:'A corrugated red pipe emerging through broken ground',label:'Invasive Species'},
    {src:'assets/art/triptych-01.webp',alt:'Pale green forms curling through a dark interior',label:'Green Tide'},
    {src:'assets/art/triptych-03.webp',alt:'Pink flamingos standing against a heavily textured brown ground',label:'Standing Practice'}
  ]},
  {id:'diptych',format:'Diptych',medium:'Oil on canvas',category:'painting',title:'Through the Looking',date:'November 2024',images:[{src:'assets/art/alice-diptych.webp',alt:'Two painted panels in violet and crimson, shown together'}]},
];
const CATEGORIES = {all:'All work',painting:'Painting',photography:'Photography',ceramics:'Ceramics',sculpture:'Sculpture'};
const introduction = `I work in painting, photography, ceramics and interactive installation.`;
const studioNote = `In my studio, white blossoms move from <a href="#art/painting/the-best-age">canvas</a> to <a href="#art/ceramics">clay</a>. <a href="#project/intimacy">Red threads</a> pull two mechanical hands together.`;
const owns = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
const fallPaintings = ['red-bridge','abstract-flowers','lychees'];
function paintingLabel(work) {
  const format = work.format ? ` <small class="panel-format">${work.format}</small>` : '';
  return `<em>${esc(work.title)}</em>${work.date?', '+work.date:''}${format}`;
}
function paintingMaterials(work) {
  const dimensions = work.panels ? work.dimensions.replace(/^Two panels, /, '') : work.dimensions;
  return [work.medium, dimensions].filter(Boolean).map(esc).join(', ');
}
let selectionOrder = 'category';

function artInfo(work, grouped = work.series) {
  if(work===filmArt) return [work.date, '15 gelatin silver prints', '8 × 10 in. each'];
  return [work.date, grouped && work.format, work.medium, grouped && work.dimensions ? work.dimensions + ' each' : work.dimensions].filter(Boolean);
}

function artworkImage(item, lazy = true) {
  const preview = lazy && item.src.startsWith('assets/art/2026/') && item.thumb;
  const src = preview || item.src;
  const photo = `<img src="${src}"${sizeFor(src)} alt="${esc(item.alt)}" decoding="async"${lazy ? ' loading="lazy"' : ''}>`;
  const painting = item.src.match(/\/(papaya|pond)-web\.jpg$/);
  if (!painting) return photo;
  return `<span class="studio-wall wall-${painting[1]}"><span class="studio-shadow">${photo}</span></span>`;
}

function selectedCard(id) {
  const project = PROJECTS[id];
  const artwork = ART.find(item => item.id === id);
  const title = project ? project.title : artwork.title;
  const cover = artwork===panelArt ? 1 : artwork===filmArt ? 7 : 0;
  const picture = project ? {src:project.cover, alt:project.coverAlt} : artwork.images[cover];
  const destination = project ? projectLink(id) : artwork===filmArt ? '#art/photography' : artwork===panelArt ? '#art/painting/transfers' : '';
  const element = destination ? 'a' : 'button';
  const action = destination ? `href="${destination}"` : `type="button" data-artwork="${id}" data-index="${cover}"`;
  const info = project ? [project.type, project.dates] : artInfo(artwork);
  let label = esc(title), details = info.map(esc).join('<br>');
  if (fallPaintings.includes(id)) {
    label = paintingLabel(artwork);
    details = paintingMaterials(artwork);
  } else if (artwork===filmArt) {
    label = `<em>${filmArt.title}, ${picture.label}</em>, ${filmArt.date}`;
    details = `${filmArt.medium}, ${filmArt.dimensions}<br><span class="see-series">View all ${filmArt.images.length} photographs →</span>`;
  } else if (artwork===panelArt) {
    label = `<em>${panelArt.title}</em>, ${panelArt.date}`;
    details = `${panelArt.medium}<br>${panelArt.note}`;
  }
  return `<${element} class="selection-piece select-${id}" ${action}>
    ${project && selectionOrder === 'category' ? projectPlate(id) : `<span class="selection-image">${artworkImage(picture)}</span>`}
    <span class="selection-caption"><span>${label}</span><small>${details}</small></span>
  </${element}>`;
}

function selection() {
  const row = ids => `<div class="selection-row">${ids.map(selectedCard).join('')}</div>`;
  const group = (name, url, ids) => `<section class="work-group ${url === '#hci' ? 'hci-group' : ''}">
    <div class="group-title"><h3><a href="${url}">${name}</a></h3></div>${ids.length===4 ? row(ids.slice(0,2))+row(ids.slice(2)) : row(ids)}
  </section>`;
  if (selectionOrder === 'timeline') {
    return `<div class="timeline">
      <h3>2026</h3>
      ${row(['authorship','not-mine'])}
      ${row(['intimacy','red-bridge'])}
      ${row(['abstract-flowers','lychees'])}
      ${row(['transfers','as-i-found-it'])}
      ${row(['bowls','vase','cups'])}
      <h3>2025</h3>
      ${row(['peach','sofa'])}
      ${artPiece(ART.find(a => a.id === 'chipboard'))}
      <h3>2024</h3>
      ${['taming','diptych'].map(id=>`<div class="exhibition-row solo">${artPiece(ART.find(a=>a.id===id))}</div>`).join('')}
      <h3>Paintings</h3>
      ${row(['pond','papaya'])}
    </div>`;
  }
  return group('HCI Work','#hci',['intimacy','not-mine','authorship']) +
    group('Artwork','#art',['red-bridge','as-i-found-it','abstract-flowers','lychees']) +
    `<div class="selection-row selected-studio">${['transfers','bowls'].map(selectedCard).join('')}</div>`;
}

function homePrints(){
  const previews = [0,5,8,12].map(i => {
    const image = filmArt.images[i];
    return `<img src="${image.thumb}"${sizeFor(image.thumb)} alt="${filmArt.title}, ${image.label}" decoding="async">`;
  });
  return `<a class="home-prints" href="#art/photography" aria-label="${filmArt.title}, ${filmArt.date}. View all ${filmArt.images.length} photographs">
    <span class="home-prints-images">${previews.join('')}</span>
    <span class="home-prints-caption"><span><em>${filmArt.title}</em>, ${filmArt.date}</span><span>${filmArt.images.length} photographs <span aria-hidden="true">→</span></span></span>
  </a>`;
}
function home(){
  return `<section class="home-hero">
    <div class="hero-type">
      <div class="hero-copy">
        <h1 class="studio-note">${studioNote}</h1>
        <p class="practice">${introduction}</p>
        ${homePrints()}
      </div>
    </div>
    ${gardenMarkup()}
  </section>
  <section class="selected" aria-labelledby="selected-title">
    <header class="selection-header">
      <h2 id="selected-title">Selected work</h2>
      <div class="order" role="group" aria-label="Arrange selected work">
        <button data-order="category" aria-pressed="${selectionOrder === 'category'}" aria-controls="selection">By category</button>
        <button data-order="timeline" aria-pressed="${selectionOrder === 'timeline'}" aria-controls="selection">Timeline</button>
      </div>
    </header>
    <div id="selection" aria-live="polite">${selection()}</div>
    <div class="work-index">${link('#hci','All HCI projects')}${link('#art','Art collection')}</div>
  </section>`;
}

function seriesImages(work, lazy) {
  return `<span class="painting-series series-${work.id}">${work.images.map(image =>
    `<span>${artworkImage(image, lazy)}</span>`).join('')}</span>`;
}

function artPiece(a) {

  const photos = a.panels || a.singleView ? artworkImage(a.images[0]) : a.series ? seriesImages(a, true) : a.images.map(i => artworkImage(i)).join('');
  const painting = fallPaintings.includes(a.id);
  const caption = a.series
    ? `<div class="series-titles">${a.images.map(i=>`<h3><em>${esc(i.label)}</em></h3>`).join('')}</div>
       <span><strong>${a.format}</strong>, ${a.date}, ${esc(a.medium)}, ${esc(a.dimensions)} each</span>`
    : painting || a.format
      ? `<h3>${paintingLabel(a)}</h3><span>${paintingMaterials(a)}</span>`
      : `<h3>${esc(a.title)}</h3><span>${artInfo(a).map(esc).join('<br>')}</span>`;
  return `<figure${a.panels?' id="the-best-age"':''} class="art-piece art-${a.id}${painting?' fall-painting':''}">
    ${painting ? '<figcaption>'+caption+'</figcaption>' : ''}
    <button class="art-image-group" data-artwork="${a.id}" aria-label="View ${esc(a.title)}${a.format && !a.panels ? ', '+a.format : ''}">
      ${photos}
      ${(a.singleView||a.panels)&&a.images.length>1?'<span class="views-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.35"><rect x="6" y="3" width="11" height="11"/><path d="M3 6v11h11"/></svg></span>':''}
    </button>
    ${painting ? '' : '<figcaption>'+caption+'</figcaption>'}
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
  return `<section class="print-series ${dedicated?'full-series':'print-contact'}" aria-labelledby="print-heading">
    <div class="folio-heading">
      <div><h3 id="print-heading">${filmArt.title}</h3><p>${filmArt.date}, ${filmArt.images.length} gelatin silver prints</p></div>
      ${dedicated ? '' : '<a class="series-index" href="#art/photography">Photography →</a>'}
    </div>
    <div class="print-grid">${filmArt.images.map((image,i)=>`<figure>
      ${folioButton(filmArt,i)}
      <figcaption><span><em>${filmArt.title}, ${image.label}</em>, ${filmArt.date}</span>
        <span>${filmArt.medium}, ${filmArt.dimensions}</span></figcaption>
    </figure>`).join('')}</div>
  </section>`;
}
function transferSeries() {
  return `<section id="after-sophia-yang" class="transfer-series full-pairs" aria-labelledby="transfer-heading">
    <div class="installation-spread">
      ${folioButton(panelArt,0)}
      <div class="installation-info">
        <div class="folio-heading"><div><h3 id="transfer-heading">${panelArt.title}</h3>
          <p>${panelArt.date}<br>${panelArt.medium}<br>${panelArt.note}</p></div></div>
        ${folioButton(panelArt,1)}
      </div>
    </div>
    <div class="pair-heading"><h4>Originals and hot wax transfers</h4>
    </div>
    <div class="pair-grid">${panelArt.images.slice(2).map((item,i)=>`<figure>
      ${folioButton(panelArt,i+2)}
      <figcaption>${pairCaption(item)}</figcaption>
    </figure>`).join('')}</div>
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
    const recent = [...fallPaintings,'as-i-found-it','transfers'];
    const idx = work => recent.includes(work.id) ? recent.indexOf(work.id) : recent.length;
    return idx(a)-idx(b) || artMonth(b)-artMonth(a);
  };
  return `<section class="page-heading"><h1>${category==='all'?'Artwork':CATEGORIES[category]}</h1></section>
    <nav class="art-tabs" aria-label="Art categories">${Object.entries(CATEGORIES).map(([id,name]) =>
      `<a href="#art${id==='all'?'':'/'+id}"${id===category?' aria-current="page"':''}>${name}</a>`).join('')}
      ${dated.length>1?`<span class="year-jumps" role="group" aria-label="Jump to year">${dated.map(y=>`<button data-scroll="year-${y}">${y}</button>`).join('')}</span>`:''}</nav>
    <div class="exhibition">${years.map(y=>exhibit(items.filter(a=>artYear(a)===y).sort(withinYear),y,category)).join('')}</div>
    ${items.includes(panelArt)||items.includes(filmArt)?'<p class="documentation-credit">All photographs by Sophia Yang</p>':''}`;
}

function about(){
  const clay = 'assets/cases/p3-painting-clay.webp';
  const hands = 'assets/p1-hands-polished.webp';
  return `<article class="profile">
    <div class="profile-spread">
      <header>
        <h1>Sophia Yang</h1>
        <p class="profile-lead">I’m an artist based in St. Louis. I work across painting, photography, ceramics and interactive installation.</p>
      </header>
      <figure class="profile-studio">
        <img src="${clay}"${sizeFor(clay)} alt="A floral study on a clay tile, with brushes and blue underglaze on my worktable." decoding="async">
        <img src="${hands}"${sizeFor(hands)} alt="Red threads drawn tight across two gloved mechanical hands." decoding="async">
        <figcaption>In the studio, 2026</figcaption>
      </figure>
      <div class="profile-copy">
        <p>In a Chinese wedding song I grew up reading, a peach tree blossoms, bears fruit and fills out with leaves. Each verse returns to the bride. I love the imagery, and I’m uneasy with how inevitable it makes the course of her life sound.</p>
        <p>In <a href="#art/painting/the-best-age"><em>The Best Age</em></a>, I painted a petal that could be opening or folding under its own weight. In <a href="#project/intimacy"><em>A Scale for Intimacy</em></a>, the red thread that draws two hands together pulls hard enough to leave a mark.</p>
        <div class="profile-links"><a href="mailto:jimeng.y@wustl.edu">jimeng.y@wustl.edu <span aria-hidden="true">↗</span></a><a href="${CV_URL}" target="_blank" rel="noopener">CV (PDF) <span aria-hidden="true">↗</span></a></div>
      </div>
    </div>
    <div class="profile-record">
      <section><h2>Education</h2>
        <dl>
          <div><dt>2023–27</dt><dd><strong>Washington University in St. Louis</strong>BFA candidate in Studio Art, expected May 2027<br>Minors in Human–Computer Interaction and Art History &amp; Archaeology</dd></div>
          <div><dt>2025</dt><dd><strong>Santa Reparata International School of Art</strong>Summer study in Florence, Italy</dd></div>
        </dl>
      </section>
      <section><h2>Selected exhibitions</h2>
        <dl>
          <div><dt>2026</dt><dd><strong><em>Preheat the Oven</em></strong>WashU Sam Fox School Gallery, St. Louis</dd></div>
          <div><dt>2025</dt><dd><strong><em>Foundations and Sophomore Exhibition</em></strong>Steinberg Gallery, St. Louis</dd></div>
        </dl>
      </section>
    </div>
  </article>`;
}

function closeMenu(){document.getElementById('main-nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false')}
let cleanupInteractions=()=>{};
let openRoute = '';
const scrollPositions = new Map();
const chapterAliases = {
  intimacy:{
    research:'intimacy-research', inspiration:'rs-0', history:'rs-1', survey:'rs-2',
    interviews:'rs-3', theory:'rs-theory', field:'rs-4', concept:'intimacy-concept',
    fabrication:'intimacy-form', hardware:'intimacy-control', matching:'intimacy-rules',
    try:'intimacy-trial', experience:'intimacy-final'
  },
  'not-mine':{overview:'not-mine-premise',exploration:'not-mine-premise',design:'nm-scenes',
    scenes:'nm-scenes',props:'nm-props',animation:'not-mine-animation',interaction:'not-mine-system',training:'not-mine-system',
    timing:'nm-timing-test',programming:'nm-programming',subway:'nm-stories',stories:'nm-stories',experience:'nm-stories',
    feedback:'nm-feedback',reflection:'nm-reflection'},
  authorship:{
    language:'authorship-language',directions:'authorship-directions',revision:'authorship-revision',
    models:'authorship-models',workbench:'authorship-workbench',clay:'authorship-clay',
    reflection:'authorship-reflection',fish:'authorship-fish',stones:'authorship-stones',
    swan:'authorship-swan',tools:'authorship-tools',reading:'authorship-reading'
  }
};
function goToSection(target,keyboard=false,animate=true) {
  if (!target) return;
  if (keyboard) {
    const heading = target.querySelector('h2,h3') || target;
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
  if (route === openRoute && (page==='project'||targetId)) {
    if (targetId) goToSection(document.getElementById(targetId),true);
    else scrollTo({top:0,behavior:'instant'});
    return;
  }
  if(openRoute) scrollPositions.set(openRoute,window.scrollY);
  const backToList = openRoute.startsWith('project/') && (page==='hci'||page==='home');
  const restore = backToList ? scrollPositions.get(route) || 0 : 0;
  const returningFrom = openRoute.split('/')[1];
  if (viewer.open) viewer.close();
  cleanupInteractions();
  openRoute = route;
  main.innerHTML=page==='hci'?hci():page==='project'?(owns(PROJECTS,id)?renderCase(id):home()):page==='art'?art(id):page==='about'?about():home();
  document.documentElement.lang='en';
  document.title=(page==='project'&&PROJECTS[id]?PROJECTS[id].title:page==='hci'?'HCI Work':page==='art'?(CATEGORIES[id]||'Artwork'):page==='about'?'About':'Selected work')+' by Sophia Yang';
  const activeNav = page==='project'?'hci':page;
  document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===activeNav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.querySelectorAll('.cv-link').forEach(a=>a.href=CV_URL);
  closeMenu();
  const stopInteractions = setupPortfolioInteractions();
  const stopGarden = setupGarden(main);
  scrollTo({top:restore,behavior:'instant'});
  if (backToList && restore) {
    const linkBack = [...main.querySelectorAll('a[href]')].find(a => a.hash === projectLink(returningFrom));
    linkBack?.focus({preventScroll:true});
  } else if (!targetId && location.hash) {
    main.focus({preventScroll:true});
  }
  // Recompute only after font metrics settle. A late load must never override manual scrolling.
  if (targetId) {
    const target = document.getElementById(targetId);
    // Font swaps above a deep link can move the browser's scroll anchor.
    // Keep the scroll position stable so a real scroll still cancels our correction.
    const article = target?.closest('.case-v2-not-mine');
    if (article) article.style.overflowAnchor = 'none';
    goToSection(target,true,false);
    const top = window.scrollY;
    document.fonts.ready.then(()=>{
      if(target?.isConnected && Math.abs(window.scrollY-top) < 2) goToSection(target,false,false);
      article?.style.removeProperty('overflow-anchor');
    });
  }
  cleanupInteractions = () => {
    stopInteractions();
    stopGarden();
  };
}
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
  if (viewerWork?.singleView) {
    document.getElementById('large-caption').textContent = viewerWork===filmArt
      ? [filmArt.title,images[0].label,filmArt.date,filmArt.medium,filmArt.dimensions].join(', ')
      : [viewerWork.title,images[0].label].join(', ');
  }
  if (viewerWork?.panels) {
    const info=chosen==='0'?artInfo(viewerWork):[images[0].label,viewerWork.date,viewerWork.medium,'50 × 25 in.'];
    document.getElementById('large-caption').textContent = [viewerWork.title,...info].join(', ');
  }
  if (series) {
    const title = all ? viewerWork.title : images[0].label;
    document.getElementById('large-caption').textContent = [title, ...artInfo(viewerWork, all)].join(', ');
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
  document.getElementById('large-caption').textContent = caption;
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
  const overview=transfers && ['pairs','wall'].includes(activeView);
  const count=transfers?pairCount:viewerImages.length;
  const index=transfers?activePair:Number(activeView);
  for(const b of viewer.querySelectorAll('[data-slide]')){
    b.hidden=count<2;
    b.setAttribute('aria-label',(b.dataset.slide==='1'?'Next':'Previous')+(transfers?' pair':' image'));
  }
  document.getElementById('view-count').textContent=count<2||overview||activeView==='all'?'':(transfers?'Pair ':'')+(index+1)+' of '+count;
  for(const b of viewer.querySelectorAll('[data-thumb]')){
    const on=!overview&&Number(b.dataset.thumb)===index;
    b.setAttribute('aria-pressed',String(on));
    if(on && viewer.open) b.scrollIntoView({block:'nearest',inline:'nearest'});
  }
}
function advance(direction){
  if(viewerWork===panelArt){
    if (activeView==='wall' && direction>0) return transferView('pairs');
    if (activeView==='pairs' && direction<0) return transferView('wall');
    if (activeView==='compare' && activePair===0 && direction<0) return transferView('pairs');
    if (activeView==='compare' && activePair===pairCount-1 && direction>0) return transferView('wall');
    if(['pairs','wall'].includes(activeView))activePair=direction>0?-1:0;
    changePair(direction);
  }else if(viewerImages.length>1){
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
  const order = e.target.closest('[data-order]');
  if (order) {
    selectionOrder = order.dataset.order;
    document.querySelectorAll('[data-order]').forEach(button => button.setAttribute('aria-pressed',String(button === order)));
    document.getElementById('selection').innerHTML = selection();
  }
  const work=e.target.closest('[data-artwork]');if(work){const a=ART.find(a=>a.id===work.dataset.artwork);showImages(a.images,[a.title,...artInfo(a),a.note].filter(Boolean).join(', '),work)}
  const panel = e.target.closest('[data-panel]');
  if (panel) displayView(panel.dataset.panel);
  const anchor=e.target.closest('[data-scroll]');
  if(anchor) goToSection(document.getElementById(anchor.dataset.scroll),!e.detail);
  const internal = e.target.closest('a[href^="#"]');
  if (internal && internal.hash === location.hash && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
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
