// Independent packing studies. Object geometry and the canvas texture come from the installation files.
// Locally rendered cutaways, outside the game. 24 frames/s, three 60-frame movements.
;(() => {
'use strict'
const base = '/after-the-exhibition/packing/'
const mounted = new WeakMap()
const paths = {
  packaging:'https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/effective-packaging-transport-artwork.html',
  supports:'https://www.canada.ca/en/conservation-institute/services/agents-deterioration/physical-forces.html',
  painting:'https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/paintings-considerations-travel.html'
}
window.mountPackingStudy = function mountPackingStudy(host,zh){
 if (!host) return ()=>{}
 mounted.get(host)?.()
 const t=(en,cn)=>zh?cn:en
 const data=[
  {
   file:'care',type:t('Mixed media','综合材料'),name:'Care',
   method:t('An intact cage and three separate cartons','保留完整钢笼，三件陶作分装'),
   premise:t('A jolt could knock the peach against the cage. I modeled a path over the rim and fitted a separate foam cradle to each ceramic piece. Keeping the cage whole takes a fourth box, so I tested ways to pack the steel more compactly.',
    '运输时一旦颠簸，陶桃就可能撞上钢笼。我在模型中推敲取出陶桃的路径，再按三件陶件的轮廓分别设计泡沫托垫。保留完整钢笼还要再加一个大箱子，因此我又尝试了几种缩小钢笼包装的方案。'),

   alternatives:[
    ['c0',t('Keep the cage intact','保留完整钢笼'),t('A tall box preserves the cage. It can go straight back on display.','高箱能容纳完整钢笼，重展时可直接使用。')],
    ['c1',t('Nest the dome','倒扣笼顶'),t('The dome fits upside down inside the cage. The original bolts fasten it again.','把笼顶倒扣进笼身，改用矮箱。重装时沿用原有螺栓。')],
    ['c2',t('Stack the arches','切开焊点，叠放弧条'),t('Cutting the welds lets the curved strips stack. A metalworker must weld them back in place.','沿焊点切开，弧条就能保持原有曲度叠放。重展前需重新焊接。')],
    ['c3',t('Flatten the arches','压平弧条'),t('The rings stay round. The flattened strips need reshaping or replacing before the next show.','保留钢圈，只压平弧条。重展前需重新弯制或更换弧条。')],
    ['c4',t('Straighten all the steel bands','拉直全部钢带'),t('The steel fits in a long, narrow box. Each curve has to be formed again before welding.','将钢圈也拉直，捆成一束装入长窄箱。复装时要重新弯制、焊接。')],
    ['c5',t('Keep only the ceramics','舍弃钢笼，仅留陶件'),t('Giving up the cage saves a whole box. Recreating the installation would require a new cage.','少存一整箱，但若要恢复原作，就得重做钢笼。')]
   ],
   actions:[
    [t('Release the dome','拆下笼顶'),t('The dome lifts clear of the rim, opening a path for the ceramic peach.','笼顶抬离钢圈，为取出陶桃留出空间。')],
    [t('Lift the peach','取出陶桃'),t('The peach moves straight up until it clears the steel, then sideways onto its support.','陶桃先垂直上移，越过钢圈后再移向托垫。')],
    [t('Fit the inserts','定制内衬'),t('Each recess follows the contour of one piece to limit movement inside its carton.','每个凹槽都贴合相应陶件的轮廓，减少它在箱内的晃动。')]
   ],
   source:'packaging',ref:t('Canadian Conservation Institute, Technical Bulletin 34','加拿大文物保护研究所第 34 号技术公报')
  },
  {
   file:'painting',type:t('Painting','绘画'),name:'Giverny, Missouri',
   method:t('A travel frame for a stretched canvas','保留内框，另加运输框'),
   premise:t('I raised the rails of the model until the lid cleared the paint. Corner pads transfer pressure to the wooden frame. The case extends beyond the painting on every side, so I also modeled how the canvas would travel off its stretcher.',
    '我在模型中逐步加高运输框的边条，让盖板避开画面，并在四角放置护垫，让木框承重。加上这些保护后，画箱四周都比原画宽了一圈。我又模拟了拆下内框后的包装方式。'),

   alternatives:[
    ['g0',t('Keep it stretched','保留内框'),t('A full-length case keeps the painting under tension and ready to hang.','画箱要容纳整幅画。内框保持画布张力，开箱即可悬挂。')],
    ['g1',t('Pack it flat','拆框平放'),t('Rigid boards make a thinner package. The canvas needs stretching again, and the folded edges can retain creases.','拆框后用硬板保护画布，箱体可以做薄。重展前要重新绷框，边缘可能留有折痕。')],
    ['g2',t('Roll it on a wide core','绕宽芯筒卷存'),t('Rolling shortens the package. The wide tube takes more floor space than the upright case, and the canvas can retain a curl.','卷存后箱子变短，但宽芯筒比直立存放的画箱更占地。展开后画布可能仍有卷曲。')]
   ],
   actions:[
    [t('Support the back','加装背板'),t('A rigid board shields the exposed back of the canvas.','硬质背板保护内框中间裸露的画布。')],
    [t('Raise the edges','加高边条'),t('The side rails extend above the paint so the lid rests on the frame.','边条高出画面，使盖板落在运输框上。')],
    [t('Cushion the corners','固定护角'),t('Corner pads hold the frame in place without pressing on the canvas.','护角从外侧固定运输框，避开画布边缘。')]
   ],
   source:'painting',ref:t('Canadian Conservation Institute, Note 10/15','加拿大文物保护研究所第 10/15 号指南')
  },
  {
   file:'body',type:t('Sculpture','雕塑'),name:'Her Body Was There Before I Found It',
   method:t('A crate for the assembled sculpture','固定钢架，整体装箱'),
   premise:t('To keep the three forms hanging, I positioned braces against the exposed steel and sized the crate around the outermost folds. To fit the forms into shallow trays, I had to model new foam supports along each curve.',
    '要让三个形体保持悬挂状态，我把支撑点设在钢架外露处，再根据向外凸出的褶皱确定木箱尺寸。若拆下形体改用浅托盘，就得沿每个形体的曲线重新设计泡沫支撑。'),

   alternatives:[
    ['j0',t('Move it intact','整体装箱'),t('A full-height crate preserves the spacing and suspension of all three forms.','按装置全高制作木箱，保留三个形体的间距与悬挂方式。')],
    ['j1',t('Pack the frame separately','分装并保留钢架'),t('Shaped foam cradles each form. Bundling the bars separately preserves the original supports.','用成形泡沫分托三个形体，钢杆另行捆扎，重展时可复用原架。')],
    ['j2',t('Recycle the frame','分装并回收钢架'),t('Only the trays remain. New suspension points can change how the forms bend.','只存放载有形体的托盘。另设吊点后，形体弯折的位置可能改变。')],
    ['j3',t('Divide the forms','分段保存'),t('Two cuts let five sections fit into smaller packages. The joins remain visible after reassembly.','切开两处后，五段形体可分装进小箱。重新拼接后仍会留下接缝。')],
    ['j4',t('Keep one form','保留一个形体'),t('Keeping only the central form and its support removes the relationship between the three bodies.','只保留中央形体与支架，无法再现三个形体之间的空间关系。')],
    ['j5',t('Keep the photographs','仅保留影像档案'),t('The photographs record how the installation looked. None of the physical work remains.','照片记录了装置原貌。放弃实物后，原作无法再次展出。')]
   ],
   actions:[
    [t('Secure the base','固定底脚'),t('Blocks around the feet keep the frame from sliding.','底脚周围的限位块防止钢架沿底板滑动。')],
    [t('Brace the uprights','支撑立柱'),t('The rear braces meet the posts where the steel is exposed.','背撑抵住立柱外露的部分，避开柔性形体。')],
    [t('Check the clearance','检查间距'),t('The furthest projecting folds determine the inside dimensions of the crate.','根据形体向外伸出的最大范围确定箱内尺寸。')]
   ],
   source:'supports',ref:t('Canadian Conservation Institute, Physical Forces','加拿大文物保护研究所《物理作用力》')
  },
  {
   file:'stool',type:t('Ceramics','陶瓷'),name:'A Sprig of Borrowed Spring',
   method:t('Fitted foam collars','定制上下环托'),
   premise:t('This stool travels in one piece. I used the model to locate the solid bands above and below the pierced clay. I split each foam collar in two so it could close around the stool without sliding over the delicate openings.',
    '瓷凳需要整体运输。我在模型上找到镂空区域上下两端连续、坚实的部位，把两道环形泡沫衬垫分别切成两半。安装时从两侧合拢，就能避开镂空处的薄壁。'),

   alternatives:[
    ['wrap',t('Close wrap','贴身包裹'),t('A close wrap fits in a smaller carton. Pressure on the side can pass directly to the narrow bridges of clay.','沿器身包裹能缩小箱体，但侧面受压时，压力可能直接传到镂空之间的薄壁。')],
    ['collars',t('Fitted collars','上下环托'),t('The wider case leaves a gap around the openwork. I chose this design to distribute contact along the rim and foot.','加宽箱体后，镂空处四周可以留空。我采用这种方案，让上下环托沿上缘和底足分散压力。')]
   ],
   actions:[
    [t('Support the foot','承托底足'),t('The lower collar follows the shape of the foot.','下方的两片衬垫沿底足的轮廓合拢。')],
    [t('Steady the rim','稳住上缘'),t('The upper collar limits sideways movement.','上方的环形衬垫限制瓷凳左右晃动。')],
    [t('Clear the sides','侧壁留空'),t('The gap between the two collars keeps the case clear of the openwork.','上下两道衬垫之间留空，避免箱板挤压镂空处。')]
   ],
   source:'supports',ref:t('Canadian Conservation Institute, Physical Forces','加拿大文物保护研究所《物理作用力》')
  }
 ]
 const intro=t('I used 3D models to test where a work could bear weight, how much clearance it needed in transit and which parts could travel separately. I then built these decisions into the VR experience. Fitting a support to each curve and building a crate around a fragile surface take time, materials and space. I wanted visitors to discover, as they packed, why preserving a work in its original form can be out of reach for an artist.',
 '我先用三维模型推敲作品的承重位置、运输时需要预留的间隙，以及哪些部件适合分装，再把这些选择和操作做进 VR。沿着形体的曲线定制托垫、为易损表面留出空间，都要投入时间、材料和场地。我希望观众亲手包装时，能理解为什么有些艺术家即使想完整保留作品，也很难负担这样的保护。')
  const title=t('Packing studies','包装方案推演')
 const cleanup=[]
 const events=new AbortController()
 const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal})
 const mq=matchMedia('(prefers-reduced-motion: reduce)')
// Cutaway render of a close-fitting foam sheet on the original stool256.js mesh.
const wrappedStool='data:image/webp;base64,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'
const plan=([key,name,note])=>`<li>
  <img src="${key==='wrap'?wrappedStool:'/after-the-exhibition/demo/media/'+key+'.webp'}" alt="" loading="lazy" decoding="async">
  <div><strong>${name}</strong>${note}</div>
 </li>`
const thumbName=t('Choose a work to compare packing methods','点选作品，比较包装方案')
const thumb=(d,i)=>`<button type="button" data-pack-study="${i}" aria-pressed="${i===0}" aria-label="${d.type}, ${d.name}">
   <span class="pack256-piece">
    <video muted loop playsinline preload="none" width="350" height="250" poster="${base}${d.file}.jpg" src="${base}${d.file}-small.mp4" aria-hidden="true" tabindex="-1"></video>
   </span>
   <span class="pack256-label">${d.type}</span>
   <svg class="pack43-ink" viewBox="0 0 130 140" preserveAspectRatio="none" aria-hidden="true">
    <path pathLength="1" d="M94 8C76 1 42 2 24 14C5 27 1 57 4 86C8 124 28 137 64 136C108 135 126 115 127 72C128 34 116 11 82 6C65 3 46 6 36 10" fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
   </svg>
  </button>`
host.innerHTML=`<div class="pack256" translate="no" lang="${zh?'zh-CN':'en'}">
  <div class="pack256-head"><p>${intro}</p></div>
  <div class="pack256-spread">
   <div class="pack256-series" role="group" aria-label="${thumbName}">
    <span class="pack42-prompt">${thumbName}</span>${data.map(thumb).join('')}
   </div>
   <div class="pack256-info">
    <span class="pack43-reference">${t('Packing for reinstallation','完整保护方案')}</span>
    <h3 aria-live="polite"></h3>
    <p></p>
   </div>
   <figure>
    <button class="pack256-board" type="button"><video class="pack256-main" muted playsinline preload="none" width="896" height="640"></video></button>
    <figcaption>
     <cite></cite>
     <div class="pack40-playback">
      <button type="button" class="pack256-play"></button>
      <label class="pack256-ruler">
       <span aria-hidden="true">${Array.from({length:61},(_,i)=>`<b data-length="${i%20===0?3:i%5===0?2:1}"></b>`).join('')}</span>
       <input type="range" class="pack256-scrub" min="0" max="179" step="1" value="0" aria-label="${t('Scrub through the packing sequence','拖动查看包装动作')}">
      </label>
     </div>
    </figcaption>
   </figure>
   <div class="pack40-actions">
    <div class="pack256-steps" role="group" aria-label="${t('Play a single step','演示单个步骤')}"></div>
   </div>
  </div>
  <div class="pack42-comparison">
   <h4>${t('Other packing options','其他包装选择')}</h4>
   <ul></ul>
   <div class="pack256-source"><span>${t('Reference','参考资料')}</span> <a rel="noopener noreferrer" target="_blank"></a></div>
  </div>
 </div>`
 const $=s=>host.querySelector(s)
 const list=[...host.querySelectorAll('[data-pack-study]')]
 const thumbs=list.map(b=>b.querySelector('video'))
 const player=$('.pack256-main')
 const playButton=$('.pack256-play')
 const board=$('.pack256-board')
 const steps=$('.pack256-steps')
 const scrub=$('.pack256-scrub')
 const ticks=[...host.querySelectorAll('.pack256-ruler b')]
 const introEl=$('.pack256-info p')
 const source=$('.pack256-source a')
 const lastFrame=179,stepFrames=60,frameRate=24
 let index=-1,wanted=!mq.matches,thumbVisible=false,mainVisible=false
 let stopAt=null,active=-1,poll=0,done=false,previousTick=-1
 let pendingFrame=null,restart=0,hoverBoard=false,allowPlay=false
 const clearRestart=()=>{clearTimeout(restart);restart=0}
 function seek(frame){
  const position=frame/frameRate
  if(player.readyState>=1){
   pendingFrame=null
   player.currentTime=position
  }else{
   pendingFrame=position
   if(player.preload!=='auto'){player.preload='auto';player.load()}
  }
  mark(frame)
 }
 on(player,'loadedmetadata',()=>{
  if(pendingFrame!=null){
   player.currentTime=pendingFrame
   pendingFrame=null
  }
 })
 function mark(frame){
  frame=Math.max(0,Math.min(frame,lastFrame))
  const next=Math.min(2,Math.floor(frame/stepFrames))
  if(next!==active){
   active=next
   for(let i=0;i<steps.children.length;i++)steps.children[i].setAttribute('aria-pressed',String(next===i))
  }
  const n=Math.round(frame/lastFrame*(ticks.length-1))
  if(n!==previousTick){
   if(previousTick!==-1)ticks[previousTick].removeAttribute('data-here')
   ticks[n].setAttribute('data-here','')
   previousTick=n
  }
  scrub.value=String(frame)
  const label=data[index].actions[next][0]
  if(scrub.getAttribute('aria-valuetext')!==label)scrub.setAttribute('aria-valuetext',label)
 }
 function updateControls(){
  const replay=player.ended||done
  const playing=wanted&&(!hoverBoard||allowPlay)
  const label=playing?t('Pause','暂停'):replay?t('Replay','重播'):t('Play','播放')
  if(playButton.textContent!==label)playButton.textContent=label
  const aria=label+' '+data[index].name
  board.setAttribute('aria-label',aria)
  playButton.setAttribute('aria-label',aria)
 }
 function tick(){
  const frame=Math.floor(player.currentTime*frameRate+.005)
  if(stopAt!=null&&frame>=stopAt){
   const end=stopAt
   stopAt=null;wanted=false
   player.pause()
   seek(end)
   visibility()
   return
  }
  mark(frame)
  if(!player.paused&&!player.ended)poll=requestAnimationFrame(tick)
 }
 function start(){
  player.muted=true
  player.play().catch(err=>{
   if(err.name==='NotAllowedError'){wanted=false;visibility()}
  })
 }
 function visibility(){
  const show=!document.hidden&&host.isConnected
  for(const [i,v] of thumbs.entries()){
   if(show&&!mq.matches&&thumbVisible&&!list[i].matches(':hover,:focus-visible')){
    v.muted=true
    v.playbackRate=.40+.04*((i*3)%5)
    if(v.paused)v.play().catch(()=>{})
   }else v.pause()
  }
  if(show&&wanted&&mainVisible&&(!hoverBoard||allowPlay)){
   if(done){
    if(!restart)restart=setTimeout(()=>{restart=0;done=false;seek(0);visibility()},2400)
   }else if(player.paused)start()
  }else {clearRestart();player.pause()}
  updateControls()
 }
 function select(i,clicked=false){
  clearRestart()
  allowPlay=false
  if(i===index&&clicked){
   done=false;stopAt=null;wanted=true;seek(0);visibility();return
  }
  index=i
  pendingFrame=null
  const d=data[i]
  for(const [n,btn] of list.entries())btn.setAttribute('aria-pressed',String(n===i))
  $('.pack256-info h3').textContent=d.method
  $('.pack256-spread cite').textContent=d.name
  introEl.textContent=d.premise
  const other=d.alternatives.filter(([id])=>!['c0','g0','j0','collars'].includes(id))
  const comparison=$('.pack42-comparison ul')
  comparison.classList.toggle('pack44-five',other.length===5)
  comparison.innerHTML=other.map(plan).join('')
  source.href=paths[d.source];source.textContent=d.ref
  steps.innerHTML=d.actions.map(([a,b],j)=>`<button type="button" data-pack-step="${j}" aria-pressed="false">
    <span class="pack256-index" aria-hidden="true">0${j+1}</span>
    <span><strong>${a}</strong><span>${b}</span></span>
   </button>`).join('')
  active=-1
  player.pause()
  player.preload='none'
  player.poster=base+d.file+'.jpg'
  player.src=base+d.file+'.mp4'
  player.setAttribute('aria-label',title+', '+d.name)
  wanted=!mq.matches
  done=false;stopAt=null
  mark(0)
  if(clicked&&!mq.matches&&typeof board.animate==='function'){
   board.animate([{opacity:.5,transform:'translateY(-7px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'})
  }
  visibility()
 }
 on(player,'play',()=>{cancelAnimationFrame(poll);poll=requestAnimationFrame(tick);updateControls()})
 on(player,'pause',()=>{cancelAnimationFrame(poll);updateControls()})
 on(player,'ended',()=>{
  if(stopAt!==null||mq.matches)wanted=false
  done=true;stopAt=null;mark(lastFrame);visibility()
 })
 function toggle(){
  clearRestart()
  if(wanted){wanted=false;visibility();return}
  if(done||player.ended||player.currentTime>=lastFrame/frameRate)seek(0)
  wanted=true;done=false;stopAt=null;visibility()
 }
 on(board,'pointerenter',e=>{if(e.pointerType==='mouse'){hoverBoard=true;allowPlay=false;visibility()}})
 on(board,'pointerleave',()=>{hoverBoard=false;allowPlay=false;visibility()})
 for(const btn of list)for(const event of ['pointerenter','pointerleave','focus','blur'])on(btn,event,visibility)
 on(board,'click',()=>{
  if(hoverBoard && !allowPlay && wanted){allowPlay=true;visibility();return}
  allowPlay=true;toggle()
 })
 on(playButton,'click',()=>{allowPlay=true;toggle()})
 on(scrub,'input',()=>{
  clearRestart()
  const frame=Number(scrub.value)
  wanted=false;stopAt=null;done=frame===lastFrame
  player.pause();seek(frame);visibility()
 })
 on(steps,'click',e=>{
  const button=e.target.closest('[data-pack-step]')
  if(!button)return
  clearRestart()
  const i=Number(button.dataset.packStep)
  player.pause()
  done=false
  const end=(i+1)*stepFrames-1
  stopAt=mq.matches?null:end
  wanted=!mq.matches
  seek(mq.matches?end:stepFrames*i)
  visibility()
 })
 for(const [i,b] of list.entries())on(b,'click',()=>select(i,true))
 on($('.pack256-series'),'keydown',e=>{
  const adjacent={ArrowLeft:-1,ArrowRight:1}[e.key]
  if(!adjacent)return
  e.preventDefault()
  const i=(list.indexOf(e.target)+adjacent+list.length)%list.length
  list[i].focus()
  select(i,true)
 })
 on(document,'visibilitychange',visibility)
 on(mq,'change',()=>{wanted=!mq.matches;visibility()})
 select(0)
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{
   for(const e of entries){
    if(e.target===player)mainVisible=e.isIntersecting
    else thumbVisible=e.isIntersecting
   }
   visibility()
  })
  io.observe($('.pack256-series'));io.observe(player)
  cleanup.push(()=>io.disconnect())
 }else{mainVisible=thumbVisible=true;visibility()}
 const destroy=()=>{
  events.abort();cancelAnimationFrame(poll);clearRestart()
  for(const release of cleanup)release()
  for(const clip of [...thumbs,player]){
   clip.pause();clip.removeAttribute('src');clip.load()
  }
  mounted.delete(host)
 }
 mounted.set(host,destroy)
 return destroy
}
})()
