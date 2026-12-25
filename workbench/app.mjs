import {places,bands,method,strongest,percent} from './contrast.mjs?v=23';
import {archive,compareView,csvData,evidence,metadata,origin,nameFor,figures,direction} from './records.mjs?v=23';
import {availability} from './cloud.mjs?v=21';
import {study,propose,render,checkKey,bitmap,read,analyze,imageModel,textModel} from './api.mjs?v=23';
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
const heading=(title,sub='')=>'<h2>'+title+'</h2>'+(sub?'<p>'+sub+'</p>':'');
const art=(src,label,tag)=>'<figure><figcaption><strong>'+esc(label)+'</strong><small>'+esc(tag)+'</small></figcaption><button class="plate" data-zoom title="Enlarge image"><img alt="'+esc(label)+'" src="'+src+'"></button></figure>';
const paint=(parts,caption,control,below='')=>'<div class="spread"><section class="sheet"><div class="plates">'+parts+'</div>'+caption+'</section><aside>'+control+'</aside></div>'+below;
const foot=(line,extra='')=>'<div class="foot"><span>'+line+'</span>'+extra+'</div>';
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
 if(!s?.drafts.length&&!s?.plan&&!s?.ps&&!s?.intent&&s?.st.model!==imageModel)return Promise.resolve(true);
 const dialog=$('replace');
 $('replaceTitle').textContent=flat?'Replace the flat study':'Replace the current painting session';
 dialog.querySelector('p').textContent=(flat?'A new flat study replaces the current guides, drafts and decisions.':'Opening a different painting or session removes the current work from this tab.')+' Save the session first to retain an editable copy.';
 $('restart').textContent=flat?'Continue':'Replace session';dialog.showModal();
 return new Promise(resolve=>{let ok=false;$('restart').onclick=()=>{ok=true;dialog.close()};dialog.addEventListener('close',()=>resolve(ok),{once:true})});
}
function flyout(title,copy,service='Gemini'){
 $('consent').textContent=service==='ComfyUI'?'Render on Modal':'Send to Gemini';
 $('disclosure').textContent=onGPU()?'Use artwork you have permission to share. Your evaluation and decision remain in this tab. The shared trial has a limited number of requests and requires no personal key.':'Google may use free-tier submissions for training. Your decision notes stay in this tab.';
 $('action').textContent=title;$('explain').textContent=copy;$('share').showModal();
 return new Promise(resolve=>{let ok=false;$('consent').onclick=()=>{ok=true;$('share').close()};$('share').addEventListener('close',()=>resolve(ok),{once:true})})
}
async function run(message,operation){
 if(busy)return;toast();busy=true;
 $('work').inert=true;$('trail').inert=true;
 const wrap=document.createElement('div');wrap.className='processing';wrap.setAttribute('role','status');
 wrap.innerHTML='<img src="render.svg" alt=""><span>'+esc(message)+'</span><small>Working…</small>';
 const start=Date.now(),clock=setInterval(()=>wrap.querySelector('small').textContent=Math.floor((Date.now()-start)/1000)+' s',1000);
 document.body.append(wrap);
 try{await sleep(28);await operation()}catch(e){if(onGPU()&&/limit|allowance|quota|unavailable/i.test(e.message||'')){access=await availability();if(!access.cloud||!access.gemini){mode=access.cloud?'guided':'browser';ready=true;paintPage()}}
 toast((e.message||'Try again with another image.'));$('alert').scrollIntoView({block:'nearest'})}
 finally{clearInterval(clock);wrap.remove();busy=false;$('work').inert=false;$('trail').inert=false}
}
let layer='',isEntry=true,ready=false,drawer=false,filters={cell:4,band:0,base:'source'},exampleFilters={cell:4,band:0,base:'study1'},returnLayer='',caseReturn='';
const names=['Study','Explore','Compose','Review'];
const sourceLabel=ps=>ps?.mode==='saved'?(ps.model==='Guided study'?'Guided example adapted from Gemini proposals':'Saved Gemini proposals'):ps?.model||'Unspecified';
const promptDriven=()=>onGPU()||mode==='gemini';
const pathInput=()=>'<div class="artpicker">'+btn('upload','Upload a painting','upload')+'<select aria-label="Select a sample painting" id="example"><option value="">Sample paintings</option>'+examples.map(([n],i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select></div>';
const studyMaps=async st=>{st.originalMap=analyze(await bitmap(st.source));st.flatMap=analyze(await bitmap(st.flat));return st};
function clearView(){
 layer=returnLayer=caseReturn='';filters={cell:4,band:0,base:'source'};ghost=true;pen=false;drawer=false;undo=[];compare='source';s.edits||={};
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
function firstPage(){
 const {st}=s,gem=st.model===imageModel;
 const left=art(st.source,'Original painting',s.name)+art(st.flat,gem?'Flat color study':!ready?'Color preview':'Flat color study',gem?'Gemini':'Browser');
 const canAdjust=!s.ps&&!s.drafts.length&&['Flat color with contours','Flat color regions'].includes(st.model);
 const toggle=canAdjust?'<label class="lineOption"><input id="retainLines" type="checkbox"'+(st.model==='Flat color with contours'?' checked':'')+'>Retain contours</label>':'';
 const caption=foot('<span class="spec"><i>'+esc(s.name)+'</i><small>'+st.originalMap.width+' × '+st.originalMap.height+' px</small></span>','<span class="studyActions">'+toggle+sub('download-study',gem||ready?'Save flat study':'Save preview')+'</span>')+
 '<div class="mini"><div><b>Study palette</b>'+palette(st.measured)+'</div><div><b>Peak contrast in original</b><span>'+gridInfo(st.originalMap)+'</span></div>'+btn('analysis','Compare contrast')+'</div>';
 if(isEntry)return paint(left,caption,heading('Composition study','Edit a proposed drawing, compare the resulting image with the original and document which changes you accept, revise or reject.')+
 '<div class="guideIntro"><img src="vertical.svg" alt=""><span><b>Guided example</b><small>Explore four editable proposals for <i>Withered Lotus</i>, adapted from an earlier Gemini session.</small></span></div>'+
 call('example-plans','Start guided example')+'<p class="hint fine">'+(onGPU()?'No API key required. You approve each cloud request before any image is sent.':'This session uses browser-based drawing and color tools. No API key is required.')+'</p>'+
 '<div class="line"></div><h3>Painting selection</h3>'+pathInput()+'<p class="hint fine">JPEG, PNG or WebP up to 16 MB. '+(mode==='studio'?'Choose between browser processing and Gemini after selecting the painting.':'Your browser prepares the flat color study.')+'</p>'+
 '<div class="startLinks">'+sub('current','Study this painting')+sub('restore','Open saved session')+'</div>'+
 '<div class="sample"><img src="review.svg" alt=""><span><b>Published comparison</b><small>Contrast measurements for the original and three drafts of <i>Withered Lotus</i>.</small></span>'+btn('case','View analysis')+'</div>');
 const body=heading('Study the composition','A flat color study isolates shape, overlap and spacing by reducing variation within each color region.')+
 (!ready?'<h3 class="inset">Color study method</h3><p class="hint fine">The browser groups similar colors into flat regions. Select “Retain contours” to include continuous dark lines. Gemini uses instructions to preserve overlapping forms, gaps and lines that connect color regions.</p>'+call('ai-study','Create a study with Gemini')+btn('browser-study','Use the browser study','secondary'):
 '<div class="trial"><b>'+esc(gem?'Gemini flat study':st.model)+'</b>'+((mode==='studio'||mode==='gemini'||mode==='hybrid')?'Gemini can use the two images and your priorities to propose four compositions.':'The browser derives four editable guides from the distribution of edges and colors. Priorities are saved with your study.')+'</div>'+
 '<label for="intent">Compositional priorities (optional)</label><p class="hint">Identify a relationship to preserve and a change to explore.</p><textarea id="intent" maxlength="360" rows="3" placeholder="Keep the line connecting both clusters. Increase the space between them.">'+esc(s.intent)+'</textarea>'+
 call('directions',directionButton())+(s.ps?.mode==='saved'&&s.intent===s.ps.intent?btn('fresh',['studio','hybrid','gemini'].includes(mode)?'Generate new proposals with Gemini':'Prepare new browser guides','secondary'):'')+
 (!gem&&(mode==='gemini'||mode==='studio'&&access.study)?sub('select-method','Change flat color method'):''));
 return paint(left,caption,body+'<div class="line"></div>'+pathInput()+'<div class="startLinks">'+sub('case','View Sophia’s comparison')+'</div>')
}
function directionButton(){
 const revisit=s.ps&&s.ps.intent===s.intent&&(s.ps.mode==='saved'||s.ps.mode===mode);
 return revisit?'Review existing proposals':['studio','hybrid','gemini'].includes(mode)?'Generate four proposals with Gemini':'Prepare four composition guides'
}
function directionPanel(){
 const i=s.idx,p=s.ps.plans[i];
 const cards=s.ps.plans.map((item,k)=>'<button class="plan'+(k===i?' current':'')+'" data-choice="'+k+'" aria-pressed="'+(k===i)+'"><span>'+esc(item.title)+'</span><small>'+esc(item.note)+'</small></button>');
 const content=heading('Compare proposals','These directions describe how a form functions in a composition, regardless of canvas orientation.')+
 '<div class="dir"><img src="vertical.svg" alt=""><h3>Vertical exploration</h3></div><p class="direction">Retain the subject and the function of a form. Vary its position, scale, spacing or grouping.</p>'+cards.slice(0,2).join('')+
 '<div class="dir"><img src="horizontal.svg" alt=""><h3>Horizontal exploration</h3></div><p class="direction">Give an existing form or interval a different function. A contour that separated two objects can become a distant ridge.</p>'+cards.slice(2).join('')+
 call('choose',s.edits?.['p'+i]||s.plan&&!s.parent?'Resume composition':'Edit selected composition');
 const guideNotes=['Bring the outer curves toward the central stem. Preserve the connection between the two groups.','Move the two groups apart. The long crossing line connects them across the interval.','The upright guides divide the space into panes. Adjust the crossbars to vary the amount of light in each pane.','The two long curves define the riverbanks. Changing their separation alters the apparent depth of the channel.'];
 const roles=s.ps.mode==='saved'&&s.ps.model==='Guided study'?guideNotes[i]:p.direction==='H'&&p.previousRole&&p.newRole?'<b>Original function</b> '+esc(p.previousRole)+'<br><b>Proposed function</b> '+esc(p.newRole):p.retained&&p.change?'<b>Retained</b> '+esc(p.retained)+'<br><b>Proposed change</b> '+esc(p.change):esc(p.note);
 return paint(art(s.st.flat,'Flat study',s.name)+editor(false,p),
 '<div class="annotation"><h3>'+esc(p.title)+'</h3><p>'+roles+'</p><p class="hint"><b>'+esc(sourceLabel(s.ps))+'</b> &nbsp; '+esc(s.ps.reading)+'</p></div>',content)
}
function editor(edit,p=s.plan){
 const {width:w,height:h}=s.st;
 return '<figure><figcaption><strong>'+(edit?'Your drawing':'Proposed lines')+'</strong><small>'+esc(p.direction==='V'?'Vertical':'Horizontal')+'</small></figcaption><div class="plate drawing"><div class="overlay" style="aspect-ratio:'+w+'/'+h+'"><img class="ghost" alt="" src="'+s.st.flat+'" style="opacity:'+(ghost ? .24 : 0)+'"><svg id="drawing" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Editable composition drawing"></svg></div></div></figure>';
}
function fixSize(){
 const layer=document.querySelector('.overlay');if(!layer||!s)return;
 const area=layer.parentElement;
 layer.style.width=Math.min(area.clientWidth-18,(area.clientHeight-18)*s.st.width/s.st.height)+'px';
}
window.addEventListener('resize',fixSize);
function drawGuide(){
 const el=$('drawing');if(!el)return;
 const {width:w,height:h}=s.st,edit=s.stage===2;
 const p=edit?s.plan:s.ps.plans[s.idx];
 const handles=edit&&!pen?p.paths.map(a=>'<polyline points="'+a.map(([x,y])=>x*w+','+y*h).join(' ')+'" fill="none" stroke="#805768" stroke-width="0.9" stroke-dasharray="3 5" vector-effect="non-scaling-stroke" opacity=".6"/>').join(''):'';
 el.innerHTML=handles+p.paths.map((a,i)=>'<path d="'+lineD(a,w,h)+'" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.7" stroke="'+['#205b59','#823c62','#875423','#3d3741'][i%4]+'"/>').join('')+
 (edit&&!pen?p.paths.map((a,i)=>a.map(([x,y],j)=>'<circle data-point="'+i+'-'+j+'" cx="'+(x*w)+'" cy="'+(y*h)+'" r="'+(w*5/Math.max(90,el.getBoundingClientRect().width))+'" vector-effect="non-scaling-stroke" fill="#fffaf1" stroke="#683e57" stroke-width="1.45"/>').join('')).join(''):'');
}
function setupDrawing(){
 fixSize();drawGuide();
 const node=$('drawing');if(!node||s.stage!==2)return;
 let action;
 const pt=e=>{const r=node.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width),clamp((e.clientY-r.top)/r.height)]};
 node.onpointerdown=e=>{
 const tag=e.target.dataset.point;
 if(!pen&&!tag)return;
 if(pen&&s.plan.paths.length>=36)return toast('This guide contains the maximum of 36 lines. Undo a line before drawing another.');
 e.preventDefault();undo.push(structuredClone(s.plan.paths));if(undo.length>32)undo.shift();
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
 node.onpointerup=node.onpointercancel=()=>{action=null};
}
function slider(name,label,max=1){
 return '<label class="slider" for="tune-'+name+'">'+label+'<output id="'+name+'-v">'+s.settings[name].toFixed(2)+'</output><input type="range" id="tune-'+name+'" aria-label="'+esc(label)+'" min="0"  max="'+max+'" step=".01"  data-param="'+name+'" value="'+s.settings[name]+'"></label>';
}
function composePage(){
 const f=s.settings,p=s.plan,last=s.drafts.find(d=>d.id===s.parent),ref=last&&f.usePrevious;
 const controls=onGPU()?slider('reference','Reference influence (IP-Adapter)',1.3)+
 '<p class="hint">Higher values give the reference image more influence over color and form.</p>'+
 slider('structure','Line guidance (ControlNet)',1.4)+'<p class="hint">Increase to follow the edited contours more closely.</p>'+slider('lora','Sophia’s personal LoRA',1.85)+
 '<p class="hint">At zero the adapter is off. Higher values introduce features learned from Sophia’s paintings.</p>'+
 '<label class="seed">Seed<input id="seed" required type="number" min="0" max="2147483647" step="1" value="'+f.seed+'"></label><p class="hint">Keep the seed fixed to compare changes with the same initial noise.</p>':
 slider('reference','Reference color')+slider('structure','Line guidance')+slider('variation','Variation')+
 '<label class="inline opts">Emphasis<select id="focus">'+[['balance','As drawn'],['space','Open space'],['line','Stronger line'],['lighter','Lighter values'],['darker','Darker values'],['mono','Grayscale']].map(([k,t])=>'<option value="'+k+'"'+select(k,f.focus)+'>'+t+'</option>').join('')+'</select></label>';
 const fields='<p class="hint">'+direction(p.direction)+' exploration</p>'+
 (last?'<label for="usePrevious">Reference for this revision</label><select id="usePrevious"><option value="prior"'+select(true,f.usePrevious)+'>'+idFor(s.drafts.indexOf(last))+'</option><option value="flat"'+select(false,f.usePrevious)+'>Flat study</option></select>':'')+
 '<label for="prompt">'+(promptDriven()?'Rendering prompt':'Composition brief')+'</label><textarea rows="5" maxlength="540" id="prompt">'+esc(p.prompt)+'</textarea>'+
 (promptDriven()?'':'<p class="hint">The brief documents your intention. The browser renders from the drawing and controls.</p>')+
 (last?'<label for="feedback">Revision instructions for '+idFor(s.drafts.indexOf(last))+'</label><textarea rows="2" maxlength="240" id="feedback">'+esc(f.feedback)+'</textarea>':'')+
 '<details id="advanced"'+(drawer?' open':'')+'><summary>Rendering settings</summary>'+controls+'</details>'+
 call('render',onGPU()?(last?'Render revision with ComfyUI':'Render draft with ComfyUI'):mode==='gemini'?'Render with Gemini':last?'Render revision in browser':'Render draft in browser')+
 '<p class="hint fine">'+(onGPU()?'The first cloud render may take a minute. You can review the result before deciding whether to keep it.':'The drawing and settings are recorded with the result.')+'</p>'+sub('alternatives','Return to proposals');
 const tools='<div class="tools" role="group" aria-label="Drawing tools">'+btn('points','Move points',pen?'':'active')+btn('pen','Draw line',pen?'active':'')+btn('undo','Undo')+btn('reset','Reset lines')+btn('ghost',ghost?'Hide underlay':'Show underlay')+'</div>';
 return paint(art(ref?last.image:s.st.flat,ref?idFor(s.drafts.indexOf(last)):'Flat study','Rendering reference')+editor(true),tools+'<p class="hint">'+(pen?'Draw on the line guide to add a contour. Use Undo to remove the latest line.':'Drag a control point to reshape a curve. The dotted lines show how the points control the curve.')+'</p>',heading(esc(p.title))+fields)
}
function reviewPage(){
 const d=selected(),ref=origin(s,d);
 const items=[...figures(s).filter(x=>x.id!==d.id),{id:'guide',label:'Line drawing',src:d.guide}];
 const pair=items.find(x=>x.id===compare)||items.find(x=>x.id===ref);
 const fields=heading('Evaluate the draft')+
 '<label class="inline opts">Compare with<select id="compare">'+items.map(x=>'<option value="'+x.id+'"'+select(x.id,pair.id)+'>'+esc(x.label)+'</option>').join('')+'</select></label>'+
 '<label id="classification">Artist’s classification</label><p class="hint">Classify the result independently of the proposal. A form may retain its function (vertical) or acquire a new one (horizontal).</p><div class="group" role="group" aria-labelledby="classification">'+[['V','Vertical'],['H','Horizontal'],['?','Undecided']].map(([k,t])=>'<button data-read="'+k+'" aria-pressed="'+(d.reading===k)+'">'+t+'</button>').join('')+'</div>'+
 '<label id="decision">Decision</label><div class="group" role="group" aria-labelledby="decision">'+['Keep','Revise','Set aside'].map(t=>'<button data-verdict="'+t+'" aria-pressed="'+(d.choice===t)+'">'+t+'</button>').join('')+'</div>'+
 '<label for="reason">Decision rationale</label><textarea id="reason" rows="2" maxlength="600" placeholder="Describe the relationship that informed your decision.">'+esc(d.reason)+'</textarea>'+
 '<label for="retain">Elements to retain</label><textarea id="retain" rows="2" maxlength="240" placeholder="For example, the intervals between the two clusters.">'+esc(d.retain)+'</textarea>'+
 (d.choice==='Revise'||d.next?'<label for="next">Revision instructions</label><textarea id="next" rows="2" maxlength="240" placeholder="Specify the change for the next rendering.">'+esc(d.next)+'</textarea>':'')+
 (d.choice==='Revise'?call('revise','Prepare revision')+sub('archive','View process archive'):d.choice==='Set aside'?call('alternatives','Select a different proposal')+sub('archive','View process archive'):call('archive','View process archive')+sub('revise','Prepare a revision'))+
 '<p class="hint fine">Your decisions are recorded in this tab. Save the session to reopen them later.</p>';
 const left=art(pair.src,pair.label,pair.id===ref?'Rendering reference':pair.id==='source'?s.name:pair.id==='guide'?'Guide used':'Comparison')+art(d.image,idFor(s.current),d.model);
 return paint(left,foot('<b>'+esc(d.plan.title)+'</b>',sub('download','Save draft image'))+
 '<dl class="draftFacts"><div><dt>Proposed direction</dt><dd>'+direction(d.plan.direction)+'</dd></div><div><dt>Rendering reference</dt><dd>'+nameFor(s,ref)+'</dd></div>'+(d.parent?'<div><dt>Revision of</dt><dd>'+nameFor(s,d.parent)+'</dd></div>':'')+'</dl>'+metadata(d)+evidence(s,d)+
 '<div class="reviewColors">'+palette(d.metrics)+btn('analysis','Compare contrast')+'</div><p class="hint">Select a region to compare its share of lightness and color contrast across drafts.</p>',fields)
}
function paintPage(){
 if(!s)return;
 $('comfy').textContent=methods[mode];toast();
 all('[data-stage]').forEach((el,k)=>{el.disabled=!([true,!!s.ps,!!s.plan,!!s.drafts.length,!!s.drafts.length][k]);el.setAttribute('aria-current',(layer==='archive'?k===4:!layer&&s.stage===k)?'step':'false')});
 const back=layer==='case'?caseReturn:returnLayer;
 $html('work',layer==='archive'?archive(s):layer?compareView(s,layer==='case'?exampleFilters:filters,layer==='case','Return to '+(back==='analysis'?'measurements':back==='archive'?'archive':isEntry?'workbench':names[s.stage].toLowerCase()),s.stage===3):[firstPage,directionPanel,composePage,reviewPage][s.stage]());
 const board=document.querySelector('.plates');
 if(board){board.classList.toggle('landscape',s.st.width>s.st.height*1.24);board.style.setProperty('--ratio',s.st.width+'/'+s.st.height);setupDrawing()}
 const trail=s.drafts.map((d,i)=>'<button data-version="'+i+'" class="version'+(!layer&&s.stage===3&&i===s.current?' current':'')+'"><img src="'+d.image+'" alt=""><span><b>'+idFor(i)+'</b><small>'+esc(d.choice||'Awaiting review')+'</small><small>'+(d.parent?'Revision of '+nameFor(s,d.parent):'Based on the flat study')+'</small></span></button>').join('');
 $('trail').hidden=!!layer||isEntry;
 $html('trail','<div class="row"><h3>'+(trail?'Version history':'Painting session')+'</h3><div class="inline">'+(trail?sub('archive','Process archive'):'')+sub('restore','Open session')+sub('save','Save session')+'</div></div>'+(trail?'<div class="versions">'+trail+'</div>':'<p class="hint">Each rendered draft will appear here with your decision.</p>'));
}
function showPage(){
 paintPage();if(window.scrollY>85)document.querySelector('main').scrollIntoView({block:'start'})
}
function stage(n){if(n===4){openArchive();return}layer='';s.stage=n;showPage()}
function openArchive(){s.stage=3;layer='archive';showPage()}
function refresh(id){
 const pos=window.scrollY,grid=document.querySelector('.method details[open]'),
       shift=grid?.querySelector('.tableWrap')?.scrollLeft||0;
 paintPage();
 if(grid){
  const view=document.querySelector('.method details');
  if(view){
   view.open=true;
   view.querySelector('.tableWrap').scrollLeft=shift;
  }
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
 if(s.plan&&s.parent===id){stage(2);return}
 remember();s.parent=id;
 const existing=s.edits[editId()];
 if(existing){s.plan=structuredClone(existing.plan);s.settings=structuredClone(existing.settings)}
 else if(d){s.plan=structuredClone(d.plan);s.settings={...d.params,usePrevious:true,feedback:d.next}}
 else{s.plan=toPlan(s.ps.plans[s.idx]);s.settings=defaultSettings();if(/\b(monochrom(?:e|atic)|gr[ae]yscale)\b/i.test(s.plan.prompt))s.settings.focus='mono'}
 if(d&&d.next&&!s.settings.feedback)s.settings.feedback=d.next;
 if(!onGPU()){s.settings.reference=clamp(s.settings.reference);s.settings.structure=clamp(s.settings.structure)}
 undo=[];pen=false;drawer=false;ghost=true;stage(2)
}
async function nextPlans(fresh=false){
 if(!fresh&&s.ps&&s.ps.intent===s.intent&&(s.ps.mode===mode||s.ps.mode==='saved')){stage(1);return}
 if(mode==='studio'&&!await flyout('Generate four composition proposals','Send the original painting, flat study and compositional priorities to Google Gemini. Each proposal includes an editable prompt and line drawing.'+(s.ps?' The new proposals replace the current guides. Rendered drafts will remain in the archive.':'')))return;
 if(!onGPU()&&mode!=='browser'&&!await flyout('Request four proposals','Send the original painting, flat study and compositional priorities directly to Google. One '+textModel+' request will use your API project.'))return;
 await run('Preparing four proposals',async()=>{
 const ps=await propose(s.st,s.intent,{mode,key});remember();s.ps={...ps,intent:s.intent,mode};s.idx=0;s.plan=null;s.parent=null;
 for(const id of Object.keys(s.edits))if(id.startsWith('p'))delete s.edits[id];ghost=true;stage(1)
 });
}
async function createDraft(){
 if(s.drafts.length>=80)return toast('Save this session before starting a new series. A session can contain up to 80 drafts.');
 if(!s.plan.paths.length)return toast('Draw a line to guide this draft.');
 if(onGPU()){
   if(!s.plan.prompt.trim())return toast('Describe your composition in the image prompt.');
   if(!Number.isInteger(s.settings.seed)||s.settings.seed<0||s.settings.seed>2147483647)return toast('Choose a whole seed number from 0 to 2147483647.');
   if(!await flyout('Render this composition','Send the chosen reference, edited lines, prompt, revision and settings to ComfyUI on Modal. The first draft may take a minute while the model starts.','ComfyUI'))return;
 }
 if(mode==='gemini'&&!await flyout('Render a new image','Send the original, current reference, edited line drawing, prompt and revision directly to Google. This is one paid '+imageModel+' image request on your API project.'))return;
 const params=structuredClone(s.settings),plan=structuredClone(s.plan),parent=s.parent;
 const previous=params.usePrevious?s.drafts.find(d=>d.id===parent)?.image:undefined;
 await run(onGPU()?'Rendering with ComfyUI':'Rendering the edited composition',async()=>{
 const draft=await render(s.st,plan,{...params,previous},{mode,key});
 const id=crypto.randomUUID();
 const ancestor=s.drafts.find(d=>d.id===parent),basePlan=ancestor?ancestor.basePlan:structuredClone(s.ps.plans[s.idx]);
 const map=analyze(await bitmap(draft.image));
 s.drafts.push({...draft,id,parent,plan,basePlan,params,mode,map,retain:'',proposalSource:s.drafts.find(d=>d.id===parent)?.proposalSource||sourceLabel(s.ps),intent:ancestor?.intent??s.ps.intent,reading:'?',next:'',reason:'',choice:'',created:new Date().toISOString()});
 s.current=s.drafts.length-1;compare=origin(s,selected());stage(3);
 if(onGPU()){access=await availability();if(!access.cloud){mode='browser';paintPage();toast('The shared rendering allowance is now used. Your cloud draft is saved in this tab. You can continue with browser rendering.')}}
 })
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
 if(q.ps)next.ps={...checkPlans(q.ps),model:String(q.ps.model).slice(0,50),intent:String(q.ps.intent||''),mode:String(q.ps.mode)};
 function validatePlan(p){
 if(!p||!['V','H'].includes(p.direction)||typeof p.prompt!=='string'||typeof p.title!=='string'||!Array.isArray(p.paths)||!p.paths.length||p.paths.length>36||p.paths.some(a=>!Array.isArray(a)||a.length<2||a.length>125||a.some(pt=>!Array.isArray(pt)||pt.length!==2||pt.some(r=>!Number.isFinite(r)||r<0||r>1))))bad();
 return {direction:p.direction,prompt:p.prompt.slice(0,540),title:p.title.slice(0,100),note:String(p.note||'').slice(0,400),paths:p.paths,form:p.form==='arcade'?'arcade':''}
 }
 function validateSettings(p){if(!p||!['variation','reference','structure','seed'].every(k=>Number.isFinite(p[k])))bad();return {variation:clamp(p.variation),reference:clamp(p.reference,0,1.3),structure:clamp(p.structure,0,1.4),lora:Number.isFinite(p.lora)?clamp(p.lora,0,1.85):0,seed:Math.round(clamp(p.seed,0,2147483647)),usePrevious:!!p.usePrevious,focus:String(p.focus),feedback:String(p.feedback||'').slice(0,240)}}
 if(q.drafts.length>80)bad();
 for(const d of q.drafts){
 if(typeof d.id!=='string'||!/^[0-9a-f-]{36}$/.test(d.id)||d.parent&&!next.drafts.some(t=>t.id===d.parent)||next.drafts.some(t=>t.id===d.id))bad();
 const dm=await check(d.image);await check(d.guide);
 next.drafts.push({id:d.id,map:analyze(dm),basePlan:d.basePlan?validatePlan(d.basePlan):undefined,retain:String(d.retain||'').slice(0,240),record:d.record?.outputSha&&/^[a-f0-9]{64}$/.test(d.record.outputSha)?Object.fromEntries(Object.entries(d.record).filter(([name,value])=>['id','width','height','seconds','steps','checkpoint','controlNet','ipAdapter','adapter','seed','structure','reference','lora','outputSha'].includes(name)&&(typeof value==='string'&&value.length<=120||Number.isFinite(value)||value===null))):undefined,parent:d.parent||null,choice:['Keep','Revise','Set aside'].includes(d.choice)?d.choice:'',reading:['V','H'].includes(d.reading)?d.reading:'?',created:String(d.created),reason:String(d.reason||'').slice(0,600),next:String(d.next||'').slice(0,240),model:String(d.model),mode:String(d.mode),proposalSource:String(d.proposalSource||sourceLabel(next.ps)).slice(0,95),intent:String(d.intent||''),image:d.image,guide:d.guide,plan:validatePlan(d.plan),params:validateSettings(d.params),metrics:read(dm)});
 }
 for(const [i,d] of q.drafts.entries()){
  const c=d.comparison;
  if(c&&Number.isInteger(c.cell)&&places[c.cell]&&Number.isInteger(c.band)&&bands[c.band]&&['source','flat',...next.drafts.map(e=>e.id)].includes(c.base)&&c.base!==d.id){
   next.drafts[i].comparison={base:c.base,cell:c.cell,band:c.band}
  }
 }
 next.current=next.drafts.length?clamp(Math.floor(+q.current||0),0,next.drafts.length-1):-1;
 if(q.plan&&next.ps){next.plan=validatePlan(q.plan);next.settings=validateSettings(q.settings);next.parent=next.drafts.find(d=>d.id===q.parent)?.id||null;next.idx=clamp(Math.floor(+q.idx||0),0,3)}
 next.stage=[0,1,2,3].includes(q.stage)&&[true,!!next.ps,!!next.plan,!!next.drafts.length][q.stage]?q.stage:0;
 await studyMaps(next.st);
 next.edits={};next.lotus=q.lotus===true;next.idx=clamp(Math.floor(+q.idx||0),0,3);
 if(q.edits&&next.ps)for(const [k,e] of Object.entries(q.edits)){if(/^p[0-3]$/.test(k)||next.drafts.some(d=>'r'+d.id===k))next.edits[k]={plan:validatePlan(e.plan),settings:validateSettings(e.settings)}}
 if(!next.ps&&(next.drafts.length||next.plan))bad();
 s=next;isEntry=false;ready=!!next.ps||q.started!==false||!(mode==='gemini'||mode==='studio'&&access.study);clearView();if(selected())compare=origin(s,selected());if(!onGPU()){s.settings.reference=clamp(s.settings.reference);s.settings.structure=clamp(s.settings.structure)}showPage();
}
function saveSession(){
 remember();
 const session={...s,started:ready};
 download('painting-session.json',{format:'authorship-session-1',session});
}
function logRecord(){
 const drafts=s.drafts.map(({image,guide,metrics,...v},i)=>({number:i+1,...v,renderingReference:nameFor(s,origin(s,v)),region:gridInfo(v.map)}));
 download('decision-record.json',{format:'authorship-decisions-1',painting:s.name,translation:s.st.model,proposals:sourceLabel(s.ps),reading:s.ps?.reading,contrast:{method,bands,places,original:s.st.originalMap,flat:s.st.flatMap},drafts})
}
function printArchive(){
 const nodes=all('.archive details:not([open])');nodes.forEach(n=>n.open=true);
 const before=document.title;document.title='Creative process archive — '+s.name;
 window.addEventListener('afterprint',()=>{nodes.forEach(n=>n.open=false);document.title=before},{once:true});window.print()
}
$('backup').onclick=saveSession;
const actions={
 'example-plans':async()=>{
  if(!isEntry||!s.lotus)return;
  await run('Opening the guided example',async()=>{
   const {default:sample}=await import('./lotus-plans.mjs?v=21');
   s.ps={...checkPlans(sample),model:sample.model,intent:'',mode:'saved'};s.idx=0;s.plan=null;s.parent=null;ghost=true;isEntry=false;ready=true;stage(1)
  });
 },
 'current':()=>{isEntry=false;stage(0)},
 'select-method':()=>{ready=false;paintPage()},
 'browser-study':()=>{ready=true;paintPage()},
 'ai-study':async()=>{
 if(s.ps&&!await replaceStudy(true))return;
 if(mode==='studio'&&!await flyout('Create a flat color study','Send the original painting and Sophia’s flat color instructions to Google Gemini. The resulting study will replace the browser preview.'))return;
 if(mode==='gemini'&&!await flyout('Create a flat color study','Send the original painting and Sophia’s instructions to Google. This is one paid '+imageModel+' image request on your project.'))return;
 await run('Preparing the flat color study',async()=>{const st=await studyMaps(await study(s.st.source,{mode,key})),intent=s.intent;s=blank(s.name,st);s.intent=intent;clearView();ready=true;stage(0)})
 },
 upload:()=>$('file').click(),restore:()=>$('restore').click(),directions:()=>nextPlans(),fresh:()=>nextPlans(true),render:createDraft,
 'download-study':()=>saveImage('flat-study',s.st.flat),
 choose:()=>edit(),alternatives:()=>stage(1),
 points:()=>{pen=false;paintPage()},pen:()=>{pen=true;paintPage()},ghost:()=>{ghost=!ghost;paintPage()},
 undo:()=>{if(undo.length){s.plan.paths=undo.pop();drawGuide()}else toast('There are no line edits to undo.')},
 reset:()=>{undo.push(structuredClone(s.plan.paths));s.plan.paths=structuredClone((s.drafts.find(d=>d.id===s.parent)?.plan||s.ps.plans[s.idx]).paths);drawGuide()},
 download:()=>saveImage('draft-'+(s.current+1),selected().image),
 save:saveSession,log:logRecord,archive:openArchive,print:printArchive,
 csv:()=>download((layer==='case'?'withered-lotus':'session')+'-contrast.csv',csvData(s,layer==='case'),'text/csv;charset=utf-8'),
 analysis:()=>{returnLayer=layer;layer='analysis';if(s.stage===3){const d=selected();filters=d.comparison?{...d.comparison}:{...filters,base:returnLayer||compare==='guide'?origin(s,d):compare}}showPage()},
 attach:()=>{if(selected()&&filters.base!==selected().id){selected().comparison={...filters};refresh();document.querySelector('[data-do="detach"]')?.focus({preventScroll:true})}},
 detach:()=>{delete selected().comparison;refresh();document.querySelector('[data-do="attach"]')?.focus({preventScroll:true})},
 case:()=>{caseReturn=layer;layer='case';showPage()},
 back:()=>{layer=layer==='case'?caseReturn:returnLayer;showPage()},
 revise:()=>{const d=selected();if(!d.choice)d.choice='Revise';edit(d)}
};
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 const a=b.dataset;
 if('dismiss' in a){b.closest('dialog').close();return}
 if('zoom' in a){$('zoomArt').src=b.querySelector('img').src;$('zoom').showModal();return}
 if(!s)return;
 if(a.stage!==undefined)stage(+a.stage);
 if(a.choice!==undefined){if(s.idx!==+a.choice){remember();s.idx=+a.choice;s.plan=null;s.parent=null}refresh()}
 if(a.do&&Object.hasOwn(actions,a.do))await actions[a.do]();
 if(a.version!==undefined){s.current=+a.version;compare=origin(s,selected());stage(3)}
 if(a.read){selected().reading=a.read;refresh();document.querySelector('[data-read="'+a.read+'"]')?.focus({preventScroll:true})}
 if(a.verdict){selected().choice=a.verdict;refresh();document.querySelector('[data-verdict="'+a.verdict+'"]')?.focus({preventScroll:true})}
 if(a.cell!==undefined){(layer==='case'?exampleFilters:filters).cell=+a.cell;const buttons=all('[data-cell]'),i=buttons.indexOf(b);refresh();all('[data-cell]')[i]?.focus({preventScroll:true})}
});
document.addEventListener('toggle',e=>{if(e.target.id==='advanced')drawer=e.target.open},true);
document.addEventListener('input',e=>{
 if(!s)return;
 const el=e.target,v=el.value;
 if(el.id==='prompt')s.plan.prompt=v;
 if(el.id==='seed')s.settings.seed=Number.isFinite(el.valueAsNumber)?el.valueAsNumber:-1;
 if(el.id==='intent'){s.intent=v;const button=document.querySelector('[data-do="directions"]');if(button)button.textContent=directionButton();const fresh=document.querySelector('[data-do="fresh"]');if(fresh)fresh.hidden=v!==s.ps.intent}
 if(el.id==='reason')selected().reason=v;
 if(el.id==='retain')selected().retain=v;
 if(el.id==='next'){const d=selected();if(s.parent===d.id&&s.settings.feedback===d.next)s.settings.feedback=v;d.next=v}
 if(el.id==='feedback')s.settings.feedback=v;
 if(el.dataset.param){s.settings[el.dataset.param]=+v;$(el.dataset.param+'-v').value=(+v).toFixed(2)}
});
document.addEventListener('change',async e=>{
 const el=e.target;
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
 if(el.id==='compare'){compare=el.value;refresh('compare')}
 if(el.id==='focus')s.settings.focus=el.value;
 if(el.id==='usePrevious'){s.settings.usePrevious=el.value==='prior';refresh('usePrevious')}
 if(['cell','band','baseline'].includes(el.id)){const t=layer==='case'?exampleFilters:filters;if(el.id==='baseline')t.base=el.value;else t[el.id]=+el.value;refresh(el.id)}
});
$('connect').onclick=()=>{
 if(busy)return;
 $('access').textContent=key?'Your own key is connected to this tab.':access.cloud?'Choose how to study and render your painting. You can change methods between drafts.':'The shared renderer is currently unavailable. You can still work in this browser.';
 $('studioMethod').hidden=!(access.cloud&&access.gemini);
 $('guidedMethod').hidden=!access.cloud;
 $('own').open=!!key||mode==='hybrid'||mode==='gemini';
 $('disconnect').hidden=!key;$('authArea').hidden=!!key;
 document.querySelector('input[value="'+mode+'"]').checked=true;$('settings').showModal();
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
 if(!s.ps&&s.st.model!==imageModel)ready=!(mode==='gemini'||mode==='studio'&&access.study);
 if(!onGPU()&&s?.settings){s.settings.reference=clamp(s.settings.reference);s.settings.structure=clamp(s.settings.structure)}
 $('settings').close();paintPage()
};
$('zoom').onclick=e=>{if(e.target.id==='zoom')$('zoom').close()};
access=await availability();
mode=access.cloud?(access.gemini?'studio':'guided'):'browser';
await loadArt(...examples[0],true);

