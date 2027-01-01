(()=>{
const zh=false
const t=(en,cn)=>zh?cn:en
const src=document.currentScript.src
const assets=new URL('../assets/after/',src).href, clips=new URL('demo/media/',src).href
const cost=(k,stage)=>window.ATEmaterials.methods[k][stage].reduce((s,r)=>s+r[2],0)
const dollars=n=>'$'+(n/100).toFixed(2)
const button=(key,i,label)=>`<button type="button" data-${key}="${i}" aria-pressed="false">${label}</button>`
const methods=[
 [t("Crate the installation intact","整体装箱"),t("Braces secure the steel frame inside a full-height crate, leaving the three forms hanging from the original bars. This takes the most space. Once the braces are removed, the installation needs little adjustment.","按装置全高定制木箱，用撑木固定钢架，三个形体仍由原来的横杆承托。整装占用的空间最大，开箱后只需拆除撑木，略作调整即可重展。")],
 [t("Pack the frame separately","分装并保留钢架"),t("Contoured foam trays support the three forms in transit. The steel bars travel in a separate bundle, reducing the height of the crates. Reinstallation requires rebuilding the frame and adjusting the angle of each form to restore the original folds.","三个形体分别置于贴合轮廓的泡沫托盘中，钢架拆成杆件另行捆扎，降低了包装所需的高度。重展时须重新组装钢架，并逐一调整形体搭在横杆上的角度，才能接近原有的褶皱形态。")],
 [t("Recycle the frame","分装并回收钢架"),t("Only the three padded trays go into storage. With the original frame gone, the installation needs a new support. In this reconstruction, cables carry the weight from above, lifting the lower edge of the right-hand form off the floor.","三个形体由定制衬垫承托，钢架回收后只需存放三只托盘。重展时须另设支撑结构。模拟中改用吊索从上方承重，右侧形体原本贴地的部分随之抬起。")],
 [t("Pack in sections","分段保存"),t("Two cuts through the outer layer and wire core divide the forms into five shorter sections. They fit into smaller boxes, but the wire ends have to be rejoined and the surface patched. The repaired joints alter the curves of the lower sections.","在两处切开外层和内部金属丝，将三个形体分成五段，便可用短箱分装。重展前须重新绑接金属丝并修补表面。模拟中，接缝处的弯折角度改变，影响了下部的轮廓。")],
 [t("Keep one form","保留一个形体"),t("Only the central form and its support are packed. This reduces the number of trays but breaks up the original grouping. Showing all three forms again would require remaking the other two from documentation.","仅保留中央形体和支架，所需的托垫和箱体随之减少。重展时只能展出这一件原件。若要恢复三个形体之间的空间关系，另外两件需要参照档案重新制作。")],
 [t("Keep photographs","仅保留影像档案"),t("Installation views and detail photographs preserve a record of the work without the cost of storing the sculpture. A later exhibition can show the photographs. Recreating the physical installation would require fabricating all three forms and the frame again.","全景和细节照片记录装置的布局与表面肌理，免去实物仓储费用。重展时可陈列这些影像。若要重建实体装置，三个形体和钢架均须重新制作。")]
]
function sculpture(){return `<div class="v26-compare" id="reinstall42" translate="no">
 <div class="ate-intro"><h3>${t('Reinstalling the work','保存方式与重展效果')}</h3>
 <p>${t('Available space shapes how a work is packed and how much of it can return to the gallery. I modeled six ways to store this mixed-media installation. Drag the divider to see how each choice affects the structure, the folds and the distance between the forms.','可用的仓储空间会影响作品的包装方式，也会影响重展时能保留多少原有结构。以这件综合媒介装置为例，我模拟了六种保存方案。拖动分界线，可以对照重展前后的支撑结构、褶皱和形体间距。')}</p></div>
 <div class="v26-pair">
 <figure>
 <div class="v26-print">
 <div class="ate-wipe" id="ate-outcome" style="--split:42%">
 <img src="${assets}after-j2-11.webp" alt=""><div class="ate-before"><img src="${assets}origin2.webp" alt="${t('The original installation','原作')}"></div>
 <span class="ate-divider" aria-hidden="true"><b><svg width="34" height="28" viewBox="0 0 34 28"><path d="M11 9L6 14L11 19M23 9L28 14L23 19M17 3V25" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" fill="none"/></svg></b></span>
 <input type="range" min="0" max="100" value="42" aria-label="${t('Reveal the original','显示原作')}"></div>
 <div class="v26-labels"><button data-edge="100">${t('Original','原作')}</button><button data-edge="0">${t('Reinstalled','重展')}</button></div>
 </div>
 <figcaption><span><i>${window.ATEresearch.sculpture.title}</i>
 <small class="work-source">${t('Original sculpture by Jana Yan, 2026','原作雕塑 Jana Yan，2026')}<br>${t('VR reconstruction by Sophia Yang, 2026','VR 重建 Sophia Yang，2026')}</small></span>
 <button data-closeup aria-pressed="false"></button></figcaption>
 </figure>
 <div class="v26-handover">
 <div role="group" aria-label="${t('Packing options','包装选择')}" class="v26-methods">${methods.map(([name],i)=>button('preserve',i,`<img src="${clips}j${i}.webp" loading="lazy" alt=""><span>${name}</span>`)).join('')}</div>
 <div class="v26-out" aria-live="polite"><p data-change></p><div data-tag></div></div>
 </div></div></div>`}
function packing(root,listen,cleanups){
 const box=root.querySelector('.v26-compare'),get=s=>box.querySelector(s),buttons=[...box.querySelectorAll('[data-preserve]')]
 const detail=get('[data-closeup]'),slider=get('input'),left=get('.ate-before img'),right=get('.ate-wipe > img')
 let id=2,close=false
 const position=n=>{slider.value=n;slider.dispatchEvent(new Event('input'))}
 function render(reset){
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===id))
   detail.hidden=id===5;detail.setAttribute('aria-pressed',close)
   detail.textContent=close?t('Show installation','回到全景'):t('Inspect the support','近看支撑处')
   left.src=assets+(close?'fold-origin.webp':'origin2.webp')
   right.src=assets+(close?'fold-j'+id+'.webp':'after-j'+id+'-11.webp')
   right.alt=methods[id][0]
   get('[data-change]').textContent=methods[id][1]
   get('[data-edge="0"]').textContent=id===5?t('Archive','档案'):t('Reinstalled','重展')
   get('[data-tag]').textContent=t('Packing materials only  ','仅计包装材料费  ')+dollars(cost('J'+id,'now'))
   if(reset||slider.value==0||slider.value==100)position(38)
 }
 buttons.forEach((b,i)=>listen(b,'click',()=>{id=i;if(id===5)close=false;render(false)}))
 listen(detail,'click',()=>{close=!close;render(true)})
 box.querySelectorAll('[data-edge]').forEach(b=>listen(b,'click',()=>position(+b.dataset.edge)))
 render(true)
}
// Artwork and interface stills come from the project. The three studies are
// independent examples, not a new branch of the Unity experience.
// Each column uses the same plan IDs, images, and upfront charges as the game.
const grant63=82500
const specimens63=[
 {type:t('Installation','装置'),work:'Care',plans:[
  ['C0',t('Cage intact','保留钢笼')],
  ['C1',t('Nest the dome','倒扣笼顶')],
  ['C2',t('Cut the welds','切开焊点')],
  ['C3',t('Flatten arches','压平弧条')],
  ['C4',t('Straighten bands','拉直全部钢带')],
  ['C5',t('Ceramics only','仅留陶件')]
 ]},
 {type:t('Painting','绘画'),work:'Giverny, Missouri',plans:[
  ['G0',t('Keep stretched','保留内框')],
  ['G1',t('Pack flat','拆框平放')],
  ['G2',t('Roll canvas','卷存画布')]
 ]},
 {type:t('Sculpture','雕塑'),work:window.ATEresearch.sculpture.title,plans:[
  ['J0',t('Crate intact','整体装箱')],
  ['J1',t('Separate frame','钢架分装')],
  ['J2',t('Recycle frame','回收钢架')],
  ['J3',t('Pack in sections','分段保存')],
  ['J4',t('Keep one form','留一个形体')],
  ['J5',t('Photos only','仅留照片')]
 ]}
]
const copy63=[
 [t('Trade-offs under limited resources','有限资源下的取舍'),
 t(`In this round, visitors divide a <strong>starting budget of $${grant63/100}</strong> among <i>${specimens63[0].work}</i>, <i>${specimens63[1].work}</i> and <i>${specimens63[2].work}</i>.`,`本轮游戏的<strong>起始预算为 ${grant63/100} 美元</strong>，由《${specimens63[0].work}》《${specimens63[1].work}》和《${specimens63[2].work}》三件作品共用。`),
 t('They compare the costs of different packing combinations to see what storage conditions they can afford for each work.','观众可以比较不同包装组合的费用，再看余下的经费能为每件作品提供怎样的仓储条件。')],
 [t('Unexpected events and their timing','突发事件与时机'),
 t('To convey the uncertainty artists face, I vary when an exhibition invitation arrives.','我通过改变邀展的时机，让观众体会艺术家面对的不确定性。'),
 t('During planning, visitors can still adjust packing and storage arrangements. Once a work is in storage, they may have to pay for reassembly or decline the invitation.','拟订计划时收到邀请，观众还能调整包装和仓储方案。作品入库后才收到邀请，就可能要在支付额外的重装费和放弃参展之间做选择。')],
 [t('Delayed consequences','延迟显现的后果'),
 t('Visitors can estimate costs as they pack each work. Only when they unpack it do they see how well it held up.','装箱时，观众能预估费用。直到开箱时，他们才知道作品保存得如何。'),
 t('A gap between expectations and results can prompt them to reconsider their original choices.','如果实际的保存效果与预期有落差，观众就有机会重新审视最初的决定。')]
]
const moments63=[
 ['invitation',t('Before packing','打包前'),t('Keep or revise the plan.','调整或保留原计划。'),
 t('The invitation arrives while the works are still in the gallery. The packing plan can still change.','收到邀请时，作品还在展厅。此时仍可修改包装计划。')],
 ['storage',t('After storage begins','入库后'),t('Pay to reinstall or decline.','付费重装或婉拒邀展。'),
 t('An invitation after packing shows the remaining budget and the extra cost of reinstalling a work.','作品入库后收到邀展，界面同时显示剩余预算和重装费用。')]
]
const details63=[
 [new URL('inspection/Lens10-0-0After.jpg',src).href,t('Rust at a weld','焊缝锈蚀')],
 [clips+'detail-g2-00.webp',t('Stains on canvas','画布色斑')],
 [clips+'detail-j2-00.webp',t('Dust in the folds','褶皱积尘')]
]
const img63=(url,alt='',cls='')=>`<img draggable="false" loading="lazy" class="${cls}" src="${url}" alt="${alt}">`
const shot63=id=>assets+'visit/'+id+'.jpg'
function resources63(){
 return `<figure class="allocation63">
  <div class="objects63">${specimens63.map(({plans},i)=>`
    <button type="button" data-piece63="${i}" class="packing85" aria-describedby="hint63" aria-controls="funds63">
     <span class="samples63" aria-hidden="true">
      ${plans.map(([key],s)=>`<img alt="" loading="lazy" draggable="false" src="${clips+key.toLowerCase()}.webp" data-current="${s===0}">`).join('')}
     </span>
     <span class="choice85">
      <span class="labels85">
       <span class="method85"></span>
       ${plans.map(([,title])=>`<span aria-hidden="true" class="size85">${title}</span>`).join('')}
      </span>
      <span class="price85"></span>
     </span>
    </button>`).join('')}
  </div>
  <figcaption class="foot85">
   <span id="hint63">${t('Click a work to change its packing.','点选作品，切换包装方式。')}</span>
   <span id="funds63" role="status" aria-live="off" aria-atomic="true">
    <span class="paid85">${t('Packing','包装费')} <strong data-paid63></strong></span>
    <span class="balance85"><span data-balance-label63></span> <strong data-balance63></strong></span>
   </span>
  </figcaption>
 </figure>`
}
function timing63(){
 return `<figure class="invites63">
  <div class="moments63">${moments63.map(([id,when,choice,alt],i)=>`<button type="button" data-invite63="${i}" aria-haspopup="dialog" aria-label="${t('Enlarge invitation','放大邀展画面')} — ${when}">
    <span class="stamp63">${when}</span>
    <span class="shot63">${img63(shot63(id),alt)}</span>
    <span class="action63">${choice}</span>
  </button>`).join('')}</div>
  <figcaption>${t('Select an invitation to enlarge it. The timing shown is from one playthrough.','点选邀请可放大查看。画面中的时间来自其中一次体验。')}</figcaption>
  <dialog class="reader63" aria-labelledby="message63">
   <div class="readbar63"><strong id="message63"></strong><button type="button" data-zoom63 aria-pressed="false">${t('Zoom in','放大')}</button><button type="button" data-close63>${t('Close','关闭')}</button></div>
   <div class="scroll63"><img class="letter63" alt=""></div>
   <div class="readbar63"><span></span><button type="button" data-next63></button></div>
  </dialog>
 </figure>`
}
function effects63(){
 return `<figure class="delay63" data-when="1">
   <div class="dates63" role="group" aria-label="${t('Compare the moment of storage with the later inspection','对比入库与检查时的状态')}">
    <button type="button" data-date63="0" aria-controls="film63">${t('Basement storage','地下室存放')}</button>
    <span class="duration63" aria-hidden="true"></span>
    <button type="button" data-date63="1" aria-controls="film63">${t('At unpacking','开箱检查')}</button>
   </div>
   <button type="button" id="film63" aria-describedby="reading63">
    <span class="macros63">${details63.map(([url,label])=>`<span>${img63(url,label)}</span>`).join('')}</span>
    ${img63(assets+'research/room0.jpg',t('Basement storage with exposed pipes and crates beside a rack.','地下室的管线、货架和木箱。'),'room63')}
   </button>
   <figcaption id="reading63" aria-live="polite" aria-atomic="true">
     <span>${t('Using a basement saves the artist the cost of renting a storage unit.','选择地下室可以省下租用仓库的费用。')}</span>
     <span>${t('Unpacking reveals rust at a weld, stains on canvas and dust in the folds.','开箱时，焊缝出现锈迹，画布留有色斑，褶皱处积了灰。')}</span>
   </figcaption>
 </figure>`
}
function workflow(){
 const studies=[resources63,timing63,effects63]
 return `<div class="mechanics63" translate="no">
  <p class="intro63">${t('Visitors explore the gallery at their own pace. When the show closes, they must allocate funds and decide how to preserve each work without knowing which pieces will be shown again. An unexpected invitation can disrupt their packing and storage plans.','观众先在展厅里自由参观。撤展时，他们还不清楚哪些作品会再次展出，就得分配经费，决定如何保存每件作品。临时收到的邀展还可能打乱原定的拆装和仓储计划。')}</p>
  ${window.ATEJourney75.render()}
  ${copy63.map(([title,what,why],i)=>`<section class="study63" id="study63-${i}" aria-labelledby="rule63-${i}">
   <div class="text63"><h3 id="rule63-${i}">${title}</h3><p>${what}</p><p>${why}</p></div>
   ${studies[i]()}
  </section>`).join('')}
 </div>`
}

