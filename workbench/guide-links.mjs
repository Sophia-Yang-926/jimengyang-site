// Only static topic names go into the URL. Artwork, prompts and project state stay in this tab.
const base = '/#project/authorship/';
const topics = {
  directions: 'Explore the workflow',
  translate: 'See how a color study is made',
  'study-adjustments': 'See how to adjust a color study',
  color: 'Explore lightness, chroma and overlap',
  tools: 'Compare vertical and horizontal exploration',
  proposals: 'See how a proposal becomes a sketch',
  sketch: 'See how to edit a sketch',
  models: 'See how rendering controls work together',
  guidance: 'Compare line guidance on and off',
  references: 'Compare two color references',
  compare: 'Compare sketches and renders',
  lora: 'See how LoRA checkpoints differ',
  'lora-strength': 'Compare LoRA strengths',
  'blind-review': 'See a comparison with settings hidden',
  workbench: 'See how to review a draft',
  decisions: 'See how to reuse a decision',
  contrast: 'Explore a nine-region contrast map',
  revision: 'See how to place color accents',
  fish: 'See how a mask limits redrawing',
  checks: 'Explore four ways to check a revision',
  swatches: 'Compare results with and without swatches',
  seeds: 'Compare results across seeds',
  iteration: 'Follow a series of compositions'
};

export function setStageGuide(link,topic) {
  link.href=base+topic;
  link.title=topics[topic]+' (opens in a new tab)';
  link.setAttribute('aria-label','Guide — '+link.title);
}

export function guideLink(topic) {
  if(!Object.hasOwn(topics,topic))return '';
  const title=topics[topic]+' (opens in a new tab)';
  return `<a class="guide-link" target="_blank" rel="noopener noreferrer" href="${base}${topic}"
    title="${title}" aria-label="Guide — ${title}">Guide</a>`;
}

// Link only to examples covered in the illustrated project. File operations keep their local help.
export const controlTopics = {
  'guide-edit':'sketch', points:'sketch', pen:'sketch', 'remove-path':'sketch', editor:'sketch',
  ghost:'sketch', undo:'sketch', reset:'sketch', detail:'proposals', 'check-guide':'proposals', 'apply-rule':'decisions',
  edges:'guidance', 'guide-strength':'guidance', 'tune-structure':'guidance', edgeSource:'models',
  'tune-reference':'references', referenceId:'references', prompt:'proposals',
  'tune-lora':'lora-strength', adapterStep:'lora', seed:'seeds',
  'review-measure':'color', 'review-measure-options':'compare', 'review-compare-setting':'guidance',
  'review-first-reading':'blind-review', 'review-analysis':'contrast', 'review-region':'fish',
  'review-plan-revision':'revision', 'review-continue-series':'iteration',
  'review-suggest-accent':'revision', 'review-inspect-advice':'revision',
  'review-recover-target':'swatches', 'review-apply-targets':'swatches', 'review-target-score':'swatches', 'review-color-targets':'swatches',
  pixels:'revision', 'edge-score':'guidance'
};

export const recordTopics = {
  'Original proposal':'proposals', 'Proposed direction':'tools', 'Rendering prompt':'proposals',
  'Additional instructions':'proposals', 'Rendering method':'models', 'Reference image':'references',
  'Reference influence':'references', 'Line guidance':'guidance', 'Source of outlines':'models',
  'Random seed':'seeds', 'Personal style influence':'lora-strength', 'LoRA training version':'lora',
  'Lightness change':'color', 'Color intensity change':'color', 'Hue shift':'color',
  'Average lightness':'color', 'Average color intensity':'color', 'Average color difference':'swatches',
  'Selected area':'fish', 'Accent color':'revision', Opacity:'revision',
  'Changed pixels':'revision', 'Changes outside the selection':'fish'
};
