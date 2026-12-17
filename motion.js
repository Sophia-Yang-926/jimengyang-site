/* Use the real window and thumbnail bounds. Leave the zoom/pan transform alone. */
(() => {
  const dialog = document.getElementById('image-viewer');
  const stage = document.getElementById('viewer-images');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let entrance, change;

  // Reserve the full print's bounds while its thumbnail is still the background.
  function reservePreview() {
    const img = stage.firstElementChild;
    if (!dialog.open || stage.childElementCount !== 1 || !(img instanceof HTMLImageElement) ||
        img.complete || img.style.aspectRatio || dialog.classList.contains('transfer-viewer')) return;
    const w = Number(img.getAttribute('width'));
    const h = Number(img.getAttribute('height'));
    if (!w || !h) return;
    const limit = dialog.classList.contains('photo-gallery') ? stage.clientHeight : innerHeight * .72;
    img.style.aspectRatio = 'auto ' + w + ' / ' + h;
    img.style.width = Math.min(w, limit * w / h) + 'px';
    img.style.height = 'auto';
    img.addEventListener('load', () => {
      img.style.width = img.style.height = img.style.aspectRatio = '';
    }, {once:true});
  }

  function thumbnailTransform(opener) {
    if (!opener?.isConnected) return 'scale(.985)';
    const source = opener.querySelector('.selection-image,.am-detail,.am-landscape,.am-training-window') || opener;
    const from = source.getBoundingClientRect();
    const panel = dialog.getBoundingClientRect();
    const image = (stage.children.length === 1 ? stage.firstElementChild : stage).getBoundingClientRect();
    if (!from.width || !from.height || !image.width || !image.height || from.bottom <= 0 || from.top >= innerHeight)
      return 'scale(.985)';
    const scale = Math.min(1,from.width / image.width,from.height / image.height);
    const dx = from.left + from.width/2 - (panel.left + panel.width/2) -
      scale * (image.left + image.width/2 - panel.left - panel.width/2);
    const dy = from.top + from.height/2 - (panel.top + panel.height/2) -
      scale * (image.top + image.height/2 - panel.top - panel.height/2);
    return 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')';
  }
  new MutationObserver(() => {
    reservePreview();
    change?.cancel();
    // Let a quick dismissal retrace just the distance already covered.
    if (!dialog.open) {
      if (!reduce.matches && entrance?.playState === 'running') entrance.reverse();
      return;
    }
    entrance?.cancel();
    if (reduce.matches || !dialog.animate) return;
    const from = thumbnailTransform(viewerOpener);
    dialog.style.setProperty('--thumbnail',from);
    entrance = dialog.animate([{transform:from,opacity:.22},{transform:'none',opacity:1}],
      {duration:200,easing:'cubic-bezier(.2,.7,.23,1)'});
    for (const el of dialog.querySelectorAll('.view-tools,.viewer-footer,#filmstrip,#viewer-panels')) {
      el.animate([{opacity:0},{opacity:1}],{delay:50,duration:125,fill:'backwards'});
    }
  }).observe(dialog,{attributes:true,attributeFilter:['open']});

  new MutationObserver(() => {
    reservePreview();
    if (!dialog.open || reduce.matches || !stage.animate || entrance?.playState === 'running') return;
    change?.cancel();
    change = stage.animate([{opacity:.68},{opacity:1}],{duration:115,easing:'ease-out'});
  }).observe(stage,{childList:true});
})();

// Some browsers do not focus clicked buttons. Give the dialog a return target.
document.getElementById('main').addEventListener('click', event => {
  const trigger = event.target.closest('.eng-program :is([data-open-file],.eng-file),[data-read-source]');
  if (trigger && trigger !== document.activeElement) trigger.focus({preventScroll:true});
},true);

