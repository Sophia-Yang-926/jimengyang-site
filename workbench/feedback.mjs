// Local routing for the artist's own revision notes. No image recognition,
// cloud request, automatic edit, or implicit use of a private rationale.
import {panel,draftName} from './process.mjs';
import {comparisonAvailable} from './controlled-render.mjs';

const keep=/\b(keep|retain|preserve|protect|leave|avoid|maintain|unchanged|untouched|intact|do not|don't|don’t|stay the same|should remain|without (?:moving|changing|altering|touching))\b|保留|保護|保护|維持|维持|保持|不要|别动|別動|不能改|不变|不變|不动|不動|不改|不碰|照旧|照舊|原样|原樣/i;
const steps = {
 'region':'Edit a region', 'revise':'Prepare a revision', 'editor':'Edit shapes and layers',
 'reference':'Choose a rendering reference','continue-series':'Develop new proposals',
 'suggest-accent':'Request a color suggestion', 'compare-setting':'Vary one setting',
 'measure':'Compare colors','target-score':'Measure assigned colors','agreement':'Measure edge alignment'
};
function clauses(text){
 // Keep the artist's exact wording in text. These two fields are suggestions
 // only, and their text is never substituted into the original instruction.
 const split=text
   .replace(/\b(and|but|then|while)\s+(?=(?:only\s+)?(?:keep|leave|retain|preserve|protect|change|move|rearrange|repaint|redraw|restore|recolou?r|adjust|alter|add|switch|replace|remove|vary|make|shift|turn|transform|bring|recover|rework|try|reintroduce|do not|don't|don’t)\b)/gi,'\n')
   .replace(/\s+(?=without (?:moving|changing|altering|touching)\b|(?:and )?only (?:change|edit|redraw|repaint|adjust|alter|modify)\b)/gi,'\n')
   .replace(/(?:但是|同时|然后|而且|只需要|(?=但[只保改调把让换])|(?=只(?:改|调|重|动|变|画|修|换)))/g,'\n')
   .split(/[,，。！？!?；;\n]|\.(?=\s|$)/).map(v=>v.trim()).filter(Boolean);
 const protect=[],change=[];
 for(const part of split){
   if(keep.test(part)&&!/(?:keep|保留).{0,10}(?:losing|disappearing)/i.test(part))protect.push(part);
   else change.push(part);
 }
 return {protect:protect.join(' · '),change:change.join(' · ')};
}

function actions({d,mode,access}){
 const set=new Set(Object.keys(steps));
 if(!d?.targets?.length)set.delete('target-score');
 if(!d?.params||!comparisonAvailable(d,mode,access))set.delete('compare-setting');
 if(!(['gemini','hybrid'].includes(mode)||mode==='studio'&&access.revisionPlans))set.delete('suggest-accent');
 if(mode==='studio'&&!access.revisionPlans)set.delete('continue-series');
 return set;
}

function explain(action,focus,{d,mode,access}){
 const gpu=['guided','studio'].includes(mode);
 const targets=d.targets?.length||0;
 switch(action){
 case 'region':
   if(focus==='color')return 'Select the area for the accent and preview its hue and opacity. The original draft remains available.';
   if(focus==='target')return 'Mark each area separately in Color accents and assign its swatch. You can then measure the match against those targets.';
   return 'Outline only the area to redraw. Check the selection boundary before rendering so that the rest of the image stays unchanged.';
 case 'revise':
   if(focus==='target'&&gpu&&access.maskedRevision&&targets)return 'Check the assigned regions in Regional color test. Compare text alone with text and swatches under the same rendering conditions.';
   if(d.mask)return 'Check the base image and selection before rendering. '+(gpu&&access.maskedRevision?'Only the selected area will be regenerated.':'The browser will combine the new rendering with the untouched exterior.');
   return 'Review the prompt, rendering reference and guide before preparing a new draft.';
 case 'reference':return 'Use an earlier study as the rendering reference to change the visual source. Keep the drawing and seed fixed for comparison.';
 case 'editor': return 'Adjust the position, weight or order of the drawn paths. Compare the revised guide with the rendering to check line continuity.';
 case 'continue-series':return (mode==='studio'||mode==='hybrid'||mode==='gemini')?
   'Review the instructions for four proposals. Vertical proposals retain the roles of the forms. Horizontal proposals assign them new roles.':
   'Compare four guides developed from this draft. Browser guides use image structure and do not interpret written instructions.';
 case 'compare-setting':return 'Reuse the reference, drawing, prompt and seed. Vary only '+({lora:'LoRA strength',reference:'reference influence',structure:'line guidance',variation:'variation'}[focus]||'one rendering setting')+' to isolate its effect.';
 case 'target-score':return 'Measure the share of pixels in the marked regions that match their assigned colors within a ΔE76 tolerance of 12.';
 case 'measure': return 'Sample corresponding areas in both images to distinguish changes in lightness from changes in color.';
 case 'agreement':return 'Measure how closely rendered edges align with the drawing. Inspect the image separately to assess the role of those lines.';
 case 'suggest-accent': return 'Review a proposed accent and its location before adjusting the selection. This requires a separate Gemini request.';
 default:return 'Specify the area or relationship to change, or choose the appropriate tool.';
 }
}

export function interpretFeedback(text,{d={},mode='browser',access={}}={}){
 const input=String(text||'').trim();
 const {protect,change}=clauses(input);
 const available=actions({d,mode,access});
 const propose=(action,focus='',reason='')=>{
   if(action&&!available.has(action))return propose('','','That operation is unavailable with the current study method. Select another tool.');
   return {text:input,protect,change,action,focus,reason:reason||explain(action,focus,{d,mode,access})};
 };
 if(!change)return propose('','',protect?'Describe what should change as well as what to preserve.':'Enter a revision instruction.');
 const test=pattern=>pattern.test(change);
 const gpu=['guided','studio'].includes(mode);
 const target=test(/\b(?:swatch(?:es)?|assigned colou?rs?|target colou?rs?|colou?r targets?)\b|色样|色樣|色卡|目标色|目標色|指定色|指定颜/iu);
 const local=test(/\b(?:fish|koi|petals?|flowers?|leaves|leaf|stems?|foreground|background|selected|selection|region|area|mask|corner|detail|local|window|this part|only (?:the )?object)\b|鱼|魚|花瓣|花朵|叶|葉|水面|选区|選區|区域|區域|遮罩|蒙版|局部|这块|部分|细节|前景|背景|窗/i);
 const color=test(/\b(?:colou?rs?|recolou?r|chroma|contrast|lightness|value|darker|lighter|saturation|saturated|bright(?:er|en)?|warmer|cooler|hue|tones?|palette|teal|turquoise|blue|green|red|pink|orange|yellow|black|white|purple)\b|#[a-f0-9]{6}\b|色|明度|暗|饱和|对比|亮|青|绿|红|蓝|黄/i);
 const accent=test(/\b(?:accents?|touch of|dab of|spots? of|flecks?|small (?:patch|mark))\b|点缀|点睛|一抹|色点|点色/i);
 const line=test(/\b(?:hatch(?:ing)?|cross[- ]?hatch(?:ing)?|line(?:s|work)?|outlines?|edges?|contours?|strokes?|drawing|paths?)\b|排线|排線|线稿|線稿|线条|線條|轮廓|描线|笔触|路径|边缘|边界|交叉线|跨色/i);
 const analyze=test(/\b(?:measure|compare|evaluate|quantify|alignment|f1|match rate|how close|how (?:much|many)|check)\b|测量|统计|比較|比较|核对|检测|匹配率|重合度|对齐度/i);
 const composition=test(/\b(?:composition|recompose|layout|alternative|horizontal|vertical|subject|theme|landscape|new role|turn .{1,24} into|change the role|proposals?)\b|构图|構圖|场景|题材|主题|横向|纵向|功能|换个角色|角色|变成|提案|新方案|重新布局/i);
 const position=test(/\b(?:spacing|intervals?|closer|further apart|move|shift|reposition|resize|enlarge|layer order)\b|间距|位置|间隔|移动|挪|缩小|放大|图层|顺序|拉开/i);
 const redraw=test(/\b(?:redraw|repaint|regenerate|inpaint|replace|reshape|rework)\b|重绘|重畫|重画|重新生成|换成|形状|形态/i);
 const reference=test(/\b(?:use|choose|change|switch|replace|return to|go back to|select|different|other)\b.{0,35}\b(?:reference|original (?:painting|image|as)|previous draft|earlier draft|first draft|colou?r study|flat study)\b|\bas (?:the |a )?reference\b|(?:换|切|改|用|重新选|选|回到).{0,15}(?:参考图|參考圖|参考稿|原画|原图|色稿|上一稿|底稿)|作为参考|做参考|参考图.{0,4}(?:换|切|改|重选)/i);
 const parameter=test(/\blo[- ]?ra\b|适配器/i)?'lora':
   test(/control[- ]?net|line guidance|guidance strength|结构强度|线稿引导/i)?'structure':
   test(/ip[- ]?adapter|reference (?:weight|influence|strength)|参考(?:图)?(?:强度|权重|影响)/i)?'reference':
   test(/\bvariation (?:setting|strength)\b|变化强度/i)?'variation':'';
 // If a constraint and a requested change appear to name the same subject,
 // ask for an explicit choice instead of treating the noun as a mask.
 const sharedSubject=[/\bwater\b|水面|水域/i,/\b(?:fish|koi)\b|鱼|魚/i,/\bbackground\b|背景/i,/\b(?:flower|petal)s?\b|花朵|花瓣/i]
   .some(term=>term.test(protect)&&test(term));
 const differentProperties=(color||accent)&&!redraw&&/\b(?:shape|silhouette|position|contours?|outlines?)\b|形状|位置|轮廓|造型/i.test(protect);
 if(sharedSubject&&!differentProperties)return propose('','','The protected and editable areas may overlap. Specify the property to preserve and the area to change, or choose the tool directly.');
 if(parameter){
   if(!available.has('compare-setting')||!gpu&&parameter==='lora'||gpu&&parameter==='variation'||!gpu&&test(/control[- ]?net|ip[- ]?adapter/i))
    return propose('','','The requested setting is unavailable for this draft and rendering method. Choose an alternative or restore the original rendering method.');
   return propose('compare-setting',parameter);
 }
 if(reference)return propose('reference');
 if(analyze&&target&&d.targets?.length)return propose('target-score');
 if(analyze&&line&&!redraw)return propose('agreement');
 if(analyze&&color&&!redraw&&!target)return propose('measure');
 if(target){
   if(d.targets?.length&&gpu&&access.maskedRevision)return propose('revise','target');
   if(d.targets?.length)return propose('region','color','Review the existing color targets or assign another swatch. Rendering with assigned swatches requires the masked cloud renderer.');
   return propose('region','target');
 }
 if((accent||color&&test(/where|哪[里儿]|何处/i))&&test(/\b(?:suggest|recommend|where|advise|propose)\b|建议|推荐|哪[儿里]|哪里|位置|提议/i)&&available.has('suggest-accent'))return propose('suggest-accent','color');
 if(accent&&line)return propose('','','The note concerns both line and color. Choose which relationship to address first.');
 if(accent||color&&local&&!redraw&&!composition&&!line&&!position)return propose('region','color');
 if(composition&&!redraw)return propose('continue-series');
 if(position&&!redraw)return propose('editor','position','Adjust the spacing or order of the shapes in the drawing before rendering. Compare the new arrangement with the previous draft.');
 if(line&&(!local||!redraw))return propose('editor');
 if(local||redraw){
   if(d.mask)return propose('revise','mask');
   return propose('region','mask');
 }
 if(color)return propose('measure');

 return propose('');
}

// All text remains editable. Choosing a different operation is explicit and
// bypasses the suggested action, without changing the stored artist decision.
export function openFeedback({s,d,mode='browser',access={},onChoose,reviewImages}){
 const context={d,mode,access};
 const available=actions(context);
 const title=draftName(s,d.id);
 const el=panel('Plan a revision',
   '<label class="field">Revision note for '+title+'<textarea id="revisionNote" rows="3" maxlength="240" placeholder="Keep the water unchanged. Redraw only the fish."></textarea></label>'+
   '<p class="fine">The initial suggestion uses your note and saved selections in this browser. Nothing is sent unless you confirm a request.</p>'+
   (reviewImages?'<button type="button" id="readImages">Compare images with Gemini</button><p class="fine">Optional. Review the two images and note before using one proposal request.</p>':'')+
   '<div id="feedbackRoles"  aria-live="polite"></div>'+
   '<label class="field historyPicker">Revision tool<select id="feedbackAction"><option value="">Choose a tool</option>'+
    [...available].map(k=>'<option value="'+k+'">'+steps[k]+'</option>').join('')+
   '</select></label><p class="fine" id="feedbackReason" aria-live="polite"></p>',
   'Open tool',async dialog=>{
     const result=read();
     if(!result.text)throw Error('Enter a revision note.');
     if(!result.action)throw Error('Clarify the intended change or choose a tool.');
     if(!result.change)throw Error('Describe what should change.');
     if(result.text.length>240)throw Error('Use up to 240 characters.');
     await onChoose({...result,tool:steps[result.action]});
   });
 const note=el.querySelector('#revisionNote'),select=el.querySelector('#feedbackAction');
 let reviewed=null;
 const inspect=el.querySelector('#readImages');
 if(inspect)inspect.onclick=async()=>{
   const error=el.querySelector('[role=alert]'),text=note.value.trim();
   if(!text){error.textContent='Describe the intended revision first.';return}
   el.inert=true;
   try{
     const result=await reviewImages(text,()=>{inspect.textContent='Comparing the two images…'});
     if(!el.open||!result||text!==note.value.trim())return;
     const local=interpretFeedback(text,context);
     const suggested=available.has(result.action)?result.action:'';
     reviewed={...result,text,action:suggested,focus:local.action===suggested?local.focus:'',source:'Gemini'};
     select.value=suggested;refresh();
     if(!suggested)error.textContent='Clarify the note or select a tool before continuing.';
     if(!access.feedbackReview)inspect.disabled=true;
   }catch(e){error.textContent=e.message}
   finally{el.inert=false;inspect.textContent='Compare images with Gemini'}
 };
 const roles=el.querySelector('#feedbackRoles'),reason=el.querySelector('#feedbackReason');
 note.value=d.next||'';
 function read(){
   const parsed=reviewed?.text===note.value.trim()?reviewed:interpretFeedback(note.value,context);
   return parsed.action===select.value?parsed:{...parsed,action:select.value,focus:'',reason:explain(select.value,'',context),check:'',override:true,suggestedTool:steps[parsed.action]||''};
 }
 function refresh(){
   const result=read();
   roles.replaceChildren();
   for(const [name,part] of [['Gemini observation',result.observation],['Preserve',result.protect],['Change',result.change],['Check',result.check]]){
     if(!part)continue;
     const p=document.createElement('p'),label=document.createElement('b');
     p.className='fine';label.textContent=name+' ';
     p.append(label,document.createTextNode(part));roles.append(p);
   }
   reason.textContent=result.reason;
   el.querySelector('[role=alert]').textContent='';
 }
 note.oninput=()=>{reviewed=null;select.value=interpretFeedback(note.value,context).action;refresh()};
 select.onchange=refresh;
 note.oninput();note.focus();
 return el;
}
