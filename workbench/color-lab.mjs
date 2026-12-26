// Workbench color studies. The plate dimensions always refer to the image
// being measured, before any display scaling. D65 and sRGB match preflight.py.
const linear = Float64Array.from({length:256}, (_, i) =>
  i <= 10 ? i / 3294.6 : ((i / 255 + .055) / 1.055) ** 2.4)
const f = x => x > 216 / 24389 ? Math.cbrt(x) : (24389 / 27 * x + 16) / 116
const inv = x => x > 6 / 29 ? x ** 3 : (116 * x - 16) * 27 / 24389
const clamp = (x, lo=0, hi=1) => Math.max(lo, Math.min(hi, x))
const srgb = x => Math.round(255 * clamp(x <= .0031308 ? 12.92*x : 1.055*x**(1/2.4)-.055))
const angle = (a,b) => (Math.atan2(b,a) * 180 / Math.PI + 360) % 360
const teal = (h,c) => h >= 155 && h < 230 && c >= 12
const signed = n => n > 0 ? '+'+n : String(n)
const pct = n => n.toFixed(2)+'%'
const size = r => r.width+' × '+r.height

export function lab(r,g,b,out,k) {
  r = linear[r]; g = linear[g]; b = linear[b]
  const x = f((.4124564*r + .3575761*g + .1804375*b)/.95047)
  const y = f(.2126729*r + .7151522*g + .072175*b)
  const z = f((.0193339*r + .119192*g + .9503041*b)/1.08883)
  out[k] = 116*y-16
  out[k+1] = 500*(x-y)
  out[k+2] = 200*(y-z)
}

// The inverse conversion clips out-of-gamut channels to the sRGB range.
// Measure the exported pixel values, not the ideal curve before clipping.
function rgb(l,a,b,out,k) {
  const m = (l+16)/116
  const x = .95047*inv(m+a/500), y = inv(m), z = 1.08883*inv(m-b/200)
  out[k] = srgb(3.2404542*x - 1.5371385*y - .4985314*z)
  out[k+1] = srgb(-.969266*x + 1.8760108*y + .041556*z)
  out[k+2] = srgb(.0556434*x - .2040259*y + 1.0572252*z)
}

export function colorPlate({width,height,data}) {
  const values = new Float32Array(width*height*3)
  for(let i=0,k=0;i<data.length;i+=4,k+=3)
    lab(data[i],data[i+1],data[i+2],values,k)
  return {width,height,values}
}

// All values default to zero. Never apply the Lotus settings to a new image.
// A single midtone knot keeps the black and white endpoints fixed. Compute
// color masks before the adjustment to prevent one range changing another.
export function correctColor(plate, input, {mid=0,blueGreen=0,pale=0}) {
  const {values:v} = plate
  const out = new Uint8ClampedArray(input)
  let changed = 0
  if (mid || blueGreen || pale) for (let k=0,i=0;k<v.length;k+=3,i+=4) {
    const l=v[k], a=v[k+1], b=v[k+2]
    let delta = mid * Math.max(0,1-Math.abs(l-50)/50)
    if (blueGreen || pale) {
      const c=Math.sqrt(a*a+b*b), h=angle(a,b)
      if (teal(h,c)) delta += blueGreen
      else if (h>=110 && h<155 && c>=8 && l>=60) delta += pale
    }
    if (!delta || !input[i+3]) continue
    rgb(clamp(l+delta,0,100),a,b,out,i)
    if (out[i]!==input[i] || out[i+1]!==input[i+1] || out[i+2]!==input[i+2]) changed++
  }
  return {data:out, changed}
}

export function tealCoverage({values:v,width,height}) {
  let hits=0
  for(let y=0;y<512;y++) {
    const start = Math.floor((y+.5)*height/512)*width
    for(let x=0;x<512;x++) {
      const k = 3*(start + Math.floor((x+.5)*width/512))
      const a=v[k+1],b=v[k+2]
      if (a*a+b*b>=144 && teal(angle(a,b),Math.sqrt(a*a+b*b))) hits++
    }
  }
  return 100*hits/(512*512)
}

