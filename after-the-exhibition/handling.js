// Object-led transitions used only on the After the Exhibition case study.
window.installHandling=function(root,listen,cleanup){
 const zh=false, t=(a,b)=>zh?b:a
 const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)]
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const ease='cubic-bezier(.24,.74,.24,1)'
 const animate=(node,frames,duration=500)=>{if(node&&!reduce.matches)return node.animate(frames,{duration,easing:ease})}
 const reveal=el=>animate(el,[{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],390)

 // A single short demonstration, never overwriting a choice or a manual playback.
 function enter(el,action){
   if(!el||reduce.matches)return
   let finished=false,undo
   const stop=()=>{finished=true;obs.disconnect();undo?.();undo=null}
   const obs=new IntersectionObserver(([e])=>{
    if(!e.isIntersecting||e.intersectionRatio<.24){if(finished)stop();return}
    if(!finished&&!reduce.matches&&!document.hidden){
     finished=true;undo=action()
    }
   },{threshold:[0,.24]})
   for(const event of ['pointerdown','focusin','keydown'])listen(el,event,stop,true)
   listen(reduce,'change',stop)
   cleanup.push(stop);obs.observe(el)
 }
 // Pointer focus must not inherit the outline used for keyboard navigation.
 listen(root,'pointerdown',e=>{
  const b=e.target.closest?.('.ate-section button,.ate-section a,.ate-section canvas,.ate-section img')
  if(b&&e.isTrusted)b.classList.add('from-pointer')
 },true)
 listen(root,'focusout',e=>e.target.classList?.remove('from-pointer'),true)
 listen(root,'keydown',()=>all('.from-pointer').forEach(n=>n.classList.remove('from-pointer')),true)
 const demo=(v)=>{
   enter(v,()=>{
     if(!v.paused||v.currentTime>.05||v.closest('[hidden]')||$('.feature-frame video')?.paused===false)return
     v.muted=true;v.setAttribute('data-previewing','')
     const reset=()=>{v.removeAttribute('data-previewing');v.removeEventListener('pause',reset)}
     const end=()=>{if(v.hasAttribute('data-previewing'))v.pause();reset()}
     v.addEventListener('pause',reset)
     v.play().then(()=>{if(v.hasAttribute('data-previewing'))setTimeout(end,3400)}).catch(reset)
     // Once the viewer takes over, visibility no longer competes with playback.
     listen(v,'pointerdown',reset,true);listen(v,'keydown',reset,true)
     return end
   })
 }
 ;['.st-feedback video'].forEach(q=>{if($(q))demo($(q))})
 const wipe=$('.v26-compare .ate-wipe')
 // Let the two views drift across one another only until the first manual adjustment.
 const print=$('.v26-compare .v26-print'),range=wipe.querySelector('input')
 let manual=false,near=false,hovered=false
 const drift=wipe.animate([{'--split':'38%'},{'--split':'62%'},{'--split':'38%'}],
    {duration:7600,iterations:Infinity,easing:'ease-in-out'})
 drift.pause()
 const wake=()=>{
   if(manual||reduce.matches){drift.cancel();return}
   if(near&&!document.hidden&&!hovered&&!print.matches(':has(:focus-visible)'))drift.play()
   else drift.pause()
 }
 const hold=()=>{manual=true;drift.cancel()}
 const see=new IntersectionObserver(([e])=>{near=e.isIntersecting;hovered=print.matches(':hover')&&matchMedia('(hover:hover)').matches;wake()})
 see.observe(print)
 listen(print,'pointerenter',e=>{if(e.pointerType!=='touch'){hovered=true;wake()}})
 listen(print,'pointerleave',()=>{hovered=false;wake()})
 listen(print,'focusin',wake);listen(print,'focusout',()=>queueMicrotask(wake))
 listen(range,'pointerdown',hold);listen(range,'input',hold)
 listen(reduce,'change',wake);listen(document,'visibilitychange',wake)
 cleanup.push(()=>{manual=true;see.disconnect();drift.cancel()})
 // Preview the divider without changing its range input or the user's saved value.
 const divider=wipe.querySelector('.ate-divider b')
 divider.innerHTML='<i></i><i></i><i></i>'
 for(const b of all('[data-preserve],[data-closeup]'))listen(b,'click',()=>{reveal($('.v26-out'));reveal(wipe)})
 const track=$('.b256-chart')
 if(track)enter(track,()=>{
   const bars=[...track.querySelectorAll('button i,button b[style],button span[style]')]
   bars.forEach((b,i)=>{b.style.transformOrigin='left';animate(b,[{transform:'scaleX(.04)'},{transform:'scaleX(1)'}],770+110*i)})
 })
 all('[data-b256-pack]').forEach(b=>listen(b,'click',()=>{reveal($('[data-b256-materials]'));reveal($('[data-b256-info]'))}))
 const measures=$('.rs-means')
 if(measures)enter(measures,()=>{measures.dataset.seen='yes'})
 const form=$('[data-response]')
 if(form)window.ATResponse(form,zh,true)
}

