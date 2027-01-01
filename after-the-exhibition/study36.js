// These views share the original world axes. Distances are in metres.
;(()=>{
'use strict'
const zh=false
const t=(a,b)=>zh?b:a
const img=(src,alt)=>`<img loading="lazy" decoding="async" src="${src}" alt="${alt}">`
const ref=(key,alt)=>img(window.CareRef36[key],alt)
const photo=(key,alt)=>img('/assets/after/'+key+'.jpg',alt)
const step=(n,copy,media,proof='')=>`<article class="field36" id="stage66-${n}">
  <div class="prose36">${copy.map(p=>`<p>${p}</p>`).join('')}${proof}</div>
  ${media}
 </article>`
const actionNames=[t('Release the fasteners','旋出螺栓'),t('Lift the dome','提起笼顶'),t('Remove the peach','取出陶桃')]
const verb=t('Drag to explore the assembly','拖动查看拆装过程')
function render(){
 const steps=[
  [t('Photos','拍摄测量'),photo('research/field21','')],
  [t('3D scan','三维扫描'),ref('leo','')],
  [t('Mesh repair','网格修复'),photo('research/scan0','')],
  [t('Texture','材质贴图'),ref('half','')],
  [t('Joints','连接结构'),ref('contact','')]
 ]
 return `<div class="lab-block process27 lab36" id="scan36">
 <h3>${t("From scan to interactive model","从扫描到可拆装模型")}</h3>
 <p>${t("To recreate each work in VR, I combined the contours of a 3D scan with surface details from photographs. Taking <i>Care</i> apart in the simulation also required modeling the joints hidden inside the assembled sculpture.","我将三维扫描捕捉的轮廓与照片记录的表面细节结合，在 VR 中重建作品。以《Care》为例，要让观众亲手拆开雕塑，还得补建组装时被遮挡的连接结构。")}</p>
 ${window.ATEmaking256.strip(t('Modeling stages for Care','《Care》建模流程'),steps.map(([title,picture],i)=>['stage66-'+(i+1),`<i>0${i+1}</i>${title}`,`<span class="sample66">${picture}</span>`]))}
 <div class="trail36">
 ${step(1,[
  t("I measured each work and photographed it from several angles. By comparing views, I could establish the proportions and spacing of parts that obscured one another.","我测量了每件作品的实物尺寸，并从多个角度拍摄。对照不同视角的照片，可以确定彼此遮挡的部件各有多大、相距多远。"),
  t("Close-ups of the ceramic glaze, the steel finish and the wear around the fasteners guided my later texture work.","我还拍下了陶瓷釉面、钢材表面和紧固件周围的磨损，作为制作贴图的依据。")
 ],`<figure class="frames36"><div>${photo('research/field21',t('Care installed with its three ceramic elements','《Care》展出时三件陶作的位置'))}${ref('angle',t('Cage seen obliquely','从斜侧面拍摄的钢笼'))}${photo('join',t('Fastener and wear on the upper hoop','上圈的螺栓与磨损'))}${ref('half',t('Glaze on the cut peach','半桃切面的釉色'))}${ref('side',t('Edge profile of the half peach','半桃的侧面轮廓'))}</div><figcaption><span>Sophia Yang, <i>Care</i>, 2025. ${t('Installation views and surface details.','展出现场与材质细节。')}</span></figcaption></figure>`)}
 ${step(2,[
  t("I scanned each sculpture and its supports from all sides with an Artec Leo handheld scanner. Where parts overlapped, I scanned them separately to capture the surfaces in between.","我用 Artec Leo 手持式三维扫描仪环绕雕塑和支架进行 360° 扫描。对于相互遮挡的部件，我另做单独扫描，记录其间的表面细节。"),
  t("The resulting OBJ meshes preserved the uneven contours of the hand-shaped ceramics. Gaps remained in deep recesses where the scanner had limited access.","导出的 OBJ 网格保留了陶件手工塑形产生的不规则轮廓。部分较深的凹陷处仍有缺失，需要后续修补。")
 ],`<figure class="capture36"><div>${ref('leo',t('Artec Leo display during the scan','扫描时 Artec Leo 屏幕上的陶件'))}<div class="ate-cloud"><canvas id="cloud" tabindex="0" aria-label="${t('Rotate the sampled mesh by dragging or using the arrow keys','拖动或按方向键旋转网格采样视图')}"></canvas></div></div>
 <figcaption><span>${t('Artec Leo','Artec Leo')}</span><span class="cloudnav27">${t('Drag to rotate','拖动旋转')}<button type="button" id="left">${t('Left','向左')}</button><button type="button" id="rightward">${t('Right','向右')}</button><button type="button" id="reset">${t('Reset','复位')}</button></span></figcaption></figure>`)}
 ${step(3,[
  t("In Blender, I removed stray fragments, extended the surrounding curves across gaps and rebuilt thin supports from photographs.","我在 Blender 中清除游离碎片，沿周围曲面的弧度补齐缺失区域，再参照照片重建较为纤细的支撑结构。"),
  t("I reduced the number of triangles on smoother surfaces while preserving the silhouette and fine details. This kept rendering demands manageable when several works moved at once in VR.","我减少平滑表面上的三角面，保留模型轮廓和局部细节，以减轻多件作品在 VR 中同时运动时的渲染负担。")
 ],`<figure class="mesh36"><div class="cut36" style="--part36:45%">${photo('research/scan1',t('Repaired mesh','修补后的网格'))}${photo('research/scan0',t('Scan before cleanup','清理前的扫描网格'))}<b aria-hidden="true"></b><input type="range" min="0" max="100" value="45" aria-label="${t('Compare raw and repaired meshes','对照原始网格和修补后的网格')}"></div><figcaption><span>${t('Raw scan','原始扫描')}</span><span>${t('Drag to compare','拖动对照')}</span><span>${t('Repaired mesh','修补后')}</span></figcaption></figure>`)}
 ${step(4,[
  t("I masked out reflections and background objects, corrected the color and projected the textures onto the models.","我用遮罩排除照片中的反光和背景杂物，校正色彩后再将纹理投射到模型上。"),
  t("In Blender, I adjusted roughness and reflectivity until the glaze and the worn steel responded to light as they did in the photographs. I checked the result from several angles.","我在 Blender 中调整粗糙度与反射特性，参照实物照片，从多个角度核对陶瓷釉面和磨损钢材在光照下的表现。")
 ],`<figure class="finish36"><div>${photo('research/scan2',t('Reconstructed steel and ceramic surfaces','钢材与陶瓷的材质渲染'))}<div class="maps36">${[['color','Steel color','钢材底色'],['normal','Surface normals','表面法线'],['surface','Ceramic color','陶瓷底色']].map(([k,a,b])=>`<div>${photo('research/'+k,t(a,b))}<span>${t(a,b)}</span></div>`).join('')}</div></div><figcaption>${t('Rendered model and texture maps','模型渲染与纹理贴图')}</figcaption></figure>`,
 `<div class="mapproof36">${ref('surface',t('Photo, highlight mask, corrected color and projection mask for the glazed half','半桃的照片、高光遮罩、校正底色与投射范围'))}<div>${[t('Photo','原片'),t('Highlights','高光遮罩'),t('Base color','校正底色'),t('Coverage','投射范围')].map(v=>`<span>${v}</span>`).join('')}</div></div>`)}
 <article class="mechanism36" id="stage66-5">
 <div class="modelrow36">
 <div class="trajectory36">
 <p>${t("I worked backward from the actions visitors would perform. Lifting the dome exposes its bolt holes and overlapping steel rings. I rebuilt those details and gave each moving part its own pivot and axis.","我从观众需要完成的操作反推建模需求。提起笼顶会露出通孔和相互嵌套的钢圈。我补建了这些结构，并为每个可动部件设置独立的轴心与运动轴线。")}</p>
 <p>${t("I then tested how far each part had to move to clear the next one.","随后，我逐步测试拆装时各部件需要移动多远，才能给下一个动作留出空间。")}</p>
 <div class="phase36">${actionNames.map((label,i)=>`<button type="button" data-action36="${i}" aria-pressed="false">${ref(['bolt','lift','out'][i],'')}<span>${label}</span></button>`).join('')}</div></div>
 <figure class="assembly36"><div class="demo36"><img alt="" src="${window.CareRef36.lift}"><canvas role="img" aria-label="${t('Three-dimensional disassembly study of Care','《Care》三维拆装推演')}"></canvas><input type="range" min="0" max="126" step="1" value="79" aria-label="${verb}"><b aria-hidden="true"></b></div>
 <figcaption><span>${verb}</span><button type="button" data-run36></button></figcaption></figure>
 </div></article></div></div>`
}

let packed
async function geometry(){
 if(!window.CareParts36) await new Promise((done,fail)=>{
   const node=document.createElement('script')
   node.src='/after-the-exhibition/parts36.js'
   node.onload=()=>{node.remove();done()}
   node.onerror=fail
   document.head.append(node)
 })
 const [counts,b64]=window.CareParts36
 const u=Uint8Array.from(atob(b64),x=>x.charCodeAt(0))
 const raw=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 let pos=0
 const slice=(T,n)=>{const start=pos;pos+=T.BYTES_PER_ELEMENT*n;return new T(raw.slice(start,pos))}
 const parts=counts.map(([v,l])=>({v:slice(Int16Array,3*v),n:slice(Int8Array,3*v),i:slice(Uint16Array,l)}))
 return {parts,keys:slice(Float32Array,127*9*7)}
}
function setupModel(canvas,data,cleanups){
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:true})
 if(!gl)throw Error('WebGL unavailable')
 const used=[]
 function shader(kind,src){
  const s=gl.createShader(kind)
  gl.shaderSource(s,src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  return s
 }
 const prog=gl.createProgram()
 const vertex=shader(gl.VERTEX_SHADER,`
 attribute vec3 p,n;
 uniform vec3 translation,center;
 uniform vec4 rot;
 uniform vec2 angle,scale;
 varying vec3 normal,point;
 vec3 spin(vec3 a){return a+2.*cross(rot.xyz,cross(rot.xyz,a)+rot.w*a);}
 vec3 camera(vec3 a){
  float x=a.x*cos(angle.x)-a.z*sin(angle.x),z=a.x*sin(angle.x)+a.z*cos(angle.x);
  return vec3(x,a.y*cos(angle.y)+z*sin(angle.y),z*cos(angle.y)-a.y*sin(angle.y));
 }
 void main(){
   point=p*.00001;
   vec3 v=camera(spin(point)+translation-center);
   normal=camera(spin(n));
   gl_Position=vec4(v.xy*scale,v.z,1.);
 }`)
 const fragment=shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 normal,point;
 uniform vec3 material;
 uniform float ceramic;
 void main(){
   vec3 N=normalize(normal);
   float key=max(0.,dot(N,normalize(vec3(-.5,.84,-.68))));
   float fill=max(0.,dot(N,normalize(vec3(.85,.35,-.1))));
   float rim=pow(1.-abs(N.z),3.);
   vec3 r=reflect(vec3(0,0,1),N);
   float highlight=pow(max(dot(r,normalize(vec3(-.5,.76,-.5))),0.),24.);
   float strip=smoothstep(.965,1.,abs(r.x))*.25+pow(max(0.,r.y),30.)*.38;
   vec3 base=material*(.58+.48*key+.18*fill+.1*N.y);
   base+=vec3(.93,.97,1.)*(highlight*.39+strip*(1.-.7*ceramic)+rim*.13);
   if(ceramic>.5)base+=.025*sin(172.*point.x+8.*sin(30.*point.z))*cos(213.*point.y);
   gl_FragColor=vec4(base,1.);
 }`)
 gl.attachShader(prog,vertex);gl.attachShader(prog,fragment)
 gl.linkProgram(prog)
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('Unable to link assembly shader')
 gl.deleteShader(vertex);gl.deleteShader(fragment)
 gl.useProgram(prog)
 const u={}
 for(const k of ['translation','center','angle','scale','material','ceramic','rot'])u[k]=gl.getUniformLocation(prog,k)
 const ap=gl.getAttribLocation(prog,'p'),an=gl.getAttribLocation(prog,'n')
 gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(an)
 gl.enable(gl.DEPTH_TEST)
 const buffer=(array,kind=gl.ARRAY_BUFFER)=>{
   const b=gl.createBuffer()
   gl.bindBuffer(kind,b);gl.bufferData(kind,array,gl.STATIC_DRAW);used.push(b);return b
 }
 const meshes=data.parts.map(g=>[buffer(g.v),buffer(g.n),buffer(g.i,gl.ELEMENT_ARRAY_BUFFER),g.i.length])
 cleanups.push(()=>{used.forEach(o=>gl.deleteBuffer(o));gl.deleteProgram(prog)})
 const ease=x=>{const p=Math.min(1,Math.max(0,x));return p*p*(3-2*p)}
 return f=>{
  const dpi=Math.min(Math.max(devicePixelRatio||1,1.35),2)
  const w=Math.round(canvas.clientWidth*dpi),h=Math.round(canvas.clientHeight*dpi)
  if(!w||!h)return
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  gl.viewport(0,0,w,h)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  const zoom=ease((f-17)/34),side=ease((f-72)/28)
  gl.uniform2f(u.angle,-.59+.69*zoom,.33-.14*zoom)
  gl.uniform3f(u.center,.118-.105*zoom+.173*side,.235+.045*zoom,-.09+.09*zoom)
  const span=.105+.595*zoom,spanX=Math.max(.11+.27*zoom+.42*side,span*w/h)
  gl.uniform2f(u.scale,2/spanX,2*w/h/spanX)
  meshes.forEach(([p,n,ix,length],k)=>{
   const j=(9*f+k)*7
   // Retain the captured translations and unit quaternions for each component.
   gl.uniform3fv(u.translation,data.keys.subarray(j,j+3))
   gl.uniform4fv(u.rot,data.keys.subarray(j+3,j+7))
   gl.uniform3fv(u.material,k===8?[.83,.43,.38]:k>1?[.88,.49,.23]:k===1?[.18,.46,.47]:[.15,.27,.34])
   gl.uniform1f(u.ceramic,k===8?1:0)
   gl.bindBuffer(gl.ARRAY_BUFFER,p);gl.vertexAttribPointer(ap,3,gl.SHORT,false,0,0)
   gl.bindBuffer(gl.ARRAY_BUFFER,n);gl.vertexAttribPointer(an,3,gl.BYTE,true,0,0)
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix)
   gl.drawElements(gl.TRIANGLES,length,gl.UNSIGNED_SHORT,0)
  })
 }
}
function mount(root,listen,cleanups){
 const mq=matchMedia('(prefers-reduced-motion: reduce)')
 const article=root.querySelector('.mechanism36'),fig=article.querySelector('.assembly36')
 const zone=fig.querySelector('.demo36'),canvas=fig.querySelector('canvas')
 const phases=[...article.querySelectorAll('[data-action36]')],play=fig.querySelector('button')
 const thumb=fig.querySelector('input'),still=fig.querySelector('img')
 const cut=root.querySelector('.cut36'),wipe=cut.querySelector('input')
 let draw=null,disposed=false,paused=mq.matches,playhead=+thumb.value,stoppedAt=-Infinity
 function show(){
  const f=+thumb.value,k=f<55?0:f<105?1:2
  phases.forEach((s,j)=>s.setAttribute('aria-pressed',String(j===k)))
  thumb.setAttribute('aria-valuetext',actionNames[k])
  zone.style.setProperty('--part36',(100*f/126)+'%')
  if(draw)draw(f)
  else{
   const stillKey=f<10?'contact':f<19?'bolt':f<55?'free':f<105?'lift':'out'
   if(still.dataset.step!==stillKey){still.dataset.step=stillKey;still.src=window.CareRef36[stillKey]}
  }
 }
 const sync=()=>{play.textContent=paused?t('Play','播放'):t('Pause','暂停');play.setAttribute('aria-pressed',String(paused))}
 function seek(f){playhead=f;direction=1;thumb.value=f;show()}
 function onInput(){paused=true;sync();seek(+thumb.value)}
 phases.forEach((b,i)=>listen(b,'click',()=>{thumb.value=[14,79,126][i];onInput()}))
 listen(thumb,'input',onInput)
 listen(play,'click',()=>{paused=!paused;sync();if(!paused&&playhead>=126)direction=-1})
 listen(mq,'change',()=>{paused=mq.matches;sync()})
 const onWipe=()=>{cut.style.setProperty('--part36',wipe.value+'%');wipe.setAttribute('aria-valuetext',t('Raw mesh ','原始网格 ')+wipe.value+'%')}
 listen(wipe,'input',onWipe)
 const dragStates=new Set()
 for(const input of [wipe,thumb]){
  const move=e=>{
   const r=input.getBoundingClientRect()
   input.value=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*Number(input.max)
   if(input===thumb)onInput()
   else{onWipe();stoppedAt=performance.now()}
  }
  listen(input,'pointerdown',e=>{if(e.button!==0)return;e.preventDefault();input.setPointerCapture(e.pointerId);dragStates.add(input);move(e)})
  listen(input,'pointermove',e=>{if(input.hasPointerCapture(e.pointerId))move(e)})
  for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(input,name,()=>dragStates.delete(input))
 }
 let started=false,anim=0,prev=-.18,last=0,direction=1
 const seen=new Set(),hover=new Set()
 for(const node of [zone,cut]){
  listen(node,'pointerenter',e=>{if(e.pointerType!=='touch')hover.add(node)})
  listen(node,'pointerleave',()=>hover.delete(node))
 }
 function tick(ms){
  anim=0
  if(disposed||!seen.size)return
  if(ms-last>48){
   const dt=Math.min(70,ms-last);last=ms
   if(seen.has(zone)&&!paused&&!hover.has(zone)&&!dragStates.has(thumb)&&!thumb.matches(':focus-visible')){
    playhead+=direction*dt*.015
    if(playhead>139)direction=-1
    if(playhead< -9)direction=1
    const next=Math.round(Math.max(0,Math.min(126,playhead)))
    if(next!==+thumb.value){thumb.value=next;show()}
   }
   if(seen.has(cut)&&!mq.matches&&!hover.has(cut)&&!dragStates.has(wipe)&&!wipe.matches(':focus-visible')&&ms-stoppedAt>3000){
    prev+=dt*.001;wipe.value=50+28*Math.sin(prev);onWipe()
   }
  }
  anim=requestAnimationFrame(tick)
 }
 const near=new IntersectionObserver(([e])=>{
  if(started||!e.isIntersecting)return
  started=true;near.disconnect()
  if(!window.DecompressionStream)return
  if(!packed)packed=geometry()
  packed.then(data=>{
   if(disposed)return
   draw=setupModel(canvas,data,cleanups);show();zone.classList.add('loaded36')
  }).catch(()=>{draw=null;packed=null;show()})
 },{rootMargin:'650px'})
 const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)seen.add(e.target);else seen.delete(e.target)})
  if(seen.size&&!anim)anim=requestAnimationFrame(tick)
 })
 io.observe(cut);io.observe(zone);near.observe(zone)
 const resize=new ResizeObserver(()=>{if(draw&&!disposed)show()})
 resize.observe(zone)
 listen(canvas,'webglcontextlost',()=>{draw=null;zone.classList.remove('loaded36');show()})
 if(!paused)seek(5)
 sync();onWipe();show()
 cleanups.push(()=>{disposed=true;cancelAnimationFrame(anim);resize.disconnect();io.disconnect();near.disconnect()})
}
window.ATEStudy36={render,mount}
})()