// In composition comparisons each native pixel has equal weight.
// In reference swaps the study uses the centers of a common sampling grid.
export function nativeTeal({values:v}) {
  let hits=0
  for(let k=0;k<v.length;k+=3) {
    const a=v[k+1], b=v[k+2], c2=a*a+b*b
    if(c2>=144 && teal(angle(a,b),Math.sqrt(c2))) hits++
  }
  return v.length ? 100*hits/(v.length/3) : 0
}

const maxSwatches=8
function swatchLab(hex) {
  const ref=[]
  if(typeof hex!=='string'||!/^#[\da-f]{6}$/i.test(hex)) throw Error('Select a valid color swatch.')
  const code=parseInt(hex.slice(1),16)
  lab(code>>16,(code>>8)&255,code&255,ref,0)
  return ref
}
const matches=(l,a,b,ref)=>(l-ref[0])**2+(a-ref[1])**2+(b-ref[2])**2<=144

export function colorStats(plate,hex,rect={x:0,y:0,width:plate.width,height:plate.height},swatches=[]) {
  const {values:v,width:w}=plate
  const {x,y,width,height}=rect
  const ref=swatchLab(hex)
  const set=swatches.map(swatchLab)
  let setHits=0
  let dark=0,mid=0,hits=0,sumL=0,sumC=0,sumA=0,sumB=0
  for(let row=y;row<y+height;row++) {
    let k=3*(row*w+x)
    for(let j=0;j<width;j++,k+=3) {
      const l=v[k],a=v[k+1],b=v[k+2]
      sumL+=l; sumA+=a; sumB+=b; sumC+=Math.sqrt(a*a+b*b)
      if(l<25) dark++
      if(l>=35 && l<75) mid++
      if(matches(l,a,b,ref)) hits++
      for(let t=0;t<set.length;t++) {
        if(matches(l,a,b,set[t])) {setHits++;break}
      }
    }
  }
  const n=width*height
  return {n, hits, match:100*hits/n, setHits, setMatch:100*setHits/n,
    dark:100*dark/n, mid:100*mid/n, l:sumL/n, c:sumC/n,
    hue:Math.hypot(sumA,sumB)/n<1 ? null : angle(sumA,sumB)}
}

// A click takes a 40 px square at the chosen image's own resolution.
// A drag selects inclusive endpoints. Map the edges of the resulting
// rectangle proportionately so two different resolutions can be compared.
export function sampleBox(plate,point,end=null) {
  const {width:w,height:h}=plate
  const px=p=>clamp(Math.floor(p.x*w),0,w-1)
  const py=p=>clamp(Math.floor(p.y*h),0,h-1)
  if (end) return {x:Math.min(px(point),px(end)),y:Math.min(py(point),py(end)),
    width:Math.abs(px(point)-px(end))+1,height:Math.abs(py(point)-py(end))+1}
  const width=Math.min(w,40),height=Math.min(h,40)
  return {x:clamp(px(point)-20,0,w-width),y:clamp(py(point)-20,0,h-height),width,height}
}

export function mapBox(box,from,to) {
  const sx=to.width/from.width, sy=to.height/from.height
  const x=Math.min(to.width-1,Math.round(box.x*sx)),y=Math.min(to.height-1,Math.round(box.y*sy))
  return {x,y,width:Math.max(1,Math.round((box.x+box.width)*sx)-x),
    height:Math.max(1,Math.round((box.y+box.height)*sy)-y)}
}

async function readPixels(url,expected) {
  const img = new Image()
  img.src = url
  await img.decode()
  if(expected && (img.naturalWidth!==expected.width || img.naturalHeight!==expected.height))
    throw Error('Each mask must match the image dimensions.')
  const canvas=document.createElement('canvas')
  canvas.width=img.naturalWidth
  canvas.height=img.naturalHeight
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  ctx.drawImage(img,0,0)
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height)
  return {canvas,ctx,pixels}
}

