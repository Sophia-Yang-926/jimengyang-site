/* Short, local previews. They never click a control or change a study's state. */
(() => {
  const main = document.querySelector('main');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const controls = 'a[href],button,select,input:not([type=hidden]),summary,[role=button],[role=slider]';
  const types = [
    ['flower', '[data-garden-piece]'],
    ['cover', '.hci-entry>a,a.selection-piece'],
    ['enlarge', '[data-am-image],button[data-artwork]'],
    ['film', '[data-film]'],
    ['chapter', '.case-nav button'],
    ['choice', 'button.nm-jump'],
    ['lens', '.am-lens-surface'],
    ['stage', '.am-station'],
    ['portrait', '.rs-scholar'],
    ['point', '.in-wealth button,.eng-choice [data-wealth]'],
    ['fold', '.rs-leaf'],
    ['turn', '.rs-turn'],
    ['period', '.era-scene'],
    ['note', '.rn-note'],
    ['theme', '[data-rn-theme]'],
    ['pin', '[data-in-part]'],
    ['prop', '.nm-hot'],
    ['joint', '.nm-passenger [data-control]'],
    ['frame', '[data-key],.nm-strip input'],
    ['station', '.nm-route [data-sample-rain],.nm-build [data-build]'],
    ['sample', '.nm-pick button,[data-model],[data-board],[data-sample],[data-sample-home],[data-sample-party]'],
    ['field', 'input,select'],
    // These controls have their own discovery animation, or are transparent dismiss areas.
    ['native', '.nm-hit,[data-joint],.nm-paper-choice,.in-drawing-back,.skip'],
    ['ink', 'a,summary,.menu-toggle,.year-jumps button,.close-viewer'],
    ['ink', '.era-entry button,.rs-fan-tools button,.sc-restart,.sc-random,.sc-roles button,.eng-file'],
    ['ink', '.nm-toggle-door,.nm-lane-name,.nm-playback,.nm-start-button,.nmp-link,.nmp-options [data-option],[data-expand-code]'],
    ['ink', '.am-text-link,[data-am-close]']
  ];
  const kind = el => types.find(([,selector]) => el.matches(selector))?.[0] || 'control';
  let observer;
  const seen = new WeakSet();
  const active = new Map();
  function end(el) {
    clearTimeout(active.get(el));
    active.delete(el);
    el.classList.remove('show-guide');
    el.style.removeProperty('--guide-delay');
  }
  function reveal(entries, source) {
    if (source !== observer) return;
    const order = new Map();
    for (const entry of entries) {
      if (!entry.isIntersecting || !entry.intersectionRect.width || !entry.intersectionRect.height) continue;
      const el = entry.target;
      if (!el.isConnected || el.matches(':disabled,[aria-disabled=true]') || el.closest('[inert]')) continue;
      observer.unobserve(el);
      seen.add(el);
      if (reduced.matches || el.matches(':focus-visible,:active')) continue;
      const group = el.closest('.sc-sliders,.hci-group,.selection-grid,.era-map,.am-journey') || el.parentElement;
      const index = order.get(group) || 0;
      order.set(group,index + 1);
      // Hint at a group once. Never leave a wave of animation behind the pointer.
      const guidedSet = el.matches('[data-guide=period],[data-guide=portrait],[data-guide=point],[data-guide=station]');
      if (index > 0 && !guidedSet) continue;
      const delay = 100 + (guidedSet ? index * 115 : 0);
      el.style.setProperty('--guide-delay', delay+'ms');
      el.classList.add('show-guide');
      active.set(el, setTimeout(()=>end(el), delay+880));
    }
  }
  function watch(el) {
    if (el && !reduced.matches && !seen.has(el)) observer?.observe(el);
  }
  function prepare(root) {
    root.querySelectorAll(controls).forEach(el => {
      const type = kind(el);
      el.dataset.guide = type;
      // Group timeline ticks, notes and movable parts so they show a single sequence.
      if (['native','joint','prop','note','lens','frame','turn'].includes(type)) return;
      if (!['ink','chapter','flower','choice'].includes(type)) watch(el);
    });
    root.querySelectorAll('.nm-passenger,.nm-editor,.rn-sheet,.rs-framework,.am-lens').forEach(watch);
  }
  // Paging through works or changing a study rebuilds just these lists. Keep
  // their new controls discoverable without replaying the full introduction.
  const replacements = new MutationObserver(records => {
    for (const root of new Set(records.map(record => record.target))) {
      root.querySelectorAll(controls).forEach(el => { el.dataset.guide = kind(el); });
    }
  });
  function start() {
    replacements.disconnect();
    observer?.disconnect();
    for (const el of active.keys()) end(el);
    observer = 'IntersectionObserver' in window ? new IntersectionObserver(reveal,{
      threshold:[0,.16],rootMargin:'0px 0px -7% 0px'
    }) : null;
    prepare(document);
    document.querySelectorAll('#downloads,#viewer-panels,#filmstrip,.nm-moments').forEach(root => {
      replacements.observe(root, {childList:true});
    });
  }
  const stopFor = event => {
    if (!(event.target instanceof Element)) return;
    const item=event.target.closest('.show-guide');
    if (item) end(item);
    const block=event.target.closest('.nm-storymap,.nm-stage,.nm-motion,.nm-editor,.rn-study,.am-lens,.rs-framework,.garden,.rs-fan,.era-layout,#intimacy-trial,.am-journey');
    block?.querySelectorAll('.show-guide').forEach(end);
  };
  for(const type of ['pointerdown','focusin','input','keydown']) document.addEventListener(type,stopFor,true);
  document.addEventListener('pointerover',event=>{
    if (event.target instanceof Element && event.target.closest('[data-guide],.show-guide')) {
      for (const el of active.keys()) end(el);
    }
  },true);
  // Gallery tools and project notes are populated only on opening the dialog.
  document.addEventListener('toggle',e=>{
    if(e.target instanceof Element && e.target.matches('dialog[open],details[open]')) prepare(e.target);
  },true);
  reduced.addEventListener?.('change', start);
  new MutationObserver(start).observe(main,{childList:true});
  start();
})();