// Change just one work so the resulting difference in the shared budget is clear.
function bindPacking(figure,listen,cleanups){
 const pieces=Array.from(figure.querySelectorAll('[data-piece63]'))
 const funds=figure.querySelector('#funds63')
 const selection=pieces.map(()=>0)
 const prices=specimens63.map(({plans})=>plans.map(([key])=>cost(key,'now')))
 function show(i,id){
   const {work,plans}=specimens63[i]
   const piece=pieces[i]
   selection[i]=(id+plans.length)%plans.length
   const n=selection[i],name=plans[n][1],price=dollars(prices[i][n])
   piece.querySelectorAll('img').forEach((img,j)=>{img.dataset.current=String(j===n)})
   piece.querySelector('.method85').textContent=name
   piece.querySelector('.price85').textContent=price
   piece.setAttribute('aria-label',[work,name,price,t('Change packing','更换包装')].join(', '))
   const paid=selection.reduce((total,index,k)=>total+prices[k][index],0)
   const balance=grant63-paid
   funds.dataset.over=String(balance<0)
   funds.querySelector('[data-paid63]').textContent=dollars(paid)
   funds.querySelector('[data-balance-label63]').textContent=balance<0?t('Over by','超支'):t('Left','剩余')
   funds.querySelector('[data-balance63]').textContent=dollars(Math.abs(balance))
 }
 // One short example: keep the sculpture intact while changing the other two works.
 const steps=[[1,2],[0,1]]
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let timer=0,step=0,visible=false,hovering=false,focused=false
 const pause=()=>clearTimeout(timer)
 function schedule(){
   pause()
   if(!visible||hovering||focused||document.hidden||reduce.matches||step>=steps.length)return
   timer=setTimeout(()=>{
     show(...steps[step++])
     schedule()
   },step===0?2100:2900)
 }
 const observer=new IntersectionObserver(([entry])=>{
   visible=entry.intersectionRatio>=.6
   schedule()
 },{threshold:.6})
 observer.observe(figure)
 function manual(i,n){
   pause()
   step=steps.length
   observer.disconnect()
   funds.setAttribute('aria-live','polite')
   show(i,n)
 }
 pieces.forEach((piece,i)=>{
   show(i,0)
   listen(piece,'click',()=>manual(i,selection[i]+1))
   listen(piece,'keydown',e=>{
     const next={ArrowUp:selection[i]-1,ArrowDown:selection[i]+1,Home:0,End:prices[i].length-1}
     if(!Object.hasOwn(next,e.key))return
     e.preventDefault()
     manual(i,next[e.key])
   })
 })
 listen(figure,'pointerenter',e=>{if(e.pointerType!=='touch'){hovering=true;pause()}})
 listen(figure,'pointerleave',()=>{hovering=false;schedule()})
 listen(figure,'focusin',()=>{focused=true;pause()})
 listen(figure,'focusout',()=>{focused=false;schedule()})
 listen(document,'visibilitychange',schedule)
 listen(reduce,'change',schedule)
 cleanups.push(()=>{pause();observer.disconnect()})
}

