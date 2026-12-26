// Grayscale PNG masks. Black is protected, white is fully editable. Preserve
// fractional edge coverage to match the masks used in the original Koi study.
function surface(w,h){
 const canvas=document.createElement('canvas');
 canvas.width=w; canvas.height=h;
 return canvas.getContext('2d',{willReadFrequently:true});
}
async function pixels(src,size,strict=false){
 if(!src)throw Error('Select a draft and an editable area first.');
 const img=new Image();
 img.src=src;
 await img.decode();
 const {width:w,height:h}=size||img;
 if(strict&&(img.width!==w||img.height!==h))throw Error('The selection does not match this draft’s dimensions.');
 if(!w||!h||w*h>8388608)throw Error('Use a draft up to eight megapixels for regional editing.');
 const ctx=surface(w,h);
 ctx.drawImage(img,0,0,w,h);
 return ctx.getImageData(0,0,w,h);
}
function encode(frame){
 const ctx=surface(frame.width,frame.height);
 ctx.putImageData(frame,0,0);
 return ctx.canvas.toDataURL('image/png');
}
function selection(frame){
 const bits=new Uint8Array(frame.width*frame.height);
 const rgba=frame.data;
 // Also read transparent overlays by alpha. Opaque black remains protected in grayscale masks.
 let channel=0;
 for(let i=3;i<rgba.length;i+=4)if(rgba[i]<255){channel=3;break}
 for(let n=0;n<bits.length;n++)bits[n]=rgba[4*n+channel];
 return bits;
}
function makeMask({width:w,height:h},bits){
 const frame=surface(w,h).createImageData(w,h),rgba=frame.data;
 for(let i=0,n=0;i<rgba.length;i+=4,n++){
  rgba[i]=rgba[i+1]=rgba[i+2]=bits[n];
  rgba[i+3]=255;
 }
 return frame;
}
function compare(before,after,bits){
 const a=before.data,b=after.data,total=a.length/4;
 let changed=0,exterior=0,exteriorChanged=0;
 for(let i=0,n=0;i<a.length;i+=4,n++){
  const different=a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
  if(different)changed++;
  if(bits&&!bits[n]){
   exterior++;
   if(different)exteriorChanged++;
  }
 }
 return {changed,exterior,exteriorChanged,total};
}
export async function pixelChange(reference,result){
 const before=await pixels(reference);
 const {changed,total}=compare(before,await pixels(result,before));
 return {changed,total};
}
async function verify(before,frame,bits){
 const image=encode(frame);
 // Measure the PNG that goes into the archive, including any canvas color conversion.
 const stats=compare(before,await pixels(image,before,true),bits);
 if(stats.exteriorChanged)throw Error('Pixels outside the selection changed. The revision was not saved.');
 return {image,stats};
}
// A two-pixel Gaussian transition inside the boundary only. The renderer need not
// support inpainting: the unselected part is taken directly from the parent draft.
function feather(bits,w,h){
 const k=[.054488685,.244201342,.402619946,.244201342,.054488685];
 const blur=new Float32Array(bits.length),alpha=new Float32Array(bits.length);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let v=0;
  for(let dx=-2;dx<=2;dx++)v+=bits[y*w+Math.min(w-1,Math.max(0,x+dx))]*k[dx+2];
  blur[y*w+x]=v/255;
 }
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(!bits[y*w+x])continue;
  let v=0;
  for(let dy=-2;dy<=2;dy++)v+=blur[Math.min(h-1,Math.max(0,y+dy))*w+x]*k[dy+2];
  alpha[y*w+x]=v*bits[y*w+x]/255;
 }
 return alpha;
}
export async function composite(parent,render,mask,{feathered=false}={}){
 const before=await pixels(parent);
 const bits=selection(await pixels(mask,before,true));
 if(!bits.some(Boolean))throw Error('The selection is empty. Mark a region to redraw.');
 const after=await pixels(render,before);
 // A bounded GPU pass already softened the interior edge. Reimpose only
 // the hard exterior there, including after any size conversion.
 const alpha=feathered?bits.map(v=>Number(v>0)):feather(bits,before.width,before.height);
 for(let n=0;n<bits.length;n++)for(let i=n*4;i<n*4+4;i++){
  after.data[i]=Math.round(before.data[i]+alpha[n]*(after.data[i]-before.data[i]));
 }
 return verify(before,after,bits);
}

