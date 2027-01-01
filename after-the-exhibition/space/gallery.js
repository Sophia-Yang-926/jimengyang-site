// Orthographic gallery. Paper-thin paint and supports must not use the same
// spatial simplifier as solid objects. Keep the original sheets and their UVs.
(()=>{
const script=document.currentScript.src
const source=new URL('collection.js',script).href
const kites=new URL('../gallery256.js',script).href
let db
function get(url,key){
 if(window[key])return Promise.resolve(window[key])
 return new Promise((resolve,reject)=>{
  const s=document.createElement('script')
  s.src=url
  s.onload=()=>{s.remove();window[key]?resolve(window[key]):reject(Error('Gallery data unavailable'))}
  s.onerror=()=>{s.remove();reject(Error('Gallery network error'))}
  document.head.append(s)
 })
}
// The 9 mm room proxy merges independent edges at the seat and across the
// openwork. Keep the full six-material mesh for inspection. Decode each slice
// as a separate 16-bit draw call so WebGL 1 needs no 32-bit index extension.
async function porcelain(data,tag=9){
 if(!('DecompressionStream' in window))return []
 const {counts,center,scale,payload}=data||await get(new URL('../stool256.js',script).href,'ATEporcelain')
 const stream=new Blob([bytes(payload)]).stream().pipeThrough(new DecompressionStream('gzip'))
 const b=new Uint8Array(await new Response(stream).arrayBuffer())
 let p=0
 const out=[]
 for(const [n,length] of counts){
  const a=new Float32Array(n*3),colors=new Uint8Array(a.length),ix=new Uint16Array(length)
  for(let k=0;k<3;k++){
   let value=0
   for(let i=0;i<n;i++){
    value+=b[p]|(b[p+a.length]<<8)
    a[i*3+k]=(value<<16>>16)/scale+center[k];p++
   }
  }
  p+=a.length
  let j=0
  for(let i=0;i<length;i++,p++){
   j=(j+b[p]+256*b[p+length])&65535
   if(j>=n)throw Error('Ceramic index out of range')
   ix[i]=j
  }
  p+=length
  for(let k=0;k<3;k++)for(let i=0;i<n;i++)colors[3*i+k]=b[p++]
  out.push({a,colors,ix,tag,detail:tag===9})
 }
 if(p!==b.length)throw Error('Incomplete ceramic mesh')
 return out
}
// Unity's sea projection and the welded receivers are separate assets.
// Retain every original mesh island, including both bases and the rear faces.
async function signal(){
 const src=await get(new URL('../spaces27signal.js',script).href,'ATEreceiverMesh')
 return {assembly:await porcelain(src,4).catch(()=>[]),screen:src.screen}
}
function load(){
 if(!db)db=Promise.all([get(source,'galleryOrbitData'),get(kites,'ATEkiteParts'),porcelain().catch(()=>[]),signal().catch(()=>({assembly:[]}))])
   .then(([base,parts,stool,receiver])=>unpack(base,parts,stool,receiver))
   .catch(e=>{db=null;throw e})
 return db
}
const bytes=s=>{const bin=atob(s),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a}
const words=s=>new Uint16Array(bytes(s).buffer)
const position=s=>Float32Array.from(new Int16Array(bytes(s).buffer),v=>v/8000)
function opacity([w,h,runs]){
 const a=new Uint8Array(w*h)
 let k=0
 for(const v of words(runs)){const n=v&4095;a.fill((v>>12)*17,k,k+n);k+=n}
 return [w,h,a]
}
// Rebuild the centerlines as continuous tubes, including the thread and
// reed ribs that disappear entirely when an 11 mm clustering cell is used.
function frameModel(list,{tag,rod,coverage,film}){
 const a=[],colors=[],ix=[]
 const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u]
 const unit=v=>{const m=Math.hypot(...v)||1;return v.map(x=>x/m)}
 for(const [points,lines,radius,tint] of rod){
  const coords=position(points),links=new Set(words(lines)),n=coords.length/3
  let last=[0,0,1]
  for(let i=0;i<n;i++){
   const start=a.length/3
   const b=3*(links.has(i)?i+1:i),c=3*(links.has(i-1)?i-1:i)
   const v=unit([0,1,2].map(j=>coords[b+j]-coords[c+j]))
   if(Math.abs(last[0]*v[0]+last[1]*v[1]+last[2]*v[2])>.98)last=[0,1,0]
   const r=unit(cross(v,last)),s=cross(r,v);last=s
   for(let j=0;j<5;j++){
    const u=Math.sin(2*Math.PI*j/5),w=Math.cos(2*Math.PI*j/5)
    const linear=r.map((x,axis)=>x*u+s[axis]*w)
    const shade=.89+.22*linear[1]-.11*linear[0]
    for(let d=0;d<3;d++){a.push(coords[i*3+d]+radius*linear[d]);colors.push(Math.round(Math.min(255,shade*tint[d])))}
    const n=start+(j+1)%5,m=start+j
    if(links.has(i))ix.push(m,n,m+5,n,n+5,m+5)
   }
  }
 }
 list.push({a:new Float32Array(a),colors:new Uint8Array(colors),ix:new Uint16Array(ix),tag})
 const sheet=opacity(coverage)
 const clear=[1,1,new Uint8Array([0])]
 for(const [pos,idx,uv] of film){
  const a=position(pos)
  list.push({a,tag,uv:uv?words(uv):new Uint16Array(a.length/3*2),colors:new Uint8Array(a.length).fill(255),ix:words(idx),mask:uv?sheet:clear})
 }
}
// A close examination of the ceramic foot resolves the main floor at
// millimetre scale. Render a flush slab with a narrow contact shadow instead
// of enlarging the coarse, baked 49-texel/metre exhibition floor.
function porcelainFloor(){
 const n=896,w=3.4,h=5.2,texture=new Uint8Array(n*n*3)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=(i/n-.5)*w,z=(j/n-.5)*h
  const d=Math.hypot(x,z)
  const light=202+14*Math.exp(-(x*x+z*z)*.81)
  const shadow=48*Math.exp(-((Math.max(d-.115,0)/.015)**2))+24*Math.exp(-((d/.19)**2))
      +21*Math.exp(-((x-.032)**2/.025+(z-.052)**2/.063))
  const grout=Math.min(Math.abs(Math.abs(x%.64)-.32),Math.abs(Math.abs(z%.64)-.32))<.0028?17:0
  const shade=light-shadow-grout+2.45*((Math.imul((i+j*n)^249323,873412939)>>>12)%194773/194773-.5)
  const k=3*(j*n+i)
  texture[k]=shade+3;texture[k+1]=shade+2;texture[k+2]=shade
 }
 const x=-1.205,z=-.64
 return [[x-w/2,0,z-h/2,x+w/2,0,z-h/2,x+w/2,0,z+h/2,x-w/2,0,z+h/2],-1,[205,203,202],'fineFloor',[n,n,texture]]
}
function unpack({faces,meshes},parts,stool,receiver){
 const list=[...stool,...receiver.assembly]
 for(const part of receiver.assembly)for(let i=0;i<part.colors.length;i++)part.colors[i]=Math.min(240,part.colors[i]*1.3)
 // Restore the interior faces hidden in the axonometric cutaway.
 const surfaces=[...faces,porcelainFloor()]
 const interior=(v,rgb)=>surfaces.push([v,-1,rgb,'interior43'])
 const wall=(x0,x1,y0,y1,z,rgb)=>interior([x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z],rgb)
 const ceiling=(x0,x1,z0,z1,y,rgb)=>interior([x0,y,z0,x1,y,z0,x1,y,z1,x0,y,z1],rgb)
 ceiling(-3.6,4.8,-3.6,2.8,3.38,[224,221,215])
 ceiling(-6.9,-3.6,.08,2.8,2.71,[146,146,145])
 ceiling(-1.01,1.01,-4.86,-3.6,2.34,[166,160,146])
 wall(-3.6,4.8,2.47,3.38,-3.6,[234,231,223])
 wall(-1.07,1.07,2.34,2.47,-3.6,[198,193,182])
 interior([-3.6,2.71,.67,-3.6,2.71,2.36,-3.6,3.38,2.36,-3.6,3.38,.67],[224,222,216])
 // The track positions match the gallery construction drawing.
 for(const z of [1.522,-2.13]){
   ceiling(-3.1,4.1,z-.029,z+.029,3.35,[130,126,119])
   wall(-3.1,4.1,3.35,3.38,z-.029,[177,173,162])
   for(const x of (z>0?[-2.43,-1.105,.22,1.545,2.87]:[-2.04,.99,-1.03,-1.78])){
    const ring=(k,h,r)=>[x+r*Math.cos(k),3.35-h,z+(z>0?.66:-.66)*h+r*Math.sin(k)]
    const n=16
    for(let i=0;i<n;i++){
     const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,v=185+Math.round(45*Math.sin(a-.6))
     interior([...ring(a,.04,.052),...ring(a,.205,.052),...ring(b,.205,.052),...ring(b,.04,.052)],[v,v,v-2])
     interior([...ring(a,.205,.052),...ring(b,.205,.052),...ring(b,.205,0),...ring(a,.205,0)],[255,252,239])
    }
    wall(x-.013,x+.013,3.26,3.36,z,[138,134,123])
   }
 }
 if(receiver.screen){
  surfaces.push([[-7.746,2.0745,-1.541,-7.746,2.0745,-3.487,-7.746,.9795,-3.487,-7.746,.9795,-1.541],4,[242,242,245],'west',receiver.screen])
 }
 for(const [v,tag,color,cut,pic] of surfaces){
  const a=new Float32Array(v)
  // The ceiling suspension must end at the exported cage eye, not its
  // original center. Only the five cutaway faces make up this hanger.
  if(tag===1&&Math.abs(a[0]-1.238)<.006){
   for(let i=0;i<a.length;i+=3){a[i]+=.026;a[i+2]-=.002}
  }
  if(cut.startsWith('divider')){
   list.push({a:a.slice(),tag,colors:new Uint8Array([...color,...color,...color,...color]),cut:'interior43',ix:new Uint16Array([0,1,2,0,2,3])})
   for(let i=1;i<a.length;i+=3)a[i]*=.21
  }
  list.push({a,tag,colors:new Uint8Array([...color,...color,...color,...color]),cut,pic:pic&&[pic[0],pic[1],typeof pic[2]==="string"?bytes(pic[2]):pic[2]],ix:new Uint16Array([0,1,2,0,2,3])})
 }
 for(const [tag,pos,col,idx] of [...meshes.filter(([tag])=>tag!==4),...window.ATEgallerySupports]){
  if(tag===6||tag===7||(tag===4&&receiver.assembly.length))continue
  const a=Float32Array.from(new Int16Array(bytes(pos).buffer),v=>v/4000)
  list.push({a,tag,proxy:tag===9&&stool.length>0,colors:bytes(col),ix:a.length>196605?new Uint32Array(bytes(idx).buffer):new Uint16Array(bytes(idx).buffer)})
 }
 for(const part of parts)frameModel(list,part)
 for(const o of list){
  const v=o.a
  let x=0,y=0,z=0
  for(let i=0;i<v.length;i+=3){x+=v[i];y+=v[i+1];z+=v[i+2]}
  o.center=[x*3/v.length,y*3/v.length,z*3/v.length]
 }
 return list
}
// Transparent sheets are composited in camera order after the solid pass.
function order(list,{x,y,z,s,c,p,q,visible}){
 const solids=[],translucent=[]
 for(const item of list){
  const o=item.o
  if(!visible(o))continue
  if(!o.mask){solids.push(item);continue}
  const [a,b,d]=o.center
  item.depth=q*(b-y)-p*(s*(a-x)+c*(d-z))
  translucent.push(item)
 }
 return solids.concat(translucent.sort((a,b)=>a.depth-b.depth))
}

