/* A garden made from Sophia's paintings and her Project 3 model studies.
   The flower meshes keep the centre still while the outer petals unfold. */
(() => {
  'use strict';
  const LILY_TOP = 'M223 1034C192 1000 194 953 221 901C243 857 264 818 302 790L369 764C310 723 280 666 261 603C313 630 343 650 402 685C347 618 317 594 331 556C382 552 432 581 490 644C472 555 493 484 520 438L600 414C618 497 621 569 629 635C708 471 817 355 927 316C915 384 861 447 827 497C788 578 741 647 686 705C749 672 795 677 833 708C882 756 887 825 857 877C815 889 793 810 789 787C745 751 699 785 653 817C606 852 581 878 545 932C523 982 504 1022 478 1035C445 988 436 943 449 902C386 914 340 919 296 965C260 1006 245 1037 223 1034Z';
  const LILY_LOW = 'M230 1740C209 1700 213 1650 251 1573C270 1513 275 1490 294 1470C247 1406 232 1320 257 1267C275 1232 322 1210 366 1222C444 1232 470 1283 491 1316C460 1224 459 1135 475 1090C486 1056 518 1030 541 1024C517 1091 552 1120 579 1164C614 1214 617 1270 603 1320C734 1162 841 1103 965 1052C987 1066 980 1091 995 1117C1044 1180 1030 1270 960 1322C937 1371 908 1401 838 1422C756 1450 705 1462 651 1461C774 1462 842 1489 897 1551C943 1615 963 1670 992 1743C953 1775 931 1782 903 1768C828 1718 759 1676 718 1625C758 1744 705 1792 655 1770C587 1756 593 1696 568 1625C524 1638 510 1672 460 1668C428 1670 418 1620 413 1580C358 1647 308 1680 278 1718Z';
  // The source studies include painted grounds. Outline each flower in its own
  // image coordinates so the same contours work before and after canvas loads.
  const blush = 'M67 187Q73 175 102 161Q118 135 137 134Q179 145 222 164L215 141Q223 131 243 136L257 152Q293 104 291 43Q294 5 331 4C389 4 413 28 400 66Q386 106 352 125L314 165C308 216 347 293 307 356Q288 389 260 396L272 502L263 504L243 400Q187 378 178 320Q164 258 126 243Q69 219 67 187Z';
  const highBud = 'M75 83L78 78Q70 58 95 41L130 42L143 36Q152 37 166 59Q190 78 169 104L151 119Q150 144 191 190L215 207Q178 190 145 140C124 122 81 134 75 83Z';
  const lowBud = 'M211 293L218 287L233 294L236 281L254 288L263 281L268 294L294 290L299 303L305 315L292 346L277 363L262 374Q286 431 248 505L242 502Q274 410 255 375Q224 367 215 349L195 311L201 301Z';
  const spray = 'M90 138L138 128L201 193L230 195L214 170L150 146L165 103L134 76L175 1L230 2L244 63L346 130L301 207L280 281L226 312L234 369L181 404L192 302L207 272L143 270Z';
  const cream = 'M68 232Q80 224 70 214L78 188Q99 150 137 173C83 123 180 100 193 143Q201 168 173 172L183 192Q208 131 271 173L282 194L278 217Q343 204 355 270L329 294L316 295Q316 331 281 340Q258 348 240 310L229 293Q216 331 171 332Q127 315 148 272L171 254L142 226Q117 247 68 232Z';
  const mist = 'M31 144L43 111L70 80L83 47L113 27L135 19L153 44L201 32L232 68L256 80L288 74L319 123L288 144L256 161L238 180L204 180L183 206L135 216L105 189L80 193L48 174Z';
  function study(id, name, label, path, crop, centre, petals) {
    return {id, kind:'flower', label, src:'assets/garden/'+name+'.png', path, crop,
      ratio:crop[2]/crop[3], centre, petals, radius:[.46,.33], size:[512,640]};
  }
  const pieces = [
    study('spray','spray','Move the small blossoms',spray,[85,0,266,410],[.54,.42],7),
    study('blush','blush-bloom','Open the blush flower',blush,[56,0,363,510],[.53,.45],4),
    study('cream','cream-small-cluster','Open the cream blossoms',cream,[60,108,307,250],[.53,.51],7),
    study('mist','pink-small-cluster','Open the pink blossoms',mist,[18,9,315,220],[.53,.53],6),
    study('high-bud','burgundy-buds','Open the upper rosebud',highBud,[68,28,152,184],[.38,.3],5),
    study('low-bud','burgundy-buds','Open the lower rosebud',lowBud,[187,272,125,240],[.5,.22],6),
    { id: 'leaf-high', kind: 'leaf', label: 'Brush the high leaves', src: 'assets/botanicals/branch-painted.webp', ratio: 1165 / 1350 },
    { id: 'leaf-low', kind: 'leaf', label: 'Brush the trailing leaves', src: 'assets/botanicals/branch-painted.webp', ratio: 1165 / 1350 },
    { id: 'lily-tall', kind: 'flower', label: 'Unfold the red lily', src: 'assets/garden/lilies-painting.jpg', crop: [175, 285, 790, 790], path: LILY_TOP, ratio: 1, centre: [.48, .59], radius: [.46, .48], petals: 6 },
    { id: 'painted-bloom', kind: 'flower', label: 'Unfold the painted blossom', src: 'assets/botanicals/bloom-original-painting.webp', ratio: 1384 / 1789, centre: [.49, .62], radius: [.45, .34], petals: 5 },
    { id: 'lily-low', kind: 'flower', label: 'Unfold the orange lily', src: 'assets/garden/lilies-painting.jpg', crop: [180, 990, 900, 840], path: LILY_LOW, ratio: 900 / 840, centre: [.45, .48], radius: [.43, .46], petals: 6 },
    { id: 'peony', kind: 'flower', label: 'Unfold the peony petals', src: 'assets/botanicals/bloom-peony.webp', ratio: 1, centre: [.52, .40], radius: [.43, .34], petals: 9 }
  ];
  const textureCache = new Map();
  const mounted = new WeakMap();
  let instance = 0;

  function fallback(piece, prefix) {
    if (!piece.crop) return `<img class="garden-fallback" src="${piece.src}" alt="" draggable="false" decoding="async">`;
    return `<svg class="garden-fallback" viewBox="${piece.crop.join(' ')}" aria-hidden="true"><defs><clipPath id="${prefix}-${piece.id}"><path d="${piece.path}"/></clipPath></defs><image href="${piece.src}" width="${piece.size?.[0] || 1303}" height="${piece.size?.[1] || 2400}" clip-path="url(#${prefix}-${piece.id})"/></svg>`;
  }

  window.gardenMarkup = function gardenMarkup() {
    const prefix = `garden-${++instance}`;
    return `<div class="garden" data-garden role="group" aria-label="An interactive garden of painted flowers and leaves">
      <div class="garden-arrangement">
        <svg width="0" height="0" aria-hidden="true" style="position:absolute">
          <defs><filter id="spray-ink" color-interpolation-filters="sRGB">
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  14 -14 0 1 -1.54"/>
          </filter></defs>
        </svg>
        <svg class="garden-stems" viewBox="0 0 680 760" aria-hidden="true" fill="none" stroke-linecap="round">
          <path class="garden-stem-main" d="M325 424Q307 332 223 250M398 424Q518 361 581 280M142 515Q224 495 277 420"/>
          <path class="garden-stem-fine" d="M171 314C191 401 341 456 345 565M141 510Q256 515 343 397M407 450Q489 407 566 360"/>
        </svg>
        <img class="garden-line garden-line-top" src="assets/botanicals/line-apricot.svg" alt="" draggable="false">
        <img class="garden-line garden-line-side" src="assets/botanicals/line-small-cluster.svg" alt="" draggable="false">
        <img class="garden-line garden-line-bottom" src="assets/botanicals/line-single-bloom.svg" alt="" draggable="false">
        ${pieces.map(p => `<button class="garden-piece garden-${p.id}" type="button" data-garden-piece="${p.id}" aria-label="${p.label}" aria-pressed="false" style="--garden-ratio:${p.ratio}">${fallback(p, prefix)}<canvas class="garden-mesh" aria-hidden="true"></canvas><span class="garden-hit" aria-hidden="true"></span></button>`).join('')}
      </div>
      <span class="garden-accessible-note">Hover over a flower or leaf to move it. Press a flower or use Enter to hold it open. Press again to release.</span>
    </div>`;
  };

  function textureFor(piece) {
    const key = piece.id.startsWith('leaf') ? piece.src : piece.id;
    if (textureCache.has(key)) return textureCache.get(key);
    const promise = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        if (!piece.crop) { resolve(image); return; }
        const [x, y, width, height] = piece.crop;
        const texture = document.createElement('canvas');
        texture.width = width; texture.height = height;
        const ctx = texture.getContext('2d');
        if (!ctx) { reject(new Error('Canvas unavailable')); return; }
        ctx.translate(-x, -y);
        ctx.clip(new Path2D(piece.path));
        ctx.drawImage(image, 0, 0);
        resolve(texture);
      };
      image.onerror = reject;
      image.src = piece.src;
    });
    textureCache.set(key, promise);
    return promise;
  }

  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const smooth = (a, b, n) => { const t = clamp((n - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  function triangle(ctx, texture, src, dst, crop) {
    const [s0, s1, s2] = src;
    const [d0, d1, d2] = dst;
    const sx1 = s1.x - s0.x, sy1 = s1.y - s0.y;
    const sx2 = s2.x - s0.x, sy2 = s2.y - s0.y;
    const det = sx1 * sy2 - sx2 * sy1;
    if (Math.abs(det) < .00001) return;
    const dx1 = d1.x - d0.x, dy1 = d1.y - d0.y;
    const dx2 = d2.x - d0.x, dy2 = d2.y - d0.y;
    const a = (dx1 * sy2 - dx2 * sy1) / det;
    const b = (dy1 * sy2 - dy2 * sy1) / det;
    const c = (dx2 * sx1 - dx1 * sx2) / det;
    const d = (dy2 * sx1 - dy1 * sx2) / det;
    const cx = (d0.x + d1.x + d2.x) / 3, cy = (d0.y + d1.y + d2.y) / 3;
    ctx.save();
    ctx.beginPath();
    // Half-pixel overlap prevents hairline seams between texture triangles.
    dst.forEach((p, i) => {
      const length = Math.hypot(p.x - cx, p.y - cy) || 1;
      const x = p.x + (p.x - cx) / length * .5, y = p.y + (p.y - cy) / length * .5;
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    });
    ctx.closePath(); ctx.clip();
    ctx.transform(a, b, c, d, d0.x - a * s0.x - c * s0.y, d0.y - b * s0.x - d * s0.y);
    // Only sample this mesh cell, including a small overlap for antialiasing.
    const [left,top,w,h] = crop;
    ctx.drawImage(texture,left,top,w,h,left,top,w,h);
    ctx.restore();
  }

  function meshPoint(x, y, state) {
    const { piece, progress: p, pointer, width, height } = state;
    let nx = x, ny = y;
    if (piece.kind === 'flower') {
      const [cx, cy] = piece.centre, [rx, ry] = piece.radius;
      const dx = x - cx, dy = y - cy;
      const radius = Math.hypot(dx / rx, dy / ry);
      const angle = Math.atan2(dy / ry, dx / rx);
      const edge = smooth(.17, .88, radius) * (1 - smooth(1.02, 1.40, radius));
      const lobe = .74 + .26 * Math.cos(angle * piece.petals + .4);
      const openness = p * .82;
      const unfurl = openness * edge * (.17 + .09 * lobe);
      // Each angular petal lobe expands differently; the flower centre stays anchored.
      nx += dx * unfurl;
      ny += dy * unfurl * .87 + Math.sin(angle) * edge * openness * .018;
      const turn = Math.sin(angle * piece.petals) * openness * edge * .017;
      nx -= dy * turn; ny += dx * turn;
      const near = Math.exp(-((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / .065);
      nx += (x - pointer.x) * near * p * .03;
      ny += (y - pointer.y) * near * p * .02;
    } else {
      const along = clamp(1 - y, 0, 1);
      const arch = Math.sin(along * Math.PI * .9);
      const local = Math.exp(-((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / .085);
      const side = x > (.9 - y * .73) ? 1 : -1;
      nx += p * (.035 * arch + .035 * local * side * along);
      ny += p * (.018 * local * side - .012 * arch);
    }
    const margin = .10;
    return { x: (margin + nx * (1 - margin * 2)) * width, y: (margin + ny * (1 - margin * 2)) * height };
  }

  function draw(state) {
    // Keep the cutouts in the DOM at rest. A resize or a background tab can
    // clear a canvas between frames. Only swap it in while a piece is moving.
    if (!state.progress || !state.texture || !state.width || !state.ctx || state.ctx.isContextLost?.()) {
      if (state.rendered) state.button.classList.remove('is-rendered');
      state.rendered = false;
      state.dirty = false;
      return;
    }
    const { ctx, canvas, texture, width, height, dpr } = state;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Small buds need far fewer cells than the peony. Reuse the static mesh
    // and texture coordinates across frames and only recompute the deformation.
    if (!state.mesh) {
      const cols = clamp(Math.ceil(width / 30), 6, state.piece.kind === 'flower' ? 16 : 12);
      const rows = clamp(Math.ceil(height / 30), 6, 16);
      const vertices = [], faces = [];
      const tw = texture.naturalWidth || texture.width, th = texture.naturalHeight || texture.height;
      for (let row = 0; row <= rows; row++) {
        for (let col = 0; col <= cols; col++) {
          const x = col / cols, y = row / rows;
          vertices.push({x,y,s:{x:x*tw,y:y*th},d:{x:0,y:0}});
        }
      }
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * (cols + 1) + col;
          const a = vertices[i], b = vertices[i+1], c = vertices[i+cols+1], d = vertices[i+cols+2];
          const pad = 2*Math.max(tw/width,th/height);
          const x = Math.max(0,a.s.x-pad), y = Math.max(0,a.s.y-pad);
          const crop = [x,y,Math.min(tw,d.s.x+pad)-x,Math.min(th,d.s.y+pad)-y];
          faces.push([[a.s,b.s,c.s],[a.d,b.d,c.d],crop],[[b.s,d.s,c.s],[b.d,d.d,c.d],crop]);
        }
      }
      state.mesh = {vertices,faces};
    }
    for (const v of state.mesh.vertices) {
      const point = meshPoint(v.x,v.y,state);
      v.d.x = point.x;
      v.d.y = point.y;
    }
    for (const [src,dst,crop] of state.mesh.faces) triangle(ctx,texture,src,dst,crop);
    if (!state.rendered) { state.button.classList.add('is-rendered'); state.rendered = true; }
    state.dirty = false;
  }

  window.setupGarden = function setupGarden(root = document) {
    const garden = root.matches?.('[data-garden]') ? root : root.querySelector('[data-garden]');
    if (!garden) return () => {};
    mounted.get(garden)?.();
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const states = [], removeListeners = [];
    let disposed = false, raf = 0, last = 0, visible = true;
    const on = (node, name, fn, options) => { node.addEventListener(name, fn, options); removeListeners.push(() => node.removeEventListener(name, fn, options)); };
    function requestFrame() {
      if (!disposed && visible && !document.hidden && !raf) raf = requestAnimationFrame(frame);
    }
    function frame(now) {
      raf = 0;
      if (disposed || !visible || document.hidden) return;
      const dt = clamp((now - (last || now - 16)) / 1000, .001, .045); last = now;
      let moving = false;
      for (const s of states) {
        if (!s.pendingPointer) continue;
        const rect = s.button.getBoundingClientRect();
        s.pointer.x = clamp((s.pendingPointer[0] - rect.left) / (rect.width || 1),0,1);
        s.pointer.y = clamp((s.pendingPointer[1] - rect.top) / (rect.height || 1),0,1);
        s.pendingPointer = null;
      }
      const active = states.filter(s => s.pinned || s.hovered || s.focused);
      states.forEach(s => {
        // Let a flower pull its foliage along, and let touching a leaf wake the petals.
        const companion = !media.matches && active.some(other => other.piece.kind !== s.piece.kind);
        const target = active.includes(s) ? 1 : companion ? .32 : 0;
        if (media.matches) { s.progress = target; s.velocity = 0; }
        else {
          const force = (target - s.progress) * 45 - s.velocity * 13;
          s.velocity += force * dt; s.progress += s.velocity * dt;
          if (Math.abs(target - s.progress) < .001 && Math.abs(s.velocity) < .005) { s.progress = target; s.velocity = 0; }
        }
        const changed = Math.abs(s.progress - s.drawnProgress) > .0005;
        if (s.dirty || changed || (!s.progress && s.rendered)) { draw(s); s.drawnProgress = s.progress; }
        if (Math.abs(target - s.progress) > .001 || Math.abs(s.velocity) > .005) moving = true;
      });
      if (moving) requestFrame(); else last = 0;
    }
    function resize() {
      if (disposed) return;
      const sizes = states.map(s => [s.button.offsetWidth, s.button.offsetHeight]);
      states.forEach((s,i) => {
        [s.width,s.height] = sizes[i];
        s.dpr = Math.min(devicePixelRatio || 1, 1.75);
        const w = Math.round(s.width * s.dpr), h = Math.round(s.height * s.dpr);
        if (s.canvas.width !== w || s.canvas.height !== h) { s.button.classList.remove('is-rendered'); s.rendered = false;
          s.canvas.width = w; s.canvas.height = h; s.mesh = null; s.dirty = true; }
      });
      requestFrame();
    }
    garden.querySelectorAll('[data-garden-piece]').forEach(button => {
      const piece = pieces.find(p => p.id === button.dataset.gardenPiece);
      const canvas = button.querySelector('canvas');
      const state = { piece, button, canvas, ctx: canvas.getContext('2d'), texture: null, width: 0, height: 0, dpr: 1, progress: 0, velocity: 0, drawnProgress: -1, hovered: false, focused: false, pinned: false, pointer: { x: .5, y: .5 }, dirty: true };
      states.push(state);
      on(canvas, 'contextlost', () => { button.classList.remove('is-rendered'); state.rendered = false; });
      on(canvas, 'contextrestored', () => { state.dirty = true; requestFrame(); });
      const point = event => {
        state.pendingPointer = [event.clientX, event.clientY];
        state.dirty = true; requestFrame();
      };
      on(button, 'pointerenter', event => { if (event.pointerType !== 'touch') { state.hovered = true; point(event); } });
      on(button, 'pointermove', event => { if (event.pointerType !== 'touch' && state.hovered) point(event); }, { passive: true });
      on(button, 'pointerleave', () => { state.hovered = false; state.dirty = true; requestFrame(); });
      on(button, 'focus', () => { state.focused = button.matches(':focus-visible'); requestFrame(); });
      on(button, 'blur', () => { state.focused = false; requestFrame(); });
      on(button, 'click', () => { state.pinned = !state.pinned; button.setAttribute('aria-pressed', String(state.pinned)); requestFrame(); });
      textureFor(piece).then(texture => { if (!disposed) { state.texture = texture; state.dirty = true; requestFrame(); } }).catch(() => { /* Keep the original-image fallback. */ });
    });
    on(garden, 'keydown', event => {
      if (event.key !== 'Escape') return;
      states.forEach(s => { s.pinned = false; s.button.setAttribute('aria-pressed', 'false'); }); requestFrame();
    });
    on(document, 'visibilitychange', () => { last = 0; requestFrame(); });
    on(media, 'change', () => { states.forEach(s => s.dirty = true); requestFrame(); });
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (observer) observer.observe(garden); else on(window, 'resize', resize, { passive: true });
    const intersection = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (visible) requestFrame(); }, { rootMargin: '100px' }) : null;
    intersection?.observe(garden);
    resize();
    const cleanup = () => {
      if (disposed) return;
      disposed = true; cancelAnimationFrame(raf); observer?.disconnect(); intersection?.disconnect(); removeListeners.forEach(fn => fn()); mounted.delete(garden);
    };
    mounted.set(garden, cleanup);
    return cleanup;
  };
})();
