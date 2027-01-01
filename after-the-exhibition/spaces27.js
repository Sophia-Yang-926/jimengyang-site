/* Private spatial studies. The plans sit beside the construction sequence.
   Feature controls use the workbench view and footage from the same project. */
;(()=>{
 'use strict'
 const zh=false,t=(en,cn)=>zh?cn:en
 const base='/assets/after/',clips='/after-the-exhibition/demo/media/'
 const lampURL=new URL('spaces27lamp.js',document.currentScript.src).href
 const projects=[
  {name:t('Gallery','展厅'),note:t('I drew a route that takes visitors along the walls of the main gallery and through both side rooms. The central aisle lets them take a closer look at a work and rejoin the route without retracing their steps.','我沿主厅展墙和两间相通的侧厅规划了一条连续的参观路线。观众可以随时离开主线，靠近感兴趣的作品，再从中央通道接回原来的路线，减少折返。')},
  {name:t('Studio','工作室'),note:t('The same room has to accommodate both large objects and small parts. I kept the bench accessible on all sides and used the perimeter for preparation and storage.','工作室既要容纳大件作品，也要安置拆下的小零件。我把中央留给可从四面接近的工作台，沿墙布置备料区和收纳空间。')},
  {name:t('Metal shop','金工车间'),note:t('A steel support can leave the studio as a bundle of flat strips. I gave metalwork its own room so visitors could see the equipment and the skilled labor needed to turn those strips back into a support.','为节省空间，艺术家可能会把钢架拆成一捆扁平的钢带。我单独搭建了金工车间，让观众看到重展时恢复支架所需的设备与专业劳动。')},
  {name:t('Storage','仓库'),note:t('A storage room has to work even when it is nearly full. I used the largest crate to check turning space and kept the route to the shelves clear.','仓库接近满载时也要方便取件。我用最大的木箱核对搬运转向需要的空间，再检查通往各排货架的路线是否畅通。')}
 ]
 const roomIDs=['gallery66','studio42','metal44','rooms42']
 const roomSelector=()=>`<div class="s27-sroom s27-build" role="group" aria-label="${t('Choose a space','选择空间')}">${projects.map(({name},i)=>`<button type="button" data-sroom="${i}" aria-controls="plans66 ${roomIDs[i]}" aria-pressed="${!i}"><span>${name}</span></button>`).join('')}</div>`

 // Diagrams follow the room geometry in Space7.py and the scene placements.
 function plan(i){
  const line=(s,w=1.6,c='#254a5e',extra='')=>`<path d="${s}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`
  const label=(x,y,a,b,xAnchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${xAnchor}">${t(a,b)}</text>`
  const furniture=(x,y,w,h,fill='#d7b185')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" fill-opacity=".28" stroke="#805d41" stroke-width="1.25"/>`
  const repeat=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('')
  const gallery=[
    line('M25 205V130H54V33H456V249H327V282 M256 282V249H25V205',4)+line('M256 282V247A35 35 0 0 1 291 282M291 282A35 35 0 0 1 326 247V282',1),
    line('M166 33V52M166 110V249M26 130H109 M151 130H166',4)+line('M59 41L91 104L146 41M322 245L371 184L417 245',1,'#b79958'),
    repeat(10,j=>furniture(195+j*22,40,8,5)+furniture(204+j*22,40,8,5))+furniture(446,69,4,45)+furniture(384,143,40,19)+furniture(222,242,13,4)+line('M212 167q-14 -15 -11 2l11 8q11 -6 10 -13q-5 -5 -10 3ZM232 178q12 -8 23 0q-12 6 -23 0Z',1.25)+furniture(318,160,10,11)+furniture(342,153,11,11)+furniture(75,180,41,19,'#446576')+line('M334 160a8 8 0 1 1 .1 0M60 66q28 -23 45 4Q89 99 62 72Z M184 122l16 -21 14 42-21 15Z',1.7),
    line('M291 280C290 244 292 219 267 167S304 109 274 85S189 81 159 81S120 83 124 109L124 158Q124 185 113 200',2.5,'#b24a29','class="s27-path" stroke-dasharray="5 6"'),
    label(89,111,'Paper','纸艺')+label(93,225,'Projection','放映')+label(289,21,'Paintings','组画')+label(341,134,'Care','Care')+label(339,283,'Entry','入口','start')]
  const studio=[
    line('M110 39H61V258H418V39H226 M110 39V22M226 39V22',4)+line('M61 74H69V224H61',1.5),
    repeat(3,j=>line('M60 '+(72+j*51)+'h13v48H60',1.7,'#4d737b'))+line('M73 73L227 125M73 220L227 170',1.15,'#ab925e'),
    furniture(231,40,166,37)+repeat(4,j=>line('M'+(265+j*36)+' 41v36',1,'#8d7559'))+furniture(166,119,144,62,'#548175')+furniture(199,132,81,36,'#557f76')+furniture(378,80,17,26),
    line('M171 22C182 74 311 95 339 124S327 217 265 214S126 200 135 142S166 120 174 113',2.5,'#b24a29','class="s27-path" stroke-dasharray="5 6"'),
    label(315,25,'Tools & supplies','工具与耗材')+label(106,161,'Light','采光')+label(238,111,'Bench','拆装台')+label(252,242,'Access','操作区')]
  const store=[
    line('M29 256V26H451V256',4)+line('M29 256H451',1.4,'#967c5c','stroke-dasharray="7 7"'),
    line('M69 31V248M37 29V245 M108 65V246M253 65V246',1.7,'#b39b6e')+repeat(6,j=>line('M38 '+(49+j*30)+'h30',1.5,'#668279')),
    furniture(247,31,66,34)+furniture(332,31,96,34)+repeat(4,j=>furniture(332+24*j,31,22,34))+furniture(123,100,110,66)+furniture(350,114,71,71)+furniture(350,190,71,34)+furniture(131,33,74,20,'#557a6f'),
    line('M305 285C304 237 288 210 290 142S247 86 220 83S129 71 122 83',2.5,'#b24a29','class="s27-path" stroke-dasharray="5 6"'),
    label(385,17,'Shelves','货架')+label(180,140,'Crate','大件木箱')+label(287,182,'Aisle','通道')+label(170,18,'Air supply','送风口')+label(383,101,'Cartons','纸箱')+label(260,285,'Access','出入口','end')]
  const metal=[
    line('M145 276H88V26H392V276H200 M145 276V221',4)+line('M145 221Q200 222 200 276',1.1),
    repeat(2,j=>line('M'+(162+156*j)+' 38v180',1.1,'#68808a','stroke-dasharray="4 5"')+line('M'+(162+156*j)+' 45'+('l-4 5 8 5 -4 2').repeat(6),2.3,'#b0722e')),
    furniture(185,31,110,13,'#5c7b7d')+repeat(3,j=>line('M187 '+(33+4*j)+'h105',1,'#537074'))+furniture(180,65,44,26,'#548175')+furniture(266,65,28,26,'#b24a29')+
    furniture(200,124,80,54,'#426676')+repeat(2,k=>repeat(3,j=>line('M'+(207+31*j)+' '+(131+k*39)+'h3',2)))+
    line('M204 110Q201 87 200 62',1.65,'#456776')+line('M209 122Q244 103 258 123',1.6,'#ad874e'),
    line('M176 282Q179 219 226 206C270 193 294 199 303 163',2.5,'#b24a29','class="s27-path" stroke-dasharray="5 6"'),
    label(240,19,'Steel rack','钢材架')+label(240,157,'Bench','工位')+label(248,245,'Working area','操作区')+label(210,294,'Entry','入口','start')+
    label(124,108,'Curtain','防护帘')+label(356,108,'Curtain','防护帘')]
  const items=[gallery,studio,metal,store][i]
  return `<svg class="s27-plan" role="img" aria-label="${projects[i].name} ${t('plan study','平面示意')}" viewBox="0 0 480 302">
    <defs><filter id="s27-pencil-${i}" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency=".038" numOctaves="3" result="scribble" seed="28"/><feDisplacementMap in="SourceGraphic" in2="scribble" scale="2.6"/></filter></defs>
    <g stroke="#c9ad8a" opacity=".32" stroke-width=".9">${repeat(4,k=>`<path d="M11 ${35+k*73}H470 M${55+k*121} 10V280"/>`)}</g>
    <g filter="url(#s27-pencil-${i})">${items.slice(0,3).map((layer,j)=>`<g data-draft="${j}">${layer}<g transform="translate(-1 2)" opacity=".18">${layer}</g></g>`).join('')}</g>
    ${items[3]+items[4]}</svg>`
 }

 // Selection on the image cues a bounded segment from a Unity recording.
 // Intervals are normalized to avoid timing differences across encodes.
 const tools=[
  [66,45,t('Paper dispenser','卷纸裁切架'),t('I mounted two rolls over the rear counter. There is room below the cutting edge to pull out a sheet and cut it to length while the artwork stays on the bench.','我把两卷包装纸装在后方台面上方，裁切边下留出一段空台面。作品放在工作台上时，仍可以在后方拉出并裁好整张隔离纸。'),'pack-g2',.54,.93],
  [39,91,t('Padded landing area','衬垫区'),t('I set a pad within reach on either side of the work. A visitor lifting a fragile piece can put it down immediately, without reaching across the work or carrying it to another table.','我在作品两侧伸手可及的位置铺好衬垫。取出易碎部件后，观众可以就近放下，无需越过作品或端着部件走到另一张桌子。'),'pack-c1',.34,.5],
  [86,88,t('Power driver','电动螺丝刀'),t('I kept the driver near the front edge so the handle is easy to grasp. The clear strip beside the work gives visitors room to bring the bit level with a bolt.','我把电动螺丝刀放在台面前缘，方便拿取。作品侧面留出的空位让观众可以把批头水平对准螺栓。'),'pack-c1',.008,.17],
  [89,61,t('Flat cartons','纸箱备料区'),t('Flat cartons wait on the rear counter. Once the parts are on their pads, the center of the bench is clear enough to open and brace a box.','折平的纸箱叠放在后方台面上。部件移到衬垫上后，观众就能在腾出的工作台中央撑开纸箱，装入支撑件。'),'pack-c0',.66,.98]
 ]
 const file=src=>src.startsWith('pack-')?clips+src:base+src
 const caption=t('Select a marker to explore each work area.','点选标记，查看各工位的用途。')
 function studio(){
  return `<div id="studio42" class="roomstudy42" translate="no">
   <h3>${t('At the packing bench','工作室里的拆装台')}</h3>
   <div class="bench42-head"><span>${caption}</span><button type="button" data-zoom42 aria-pressed="false">${t('Look closer','近看')}</button></div>
   <div class="bench42">
    <div class="bench42-view" role="group" aria-label="${caption}">
     <div class="bench42-photo">
      <img draggable="false" loading="lazy" width="928" height="522" src="${window.ATEBench43}" alt="${t('The packing bench and rear counter with rolls of paper, flat cartons, foam pads and a driver.','工作室全景，后墙有卷纸裁切架和纸箱，台面有衬垫和电动螺丝刀。')}">
      ${tools.map(([x,y,title],i)=>`<button class="point42" type="button" data-tool42="${i}" style="left:${x}%;top:${y}%" aria-label="${title}" aria-controls="tool-action42" aria-pressed="${!i}"><i aria-hidden="true"></i></button>`).join('')}
     </div>
    </div>
    <div class="bench42-focus" id="tool-action42">
     <div class="bench42-head"><h4 data-toolname42>${tools[0][2]}</h4><button type="button" data-pause42>${t('Pause','暂停')}</button></div>
     <video preload="none" muted playsinline aria-hidden="true" poster="${clips}pack-g2.webp"></video>
     <p data-explain42 aria-live="polite">${tools[0][3]}</p>
    </div>
   </div>
  </div>`
 }
 function light(){
  return `<div class="light42">
   <figure>
    <div><video data-lamp42 muted playsinline aria-hidden="true" preload="none" poster="${base}research/opening.jpg"></video>
    <canvas class="ambient43" aria-hidden="true"></canvas>
    <button type="button" data-switch42>${t('Turn lights off','关闭射灯')}</button></div>
    <figcaption>${t('I lit the ceramics, canvas and suspended sculpture separately. Switch off the spotlights to compare the reflections and shadows under ambient light.','我分别为陶件、画布和悬挂雕塑布光。关闭射灯，可以比较仅有环境光时作品表面的反光和投影。')}</figcaption>
   </figure>
   <figure>
    <div><canvas data-air42 role="img" aria-label="${t('Paper moving on curved rods under a fixed light','固定光照下，纸片随气流在弧形支杆上摆动')}"></canvas>
    <button type="button" data-fan42>${t('Stop fan','关闭风扇')}</button></div>
    <figcaption>${t('The rods support the curved paper. When the fan stops, the free edges flutter briefly and settle into a shallower curve.','支杆撑起纸片的弧形。关掉风扇后，纸片边缘会轻颤片刻，逐渐回落，仍保留一定弧度。')}</figcaption>
   </figure>
  </div>`
 }
 function render(){
  return `<div class="s27" translate="no">
   <p class="s27-intro">${t('I planned each space around the movements it had to accommodate, from stepping back to view a painting to turning a crate in a narrow aisle. Choose a room to follow its construction and explore the finished space.','我从观众的动作出发设计空间。看画需要退后几步，搬运木箱需要在过道里转身。选择一个空间，可以查看从草图到建模的过程，再进入场景探索。')}</p>
   ${roomSelector()}
   <div id="plans66" class="s27-build">
    <div class="s27-desk">
     ${window.ATEBuild42?.render()||''}
     <div class="s27-notes">
      <div class="draft42"><span>${t('My sketch','我的手绘草图')}</span><div class="s27-map">${plan(0)}</div></div>
      <p data-s27-note>${projects[0].note}</p>
     </div>
    </div>
   </div>
   <div id="gallery66" class="s27-tour">
    <h3>${t('Explore the gallery','漫游三维展厅')}</h3>
    <p class="eye-note43">${t('Rotate the model or trace a route on the floor plan. At eye level, adjust the camera height to see which works come into view from the entrance.','旋转展厅模型或在平面图上查看路线。切换到观众视角，调整眼高，观察从入口可以看到哪些作品。')}</p>
    <div class="views66">
     <div>${window.ATEgallery256.render()}
      <p class="ate-small eye45">${t('I used the <a href="https://www.continental.com/fileadmin/user_upload/demo_content/images/anthropometric_data_en_combined.pdf#page=23" target="_blank" rel="noopener noreferrer">combined European median standing eye height</a> of 1.60 m as a starting point. The camera ranges from 1.10 to 1.85 m to simulate seated and standing views.','我以<a href="https://www.continental.com/fileadmin/user_upload/demo_content/images/anthropometric_data_en_combined.pdf#page=23" target="_blank" rel="noopener noreferrer">欧洲成年男女合并统计的站立眼高中位数</a> 1.60 米为初始眼高。视点可在 1.10 至 1.85 米之间调节，模拟坐姿和站姿下的视野。')}</p>
     </div>
     ${light()}
    </div>
   </div>
   ${studio()}
   ${window.ATEMetal44?.render()||''}
   <div id="rooms42" class="s27-storage roomstudy42">
    <h3>${t('Inside the storage rooms','仓储环境')}</h3>
    <p>${t('Compare the space available for storage and handling in a basement, a shared unit and a specialist facility.','地下室、分租室内仓和专业艺术仓为存放和搬运作品提供了不同的空间条件。')}</p>
    ${window.ATERooms42.render()}
   </div>
  </div>`
 }

 function mount(root,listen,cleanups){
  const area=root.querySelector('.s27')
  if(!area)return
  window.installOrbit(root,listen,cleanups,zh)
  window.ATERooms42.mount(root,listen,cleanups)
  window.ATEMetal44?.mount(root,listen,cleanups)
  const changeRoom=window.ATEBuild42?.mount(root,listen,cleanups)
  const $=q=>area.querySelector(q),all=q=>[...area.querySelectorAll(q)]
  const mq=matchMedia('(prefers-reduced-motion: reduce)')
  // One room selection drives the drawings, route and interactive study.
  const tabs=all('[data-sroom]'),panels=roomIDs.map(id=>$('#'+id))
  let room=-1
  function chooseRoom(i,user=false){
   if(i===room||!panels[i])return
   const previous=panels[room]
   const viewing=user&&previous&&previous.getBoundingClientRect().top<$('.s27-sroom').getBoundingClientRect().bottom+32
   room=i
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   panels.forEach((panel,j)=>{if(panel)panel.hidden=i!==j})
   $('.s27-map').innerHTML=plan(i)
   $('.s27-map').classList.toggle('s27-complete',user)
   $('[data-s27-note]').textContent=projects[i].note
   changeRoom?.(i)
   // If the visitor has reached the walkthrough, keep it in view after switching.
   if(viewing)panels[i].scrollIntoView({block:'start',behavior:'instant'})
  }
  tabs.forEach((btn,i)=>{
   listen(btn,'click',()=>chooseRoom(i,true))
   listen(btn,'keydown',e=>{
    const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key]
    if(next===undefined)return
    e.preventDefault();chooseRoom(next,true);tabs[next].focus({preventScroll:true})
   })
  })
  function linkedRoom(){
   const i=['space','studio','metal','rooms'].indexOf(location.hash.split('/')[2])
   if(i>=0)chooseRoom(i)
  }
  // Open the target before the portfolio router measures its scroll position.
  linkedRoom()
  if(room===-1)chooseRoom(0)
  listen(window,'hashchange',linkedRoom,true)
  let closed=false
  const urls=[]
  function watch(el,fn){
   const io=new IntersectionObserver(([e])=>fn(e.isIntersecting),{rootMargin:'80px'})
   io.observe(el);cleanups.push(()=>io.disconnect())
  }
  const play=v=>{if(v.paused&&v.getAttribute('src'))v.play().catch(()=>{})}
  const clear=v=>{v.pause();v.removeAttribute('src');v.load()}
  const picture=$('.bench42-photo'),holder=$('.bench42-view'),points=all('[data-tool42]'),zoom=$('[data-zoom42]')
  const movie=$('.bench42-focus video'),pause=$('[data-pause42]')
  let active=0,show=false,inside=false,paused=mq.matches,src='',needsSeek=true
  let magnified=false,x=0,y=0,pan=null,dragged=false
  function updateZoom(center){
   const scale=magnified?1.62:1,limit=1-scale
   if(center){
    const [u,v]=tools[active]
    x=.5-u/100*scale;y=.5-v/100*scale
   }
   x=Math.max(limit,Math.min(0,x));y=Math.max(limit,Math.min(0,y))
   if(!magnified){x=0;y=0}
   holder.classList.toggle('large42',magnified)
   picture.style.transform='translate('+x*100+'%,'+y*100+'%) scale('+scale+')'
   picture.style.setProperty('--inverse',1/scale)
   zoom.setAttribute('aria-pressed',String(magnified))
   zoom.textContent=magnified?t('Full view','全景'):t('Look closer','近看')
   $('#studio42 .bench42-head span').textContent=magnified?t('Drag to look around the bench.','拖动画面，查看工作台细节。'):caption
  }
  listen(zoom,'click',()=>{magnified=!magnified;updateZoom(true)})
  // The visible markers locate the parts. Tapping the objects themselves works, too.
  const regions=[[54,38,78,59],[32,85,46,98],[77,81,91,99],[79,55,100,66]]
  function hit(e){
   const b=picture.getBoundingClientRect(),u=(e.clientX-b.left)*100/b.width,v=(e.clientY-b.top)*100/b.height
   return regions.findIndex(([left,top,right,bottom])=>u>=left&&u<=right&&v>=top&&v<=bottom)
  }
  listen(picture,'pointermove',e=>{
   if(!pan&&e.pointerType==='mouse')picture.style.cursor=hit(e)>=0?'pointer':''
  })
  listen(picture,'click',e=>{
   if(dragged||e.target.closest('button'))return
   const i=hit(e)
   if(i>=0)select(i)
  })
  listen(holder,'pointerdown',e=>{
   dragged=false
   if(!magnified||pan||e.button!==0)return
   pan={x,y,u:e.clientX,v:e.clientY,id:e.pointerId}
  })
  listen(holder,'pointermove',e=>{
   if(e.pointerId!==pan?.id)return
   const dx=e.clientX-pan.u,dy=e.clientY-pan.v
   if(!dragged&&Math.hypot(dx,dy)<5)return
   if(!dragged){dragged=true;holder.setPointerCapture(e.pointerId);holder.classList.add('moving42')}
   x=pan.x+dx/holder.clientWidth;y=pan.y+dy/holder.clientHeight
   updateZoom(false)
  })
  for(const event of ['lostpointercapture','pointercancel','pointerup','pointerleave'])listen(holder,event,e=>{
   // A touch starts with implicit capture on the hit element. Its release
   // bubbles through the new holder when the drag takes over.
   if(e.type==='lostpointercapture'&&e.target!==holder)return
   if(pan?.id===e.pointerId){pan=null;holder.classList.remove('moving42')}
  })
  function start(){
   if(!Number.isFinite(movie.duration))return
   const [, , , , ,from,to]=tools[active]
   movie.currentTime=movie.duration*(from+(mq.matches&&paused?(to-from)*.42:0))
   needsSeek=false
  }
  function sync(){
   pause.textContent=paused?t('Play','播放'):t('Pause','暂停')
   if(!show||document.hidden||closed){movie.pause();return}
   if(src!==tools[active][4]){
    src=tools[active][4]
    movie.pause();movie.poster=file(src)+(src.startsWith('pack-')?'.webp':'.jpg')
    movie.src=file(src)+'.mp4';movie.preload='auto';movie.load()
   }
   if(needsSeek&&movie.readyState)start()
   if(paused||inside)movie.pause()
   else play(movie)
  }
  function select(i){
   active=i
   points.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   $('[data-toolname42]').textContent=tools[i][2]
   $('[data-explain42]').textContent=tools[i][3]
   needsSeek=true
   updateZoom(true);sync()
  }
  points.forEach((b,i)=>{
   listen(b,'click',e=>{if(!dragged||e.detail===0)select(i)})
   listen(b,'focus',()=>{if(magnified&&b.matches(':focus-visible')){const saved=active;active=i;updateZoom(true);active=saved}})
   listen(b,'keydown',e=>{
    if(e.key==='Escape'){magnified=false;updateZoom(false);return}
    const n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]
    if(n){e.preventDefault();const j=(i+n+tools.length)%tools.length;select(j);points[j].focus({preventScroll:true})}
   })
  })
  listen(pause,'click',()=>{paused=!paused;sync()})
  listen(movie,'loadedmetadata',()=>{start();movie.playbackRate=.86;sync()})
  listen(movie,'timeupdate',()=>{if(!movie.seeking&&!movie.paused&&movie.currentTime>=tools[active][6]*movie.duration)start()})
  listen(movie,'ended',()=>{start();sync()})
  listen(movie,'pointerenter',e=>{if(e.pointerType==='mouse'){inside=true;sync()}})
  listen(movie,'pointerleave',()=>{inside=false;sync()})
  listen(movie,'pointermove',e=>{
   if(!inside||!movie.readyState||!Number.isFinite(movie.duration))return
   const r=movie.getBoundingClientRect(),p=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))
   const [a,b]=tools[active].slice(5)
   movie.currentTime=movie.duration*(a+p*(b-a))
  })
  watch(holder,visible=>{show=visible;sync()})
  const lamps=$('[data-lamp42]'),air=$('[data-air42]'),light=$('[data-switch42]'),fan=$('[data-fan42]')
  let lampSrc,lampPromise,inView=false,lightOn=true,wind=!mq.matches,loading=false
  const blow=window.ATEAir43?.mount(air,listen,cleanups)

  function loadLamps(){
   if(!lampPromise)lampPromise=new Promise((ok,fail)=>{
    const build=()=>{
     const data=Uint8Array.from(atob(window.ATEspatialLamp),c=>c.charCodeAt(0))
     lampSrc=URL.createObjectURL(new Blob([data],{type:'video/mp4'}))
     if(closed)URL.revokeObjectURL(lampSrc);else urls.push(lampSrc)
     ok(lampSrc)
    }
    if(window.ATEspatialLamp)return build()
    const s=document.createElement('script');s.src=lampURL
    s.onload=()=>{s.remove();build()}
    s.onerror=()=>{s.remove();lampPromise=null;fail()}
    document.head.append(s)
   })
   return lampPromise
  }

  function lights(){
   light.setAttribute('aria-pressed',String(lightOn))
   light.textContent=lightOn?t('Turn lights off','关闭射灯'):t('Turn lights on','开启射灯')
   lamps.parentElement.classList.toggle('unlit43',!lightOn)
  }
  function fans(){
   fan.setAttribute('aria-pressed',String(wind))
   fan.textContent=wind?t('Stop fan','关闭风扇'):t('Start fan','开启风扇')
   blow?.(wind,inView&&!document.hidden&&!closed)
  }
  // Both states share a single lens. Only the low-frequency ratio of the
  // two recorded illumination fields is applied to the fixed camera image.
  let ambient=null
  const shade=$('.ambient43')
  listen(lamps,'error',()=>{if(!closed)lamps.parentElement.classList.add('static43')})
  listen(lamps,'loadedmetadata',()=>{lamps.currentTime=lamps.duration*.025})
  listen(lamps,'seeked',()=>{
   if(closed)return
   const map=document.createElement('canvas')
   map.width=384;map.height=216
   const field=map.getContext('2d')
   field.filter='blur(3px)'
   field.drawImage(lamps,0,0,map.width,map.height)
   const sample=field.getImageData(0,0,map.width,map.height)
   if(!ambient){
    ambient=sample.data;lamps.currentTime=lamps.duration*.932;return
   }
   const sx=shade.width=lamps.videoWidth,sy=shade.height=lamps.videoHeight
   const ctx=shade.getContext('2d')
   ctx.drawImage(lamps,0,0)
   const rgb=sample.data
   for(let i=0;i<rgb.length;i+=4){
    for(let j=i;j<i+3;j++)rgb[j]=255*Math.max(.21,Math.min(1,(ambient[j]+5)/(rgb[j]+5)))
    rgb[i+3]=255
   }
   field.putImageData(sample,0,0)
   ctx.globalCompositeOperation='multiply';ctx.drawImage(map,0,0,sx,sy)
   lamps.parentElement.classList.add('ready43')
  })
  listen(light,'click',()=>{lightOn=!lightOn;lights()})
  listen(fan,'click',()=>{wind=!wind;fans()})
  lights()
  watch($('.light42'),visible=>{
   inView=visible
   if(visible&&!loading){
    loading=true

    loadLamps().then(url=>{if(!closed){lamps.src=url;lamps.preload='auto';lamps.load()}}).catch(()=>{lamps.parentElement.classList.add('static43')})
   }
   fans()
  })
  listen(mq,'change',()=>{wind=!mq.matches;paused=mq.matches;sync();fans()})
  listen(document,'visibilitychange',()=>{sync();fans()})
  cleanups.push(()=>{closed=true;[movie,lamps].forEach(clear);urls.forEach(url=>URL.revokeObjectURL(url))})
 }
 window.ATESpaces={render,mount}
})()