function stroke(ctx,{tool,points,diameter}){
 ctx.beginPath();
 const [x,y]=points[0];
 ctx.moveTo(x,y);
 for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
 ctx.fillStyle=ctx.strokeStyle=tool==='erase'?'black':'white';
 if(tool==='polygon'){ctx.closePath();ctx.fill()}
 else if(points.length===1){ctx.arc(x,y,diameter/2,0,2*Math.PI);ctx.fill()}
 else{ctx.lineJoin=ctx.lineCap='round';ctx.lineWidth=diameter;ctx.stroke()}
}
function tint(before,bits,color,amount,frame){
 frame.data.set(before.data);
 const target=color.slice(1).match(/../g).map(c=>parseInt(c,16));
 for(let n=0;n<bits.length;n++)if(bits[n]){
  for(let c=0;c<3;c++){
   const i=n*4+c;
   frame.data[i]=Math.round(before.data[i]+amount*bits[n]/255*(target[c]-before.data[i]));
  }
 }
 return frame;
}

export async function openRegion({image,mask,previousMask,previousImage,onMask,onColor,onTarget,swatches=[],suggestion}){
 const before=await pixels(image),{width:w,height:h}=before;
 const initial=mask?selection(await pixels(mask,before,true)):new Uint8Array(w*h);
 const previous=previousMask?makeMask(before,selection(await pixels(previousMask,before,true))):null;
 const base=makeMask(before,initial),layer=surface(w,h);
 const dialog=document.createElement('dialog');
 dialog.className='region-editor';
 dialog.setAttribute('aria-labelledby','region-title');
 dialog.innerHTML=`
  <div class="region-row"><h2 id="region-title">Regional revision</h2><button class="region-close">Cancel</button></div>
  <div class="region-columns">
   <div>
    <canvas tabindex="0" aria-label="Select regions on the current draft" aria-describedby="region-keys"></canvas>
    <div class="region-row">
     <small class="region-count"></small>
     <button class="region-original" aria-pressed="false">View unedited draft</button>
    </div>
    <small id="region-keys">Use the arrow keys to position the cursor, Shift to move faster and Space to mark a point.</small>
   </div>
   <div class="region-options">
    <div class="region-options-row" role="group" aria-label="Revision method">
     <button data-mode="mask" aria-pressed="true">Local redraw</button>
     <button data-mode="color" aria-pressed="false">Color accents</button>
    </div>
    <p class="hint region-method"></p>
    <div class="region-options-row" role="group" aria-label="Selection tool">
     <button data-tool="brush" aria-pressed="true">Brush</button>
     <button data-tool="erase" aria-pressed="false">Eraser</button>
     <button data-tool="polygon" aria-pressed="false">Polygon</button>
    </div>
    <label class="region-size">Brush diameter <output></output><input type="range" min="1"></label>
    <div class="region-polygon" hidden>
     <small>Mark at least three corners, then close the shape.</small>
     <button class="region-finish">Close polygon</button>
    </div>
    <div class="region-options-row">
     <button class="region-undo">Undo</button>
     <button class="region-clear">Clear selection</button>
    </div>
    ${previous?'<button class="region-reuse">Use the previous edit boundary</button>':''}
    <div class="region-tint" hidden>
     <label class="region-row">Accent color <input type="color" value="#ebb656"></label>
     ${onTarget?'<div class="region-options-row region-swatches"></div><button class="region-target">Assign this color to the selection</button><small>Color targets are saved for measurement or masked rendering. The draft stays unchanged.</small>':''}
     <label class="region-amount">Opacity <output></output><input type="range" min="1" max="100" value="85"></label>
    </div>
    <small class="region-error" role="alert" hidden></small>
    <div class="region-submit">
     <button class="primary region-apply"></button>
     ${previousImage?'<button class="region-recover" disabled>Restore selected pixels from the parent draft</button>':''}
     <button class="region-remove"  hidden>Remove saved mask</button>
    </div>
   </div>
  </div>`;
 const $=selector=>dialog.querySelector(selector);
 const area=$('canvas');
 area.width=w;area.height=h;
 area.style.setProperty('--art-ratio',String(w/h));
 const ctx=area.getContext('2d'),frame=ctx.createImageData(w,h);
 const size=$('.region-size input'),color=$('[type=color]'),amount=$('.region-amount input');
 size.max=Math.max(2,Math.round(Math.min(w,h)/3));
 size.value=Math.max(1,Math.round(Math.min(w,h)/22));
 if(onTarget)for(const hex of swatches){
   if(!/^#[0-9a-f]{6}$/i.test(hex))continue;
   const button=document.createElement('button');button.textContent=hex;button.style.borderLeft='1em solid '+hex;
   button.onclick=()=>{color.value=hex;paint()};$('.region-swatches').append(button);
 }
 const original=$('.region-original'),apply=$('.region-apply'),remove=$('.region-remove');
 const error=$('.region-error');
 if(suggestion)color.value=suggestion.color;
 let tool='brush',mode=suggestion?'color':'mask',pointer=null,keyboard=null,busy=false;
 let edits=[],points=[],bits=initial,selected=0;
 function slider(input,unit){
  input.previousElementSibling.textContent=input.value+unit;
  input.style.setProperty('--amount',100*(input.value-input.min)/(input.max-input.min)+'%');
 }
 let committed=base;
 function redraw(){
  layer.putImageData(committed,0,0);
  if(points.length&&tool!=='polygon')stroke(layer,{tool,points,diameter:+size.value});
  bits=selection(layer.getImageData(0,0,w,h));
  selected=0;
  for(let i=0;i<bits.length;i++)if(bits[i])selected++;
  paint();
 }
 function commit(edit){
  if(edit.tool==='reuse')layer.putImageData(previous,0,0);
  else if(edit.tool==='clear'){layer.fillStyle='black';layer.fillRect(0,0,w,h)}
  else stroke(layer,edit);
 }
 function addEdit(edit){
  layer.putImageData(committed,0,0);
  commit(edit);edits.push(edit);
  committed=layer.getImageData(0,0,w,h);
  points=[];redraw();
 }
 function paint(){
  const preview=original.getAttribute('aria-pressed')==='true';
  if(preview)ctx.putImageData(before,0,0);
  else{
   if(mode==='color')tint(before,bits,color.value,+amount.value/100,frame);
   else tint(before,bits,'#df5d78',.55,frame);
   ctx.putImageData(frame,0,0);
   const scale=w/(area.clientWidth||w);
   if(tool==='polygon'&&points.length){
    ctx.beginPath();ctx.moveTo(...points[0]);
    for(const point of points)ctx.lineTo(...point);
    ctx.lineWidth=3*scale;ctx.strokeStyle='white';ctx.stroke();
    ctx.lineWidth=1.5*scale;ctx.strokeStyle='#50242f';ctx.stroke();
    for(const [x,y] of points){
     ctx.beginPath();ctx.arc(x,y,3*scale,0,2*Math.PI);
     ctx.fillStyle='white';ctx.fill();ctx.stroke();
    }
   }
   if(keyboard){
    ctx.beginPath();ctx.arc(...keyboard,tool==='polygon'?4*scale:size.value/2,0,2*Math.PI);
    ctx.lineWidth=3*scale;ctx.strokeStyle='white';ctx.stroke();
    ctx.lineWidth=scale;ctx.strokeStyle='black';ctx.stroke();
   }
  }
  $('.region-count').textContent=selected.toLocaleString('en-US')+' pixels selected';
  $('.region-finish').disabled=points.length<3;
  $('.region-undo').disabled=!edits.length&&!points.length;
  $('.region-clear').disabled=!selected&&!points.length;
  original.disabled=!selected&&!points.length;
  original.textContent=preview?'View revision':'View unedited draft';
  apply.disabled=busy||!selected||points.length>0||preview;
  if(onTarget)$('.region-target').disabled=apply.disabled;
  if(previousImage) $('.region-recover').disabled=apply.disabled;
  remove.hidden=!!suggestion||!mask||mode==='color';
 }
 function update(){
  const isColor=mode==='color',polygon=tool==='polygon';
  if(suggestion&&!$('.suggestionText')){
   const advice=document.createElement('p');advice.className='fine suggestionText';
   advice.textContent=suggestion.change+' '+suggestion.risk;
   $('.region-options').prepend(advice);
  }
  for(const el of dialog.querySelectorAll('[data-tool]'))el.setAttribute('aria-pressed',String(el.dataset.tool===tool));
  for(const el of dialog.querySelectorAll('[data-mode]'))el.setAttribute('aria-pressed',String(el.dataset.mode===mode));
  $('.region-method').textContent=isColor?
   'Mark the draft to preview the accent color. Save the result as a separate revision without rendering again.':
   'Mark the area to redraw. The workbench will combine the next render with this draft, preserving every pixel outside the selection.';
  $('.region-size').hidden=polygon;
  $('.region-polygon').hidden=!polygon;
  $('.region-tint').hidden=!isColor;
  apply.textContent=isColor?'Save color revision':'Use mask for next render';
  slider(size,' px');slider(amount,'%');
  original.setAttribute('aria-pressed','false');
  paint();
 }
 function endStroke(){
  addEdit({tool,diameter:+size.value,points});
 }
 function point(e){
  const box=area.getBoundingClientRect();
  return [Math.min(w,Math.max(0,(e.clientX-box.left)*w/box.width)),Math.min(h,Math.max(0,(e.clientY-box.top)*h/box.height))];
 }
 let requested=0;
 function schedule(){
  if(!requested)requested=requestAnimationFrame(()=>{requested=0;if(dialog.open)redraw()});
 }
 area.onpointerdown=e=>{
  if(busy||e.button!==0||pointer!==null)return;
  original.setAttribute('aria-pressed','false');
  keyboard=null;
  if(tool==='polygon'){points.push(point(e));paint();return}
  pointer=e.pointerId;area.setPointerCapture(pointer);
  points=[point(e)];schedule();
 };
 area.onpointermove=e=>{
  if(pointer!==e.pointerId)return;
  points.push(point(e));schedule();
 };
 area.onpointerup=e=>{
  if(pointer!==e.pointerId)return;
  pointer=null;
  const p=point(e);
  if(p.some((v,i)=>v!==points.at(-1)[i]))points.push(p);
  endStroke();
 };
 area.onpointercancel=area.onlostpointercapture=e=>{
  if(e.pointerId===pointer){pointer=null;points=[];redraw()}
 };
 area.onkeydown=e=>{
  if(busy||pointer!==null||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))return;
  e.preventDefault();
  original.setAttribute('aria-pressed','false');
  keyboard??=[Math.floor(w/2)+.5,Math.floor(h/2)+.5];
  if(e.key===' '){
   points.push([...keyboard]);
   if(tool!=='polygon'){endStroke();return}
  }else{
   const axis=['ArrowLeft','ArrowRight'].includes(e.key)?0:1;
   const sign=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1;
   keyboard[axis]=Math.min((axis?h:w)-.5,Math.max(.5,keyboard[axis]+sign*(e.shiftKey?10:1)));
  }
  paint();
 };
 area.onblur=()=>{keyboard=null;paint()};
 dialog.oninput=update;
 dialog.oncancel=e=>{if(busy)e.preventDefault()};
 dialog.onclose=()=>dialog.remove();
 dialog.onclick=async e=>{
  const button=e.target.closest('button');
  if(!button||busy||pointer!==null)return;
  error.hidden=true;
  if(button.matches('.region-close')){dialog.close();return}
  if(button===original){
   original.setAttribute('aria-pressed',String(original.getAttribute('aria-pressed')!=='true'));
   paint();return;
  }
  original.setAttribute('aria-pressed','false');
  if(button.dataset.mode){mode=button.dataset.mode;update();return}
  if(button.dataset.tool){
   if(tool!==button.dataset.tool)points=[];
   tool=button.dataset.tool;update();return;
  }
  if(button.matches('.region-finish')){endStroke();return}
  if(button.matches('.region-undo')){
   if(points.length)points.pop();
   else{
    edits.pop();layer.putImageData(base,0,0);
    for(const edit of edits)commit(edit);
    committed=layer.getImageData(0,0,w,h);
   }
   redraw();return;
  }
  if(button.matches('.region-reuse')){addEdit({tool:'reuse'});return}
  if(button.matches('.region-clear')){addEdit({tool:'clear'});return}
  const assign=onTarget&&button.matches('.region-target');
  const restore=previousImage&&button.matches('.region-recover');
  if(button!==apply&&button!==remove&&!assign&&!restore)return;
  busy=true;dialog.inert=true;
  try{
   if(button===remove)await onMask(null);
   else{
    const maskUrl=encode(makeMask(before,bits));
    if(restore){
      // Restore every covered pixel, including partially tinted edge pixels.
      const source=await pixels(previousImage,before,true);
      const output=surface(w,h).createImageData(w,h);
      output.data.set(before.data);
      for(let i=0;i<bits.length;i++)if(bits[i])output.data.set(source.data.subarray(i*4,i*4+4),i*4);
      const result=await verify(before,output,bits);
      if(!result.stats.changed)throw Error('The selected pixels already match the parent draft.');
      await onColor({...result,mask:maskUrl,restored:true,description:'Restored the selected pixels from the parent draft.'});
    }else if(assign)await onTarget({mask:maskUrl,color:color.value});
    else if(mode==='mask')await onMask(maskUrl);
    else{
     const rgb=color.value,opacity=+amount.value;
     const result=await verify(before,tint(before,bits,rgb,opacity/100,frame),bits);
     if(!result.stats.changed)throw Error('This accent leaves the selected pixels unchanged. Adjust the color or opacity.');
     await onColor({...result,mask:maskUrl,description:'Applied '+rgb.toUpperCase()+' at '+opacity+'% opacity within the selection.'});
    }
   }
   dialog.close();
  }catch(err){error.textContent=err.message;error.hidden=false}
  finally{busy=false;dialog.inert=false}
 };
 document.body.append(dialog);
 update();redraw();dialog.showModal();
 return dialog;
}
