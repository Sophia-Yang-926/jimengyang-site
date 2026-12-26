import {recordDetails} from './regional-record.mjs?v=research9';
import {proposalAt} from './lotus-replay.mjs';
import {renderPaths} from './path-editor.mjs?v=research3';
import {readingArchive} from './first-reading.mjs';
import {reviewSummary,ruleText} from './decisions.mjs';
import {studies,active,studyName,trail,journal,researchNotes} from './process.mjs';
import {places,bands,strongest,percent,method} from './contrast.mjs?v=23';
import {studies as publishedStudies} from './case.mjs';
import {monochrome,lineD} from './geometry.mjs';
export const esc=v=>String(v??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]));
const op=(a,b)=>a===b?' selected':'';
const button=(action,caption,style='')=>'<button type="button" class="'+style+'" data-do="'+action+'">'+caption+'</button>';
export const idFor=i=>'Draft '+String(i+1).padStart(2,'0');
export const direction=v=>v==='V'?'Vertical':v==='H'?'Horizontal':'Undetermined';
export const origin=(s,d)=>d.params.refId||(d.params.usePrevious&&s.drafts.some(q=>q.id===d.parent)?d.parent:(d.studyId||'flat'));
export const nameFor=(s,id)=>id==='source'?'Original painting':id?.startsWith('flat')?studyName(id):id==='guide'?'Line drawing':idFor(s.drafts.findIndex(d=>d.id===id));
// Keep the original session values so older saved studies can be reopened.
export const decision=v=>({'Keep':'Accepted','Revise':'Revision requested','Set aside':'Rejected'})[v]||'Pending review';
export function figures(s,sample=false){
 if(sample)return publishedStudies.map(({src,...map},i)=>({
   id:'study'+i,map,src,rotate:true,
   label:['Original painting','Rejected draft','Accepted draft','Accepted draft'][i],
   note:['','','Vertical exploration','Horizontal exploration'][i],
   reference:['Original painting','Rejected draft','Vertical draft','Horizontal draft'][i],
 }));
 return [{id:'source',src:s.st.source,map:s.st.originalMap,label:'Original painting',note:''},
   ...studies(s).map(x=>({id:x.id,src:x.flat,map:x.flatMap,label:studyName(x.id),note:x.id===active(s)?'Current study':''})),
   ...s.drafts.map((d,i)=>({id:d.id,src:d.image,map:d.map,label:idFor(i),note:decision(d.choice)+(d.reading==='?'?'':' ('+direction(d.reading).toLowerCase()+')')}))];
}
export function change(a,b,i){
 if(strongest(a)<0||strongest(b)<0)return '—';
 const diff=Number(a[i].toFixed(2))-Number(b[i].toFixed(2));
 return (diff>0?'+':'')+diff.toFixed(2)+' pp';
}
function field(label,id,list,v){
 return `<label>${label}<select id="${id}">${list.map(([k,t])=>`<option value="${esc(k)}"${op(k,v)}>${esc(t)}</option>`).join('')}</select></label>`;
}
function plate(item,opt,base){
 const {label,map,src,note,id,rotate}=item,{cell:i,band:k}=opt;
 const scores=map.rows[k],w=map.width,h=map.height;
 const tiles=places.map((place,j)=>`<button type="button" data-cell="${j}" aria-label="${esc(item.reference||label)}, ${place}, ${percent(scores,j)}" title="${place} ${percent(scores,j)}" aria-pressed="${i===j}"></button>`).join('');
 const rotation=rotate?`style="top:50%;left:50%;width:${100*h/w}%;height:${100*w/h}%;transform:translate(-50%,-50%) rotate(90deg)"`:'';
 const delta=id===base.id?'Baseline':change(scores,base.map.rows[k],i).replace(/^-/,'−');
 return `<figure class="quant">
    <div class="mat"><div class="mapBox" style="--ar:${w/h}">
       <img src="${src}" alt="${esc(item.reference||label)}" ${rotation}>
       <div class="tiles">${tiles}</div>
    </div></div>
    <figcaption>
      <span>${esc(label)}</span><span class="delta">${delta}</span>
      <strong>${percent(scores,i)}</strong>
    </figcaption>
    ${note?`<p class="hint">${esc(note)}</p>`:''}
 </figure>`;
}
export function evidence(s,d){
 const link=d.comparison;
 const other=link&&figures(s).find(o=>o.id===link.base);
 if(!other||other.id===d.id)return '';
 const row=d.map.rows[link.band],ref=other.map.rows[link.band],cell=link.cell;
 return `<div class="entryStats"><b>${places[cell]}, ${bands[link.band].toLowerCase()}</b>
   <span>${nameFor(s,d.id)} ${percent(row,cell)}</span><span>${esc(other.label)} ${percent(ref,cell)}</span>
   <span>Difference ${change(row,ref,cell)}</span></div>`;
}
export function compareView(s,opt,sample,back,canRecord){
 const list=figures(s,sample),base=list.find(o=>o.id===opt.base)||list[0];
 const d=s.drafts[s.current],attached=d?.comparison;
 const matches=attached&&['cell','band','base'].every(k=>attached[k]===opt[k]);
 const attach=sample||!canRecord||!d?'':d.id===base.id?'<p class="hint">Choose a different baseline to record a comparison for '+idFor(s.current)+'.</p>':
 '<div class="attach">'+evidence(s,{...d,comparison:opt})+button(matches?'detach':'attach',matches?'Remove recorded comparison':(attached?'Replace comparison for ':'Record comparison for ')+idFor(s.current))+'</div>';
 const fields=field('Grid region','cell',places.map((v,i)=>[i,v]),opt.cell)+field('Analysis scale','band',bands.map((v,i)=>[i,v]),opt.band)+field('Comparison baseline','baseline',list.map(a=>[a.id,a.reference||a.label]),base.id);
 const cellClass=j=>j===opt.cell?' class="highlight"':'';
 const table=`<div class="tableWrap" role="region" aria-label="Contrast by region" tabindex="0">
    <table><caption>Contrast by region (${bands[opt.band].toLowerCase()})</caption>
    <thead><tr><th scope="col">Image</th>${places.map((v,i)=>`<th scope="col"${cellClass(i)}>${v}</th>`).join('')}</tr></thead>
    <tbody>${list.map(item=>`<tr><th scope="row">${esc(item.reference||item.label)}</th>${places.map((_,j)=>`<td${cellClass(j)}>${percent(item.map.rows[opt.band],j)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
 return `<section class="spread analysis">
   <div class="sheet">
     <div class="artTitle"><h1 class="painting">${sample?'Withered Lotus':esc(s.name)}</h1>${button('back',back)}</div>
     <div class="panels ${sample?'published':''}">${list.map(f=>plate(f,opt,base)).join('')}</div>
   </div>
   <aside>
     <h2>Regional contrast</h2>
     <p class="lead">Each percentage represents the selected cell’s share of total lightness and color contrast${opt.band?', measured at the selected scale':', averaged across three spatial scales'}.</p>
     <div class="fields">${fields}</div>
     ${attach}
     <p class="fine">Differences from the baseline are given in percentage points (pp).</p>
     <button type="button" id="show-method" aria-controls="measurements" aria-expanded="false">Calculation method and grid values</button>
     ${button('csv','Export measurements')}
     ${sample?'':button('case','View published comparison')}
   </aside>
   <div class="method" id="measurements" hidden>
     ${table}
     <div class="calculation">
        <p>Select any cell in an image to compare the same region across all versions.</p>
        ${sample?'<p>In the rejected draft, a dark ring dominated the center. In both accepted drafts, the center accounted for a smaller share of the contrast. The stems connected the leaves in one draft and the gaps suggested open water in the other.</p>':''}
        <p>At each scale, the contrast in a region is divided by the total for the image. A dash indicates that no contrast was detected.</p>
        <p class="hint">${method}</p>
     </div>
   </div>
 </section>`;
}
export function csvData(s,sample){
 const rows=[['Image','Decision','Artist classification','Scale','Area','Share (%)','Width (px)','Height (px)','Method']];
 figures(s,sample).forEach(({map,label,reference},k)=>map.rows.forEach((scores,r)=>places.forEach((p,i)=>{
  const d=!sample&&s.drafts[k-1-studies(s).length];
  rows.push([reference||label,sample?['','Rejected','Accepted','Accepted'][k]:d?decision(d.choice):'',sample?['','','Vertical','Horizontal'][k]:d?direction(d.reading):'',bands[r],p,strongest(scores)<0?'N/A':scores[i].toFixed(4),map.width,map.height,method]);
 })));
 return rows.map(row=>row.map(v=>'"'+String(v).replace(/^[\s=+\-@]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n');
}
function thumbnail(src,title,alt=title){
 return '<figure><button class="printArt" data-zoom title="Enlarge image"><img src="'+src+'" alt="'+esc(alt)+'"></button><figcaption>'+esc(title)+'</figcaption></figure>';
}
export function fieldsFor(d){
 const p=d.params;
 if(d.mode==='color')return [['Method',d.localEdit?.kind==='tone'?'CIELAB adjustment':d.localEdit?.kind==='restore'?'Restored region':'Regional color edit']];
 return d.record||['guided','studio'].includes(d.mode)?[['Seed',p.seed],['IP-Adapter',p.reference],['ControlNet',d.record?.controlNetActive===false?'Off':p.structure],...(d.record?.edgeSource&&d.record.edgeSource!=='none'?[['Edge source',d.record.edgeSource==='reference'?'Rendering reference':'Drawing']]:[]),['LoRA',p.lora||'Off'],['Checkpoint updates',d.record?.adapterStep||p.adapterStep||120],...(d.record?.steps?[['Sampling steps',d.record.steps]]:[]),...(d.record?.cfg?[['CFG',d.record.cfg]]:[])]:[['Reference',p.reference],['Line guidance',p.structure],['Variation',p.variation],['Emphasis',({balance:'As drawn',space:'Open space',line:'Stronger line',lighter:'Lighter values',darker:'Darker values',mono:'Grayscale'})[p.focus]||p.focus]];
}
export function metadata(d){
 return '<div class="record">'+fieldsFor(d).map(([k,v])=>'<span><b>'+k+'</b> '+esc(v)+'</span>').join('')+'</div>';
}
const note=(label,v)=>v?'<div class="note"><b>'+label+'</b><p>'+esc(v)+'</p></div>':'';
function outline(plan,w,h) {
 if(!plan.styles)return monochrome(plan.paths,w,h);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'">'+renderPaths(plan,w,h)+'</svg>';
}
function guideSignature(plan){
 const attributes=(plan.styles||[]).map(v=>[v.closed,v.fill,v.stroke,v.width,v.smooth]);
 return JSON.stringify([plan.paths,attributes,plan.ground]);
}
// A draft may continue the same series as several earlier alternatives.
// Identify the drawing that was actually revised, independently of the
// series parent. Do not attribute a new image to that comparison.
function matchingGuide(s,d,i){
 const before=d.plan.guideRevision?.before;
 if(!before)return '';
 const shape=guideSignature(before);
 const same=s.drafts.slice(0,i).filter(q=>q.plan&&guideSignature(q.plan)===shape);
 if(!same.length)return '';
 const names=new Intl.ListFormat('en').format(same.map(q=>nameFor(s,q.id)));
 const line='The drawing before this revision matches '+names+'.';
 if(same.length!==1)return line;
 const prev=same[0];
 const locked=origin(s,d)===origin(s,prev)&&prev.plan.prompt===d.plan.prompt&&
   ['seed','structure','reference','variation','focus','lora','feedback','edgeSource','adapterStep'].every(k=>d.params[k]===prev.params[k]);
 return line+(locked?' The prompt, reference, seed and guidance settings are unchanged.':'');
}
function sheet(s,d,i){
 const ref=origin(s,d),parent=s.drafts.find(x=>x.id===d.parent),base=d.basePlan;
 const refPic=figures(s).find(q=>q.id===ref)?.src||s.st.flat;
 const date=Date.parse(d.created);
 const proposed=base?`<figure><div class="printArt">${outline(base,s.st.width,s.st.height)}</div><figcaption>Proposed guide</figcaption></figure>`:'';
 // A regional color edit or a comparison can reuse a previously
 // approved guide. Record that link, without attributing a new approval.
 const reused=parent&&d.plan.guideRevision?.approved&&
   d.plan.guideRevision.approved===parent.plan?.guideRevision?.approved&&d.guide===parent.guide;
 const revision=reused?null:d.plan.guideRevision;
 const guideLabel=reused?'Drawing reused from '+nameFor(s,parent.id):base?guideSignature(base)===guideSignature(d.plan)?'Unchanged guide':'Edited guide':'Guide used';
 const controls=parent?fieldsFor(d).flatMap(([label,v])=>{const last=fieldsFor(parent).find(([k])=>k===label);return last&&v!==last[1]?[label+' changed from '+last[1]+' to '+v]:[]}).join('. '):'';
 const outcome=d.choice==='Revise'?'Revision requested':d.choice?decision(d.choice)+' by the artist':'Pending review';
 return `<article class="entry">
   <div class="platesRecord">${thumbnail(d.guide,'Line drawing',guideLabel)}${thumbnail(d.image,idFor(i))}</div>
   <div class="finding">
    <div class="assessment">
     <h2>${outcome}</h2>
     <p class="hint">Proposal for ${direction(base?.direction||d.plan.direction).toLowerCase()} exploration</p>
     ${d.reason?`<p class="reason">${esc(d.reason)}</p>`:''}
     ${d.reading!=='?'&&d.reading!==(base?.direction||d.plan.direction)?note('Artist’s classification',direction(d.reading)):''}
     ${note('Independent Gemini comparison',d.visualReading)}${note('Elements to retain',d.retain)}${note('Revision instructions',d.next)}
     ${d.feedbackSource&&d.feedbackSource!==d.parent?note('Revision inputs',nameFor(s,d.feedbackSource)+' informed the revision. The selection and exterior pixels came from '+nameFor(s,d.parent)+'.'):''}
     ${d.revisionContext?note('Revision requested on '+nameFor(s,d.revisionContext.sourceId),d.revisionContext.instruction):''}
     ${evidence(s,d)}${researchNotes(d)}${recordDetails(d)}
    </div>
     <details class="technical">
       <summary>${d.mode==='color'?'Source draft and editing method':'Rendering settings'}</summary>
       <h3>${esc(d.plan.title)}</h3>
       <p class="hint">${idFor(i)}${parent?' ('+(revision?'series continued from ':'revision of ')+nameFor(s,parent.id)+')':''} ${Number.isFinite(date)?new Date(date).toISOString().slice(0,16).replace('T',' ')+' UTC':''}</p>
       <div class="platesRecord">${thumbnail(refPic,ref==='flat'?'Flat color reference':nameFor(s,ref)+(d.mode==='color'?' before revision':' reference'))}${proposed}</div>
       ${note('Initial classification',d.history?.filter(x=>x.field==='reading').length>1?direction(d.history.find(x=>x.field==='reading').value):'')}
       ${(d.advice||[]).map(a=>note('Gemini color suggestion',a.change+' '+a.risk)).join('')}
       ${d.adviceUsed?note('Suggestion before regional editing',d.adviceUsed.change):''}
       ${note('Reason recorded on the source draft',d.revisionContext?.reason)}${note('Elements to retain from the source draft',d.revisionContext?.preserve)}
       ${note('Instruction linked to this draft',d.rule&&ruleText(d.rule))}
       ${note('Earlier instruction used in this proposal',d.plan.rule&&ruleText(d.plan.rule))}
       ${note('Draft fingerprint (SHA-256)',d.sha)}
       ${note('Line drawing',guideLabel)}${note('Drawing before revision',revision&&matchingGuide(s,d,i))}${note('Drawing instruction',revision?.note)}${note('Approved drawing changes',revision?.changes?.join(' '))}${note('Detailed guide',d.plan.detailSource)}${note('Instruction for detailed guide',d.plan.detailPrompt)}${note('Target condition',d.params.targetMode==='text'?'Text only':d.params.targetMode==='anchored'?'Text and swatches':'')}${d.reading==='?'||d.reading===(base?.direction||d.plan.direction)?note('Artist’s classification',direction(d.reading)):''}
       ${note('Priorities at proposal stage',d.intent)}${note('Proposal source',d.proposalSource)}${note('Proposal',base?.note||d.plan.note)}
       ${base&&base.prompt!==d.plan.prompt?note('Initial prompt',base.prompt):''}
       ${note(['color','browser','hybrid'].includes(d.mode)?'Composition brief (documentation only)':'Prompt used for rendering',d.plan.prompt)}
       ${note(['browser','hybrid'].includes(d.mode)?'Revision instructions recorded':'Revision instructions submitted',d.params.feedback)}${note(d.mode==='color'?'Local operation':'Renderer',d.model)}
       ${metadata(d)}${note('Changes to shared settings',d.mode==='color'?'':controls)}
       <button data-version="${i}">Review ${idFor(i)}</button>
     </details>
   </div>
 </article>`;
}
function proposalIndex(s){
 if(!s.ps?.plans?.length)return '';
 const ink=['#2e3d38','#624044','#4c4036','#3d3741'];
 const cards=s.ps.plans.map((_,k)=>{
  const plan=proposalAt(s.ps,k);
  const used=s.drafts.flatMap((d,i)=>d.basePlan?.title===plan.title&&JSON.stringify(d.basePlan.paths)===JSON.stringify(plan.paths)?[idFor(i)]:[]);
  const mark=used.length?'<b>'+used.join(', ')+'</b>':'';
  const ratio=s.st.width/s.st.height;
  const guide=plan.styles?outline(plan,s.st.width,s.st.height):'<svg role="img" aria-label="Guide for '+esc(plan.title)+'" viewBox="0 0 '+ratio*90+' 90" fill="none" stroke-linecap="round" stroke-linejoin="round">'+plan.paths.map((path,i)=>'<path d="'+lineD(path,ratio*90,90)+'" stroke="'+ink[i%4]+'"/>').join('')+'</svg>';
  return '<figure class="'+(used.length?'applied':'')+'"><div>'+guide+'</div><figcaption><small>'+direction(plan.direction)+'</small>'+esc(plan.title)+mark+'</figcaption></figure>';
 }).join('');
 return '<div class="proposalIndex"><p class="hint">'+esc(s.ps.mode==='saved'?'Adapted from an earlier Gemini session.':'Prepared using '+s.ps.model+'.')+'</p>'+note('Reading',s.ps.reading)+note('Priorities',s.ps.intent)+'<div>'+cards+'</div></div>';
}
export function archive(s){
 const completed=s.drafts.filter(d=>d.choice).length, count=s.drafts.length;
 const total=completed===count?(count===1?'One draft':count===2?'Two drafts':count+' drafts'):completed+' of '+count+' '+(count===1?'draft':'drafts');
 return `<section class="archive">
   <div class="artTitle"><h1>Creative process archive</h1>${button('print','Print or save as PDF')}</div>
   ${trail(s)}${reviewSummary(s)}${readingArchive(s)}
   <div class="register">
     <div class="foundations">
       <h2 class="painting">${esc(s.name)}</h2>
       <p>${total} reviewed</p>
       <div class="platesRecord">${thumbnail(s.st.source,'Original painting',s.name)}${studies(s).map(x=>thumbnail(x.flat,studyName(x.id),x.model)).join('')}</div>
       ${studies(s).filter(x=>x.description).map(x=>note(studyName(x.id),x.description)).join('')}
     </div>
     <div class="entries">${s.drafts.map((d,i)=>sheet(s,d,i)).join('')}</div>
     <div class="branch" aria-hidden="true">
       <svg fill="none" viewBox="0 0 212 239"><path d="M44 0V85Q59 85 70 92 M148 157Q167 159 185 170C174 183 151 193 129 196Q142 202 145 205H212"/></svg>
       <img src="../assets/botanicals/branch-painted.webp" alt="">
     </div>
   </div>
   ${s.entries?.length||studies(s).some(x=>x.description)?`<details class="studyLog"><summary>Color studies and session observations</summary>${studies(s).filter(x=>x.description).map(x=>note(studyName(x.id),x.description)).join('')}${journal(s)}</details>`:''}
   <p class="fine archive-resume">Use Save session to reopen the images, masks and decisions in the workbench. The decision record and measurements below are for analysis.</p>
   <div class="exports">${button('back','Return to review')}${button('log','Decision record (JSON)')}${button('csv','Measurements (CSV)')}</div>
   <div class="appendix">
     <details><summary>Composition proposals</summary>
       ${note('Painting',s.name)}${note('Flat color method',s.st.model)}
       ${(s.rounds||[]).map(r=>proposalIndex({...s,ps:r.ps})).join('')}${proposalIndex(s)}
       ${s.drafts.some(x=>x.comparison)?'<p class="hint">Recorded percentages indicate a region’s share of lightness and color contrast. Differences are in percentage points (pp).</p>':''}
     </details>
     ${button('analysis','Compare contrast')}
   </div>
 </section>`;
}
