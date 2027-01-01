/* Case study only. Packing studies and one reconstructed account from the recorded
   Quest run use the same RateSheet26 quantities. No values are written to the demo. */
;(()=>{
 const zh=false
 const t=(en,cn)=>zh?cn:en
 const media=new URL('demo/media/',document.currentScript.src).href
 const {catalog,methods}=window.ATEmaterials
 const cash=n=>'$'+(n/100).toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:2})
 const sum=a=>a.reduce((s,v)=>s+v,0)
 const cost=(key,side='now')=>sum(methods[key][side].map(row=>row[2]))
 const footprint=k=>sum(methods[k].packages.map(([w,d,h,n])=>w*d*n))/304.8**2
 const charge=(key,n)=>Math.round(catalog[key].cents*n/catalog[key].per)
 const link=(url,name)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`
 const ref=(key,name)=>link(catalog[key].url,name)
 const cci='https://www.canada.ca/en/conservation-institute/services/'
 const ceramic=link(cci+'preventive-conservation/guidelines-collections/ceramics-glass-preventive-conservation.html',t('Canadian Conservation Institute','加拿大文物保护研究所'))
 const roll=link('https://www.aucklandartgallery.com/explore/stories-and-voices/conservation-bite-part-2',t('Auckland Art Gallery','奥克兰美术馆'))
 const bulletin=link(cci+'conservation-preservation-publications/technical-bulletins/effective-packaging-transport-artwork.html',t('CCI Technical Bulletin 34','加拿大文物保护研究所第 34 号技术公报'))
 const comparisons=[
  {title:'Care',label:t('Ceramic and steel','陶瓷与钢材'),keys:['C0','C3'],names:[t('Keep the cage whole','保留整只钢笼'),t('Flatten the arches','压平拱条')],
   evidence:t(`The ${ceramic} recommends padding fragile objects so they cannot roll or strike one another. I gave each of the three ceramic pieces its own padded box.`,`${ceramic}建议用衬垫防止易碎陶件滚动或相互碰撞。我为三件陶瓷各留了一个带衬垫的纸箱。`),
   effects:[
    t('With the cage intact, I need a tall fourth box. The original welds survive the move.','钢笼保持原样，需要第四个高箱。原有焊点得以保留。'),
    t('I modeled cutting and straightening as an irreversible choice. A shallower box saves height but takes more floor space, and the steel needs shop work before it can hang again.','我把切开焊点、压平钢条设计成不可撤销的选择。浅箱降低了包装高度，实际占地却更大，重展前还要请金工车间恢复钢架。')]},
  {title:'Giverny, Missouri',label:t('Oil on canvas','布面油画'),keys:['G0','G2'],names:[t('Keep stretched','连内框装箱'),t('Roll on a wide core','绕宽芯筒卷存')],
   evidence:t(`For one large canvas, conservators at ${roll} used a 400 mm tube with the paint facing out. I adapted that motion to my painting and kept its thick ground in mind when modeling the bend.`,`${roll}的修复人员处理一幅大画时，用直径 400 毫米的筒芯让画面朝外卷起。我参考了这一动作，根据自己画布上厚底料的硬度调整弯曲形态。`),
   effects:[
    t('I allowed two plywood sheets for a rigid crate. The painting travels on its original stretcher, so the next installation needs no new frame.','我为硬质木箱预留两张胶合板。画布连同原内框运输，重展无需另买内框。'),
    t('I let the artist reuse the stretcher elsewhere. Rolling cuts the initial bill by $62.46. Buying another stretcher and staples costs $91.85 before the painting can hang again.','我设定卸下的内框已挪作他用。卷存先省下 62.46 美元，等到重新上墙，另购内框和画钉却要 91.85 美元。')]},
  {title:'Her Body Was There Before I Found It',label:t('Mixed media sculpture','综合材料雕塑'),keys:['J0','J1'],names:[t('Crate the whole work','整体装箱'),t('Pack the frame separately','保留钢架分装')],
   evidence:t(`${bulletin} asks whether separating a work reduces the risk of shock without creating other risks. Jana’s forms lift off the frame. I compared the support they need while hanging with the support they need lying down.`,`${bulletin}讨论拆分能否降低冲击风险，以及拆分会引入哪些新风险。Jana 的三个形体可以从架上提下，我比较了悬挂与平放时它们分别需要的支撑。`),
   effects:[
    t('One tall crate keeps the forms on the steel. Its six faces need enough plywood for two layers, which accounts for most of the packing cost.','用一个高箱保留钢架与形体的位置关系。箱体六面按双层胶合板估算，板材是包装费中最大的一项。'),
    t('I placed the forms on three padded trays and bundled the steel separately. Without stacking the soft forms, the four packages need more than twice the floor area of the crate.','我把形体放在三个带衬垫的托盘上，钢架另行捆扎。为避免压住柔软的表面，托盘不堆叠，四件包装的总占地超过整体木箱的两倍。')]}
 ]
 const packing=`<div class="basis-pack lab-block" translate="no">
 <p>${t('I compared packing methods by changing one constraint at a time. Pick a material and a method to see how protecting one part can mean giving up space or paying for more work later.','我从运输时最容易受损的部位入手。切换材料和包装方式，可以看到保护一个部件会多占多少空间，或把哪项费用推迟到再展时。')}</p>
  <div class="lab-menu" role="group" aria-label="${t('Select a material','选择材料')}">${comparisons.map((c,i)=>`<button type="button" data-basis-work="${i}" aria-pressed="${i===1}">${c.label}</button>`).join('')}</div>
 <div class="basis-pair"><figure><video muted controls playsinline preload="none" data-basis-film></video><figcaption><i data-basis-title></i><span>${t('Unity simulation','Unity 模拟')}</span></figcaption></figure>
 <div><p data-basis-evidence></p><div class="basis-rows" role="group" aria-label="${t('Choose the packing sequence to view','选择要观看的包装过程')}">
 <div class="basis-head"><span>${t('Method','方案')}</span><span>${t('Packing','包装费')}</span><span>${t('Floor area','占地面积')}</span></div>
 ${[0,1].map(i=>`<button type="button" data-basis-method="${i}"></button>`).join('')}</div>
 <p data-basis-effect aria-live="polite"></p>
 <p class="ate-small">${t('Destructive methods were simulated in Unity.','破坏性拆解仅在虚拟环境中演示。')}</p>
 </div></div></div>`

 // 2.5.6, recorded path. The short exhibition paid for a stretcher once.
 // See Accounts26, Charges38.Tasks45, Month43.ForShow43 and the export shot log.
 const path=['C3','G2','J1'],grant=90000
 const basePack=sum(path.map(k=>cost(k)))
 const portions=path.map(k=>Math.round(footprint(k)*catalog.rent.cents/120))
 const month=sum(portions)
 const rental=month*2+charge('admin',1)
 const disposable=['paper','film','tape','sep']
 const wraps=path.map(k=>sum(methods[k].now.filter(([id])=>disposable.includes(id)).map(r=>r[2])))
 const hanging=cost('G2','later')
 const loan=hanging+sum(wraps)
 const repairs=[charge('shop',1.5),charge('ss',80)+charge('ss',20),charge('pad',6)]
 const install=sum(repairs)
 const recorded=basePack+rental+loan+install
 const workHours=[.5,1.25,4,2.5,2,3]
 const relief=sum(workHours.map(n=>charge('hour',n)))
 const hours=34.5
 const names=['Care','Giverny, Missouri',t('Jana’s sculpture','Jana 的雕塑')]
 const rows=(labels,values)=>`<dl class="basis-items">${labels.map((name,i)=>`<div><dt>${name}</dt><dd>${cash(values[i])}</dd></div>`).join('')}</dl>`
 const records=[
  [t('Packing','包装'),basePack,
   t('I flattened the arches of <i>Care</i>, rolled the painting and kept Jana’s steel frame after her invitation arrived.','这次我压平了《Care》的拱条，卷存油画，在 Jana 收到邀请后改为保留钢架。'),
   rows(names,path.map(k=>cost(k))),
   t(`For the sculpture I budgeted 56 ft² of padding. ${ref('pad','Two 4 × 8 ft sheets')} cost $117, so the foam used costs $102.38. The rest covers film, board and tape.`,`雕塑用了 56 平方英尺的衬垫。${ref('pad','两张 4 × 8 英尺的泡沫板')}共 117 美元，按实际用量分摊 102.38 美元。其余为薄膜、纸板和胶带。`)],
  [t('Storage','仓储'),rental,
   t('I used a borrowed basement in month one. All three works left for a short exhibition in month two. I paid for shared storage only in months three and four.','第一个月借用地下室。第二个月三件作品都外出参展，免付仓租。只有第三、四个月用到共享仓库。'),
   rows([t('Month three','第三个月'),t('Month four','第四个月'),t('One setup fee','一次性开户费')],[month,month,charge('admin',1)]),
   t(`I divided ${ref('rent','a St. Louis rental rate')} of $144 by 120 ft² of usable floor. At $1.20 per ft² per month, the three shares are ${portions.map(cash).join(' + ')}.`,`我用${ref('rent','圣路易斯仓库')}的月租 144 美元除以可用的 120 平方英尺，得到每月每平方英尺 1.20 美元。三件作品按占地分摊，分别为 ${portions.map(cash).join('、')}。`)],
  [t('Short exhibition','短期借展'),loan,
   t('The hosts supplied transport and temporary mounts. We reused the containers, replaced the wrapping and bought a new stretcher for the painting.','主办方提供往返运输和临时支撑。我们留用原包装箱，更换包材，为油画购买新的内框。'),
   rows([t('Stretcher and staples','内框与画钉'),t('Wrapping for all three works','三件作品的替换包材')],[hanging,sum(wraps)]),
   t(`The ${ref('short','short')} and ${ref('long','long stretcher kits')} were $26.25 and $64.40 in my price sheet. I added $1.20 for staples. Fresh wrapping cost ${wraps.map(cash).join(' + ')}.`,`价目表中，${ref('short','短边套件')}与${ref('long','长边套件')}分别为 26.25 和 64.40 美元，画钉另计 1.20 美元。三件作品更换包材分别花费 ${wraps.map(cash).join('、')}。`)],
  [t('Reinstallation','重展安装'),install,
   t('I chose to reshape the original steel, reuse the stretcher from the loan and add padding to Jana’s supports.','重展时，我选择弯回原钢条并重新焊接，沿用短展时买的内框，也为 Jana 的支架增加了衬垫。'),
   rows([t('Reshaping and welding','重新弯制与焊接'),t('New staples and tension adjustment','更换画钉与调节张力'),t('Padding at contact points','支撑点加衬')],repairs),
   t(`I allowed 1½ hours at ${ref('shop','a Missouri workshop rate')} of $110 per hour. I also allowed 100 ${ref('ss','staples')} and 6 ft² of ${ref('pad','foam')}. The shop time is my estimate.`,`我按${ref('shop','密苏里州一家金工车间')}每小时 110 美元的费率，估计金工需要 1.5 小时。另计 100 枚${ref('ss','画钉')}和 6 平方英尺${ref('pad','衬垫')}。`)]
 ]
 const budget=`<div class="basis-budget lab-block" translate="no">
 <div class="ate-intro"><h3>${t('One account from the headset','头显实录中的一笔账')}</h3>
 <p>${t('I traced each charge in my recorded Quest session back to a material, a service or time spent. Select a line to see its calculation. The figures are estimates in US dollars using my December 2026 price sheet. Retail prices can change.','我把 Quest 实录中的每笔费用逐项追溯到用料、服务或工时。点选一项查看算法。下列数字采用我在 2026 年 12 月整理的价目表，以美元估算，商家现价可能已有变化。')}</p></div>
 <div class="basis-account"><div class="basis-lines">
 <div class="basis-costs" role="group" aria-label="${t('Explore recorded expenses','查看实录支出明细')}">${records.map(([label,amount],i)=>`<button type="button" data-basis-line="${i}" aria-pressed="${i===0}"><span>${label}</span><span class="basis-track" aria-hidden="true"><i style="width:${amount/basePack*100}%"></i></span><span>${cash(amount)}</span></button>`).join('')}</div>
 <div class="basis-total"><span>${t('Recorded expenses','实录总支出')}</span><strong>${cash(recorded)}</strong></div>
 <div class="basis-balance">${t('Left from the $900 budget','900 美元预算的余额')} <b>${cash(grant-recorded)}</b></div>
 </div>
 <div data-basis-detail aria-live="polite"></div></div>
 <details><summary>${t('What if we hired help for the short exhibition?','短展布展和撤展都请人帮忙会怎样？')}</summary>
 <p>${t(`In the headset I could hire help separately for each installation and return. We did all six jobs ourselves, contributing 13¼ of our 34½ unpaid hours. I used the ${ref('hour','St. Louis median hourly wage for museum technicians and conservators')} of $24.37 as a reference.`,`在头显里，每件作品的布展、撤展都能分别决定由谁来做。这六项工作我们全都自己承担，占本次 34.5 小时无偿劳动中的 13.25 小时。我参考了${ref('hour','圣路易斯地区博物馆技术人员及修复师的时薪中位数')}，每小时 24.37 美元。`)}</p>
 <div class="basis-hire" role="group" aria-label="${t('Short exhibition staffing','短展人力选择')}">${names.map((n,i)=>`<label><input type="checkbox" value="${i}"><span>${n}</span><small>${workHours[i*2]+workHours[i*2+1]} ${t('hours','小时')}</small></label>`).join('')}</div>
 <p data-basis-labor aria-live="polite"></p>
 <p class="ate-small">${t(`Each check hires help for both tasks on one work. Rounding each task to cents gives ${cash(relief)} for all six. I kept the other choices fixed to show the shortfall, even when the resulting plan exceeds the Quest budget.`,`勾选一件作品，即为它的布展和撤展同时雇人。每项分别四舍五入到美分，六项合计 ${cash(relief)}。此处固定其他决定，保留超出头显预算的结果，以便看清资金缺口。`)}</p>
 </details></div>`
 function setup(root,listen){
  const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
  const film=$('[data-basis-film]'),options=all('[data-basis-method]'),art=all('[data-basis-work]')
  let selected=0
  const mark=(list,i)=>list.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
  function method(i,play){
   const row=comparisons[selected],key=row.keys[i].toLowerCase()
   mark(options,i)
   film.pause()
   film.poster=media+'pack-'+key+'.webp'
   film.src=media+'pack-'+key+'.mp4'
   film.setAttribute('aria-label',row.title+' — '+row.names[i])
   $('[data-basis-effect]').innerHTML=row.effects[i]
   if(play)film.play().catch(()=>{})
  }
  function work(i,play){
   selected=i
   mark(art,i)
   const row=comparisons[i]
   $('[data-basis-title]').textContent=row.title
   $('[data-basis-evidence]').innerHTML=row.evidence
   options.forEach((btn,k)=>{
    const id=row.keys[k]
    btn.innerHTML=`<span>${row.names[k]}</span><span>${cash(cost(id))}</span><span>${footprint(id).toFixed(2)} ${t('ft²','平方英尺')}</span>`
   })
   method(1,play)
  }
  if(film){
   work(0,false)
   art.forEach((button,i)=>listen(button,'click',()=>work(i,true)))
   options.forEach((button,i)=>listen(button,'click',()=>method(i,true)))
  }
  const details=$('[data-basis-detail]'),lines=all('[data-basis-line]'),hires=all('.basis-hire input')
  if(!details)return
  function stage(i){
   mark(lines,i)
   const [title,,desc,breakdown,math]=records[i]
   details.innerHTML=`<h4>${title}</h4><p>${desc}</p>${breakdown}<p class="ate-small">${math}</p>`
  }
  function labor(){
   let extra=0,paid=0
   hires.forEach((el,w)=>{
    if(el.checked)for(const n of workHours.slice(2*w,2*w+2)){extra+=charge('hour',n);paid+=n}
   })
   const left=grant-recorded-extra
   $('[data-basis-labor]').innerHTML=t(`Hiring adds <strong>${cash(extra)}</strong>. The artists still contribute ${hours-paid} unpaid hours. ${left>=0?'Remaining budget':'Funding gap'} <strong>${cash(Math.abs(left))}</strong>.`,`雇人增加 <strong>${cash(extra)}</strong> 支出，艺术家仍需无偿投入 ${hours-paid} 小时。${left>=0?'预算剩余':'资金缺口为'} <strong>${cash(Math.abs(left))}</strong>。`)
  }
  lines.forEach((b,i)=>listen(b,'click',()=>stage(i)))
  hires.forEach(el=>listen(el,'change',labor))
  stage(0);labor()
 }
 window.ATEBasis={packing,budget,setup}
})()
