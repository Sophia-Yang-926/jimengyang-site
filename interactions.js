const CASE_DETAILS = Object.fromEntries(Object.entries(PROJECTS).map(([projectId, project]) => {
  const items = [];
  const seen = new Set();
  const add = (id, label, src, caption, alt = caption) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    items.push({ id, label, src, caption: caption || label, alt: alt || caption || label });
  };
  add('overview', 'Overview', project.cover, project.coverAlt);
  add('detail', projectId === 'intimacy' ? 'Hands and red threads' : projectId === 'not-mine' ? 'Physical props' : 'Painting on clay', project.secondary, project.secondaryCaption);
  (project.sections || []).forEach(section => {
    add(`section-${section.id}`, section.title, section.image, section.caption);
    // The authorship opening sequence has its own step-by-step explorer.
    if (projectId === 'authorship' && section.id === 'encounter') return;
    (section.images || []).forEach((item, index) => {
      add(`section-${section.id}-${index + 1}`, `${section.title} ${index + 1}`, item.src, item.caption, item.alt);
    });
  });
  return [projectId, items];
}));

window.CASE_DETAILS = CASE_DETAILS;

(() => {
  let previousCleanup = null;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function initRig(scope, listen) {
  const rig = scope.querySelector('.nm-pose-study');
  if (!rig) return;
  const stage = rig.querySelector('.nm-pose-study-stage');
  const bones = new Map();
  const joints = [...stage.querySelectorAll('[data-joint]')].map(dot => {
    const bone = stage.querySelector('[data-bone="' + dot.dataset.joint + '"]');
    const [x,y,example] = dot.dataset.pivot.split(' ').map(Number);
    const {e:u,f:v} = dot.transform.baseVal.getItem(0).matrix;
    const min = +dot.getAttribute('aria-valuemin'), max = +dot.getAttribute('aria-valuemax');
    const joint = {dot,bone,x,y,u,v,example,min,max,angle:0};
    bones.set(bone,joint);
    return joint;
  });
  // Apply the same rotations to artwork and handles. A hand follows its
  // elbow and shoulder, even when the two joints are adjusted separately.
  function draw() {
    for (const joint of joints) {
      const {dot,bone,angle,x,y,u,v} = joint;
      bone.setAttribute('transform','rotate(' + angle + ' ' + x + ' ' + y + ')');
      dot.setAttribute('aria-valuenow',angle);
      dot.setAttribute('aria-valuetext',angle + ' degrees');
      let px=u, py=v;
      for(let link=joint;link;link=bones.get(link.bone.parentNode)) {
        const r=link.angle*Math.PI/180, dx=px-link.x, dy=py-link.y;
        px=link.x+dx*Math.cos(r)-dy*Math.sin(r);
        py=link.y+dx*Math.sin(r)+dy*Math.cos(r);
      }
      dot.setAttribute('transform','translate(' + px + ' ' + py + ')');
    }
  }
  function turn(joint,value) {
    joint.angle=Math.max(joint.min,Math.min(joint.max,Math.round(value)));
    draw();
  }
  let drag = null;
  listen(stage,'pointerdown',event=>{
    if(drag || event.button!==0 || !event.target.closest('[data-joint]')) return;
    event.preventDefault();
    const origin=new DOMPoint(event.clientX,event.clientY);
    const screen=p=>new DOMPoint().matrixTransform(p.dot.getScreenCTM());
    const distance=p=>Math.hypot(p.x-origin.x,p.y-origin.y);
    // Hit targets extend past the visible ink, so resolve overlaps by distance.
    const nearest=joints.map(j=>({j,point:screen(j)})).sort((a,b)=>distance(a.point)-distance(b.point))[0];
    const {j,point}=nearest;
    const pivot=new DOMPoint(j.x,j.y).matrixTransform(j.bone.getScreenCTM());
    drag={id:event.pointerId,j,origin,start:j.angle,dx:point.x-pivot.x,dy:point.y-pivot.y,moved:false};
    stage.setPointerCapture(event.pointerId);
    j.dot.classList.add('is-posing');
  });
  listen(stage,'pointermove',event=>{
    if(drag?.id!==event.pointerId) return;
    const {origin,dx,dy,j,start}=drag;
    const mx=event.clientX-origin.x,my=event.clientY-origin.y;
    if(!drag.moved && Math.hypot(mx,my)<3) return;
    drag.moved=true;
    const x=dx+mx,y=dy+my;
    if(Math.hypot(x,y)<3) return;
    turn(j,start+Math.atan2(dx*y-dy*x,dx*x+dy*y)*180/Math.PI);
  });
  const finish=event=>{
    if(drag?.id!==event.pointerId) return;
    const {j,moved}=drag;
    if(!moved && event.type==='pointerup') turn(j,j.angle?0:j.example);
    j.dot.classList.remove('is-posing');
    drag=null;
  };
  for(const type of ['pointerup','pointercancel','lostpointercapture']) listen(stage,type,finish);
  listen(stage,'keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey) return;
    const j=joints.find(joint=>joint.dot===event.target);
    if(!j)return;
    const n=event.shiftKey?1:5;
    const values={ArrowLeft:j.angle-n,ArrowRight:j.angle+n,ArrowUp:j.angle+n,ArrowDown:j.angle-n,
      Home:j.min,End:j.max,Escape:0,Enter:j.angle?0:j.example,' ':j.angle?0:j.example};
    if(!Object.hasOwn(values,event.key))return;
    event.preventDefault();
    turn(j,values[event.key]);
  });
  listen(rig.querySelector('.nm-pose-study-tools button'),'click',()=>{
    for(const j of joints) j.angle=0;
    draw();
  });
}

  window.setupPortfolioInteractions = function setupPortfolioInteractions() {
    if (previousCleanup) previousCleanup();
    const scope = document.getElementById('main') || document;
    const cleanups = [];
    let disposed = false;
    let pageFrame = 0;

    const listen = (target, type, handler, options) => {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };
    // Keep the still and external link usable offline. Attach a player only on demand.
    const film = scope.querySelector('[data-film]');
    if (film) listen(film, 'click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ||
          !['http:', 'https:'].includes(location.protocol)) return;
      event.preventDefault();
      const player = document.createElement('iframe');
      player.title = film.getAttribute('aria-label');
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      player.allowFullscreen = true;
      player.src = `https://www.youtube-nocookie.com/embed/${film.dataset.film}?autoplay=1&playsinline=1&rel=0`;
      film.replaceWith(player);
      if (!event.detail) player.focus({preventScroll:true});
    });

    scope.querySelectorAll('[data-nm-switch]').forEach(group => {
      const controls = [...group.querySelectorAll('button[aria-controls]')];
      const activate = target => {
        if (!controls.includes(target) || target.getAttribute('aria-pressed') === 'true') return;
        controls.forEach(control => {
          control.setAttribute('aria-pressed', String(control === target));
          const panel = document.getElementById(control.getAttribute('aria-controls'));
          if (control !== target && !panel.hidden) panel.querySelectorAll?.('video').forEach(movie=>movie.pause());
          panel.hidden = control !== target;
        });
      };
      listen(group, 'click', event => activate(event.target.closest('button')));
      listen(group, 'keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const index = controls.indexOf(event.target.closest('button'));
        if (index < 0) return;
        const last = controls.length - 1;
        const targets = {
          ArrowLeft: index === 0 ? last : index - 1,
          ArrowRight: index === last ? 0 : index + 1,
          Home: 0, End: last
        };
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        const target = controls[targets[event.key]];
        activate(target);
        target.focus();
      });
    });

    // Preview on pointer hover without losing the last explicit selection.
    scope.querySelectorAll('[data-inspector]').forEach(view=>{
      const buttons=[...view.querySelectorAll('button[data-item]')];
      const panels=[...view.querySelectorAll('.nm-reading .nm-panel')];
      const reading=view.querySelector('.nm-reading');
      let pinned='0', shown='0';
      const show=(item,pointing=false)=>{
        for(const b of buttons)b.classList.toggle('nm-pointed',pointing&&b.dataset.item===item);
        if(shown===item)return;
        shown=item;
        panels.forEach((panel,n)=>{panel.hidden=String(n)!==item;});
      };
      const choose=(button,reveal=false)=>{
        if(!button)return;
        pinned=button.dataset.item;
        for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.item===pinned));
        show(pinned,true);
        if(reveal){
          const rect=reading.getBoundingClientRect();
          const nav=scope.querySelector('.nm-jump')?.offsetHeight||scope.querySelector('.case-navigation')?.offsetHeight||0;
          if(rect.top<nav-4||rect.top>innerHeight-70){
            const stage=view.querySelector('.nm-inspection');
            const into=stage.offsetHeight<innerHeight-nav?stage:reading;
            into.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
          }else if(rect.bottom>innerHeight&&rect.height<innerHeight-nav){
            reading.scrollIntoView({block:'nearest',behavior:'instant'});
          }
        }
      };
      listen(view,'click',ev=>choose(ev.target.closest('button[data-item]'),true));
      listen(view,'keydown',ev=>{
        if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
        const target=ev.target.closest('button[data-item]');
        if(!target)return;
        const siblings=buttons.filter(b=>b.parentElement===target.parentElement);
        const i=siblings.indexOf(target),last=siblings.length-1;
        const next={ArrowLeft:i===0?last:i-1,ArrowRight:i===last?0:i+1,Home:0,End:last};
        if(!Object.hasOwn(next,ev.key))return;
        ev.preventDefault();
        const b=siblings[next[ev.key]];
        b.focus({preventScroll:true});
        choose(b);
      });
      listen(view,'pointerover',ev=>{
        if(ev.pointerType!=='mouse')return;
        const b=ev.target.closest('button[data-item]');
        show(b?b.dataset.item:pinned,!!b);
      });
      listen(view,'pointerleave',()=>show(pinned));
      listen(view,'focusin',ev=>{
        const b=ev.target.closest('button[data-item]');
        if(b?.matches(':focus-visible'))show(b.dataset.item,true);
      });
      listen(view,'focusout',()=>show(pinned));
    });
    initRig(scope,listen);

    const subway = scope.querySelector('[data-subway]');
    if (subway) {
      const find = selector => subway.querySelector(selector);
      const stage = find('.nm-stage');
      const token = find('[data-token]');
      const props = find('[data-objects]');
      const again = find('[data-again]');
      const skip = find('[data-skip]');
      const countdown = find('[data-count]');
      const outcome = find('.nm-outcome');
      const initial = outcome.innerHTML;
      const picks = [...subway.querySelectorAll('.nm-actions button')];
      const views = [...subway.querySelectorAll('[data-result]')];
      const targets = [...stage.querySelectorAll('.nm-woman,.nm-man')];
      let timer = null, drag = null, ignoreClick = false;
      const stopWaiting = () => {
        if (timer !== null) clearInterval(timer);
        timer = null;
        countdown.textContent = '';
        skip.hidden = true;
      };
      const show = (index,wait=false) => {
        stopWaiting();
        const inScene = index < 0 || wait;
        const moveFocus = !inScene && props.contains(document.activeElement);
        props.hidden = !inScene;
        again.hidden = index < 0;
        picks.forEach((item,i)=>item.setAttribute('aria-pressed',String(i===index)));
        views.forEach((item,i)=>{item.hidden = inScene || i!==index;});
        if (wait) {
          skip.hidden = false;
          outcome.innerHTML = '<h4>The scene holds</h4><p>In this storyboard, seven seconds pass without a move. You can still choose another action.</p>';
          const end = performance.now()+7000;
          countdown.textContent='7 s';
          timer = setInterval(()=>{
            const left = Math.ceil((end-performance.now())/1000);
            if (left <= 0) {
              const hasFocus = document.activeElement===skip;
              show(3);
              if (hasFocus) picks[3].focus({preventScroll:true});
            } else countdown.textContent=left+' s';
          },200);
        } else if(index<0) {
          outcome.innerHTML=initial;
        } else {
          outcome.replaceChildren(find(`[data-reply="${index}"]`).content.cloneNode(true));
          if(moveFocus) picks[index].focus({preventScroll:true});
        }
      };
      listen(subway,'click',ev=>{
        const button = ev.target.closest('[data-path]');
        if (!button) return;
        if (button===token && ignoreClick && ev.detail) {ignoreClick=false;return;}
        const index=Number(button.dataset.path);
        show(index,index===3);
      });
      listen(again,'click',()=>{
        show(-1);
        token.focus({preventScroll:true});
      });
      listen(skip,'click',()=>{show(3);picks[3].focus({preventScroll:true});});
      const inside = (ev,element) => {
        const rect=element.getBoundingClientRect();
        return ev.clientX>=rect.left && ev.clientX<=rect.right && ev.clientY>=rect.top && ev.clientY<=rect.bottom;
      };
      listen(token,'pointerdown',ev=>{
        if (ev.button !== 0 || drag || !ev.isPrimary) return;
        ignoreClick = false;
        drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY};
        token.setPointerCapture(ev.pointerId);
      });
      listen(token,'pointermove',ev=>{
        if(drag?.id!==ev.pointerId) return;
        const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
        if (!ignoreClick && Math.hypot(dx,dy)<5) return;
        ignoreClick=true;
        if (timer!==null) show(-1);
        stage.classList.add('carrying');
        token.style.transform=`translate(${dx}px,${dy}px)`;
        targets.forEach(el=>el.classList.toggle('ready',inside(ev,el)));
      });
      const endDrag=ev=>{
        if (drag?.id!==ev.pointerId) return;
        drag=null;
        token.style.transform='';
        stage.classList.remove('carrying');
        targets.forEach(el=>el.classList.remove('ready'));
        if(ev.type!=='pointerup'||!ignoreClick) return;
        if(targets.some(el=>inside(ev,el))) show(0);
        else outcome.innerHTML='<h4>Still waiting</h4><p>The mouth landed off target. Try the woman in red or the man beside her. Both placements cue her reply.</p>';
      };
      for(const type of ['pointerup','pointercancel','lostpointercapture']) listen(token,type,endDrag);
      cleanups.push(stopWaiting);
    }

    const updateImage = (stage, item) => {
      let img = stage.querySelector('img');
      if (!img) {
        img = document.createElement('img');
        stage.prepend(img);
      }
      img.removeAttribute('srcset');
      img.removeAttribute('sizes');
      const size = originalSizes[item.src.split('?')[0]];
      if (size) [img.width, img.height] = size;
      img.src = item.src;
      img.alt = item.alt || item.caption || item.label;
      let caption = stage.querySelector('figcaption');
      if (!caption) {
        caption = document.createElement('figcaption');
        caption.className = 'caption';
        stage.append(caption);
      }
      caption.textContent = item.caption || item.label;
    };

    const setupExplorer = (root, items, attribute, stageSelector, statusSelector, index) => {
      const stage = root.querySelector(stageSelector);
      if (!stage || !items.length) return;
      const buttons = [...root.querySelectorAll(`[${attribute}]`)].filter(button => items.some(item => item.id === button.getAttribute(attribute)));
      if (!buttons.length) return;
      const status = root.querySelector(statusSelector);
      if (status) {
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        status.setAttribute('aria-atomic', 'true');
      }
      if (!stage.id) stage.id = `portfolio-${attribute.slice(5)}-stage-${index}`;
      buttons.forEach(button => {
        if (button.tagName === 'BUTTON') button.type = 'button';
        button.setAttribute('aria-controls', stage.id);
      });
      let selectedId = null;
      const select = (button, announce) => {
        const id = button.getAttribute(attribute);
        const item = items.find(entry => entry.id === id);
        if (!item) return;
        buttons.forEach(control => {
          const selected = control === button;
          control.setAttribute('aria-pressed', String(selected));
          control.classList.toggle('is-active', selected);
          if (control.getAttribute('role') === 'tab') {
            control.setAttribute('aria-selected', String(selected));
            control.tabIndex = selected ? 0 : -1;
          }
        });
        if (id === selectedId) return;
        selectedId = id;
        updateImage(stage, item);
        if (announce && status) status.textContent = `${button.textContent.trim() || item.label} selected`;
      };
      const initial = buttons.find(button => button.getAttribute('aria-pressed') === 'true') || buttons[0];
      select(initial, false);
      listen(root, 'click', event => {
        const button = event.target.closest(`[${attribute}]`);
        if (!buttons.includes(button)) return;
        event.preventDefault();
        select(button, true);
      });
      listen(root, 'keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const current = event.target.closest(`[${attribute}]`);
        const currentIndex = buttons.indexOf(current);
        if (currentIndex < 0) return;
        let nextIndex;
        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % buttons.length;
        else if (event.key === 'ArrowLeft') nextIndex = (currentIndex + buttons.length - 1) % buttons.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = buttons.length - 1;
        else return;
        event.preventDefault();
        buttons[nextIndex].focus({ preventScroll: true });
        select(buttons[nextIndex], true);
      });
    };

    scope.querySelectorAll('.detail-explorer').forEach((root, index) => {
      setupExplorer(root, CASE_DETAILS[root.dataset.project] || [], 'data-detail', '.detail-stage', '.detail-status', index);
    });
    const studyImages = PROJECTS.authorship?.sections?.[0]?.images || [];
    const studies = studyImages.map((item, index) => ({
      id: String(index), label: item.caption || `Study ${index + 1}`, src: item.src,
      caption: item.caption || `Study ${index + 1}`, alt: item.alt || item.caption || `Study ${index + 1}`
    }));
    scope.querySelectorAll('.study-explorer').forEach((root, index) => {
      setupExplorer(root, studies, 'data-study', '.study-stage', '.study-status', index);
    });

    const stopNotes = window.setupResearchNotes?.(scope);
    if (typeof stopNotes === 'function') cleanups.push(stopNotes);
    const chapterNav = scope.querySelector('.case-nav');
    if (chapterNav) {
      // Secondary sections belong to their preceding chapter. Keep layout reads together.
      const chapters = [...chapterNav.querySelectorAll('[data-scroll]')].map(button =>
        ({button, section: document.getElementById(button.dataset.scroll)})).filter(c => c.section);
      const mobileNav = scope.querySelector('.nm-jump');
      const menu = mobileNav?.querySelector('select');
      const title = mobileNav?.querySelector('.nm-current');
      if (menu) listen(menu,'change',()=>{
        const chapter = chapters.find(item=>item.section.id===menu.value);
        if (chapter) goToSection(chapter.section, true, false);
        else {
          scope.focus({preventScroll:true});
          window.scrollTo({top:0,behavior:'instant'});
        }
      });
      const bar = scope.querySelector('.case-progress-bar');
      const opening = scope.querySelector('.case-opening');
      const end = scope.querySelector('.case-closing') || scope.querySelector('.case-story');
      let active = null, percent = -1, fraction = -1;
      const updateReading = () => {
        pageFrame = 0;
        if (disposed) return;
        const line = (mobileNav?.offsetHeight || chapterNav.offsetHeight) + 34;
        const startY = opening.getBoundingClientRect().top;
        const endY = end.getBoundingClientRect().bottom;
        const distance = endY - startY - window.innerHeight;
        const current = chapters.reduce((prev, item) =>
          item.section.getBoundingClientRect().top <= line ? item.button : prev, null);
        const at = distance > 0 ? clamp(-startY / distance, 0, 1) : 1;
        if (current !== active) {
          active?.removeAttribute('aria-current');
          current?.setAttribute('aria-current', 'location');
          active = current;
          if (menu) {
            menu.value = current?.dataset.scroll || '';
            title.textContent = current ? menu.selectedOptions[0].textContent : 'NOT MINE';
          }
        }
        if (bar && at !== fraction) {
          fraction = at;
          bar.style.setProperty('--progress', at.toFixed(4));
          const next = Math.round(at * 100);
          if (percent !== next) { bar.setAttribute('aria-valuenow', String(next)); percent = next; }
        }
      };
      const scheduleReading = () => {
        if (!pageFrame && !disposed) pageFrame = requestAnimationFrame(updateReading);
      };
      listen(window,'scroll', scheduleReading, {passive:true});
      listen(window,'resize', scheduleReading, {passive:true});
      if ('ResizeObserver' in window) {
        const observer = new ResizeObserver(scheduleReading);
        observer.observe(scope);
        observer.observe(chapterNav);
        cleanups.push(() => observer.disconnect());
      }
      updateReading();
    }

    const cleanup = () => {
      if (disposed) return;
      disposed = true;
      if (pageFrame) cancelAnimationFrame(pageFrame);
      cleanups.forEach(stop => stop());
      if (previousCleanup === cleanup) previousCleanup = null;
    };
    previousCleanup = cleanup;
    return cleanup;
  };
})();
