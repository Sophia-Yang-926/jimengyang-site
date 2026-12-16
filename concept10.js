// Bounding boxes and pin centres follow the original 1676 × 876 concept drawing.
// The reel and pulley sketches describe an early thread path. The photographs
// show how I eventually combined the drives and replaced the guides.
function renderScaleConcept() {
  const parts = [
    {
      title:'Profile scores', area:[428,500,640,350], pin:[755,787],
      photo:'final-system/evaluation.jpg', alt:'The display breaks the two totals down into four weighted scores.',
      text:'I connected four sliders to an <strong>Arduino Uno Rev3</strong>. The computer <strong>weights the ratings</strong> and sends the result back to the board. I kept the calculation on screen so visitors could trace the gesture back to their choices.'
    },
    {
      title:'Head servos', area:[183,138,255,313], pin:[383,274],
      photo:'concept/detail-neck.webp', alt:'Two servos sit at right angles in the neck assembly.',
      text:'A <strong>JS6640 servo</strong> turns the base of the neck. A second servo tilts the head. Separate axes let each figure <strong>look down at the screen</strong> before turning towards or away from the other figure.'
    },
    {
      title:'Threads at the eyes', area:[439,45,620,436], pin:[648,189],
      photo:'final-system/thread-eye.jpg', alt:'Elastic cord runs from both eyes of the printed head.',
      text:'The distance from each eye to the guide changes as the head turns. I chose <strong>0.8 mm elastic cord</strong> because it <strong>stretches</strong> during the turn and recovers when the head returns.'
    },
    {
      title:'Thread guides', area:[1150,0,502,236], pin:[1323,99],
      photo:'final-system/guide-ring.jpg', alt:'The red threads pass through a clear ring beneath the hands.',
      text:'I sketched <strong>guide pulleys</strong> to redirect the threads. In the finished installation, a <strong>clear ring</strong> below the hands gathers the strands and guides them down to the spool.'
    },
    {
      title:'Wrist servos', area:[1438,395,230,169], pin:[1590,495],
      photo:'concept/detail-wrist.webp', alt:'Two servos are mounted at the bases of the printed wrists.',
      text:'The two <strong>wrist servos</strong> rotate in opposite directions by <strong>45°</strong>. I timed the hands to meet before the thread tightens, so the first gesture looks like a voluntary clasp.'
    },
    {
      title:'Thread at the hands', area:[1100,238,568,154], pin:[1420,298],
      photo:'build/hand-fit.webp', alt:'Nylon thread presses into the gloves wrapped around the printed hands.',
      text:'I wrapped <strong>1 mm nylon thread</strong> around the fingers. It stretches very little, so the pull presses each glove into a <strong>narrow groove</strong> in the print. The groove stays hidden while the thread is slack.'
    },
    {
      title:'Take-up reel', area:[12,461,403,375], pin:[271,608],
      photo:'concept/detail-belt.webp', alt:'A toothed belt connects a small motor pulley to the larger pulley under the spool.',
      text:'I first drew a separate reel to <strong>take up slack</strong>. In the finished mechanism, a stepper motor with a <strong>DM542S driver</strong> turns the spool through a toothed belt. The belt lets the motor sit beside the spool.'
    },
    {
      title:'Winding drum', area:[1079,416,350,455], pin:[1313,749],
      photo:'concept/detail-drum.webp', alt:'Red strands descend to separate posts around the rim of the white spool.',
      text:'I tied the strands to <strong>separate posts</strong> around one drum. A single rotation <strong>winds them together</strong>, making the pressure visible on both hands at once.'
    },
    {
      title:'Lifting platform', area:[1441,569,231,294], pin:[1548,733],
      photo:'build/lowered.webp', alt:'The platform carrying the spool at the bottom of the two lift rails.',
      text:'Two stepper motors, each with an <strong>HPD322 driver</strong>, lower the platform together to keep it level. As the spool winds, the descent <strong>increases the distance</strong> to the hands and tightens the threads.'
    }
  ];
  const x = n => (100*n/1676).toFixed(3)+'%';
  const y = n => (100*n/876).toFixed(3)+'%';
  return `<div class="in-mechanism">
    <p class="in-mechanism-hint">Select a part to see how I built it.</p>
    <div class="in-mechanism-map" role="group" aria-label="Mechanical components">
      <img src="assets/p1-concept/mechanism.webp" width="1676" height="876" alt="Concept drawing linking the matching display to the heads, hands, red threads and winding mechanism." loading="lazy">
      ${parts.map(({title,area:[l,t,w,h],pin:[a,b]},i)=>`<button type="button" data-in-part="${i}" aria-label="${title}" aria-haspopup="dialog" aria-controls="in-component" style="left:${x(l)};top:${y(t)};width:${x(w)};height:${y(h)};--pin-x:${100*(a-l)/w}%;--pin-y:${100*(b-t)/h}%">
        <span aria-hidden="true"></span>
      </button>`).join('')}
    </div>
    <dialog id="in-component" aria-labelledby="in-part-title-0">
      <button type="button" class="in-part-close" aria-label="Close component details" autofocus>×</button>
      <div aria-live="polite" aria-atomic="true">
        ${parts.map(({title,photo,alt,text},i)=>`<div class="in-part" hidden>
          <img src="assets/p1-${photo}" alt="${alt}" loading="lazy">
          <div><h4 id="in-part-title-${i}">${title}</h4><p>${text}</p></div>
        </div>`).join('')}
      </div>
      <div class="in-part-nav">
        <button type="button" data-in-step="-1" aria-label="Previous component">← Previous</button>
        <span></span>
        <button type="button" data-in-step="1" aria-label="Next component">Next →</button>
      </div>
    </dialog>
  </div>`;
}

function setupScaleConcept(page) {
  const root = page.querySelector('.in-mechanism');
  if (!root) return;
  const dialog = root.querySelector('dialog');
  const cards = [...dialog.querySelectorAll('.in-part')];
  const counter = dialog.querySelector('.in-part-nav span');
  let active = 0;
  function select(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card,i) => {card.hidden = i !== active;});
    dialog.setAttribute('aria-labelledby',cards[active].querySelector('h4').id);
    counter.textContent = (active + 1) + ' / ' + cards.length;
    dialog.scrollTop = 0;
  }
  root.querySelectorAll('[data-in-part]').forEach(button => {
    button.addEventListener('click', () => {
      select(Number(button.dataset.inPart));
      dialog.showModal();
    });
  });
  dialog.querySelectorAll('[data-in-step]').forEach(button => {
    button.addEventListener('click',() => select(active + Number(button.dataset.inStep)));
  });
  dialog.addEventListener('keydown',event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  dialog.querySelector('.in-part-close').addEventListener('click',() => dialog.close());
  dialog.addEventListener('click',event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
}
