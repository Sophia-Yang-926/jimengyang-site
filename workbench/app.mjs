import {indexGuide} from './guide-operations.mjs?v=research9';
import {showDrawingReview,canCompare,colorPreview,readGuideProof,drawingSize,unchanged,editedInputs} from './guide-review.mjs?v=research9';
import {proposalAt,archiveGuide,archiveStudy} from './lotus-replay.mjs';
import {openFeedback,locationCheck,tonalRequest,interpretFeedback,reviewImageLabels} from './feedback.mjs?v=research12a';
import {adviceMask,validateAdvice} from './accent-advice.mjs';
import {fingerprint,readRule,noteEditor,chooseRule,recordChange,reviewSummary} from './decisions.mjs';
import {openPathEditor,renderPaths,cleanStyles,edgeF1} from './path-editor.mjs?v=research3';
import {openRegion,composite,pixelChange,checkRegionRecord,verifyTargetBoundary} from './region.mjs?v=research10a';
import {scopeFor,scopeAfter,scopeBefore,activePathIds,protectionIds,describedStrokes,colorInNote,needsSpecificBoundary,requestedAdjustments,requestedBoundary} from './regional-plan.mjs?v=research13';
import {recordDetails,summary as maskSummary} from './regional-record.mjs?v=research9';
import {prepareTargets} from './color-targets.mjs';
import {openColorLab,measureTargets} from './color-lab.mjs?v=research13';
import {studyName,active,studies,stashRound,historyPicker,versionPicker,inputPanel,panel,materialForm,attachPhotos,researchNotes,logIssue,journal,materialFields} from './process.mjs';
import {places,bands,method,strongest,percent} from './contrast.mjs?v=23';
import {archive,compareView,csvData,evidence,metadata,origin,nameFor,figures,direction,decision} from './records.mjs?v=research10';
import {availability} from './cloud.mjs?v=21';
import {openFirstReading,validateReadings} from './first-reading.mjs';
import {compareSettings,comparisonAvailable,compareRecords} from './controlled-render.mjs?v=research5';
import {study,reviseStudy,readBeforeFeedback,interpretRevision,propose,accentAdvice,detailGuide,render,checkKey,bitmap,read,analyze,imageModel,textModel} from './api.mjs?v=research5';
import {checkPlans,clamp} from './features.mjs?v=21';
import {lineD} from './geometry.mjs';
const $=id=>document.getElementById(id),all=selector=>[...document.querySelectorAll(selector)];
const esc=s=>String(s??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]));
const $html=(id,str)=>{$(id).innerHTML=str};
let key='',mode='browser',busy=false,s=null,undo=[],pen=false,compare='source',ghost=true;
let access={};
const onGPU=()=>mode==='studio'||mode==='guided';
const methods={studio:'Gemini & ComfyUI',guided:'Cloud ComfyUI',browser:'Browser studio',hybrid:'Gemini proposals',gemini:'Gemini images'};
const examples=[['Withered Lotus','lotus.jpg'],['Cliff Face','samples/stone-o.jpg'],['Red and Orange Lilies','samples/flower-o.jpg']];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const select=(a,b)=>a===b?' selected':'';
const btn=(id,name,cls='')=>'<button type="button" data-do="'+id+'" class="'+cls+'">'+name+'</button>';
const call=(id,name)=>btn(id,name,'primary');
const sub=(id,name)=>btn(id,name,'text');
const idFor=i=>'Draft '+String(i+1).padStart(2,'0');
const defaultSettings=()=>({seed:17422,lora:0,structure:.62,reference:.68,variation:.55,focus:'balance',feedback:'',usePrevious:false});
const selected=()=>s.drafts[s.current];
const safeImage=x=>typeof x==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/=]+$/.test(x);
const blank=(title,st)=>({name:title,st,stage:0,intent:'',ps:null,idx:0,plan:null,settings:defaultSettings(),drafts:[],current:-1,parent:null});
function toast(text=''){$('alert').textContent=text;$('alert').hidden=!text}
function replaceStudy(flat=false){
 if(!s||(!s.drafts.length&&!s.plan&&!s.ps&&!s.intent&&!s.otherStudies?.length&&!s.entries?.length&&s.st.model!==imageModel))return true;
 const dialog=$('replace');
 $('replaceTitle').textContent=flat?'Replace the flat study':'Replace the current painting session';
 dialog.querySelector('p').textContent=(flat?'A new flat study replaces the current guides, drafts and decisions.':'Opening a different painting or session removes the current work from this tab.')+' Save the session first to retain an editable copy.';
 $('restart').textContent=flat?'Continue':'Replace session';
 // Resolve on the explicit choice. A queued close event may belong to a previous painting.
 return new Promise(resolve=>{
  const cancel=dialog.querySelector('[data-dismiss]');
  const finish=accepted=>{
   cancel.onclick=dialog.oncancel=$('restart').onclick=null;
   dialog.close();
   resolve(accepted);
  };
  $('restart').onclick=()=>finish(true);
  cancel.onclick=()=>finish(false);
  dialog.oncancel=()=>finish(false);
  dialog.showModal();
 });
}
// Guidance is local to this tab. The service remains authoritative and the
// settings dialog refreshes its figures. No automatic retry or extra render.
function noteProposalUse(){
 if(mode==='studio'&&Number.isInteger(access.remaining?.plans)){
   access.remaining.plans=Math.max(0,access.remaining.plans-1);
 }
}
const planLimit='No shared Gemini proposal requests remain. Edit the current draft or choose ComfyUI with browser studies in Settings to develop more guides. You can also save this session and resume later.';
function flyout(title,copy,service='Gemini',group=service==='ComfyUI'?'render':'plans'){
 const count=onGPU()?access.remaining?.[group]:undefined;
 const exhausted=count===0;
 $('consent').disabled=exhausted;
 $('consent').textContent=service==='ComfyUI'?'Render on Modal':'Send to Gemini';
 $('disclosure').textContent=onGPU()?'Use artwork you have permission to share. Only the images, settings and text you explicitly include are shared. The shared trial has a limited number of requests and requires no personal key.':'Google may use free-tier submissions for training. Notes are shared only if you include them in the request.';
 if(Number.isInteger(count)){
   const noun={study:'color study',render:'render',plans:'proposal'}[group];
   if(exhausted){
     title='Shared requests unavailable';
     copy=group==='plans'?planLimit:'No shared '+noun+' requests remain. Save your session or choose Browser only in Settings.';
     $('disclosure').textContent='No artwork was sent. Check Settings for current availability.';
   }else $('disclosure').textContent+=' Shared '+noun+' requests available at the last check: '+count+'.';
 }
 $('action').textContent=title;$('explain').textContent=copy;$('share').showModal();
 return new Promise(resolve=>{let ok=false;$('consent').onclick=()=>{ok=true;$('share').close()};$('share').addEventListener('close',()=>resolve(ok),{once:true})})
}
async function run(message,operation){
 if(busy)return;toast();busy=true;
 $('work').inert=true;$('trail').inert=true;
 const wrap=document.createElement('div');wrap.className='processing';wrap.setAttribute('role','status');
 wrap.innerHTML='<span>'+esc(message)+'</span><small>Working…</small>';
 const start=Date.now(),clock=setInterval(()=>wrap.querySelector('small').textContent=Math.floor((Date.now()-start)/1000)+' s',1000);
 document.body.append(wrap);
 try{await sleep(28);await operation()}catch(e){if(/Preparing a color suggestion|Preparing four|Preparing a detailed|Rendering|Preparing the flat/.test(message))logIssue(s,message,e);if(onGPU()&&/rendering settings are unavailable|Cloud rendering for a selected area is unavailable/i.test(e.message||'')){
  // A capability check can time out during a cold start. Keep the approved
  // selection, prompt and settings. Never resubmit a chargeable operation.
  const fresh=await availability();
  if(fresh.cloud)access=fresh;
  updateScope();
  e=new Error('The renderer could not confirm these settings. The request stopped before generation. The drawing, selection and settings are unchanged. Check availability before submitting again.');
 }else if(onGPU()&&/limit|allowance|quota|unavailable/i.test(e.message||'')){access=await availability();if(!access.cloud||!access.gemini){mode=access.cloud?'guided':'browser';ready=true;paintPage()}}
 toast((e.message||'Try again with another image.'));$('alert').scrollIntoView({block:'nearest'})}
 finally{clearInterval(clock);wrap.remove();busy=false;$('work').inert=false;$('trail').inert=false}
}
let layer='',isEntry=true,ready=false,drawer=true,filters={cell:4,band:0,base:'source'},exampleFilters={cell:4,band:0,base:'study1'},returnLayer='',caseReturn='';
const names=['Study','Explore','Compose','Review'];
const sourceLabel=ps=>ps?.mode==='saved'?(ps.model==='Guided study'?'Guided example adapted from Gemini proposals':'Saved Gemini proposals'):ps?.model||'Unspecified';
const promptDriven=()=>onGPU()||mode==='gemini';
const pathInput=()=>'<div class="artpicker"><select aria-label="Select a sample painting" id="example"><option value="">Sample paintings</option>'+examples.map(([n],i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select></div>';
const studyMaps=async st=>{st.originalMap=analyze(await bitmap(st.source));st.flatMap=analyze(await bitmap(st.flat));return st};
function clearView(){
 layer=returnLayer=caseReturn='';filters={cell:4,band:0,base:'source'};ghost=true;pen=false;drawer=true;undo=[];compare='source';s.edits||={};
}
async function loadArt(title,source,entry=false){
 if(!await replaceStudy())return;
 await run('Analyzing the painting',async()=>{
 const st=await studyMaps(await study(source));s=blank(title,st);s.lotus=source===examples[0][1];isEntry=entry;ready=!(mode==='gemini'||mode==='studio'&&access.study);clearView();stage(0)
 })
}
function palette(m){
 return '<div class="palette" aria-label="Selected colors">'+m.palette.map(p=>'<span title="'+esc(p.name+' '+p.hex)+'" style="background:'+p.hex+'"></span>').join('')+'</div>';
}
function gridInfo(map){
 const row=map.rows[0],hi=strongest(row);
 return hi<0?'No measurable contrast.':places[hi]+' ('+percent(row,hi)+')';
}
function art(src,label,detail=''){
 return `<figure>
   <button class="plate" data-zoom title="Enlarge image"><img alt="${esc(label)}" src="${src}"></button>
   <figcaption>${detail||esc(label)}</figcaption>
 </figure>`
}
function spread(kind,action,plates,caption,controls){
 return `<div class="spread ${kind}">
  <section class="sheet">
    <div class="artTitle"><h1 class="painting">${esc(s.name)}</h1>${action}</div>
    <div class="plates">${plates}</div>
    ${caption}
  </section>
  <aside>${controls}</aside>
 </div>`
}
function firstPage(){
 const {st}=s,gem=st.model===imageModel;
 const preview=!ready&&!gem;
 const canAdjust=!s.otherStudies?.length&&!s.ps&&!s.drafts.length&&['Flat color with contours','Flat color regions'].includes(st.model);
 const toggle=canAdjust?`<label class="lineOption"><input id="retainLines" type="checkbox"${st.model==='Flat color with contours'?' checked':''}>Retain contours</label>`:'';
 const left=art(st.source,'Original painting')+art(st.flat,preview?'Color preview':'Flat color study');
 const info=`<div class="actions imageOptions">
   ${toggle}
   ${ready?btn('study-color','Inspect and adjust colors'):''}
   ${ready&&(mode==='gemini'||mode==='studio'&&access.studyRevision)?btn('study-revision','Revise this study with Gemini'):''}
   <details><summary>Study details</summary>
    <p>${st.originalMap.width} × ${st.originalMap.height} px</p>
    <p>${esc(gem?'Gemini flat color study':st.model)}</p>
    <p>Peak contrast in the original painting<br>${gridInfo(st.originalMap)}</p>
    ${sub('case','View published comparison')}
   </details>
 </div>`;
 const used=s.ps&&!s.ps.from&&s.intent===s.ps.intent;
 const usesGemini=['studio','hybrid','gemini'].includes(mode);
 const priorities=`<div class="priorities">
   <div class="pair"><label for="intent">Compositional priorities</label><span class="muted">Optional</span></div>
   <p class="hint" id="intent-help">Describe the theme, boundaries, scale or brushwork that should inform the proposals.</p>
   <textarea id="intent" aria-describedby="intent-help" maxlength="360" rows="2" placeholder="Keep the stems connecting the two groups of leaves. Vary the space between the groups.">${esc(s.intent)}</textarea>
 </div>`;
 const method=`<div class="priorities">
   <h3>Color study method</h3>
   <p class="hint">The browser groups similar colors into flat regions. Gemini uses the painting and Sophia’s instructions to preserve overlaps, gaps and lines that connect color regions.</p>
   <div class="actions">
     ${call('ai-study','Create a study with Gemini')}
     ${btn('browser-study','Use browser study')}
   </div>
 </div>`;
 const controls=`<h2>Review the color study</h2>
   <p class="lead">Check the gaps between forms, overlapping colors and lines that cross several color fields.</p>
   <div class="pair"><h3>Study palette</h3>${btn('analysis','Compare contrast')}</div>
   <div class="studyFrame">
     ${palette(st.measured)}
     ${versionPicker(s)}
     ${s.swatches?.length?'<div class="studyTargets"><p class="fine">Selected swatches for regional edits</p>'+palette({palette:s.swatches.map(hex=>({name:'Target',hex}))})+'</div>':''}
     ${ready?priorities:method}
     ${ready&&usesGemini?sub('unprompted','Request an independent reading'):''}
     ${historyPicker(s)}
   </div>
   <div class="studyLinks">
     ${ready?call('directions',directionButton()):''}
     ${pathInput()}
   </div>
   ${ready&&used?btn('fresh',usesGemini?'Generate new proposals with Gemini':'Prepare new browser guides'):''}
   <p class="fine">${!ready?'You can review the request before sending your painting to Gemini.':usesGemini?'Gemini receives both images and your priorities after you confirm.':'Your browser prepares four guides from the edges and colors in your study.'}</p>
   ${ready&&!gem&&(mode==='gemini'||mode==='studio'&&access.study)?sub('select-method','Change flat color method'):''}`;
 return spread('study',sub('download-study',preview?'Save preview':'Save color study'),left,info,controls);
}
function placementReview(prompt){
 if(s.ps?.mode!=='studio')return '';
 return locationCheck(guideInstruction(),prompt)
}
function directionButton(){
 const revisit=s.ps&&!s.ps.from&&s.ps.intent===s.intent&&(s.ps.mode==='saved'||s.ps.mode===mode);
 return revisit?'Review existing proposals':['studio','hybrid','gemini'].includes(mode)?'Generate four proposals':'Prepare four composition guides'
}
// Store the four small proposal records as before. Only expand the built-in
// historical examples when viewing or editing them. Saved edits take precedence.
function previewPlan(i){return proposalAt(s.ps,i)}
function directionPanel(){
 const i=s.idx,p=previewPlan(i),guided=s.ps.mode==='saved'&&s.ps.model==='Guided study';
 const notes=['Bring the leaves closer to the central stem.','Widen the gaps while keeping the stems connected.','Turn the stems into frames and the gaps into panes.','Let the leaf edges form the banks of a river.'];
 const cards=s.ps.plans.map((_,k)=>previewPlan(k)).map((item,k)=>`<button class="plan" data-choice="${k}" aria-pressed="${k===i}">
   <span>${esc(item.title)}</span><small>${esc(guided&&!item.archiveKey?notes[k]:item.note)}</small>
 </button>`);
 const roles=p.direction==='H'&&p.previousRole&&p.newRole
   ?`<p><b>Original function</b> ${esc(p.previousRole)}</p><p><b>Proposed function</b> ${esc(p.newRole)}</p>`
   :p.retained&&p.change?`<p><b>Retained</b> ${esc(p.retained)}</p><p><b>Proposed change</b> ${esc(p.change)}</p>`:guided?`<p>${esc(p.note)}</p>`:'';
 const caption=`<details class="annotation" ${s.ps.independent||s.ps.from?'open':''}>
   <summary>${guided?'Guides based on four Gemini proposals':esc(sourceLabel(s.ps))}</summary>
   <p>${esc(s.ps.reading)}</p>${roles}
 </details>`;
 const content=`${s.ps.independent?'<p class="hint">This reading was made without your priorities. Compare it with your own interpretation.</p>'+sub('previous-priorities','Review my priorities'):''}
 ${s.ps.from?'<p class="hint">Four alternatives developed from '+nameFor(s,s.ps.from)+'.</p>':''}
 <div class="direction">
   <h2>Vertical exploration</h2>
   <p>Change the arrangement while preserving each form’s role.</p>
   ${cards.slice(0,2).join('')}
 </div>
 <div class="direction">
   <h2>Horizontal exploration</h2>
   <p>Give a familiar shape or interval a new role.</p>
   ${cards.slice(2).join('')}
 </div>
 ${historyPicker(s)}${call('choose',s.edits?.['p'+i]||s.plan&&!s.parent?'Resume composition':'Edit selected composition')}`;
 return spread('explore',guided?'<span class="muted">Guided example</span>':'',art(currentInput()?.image||s.st.flat,nameFor(s,s.ps.from||active(s)))+editor(false,p),caption,content)
}
function editor(edit,p=s.plan){
 const [w,h]=drawingSize(p,s.st);
 return `<figure><div class="plate drawing">
  <div class="overlay" style="aspect-ratio:${w}/${h}">
   <img class="ghost" alt="" src="${edit?referenceChoice().src:currentInput()?.image||s.st.flat}" style="opacity:${ghost?(edit ? .17 : .21):0}">
   <svg id="drawing" viewBox="0 0 ${w} ${h}" role="img" aria-label="${edit?'Editable composition drawing':'Proposed lines'}"></svg>
  </div></div><figcaption>${edit?'Line drawing':'Proposed lines'}</figcaption></figure>`
}
function fixSize(){
 const layer=document.querySelector('.overlay');if(!layer||!s)return;
 const area=layer.parentElement;
 const [w,h]=s.stage===2?drawingSize(s.plan,s.st):[s.st.width,s.st.height];
 layer.style.width=Math.min(area.clientWidth,area.clientHeight*w/h)+'px';
}
// Resize handles in place so a pointer drag keeps its original target.
const plateSize=new ResizeObserver(()=>{
 fixSize();
 const drawing=$('drawing');
 if(!drawing)return;
 const r=drawing.viewBox.baseVal.width*5/Math.max(90,drawing.getBoundingClientRect().width);
 drawing.querySelectorAll('circle').forEach(point=>point.setAttribute('r',r));
});
function drawGuide(){
 const el=$('drawing');if(!el)return;
 const edit=s.stage===2;
 const p=edit?s.plan:previewPlan(s.idx),[w,h]=drawingSize(p,s.st);
 const dense=p.ground&&p.paths.reduce((n,r)=>n+r.length,0)>100;
 const handles=edit&&!pen&&!dense?p.paths.map(a=>'<polyline points="'+a.map(([x,y])=>x*w+','+y*h).join(' ')+'" fill="none" stroke="#80766f" stroke-width="0.9" stroke-dasharray="3 5" vector-effect="non-scaling-stroke" opacity=".6"/>').join(''):'';
 el.innerHTML=handles+(p.styles?renderPaths(p,w,h):p.paths.map((a,i)=>'<path d="'+lineD(a,w,h)+'" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.7" stroke="'+['#2e3d38','#624044','#4c4036','#3d3741'][i%4]+'"/>').join(''))+
 (edit&&!pen?p.paths.map((a,i)=>dense&&el.dataset.selected!==String(i)?'':a.map(([x,y],j)=>'<circle data-point="'+i+'-'+j+'" cx="'+(x*w)+'" cy="'+(y*h)+'" r="'+(w*5/Math.max(90,el.getBoundingClientRect().width))+'" vector-effect="non-scaling-stroke" fill="#fffefd" stroke="#312d2a" stroke-width="1.45"/>').join('')).join(''):'');
 const bg=el.querySelector('[data-ground]');
 el.parentElement.style.backgroundColor=bg?.getAttribute('fill')||'';
 bg?.remove();
}
function setupDrawing(){
 fixSize();drawGuide();
 const node=$('drawing');if(!node||s.stage!==2)return;
 let action;
 const pt=e=>{const r=node.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width),clamp((e.clientY-r.top)/r.height)]};
 node.onpointerdown=e=>{
 const tag=e.target.dataset.point;
 if(!pen&&!tag){
   node.dataset.selected=e.target.dataset.contour||'';
   drawGuide();return;
 }
 if(pen&&s.plan.paths.length>=64)return toast('This guide contains the maximum of 64 lines. Undo a line before drawing another.');
 e.preventDefault();undo.push(lineSnapshot());if(undo.length>32)undo.shift();
 node.setPointerCapture(e.pointerId);
 if(pen){let a=pt(e);s.plan.paths.push([a,a.slice()]);action='pen'}
 else action=tag.split('-').map(Number);
 };
 node.onpointermove=e=>{
 if(!action)return;const q=pt(e);
 if(action==='pen'){const a=s.plan.paths.at(-1);if(a.length<120&&Math.hypot(q[0]-a.at(-1)[0],q[1]-a.at(-1)[1])>.014)a.push(q)}
 else s.plan.paths[action[0]][action[1]]=q;
 drawGuide();
 };
 node.onpointerup=node.onpointercancel=()=>{action=null;updateScope()};
}
const settingValue=(key,value)=>key==='lora'&&!value?'Off':value.toFixed(2);
function slider(name,label,max=1){
 const value=s.settings[name];
 return `<label class="slider" for="tune-${name}">
   <span>${label}</span>
   <input type="range" id="tune-${name}" aria-label="${esc(label)}" min="0" max="${max}" step=".01" data-param="${name}" style="--amount:${100*value/max}%" value="${value}">
   <output for="tune-${name}" id="${name}-v">${settingValue(name,value)}</output>
 </label>`
}
function frameWarning(plan){
 const i=plan.paths.findIndex((line,i)=>{
  if(!plan.styles?.[i]?.closed||line.length!==4)return false;
  const xs=line.map(pt=>pt[0]),ys=line.map(pt=>pt[1]);
  return Math.max(...xs)-Math.min(...xs)>.8&&Math.max(...ys)-Math.min(...ys)>.8&&
    line.every(([x,y],k)=>{const [u,v]=line[(k+1)%4];return Math.abs(u-x)<.02||Math.abs(v-y)<.02});
 });
 return i<0?'':`<p class="fine" role="status"><b>Check path ${i+1}.</b> A rectangle follows the outer edge. It may render as a picture frame. Review it in Edit shapes and layers before rendering.</p>`
}
function guideScope(plan,d,linked){
 const prior=linked?d?.plan:plan.guideRevision?.before;
 return scopeFor(plan,prior,d?.map.width||s.st.width,d?.map.height||s.st.height);
}
function scopeAdvice(){
 const d=pixelBase();
 if(!d)return '';
 const choice=guideScope(s.plan,d,s.parent===d.id);
 const saved=d.mask&&s.settings.whole!==true;
 const activeTargets=d.targets?.length&&['text','anchored'].includes(s.settings.targetMode)&&onGPU()&&access.maskedRevision;
 const unavailable=onGPU()&&!access.maskedRevision&&(saved||d.targets?.length);
 const action=saved?'Edit selection':choice?.recommendation==='region'?'Preview suggested selection':choice?.recommendation==='composition'?'Select a smaller area instead':'Select a region';
 if(activeTargets)return '<p class="fine">The selected target regions define the mask for this test.</p>';
 return '<div class="scope-advice">'+
  (choice&&!saved&&d===parentDraft()?'<div class="scope-recommendation"><h3>Suggested scope</h3><p class="fine">'+esc(choice.explanation)+'</p></div>':'')+
  (d.mask?'<p class="fine">'+(saved?'The saved selection on '+nameFor(s,d.id)+' limits this revision. '+(unavailable?'Masked rendering is unavailable. Check availability to continue with the same settings.':onGPU()?'Only the selected area will be rendered.':'The new image will be applied inside the selection.'):'The whole composition will be rendered. Your saved selection is still available.')+'</p>':'')+
  '<div class="actions">'+btn('compose-mask',action)+(unavailable?btn('regional-check','Check rendering availability'):'')+(d.mask&&d===parentDraft()?btn('toggle-scope',saved?'Use full composition':'Use saved selection'):'')+'</div></div>';
}
function updateScope(){
 const root=$('scopeAdvice');
 if(root)root.innerHTML=scopeAdvice();
}
function promptSource(){
 const plan=s.plan;
 const earlier=s.parent&&parentDraft();
 if(earlier&&plan.prompt===earlier.plan.prompt)return 'Copied from '+idFor(s.drafts.indexOf(earlier));
 if(plan.promptRevision)return 'Based on a Gemini revision';
 const base=earlier?.basePlan||(!earlier&&s.ps?.plans?.[s.idx]?previewPlan(s.idx):null);
 if(!base||base.prompt!==plan.prompt)return 'Edited text';
 if(s.ps?.mode==='saved'||plan.archiveKey)return 'From the saved proposal';
 return ['studio','hybrid','gemini'].includes(s.ps?.mode)?'From the Gemini proposal':'From the initial proposal';
}
function composePage(){
 const f=s.settings,p=s.plan,last=parentDraft(),base=pixelBase(),ref=referenceChoice();
 const controls=onGPU()
   ? slider('reference','Reference influence (IP-Adapter)',1.3)+slider('structure','Line guidance (ControlNet)',1.4)+slider('lora','Personal LoRA',1.85)+
     '<label class="pair seed">Seed<input id="seed" required type="number" min="0" max="2147483647" step="1" value="'+f.seed+'"></label>'
   : slider('reference','Reference color')+slider('structure','Line guidance')+slider('variation','Variation')+
     '<label class="pair opts">Emphasis<select id="focus">'+[['balance','As drawn'],['space','Open space'],['line','Stronger line'],['lighter','Lighter values'],['darker','Darker values'],['mono','Grayscale']].map(([k,t])=>'<option value="'+k+'"'+select(k,f.focus)+'>'+t+'</option>').join('')+'</select></label>';
 const label=onGPU()?(last?'Render revision with ComfyUI':'Render draft with ComfyUI'):mode==='gemini'?'Render with Gemini':last?'Render revision in browser':'Render draft in browser';
 const revision=referenceMenu()+baseMenu(last,base)+'<div id="scopeAdvice">'+scopeAdvice()+'</div>';
 const fields=`<h2>${esc(p.title)}</h2>
   <p class="hint">${direction(p.direction)} exploration</p>${revision}${targetControls(base)}
   <div class="field">
     <label for="prompt">Editable ${promptDriven()?'rendering prompt':'composition brief'}</label>
     <p class="fine prompt-source" id="promptSource">${esc(promptSource())}</p>
     <textarea rows="5" maxlength="540" id="prompt" aria-describedby="promptSource placementReview">${esc(p.prompt)}</textarea>
     <div class="fine" id="placementReview">${esc(placementReview(p.prompt))}</div>
     ${promptDriven()?'':'<p class="fine">The brief records your intent. Your drawing and settings determine the browser rendering.</p>'}
   </div>
   ${sub('apply-rule','Apply a saved instruction')}
   ${last?`<div class="field"><label for="feedback">Your revision instructions for ${idFor(s.drafts.indexOf(last))}</label><textarea rows="2" maxlength="240" id="feedback">${esc(f.feedback)}</textarea>${sub('copy-note','Select notes for this revision')}</div>`:''}
   <div class="actions render-actions">${call('render',label)}${sub('alternatives','Return to proposals')}</div>
   <details id="advanced"${drawer?' open':''}><summary>Rendering settings</summary>${controls}
    ${onGPU()?(access.adapterSteps?.includes(1300)?`<label class="field historyPicker">LoRA checkpoint<select id="adapterStep"><option value="120">120 training updates</option><option value="1300" ${select(f.adapterStep,1300)}>1,300 training updates</option></select></label>`:'<p class="fine">The shared renderer uses the 120-update checkpoint when LoRA is enabled.</p>'):''}
    ${onGPU()&&access.edgeSources?.includes('reference')?`<label class="field historyPicker">ControlNet edge source<select id="edgeSource"><option value="guide">Edited drawing</option><option value="reference" ${select(f.edgeSource,'reference')}>Rendering reference</option></select></label>`:''}
   </details>`;
 const tools=`${p.ground?'<p class="fine">Select a shape or line to move its points. Use Edit shapes and layers to select overlapping paths.</p>':''}${frameWarning(p)}<div class="tools" role="group" aria-label="Drawing tools">
   <button data-do="points" aria-pressed="${!pen}">Move points</button>
   <button data-do="pen" aria-pressed="${pen}">Draw line</button>
   ${btn('editor','Edit shapes and layers')}${usesAI()&&(mode!=='studio'||access.revisionPlans)?btn('detail','Request detailed drawing'):''}${canCompare(p,guideInstruction())?btn('check-guide','Review drawing against instructions'):''}${btn('undo','Undo')}${btn('reset','Reset lines')}
 </div>
 <details class="guideHelp"><summary>Drawing and rendering instructions</summary>
   <p>Drag a point to reshape a curve. Select Draw line to add a contour. Undo reverses your last edit.</p>
   ${onGPU()?`<p>IP-Adapter determines how strongly the reference influences color and form. ControlNet guides the rendering along your lines. Increase the LoRA strength to introduce features learned from Sophia’s paintings. At zero the adapter is off.</p>
   <p>Keep the seed fixed to compare drafts with the same initial noise. The first cloud render may take a minute.</p>`:''}
 </details>`;
 return spread('compose',btn('ghost',ghost?'Hide underlay':'Show underlay'),art(ref.src,ref.label)+editor(true),tools,fields)
}
function reviewPage(){
 const d=selected(),ref=origin(s,d),id=idFor(s.current);
 const items=[...figures(s).filter(x=>x.id!==d.id),{id:'guide',label:'Line drawing',src:d.guide}];
 const pair=items.find(x=>x.id===compare)||items.find(x=>x.id===ref);
 const comparison=`<select aria-label="Compare draft with" id="compare">${items.map(x=>`<option value="${x.id}"${select(x.id,pair.id)}>${esc(x.label)}</option>`).join('')}</select>`;
 const followUp=!d.mask&&scopeAfter(d);
 const pairs=followUp?.groups?.length;
 const selectionHint=followUp?`<div class="scope-recommendation">
   <h3>Suggested selection</h3>
   <p class="fine">${pairs?'The workbench identified '+pairs+(pairs===1?' pair':' pairs')+' of revised strokes in your drawing.':'The workbench located the revised paths in your drawing.'} Preview the selection to check how closely it follows the rendered marks.</p>
   ${btn('refine-paths','Preview suggested selection')}
 </div>`:'';
 const renderOptions=`${selectionHint}<div class="reviewActions"><details id="review-settings"><summary>Rendering settings</summary>
   ${d.reading!=='?'||d.choice?`<h3>${esc(d.plan.title)}</h3><p>Initial proposal for ${direction((d.basePlan||d.plan).direction).toLowerCase()} exploration</p>`:'<p>Record your classification or decision to reveal the original proposal.</p>'}
   <p>Rendering reference &nbsp; ${nameFor(s,ref)}</p>
   ${d.parent?`<p>Revision of ${nameFor(s,d.parent)}</p>`:''}
   <p>${esc(d.model)}</p>${metadata(d)}${palette(d.metrics)}
 </details>${sub('download','Save draft image')}</div>${evidence(s,d)}${reviewTools(d)}`;
 const editLabel=d.mask?'Review masked render':'Edit composition and settings';
 const verdict=d.choice==='Revise'||d.mask?call('revise',editLabel)+sub('archive','View process archive')
   :d.choice==='Set aside'?call('alternatives','Select another proposal')+sub('archive','View process archive')
   :call('archive','View process archive')+sub('revise',editLabel);
 const fields=`<h2>Evaluate ${id.toLowerCase()}</h2>
   ${d.pendingInstruction&&!d.followUp?`<div class="field pending-revision"><h3>Next revision instruction</h3><p>${esc(d.pendingInstruction)}</p>${btn('review-pending','Review this instruction')}</div>`:''}
   <div class="field">
     <h3 id="classification">Artist’s classification</h3>
     <p class="fine">Evaluate placement, negative space, line continuity and color overlap. In a vertical exploration, forms retain their roles. In a horizontal one, their roles change.</p>
     <div class="group" role="group" aria-labelledby="classification">
       ${[['V','Vertical'],['H','Horizontal'],['?','Undetermined']].map(([k,t])=>`<button data-read="${k}" aria-pressed="${d.reading===k}">${t}</button>`).join('')}
     </div>
   </div>
   <div class="field">
     <h3 id="decision">Artist’s decision</h3>
     <div class="group" role="group" aria-labelledby="decision">
       ${[['Keep','Accept draft'],['Revise','Revise draft'],['Set aside','Reject draft']].map(([k,t])=>`<button data-verdict="${k}" aria-pressed="${d.choice===k}">${t}</button>`).join('')}
     </div>
   </div>
   <div class="field">
    <label for="reason">Decision rationale</label>
    <textarea id="reason" rows="2" maxlength="600" placeholder="Describe the visual relationship that informed your decision.">${esc(d.reason)}</textarea>
   </div>
   <div class="field">
    <label for="retain">Elements to retain</label>
    <textarea id="retain" rows="2" maxlength="240" placeholder="For example, the intervals between the two clusters.">${esc(d.retain)}</textarea>
   </div>
   ${d.choice==='Revise'||d.next?`<div class="field"><label for="next">Your revision note</label><textarea id="next" rows="2" maxlength="240" placeholder="For example, this part draws too much attention. Keep the shape.">${esc(d.next)}</textarea>
    ${btn('plan-revision','Get revision guidance')}</div>`:''}
   ${d.mask?'<p class="fine mask-saved" role="status">Mask saved for '+id+'. Review the prompt and settings before rendering the selected area.</p>':''}
   <div class="actions">${verdict}</div>`;
 const plates=art(pair.src,pair.label,comparison)+art(d.image,id);
 return spread('review',btn('analysis','Compare contrast'),plates,renderOptions,fields)
}
function paintPage(){
 if(!s)return;
 $('comfy').textContent=methods[mode];toast();
 const home=isEntry&&!layer;
 $('welcome').hidden=!home;
 $('work').hidden=home;
 const notice=$('trial-status');
 if(notice){
   const atLimit=mode==='studio'&&access.remaining?.plans===0;
   const localOnly=mode==='browser'&&access.remaining?.render===0;
   notice.hidden=home||(!atLimit&&!localOnly);
   if(!notice.hidden)notice.innerHTML=atLimit?
    'No shared Gemini proposals remain. You can still edit your draft or use browser guides with ComfyUI. '+btn('use-browser-guides','Use browser guides'):
    'The shared rendering allowance is used up. Browser studies and saved sessions remain available. Browser rendering does not use Gemini or ComfyUI.';
 }
 document.querySelector('nav').hidden=home;
 $('open-session').hidden=!isEntry;
 $('save-session').hidden=isEntry;
 $('trail').hidden=!!layer||isEntry;
 plateSize.disconnect();
 if(home){$('work').replaceChildren();return}
 all('[data-stage]').forEach((el,k)=>{el.disabled=!([true,!!s.ps,!!s.plan,!!s.drafts.length,!!s.drafts.length][k]);el.setAttribute('aria-current',(layer==='archive'?k===4:layer?k===3:s.stage===k)?'step':'false')});
 const back=layer==='case'?caseReturn:returnLayer;
 $html('work',layer==='archive'?archive(s):layer?compareView(s,layer==='case'?exampleFilters:filters,layer==='case','Return to '+(back==='analysis'?'measurements':back==='archive'?'archive':isEntry?'workbench':names[s.stage].toLowerCase()),s.stage===3):[firstPage,directionPanel,composePage,reviewPage][s.stage]());
 const board=document.querySelector('.plates');
 if(board){
   board.classList.toggle('portrait',s.st.width<s.st.height*.76);
   board.style.setProperty('--ratio',s.st.width/s.st.height);
   setupDrawing();
   if($('drawing'))plateSize.observe($('drawing').closest('.drawing'))
 }
 const trail=s.drafts.map((d,i)=>'<button data-version="'+i+'" class="version'+(!layer&&s.stage===3&&i===s.current?' current':'')+'"><img src="'+d.image+'" alt=""><span><b>'+idFor(i)+'</b><small>'+decision(d.choice)+'</small><small>'+(d.parent?'Revision of '+nameFor(s,d.parent):'Based on the flat study')+'</small></span></button>').join('');
 $html('trail',layer?'':`${trail?`<h3>Version history</h3><div class="versions">${trail}</div>`:''}
 <div class="sessionActions">
  <span>Save the session before closing this tab to retain your work.</span>
  <div class="inline">${sub('restore','Open saved session')}${btn('upload','Upload a painting')}</div>
 </div>`);
}
function showPage(){
 paintPage();window.scrollTo(0,0)
}
function stage(n){if(n===4){openArchive();return}layer='';s.stage=n;showPage()}
function openArchive(){for(const d of s.drafts)d.infoViewed=true;s.stage=3;layer='archive';showPage()}
function showMeasurements(open){
 $('show-method').setAttribute('aria-expanded',String(open));
 $('measurements').hidden=!open;
}
function refresh(id){
 const pos=window.scrollY,grid=document.querySelector('#measurements:not([hidden]) .tableWrap');
 const shift=grid?.scrollLeft||0;
 paintPage();
 if(grid&&$('measurements')){
   showMeasurements(true);
   document.querySelector('.tableWrap').scrollLeft=shift;
 }
 window.scrollTo(0,pos);
 if(id)$(id)?.focus({preventScroll:true})
}
function download(name,data,mime='application/json'){
 const a=document.createElement('a'),url=mime?URL.createObjectURL(new Blob([mime==='application/json'?JSON.stringify(data):data],{type:mime})):data;
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
 if(mime)setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function saveImage(name,img){
 download(name+'.'+(img.startsWith('data:image/png')?'png':img.startsWith('data:image/webp')?'webp':'jpg'),img,'')
}
function toPlan(p){
 const clean=structuredClone(p);if(clean.title==='Build an arcade')clean.form='arcade';return clean
}
const editId=()=>s.parent?'r'+s.parent:'p'+s.idx;
function remember(){
 if(s.plan)s.edits[editId()]={plan:structuredClone(s.plan),settings:structuredClone(s.settings)};
}
function edit(d=null){
 const id=d?.id||null;
 if(s.plan&&s.parent===id){if(d)s.plan.direction=d.reading==='?'?d.plan.direction:d.reading;stage(2);return}
 remember();s.parent=id;
 const existing=s.edits[editId()];
 if(existing){s.plan=structuredClone(existing.plan);s.settings=structuredClone(existing.settings)}
 else if(d){s.plan=structuredClone(d.plan);s.settings={...d.params,pixelId:undefined,targetMode:'none',refId:d.id,usePrevious:true,feedback:d.next}}
 else{
   s.plan=toPlan(previewPlan(s.idx));
   const {seed,reference,structure,archiveKey}=s.plan;
   const refId=s.ps.renderFromStudy?active(s):s.ps.from||active(s);
   s.settings={...defaultSettings(),...currentInput()?.params,...(archiveKey?{seed,reference,structure}:{}),
    pixelId:undefined,targetMode:'none',feedback:'',refId,usePrevious:!!s.ps.from&&refId===s.ps.from};
   if(/\b(monochrom(?:e|atic)|gr[ae]yscale)\b/i.test(s.plan.prompt))s.settings.focus='mono'}
 if(d)s.plan.direction=d.reading==='?'?d.plan.direction:d.reading;
 if(d&&d.next&&!s.settings.feedback&&!s.settings.separateNote&&!s.plan.promptRevision)s.settings.feedback=d.next;
 if(!onGPU()){s.settings.reference=clamp(s.settings.reference);s.settings.structure=clamp(s.settings.structure)}
 undo=[];pen=false;drawer=true;ghost=true;stage(2)
}
function priorEvidence(d){
 if(!d?.plan?.prompt?.trim()||mode!=='studio')return;
 const version=studies(s).find(t=>t.id===(d.studyId||'flat'));
 if(version)return {anchor:version.flat,priorPrompt:d.plan.prompt};
}
async function nextPlans(fresh=false,from=null,intent=s.intent,independent=false,renderFromStudy=false,reading=''){
 if(!fresh&&s.ps&&!s.ps.from&&s.ps.intent===intent&&(s.ps.mode===mode||s.ps.mode==='saved')){stage(1);return}
 if((s.rounds?.length||0)>=80)return toast('Save this session before starting a new series.');
 if(from&&mode==='studio'&&!access.revisionPlans)return toast('Draft analysis is unavailable on this server. Select Browser only to continue with four local guides.');
 const prior=priorEvidence(from);
 if(prior&&reading)prior.observation=reading;
 const copy=(prior?'Send the original painting, the color study used for '+nameFor(s,from.id)+', that draft and its rendering prompt':'Send the original painting and '+(from?nameFor(s,from.id):'the current color study'))+
  (intent?' with these instructions to Gemini. “'+intent+'”':' to Gemini without your notes or priorities.')+
  (prior?.observation?' Include this earlier observation. “'+prior.observation+'”':'')+
  ' Gemini will return an image reading and four proposals. No draft will be rendered.'+(mode==='studio'?'':' This uses one request on your own Google project.');
 if(usesAI()&&!await flyout(from?'Review the draft and propose revisions':'Generate four composition proposals',copy))return;
 await run('Preparing four proposals',async()=>{
  const input=from?{...s.st,flat:from.image,measured:from.metrics}:s.st;
  const ps=await propose(input,intent,{mode,key,revision:!!from,prior,guidedEdits:access.guidedEdits});
  noteProposalUse();remember();stashRound(s);
  s.ps={...ps,intent,mode,renderFromStudy,from:from?.id,studyId:active(s),independent,savedIntent:s.intent,
   revisionContext:revisionContext(from,intent),pendingInstruction:from?.followUp||''};
  ghost=true;stage(1)
 });
}
// Keep the review that existed when this branch was made. A later edit to a
// source draft must not rewrite the intention of an earlier child. This
// snapshot is local documentation and never enters the renderer settings.
function revisionContext(d,instruction){
 if(!d?.sha||!instruction?.trim()&&!d.reason?.trim()&&!d.retain?.trim())return;
 return {sourceId:d.id,sourceSha:d.sha,instruction:(instruction||'').trim().slice(0,360),
   reason:(d.reason||'').trim().slice(0,600),preserve:(d.retain||'').trim().slice(0,600)};
}
async function checkRegionalService(){
 if(busy)return false;
 let available=false;
 await run('Checking the renderer',async()=>{
   const fresh=await availability();
   if(fresh.cloud)access=fresh;
   available=!!(fresh.cloud&&fresh.maskedRevision);
   if(available)refresh();else updateScope();
 });
 toast(available?'The renderer is ready. Review the selection before rendering.':'The renderer could not confirm support for a selected area. No image was sent. Save the session or check again later.');
 return available;
}
async function createDraft(){
 if(s.drafts.length>=80)return toast('Save this session before starting a new series. A session can contain up to 80 drafts.');
 if(!s.plan.paths.length)return toast('Draw a line to guide this draft.');
 const context=parentDraft(),base=pixelBase(),mask=s.settings.whole?null:base?.mask;
 if(base!==context&&!mask&&!base?.targets?.length)return toast('Choose a draft with a saved selection.');
 if(onGPU()&&!access.maskedRevision&&(mask||base?.targets?.length&&['text','anchored'].includes(s.settings.targetMode))){
   // Refresh capabilities only. A successful check still requires consent
   // in the normal render dialog. Never retry an earlier generation.
   if(!await checkRegionalService())return;
 }
 if(base!==context&&!mask&&!(onGPU()&&access.maskedRevision&&['text','anchored'].includes(s.settings.targetMode)))return toast('Select a regional color test or choose a draft with a redraw selection.');
 const useTargets=!!(base?.targets?.length&&onGPU()&&access.maskedRevision&&['text','anchored'].includes(s.settings.targetMode));
 const targetText=useTargets?' Target colors '+base.targets.map(t=>t.color).join(', ')+'.':'';
 if(targetText.length+s.plan.prompt.length>540)return toast('Shorten the prompt to leave room for your color targets.');
 if(onGPU()){
   if(s.settings.edgeSource==='reference'&&!access.edgeSources?.includes('reference'))return toast('This renderer cannot extract edges from the reference. Choose the edited drawing to continue.');
   if(s.settings.adapterStep===1300&&!access.adapterSteps?.includes(1300))return toast('The selected checkpoint is unavailable. Select a supported checkpoint before rendering.');
   if(!s.plan.prompt.trim())return toast('Describe your composition in the image prompt.');
   if(!Number.isInteger(s.settings.seed)||s.settings.seed<0||s.settings.seed>2147483647)return toast('Choose a whole seed number from 0 to 2147483647.');
   if(!await flyout('Render this composition',(base&&base!==context?'Use the selection and underlying pixels from '+nameFor(s,base.id)+'. Revision context comes from '+nameFor(s,context.id)+'. ':'')+'Send the chosen reference, edited lines, prompt, revision and settings to ComfyUI on Modal. '+(useTargets?'The selection mask, target colors and '+(s.settings.targetMode==='anchored'?'parent draft with swatches':'unchanged parent draft')+' will also be sent. ':mask&&access.maskedRevision?'The parent draft and selection mask will also be sent. ':'')+'The first draft may take a minute while the model starts.','ComfyUI'))return;
 }
 if(mode==='gemini'&&!await flyout('Render a new image','Send the original, current reference, edited line drawing, prompt and revision directly to Google. This is one paid '+imageModel+' image request on your API project.'))return;
 const ref=referenceChoice(),parent=base?.id||null;
 const params={...structuredClone(s.settings),pixelId:base?.id,refId:ref.id,usePrevious:ref.id===parent},plan=structuredClone(s.plan);
 if(!onGPU()){delete params.adapterStep;delete params.edgeSource}
 if(!useTargets)params.targetMode='none';
 const previous=ref.src,review=s.parent?revisionContext(context,context?.next||(!s.settings.separateNote&&s.settings.feedback)||base?.maskRecord?.instruction):s.ps?.revisionContext;
 await run(onGPU()?'Rendering with ComfyUI':'Rendering the edited composition',async()=>{
 const targets=useTargets?await prepareTargets(base.image,base.targets):null;
 const region=targets?.mask||mask;
 const masked=region&&onGPU()&&access.maskedRevision?{mask:region,parentImage:targets&&params.targetMode==='anchored'?targets.anchored:base.image}:{};
 if(useTargets)plan.prompt+=targetText;
 const savedGuide=onGPU()&&plan.archiveKey?await archiveGuide(plan):null;
 let draft;
 try{draft=await render(s.st,plan,{...params,previous,savedGuide,...masked},{mode,key})}
 catch(err){
   const details=['Reference '+nameFor(s,ref.id),'seed '+params.seed,'structure '+params.structure,'reference strength '+params.reference,
    'LoRA '+(params.lora?params.lora+' at step '+(params.adapterStep||120):'off'),'edge source '+(params.edgeSource||'guide'),
    'base '+(base?nameFor(s,base.id):'none'),region?'mask '+await fingerprint(region):'full composition',
    useTargets?'target condition '+params.targetMode:'','Prompt '+plan.prompt,params.feedback&&'Revision '+params.feedback];
   (s.entries??=[]).push({stage:'Rendering attempt without a draft',text:details.filter(Boolean).join('. '),created:new Date().toISOString()});
   throw err;
 }
 const id=crypto.randomUUID(),ancestor=s.parent?context:null;
 const basePlan=ancestor?ancestor.basePlan:structuredClone(previewPlan(s.idx));
 if(region){
   const merged=await composite(base.image,draft.image,region,{feathered:draft.record?.masked===true});
   draft.action=draft.record?.masked?'Masked generation with exterior verification.':'Composited the rendered draft inside the selected area.';
   draft.appliedMask=region;
   if(useTargets)draft.appliedTargets=structuredClone(base.targets);
   Object.assign(draft,merged);draft.metrics=read(await bitmap(draft.image));
   if(draft.record){draft.record.rendererOutputSha=draft.record.outputSha;delete draft.record.outputSha}
 }
 const map=analyze(await bitmap(draft.image));
 const sha=await fingerprint(draft.image);
 if(base){
  draft.scope=guideScope(plan,base,s.parent===base.id);
  if(useTargets)await attachTargets(draft,base,sha,params.targetMode,targets);
  if(region&&!useTargets&&base.maskRecord)await attachRegion(draft,base,base.maskRecord,sha);
 }
 s.drafts.push({...draft,sha,id,parent,feedbackSource:context?.id,revisionContext:review,pendingInstruction:(s.parent?context?.followUp:s.ps?.pendingInstruction)||'',plan,basePlan,params,mode,map,retain:'',studyId:active(s),proposalSource:ancestor?.proposalSource||sourceLabel(s.ps),intent:ancestor?.intent??s.ps?.intent??'',reading:'?',next:'',reason:'',choice:'',created:new Date().toISOString()});
 s.current=s.drafts.length-1;compare=region?parent:origin(s,selected());stage(3);
 if(onGPU()){access=await availability();if(!access.cloud){mode='browser';paintPage();toast('The shared rendering allowance is now used. Your cloud draft is saved in this tab. You can continue with browser rendering.')}}
 })
}
// Rerun from immutable draft inputs. Never inherit later notes, selections, or the live editor.
async function runComparison(d,field,value,label,dialog){
 if(s.drafts.length>=80)throw Error('This session already contains 80 drafts.');
 const ref=figures(s).find(x=>x.id===d.params.refId),version=studies(s).find(x=>x.id===(d.studyId||'flat'));
 const base=s.drafts.find(x=>x.id===d.parent);
 if(!ref||!version||d.appliedMask&&!base)throw Error('This draft lacks the original rendering inputs.');
 const change=field==='edgeSource'?'Edge source changed to the '+(value==='reference'?'rendering reference':'edited drawing'):label+' from '+d.params[field]+' to '+value;
 if(onGPU()&&!await flyout('Render one comparison',change+'. Send the same reference, drawing, prompt, revision text and all remaining settings'+(d.appliedMask?', base pixels and selection':'')+' to ComfyUI on Modal. This uses one render.','ComfyUI'))return false;
 dialog.close();
 await run('Rendering the comparison',async()=>{
   const params=structuredClone(d.params);params[field]=value;
   const flat=await bitmap(version.flat);
   const st={...s.st,flat:version.flat,width:flat.width,height:flat.height,measured:read(flat)};
   const inputs={...params,previous:ref.src,savedGuide:d.guide};
   if(d.appliedMask&&onGPU()){
     inputs.mask=d.appliedMask;
     inputs.parentImage=params.targetMode==='anchored'?(await prepareTargets(base.image,d.appliedTargets)).anchored:base.image;
   }
   const plan=structuredClone(d.plan),draft=await render(st,plan,inputs,{mode,key});
   if(d.appliedMask){
     const merged=await composite(base.image,draft.image,d.appliedMask,{feathered:draft.record?.masked===true});
     draft.appliedMask=d.appliedMask;
     if(d.appliedTargets?.length)draft.appliedTargets=structuredClone(d.appliedTargets);
     Object.assign(draft,merged);draft.metrics=read(await bitmap(draft.image));
     if(draft.record){draft.record.rendererOutputSha=draft.record.outputSha;delete draft.record.outputSha}
   }
   const diff=compareRecords(d.record,draft.record,field);
   const warning=diff.length?' Additional renderer differences: '+diff.join(', ')+'.':'';
   const id=crypto.randomUUID(),sha=await fingerprint(draft.image);
   if(draft.appliedTargets?.length)await attachTargets(draft,base,sha,params.targetMode);
   if(d.appliedMask&&d.localEdit)await attachRegion(draft,base,d.localEdit,sha);
   if(d.scope)draft.scope=structuredClone(d.scope);
   const action='Compared with '+nameFor(s,d.id)+'. '+change+'.'+warning;
   s.drafts.push({...draft,id,sha,parent:d.parent,feedbackSource:d.feedbackSource,revisionContext:d.revisionContext,pendingInstruction:d.pendingInstruction,
     plan,basePlan:d.basePlan,params,mode,map:analyze(await bitmap(draft.image)),
     studyId:d.studyId,proposalSource:d.proposalSource,intent:d.intent,action,
     controlled:{sourceId:d.id,field},reading:'?',choice:'',reason:'',retain:'',next:'',created:new Date().toISOString()});
   s.current=s.drafts.length-1;compare=d.id;stage(3);
   if(onGPU()){access=await availability();if(!access.cloud){mode='browser';paintPage()}}
   if(warning)toast('The renderer changed additional conditions. See the comparison record.');
 });
}
async function restoreSession(file){
 if(!file)return;
 if(file.size>320*1024*1024)throw Error('This session exceeds 320 MB.');
 let v;try{v=JSON.parse(await file.text())}catch{throw Error('Choose a saved studio session file.')}
 const bad=()=>{throw Error('This is not a complete painting session.')};
 if(v?.format!=='authorship-session-1'||!v.session?.st||!Array.isArray(v.session.drafts))bad();
 const q=v.session;
 const check=async img=>{if(!safeImage(img))bad();return await bitmap(img)};
 const img=await check(q.st.flat);await check(q.st.source);
 const next=blank(String(q.name).slice(0,90),{source:q.st.source,flat:q.st.flat,width:img.width,height:img.height,measured:read(img),model:String(q.st.model).slice(0,50)});
 next.intent=String(q.intent||'').slice(0,360);
 const short=(v,n=2400)=>String(v??'').slice(0,n);
 const studyId=value=>value==='flat'||/^flat(?:[2-9]|1[0-6])$/.test(value)?value:'flat';
 const isHex=v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v);
 next.swatches=Array.isArray(q.swatches)?q.swatches.filter(isHex).slice(0,8):[];
 next.studyId=studyId(q.studyId);next.description=short(q.description);next.prior=q.prior?studyId(q.prior):undefined;
 next.entries=(Array.isArray(q.entries)?q.entries:[]).slice(0,600).map(v=>({stage:short(v.stage,80),text:short(v.text),created:short(v.created,60)}));
 next.otherStudies=[];
 if(q.otherStudies&&!Array.isArray(q.otherStudies)||q.otherStudies?.length>15)bad();
 for(const item of q.otherStudies||[]){
  const id=studyId(item.id);
  if(id===next.studyId||next.otherStudies.some(x=>x.id===id))bad();
  next.otherStudies.push({id,description:short(item.description),model:short(item.model,80),prior:item.prior?studyId(item.prior):undefined,flat:item.flat,flatMap:analyze(await check(item.flat))});
 }
 const refIds=new Set(['source',...studies(next).map(x=>x.id)]);
 for(let j=1;j<=next.otherStudies.length+1;j++)if(!refIds.has(j===1?'flat':'flat'+j))bad();
 function readRevisionContext(link,id){
   const source=next.drafts.find(v=>v.id===link?.sourceId);
   if(!source||source.id!==id||source.sha!==link.sourceSha||
      !['instruction','reason','preserve'].every(k=>typeof link[k]==='string'&&link[k].length<=(k==='instruction'?360:600))||![link.instruction,link.reason,link.preserve].some(t=>t.trim()))bad();
   return {sourceId:source.id,sourceSha:source.sha,instruction:link.instruction,reason:link.reason,preserve:link.preserve};
 }
 function readSet(p){
  if(p.from&&!next.drafts.some(d=>d.id===p.from)||!refIds.has(studyId(p.studyId)))bad();
  return {...checkPlans(p),revisionContext:p.revisionContext!=null?readRevisionContext(p.revisionContext,p.from):undefined,
    pendingInstruction:short(p.pendingInstruction,240),archivedLotus:p.mode==='saved'&&p.archivedLotus===true,renderFromStudy:p.renderFromStudy===true,model:short(p.model,70),intent:short(p.intent,360),mode:short(p.mode,50),studyId:studyId(p.studyId),from:p.from||undefined,independent:!!p.independent,savedIntent:short(p.savedIntent,360)}
 }
 function validatePlan(p){
 if(!p||!['V','H'].includes(p.direction)||typeof p.prompt!=='string'||typeof p.title!=='string'||!Array.isArray(p.paths)||!p.paths.length||p.paths.length>64||p.paths.some(a=>!Array.isArray(a)||a.length<2||a.length>125||a.some(pt=>!Array.isArray(pt)||pt.length!==2||pt.some(r=>!Number.isFinite(r)||r<0||r>1))))bad();
 if(p.ground!==undefined&&(typeof p.ground!=='string'||!/^#([a-f0-9]{2})\1\1$/i.test(p.ground)))bad();
 return {...readGuideProof(p),ground:p.ground,promptRevision:p.promptRevision===true,archiveKey:['v','h','rejected'].includes(p.archiveKey)?p.archiveKey:undefined,rule:readRule(p.rule),...Object.fromEntries(['retained','change','previousRole','newRole','detailPrompt','detailSource','detailReference'].filter(k=>p[k]).map(k=>[k,short(p[k],540)])),direction:p.direction,prompt:p.prompt.slice(0,540),title:p.title.slice(0,100),note:String(p.note||'').slice(0,400),paths:p.paths,styles:p.styles?cleanStyles(p.styles,p.paths):undefined,form:p.form==='arcade'?'arcade':''}
 }
 function validateSettings(p){if(!p||!['variation','reference','structure','seed'].every(k=>Number.isFinite(p[k])))bad();if(p.refId&&!refIds.has(p.refId)||p.pixelId&&!next.drafts.some(d=>d.id===p.pixelId))bad();return {...(p.whole===true?{whole:true}:{}),separateNote:p.separateNote===true,pixelId:p.pixelId||undefined,edgeSource:p.edgeSource==='reference'?'reference':'guide',targetMode:['text','anchored'].includes(p.targetMode)?p.targetMode:'none',refId:p.refId||undefined,adapterStep:p.adapterStep===1300?1300:120,variation:clamp(p.variation),reference:clamp(p.reference,0,1.3),structure:clamp(p.structure,0,1.4),lora:Number.isFinite(p.lora)?clamp(p.lora,0,1.85):0,seed:Math.round(clamp(p.seed,0,2147483647)),usePrevious:!!p.usePrevious,focus:String(p.focus),feedback:String(p.feedback||'').slice(0,240)}}
 if(q.drafts.length>80)bad();
 for(const d of q.drafts){
 if(typeof d.id!=='string'||!/^[0-9a-f-]{36}$/.test(d.id)||d.parent&&!next.drafts.some(t=>t.id===d.parent)||next.drafts.some(t=>t.id===d.id))bad();
 const dm=await check(d.image);await check(d.guide);
 const sha=await fingerprint(d.image);
 if(d.sha&&sha!==d.sha)throw Error('A saved draft no longer matches its image. Reopen the original session to preserve the decision record.');
 const rule=readRule(d.rule);
 if(rule&&rule.sha!==sha)bad();
 const history=Array.isArray(d.history)?d.history.slice(0,300).map(h=>({created:short(h.created,40),field:h.field==='choice'?'choice':'reading',previous:short(h.previous,16),value:short(h.value,16),reason:short(h.reason,600)})):[];
 if(d.feedbackSource&&!next.drafts.some(v=>v.id===d.feedbackSource))bad();
 const extra={sha,rule,history,visualReading:short(d.visualReading,600),followUp:short(d.followUp,240),pendingInstruction:d.pendingInstruction===undefined?undefined:short(d.pendingInstruction,240),feedbackSource:d.feedbackSource||undefined,infoViewed:d.infoViewed===true,action:short(d.action,200),studyId:studyId(d.studyId),measurements:(Array.isArray(d.measurements)?d.measurements:[]).slice(0,500).map(v=>short(v))};
 if(d.revisionContext!=null)extra.revisionContext=readRevisionContext(d.revisionContext,d.feedbackSource||d.parent);
 if(d.controlled){
   if(!next.drafts.some(t=>t.id===d.controlled.sourceId)||!['lora','structure','reference','variation','edgeSource','seed'].includes(d.controlled.field))bad();
   extra.controlled={sourceId:d.controlled.sourceId,field:d.controlled.field};
 }
 for(const k of ['mask','appliedMask'])if(d[k]){
   const im=await check(d[k]);if(im.width!==dm.width||im.height!==dm.height)bad();extra[k]=d[k]
 }
 if(d.stats&&['changed','exterior','exteriorChanged','total'].every(k=>Number.isSafeInteger(d.stats[k])&&d.stats[k]>=0))extra.stats=Object.fromEntries(['changed','exterior','exteriorChanged','total'].map(k=>[k,d.stats[k]]));
 if(d.adviceUsed)extra.adviceUsed=validateAdvice(d.adviceUsed);
  if(Array.isArray(d.advice))extra.advice=d.advice.slice(0,100).map(a=>({...validateAdvice(a),intent:short(a.intent,360)}));
  for(const group of ['targets','appliedTargets','removedTargets'])if(d[group]){
   if(!Array.isArray(d[group])||d[group].length>8)bad();
   extra[group]=[];
   for(const t of d[group]){
    if(!isHex(t.color))bad();
    const mask=await check(t.mask);if(mask.width!==dm.width||mask.height!==dm.height)bad();
    const info={mask:t.mask,color:t.color};
    if(t.record){
     const source=group!=='appliedTargets'?{sha,map:dm}:next.drafts.find(x=>x.id===d.parent);
     info.record=(await checkRegionRecord(t.record,source,t.mask)).record;
     if(info.record.kind!=='target'||info.record.color!==t.color)bad();
    }
    extra[group].push(info);
   }
  }
  if(d.material){
   extra.material={intent:short(d.material.intent,600),result:short(d.material.result,600)};
   for(const [k] of materialFields)if(d.material[k]){await check(d.material[k]);extra.material[k]=d.material[k]}
 }
 next.drafts.push({...extra,id:d.id,map:analyze(dm),basePlan:d.basePlan?validatePlan(d.basePlan):undefined,retain:String(d.retain||'').slice(0,240),record:d.record&&/^[a-f0-9]{64}$/.test(d.record.outputSha||d.record.rendererOutputSha)?Object.fromEntries(Object.entries(d.record).filter(([name,value])=>['id','width','height','seconds','steps','checkpoint','controlNet','ipAdapter','adapter','seed','structure','reference','lora','outputSha','rendererOutputSha','adapterStep','masked','denoise','cfg','sampler','scheduler','training_updates','referenceWeightType','controlNetEnd','controlNetActive','edgeSource','requestedEdgeSource'].includes(name)&&(typeof value==='string'&&value.length<=120||Number.isFinite(value)||typeof value==='boolean'||value===null))):undefined,parent:d.parent||null,choice:['Keep','Revise','Set aside'].includes(d.choice)?d.choice:'',reading:['V','H'].includes(d.reading)?d.reading:'?',created:String(d.created),reason:String(d.reason||'').slice(0,600),next:String(d.next||'').slice(0,240),model:String(d.model),mode:String(d.mode),proposalSource:String(d.proposalSource||sourceLabel(next.ps)).slice(0,95),intent:String(d.intent||''),image:d.image,guide:d.guide,plan:validatePlan(d.plan),params:validateSettings(d.params),metrics:read(dm)});
 if(next.drafts.at(-1).record&&Array.isArray(d.record.cannyThresholds)&&d.record.cannyThresholds.length===2&&d.record.cannyThresholds.every(Number.isFinite))next.drafts.at(-1).record.cannyThresholds=d.record.cannyThresholds;
 const current=next.drafts.at(-1),sourceDraft=next.drafts.find(v=>v.id===d.parent);
 if(d.maskRecord){
   if(d.maskRecord.kind!=='mask')bad();
   current.maskRecord=(await checkRegionRecord(d.maskRecord,current,current.mask)).record;
 }
 if(d.priorSelections){
   if(!Array.isArray(d.priorSelections))bad();
   current.priorSelections=[];
   for(const prev of d.priorSelections){
     if(!prev?.mask||prev.record?.kind!=='mask')bad();
     const im=await check(prev.mask);if(im.width!==dm.width||im.height!==dm.height)bad();
     const {record}=await checkRegionRecord(prev.record,current,prev.mask);
     current.priorSelections.push({mask:prev.mask,record});
   }
 }
 if(current.appliedTargets?.length){
   if(d.localEdit||!sourceDraft||!current.appliedMask)bad();
   await attachTargets(current,sourceDraft,sha,current.mode==='color'?'direct':current.params.targetMode);
   if(d.targetReadings){
     const prior=d.targetReadings,rebuilt=current.targetReadings;
     if(prior.sourceSha!==rebuilt.sourceSha||prior.resultSha!==sha||prior.maskSha!==rebuilt.maskSha||prior.mode!==rebuilt.mode||
       prior.regions?.length!==rebuilt.regions.length||rebuilt.regions.some((r,i)=>r.maskSha!==prior.regions[i]?.maskSha||r.color!==prior.regions[i]?.color))bad();
   }
 }else if(d.targetReadings)bad();
 if(d.localEdit){
   if(!sourceDraft||!current.appliedMask||d.localEdit.resultSha!==sha||!['mask','color','tone','restore'].includes(d.localEdit.kind))throw Error('The regional edit does not match the saved result. Reopen the original session.');
   if((current.mode==='color')!==(d.localEdit.kind!=='mask'))bad();
   await attachRegion(current,sourceDraft,d.localEdit,sha,next.drafts);
 }
 if(d.scope&&sourceDraft)current.scope=guideScope(current.plan,sourceDraft,current.feedbackSource===sourceDraft.id);
 refIds.add(d.id);
 }
 next.readings=validateReadings(next,q.readings);
 if(q.ps)next.ps=readSet(q.ps);
 function recoverEdits(input){
   const edits={};
   for(const [k,e] of Object.entries(input||{}))if(/^p[0-3]$/.test(k)||next.drafts.some(d=>'r'+d.id===k))edits[k]={plan:validatePlan(e.plan),settings:validateSettings(e.settings)};
   return edits
 }
 if(q.rounds&&(!Array.isArray(q.rounds)||q.rounds.length>80))bad();
 next.rounds=(q.rounds||[]).map(r=>({ps:readSet(r.ps),idx:clamp(Math.floor(+r.idx||0),0,3),edits:recoverEdits(r.edits)}));
 for(const [i,d] of q.drafts.entries()){
  const c=d.comparison;
  if(c&&Number.isInteger(c.cell)&&places[c.cell]&&Number.isInteger(c.band)&&bands[c.band]&&refIds.has(c.base)&&c.base!==d.id){
   next.drafts[i].comparison={base:c.base,cell:c.cell,band:c.band}
  }
 }
 next.current=next.drafts.length?clamp(Math.floor(+q.current||0),0,next.drafts.length-1):-1;
 if(q.plan&&(next.ps||q.parent)){next.plan=validatePlan(q.plan);next.settings=validateSettings(q.settings);next.parent=next.drafts.find(d=>d.id===q.parent)?.id||null;next.idx=clamp(Math.floor(+q.idx||0),0,3)}
 next.stage=[0,1,2,3].includes(q.stage)&&[true,!!next.ps,!!next.plan,!!next.drafts.length][q.stage]?q.stage:0;
 await studyMaps(next.st);
 next.edits={};next.lotus=q.lotus===true;next.idx=clamp(Math.floor(+q.idx||0),0,3);
 next.edits=recoverEdits(q.edits);
 if(!next.ps&&next.plan&&!next.parent)bad();
 s=next;isEntry=false;ready=!!next.ps||q.started!==false||!(mode==='gemini'||mode==='studio'&&access.study);clearView();if(selected())compare=selected().controlled?.sourceId||origin(s,selected());if(!onGPU()){s.settings.reference=clamp(s.settings.reference);s.settings.structure=clamp(s.settings.structure)}showPage();
}
function saveSession(){
 remember();
 const session={...s,started:ready};
 download('painting-session.json',{format:'authorship-session-1',session});
}
function logRecord(){
 const drafts=s.drafts.map(({image,guide,metrics,mask,appliedMask,material,targets,appliedTargets,removedTargets,priorSelections,...v},i)=>({number:i+1,...v,priorSelections:priorSelections?.map(v=>v.record),maskApplied:!!appliedMask,targets:targets?.map(t=>t.color),appliedTargets:appliedTargets?.map(t=>t.color),
  removedTargetRecords:removedTargets?.map(t=>({color:t.color,record:t.record})),
  targetRecords:targets?.map(t=>t.record),appliedTargetRecords:appliedTargets?.map(t=>t.record),
  material:material?{intent:material.intent,result:material.result,photographs:materialFields.filter(([key])=>material[key]).map(([,name])=>name)}:undefined,
  ...(v.mode==='color'?{parametersFor:'Subsequent rendering only',pixelSource:nameFor(s,v.parent),rendered:false}:{renderingReference:nameFor(s,origin(s,v))}),region:gridInfo(v.map)}));
 download('decision-record.json',{format:'authorship-decisions-1',painting:s.name,translation:s.st.model,proposals:sourceLabel(s.ps),reading:s.ps?.reading,
  readings:s.readings||[],swatches:s.swatches,studies:studies(s).map(({flat,flatMap,...meta})=>meta),proposalSets:[...(s.rounds||[]).map(r=>r.ps),s.ps].filter(Boolean).map(set=>({...set,plans:set.plans.map((_,i)=>proposalAt(set,i))})),observations:s.entries,
  contrast:{method,bands,places,original:s.st.originalMap,flat:s.st.flatMap},drafts})
}
function printArchive(){
 const nodes=all('.archive details:not([open])');nodes.forEach(n=>n.open=true);
 const before=document.title;document.title='Creative process archive — '+s.name;
 window.addEventListener('afterprint',()=>{nodes.forEach(n=>n.open=false);document.title=before},{once:true});window.print()
}
$('backup').onclick=saveSession;

function lineSnapshot(){return structuredClone({paths:s.plan.paths,ground:s.plan.ground,styles:s.plan.styles,guideRevision:s.plan.guideRevision,guideCanvas:s.plan.guideCanvas,detailPrompt:s.plan.detailPrompt,detailSource:s.plan.detailSource,detailReference:s.plan.detailReference})}
function restoreLines(p){
 const undone=s.plan.guideRevision;
 if(undone&&undone.approved!==p.guideRevision?.approved){
   (s.entries??=[]).push({stage:'Drawing revision undone',text:'Restored the drawing from before the change approved at '+undone.approved+'.',created:new Date().toISOString()});
 }
 for(const key of ['ground','detailPrompt','detailSource','detailReference','guideRevision','guideCanvas'])s.plan[key]=p[key];
 s.plan.paths=structuredClone(p.paths);s.plan.styles=p.styles?cleanStyles(p.styles,p.paths):undefined;drawGuide();updateScope()
}
const currentInput=()=>s.drafts.find(d=>d.id===s.ps?.from);
const parentDraft=()=>s.drafts.find(d=>d.id===(s.parent||s.ps?.from));
function pixelBase(){
 return parentDraft()&&(s.drafts.find(d=>d.id===s.settings.pixelId)||parentDraft())
}
function baseMenu(context,base){
 if(!context)return '';
 const choices=s.drafts.filter(d=>d===context||d.mask||d.targets?.length||d===base);
 if(choices.length<2)return '';
 return `<label class="field historyPicker">Base image and selection<select id="pixelBase">${choices.map(d=>`<option value="${d.id}"${select(d,base)}>${nameFor(s,d.id)}${d.mask?' · Selection':d.targets?.length?' · Color targets':' · Entire image'}</option>`).join('')}</select></label>
 <p class="fine">${nameFor(s,context.id)} informs the revision. The base image supplies the pixels outside the selected region. The rendering reference controls appearance.</p>`;
}
function referenceChoice(){
 const id=s.settings.refId||(s.settings.usePrevious&&parentDraft()?.id)||active(s);
 return figures(s).find(x=>x.id===id)||figures(s).find(x=>x.id===active(s))
}
function referenceMenu(){
 const ref=referenceChoice();
 return `<label class="field historyPicker">Rendering reference<select id="referenceId">${figures(s).map(x=>`<option value="${x.id}" ${select(x.id,ref.id)}>${esc(x.label)}</option>`).join('')}</select></label>`
}
async function switchStudy(value){
 const versions=studies(s),target=typeof value==='string'?versions.find(x=>x.id===value):value;
 if(!target)throw Error('Study not found.');
 const img=await bitmap(target.flat),measured=read(img),flatMap=target.flatMap||analyze(img);
 s.otherStudies=versions.filter(x=>x.id!==target.id);
 s.studyId=target.id;s.description=target.description||'';s.prior=target.prior;
 s.st={...s.st,flat:target.flat,model:target.model,measured,width:img.width,height:img.height,flatMap};
 ready=true;
}
async function addStudy(image,description,model){
 if(studies(s).length>=16)throw Error('This session already contains 16 color studies.');
 remember();
 await switchStudy({id:'flat'+(studies(s).length+1),flat:image,description,model,prior:active(s)});
 stashRound(s);stage(0)
}
async function restoreRound(i){
 const item=s.rounds[i];if(!item)return;
 remember();await switchStudy(item.ps.studyId||'flat');
 s.rounds.splice(i,1);stashRound(s);
 s.ps=item.ps;s.idx=item.idx;s.intent=s.ps.intent;Object.assign(s.edits,item.edits);stage(1)
}
function saveNote(text){
 const d=selected();if(!d)return;
 (d.measurements??=[]).push(String(text).slice(0,2400));refresh();
}
function reviewTools(d){
 return `<div class="researchActions">
  <h3>Revision tools</h3>
  ${d.choice==='Revise'||d.next?'':btn('plan-revision','Get revision guidance')}
  ${btn('region','Edit a region')}
  ${d.mask&&scopeAfter(d)?btn('refine-paths','Review selection for revised marks'):''}
  ${d.localEdit&&['color','tone'].includes(d.localEdit.kind)?btn('reopen-color','Reopen color settings on the source draft'):''}
  ${d.appliedMask?sub('applied-mask','Save applied mask'):''}
  ${usesAI()&&(mode!=='studio'||access.revisionPlans)?btn('suggest-accent','Request a color suggestion'):''}
  ${d.advice?.length?btn('inspect-advice','Review color suggestions'):''}
  ${btn('continue-series',usesAI()?'Request new proposals':'Develop four new guides')}
  <h3>Analysis and records</h3>
  ${s.drafts.some(v=>v.sha!==d.sha)?btn('first-reading','Compare two drafts without labels'):''}
  ${comparisonAvailable(d,mode,access)?btn('compare-setting','Vary one setting'):''}
  <details><summary>Inspect color and edges</summary>
   <p class="fine">Compare this draft with the image on the left. Measurements are independent of your classification.</p>
   <div class="actions">${btn('measure','Compare colors')}${btn('coverage','Measure changed pixels')}${btn('agreement','Measure edge alignment')}</div>
  </details>
  ${sub('material','Document work on clay')}
  <details><summary>Review earlier decisions</summary>
   ${reviewSummary(s)}
   <p class="fine">A decision about an accepted or rejected draft can inform a single proposal, even in a different painting.</p>
   ${btn('note-rule',d.rule?'Edit revision instruction':'Write a revision instruction')}
   ${d.rule?btn('export-rule','Export instruction'):''}
  </details>
  ${d.targets?.length?btn('apply-targets','Preview assigned colors')+btn('target-score','Measure assigned colors')+btn('remove-target','Remove last color target'):''}
  ${d.removedTargets?.length&&!(d.targets?.length>=8)?btn('recover-target','Restore last removed target'):''}
 </div>${researchNotes(d)}${recordDetails(d)}`
}
function inspectPair(){
 const d=selected(),pair=figures(s).find(x=>x.id===compare);
 if(!pair||pair.id===d.id)throw Error('Choose a painting, study or draft as the comparison image.');
 return {d,pair};
}
const usesAI=()=>['studio','hybrid','gemini'].includes(mode);
function startContinuation(prefill,reading=''){
 const d=selected();
 const settings=onGPU()?'<label class="observation"><input id="studyReference" type="checkbox" '+(typeof prefill==='string'?'checked':'')+'><span>Use '+esc(studyName(active(s)))+' as the rendering reference. The draft informs the new composition.</span></label>':'';
 const form=panel('Continue from '+idFor(s.current),inputPanel(s,d)+settings,
  usesAI()?'Review Gemini request':'Prepare four guides',async el=>{
    const intent=el.querySelector('#approvedText').value.trim();
    const useStudy=el.querySelector('#studyReference')?.checked===true;
    el.close();await nextPlans(true,d,intent,false,useStudy,reading)
  });
 if(typeof prefill==='string'){
   const t=form.querySelector('#approvedText');t.value=prefill;t.dispatchEvent(new Event('input'));
 }
}
function copyNote(){
 const parent=parentDraft();
 const el=panel('Select revision instructions',inputPanel(s,parent).split('<p class="fine">')[0],
 'Apply to revision',el=>{s.settings.feedback=el.querySelector('#approvedText').value.trim();s.settings.separateNote=true;refresh()});
 const text=el.querySelector('#approvedText');text.maxLength=240;
 text.value=s.settings.feedback;text.dispatchEvent(new Event('input'));
}
// Local revisions do not run a model. Carry the rendering conditions forward
// only as defaults for a later, separately confirmed render of this branch.
function nextRenderSettings(source){
 const p=source.params,settings=defaultSettings();
 for(const k of ['seed','structure','reference','lora','adapterStep','edgeSource','focus','variation']){
   if(p[k]!=null)settings[k]=p[k];
 }
 return {...settings,refId:source.id,targetMode:'none',usePrevious:true};
}
async function attachRegion(d,source,record,sha,branch=s.drafts){
 const restoreFrom=record.kind==='restore'?branch.find(v=>v.id===source.parent)?.image:undefined;
 const result=await checkRegionRecord({...record,resultSha:sha},source,d.appliedMask,{image:d.image,sha,restoreFrom});
 d.localEdit=result.record;d.stats=result.stats;
}
async function colorRevision(d,result){
 if(s.drafts.length>=80)throw Error('This session already contains 80 drafts.');
 const {image,mask,description,stats}=result,im=await bitmap(image);
 const next={sha:await fingerprint(image),id:crypto.randomUUID(),parent:d.id,image,metrics:read(im),map:analyze(im),guide:d.guide,
   plan:structuredClone(d.plan),basePlan:d.basePlan,params:nextRenderSettings(d),
   model:result.restored?'Restored region':'Regional color edit',mode:'color',studyId:d.studyId||active(s),intent:d.intent,proposalSource:d.proposalSource,
   appliedMask:mask,action:description,pendingInstruction:d.followUp||'',adviceUsed:result.suggestion,revisionContext:result.review,stats,choice:'',reason:'',reading:'?',retain:'',next:'',created:new Date().toISOString()};
 if(result.record)await attachRegion(next,d,result.record,next.sha);
 if(result.trial){
   const stage=idFor(s.drafts.length)+' · Local contrast preview';
   (s.entries??=[]).push({stage,text:result.trial.slice(0,2300),created:new Date().toISOString()});
 }
 if(result.targets){
   next.appliedTargets=structuredClone(result.targets);
   await attachTargets(next,d,next.sha,'direct',result.prepared);
 }
 s.drafts.push(next);s.current=s.drafts.length-1;compare=d.id;stage(3)
}
async function changedPixels(){
 const {pair,d}=inspectPair();
 const result=await pixelChange(pair.src,d.image);
 const text='Compared with '+pair.label+', '+result.changed.toLocaleString('en-US')+' of '+result.total.toLocaleString('en-US')+' pixels changed ('+(100*result.changed/result.total).toFixed(2)+'%).';
 panel('Pixel comparison',`<p>${esc(text)}</p><p class="fine">A pixel counts once if any RGB channel changes. The draft is aligned to the reference dimensions. Use the same reference for each comparison.</p>`,'Record measurement',()=>saveNote(text));
}
async function measureEdges(){
 const d=selected(),res=await edgeF1(d.guide,d.image);
 const n=x=>Number.isFinite(x)?x.toFixed(5):'N/A';
 const text='Edge alignment with the drawing at '+res.width+' × '+res.height+' px, 4 px tolerance. F1 '+n(res.f1)+', precision '+n(res.precision)+', recall '+n(res.recall)+'.';
 panel('Edge alignment',`<p>${esc(text)}</p><p class="fine">Precision measures the share of rendered edges near the drawing. Recall measures the share of drawing edges near the rendering. F1 combines both. These measures do not evaluate composition.</p>`,'Record measurement',()=>saveNote(text));
}
function targetControls(d){
 if(!d?.targets?.length)return '';
 if(!onGPU()||!access.maskedRevision)return '<p class="fine">Color targets are available for measurement. Rendering with assigned swatches requires the masked cloud renderer.</p>';
 return `<label class="field">Regional color test<select id="targetMode">
  <option value="none">Use current drawing and selection</option>
  <option value="text" ${select(s.settings.targetMode,'text')}>Text only</option>
  <option value="anchored" ${select(s.settings.targetMode,'anchored')}>Text and swatches</option>
 </select></label><p class="fine">Both color tests use your target regions instead of the redraw selection. Keep the seed and other settings fixed. Generated colors may differ from the assigned colors. For exact fills, use Preview assigned colors in Review.</p>`;
}
// The masks and the scores belong to the draft that was actually rendered.
// Subsequent changes on the parent must not rewrite this comparison.
async function attachTargets(d,source,sha,mode,prepared){
 const targets=d.appliedTargets;
 const {mask,anchored}=prepared||await prepareTargets(source.image,targets);
 if(mode==='direct'&&(await pixelChange(anchored,d.image)).changed)throw Error('The painted regions do not match the assigned colors.');
 d.stats=await verifyTargetBoundary(source.image,d.image,d.appliedMask,mask);
 const measured=await measureTargets({image:d.image,targets,details:true});
 if(measured.total!==d.stats.total-d.stats.exterior)throw Error('The measured color regions do not match the render selection.');
 const regions=await Promise.all(measured.regions.map(async(r,i)=>({...r,maskSha:await fingerprint(targets[i].mask)})));
 d.targetReadings={...measured,mode,regions,sourceSha:source.sha,resultSha:sha,maskSha:await fingerprint(d.appliedMask),
  method:'CIELAB D65',deltaE76Limit:12,overlap:'last target wins'};
 d.targetResults=targetScoreText(measured);
}
async function scoreTargets(image,targets){
 return targetScoreText(await measureTargets({image,targets}));
}
function targetScoreText(result){
 return 'Assigned color match: '+result.hits+' of '+result.total+' pixels ('+result.percent.toFixed(2)+'%) within ΔE76 ≤ 12 of the target for each region.'
}
function targetLog(d,t,action){
 const r=t.record,prior=s.drafts.indexOf(d);
 (s.entries??=[]).push({stage:idFor(prior)+' · Color target '+action,
   text:[t.color,r?.selected&&r.selected+' pixels',r&&maskSummary(r),r?.instruction,r?.maskSha].filter(Boolean).join('. '),created:new Date().toISOString()});
}
async function applyTargets(){
 const d=selected();
 const targets=structuredClone(d.targets);
 const prepared=await prepareTargets(d.image,targets);
 const plate=(src,label)=>'<figure><img src="'+esc(src)+'" alt="'+label+'"><figcaption>'+label+'</figcaption></figure>';
 const dialog=panel('Preview assigned colors','<div class="drawingProof">'+
  plate(d.image,'Source draft')+plate(prepared.anchored,'Solid color preview')+'</div>'+
  '<p>Apply '+targets.map(t=>esc(t.color)).join(', ')+' at full opacity inside the target regions. '+
  (targets.length>1?'The last color takes precedence where regions overlap. ':'')+
  'This creates a separate draft in this browser. No model request is sent.</p>','Save as a new draft',async()=>{
   if(d!==selected())throw Error('Return to the source draft before applying the colors.');
   await colorRevision(d,{targets,prepared,image:prepared.anchored,mask:prepared.mask,
     review:revisionContext(d,d.next),description:'Applied the assigned colors at full opacity in the selected regions. No model was used.'});
  });
 dialog.classList.add('drawingDialog');
}
async function detailedDrawing(){
 if(!s.plan?.prompt.trim())return toast('Enter a composition brief first.');
 if(!usesAI()||mode==='studio'&&!access.revisionPlans)return toast('Detailed guides are unavailable in this mode.');
 const intent=guideInstruction();
 const priorities=intent?' Include these instructions. “'+intent+'”':'';
 const previous=parentDraft(),prior=priorEvidence(previous);
 const target=prior?'the previous color study, '+nameFor(s,previous.id)+', its prompt':referenceChoice().label;
 const ratio=s.st.height/s.st.width;
 const canvas=ratio>=1.6&&ratio<=1.95?[512,896]:ratio>1?[Math.max(128,Math.round(768/ratio)),768]:[768,Math.max(128,Math.round(768*ratio))];
 if(!await flyout('Request a detailed drawing','Send the original painting, '+target+' and the current prompt to Gemini.'+priorities+' This uses one proposal request. You can undo the result.'))return;
 await run('Preparing a detailed drawing',async()=>{
  const result=await detailGuide({...s.st,flat:prior?previous.image:referenceChoice().src},s.plan.prompt,{mode,key,prior,canvas,guidedEdits:access.guidedEdits,revision:!!prior||s.drafts.some(d=>d.id===referenceChoice().id)},intent);
  noteProposalUse();undo.push(lineSnapshot());Object.assign(s.plan,{ground:undefined,guideCanvas:undefined,guideRevision:undefined},result,{detailPrompt:s.plan.prompt,detailSource:textModel,detailReference:prior?previous.id:referenceChoice().id});pen=false;refresh();
  if(canCompare(s.plan,intent))await inspectDrawing(false)
 })
}
function regionEditor(d,suggestion,review,options={}){
 const {selectedEdit,compose,proposal,initialMode,follow,reviewText,controlPreview,boundaryPreview,onCancel}=options;
 const mask=selectedEdit?.appliedMask||(suggestion?adviceMask(suggestion,d.map.width,d.map.height):d.mask||null);
 const parent=!suggestion&&d.appliedMask&&s.drafts.find(x=>x.id===d.parent);
 const compatible=parent&&parent.map.width===d.map.width&&parent.map.height===d.map.height;
 const index=s.drafts.indexOf(d),label=idFor(index);
 const instruction=reviewText||review?.instruction||selectedEdit?.localEdit?.instruction||suggestion?.intent||(!proposal&&!suggestion&&d.maskRecord?.instruction)||'';
 const maskRecord=selectedEdit?.localEdit||(!suggestion?d.maskRecord:null);
 const priorSelections=d.priorSelections||[];
 const priorLogs=priorSelections.map(item=>item.record.maskSha);
 const pastMasks=[...priorSelections];
 for(const child of s.drafts){
   if(child.parent!==d.id||!child.appliedMask||!child.localEdit||priorLogs.includes(child.localEdit.maskSha)||child.localEdit.maskSha===maskRecord?.maskSha)continue;
   priorLogs.push(child.localEdit.maskSha);
   pastMasks.push({mask:child.appliedMask,record:child.localEdit});
 }
 return openRegion({image:d.image,mask,suggestion,proposal,mode:initialMode,start:selectedEdit?.localEdit,
    instruction,maskRecord,observation:options.observation,balance:options.balance,onExplain:options.onExplain,controlPreview,boundaryPreview,pastMasks,exclusions:options.exclusions,manualBoundary:options.manualBoundary,
    reason:d.reason,preserve:d.retain,
    onCancel:review?.instruction&&!selectedEdit?()=>{
      onCancel?.();
      (s.entries??=[]).push({stage:label+' · Previous revision instruction (preview canceled)',text:review.instruction,created:new Date().toISOString()});
    }:null,previousRecord:d.localEdit,savedMask:d.mask,restrictToMask:!!compose,
    plan:compose?s.plan:d.plan,priorPlan:compose?d.plan:null,
    baseLabel:selectedEdit?'Adjust the original pixels of '+label+'. Saving creates a separate draft.':label+' · '+d.map.width+' × '+d.map.height+' px',
    onExport:src=>saveImage('mask-'+(index+1),src),
    previousMask:compatible?d.appliedMask:null,previousImage:compatible?parent.image:null,swatches:s.swatches||[],onTarget:async target=>{
   if(d.targets?.length>=8)throw Error('Remove a target before adding another. The limit is eight.');
   const targets=[...(d.targets||[]),target];await prepareTargets(d.image,targets);d.targets=targets;targetLog(d,target,'assigned');refresh()
 },onMask:async(mask,record)=>{
   const old=d.maskRecord;
   if(old||record)(s.entries??=[]).push({stage:label+' · Selection '+(!mask?'removed':d.mask?'replaced':'saved'),
     text:[record?.instruction,record?.origin,maskSummary(record||old),record?.selected&&record.selected+' pixels'].filter(Boolean).join(' '),created:new Date().toISOString()});
   if(old&&d.mask&&old.maskSha!==record?.maskSha){
     const history=d.priorSelections??=[];
     if(!history.some(v=>v.record.created===old.created&&v.record.maskSha===old.maskSha))history.push({record:old,mask:d.mask});
   }
   d.mask=mask;d.maskRecord=record;
   const settings=revisionState(d)?.settings;
   if(settings)delete settings.whole;
   if(compose){delete s.settings.whole;s.settings.targetMode='none'}
   if(mask&&review?.instruction&&!compose&&!follow&&initialMode==='mask'&&!boundaryPreview&&!selectedEdit){
    d.next=review.instruction;
    if(settings){settings.feedback=d.next;settings.separateNote=false}
   }
   if(follow&&mask){
    const state=revisionState(d);
    const reset=!state||unchanged(d.plan,state.plan)&&!editedInputs(d,state.settings);
    edit(d);
    if(reset){
     s.settings={...d.params,pixelId:undefined,targetMode:'none',separateNote:true};
     delete s.settings.whole;
    }
    refresh();$('referenceId')?.scrollIntoView({block:'center'});
   }else refresh();
 },onColor:result=>colorRevision(d,{...result,suggestion,review:result.restored?revisionContext(d,''):review||revisionContext(d,instruction)})})
}
function refinePaths(){
 const d=selected(),proposal=scopeAfter(d);
 if(!proposal)return toast('No revised paths were identified. You can select a region manually.');
 const note=d.plan.guideRevision?.note||d.revisionContext?.instruction||'';
 return regionEditor(d,null,null,{proposal,follow:true,reviewText:note});
}
function composeMask(){
 const d=pixelBase();if(!d)return;
 const scope=s.parent===d.id?guideScope(s.plan,d,true):null;
 const proposal=scope?.recommendation==='region'?scopeBefore(scope):null;
 return regionEditor(d,null,null,{proposal,compose:true,reviewText:parentDraft()?.next||s.plan.guideRevision?.note||''});
}
function reopenColor(){
 const child=selected(),base=s.drafts.find(d=>d.id===child.parent);
 if(!base||!child.localEdit)return;
 return regionEditor(base,null,child.revisionContext,{selectedEdit:child});
}
function inspectAdvice(d){
 const choices=d.advice.map((v,i)=>`<option value="${i}">${i+1}. ${esc(v.color)}</option>`).reverse().join('');
 const dlg=panel('Review a suggested accent',`<label class="field">Suggestion<select>${choices}</select></label><div class="adviceBody"></div>`,'Preview and edit selection',async el=>{
   await regionEditor(d,d.advice[+el.querySelector('select').value])
 });
 const select=dlg.querySelector('select');
 select.onchange=()=>{
   const a=d.advice[+select.value];
   dlg.querySelector('.adviceBody').innerHTML=[['Observation',a.observation],['Relationship to preserve',a.preserve],['Suggested change',a.change],['Risk',a.risk]].map(([name,value])=>`<p><b>${name}</b> ${esc(value)}</p>`).join('')
 };
 select.onchange();
}
function requestAccent(prefill){
 const d=selected();
 const form=panel('Request a regional color suggestion','<label class="field">Optional instruction<textarea maxlength="360" rows="3" placeholder="Describe the relationship to preserve."></textarea></label><p>Only the instruction above will accompany your original painting and this draft. You can review the selection before applying any change.</p>','Review request',async el=>{
   const intent=el.querySelector('textarea').value.trim();
   el.close();
   if(!await flyout('Request a regional color suggestion','Send the original painting and '+idFor(s.current)+' to Gemini'+(intent?' with this instruction. “'+intent+'”':'.')+' This uses one proposal request.'))return;
   let proposal;
   await run('Preparing a color suggestion',async()=>{
     proposal=await accentAdvice(s.st.source,d.image,intent,{mode,key});
     noteProposalUse();(d.advice??=[]).push({...proposal,intent});refresh()
   });
   if(proposal)inspectAdvice(d)
 })
 if(typeof prefill==='string')form.querySelector('textarea').value=prefill;
}
function refineStudy(){
 if(studies(s).length>=16)return toast('This session already contains 16 color studies.');
 if(!(mode==='gemini'||mode==='studio'&&access.studyRevision))return toast('Study revision is unavailable.');
 panel('Revise the current color study',`<p>Compare the study with your painting. Specify what should change and what should remain.</p>
 <label class="field">Revision instructions<textarea id="studyInstruction" rows="3" maxlength="360" placeholder="Restore the lines crossing adjacent shapes. Keep the gaps and overlapping colors."></textarea></label>`,
 'Review Gemini request',async el=>{
   const note=el.querySelector('#studyInstruction').value.trim();
   if(!note)throw Error('Enter a change to the color study.');
   if(!await flyout('Revise '+studyName(active(s)),'Send the original painting, current study and these instructions to Gemini. “'+note+'” '+(mode==='studio'?'This uses one shared color study request.':'This uses one paid image request on your Google project.')+' The result will be saved as a separate study.','Gemini','study'))return false;
   el.close();
   await run('Preparing the flat color revision',async()=>{
     const before=active(s);
     const result=await reviseStudy(s.st,note,{mode,key});
     if(mode==='studio')access=await availability();
     await addStudy(result.flat,'Revision of '+studyName(before)+'. '+note,result.model);
   });
 });
}
function planRevision(reviewPending=false){
 const d=selected(),number=idFor(s.current);
 const studyLabel=priorEvidence(d)?studyName(d.studyId||'flat'):'';
 const reviewText=value=>reviewImageLabels(value,number,studyLabel);
 const canReview=mode==='studio'&&access.feedbackReview&&access.remaining?.plans!==0;
 const observeImages=priorEvidence(d)&&canReview?async started=>{
   const approved=await flyout('Compare images without feedback','Send only the original, its color study and '+number+' to Gemini. No rendering prompt, decision or revision note will be included. This uses one shared proposal request.');
   if(!approved)return;
   started();
   try{
     const result=await readBeforeFeedback(s.st.source,priorEvidence(d).anchor,d.image);
     d.visualReading=result;
     (s.entries??=[]).push({stage:number+' · Independent Gemini comparison',text:reviewText(result),created:new Date().toISOString()});
     return result;
   }catch(error){logIssue(s,'Comparing three images',error);throw error}
   finally{Object.assign(access,await availability());if(!access.gemini||access.remaining?.plans===0)access.feedbackReview=false}
 }:null;
 const reviewImages=canReview?async(text,started,observation)=>{
   const prior=priorEvidence(d);if(prior&&observation)prior.observation=observation;
   const evidence=prior?'the original painting, the color study, '+number+' and its rendering prompt':'the original painting and '+number;
   const guideIndex=prior&&access.guidedEdits?indexGuide(d.plan):undefined;
   const inventory=guideIndex?' Include path numbers, positions, stroke widths and tones from the control drawing.':'';
   const approved=await flyout('Compare the painting and '+number,
    'Send '+evidence+' with this revision note to Gemini. “'+text+'”'+inventory+(observation?' Include this observation. “'+observation+'”':'')+' One shared proposal request will be used. No image will be changed.');
   if(!approved)return;
   started();
   try{
     return await interpretRevision(s.st.source,d.image,text,{mode,key,prior,guideIndex,guidedEdits:access.guidedEdits});
   }catch(error){logIssue(s,'Reviewing a revision note',error);throw error}
   finally{Object.assign(access,await availability());if(!access.gemini||access.remaining?.plans===0)access.feedbackReview=false}
 }:null;
 openFeedback({s,d,mode,access,reviewImages,observeImages,reviewText,reviewPending,onChoose:async result=>{
   if(d!==selected())throw Error('Return to the draft you were reviewing.');
   const {action,focus,protect,change,observation,reason,check}=result;
   const text=result.instruction||result.text;
   if(!['region','editor','reference','revise','compare-setting','suggest-accent','continue-series','target-score','measure','agreement'].includes(action))throw Error('Choose a revision tool.');
   const before={pendingInstruction:d.pendingInstruction,followUp:d.followUp};
   if(result.after)d.followUp=result.after.slice(0,240);
   else {
     if(result.text===d.pendingInstruction)d.pendingInstruction='';
     if(d.followUp)d.followUp='';
   }
   const log=[result.text,result.usePrompt&&result.action==='revise'&&'Proposed prompt selected for editing. '+result.revisedPrompt,result.instruction&&'First instruction. '+text,result.suggestedTool&&'Suggested tool. '+result.suggestedTool,'Selected tool. '+result.tool,observation&&'Visual observation. '+reviewText(observation),protect&&'Preserve. '+protect,change&&'Change. '+change,reason,check&&'Check. '+check].filter(Boolean).join(' ');
   (s.entries??=[]).push({stage:number+' · '+(result.source==='Gemini'?'Gemini review':'Local review')+' · '+(result.override?'Artist selection':'Revision plan'),text:log,created:new Date().toISOString()});
   if(action==='editor'){
     const current=revisionState(d);
     const matching=!current||unchanged(d.plan,current.plan);
     const pending=editedInputs(d,current?.settings);
     const independent=matching&&!pending;
     const manual=()=>{openInputRevision(d,text,independent);researchActions.editor()};
     if(matching&&!result.override&&await offerDrawing(d.plan,text,{d,pending:pending?current.settings:null,index:result.guideIndex,drawing:result.drawing,onManual:manual}))return;
     return manual();
   }
   if(['reference','revise'].includes(action)){
     const settings=s.parent===d.id?s.settings:s.edits['r'+d.id]?.settings;
     const previous=new Set([d.next,settings?.feedback]);
     for(const note of previous){
       if(note&&note!==text)s.entries.push({stage:number+' · Previous revision instruction',text:note,created:new Date().toISOString()});
     }
     // Compare with the previous note before overwriting it. A note that
     // Compose filled in automatically is not an independent prompt edit.
     if(action==='reference'){
       const pending=revisionState(d);
       openInputRevision(d,text,!pending||unchanged(d.plan,pending.plan)&&!editedInputs(d,settings));
       $('referenceId')?.focus();
       $('referenceId')?.scrollIntoView({block:'center'});
       return;
     }
     d.next=text;
     if(settings){
       settings.feedback=text;
       settings.separateNote=false;
     }
     refresh();
   }
   if(action==='region'&&result.balance){
     // Only the visible detail pair and the approved request go to Gemini.
     const onExplain=canReview?async ({before,after,prompt})=>{
       if(!access.feedbackReview||access.remaining?.plans===0)throw Error('Gemini review is unavailable. Your local preview is still available.');
       const approved=await flyout('Compare these details with Gemini',
         'Send the two details shown here with this request. “'+prompt+'” Only the cropped images and this text will be shared. The mask and your other notes stay in the browser. This uses one proposal request.');
       if(!approved)return;
       try{
         const reply=await interpretRevision(before,after,prompt,{mode,key});
         return (reply.observation||'').replace(/\bimage 1\b/ig,'the unedited detail').replace(/\bimage 2\b/ig,'the preview').replace(/\bthe original painting\b/ig,'the unedited detail');
       }catch(error){logIssue(s,'Reviewing local contrast',error);throw error}
       finally{Object.assign(access,await availability());if(!access.gemini||access.remaining?.plans===0)access.feedbackReview=false}
     }:null;
     await regionEditor(d,null,revisionContext(d,text),{balance:result.balance,onExplain,
       exclusions:protectionIds(text,d.plan),initialMode:'tone',onCancel:()=>Object.assign(d,before)});
     return;
   }
   if(action==='region'){
     // Only the artist's words may define a selection or numeric adjustment.
     // A model's description can be read alongside the image, never used as
     // a substitute coordinate or slider value.
     const stated=result.source==='Gemini'?interpretFeedback(text,{d,mode,access}).change:change;
     const tone=focus==='color'&&tonalRequest(stated||text);
     const exclusions=protectionIds(text,d.plan);
     const guide=activePathIds(text,d.plan)||(!result.override&&['mask','color'].includes(focus)&&
       describedStrokes(text,d.plan,indexGuide(d.plan),d.map.width,d.map.height));
     const prepared=!guide&&focus!=='target'&&focus!=='selection'&&!result.override&&
       /(?:刚才|之前|刚|这次|先前)?(?:修改|修|改|移动|调整|画|改动|修正)(?:过|完|后)?的(?:那几[条组]|这[些组])?(?:笔触|线条|线|路径|笔画|形状|部分)|\b(?:revised|edited|moved|adjusted|changed|modified)\s+(?:marks?|strokes?|shapes?|paths?|lines?|regions?)\b|\b(?:marks?|strokes?|lines?|paths?)\s+(?:we |I |you )?(?:just )?(?:changed|revised|moved|edited)\b/i.test(stated||text)?scopeAfter(d):null;
     const fromColor=!guide&&focus!=='target'&&focus!=='selection'?colorInNote(stated||text,protect):null;
     const proposal=guide?{...guide,precise:focus==='color'}:fromColor||prepared||null;
     const active=stated||text;
     const controlPreview=tone?requestedAdjustments(active):{};
     const boundaryPreview=focus==='selection'?requestedBoundary(active):null;
     await regionEditor(d,null,revisionContext(d,text),{proposal,exclusions,controlPreview,boundaryPreview,
       observation:result.source==='Gemini'?reviewText(observation):'',
       manualBoundary:!proposal&&focus!=='selection'&&needsSpecificBoundary(active),follow:!!prepared&&proposal===prepared&&focus==='mask',
       onCancel:()=>Object.assign(d,before),initialMode:tone?'tone':['target','color'].includes(focus)?'color':'mask'});
     return;
   }
   if(action==='revise'){
     edit(d);
     if(result.usePrompt&&result.revisedPrompt){
       const direction=s.plan.direction;
       s.plan=structuredClone(d.plan);s.plan.direction=direction;
       s.plan.prompt=result.revisedPrompt;s.plan.promptRevision=true;
       s.settings={...d.params,feedback:'',targetMode:'none',pixelId:undefined,usePrevious:d.params.refId===d.id};
       undo=[];refresh('prompt');$('prompt')?.focus();return;
     }
     const field=focus==='target'?$('targetMode'):$('feedback');
     if(field){field.focus();field.scrollIntoView({block:'center'})}
     return;
   }
   if(action==='continue-series')return startContinuation(text,result.earlierReading);
   if(action==='suggest-accent')return requestAccent(text);
   d.infoViewed=true;
   if(action==='compare-setting'){
     researchActions['compare-setting']();
     const key=$('testVariable');
     if(key&&[...key.options].some(option=>option.value===focus)){key.value=focus;key.dispatchEvent(new Event('change'))}
     return;
   }
   return researchActions[action]();
 }});
}
function guideInstruction(){
 return s.settings.feedback?.trim()||s.plan?.guideRevision?.note||(s.parent?parentDraft()?.next||parentDraft()?.intent:s.ps?.intent)||'';
}
function revisionState(d){
 return s.parent===d.id?{plan:s.plan,settings:s.settings}:s.edits['r'+d.id];
}
function openInputRevision(d,note,independent){
 const previous=d.next;
 d.next=note;
 edit(d);
 // Keep the source draft's actual inputs when testing one change.
 // Preserve any separate edits already made in the drawing editor.
 const auto=!s.settings.separateNote&&(s.settings.feedback===note||previous&&s.settings.feedback===previous);
 s.settings.separateNote=true;
 if(independent){
  const params=d.params;
  s.settings={...defaultSettings(),...params,separateNote:true,feedback:params.feedback||'',refId:params.refId||d.studyId||active(s),pixelId:undefined,targetMode:'none',usePrevious:false};
  if(!onGPU()){s.settings.reference=clamp(s.settings.reference);s.settings.structure=clamp(s.settings.structure)}
 }else if(auto){
   s.settings.feedback=d.params.feedback||'';
 }
 refresh();
}
async function offerDrawing(plan,note,{d,index,drawing,pending,onManual}={}){
 const size=drawingSize(plan,s.st),last=d||parentDraft();
 const selectedReference=pending?.refId||d?.params?.refId||(!d&&referenceChoice()?.id);
 const src=figures(s).find(q=>q.id===selectedReference)?.src||
   (last&&studies(s).find(q=>q.id===last.studyId)?.flat)||s.st.flat;
 const reference=canCompare(plan,note)?colorPreview(await bitmap(src),...size):null;
 const settings=pending||d?.params||s.settings;
 const warning=onGPU()&&settings.edgeSource==='reference'?'The renderer currently uses edges from the reference. Select the drawing as the edge source to test these changes.':
  onGPU()&&settings.structure===0?'Line guidance is currently off. Increase it to use these changes.':d?.mask?'The current mask limits the visible revision.':'';
 const rendered=d?colorPreview(await bitmap(d.image),...size):undefined;
 return showDrawingReview({plan,note,reference,rendered,draftImage:d?.image,size,index,drawing,inspect:!d,lock:!!d,pending:!!pending,warning,onManual,
  onApply:updated=>{
    if(d)openInputRevision(d,note,!pending);
    undo.push(lineSnapshot());
    if(undo.length>32)undo.shift();
    Object.assign(s.plan,updated);pen=false;
    const r=updated.guideRevision;
    const source=d||(selected()&&unchanged({...plan,...r.before},selected().plan)?selected():null);
    const stage=(source?nameFor(s,source.id):s.plan.title)+' · Drawing revision';
    (s.entries??=[]).push({stage,text:[note,...r.changes].join(' '),created:r.approved});
    refresh();
  }});
}
async function inspectDrawing(explain=true){
 const ok=await offerDrawing(s.plan,guideInstruction(),{onManual:()=>researchActions.editor()});
 if(!ok&&explain)toast('No further drawing change could be identified with confidence. You can still edit specific paths.');
}
const researchActions={
 'check-guide':inspectDrawing,
 'use-browser-guides':()=>{
  if(mode!=='studio'||access.remaining?.plans!==0||!access.cloud)return;
  mode='guided';ready=true;paintPage();
  toast('New composition guides will use the browser. Your drafts and notes are unchanged. ComfyUI renders still require confirmation.');
 },
 'plan-revision':planRevision,
 'review-pending':()=>planRevision(true),
 'study-revision':refineStudy,
 'first-reading':()=>openFirstReading({session:s,onSave:()=>refresh()}),
 'compare-setting':()=>compareSettings({s,d:selected(),mode,access,rerun:runComparison}),
 'suggest-accent':requestAccent,
 'inspect-advice':()=>inspectAdvice(selected()),
 'note-rule':()=>noteEditor(s,selected(),refresh),
 'apply-rule':()=>chooseRule(s,refresh),
 'export-rule':()=>{const d=selected();if(d.rule&&d.sha===d.rule.sha)download('instruction-'+(s.current+1)+'.json',{format:'authorship-instruction-1',rule:d.rule})},
 'detail':detailedDrawing,
 'target-score':async()=>{const d=selected();saveNote(await scoreTargets(d.image,d.targets))},
 'apply-targets':applyTargets,
 'remove-target':()=>{
   const d=selected(),t=d.targets.pop();if(!t)return;
   d.removedTargets=[...(d.removedTargets||[]),t].slice(-8);
   targetLog(d,t,'removed');refresh()
 },
 'recover-target':async()=>{
   const d=selected(),t=d.removedTargets.at(-1);if(!t)return;
   const list=[...(d.targets||[]),t];await prepareTargets(d.image,list);
   d.targets=list;d.removedTargets.pop();targetLog(d,t,'restored');refresh()
 },
 'study-color':()=>openColorLab({source:s.st.source,flat:s.st.flat,title:studyName(active(s)),swatches:s.swatches||[],onSwatches:colors=>{s.swatches=colors;refresh()},onApply:({image,description})=>addStudy(image,description,'Artist color correction'),onRecord:text=>{(s.entries??=[]).push({stage:studyName(active(s)),text});refresh()}}),
 'editor':()=>openPathEditor({plan:structuredClone(s.plan),flat:referenceChoice().src,width:drawingSize(s.plan,s.st)[0],height:drawingSize(s.plan,s.st)[1],palette:s.st.measured.palette,onApply:p=>{undo.push(lineSnapshot());s.plan=p;pen=false;refresh()}}),
 'region':()=>regionEditor(selected(),null,null,{reviewText:selected().next||''}),'regional-check':checkRegionalService,
 'refine-paths':refinePaths,'compose-mask':composeMask,'reopen-color':reopenColor,
 'applied-mask':()=>saveImage('mask-'+(s.current+1),selected().appliedMask),
 'toggle-scope':()=>{s.settings.whole=!s.settings.whole;refresh()},
 'measure':()=>{const {pair,d}=inspectPair();return openColorLab({source:pair.src,flat:s.st.flat,target:d.image,swatches:s.swatches||[],title:pair.label+' compared with '+idFor(s.current),onRecord:saveNote})},
 'coverage':changedPixels,'agreement':measureEdges,
 'material':()=>{const d=selected();panel('Document work on clay',materialForm(d),'Save to archive',async el=>{await attachPhotos(el,d,bitmap);refresh()})},
 'continue-series':startContinuation,'copy-note':copyNote,
 'unprompted':()=>nextPlans(true,null,'',true),
 'priorities':()=>stage(0),
 'previous-priorities':()=>{s.intent=s.ps.savedIntent||'';stage(0)}
};

const actions={
 ...researchActions,
 'example-plans':async()=>{
  if(!isEntry||!s.lotus)return;
  await run('Opening the guided example',async()=>{
   const {default:sample}=await import('./lotus-plans.mjs?v=21');
   const flat=await archiveStudy(),im=await bitmap(flat);
   s.st=await studyMaps({...s.st,flat,width:im.width,height:im.height,measured:read(im),model:'Archived color study'});
   s.description='Color study used to render the original Withered Lotus compositions.';
   s.ps={...checkPlans(sample),archivedLotus:true,studyId:active(s),model:sample.model,intent:'',mode:'saved'};s.idx=0;s.plan=null;s.parent=null;ghost=true;isEntry=false;ready=true;stage(1)
  });
 },
 'select-method':()=>{ready=false;paintPage()},
 'browser-study':()=>{ready=true;paintPage()},
 'ai-study':async()=>{
 if(studies(s).length>=16)return toast('This session already contains 16 color studies.');
 if(mode==='studio'&&!await flyout('Create a flat color study','Send the original painting and Sophia’s flat color instructions to Google Gemini. The current study will remain available.','Gemini','study'))return;
 if(mode==='gemini'&&!await flyout('Create a flat color study','Send the original painting and Sophia’s instructions to Google. This is one paid '+imageModel+' image request on your project.'))return;
 await run('Preparing the flat color study',async()=>{const st=await study(s.st.source,{mode,key});if(mode==='studio')access=await availability();await addStudy(st.flat,'',st.model)})
 },
 upload:()=>$('file').click(),restore:()=>$('restore').click(),directions:()=>nextPlans(),fresh:()=>nextPlans(true),render:createDraft,
 'download-study':()=>saveImage('flat-study',s.st.flat),
 choose:()=>edit(),alternatives:()=>stage(s.ps?1:0),
 points:()=>{pen=false;paintPage()},pen:()=>{pen=true;paintPage()},ghost:()=>{ghost=!ghost;paintPage()},
 undo:()=>{if(undo.length){restoreLines(undo.pop())}else toast('There are no line edits to undo.')},
 reset:()=>{undo.push(lineSnapshot());restoreLines(s.drafts.find(d=>d.id===s.parent)?.plan||previewPlan(s.idx))},
 download:()=>saveImage('draft-'+(s.current+1),selected().image),
 save:saveSession,log:logRecord,archive:openArchive,print:printArchive,
 csv:()=>download((layer==='case'?'withered-lotus':'session')+'-contrast.csv',csvData(s,layer==='case'),'text/csv;charset=utf-8'),
 analysis:()=>{for(const d of s.drafts)d.infoViewed=true;returnLayer=layer;layer='analysis';if(s.stage===3){const d=selected();filters=d.comparison?{...d.comparison}:{...filters,base:returnLayer||compare==='guide'?origin(s,d):compare}}showPage()},
 attach:()=>{if(selected()&&filters.base!==selected().id){selected().comparison={...filters};refresh();document.querySelector('[data-do="detach"]')?.focus({preventScroll:true})}},
 detach:()=>{delete selected().comparison;refresh();document.querySelector('[data-do="attach"]')?.focus({preventScroll:true})},
 case:()=>{caseReturn=layer;layer='case';showPage()},
 back:()=>{layer=layer==='case'?caseReturn:layer==='archive'?'':returnLayer;showPage()},
 revise:()=>{
   const d=selected();
   edit(d);
   if(d.mask){
     delete s.settings.whole;
     delete s.settings.pixelId;
     s.settings.targetMode='none';
     refresh();
   }
 }
};
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 const a=b.dataset;
 if('dismiss' in a){const modal=b.closest('dialog');if(modal.open)modal.close();return}
 if('zoom' in a){$('zoomArt').src=b.querySelector('img').src;$('zoom').showModal();return}
 if(!s){
   if(a.do==='upload'||a.do==='restore')return actions[a.do]();
   if(!a.do)return;
   b.disabled=true;
   try{await startup}finally{b.disabled=false}
   if(!s)return;
 }
 if(b.id==='show-method'){
   const open=$('measurements').hidden;
   showMeasurements(open);
   if(open)$('measurements').scrollIntoView({block:'nearest'});
   return
 }
 if(a.stage!==undefined){isEntry=false;stage(+a.stage)}
 if(a.choice!==undefined){if(s.idx!==+a.choice){remember();s.idx=+a.choice;s.plan=null;s.parent=null}refresh();document.querySelector('[data-choice="'+s.idx+'"]')?.focus({preventScroll:true})}
 if(['measure','coverage','agreement','target-score','compare-setting'].includes(a.do)&&s&&selected())selected().infoViewed=true;
 if(a.do&&Object.hasOwn(actions,a.do))try{await actions[a.do]()}catch(error){toast(error.message);$('alert').scrollIntoView({block:'nearest'})}
 if(a.version!==undefined){s.current=+a.version;compare=selected().controlled?.sourceId||origin(s,selected());stage(3)}
 if(a.read){recordChange(selected(),'reading',a.read);refresh();document.querySelector('[data-read="'+a.read+'"]')?.focus({preventScroll:true})}
 if(a.verdict){recordChange(selected(),'choice',a.verdict);refresh();document.querySelector('[data-verdict="'+a.verdict+'"]')?.focus({preventScroll:true})}
 if(a.cell!==undefined){(layer==='case'?exampleFilters:filters).cell=+a.cell;const buttons=all('[data-cell]'),i=buttons.indexOf(b);refresh();all('[data-cell]')[i]?.focus({preventScroll:true})}
});
document.addEventListener('toggle',e=>{if(e.target.id==='review-settings'&&e.target.open&&selected())selected().infoViewed=true;if(e.target.id==='advanced')drawer=e.target.open},true);
document.addEventListener('input',e=>{
 if(!s)return;
 const el=e.target,v=el.value;
 if(el.id==='prompt'){
   s.plan.prompt=v;
   if($('promptSource'))$('promptSource').textContent=promptSource();
   const note=$('placementReview');
   if(note)note.textContent=placementReview(v);
 }
 if(el.id==='seed')s.settings.seed=Number.isFinite(el.valueAsNumber)?el.valueAsNumber:-1;
 if(el.id==='intent'){s.intent=v;const button=document.querySelector('[data-do="directions"]');if(button)button.textContent=directionButton();const fresh=document.querySelector('[data-do="fresh"]');if(fresh)fresh.hidden=v!==s.ps.intent}
 if(el.id==='reason')selected().reason=v;
 if(el.id==='retain')selected().retain=v;
 if(el.id==='next'){
  const d=selected(),settings=revisionState(d)?.settings;
  if(settings&&!settings.separateNote&&settings.feedback===d.next)settings.feedback=v;
  d.next=v;
 }
 if(el.id==='feedback'){s.settings.feedback=v;s.settings.separateNote=true}
 if(el.dataset.param){el.style.setProperty('--amount',100*v/el.max+'%');s.settings[el.dataset.param]=+v;$(el.dataset.param+'-v').value=settingValue(el.dataset.param,+v)}
});
document.addEventListener('change',async e=>{
 const el=e.target;
 if(!s)await startup;
 if(el.id==='file'&&el.files[0]){
 const f=el.files[0];el.value='';
 if(f.size>16*1024*1024||!['image/jpeg','image/png','image/webp'].includes(f.type))return toast('Choose a single JPG, PNG or WebP under 16 MB.');
 const src=URL.createObjectURL(f);await loadArt(f.name.replace(/\.\w+$/,''),src);URL.revokeObjectURL(src)
 }
 if(el.id==='restore'&&el.files[0]){let f=el.files[0];el.value='';if(!await replaceStudy())return;await run('Reopening your drawings',()=>restoreSession(f))}
 if(el.id==='example'&&el.value!==''){const item=examples[+el.value];el.value='';await loadArt(...item)}
 if(el.id==='retainLines'&&!busy&&!s.ps&&!s.drafts.length){
  const prev=s.st;
  await run('Updating the color study',async()=>{
   const updated=await study(prev.source,{lines:el.checked});
   updated.originalMap=prev.originalMap;
   updated.flatMap=analyze(await bitmap(updated.flat));
   if(s.st===prev)s.st=updated;
  });
  if(s.st===prev)el.checked=prev.model==='Flat color with contours';
  else refresh('retainLines');
 }
 if(el.id==='edgeSource')s.settings.edgeSource=el.value;
 if(el.id==='pixelBase'){delete s.settings.whole;s.settings.pixelId=el.value;s.settings.targetMode='none';refresh('pixelBase')}
 if(el.id==='targetMode'){s.settings.targetMode=el.value;updateScope()}
 if(el.id==='adapterStep')s.settings.adapterStep=+el.value;
 if(el.id==='referenceId'){s.settings.refId=el.value;s.settings.usePrevious=el.value===parentDraft()?.id;refresh('referenceId')}
 if(el.id==='previousRound'&&el.value!=='')await run('Restoring proposals',()=>restoreRound(+el.value));
 if(el.id==='previousStudy')await run('Opening study',async()=>{remember();await switchStudy(el.value);stashRound(s);stage(0)});
 if(el.id==='compare'){compare=el.value;refresh('compare')}
 if(el.id==='focus')s.settings.focus=el.value;

 if(['cell','band','baseline'].includes(el.id)){const t=layer==='case'?exampleFilters:filters;if(el.id==='baseline')t.base=el.value;else t[el.id]=+el.value;refresh(el.id)}
});
$('connect').onclick=async()=>{
 if(!s)await startup;
 if(busy)return;
 if(!key){
  $('connect').disabled=true;
  try{access=await availability()}finally{$('connect').disabled=false}
  if(busy||document.querySelector('dialog[open]'))return;
 }
 const option=onGPU()&&!access.cloud?'browser':mode==='studio'&&!access.gemini?'guided':mode;
 $('access').textContent=key?'Your own key is connected to this tab.':access.cloud?'Choose how to study and render your painting. You can change methods between drafts.':'The shared renderer is currently unavailable. You can still work in this browser.';
 if(!key&&access.remaining){
   const {study,plans,render}=access.remaining;
   const available=(count,noun)=>count+' '+noun+(count===1?'':'s');
   $('access').textContent+=' You can make up to '+study+(study===1?' color study':' color studies')+', '+available(plans,'proposal request')+' and '+available(render,'render')+' today. Image readings, proposals, detailed drawings and color suggestions share the proposal allowance. Save a session to resume later.';
 }
 $('studioMethod').hidden=!(access.cloud&&access.gemini);
 $('guidedMethod').hidden=!access.cloud;
 $('own').open=!!key||mode==='hybrid'||mode==='gemini';
 $('disconnect').hidden=!key;$('authArea').hidden=!!key;
 document.querySelector('input[name="method"][value="'+option+'"]').checked=true;$('settings').showModal();
};
$('settings').onclose=()=>{$('key').value=''};
$('verify').onclick=async()=>{
 const k=$('key').value.trim();$('key').value='';$('verify').disabled=true;
 try{const names=await checkKey(k);if(!names.length)throw Error('Neither model is available.');key=k;$('access').textContent='Connected for this tab. Model access depends on your project quota.';$('authArea').hidden=true;$('disconnect').hidden=false;document.querySelector('input[value="hybrid"]').checked=true}
 catch(e){$('access').textContent=e.message||'Could not verify your key.'}
 finally{$('verify').disabled=false}
};
$('disconnect').onclick=()=>{key='';mode='browser';ready=true;$('settings').close();paintPage()};
$('saveSetup').onclick=()=>{
 const method=document.querySelector('input[name="method"]:checked').value;
 if(['hybrid','gemini'].includes(method)&&!key){$('own').open=true;$('access').textContent='Connect your own key to use Gemini.';$('key').focus();return}
 mode=method;
 if(s&&!s.ps&&s.st.model!==imageModel)ready=!(mode==='gemini'||mode==='studio'&&access.study);
 if(!onGPU()&&s?.settings){s.settings.reference=clamp(s.settings.reference);s.settings.structure=clamp(s.settings.structure)}
 $('settings').close();paintPage()
};
$('zoom').onclick=e=>{if(e.target.id==='zoom')$('zoom').close()};
// Display the cover immediately. No artwork is sent during startup.
const startup=Promise.all([availability(),study(examples[0][1]).then(studyMaps)])
 .then(([caps,st])=>{
   access=caps;
   mode=access.cloud?(access.gemini?'studio':'guided'):'browser';
   ready=!(mode==='studio'&&access.study);
   s=blank(examples[0][0],st);s.lotus=true;clearView();paintPage()
 }).catch(()=>toast('The sample painting could not be loaded. Reload this page or upload a painting.'));
