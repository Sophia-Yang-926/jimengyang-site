/* After the Exhibition. The work, its public-facing study and the recorded playthrough have separate budgets. */
(() => {
 const langZH=false,t=(en,cn)=>langZH?cn:en
 const base='/assets/after/', key='after-the-exhibition', entry='/after-the-exhibition/', video='https://youtu.be/ePw6er5KHFs'
 const param=false?'?lang=zh':'', demo=entry+'demo/'+param, quest=entry+'quest/'+param
 const story=window.ATEStory,tech=window.ATETech,basis=window.ATEBasis
 const chapters=[['ate-inspiration',t('Inspiration','创作缘起')],['ate-research',t('Research','调研与访谈')],['ate-mechanics',t('Mechanics','游戏机制')],['ate-making',t('Modeling','作品重建')],['ate-choices',t('Packing','包装设计')],['ate-spaces',t('Spaces','空间设计')],['ate-costs',t('Budget','预算设计')],['ate-gesture',t('Interaction','交互设计')],['ate-reflection',t('Reflection','反思')]]
 const consequence=`<p class="case-deck ate-secondary">The final exhibition reveals what financial constraints have altered or excluded. When emerging artists must shape their creative ambitions around what they can afford to preserve, <strong>unequal access to capital translates into unequal artistic freedom</strong>, narrowing the diversity of cultural expression.</p>`
 const track=`<i class="nm-chapter-line" aria-hidden="true"><svg viewBox="0 0 24 24" fill="var(--paper)" stroke="currentColor" stroke-width="1.7"><path d="M1.5 12 9 4.5h13v15H9Z"/><circle cx="8.7" cy="12" r="1.5" fill="currentColor"/></svg></i>`
 const a=(href,label)=>`<a class="ate-link" href="${href}">${label}</a>`
 const cover=p=>`<figure class="feature-film"><div class="feature-frame">
  <a class="ate-movie" href="${video}" aria-label="Play the project film, 2 minutes 22 seconds" target="_blank" rel="noopener noreferrer">
  <img width="1920" height="1080" fetchpriority="high" src="${p.film.poster}" alt="After the Exhibition by Sophia Yang, printed on a tag tied to a packing case">
  <span class="play-label"><i aria-hidden="true"></i>Play film <span>${p.film.time}</span></span></a></div></figure>
  <div class="ate-actions">${a(demo,'Try in browser')}<a class="ate-link" href="${quest}" aria-label="Download for Quest 3"><span class="ate-wide-get">Download for Quest 3</span><span class="ate-small-get">Quest 3 download</span></a></div>
  <p class="credit28" translate="no">${t('With thanks to Jana Yan for allowing me to include two of her installations, <i>Her Body Was There Before I Found It</i> and <i>There Is No Water Like That of Home</i>.','感谢 Jana Yan 授权我在虚拟展厅中展出她的两件装置作品《Her Body Was There Before I Found It》和《There Is No Water Like That of Home》。')}</p>`
 const pic=(fn,alt,ratio='')=>`<img loading="eager" decoding="async" ${ratio?'style="aspect-ratio:'+ratio+'"':''} src="${base+fn}" alt="${alt}">`
 const section=(i,title,body)=>`<section class="nm-chapter ate-section" id="${chapters[i][0]}" aria-labelledby="ate-title-${i}"><h2 id="ate-title-${i}"><span>${String(i+1).padStart(2,'0')}</span>${title}</h2>${body}</section>`
 const body=()=>`
 ${window.ATEorigin256.render()}
 ${section(2,t('Game mechanics','游戏机制'),window.ATEvisit256.workflow())}
 ${section(3,t('Artwork reconstruction','艺术品重建'),window.ATEmaking256.render()+window.ATEvisit256.sculpture())}
 ${section(4,t('Packing design','包装设计'),window.ATEcondition.render())}
 ${section(5,t('Spatial design','空间设计'),(window.ATESpaces?.render()||window.ATEgallery256.render()))}
 ${section(6,t('Budget design','预算设计'),window.ATEbudget256.render())}
 ${section(7,t('Interaction design','交互设计'),window.ATEgesture.render())}
 ${section(8,t('Reflection','反思'),`
   ${story.feedback}${story.next}
`)}
 `

 const loading=new Map()
 function load(path) {
  if(!loading.has(path)) loading.set(path,new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src=path
   script.onload=resolve
   script.onerror=()=>{loading.delete(path);reject(new Error("Unable to load the study"))}
   document.head.append(script)
  }))
  return loading.get(path)
 }
 function setup(root,listen,cleanups){
  const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)]
  const press=(el,flag)=>el.setAttribute('aria-pressed',String(flag))
  for(const study of [basis,tech])study.setup(root,listen,cleanups)
  for(const study of [window.ATEorigin256,window.ATEmaking256,window.ATEbudget256,window.ATEvisit256,window.ATEcondition,window.ATEgesture])study.mount(root,listen,cleanups)
  if(window.ATESpaces)window.ATESpaces.mount(root,listen,cleanups)
  else window.installOrbit(root,listen,cleanups,langZH)
  window.installHandling(root,listen,cleanups)
  window.mountATEImages?.(root,listen,cleanups)
  const movie=$('.ate-movie')
  listen(movie,'click',event=>{
   if(movie.dataset.fallback||event.button||event.metaKey||event.shiftKey||event.ctrlKey||event.altKey)return
   event.preventDefault()
   const player=document.createElement('video')
   player.controls=true;player.playsInline=true;player.autoplay=true
   player.setAttribute('aria-label','After the Exhibition, project film with English subtitles')
   player.poster=base+'film.jpg'
   player.src=base+'film.mp4'
   player.addEventListener('error',()=>{player.replaceWith(movie);movie.dataset.fallback='youtube';movie.setAttribute('aria-label','Watch the film on YouTube');movie.querySelector('.play-label').textContent='Watch on YouTube'},{once:true})
   movie.replaceWith(player);player.play().catch(()=>{})
   if(!event.detail)player.focus()
   cleanups.push(()=>{player.pause();player.removeAttribute('src')})
  })
  listen(root,'play',e=>{if(e.target instanceof HTMLVideoElement&&!e.target.closest('.pack256')&&!e.target.hasAttribute('data-previewing'))all('video').forEach(v=>{if(v!==e.target&&!v.closest('.pack256'))v.pause()})},true)
  const observer=new IntersectionObserver(items=>{for(const item of items) if(!item.isIntersecting&&!document.fullscreenElement&&!item.target.closest('.feature-frame'))item.target.pause()})
  all('video[controls]').forEach(v=>{if(!v.closest('.pack256'))observer.observe(v)})
  cleanups.push(()=>observer.disconnect())
  for(const slider of all('.ate-wipe input')){
   const update=()=>{slider.parentNode.style.setProperty('--split',slider.value+'%');slider.setAttribute('aria-valuetext',slider.value+t(' percent of original view','% 原作'))}
   listen(slider,'input',update);update()
  }
  Promise.all([load('/after-scan.js'),load(base+'points.js')]).then(()=>{
   if(root.isConnected)window.installAfterScan(root,cleanups)
  }).catch(()=>{$('.ate-cloud').innerHTML=pic('care.jpg','The steel and ceramic assembly in Unity');$('.cloudnav27')?.setAttribute('hidden','')})
 }
 window.AfterStudy={body,track,chapters,setup,cover,consequence}
})()