function visit(root,listen,cleanups){
 const el=root.querySelector('.mechanics63')
 if(!el)return
 window.ATEJourney75.mount(el,listen,cleanups)
 const get=q=>el.querySelector(q),all=q=>Array.from(el.querySelectorAll(q))
 bindPacking(get('.allocation63'),listen,cleanups)
 const dialog=get('.reader63'),large=get('.letter63'),next=get('[data-next63]'),close=get('[data-close63]')
 let letter=0
 const zoom=get('[data-zoom63]'),viewport=get('.scroll63')
 function magnify(on){
    zoom.setAttribute('aria-pressed',String(on))
    zoom.textContent=on?t('Fit','还原'):t('Zoom in','放大')
    viewport.dataset.zoom=String(on)
    viewport.tabIndex=on?0:-1
    viewport.scrollLeft=on?(viewport.scrollWidth-viewport.clientWidth)/2:0
    viewport.scrollTop=on?(viewport.scrollHeight-viewport.clientHeight)/2:0
 }
 listen(zoom,'click',()=>magnify(viewport.dataset.zoom!=='true'))
 function read(i){
    magnify(false)
    letter=i
    const [id,title,decision,alt]=moments63[i]
    large.src=shot63(id);large.alt=alt
    get('#message63').textContent=title
    get('.reader63 .readbar63 span').textContent=decision
    next.textContent=moments63[1-i][1]
    if(!dialog.open)dialog.showModal()
 }
 all('[data-invite63]').forEach((b,i)=>listen(b,'click',()=>read(i)))
 listen(close,'click',()=>dialog.close())
 listen(next,'click',()=>read(1-letter))
 listen(dialog,'click',e=>{
   if(e.target!==dialog)return
   const r=dialog.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
 })
 listen(dialog,'keydown',e=>{
   if(viewport.dataset.zoom==='true'&&e.target===viewport)return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();read(e.key==='ArrowLeft'?0:1)}
 })
 cleanups.push(()=>{if(dialog.open)dialog.close()})
 const date=get('.delay63'),frame=get('#film63'),captions=all('#reading63>span'),dates=all('[data-date63]')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let timer,acted=false
 function setDate(i){
    date.dataset.when=String(i)
    dates.forEach((b,n)=>{
     b.setAttribute('aria-pressed',String(i===n))
     captions[n].setAttribute('aria-hidden',String(i!==n))
    })
    frame.setAttribute('aria-label',i?t('Return to the moment of storage','回到入库时'):t('Inspect the works at unpacking','开箱查看作品状况'))
    get('.room63').setAttribute('aria-hidden',String(!!i))
    get('.macros63').setAttribute('aria-hidden',String(!i))
 }
 const select=i=>{acted=true;clearTimeout(timer);setDate(i)}
 listen(frame,'click',()=>select(1-Number(date.dataset.when)))
 dates.forEach((b,i)=>listen(b,'click',()=>select(i)))
 // The storage photograph starts fully clipped when motion is reduced.
 if(motion.matches)get('.room63').loading='eager'
 setDate(motion.matches?1:0)
 if(motion.matches)return
 const io=new IntersectionObserver(items=>{
   items.forEach(({target,isIntersecting,intersectionRatio})=>{
    if(!isIntersecting||intersectionRatio<.5)return
    io.unobserve(target)
    if(motion.matches){get('.room63').loading='eager';if(!acted)setDate(1);return}
    if(target===date&&!acted){
     // Wait until every enlargement has decoded before revealing the inspection.
     const captures=all('#film63 img')
     const pause=new Promise(resolve=>{timer=setTimeout(resolve,1600)})
     Promise.all([pause,...captures.map(image=>image.decode().catch(()=>{}))]).then(()=>{
       if(!acted&&date.isConnected)setDate(1)
     })
    }else if(target!==date)target.dataset.arrived=''
   })
 },{threshold:.5})
 ;[get('.moments63'),date].forEach(x=>io.observe(x))
 cleanups.push(()=>{acted=true;io.disconnect();clearTimeout(timer)})
}


window.ATEvisit256={sculpture,workflow,mount(root,listen,cleanups){packing(root,listen,cleanups);visit(root,listen,cleanups)}}
})()
