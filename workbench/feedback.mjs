// Local routing for the artist's own revision notes. No image recognition,
// cloud request, automatic edit, or implicit use of a private rationale.
import {panel,draftName} from './process.mjs';
import {comparisonAvailable} from './controlled-render.mjs';

const keep=/\b(keep|retain|preserve|protect|leave|avoid|maintain|unchanged|untouched|intact|do not|don't|don’t|stay the same|should remain|without (?:moving|changing|altering|touching))\b|保留|保護|不希望|不想|别帮我直接改|先别着急动图|别急着生成|别把|不要动|不能|别改|不需要|不必|避免|不调整|别碰|不用动|不用改|不要再|无需|留住|保护|維持|维持|保持|不要|别动|別動|不能改|不变|不變|不动|不動|不改|不碰|照旧|照舊|原样|原樣/i;
const steps = {
 'region':'Edit a region', 'revise':'Prepare a revision', 'editor':'Edit shapes and layers',
 'reference':'Choose a rendering reference','continue-series':'Develop new proposals',
 'suggest-accent':'Request a color suggestion', 'compare-setting':'Vary one setting',
 'measure':'Compare colors','target-score':'Measure assigned colors','agreement':'Measure edge alignment'
};

const unwantedFrame=/(?:remove|(?:do not|don['’]t) want|omit|leave out) (?:the |this |a )?(?:picture )?(?:frame|border)\b|(?:移除|删掉|删除|去除|去掉|不想要|不需要|不要)(?:这个|这圈|这层|这条|多余的|外面的|生成的|自动添加的)?(?:外框|画框|边框)/i;
const checks={
 region:'Compare the revised area with its source. Verify that the pixels outside the selection have not changed.',
 editor:'Compare the guide and draft at crossings, endpoints and gaps. Check that the surrounding forms still have the intended spacing.',
 reference:'Compare the two drafts against the same drawing. Identify which color or shape relationships changed with the reference.',
 revise:'Compare the result with the current draft and inspect the relationships you specified for retention.',
 'continue-series':'Record your reading of the new draft before reviewing its proposed direction. Identify which elements retained or changed function.',
 'suggest-accent':'Check whether the proposed accent redirects attention without covering a boundary or closing a gap.',
 'compare-setting':'Compare the two drafts with the same guide, prompt, seed and reference. Verify which setting changed in the record.',
 measure:'Sample corresponding regions at the same scale. Treat the contrast share as an image measurement, not a measure of attention.',
 agreement:'Inspect the crossings and gaps alongside the edge score. A higher score alone does not establish a better composition.',
 'target-score':'Check the color match in each selected region independently.'
};
function clauses(text){
 // Keep the artist's exact wording in text. These two fields are suggestions
 // only, and their text is never substituted into the original instruction.
 const protect=[],change=[];
 // A copied constraint is visible in the note and remains one unit, including commas.
 const split=text.split('\n').filter(line=>{
   if(!/^Preserve: /i.test(line))return true;
   protect.push(line);return false
 }).join('\n')
   .replace(/\b(?:but|instead)\s+(?=add|only|just|vary|switch|restore|make|try|change|redraw|adjust|remove|compare|check|measure|warm|cool)/gi,'\n')
   .replace(/(?:(?:我)?只(?:想|希望|需要|要)|(?=只把|只在|仅改|仅在|我希望|我想把|而是|不过))/g,'\n')
   .replace(/\b(and|but|then|while)\s+(?=(?:only\s+)?(?:keep|leave|retain|preserve|protect|change|move|rearrange|repaint|redraw|restore|recolou?r|adjust|alter|add|compare|check|measure|warm|cool|vary|switch|replace|remove|make|shift|turn|transform|bring|recover|rework|try|reintroduce|do not|don't|don’t)\b)/gi,'\n')
   .replace(/\s+(?=without (?:moving|changing|altering|touching)\b|(?:and )?only (?:change|edit|redraw|repaint|adjust|alter|modify)\b)/gi,'\n')
   .replace(/(?:但是|同时|然后|而且|只需要|(?=但[只保改调把让换])|(?=只(?:改|调|重|动|变|画|修|换)))/g,'\n')
   .split(/[,，。！？!?；;\n]|\.(?=\s|$)/).map(v=>v.trim()).filter(Boolean);
 for(const part of split){
   if(unwantedFrame.test(part))change.push(part);
   else if((keep.test(part)||/\b(?:never|without|no changes? to|must not|should not|can['’]t|don['’]t want)\b/i.test(part))&&!/\b(?:keep|keeps)\s+(?:losing|disappearing|adding|getting|changing|appearing)\b/i.test(part))protect.push(part);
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

// Resolve independent clauses separately. Never combine two unrelated
// instructions into one image edit or send the second step to the first tool.
export function interpretFeedback(text,context={}){
 const input=String(text||'').trim();
 const result=route(input,context);
 const boundary=/\b(?:and\s+)?then\b|(?:然后|之后再|接着|随后|再(?=调整|改|把|缩小|放大|重画|重绘|比较|检查|用|测量|补|拉|加))/i.exec(input);
 const ordered=!!boundary;
 const sequence=ordered?[input.slice(0,boundary.index),input.slice(boundary.index+boundary[0].length)]:[input];
 const parts=ordered?sequence:result.change.split(' · ');
 if(parts.length>1){
   const request=/\b(?:add|change|remove|adjust|measure|compare|vary|choose|switch|restore|move|edit|replace|redraw|repaint|fix|suggest|bring|apply|make|request|rethink|recompose|rearrange|generate|reduce|increase|raise|lower|darken|lighten|use|correct|specify|warm|cool)\b|更换|换|改|调整|测量|比较|检查|重画|重绘|拉开|加|选择|尝试|还原|恢复|调[低高暗亮]|缩[小短]|放大|移动|挪|重组|重新|补回|推荐|提案|降低|提升|提高/i;
   const choices=parts.filter(part=>ordered||request.test(part)).map(part=>route(part.replace(/^[，。,.、\s]+|[，。,.、\s]+$/g,''),context)).filter(v=>v.action);
   const operations=new Set(choices.map(c=>c.action+(c.action==='compare-setting'?c.focus:'')));
   if(ordered&&choices[0]?.text&&sequence[1].trim()&&sequence[0].includes(choices[0].text)){
     const first=choices[0];
     return {...first,text:input,instruction:first.text,after:sequence[1].trim(),ordered:true};
   }
   if(operations.size>1){
     return {...result,action:'',focus:'',check:'',clarify:true,reason:'These changes require different tools. Specify the first operation or enter a single revision.'};
   }
 }
 return result
}
function route(text,{d={},mode='browser',access={}}={}){
 const input=String(text||'').trim();
 const {protect,change}=clauses(input);
 const available=actions({d,mode,access});
 const propose=(action,focus='',reason='')=>{
   if(action&&!available.has(action))return propose('','','That operation is unavailable with the current study method. Select another tool.');
   return {text:input,protect,change,action,focus,reason:reason||explain(action,focus,{d,mode,access}),check:checks[action]||''};
 };
 if(!change)return propose('','',protect?'Describe what should change as well as what to preserve.':'Enter a revision instruction.');
 const test=pattern=>pattern.test(change);
 if(test(/^(?:do (?:it|that)|same|like before|do the same|continue|again|再来一次|照之前的|和上次一样|按刚才的|还是一样|再调一下|继续)(?: please)?$/i))
   return propose('','','Identify the relationship to preserve or change. An earlier note can be added explicitly.');
 if(test(/^(?:too busy|too messy|too cluttered|(?:这次的)?画面太乱了?|太乱了?|太杂了?|有点乱|太密了?)$/i))
   return propose('','','Specify whether the issue concerns spacing, competing accents or surface texture.');
 // A broad value judgment is insufficient for a model to select an edit.
 const clarity=reason=>({...propose('','',reason),clarify:true});
 if(test(/^(?:(?:再|给我|请|总之|就是|还是|我觉得|看起来|有点|这张|这个|不太|不够|不对|对|不像|我画的|我|不太对|不对劲|改一改|调一调|试试|改改|再试|一下|试一下|好|不好|吧|了|很|[ ·])+|(?:something |this |it )?(?:doesn['’]t feel right|feels off|looks wrong|needs work|try again|is off|not quite right))$/i))
   return clarity('Specify the relationship to change, such as spacing, lightness or the function of a shape.');
 if(test(/\b(?:hold off on (?:any )?changes|not ready to (?:change|revise|edit)|cannot yet tell|not sure what to (?:change|revise))\b|说不清|不知道怎么改|还没想好/i)&&!test(/\b(?:inspect|check|measure|compare)\b|测量|检查|比较|核对/i))
   return clarity('Specify the area or relationship you want to assess before choosing a revision.');
 const fixed=/\b(?:exactly (?:as|where)|same position|unchanged|do not move|in place|fixed|must stay|need to stay)\b|位置不[能要]?变|不要动|不能动|别动|固定/i;
 const shift=/\b(?:move|reposition|shift|relocate)\b|移动|挪|平移/i;
 const subject=/\b(?:same|these|those)\b|同一|这几|同样|原来那/i;
 if(shift.test(change)&&subject.test(change)&&(fixed.test(protect)||fixed.test(change)))
    return clarity('Confirm whether the position is fixed, or only the contour shape should be preserved.');
 const gpu=['guided','studio'].includes(mode);
 const target=test(/\b(?:swatch(?:es)?|assigned colou?rs?|target colou?rs?|colou?r targets?)\b|色样|色樣|色卡|目标色|目標色|指定色|指定颜/iu);
 const local=test(/\b(?:fish|koi|water|petals?|flowers?|leaves|leaf|stems?|foreground|background|selected|selection|region|area|mask|corner|detail|local|window|curtains?|interior|this part|only (?:the )?object)\b|鱼|魚|锦鲤|錦鯉|花瓣|花朵|叶|葉|水面|选区|選區|区域|區域|遮罩|蒙版|局部|窗帘|内部|这块|部分|细节|前景|背景|窗/i);
 const color=test(/\b(?:colou?rs?|recolou?r|chroma|contrast|lightness|value|darker|lighter|saturation|saturated|bright(?:er|en)?|warmer|cooler|hue|tones?|palette|teal|turquoise|blue|green|red|pink|orange|yellow|black|white|purple|warm|cool|warmth|brighter|lighter|darken|lighten)\b|#[a-f0-9]{6}\b|色|明度|暗|饱和|对比|亮|暖|冷|青|绿|红|蓝|黄/i);
 const accent=test(/\b(?:accents?|touch of|dab of|spots? of|flecks?|small (?:patch|mark))\b|点缀|点睛|一抹|色点|点色/i);
 const line=test(/\b(?:hatch(?:ing)?|cross[- ]?hatch(?:ing)?|line(?:s|work)?|outlines?|edges?|contours?|strokes?|drawing|paths?)\b|排线|排線|线稿|線稿|线条|線條|横线|竖线|细线|线排|轮廓|描线|笔触|路径|边缘|边界|交叉线|跨色/i);
 const analyze=test(/\b(?:measure|compare|evaluate|quantify|alignment|f1|match rate|how close|how (?:much|many)|check)\b|^对比(?!度)|测量|统计|比較|比较|检查|算一下|核对|检测|匹配率|重合度|对齐度/i);
 const composition=test(/\b(?:composition|recompose|layout|alternative|horizontal (?:exploration|composition|proposal|option|study|direction)|vertical (?:exploration|composition|proposal|option|study|direction)|subject|theme|landscape|new role|turn .{1,24} into|change the role|proposals?)\b|构图|構圖|场景|题材|主题|横向(?!的?线)|纵向(?!的?线)|功能|换个角色|角色|变成|提案|新方案|重新布局/i);
 const position=test(/\b(?:spacing|intervals?|closer|further apart|move|shift|reposition|resize|enlarge|layer order)\b|大小|长短|缩短|间距|位置|间隔|移动|挪|缩小|放大|图层|顺序|拉开/i);
 const redraw=test(/\b(?:redraw|repaint|regenerate|inpaint|replace|reshape|rework)\b|重绘|重畫|重画|重新生成|换成|形状|形态/i);
 const reference=test(/\b(?:use|choose|change|switch|replace|return to|go back to|select|different|other)\b.{0,35}\b(?:reference|original (?:painting|image|as)|previous draft|earlier draft|first draft|colou?r study|flat study)\b|\bas (?:the |a )?reference\b|(?:换|切|改|用|重新选|选|回到).{0,15}(?:参考图|參考圖|参考稿|原画|原图|色稿|上一稿|底稿)|作为参考|做参考|参考图.{0,4}(?:换|切|改|重选)/i);
 const allOver=test(/\b(?:whole (?:draft|image|painting)|overall|throughout|across the (?:entire|whole))\b|整[张幅个体]|全[图局]|遍布|到处/i);
 const surface=test(/\b(?:muddy|smudg\w*|blurr?y|washed out|brushy|watercolou?r|texture|flat(?:ten)?|grainy)\b|糊|水彩|浑浊|混浊|笔触肌理|纹理|肌理|平涂|太花|太湿|水润/i);
 const lookingLike=test(/\b(?:looks?|feels?|as if|like)\b.{0,30}\blora\b|像.{0,16}(?:lora|适配器)/i);
 const parameter=!lookingLike&&test(/\blo[- ]?ra\b|适配器/i)?'lora':
   test(/control[- ]?net|line guidance|guidance strength|结构强度|线稿引导/i)?'structure':
   test(/ip[- ]?adapter|reference (?:weight|influence|strength)|参考(?:图)?(?:强度|权重|影响)/i)?'reference':
   test(/\bvariation (?:setting|strength)\b|变化强度/i)?'variation':'';
 // If a constraint and a requested change appear to name the same subject,
 // ask for an explicit choice instead of treating the noun as a mask.
 const sharedSubject=[/\bwater\b|水面|水域/i,/\b(?:fish|koi)\b|鱼|魚/i,/\bbackground\b|背景/i,/\b(?:flower|petal)s?\b|花朵|花瓣/i]
   .some(term=>term.test(protect)&&test(term));
 const protectedGeometry=/\b(?:shape|silhouette|position|contours?|outlines?)\b|形状|位置|轮廓|造型/i.test(protect);
 const colorOnly=(color||accent)&&!redraw;
 const geometryOnly=(line||position)&&!redraw;
 const interiorEdit=/\b(?:interior|inside|within)\b|内部|里面|以内|之内/i.test(change)&&
   /\b(?:outlines?|contours?|silhouette|boundary)\b|轮廓|边界|外形/i.test(protect);
 const separateAttributes=interiorEdit||colorOnly&&(protectedGeometry||/大小|间距|线条|边缘|spacing|size|edges?|lines?/i.test(protect))||
   geometryOnly&&/\b(?:colou?r|hue|tone|palette|lightness)\b|颜色|明度|色彩|色调/i.test(protect);
 if(sharedSubject&&!separateAttributes&&!analyze)return {...propose('','','The protected and editable areas may overlap. Specify the property to preserve and the area to change.'),clarify:true};
 if(parameter){
   if(!available.has('compare-setting')||!gpu&&parameter==='lora'||gpu&&parameter==='variation'||!gpu&&test(/control[- ]?net|ip[- ]?adapter/i))
    return propose('','','The requested setting is unavailable for this draft and rendering method. Choose an alternative or restore the original rendering method.');
   return propose('compare-setting',parameter);
 }
 if(reference)return propose('reference');
 if(test(/\b(?:suggest|evoke|read as|represent|become|function as|serve as|resemble)\b.{1,42}\b(?:instead of|rather than|in place of)\b|(?:看成|读成|变成|转化为|改作|充当|作为|当成).{1,36}(?:而不|不再|来表现|构思|构图|方案)/i))
   return {...propose('continue-series'),roleChange:true};
 if(test(/(?:再|继续|另外|多)(?:做|画|看|出|生成|试|探索|给我).{0,8}(?:[二两三四几多\d]+版|种(?:构图|布局|方案|变化)|新稿)|\b(?:new set of|additional|further|more|another|alternative) (?:compositions?|variations?|proposals?|versions?|layouts?)\b/i))
   return propose('continue-series');
 if(test(/(?:画框|外框|相框).{0,16}(?:多余|自己加|不需要|不想要)|(?:added|generated|unwanted).{0,15}(?:border|picture frame)/i))
   return {...propose('editor','','Inspect the outer guide first. If the frame appears only in the rendering, revise the prompt or the boundary region.'),border:true};
 if(test(unwantedFrame))return propose('editor','','Review the outermost paths. Remove a frame only if it appears in the guide and was not intended.');
 if(surface&&(!local||allOver||test(/色块内部|inside (?:each|the) colou?r field/i))&&!line&&!analyze)return propose('revise','surface','Review the rendering instructions against the original color fields. Identify the texture to simplify and the lines that must remain distinct.');
 if(analyze&&target&&d.targets?.length)return propose('target-score');
 if(analyze&&color&&!target&&test(/(?:central|center|corners?|centre|中央|中心|中间|四角|边缘).{0,24}(?:contrast|lightness|对比度|明度)|(?:contrast|lightness|对比度|明度).{0,24}(?:center|corners?|centre|中央|中心|四角|边缘)/i))return propose('measure');
 const lineCheck=test(/贴不贴|贴合度|是否.{0,5}(?:贴合|重合|吻合|对齐|一致)|对得上|对不对得上|合不合|偏差有多大|跟没跟|\b(?:align(?:ment|ed|s)?|overlap|line up|coincide|follow(?:s)? (?:the |my )?(?:guide|lines|drawing))\b/i);
 if((lineCheck||analyze)&&(line||test(/我画的线|勾的线|\bguide\b/i))&&!redraw)
   return {...propose('agreement'),explicitAlignment:lineCheck};
 if(analyze&&color&&!redraw&&!target)return propose('measure');
 if(allOver&&redraw&&!local)return propose('revise');
 if(target){
   if(d.targets?.length&&gpu&&access.maskedRevision)return propose('revise','target');
   if(d.targets?.length)return propose('region','color','Review the existing color targets or assign another swatch. Rendering with assigned swatches requires the masked cloud renderer.');
   return propose('region','target');
 }
 if(line&&test(/\b(?:restore|recover|reinstate|bring back)\b|恢复|还原|补回/i))return propose('editor');
 if((accent||color&&test(/where|哪[里儿]|何处/i))&&test(/\b(?:suggest|recommend|where|advise|propose)\b|建议|推荐|哪[儿里]|哪里|位置|提议/i)&&available.has('suggest-accent'))return propose('suggest-accent','color');
 if(local&&test(/(?:窗帘|窗簾|curtains?).*(?:旋涡|光影|漩涡|swirl|brushwork)|(?:swirl|brushwork).*(?:curtains?)/i))return propose('region','mask');
 if(accent&&line)return propose('','','The note concerns both line and color. Choose which relationship to address first.');
 if(accent||color&&local&&!redraw&&!composition&&(!line||test(/inside|interior|内部|里面/i))&&!position)return propose('region','color');
 if(composition&&(!redraw||test(/主题|题材|场景|横向探索|纵向探索|\b(?:subject|theme|new composition)\b/i)))return propose('continue-series');
 if(position&&!redraw)return propose('editor','position','Adjust the spacing or order of the shapes in the drawing before rendering. Compare the new arrangement with the previous draft.');
 if(line&&(!local||!redraw))return propose('editor');
 if(local||redraw){
   if(!local&&!d.mask)return propose('','','Specify the area to redraw or request a revision to the whole composition.');
   if(d.mask)return propose('revise','mask');
   return propose('region','mask');
 }
 if(color&&test(/\b(?:adjust|change|make|shift|reduce|increase|raise|darken|lighten)\b|调[整低高暗亮]|偏[暗亮暖冷]|加深|降低|提升|提高|改成/i))return propose('revise');
 if(color)return propose('measure');

 return propose('');
}

// Only retention notes explicitly approved on this branch can be copied.
// The artist sees and can edit the entire proposed instruction before sharing.
// Keep stated constraints and ordering authoritative. An image can explain
// the draft but cannot establish a new intention on the artist's behalf.
export function reviewDecision(local,result,available){
 const inspection=['agreement','measure','target-score'].includes(local.action)&&/\b(?:measure|inspect|check|compare)\b|测量|比较|检查|核对|检测/i.test(local.change);
 const conflict=local.clarify||local.ordered&&local.action!==result.action||
   inspection&&!['agreement','measure','clarify'].includes(result.action);
 // The model may infer a preference. Only the artist's own words can
 // populate the protected elements of the decision record.
 const observed={observation:result.observation,source:'Gemini'};
 // Use the specified order, role change or guide inspection rather than an
 // inferred pixel edit. Preserve the model suggestion separately for audit.
 const specified=local.ordered||local.roleChange||local.border||local.explicitAlignment;
 if(specified&&!local.clarify&&available.has(local.action)&&(result.action!=='clarify'||local.explicitAlignment)){
   return {...local,...observed,suggestedTool:local.action!==result.action?steps[result.action]:'',protect:local.protect};
 }
 if(conflict){
   return {...local,...observed,action:'',clarify:true,reason:local.reason};
 }
 const action=available.has(result.action)?result.action:'';
 const exact=local.action===action;
 return {...result,...observed,text:local.text,action,focus:exact?local.focus:'',
    instruction:local.instruction,after:local.after,protect:local.protect,
    change:local.ordered?local.change:result.change,
    check:inspection?local.check:result.check};
}

function retainedSource(s,d){
 const visited=new Set();
 let source=d;
 while(source&&!visited.has(source.id)){
   visited.add(source.id);
   if(['Keep','Revise'].includes(source.choice)&&source.retain?.trim())return source;
   const parent=source.feedbackSource||source.parent;
   source=parent?s.drafts.find(v=>v.id===parent):null;
 }
 return null
}

// All text remains editable. Choosing a different operation is explicit and
// bypasses the suggested action, without changing the stored artist decision.
export function openFeedback({s,d,mode='browser',access={},onChoose,reviewImages}){
 const context={d,mode,access};
 const available=actions(context);
 const title=draftName(s,d.id),prior=retainedSource(s,d);
 const parent=s.drafts?.find(v=>v.id===(d.feedbackSource||d.parent));
 const follow=d.followUp?d:parent?.followUp?parent:null;
 const el=panel('Plan a revision',
   '<label class="field">Revision note for '+title+'<textarea id="revisionNote" rows="3" maxlength="240" placeholder="Keep the water unchanged. Redraw only the fish."></textarea></label>'+
   (follow?'<button type="button" id="loadFollowUp">Review the next instruction from '+draftName(s,follow.id)+'</button>':'')+
   (prior?'<button type="button" id="addConstraint">Insert elements to retain from '+draftName(s,prior.id)+'</button>':'')+
   '<p class="fine">Only the revision note and saved selections inform the local suggestion. Image review requires separate confirmation.</p>'+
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
 if(follow)el.querySelector('#loadFollowUp').onclick=()=>{
   if(note.value.trim()&&note.value.trim()!==(d.next||'').trim()){
     el.querySelector('[role=alert]').textContent='Clear the current note before reviewing the next instruction.';return;
   }
   note.value=follow.followUp;note.oninput();note.focus();
 };
 if(prior)el.querySelector('#addConstraint').onclick=()=>{
   const prefix='Preserve: '+prior.retain.trim().replace(/\s+/g,' ');
   if(note.value.split('\n').includes(prefix))return;
   const updated=prefix+'\n'+note.value;
   if(updated.length>note.maxLength){
     el.querySelector('[role=alert]').textContent='The combined note exceeds 240 characters. Copy only the relevant words from the earlier draft.';
     return
   }
   note.value=updated;note.oninput();note.focus()
 };
 const inspect=el.querySelector('#readImages');
 if(inspect)inspect.onclick=async()=>{
   const error=el.querySelector('[role=alert]'),text=note.value.trim();
   if(!text){error.textContent='Describe the intended revision first.';return}
   el.inert=true;
   try{
     const result=await reviewImages(text,()=>{inspect.textContent='Comparing the two images…'});
     if(!el.open||!result||text!==note.value.trim())return;
     const local=interpretFeedback(text,context);
     if(!access.feedbackReview)available.delete('suggest-accent');
     if(!access.feedbackReview)available.delete('continue-series');
     for(const opt of select.options)if(opt.value&&!available.has(opt.value))opt.disabled=true;
     reviewed=reviewDecision(local,result,available);
     const suggested=reviewed.action,conflict=reviewed.clarify;
     select.value=suggested;refresh();
     if(!suggested)error.textContent=conflict||result.action==='clarify'?'Clarify the first change or select a tool before continuing.':'The recommended tool is unavailable. Choose a different tool or method.';
     if(!access.feedbackReview)inspect.disabled=true;
   }catch(e){error.textContent=e.message}
   finally{el.inert=false;inspect.textContent='Compare images with Gemini'}
 };
 const roles=el.querySelector('#feedbackRoles'),reason=el.querySelector('#feedbackReason');
 note.value=d.next||'';
 function read(){
   const parsed=reviewed?.text===note.value.trim()?reviewed:interpretFeedback(note.value,context);
   return parsed.action===select.value?parsed:{...parsed,action:select.value,focus:'',reason:explain(select.value,'',context),check:checks[select.value]||'',override:true,suggestedTool:steps[parsed.action]||''};
 }
 function refresh(){
   const result=read();
   roles.replaceChildren();
   for(const [name,part] of [['Gemini observation',result.observation],['Preserve',result.protect],['Change',result.change],['Check',result.check],['For a later revision',result.after]]){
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
