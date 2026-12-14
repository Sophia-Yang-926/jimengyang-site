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
  id:'as-i-found-it', title:'As I Found It', category:'photography', date:'2026',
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
  note:'Installation view, overall dimensions variable',
  images:[
    plate('after-sophia-yang-wall','Twenty painted and transferred wood panels arranged in five rows on the gallery wall.','Gallery wall'),
    plate('after-sophia-yang-installation','An extended hanging of the twenty panels, with painted originals above their wax transfers.','Extended installation'),
    ...subjects.map((subject,i) => {
      const num = folioNumber(i);
      const stem = 'after-sophia-yang-'+num;
      const dims = panelSizes[[0,1,2,0,2,0,2,1,2,2][i]];
      return {
        ...plate(stem, subject+' on the original at left and its hot wax transfer at right.', 'No. '+num),
        sides:['Original','Transfer'].map((side,j) => ({
          src:'assets/art/2026/'+stem+'-'+side.toLowerCase()+'.webp',
          label:'No. '+num+' · '+side, alt:subject+', '+side.toLowerCase()+' on wood.',
          medium:j?'Hot wax transfer on wood':'Acrylic, marker and ballpoint pen on paper mounted on wood',
          dimensions:dims[j]+' × 1⅝ in.'
        }))
      };
    })
  ]
};
const panelURL = (i,small=false) => panelArt.images[i][small?'thumb':'src'];
const pairCount = panelArt.images.length-2;
let activePair = 0;
const pairCaption = (item,side) => {
  const title = '<em>'+panelArt.title+', '+item.label+'</em>, '+panelArt.date;
  const labels = item.sides.map((part,j) => {
    if (side!==undefined && j!==side) return '';
    return '<span><b>'+(j?'Right':'Left')+'</b> '+part.medium+', '+part.dimensions+'</span>';
  });
  return '<span>'+title+'</span>'+labels.join('');
};

function transferView(mode) {
  const stage = document.getElementById('viewer-images');
  const pair = panelArt.images[activePair+2];
  const installation = mode==='wall'||mode==='pairs';
  const side = mode==='original'?0:mode==='transfer'?1:undefined;
  const photo = installation ? panelArt.images[mode==='wall'?0:1] : side===undefined ? pair : pair.sides[side];
  activeView = mode;
  stage.classList.remove('multiple','zoom-panel');
  stage.innerHTML = artworkImage(photo,false);
  document.getElementById('viewer-panels').querySelectorAll('[data-view]').forEach(btn=>{
    btn.setAttribute('aria-pressed',String(btn.dataset.view===mode));
    if (['original','transfer'].includes(btn.dataset.view)) btn.hidden=installation;
  });
  const caption = document.getElementById('large-caption');
  if (installation) caption.textContent = [panelArt.title,panelArt.date,panelArt.medium,panelArt.note].join(', ');
  else caption.innerHTML = pairCaption(pair,side);
  updateArrows();
}
function startTransfers(start) {
  activePair = start>1 ? start-2 : 0;
  document.getElementById('viewer-panels').innerHTML = [
    ['wall','Gallery wall'],['pairs','Extended installation'],['compare','Individual pairs'],
    ['original','Left panel'],['transfer','Right panel']
  ].map(([mode,label])=>'<button type="button" data-view="'+mode+'">'+label+'</button>').join('');
  buildStrip(panelArt.images.slice(2).map((item,i)=>[i,item.thumb,panelArt.title+', '+item.label]));
  transferView(start===0?'wall':start===1?'pairs':'compare');
}
function changePair(delta) {
  activePair=(activePair+delta+pairCount)%pairCount;
  transferView(['original','transfer'].includes(activeView)?activeView:'compare');
}
function handleTransfers(e) {
  const b=e.target.closest('[data-view]');
  if (b) transferView(b.dataset.view);
}
