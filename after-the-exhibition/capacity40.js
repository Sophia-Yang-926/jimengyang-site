// Compare one change at a time. Carton dimensions come from the costing model.
// Render just the steel carton, but count every carton in each total.
;(() => {
'use strict'
const zh=false
const t=(en,cn)=>zh?cn:en
const base='/after-the-exhibition/'
const compact=['Nest dome','Stack arches','Flatten arches','Flat strips','No cage']
const choices=[
 [t('Intact cage','完整钢笼')],
 [t('Nest the dome','倒扣笼顶'),t('Unbolting the dome and turning it upside down lets it fit inside the cage. The box is shorter, and the original bolts can be used again.','卸下螺栓，把笼顶倒扣进笼身，便能降低箱高。再次安装时，仍可用原来的螺栓连接。')],
 [t('Stack the arches','叠放弧条'),t('Cutting the welds lets the curved pieces stack. The rings keep the footprint unchanged. Before the next show, the joints have to be welded again.','切开焊点后，弧条可以叠放。保留下来的钢圈决定了箱宽，箱子变矮了，占地却没变。重展前还要重新焊接。')],
 [t('Flatten the arches','压平弧条'),t('The artist pays less by volume and more by floor area. Before the next show, the arches need reshaping or replacing.','按体积计费时月租下降，按占地分摊时月租反而上涨。重展前还得重新弯制或更换弧条。')],
 [t('Straighten all bands','拉直钢带'),t('Straightening the rings as well produces a narrow carton that needs a shelf over a meter long. Rebuilding the cage requires bending and welding the steel again.','把钢圈也拉直后，钢带可以捆成细长的一束，需要一米多长的箱子。重建钢笼时，每一道弧线都要重新弯制，再焊接成形。')],
 [t('Ceramics only','仅留陶件'),t('Giving up the cage removes an entire carton. The three ceramic pieces survive, but showing the installation as a whole would require making a new cage.','放弃钢笼可以省掉一整箱。三件陶作都能保留，但要完整展出这件装置，就得重新制作钢笼。')]
]
function measure(i){
 const packages=window.ATEmaterials.methods['C'+i].packages
 const area=packages.reduce((sum,[w,d,h,n])=>sum+w*d*n,0)/1e6
 const volume=packages.reduce((sum,[w,d,h,n])=>sum+w*d*h*n,0)/1e9
 const carton=packages[1]?.slice(0,3)
 // The game rounds each rent charge to cents. Compare Care on a single account
 // for one occupied month, without account setup or handling.
 const {rent,base,cube}=window.ATEmaterials.catalog
 const shared=Math.round(area/(.3048**2)*rent.cents/120+1e-8)
 const specialist=base.cents+Math.round(volume/(.3048**3)*cube.cents+1e-8)
 return {area,volume,carton,shared,specialist}
}
function render(){
 return `<div class="lab-block" id="storage40" translate="no">
  <h3>${t('How packing changes a work’s footprint','不同包装方式下的仓储占地')}</h3>
  <p>${t('At home or in a rented unit, an artist needs enough floor space for the packed work. I compared one month’s rent under two pricing models. One charges by floor area, the other by volume. For <i>Care</i>, I kept the three ceramic boxes the same and varied the packing of the steel cage.','无论把作品留在家里还是租仓存放，艺术家都得先考虑装箱后要腾出多少地方。我选取按占地面积和按体积计费的两种仓储方案，比较同一件作品每月的租金。以《Care》为例，三件陶作的包装保持不变，只调整钢笼的包装方式。')}</p>
  <p class="cs43-method">${t('With the boxes side by side, I added their base areas to find the footprint. Multiplying each base area by the height of its box and adding the results gave me the total volume.','各箱并排摆放时，箱底面积之和就是总占地。将每个箱底的面积乘以该箱的高度，再相加，就得到总体积。')}</p>
  <div class="cs40">
   <div class="cs40-view">
    <span>${t('Shown to scale','等比例展示')}<span data-hint>${t('Drag to rotate','拖动旋转')}</span></span>
    <button type="button" data-overhead aria-pressed="false">${t('View from above','俯视占地')}</button>
   </div>
   <div class="cs40-tools" role="group" aria-label="${t('Choose how much of the steel cage to keep','选择钢笼的保留方式')}">
    ${choices.slice(1).map(([name],i)=>`<button type="button" data-case="${i+1}" aria-label="${name}" aria-pressed="${i===2}"><img alt="" loading="lazy" src="${base}demo/media/c${i+1}.webp"><span class="cs40-full">${name}</span><span class="cs40-short">${zh?name:compact[i]}</span></button>`).join('')}
   </div>
   <div class="cs40-pair">
    <canvas aria-label="${t('Drag or use the left and right arrow keys to rotate both steel assemblies','拖动或使用左右方向键同步旋转两组钢构件')}" tabindex="0"></canvas>
    <div class="cs40-names"><div>${choices[0][0]}<small data-leftdim></small></div><div><span data-right></span><small data-rightdim></small></div></div>
    <div class="cs40-note">${t('Carton length × width × height in cm','外尺寸按长 × 宽 × 高排列，单位为厘米')}</div>
   </div>
   <div class="cs40-data" aria-live="polite" aria-atomic="true"></div>
   <p class="cs40-finding"></p>
   <p class="cs42-rates">${t('One month for <i>Care</i> alone. Shared rent is $1.20 per ft². Art storage is $145 per account plus $1.45 per ft³. Setup and handling are separate.','按《Care》单独存放一个月估算。分租仓每平方英尺 $1.20。专业仓每个账户月费 $145，另收每立方英尺 $1.45。开户和搬运另计。')} <a href="#project/after-the-exhibition/costs">${t('See the cost model','查看预算设计')}</a></p>
  </div>
 </div>`
}
let pending
function geometry(){
 if(pending)return pending
 const unpack=b=>new Response(new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 pending=new Promise((resolve,reject)=>{
  if(window.ATESteel40){resolve();return}
  const script=document.createElement('script')
  script.src=base+'steel40.js'
  script.onload=resolve;script.onerror=reject;document.head.append(script)
 }).then(()=>Promise.all(window.ATESteel40.map(([v,f])=>Promise.all([unpack(v),unpack(f)]))))
 pending.catch(()=>{pending=null})
 return pending
}
// One orthographic projection for the steel mesh, carton edges and footprints.
function makeRenderer(buffers){
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true})
 if(!gl||!gl.getExtension('OES_element_index_uint'))return null
 const program=gl.createProgram()
 function attach(type,src){
  const sh=gl.createShader(type)
  gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh))
  gl.attachShader(program,sh);gl.deleteShader(sh)
 }
 attach(gl.VERTEX_SHADER,`
 attribute vec3 position, normal;
 uniform vec4 rot;
 uniform vec2 center,scale;
 varying vec3 n;
 vec3 turn(vec3 p){
   float x=p.x*rot.x-p.z*rot.y;
   float z=p.x*rot.y+p.z*rot.x;
   return vec3(x,p.y*rot.z+z*rot.w,z*rot.z-p.y*rot.w);
 }
 void main(){
  vec3 p=turn(position*0.05);
  gl_Position=vec4(center+p.xy*scale,p.z/1400.,1.);
  n=turn(normal);
 }`)
 attach(gl.FRAGMENT_SHADER,`
 precision mediump float;
 varying vec3 n;
 void main(){
  vec3 N=normalize(n);
  float d=max(0.,dot(N,normalize(vec3(-.42,.75,-.52))));
  float r=pow(max(0.,dot(N,normalize(vec3(-.24,.48,-.83)))),14.);
  float rim=pow(1.-abs(N.z),3.);
  gl_FragColor=vec4(vec3(.075,.106,.13)+vec3(.22,.24,.26)*d+.36*r+.14*rim,1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program))
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST)
 const p=gl.getAttribLocation(program,'position'),n=gl.getAttribLocation(program,'normal')
 gl.enableVertexAttribArray(p);gl.enableVertexAttribArray(n)
 const loc=k=>gl.getUniformLocation(program,k),rot=loc('rot'),center=loc('center'),scale=loc('scale')
 function buffer(target,bytes){
  const b=gl.createBuffer()
  gl.bindBuffer(target,b);gl.bufferData(target,bytes,gl.STATIC_DRAW)
  return b
 }
 const states=buffers.map(([v,f])=>[buffer(gl.ARRAY_BUFFER,v),buffer(gl.ELEMENT_ARRAY_BUFFER,f),f.byteLength/4])
 return {canvas,
  begin(w,h,ratio,orientation){
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT)
   gl.uniform4fv(rot,orientation);gl.uniform2f(scale,ratio*2/w,ratio*2/h)
  },
  draw(i,x,y){
   const [v,f,len]=states[i]
   gl.uniform2f(center,x*2/canvas.width-1,1-y*2/canvas.height)
   gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,f)
   gl.vertexAttribPointer(p,3,gl.SHORT,false,12,0);gl.vertexAttribPointer(n,3,gl.SHORT,true,12,6)
   gl.drawElements(gl.TRIANGLES,len,gl.UNSIGNED_INT,0)
  },
  dispose(){for(const [v,f] of states){gl.deleteBuffer(v);gl.deleteBuffer(f)}gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext()}
 }
}
function mount(root,listen,cleanups){
 const section=root.querySelector('#storage40')
 if(!section)return
 const $=s=>section.querySelector(s)
 const canvas=$('canvas'),ctx=canvas.getContext('2d')
 const plan=$('[data-overhead]'),buttons=[...section.querySelectorAll('[data-case]')]
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const rows=choices.map((_,i)=>measure(i)),left=rows[0]
 const dim=box=>box?box.map(v=>(v/10).toFixed(1)).join(' × '):t('No steel carton','无需钢笼包装箱')
 const change=(a,b)=>Math.round(100*Math.abs(a/b-1))
 const format=(a,b)=>a===b?'':(a<b?'−':'+')+change(a,b)+'%'
 let current=3,overhead=false,angle=-.42,tilt=0,manual=false,paused=false
 let raf=0,last=0,phase=0,visible=false,started=false,ended=false,renderer,drag
 const fallback=[]
 function select(i){
  current=i
  const right=rows[i]
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j+1))
  $('[data-leftdim]').textContent=dim(left.carton)
  $('[data-rightdim]').textContent=dim(right.carton)
  $('[data-right]').textContent=choices[i][0]
  const row=(key,label,unit)=>{
   const a=left[key],b=right[key]
   return `<div class="cs40-row"><span>${a.toFixed(3)} ${unit}</span><span>${label}</span><span>${b.toFixed(3)} ${unit} <b>${format(b,a)||t('Same','不变')}</b></span></div>`
  }
  const money=n=>'$'+(n/100).toFixed(2)
  const rentRow=(key,name)=>{
   const a=left[key],b=right[key],delta=b-a
   return `<div class="cs40-row fee42"><span>${money(a)}</span><span>${name}</span><span>${money(b)}<b>${delta?(delta<0?'−':'+')+money(Math.abs(delta)):t('Same','不变')}</b></span></div>`
  }
  $('.cs40-data').innerHTML=`<div class="cs40-totals">${t('Totals for all cartons, stored side by side','整件作品合计，含三箱陶件，均不叠放')}</div>
   ${row('area',t('Floor area','总占地'),'m²')}${rentRow('shared',t('Shared rent','分租仓月租'))}
   ${row('volume',t('Volume','总体积'),'m³')}${rentRow('specialist',t('Art storage','专业仓月租'))}`
  const dv=change(right.volume,left.volume),da=change(right.area,left.area)
  const insight=i===3?t('Flattening the arches cuts volume by '+dv+'% but adds '+da+'% to the footprint.','压平弧条后，总体积减少了 '+dv+'%，占地却增加了 '+da+'%。'):''
  $('.cs40-finding').innerHTML=(insight?`<strong>${insight}</strong> `:'')+choices[i][1]
  draw()
 }
 function draw(){
  if(!visible||ended||!ctx)return
  const ratio=Math.min(2.5,Math.max(1.5,devicePixelRatio))
  const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
  if(!w||!h)return
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.clearRect(0,0,w,h)
  const a=angle*(1-tilt),b=.38+(Math.PI/2-.38)*tilt
  const C=Math.cos(a),S=Math.sin(a),U=Math.cos(b),V=Math.sin(b)
  const pair=[0,current].filter(i=>rows[i].carton)
  const boxes=pair.map(i=>rows[i].carton)
  // Fit the whole turn to the same scale so rotation never looks like a zoom.
  const extent=([x,z])=>Math.hypot(x,z)*(1-tilt)+z*tilt
  const fullWidth=Math.max(...boxes.map(([x,z])=>Math.hypot(x,z)*(1-tilt)+x*tilt))
  const above=Math.max(...boxes.map(box=>box[2]*U+extent(box)*V*.5))
  const below=Math.max(...boxes.map(box=>extent(box)*V*.5))
  const k=Math.min(w*.456/fullWidth,h*.91/(above+below))
  const floor=(h+(above-below)*k)*.5
  renderer?.begin(w,h,k,[C,S,U,V])
  function line(points,color,fill,dash=[],thick=1){
   ctx.beginPath()
   points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
   if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
   if(color){ctx.setLineDash(dash.map(d=>d*ratio));ctx.lineWidth=thick*ratio;ctx.strokeStyle=color;ctx.stroke()}
  }
  const overlay=[]
  for(const i of pair){
   const [x,z,y]=rows[i].carton.map(d=>d/2)
   const cx=i?w*.75:w*.25,cy=floor-y*k*U
   const pos=(l,m,n)=>[cx+(l*C-n*S)*k,cy-(m*U+(l*S+n*C)*V)*k]
   const color=i?'166,69,37':'38,81,101',ink=opacity=>'rgba('+color+','+opacity+')'
   const theCorners=[[-x,-z],[x,-z],[x,z],[-x,z]]
   const vertices=height=>theCorners.map(([l,n])=>pos(l,height,n))
   const bot=vertices(-y),top=vertices(y)
   const side=[-C,S,C,-S]
   const order=[-C-S,C-S,C+S,-C+S]
   const far=order.indexOf(Math.max(...order))
   const dashes=[3,4]
   ctx.save()
   ctx.beginPath();ctx.rect(cx-w*.246,0,w*.492,h);ctx.clip()
   line(bot,null,ink(.115+.08*tilt))
   for(let l=-x+100;l<x;l+=100)line([pos(l,-y,-z),pos(l,-y,z)],ink(.19),null,[],.65)
   for(let n=-z+100;n<z;n+=100)line([pos(-x,-y,n),pos(x,-y,n)],ink(.19),null,[],.65)
   for(let j=0;j<4;j++){
    const m=(j+1)%4
    if(side[j]>0)line([bot[j],bot[m],top[m],top[j]],null,ink(.037+.035*side[j]))
    line([bot[j],bot[m]],ink(.8),null,side[j]>0&&tilt<.9?dashes:[],1.15)
    if(tilt<.98)line([bot[j],top[j]],ink(j===far?.36:.55),null,j===far?dashes:[],.9)
   }
   ctx.restore()
   overlay.push(()=>line([...top,top[0]],ink(.72),null,[],1))
   if(renderer){renderer.draw(i,cx,cy);continue}
   const photo=fallback[i]
   if(photo?.naturalWidth&&tilt<.5){
    const s=Math.min(w*.36,Math.max(x,z,y)*k*2.12,h*.87)
    ctx.drawImage(photo,cx-s/2,cy-s/2,s,s)
   }
  }
  if(renderer)ctx.drawImage(renderer.canvas,0,0)
  overlay.forEach(fn=>fn())
  if(!rows[current].carton){
   ctx.fillStyle='#745e52';ctx.font='italic '+Math.round(Math.min(24*ratio,w*.038))+'px Georgia,serif'
   ctx.textAlign='center';ctx.fillText(t('No cage','未保留钢笼'),w*.75,h*.5)
  }
 }
 function animate(now){
  raf=0
  if(ended||!visible||document.hidden)return
  const dt=Math.min(65,now-last||16)
  let more=false
  if(Math.abs(tilt-Number(overhead))>.001){
   tilt+=(Number(overhead)-tilt)*(reduced.matches?1:1-Math.exp(-dt/92))
   if(Math.abs(tilt-Number(overhead))<.001)tilt=Number(overhead)
   more=tilt!==Number(overhead)
  }else if(!overhead&&!manual&&!paused&&!reduced.matches&&renderer){
   if(dt<34){wake();return}
   phase+=dt/2100;angle=-.42+.19*Math.sin(phase);more=true
  }
  last=now;draw()
  if(more)wake()
 }
 function wake(){if(!raf&&visible&&!ended&&!document.hidden)raf=requestAnimationFrame(animate)}
 function view(flag){
  overhead=flag
  plan.setAttribute('aria-pressed',flag)
  $('[data-hint]').hidden=flag||!renderer
  canvas.style.cursor=flag?'default':''
  plan.textContent=flag?t('Return to 3D','返回立体视图'):t('View from above','俯视占地')
  if(!renderer)tilt=Number(flag)
  wake()
 }
 function turn(d){
  if(!renderer)return
  manual=true;if(overhead)view(false)
  angle+=d;draw()
 }
 listen(plan,'click',()=>view(!overhead))
 buttons.forEach((b,j)=>listen(b,'click',()=>select(j+1)))
 listen(canvas,'keydown',e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-.22:.22)}
  if(e.key==='Home'){angle=-.42;manual=true;view(false)}
 })
 listen(canvas,'pointerdown',e=>{
  if(!renderer||e.button!==0)return
  if(overhead)return
  drag={id:e.pointerId,x:e.clientX}
  canvas.setPointerCapture(e.pointerId)
 })
 listen(canvas,'pointermove',e=>{
  if(drag?.id!==e.pointerId||overhead)return
  turn((e.clientX-drag.x)*5/canvas.clientWidth);drag.x=e.clientX
 })
 listen(canvas,'lostpointercapture',()=>{drag=null})
 listen(canvas,'pointerenter',()=>{paused=true})
 listen(canvas,'pointerleave',()=>{paused=false;wake()})
 listen(canvas,'focus',()=>{paused=true})
 listen(canvas,'blur',()=>{paused=false;wake()})
 listen(document,'visibilitychange',wake);listen(reduced,'change',wake)
 function start(){
  if(started||ended)return
  started=true
  for(let i=0;i<5;i++){
   const img=new Image()
   img.onload=()=>{if(!renderer)draw()}
   img.src=base+'demo/media/c'+i+'.webp';fallback.push(img)
  }
  const flat=()=>{
   if(ended)return
   $('[data-hint]').hidden=true;canvas.dataset.mode='static';canvas.removeAttribute('tabindex')
   canvas.setAttribute('aria-label',t('Two ways to pack the steel cage','钢笼包装箱对比'))
   draw()
  }
  if(!window.DecompressionStream){flat();return}
  geometry().then(data=>{
   if(ended)return
   renderer=makeRenderer(data)
   if(!renderer){flat();return}
   canvas.dataset.mode='model'
   listen(renderer.canvas,'webglcontextlost',()=>{renderer=null;flat()})
   draw();wake()
  }).catch(flat)
 }
 const resize=new ResizeObserver(draw)
 resize.observe(canvas)
 const observer=new IntersectionObserver(([e])=>{
  visible=e.isIntersecting
  if(visible){start();draw();wake()}
 },{rootMargin:'130px'})
 observer.observe(canvas)
 select(current)
 cleanups.push(()=>{
  ended=true;cancelAnimationFrame(raf);observer.disconnect();resize.disconnect()
  renderer?.dispose();fallback.forEach(img=>img.onload=null)
 })
}
window.ATECapacity40={render,mount}
})()
