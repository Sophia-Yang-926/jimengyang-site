// Private portfolio. Read-only demonstrations of the Quest 2.5.6 interaction rules.
// The short film strip and the two diagrams operate independently of packing and budget choices.
(() => {
'use strict'
const zh = false
const t = (en,cn) => zh?cn:en
const media='/after-the-exhibition/demo/media/'
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b))
const step=(a,b,v)=>{const k=clamp((v-a)/(b-a));return k*k*(3-2*k)}
function group(key,name,values,selected){
 return `<div class="lab-menu" role="group" aria-label="${name}">${values.map((s,i)=>`<button type="button" data-${key}="${i}" aria-pressed="${i===selected}">${key==='tmethod'?'<img loading="lazy" alt="" src="'+media+'g'+i+'.webp">':key==='troom'?'<img alt="" loading="lazy" src="/assets/after/research/room'+i+'.jpg">':''}<span>${s}</span></button>`).join('')}</div>`
}
const making=`<div class="lab-block ate-tech tech-grip" translate="no">
 <div class="tech-row">
  <figure class="tech-pry">
   <video muted playsinline preload="metadata" poster="${media}pack-g1.webp" src="${media}pack-g1.mp4" aria-label="${t('A staple lifter rocks against the stretcher of Giverny, Missouri','起钉器抵在《Giverny, Missouri》的木框上撬起画钉')}"></video>
   <figcaption><i>Giverny, Missouri</i><span>${t('Unity animation study','Unity 动画研究')}</span></figcaption>
   <div class="tech-frame-fallback" hidden>${t('The diagram follows the controller input. The video is unavailable.','视频暂时无法加载，可用下方控制项查看撬杆动作。')}</div>
  </figure>
  <div>
   ${group('tgrip',t('Controller input','手柄输入'),[t('Press down','向下压'),t('Turn the wrist','转动手腕')],0)}
   <div class="ed-tool-print" data-tool-diagram></div>
   <div class="tech-reading"><label for="ate-pry"></label><output for="ate-pry"></output></div>
   <input id="ate-pry" type="range" min="0" max="120" value="48" step="1">
   <p class="ate-small tech-result" aria-live="off"></p>
   <p class="lever45">${t('The lifter pivots against the stretcher, raising the staple as the handle moves down. Visitors can press down or turn their wrist. I use the first deliberate movement to drive the lever so that a natural twist during a press does not count twice.','起钉器以木框为支点，手柄下压时，前端向上撬起画钉。观众可以下压手柄，也可以转动手腕。我用先达到触发阈值的动作控制撬杆，避免把下压时自然伴随的转腕重复计入行程。')}</p>
  </div>
 </div>
 <p class="ate-small v26-insight">${t('A brief pulse in the controller signals that the staple is loose. The handle has to move back past a second threshold before the next pulse, so a slight tremor cannot trigger it twice.','画钉松动时，手柄会短振一次。只有当手柄回到复位阈值以内，才能再次触发振动，避免轻微的手部颤动造成重复反馈。')}</p>
</div>`
const methods=[t('Stretched','保留内框'),t('Stored flat','平放'),t('Rolled','卷存')]
const rooms=[t('Basement','地下室'),t('Shared unit','分租室内仓'),t('Art storage','专业艺术仓')]
const damage=`<div id="ate-condition" class="lab-block compare28" translate="no">
 <p class="c28-brief">${t('Humidity also affects the tension across a painting. As the <a target="_blank" rel="noopener noreferrer" href="https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/keying-out-paintings.html">canvas, ground and paint</a> absorb or release moisture, the layers expand and contract unevenly. I compared the same lower edge of <i>Giverny, Missouri</i> after four months in each room.','湿度变化也会影响画布的张力。<a target="_blank" rel="noopener noreferrer" href="https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/keying-out-paintings.html">布基、底料和颜料层</a>吸湿或失水时，松紧程度的变化并不同步。我将《Giverny, Missouri》按三种方式存放四个月，比较在不同环境中取出后，画布下缘同一位置的起伏。')}</p>
 <div class="c28-board">
 <div class="c28-rooms" role="group" aria-label="${t('Change storage for all three studies','同时切换三种方案的仓储环境')}">${rooms.map((name,i)=>`<button type="button" aria-pressed="${i===0}" data-troom="${i}">${name}</button>`).join('')}</div>
 <div class="c28-strip">${methods.map((name,i)=>`<div class="canvas43" data-panel28="${i}">
 <div class="heading43"><span>${name}</span><strong data-c28peak></strong></div>
 <img data-finish src="${media}g${i}.webp" alt="${name}" loading="lazy" width="480" height="248">
 <svg class="c28-mesh" role="img" viewBox="0 40 600 245" preserveAspectRatio="xMidYMid meet"><g data-tmesh></g></svg>
 </div>`).join('')}</div>
 <div class="c28-key">
  <span>${t('Each packing method is paired with the simulated surface after hanging. The red line follows the same section in all three meshes. Heights are exaggerated and labeled at the peak.','每种存放方式都配有重新悬挂后的画布网格。红线标出同一截面，数值为该处的模拟最大起伏。纵向按同一比例放大。')}</span>
 </div>
 <p class="c28-observation" aria-live="polite"></p>
 </div>
</div>`

