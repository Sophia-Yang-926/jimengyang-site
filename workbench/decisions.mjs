import {panel,draftName} from './process.mjs';

// The identifier binds notes to actual output bytes. The renderer's digest
// refers to its own output, which may precede the final masked composite.
export async function fingerprint(uri){
 const binary=atob(uri.slice(uri.indexOf(',')+1));
 const bytes=new Uint8Array(binary.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i);
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')
}
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fields=[['condition','Condition','When do these relationships occur?'],['preserve','Relationship to preserve','Describe the visual relationship.'],['exception','Exception','State when this instruction should not apply.']];
export function readRule(raw){
 if(!raw)return;
 if(!/^[0-9a-f]{64}$/.test(raw.sha)||typeof raw.sha!=='string'||fields.some(([k])=>typeof raw[k]!=='string'||!raw[k].trim()||raw[k].length>140))throw Error('This instruction is incomplete. Check the draft and the three fields.');
 return {sha:raw.sha,...Object.fromEntries(fields.map(([k])=>[k,raw[k].trim()]))}
}
export function ruleText(rule){
 return fields.map(([k,label])=>label+': '+rule[k]).join('\n');
}
export function noteEditor(s,d,done){
 const text=fields.map(([k,label,placeholder])=>`<label class="field">${label}<textarea data-part="${k}" rows="2" maxlength="140" placeholder="${escape(placeholder)}">${escape(d.rule?.[k]||(k==='preserve'?d.retain:''))}</textarea></label>`).join('');
 panel('Formulate a revision instruction',`<p>${draftName(s,d.id)}. ${escape(d.reason)}</p>${text}<p class="fine">Saving an instruction links it to this draft. It is never sent or applied automatically.</p>`,'Save instruction',el=>{
    d.rule=readRule({sha:d.sha,...Object.fromEntries(fields.map(([k])=>[k,el.querySelector('[data-part="'+k+'"]').value]))});
    done();
 });
}
export function chooseRule(s,done){
 const rules=s.drafts.filter(d=>d.rule&&d.rule.sha===d.sha);
 const options=rules.map((d,i)=>`<option value="${i}">${draftName(s,d.id)} · ${escape(d.rule.preserve)}</option>`).join('');
 const dlg=panel('Apply an earlier decision',`<p>Review the instruction and edit the prompt for this composition. Other proposals will remain unchanged.</p>
 <label class="field">Saved instruction<select id="sourceRule"><option value="">Choose a draft</option>${options}</select></label>
 <label class="field">Or import a saved instruction<input type="file" accept=".json,application/json"></label>
 <p id="previewRule" class="fine"></p>
 <label class="field">Revised prompt<textarea rows="6" maxlength="540" id="revisedPrompt">${escape(s.plan.prompt)}</textarea></label>`,
 'Apply to this composition',el=>{
   const updated=el.querySelector('#revisedPrompt').value.trim();
   if(!choice||!updated||updated===s.plan.prompt)throw Error('Choose an instruction, then edit or confirm the revised prompt.');
   s.plan.rule=choice;s.plan.prompt=updated;done();
 });
 const pick=dlg.querySelector('#sourceRule'),file=dlg.querySelector('input[type=file]');
 let choice;
 const show=rule=>{
  choice=rule;
  const preview=dlg.querySelector('#previewRule'),prompt=dlg.querySelector('#revisedPrompt');
  preview.style.whiteSpace='pre-line';
  preview.textContent=rule?ruleText(rule):'';
  const proposal=s.plan.prompt+(rule?'\n'+ruleText(rule):'');
  prompt.value=proposal.length>540?s.plan.prompt:proposal;
  dlg.querySelector('[role=alert]').textContent=proposal.length>540?'Incorporate the relevant part of the instruction in the prompt. The limit is 540 characters.':'';
 };
 pick.onchange=()=>{file.value='';show(rules[pick.value]?.rule)};
 file.onchange=async()=>{
   pick.value='';show();
   try{
    const f=file.files[0];if(!f)return;
    if(f.size>12000)throw Error();
    const raw=JSON.parse(await f.text());if(raw.format!=='authorship-instruction-1'||!raw.rule)throw Error();
    show(readRule(raw.rule));
   }catch{dlg.querySelector('[role=alert]').textContent='Choose a file saved with Export instruction.'}
 };
}
export function recordChange(d,field,value){
 if(value===d[field])return;
 const history=d.history??=[];
 if(history.length<300)history.push({created:new Date().toISOString(),field,value,previous:d[field],reason:d.reason});
 d[field]=value;
}
export function reviewSummary(s){
 const reviewed=s.drafts.filter(d=>d.choice);
 if(reviewed.length<2)return '';
 const reclassified=reviewed.filter(d=>d.reading!=='?'&&d.reading!==(d.basePlan||d.plan).direction);
 const lines=['Keep','Revise','Set aside'].map((choice,i)=>{
  const items=reviewed.filter(d=>d.choice===choice);
  if(!items.length)return '';
  const marks=items.map(d=>draftName(s,d.id)+(d.reading==='?'?'':' ('+d.reading+')')).join(', ');
  return '<p><b>'+['Accepted','Revision requested','Rejected'][i]+'</b> '+marks+'</p>'
 }).join('');
 const groups=new Map();
 for(const d of reviewed)if(d.retain.trim()){
  const k=d.retain.trim().toLowerCase().replace(/[.。]$/,'');
  if(!groups.has(k))groups.set(k,[]);
  groups.get(k).push(d)
 }
 const recurring=Array.from(groups.values()).filter(g=>g.length>1).map(g=>'<p>Repeated note in '+g.map(d=>draftName(s,d.id)).join(', ')+'. '+escape(g[0].retain)+'</p>').join('');
 return `<details class="choiceSummary"><summary>Review decisions across drafts</summary>${lines}${recurring}${reclassified.length?'<p>Classification differed from the initial proposal in '+reclassified.map(d=>draftName(s,d.id)).join(', ')+'.</p>':''}</details>`
}