async function readPlate(url) {
  const image=await readPixels(url)
  return {...image,plate:colorPlate(image.pixels)}
}

// Koi compares each pixel only to the target assigned to its region. Unlike
// the optional palette check, this test preserves a target's position.
export async function measureTargets({image,targets,details=false}) {
  if(!Array.isArray(targets)||!targets.length||targets.length>maxSwatches)
    throw Error('Choose one to eight target regions.')
  if(typeof image!=='string'||!/^data:image\/(png|jpeg|webp);base64,/i.test(image))
    throw Error('Use an image from this session.')
  const colors=targets.map(t=>swatchLab(t?.color))
  const {pixels:{width,height,data}}=await readPixels(image)
  const region=new Uint8Array(width*height)
  const regions=details?targets.map(t=>({color:t.color,selected:0,total:0,hits:0})):null
  for(let i=0;i<targets.length;i++) {
    const url=targets[i].mask
    if(typeof url!=='string'||!/^data:image\/png;base64,/i.test(url)) throw Error('Use a PNG selection mask.')
    const {pixels}=await readPixels(url,{width,height})
    // The last stroke determines the target at an intersection. No resizing.
    let selected=false
    for(let j=0;j<region.length;j++) if(pixels.data[j*4]>127 && pixels.data[j*4+3]>127) {
      if(details)regions[i].selected++
      region[j]=i+1
      selected=true
    }
    if(!selected) throw Error('Select at least one pixel for each target color.')
  }
  let hits=0,total=0
  const pixel=[]
  for(let j=0;j<region.length;j++) {
    if(!region[j]) continue
    const k=j*4
    lab(data[k],data[k+1],data[k+2],pixel,0)
    total++
    const index=region[j]-1,match=matches(pixel[0],pixel[1],pixel[2],colors[index])
    if(match) hits++
    if(details){regions[index].total++;if(match)regions[index].hits++}
  }
  const result={hits,total,percent:100*hits/total}
  if(details)result.regions=regions.map(r=>({...r,percent:r.total?100*r.hits/r.total:null}))
  return result
}

function hexAt(image,point) {
  const {width,height,data}=image
  const k=4*(clamp(Math.floor(point.y*height),0,height-1)*width+clamp(Math.floor(point.x*width),0,width-1))
  return '#'+Array.from(data.subarray(k,k+3),x=>x.toString(16).padStart(2,'0')).join('')
}

const summary = s => 'L* '+s.l.toFixed(1)+', C* '+s.c.toFixed(1)+', hue '+hueText(s)
const hueText = s => s.hue===null?'neutral':s.hue.toFixed(1)+'°'
const adjustments = [['mid','Midtone curve'],['blueGreen','Teal'],['pale','Pale green']]
const adjustmentText = a => adjustments.map(([k,label])=>label+' '+signed(a[k])).join(', ')
const plateMarkup = index => '<figure><div class="cl-frame" id="cl-'+index+'"><span hidden></span></div><figcaption></figcaption></figure>'
const sliderMarkup = ([id,label]) =>
  '<label class="cl-slider">'+label+'<input type="range" min="-25" max="25" step="1" value="0" id="cl-'+id+'" style="--amount:50%"><output for="cl-'+id+'">0</output></label>'

