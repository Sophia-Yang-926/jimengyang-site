'use strict'
;(()=>{
const q=id=>document.getElementById(id),canvas=q('exhibit'),help=q('help')
const zh=new URLSearchParams(location.search).get('lang')==='zh',t=(en,cn)=>zh?cn:en
const coarse=matchMedia('(pointer: coarse)').matches
document.documentElement.lang=zh?'zh-Hans':'en'
document.title=t('After the Exhibition','展览结束之后')+' | Sophia Yang'
q('exit').href='/'+(zh?'?lang=zh':'')+'#project/after-the-exhibition'
function label(id,en,cn){
  const el=q(id);el.title=t(en,cn);el.setAttribute('aria-label',el.title)
}
q('exit').textContent=t('Back to project','返回项目页')
const backStep=t('Back','上一步')
const backButton=q('extras').querySelector('[data-key="KeyB"]')
backButton.textContent=backStep
backButton.setAttribute('aria-label',t('Back one step','返回上一步'))
label('expand','Full screen','全屏')
label('info','Controls','操作说明')
label('dismiss','Close','关闭')
q('guidetitle').textContent=t('Controls','操作说明')
q('quick').textContent=coarse?t('Turn your screen sideways. Drag to look around.','建议横屏体验。拖动转头，左下角摇杆移动。'):t('Walk with WASD. Drag to look around. Click to select.','WASD 移动，拖动转头，点击选择。')
q('retry').textContent=t('Try again','重试')
q('retry').onclick=()=>location.reload()
const rows=[
coarse?['◉','Walk with the lower left stick','用左下角摇杆移动']:['W A S D','Walk','移动'],
[coarse?t('Tap','点按'):t('Click','单击'),'Select a work or a button','选择作品或按钮'],
[t('Drag','拖动'),'Look around from an empty area','在空白处拖动转头'],
[t('White ring','白圈'),'Drag as indicated and release when full. Hold still for powered tools.','按箭头拖动，圆环填满后松开。使用电动工具时原地按住。'],
[coarse?backStep:'B','Go back one step','返回上一步'],
['X','Hide or restore the guide','收起或展开提示'],
['Y','Hold to compare the original during review','查看细节时按住对比原作'],
['F','Hold for a grip action','按住抓握'],
[t('Details','细节'),coarse?'Tap the material name to switch details.':'Click a material name or press N to switch details.',coarse?'点按另一处的名称切换细节。':'点选另一处的名称，或按 N 在两处细节间切换。'],
...coarse?[]:[['← ↑ ↓ →','Turn or look up and down','左右转身或上下看'],['R','Recenter your view','回正视角'],['M','Gallery map during your visit','参观时打开地图']]
]
for(const [key,en,cn] of rows){
 const dt=document.createElement('dt'),dd=document.createElement('dd')
 dt.textContent=key;dd.textContent=t(en,cn);q('controls').append(dt,dd)
}
const follow=document.createElement('input')
follow.type='checkbox'
follow.checked=!matchMedia('(prefers-reduced-motion: reduce)').matches
const followLine=document.createElement('label')
followLine.className='follow-view'
followLine.append(follow,document.createTextNode(t('Follow the piece while dragging','拖动时让视角跟随作品')))
help.append(followLine)
const keys=new Set(),taps=new Set(),input=new Float32Array(20)
let pos=[.5,.5],pointer=null,events=[],active=0,reset=false,axis=[0,0],walkId=null,started=false
function cancel(){
  pointer=null;events=[];active=0;keys.clear();taps.clear();reset=true;releaseWalk()
}
function focus(){canvas.focus({preventScroll:true})}
function coords(e){
 const b=canvas.getBoundingClientRect(),limit=x=>Math.max(0,Math.min(1,x))
 return [limit((e.clientX-b.left)/b.width),limit(1-(e.clientY-b.top)/b.height)]
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.addEventListener('pointerdown',e=>{
 if(!started||pointer!==null||![0,2].includes(e.button))return
 focus();e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(pointer)
 pos=coords(e);events.push([e.button===2?2:1,pos])
})
canvas.addEventListener('pointermove',e=>{
 if(pointer!==null&&e.pointerId!==pointer)return
 pos=coords(e)
})
canvas.addEventListener('pointerup',e=>{
 if(e.pointerId!==pointer)return
 pos=coords(e);events.push([0,pos]);pointer=null
})
for(const name of ['lostpointercapture','pointercancel'])canvas.addEventListener(name,e=>{if(e.pointerId===pointer)cancel()})
window.addEventListener('blur',cancel)
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()})
window.addEventListener('keydown',e=>{
 if(!started||help.open||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('button,a'))return
 if(!/^(Key[WASDBXYFMRN]|Arrow(Up|Down|Left|Right)|Escape)$/.test(e.code))return
 e.preventDefault()
 if(!e.repeat&&!keys.has(e.code))taps.add(e.code)
 keys.add(e.code)
},true)
window.addEventListener('keyup',e=>keys.delete(e.code),true)
function releaseWalk(){
 walkId=null;axis=[0,0];q('walk').firstElementChild.style.transform=''
}
function stick(e){
 if(walkId!==e.pointerId)return
 const r=q('walk').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
 const len=Math.max(25,Math.hypot(x,y));axis=[x/len,-y/len]
 q('walk').firstElementChild.style.transform='translate('+axis[0]*22+'px,'+(-axis[1]*22)+'px)'
}
q('walk').onpointerdown=e=>{walkId=e.pointerId;e.currentTarget.setPointerCapture(walkId);stick(e)}
q('walk').onpointermove=stick
q('walk').onlostpointercapture=releaseWalk
for(const el of document.querySelectorAll('[data-key]')){
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);keys.add(el.dataset.key);taps.add(el.dataset.key)}
 el.onlostpointercapture=()=>keys.delete(el.dataset.key)
}
const held=code=>Number(keys.has(code)||taps.has(code))
window.ateControls=i=>{
 if(i!==0)return input[i]||0
 // Unity samples once per frame. Keep down/up pairs even on a busy frame.
 const edge=events.shift()
 if(edge)active=edge[0]
 const p=edge?edge[1]:pos
 input[1]=p[0];input[2]=p[1];input[3]=+(active===1);input[4]=+(active===2)
 input[5]=axis[0]+held('KeyD')-held('KeyA');input[6]=axis[1]+held('KeyW')-held('KeyS')
 input[7]=held('ArrowRight')-held('ArrowLeft')
 input[8]=+(taps.has('KeyB')||taps.has('Escape'));input[9]=+taps.has('KeyX')
 input[10]=held('KeyY');input[11]=held('KeyF')
 input[12]=+taps.has('KeyM');input[13]=+taps.has('KeyR');input[14]=+coarse;input[15]=+reset
 input[17]=Number(!follow.checked)
 input[18]=Number(taps.has('KeyN'))
 input[19]=canvas.width/Math.max(1,canvas.clientWidth)
 input[16]=held('ArrowDown')-held('ArrowUp')
 reset=false;taps.clear()
 return 0
}
q('info').onclick=()=>{cancel();help.showModal()}
q('dismiss').onclick=()=>help.close()
help.onclose=()=>q('start').hidden?focus():q('start').focus()
help.addEventListener('click',e=>{if(e.target===help&& !help.matches(':hover'))help.close()})
q('expand').hidden=!document.fullscreenEnabled
q('expand').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{}focus()
}
document.onfullscreenchange=()=>document.fullscreenElement?label('expand','Leave full screen','退出全屏'):label('expand','Full screen','全屏')
window.ateOpened=()=>{
 if(started)return
 started=true;document.body.classList.add('live');q('touch').hidden=!coarse
 setTimeout(()=>q('loading').hidden=true,620)
 if(!help.open)focus()
}
function problem(message){
 q('state').textContent=message;q('retry').hidden=false
 q('quick').hidden=q('track').hidden=true
}
function failure(err){
 console.error(err)
 problem(t('Could not start the gallery. Check your internet connection and WebGL 2 support, then try again.','展厅启动失败。请检查网络连接和浏览器的 WebGL 2 支持后重试。'))
}
let lastPercent=-1
function progress(value){
 const pct=Math.min(99,Math.round(value*100))
 if(!q('retry').hidden||pct<=lastPercent)return
 lastPercent=pct
 q('fill').style.width=pct+'%'
 q('state').textContent=pct<90?t('Loading the gallery  ','正在载入展厅  ')+pct+'%':t('Preparing the exhibition…','正在布置展厅…')
}
// The static host stores the Unity archive in individually compressed parts.
// Keep the manifest with the player so a cached copy always asks for matching files.
const parts=[
 {"name":"part-0-ccb54173bd.bin","gzip":true,"length":40845020,"size":46137344},
 {"name":"part-1-1892971494.bin","gzip":true,"length":42084028,"size":46137344},
 {"name":"part-2-2b47ed5d2a.bin","gzip":true,"length":41991793,"size":46137344},
 {"name":"part-3-522acc1629.bin","gzip":true,"length":41207403,"size":46137344},
 {"name":"part-4-e97c7a0e94.bin","gzip":true,"length":41696015,"size":46137344},
 {"name":"part-5-d0b5924a85.bin","gzip":true,"length":34997901,"size":46137344},
 {"name":"part-6-9e2852322c.bin","gzip":true,"length":36209506,"size":46137344},
 {"name":"part-7-28c985527b.bin","gzip":true,"length":40435932,"size":46137344},
 {"name":"part-8-153125aa8d.bin","gzip":true,"length":39057305,"size":46137344},
 {"name":"part-9-c6d553c282.bin","gzip":true,"length":892567,"size":2885662}
]
const dataSize=parts.reduce((total,p)=>total+p.size,0)

