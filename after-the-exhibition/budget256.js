// Material quantities, rates, and packed dimensions come from the Unity rate sheet.
// All monetary values stay in cents. The preview explains the fixed three-work grant.
;(()=>{
 'use strict'
 const zh=false
 const t=(en,cn)=>zh?cn:en
 const source=document.currentScript.src
 const art=id=>new URL('demo/media/'+id.toLowerCase()+'.webp',source).href
 const {catalog:rate,methods:plans}=window.ATEmaterials
 const sum=list=>list.reduce((a,b)=>a+b,0)
 const usd=n=>'$'+(n/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
 const whole=n=>'$'+(n/100).toLocaleString('en-US')
 const charge=(id,n=1)=>Math.round(rate[id].cents*n/rate[id].per+1e-8)
 const bill=(key,stage='now')=>sum(plans[key][stage].map(([id,q])=>charge(id,q)))
 const area=k=>sum(plans[k].packages.map(([w,h,_,n])=>w*h*n/304.8**2))
 const rent=k=>charge('rent',area(k)/120)
 const cite=(id,text)=>`<a href="${rate[id].url}" target="_blank" rel="noopener noreferrer">${text}</a>`
 const refs=pairs=>`<div class="rates44"><span>${t('Sources','数据来源')}</span>${pairs.map(([key,name])=>cite(key,name)).join('')}</div>`
 const careNames=[t('Keep the cage intact','保留完整钢笼'),t('Flatten the arches','压平弧条')]
 const care=['C0','C3']
 function cycle(key){
   const pack=bill(key),storage=rent(key)*3+charge('admin')
   const loan=sum(plans[key].now.filter(([k])=>['paper','tape'].includes(k)).map(([k,n])=>charge(k,n)))
   const rebuild=bill(key,'later')
   const shop=sum(plans[key].now.filter(([k])=>k==='shop').map(([k,n])=>charge(k,n)))
   return {pack,shop,supplies:pack-shop,storage,loan,rebuild,total:pack+storage+loan+rebuild}
 }
 function parts(key){
   const original=cycle('C0'),flat=cycle('C3'),c=cycle(key)
   const extra=usd(flat.total-original.total)
   const fee=usd(charge('admin')),monthly=usd(rent(key))
   const boxes=sum(plans[key].now.filter(([k])=>['cer','tall','arch'].includes(k)).map(([k,n])=>charge(k,n)))
   const stages=[
    [t('Packing','包装与拆解'),c.pack,
     key==='C0'?t(`Four cartons cost ${usd(boxes)}. Foam, board, tissue and tape add ${usd(c.supplies-boxes)}.`,`三只陶件箱和一只钢笼箱共 ${usd(boxes)}，泡沫、瓦楞板、薄纸和胶带共 ${usd(c.supplies-boxes)}。`):
     t(`${usd(c.supplies)} in packing supplies plus 0.75 hours of metalwork at $110 per hour.`,`包材 ${usd(c.supplies)}，另计 0.75 小时金工费，每小时 $110。`)],
    [t('Storage','仓储'),c.storage,t(`${area(key).toFixed(2)} ft² at $1.20 per ft² per month. Three months at ${monthly} plus a ${fee} setup fee.`,`占地 ${area(key).toFixed(2)} 平方英尺，每平方英尺月租 $1.20。月租 ${monthly}，共三个月，另付开户费 ${fee}。`)],
    [t('Short-term loan','短期借展'),c.loan,
     t(`${key==='C0'?'The full installation travels.':'Only the ceramics travel.'} The host covers transport. The artist replaces the tissue and tape.`,`${key==='C0'?'整件装置参展。':'只有陶件参展。'}主办方承担往返运输，艺术家自费更换薄纸和胶带。`)],
    [t('Reinstallation','重展'),c.rebuild,key==='C0'?t('The cage and fasteners can be reused. No new parts or welding are needed.','沿用原钢笼和连接件，无需补料或焊接。'):t('Forming and welding new arches takes an estimated 1.5 hours at $110 per hour, plus $24.56 for steel.','重新弯制和焊接弧条预计需 1.5 小时，每小时 $110，另需扁钢 $24.56。')]
   ]
   return `<div class="b27-formula">${stages.map(([title,n,desc])=>`<div><span class="cost-label">${title}</span><strong>${usd(n)}</strong><p>${desc}</p></div>`).join('')}</div>
     <div class="b27-sum"><span>${t('Artist’s out-of-pocket cost','艺术家的现金支出')}</span><strong>${usd(c.total)}</strong></div>
     <p class="take44">${key==='C0'?t(`The taller box has a smaller footprint. Keeping the cage intact avoids metalwork at both exhibitions, reducing the total by ${extra}.`,`整笼所需的箱子较高，箱底却更小。保留钢笼还省去了拆解和重做弧条的两次金工费，合计少支出 ${extra}。`):
      t(`Flattening the arches saves ${usd(original.supplies-flat.supplies)} in packing supplies. The wider box takes up more floor space, and the extra metalwork brings the total to ${extra} above the intact plan.`,`压平弧条节省了 ${usd(original.supplies-flat.supplies)} 的包材费，但较宽的箱子占地更多。加上前后两次金工费，总支出反而比整装多出 ${extra}。`)}</p>`
 }
 const ink88=`<svg viewBox="0 0 260 86" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M183 7C120 -2 9 6 6 41C2 69 65 82 126 82C201 82 254 67 254 41C254 14 181 1 104 6C80 7 67 9 58 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`
 function example(){
   return `<div class="b27-example">
    <h3>${t('Costs from packing to reinstallation','从装箱到重展的费用')}</h3>
    <p>${t('To give visitors a realistic sense of what artists can afford, I researched the prices of packing supplies, storage and metalwork. I used each 3D model to estimate quantities and floor space, then priced the labor required to take the work apart and put it back together.','为了让 VR 中的取舍贴近艺术家实际面对的经济条件，我调查了包材价格、仓租和金工费率，再根据模型尺寸估算材料用量和仓储占地。针对每条路径，我还分别估算了入库前拆解和重展前复装所需的加工工时与费用。')}</p>
    <p>${t('For <i>Care</i>, I compared two ways to pack the steel cage. Both estimates cover three months of shared storage, a one-month loan and a return to the gallery. The artist handles installation and repacking.','以《Care》为例，两种方案都安排三个月分租仓储和一个月借展。布展与回装由艺术家自行完成。')}</p>
    <p class="switch-note88" id="compare88">${t('Select a method to see the costs from packing to reinstallation.','点选方案，查看从装箱到重展的费用明细。')}</p>
    <div class="b27-switch ink88" role="group" aria-labelledby="compare88">${care.map((k,i)=>`<button type="button" data-price27="${k}" aria-pressed="${i===0}" aria-controls="estimate88">
     <img src="${art(k)}" loading="lazy" alt=""><span class="name88">${careNames[i]}</span>
     ${ink88}
    </button>`).join('')}</div>
    <div aria-live="polite" id="estimate88" class="b27-estimate">${parts('C0')}</div>
    ${refs([['cer',t('Uline cartons','Uline 纸箱')],['pad',t('Foam','泡沫衬垫')],['rent','Public Storage'],['shop','Mannon Metal Works'],['steel',t('Steel stock','扁钢')]])}
   </div>`
 }
 // Calibration is a design calculation. The Unity build starts with a fixed grant.
 const interval=2500 // dollars in $25 increments, stored as integer cents
 const assigned=[
  {key:'C',months:3,loan:true},
  {key:'G',months:4,loan:false},
  {key:'J',months:3,loan:true}
 ]
 const rewrap=k=>sum(plans[k].now.filter(([id])=>['paper','sep','film','tape'].includes(id)).map(([id,n])=>charge(id,n)))
 const planCost=(work,k)=>bill(k)+rent(k)*work.months+(work.loan?rewrap(k):0)+bill(k,'later')
 // A complete price function allows shared charges to depend on the whole plan.
 function calibrate(options,price,step){
   if(!Number.isSafeInteger(step)||step<1||!options.length||options.some(o=>!o.length))
     throw new RangeError('Provide at least one option per work and a positive budget step.')
   const cartesian=options.reduce((rows,opts)=>rows.flatMap(r=>opts.map(o=>[...r,o])),[[]])
   const rows=cartesian.map(keys=>({keys,total:price(keys),min:[]}))
   if(rows.some(r=>!Number.isSafeInteger(r.total)||r.total<0))
     throw new RangeError('Plan costs must be nonnegative integer cents.')
   // Within a group only work i differs. Remember the lowest full cost
   // attainable by revising that work, including any change in shared fees.
   const groups=options.map((_,i)=>{
     const buckets=new Map()
     for(const row of rows){
       const k=JSON.stringify(row.keys.filter((_,j)=>j!==i))
       if(!buckets.has(k))buckets.set(k,[])
       buckets.get(k).push(row)
     }
     const lists=[...buckets.values()]
     for(const list of lists){
       list.sort((a,b)=>a.total-b.total)
       for(const row of list)row.min[i]=list[0].total
     }
     return {i,lists,n:sum(lists.map(l=>l.length*(l.length-1)/2))}
   }).filter(g=>g.n>0)
   // Equal weight per work, then per pair within that work. Integer counts
   // keep tied scores exact. Fixed works contribute costs but have no pairs.
   const gcd=(a,b)=>b?gcd(b,a%b):a
   const unit=groups.reduce((a,g)=>a/gcd(a,g.n)*g.n,1)
   const denominator=unit*groups.length
   if(!Number.isSafeInteger(denominator))throw new RangeError('Comparison table too large.')
   // Each group fixes every work except i. Intervals can be aggregated
   // without materializing pairs or trying every possible budget.
   const events=new Map(rows.map(r=>[r.total,{conflicts:0,byWork:options.map(()=>0)}]))
   for(const {i,lists,n} of groups){
     const weight=unit/n
     for(const list of lists){
       const edges=new Map()
       function edge(cash){
         if(!edges.has(cash))edges.set(cash,{fits:0,repair:0})
         return edges.get(cash)
       }
       for(const option of list){
         const cost=option.total
         const other=Math.min(...option.min.filter((_,j)=>j!==i))
         edge(cost).fits++
         // Preserve this option, changing at most one other work.
         // It needs that change only on [other, cost).
         if(other<cost){
           edge(other).repair++
           edge(cost).repair--
         }
       }
       let fits=0,repair=0,prevSplit=0,prevResolved=0
       for(const [cash,delta] of [...edges].sort(([a],[b])=>a-b)){
         fits+=delta.fits
         repair+=delta.repair
         // Each affordable alternative pairs with every over-budget one.
         // Only the repairable subset contributes to the weighted score.
         const split=fits*(list.length-fits)
         const resolved=fits*repair
         const change=events.get(cash)
         change.conflicts+=weight*(split-prevSplit)
         change.byWork[i]+=weight*(resolved-prevResolved)
         prevSplit=split
         prevResolved=resolved
       }
     }
   }
   const edges=[...events.keys()].sort((a,b)=>a-b)
   let conflicts=0
   const cumulative=options.map(()=>0)
   const series=edges.map((cash,index)=>{
     const delta=events.get(cash)
     conflicts+=delta.conflicts
     delta.byWork.forEach((value,i)=>{cumulative[i]+=value})
     const resolved=sum(cumulative)
     return {cash,end:edges[index+1]??Infinity,split:denominator?conflicts/denominator:0,
       shares:cumulative.map(n=>denominator?n/denominator:0),
       recover:conflicts?resolved/conflicts:null,score:denominator?resolved/denominator:0}
   })
   const at=cash=>{
     const idx=series.findLastIndex(s=>s.cash<=cash)
     const snapshot=series[idx]||{split:0,recover:null,score:0}
     return {...snapshot,cash,count:rows.filter(r=>r.total<=cash).length}
   }
   // Test the first permitted tier in each constant-score interval. Skip
   // intervals without a tier. For equal positive scores pick the lower tier.
   let choice=null,top=0,best=0,peakRanges=[]
   for(const {cash,end,score} of series){
     if(score>top){top=score;peakRanges=[]}
     if(score>0&&score===top){
       const previous=peakRanges.at(-1)
       if(previous&&previous[1]===cash)previous[1]=end
       else peakRanges.push([cash,end])
     }
     const tier=Math.ceil(cash/step)*step
     if(tier<end && score>best){choice=tier;best=score}
   }
   return {count:rows.length,comparisons:sum(groups.map(g=>g.n)),at,choice,peakRanges,top,series,
     countWith:(i,key,cash)=>rows.filter(row=>row.keys[i]===key&&row.total<=cash).length}
 }
 const costFor=keys=>charge('admin')+sum(keys.map((k,i)=>planCost(assigned[i],k)))
 const methods=assigned.map(w=>Object.keys(plans).filter(k=>k[0]===w.key).sort())
 const study=calibrate(methods,costFor,interval)
 const workTitles=['Care','Giverny, Missouri','Her Body Was There Before I Found It']

 function budgetRule53(){
   const sourceLink=`<a href="https://sites.cc.gatech.edu/classes/AY2006/cs4455_spring/documents/sz-unit11.pdf#page=7" target="_blank" rel="noopener noreferrer">${t('meaningful play','有意义的游戏体验')}</a>`
   const B='<i>B</i>',T='<i>T</i>',R='<i>R</i>',score=`<i>S</i>(${B})`
   const star=`${B}<sup>∗</sup>`
   const measure=`<i>P</i><sub>${B}</sub>`
   const trade=`${measure}(${T})`,recover=`${measure}(${R} | ${T})`
   const maximum=`<span class="opt53"><span>arg max</span><sub>${B}</sub></span>`
   const row=(key,meaning)=>`<tr><th scope="row">${key}</th><td>${meaning}</td></tr>`
   return `<p>${t('At the beginning of each round, visitors receive a shared budget to cover the packing, storage and reinstallation of several artworks.','每轮体验开始时，观众会获得一笔由多件作品共用的预算，用于支付从撤展打包、仓储到再次展出的各项费用。')}</p>
    <h4>${t('Design rationale','设计思路与依据')}</h4>
    <p>${t('I wanted the budget to create a sense of financial pressure while leaving visitors enough freedom to decide which works to prioritize.','我希望这笔预算既能让观众感受到艺术家面临的经济压力，也能为他们留下足够的空间，自主决定优先保护哪些作品。')}</p>
    <p>${t(`Drawing on Katie Salen and Eric Zimmerman’s concept of <em>${sourceLink}</em>, I focused on three qualities of the experience.`,`受 Katie Salen 和 Eric Zimmerman 提出的「${sourceLink}」启发，我在预算设计中着重考虑了三个方面。`)}</p>
    <dl class="goals53">
     <dt>${t('Autonomy','自主性')}</dt><dd>${t('Visitors establish their own preservation priorities.','观众能够依据自己的偏好决定作品的保存优先级。')}</dd>
     <dt>${t('Challenge','挑战性')}</dt><dd>${t('Financial constraints require them to reconsider their decisions.','有限的经费促使观众重新权衡原有计划。')}</dd>
     <dt>${t('Engagement','投入度')}</dt><dd>${t('Redistributing resources gives them a reason to explore alternative outcomes.','重新分配资源的可能性鼓励观众尝试不同方案，探索不同结果。')}</dd>
    </dl>
    <h4>${t('Developing the model','预算模型的建立')}</h4>
    <p>${t('I developed a model that estimates a suitable starting budget based on the preservation costs of the selected artworks.','我根据每轮所选作品及其不同保存方案的费用，建立了一个用于推算起始预算的模型。')}</p>
    <p>${t('I focused on situations where changing one decision exceeds the budget, yet adjusting another allows visitors to retain their preferred choice.','在这一过程中，我尤其关注一种情形。当改变一项决定导致整体超支时，观众仍有机会通过调整另一件作品的保存方案，保留自己原本希望做出的选择。')}</p>
    <div class="equations53">
     <div class="math53" role="math" aria-label="${t('The budget score equals the probability of a trade-off times the probability that one revision resolves it, given a trade-off.','预算得分等于出现取舍的概率，乘以出现取舍后能通过一次调整解决的条件概率。')}">
      <span>${score}</span><span>=</span><span>${trade}</span><span>×</span><span>${recover}</span>
     </div>
     <div class="math53" role="math" aria-label="${t('B star is one of the budgets B that maximize S of B.','选定的起始预算 B 星属于使得分最高的预算集合。')}">
      <span>${star}</span><span>∈</span>${maximum}<span>${score}</span>
     </div>
    </div>
    <table class="legend53">
     <thead><tr><th scope="col">${t('Notation','符号')}</th><th scope="col">${t('Meaning','含义')}</th></tr></thead>
     <tbody>
      ${row(B,t('The starting budget under consideration.','待评估的起始预算。'))}
      ${row(trade,t('The probability <i>P</i> that only one of two plans fits budget <i>B</i>. This creates a trade-off <i>T</i>.','预算为 <i>B</i> 时发生取舍 <i>T</i> 的概率 <i>P</i>。此时两套方案中只有一套在预算内。'))}
      ${row(recover,t('Given a trade-off <i>T</i>, the probability of resolving it <i>(R)</i> by revising one other work’s plan.','竖线表示给定条件。出现取舍 <i>T</i> 后，调整另一件作品的方案就能补足差额（<i>R</i>）的概率。'))}
      ${row(score,t('The weighted share of comparisons with a resolvable trade-off. The score is zero if no trade-offs arise.','所有比较中，出现取舍且能通过一次调整化解的加权比例。没有取舍时，得分为零。'))}
      ${row(star,t('The chosen budget. The symbol ∈ means it belongs to the set of budgets with the highest score, given by arg max.','选定的起始预算。arg max 找出得分最高的所有预算，∈ 表示所选金额属于这个集合。'))}
     </tbody>
    </table>`
 }

 const pct54=n=>(100*n).toFixed(2)+'%'
 function interval54(){
   const lo='<i>C</i><sub>L</sub>',hi='<i>C</i><sub>H</sub>'
   return `<p class="interval90">${t('For each comparison, I found the budget range where one adjustment could close the gap. I gave each artwork equal weight and used a weighted interval sweep to find where those ranges overlapped most.','我先求出每组比较中能通过一次调整补足差额的预算区间，再用加权区间扫描法找出得分最高的范围。每件作品权重相同，各区间在同一预算下的权重之和就是得分。')}</p>
    <figure class="bounds54">
     <div class="math53" role="math" aria-label="${t('B is at least the larger of C low and C high minus delta C, and less than C high.','预算 B 至少达到较低总费用，且足够支付调整后的较高方案，但仍低于调整前的较高总费用。')}">
      <span>max(${lo}, ${hi} − Δ<i>C</i>)</span><span>≤</span><span><i>B</i></span><span>&lt;</span><span>${hi}</span>
     </div>
     <figcaption>
      <span>${lo} ${t('and','和')} ${hi}</span><span>${t('The lower and higher totals when only one work’s packing method changes.','仅改变一件作品的包装方式时，两个组合中较低和较高的总费用。')}</span>
      <span>Δ<i>C</i></span><span>${t('The largest saving possible by revising one other work’s plan.','调整另一件作品的方案最多能省下的费用。')}</span>
     </figcaption>
    </figure>`
 }
 // Cumulative heights are the weighted interval overlaps for the three works.
 // Keep all price boundaries in cents. The cursor alone snaps to playable tiers.
 function sweep54(){
   const {series,choice,at,top}=study
   const tick=interval*8
   const min=Math.floor(series[0].cash/tick)*tick
   const max=Math.ceil(series[series.length-1].cash/tick)*tick
   const scale=Math.ceil(top*20)*5
   const x=b=>100*(b-min)/(max-min),y=s=>100-10000*s/scale
   const line=i=>{
     let path='M0 100'
     for(const p of series){
       const height=sum(p.shares.slice(0,i+1))
       path+='H'+x(p.cash).toFixed(4)+'V'+y(height).toFixed(4)
     }
     return path+'H100'
   }
   const ticks=Array.from({length:1+(max-min)/tick},(_,k)=>k*tick+min)
   const yTicks=Array.from({length:1+Math.floor(scale/10)},(_,k)=>k*10)
   const result=at(choice)
   const names=workTitles
   return `<figure class="sweep54" style="--px:${x(choice)}%;--py:${y(result.score)}%">
     <figcaption>${t('How each work contributes to the score','各件作品对预算得分的贡献')}</figcaption>
     <ul class="inks54">${names.map((name,i)=>`<li class="ink54-${i}"><cite>${name}</cite></li>`).join('')}</ul>
     <div class="chart54" data-scale="${scale}">
      <div class="board54" aria-hidden="true">
       ${yTicks.map(v=>`<span class="h54" style="bottom:${v*100/scale}%"><span>${v}%</span></span>`).join('')}
       ${ticks.map(v=>`<span class="v54${v===max?' last54':''}" style="left:${x(v)}%">${whole(v)}</span>`).join('')}
       <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        ${names.map((_,i)=>`<path class="ink54-${i}" d="${line(i)}V100H0Z"/>`).reverse().join('')}
        <path d="${line(names.length-1)}" vector-effect="non-scaling-stroke" fill="none" stroke="var(--ate-ink)" stroke-width="1.3"/>
       </svg>
       <span class="needle54"></span><span class="pin54"></span>
       <span class="read54"><b>${whole(choice)}</b><span>${pct54(result.score)}</span></span>
      </div>
      <input type="range" class="trace54" min="${min}" max="${max}" value="${choice}" step="${interval}"
       aria-label="${t('Explore the budget score in dollars','查看不同美元预算对应的得分')}"
       aria-valuetext="${whole(choice)}, ${pct54(result.score)}" aria-describedby="caption54">
     </div>
     <div class="caption54" id="caption54">${t('Drag to compare budgets. The three bands add up to the score.','横向拖动可比较不同预算。三个色带的总高度代表预算得分。')}</div>
    </figure>`
 }
 function bindSweep54(el,listen){
   const input=el.querySelector('.trace54')
   if(!input)return
   const board=input.closest('.chart54'),max=+input.max,min=+input.min,scale=+board.dataset.scale
   const tag=board.querySelector('.read54')
   function show(budget){
     const point=study.at(budget),pos=(budget-min)/(max-min)
     input.value=budget
     board.style.setProperty('--px',100*pos+'%')
     board.style.setProperty('--py',(100-10000*point.score/scale)+'%')
     tag.firstElementChild.textContent=whole(budget)
     tag.lastElementChild.textContent=pct54(point.score)
     input.setAttribute('aria-valuetext',whole(budget)+', '+pct54(point.score))
   }
   function reset(){show(study.choice)}
   listen(input,'input',()=>show(+input.value))
   listen(input,'pointermove',e=>{
     if(e.pointerType!=='mouse'||e.buttons)return
     const bounds=input.getBoundingClientRect()
     const p=Math.min(1,Math.max(0,(e.clientX-bounds.left)/bounds.width))
     show(min+interval*Math.round(p*(max-min)/interval))
   })
   listen(input,'pointerleave',e=>{if(e.pointerType==='mouse'&&!e.buttons)reset()})
   listen(input,'blur',reset)
   listen(input,'keydown',e=>{if(e.key==='Escape')reset()})
 }
 function impact54(){
   return `<h4 class="implications90">${t('Design implications','设计启示')}</h4>
    <p>${t('A shared budget allows visitors with different priorities to arrive at different exhibitions. The possibility of reconsidering earlier decisions encourages experimentation and gives visitors greater ownership of the outcome.','相同的预算可以产生截然不同的展览结果。观众能够依据自己的偏好反复调整保存方案，在探索不同可能性的过程中，逐渐形成对作品去留的自主判断。')}</p>
    <p>${t('Yet even a carefully balanced budget cannot guarantee that every work will survive intact. I wanted visitors to experience the difficulty of deciding which losses they could accept when preserving something they value.','然而，即使经过周密的安排，也很难让所有作品都完好如初。我希望观众能够亲身体会，当有限的资源无法满足自己的期待时，决定哪些损失可以接受、哪些部分必须尽力保留，究竟意味着什么。')}</p>`
 }
 function applied53(){
   const {choice,at,peakRanges}=study
   if(choice===null)return ''
   const result=at(choice)
   const peak=peakRanges.find(([lo,hi])=>choice>=lo&&choice<hi)
   const onlyTier=peak&&peakRanges.length===1&&choice+interval>=peak[1]
   const amounts=[result.split,result.recover,result.score].map(pct54)
   const level=whole(choice)
   const combinations=`<strong>${study.count}</strong>`
   const finding=onlyTier?t(
    `The model identified <strong>${level}</strong> as the starting budget that maximized the weighted proportion of resolvable trade-offs within the available budget increments.`,
    `在设定的预算档位中，<strong>${level.slice(1)} 美元</strong>能够使上述既需要取舍、又有机会通过重新决策化解的情形出现得最为频繁。`):
    t(`I chose the lowest ${whole(interval)} increment with the highest score.`,`按 ${whole(interval)} 一档，我选取得分最高的最低金额。`)
   return `${interval54()}
    <h4>${t('Applying the model','模型应用')}</h4>
    <p>${t(`I applied the model to <i>${workTitles[0]}</i>, <i>${workTitles[1]}</i> and <i>${workTitles[2]}</i>, comparing ${combinations} combinations of preservation methods over four months.`,`我将这一模型应用于《${workTitles[0]}》《${workTitles[1]}》和《${workTitles[2]}》，比较了四个月内的 ${combinations} 种保存方案组合。`)}</p>
    ${sweep54()}
    <div class="example53">
     <div class="numbers53" role="math" aria-label="${t(`S of ${level} is approximately ${amounts[0]} times ${amounts[1]}, or ${amounts[2]}.`,`预算 ${level} 的得分约为 ${amounts[0]} 乘以 ${amounts[1]}，即 ${amounts[2]}。`)}">
      <span><i>S</i>(${choice/100})</span><span>≈</span><span>${amounts[0]}</span><span>×</span><span>${amounts[1]}</span><span>≈</span><strong>${amounts[2]}</strong>
     </div>
     <span class="answer53"><i>B</i><sup>∗</sup> = ${level}</span>
    </div>
    <p class="finding56">${finding}</p>
    ${onlyTier?`<p class="range90">${t(`Peak range ${usd(peak[0])}–${usd(peak[1]-1)}. Budget increments of ${whole(interval)}.`,`得分最高的区间为 ${usd(peak[0])} 至 ${usd(peak[1]-1)}，预算按 ${whole(interval)} 一档设定。`)}</p>`:''}
    ${impact54()}`
 }
 function calibrationStudy(){
   return `<div class="lab-block b27-trial" id="grant44">
    <h3>${t('Setting the starting budget','起始预算的设定')}</h3>
    ${budgetRule53()}
    ${applied53()}
   </div>`
 }

 function laborStudy(){
   return `<div class="lab-block b27-labor" id="labor44">
    <h3>${t('The cost of unpaid labor','账单之外的劳动')}</h3>
    <p>${t(`Visitors can hire help or do the work themselves. When money is tight, doing it themselves can seem like an easy way to keep more work.`,`观众可以雇人协助，也可以自己动手。经费紧张时，自己承担这些工作似乎就能省下钱来，多保留几件作品。`)}</p>
    <div class="labor66"><figure class="labor45">
     <div class="loan46"><div class="frame46">
      <img src="/assets/after/visit/loan.jpg" width="960" height="540" alt="${t('The installation screen in VR. A circle marks “Do it ourselves” beside the option to hire help.','VR 布展界面。圈出的“自己动手”与右侧的“雇人完成”并列。')}" loading="lazy">
      <svg aria-hidden="true" viewBox="0 0 960 540" fill="none">
       <path d="M655 227C613 208 514 213 507 245C499 282 636 293 668 261C688 241 658 216 611 213" stroke="#b23d1e" stroke-width="3.3" stroke-linecap="round"/>
      </svg>
     </div></div>
     <figcaption>${t('The game shows the same job in hours for the artist and in dollars for hired help.','同一项工作，自己做按工时记录，雇人做按费用记录。')}</figcaption>
    </figure>
    <div><p>${t(`At the end, I show the artist’s unpaid hours alongside the cash spent. Time spent packing and installing work could have gone toward making new work, earning income or caring for others.`,`结算时，我将艺术家的无偿工时与现金支出并列呈现。花在包装和布展上的时间，原本也可以用来创作、谋生或照顾家人。`)}</p>
    <p class="take45">${t(`Two artists with the same budget may have very different amounts of time to spare. That difference can determine whose work makes it back into a gallery.`,`即使预算相同，两位艺术家能腾出的时间也可能相差很大。这种差异可能决定谁的作品还有机会回到展厅。`)}</p></div></div>
   </div>`
 }
 function render(){return `<div class="budget27" translate="no">${example()}${calibrationStudy()}${laborStudy()}</div>`}
 function mount(root,listen){
   const el=root.querySelector('.budget27')
   bindSweep54(el,listen)
   const motion=matchMedia('(prefers-reduced-motion: reduce)')
   function bind(attr,selector,view){
     const buttons=[...el.querySelectorAll('['+attr+']')],out=el.querySelector(selector)
     buttons.forEach(btn=>listen(btn,'click',()=>{
       if(btn.getAttribute('aria-pressed')==='true')return
       buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
       out.innerHTML=view(btn.getAttribute(attr))
       if(!motion.matches)out.animate([{opacity:.44,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:270})
     }))
   }
   bind('data-price27','.b27-estimate',parts)
 }
 window.ATEbudget256={render,mount}
})()