const clamp=(v,l,r)=>Math.max(l,Math.min(r,v))
const targets=[[4.74,1.49,1.19,1.34,7.5],[1.30,1.16,-1.13,.48,6.4],[3.86,1.02,-1.32,1.14,3.84],[-6.23,1.40,2.37,-.55,6.5],[-6.32,1.36,-2.13,-1.675,4.93],[.22,1.5,2.72,0,2.28],[-2.70,1.64,-.43,-1.27,6.72],[-2.76,1.55,-2.25,-1.84,6.18],[-2.05,1.49,-3.57,3,11.1],[-1.205,.178,-.64,.55,17.5]]
const home=[-1.23,1.2,-.61,.32,.63,1]
function frame(cam,w,h,selected){
 const [x,y,z,yaw,pitch,zoom]=cam, c=Math.cos(yaw),s=Math.sin(yaw),p=Math.cos(pitch),q=Math.sin(pitch)
 // Fit the tall back corners at oblique angles without clipping either annex.
 let diameter=10.35,span=14.55
 if(zoom<1.6){
  const fit=clamp((1.6-zoom)/.6,0,1)
  for(const [a,d] of [[-6.96,2.84],[-6.96,-3.92],[4.86,2.84],[4.86,-3.7],[-1.05,-4.9],[1.05,-4.9]]){
   const forward=(a-home[0])*s+(d-home[2])*c
   const yMax=Math.max(Math.abs(2.26*p+q*forward),Math.abs(-1.43*p+q*forward))
   diameter=Math.max(diameter,10.35+(2.12*yMax-10.35)*fit)
   span=Math.max(span,14.55+(2.10*Math.abs((a-home[0])*c-(d-home[2])*s)-14.55)*fit)
  }
 }
 const k=Math.min(w/span,h/diameter)*zoom
 function xyz(a,b,d){
  const f=s*(a-x)+c*(d-z)
  return [w*.5+k*(c*(a-x)-s*(d-z)),h*.50-k*(p*(b-y)+q*f),q*(b-y)-p*f]
 }
 return {x,y,z,c,s,p,q,w,h,k,xyz,visible:o=>{
  if(o.cut==='interior43')return false
  const nearStool=selected===9&&zoom>11&&p>.62&&q>.205
  if(o.cut==='fineFloor')return nearStool
  if(zoom>3.5&&selected===4&&o.tag===4&&o.cut===''&&o.center[0]>-4.7)return false
  if(nearStool&&o.tag===-1&&o.pic&&o.a[1]===0&&o.a[0]===Math.fround(-3.6)&&o.a[3]>4.7)return false
  if(o.tag===9&&(o.proxy||o.detail)){
   const close=selected===9||zoom>3&&Math.hypot(x+1.205,z+.64)<1.45
   if(close!==!!o.detail)return false
  }
  if(zoom>1.85&&selected>=0){
   if(o.tag===selected&&o.cut!=='west')return true
   const [cx,cy,cz]=o.center
   const front=q*(cy-y)-p*(s*(cx-x)+c*(cz-z))
   if(front>.88&&(o.tag>=0||cy>.06))return false
  }
  if(zoom>1.85&&o.cut?.startsWith('divider'))return false
  if(o.cut==='front')return c<-.002
  if(o.cut==='back')return c>=-.002
  if(o.cut==='east')return s>0
  if(o.cut==='west')return s<=0
  return true
 }}
}
// The two render paths share depth, clipping, camera basis and texture coordinates.
function hardware(canvas,list){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true})
 if(!gl)throw Error('Use canvas renderer')
 const program=gl.createProgram()
 function compile(type,src){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 compile(gl.VERTEX_SHADER,`attribute vec3 pos, color;attribute vec2 uv;
  uniform vec3 center;uniform mat3 view;uniform float lens;varying vec3 rgb;varying vec2 tx;
  void main(){vec3 v=view*(pos-center); gl_Position=lens>0.?vec4(v.xy,v.z*32.16-.09,v.z*32.):vec4(v,1.);rgb=color;tx=uv;}`)
 compile(gl.FRAGMENT_SHADER,`precision mediump float;uniform int textured;uniform sampler2D tex;varying vec3 rgb;varying vec2 tx;
  void main(){if(textured==0)gl_FragColor=vec4(rgb,1.);
  else if(textured==1)gl_FragColor=texture2D(tex,tx);
  else {
   float a=texture2D(tex,tx).r;
   gl_FragColor=vec4(mix(vec3(.83,.89,.91),vec3(.999,.986,.958),a),.097+.903*a);
  }}`)
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('shader')
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1)
 const attr=n=>gl.getAttribLocation(program,n),u=n=>gl.getUniformLocation(program,n)
 const pos=attr('pos'),rgb=attr('color'),uv=attr('uv'),lens=u('lens'),view=u('view'),origin=u('center'),tex=u('textured')
 function put(a,kind=gl.ARRAY_BUFFER){const b=gl.createBuffer();gl.bindBuffer(kind,b);gl.bufferData(kind,a,gl.STATIC_DRAW);return b}
 const tc=put(new Float32Array([0,0,1,0,1,1,0,1]))
 const masks=new Map()
 const objects=list.map(o=>{
  let t
  if(o.pic){
   t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
   for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR)
   for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,o.pic[0],o.pic[1],0,gl.RGB,gl.UNSIGNED_BYTE,o.pic[2])
  }
  if(o.mask){
   t=masks.get(o.mask)
   if(!t){
    t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);masks.set(o.mask,t)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
    for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,o.mask[0],o.mask[1],0,gl.LUMINANCE,gl.UNSIGNED_BYTE,o.mask[2])
    gl.generateMipmap(gl.TEXTURE_2D)
   }
  }
  if(o.ix.BYTES_PER_ELEMENT===4&&!gl.getExtension('OES_element_index_uint'))throw Error('indices')
  return {o,uvs:o.uv&&put(o.uv),a:put(o.a),b:put(o.colors),i:put(o.ix,gl.ELEMENT_ARRAY_BUFFER),t}
 })
 gl.enableVertexAttribArray(pos);gl.enableVertexAttribArray(rgb)
 const pointer=(n,b,l,type=gl.FLOAT)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(n,l,type,type!==gl.FLOAT,0,0)}
 function draw(f){
  const {x,y,z,c,s,p,q,w,h,k}=f,X=2*k/w,Y=2*k/h
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform1f(lens,f.inside?1:0);gl.uniform3f(origin,x,y,z)
  gl.uniformMatrix3fv(view,false,[X*c,Y*q*s,p*s/32,0,Y*p,-q/32,-X*s,Y*q*c,p*c/32])
  let plastic=false
  for(const {o,a,b,i,t,uvs} of order(objects,f)){
   if(uvs&&!plastic){
    plastic=true;gl.depthMask(false);gl.enable(gl.BLEND)
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
   }
   pointer(pos,a,3);pointer(rgb,b,3,gl.UNSIGNED_BYTE)
   if(t){gl.enableVertexAttribArray(uv);pointer(uv,uvs||tc,2,uvs?gl.UNSIGNED_SHORT:gl.FLOAT);gl.bindTexture(gl.TEXTURE_2D,t)}else gl.disableVertexAttribArray(uv)
   gl.uniform1i(tex,uvs?2:t?1:0)
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.drawElements(gl.TRIANGLES,o.ix.length,o.ix.BYTES_PER_ELEMENT===2?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT,0)
  }
  gl.depthMask(true);gl.disable(gl.BLEND)
 }
 // Bind the moving image only to the physical wall quad. Leave the receiver
 // meshes in front so they continue to occlude the image as the camera turns.
 const plate=objects.find(({o})=>o.tag===4&&o.cut==='west'&&o.pic)
 if(plate)draw.project=movie=>{
  if(movie.readyState<2)return
  gl.bindTexture(gl.TEXTURE_2D,plate.t)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,movie)
 }
 draw.release=()=>{for(const {a,b,i,t,uvs}of objects){if(uvs)gl.deleteBuffer(uvs);gl.deleteBuffer(a);gl.deleteBuffer(b);gl.deleteBuffer(i);if(t&&!uvs)gl.deleteTexture(t)}for(const t of masks.values())gl.deleteTexture(t);gl.deleteBuffer(tc);gl.deleteProgram(program)}
 return draw
}
function software(canvas,list){
 const ctx=canvas.getContext('2d')
 let image,out,zbuf,width,height
 function pack(rgb,i){return 0xff000000|rgb[i]|(rgb[i+1]<<8)|(rgb[i+2]<<16)}
 const prepared=list.map(o=>{
  const pixels=o.pic?new Uint32Array(o.pic[0]*o.pic[1]):null
  if(pixels)for(let i=0;i<pixels.length;i++)pixels[i]=pack(o.pic[2],i*3)
  return {o,coords:new Float32Array(o.a.length),pixels}
 })
 function tri(v,a,b,d,col,pixels,tw,th,second,sheet,uv){
  const x=v[a],y=v[a+1],z=v[a+2],bx=v[b],by=v[b+1],dx=v[d],dy=v[d+1]
  const l=Math.max(0,Math.ceil(Math.min(x,bx,dx)-.5)),r=Math.min(width-1,Math.floor(Math.max(x,bx,dx)-.5))
  if(r<l)return
  const t=Math.max(0,Math.ceil(Math.min(y,by,dy)-.5)),bottom=Math.min(height-1,Math.floor(Math.max(y,by,dy)-.5))
  if(bottom<t)return
  const det=(bx-x)*(dy-y)-(dx-x)*(by-y)
  if(Math.abs(det)<1e-7)return
  const du=(dy-y)/det,dv=(y-by)/det,j=(x-dx)/det,k=(bx-x)/det,bz=v[b+2]-z,dz=v[d+2]-z
  for(let sy=t;sy<=bottom;sy++){
   let u=(l+.5-x)*du+(sy+.5-y)*j,vv=(l+.5-x)*dv+(sy+.5-y)*k
   let ix=sy*width+l
   for(let sx=l;sx<=r;sx++,ix++,u+=du,vv+=dv){
    if(u<-.00001||vv<-.00001||u+vv>1.00001)continue
    const depth=z+bz*u+dz*vv
    if(depth<zbuf[ix])continue
    if(sheet){
     const [w,h,alpha]=sheet
     const aa=a/3*2,bb=b/3*2,dd=d/3*2
     const tx=Math.min(w-1,((uv[aa]*(1-u-vv)+uv[bb]*u+uv[dd]*vv)*w/65535)|0)
     const ty=Math.min(h-1,((uv[aa+1]*(1-u-vv)+uv[bb+1]*u+uv[dd+1]*vv)*h/65535)|0)
     const p=alpha[ty*w+tx]/255,op=.097+.903*p
     const before=out[ix],r=(before&255)*(1-op)+(212+43*p)*op,g=((before>>8)&255)*(1-op)+(227+25*p)*op,bv=((before>>16)&255)*(1-op)+(232+12*p)*op
     out[ix]=0xff000000|Math.round(r)|(Math.round(g)<<8)|(Math.round(bv)<<16)
     continue
    }
    zbuf[ix]=depth
    out[ix]=pixels?pixels[Math.min(tw-1,((second?u:u+vv)*tw)|0)+Math.min(th-1,((second?u+vv:vv)*th)|0)*tw]:col
   }
  }
 }
 const draw=f=>{
  const {x,y,z,c,s,p,q,w,h,k}=f
  if(width!==w||height!==h){
   width=w;height=h;image=ctx.createImageData(w,h);out=new Uint32Array(image.data.buffer);zbuf=new Float32Array(out.length)
  }
  zbuf.fill(-1e5);out.fill(0)
  for(const {o,coords:v,pixels} of order(prepared,f)){
   const {a,colors,ix}=o
   for(let i=0;i<a.length;i+=3){
    const rx=a[i]-x,ry=a[i+1]-y,rz=a[i+2]-z,fw=s*rx+c*rz
    v[i]=w*.5+k*(c*rx-s*rz);v[i+1]=h*.5-k*(p*ry+q*fw);v[i+2]=q*ry-p*fw
   }
   for(let i=0;i<ix.length;i+=3){
    const b=ix[i]*3
    tri(v,b,ix[i+1]*3,ix[i+2]*3,pack(colors,b),pixels,pixels?o.pic[0]:0,pixels?o.pic[1]:0,i>0,o.mask,o.uv)
   }
  }
  ctx.putImageData(image,0,0)
 }
 draw.software=true;return draw
}