// Hold one part until gzip validation finishes. A broken transfer can then be
// retried without duplicating any bytes already handed to Unity.
async function readPart(part,offset,request){
 const output=new Uint8Array(part.size)
 for(let attempt=0;attempt<3;attempt++){
  const connection=new AbortController()
  let timeout
  const watch=()=>{
   clearTimeout(timeout)
   timeout=setTimeout(()=>connection.abort(),45000)
  }
  try{
   watch()
   const response=await request('./Build/'+part.name,{
    signal:connection.signal,mode:'same-origin',cache:attempt?'reload':'default'
   })
   if(response.status!==200||!response.body)throw Error('Unavailable data part: '+part.name)
   const stream=part.gzip?response.body.pipeThrough(new DecompressionStream('gzip')):response.body
   const reader=stream.getReader()
   let received=0
   while(true){
    const {done,value}=await reader.read()
    if(done)break
    watch()
    output.set(value,received)
    received+=value.byteLength
    progress(.9*(offset+received)/dataSize)
   }
   if(received!==part.size)throw Error('Incomplete data part: '+part.name)
   return output
  }catch(error){
   connection.abort()
   if(attempt===2)throw error
   await new Promise(resolve=>setTimeout(resolve,650*(attempt+1)))
  }finally{clearTimeout(timeout)}
 }
}
function dataResponse(request){
 let index=0,offset=0
 const stream=new ReadableStream({
  async pull(controller){
   try{
    const data=await readPart(parts[index],offset,request)
    offset+=data.length
    controller.enqueue(data)
    if(++index===parts.length)controller.close()
   }catch(error){controller.error(error);failure(error)}
  }
 },{highWaterMark:0})
 return new Response(stream,{headers:{
  'Content-Type':'application/octet-stream','Content-Length':String(dataSize)
 }})
}
// Only intercept the loader's one GET for the virtual Player.data archive.
// Restore the browser's fetch before the first part is downloaded.
function interceptData(dataUrl){
 const original=window.fetch,request=original.bind(window)
 const target=new URL(dataUrl,location.href).href
 function restore(){if(window.fetch===intercept)window.fetch=original}
 function intercept(input,options){
  const req=input instanceof Request?input:null
  const method=options?.method||req?.method||'GET'
  if(method==='GET'&&new URL(req?req.url:input,location.href).href===target){
   restore()
   return Promise.resolve(dataResponse(request))
  }
  return request(input,options)
 }
 window.fetch=intercept
 return restore
}
async function boot(){
 if(typeof DecompressionStream!=='function'){
  problem(t('Please update your browser to load the gallery.','请更新浏览器后再打开展厅。'))
  return
 }
 if(!window.WebGL2RenderingContext||!document.createElement('canvas').getContext('webgl2')){
  problem(t('This view requires WebGL 2. Open this address in Safari or Chrome with graphics acceleration enabled.','这里需要 WebGL 2。请在启用图形加速的 Safari 或 Chrome 中打开当前网址。'))
  return
 }
 const path='./Build/Player.'
 progress(0)
 const loader=document.createElement('script');loader.src=path+'loader.js'
 loader.onerror=()=>failure('Unity loader unavailable')
 loader.onload=async()=>{
  const restore=interceptData(path+'data')
  try{await createUnityInstance(canvas,{
   dataUrl:path+'data',frameworkUrl:path+'framework.js',codeUrl:path+'wasm',streamingAssetsUrl:'./StreamingAssets',
   productName:'After the Exhibition',companyName:'Sophia Yang',productVersion:'2.5.6',
   devicePixelRatio:Math.max(1,Math.min(devicePixelRatio,1.8,2160/Math.max(innerWidth,innerHeight))),
   showBanner:(msg,type)=>{if(type==='error')failure(msg);else if(type==='warning')console.warn(msg)}
  },progress)}catch(error){failure(error)}finally{restore()}
 }
 document.head.appendChild(loader)
}
function startGallery(){
 q('start').hidden=true
 q('track').hidden=q('quick').hidden=false
 boot().catch(failure)
}
// Links on the project and Quest pages already show the first-load size.
// Visitors arriving via a shared URL should see it before any Unity request.
const from=document.referrer && new URL(document.referrer)
if(from && from.origin===location.origin && ['/', '/index.html', '/after-the-exhibition/quest/'].includes(from.pathname)){
 startGallery()
}else{
 q('state').textContent=t('About 380 MB on first load','首次加载约 380 MB')
 q('start').textContent=t('Enter gallery','进入展厅')
 q('start').addEventListener('click',startGallery,{once:true})
}
})()
