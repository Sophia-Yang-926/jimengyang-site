import {panel} from './process.mjs';

const cloud=m=>m==='studio'||m==='guided';
const browser=m=>m==='browser'||m==='hybrid';
const limits=(gpu)=>gpu?{
  structure:['Line guidance (ControlNet)',1.4],
  reference:['Reference influence (IP-Adapter)',1.3],
  lora:['Personal LoRA strength',1.85]
}:{structure:['Line guidance',1],reference:['Reference color',1],variation:['Variation',1]};

export function comparisonAvailable(d,mode,access){
 if(!d || d.mode==='color'||d.mode==='gemini'||!d.params.refId)return false;
 if(browser(d.mode))return browser(mode);
 if(!cloud(d.mode)||!cloud(mode)||!access.cloud)return false;
 if(d.params.adapterStep===1300&&!access.adapterSteps?.includes(1300))return false;
 if(d.params.edgeSource==='reference'&&!access.edgeSources?.includes('reference'))return false;
 return !d.appliedMask || (d.record?.masked===true&&access.maskedRevision);
}

export function compareSettings({s,d,mode,access,rerun}){
 if(!comparisonAvailable(d,mode,access))throw Error('Select the same rendering method as the original draft.');
 const fields=limits(cloud(mode));
 const options=Object.entries(fields).map(([id,[label]])=>'<option value="'+id+'">'+label+'</option>').join('');
 const el=panel('Vary one rendering setting',
    '<p>Reuse the exact drawing, reference, prompt and seed from Draft '+String(s.drafts.indexOf(d)+1).padStart(2,'0')+
    (d.appliedMask?', including its original selection.':'.')+' Save the result separately for comparison.</p>'+
    '<label class="field historyPicker">Setting<select id="testVariable">'+options+'</select></label>'+
    '<p id="testOriginal"></p><label class="field">New value<input type="number" min="0" step="0.01" id="testValue"></label>'+
    '<p class="fine">'+(cloud(mode)?'Review the inputs before sending one rendering request.':'The browser renders this comparison locally.')+'</p>',
    cloud(mode)?'Review render request':'Render comparison',async dialog=>{
      const [label,max]=fields[key.value],n=input.valueAsNumber;
      if(!input.checkValidity()||!Number.isFinite(n)||n<0||n>max||n===d.params[key.value])throw Error('Choose a different number between 0 and '+max+'.');
      return rerun(d,key.value,n,label,dialog)
    });
 const key=el.querySelector('#testVariable'),input=el.querySelector('#testValue');
 key.onchange=()=>{
  const n=d.params[key.value],max=fields[key.value][1];
  el.querySelector('#testOriginal').textContent='Current value '+n+'. Available range 0 to '+max+'.';
  input.max=max;input.value=n;
 };
 key.onchange();
}

export function compareRecords(a,b,field){
 const keys=['width','height','seed','steps','cfg','sampler','scheduler','adapterStep','checkpoint','referenceWeightType','controlNetEnd','masked','denoise'];
 // Switching ControlNet off necessarily removes its end percentage.
 if(field==='structure'&&(a?.controlNetActive===false||b?.controlNetActive===false))keys.splice(keys.indexOf('controlNetEnd'),1);
 return keys.filter(k=>a?.[k]!==b?.[k]);
}