// Translation of CanvasImprint.cs, Forward(path, load, true, x, y). All coordinates are metres.
// The sample follows ReturnWeave.cs before optional local refastening and retouching.
const {sin,cos,round,max,min}=Math
const g=z=>Math.exp(-z*z)
function forward(path,load,x,y){
 const low=.3302+y,high=.3302-y,right=.6858-x,left=.6858+x
 const d=min(low,high,right,left)
 if(d<=0||(!path&&!load))return 0
 const rim=step(.001,.019,d)
 const along=left+.0018*sin(54*x)+.0027*sin(18*x)
 const tie=along-.0508*round(along/.0508)
 const arc=g(tie/(.011+.19*low))
 const scallop=g((low-.028)/.030)*(.25+.47*arc+.14*cos(x*35+2*low))*(.83+.16*sin(16*x+cos(29*x)))
 const fold=.00105*g((d-.017)/.009)*(.68+.32*sin(x*21+y*31))
 const hand=.00275*scallop*g((x-.258)/.475)+fold+.0016*g((right-.74*low-.013)/.046)*g((low-.038)/.125)
 let roll=.004*g((x-.294+.32*low)/.096)*g(low/.385)
      +.0046*g((x-.505+.52*low)/.055)*g((low-.053)/.186)
      +.0021*g((x+.469-.13*high)/.095)*g(high/.462)
      +.00087*sin(29*x-4*low)*g((x-.38)/.37)*g(low/.34)
 if(path===2&&low<.14){
  const centre=.4572+.009*sin(low*22),across=(x-centre)/.0254
  const arch=max(0,1-across*across),lap=g((low-.022)/.024)
  roll*=1-.65*lap*g((x-centre)/.062)
  roll+=.00495*arch*arch*lap
 }
 const damp=.0047*g((x-.126+.32*low)/.165)*g((low-.087)/.073)
   +.0034*g((right-.056)/.058)*g((low-.217)/.139)
   +.0027*g((left-.087)/.082)*g((high-.206)/.112)
   +.0019*cos(39*x+5*low+.7*cos(7*x))*g((x-.36)/.39)*g((low-.098)/.142)
 const set=path===0?0:hand+(path===2?roll:0)
 return rim*max(0,(path===0?.43:1)*load*damp+set)
}
function projection(method,room){
 // As in SurfaceStudies.cs, Factor28(4) = 1.55. Same site throughout with no loan.
 const load=[1,.42,0][room]*1.55
 const point=(i,row)=>{
  const x=-.6858+1.3716*i/256,low=row*.0055,z=forward(method,load,x,low-.3302)
  return [30+i*1.77+row*2.5,265-i*.117-row*4.12-z*9900,z]
 }
 const pstr=([x,y])=>x.toFixed(1)+' '+y.toFixed(1)
 const indices=Array.from({length:257},(_,i)=>i)
 const lines=Array.from({length:35},(_,r)=>indices.map(i=>point(i,r)))
 const result=[]
 for(let row=34;row>=0;--row){
  const line=lines[row]
  if(row<34){
   const prev=lines[row+1]
   const corners=line.map(pstr).join(' L')+' L'+prev.slice().reverse().map(pstr).join(' L')
   result.push(`<path fill="#fbfaf6" stroke="none" d="M${corners} Z"/>`)
   const trans=indices.filter(i=>i%4===0).map(i=>'M'+pstr(line[i])+' L'+pstr(prev[i])).join('')
   result.push(`<path d="${trans}" stroke="#7c918e" stroke-width=".72"/>`)
  }
  result.push(`<path fill="none" stroke="${row===4?'#a64023':'#193b52'}" stroke-width="${row===4?'2.2':row===0||row===34?'1.5':'.8'}" d="M${line.map(pstr).join(' L')}"/>`)
 }
 // A continuous indicator on a section 22 mm above the rail.
 const peak=lines[4].reduce((a,b)=>b[2]>a[2]?b:a)
 const [x,y,h]=peak
 const px=h>0?x:lines[4][128][0],py=h>0?y:lines[4][128][1]
 result.push(`<path d="M${px} ${py}V${Math.max(48,py-73)}" stroke="#ac4526" stroke-dasharray="3 4" stroke-width="1.5" fill="none"/>
 <circle cx="${px}" cy="${py}" r="6.3" stroke="#fff" stroke-width="2" fill="#a64023"/>`)
 return {svg:result.join(''),height:(1000*h).toFixed(1)}
}
function setup(root,listen,cleanups){
 const $=s=>root.querySelector(s)
 function bind(name,select){
  const btns=[...root.querySelectorAll('[data-'+name+']')]
  btns.forEach((btn,i)=>listen(btn,'click',()=>{
   if(btn.getAttribute('aria-pressed')==='true')return
   btns.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
   select(i)
  }))
 }
 const slider=$('#ate-pry')
 if(slider){
  const video=$('.tech-pry video'),label=$('.tech-reading label'),readout=$('.tech-reading output')
  const diagram=$('[data-tool-diagram]')
  let wrist=0,latched=false,drawn=0,frame=0
  function seek(){
   drawn=0
   if(video.readyState>=1&&Number.isFinite(video.duration))video.currentTime=(frame+.3)/15
  }
  function update(){
   // One stroke from rest, using the first 16 samples of the packing study (15 fps).
   const a=Number(slider.value),raw=wrist?clamp((a-7)/24):a/120
   if(latched?raw<.84:raw>=.94)latched=!latched
   const u=latched?1:raw,clock=3.84+1.84*u
   const leverAngle=19.2*step(3.94,5.1,clock),angle=leverAngle*Math.PI/180
   const lift=9.25*sin(angle)-.54*(1-cos(angle))
   diagram.innerHTML=window.ATEgesture.lever(leverAngle,lift,u)
   slider.style.setProperty('--done',100*a/Number(slider.max)+'%')
   frame=clamp(round(u*15),0,15)
   if(!drawn)drawn=requestAnimationFrame(seek)
   const reading=wrist?a+'°':(a/10).toFixed(1)+' cm'
   readout.textContent=reading
   slider.setAttribute('aria-valuetext',reading)
   $('.tech-result').textContent=t('Crown lift '+lift.toFixed(1)+' mm','钉冠抬升 '+lift.toFixed(1)+' 毫米')+
     (latched?t('　Controller vibrates','　手柄短振'):wrist&&a<=7?t('　No response within 7°','　未超出 7° 容差'):'')
  }
  function setInput(i){
   wrist=i;latched=false
   label.textContent=wrist?t('Wrist rotation','转动手腕'):t('Downward movement','向下移动')
   slider.max=wrist?'31':'120';slider.value=wrist?'0':'48'
   update()
  }
  listen(slider,'input',update);listen(video,'loadedmetadata',update)
  listen(video,'error',()=>{$('.tech-frame-fallback').hidden=false})
  cleanups.push(()=>cancelAnimationFrame(drawn))
  bind('tgrip',setInput)
  setInput(0)
 }
 const board=$('.c28-board')
 if(!board)return
 const strips=[...board.querySelectorAll('[data-panel28]')]
 const memo=new Map()
 const notes=[
  t('In the damp basement, even the stretched canvas develops a slight ripple. On the rolled canvas, the bend from the tube adds to the uneven tension.','在潮湿的地下室里，保留内框的画布也出现轻微起伏。卷存的画布还保留了绕筒形成的弧度，重绷后起伏更明显。'),
  t('With less exposure to damp, the old fold is still visible on the canvas stored flat. The rolled canvas rises higher between the staples.','受潮程度降低后，平放的画布仍能看到旧折边。卷存的画布在画钉之间隆起得更高。'),
  t('With humidity held steady in the model, the remaining ridges come from taking the canvas off its stretcher and rolling it.','模拟中温湿度保持稳定，剩下的起伏来自拆框时的折边和卷存时的弯曲。')]
 function show(room){
  strips.forEach((node,method)=>{
   const mesh=node.querySelector('svg'),key=method*3+room
   if(!memo.has(key))memo.set(key,projection(method,room))
   const view=memo.get(key)
   node.querySelector('[data-c28peak]').textContent=view.height+' mm'
   mesh.setAttribute('aria-label',methods[method]+', '+t('peak height ','峰值高度 ')+view.height+' mm')
   mesh.firstElementChild.innerHTML=view.svg
   const contour=mesh.querySelector('[stroke-width="2.2"]')
   if(contour){
    contour.parentNode.appendChild(contour)
    contour.setAttribute('stroke-width','3.1')
    const trace=contour.cloneNode()
    trace.setAttribute('pathLength','100')
    trace.setAttribute('stroke','#ee9958')
    trace.setAttribute('stroke-width','4')
    trace.classList.add('trace28')
    contour.parentNode.appendChild(trace)
   }
  })
  board.querySelector('.c28-observation').textContent=notes[room]
 }
 bind('troom',show);show(0)
}
window.ATETech={making,damage,setup}
})()

