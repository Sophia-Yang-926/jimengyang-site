(()=>{
'use strict'
const zh=false
const t=(en,cn)=>zh?cn:en
const grouped=[
 [t('Painting','绘画'),[0,8]],
 [t('Mixed media','综合材料'),[5]],
 [t('Sculpture','雕塑'),[2]],
 [t('Ceramics','陶瓷'),[9,1]],
 [t('Installation','装置'),[3,6,7,4]]
]
const {originals}=window.ATEresearch
const selectionMedia={
 0:t("Oil on primed canvas, wooden stretcher","油彩、涂有底料的画布、木质内框"),
 1:t("Mixed-media installation with glazed ceramic, steel, and chain","综合材料装置，釉面陶瓷、钢材、链条"),
 2:t("Mixed-media sculpture in silicone, plaster, foam, fabric, wire, and steel","综合材料雕塑，硅胶、石膏、泡沫、织物、金属丝、钢架"),
 3:t("Translucent cut paper and curved wooden rods","半透明剪纸、弧形木杆"),
 4:t("Welded steel rings, wire spokes, and projected video","焊接钢环、金属辐条、影像投影"),
 5:t("Works on paper mounted on wood, hot wax transfers on wood, wooden frames","裱于木板的纸本作品、木板热蜡转印、木框"),
 6:t("Acrylic lettering on translucent film, flexible wooden spars, cotton thread","半透明薄膜上的丙烯手写字、弹性木质骨架、棉线"),
 7:t("White acrylic on clear plastic film, wooden spars, thread, and ribbon","透明塑料薄膜、白色丙烯、木条、线、尾带"),
 8:t("Oil on canvas, wooden stretcher","布面油画、木质内框"),
 9:t("Pierced, glazed ceramic","镂空釉面陶瓷")
}
const workOrder=grouped.flatMap(([,ids])=>ids)
function selected(i){
 const {artNames,records}=window.ATEgallery256
 const image=window.ATEplates28[i] || (i===2?'/assets/after/jana.jpg':'/assets/after/research/map'+i+'.jpg')
 const descriptions=[
 t("A wooden stretcher holds the primed canvas taut. This wide painting needs a long crate to travel intact. Taking it off the stretcher lets me reuse the stretcher and store the canvas flat. Rolling reduces the packed volume, but a stiff ground or paint layer can crack as it bends.","木质内框把涂过底料的画布绷紧。这幅画横向跨度大，连框运输需要长箱。拆下画布后可以平放，内框也能留给下一幅画。卷存能缩小包装体积，但底料层或颜料层如果已经变硬，弯曲时就可能开裂。"),
 t("I pack the three ceramic pieces in separate padded boxes to keep them from striking the steel cage in transit. How far I dismantle the cage depends on storage conditions. Each option changes the space required and the work needed to reshape and reassemble the steel before the next exhibition.","为避免运输过程中陶件与钢笼相互碰撞，我将三件陶作分别装入带有缓冲内衬的箱子。钢笼则可以根据储存条件进行不同程度的拆解。不同方案所需的储存空间，以及重展前重新加工和搭建钢笼的工作量也随之变化。"),
 t("The three flexible forms sag under their own weight. In storage, <strong>several contoured foam pads distribute the weight of each form.</strong> Storing the steel frame in sections saves space and preserves the original supports. Cutting it up for recycling frees more room but restoring the original installation then requires a new frame at extra cost.","三个柔性形体在自重下容易下垂变形，存放时<strong>需要多块贴合曲线的泡沫托垫分散承重。</strong>分段收纳钢架，既能节省空间，又能保留原有的支撑结构。切开钢架、回收钢材能腾出更多空间，但若要按原样重展，则需额外支付重建钢架的费用。"),
 t("The cut paper creases easily where it meets the curved rods. Two cases give each of the seven rods its own support, keeping the paper clear of the next layer. One shallow case costs less and takes up less space, but the paper can fold where the layers press together.","剪纸与弧形木杆相接的位置容易折皱。用两个箱子分装，七根木杆可以各有托位，纸片之间也留有空隙。改用一个浅箱更省钱、更省空间，纸片却可能相互挤压，留下折痕。"),
 t("The diameter of the steel rings determines the crate size for shipping them intact. <strong>Cutting the rings into stackable arcs allows for a smaller crate, but realigning and welding them before the next exhibition leaves visible seams.</strong>","钢环较大的直径决定了整体运输所需的箱体尺寸。<strong>把钢环切成弧段叠放能缩小箱体，但重展前要重新对齐、焊接，留下明显的复原痕迹。</strong>"),
 t("The wooden frames add depth, and stacking the panels directly can mark the paper and wax. Spacers along the edges keep each surface clear. In the simulation, one tray holds ten framed panels. Removing and discarding the wooden rails makes room for all twenty, but the frames have to be rebuilt for the next show.","木框增加了每块画板的厚度，直接叠放又容易在纸面和蜡面留下压痕。沿板边加垫条，可以让每幅画的表面都留有空隙。在模拟中，一个托盘只能装十块带框画板。拆下并舍弃木框条，就能装下全部二十块，代价是重展前得重新制框。"),
 t("Four tiers of translucent film spread out from a central spar. Packing the kite fully open keeps the lines of text apart but requires a wide case. Gathering each tier separately saves space. Binding all four tightly together can curl the tips and make the words overlap.","四层半透明薄膜沿中杆向外展开。整只风筝展开装箱，能保持诗行之间的间距，却需要很宽的箱子。逐层收拢可以缩小箱宽。把四层一起扎紧，膜片末端容易卷曲，展开后字行可能相互遮挡。"),
 t("A single sheet of painted film spans both wings. A wide, shallow tray supports the curved spars and leaves room for the two tails. Folding the wings would fit the kite into a narrower box but could leave a permanent crease across the painted surface.","两侧蝶翼由一整张绘有图案的薄膜连成。宽而浅的托盘能托住弯曲的木条，也能给两条尾带留出空间。将蝶翼对折可以装进更窄的箱子，却可能在画面上留下难以消除的折痕。"),
 t("This smaller painting can travel on its stretcher in a compact box, keeping the canvas taut and ready to hang. If the paint and ground are dry and flexible enough on both works, the two unstretched canvases can share a wide, padded roll with a protective layer between them.","这幅小画连框就能装进小箱，画布保持绷紧，到场便可挂展。若两幅画的底料层和颜料层都充分干燥且仍有韧性，也可以拆下画布，在两幅之间加一层隔离材料，共用一根带衬垫的大直径卷筒。"),
 t("Fired clay is brittle. The thin sections between the openings in this stool can crack under pressure. A close wrap keeps the package small but can press on those sections. Fitted foam rings at the solid rim and foot take up more room and keep the packing clear of the pierced sides.","陶瓷质脆，这件瓷凳镂空之间的薄壁受压容易开裂。紧贴器身包裹能缩小包装体积，却可能压到薄壁。用定制的环形泡沫托住坚实的上缘和底足，虽然更占空间，却能避免镂空的侧壁直接受压。")]
 const medium=selectionMedia[i] || records[i][1]
 const {artist,date,url}=originals[i]
 const byline=url?`<a href="${url}" target="_blank" rel="noopener noreferrer">${artist}</a>`:artist
 const artwork=`<img loading="lazy" decoding="async" src="${image}" alt="${artNames[i]}" data-plate28="${i}">`
 const view=i===1 && window.ATEplates28.ceramic
  ? `<div class="care-views35">${artwork}<img loading="lazy" decoding="async" src="${window.ATEplates28.ceramic}" alt="${t('Glazed ceramic detail from Care','《Care》釉陶局部')}"></div>`
  : artwork
 return `<div class="work43" data-work43="${i}"${i?' aria-hidden="true" inert':''}>
 <figure><div class="print43">${view}</div><figcaption><em>${artNames[i]}</em><span class="credit76">${t('Original work by','原作作者')} <b translate="no">${byline}</b>, ${date}</span><span>${medium}</span></figcaption></figure>
 <p>${descriptions[i]}</p></div>`
}
function selection(){
 const {artNames}=window.ATEgallery256
 function entry(i,group,k){
  const {artist}=originals[i]
  const byline=artist==='Sophia Yang'?'':`<small class="byline82" translate="no">${t('by ','原作作者 ')}${artist}</small>`
  return `<button aria-pressed="${i===0}" type="button" aria-label="${artNames[i]}, ${artist}, ${group}" data-art27="${i}" data-group28="${k}">${artNames[i]}${byline}</button>`
 }
 return `<div class="lab-block specimens27">
 <h3>${t('Selecting the works','作品选择')}</h3>
 <div class="intro27"><p>${t("In 2026, I reconstructed eight of my works and two by Jana Yan in VR to compare <strong>how form, materials and structure affect packing and storage</strong>.","2026 年，我在 VR 中重建了自己的八件作品和 Jana Yan 的两件作品，比较<strong>不同形态、材料和结构对包装与保存方式的影响</strong>。")}</p></div>
 <div class="atlas27"><div class="catalogue27" role="group" aria-label="${t('Explore works by category','按类别查看作品')}">${grouped.map(([group,ids],k)=>`<div><strong>${group}</strong><div>${ids.map(i=>entry(i,group,k)).join('')}</div></div>`).join('')}</div>
 <div class="plate27">
  <div class="works43" aria-live="off">${workOrder.map(selected).join('')}</div>
 </div></div>
 </div>`
}
// Each study has a permanent place in the strip. The selected study owns
// the full-width workspace below, including its own screen reader label.
function strip(label,entries){
 return `<div class="strip66" role="tablist" aria-label="${label}">${entries.map(([id,title,sample],i)=>
  `<button type="button" role="tab" id="tab-${id}" aria-controls="${id}" aria-selected="${i===0}" tabindex="${i?-1:0}">${sample||''}<span>${title}</span></button>`).join('')}</div>`
}
function mountStudy(group,listen){
 const strip=group.querySelector('.strip66')
 const tabs=[...strip.querySelectorAll('[role="tab"]')]
 const panels=tabs.map(btn=>group.querySelector('#'+btn.getAttribute('aria-controls')))
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 function show(index,focus=false){
  tabs.forEach((tab,i)=>{
   const active=i===index
   tab.tabIndex=active?0:-1
   tab.setAttribute('aria-selected',String(active))
   const panel=panels[i]
   panel.hidden=!active
   if(active&&!reduce.matches)panel.animate([{opacity:.56},{opacity:1}],{duration:240})
  })
  if(focus)tabs[index].focus({preventScroll:true})
 }
 tabs.forEach((tab,i)=>{
  const panel=panels[i]
  panel.setAttribute('role','tabpanel')
  panel.setAttribute('aria-labelledby',tab.id)
  panel.tabIndex=0
  panel.hidden=i!==0
  listen(tab,'click',()=>show(i))
  listen(tab,'keydown',e=>{
   const last=tabs.length-1
   const index={ArrowLeft:i===0?last:i-1,ArrowRight:i===last?0:i+1,Home:0,End:last}[e.key]
   if(index!==undefined){e.preventDefault();show(index,true)}
  })
 })
 if(group.id==='surface40'){
  const fromRoute=()=>{
   const target=({stains:'stains41',folds:'folds41',seam:'seam41',chip:'panels43',panels:'panels43',condition:'ate-condition'})[location.hash.split('/').pop()]
   const index=panels.findIndex(panel=>panel.id===target)
   if(index>=0)show(index)
  }
  fromRoute()
  listen(window,'hashchange',fromRoute)
 }
}
function render(){return `<div class="m256 m27" translate="no">${selection()}${window.ATEStudy36.render()}${window.ATEMotion28.render()}</div>`}
function mount(root,listen,cleanups){
 for(const group of root.querySelectorAll('#scan36,#motion36,#surface40'))mountStudy(group,listen)
 window.ATEMotion28.mount(root,listen,cleanups)
 const atlas=root.querySelector('.atlas27'),plate=atlas.querySelector('.plate27')
 const buttons=[...atlas.querySelectorAll('[data-art27]')],panels=[...plate.querySelectorAll('.work43')]
 const works=plate.querySelector('.works43'),reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let current=0,timer,seen=false,hovered=false,focused=false,reading=false
 function schedule(){
   clearTimeout(timer)
   if(!seen||reduced.matches||reading||hovered||focused||document.hidden)return
   timer=setTimeout(()=>{select(current+1);schedule()},3000)
 }
 function select(index){
   const next=(index+panels.length)%panels.length
   if(next===current)return
   buttons[current].setAttribute('aria-pressed','false')
   panels[current].setAttribute('aria-hidden','true')
   panels[current].inert=true
   current=next
   buttons[current].setAttribute('aria-pressed','true')
   panels[current].removeAttribute('aria-hidden')
   panels[current].inert=false
   if(!reduced.matches)panels[current].animate([{opacity:.45},{opacity:1}],{duration:310})
 }
 function manual(index){
   reading=true
   clearTimeout(timer)
   works.setAttribute('aria-live','polite')
   select(index)
 }
 buttons.forEach((btn,i)=>listen(btn,'click',()=>{
   manual(i)
   if(matchMedia('(max-width:700px)').matches && plate.getBoundingClientRect().top<96){
     plate.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
   }
 }))
 listen(works,'click',()=>manual(current))
 listen(atlas,'pointerenter',e=>{if(e.pointerType!=='touch'){hovered=true;schedule()}})
 listen(atlas,'pointerleave',()=>{hovered=false;schedule()})
 listen(atlas,'focusin',()=>{focused=true;schedule()})
 listen(atlas,'focusout',e=>{focused=atlas.contains(e.relatedTarget);schedule()})
 listen(reduced,'change',schedule)
 listen(document,'visibilitychange',schedule)
 const visibility=new IntersectionObserver(([entry])=>{
   seen=entry.isIntersecting
   if(!seen){reading=false;works.setAttribute('aria-live','off')}
   schedule()
 })
 visibility.observe(plate)
 schedule()
 cleanups.push(()=>{seen=false;clearTimeout(timer);visibility.disconnect()})
 window.ATEStudy36.mount(root,listen,cleanups)
}
window.ATEmaking256={render,mount,strip}
})()