const zhPage=false
const lang=(en,cn)=>zhPage?cn:en
const artNames=['Giverny, Missouri','Care','Her Body Was There Before I Found It','A Flame Takes Shape','There Is No Water Like That of Home','After Sophia Yang','Lavender Takes Flight','A Butterfly Takes Wing','Wedding Song, Second Stanza','A Sprig of Borrowed Spring']
const coordinates=[[4.22,1.22],[1.25,-1.2],[3.92,-1.51],[-5.87,1.98],[-6.2,-1.99],[.26,2.35],[-2.64,-.19],[-2.76,-1.93],[-1.9,-3.08],[-1.16,-.71]]
const paint=lang('Painting','绘画'),mix=lang('Mixed media','综合材料'),sculpt=lang('Sculpture','雕塑'),media=lang('New media','新媒体'),ceramics=lang('Ceramics','陶瓷')
const records=[
 [paint,lang('Oil on primed canvas, wood stretcher','布面油画、木质内框'),
 lang('At 54 inches wide, this canvas needs a long crate if it stays stretched. I paired it with a smaller painting to examine when reducing the size of a package begins to put the paint layer at risk.','这幅画宽约 137 厘米，保留内框就需要较长的包装箱。我将它与小幅油画对照，考察运输尺寸何时会迫使人拆下画布，增加颜料层受损的风险。')],
 [mix,lang('Glazed ceramic, steel, chain','釉面陶瓷、钢材、链条'),
 lang('The ceramic pieces are brittle. The steel cage resists compression but takes up most of the crate. I chose this combination to study how separating materials changes both the protection each needs and the space it occupies.','陶瓷易碎，钢笼能承受较大的压力，却占去大部分箱内空间。这件装置让我比较两种材料分装后各自需要的支撑，以及整件作品的包装体积。')],
 [sculpt,lang('Silicone, plaster, foam, fabric and wire on steel','硅胶、石膏、泡沫、织物、金属丝、钢架'),
 lang('A flexible sculpture takes its shape partly from the frame that bears its weight. This work lets me test whether the same forms can be reinstalled when only the support has changed.','柔性雕塑的形态取决于支架的承重位置。即使雕塑本体保存完好，更换支架仍会改变它的轮廓。选取这件作品是为了比较保留和替换原有支撑对重展的影响。')],
 [mix,lang('Cut paper, curved rods, light and airflow','剪纸、弧形支杆、灯光与气流'),
 lang('Each paper cutout bends in moving air and casts a changing shadow. I included a light, fragile installation to examine how a crease acquired in transit can alter its movement under the same lighting.','薄纸随气流摆动，投影也随之改变。这件轻质装置用于研究运输中留下的一道折痕，如何改变纸片的运动及其在相同灯光下的投影。')],
 [media,lang('Video projection, two steel receivers','影像投影、两座钢制接收器'),
 lang('Packing the receivers protects the hardware. A future installation also depends on the image file, projection distance and alignment. I included this work to compare the records a new media installation needs with the objects that fit inside a crate.','包装可以保护钢制接收器。重展还需要影像文件、投影距离和设备位置的记录。我用这件作品考察新媒体装置中必须与实物一同保存的技术信息。')],
 [paint,lang('Twenty painted wood panels','二十块木质画板'),
 lang('The panels are small enough to move individually. The work spans a wall because ten pairs follow a particular sequence. I included it to examine the risk of losing order when a large work travels in compact packages.','单块画板便于搬运，十组画的配对与次序却决定了整面墙的构图。这个系列用于考察大型作品分装时，部件编号和位置记录怎样影响复原。')],
 [mix,lang('Painted transparent film, reed frame, cotton thread','绘有文字的透明薄膜、细杆骨架、棉线'),
 lang('The overlapping sheets carry handwriting. A small shift in the tension of the frame changes which lines overlap. I chose the kite to study how packing pressure can affect the legibility of a work without tearing its surface.','手写文字分布在相互叠合的透明薄膜上。骨架张力改变，字行也会错位。我借这件风筝考察包装挤压如何在膜面没有撕裂的情况下影响文字的可读性。')],
 [mix,lang('Painted film, flexible wood, thread and ribbon','绘有图案的薄膜、弹性木条、线与尾带'),
 lang('Unlike the layered kite, the wings can lie flat. The two trailing ribbons still need space to hang freely. Together the kites distinguish the space a work occupies in a box from the clearance it needs in motion.','与多层风筝相比，蝶翼可以平放，尾带却需要足够的摆动余量。两件作品让人区分静置时的装箱尺寸和运行时所需的空间。')],
 [paint,lang('Oil on canvas, 16 × 16 inches','布面油画，约 41 × 41 厘米'),
 lang('The small canvas can travel on its stretcher in a compact box. Comparing it with a larger oil painting shows how scale affects the decision to remove a stretcher.','这件小幅油画可以连同内框装入较小的箱子。与大幅油画对照，有助于判断尺寸在拆框决策中所起的作用。')],
 [ceramics,lang('Pierced, glazed ceramic','镂空釉面陶瓷'),
 lang('A compact object can be difficult to secure. The narrow ceramic bridges between openings can crack under a point load. I chose this piece to study where a support can safely touch a pierced form.','体量小并不意味着容易固定。镂空之间的薄壁在局部受压时容易开裂。这件作品把考察重点放在支撑位置，以及衬垫如何分散压力。')]
]
const serial=i=>String(i+1).padStart(2,'0')
const plate=(i,alt='')=>`<img loading="lazy" decoding="async" src="/assets/after/research/map${i}.jpg" alt="${alt}">`
function renderGallery(){
 return `<div class="lab-map gv" id="ate-space-tour" translate="no">
 <div class="lab-plan-grid gv-body"><div class="gv-figure">
  <div class="lab-plan" hidden><img loading="lazy" decoding="async" src="/assets/after/research/plan.jpg" alt="${lang('Layout of the main exhibition room and two adjoining galleries','主展厅与两间侧厅的平面布局')}">
   ${coordinates.map(([x,z],i)=>`<button type="button" data-gpin="${i}" style="left:${(x+7.75)*7.82}%;top:${(3.19-z)*13.45}%" aria-label="${artNames[i]}" aria-pressed="false"><span>${serial(i)}</span></button>`).join('')}
  </div>
 </div></div>
 </div>`
}
window.ATEgallery256={render:renderGallery,artNames,records,plate}
window.installOrbit=(root,listen,cleanups,zh)=>{
 const intro=root.querySelector('#ate-space-tour')
 if(!intro)return
 const $=s=>intro.querySelector(s), $$=s=>[...intro.querySelectorAll(s)],t=(en,cn)=>zh?cn:en
 const plan=$('.lab-plan'),works=$$('[data-gwork]'),pins=$$('[data-gpin]'),names=artNames
 if(!plan||!pins.length||$('.orbit'))return
 const act=(key,title)=>`<button type="button" data-angle="${key}" title="${title}" aria-label="${title}"><span>${title}</span></button>`
 const node=document.createElement('div');node.className='orbit';node.setAttribute('translate','no')
 node.innerHTML=`<div class="orbit-head"><div class="orbit-options" role="group" aria-label="${t('Gallery view','展厅视图')}">${act('orbit',t('3D gallery','三维展厅'))}${act('eyes',t('Eye level','观众视角'))}${act('plan',t('Floor plan','平面图'))}</div>${act('expand',t('Expand','全屏查看'))}</div>
 <div class="orbit-view"><canvas tabindex="0" aria-label="${t('Use the arrow keys to rotate, plus or minus to zoom and 0 to reset.','方向键旋转展厅，加减键缩放，按 0 键复位。')}"></canvas>
 <div class="orbit-pinset">${names.map((name,i)=>`<button type="button" title="${name}" style="--beat43:${i*.44}s" data-orbit="${i}" aria-label="${name}" aria-pressed="false"><span>${serial(i)}</span></button>`).join('')}</div>
 <div class="orbit-legend" hidden><button type="button" data-angle="reset" class="return-to-room">${t('Gallery','回到全景')}</button><em></em></div>
 <span class="orbit-loading" role="status">${t('Opening the gallery…','正在打开三维展厅…')}</span>
 </div>
 <label class="eye43" hidden><span>${t('Eye height','眼高')}</span><input type="range" min="110" max="185" step="1" value="160"><output>1.60 m</output></label>
 <div class="orbit-row">
  <span class="gv-help">${t('Drag to rotate. Select a number for a closer view.','拖动旋转，点选编号靠近作品。')}</span>
  <div role="group" aria-label="${t('Camera controls','展厅视角')}">
   ${act('left',t('Turn left','左转'))}${act('right',t('Turn right','右转'))}
   ${act('out',t('Zoom out','缩小'))}${act('in',t('Zoom in','放大'))}
   ${act('pins',t('Hide labels','隐藏编号'))}${act('reset',t('Reset','复位'))}
  </div>
 </div>`
 plan.before(node)
 const stage=node.querySelector('.orbit-view'),label=stage.querySelector('em'),hint=node.querySelector('.orbit-loading'),markers=$$('[data-orbit]')
 const button=cmd=>node.querySelector('.orbit-row [data-angle="'+cmd+'"], .orbit-head [data-angle="'+cmd+'"]')
 const press=(id,on)=>button(id).setAttribute('aria-pressed',String(on))
 let chosen=-1,inside=false,eyeY=1.60,viewYaw=.48,tilt=.063,scale=1
 const eyeLabel=node.querySelector('.eye43'),handle=eyeLabel.querySelector('input')
 function human(w,h){
  const s=Math.sin(viewYaw),c=Math.cos(viewYaw),p=Math.cos(tilt),q=Math.sin(tilt)
  return {x:0,y:eyeY,z:-3.3,c,s,p,q,w,h,k:Math.min(.77*h,.57*w)*scale,inside:true,visible:o=>!o.proxy&&!o.cut?.startsWith('divider')&&o.cut!=='fineFloor'}
 }
 function resetEyes(){viewYaw=.48;tilt=.063;scale=1;handle.value=160;updateHeight()}
 function updateHeight(){
  eyeY=+handle.value/100
  eyeLabel.querySelector('output').textContent=eyeY.toFixed(2)+' m'
  handle.setAttribute('aria-valuetext',eyeY.toFixed(2)+t(' metres',' 米'))
  node.dataset.eyes=eyeY.toFixed(2)
  intro.dispatchEvent(new CustomEvent('eyechange43',{bubbles:true,detail:eyeY}));request()
 }
 listen(handle,'input',updateHeight)
 function toggleEye(on){
  inside=on;node.classList.toggle('inside43',on)
  eyeLabel.hidden=!on;press('eyes',on);press('orbit',!on&&mode)
  if(on){preview(-1);active=-1;tween=null;cam=home.slice();updateHeight();projection()}
  help.textContent=on?t('Drag to look around from the entrance.','从入口望向展厅，拖动可环顾四周。'):instructions
  request()
 }
 function preview(i){
  if(i===chosen)return
  chosen=i
  help.textContent=i<0?instructions:names[i]
  ;[pins,works].forEach(set=>set.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i))))
  
 }

 let canvas=stage.querySelector('canvas'),draw,closed=false,cam=home.slice(),tween,raf=0,mode=true,showPins=true,active=-1,drag=new Map(),big=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 // Both source channels are recorded 16 fps views from the Unity installation.
 // Fetch them only if the viewer enters the projection room.
 const screenVideo=document.createElement('video')
 screenVideo.muted=true;screenVideo.loop=true;screenVideo.playsInline=true
 let movieURLs,loading,channel=-1,lastPrinted=-1,filmTimer=0
 const projection=()=>{
  const watch=!closed&&mode&&active===4&&!held&&draw?.project&&!reduced.matches&&inView&&!document.hidden
  if(!watch){
   clearInterval(filmTimer);filmTimer=0
   if(!screenVideo.paused)screenVideo.pause()
   return
  }
  if(!movieURLs){
   if(loading)return
   loading=true
   get(new URL('../spaces27tide.js',script).href,'ATEprojectionFilms').then(data=>{
    if(closed)return
    movieURLs=data.map(v=>URL.createObjectURL(new Blob([bytes(v)],{type:'video/mp4'})))
    projection()
   }).catch(()=>{loading=false})
   return
  }
  const desired=cam[5]>6.15?1:0
  if(desired!==channel){
   channel=desired;lastPrinted=-1;screenVideo.src=movieURLs[desired]
  }
  if(screenVideo.paused)screenVideo.play().catch(()=>{})
  if(!filmTimer)filmTimer=setInterval(()=>{
   if(screenVideo.readyState<2||!draw?.project)return
   const current=Math.floor(screenVideo.currentTime*16)
   if(current===lastPrinted)return
   lastPrinted=current;draw.project(screenVideo);request()
  },62)
 }
 cleanups.push(()=>{
  clearInterval(filmTimer);screenVideo.pause();screenVideo.removeAttribute('src');screenVideo.load()
  movieURLs?.forEach(u=>URL.revokeObjectURL(u))
 })
 // Use a single work index, shared by the plan and the perspective view.
 const help=node.querySelector('.gv-help'),instructions=help.textContent
 function guide(i){if(inside)return
   help.textContent=i<0?(active<0?instructions:names[active]):serial(i)+'  '+names[i]
   for(const group of [works,markers,pins])group.forEach((el,k)=>el.classList.toggle('find-item',i===k))
 }
 for(const group of [works,markers,pins])group.forEach((el,k)=>{
   listen(el,'pointerenter',e=>{if(e.pointerType==='mouse')guide(k)})
   listen(el,'pointerleave',()=>guide(-1))
   listen(el,'focusin',()=>guide(k));listen(el,'focusout',()=>guide(-1))
 })
 const area=$('.lab-plan-grid'),expand=button('expand'),pinControl=button('pins')
 const setBig=flag=>{
  big=flag
  node.setAttribute('role',flag?'dialog':'group');node.setAttribute('aria-label',t('Virtual gallery','虚拟展厅'))
  if(flag)node.setAttribute('aria-modal','true');else node.removeAttribute('aria-modal')
  node.classList.toggle('orbit-big',big);document.documentElement.classList.toggle('orbit-open',big)
  const text=big?t('Close','关闭'):t('Expand','全屏查看')
  expand.textContent=text;expand.title=text;expand.setAttribute('aria-label',text)
  request()
 }
 function display(flag){
  mode=flag;projection();plan.hidden=flag;stage.hidden=!flag;node.querySelector('.orbit-row').hidden=!flag
  expand.hidden=!flag
  press('orbit',flag&&!inside);press('plan',!flag);press('eyes',inside)
  area.classList.toggle('has-orbit',flag)
  if(!flag&&big)setBig(false)
  if(flag&&chosen<0&&active>=0)go('reset')
  else if(flag&&chosen>=0&&active!==chosen)focus(chosen)
  else if(flag)request()
 }
 function request(){if(!closed&&!raf&&mode&&draw)raf=requestAnimationFrame(render)}
 function render(now){
  raf=0
  if(closed||!mode||!draw)return
  if(tween){
   const u=clamp((now-tween.start)/tween.d,0,1)
   cam=tween.a.map((v,i)=>v+(tween.b[i]-v)*(u*u*(3-2*u)))
   if(u===1)tween=null
   else request()
  }
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return
  const moving=!!(tween||drag.size),max=draw.software?(moving?650:1640):2420
  const ratio=Math.min(max/Math.max(w,h),Math.max(devicePixelRatio,1.6))
  const pw=Math.round(ratio*w),ph=Math.round(ratio*h)
  if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph}
  if(active===4){if(channel!==(cam[5]>6.15?1:0))projection()}else if(filmTimer)projection()
  draw(inside?human(pw,ph):frame(cam,pw,ph,active))
  const screen=frame(cam,w,h,active),shown=[]
  markers.forEach((pin,i)=>{
   const [x,y,z]=targets[i], [left,ty]=screen.xyz(x,y+(i===9?.28:i===1?.59:i===2?.97:i===5?.61:.5),z), top=Math.max(16,ty+(i===8?10:-13))
   const hidden=inside||!showPins||pins[i].disabled||cam[5]>2.25||left<15||left>w-15||top<15||top>h-14
   pin.hidden=hidden
   if(hidden)return
   let py=top
   for(const offset of [0,-30,30,-58,58]){
    const candidate=top+offset
    if(candidate>=14&&candidate<h-13&&!shown.some(([u,v])=>Math.hypot(u-left,v-candidate)<29)){
     py=candidate;break
    }
   }
   shown.push([left,py]);pin.style.transform='translate('+left+'px,'+py+'px) translate(-50%,-50%)'
   pin.setAttribute('aria-pressed',pins[i].getAttribute('aria-pressed'))
  })
  stage.dataset.view=cam.map(v=>v.toFixed(2)).join(',')
  label.parentElement.hidden=active<0||cam[5]<1.6
  pinControl.hidden=inside||cam[5]>2.25
  if(active>=0&&label.textContent!==names[active])label.textContent=names[active]
 }
 function move(to){
  const end=to.slice()
  end[3]=cam[3]+Math.atan2(Math.sin(to[3]-cam[3]),Math.cos(to[3]-cam[3]))
  if(reduced.matches){tween=null;cam=end}
  else tween={a:cam.slice(),b:end,start:performance.now(),d:Math.abs(cam[5]-to[5])>1?700:340}
  request()
 }
 function focus(i){
  if(inside)toggleEye(false)
  active=i
  if(i===4)held=false
  projection()
  const [x,y,z,a,m]=targets[i]
  move([x,y,z,a,i===9?.32:i===4?.109:i===6||i===7?.13:.21,m])
 }
 function go(key){
  if(key==='expand')return setBig(!big)
  if(key==='eyes'){display(true);toggleEye(true);return}
  if(key==='orbit'||key==='plan'){if(inside)toggleEye(false);if(mode&&key==='orbit')return go('reset');return display(key==='orbit')}
  if(inside){
   if(key==='left'||key==='right')viewYaw+=key==='left'?-.39:.39
   if(key==='up'||key==='down')tilt=clamp(tilt+(key==='up'?-.14:.14),-.92,1.23)
   if(key==='in'||key==='out')scale=clamp(scale*(key==='in'?1.21:1/1.21),.84,2.2)
   if(key==='reset')resetEyes()
   return request()
  }
  if(key==='pins'){
   showPins=!showPins;press('pins',showPins)
   const action=showPins?t('Hide labels','隐藏编号'):t('Show labels','显示编号')
   pinControl.textContent=action;pinControl.title=action;pinControl.setAttribute('aria-label',action)
   return request()
  }
  if(key==='reset'||key==='top'){preview(-1);active=-1;const c=home.slice();if(key==='top'){c[3]=.001;c[4]=Math.PI/2-.001}move(c);return}
  const next=(tween?tween.b:cam).slice()
  if(key==='left'||key==='right')next[3]+=(key==='left'?-1:1)*.51
  if(key==='up'||key==='down')next[4]=clamp(next[4]+(key==='up'?.18:-.18),.08,1.569)
  if(active===4&&(key==='in'||key==='out')){held=false;projection()}
  if(key==='in'||key==='out')next[5]=clamp(next[5]*(key==='in'?1.36:1/1.36),.78,19)
  if(key==='out'&&active>=0&&next[5]<2.25)return go('reset')
  move(next)
 }
 listen(node,'click',e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.hasAttribute('data-orbit'))pins[+b.dataset.orbit].click()
  else go(b.dataset.angle)
 })
 listen(intro,'click',e=>{
  const b=e.target.closest('[data-gwork],[data-gpin]')
  if(!b)return
  const idx=+(b.dataset.gwork??b.dataset.gpin)
  preview(idx)
  if(!mode)display(true);else focus(idx)
 })
 listen(document,'keydown',e=>{
  if(big&&e.key==='Escape'){setBig(false);expand.focus({preventScroll:true});return}
  if(e.target===handle&&e.key!=='Tab')return
  if(!big&&e.target!==canvas)return
  if(e.key==='Tab'&&big){
   const focusable=[...node.querySelectorAll('button:not([hidden]),canvas,input')].filter(e=>e.getClientRects().length)
   const end=e.shiftKey?0:focusable.length-1
   if(e.target===focusable[end]){e.preventDefault();focusable[focusable.length-1-end].focus()}return
  }
  const cmd={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'in','=':'in','-':'out','0':'reset'}[e.key]
  if(cmd){e.preventDefault();go(cmd)}
 })
 function pick(x,y){
  if(inside||active>=0&&cam[5]>1.6)return
  const r=canvas.getBoundingClientRect(),f=frame(cam,r.width,r.height,active)
  let score=1,hit=-1
  // Compare projected extents, including the two rows of panels and the actual work height.
  const sizes=[[.07,.76,.7],[.46,.68,.32],[.47,1,.9],[.64,.65,.5],[.6,.58,.52],[2.95,.73,.1],[.36,.6,.57],[.18,.7,.51],[.24,.24,.08],[.23,.24,.2]]
  targets.forEach(([a,b,d],i)=>{
   if(pins[i].disabled)return
   const [u,v]=f.xyz(a,b,d),[w,h,depth]=sizes[i]
   const dx=(x-r.left-u)/Math.max(16,f.k*(Math.abs(f.c)*w+Math.abs(f.s)*depth)+5)
   const dy=(y-r.top-v)/Math.max(16,f.k*(Math.abs(f.p)*h+f.q*(Math.abs(f.c)*depth+Math.abs(f.s)*w))+5)
   const dist=dx*dx+dy*dy
   if(dist<score){score=dist;hit=i}
  })
  if(hit>=0)pins[hit].click()
 }
 function bind(){
  let tap=null
  const dist=()=>{const [a,b]=drag.values();return Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))}
  listen(canvas,'pointerdown',e=>{
   if(e.button!==0)return
   tap=drag.size===0?[e.clientX,e.clientY]:null;tween=null;canvas.setPointerCapture(e.pointerId);drag.set(e.pointerId,[e.clientX,e.clientY]);stage.classList.add('turning')
  })
  listen(canvas,'pointermove',e=>{
   const p=drag.get(e.pointerId);if(!p)return
   if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])<5)return
   tap=null
   const r=drag.size===2?dist():1
   drag.set(e.pointerId,[e.clientX,e.clientY])
   if(inside){
    if(drag.size===2)scale=clamp(scale*dist()/r,.84,2.2)
    else{viewYaw-=(e.clientX-p[0])*2.45/stage.clientWidth;tilt=clamp(tilt-(e.clientY-p[1])*1.57/stage.clientHeight,-.92,1.23)}
   }else if(drag.size===2)cam[5]=clamp(cam[5]*dist()/r,.78,19)
   else {cam[3]+=(e.clientX-p[0])*Math.PI*1.25/stage.clientWidth;cam[4]=clamp(cam[4]+(e.clientY-p[1])*2.1/stage.clientHeight,.08,1.569)}
   request()
  })
  const end=e=>{
   if(tap&&e.type==='pointerup'&&drag.size===1)pick(e.clientX,e.clientY)
   tap=null;drag.delete(e.pointerId);if(!drag.size)stage.classList.remove('turning');request()
  }
  for(const kind of ['pointercancel','lostpointercapture','pointerup'])listen(canvas,kind,end)
  listen(canvas,'wheel',e=>{
   if(!big&&!e.ctrlKey)return
   e.preventDefault();tween=null;if(inside){scale=clamp(scale*Math.exp(-e.deltaY*.004),.84,2.2);request();return}cam[5]=clamp(cam[5]*Math.exp(-e.deltaY*.004),.78,19);request()
  },{passive:false})
 }
 const observer=new ResizeObserver(request);observer.observe(stage)
 // A slow arc cues rotation. Never move an artwork under examination.
 let held=false,inView=false,orbitTick,phase=0,drift=0
 function driftLoop(){
  clearInterval(orbitTick);projection()
  if(!draw||draw.software||closed||reduced.matches||held||!inView||document.hidden||big)return
  orbitTick=setInterval(()=>{
   if(inside||active!==-1||!mode||drag.size||tween||cam[5]>1.55)return
   phase+=.018
   const next=.123*Math.sin(phase)
   cam[3]+=next-drift;drift=next;request()
  },55)
 }
 const firstOrbit=new IntersectionObserver(([e])=>{
  inView=e.isIntersecting&&e.intersectionRatio>=.2;driftLoop()
 },{threshold:[0,.2]})
 firstOrbit.observe(stage)
 const hold=()=>{held=true;driftLoop()}
 const unhold=()=>{held=false;driftLoop()}
 listen(intro,'pointerenter',hold);listen(intro,'pointerleave',unhold)
 listen(intro,'focusin',e=>{if(e.target.matches(':focus-visible'))hold()})
 listen(intro,'focusout',e=>{if(!intro.contains(e.relatedTarget)&&!intro.matches(':hover'))unhold()})
 listen(reduced,'change',driftLoop);listen(document,'visibilitychange',driftLoop)
 cleanups.push(()=>{firstOrbit.disconnect();clearInterval(orbitTick)})
 cleanups.push(()=>{closed=true;observer.disconnect();cancelAnimationFrame(raf);draw?.release?.();if(big)setBig(false)})
 press('pins',true);display(true)
 function start(){
  load().then(list=>{
   if(closed)return
   function fallback(){toggleEye(false);button('eyes').hidden=true;const repl=canvas.cloneNode(false);canvas.replaceWith(repl);canvas=repl;draw=software(canvas,list);bind();request()}
   try{draw=hardware(canvas,list);bind();listen(canvas,'webglcontextlost',fallback)}catch{fallback()}
   driftLoop()
   hint.hidden=true;button('orbit').querySelector('span').textContent=t('3D gallery','三维展厅');request()
  }).catch(()=>{
   if(closed)return
   display(false);button('orbit').querySelector('span').textContent=t('Reload 3D','重新载入三维展厅')
   button('orbit').onclick=()=>{button('orbit').onclick=null;start()}
  })
 }
 start()
}
})()
