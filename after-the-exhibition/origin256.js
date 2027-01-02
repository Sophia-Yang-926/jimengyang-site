;(()=>{
const zh=false
const t=(en,cn)=>zh?cn:en
const asset=new URL('../assets/after/',document.currentScript.src).href
const ref=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`
const edge='M152 672 C145 647 140 611 139 576 Q137 535 147 493 C151 447 163 417 182 407 Q207 394 225 379 Q238 371 252 374 L265 376 C245 357 240 335 247 301 Q240 273 256 247 L270 237 Q282 210 292 174 L306 149 C317 123 344 109 368 108 L386 108 Q404 109 420 115 C449 120 470 132 490 143 Q506 154 516 165 C538 189 538 208 528 236 L522 237 L525 244 Q533 249 529 257 Q526 265 525 272 L531 278 Q532 283 520 286 L515 298 Q513 305 507 307 L508 312 Q506 319 501 323 Q495 332 496 345 Q498 352 492 357 L499 356 Q503 376 506 392 L512 410 Q536 418 549 432 Q559 440 567 473 L585 512 C591 535 587 564 604 584 Q615 607 618 619 L623 615 L629 634 L634 658 Q640 666 647 662 L649 640 Q656 631 664 647 L672 670 L664 673 Z'
const tones=[
 ['#183649','#214956','#3e676c','#547879','#2e5059','#4c626e','#1c3b50','#977566'],
 ['#bc694a','#cf8d58','#dfab74','#a74c32','#d3a992','#d28062','#b87c77','#edc693'],
 ['#426e76','#77a3a6','#beb489','#a45644','#ddaa6b','#617577','#6c988e','#e6cc9c','#a67964','#cb7a50','#3e6170','#8f9e89']
]
const mosaic=(()=>{
 let seed=354,tiles=''
 const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 for(let j=0;j<31;j++)for(let i=0;i<29;i++){
  const x=129+i*19,y=103+j*19
  const cheek=x>446+Math.abs(y-264)*.48&&y>173&&y<352
  const hair=(y<369||x>279+(y-385)*.38&&x<516&&y<532-(x-320)*.25)&&x<534
  const pal=tones[cheek?1:hair?0:2]
  const k=Math.floor(random()*pal.length)
  tiles+=`<rect x="${x}" y="${y}" width="18.9" height="18.9" fill="${pal[k]}"/>`
 }
 return `<svg viewBox="132 102 548 573" aria-hidden="true" focusable="false"><defs><clipPath id="st-sitter"><path d="${edge}"/></clipPath></defs>
 <g clip-path="url(#st-sitter)"><rect x="130" y="100" width="560" height="580" fill="#a49984"/>${tiles}</g>
 <g fill="none" stroke="#152e39" stroke-linecap="round" stroke-linejoin="round" stroke-width="5.4"><path d="M383 234Q392 223 405 231L453 232 M451 228Q474 216 506 225Q514 236 507 257Q501 272 481 269Q463 267 456 249Z M510 233Q517 229 522 233 M522 230Q533 225 538 231Q539 251 532 259L527 260Z"/><path d="M464 231L479 227" stroke="#ece1ca" stroke-width="2"/></g></svg>`
})()

const section=(i,id,title,body)=>`<section class="nm-chapter ate-section o256" id="${id}" translate="no" aria-labelledby="ate-title-${i}"><h2 id="ate-title-${i}"><span>0${i+1}</span>${title}</h2>${body}</section>`

const intro=`<div class="o256-origin">
 <h3>${t('Keeping the work intact','撤展后的保存困境')}</h3><div>
 <p>${t('At the end of each semester and after every student show, my friends and I had to move and store our own work. With little space or money, we had to throw some pieces away. Others were damaged despite our efforts to protect them.','每到学期结束或学生展闭幕时，我和朋友们都要自己搬运、存放作品。空间和经费有限，我们不得不丢掉一些作品。有些作品即使尽力保管，最后还是受了损。')}</p>
 <p>${t('Over time, we began planning new work around what we could move and store. That left us less freedom to experiment.','久而久之，我们在构思新作时就得先考虑做完后怎么运、放在哪儿。这些顾虑限制了我们尝试新想法的自由。')}</p>
 <p>${t('I created <i>After the Exhibition</i> to put visitors in our position. Working within a limited budget and storage space, they decide how to dismantle, pack, and preserve each artwork, then confront the consequences of their choices when the exhibition is reinstalled.','这些经历促使我创作了《展览结束之后》。在 VR 中，观众代入艺术家的身份，在有限的预算和空间下决定如何拆卸、包装与保存作品，并在重展时亲眼看到这些选择带来的后果。')}</p></div>
 </div>
 <div class="ed-fieldroll">
  <figure><img loading="lazy" src="${asset}research/field3.jpg" alt="${t('Paper elements gathered around slender wooden rods','装置中的薄纸和细木杆收在一起')}"><figcaption>${t('To save space, I packed the paper and its supports together.','为节省空间，纸质构件与支杆一同收纳。')}</figcaption></figure>
  <figure><img loading="lazy" src="${window.ATEfield256.roll}" alt="${t('The open end of a roll of canvas','从端部看卷起的画布')}"><figcaption>${t('With little room to lay the canvas flat, I rolled it for storage.','平放空间不足，画布改为卷存。')}</figcaption></figure>
  <figure aria-describedby="jana-field-credit"><img loading="lazy" src="${window.ATEfield27[0]}" alt="${t('One of Jana Yan’s sculptural forms on a folding table in a basement','地下室的折叠桌上平放着 Jana Yan 的雕塑构件')}"><figcaption>${t('With the steel frame removed, one of the three forms lay flat on a basement table.','拆去钢架后，三个形体中的一个平放在地下室的折叠桌上。')}</figcaption></figure>
  <figure aria-describedby="jana-field-credit"><img loading="lazy" src="${window.ATEfield27[4]}" alt="${t('Part of the sculpture projects beyond a metal shelf','雕塑的一部分垂在金属搁架外侧')}"><figcaption>${t('The sculpture was longer than the shelf, leaving one end unsupported.','搁架放不下整件雕塑，一端只能悬在架外。')}</figcaption></figure>
  <small class="work-source" id="jana-field-credit"><i>${window.ATEresearch.sculpture.title}</i> (2026). ${t('Sculpture and photographs by Jana Yan.','雕塑与摄影均为 Jana Yan。')}</small>
 </div>`
const interviews=[
 ['Jana Yan',t('Reusing materials','材料的回收与再利用'),t('When you take a piece apart, you have to make sure you can put it back together.','拆的时候，得确保以后还能把作品复原。'),
 t('Jana uses parts from earlier works in new ones to save space and money. If she shows an earlier work again, she may have to replace those parts.','Jana 把旧作的部件用在新作上，省下空间和材料费，重展时却可能要补回这些部件。'),
 t('Visitors can reclaim parts as they pack. They see the savings immediately, but the cost of replacing those parts only becomes clear at reinstallation.','观众打包时可以回收部件，当场看到节省的费用，等到重展时才知道补做要花多少钱。')],
 [t('Anonymous artist','匿名受访者'),t('The pressure to choose','取舍带来的心理压力'),t('When I make something I think is better than an older piece, I have to throw the old one away.','只要做出一件我认为比原来更好的作品，我就得把原来那件扔掉。'),
 t('To make room for a new sculpture at home, she has to give up an older one. She weighs that loss before she even begins a new piece.','家里每添一件新雕塑，就得舍弃一件旧作。还没动手，她就得权衡新想法是否值得一试。'),
 t('I gave visitors one budget for several works. Keeping one more piece can mean rethinking how to store the others.','我让几件作品共用一笔预算。想多保留一件，观众就得重新考虑其他作品怎么存放。')]
]
function portrait(i,name){
 return `<figure class="ed-portrait">
  <span class="${i?'st-mosaic':'st-jana'}" aria-hidden="true">${i?mosaic:''}</span>
  <figcaption><strong>${name}</strong>${t('Sculpture and installation artist','雕塑与装置艺术家')}</figcaption>
 </figure>`
}
const line89=i=>`<svg class="sheet89" viewBox="0 0 360 190" preserveAspectRatio="none" aria-hidden="true" focusable="false">
 <path d="${i?'M71 158Q45 171 1 171Q24 159 34 134C-37 48 47 4 171 4C288 4 358 24 355 87S277 176 181 175Q105 174 71 158Z':'M71 156Q38 174 1 171Q30 155 34 135C-32 54 39 8 174 5C305 0 361 40 356 92S284 175 195 175Q113 173 71 156Z'}" vector-effect="non-scaling-stroke"/>
 <path d="${i?'M41 32Q92 -9 232 8':'M86 16Q165 -5 251 8'}" vector-effect="non-scaling-stroke" fill="none"/>
</svg>`
const prose89=copy=>copy.replace('重展时却','<span class="pause89"></span>重展时却').replace('等到重展','<span class="pause89"></span>等到重展').replace('还没动手','<span class="pause89"></span>还没动手').replace('想多保留','<span class="pause89"></span>想多保留')
const voices=`<div class="lab-block ed-interviews" id="ate-interviews">
 <h3>${t('Artist interviews','艺术家访谈')}</h3>
 <p class="ed-sample">${t('I interviewed six art students, including emerging artists, about what they do with their work after a show. These two accounts reflect recurring concerns about reusing materials and making room for new work.','我访谈了六位艺术专业的学生，其中也有新兴艺术家。以下两位受访者的经历反映了大家共同关心的两个问题。')}</p>
 <div class="group89"><div class="pair89 paper89">
 ${interviews.map(([name,theme,speech,thought,consequence],i)=>`<article aria-labelledby="topic89-${i}">
   <div class="scene89">
    ${portrait(i,name)}
    <blockquote class="speech89">${line89(i)}<span class="words89">${speech.replace('以后','<span class="linebreak89"></span>以后').replace('比原来','<span class="linebreak89"></span>比原来').replace('我就得','<span class="linebreak89"></span>我就得')}</span></blockquote>
   </div>
   <div class="text89"><h4 id="topic89-${i}">${theme}</h4>
    <p>${prose89(thought)}</p>
    <div class="answer89"><span>${t('Design response','设计回应')}</span><p>${prose89(consequence)}</p></div>
   </div>
  </article>`).join('')}</div></div></div>`
const museum='https://queensmuseum.org/exhibition/mierle-laderman-ukeles-maintenance-art/'
const readings=[
 {name:'Andrea Fraser', work:'L’1% C’est Moi', year:'2011', url:'https://whitneymedia.org/assets/generic_file/805/_22L_1__C_est_Moi_22.pdf#page=3',file:'fraser-portrait',credit:'Hammer Museum, UCLA',source:'https://hammer.ucla.edu/programs-events/2018/06/andrea-fraser-ucla-department-of-art-lecture',
  title:t('Capital and access','资本与资源分配'),copy:t('Fraser examines the relationship between widening income inequality and rising art prices. Her research led me to ask how capital circulates in the art market and how much of it helps artists sustain their practice.','Fraser 探讨了收入差距扩大与艺术品价格上涨之间的关系。她的研究促使我关注资本在艺术市场中的流动，以及其中有多少资源能够真正用于支持艺术家持续开展创作。'),
  move:t('A shared budget','共用一笔预算'),rule:t('Visitors divide a limited budget among several works without counting on sales.','让多件作品共用一笔有限的预算，同时不预设作品能够带来销售收入。')},
 {name:'Mierle Laderman Ukeles',work:'Touch Sanitation Performance',year:'1979–1980',url:museum,file:'ukeles',credit:'Robin Holland, Ronald Feldman Fine Arts',source:museum,
  title:t('The labor of maintenance','维护劳动'),copy:t('Ukeles drew public attention to the often overlooked work that sustains daily life. Her art led me to examine artists’ unpaid labor in fabrication, transport, storage and installation.','Ukeles 通过艺术实践，使维持社会日常运转却经常被忽视的劳动进入公众视野。这促使我关注艺术家在制作、运输、储存与布展过程中投入的无偿劳动。'),
  move:t('Accounting for unpaid labor','无偿劳动的核算'),rule:t('I tracked the time required for these tasks and estimated its monetary value separately. This allows visitors to see how much of their apparent savings depends on unpaid labor.','我记录了完成这些工作所需的时间，并单独估算其经济价值，让观众了解账面上节省的费用有多少依赖于无偿劳动。')},
 {name:'Gregory Sholette',work:'Dark Matter',year:'2010',url:'https://www.plutobooks.com/product/dark-matter/',file:'dark-matter',credit:'Pluto Press',source:'https://www.gregorysholette.com/books/',
  title:t('Visibility and exclusion','可见性与排斥'),copy:t('Sholette describes how the art world depends on a much larger population of artists whose contributions receive little institutional recognition. I became interested in how differences in access to preservation resources might reinforce this inequality.','Sholette 指出，艺术体系的运转依赖于数量庞大、却很少获得机构认可的艺术家群体。这让我进一步思考，艺术家获取保存资源的差异，是否也在加剧这种不平等。'),
  move:t('The final exhibition','最终展览'),rule:t('Visitors compare each work as first exhibited and as reinstalled to see how its preservation shaped its presentation.','我让观众对照作品初展与重展时的样貌，直观地看到保存过程如何影响作品的呈现。')}
]
// The same red cord runs from the shipping label, through the dismantled frame, to the display.
function thread28(i){
 const art=[
 '<path d="M33 67 128 51 195 66 97 84Z" fill="#e9d6b8"/><path d="M33 67V41L128 26 195 40V66M33 41 97 56 195 40M97 56V84M128 26V51M71 36 135 50V77M149 31 55 46V72" stroke="#987559"/><path d="M68 51 108 59 107 78 67 69Z" fill="#fbf8ee"/><path d="M74 58 100 63M74 62 91 66"/><path class="ink28" d="M146 61C128 83 167 94 171 74L175 49 225 36 241 67 189 82 171 74M185 61a4 4 0 1 0 .1 0"/><path d="M195 56 222 48M198 61 225 53M201 66 216 62"/>',
 '<path stroke="#73948c" d="M34 83 149 65 250 80 141 100Z"/><path d="M59 65V22L200 39V77M67 68V27L195 43V77M87 83 210 61 226 66 103 89Z" fill="#e6eeee" fill-opacity=".52"/><path class="ink28" d="M86 25C81 59 124 30 123 68M158 34 C198 69 131 44 162 77"/><path d="M121 41 148 14 152 18 124 44Z" fill="#cfad7f"/><path d="M136 20 146 12 167 22 157 29Z" fill="#24505b"/>',
 '<path d="M36 69V33L172 13 252 36V73L145 98Z" fill="#f6f2e8"/><path d="M36 69 172 51 252 73M172 51V13M75 62V39L132 30V56Z"/><path d="M79 59V42L128 34V53Z" fill="#8fa8a4"/><path class="ink28" d="M96 48q8-10 18-1M89 50l34-6"/><path stroke-dasharray="3 3" d="M188 55V32L230 43V66ZM158 71l25 6-21 5-26-6z"/><path d="M65 75 111 69 129 73 82 80Z" fill="#c7c0b0" stroke="none"/>'
 ][i]
 const curve=['M-15 64H20C46 64 32 94 84 91S142 70 146 61M185 62C222 20 234 64 295 64','M-15 64H32Q69 64 86 25M162 77C226 101 231 64 295 64','M-15 64C26 64 38 49 77 49M252 66Q265 66 275 54'][i]
 return `<svg class="thread28" viewBox="0 0 280 110" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.25"><g class="ext28" stroke="#c08566"><path d="${curve}"/><path d="${curve}" class="wind28"/></g>${art}</svg>`
}
const market=`<div class="lab-block st-market" id="ate-market">
 <div class="ed-reading"><h3>${t('The art market and the cost of preservation','艺术市场与保存成本')}</h3>
 <div class="ed-lead"><p>${t(`Income from exhibitions and sales is unpredictable, yet preserving art still takes space, money and labor after a show closes. When artists bear these costs alone, their finances can determine which works survive.`,`展览与销售的收入并不稳定，撤展后的作品却持续占用空间、资金和人力。当艺术家独自承担这些成本时，个人的经济条件就可能影响哪些作品得以留存。`)}</p></div></div>
 <div class="o256-sources">${readings.map((r,i)=>`<article>
 <figure><img loading="lazy" alt="${i===0?r.name:r.work}" src="${asset}study/${r.file}.jpg"><figcaption>${ref(r.source,r.credit)}</figcaption></figure>
 <div class="ed-theory"><h4>${r.title}</h4><div class="o256-ref">${r.name}<br>${ref(r.url,`<i>${r.work}</i>`)}, ${r.year}</div><p>${r.copy}</p></div>
 <div class="ed-design">${thread28(i)}<h5>${r.move}</h5><p>${r.rule}</p></div>
 </article>`).join('')}</div>
 </div>`
const scenes=[
 ['gallery',t('Gallery','展厅'),t('Walk around the works to examine their materials, scale and arrangement.','绕行近看作品的材质、尺度与陈列关系。'),[62,55]],
 ['care',t('Studio','工作室'),t('Try dismantling and packing a work. Decide which parts to keep.','试着拆卸和包装作品，决定保留哪些部分。'),[56,56]],
 ['research/room1',t('Storage','仓库'),t('Compare the cost, space and protection each storage facility offers.','比较不同仓库的费用、空间和保护条件。'),[47,67]]
]
const whyVR=`<div class="o256-vr lab-block" id="ate-why-vr"><div>
 <h3>${t('Why virtual reality?','为什么采用 VR？')}</h3>
 <p>${t(`<strong>Virtual reality (VR)</strong> tracks visitors’ head and hand movements in real time. Visitors can walk around a work, gauge its scale, see how its parts connect and decide which parts to keep as they take it apart.`,`<strong>虚拟现实（Virtual Reality，VR）</strong>能够实时追踪观众头部与手部的动作。观众可以绕着作品走动，感受它的尺度，观察各部分的连接方式，并在亲手拆卸的过程中判断哪些部分值得保留。`)}</p>
 <p>${t(`Back in the gallery, they can switch between the original and reinstalled versions from the same viewpoint to spot subtle changes caused by their earlier decisions.`,`重返展厅后，观众可以在同一视角下切换作品最初展出与重新布展时的状态，直观地辨认出先前的决定带来的细微变化。`)}</p>
 <p class="vr-intent">${t(`I want visitors to feel the hesitation of taking apart a work they cherish and the disappointment of finding damage despite their best efforts.`,`我希望观众体会拆开珍视的作品时的犹豫，以及尽力保护后仍发现作品受损的失落。`)}</p>
 <div class="ed-links"><a href="/after-the-exhibition/quest/${zh?'?lang=zh':''}">${t('Download for Quest 3','下载 Quest 3 版 VR 体验')}</a><a href="/after-the-exhibition/demo/${zh?'?lang=zh':''}">${t('Play in the browser <small>(about 380&nbsp;MB)</small>','网页试玩 <small>（首次加载约 380&nbsp;MB）</small>')}</a></div></div>
 <figure class="ed-scenes">
 <div class="ed-gates" role="group" data-open="0" aria-label="${t('Explore the three spaces','浏览三个空间')}">
 <div class="ed-titles">${scenes.map(([,title],i)=>`<button type="button" data-scene="${i}" aria-pressed="${i===0}">${title}</button>`).join('')}</div>
 <div class="ed-spread">
 <button type="button" class="ed-lens" aria-pressed="false">${scenes.map(([src,,,[x,y]],i)=>`<img loading="lazy" draggable="false" src="${asset+src}.jpg" style="object-position:${x}% ${y}%" class="${i===0?'active44':''}" alt="">`).join('')}</button>
 <canvas aria-hidden="true" hidden></canvas>
 </div></div><figcaption aria-live="polite">${scenes.map(([,,caption],i)=>`<span aria-hidden="${i!==0}">${caption}</span>`).join('')}<button type="button" class="ed-tip" aria-pressed="false">${t('Look closer','放大细看')}</button></figcaption>
 </figure></div>`
const question=`<div class="ed-hmw lab-block"><span class="question-label">How Might We</span><p>${t('How might we let visitors experience firsthand how <em>unequal access to storage and funding</em> constrains artistic freedom and <em>narrows the range of work the public encounters</em>?','如何让观众亲历撤展时的取舍，体会<em>资金与储存空间分配不均</em>如何限制艺术家的创作自由，进而<em>削弱公共展览中文化表达的多样性</em>？')}</p></div>`
function render(){
 return section(0,'ate-inspiration',t('Inspiration','创作缘起'),intro)+section(1,'ate-research',t('Research and interviews','调研与访谈'),voices+market+window.ATEcondition.research()+whyVR+question)
}

// One photograph runs across both leaves. Integrating the tangent of a
// bending sheet preserves its length as the free edge rises over the binding.
function spread(canvas,photos,from,to){
 const w=canvas.parentElement.clientWidth,h=canvas.parentElement.clientHeight
 if(!w||!h||![from,to].every(i=>photos[i].naturalWidth))return null
 const ratio=Math.min(devicePixelRatio||1,1.65,2048/w)
 const size=Math.round(w*ratio/2), height=Math.round(h*ratio)
 canvas.width=size*2;canvas.height=Math.round(height*1.12)
 const top=(canvas.height-height)/2,ctx=canvas.getContext('2d')
 if(!ctx)return null
 const dir=from<to?1:-1,parts=Math.min(size,240)
 function crop(i){
  const im=photos[i],scale=Math.max(2*size/im.naturalWidth,height/im.naturalHeight)
  const [x,y]=scenes[i][3]
  // Match object-fit and object-position before sampling the moving leaf.
  const surface=document.createElement('canvas')
  surface.width=size*2;surface.height=height
  const part=surface.getContext('2d')
  part.drawImage(im,(2*size-im.naturalWidth*scale)*x/100,(height-im.naturalHeight*scale)*y/100,im.naturalWidth*scale,im.naturalHeight*scale)
  return surface
 }
 const a=crop(from),b=crop(to)
 const shadow=ctx.createLinearGradient(0,0,1,0)
 shadow.addColorStop(0,'#23191066');shadow.addColorStop(1,'#23191000')
 canvas.hidden=false
 return t=>{
  ctx.clearRect(0,0,size*2,canvas.height)
  ctx.drawImage(dir>0?a:b,0,0,size,height,0,top,size,height)
  ctx.drawImage(dir>0?b:a,size,0,size,height,size,top,size,height)
  const arc=.88*Math.sin(Math.PI*t)
  let x=size,z=0
  const strips=[]
  for(let n=0;n<parts;n++){
   const u=(n+.5)/parts,angle=Math.PI*t+arc*(2*u-1)
   const front=angle<Math.PI/2
   const nx=x+dir*size/parts*Math.cos(angle),nz=z+Math.sin(angle)/parts
   strips.push([x,nx,(z+nz)/2,front,n,angle])
   x=nx;z=nz
  }
  const side=t<.5?dir:-dir
  ctx.save();ctx.translate(size+side*Math.abs(x-size),top)
  ctx.scale(side*size*.59*z,1);ctx.fillStyle=shadow;ctx.fillRect(0,0,1,height);ctx.restore()
  for(const [start,end,depth,front,n,angle] of strips){
   const edge=front?dir:-dir
   // Snap both edges to the same pixel grid to keep adjacent strips seamless.
   const left=Math.round(Math.min(start,end)),width=Math.round(Math.max(start,end))-left
   if(!width)continue
   const source=size+size*(edge>0?n:-n-1)/parts
   const lift=depth*height*.043
   ctx.drawImage(front?a:b,source,0,size/parts,height,left,top-lift,width,height+2*lift)
   const tone=Math.sin(angle)*.44-.12*Math.sin(Math.PI*t)
   ctx.fillStyle=tone>0?'rgba(30,23,18,'+tone+')':'rgba(255,250,241,'+-tone+')'
   ctx.fillRect(left,top-lift,width,height+2*lift)
  }
 }
}
function mount(root,listen,cleanups){
 const view=root.querySelector('.ed-scenes'),menu=view.querySelector('.ed-gates'),lens=view.querySelector('.ed-lens')
 const choices=[...view.querySelectorAll('[data-scene]')],captions=[...view.querySelectorAll('figcaption span')],tip=view.querySelector('.ed-tip')
 const photos=[...lens.querySelectorAll('img')],canvas=view.querySelector('canvas')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let start,zoom=false,idx=0,img=photos[0],tick,hint,interacted=false,peekAt=null
 const limit=n=>Math.max(0,Math.min(100,n))
 function move(x,y){img.style.transformOrigin=limit(x)+'% '+limit(y)+'%'}
 function set(z){
  zoom=z;menu.dataset.zoom=String(z);tip.textContent=z?t('Full view','查看全景'):t('Look closer','放大细看')
  for(const el of [lens,tip])el.setAttribute('aria-pressed',String(z))
  lens.setAttribute('aria-label',scenes[idx][1]+', '+tip.textContent)
  if(!z)move(...scenes[idx][3])
 }
 function finish(){
  cancelAnimationFrame(tick);clearTimeout(hint);peekAt=null
  canvas.hidden=true
 }
 function stop(){interacted=true;finish()}
 cleanups.push(stop)
 listen(reduced,'change',finish)
 listen(window,'resize',finish)
 function turn(to,peek=false){
  const previous=peekAt?.to===to?peekAt:null
  finish()
  if(reduced.matches||zoom||to===idx)return
  // Clicking during the preview continues the same curl from its current angle.
  const draw=previous?.draw||spread(canvas,photos,idx,to)
  if(!draw)return
  canvas.hidden=false
  const phase=previous?Math.acos(1-2*previous.progress)/Math.PI:0
  const begin=performance.now()-phase*920
  function step(now){
   const time=Math.max(0,(now-begin)/(peek?1270:920))
   if(time>=1){finish();return}
   const progress=peek ? .19*Math.pow(Math.sin(Math.PI*time),2) : (1-Math.cos(Math.PI*time))/2
   if(peek)peekAt={to,draw,progress}
   draw(progress)
   tick=requestAnimationFrame(step)
  }
  step(performance.now())
 }
 function pick(i){
  interacted=true;turn(i)
  idx=i;img=photos[i];set(false);menu.dataset.open=i
  choices.forEach((b,j)=>{
   b.setAttribute('aria-pressed',String(i===j))
   photos[j].classList.toggle('active44',i===j)
   captions[j].setAttribute('aria-hidden',String(i!==j))
  })
 }
 choices.forEach((b,i)=>{
   listen(b,'click',()=>pick(i))
   listen(b,'pointerenter',e=>{
    if(e.pointerType!=='mouse'||i===idx||!canvas.hidden)return
    clearTimeout(hint)
    hint=setTimeout(()=>turn(i,true),130)
   })
   listen(b,'pointerleave',()=>clearTimeout(hint))
 })
 function center(e){
  const rect=lens.getBoundingClientRect()
  move(100*(e.clientX-rect.left)/rect.width,100*(e.clientY-rect.top)/rect.height)
 }
 listen(lens,'pointerdown',e=>{
  stop();start=[e.clientX,e.clientY,...img.style.transformOrigin.split(' ').map(parseFloat)]
  lens.setPointerCapture(e.pointerId)
 })
 listen(lens,'pointermove',e=>{
  if(!zoom||!start||!e.buttons)return
  const rect=lens.getBoundingClientRect()
  move(start[2]-100*(e.clientX-start[0])/rect.width,start[3]-100*(e.clientY-start[1])/rect.height)
 })
 listen(lens,'pointercancel',()=>{start=null})
 listen(lens,'click',e=>{
  stop()
  if(e.detail&&start){
   const dx=e.clientX-start[0],dy=e.clientY-start[1]
   start=null
   if(Math.hypot(dx,dy)>6){
    if(!zoom&&Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy)){
     const next=idx+(dx<0?1:-1)
     if(next>=0&&next<choices.length)pick(next)
    }
    return
   }
   if(!zoom)center(e)
  }
  set(!zoom)
 })
 listen(tip,'click',()=>{stop();set(!zoom)})
 listen(menu,'keydown',e=>{
   if(e.key==='Escape'){stop();set(false);return}
   if(!e.key.startsWith('Arrow'))return
   const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
   if(!zoom||e.target!==lens){
    if(!step)return
    e.preventDefault()
    pick((idx+step+choices.length)%choices.length)
    if(e.target!==lens)choices[idx].focus({preventScroll:true})
    return
   }
   e.preventDefault();stop()
   const [x,y]=img.style.transformOrigin.split(' ').map(parseFloat)
   move(x+step*10,y+(e.key==='ArrowDown'?10:e.key==='ArrowUp'?-10:0))
 })
 set(false)
 if('IntersectionObserver' in window){
  const inView=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    if(entry.target!==menu){entry.target.classList.add('ed-ready');inView.unobserve(entry.target)}
    else if(!interacted&&canvas.hidden)hint=setTimeout(()=>{if(!interacted)turn(1,true)},510)
   }else if(entry.target===menu){clearTimeout(hint);if(peekAt)finish()}
  },{threshold:.35})
  cleanups.push(()=>inView.disconnect())
  root.querySelectorAll('#ate-research .ed-design,.ed-gates').forEach(el=>inView.observe(el))
 }
}
window.ATEorigin256={render,mount}
})()
