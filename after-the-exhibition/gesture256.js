(()=>{
const zh=false
const t=(e,c)=>zh?c:e
const views45=[
 ['Care',469,347,[36,39,7,18],0,t('The cage and the two plinths stand apart. I linked all three to one label so visitors can recognize them as a single installation from any of those positions.','钢笼和两个展台之间留有间隔。我让它们共用一张展签，方便从不同位置靠近的观众辨认出这是一件完整的装置。')],
 ['Giverny, Missouri',664,310,[49.5,36,12,16],1,t('I gave the controller priority over head direction. A visitor facing the cage can point past it to select the painting on the far wall.','这幅画挂在展厅另一端。手柄明确指向的作品优先于头部朝向，即使钢笼近在眼前，观众也能选中远处的油画。')],
 ['Her Body Was There Before I Found It',863,390,[62,33,20,52],2,t('Thin supports leave gaps in the silhouette. I expanded the selection area around the sculpture so visitors can point at the form without having to hit a steel rod.','细杆之间有大片空隙。我适当放宽了雕塑的选取范围，让观众指向整体时也能选中作品，无需瞄准某根钢杆。')],
 ['After Sophia Yang',168,278,[4,36,32,20],5,t('The twenty panels span a long wall. I extended the selection area across the series so visitors could read the label from either end without walking back to the center.','二十块画板沿长墙展开。我将选取范围延伸到整组作品的两端，让观众在墙边的不同位置都能调出展签，无需折返到中央。')]
]
const media45='/after-the-exhibition/demo/media/'
function aimScene(){
 return `<p class="intro45">${t('I designed three interactions around the visitor’s changing role. In the gallery they choose what to look at. In the studio they handle the work themselves. Back in the gallery they can check what their actions changed.','我根据观众在体验中承担的不同角色，设计了三种核心交互。观展时，观众决定把注意力放在哪里。进入工作室后，他们亲手拆解作品。回到展厅时，他们可以对照原作，检查自己的操作带来了哪些改变。')}</p>
 <div class="focus45">
   <h3>${t('Selecting a work','靠近与指向')}</h3>
   <p>${t('Before deciding what to keep, visitors can follow their own interests through the gallery. They can bring up a label by looking at a nearby work or pointing to one across the room. The label stays visible as they step back to see the whole piece.','在决定保留哪些作品之前，我希望观众先按自己的兴趣看展。走近并注视作品可以调出展签，手柄则可以直接指向远处的作品。稍微退后看全貌时，展签仍会保留在视野中。')}</p>
   <div class="focus-grid45">
    <figure>
     <div class="g27-scene" role="group" aria-label="${t('Point to a work in the gallery','指向展厅中的作品')}">
      <img src="/assets/after/entrance.jpg" alt="${t('A series of panels on the left wall, a hanging cage, a painting on the far wall and a sculpture on the right.','左墙的一组画板、悬挂的钢笼、后墙的油画和右侧的雕塑。')}" loading="lazy" draggable="false">
      <svg aria-hidden="true" viewBox="0 0 1200 676" preserveAspectRatio="none">
       <g data-aim-ray><path stroke="#1c405669" stroke-width="7" fill="none"/><path stroke="white" stroke-width="3" fill="none"/></g>
       <g data-aim-target><circle r="14" fill="none" stroke="#173c55" stroke-opacity=".65" stroke-width="6"/><circle r="14" fill="none" stroke="white" stroke-width="4"/><circle r="6" fill="#b7431d"/></g>
      </svg>
      ${[...views45.map(([n,x,y,rect],i)=>[n,i,rect,x,y]),['Care',0,[30,70,10,15],426,503],['Care',0,[42,54,10,15],565,407]].map(([n,i,r,x,y],j)=>`<button type="button" data-approach="${i}" data-x="${x}" data-y="${y}" aria-label="${n}" aria-pressed="${i===1}" ${j>=views45.length?'tabindex="-1"':''} style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"></button>`).join('')}
     </div>
     <figcaption>${t('Select the wall panels, cage, distant painting or sculpture.','点选左墙画板、钢笼、远处的油画或雕塑。')}</figcaption>
    </figure>
    <figure class="picked45">
     <div>${views45.map(([n,,,,id],i)=>`<img loading="lazy" src="${id===5?window.ATEplates28[5]:media45+'origin'+id+'.webp'}" alt="${n}" aria-hidden="${i!==1}">`).join('')}</div>
     <figcaption data-view45></figcaption>
    </figure>
   </div>
   <p class="rationale45" data-why45></p>
 </div>`
}
const experiments=[
 [t('Pliers','钳子'),'/after-the-exhibition/demo/media/pack-g1',1.10,2.12,t('Pulling the staple free','沿钉脚方向拔出画钉'),t('The lifter raises the crown just enough for the pliers to grip it. Both legs are still in the wood. I mapped the upward movement of the controller to the distance the staple travels, so visitors can see how much of each leg is still embedded as they lift.','起钉器将钉冠撬到钳口能夹住的位置，两根钉脚仍嵌在木框里。我把手柄向上移动的距离映射为画钉拔出的长度。观众向上提拉时，能看到两根钉脚逐渐露出木框。')],
 [t('Roller','卷筒'),'/assets/after/roll-study',.04,1.78,t('Rolling the canvas with one hand','单手卷起画布'),t('In VR, I found it awkward to line up both hands with the ends of the tube. I moved the grip to the near rim and adjusted the animation so equal sideways movements wind equal lengths of canvas. When the hand stops, the roll stops too.','试戴头显时，我发现双手很难同时对准卷筒两端。于是我把抓取点移到靠近身体的一端，让观众用单手控制卷筒。我调整了动画，让手每横移相同的距离，就卷入等长的画布。手一停，卷筒也随之停下。')],
 [t('Power driver','电动螺丝刀'),'/after-the-exhibition/demo/media/pack-c0',.03,1.05,t('Controlling the motor','控制电机转动'),t('The motor turns the socket, so I let visitors control how long it runs by holding the trigger. A brief delay filters out accidental taps. As the socket turns, the bolt backs out of the joint, showing how far it has loosened.','电机带动套筒旋转，观众按住扳机的时长决定电机运转多久。我在启动前留出短暂的延迟，避免误触。随着套筒转动，螺栓逐渐退出连接孔，观众可以据此判断它松开了多少。')]
]
// Small technical drawings double as the controls for each motion. The inked
// part of each drawing follows the same normalized position as the recording.
const plates=[
 `<path d="M6 70H124v7H6z" fill="#d6bd9b" stroke="none"/><path d="M6 70H124M6 77H124" stroke="#a28260"/>
 <path d="M19 50h17M19 27h17M23 50V27" stroke-width="1" stroke-dasharray="3,2"/>
 <g data-workpiece><path d="M54 80V62H72V80" fill="none" stroke="#a64023" stroke-width="2.7"/>
 <path d="M50 65L53 58 47 38 36 12Q39 5 45 8L65 43 76 60 68 62 61 53 60 63Z" fill="#81959b"/>
 <path d="M71 64L72 57 75 40 89 12Q89 6 82 8L61 39 51 60 59 62 68 53 68 63Z" fill="#b8c6c5"/>
 <path d="M49 36L37 13Q37 5 44 8L58 33ZM76 36L89 12Q89 5 82 8L68 33Z" fill="currentColor" stroke="none"/>
 <circle cx="63" cy="46" r="4.1" fill="#f4eee3"/><path d="M61 46H65"/></g>`,
 `<path d="M8 73H123" stroke="#a28260"/>
 <path d="M80 66L118 66L124 60" fill="none" stroke="#ad7952" stroke-width="5"/>
 <path d="M11 12H84" stroke-width="1" stroke-dasharray="3,3"/>
 <g data-workpiece><path d="M16 35L36 14C43 6 58 8 65 16C73 24 76 38 69 45L50 65Z" fill="#dbcfb9"/>
 <path d="M25 26L43 9M40 29L59 12M54 45L72 27" stroke="#a68468" opacity=".68"/>
 <circle cx="32" cy="48" r="22" fill="#f7f3e9"/><circle cx="32" cy="48" r="18" fill="#e4ceaf"/><circle cx="32" cy="48" r="14" fill="currentColor"/><path d="M25 55L39 41" stroke="#ffedd3" stroke-width="2.5" data-core/></g>`,
 `<path d="M8 61H121V69H8Z" fill="#abb8b8"/><path d="M14 74H115" stroke-width="3"/>
 <g data-workpiece><path d="M60 43V76H70V43Z" fill="#dad5ce"/>${[49,54,59,64,69,74].map(y=>`<path d="M59 ${y}l12 -4"/>`).join('')}
 <path d="M51 39H79V51H51Z" fill="#d6e1de"/><rect x="46" y="16" width="38" height="29" fill="currentColor"/>
 <g stroke="#f3e3cb"><path d="M50 20V42M54 20V42M76 20V42" stroke-width="1.05"/></g>
 <path d="M58 4H72V16H58Z" fill="#65818a"/></g>
 <path d="M40 24C17 38 49 47 79 40Q102 37 94 29" fill="none" stroke="#a64023" stroke-width="1.4" stroke-dasharray="3 3"/>`
]
const labelling=[t('Drag up on the pliers','向上拖动钳子'),t('Drag the roll to the right','向右拖动卷筒'),t('Press and hold to loosen the bolt','按住画面旋松螺栓')]
// The gallery comparison and the inspection camera illustrate different decisions.
const times59=[t('Before packing','包装前'),t('After storage','仓储后')]
const exhibits59=[
 ['origin2',t('Three suspended forms on a steel frame in the gallery.','展厅里的三个形体悬挂在钢架上。')],
 ['after-j5-00',t('Two photographs of the installation on a freestanding wall in the same gallery.','原作的位置立着一面展墙，墙上是装置的两张照片。')]
]
function switch59(){
 return `<div class="time58" role="group" aria-label="${t('Compare the installation before and after storage','对照装置包装前和仓储后的状态')}">
  ${times59.map((v,i)=>`<button type="button" aria-pressed="${i===1}"><svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9.6" fill="currentColor"/><path d="M5.3 10L8.65 13.3 14.8 6.9" fill="none" stroke="#fff" stroke-width="1.8"/></svg><span>${v}</span></button>`).join('')}
 </div>`
}
function comparison59(){
 const title='Her Body Was There Before I Found It'
 const pair=active=>exhibits59.map(([name,desc],i)=>`<img draggable="false" loading="lazy" src="${media45}${name}.webp" aria-hidden="${active!==i}" alt="${desc}">`).join('')
 return `<h3>${t('Returning to the gallery','重返展厅')}</h3>
 <div class="study59" id="ate-compare59">
  <h4>${t('Comparing the work before and after storage','原作与重展的对照')}</h4>
  <p>${t(`Visitors see the savings as soon as they pack a work. To help them judge what those savings cost, I let them switch between the original installation and their own result from exactly the same viewpoint.`,`打包时，观众立刻就能看到省下了多少钱。重展时，他们可以在同一视角下切换原作与重展状态，判断为节省这笔费用付出的代价是否值得。`)}</p>
  <div class="overview59" role="group" aria-label="${title}">
   <div class="main59">
    <button type="button" class="work59" aria-describedby="ate-hold60">${pair(1)}<span id="ate-hold60">${t('Hold to compare','按住对照')}</span></button>
    ${switch59()}
   </div>
   <div class="side59">
    <button class="other59" type="button">
     <span class="photo59">${pair(0)}</span>
     <span class="other-time59">${times59[0]}</span>
    </button>
    <div class="interpret59">
     <i>${title}</i>
     <p>${t('Keeping only photographs freed up storage space. At the next exhibition, visitors could see how the forms hung together, but they could no longer walk around them.','只保留照片，省下了存放整件雕塑的空间。重展时，观众仍能看见三个形体如何悬挂在一起，却无法再绕着它们走动。')}</p>
    </div>
   </div>
  </div>
 </div>`
}
function mountComparison59(root,listen,cleanups,reduce){
 const stage=root.querySelector('.overview59'),main=stage.querySelector('.work59'),other=stage.querySelector('.other59')
 const controls=[...stage.querySelectorAll('.time58 button')]
 const label=other.querySelector('.other-time59')
 const scenes=[...main.querySelectorAll('img')],refs=[...other.querySelectorAll('img')]
 let phase=1
 const choose=i=>{
  phase=i
  controls.forEach((el,n)=>{
    el.setAttribute('aria-pressed',String(i===n))
    scenes[n].setAttribute('aria-hidden',String(i!==n))
    refs[n].setAttribute('aria-hidden',String(i===n))
  })
  label.textContent=times59[1-i]
  main.setAttribute('aria-label',times59[i]+t('. Switch to ','。切换至')+times59[1-i])
  other.setAttribute('aria-label',t('Show ', '查看')+times59[1-i])
 }
 choose(phase)
 // A short press switches views. A sustained press previews the other
 // installation until release, without displacing either frame.
 let contact=null
 const release=()=>{
   if(!contact)return
   clearTimeout(contact.timer)
   if(contact.held)choose(contact.start)
   contact=null
 }
 listen(main,'pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||contact)return
   main.setPointerCapture(e.pointerId)
   contact={id:e.pointerId,start:phase,held:false,timer:setTimeout(()=>{
      contact.held=true
      choose(1-contact.start)
   },210)}
 })
 listen(main,'pointerup',e=>{
   if(contact?.id!==e.pointerId)return
   const tap=!contact.held
   release()
   if(tap)choose(1-phase)
 })
 for(const name of ['pointercancel','lostpointercapture'])listen(main,name,e=>{if(contact?.id===e.pointerId)release()})
 listen(window,'blur',release)
 listen(document,'visibilitychange',release)
 cleanups.push(release)
 listen(main,'click',e=>{if(e.detail===0)choose(1-phase)})
 listen(other,'click',()=>choose(1-phase))
 controls.forEach((b,i)=>listen(b,'click',()=>choose(i)))
 listen(stage,'keydown',e=>{
   const i=['ArrowLeft','ArrowRight'].indexOf(e.key)
   if(i<0)return
   e.preventDefault()
   choose(i)
   if(controls.includes(e.target))controls[i].focus({preventScroll:true})
 })
 // A single in-place preview introduces the switch. Any visitor input takes over.
 let first,second,played=false
 const stop=()=>{clearTimeout(first);clearTimeout(second)}
 const end=()=>{played=true;stop()}
 const watcher=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(played)break
    if(entry.intersectionRatio<.5){stop();if(phase===0){choose(1);played=true}continue}
    if(reduce.matches||document.hidden||stage.matches(':hover'))continue
    first=setTimeout(()=>{choose(0);second=setTimeout(()=>{choose(1);played=true},1850)},1300)
   }
 },{threshold:[0,.5]})
 watcher.observe(main)
 for(const event of ['pointerenter','pointerdown','focusin','keydown'])listen(stage,event,end)
 listen(reduce,'change',end)
 listen(document,'visibilitychange',end)
 cleanups.push(()=>{end();watcher.disconnect()})
}

// The game renders an inspection camera at the cut on the upper hoop.
// Keep the orientation view, the corrosion and the original weld registered.
// Match Quest's Locator42. Both views point to the same cut. The open
// center and two contrasting edges keep the steel readable through the mark.
const locator61=`<svg class="locator61" aria-hidden="true" viewBox="-66 -66 132 132" fill="none">
  <g stroke="#211e1c" stroke-opacity=".86">
   <circle r="34.8" stroke-width="14.4"/>
   <path stroke-width="8" d="M0 -64.5V-43.5 M0 43.5V64.5 M-64.5 0H-43.5 M43.5 0H64.5"/>
  </g>
  <circle r="34.8" stroke="currentColor" stroke-width="6.6"/>
  <path stroke="#fffdf5" stroke-width="4" d="M0 -62.5V-45.5 M0 45.5V62.5 M-62.5 0H-45.5 M45.5 0H62.5"/>
 </svg>`
const joint60=[
 [media45+'detail-c3-00.webp',t('The inspection marker','受损部位的引导标记'),
  t('The ring draws attention to a small patch of rust without covering it. As the visitor points at the mark, the ring expands slightly and turns pale gold.','标记的中心留空，让观众能透过圆环看清钢材上的锈迹。指向标记时，圆环会微微放大，变为淡金色。')],
 ['/after-the-exhibition/inspection/Lens10-0-0After.jpg',t('Rust beside the weld','焊缝旁的锈迹'),
  t('To pack the cage flat, the visitor cut off the arches, exposing the steel beneath the coating. The cut rusted in the damp basement. When the arches were replaced, the rust remained on the original hoop.','为了把钢笼拆平存放，观众切下了笼顶的弧条。切口处的钢材失去了涂层保护，在潮湿的地下室里生了锈。重展时换上了新弧条，原钢圈上仍留着锈迹。')],
 ['/after-the-exhibition/inspection/Lens10-0-0Before.jpg',t('The original weld','拆卸前的焊缝'),
  t('Before disassembly, the dark coating continued across the joint, protecting the steel beneath it.','拆卸前，深色涂层完整地覆盖着接头，保护着下方的钢材。')]
]
function lens58(){
 return `<div id="ate-inspection">
 ${comparison59()}
 <div id="ate-magnify59" class="study59">
  <h4>${t('Examining damage up close','局部放大与成因说明')}</h4>
  <p>${t(`I marked damage that visitors might miss from a distance. Selecting a marker magnifies the area and explains how an earlier decision about dismantling, packing or storage led to the change.`,`我为远看容易忽略的损伤加上标记。点选标记即可放大局部，了解眼前的变化与先前拆卸、包装或仓储时的哪项决定有关。`)}</p>
  <div class="inspect58" data-view="0" role="group" aria-label="${t('Inspect the steel cage in Care','查看《Care》的钢笼')}">
   <div class="room58">
    <div class="scene58">
     <img src="${media45}after-c3-00.webp" loading="lazy" draggable="false" alt="${t('Care reinstalled with a rebuilt dome and three ceramic forms.','重展中的《Care》。钢笼顶部已经重建，三件陶件均在展出。')}">
     <button type="button" class="target58" aria-label="${t('Magnify the steel joint','放大钢圈接头')}" aria-pressed="false" aria-controls="ate-detail58">
      ${locator61}
     </button>
    </div>
   </div>
   <svg class="thread58" aria-hidden="true"><path/><circle r="2.4"/></svg>
   <div class="key58">
    <i>Care</i>
    <button type="button" class="inspect-action60" aria-controls="ate-detail58"></button>
   </div>
   <div class="close58" id="ate-detail58">
    <button type="button" class="glass58" aria-describedby="ate-note60">
     ${joint60.map(([src,title],i)=>`<img src="${src}" loading="lazy" draggable="false" alt="${title}" aria-hidden="${i!==0}">`).join('')}
     <span class="guide61" aria-hidden="true">${locator61}</span>
     <span class="aim61" aria-hidden="true">${t('Select the ring to zoom in','点选圆环，放大查看')}</span>
     <span class="hold60" aria-hidden="true">${t('Hold to see the original weld','按住对照原焊缝')}</span>
    </button>
    <div id="ate-note60" class="notes58" aria-live="polite" aria-atomic="true">
     ${joint60.map(([,label,note],i)=>`<div aria-hidden="${i!==0}"><h5>${label}</h5><p>${note}</p></div>`).join('')}
    </div>
   </div>
  </div>
 </div>
 </div>`
}
function mountLens58(root,listen,cleanups,reduce){
 mountComparison59(root,listen,cleanups,reduce)
 const one=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
 const stage=one('.inspect58'), glass=one('.glass58'),line=one('.thread58 path'),dot=one('.thread58 circle')
 const marker=one('.target58'),action=one('.inspect-action60')
 const details=all('.glass58 img'),notes=all('.notes58>div')
 let zoomed=false,press=null,stroke=null
 function connect(trace=false){
   const box=stage.getBoundingClientRect(),spot=marker.getBoundingClientRect(),picture=glass.getBoundingClientRect()
   if(!box.width||!picture.width)return
   const x=spot.x+spot.width/2-box.x, y=spot.y+spot.height/2-box.y
   const right=picture.x-box.x,top=picture.y-box.y
   if(right<x+20){line.removeAttribute('d');dot.setAttribute('visibility','hidden');return}
   const end=top+picture.height*(zoomed ? .42 : .39),base=x+spot.width*.49
   const delta=Math.min((right-base)*.46,Math.abs(end-y)),bend=right-(right-base)*.25
   line.setAttribute('d',`M${base} ${y}H${bend-delta}L${bend} ${end}H${right}`)
   dot.setAttribute('cx',right-2);dot.setAttribute('cy',end);dot.setAttribute('visibility','visible')
   if(trace&&!reduce.matches){
    const length=line.getTotalLength()
    stroke?.cancel()
    stroke=line.animate([{strokeDasharray:String(length),strokeDashoffset:length},{strokeDasharray:String(length),strokeDashoffset:0}],{duration:430,easing:'ease-out'})
   }
 }
 function paint(trace=false){
   const frame=press!==null?2:zoomed?1:0
   stage.dataset.view=frame
   marker.setAttribute('aria-pressed',String(zoomed))
   action.textContent=zoomed?t('Back to the cage','返回钢笼全貌'):t('Inspect the weld','查看焊缝')
   details.forEach((v,i)=>{
      v.setAttribute('aria-hidden',String(i!==frame))
      notes[i].setAttribute('aria-hidden',String(i!==frame))
   })
   glass.setAttribute('aria-label',zoomed?t('Rust beside the weld. Hold to see the joint before packing.','焊缝旁的锈迹。按住查看拆卸前的接头。'):action.textContent)
   if(trace)connect(true)
 }
 function toggle(){
   press=null
   zoomed=!zoomed
   paint(true)
   // On a short screen the marker can be visible while the detail is still below the fold.
   if(zoomed){
     const bounds=one('.close58').getBoundingClientRect()
     const extra=bounds.bottom-innerHeight+12
     const room=marker.getBoundingClientRect().top-(parseFloat(getComputedStyle(root).scrollMarginTop)||80)
     if(extra>0&&room>0)window.scrollBy({top:Math.min(extra,room),behavior:reduce.matches?'instant':'smooth'})
   }
 }
 function release(){
   if(press===null)return
   press=null
   paint()
 }
 for(const trigger of [marker,action])listen(trigger,'click',toggle)
 listen(glass,'pointerdown',e=>{
   if(!zoomed||e.button!==0||!e.isPrimary||press!==null)return
   glass.setPointerCapture(e.pointerId)
   press=e.pointerId;paint()
 })
 listen(glass,'click',e=>{
   if(!zoomed)toggle()
   else if(e.detail===0){press=press===null?'assist':null;paint()}
 })
 for(const name of ['pointerup','lostpointercapture','pointercancel'])listen(glass,name,e=>{if(e.pointerId===press)release()})
 listen(glass,'keydown',e=>{
   if(e.key!==' '&&e.key!=='Enter')return
   e.preventDefault()
   if(e.repeat)return
   if(!zoomed)toggle()
   else if(press===null){press='key';paint()}
 })
 listen(glass,'keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();release()}})
 listen(stage,'keydown',e=>{if(e.key==='Escape'&&zoomed){e.preventDefault();toggle()}})
 listen(glass,'blur',release)
 listen(window,'blur',release)
 listen(document,'visibilitychange',release)
 const size=new ResizeObserver(()=>connect())
 size.observe(stage);size.observe(glass);size.observe(one('.room58'))
 const entry=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.intersectionRatio>=.4)){
     entry.disconnect()
     stage.dataset.seen=''
     if(!zoomed)connect(true)
   }
 },{threshold:.4})
 entry.observe(stage)
 cleanups.push(()=>{size.disconnect();entry.disconnect();stroke?.cancel()})
 paint()
}


function render(){return `<div translate="no" class="ed-interaction gesture45">
 ${aimScene()}
 <div class="motionlab45" id="ate-tools">
  <h3>${t('Working with tools','操控拆装工具')}</h3>
  <p>${t('I wanted visitors to experience the physical labor behind their preservation decisions. In designing the tool interactions, I explored how closely virtual actions should resemble their real-world counterparts while maintaining an intuitive and engaging pace of play.','我希望观众能够亲身体会每一项保存决策背后所涉及的劳动。在设计工具交互时，我探索了如何在还原真实操作的同时，保持操作的直觉性与游戏节奏的流畅性。')}</p>
  <p>${t('Drawing on <a href="https://people.cs.vt.edu/~bowman/papers/3dui_presence.pdf#page=5" target="_blank" rel="noopener noreferrer">Bowman and colleagues’ research on 3D interaction</a>, I examined how each tool is positioned, moved and rotated in use. I then mapped its characteristic movements to the VR controllers, allowing visitors to draw on familiar physical gestures when operating different tools.','受 <a href="https://people.cs.vt.edu/~bowman/papers/3dui_presence.pdf#page=5" target="_blank" rel="noopener noreferrer">Bowman 等人关于三维交互的研究</a> 启发，我分析了不同工具在实际使用中的定位、位移与旋转方式，并将各自具有代表性的动作映射到 VR 手柄上，使观众能够借助已有的身体经验操控不同工具。')}</p>
  <p>${t('I preserved the actions essential to understanding how an artwork is assembled and dismantled, while simplifying repetitive tasks. Visitors remove the first staple by levering it loose and pulling it out with pliers. A single sweep along the frame removes the remaining staples. This approach gives visitors a sense of the work involved while keeping the experience focused on the consequences of their decisions.','我保留了有助于理解作品结构与拆装原理的关键动作，同时简化了重复性的操作。例如，观众需要使用起钉器撬松第一枚画钉，再用钳子将其拔出。随后，沿木框边缘划过一次即可完成剩余画钉的拆除。这样的设计让观众能够感受到拆装所涉及的劳动，同时将体验的重心保持在自身决策所带来的影响上。')}</p>
  <div class="ed-instruments" role="group" aria-label="${t('Select a tool','选择工具')}">
   <button type="button" data-lever45 aria-pressed="true"><svg viewBox="0 -12 130 96" aria-hidden="true"><path d="M4 59H126V66H4Z" fill="#dfbd94" stroke="#947362"/><path d="M14 48H31M14 48V65M31 48V65" fill="none" stroke="#ae3e22" stroke-width="2"/><path d="M7 52L31 51Q40 49 44 56L114 24" fill="none" stroke="#24495e" stroke-width="4"/><path d="M73 43L116 23" stroke="#294e5d" stroke-width="11" stroke-linecap="round"/><path d="M73 41L114 22" stroke="#93aab5" stroke-width="2"/><circle cx="44" cy="56" r="2.1" fill="#fff"/></svg>${t('Staple lifter','起钉器')}</button>
   ${experiments.map(([n],i)=>`<button type="button" data-example="${i}" aria-pressed="false"><svg aria-hidden="true" viewBox="0 -12 130 96" stroke="#304f5d" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" fill="none">${plates[i]}</svg>${n}</button>`).join('')}
  </div>
  <div class="tables45">
   ${window.ATETech.making}
   <div class="ed-tool-lab" hidden>
    <figure>
     <video data-motion-view playsinline muted preload="metadata"></video>
     <figcaption><i data-motion-tip></i><button type="button" data-motion-replay>${t('Replay motion','重播动作')}</button></figcaption>
    </figure>
    <div class="ed-plate-notes">
     <div aria-live="polite"><h4 data-action-title></h4><p data-action-copy></p></div>
     <input data-scrub type="range" min="0" max="100" value="0" step="1" aria-label="${t('Position in motion study','动作进度')}">
     <output class="g27-response" data-scrub-result aria-live="off"><span></span><span></span></output>
    </div>
   </div>
  </div>
 </div>
 ${lens58()}
</div>`}
function lever(angle,lift,u){
 const label=(x,y,s,anchor='start')=>`<text x="${x}" y="${y}" fill="#304f5d" text-anchor="${anchor}" font-family="var(--sans)" font-size="15">${s}</text>`
 return `<svg viewBox="0 0 440 180" role="img" aria-label="${t('A cross section of the staple lifter','起钉器工作剖面')}">
 <defs><linearGradient id="handle"><stop stop-color="#a54627"/><stop offset="1" stop-color="#743e2b"/></linearGradient>
 <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#7d99a6"/><stop offset="1" stop-color="#355260"/></linearGradient></defs>
 <path d="M14 124H197V153H14Z" fill="#dec8ab"/>
 <g stroke="#ad8965" stroke-width=".9" fill="none">${Array.from({length:4},(_,j)=>`<path d="M18 ${128+7*j}q64 -6 91 0t84 -1"/>`).join('')}</g>
 <path d="M14 122H197" stroke="#866e57" stroke-width="2"/>
 <path d="M14 119H98" stroke="#c2926a" stroke-width="3"/>
 <path d="M72 113Q101 106 113 119L337 37" stroke="#a2a8a5" fill="none" stroke-dasharray="3 4"/>
 <g transform="rotate(${angle} 107 120)">
 <path d="M37 110Q60 108 74 104Q89 100 106 111L325 29L330 42L109 122Q97 125 88 115L80 110L37 114Z" fill="url(#metal)" stroke="#284453" stroke-width="1.1"/>
 <g transform="rotate(-20 229 72)"><rect x="223" y="57" width="148" height="28" rx="11" fill="url(#handle)"/>
 <path d="M237 63H354" stroke="#f0c9aa" stroke-width="2" opacity=".6"/>
 <path d="M228 60V82M232 59V83" stroke="#eed9bc" stroke-width="2"/></g></g>
 <path d="M51 146V109Q51 105 55 105H72Q76 105 76 109V146" transform="translate(0 ${-lift*5.1})" stroke="#863516" stroke-width="3" fill="none"/>
 <g fill="none" stroke="#49717d" stroke-width="1.1"><path d="M66 ${99-lift*5.1}V59H22 M108 124V158H143"/><path d="M394 35V123M389 35H399M389 123H399"/><circle cx="107" cy="120" r="4" fill="#fdfaf5"/></g>
 <circle cx="394" cy="${35+88*u}" r="4.5" fill="#a84022"/>
 ${label(21,51,t('Staple','画钉'))}${label(151,164,t('Fulcrum','支点'))}${label(394,19,t('Stroke','行程'),'middle')}</svg>`
}
function mount(root,listen,cleanups){
 const $=s=>root.querySelector('#ate-gesture '+s)
 const v=$('[data-motion-view]'),scrub=$('[data-scrub]'),pry=$('#ate-pry')
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const controls=(k)=>[...root.querySelectorAll('#ate-gesture [data-'+k+']')]
 const select=(btns,i)=>btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 const sections=new Map()
 const enter=new IntersectionObserver(items=>{
  for(const {target,isIntersecting,intersectionRatio} of items){
   const run=sections.get(target)
   if(!run)continue
   if(!isIntersecting){run.stop();if(run.repeat&&!run.taken)run.shown=false;continue}
   if(intersectionRatio<.45||document.hidden||run.shown||reduce.matches)continue
   run.shown=true
   run.start()
  }
 },{threshold:[0,.45]})
 const watching=(target,start,stop,repeat=false)=>{
   const run={start,stop,shown:false,repeat,taken:false}
   sections.set(target,run)
   enter.observe(target)
   return ()=>{run.taken=run.shown=true;stop()}
 }
 const halt=()=>sections.forEach(run=>{run.stop();if(run.repeat&&!run.taken)run.shown=false})
 const recheck=()=>sections.forEach((run,node)=>{if(run.repeat&&!run.taken&&!run.shown){enter.unobserve(node);enter.observe(node)}})
 listen(reduce,'change',()=>{if(reduce.matches)halt();else recheck()})
 listen(document,'visibilitychange',()=>{if(document.hidden)halt();else recheck()})
 cleanups.push(()=>{enter.disconnect();halt();sections.clear()})
 // Each selectable area on the gallery image is registered to one label.
 const scene=$('.g27-scene'),rays=scene.querySelectorAll('[data-aim-ray] path'),mark=$('[data-aim-target]')
 const targets=controls('approach'),views=[...$('.picked45').querySelectorAll('img')]
 let aimed=-1,arrival=0,point=targets[1],timer=0,phase=0,done=false
 function ray(x,y){
   for(const path of rays)path.setAttribute('d','M1010 681L'+x+' '+y)
   mark.setAttribute('transform','translate('+x+' '+y+')')
 }
 function aimAt(btn){
   const {approach,x,y}=btn.dataset
   const i=+approach
   point=btn
   ray(+x,+y)
   if(aimed===i)return
   aimed=i
   targets.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.approach===approach)))
   views.forEach((img,j)=>img.setAttribute('aria-hidden',String(i!==j)))
   $('[data-view45]').textContent=views45[i][0]
   $('[data-why45]').textContent=views45[i][5]
 }
 aimAt(point)
 function stopAim(){
   clearTimeout(timer);cancelAnimationFrame(arrival)
   aimAt(point)
 }
 function cycleAim(){
   if(done||scene.matches(':hover')||reduce.matches||document.hidden)return
   const prev=point.dataset,next=targets[(aimed+1)%views45.length],to=next.dataset
   let start
   function guide(time){
     if(start===undefined)start=time
     const u=Math.min(1,(time-start)/700),f=u*u*(3-2*u)
     ray(+prev.x+(to.x-prev.x)*f,+prev.y+(to.y-prev.y)*f)
     if(u<1)arrival=requestAnimationFrame(guide)
     else {aimAt(next);phase++;if(phase<views45.length)timer=setTimeout(cycleAim,3250)}
   }
   arrival=requestAnimationFrame(guide)
 }
 const manualAim=watching(scene,()=>{phase=0;timer=setTimeout(cycleAim,1900)},stopAim,true)
 const focus=b=>{manualAim();done=true;aimAt(b)}
 // One label covers the entire series. The pointer lands on the closest
 // visible panel, including along the ends of the left wall.
 const panels=[[96,276],[171,279],[282,282],[337,283],[417,285],[105,344],[163,342],[288,339],[330,337],[422,335]]
 const locatePanel=e=>{
   const rect=scene.getBoundingClientRect()
   const x=(e.clientX-rect.x)*1200/rect.width,y=(e.clientY-rect.y)*676/rect.height
   const dist=([u,v])=>(u-x)**2+(v-y)**2
   const [u,v]=panels.reduce((a,b)=>dist(a)<dist(b)?a:b)
   const b=targets[3]
   b.dataset.x=u;b.dataset.y=v
   if(point===b)ray(u,v)
 }
 listen(targets[3],'pointerdown',locatePanel)
 listen(targets[3],'pointermove',locatePanel)
 targets.forEach(b=>{
   listen(b,'click',()=>focus(b))
   listen(b,'focus',()=>focus(b))
   listen(b,'pointerenter',e=>{if(e.pointerType!=='touch'){stopAim();aimAt(b)}})
 })
 listen(scene,'pointerenter',stopAim)
 listen(scene,'pointerleave',()=>{if(!done&&!reduce.matches&&phase<views45.length){stopAim();timer=setTimeout(cycleAim,2250)}})
 mountLens58($("#ate-inspection"),listen,cleanups,reduce)
 // Replay in view. Hand over immediately to a manual stroke or the keyboard.
 function stroke(slider,update,areas){
   let frame=0,last=0,paused=null,resume=null
   for(const region of areas){
    listen(region,'pointerenter',event=>{
      if(event.pointerType==='touch'||!frame||paused!==null)return
      cancelAnimationFrame(frame)
      paused=performance.now()
    })
    listen(region,'pointerleave',()=>{
      if(paused!==null&&resume)resume()
    })
   }
   function stop(){
    cancelAnimationFrame(frame);frame=0;paused=resume=null
   }
   function set(x){
    const target=Math.round(Math.min(1,Math.max(0,x))*Number(slider.max))
    if(+slider.value!==target){slider.value=String(target);update()}
   }
   function run(from,to,duration,ease=true,delay=0,repeat=false){
    stop()
    last=0;set(from)
    let start
    const animate=now=>{
      if(start===undefined)start=now
      const frac=Math.max(0,Math.min(1,(now-start-delay)/duration))
      if(now-last>=32||frac===1){set(from+(to-from)*(ease?frac*frac*(3-2*frac):frac));last=now}
      if(frac<1)frame=requestAnimationFrame(animate)
      else if(repeat&&!reduce.matches){
        if(now-start-delay-duration>=1450)start=now
        frame=requestAnimationFrame(animate)
      }else stop()
    }
    resume=()=>{
     if(start!==undefined)start+=performance.now()-paused
     paused=null
     frame=requestAnimationFrame(animate)
    }
    frame=requestAnimationFrame(animate)
    if(repeat&&matchMedia('(hover:hover)').matches&&areas.some(a=>a.matches(':hover'))){
      cancelAnimationFrame(frame);paused=performance.now()
    }
   }
   return {stop,set,run}
 }
 function catchSlider(slider,take){
   ;['focus','pointerdown','keydown'].forEach(name=>listen(slider,name,take))
   listen(slider,'input',e=>{if(e.isTrusted)take()})
 }
 // A grab can start anywhere on the selected study. Use pointer capture so
 // leaving the drawing never jumps the mechanism back to its starting point.
 function attach(target,slider,driver,mode,take){
   let grip
   function release(e){
    if(!grip||e.pointerId!==grip.id)return
    if(grip.axis==='hold')driver.stop()
    grip=null;target.removeAttribute('data-grabbing')
   }
   listen(target,'pointerdown',e=>{
    if(grip||!e.isPrimary||e.button!==0)return
    take()
    const axis=mode(),f=+slider.value/+slider.max
    const start=(f>=.985&&axis==='hold')?0:f
    target.setPointerCapture(e.pointerId)
    const rect=target.getBoundingClientRect()
    const pivot=[rect.left+rect.width*(target.hasAttribute('data-tool-diagram')?.244:.414),rect.top+rect.height*(target.hasAttribute('data-tool-diagram')?.667:.59)]
    grip={id:e.pointerId,x:e.clientX,y:e.clientY,axis,start,height:target.clientHeight,width:target.clientWidth,pivot}
    target.setAttribute('data-grabbing','')
    if(axis==='hold')driver.run(start,1,730*(1-start),false,225)
   })
   listen(target,'pointermove',e=>{
    if(!grip||grip.id!==e.pointerId||grip.axis==='hold')return
    const {x,y,height,width,axis,start}=grip
    let diff=axis==='right'?(e.clientX-x)/(.55*width):(e.clientY-y)*(axis==='up'?-1:1)/Math.min(185,.6*height)
    if(axis==='arc'){
      const [cx,cy]=grip.pivot
      if(Math.hypot(x-cx,y-cy)>28&&x>cx){
        const d=Math.atan2(e.clientY-cy,e.clientX-cx)-Math.atan2(y-cy,x-cx)
        diff=Math.atan2(Math.sin(d),Math.cos(d))*180/(31*Math.PI)
      }
    }
    if(grip.origin===undefined){
      if(Math.abs(diff)<.012)return
      grip.origin=start>=.985&&diff>0?0:start
    }
    driver.set(grip.origin+diff)
   })
   ;['pointerup','pointercancel','lostpointercapture'].forEach(n=>listen(target,n,release))
 }
 const tech=$('.tech-grip'),study=$('.tech-pry video'),diagram=$('[data-tool-diagram]')
 const drive=stroke(pry,()=>pry.dispatchEvent(new Event('input')),[study,diagram])
 const result=$('.tech-result')
 result.setAttribute('aria-live','off')
 $('.tech-reading output').setAttribute('aria-live','off')
 const runPry=()=>!tech.hidden&&drive.run(0,1,2320,true,0,!reduce.matches)
 const takeover=watching(study,runPry,drive.stop,true)
 catchSlider(pry,takeover)
 attach(study,pry,drive,()=>tech.dataset.control==='1'?'arc':'down',takeover)
 attach(diagram,pry,drive,()=>tech.dataset.control==='1'?'arc':'down',takeover)
 const labels=controls('tgrip')
 const replay=document.createElement('button')
 replay.type='button';replay.textContent=t('Replay stroke','重播撬钉动作')
 const tip=study.nextElementSibling.lastElementChild
 tip.replaceWith(replay)
 const tipLine=document.createElement('p')
 tipLine.className='ate-small ed-lever-tip'
 const tipFor=i=>tipLine.textContent=i?t('Drag the handle clockwise around the pivot. The staple stays in place for the first 7°.','绕支点顺时针拖动手柄。前 7° 内画钉保持不动。'):t('Drag down on the tool or use the arrow keys on the scale.','向下拖动工具，或选中刻度尺后使用方向键。')
 tipFor(0)
 study.parentElement.append(tipLine)
 listen(replay,'click',()=>{takeover();runPry()})
 labels.forEach((b,i)=>listen(b,'click',()=>{
   takeover()
   tech.dataset.control=i;tipFor(i)
   if(!reduce.matches)runPry()
 }))
 const slates=controls('example')
 let idx=0,latched=false
 function seek(){
   const [,src,start,end]=experiments[idx],a=+scrub.value/100
   const active=slates[idx]
   if(latched?a<.84:a>=.94)latched=!latched
   const progress=latched?1:a
   const distance=idx===2?Math.round(a*730)+' ms':Number((a*(idx===0?13.5:26)).toFixed(2))+' cm'
   const input=idx===2?t('Motor time','电机运转'):idx===0?t('Lift','上提'):t('Slide right','右移')
   const result=latched?t('Release','松开'):t('Travel ','动作行程 ')+scrub.value+'%'
   const output=$('[data-scrub-result]')
   output.firstElementChild.textContent=input+' '+distance
   output.lastElementChild.textContent=result
   scrub.style.setProperty('--done',scrub.value+'%')
   scrub.setAttribute('aria-valuetext',input+' '+distance+' '+result)
   if(v.readyState>=1&&Number.isFinite(v.duration)){
    const next=Math.min(v.duration-.035,start+(end-start)*progress)
    if(Math.abs(v.currentTime-next)>.01||a===0||a===1)v.currentTime=next
   }
   const work=active.querySelector('[data-workpiece]')
   work.setAttribute('transform',idx===1?'translate('+48*progress+' 0)':'translate(0 '+(-[18,0,12][idx]*progress)+')')
   if(idx===1)active.querySelector('[data-core]').setAttribute('transform','rotate('+progress*180+' 32 48)')
 }
 const scrubDrive=stroke(scrub,seek,[v])
 const playTool=()=>other.hidden?null:idx===2?scrubDrive.run(0,1,730,false,225,!reduce.matches):scrubDrive.run(0,1,idx===1?2520:1860,true,0,!reduce.matches)
 const capture=watching(v,playTool,scrubDrive.stop,true)
 catchSlider(scrub,capture)
 attach(v,scrub,scrubDrive,()=>['up','right','hold'][idx],capture)
 function pick(i,user){
   if(user)capture()
   slates[idx].querySelectorAll('[data-core],[data-workpiece]').forEach(n=>n.removeAttribute('transform'))
   idx=i
   const [label,src,,,n,c]=experiments[i]
   select(slates,i)
   $('[data-action-title]').textContent=n;$('[data-action-copy]').textContent=c
   $('[data-motion-tip]').textContent=labelling[i]
   v.setAttribute('aria-label',label);v.poster=src+(src.includes('demo')?'.webp':'.jpg')
   v.dataset.motion=['up','right','hold'][i]
   if(v.getAttribute('src')!==src+'.mp4')v.src=src+'.mp4'
   scrub.value=reduce.matches?35:0;seek()
   if(!reduce.matches&&user)playTool()
 }
 listen(v,'loadedmetadata',seek);listen(scrub,'input',seek)
 listen($('[data-motion-replay]'),'click',()=>{capture();playTool()})
 const handle=$('[data-lever45]'),other=$('.ed-tool-lab')
 const selectTools=i=>{
   const isLever=i<0
   tech.hidden=!isLever
   other.hidden=isLever
   handle.setAttribute('aria-pressed',String(isLever))
   if(isLever){
      select(slates,-1)
      scrubDrive.stop()
      if(!reduce.matches)runPry()
   }else{
      drive.stop()
      latched=false
      pick(i,true)
   }
 }
 listen(handle,'click',()=>selectTools(-1))
 slates.forEach((btn,i)=>listen(btn,'click',()=>selectTools(i)))
 select(slates,-1)
}
window.ATEgesture={render,lever,mount}
})()
