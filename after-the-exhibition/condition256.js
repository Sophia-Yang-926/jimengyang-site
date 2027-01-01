(()=>{
const zh=false
const t=(e,c)=>zh?c:e
const cci='https://www.canada.ca/en/conservation-institute/services/'
const guide=cci+'preventive-conservation/guidelines-collections/'
const link=(url,txt)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${txt}</a>`
const glossary='https://sflac.net/illustrated-glossary/'
const sflac='South Florida Art Conservation'
const risks=[
 ['rust',t('Mixed media','综合材料'),t('Corrosion','锈蚀'),
  t('Abrasion or cutting can expose metal beneath a protective coating. In humid conditions, these exposed areas become particularly susceptible to corrosion.','摩擦或切割可能破坏金属表面的保护涂层。在潮湿环境中，裸露的金属部分尤其容易发生锈蚀。'),
  t('Rust along the lower edge of a painted metal music box','金属八音盒下缘的漆层剥落，露出一圈红褐色锈迹'),guide+'metal-objects.html',t('Canadian Conservation Institute, fig. 11b','加拿大文物保护研究所，图 11b'),'© Government of Canada, Canadian Conservation Institute, 123557-0141'],
 ['crease',t('Painting','绘画'),t('Creasing','折痕'),
  t('Folding or compressing a canvas can leave permanent ridges and weaken its fibers. These irregularities may remain visible after the canvas is stretched again.','画布在折叠或受压后可能形成持续性的凸起，并造成纤维损伤。即使重新绷紧画布，这些表面起伏也可能依然存在。'),
  t('Parallel creases cross a painted surface','一组平行折痕穿过画面上的色带'),glossary,sflac,'South Florida Art Conservation, <i>Illustrated Glossary</i>, “Crease”'],
 ['spots',t('Painting','绘画'),t('Mold and staining','霉变与色斑'),
  t('Prolonged exposure to moisture and poor air circulation can encourage mold growth, leaving irregular patches of discoloration on the canvas.','长期潮湿且空气流通不良的储存环境容易滋生霉菌，使画布表面出现形状不规则的色斑。'),
  t('Clusters of dark spots near the bottom of the reverse of a work','作品背面靠近下框的地方有成簇的深色斑点'),glossary,sflac,'South Florida Art Conservation, <i>Illustrated Glossary</i>, “Mold / Mildew”'],
 ['mask',t('Sculpture','雕塑'),t('Deformation','形变'),
  t('Flexible materials can gradually deform under their own weight or prolonged pressure. Inadequate support during storage may alter a sculpture’s contours and make its original form difficult to restore.','柔性材料在自身重力或持续外力的作用下可能逐渐发生形变。储存期间缺乏适当的支撑，可能改变雕塑原有的轮廓，使其难以恢复原貌。'),
  t('A latex theatre mask distorted in storage, with a folded chin and uneven mouth','储存中变形的乳胶戏剧面具，下巴折起，嘴部歪斜'),'https://www.vam.ac.uk/blog/caring-for-our-collections/disguising-degradation-the-treatment-of-a-latex-theatre-mask',t('Victoria and Albert Museum, figs. 1 and 4','维多利亚与艾尔伯特博物馆，图 1、图 4'),'Jacquelyn Peterson-Grace © Victoria and Albert Museum, London',guide+'caring-plastics-rubbers.html'],
 ['jar',t('Ceramics','陶瓷'),t('Cracking','开裂'),
  t('Ceramics are brittle and vulnerable to impact. Thin edges, narrow connections, and openwork sections are particularly susceptible to cracking when subjected to concentrated pressure.','陶瓷材料具有脆性，容易受到外力冲击的影响。薄边、狭窄的连接处以及镂空结构在局部受压时尤其容易开裂。'),
  t('A line runs down from the left side of the rim through the stamped pattern','一道裂纹从罐口左侧向下穿过印花纹饰'),'https://www.clevelandart.org/art/1921.678',t('Cleveland Museum of Art, 1921.678','克利夫兰艺术博物馆，1921.678'),'<i>Jar with Stamped Decoration</i>, Korea, 1400s. Cleveland Museum of Art, Gift of John L. Severance, 1921.678',guide+'ceramics-glass-preventive-conservation.html']
]
function riskPhoto(key,alt,zoom=false){
 const img=(name,description)=>`<img loading="${zoom?'eager':'lazy'}" decoding="async" alt="${description}" src="${window.ATEreferences29[name]}">`
 if(key!=='mask')return img(key,alt)
 return `<span class="risk-pair"><span>${img(key,alt)}<span>${t('After storage','储存后')}</span></span><span>${img('mounted',t('The same mask after treatment on a fitted support','同一件面具经修复后由定制内托支撑'))}<span>${t('After treatment','修复后')}</span></span></span>`
}
function sourcesFor(row,zoom=false){
 const [key,,,,,href,label,credit,study]=row
 const source=study?link(study,t('Canadian Conservation Institute','加拿大文物保护研究所'))+'<br>':''
 const subject=key==='mask'?t('Latex theatre mask','乳胶戏剧面具')+' — ':''
 return source+subject+link(href,zoom?credit:label)
}
const research=()=>`<div class="ed-risk lab-block" id="ate-risks" translate="no">
 <h3>${t('Material damage and reinstallation risks','材料损伤与复装风险')}</h3>
 <p class="risk-intro">${t('I studied common forms of deterioration across different materials, identifying the conditions that trigger damage and the visible changes that follow. These observations informed how I modeled the condition of each artwork after storage.','我调研了不同材料常见的损伤形式，分析引发损伤的环境与外力条件，以及损伤发生后的外观特征。这些研究为后续模拟艺术品储存后的状态提供了依据。')}</p>
 <div class="study29">${risks.map(([key,type,risk,cause,alt],i)=>`<figure data-reference="${key}">
  <button class="detail29" type="button" aria-haspopup="dialog" aria-label="${t('Inspect the photograph','查看原图')} — ${risk}">${riskPhoto(key,alt)}</button>
  <figcaption><span class="kind29">${type}</span><h4>${risk}</h4><p>${cause}</p><small>${sourcesFor(risks[i])}</small></figcaption>
 </figure>`).join('')}</div>
 <dialog class="inspect29" aria-labelledby="phototitle29">
  <div class="inspect29-top"><span data-count29></span><button type="button" data-close29 autofocus>${t('Close','关闭')}</button></div>
  <figure><div class="risk-full"></div><figcaption><h4 id="phototitle29"></h4><p></p><small></small></figcaption></figure>
  <div class="inspect29-bottom"><button type="button" data-prev29>${t('Previous photograph','上一张')}</button><button type="button" data-next29>${t('Next photograph','下一张')}</button></div>
 </dialog></div>`
function mount(root,listen,cleanups){
 const box=root.querySelector('#ate-risks'),viewer=box.querySelector('dialog'),photo=viewer.querySelector('.risk-full')
 let viewIndex=0,opener=null
 function showPhoto(n){
   viewIndex=(n+risks.length)%risks.length
   const [key,,title,copy,alt]=risks[viewIndex]
   photo.innerHTML=riskPhoto(key,alt,true)
   viewer.querySelector('[data-count29]').textContent=String(viewIndex+1).padStart(2,'0')+' / '+String(risks.length).padStart(2,'0')
   viewer.querySelector('h4').textContent=title
   viewer.querySelector('p').textContent=copy
   viewer.querySelector('small').innerHTML=sourcesFor(risks[viewIndex],true)
   viewer.scrollTop=0
 }
 box.querySelectorAll('.detail29').forEach((btn,i)=>listen(btn,'click',()=>{
  opener=btn;showPhoto(i)
  viewer.showModal()
  document.documentElement.classList.add('inspecting29')
 }))
 const unlock=()=>document.documentElement.classList.remove('inspecting29')
 listen(viewer,'close',()=>{unlock();opener?.focus({preventScroll:true})})
 listen(viewer,'click',e=>{
  if(e.target===viewer||e.target.closest('[data-close29]'))viewer.close()
  if(e.target.closest('[data-prev29]'))showPhoto(viewIndex-1)
  if(e.target.closest('[data-next29]'))showPhoto(viewIndex+1)
 })
 listen(viewer,'keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showPhoto(viewIndex+(e.key==='ArrowLeft'?-1:1))}
 })
 cleanups.push(()=>{if(viewer.open)viewer.close();unlock()})
 const wrap=root.querySelector('#ate-packing-catalogue')
 const destroy=window.mountPackingStudy(wrap,zh)
 if(typeof destroy==='function')cleanups.push(destroy)
 window.ATECapacity40.mount(root,listen,cleanups)
}
window.ATEcondition={research,render:()=>`<div id="ate-packing-catalogue" translate="no"></div>`+window.ATECapacity40.render(),mount}
})()
