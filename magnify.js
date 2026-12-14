const viewport = document.getElementById('view-window');
const canvasView = document.getElementById('viewer-images');
const saveBox = document.getElementById('downloads');
const zoomBar = viewer.querySelector('.zoom-tools');
let scale=1, tx=0, ty=0;
const points=new Map();
let startPoint, multi=false, moved=false, lastTap=null;
const clampView=(n,max)=>Math.max(-max,Math.min(max,n));
function drawDetail(){
  tx=clampView(tx,Math.max(0,(canvasView.offsetWidth*scale-viewport.clientWidth)/2));
  ty=clampView(ty,Math.max(0,(canvasView.offsetHeight*scale-viewport.clientHeight)/2));
  canvasView.style.transform=scale===1?'none':`translate(${tx}px,${ty}px) scale(${scale})`;
  viewport.classList.toggle('magnified',scale>1);
  zoomBar.querySelector('span').textContent=Math.round(scale*100)+'%';
  zoomBar.querySelector('[data-zoom=out]').disabled=scale===1;
  zoomBar.querySelector('[data-zoom=in]').disabled=scale>=6;
}
function zoomDetail(next,x,y,shiftX=0,shiftY=0){
  const rect=viewport.getBoundingClientRect();
  const px=x==null?0:x-rect.left-rect.width/2,py=y==null?0:y-rect.top-rect.height/2;
  next=Math.min(6,Math.max(1,next));
  tx=px+(tx-px)*next/scale+shiftX;
  ty=py+(ty-py)*next/scale+shiftY;
  scale=next;
  drawDetail();
}
function toggleDetail(event){
  zoomDetail(scale>1?1:2.5,event.detail?event.clientX:null,event.detail?event.clientY:null);
}
function refreshImageTools(){
  scale=1;tx=ty=0;lastTap=null;points.clear();startPoint=null;
  drawDetail();
  const images=[...canvasView.querySelectorAll('img')];
  const icon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>';
  const links=images.map(img=>{
    const url=new URL(img.src);
    const candidates = viewerWork===panelArt ? panelArt.images.flatMap(i=>[i,...(i.sides||[])]) : viewerImages;
    const item=candidates.find(i=>new URL(i.src,document.baseURI).href===url.href);
    const label=item?.label||viewerWork?.title||url.pathname.split('/').pop().split('.')[0];
    const name=[viewerWork?.title,item?.label].filter(Boolean).join('-')||label;
    const filename='Sophia-Yang-'+name.replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'')+'.'+url.pathname.split('.').pop();
    return `<a href="${esc(url.href)}" download="${esc(filename)}" aria-label="Download ${esc(label)}">${images.length===1?icon+'<span>Download image</span>':esc(label)}</a>`;
  });
  saveBox.innerHTML=links.length>1?`<details><summary aria-label="Download images">${icon}<span>Download</span> ▾</summary><div>${links.join('')}</div></details>`:links.join('');
}
zoomBar.addEventListener('click',e=>{
  const action=e.target.closest('button')?.dataset.zoom;
  if(action)zoomDetail(action==='fit'?1:scale*(action==='in'?1.5:1/1.5));
});
viewer.addEventListener('click',e=>{
  if(!e.target.closest('#downloads summary'))saveBox.querySelector('details')?.removeAttribute('open');
});
viewer.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape'&&saveBox.querySelector('details[open]')){e.preventDefault();saveBox.querySelector('details').open=false;return}
  if(['+','=','-','0'].includes(e.key)){e.preventDefault();zoomDetail(e.key==='0'?1:scale*(e.key==='-'?1/1.5:1.5))}
  if(scale>1&&e.key.startsWith('Arrow')){
    e.preventDefault();tx+=({ArrowLeft:65,ArrowRight:-65})[e.key]||0;
    ty+=({ArrowUp:65,ArrowDown:-65})[e.key]||0;drawDetail();
  }
},true);
viewport.addEventListener('dragstart',e=>e.preventDefault());
viewport.addEventListener('wheel',e=>{
  if(!e.ctrlKey&&!e.metaKey&&scale===1)return;
  e.preventDefault();zoomDetail(scale*Math.exp(-e.deltaY*.004),e.clientX,e.clientY);
},{passive:false});
viewport.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  if(!points.size){startPoint=e;moved=false;multi=false}
  points.set(e.pointerId,e);
  if(points.size>1){moved=true;multi=true}
  if(scale>1||points.size>1)e.target.setPointerCapture(e.pointerId);
});
function span(){
  const [a,b]=points.values();
  return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
}
viewport.addEventListener('pointermove',e=>{
  const prev=points.get(e.pointerId);if(!prev)return;
  const old=points.size===2?span():null;
  points.set(e.pointerId,e);
  if(Math.hypot(e.clientX-startPoint.clientX,e.clientY-startPoint.clientY)>6)moved=true;
  if(old&&old.d){const now=span();zoomDetail(scale*now.d/old.d,old.x,old.y,now.x-old.x,now.y-old.y)}
  else if(scale>1){tx+=e.clientX-prev.clientX;ty+=e.clientY-prev.clientY;drawDetail()}
});
viewport.addEventListener('pointercancel',()=>{points.clear();startPoint=null;lastTap=null});
viewport.addEventListener('pointerup',e=>{
  if(!points.delete(e.pointerId)||points.size||!startPoint)return;
  const dx=e.clientX-startPoint.clientX,dy=e.clientY-startPoint.clientY;
  if(scale===1&&startPoint.pointerId===e.pointerId&&Math.abs(dx)>42&&Math.abs(dx)>1.6*Math.abs(dy)&&!multi){
    moved=true;advance(dx<0?1:-1);
  }else if(!moved&&e.pointerType==='touch'&&!e.target.closest('.panel-photo')){
    if(lastTap&&e.timeStamp-lastTap.timeStamp<340&&Math.hypot(e.clientX-lastTap.clientX,e.clientY-lastTap.clientY)<32){
      zoomDetail(scale===1?2.5:1,e.clientX,e.clientY);lastTap=null;
    }else lastTap=e;
  }
  startPoint=null;
});
viewport.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation()}},true);
viewport.addEventListener('dblclick',e=>{if(!e.target.closest('.panel-photo')&&e.pointerType!=='touch'&&!e.sourceCapabilities?.firesTouchEvents)toggleDetail(e)});
window.addEventListener('resize',()=>{if(viewer.open)drawDetail()});
