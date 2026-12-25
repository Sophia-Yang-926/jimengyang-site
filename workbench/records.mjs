import {places,bands,strongest,percent,method} from './contrast.mjs?v=23';
import {studies} from './case.mjs';
import {monochrome,lineD} from './geometry.mjs';
export const esc=v=>String(v??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]));
const op=(a,b)=>a===b?' selected':'';
const button=(action,caption,style='')=>'<button type="button" class="'+style+'" data-do="'+action+'">'+caption+'</button>';
export const idFor=i=>'Draft '+String(i+1).padStart(2,'0');
export const direction=v=>v==='V'?'Vertical':v==='H'?'Horizontal':'Undecided';
export const origin=(s,d)=>d.params.usePrevious&&s.drafts.some(q=>q.id===d.parent)?d.parent:'flat';
export const nameFor=(s,id)=>id==='source'?'Original painting':id==='flat'?'Flat study':id==='guide'?'Line drawing':idFor(s.drafts.findIndex(d=>d.id===id));
export function figures(s,sample=false){
 if(sample)return studies.map(({src,...map},i)=>({id:'study'+i,map,src,rotate:true,label:['Original painting','Set aside','Kept as vertical','Kept as horizontal'][i],note:['Withered Lotus','The central loop dominated the composition.','The stems still connect the groups of leaves.','Intervals between leaves now describe open water.'][i]}));
 return [{id:'source',src:s.st.source,map:s.st.originalMap,label:'Original painting',note:s.name},
  {id:'flat',src:s.st.flat,map:s.st.flatMap,label:'Flat study',note:s.st.model},
  ...s.drafts.map((d,i)=>({id:d.id,src:d.image,map:d.map,label:idFor(i),note:(d.choice||'Pending review')+(d.reading==='?'?'':' ('+direction(d.reading).toLowerCase()+')')}))];
}
export function change(a,b,i){
 if(strongest(a)<0||strongest(b)<0)return '—';
 const diff=Number(a[i].toFixed(2))-Number(b[i].toFixed(2));
 return (diff>0?'+':'')+diff.toFixed(2)+' pp';
}
function field(label,id,list,v){
 return '<label>'+label+'<select id="'+id+'">'+list.map(([k,t])=>'<option value="'+esc(k)+'"'+op(k,v)+'>'+esc(t)+'</option>').join('')+'</select></label>';
}
function plate(item,opt,base){
 const {label,map,src,note,id,rotate}=item,{cell:i,band:k}=opt;
 const scores=map.rows[k], hi=strongest(scores), w=map.width,h=map.height;
 const tiles=places.map((place,j)=>'<button type="button" data-cell="'+j+'" aria-label="'+esc(label)+', '+place+', '+percent(scores,j)+'" title="'+place+' '+percent(scores,j)+'" aria-pressed="'+(i===j)+'">'+(j===i?'<span>'+percent(scores,i)+'</span>':'')+'</button>').join('');
 return '<figure class="quant"><div class="mat"><div class="mapBox" style="--ar:'+w/h+'"><img src="'+src+'" alt="'+esc(label)+'" '+(rotate?'style="top:50%;left:50%;width:'+100*h/w+'%;height:'+100*w/h+'%;transform:translate(-50%,-50%) rotate(90deg)"':'')+'><div class="tiles">'+tiles+'</div></div></div>'+
 '<figcaption><strong>'+esc(label)+'</strong><span class="delta">'+(id===base.id?'Baseline':change(scores,base.map.rows[k],i))+'</span></figcaption><p class="hint">'+esc(note)+'</p><small>'+(hi<0?'No measurable contrast':'Highest share in the '+places[hi].toLowerCase()+' ('+percent(scores,hi)+')')+'</small></figure>';
}
export const explain='Each percentage represents the selected region’s share of total lightness and color contrast. A higher value indicates that more of the image’s contrast is concentrated in that region.';
export function evidence(s,d){
 const link=d.comparison;
 const other=link&&figures(s).find(o=>o.id===link.base);
 if(!other||other.id===d.id)return '';
 const row=d.map.rows[link.band],ref=other.map.rows[link.band],cell=link.cell;
 return '<div class="entryStats"><b>'+places[cell]+', '+bands[link.band].toLowerCase()+'</b><span>'+nameFor(s,d.id)+' '+percent(row,cell)+'</span><span>'+esc(other.label)+' '+percent(ref,cell)+'</span><span>Difference '+change(row,ref,cell)+'</span></div>';
}
export function compareView(s,opt,sample,back,canRecord){
 const list=figures(s,sample),base=list.find(o=>o.id===opt.base)||list[0];
 const d=s.drafts[s.current],attached=d?.comparison;
 const matches=attached&&['cell','band','base'].every(k=>attached[k]===opt[k]);
 const attach=sample||!canRecord||!d?'':d.id===base.id?'<p class="hint">Choose a different baseline to record a comparison for '+idFor(s.current)+'.</p>':
 '<div class="attach">'+evidence(s,{...d,comparison:opt})+button(matches?'detach':'attach',matches?'Remove recorded comparison':(attached?'Replace comparison for ':'Record comparison for ')+idFor(s.current))+'</div>';
 const fields=field('Grid region','cell',places.map((v,i)=>[i,v]),opt.cell)+field('Analysis scale','band',bands.map((v,i)=>[i,v]),opt.band)+field('Comparison baseline','baseline',list.map(a=>[a.id,a.label]),base.id);
 const intro=sample?'Sophia set aside a draft in which a dark loop dominated the center. In both drafts she kept, the center accounted for a smaller share of the contrast, even though the forms served different functions.':'Select a cell in any image to compare the same position across all versions. Change the baseline to compare a specific revision or a draft you set aside.';
 return '<div class="row return">'+button('back',back,'returnButton')+button('csv','Export measurements (CSV)')+'</div><section class="analysis">'+
 '<div class="eyebrow">'+(sample?'Published study by Sophia Yang':'Current study of <i>'+esc(s.name)+'</i>')+'</div><h2>'+(sample?'Contrast in <i>Withered Lotus</i>':'Contrast across versions')+'</h2><p>'+intro+'</p>'+
 '<div class="fields">'+fields+'</div><p class="hint key">Differences from the selected baseline are expressed in percentage points (pp).'+(sample?' Select a region in any image to update all four measurements.':'')+'</p>'+
 '<div class="panels '+(sample?'published':'')+'" style="--n:'+Math.min(4,list.length)+'">'+list.map(f=>plate(f,opt,base)).join('')+'</div>'+attach+
 '<div class="method"><h3>Reading the measurements</h3><p>'+explain+'</p><details><summary>Calculation method and grid values</summary><p>At each scale, the sum of contrast values in a region is divided by the total for the image and expressed as a percentage. The combined view averages the shares across scales. A dash indicates that no contrast was detected.</p><p class="hint">'+method+'</p>'+
 '<div class="tableWrap"><table><caption>Contrast by region ('+bands[opt.band].toLowerCase()+')</caption><thead><tr><th scope="col">Image</th>'+places.map((v,i)=>'<th scope="col" class="'+(i===opt.cell?'highlight':'')+'">'+v+'</th>').join('')+'</tr></thead><tbody>'+list.map(item=>'<tr><th scope="row">'+esc(item.label)+'</th>'+places.map((_,j)=>'<td class="'+(j===opt.cell?'highlight':'')+'">'+percent(item.map.rows[opt.band],j)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details></div>'+
 (!sample?'<div class="related">'+button('case','View the published comparison','text')+'</div>':'')+'</section>';
}
export function csvData(s,sample){
 const rows=[['Image','Decision','Artist classification','Scale','Area','Share (%)','Width (px)','Height (px)','Method']];
 figures(s,sample).forEach(({map,label},k)=>map.rows.forEach((scores,r)=>places.forEach((p,i)=>{
  const d=!sample&&s.drafts[k-2];
  rows.push([label,d?.choice||'',d?direction(d.reading):'',bands[r],p,strongest(scores)<0?'N/A':scores[i].toFixed(4),map.width,map.height,method]);
 })));
 return rows.map(row=>row.map(v=>'"'+String(v).replace(/^[\s=+\-@]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n');
}
function thumbnail(src,title,alt=title){
 return '<figure><button class="printArt" data-zoom title="Enlarge image"><img src="'+src+'" alt="'+esc(alt)+'"></button><figcaption>'+esc(title)+'</figcaption></figure>';
}
export function fieldsFor(d){
 const p=d.params;
 return d.record||['guided','studio'].includes(d.mode)?[['Seed',p.seed],['IP-Adapter',p.reference],['ControlNet',p.structure],['LoRA',p.lora||'Off']]:[['Reference',p.reference],['Line guidance',p.structure],['Variation',p.variation],['Emphasis',({balance:'As drawn',space:'Open space',line:'Stronger line',lighter:'Lighter values',darker:'Darker values',mono:'Grayscale'})[p.focus]||p.focus]];
}
export function metadata(d){
 return '<div class="record">'+fieldsFor(d).map(([k,v])=>'<span><b>'+k+'</b> '+esc(v)+'</span>').join('')+'</div>';
}
const note=(label,v)=>v?'<div class="note"><b>'+label+'</b><p>'+esc(v)+'</p></div>':'';
function sheet(s,d,i){
 const ref=origin(s,d),parent=s.drafts.find(x=>x.id===d.parent),refPic=ref==='flat'?s.st.flat:parent.image,base=d.basePlan;
 const date=Date.parse(d.created);
 const proposed=base?'<figure><div class="printArt">'+monochrome(base.paths,s.st.width,s.st.height)+'</div><figcaption>Proposed guide</figcaption></figure>':'';
 const guideLabel=base?JSON.stringify(base.paths)===JSON.stringify(d.plan.paths)?'Unchanged guide':'Edited guide':'Guide used';
 const controls=parent?fieldsFor(d).flatMap(([label,v])=>{const last=fieldsFor(parent).find(([k])=>k===label);return last&&v!==last[1]?[label+' changed from '+last[1]+' to '+v]:[]}).join('. '):'';
 return '<article class="entry sheet"><div class="row"><div class="eyebrow">'+idFor(i)+(parent?' (revision of '+nameFor(s,parent.id)+')':'')+'</div><small>'+(Number.isFinite(date)?new Date(date).toISOString().slice(0,16).replace('T',' ')+' UTC':'')+'</small></div><h3>'+esc(d.plan.title)+'</h3>'+
 '<div class="platesRecord" style="--cols:'+(base?4:3)+'">'+thumbnail(refPic,ref==='flat'?'Flat study reference':nameFor(s,ref)+' reference')+proposed+thumbnail(d.guide,guideLabel)+thumbnail(d.image,idFor(i)+' ('+(d.choice||'Pending review').toLowerCase()+')')+'</div>'+
 '<div class="findings"><div>'+note('Proposed direction',direction(d.plan.direction)+' exploration')+note('Artist’s classification',direction(d.reading))+note('Decision',d.choice||'Pending review')+'</div><div>'+
 note('Decision rationale',d.reason)+note('Elements to retain',d.retain)+note('Revision instructions',d.next)+(!d.reason&&!d.retain&&!d.next?'<p class="hint">No written evaluation recorded.</p>':'')+'</div></div>'+
 evidence(s,d)+
 '<details class="technical"><summary>Proposal, edits and rendering settings</summary>'+note('Priorities at proposal stage',d.intent)+note('Proposal source',d.proposalSource)+note('Proposal',base?.note||d.plan.note)+
 (base&&base.prompt!==d.plan.prompt?note('Initial prompt',base.prompt):'')+note(['browser','hybrid'].includes(d.mode)?'Composition brief (documentation only)':'Prompt used for rendering',d.plan.prompt)+note('Revision instructions submitted',d.params.feedback)+note('Renderer',d.model)+metadata(d)+note('Changes to shared settings',controls)+'</details><button class="text" data-version="'+i+'">Review '+idFor(i)+'</button></article>';
}
function proposalIndex(s){
 if(!s.ps?.plans?.length)return '';
 const ink=['#195f5d','#803d5f','#88521f','#44334d'];
 const cards=s.ps.plans.map(plan=>{
  const used=s.drafts.flatMap((d,i)=>d.basePlan?.title===plan.title&&JSON.stringify(d.basePlan.paths)===JSON.stringify(plan.paths)?[idFor(i)]:[]);
  const mark=used.length?'<b>'+used[0]+(used.length>1?' + '+(used.length-1):'')+'</b>':'';
  const ratio=s.st.width/s.st.height;
  const guide='<svg role="img" aria-label="Guide for '+esc(plan.title)+'" viewBox="0 0 '+ratio*90+' 90" fill="none" stroke-linecap="round" stroke-linejoin="round">'+plan.paths.map((path,i)=>'<path d="'+lineD(path,ratio*90,90)+'" stroke="'+ink[i%4]+'"/>').join('')+'</svg>';
  return '<figure class="'+(used.length?'applied':'')+'"><div>'+guide+'</div><figcaption><small>'+direction(plan.direction)+'</small>'+esc(plan.title)+mark+'</figcaption></figure>';
 }).join('');
 return '<div class="proposalIndex"><h3>Composition proposals</h3><p class="hint">'+esc(s.ps.mode==='saved'?'Adapted from an earlier Gemini session.':'Prepared using '+s.ps.model+'.')+'</p><div>'+cards+'</div></div>';
}
export function archive(s){
 const completed=s.drafts.filter(d=>d.choice).length;
 return '<section class="archive"><div class="row return">'+button('back','Return to review','returnButton')+'<div class="inline">'+button('save','Save editable session')+button('print','Print or save as PDF','printBtn')+'</div></div>'+
 '<div class="eyebrow">Study of <i>'+esc(s.name)+'</i></div><h2>Creative process archive</h2><p><b>'+completed+' of '+s.drafts.length+' '+(s.drafts.length===1?'draft':'drafts')+' reviewed.</b> &nbsp; Each entry connects a proposal to the drawing used for rendering, the resulting image and your evaluation.</p>'+
 '<div class="foundations">'+thumbnail(s.st.source,'Original painting',s.name)+thumbnail(s.st.flat,'Flat study',s.st.model)+'<div><h3>Starting point</h3>'+note('Painting',s.name)+note('Flat color method',s.st.model)+
 (s.drafts.some(x=>x.comparison)?'<p class="hint">Recorded percentages indicate a region’s share of lightness and color contrast. Differences are in percentage points (pp).</p>':'<p class="hint screen">Record a comparison to include a measurement alongside your evaluation.</p>')+button('analysis','Compare all nine regions','text')+'</div></div>'+
 proposalIndex(s)+s.drafts.map((d,i)=>sheet(s,d,i)).join('')+
 '<div class="row return"><div>'+button('log','Download decision record (JSON)','text')+'</div>'+button('csv','Download measurements (CSV)','text')+'</div><p class="hint screen">The editable session includes images, guides and notes. Save it before closing this tab. The PDF is a reading copy.</p></section>';
}