function layout(study) {
  return '<div class="cl-top"><h2 id="cl-title"></h2><button type="button" id="cl-close">Close</button></div>'+
  '<div class="cl-content"><div><div class="cl-plates">'+plateMarkup(0)+plateMarkup(1)+'</div>'+
  '<small>Click an image to sample 40 × 40 pixels or drag to select an area. Use the arrow keys to move the sample.</small>'+
  '<div class="cl-tools"><label>Target swatch <input type="color" id="cl-color"></label><span id="cl-hex"></span>'+
  '<button type="button" id="cl-pick" aria-pressed="false">Sample a color</button>'+
  (study?'<button type="button" id="cl-add">Add swatch</button>':'')+'</div>'+
  '<div id="cl-set" hidden><div class="cl-tools"><div id="cl-list" role="group" aria-label="Swatch set"></div>'+
  (study?'<button type="button" id="cl-use" class="primary">Use swatches</button>':'')+
  '</div><small id="cl-help" role="status"></small></div>'+
  (study?'<h3>Lightness adjustment</h3>'+adjustments.map(sliderMarkup).join('')+
   '<div class="cl-tools"><button type="button" id="cl-compare" aria-pressed="false">Compare with unadjusted study</button>'+
   '<button type="button" id="cl-reset">Reset adjustments</button></div>':'')+
  '</div><div><h3>Color measurements</h3><div id="cl-results"></div>'+
  '<details><summary>Measurement method</summary><small>CIELAB, D65. Midtones include pixels with 35 ≤ L* &lt; 75. Teal covers hues from 155° to below 230° with C* ≥ 12, measured both across all pixels and at the center of each cell on a 512 × 512 grid. Use the grid for reference comparisons. Swatch matches have ΔE76 ≤ 12.</small>'+
  '<small>Each sample covers the same relative area in both images. Coordinates start at the upper left. Hue represents the angle of mean a* and b*. A mean vector shorter than 1 is labeled neutral. The set match counts each sampled pixel once if it matches any swatch in the set.</small>'+
  (study?'<small>The curve shifts L* at 50 and holds black and white fixed. Teal and pale green adjustments add L* to their original ranges. Pale green spans 110° to below 155°, with C* ≥ 8 and L* ≥ 60. Values are measured after conversion to sRGB.</small>':'')+
  '</details><div class="cl-tools"><button type="button" id="cl-record">Record measurements</button>'+
  (study?'<button type="button" id="cl-apply" class="primary" disabled>Save as new reference</button>':'')+
  '</div><small id="cl-status" role="status"></small></div></div>'
}


