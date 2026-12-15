// The numbered plates follow Sophia Yang's Fall 2026 Body of Work.
const folioNumber = index => String(index + 1).padStart(2, '0');
const plate = (stem, alt, label) => ({
  src: 'assets/art/2026/'+stem+'.webp',
  thumb: 'assets/art/2026/'+stem+'-web.webp',
  alt, label
});

const filmDescriptions = [
  'Branches hang over a leaning tree and its reflection in a sunlit stream.',
  'Two white grazing animals stand against a wall at the far end of a shaded lawn.',
  'Two birds stand in a clearing between a dark trunk and a pale forked tree.',
  'A newspaper wrapped in plastic rests at the edge of a pavement.',
  'A strip of rippling water recedes between two dark banks of trees.',
  'Two slender branches, fringed with moss, cross a pale sky.',
  'A riverboat seen through bare branches from a wooded hillside.',
  'A low bridge curves across a pond behind a long overhanging branch.',
  'Two people in light shirts look toward the camera between the open gates.',
  'A figure in white crouches among the plants beneath a twisting tree.',
  'Two sculpted figures stand at the edge of a reflecting pool.',
  'A rough stone outcrop catches the light under a canopy of leaves.',
  'Two elephants stand in a patch of bright sunlight against dense foliage.',
  'Round lily pads meet a scatter of reflected light on dark water.',
  'Two tall trees frame a narrow view across a sunlit lawn.'
];
const filmArt = {
  id:'as-i-found-it', title:'As I Found It', category:'photography', date:'August–December 2026',
  medium:'Gelatin silver print', dimensions:'8 × 10 in.', singleView:true,
  images:filmDescriptions.map((alt,i) => plate('as-i-found-it-'+folioNumber(i), alt, 'No. '+folioNumber(i)))
};

const subjects = [
  'Pink and burgundy petals', 'White flowers and teal leaves', 'A pond in green and red',
  'A blue and violet grid', 'Orange lilies', 'White blossoms against a grid',
  'Orange blossoms on blue', 'A green bird', 'White flowers on charcoal', 'Cranes and peonies'
];
const panelSizes = [
  ['8 × 9', '10 × 10'], ['9 × 8', '10 × 10'], ['7 × 11½', '9 × 16']
];
const panelArt = {
  id:'transfers',title:'After Sophia Yang',category:'painting',date:'2026',
  medium:'Mixed media and hot wax transfers on 20 wood panels',
  dimensions:'overall dimensions variable',
  images:[
    plate('after-sophia-yang-installation','Twenty wood panels in three staggered rows, with painted originals and hot wax transfers.','Installation view 1'),
    plate('after-sophia-yang-wall','Twenty wood panels arranged in a grid of five rows and four columns.','Installation view 2'),
    ...subjects.map((subject,i) => {
      const num = folioNumber(i);
      const stem = 'after-sophia-yang-'+num;
      const dims = panelSizes[[0,1,2,0,2,0,2,1,2,2][i]];
      return {
        ...plate(stem, subject+' on the original at left and its hot wax transfer at right.', 'No. '+num),
        sides:['Original','Transfer'].map((side,j) => ({
          src:'assets/art/2026/'+stem+'-'+side.toLowerCase()+'.webp',
          label:'No. '+num+', '+side, alt:subject+', '+side.toLowerCase()+' on wood.',
          medium:j?'Hot wax transfer on wood':'Acrylic, marker and ballpoint pen on paper mounted on wood',
          dimensions:dims[j]+' × 1⅝ in.'
        }))
      };
    })
  ]
};
const panelURL = (i,small=false) => panelArt.images[i][small?'thumb':'src'];
const installationModes = ['panorama','wall'];
const panelPairs = panelArt.images.slice(installationModes.length);
const pairCount = panelPairs.length;
let activePair = 0;

function transferView(mode) {
  const stage = document.getElementById('viewer-images');
  const pair = panelPairs[activePair];
  const installation = panelArt.images[installationModes.indexOf(mode)];
  const side = mode==='original'?0:mode==='transfer'?1:undefined;
  const photo = installation || (side===undefined ? pair : pair.sides[side]);
  activeView = mode;
  stage.classList.remove('multiple','zoom-panel');
  stage.innerHTML = artworkImage(photo,false);
  const controls = document.getElementById('viewer-panels');
  const detail = controls.querySelector('.panel-choices');
  detail.hidden = !!installation;
  controls.querySelectorAll('[data-view]').forEach(btn=>{
    const selected = btn.dataset.view === 'works' ? !installation : btn.dataset.view === mode;
    btn.setAttribute('aria-pressed',String(selected));
  });
  const caption = document.getElementById('large-caption');
  if (installation) caption.innerHTML = artLabel(panelArt, {view:photo.label});
  else caption.innerHTML = artLabel(panelArt,{image:pair,side});
  updateArrows();
}
function startTransfers(start) {
  activePair = Math.max(0,start-installationModes.length);
  const control = (mode,label)=>`<button type="button" data-view="${mode}">${esc(label)}</button>`;
  document.getElementById('viewer-panels').innerHTML =
    installationModes.map((mode,i)=>control(mode,panelArt.images[i].label)).join('') +
    control('works','Originals and transfers') +
    `<span role="group" aria-label="Panels to display" class="panel-choices" hidden>
      ${control('compare','Both')}${control('original','Original')}${control('transfer','Wax transfer')}
    </span>`;
  buildStrip(panelPairs.map((item,i)=>[i,item.thumb,panelArt.title+', '+item.label]));
  transferView(installationModes[start] || 'compare');
}
function advanceTransfers(delta) {
  // Keep a single-panel comparison on the same side while paging through the series.
  if (activeView==='original' || activeView==='transfer') {
    activePair=(activePair+delta+pairCount)%pairCount;
    return transferView(activeView);
  }
  const index = activeView==='compare' ? activePair + installationModes.length : installationModes.indexOf(activeView);
  const next = (index + delta + panelArt.images.length) % panelArt.images.length;
  if (installationModes[next]) return transferView(installationModes[next]);
  activePair = next - installationModes.length;
  transferView('compare');
}
function handleTransfers(e) {
  const b=e.target.closest('[data-view]');
  if (b) transferView(b.dataset.view==='works' ? 'compare' : b.dataset.view);
}