// The router restores focus before paint. Follow its choice, including after Next.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const main = document.getElementById('main');
  window.addEventListener('hashchange', event => {
    if (reduced.matches || !main.animate || event.newURL !== location.href) return;
    const [from, prior] = (new URL(event.oldURL).hash.slice(1) || 'home').split('/');
    const [page, id, section] = (location.hash.slice(1) || 'home').split('/');
    if (section || (from === page && prior === id)) return;
    const link = document.activeElement;
    const restored = main.contains(link) && link.matches('.selection-piece, .hci-entry > a, .art-tabs a');
    let surface;
    if (page === 'project') {
      surface = main.querySelector('.case-opening');
    } else if (page === 'art' && id && (from === 'home' || from === 'art')) {
      surface = main.querySelector('.exhibition');
    } else if (restored || (from === 'project' && page === 'hci') || (from === 'art' && prior && page === 'art' && !id)) {
      surface = main.querySelector('.selected, .hci-index, .exhibition');
    }
    if (!surface) return;
    surface.animate([{opacity: .62}, {opacity: 1}], {id:'work-arrival', duration:150, easing:'ease-out'});
    if (!restored) return;
    const label = link.querySelector('.project-title, .art-name em') || link;
    label.animate([{color:'var(--rose)'}, {color:'var(--rose)', offset:.35}, {}],
      {id:'work-return', duration:225, easing:'ease-out'});
  });
})();

// Use the existing control state so mouse, touch and keyboard share one cue.
(() => {
  const main = document.getElementById('main');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!main || !Element.prototype.animate) return;

  const pending = new WeakSet();
  function fade(panel) {
    if (!panel?.isConnected || panel.hidden || reduced.matches) return;
    panel.getAnimations().find(a => a.id === 'study-change')?.cancel();
    panel.animate([{opacity: .68}, {opacity: 1}], {id: 'study-change', duration: 125, easing: 'ease-out'});
  }

  function switchStudy(event) {
    if (reduced.matches || (event.type === 'keydown' && !['ArrowLeft','ArrowRight','Home','End'].includes(event.key))) return;
    const button = event.target.closest('button');
    if (!button || button.closest('dialog')) return;
    const timeline = button.closest('.nm-timeline');
    if (timeline && button.matches('.nm-lane-name, [data-step], [data-key]')) {
      // Hover may have already previewed the frame. Cue only a committed choice.
      requestAnimationFrame(() => fade(timeline.querySelector('.nm-inspect-key')));
      return;
    }
    const group = button.closest('[data-nm-switch], .nm-keys, .am-rounds, .eng-choice, .in-mechanism');
    if (!group || pending.has(group)) return;
    pending.add(group);
    const selected = () => group.querySelector('button[aria-current], button[aria-pressed=true], button[data-in-part][aria-expanded=true]');
    const before = selected();
    // Let the original handler choose the visible panel before the next paint.
    requestAnimationFrame(() => {
      pending.delete(group);
      const after = selected();
      if (!after || after === before || !group.isConnected) return;
      for (const id of after.getAttribute('aria-controls')?.split(' ') || []) {
        const panel = document.getElementById(id);
        // Leave the build video still. Timing panels use display:contents.
        const parts = panel?.querySelectorAll('.nm-build-note, .nm-timing-frame:not([hidden]) :is(.nm-camera, h4, p)');
        if (parts?.length) parts.forEach(fade);
        else fade(panel);
      }
    });
  }

  main.addEventListener('click', switchStudy, true);
  main.addEventListener('keydown', switchStudy, true);
})();

// WebKit drops closed dialogs from the top layer immediately. Preserve only
// their visual box while the native close event restores focus and scrolling.
if (!CSS.supports('overlay:auto')) {
  const pending = new WeakMap();
  document.addEventListener('beforetoggle', event => {
    const box = event.target;
    if (!box.matches('dialog:is(#image-viewer,.eng-reader,.am-folio,.nmp-reader)')) return;
    clearTimeout(pending.get(box));
    const leaving = event.newState === 'closed' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.toggleAttribute('data-leaving',leaving);
    if (leaving) pending.set(box,setTimeout(() => box.removeAttribute('data-leaving'),160));
  },true);
}