export async function openColorLab({source,flat,target,title,onApply,onRecord,swatches=[],onSwatches}) {
  const study=!target
  const palette=[...new Set(swatches.filter(s=>typeof s==='string'&&/^#[\da-f]{6}$/i.test(s)).map(s=>s.toUpperCase()))].slice(0,maxSwatches)
  let savedPalette=palette.join()
  const dialog=document.createElement('dialog')
  dialog.className='color-lab'
  dialog.setAttribute('aria-labelledby','cl-title')
  dialog.innerHTML=layout(study)
  const find=id=>dialog.querySelector('#cl-'+id)
  const status=find('status')
  const heading=title || (study?'Flat color study':'Draft comparison')
  find('title').textContent=heading
  find('close').onclick=()=>dialog.close()
  for(const event of ['input','click','change','keydown']) dialog.addEventListener(event,e=>e.stopPropagation())
  document.body.append(dialog)
  dialog.showModal()
  status.textContent='Measuring both images…'
  const content=dialog.querySelector('.cl-content')
  content.inert=true
  // Range controls must also be unavailable during image decoding.
  // An early input event otherwise precedes the measurement handlers.
  const sliders=[...content.querySelectorAll('input[type=range]')]
  for(const slider of sliders)slider.disabled=true
  let timer,items
  dialog.addEventListener('close',()=>{clearTimeout(timer);dialog.remove()},{once:true})
  try {
    items=await Promise.all([readPlate(source),readPlate(target || flat)])
  } catch(error) {
    dialog.close()
    throw Error('Unable to read both images for color comparison.',{cause:error})
  }
  if (!dialog.open) return dialog
  status.textContent=''
  const [original,ref]=items
  const settings={mid:0,blueGreen:0,pale:0}
  let before=false, changed=0, picking=false, notes='', committed=false
  let edited=ref, selected=0, box=sampleBox(original.plate,{x:.5,y:.5})
  const color=find('color')
  color.value=hexAt(original.pixels,{x:.5,y:.5})
  const current=i=>i===0?(before ? ref : original):edited
  const columns=()=>study?['Original','Study',...(changed?['Adjusted']:[])]:['Baseline','Draft']
  const labels=()=>[before?'Unadjusted study':study?'Original painting':'Comparison baseline',
                     study?(changed?'Adjusted study':'Flat color study'):'Draft']
  const frames=[find(0),find(1)]
  const setPicking=value=>{
    picking=value
    find('pick').setAttribute('aria-pressed',value)
    find('pick').textContent=value?'Cancel sampling':'Sample a color'
    status.textContent=value?'Select a pixel in either image.':''
  }
  const measuredBox=item=>mapBox(box,current(selected).plate,item.plate)

  function updatePalette() {
    const save=find('use')
    const allowSave=study && typeof onSwatches==='function'
    const dirty=palette.join()!==savedPalette
    find('set').hidden=!palette.length&&!(allowSave&&dirty)
    if(study) {
      find('add').disabled=palette.length>=maxSwatches || palette.includes(color.value.toUpperCase())
      save.hidden=!allowSave
      save.disabled=!dirty
      save.textContent=palette.length?'Use swatches':'Clear saved swatches'
    }
    const list=find('list')
    if(list.dataset.set===palette.join())return
    list.dataset.set=palette.join()
    list.replaceChildren()
    for(const hex of palette) {
      const el=document.createElement(study?'button':'span')
      el.style.setProperty('--cl-swatch',hex)
      el.textContent=hex
      if(study) {
        el.type='button'
        el.setAttribute('aria-label','Remove '+hex)
        el.title='Remove '+hex
        el.onclick=()=>{
          palette.splice(palette.indexOf(hex),1)
          measure()
        }
      }
      list.append(el)
    }
    find('help').textContent=study&&palette.length?
      (palette.length>=maxSwatches?'Eight swatches selected. ':'')+'Select a swatch to remove it.':''
  }

  function showBoxes() {
    frames.forEach((frame,i)=>{
      const item=current(i),area=measuredBox(item),mark=frame.querySelector('span')
      const {width,height}=item.plate
      Object.assign(mark.style,{
        left:100*area.x/width+'%',top:100*area.y/height+'%',
        width:100*area.width/width+'%',height:100*area.height/height+'%'
      })
      mark.hidden=false
      frame.nextElementSibling.textContent=labels()[i]+'  '+size(item.plate)
      frame.querySelector('canvas').setAttribute('aria-label',labels()[i]+'. Move the sample with the arrow keys.')
    })
  }
  function measure() {
    showBoxes()
    const names=columns()
    const stats=[original,ref,...(changed?[edited]:[])].map(item=>{
      if(item.hex!==color.value) {
        item.full=colorStats(item.plate,color.value)
        item.hex=color.value
      }
      item.teal ??= tealCoverage(item.plate)
      item.native ??= nativeTeal(item.plate)
      const area=measuredBox(item)
      return {full:item.full,teal:item.teal,native:item.native,area,sample:colorStats(item.plate,color.value,area,palette)}
    })
    const rows=[
      ['Whole image'],
      ['Midtones',s=>pct(s.full.mid)],
      ['Teal (all pixels)',s=>pct(s.native)],
      ['Teal (512 × 512 grid)',s=>pct(s.teal)],
      ['Swatch match',s=>pct(s.full.match)],
      ['Selected area'],
      ['Width × height',s=>size(s.area)],
      ['Top left',s=>s.area.x+', '+s.area.y],
      ['Mean L*',s=>s.sample.l.toFixed(1)],
      ['Mean C*',s=>s.sample.c.toFixed(1)],
      ['Hue',s=>hueText(s.sample)],
      ['Dark pixels (L* < 25)',s=>pct(s.sample.dark)],
      ['Sample pixels',s=>s.sample.n.toLocaleString('en-US')],
      ['Swatch match',s=>pct(s.sample.match)],
      ...(palette.length?[['Set match',s=>pct(s.sample.setMatch)]]:[])
    ]
    find('hex').textContent=color.value.toUpperCase()
    updatePalette()
    find('results').innerHTML='<table aria-label="Color measurements"><thead><tr><th>Measure</th>'+
      names.map(name=>'<th scope="col">'+name+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map(([label,format])=>format?'<tr><th scope="row">'+label+'</th>'+
        stats.map(s=>'<td>'+format(s)+'</td>').join('')+'</tr>':
        '<tr><th class="cl-sub" colspan="'+(names.length+1)+'">'+label+'</th></tr>').join('')+'</tbody></table>'
    notes=heading+'. CIELAB D65. Midtones 35 ≤ L* < 75. Teal 155° ≤ h < 230°, C* ≥ 12. Grid values use 512 × 512 cell centers. Swatch '+
      color.value.toUpperCase()+' at ΔE76 ≤ 12. '+
      (palette.length?'Set match counts each pixel within ΔE76 ≤ 12 of any of '+palette.join(', ')+' once. ':'')+
      stats.map(({full,teal,native,area,sample},i)=>{
        const item=[original,ref,edited][i]
        return names[i]+' ('+size(item.plate)+') midtones '+pct(full.mid)+', teal (all pixels) '+pct(native)+', teal (grid) '+pct(teal)+', swatch '+pct(full.match)+
        '. Sample '+size(area)+' at ('+area.x+', '+area.y+') from upper left, '+summary(sample)+
        ', L* < 25 '+pct(sample.dark)+', swatch '+pct(sample.match)+' ('+sample.hits+' of '+sample.n+')'+
        (palette.length?', set '+pct(sample.setMatch)+' ('+sample.setHits+' of '+sample.n+')':'')+'.'
      }).join(' ')+(changed?' L* adjustments. '+adjustmentText(settings)+'.':'')
    if(study) {
      find('apply').disabled=!changed
      find('compare').disabled=!changed&&!before
    }
    status.textContent=''
  }

  function render() {
    clearTimeout(timer)
    timer=undefined
    const result=correctColor(ref.plate,ref.pixels.data,settings)
    changed=result.changed
    edited=ref
    if(changed) {
      const pixels=new ImageData(result.data,ref.plate.width,ref.plate.height)
      edited={pixels,plate:colorPlate(pixels)}
    }
    ref.ctx.putImageData(edited.pixels,0,0)
    measure()
    if(!changed && Object.values(settings).some(Boolean))
      status.textContent='No pixels changed within these ranges.'
  }

  function showLeft() {
    const canvas=original.canvas,img=current(0)
    canvas.width=img.plate.width; canvas.height=img.plate.height
    original.ctx.putImageData(img.pixels,0,0)
    frames[0].style.setProperty('--cl-ratio',canvas.width/canvas.height)
    find('compare').setAttribute('aria-pressed',before)
    find('compare').textContent=before?'Compare with original':'Compare with unadjusted study'
    measure()
  }
  color.onchange=()=>{setPicking(false);measure()}
  find('pick').onclick=()=>setPicking(!picking)
  function bindImage(item,i) {
    const {canvas}=item
    frames[i].style.setProperty('--cl-ratio',canvas.width/canvas.height)
    frames[i].prepend(canvas)
    canvas.tabIndex=0
    const normalized=e=>{
      const r=canvas.getBoundingClientRect()
      return {x:clamp((e.clientX-r.left)/r.width), y:clamp((e.clientY-r.top)/r.height)}
    }
    let start
    canvas.onpointerdown=e=>{
      if(!e.isPrimary || e.button!==0 || start) return
      if(timer) render()
      if(picking) {
        color.value=hexAt(current(i).pixels,normalized(e))
        setPicking(false);measure()
        return
      }
      canvas.setPointerCapture(e.pointerId)
      start={point:normalized(e),x:e.clientX,y:e.clientY}
      selected=i
      box=sampleBox(current(i).plate,start.point)
      showBoxes()
    }
    canvas.onpointermove=e=>{
      if(!start || !e.isPrimary) return
      const drag=Math.hypot(e.clientX-start.x,e.clientY-start.y)>3
      box=sampleBox(current(i).plate,start.point,drag?normalized(e):null)
      showBoxes()
    }
    canvas.onpointerup=e=>{
      if(!start || !e.isPrimary) return
      canvas.onpointermove(e)
      start=null
      measure()
    }
    canvas.onlostpointercapture=()=>{if(start){start=null;measure()}}
    canvas.onkeydown=e=>{
      const step=e.shiftKey?10:1
      const dir={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowDown:[0,step],ArrowUp:[0,-step]}[e.key]
      if(!dir) return
      e.preventDefault()
      const img=current(i)
      box=measuredBox(img)
      selected=i
      box.x=clamp(box.x+dir[0],0,img.plate.width-box.width)
      box.y=clamp(box.y+dir[1],0,img.plate.height-box.height)
      measure()
    }
  }
  items.forEach(bindImage)
  if(study) {
    find('add').onclick=()=>{
      if(palette.length>=maxSwatches || palette.includes(color.value.toUpperCase()))return
      setPicking(false)
      palette.push(color.value.toUpperCase())
      measure()
    }
    find('use').onclick=async()=>{
      if(committed || typeof onSwatches!=='function')return
      committed=true;content.inert=true
      try {
        await onSwatches([...palette])
        savedPalette=palette.join()
        updatePalette()
        find('help').textContent=palette.length?'Swatches saved. Select a swatch to remove it.':''
        if(!palette.length)status.textContent='Saved swatches cleared.'
      } catch(error) {
        find('help').textContent=error.message || 'Unable to save swatches. Please try again.'
      } finally {
        committed=false;content.inert=false
      }
    }
    find('compare').onclick=()=>{
      if(timer) render()
      const area=measuredBox(ref)
      selected=1;box=area
      before=!before
      showLeft()
    }
    const update=k=>{
      const input=find(k)
      input.style.setProperty('--amount',(settings[k]+25)*2+'%')
      input.nextElementSibling.textContent=signed(settings[k])
    }
    for(const [k] of adjustments) {
      find(k).oninput=e=>{
        settings[k]=Number(e.target.value)
        update(k)
        clearTimeout(timer)
        timer=setTimeout(render,125)
      }
      find(k).onchange=()=>{if(timer)render()}
    }
    find('reset').onclick=()=>{
      for(const [k] of adjustments) {
        find(k).value=0;settings[k]=0;update(k)
      }
      if(before){box=measuredBox(ref);selected=1;before=false;showLeft()}
      render()
    }
  }
  async function save(asReference) {
    if(committed) return
    if(timer) render()
    if(asReference && !changed) return
    committed=true
    content.inert=true
    try {
      if(asReference) {
        await onApply({image:ref.canvas.toDataURL('image/png'),description:notes})
        dialog.close()
      } else {
        await onRecord(notes)
        status.textContent='Measurements recorded.'
      }
    } catch(error) {
      status.textContent=error.message || 'Unable to save. Please try again.'
    } finally {
      committed=false;content.inert=false
    }
  }
  if(study) find('apply').onclick=()=>save(true)
  find('record').onclick=()=>save(false)
  measure()
  for(const slider of sliders)slider.disabled=false
  content.inert=false
  return dialog
}
