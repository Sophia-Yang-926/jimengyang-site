// A local hypothesis about color contrast. The artist identifies the area.
// Only the artist's own note is parsed. No image, name or preset identifies a painting.
import {lab} from './color-lab.mjs?v=research13';
import {colorMask,hueNames} from './regional-plan.mjs?v=research13';
import {colorPlate, adjustRegion, reshape} from './regional-color.mjs?v=research9';

// Offer a reversible experiment only for an expressed concern. A remark
// about emphasis may instead be praise, analysis or a composition request.
const attention=[
 /\b(?:too (?:eye[ -]?catching|attention[ -]?grabbing|punchy|conspicuous)|less (?:attention|eye[ -]?catching|obtrusive)|(?:grabs?|hits?|catches?) me first|(?:pull|draw|lead|drag|take)(?:s|ing)? (?:me|my gaze|my eyes?|my attention|my focus) (?:away|off) (?:from|the)|(?:draw|pull|lead|drag|take)(?:s|ing)? my gaze (?:there|here|to))\b/i,
 /\b(?:distract(?:ing|s)?|overpower(?:s|ing)?|dominat(?:es?|ing)|compet(?:es?|ing) (?:for|with)|fight(?:s|ing)? (?:for|with))\b/i,
 /\b(?:pulls?|draws?|steals?|grabs?|takes?|taking|pulling|grabbing|stealing|catching|catches) (?:my |the |all (?:my |the )?)?(?:eye|attention|focus|spotlight|show|eyes)\b/i,
 /\b(?:stand|jump|stick|pop|leap|shout)s?(?: out)? (?:a (?:little|bit) )?(?:too much|more than|at me)\b/i,
 /\b(?:tone|dial) (?:it |this |that |this part |that part )?(?:down|back)\b|\b(?:sit|fall|fade|step|push|pull|blend|sink|hang) (?:it |this |that )?(?:back|in|into the background)\b/i,
 /\b(?:recede|less (?:prominent|dominant|distracting|intense|noticeable|attention.grabbing|assertive|loud|conspicuous)|quieter|too (?:strong|heavy|intense|harsh|dominant|prominent|noticeable|distracting|contrasty|bold|much attention))\b/i,
 /\b(?:a bit |a little |too |feels |looks )(?:loud|busy|overwhelming|assertive|aggressive|brash)\b/i,
 /\b(?:keeps? (?:catching|drawing|pulling) my eye|first thing I (?:notice|see)|I keep (?:looking|staring) at|(?:eye|eyes) (?:keeps? )?(?:go|goes|going|jump|jumps|jumping|get drawn|gets drawn|drift|drifts|drifting|coming back) (?:straight |right )?(?:to|there|here))\b/i,
 /\b(?:reduce|lower|soften) (?:the |its )?(?:visual weight|local contrast)\b/i
];
const reviewOnly=/\b(?:just (?:tell|explain|describe)|only (?:tell|explain|describe)|(?:explanation|feedback|comments?|analysis|advice) only|no (?:edits?|changes?)|(?:do not|don't) (?:change|edit|touch|modify) (?:anything|this|it|the draft|the painting)(?: yet| for now)?(?=[,.!?]|$)|leave (?:this|it|that) (?:alone|as (?:is|it is)))\b/i;
const blockers=[
 reviewOnly,
 /\b(?:I (?:like|love|prefer|want) (?:it|this|that) (?:that way|like that|as (?:it is|is))|(?:not|isn't|wasn't) (?:a little |a bit |all that )?(?:too |so )?(?:eye[ -]?catching|punchy|attention[ -]?grabbing))\b/i,
 /\b(?:first (?:please|change|move|make|shift)|then|after that|next step|(?:entire|whole) (?:image|painting|piece|draft|composition|canvas|thing)|everywhere|overall|all over)\b/i,
 /\b(?:regenerate|new (?:layout|arrangement|proposal|composition)|redraw|repaint|replace|rotate|reposition|rearrange|enlarge|resize|swap|remove|eras(?:e|ing)|delete|shrink|lasso|paths? \d|mask(?:ing)?|restore|undo)\b/i,
 /\b(?:(?:only|just) (?:check|look|compare|measure|tell|explain|inspect|describe)|measure|inspect|explain why|what makes|why (?:is|does|do|are|did)|do you think|does this|how (?:much|does))\b/i,
 /\b(?:no (?:edits?|changes?)|(?:don't|do not|don't want (?:you )?to|avoid|without) (?:any )?(?:edit|chang(?:e|ing)|adjust|touch|alter|modify|ton(?:e|ing)|dial|soften|reduc(?:e|ing)|dim|darken|lighten|mute|quiet)\w*|leave (?:this|it|that) (?:alone|as is)|(?:keep|leave) [^.!?]{0,28}(?:as (?:is|it is)|the same|untouched|unchanged|exactly as))\b/i,
 /\b(?:not|isn't|wasn't|never|no longer|don't think|doesn't|is not)(?: really| that| very| so| it is| it's)? (?:distract\w*|too|overpower\w*|loud|prominent|feel distracting|look distracting)\b/i,
 /\b(?:I (?:like|love|want|enjoy) (?:how|that|the way)|this is (?:just right|perfect)|(?:what|exactly as) I (?:wanted|intended)|(?:keep|preserve) (?:this|the|that) (?:bright|bold|vivid|strong)|in a good way|on purpose|deliberately|intentionally)\b/i,
 /\b(?:make|want|help) (?:that |this |it )?(?:to )?(?:stand|pop|jump) out\b|\b(?:more|not enough) (?:contrast|pronounced|prominent|intense)\b/i,
 /\bmake (?:it |this |that )?(?:brighter|darker|lighter|smaller|larger)\b|\b(?:increase|decrease|turn|raise|lower|reduce|add|brighten|darken|lighten|desaturate|mute|saturate|move|shift|nudge|space|thin out) (?!the (?:visual weight|local contrast)|its (?:visual weight|local contrast)|(?:right|left) (?:corner|area|side|edge))\b/i,
 /\b(?:change|adjust) (?:the |this |that |it |its |those |these )?(?:composition|layout|shape|position|spacing|lines?|brushwork|marks?)\b/i
];
const dim=/\btoo (?:light|white|bright|luminous|glary|pale)\b/i;
const lift=/\btoo (?:dark|black|deep|murky|dim)\b/i;
const mute=/\b(?:too|overly) (?:saturated|brightly colored|vivid|colorful|colourful|intense in colou?r)|oversaturated|too much (?:chroma|saturation)\b/i;
function protectedDimension(text,names){
 const noun='(?:'+names+')s?';
 // "Value and color must stay the same" and "the lightness should
 // remain unchanged" constrain the edit even without an imperative verb.
 const coordinated=new RegExp("\\b"+noun+"\\b(?: (?:and|or) (?:the |its )?(?:colou?r|chroma|lightness|value|tone|brightness|saturation|hue))? (?:(?:must|should|can|needs? to|has to) )?(?:remain|stay|be|be kept) (?:exactly )?(?:unchanged|the same|fixed|as is|untouched|intact|consistent)\\b","i");
 if(coordinated.test(text))return true;
 return new RegExp("\\b(?:(?:keep|retain|maintain|preserve|don't (?:change|alter|adjust|touch)|do not (?:change|alter|adjust|touch)|without (?:changing|altering|touching)|leave|like|love|happy with)\\s+[^,.;!?]{0,36}?\\b"+noun+"\\b|"+noun+" (?:alone|unchanged|untouched|intact|fixed|the same|as (?:is|it is)|works?|(?:is|looks|feels) (?:right|fine|good|perfect))\\b)","i").test(text);
}
const valueTerms='lightness|value|brightness|tone|luminance';
const colorTerms='colou?r|chroma|saturation|intensity|palette';
const normalize=note=>String(note||'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
// Do not fall through to a redraw when the artist requested an
// explanation or ruled out both parameters of a local contrast edit.
export function contrastPause(note){
 const s=normalize(note);
 if(!s||(!attention.some(r=>r.test(s))&&!dim.test(s)&&!lift.test(s)&&!mute.test(s)))return '';
 if(reviewOnly.test(s))return 'The draft will stay unchanged. You can compare the images or record your observation in the draft review.';
 if(protectedDimension(s,valueTerms)&&protectedDimension(s,colorTerms)&&!/\b(?:move|change the position|redraw|repaint|enlarge|remove|resize|rearrange|measure|compare|then)\b/i.test(s))return 'Your note asks to preserve both lightness and color. No adjustment is proposed. You can review spacing or placement without changing the draft.';
 return '';
}
export function localIntent(note){
 const text=normalize(note);
 const bright=dim.test(text),dark=lift.test(text),color=mute.test(text);
 if(!text||(!attention.some(re=>re.test(text))&&!bright&&!dark&&!color))return null;
 const actionText=text.replace(/\bI (?:like|love) (?:how|the way) (?:it|this|that|the line|the shape) (?:curves|bends|flows|overlaps|is shaped)\b/gi,'').replace(/\b(?:don't|do not|without|avoid)\s+(?:chang(?:e|ing)|alter(?:ing)?|mov(?:e|ing)|redraw(?:ing)?|repaint(?:ing)?)\s+(?:(?:the|its|this|their)\s+)?(?:shape|outline|edges?|geometry|layout|composition|size|silhouette|position|contour|form|structure|colou?r|lightness|value|hue)\b/gi,'');
 if(blockers.some(re=>re.test(actionText))||/\d|%|#[0-9a-f]{3,8}\b|L\*|\b(?:not|don't|do not|doesn't|isn't|shouldn't)\b[^,.;!?]{0,22}\b(?:distract\w*|tone down|pull\w* (?:my |the )?(?:eye|focus|attention)|recede|stand out too much|too (?:loud|bright|dark|colorful|colourful|vivid|saturated))\b/i.test(actionText))return null;
 if(+bright + +dark + +color>1)return null;
 const holdL=protectedDimension(text,valueTerms)||/\b(?:only (?:its |the )?(?:chroma|saturation|colou?r)|(?:don't|do not|without) (?:brighten|lighten|darken)(?:ing)?)\b/i.test(text);
 const holdC=protectedDimension(text,colorTerms)||/\bonly (?:the |its )?(?:value|brightness|lightness)\b/i.test(text);
 if((holdL&&holdC)||((bright||dark)&&holdL)||(color&&holdC))return null;
 const focus=text.split(/\b(?:keep|retain|preserve|protect|leave|without|don't|do not|I like|instead of|away from|competing with|competes with)\b/i)[0];
 const names=hueNames(focus);
 const name=names.length===1?names[0]:'';
 const direction=(one,two)=>one&&!two?1:two&&!one?-1:0;
 const xSide=direction(/\bright\b/i.test(focus.replace(/\b(?:looks|feels|seems|is|just) right\b/gi,'')),/\bleft\b/i.test(focus));
 const ySide=direction(/\b(?:lower|bottom)\b/i.test(focus),/\b(?:upper|top)\b/i.test(focus));
 return {axis:(bright||dark||holdC)?'lightness':(color||holdL)?'chroma':'auto',direction:bright?-1:dark?1:0,holdL,holdC,name,xSide,ySide};
}
const average=()=>({n:0,l:0,c:0,a:0,b:0,ll:0,cc:0});
function add(t,v,k){
 const l=v[k],a=v[k+1],b=v[k+2],c=Math.hypot(a,b);
 t.n++; t.l+=l;t.c+=c;t.a+=a;t.b+=b;t.ll+=l*l;t.cc+=c*c;
}
function finish(t){
 const k=t.n||1;
 for(const p of ['l','c','a','b'])t[p]/=k;
 t.sdL=Math.sqrt(Math.max(0,t.ll/k-t.l*t.l));
 t.sdC=Math.sqrt(Math.max(0,t.cc/k-t.c*t.c));
 return t;
}
const fmt=v=>v.toFixed(1);
const percent=v=>Math.round(v*100)+'%';
export function areaName(x,y){
 const horiz=x<1/3?'left':x>2/3?'right':'center';
 const vert=y<1/3?'upper':y>2/3?'lower':'middle';
 return vert==='middle'?(horiz==='center'?'center':horiz+' side'):vert+' '+horiz;
}
// Only fully covered, opaque pixels anchor the estimate. Feathered edges
// stay in the actual mask, with opacity accounted for by adjustRegion.
export function readArea(before,plate,bits){
 const {width:w,height:h,values:v}=plate;
 if(w*h!==bits.length||w*h*4!==before.data.length)throw Error('Check the draft and selection dimensions.');
 const radius=Math.max(4,Math.min(24,Math.round(Math.min(w,h)*.025)));
 const inside=average(),outside=average(),marked=new Uint8Array(bits.length);
 let x0=w,y0=h,x1=-1,y1=-1,x=0,y=0,total=0;
 for(let i=0;i<bits.length;i++){
  if(bits[i])total++;
  if(bits[i]<128||before.data[i*4+3]<250)continue;
  const col=i%w,row=Math.floor(i/w);
  x0=Math.min(x0,col);x1=Math.max(x1,col);y0=Math.min(y0,row);y1=Math.max(y1,row);
  marked[i]=255;x+=col+.5;y+=row+.5;
  add(inside,v,3*i);
 }
 if(inside.n<15)return {error:'The selection is too small for a reliable comparison. Include more of the mark with the brush or lasso.'};
 if(total>bits.length*.65)return {error:'This selection covers most of the draft. Mark the part that competes for attention and leave some of its surroundings visible.'};
 const expanded=reshape(marked,w,h,radius,true);
 for(let i=0;i<bits.length;i++)if(expanded[i]&&!bits[i]&&before.data[4*i+3]>=250)add(outside,v,3*i);
 if(outside.n<24)return {error:'There is too little surrounding color to compare. Select a smaller area within the painting.'};
 const bounds='x '+percent(x0/w)+'–'+percent((x1+1)/w)+', y '+percent(y0/h)+'–'+percent((y1+1)/h);
 const position=areaName(x/inside.n/w,y/inside.n/h);
 return {inside:finish(inside),outside:finish(outside),position,bounds,radius,total,cx:x/inside.n/w,cy:y/inside.n/h,crop:focusBounds(x0,x1,y0,y1,w,h,radius)};
}
// The suggested amount is a cautious first step toward the adjacent band,
// not a prediction of where a viewer will look. Test the actual sRGB result.
export function recommend(before,plate,bits,goal={axis:'auto'}){
 const area=readArea(before,plate,bits);
 if(area.error)return area;
 // A color word is only a check on the indicated area, never a reason to
 // spread the edit to every similar mark in the image.
 const offside=(side,value)=>side>0?value<.42:side<0?value>.58:false;
 if(offside(goal.xSide,area.cx)||offside(goal.ySide,area.cy)){
  return {mismatch:true,error:'The selection is near the '+area.position+', outside the area described in your note. Clear it and select the intended area, or use the sliders manually.'};
 }
 if(goal.name){
  const match=colorMask(plate,{name:goal.name,side:''});
  let matches=0;
  for(let n=0;n<bits.length;n++)if(match[n]&&bits[n]>=128)matches++;
  if(matches<area.inside.n*.05)return {mismatch:true,error:'Your note mentions '+goal.name+', but very little of the selection matches that color. Clear the selection and try again, or adjust it manually.'};
 }
 const {inside:i,outside:o}=area,dl=o.l-i.l,dc=o.c-i.c;
 const l=Math.round(Math.min(10,Math.abs(dl)*.25))*Math.sign(dl);
 const c=-Math.round(Math.min(35,Math.max(0,-dc)*.25/Math.max(1,i.c)*100));
 const options=[];
 if(goal.axis!=='chroma'&&(!goal.direction||goal.direction===Math.sign(l))&&Math.abs(dl)>=Math.max(6,i.sdL*.6)&&l)options.push({lightness:l,chroma:0,hue:0});
 if(goal.axis!=='lightness'&&-dc>=Math.max(6,i.sdC*.6)&&c)options.push({lightness:0,chroma:c,hue:0});
 // Stratified coverage across the entire mask, at most 4096 samples.
 const stride=Math.max(1,Math.ceil(i.n/4096)),pixels=new Uint8ClampedArray(4*Math.ceil(i.n/stride));
 let index=0,count=0;
 for(let n=0;n<bits.length;n++)if(bits[n]>=128&&before.data[4*n+3]>=250&&index++%stride===0){
  pixels.set(before.data.subarray(n*4,n*4+4),4*count++);
 }
 const sample={data:pixels,width:count,height:1},base=colorPlate(sample),covered=new Uint8Array(count).fill(255);
 const distance=(v,k)=>Math.hypot(v[k]-o.l,v[k+1]-o.a,v[k+2]-o.b);
 let best=null,score=0;
 for(const control of options){
  const frame={width:count,height:1,data:new Uint8ClampedArray(pixels.length)};
  const candidate=colorPlate(adjustRegion(sample,base,covered,control,frame)).values;
  let gain=0,axisChange=0,extra=0;
  for(let n=0;n<count*3;n+=3){
   const a=base.values,b=candidate;
   const l0=a[n],l1=b[n],c0=Math.hypot(a[n+1],a[n+2]),c1=Math.hypot(b[n+1],b[n+2]);
   gain+=distance(a,n)-distance(b,n);
   axisChange+=control.lightness?Math.abs(l0-o.l)-Math.abs(l1-o.l):Math.abs(c0-o.c)-Math.abs(c1-o.c);
   extra+=Math.abs(control.lightness?c0-c1:l0-l1);
  }
  if((goal.holdC||goal.holdL)&&extra/count>.45)continue;
  if(gain/count<.3||axisChange/count<1)continue;
  if(gain/count>score){score=gain/count;best=control}
 }
 if(!best)return {...area,error:goal.axis==='auto'?Math.max(Math.abs(dl),Math.abs(dc))>6?'The selected colors vary too much for a single adjustment. Try sampling one mark or adjust the sliders manually.':'The selection and its surroundings are close in lightness and chroma. Try selecting one color more precisely, or check the spacing of the marks.':'The local comparison does not support that change. Refine the selection or try the sliders manually.'};
 const property=best.lightness?'lightness':'chroma';
 const why=best.lightness<0?'lighter':'darker';
 const label=best.lightness?((best.lightness>0?'+':'')+best.lightness+' L*'):best.chroma+'% chroma';
 const simple=best.lightness<0?'darkens':'lightens';
 return {...area,control:best,property,why,label,
   explanation:best.lightness?'The selection is '+why+' than the area around it. The preview '+simple+' it by '+Math.abs(best.lightness)+' L*.':
    'The color is more intense here than in the surrounding area. The preview reduces chroma by '+Math.abs(best.chroma)+'%.',
   method:'For each eligible adjustment, the workbench tests a quarter of the difference, rounded to the nearest slider step. It compares the resulting colors in sRGB using CIELAB distance and proposes one change, limited to 10 L* or 35% chroma.',
   gain:score};
}
// Report actual values on the displayed pixels, including the feathered edge.
// As in the archive, every pixel with nonzero mask coverage counts once.
export function previewMeans(plate,frame,bits){
 const v=plate.values,raw=frame.data,after=new Float32Array(3);
 let l0=0,l1=0,c0=0,c1=0,n=0,changed=0;
 for(let i=0;i<bits.length;i++){
  if(!bits[i])continue;
  const p=4*i,k=3*i;
  lab(raw[p],raw[p+1],raw[p+2],after,0);
  l0+=v[k];c0+=Math.hypot(v[k+1],v[k+2]);
  l1+=after[0];c1+=Math.hypot(after[1],after[2]);n++;
  if(v[k]!==after[0]||v[k+1]!==after[1]||v[k+2]!==after[2])changed++;
 }
 return {l0:fmt(l0/n),l1:fmt(l1/n),c0:fmt(c0/n),c1:fmt(c1/n),changed};
}
export function areaFacts(a){
 if(!a.inside)return '';
 const {inside:i,outside:o}=a;
 return 'Selection near the '+a.position+' ('+a.bounds+', measured from the top left). Mean lightness (L*) '+fmt(i.l)+' inside, '+fmt(o.l)+' nearby. Mean chroma (C*) '+fmt(i.c)+' inside, '+fmt(o.c)+' nearby. The comparison uses '+i.n.toLocaleString('en-US')+' selected pixels and '+o.n.toLocaleString('en-US')+' pixels in a '+a.radius+' px surrounding band.';
}
// Keep the same visual context and pixel coordinates in both details.
function focusBounds(x0,x1,y0,y1,w,h,r){
 const sw=x1-x0+1,sh=y1-y0+1;
 const pad=Math.max(r,Math.round(Math.min(sw,sh)*.2));
 const width=Math.min(w,Math.max(sw+2*pad,Math.ceil((sh+2*pad)/2.55),64));
 const height=Math.min(h,Math.max(sh+2*pad,Math.ceil(width/2.55),64));
 const x=Math.max(0,Math.min(w-width,Math.round((x0+x1+1-width)/2)));
 const y=Math.max(0,Math.min(h-height,Math.round((y0+y1+1-height)/2)));
 return {x,y,width,height};
}
export function reviewRequest(note,trial,tone){
 const change=[tone.lightness&&'L* '+(tone.lightness>0?'+':'')+tone.lightness,tone.chroma&&'chroma '+(tone.chroma>0?'+':'')+tone.chroma+'%',tone.hue&&'hue '+tone.hue+'°'].filter(Boolean).join(', ');
 const prompt='Compare these '+trial.position+' details before and after a proposed change ('+change+'). Describe the effect on local contrast. Artist note: '+note;
 if(prompt.length<=240)return prompt;
 const shorter='Local contrast before and after ('+change+'). '+note;
 return shorter.length<=240?shorter:note;
}
