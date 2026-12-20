// The hit areas and cut lines use the coordinates of my 1676 × 876 drawing.
// A cut line can follow the ink more closely than the larger touch target.
function renderScaleConcept() {
  const parts = [
    {
      title:'Profile scores', area:[428,500,640,350], pin:[755,787],
      outline:'425,507 1009,507 1067,545 1067,852 425,852',
      reason:'I wanted visitors to recognise <strong>their own ratings</strong> in the moment the figures reach for each other.',
      photo:'final-system/evaluation.jpg', alt:'The display breaks the two totals down into four weighted scores.',
      text:'I placed the screen between the figures so you can see how the <strong>four weighted scores</strong> lead to the gesture.'
    },
    {
      title:'Head servos', area:[183,138,255,313], pin:[383,274],
      outline:'205,148 440,148 440,219 401,355 412,401 310,425 194,425 194,332',
      reason:'I wanted the figures to <strong>consult the score</strong> before they looked at each other. That pause reveals who directs their gaze.',
      model:'head-mount', modelAlt:'The neck mount pivots on two perpendicular axes.',
      photo:'concept/detail-neck.webp', alt:'Two servos sit at right angles in the neck assembly.',
      text:'One servo <strong>tilts</strong> each head towards the screen. The other <strong>turns</strong> it towards or away from its partner.'
    },
    {
      title:'Threads at the eyes', area:[439,45,620,436], pin:[648,189],
      outline:'438,109 635,72 787,56 1030,56 1052,272 1040,494 424,494 424,397 439,364',
      reason:'Running red threads from the eyes makes <strong>eye contact</strong> look like a gesture someone else can pull into place.',
      photo:'final-system/thread-eye.jpg', alt:'Elastic cord runs from both eyes of the printed head.',
      text:'The distance to the guide changes with each turn. <strong>0.8 mm elastic cord</strong> stretches and recovers as the head moves.'
    },
    {
      title:'Thread guides', area:[1150,0,457,288], pin:[1323,99],
      outline:'1170,0 1590,0 1590,85 1468,85 1468,285 1170,285',
      reason:'I wanted the eye to follow the <strong>red strands</strong> from the figures to the source of the pull.',
      photo:'final-system/guide-ring.jpg', alt:'The red threads pass through a clear ring beneath the hands.',
      text:'I replaced the pulleys in my sketch with a <strong>clear ring</strong>. It gathers the strands below the hands while keeping their path visible.'
    },
    {
      title:'Wrist servos', area:[1430,410,238,149], pin:[1590,495],
      outline:'1469,180 1665,180 1665,557 1418,557 1418,460 1470,390',
      reason:'I wanted the tightening <strong>red thread</strong> to look as if it were pulling the hands together.',
      model:'wrist', modelAlt:'The two wrist mounts rotate in opposite directions.',
      photo:'concept/detail-wrist.webp', alt:'Two servos are mounted at the bases of the printed wrists.',
      text:'Pulling directly on the thread could jam the mechanism. Two servos turn the wrists <strong>45°</strong> in opposite directions. Once the hands meet, the drum takes up the slack.'
    },
    {
      title:'Thread at the hands', area:[1100,289,568,117], pin:[1420,315],
      outline:'1100,289 1468,289 1468,180 1600,180 1600,405 1445,405 1445,382 1100,382',
      reason:'I wanted a successful match to leave a <strong>physical mark</strong>. A smooth glove conceals the groove until the thread pulls tight.',
      photo:'build/groove-contact.webp', alt:'A taut red strand indents the white glove over a groove in the printed hand.',
      text:'I chose <strong>1 mm nylon</strong> for its low stretch. It presses the glove into the <strong>narrow groove</strong> in each printed hand.'
    },
    {
      title:'Take-up reel', area:[12,461,403,375], pin:[271,608],
      outline:'30,478 355,478 355,814 30,814',
      reason:'I needed enough <strong>slack</strong> for the hands to move freely, then a controlled pull as soon as they met.',
      model:'belt', modelAlt:'The belt links the small motor pulley to the larger spool pulley.',
      photo:'concept/detail-belt.webp', alt:'A toothed belt connects the motor to the pulley under the spool.',
      text:'I combined the separate reel in my sketch with the winding drum. A <strong>toothed belt</strong> lets the motor sit beside the spool.'
    },
    {
      title:'Winding drum', area:[1079,416,350,455], pin:[1313,749],
      outline:'1106,451 1417,451 1417,555 1512,555 1512,750 1546,750 1546,874 1215,874 1215,589 1106,589',
      reason:'Both figures answer to <strong>one decision</strong>. I wanted a single movement to put tension on both bodies at once.',
      photo:'concept/detail-drum.webp', alt:'Red strands descend to separate posts around the rim of the white spool.',
      text:'I anchored each strand to a <strong>separate post</strong> on the same drum. One rotation winds them together.'
    },
    {
      title:'Lifting platform', area:[1433,569,239,294], pin:[1556,728],
      outline:'1215,568 1675,568 1675,874 1215,874',
      reason:'I wanted the pull to remain visible after the hands stopped moving. The <strong>descending platform</strong> draws the viewer’s eye down the threads.',
      model:'lift', modelAlt:'Two upright rails guide the spool platform.',
      photo:'build/lowered.webp', alt:'The spool platform at the bottom of its travel.',
      text:'Two stepper motors keep the platform level. As it descends, the distance to the hands increases and the strands <strong>tighten</strong>.'
    }
  ];
  const width = 1676, height = 876;
  const x = n => (100*n/width).toFixed(3)+'%';
  const y = n => (100*n/height).toFixed(3)+'%';
  const drawing = 'assets/p1-concept/mechanism.webp';
  // Enlarge only the selected ink. Leave the rest of the sheet in place
  // as a faint reference, including when the part is at the edge.
  function focusLayer({outline},i) {
    const points = outline.split(' ').map(pair => pair.split(',').map(Number));
    const bounds = axis => {
      const values = points.map(point => point[axis]);
      return [Math.min(...values),Math.max(...values)];
    };
    const [left,right] = bounds(0), [top,bottom] = bounds(1);
    const scale = Math.min(3, (width-64)/(right-left), (height-48)/(bottom-top));
    const dx = (width-scale*(left+right))/2;
    const dy = (height-scale*(top+bottom))/2;
    return `<svg class="in-part-focus" viewBox="0 0 ${width} ${height}" aria-hidden="true" hidden>
      <defs><clipPath id="in-outline-${i}"><polygon points="${outline}"/></clipPath></defs>
      <g transform="translate(${dx} ${dy}) scale(${scale})" clip-path="url(#in-outline-${i})">
        <image href="${drawing}" width="${width}" height="${height}"/>
      </g>
    </svg>`;
  }
  return `<div class="in-mechanism">
    <p class="in-mechanism-hint">Select a red point to compare the sketch with the finished installation.</p>
    <div class="in-part-nav" hidden>
      <button type="button" class="in-part-close">Full drawing</button>
      <button type="button" data-in-step="-1" aria-label="Previous component">Previous</button>
      <span></span>
      <button type="button" data-in-step="1" aria-label="Next component">Next</button>
    </div>
    <div class="in-mechanism-body">
      <div class="in-mechanism-map" role="group" aria-label="Mechanical components">
        <img src="${drawing}" width="${width}" height="${height}" alt="Concept drawing linking the matching display to the heads, hands, red threads and winding mechanism." loading="lazy">
        ${parts.map(focusLayer).join('')}
        ${parts.map(({title,area:[l,t,w,h],pin:[a,b]},i)=>`<button type="button" data-in-part="${i}" aria-label="${title}" aria-expanded="false" aria-controls="in-component" style="left:${x(l)};top:${y(t)};width:${x(w)};height:${y(h)};--pin-x:${100*(a-l)/w}%;--pin-y:${100*(b-t)/h}%">
          <span aria-hidden="true"></span>
        </button>`).join('')}
        <button class="in-drawing-back" type="button" aria-label="Return to the full drawing" hidden></button>
      </div>
      <div id="in-component" aria-live="polite" aria-atomic="true">
        ${parts.map(({title,reason,model,modelAlt,photo,alt,text},i)=>`<div class="in-part" hidden>
          <h4 id="in-part-title-${i}">${title}</h4>
          <p>${reason}</p>
          <div class="in-part-media">
            ${model?`<figure><img src="assets/p1-build/${model}.webp" alt="${modelAlt}" loading="lazy"><figcaption>Blender model</figcaption></figure>`:''}
            <figure><img src="assets/p1-${photo}" alt="${alt}" loading="lazy"><figcaption>${i===0?'Score display':'Finished installation'}</figcaption></figure>
          </div>
          <p>${text}</p>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

function setupScaleConcept(page) {
  const root = page.querySelector('.in-mechanism');
  if (!root) return;
  const pins = [...root.querySelectorAll('[data-in-part]')];
  const layers = root.querySelectorAll('.in-part-focus');
  const cards = root.querySelectorAll('.in-part');
  const hint = root.querySelector('.in-mechanism-hint');
  const nav = root.querySelector('.in-part-nav');
  const counter = nav.querySelector('span');
  const close = nav.querySelector('.in-part-close');
  const back = root.querySelector('.in-drawing-back');
  let active = -1;
  function show(index) {
    const open = index !== -1;
    const entering = active === -1;
    const last = active;
    active = index;
    root.classList.toggle('has-selection',open);
    hint.hidden = open;
    nav.hidden = back.hidden = !open;
    pins.forEach((pin,i) => {
      pin.hidden = open;
      pin.setAttribute('aria-expanded',String(i === index));
      // SVG roots do not implement HTMLElement.hidden.
      layers[i].toggleAttribute('hidden',i !== index);
      cards[i].hidden = i !== index;
    });
    if (!open) {
      pins[last].focus();
      return;
    }
    counter.textContent = (index + 1) + ' / ' + cards.length;
    if (entering) {
      close.focus({preventScroll:true});
      const box = root.getBoundingClientRect();
      if (box.top < parseFloat(getComputedStyle(root).scrollMarginTop) || box.bottom > window.innerHeight) {
        root.scrollIntoView({block:'start'});
      }
    }
  }
  const step = n => show((active+n+cards.length)%cards.length);
  pins.forEach((pin,i) => pin.addEventListener('click',() => show(i)));
  nav.querySelectorAll('[data-in-step]').forEach(button => {
    button.addEventListener('click',() => step(Number(button.dataset.inStep)));
  });
  root.addEventListener('keydown',event => {
    if (active === -1) return;
    if (event.key === 'Escape') show(-1);
    else if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
    else return;
    event.preventDefault();
  });
  [close,back].forEach(button => button.addEventListener('click',() => show(-1)));
}
