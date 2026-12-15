/* Authorship in the Making. These are saved comparisons from the studio archive.
 * The reader changes which observations are shown. No request is sent to an image model.
 */
(() => {
  const chapters = [
    ['authorship-language', 'Studio workflow'],
    ['authorship-directions', 'Composition'],
    ['authorship-models', 'Model training'],
    ['authorship-workbench', 'Creative workbench'],
    ['authorship-revision', 'Local revision'],
    ['authorship-clay', 'Ceramics'],
    ['authorship-reflection', 'Reflection']
  ];
  const dimensions = {"lotus-leaves.png":[512,896],"rain-street.png":[512,512],"fish-v3.png":[512,896],"fish-v4.png":[512,896],"flower-arc.png":[512,896],"flower-leaf.png":[512,896],"swan-theatre.png":[512,512],"swan-base.png":[512,512],"swan-text.png":[512,512],"lotus-source.jpg":[640,1200],"fish-source.jpg":[627,1200],"swan-weight.png":[512,512],"swan-mode.png":[512,512],"swan-guide.png":[512,512],"stones-source.png":[512,512],"stones-edges.png":[512,512],"stones-09.png":[512,512],"stones-ip.png":[512,512],"stones-control.png":[512,512],"lotus-c.jpg":[1472,2760],"flower-c.jpg":[1491,2752],"fish-c.jpg":[1471,2816],"lines-o.jpg":[1500,1489],"lines-c.jpg":[2031,2016],"new_right-o.jpg":[480,912],"new_right-s1.jpg":[640,768],"painted-05.webp":[1200,1200],"fired-05.webp":[1200,1200]};
  Object.assign(dimensions, {"studio/fish-original.jpg":[627,1200],"studio/fish-a.png":[512,896],"studio/fish-b.png":[512,896],"studio/fish-first-pass.png":[512,896],"studio/fish-revised.png":[512,896],"studio/fish-guide-1.png":[512,896],"studio/fish-guide-2.png":[512,896],"studio/fish-mask.png":[512,896],"studio/fish-full.png":[512,896],"studio/fish-alternate.png":[512,896],"studio/stones-original.jpg":[1200,1127],"studio/stones-a.png":[512,512],"studio/stones-b.png":[512,512],"studio/stones-test.png":[512,512],"studio/lotus-reference.png":[512,896],"studio/lotus-a.png":[512,896],"studio/lotus-b.png":[512,896],"studio/fish-color-text.png":[512,896],"studio/fish-color-target.png":[512,896],"studio/lotus-vertical.png":[512,896],"studio/lotus-horizontal.png":[512,896],"studio/fish-flat.jpg":[1471,2816],"studio/pear-original.jpg":[1400,2400],"studio/pear-flat.jpg":[1536,2634],"studio/crane-original.jpg":[1367,2400],"studio/crane-flat.jpg":[1530,2688],"studio/lotus-flat.jpg":[1472,2760],"studio/white-original.jpg":[1500,1420],"studio/white-flat.jpg":[2080,1968],"studio/lines-flat.jpg":[2031,2016],"studio/stone-flat.jpg":[2111,1984],"studio/flower-original.jpg":[814,1500],"studio/flower-flat.jpg":[1491,2752],"studio/img8053-original.jpg":[1500,1421],"studio/img8053-flat.jpg":[2080,1970],"studio/img8065-original.jpg":[1500,1394],"studio/img8065-flat.jpg":[2099,1952],"studio/painted-01.webp":[1200,1200],"studio/fired-01.webp":[1200,1200],"studio/painted-02.webp":[1200,1200],"studio/fired-02.webp":[1200,1200],"studio/painted-03.webp":[1200,1200],"studio/fired-03.webp":[1200,1200],"studio/painted-04.webp":[1200,1200],"studio/fired-04.webp":[1200,1200],"studio/painted-06.webp":[1200,1200],"studio/fired-06.webp":[1200,1200],"studio/painted-07.webp":[1200,1200],"studio/fired-07.webp":[1200,1200],"studio/painted-08.webp":[1200,1200],"studio/fired-08.webp":[1200,1200],"studio/stones-weight-high.png":[512,512],"studio/stones-weight-low.png":[512,512],"studio/stones-uniform.png":[512,512],"studio/stones-overlap.png":[512,512],"studio/stones-noise.png":[512,512],"studio/stones-patches.png":[512,512]});
  const measurements = 'assets/authorship/measurements.json';
  const archive = 'https://sophia-yang-926.github.io/authorship-in-the-making/';
  const tech = archive + 'technical/';
  const regions = [
    ['Whole image', '15.45%', '15.60%', '+0.15', 'The two images have almost the same proportion of dark pixels overall.'],
    ['Center', '26.80%', '34.24%', '+7.44', 'The center grows darker where the long curve of the fish meets a pale field.'],
    ['Lower center', '34.21%', '24.88%', '−9.33', 'The lower center loses dark areas. It includes the green and pale shapes below the fish.']
  ];
  const changes = [
    ['Strength', 'swan-weight.png', 'Reference strength 0.55', 'The ochre and magenta feathers form a broad band beside the head. I lowered the reference strength from 0.80 to 0.55.', '35.27%', '−0.49'],
    ['Mode', 'swan-mode.png', 'Style transfer mode', 'A large pink wing fills the right half. I switched IP-Adapter from linear to style transfer mode.', '48.06%', '−0.47'],
    ['Guide', 'swan-guide.png', 'Different edge guide', 'The blue and white head breaks into angular shapes. I replaced the earlier composition guide with edges from the color-corrected study.', '40.32%', '−0.29'],
    ['Prompt', 'swan-text.png', 'Earlier wording', 'The marks near the eye change, while the rows of feathers stay in place. I used the earlier positive prompt.', '17.70%', '+0.30']
  ];
  const marks = [[174,194,302,242],[273,252,332,509]].map(([x,y,r,b]) =>
    `<i aria-hidden="true" class="am-sample" style="left:${100*x/512}%;top:${100*y/896}%;width:${100*(r-x)/512}%;height:${100*(b-y)/896}%"></i>`
  ).join('');
  const choices = (kind, label, items, selected) => `<div class="am-switch" role="group" aria-label="${label}">${items.map(([name],i)=>
    `<button type="button" data-am-${kind}="${i}" aria-pressed="${selected===i}">${name}</button>`
  ).join('')}</div>`;
  const regionInfo = ([name, a, b, delta, detail]) => `
    <dl class="am-values" aria-label="${name}">
      <div><dt>Original</dt><dd>${a}</dd></div>
      <div><dt>Color study</dt><dd>${b}</dd></div>
      <div><dt>Change in points</dt><dd>${delta}</dd></div>
    </dl>
    <p>${detail}</p>`;
  const swanInfo = ([,,,detail,share,mean]) => `<p>${detail}</p>
    <p>Lightness changed by at least 10 L* at <strong>${share} of pixel positions</strong>. Mean lightness shifted by ${mean} L* across the image.</p>`;
  const chapter = (number, html) => {
    const [id,title] = chapters[number-1];
    return `<section id="${id}" class="story-section case-chapter nm-chapter am-chapter" aria-labelledby="${id}-title">
      <h2 id="${id}-title"><span aria-hidden="true">0${number}</span>${title}</h2>
      ${html}
    </section>`;
  };

  const renderPlate = (e, name, label, alt, extra='', eager=false) => {
    const existing = name.startsWith('p3-');
    const src = existing ? 'assets/cases/'+name+'.webp' : 'assets/authorship/'+name;
    const [w,h] = existing ? originalSizes[src] : dimensions[name];
    return `<figure class="case-figure am-figure">
      <button type="button" class="am-image" data-am-image aria-label="Enlarge ${e(label)}">
        <img src="${src}" width="${w}" height="${h}" alt="${e(alt)}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async">${extra}
      </button><figcaption>${e(label)}</figcaption>
    </figure>`;
  };
  const fishA = ['studio/fish-a.png','Proposal A','A dark pod filled with pink ovals floating in blue-green water.'];
  const fishB = ['studio/fish-b.png','Proposal B','A dark fish with patches of warm orange suspended over a pale pool.'];
  const revision = ['studio/fish-revised.png','After my feedback','Blue and orange fish interlock in turquoise water above two trailing pink spots.'];
  const cover = e => `<div class="am-plates am-cover">
    ${renderPlate(e,'studio/fish-original.jpg','Little Fish · Original painting','An arc of coral and pink brushstrokes in a dark curve above green water.','',true)}
    <div class="am-revision-view">
      <div aria-live="polite">${renderPlate(e,...revision,'',true)}</div>
      ${choices('stage','Right image of Little Fish',[['First proposal'],['Revised']],1)}
    </div>
  </div>`;

  function body({e, external, studyExplorer}) {
    const p = PROJECTS.authorship;
    const plate = (...args) => renderPlate(e, ...args);
    const pict = (cls, rows) => `<div class="am-plates ${cls}">${rows.map(row=>plate(...row)).join('')}</div>`;
    const band = (label,items) => `<div class="am-settings"><span>${label}</span><dl>${items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`;
    const more = (text,html) => `<details class="am-more"><summary>${text}</summary><div>${html}</div></details>`;

    const studies = [
      ["Little Fish", "studio/fish-original.jpg", "studio/fish-flat.jpg", "Training"],
      ["Pear Blossoms", "studio/pear-original.jpg", "studio/pear-flat.jpg", "Training"],
      ["Cranes", "studio/crane-original.jpg", "studio/crane-flat.jpg", "Held out"],
      ["Lotus Leaves", "lotus-source.jpg", "studio/lotus-flat.jpg", "Training"],
      ["White Blossoms", "studio/white-original.jpg", "studio/white-flat.jpg", "Training"],
      ["Lines, Planes & Curved Bands", "lines-o.jpg", "studio/lines-flat.jpg", "Training"],
      ["Colored Stones", "studio/stones-original.jpg", "studio/stone-flat.jpg", "Development"],
      ["Red-Orange Lilies", "studio/flower-original.jpg", "studio/flower-flat.jpg", "Training"],
      ["Peonies & Teal Leaves", "studio/img8053-original.jpg", "studio/img8053-flat.jpg", "Training"],
      ["Fruit & Curved Forms", "studio/img8065-original.jpg", "studio/img8065-flat.jpg", "Development"]
    ];
    const kilnPairs = [
      ["studio/painted-01.webp", "studio/fired-01.webp"],
      ["studio/painted-02.webp", "studio/fired-02.webp"],
      ["studio/painted-03.webp", "studio/fired-03.webp"],
      ["studio/painted-04.webp", "studio/fired-04.webp"],
      ["painted-05.webp", "fired-05.webp"],
      ["studio/painted-06.webp", "studio/fired-06.webp"],
      ["studio/painted-07.webp", "studio/fired-07.webp"],
      ["studio/painted-08.webp", "studio/fired-08.webp"]
    ];
    const workflow = [
      ['am-studies','Read','Identify a relationship I want to carry forward.','Painting & color study',['studio/stones-original.jpg']],
      ['authorship-directions','Propose','Keep the subject or move a visual idea into a new setting.','Gemini · Composition',['studio/lotus-vertical.png','studio/lotus-horizontal.png']],
      ['am-render','Generate','Control the reference and layout separately.','ComfyUI · SD 1.5',['stones-09.png']],
      ['authorship-workbench','Compare','Choose a detail before looking at measurements.','Blind comparison',['studio/lotus-a.png','studio/lotus-b.png']],
      ['authorship-revision','Revise','Protect one part while redrawing another.','Masks & guides',['studio/fish-a.png','studio/fish-revised.png']],
      ['authorship-clay','Repaint','Recompose for clay and respond to firing.','Underglaze & kiln',['fired-05.webp']]
    ];
    const index = (i) => String(i+1).padStart(2,'0');
    const studyRow = i => {
      const [title,painting,flat,split] = studies[i];
      return `<div class="am-series-copy"><h4>${e(title)}</h4><p class="am-note">Initial LoRA &nbsp;·&nbsp; ${e(split)}</p></div>
        ${pict('am-series-images',[
          [painting,'My painting','Original painting, '+title+'.'],
          [flat,'Gemini color study','A flat color interpretation of '+title+'.']
        ])}`;
    };
    const seriesButton = (kind,i,src,title,active) => {
      const [width,height]=dimensions[src];
      return `<button type="button" data-am-${kind}="${i}" aria-label="${e(title)}" aria-pressed="${i===active}">
        <img src="assets/authorship/${src}" width="${width}" height="${height}" loading="lazy" alt="">
        <span>${index(i)}</span>
      </button>`;
    };
    const tileNames = ['Lilies and color planes','Blue landscape','Flowers across blue bands','Fish and green planes','Flowers and a vessel','Lines and color fields','Leaves and looping lines','Flowers and a red grid'];
    const tileRow = i => `<div class="am-series-copy"><h4>${tileNames[i]}</h4></div>`+pict('am-two',[
      [kilnPairs[i][0],'Tile '+index(i)+' · Before glaze','Hand-painted underglaze on ceramic tile '+index(i)+'.'],
      [kilnPairs[i][1],'Tile '+index(i)+' · After firing','Glaze-fired ceramic tile '+index(i)+'.']
    ]);
    const sequence = `
      <header class="nm-part">
        <h3>Where my decisions enter</h3>
        <p>A new composition can surprise me and still lose the one line I care about. I built a way to trace who suggested a change, what the model did and what I chose to carry forward. Choose a step to see an example.</p>
      </header>
      <ol class="am-path" aria-label="From painting to clay">
        ${workflow.map(([id,title,action,tools,images])=>`<li>
          <button type="button" data-scroll="${id}" aria-controls="${id}">
            <span class="am-scenes" aria-hidden="true">${images.map(name=>`<img src="assets/authorship/${name}" alt="" width="${dimensions[name][0]}" height="${dimensions[name][1]}" loading="lazy" decoding="async">`).join('')}</span>
            <span class="am-destination">${title}</span>
          </button>
          <p>${action}</p><span>${tools}</span>
        </li>`).join('')}
      </ol>
      <div class="am-loops am-columns">
        <div><h4><a href="#project/authorship/models">What could the model learn?</a></h4><p>I trained a personal LoRA and tested it against the same model with the adapter off. This let me separate the contribution of training from the influence of a reference image.</p></div>
        <div><h4><a href="#project/authorship/revision">What could I direct?</a></h4><p>I could also change a proposal without retraining. I linked feedback to a specific version and region, then checked whether the next image respected that boundary.</p></div>
      </div>`;
    const collection = `<div class="am-space am-collection" id="am-studies">
      <div>
        <h3>Ten paintings, ten color studies</h3>
        <p>I wrote instructions for Gemini to simplify the brush texture without losing independent lines or places where one color shows through another. I checked each study against its source.</p>
        <p>I looked at <strong>color, line, layers, composition, form and surface</strong>. Where does a stroke cross a color boundary? Can I find another example, or an exception?</p>
        <div class="am-index am-study-index" role="group" aria-label="Explore ten original paintings">
          ${studies.map(([title,src],i)=>seriesButton('study',i,src,title,6)).join('')}
        </div>
        <p class="am-note">Select a painting to see its translation. The label refers to the original’s role in my first training experiment.</p>
      </div>
      <div data-am-collection aria-live="polite" aria-atomic="true">${studyRow(6)}</div>
    </div>`;
    const kiln = `<div class="am-collection am-kiln am-space">
      <div><h3>Eight tiles, two states</h3><p>I photographed each tile before glazing and after firing. Choose a tile and follow one color through both photographs.</p>
        <div class="am-index am-tile-index" role="group" aria-label="Explore eight ceramic tiles">
          ${kilnPairs.map(([,src],i)=>seriesButton('tile',i,src,'Tile '+index(i)+' · '+tileNames[i],0)).join('')}
        </div>
      </div>
      <div data-am-kiln aria-live="polite" aria-atomic="true">${tileRow(0)}</div>
    </div>`;
    const trials = [
      ['Strength','Lowering the weight','I loaded the same 1,300-update adapter twice. At the lower strength the long marks reappeared. Some were also visible with the adapter switched off.','weight-high','LoRA at 1.85','weight-low','LoRA at 0.65'],
      ['Overlap','Changing the loss','I used 12 views of five paintings. Both branches started at 1,300 updates. One weighted every location equally. The other combined the whole image (50%), selected areas (30%) and neighborhood averages (20%).','uniform','48 updates · Uniform','overlap','48 updates · Weighted'],
      ['Local color','Looking beneath the lines','I trained two new adapters from the same starting weights. Each saw seven paintings, one full view and one detail per painting, eight times. Both used Min-SNR weighting. In the second, I also measured lightness and color differences in decoded patches.','noise','112 updates · Noise prediction','patches','112 updates · Added patch loss']
    ];
    const trialCopy = i => `<h4>${trials[i][1]}</h4><p>${trials[i][2]}</p>`;
    const trialImages = i => pict('am-three am-weights',[
      ['stones-source.png','Reference','Colored Stones input with fine diagonal marks on changing colors.'],
      ...[3,5].map(k=>['studio/stones-'+trials[i][k]+'.png',trials[i][k+1],'Colored Stones study with '+trials[i][k+1].toLowerCase()+'.'])
    ]);

    const language = chapter(1, `
      ${sequence}
      <div class="am-space">
      <header class="nm-part">
        <h3>The edit that erased my lines</h3>
        <p>In my paintings, I often let a line slip past the edge of a color. When I asked Gemini to open an elongated contour, it also erased the delicate hatching beside it. I realized I could recognize a mark I wanted to keep more easily than I could describe it in advance.</p>
      </header>
      <div class="am-origin">
        ${plate('p3-blue-horizontal','Before the edit','Three dark blue bands and clusters of fine lines over a field of pink, turquoise and yellow.')}
        <div>
          ${pict('am-three am-tight',[
            ['p3-gemini-detail','Gemini edit','The contour opens, taking the fine lines with it.'],
            ['p3-edit-mask','My edit mask','White marks the area where I let the revision through.'],
            ['p3-composite-detail','Hatching restored','Fine dark lines cross the lower edge of the open contour.']
          ])}
          <p class="am-note">Detail of the lower left. White lets the revision through. The rest comes from the earlier version.</p>
        </div>
      </div>
      <div class="am-columns am-small-space">
        <div><h4>Keeping a mark</h4><p>I brought the two versions into ComfyUI. A mask let me take the opening from one and the surrounding strokes from the other. I integrated masked compositing into the workbench.</p></div>
        <div><h4>Following a decision</h4><p>In the studio, I can paint over a mark and lose the reason it was there. In the workbench, I can return to a version and compare the change I requested with the one I got.</p></div>
      </div>
      ${more('See the painting behind this study',pict('am-two am-blue',[
        ['p3-blue-original','Original painting','The source painting for the study of blue bands.'],
        ['p3-blue-horizontal','Composition before the edit','Dark diagonal bands cross overlapping washes of color.']
      ]))}
      </div>
      ${collection}
      ${more('Inspect a color study by region',`
        <div class="am-pair am-reader" data-area="2">
        ${pict('am-two',[
          ['studio/fish-original.jpg','Original fish painting','A curved fish with a patchwork of pink and brown above tangled green brushstrokes.','<i class="am-focus" aria-hidden="true"></i>'],
          ['fish-c.jpg','Color study 01B','A flat translation with coral patches, a dark arc and green forms below the fish.','<i class="am-focus" aria-hidden="true"></i>']
        ])}
        <div>
          <h4>Where did the dark color go?</h4>
          <p>I divided both images into nine areas. Compare the whole image with two of those areas to see how the share of dark pixels changes.</p>
          ${choices('area','Area of the painting',regions,2)}
          <div data-am-readout aria-live="polite" aria-atomic="true">${regionInfo(regions[2])}</div>
          <p class="am-note">Recorded in the local workbench. I counted pixels below 35 on the CIELAB lightness scale (L*) in previews up to 1,024 pixels on the long side.</p>
        </div>
      </div>
        <div class="am-links">${external(archive+'results/#fish','Browse the painting series')}${external(measurements,'Open the measurements')}</div>`)}
    `);

    const directions = chapter(2, `
      <header class="nm-part">
        <h3>Two directions from Lotus Leaves</h3>
        <p>How far could a painting travel and still feel familiar? One version of <em>Lotus Leaves</em> held my eye in the center. I pointed out the problem and let Gemini propose new layouts from the painting and its color study.</p>
      </header>
      ${pict('am-lotus-study',[
        ['lotus-source.jpg','Original painting','Dark rippling lines, teal patches and pale leaves on a brushed gray ground.'],
        ['lotus-c.jpg','Flat color study','Pale leaf shapes and teal bands crossed by dark contours.'],
        ['studio/lotus-vertical.png','Vertical exploration','White strokes wrap around green forms in staggered groups on an olive ground.'],
        ['studio/lotus-horizontal.png','Horizontal exploration','Thin lines stretch over scattered ochre and green shapes in a misty gray field.']
      ])}
      <div class="am-columns am-small-space">
        <div><h4>Vertical exploration</h4><p>I stay with a subject and vary its composition. Here I could still pick out leaves, little dots and broken lines, even as the clusters moved apart.</p></div>
        <div><h4>Horizontal exploration</h4><p>I take a visual relationship into a different setting. The lines crossing patches of color now suggested a landscape to me. I recognized both directions without labels and liked both studies.</p></div>
      </div>
      <p class="am-note">Vertical and horizontal describe the development of an idea. Both canvases are upright. I classify each result separately from the direction the model proposed.</p>
      ${more('Who first proposed Rain Street?',`<div class="am-pair">
        <div><h4>Tracing an idea</h4><p>In an earlier trial, ChatGPT proposed the umbrellas and wrote the layout script and prompt outside my workbench. I liked the result, but the generation record left out the origin of the idea. I began saving the proposal, its source and my response alongside each run.</p></div>
        ${pict('am-rain',[
          ['lotus-leaves.png','Earlier leaf study','Leaves part on either side of a dark channel traversed by fine lines.'],
          ['rain-street.png','Rain Street','Pale umbrellas above orange and blue pavement crossed by oblique white lines.']
        ])}
      </div>`)}
      ${more('Compare two changes to the lilies',`<div class="am-pair">
        <div>
          <h3>Opening the space behind a flower</h3>
          <p>In the lilies, breaking the arc of the vase lets a pale area continue behind the flowers. Adding a broad leaf draws the blooms together. I kept both ideas in my notes and left the final composition open.</p>
        </div>
        ${pict('am-lilies',[
          ['flower-c.jpg','Color study','Red-orange lilies, dark leaves and a curved vase over a pale background.'],
          ['flower-arc.png','Broken arc','An open curve lets the pale ground continue behind two blooms.'],
          ['flower-leaf.png','Added leaf','A broad olive leaf turns down the right side of the flowers.']
        ])}
      </div>`)}
      ${more('Follow a new branch through the fruit studies',`<div class="am-pair">
        <div><h4>A proposal becomes the next starting point</h4><p>I saved a horizontal change to the fruit painting and used that version as the source of a vertical study. Select each stage to follow the branch.</p></div>
        ${studyExplorer()}
      </div>`)}
    `);

    const models = chapter(3, `
      <header class="nm-part">
        <h3>Could I teach a model my visual language?</h3>
        <p>To learn relationships across paintings, I trained a <strong>rank-4 LoRA</strong>, a small set of additional weights for Stable Diffusion 1.5. I captioned seven paintings for training, set aside two for development and held one out for a separate check.</p>
      </header>
      ${band('First training run',[['Model','SD 1.5'],['Trainable parameters','797,184'],['Updates','120']])}
      ${pict('am-four',[
        ['p3-lora-base','Base model','Still life before loading the adapter.'],
        ['p3-lora-40','40 updates','Still life with the first saved adapter.'],
        ['p3-lora-80','80 updates','Still life after eighty training updates.'],
        ['p3-lora-120','120 updates','Yellow fruits have grown longer and closer together above the table edge.']
      ])}
      <p class="am-note">With the prompt and starting noise fixed, the fruit lengthened and touched. The table edge stayed level.</p>
      <div class="am-space">
        <h3>How the training changed</h3>
        <p>I kept the base model frozen and updated only the adapter in its attention layers. The model saw a caption and a noisy version of a painting and learned to predict the added noise. A caption could mention transparency without showing which layer of paint lay underneath.</p>
        <div class="am-train">
          <div><h4>Duration and captions</h4><p>I compared the initial 120 updates with a 480-update run on the same seven works. I also tested captions describing relationships between marks and colors at 120 and 360 updates.</p></div>
          <div><h4>One continuous run</h4><p>A separate five-stage run expanded from seven whole paintings to <strong>17 originals and 44 distinct views</strong>. I added crops of hatching, color transitions and structural details. The fifth stage ended at 1,300 updates.</p></div>
          <div><h4>Two paired tests</h4><p>I continued the 1,300-step weights along two branches for 48 updates each. I then trained two fresh adapters for 112 updates each, comparing noise prediction with an added check on local lightness and color.</p></div>
        </div>
      </div>
      ${more('Trace the five stages of the 1,300-update run',`
        <table class="am-table am-stages">
          <caption>Training inputs in each stage. The same painting can appear in multiple stages.</caption>
          <thead><tr><th scope="col">What I added or emphasized</th><th scope="col">Works</th><th scope="col">Views</th><th scope="col">Updates</th></tr></thead>
          <tbody>
            <tr><th scope="row">Whole images and captions</th><td>7</td><td>7</td><td>360</td></tr>
            <tr><th scope="row">Line and hatching details</th><td>7</td><td>17</td><td>+300</td></tr>
            <tr><th scope="row">Local color relationships</th><td>7</td><td>15</td><td>+200</td></tr>
            <tr><th scope="row">Eight additional paintings</th><td>15</td><td>23</td><td>+200</td></tr>
            <tr><th scope="row">Structure and overlapping forms</th><td>8</td><td>17</td><td>+240</td></tr>
          </tbody>
        </table>
        <p class="am-note">The split in chapter 01 applies to the first experiment. Fruit &amp; Curved Forms later entered the structural stage. Colored Stones and Cranes stayed out of this training run.</p>
        <p class="am-note">The first stage used a maximum edge of 512 pixels. The next four used 448. I counted each combination of a source painting and a crop once across all five stages.</p>`)}
      ${more('Why I discarded my first ComfyUI comparison',`
        <p>I developed the training scripts with coding assistance. I used Python, PyTorch, Diffusers and PEFT to train small matrices in the attention layers. ComfyUI reported “lora key not loaded.” I excluded those outputs, matched the Diffusers names to ComfyUI, restored the scaling values and verified all 256 tensors before running the comparison again.</p>
        <div class="am-links">${external(tech+'#code','Training program')}${external(tech+'convert_for_comfy.py','Weight conversion code')}</div>`)}
      <div class="am-space">
        <h3>What carried the lines in Colored Stones?</h3>
        <p>I hid the settings of <strong>12 images</strong> made with four combinations of controls and three random seeds. Image 09 caught my eye. It used IP-Adapter Plus for the image reference and ControlNet for the edges. My personal LoRA was off.</p>
        <p>I ran each control on its own. The image reference alone carried some of the diagonal marks at the top. Adding the edge guide sharpened the divisions and made the color beneath those lines more uniform.</p>
      </div>
      ${pict('am-five am-small-space',[
        ['stones-source.png','Painting input','Blue and yellow bands with hatching crossing shifts in the painted ground.'],
        ['stones-edges.png','Canny edge map','A black and white edge map of the painting input.'],
        ['stones-ip.png','IP-Adapter only','Yellow and blue fields divided by a dark vertical band with diagonal marks above.'],
        ['stones-control.png','ControlNet only','The edge guide gives rise to an outlined landscape in horizontal panels.'],
        ['stones-09.png','Image 09 with both controls','Dark rising bands and diagonal lines cross a more uniform blue and yellow ground.']
      ])}
      <p class="am-note">Seed 806423, LoRA off. I made the two single-control images after reviewing the original twelve.</p>
      <div class="am-space am-adapter">
        <h3>What did the adapter contribute?</h3>
        <p>Compare the fine lines across the upper edge of <em>Colored Stones</em>. I held the image reference, edge guide and starting noise fixed within each pair.</p>
        <div class="am-pair am-lab-reverse am-small-space">
          <div>
            ${choices('trial','Compare LoRA experiments',trials,2)}
            <div aria-live="polite" data-am-trial-copy>${trialCopy(2)}</div>
            <p class="am-note">Seed 806423 · IP-Adapter 0.60 · ControlNet 0.40</p>
          </div>
          <div data-am-results aria-live="polite">${trialImages(2)}</div>
        </div>
        <p><strong>Why I paused training.</strong> The diagonal lines returned in several versions, yet much of the color beneath them collapsed into blue. I kept the images I valued from training and turned the adapter off for my feedback experiments. I wanted to control a relationship in one picture directly.</p>
      </div>
      <div class="am-space" id="am-bowl">
        <h3>Choosing a composition for clay</h3>
        <p>I wanted a horizontal study that could change the subject and still feel related to my flowers. A coding assistant suggested a shallow bowl and prepared its layout guide. I supplied the painting itself as a reference. It was outside my original training set.</p>
      </div>
      <div class="am-bowl am-small-space">
        ${pict('am-two',[
          ['p3-reference-020','Reference weight 0.20','A composition of flowers and a shallow vessel with weaker image guidance.'],
          ['p3-reference-035','0.35 · My choice, S1','The selected arrangement of pink flowers around an oval rim.']
        ])}
        <div><h4>How much of the painting should remain?</h4>
          <p>I held the prompt, layout, seed and model fixed. At <strong>0.35</strong> I could see blue shading inside the green leaves and a brighter yellow inside the bowl. I chose this version, S1, and took it into <a class="am-inline" href="#project/authorship/clay">Tile 05</a>.</p>
          <p class="am-note">S1 used my 120-update LoRA in ComfyUI with a separate layout guide and the original painting as inputs.</p>
          ${band('S1',[['LoRA','0.60'],['ControlNet','0.65'],['Steps','24'],['CFG','7'],['Seed','112916']])}
        </div>
      </div>
      ${more('Compare four levels of image guidance',`
        <p>In this bowl study, IP-Adapter supplied a visual reference while the text and a separate bowl guide stayed active. The 0.20 and 0.35 images are independent renders from the same starting noise.</p>
        ${pict('am-four am-small-space',[
          ['p3-reference-0','Reference weight set to 0.00','Bowl study with the image reference turned off.'],
          ['p3-reference-020','Low reference weight of 0.20','Bowl study with a low image weight.'],
          ['p3-reference-035','My chosen weight of 0.35','Shallow bowl with flowers against a pink ground.'],
          ['p3-reference-100','Default weight of 1.00','Floral bowl study at the default weight.']
        ])}
        <div class="am-links">${external(tech+'#comparisons','View the saved comparisons')}</div>`)}
    `);

    const workbench = chapter(4, `
      <header class="nm-part">
        <h3>What makes a color pop?</h3>
        <p>I had asked for yellow and orange accents in a variation of <em>Lotus Leaves</em>. Try the comparison I built into the workbench. The images come from saved runs. You can make your own choice before seeing my notes.</p>
      </header>
      <div class="am-lab" data-focus="0">
        <div>
          ${pict('am-three am-tight am-lotus-row',[
            ['studio/lotus-reference.png','Starting image','Long, wavering bands of green and brown meet a cluster of rounded forms.'],
            ['studio/lotus-a.png','A','The first color variation of the wavy bands and lower cluster.'],
            ['studio/lotus-b.png','B','The second color variation of the same vertical composition.']
          ])}
          ${choices('focus','Compare the same region',[['Full view'],['Top detail'],['Bottom detail']],0)}
        </div>
        <div class="am-choice">
          <h4>Which would you keep?</h4>
          <p>Notice where you looked first and where your eye went next.</p>
          ${choices('pick','Which would you keep?',[['A'],['B'],['Both'],['Neither'],['Unsure']],-1)}
          <button type="button" data-am-reveal aria-expanded="false" aria-controls="am-observation" class="am-action">See my choice</button>
          <p class="am-note" data-am-privacy>This comparison runs in your browser. Your answer stays on this page.</p>
          <div id="am-observation" hidden>
            <p><strong>I chose B.</strong> A flicker of yellow near the top answered the yellow below. My eye moved back and forth, then lingered among the smaller orange marks at the bottom.</p>
            <dl class="am-values am-counts" aria-label="Pixels changed from the starting image">
              <div><dt>Area changed in A</dt><dd>2.54%</dd></div>
              <div><dt>Area changed in B</dt><dd>1.85%</dd></div>
            </dl>
            <p>Fewer pixels changed in B. What I called a “pop” of color depended on where it returned.</p>
            <button type="button" class="am-restart" data-am-reset>Look again</button>
          </div>
        </div>
      </div>
      ${more('How I measured the accents',`
        <div class="am-columns">
          <div><h4>Where the changes fell</h4><p>I counted pixels with a different RGB value from the same starting image in three horizontal bands. A changed only at the bottom. B reached all three bands.</p>
          <p class="am-note">The two edits took different paths to get here. These counts describe the pictures. They cannot isolate a cause for my preference.</p></div>
          <table class="am-table am-first-line"><caption>Changed pixels in each third</caption><thead><tr><th scope="col">Region</th><th scope="col">A</th><th scope="col">B</th></tr></thead>
          <tbody><tr><th scope="row">Top</th><td>0</td><td>1,308</td></tr><tr><th scope="row">Middle</th><td>0</td><td>527</td></tr><tr><th scope="row">Bottom</th><td>11,646</td><td>6,651</td></tr></tbody></table>
        </div>`)}
      <div class="am-space">
        <h3>From a comment to a new proposal</h3>
        <p>My first web prototype could save my comments but could not act on them. I split the exchange with Gemini into two rounds. It first describes what it sees. Only then do I introduce my judgment.</p>
        <div class="am-steps am-process">
          <div><h4>01 &nbsp; Observe</h4><p>I pass the painting, color study and current draft to Gemini in the browser. It looks for relationships and exceptions before it sees my feedback.</p></div>
          <div><h4>02 &nbsp; Propose</h4><p>Gemini takes my selected notes and proposes an editable prompt and layout. I bring both back by hand from its web interface.</p></div>
          <div><h4>03 &nbsp; Render and check</h4><p>I edit, reject or run the proposal. A note can apply once, follow this work until I withdraw it, or stay private.</p></div>
        </div>
      </div>
      ${more('How the workbench evolved',`<div class="am-evolution am-tools">
        <h3>From a conversation to a tool</h3>
        <p>My first Gemini instructions described what to preserve. They worked for trying out ideas, but I could ask for a change to the water and get a different fish. I needed to control several things independently.</p>
        <dl>
          <div>
            <dt>Separating style and structure</dt>
            <dd>I moved generation into ComfyUI. The painting could guide color and surface through IP-Adapter while a separate edge map guided the layout through ControlNet. I could change the strength of one without redrawing the other.</dd>
          </div>
          <div>
            <dt>Recording where an idea came from</dt>
            <dd>My first web prototype stored the image, prompt, settings and parent version. Four runs went from the browser to a local renderer and back. But a layout could still come from a separate conversation. I added a place to inspect its source and edit the proposal before running it.</dd>
          </div>
          <div>
            <dt>Making a choice actionable</dt>
            <dd>Saving a review left the next prompt unchanged. I linked the words I wanted to reuse to a particular draft. A local revision can now carry an editable region and a guide. I can compare the new result with that draft or return to an earlier one.</dd>
          </div>
        </dl>
      </div>`)}
      <div class="am-space" id="am-render">
        <h3>How I separated the controls</h3>
        <p>I connected my React interface to ComfyUI through a local Python bridge. I can vary three inputs independently and see which choice changed a result.</p>
        <div class="am-steps am-process">
          <div><h4>Image reference</h4><p>CLIP Vision encodes a painting or color study. IP-Adapter Plus passes visual features into the model. I can adjust its influence.</p></div>
          <div><h4>Spatial guidance</h4><p>The workbench converts the proposed positions into a guide. Canny extracts its edges and ControlNet steers the arrangement of forms.</p></div>
          <div><h4>Local control</h4><p>I can select whole color regions or a custom area. A noise mask limits sampling. I soften its inner edge and composite the result back onto the source.</p></div>
        </div>
        ${band('Little Fish · Revised run',[['Seed','112916'],['Euler','16 steps'],['CFG','6'],['IP-Adapter','0.60'],['ControlNet','0.50'],['Denoise','0.86'],['LoRA','Off']])}
      </div>
      ${more('How I checked placement, emphasis and version history',`
        <div class="am-steps">
          <div><h4>Position</h4><p>In all four same-seed comparisons, enabling ControlNet improved the match to the intended edges. Across three seeds, 12 of 12 results matched their own guide better than the alternative within four pixels. At eight pixels, 11 of 12 did.</p></div>
          <div><h4>Visual emphasis</h4><p>I measured local contrast at three scales and inspected its distribution across nine areas. I used a strong center reading as a reason to look again. It cannot tell me where a viewer looked.</p></div>
          <div><h4>Provenance</h4><p>I saved each parent, reference, prompt, seed and workflow. SHA-256 fingerprints let me distinguish two files that shared a name. Repeating the settings can still yield different pixels.</p></div>
        </div>`)}
      ${more('Compare a swan with the Empty Theater study',`
        ${pict('am-three',[
        ['lines-o.jpg','Lines, Planes & Curved Bands','An original painting of layered pink and green fields crossed by fine curving lines.'],
        ['lines-c.jpg','Color study 01B','Fine hatching and looping contours cross several planes of color.'],
        ['swan-theatre.png','Horizontal study for Empty Theater','A horizontal study where arcs and tiers surround an open central space.']
      ])}
      <div class="am-columns am-small-space">
        <div><h4>Up close</h4><p>I looked at how short and long strokes interweave. Near the eye, beak and neck I wanted denser hatching at turns and breaks in the contour elsewhere.</p></div>
        <div><h4>From a distance</h4><p>I kept the curved tiers in <em>Empty Theater</em>. In the vertical studies, I wanted to trace each of two heads back to its body and see where the wings met the shoulders. All seven versions fell short.</p></div>
      </div>`)}
      <div class="am-space" id="authorship-swan">
        <h3>Testing one condition at a time</h3>
        <p>None of the seven swan studies convinced me that the heads, necks and wings connected. Compare five saved versions by changing one condition on the right. I used the same color-corrected reference and seed, with personal LoRA off.</p>
      </div>
      <div class="am-swan am-small-space">
        <div class="am-plates am-two">
          ${plate('swan-base.png','Starting strength of 0.80','A blue-crowned bird beside rows of scalloped feathers over pink and green shapes.')}
          ${plate(changes[0][1],changes[0][2],changes[0][3])}
        </div>
        <div>
          ${choices('change','Compare one generation condition',changes,0)}
          <div data-am-swan-info aria-live="polite" aria-atomic="true">${swanInfo(changes[0])}</div>
          <p class="am-note">Seed 461204. A shape moving across the image also changes the pixel readings. I still judge the anatomy by eye.</p>
        </div>
      </div>
      <div class="am-links">${external(p.links[0].url,'Earlier web prototype')}${external(tech,'Code and workflows')}</div>
    `);

    const local = chapter(5, `
      <header class="nm-part" id="authorship-fish">
        <h3>What a whole-image vote misses</h3>
        <p>In <em>Little Fish</em>, I liked the water in A. The shapes floating in it looked like a plate of dumplings. I wanted to keep the water and redraw the fish.</p>
      </header>
      <div class="am-lab am-fish-box">
        ${pict('am-fish-row am-tight',[['studio/fish-original.jpg','My painting','A loose coral form above green brushstrokes.'],fishA,fishB])}
        <div>
          <h4>One image, two decisions</h4>
          <p>I recorded my first impression before looking at the numbers. The two pictures have almost the same overall color spread. Measuring inside and outside separately brought a difference into view.</p>
          <table class="am-table">
            <caption>Color spread in the first pair</caption>
            <thead><tr><th scope="col">Area</th><th scope="col">A</th><th scope="col">B</th></tr></thead>
            <tbody>
              <tr><th scope="row">Whole image</th><td>19.98</td><td>19.72</td></tr>
              <tr><th scope="row">Outer 15%</th><td>20.30</td><td>17.16</td></tr>
              <tr><th scope="row">Interior</th><td>18.71</td><td>21.38</td></tr>
            </tbody>
          </table>
          <p class="am-note">I measured the spread of a* and b* values in CIELAB. A had more variation at the edges and B in the interior. This pattern disappeared with two other seeds.</p>
        </div>
      </div>
      <div class="am-space">
        <h3>Why one revision took two passes</h3>
        <p>A full redraw lost the water. The first masked edit protected the water but left the fish inside a single shell. I showed Gemini the result. It revised both the wording and the structural guide. I started again from A with the same seed and mask. This time the fish separated.</p>
      </div>
      <div class="am-lab am-small-space am-repair">
        ${pict('am-three am-tight',[fishA,['studio/fish-first-pass.png','First local edit','A dark outline still encloses orange oval shapes.'],revision])}
        <div>
          ${pict('am-three am-tight',[
            ['studio/fish-guide-1.png','First guide','First set of ten structural paths for the subject.'],
            ['studio/fish-guide-2.png','Revised guide','Ten revised paths for the interlocking fish.'],
            ['studio/fish-mask.png','Shared mask','The white area allows edits. Black protects the source pixels.']
          ])}
          <h4 class="am-space">What stayed fixed?</h4>
          <p>White marks the editable area. In each local edit, <strong>all 347,182 pixels outside it stayed identical</strong> to A. The mask follows the form. The color measurement above uses a rectangular border.</p>
          <button type="button" class="am-toggle" data-am-mask aria-pressed="false">Show the editable area</button>
        </div>
      </div>
      ${more('Compare a full redraw and a different seed',`<div class="am-lab">
        ${pict('am-three am-tight',[
          ['studio/fish-full.png','Full redraw','A full render using the first guide also changes the water.'],
          revision,
          ['studio/fish-alternate.png','Another seed','The revised guide at seed 112917 produces more abstract red shapes.']
        ])}
        <div><h4>Two checks on the edit</h4><p>With the first guide and seed 112916, a full redraw changed every pixel outside the mask. When I reran the revised local edit with seed 112917, the water held, but the fish became harder to recognize.</p><p class="am-note">Across seven local shape tests I checked the protected pixels against A. Their RGB values matched every time.</p></div>
      </div>`)}
      ${more('Compare a local color instruction with a color sample',`<div class="am-lab">
        ${pict('am-three am-tight',[fishB,
          ['studio/fish-color-text.png','Text and mask','Local color edit directed by words and a selected area.'],
          ['studio/fish-color-target.png','With swatches','Local edit with the target colors added in the same area.']
        ])}
        <div><h4>How close is close enough?</h4><p>I passed connected color regions to Gemini. It selected regions and suggested swatches. In four paired tests across two paintings, 95–99% of selected pixels moved closer to their target with swatches.</p><p class="am-note">Only 44% and 48% of the selected pixels in the two fish runs reached my chosen tolerance of ΔE76 ≤ 12. Moving toward a color still leaves room for variation.</p></div>
      </div>`)}
      ${more('Revisit the earlier water prompt test',`      <header class="nm-part">
        <h3>Changing the water changed the fish</h3>
        <p>I changed only the water description in the positive prompt. The reference image, composition guide, seed and sampling settings stayed fixed. The change also affected how much of the fish’s back appeared dark.</p>
      </header>
      <div class="am-pair am-fish">
        ${pict('am-two',[
          ['fish-v3.png','My preferred version V3','Pink-orange patches show through the long brown curve on the fish in green water.',marks],
          ['fish-v4.png','V4 for comparison','Brown fills the middle of the fish against yellow water.',marks]
        ])}
        <div>
          <h4>The pink inside the curve</h4>
          <p>Dark areas covered 15.42% of the full-resolution original. V4 came closer overall. I preferred <strong>V3</strong> because pink kept breaking through the dark curve of the back.</p>
          <table class="am-table">
            <caption>Share of pixels by area</caption>
            <thead><tr><th scope="col">Measurement</th><th scope="col">V3</th><th scope="col">V4</th></tr></thead>
            <tbody>
              <tr><th scope="row">Dark pixels in the full image</th><td>4.69%</td><td>10.01%</td></tr>
              <tr><th scope="row">Dark pixels in the samples</th><td>23.0%</td><td>52.4%</td></tr>
              <tr><th scope="row">Pink-orange pixels in the samples</th><td>67.5%</td><td>26.5%</td></tr>
            </tbody>
          </table>
          <button type="button" class="am-toggle" data-am-samples aria-pressed="false">Show sample areas</button>
          <p class="am-note">I measured two fixed rectangles on the fish in both studies. The pink-orange range estimates warm areas. The resized preview gives a slightly different reading of 15.45%.</p>
        </div>
      </div>`)}
      <div class="am-space" id="authorship-stones">
        <h3>Does this carry over?</h3>
        <p>In <em>Colored Stones</em> I wanted to keep translucent layers together with the lines crossing them. I chose A because its large shapes filled the frame. B had more sharp changes in lightness, yet it felt fragmented against a hazy ground.</p>
      </div>
      ${pict('am-four am-stones am-small-space',[
        ['studio/stones-original.jpg','My painting','Dark bands and layers of thin color with hatching across the surface.'],
        ['studio/stones-a.png','A · My choice','Large yellow and purple shapes interlock with blue blocks and diagonal marks.'],
        ['studio/stones-b.png','B','Clusters of black marks cross a diffuse blue and violet field.'],
        ['studio/stones-test.png','Revision of B · Test','A geometric revision of B with angular tan and blue fields.']
      ])}
      <p class="am-note">Adjacent pixel pairs differing by at least 12 L* made up 3.94% in A, 5.82% in B and 3.79% in the revised B. Even after this number fell, I still had to judge how the layers worked together.</p>
    `);

    const clay = chapter(6, `
      <header class="nm-part">
        <h3>Which composition would I paint again?</h3>
        <p>I chose digital studies from my vertical and horizontal explorations and painted them on round tiles. A circle gave me a new compositional problem. Which shapes should touch the rim, and which colors could I mix?</p>
      </header>
      ${pict('am-vessel am-vessel-sequence',[
        ['new_right-o.jpg','Pink & Violet Flowers','Dense clusters of pink and violet flowers in the original painting.'],
        ['new_right-s1.jpg','S1 · Horizontal study','Two flowers inside a shallow oval bowl, with a sprig above it on a pink ground.'],
        ['painted-05.webp','Tile 05 · Underglaze','Hand-painted round tile before clear glaze with muted purple, green and blue.'],
        ['fired-05.webp','Tile 05 · Fired','The fired tile has dark leaves above a bowl with a bright yellow-green center.']
      ])}
      <div class="am-columns am-small-space">
        <div><h4>From rectangle to circle</h4><p>I returned to S1, the bowl study I chose at a reference strength of 0.35. It kept the pinks and flower shapes I recognized but gave them room. I moved the flowers toward the edge, kept the rim open and mixed the colors from the underglazes I had.</p></div>
        <div><h4>What the kiln changed</h4><p>After firing, the leaves looked almost black and the yellow-green inside the bowl pulled my eye toward its center. On screen I could keep a patch of color intact. Here the kiln had moved the emphasis to a part of the painting I had left open.</p></div>
      </div>
      <div class="am-space">
        <h3>Working between firings</h3>
        <p>For some tiles I finished the underglaze on greenware. For Tile 05 I sketched in underglaze on unfired clay, bisque-fired it, added another layer and bisque-fired it again. I applied clear glaze for the final firing.</p>
        ${band('Studio materials',[['Color','Mayco Fundamentals underglaze'],['Bisque','Cone 04'],['Glaze firing','Cone 6']])}
      </div>
      ${pict('am-making am-small-space',[
        ['p3-cutting-clay','Cutting the round tile','Making a round blank in clay.'],
        ['p3-painting-clay','Painting by hand','Applying color to the tile by hand.'],
        ['p3-lily-contours','Drawing the lily’s contours','The first drawn contours of the lily on clay.'],
        ['p3-lily-underglaze','Painting the lily with underglaze','Color applied inside the lily drawing before clear glaze.'],
        ['p3-lily-fired','The lily after firing','Brighter upper yellow petals against a deeper blue on the fired surface.']
      ])}
      <p class="am-note">The lily’s upper petals appeared brighter yellow and the blue fields deepened.</p>
      ${kiln}
      ${more('Follow a second branch from White Blossoms to Tile 03',`
        <p>I made these studies in Gemini. The two directions developed separately. For Tile 03 I kept the horizontal idea of using the blossoms to join diagonal bands of color.</p>
        ${pict('am-three am-small-space',[
          ['p3-wall-original','Original painting','White blossoms cross a wall-like grid.'],
          ['p3-wall-color-blocks','Earlier color study','A study in simplified color blocks.'],
          ['p3-wall-vertical','Vertical study','A version that keeps the blossoms and changes their arrangement.'],
          ['p3-wall-horizontal','Horizontal study','Blossoms become marks joining diagonal bands.'],
          ['p3-wall-underglaze','Underglaze','The diagonal connection repainted on clay.'],
          ['p3-wall-fired','Fired tile','The round fired ceramic with pale forms crossing colored fields.']
        ])}`)}
      <div class="am-links">${external(p.links[2].url,'View all eight ceramic studies')}</div>
    `);

    const reflection = chapter(7, `
      <header class="nm-part">
        <h3>A choice smaller than an image</h3>
        <p>I began by asking how much of my visual language a model could learn. The more revealing question was how little of a generated image I might want to keep. It could be the water surrounding a form I disliked, or the distance between two yellows. A vote for the whole picture would hide both decisions.</p>
      </header>
      <div class="am-columns am-small-space">
        <div><h4>What I contributed</h4><p>My workbench connects a judgment to a place in an image, a reason and a later revision. I can go back and ask two separate questions. Did the system preserve the part I marked? Do I still want it there? The first I can check pixel by pixel. The second can change as I work.</p></div>
        <div><h4>What stays open</h4><p>Removing brush texture helped me see my lines. Another painter might care most about the texture. I made the flat study optional, kept the first response separate from the measurements and left room to reject every suggestion.</p></div>
      </div>
      <div class="am-space">
        <h3>Can the tool teach someone to look?</h3>
        <p>So far I have studied my own decisions. I want to invite people without formal art training to compare proposals for one piece, then give them a second piece with the suggestions hidden. What would they notice and change on their own?</p>
      </div>
      <div class="am-space am-tools" id="authorship-tools">
        <h3>Tools and methods</h3>
        <dl>
          <div><dt>Painting and analysis</dt><dd>Original paintings, photography and Gemini for color studies. I used browser Canvas, Sharp and CIELAB lightness to compare the whole image with local areas.</dd></div>
          <div><dt>Training</dt><dd>Python, PyTorch, Diffusers, PEFT and rank-4 LoRA for adapting Stable Diffusion 1.5. I compared checkpoints, revised training objectives and checked that the base weights stayed fixed.</dd></div>
          <div><dt>Image generation</dt><dd>ComfyUI connected CLIP Vision and IP-Adapter Plus for image reference, ControlNet and Canny for structure, and masks for local compositing. I saved prompts, seeds and workflow settings.</dd></div>
          <div><dt>Workbench</dt><dd>TypeScript, React, Node.js and a Python bridge to ComfyUI. I developed the observation method and built the interface with coding assistance. ChatGPT also helped check the records. SHA-256 fingerprints distinguish source files.</dd></div>
          <div><dt>Material studies</dt><dd>Hand-cut ceramic tiles, underglaze, clear glaze, kiln firing and paired photographs.</dd></div>
        </dl>
        <div class="am-links">${external('assets/authorship/studio/study-record.json','Training and test data')}${external(tech,'Code and workflows')}${external(p.links[1].url,'Artwork archive')}${external(p.links[3].url,p.links[3].label)}</div>
      </div>
      <div id="authorship-reading" class="am-space">
        <h3>Research references</h3>
        <p>These readings informed the questions I brought to the studio. The images above are from my own project.</p>
        <div class="am-columns am-small-space am-reading">
          <div>
            <h4>Subject and style</h4>
            <p>${external('https://openaccess.thecvf.com/content/ICCV2025/papers/Fu_Co-Painter_Fine-Grained_Controllable_Image_Stylization_via_Implicit_Decoupling_and_Adaptive_ICCV_2025_paper.pdf','Co-Painter')} and ${external('https://arxiv.org/abs/2412.04465','UnZipLoRA')} led me to look at color, stroke and subject separately when evaluating a new composition.</p>
          </div>
          <div>
            <h4>Image guidance</h4>
            <p>${external('https://paircustomization.github.io/','Pair Customization')} and ${external('https://arxiv.org/abs/2302.08453','T2I-Adapter')} informed my comparison of paired images and my tests of what each input controls.</p>
          </div>
          <div>
            <h4>Training objectives</h4>
            <p>I used ${external('https://arxiv.org/abs/2303.09556','Min-SNR')} weighting in both later runs. ${external('https://arxiv.org/abs/2411.04873','Boosting Latent Diffusion with Perceptual Objectives')} prompted my own test with decoded patches.</p>
          </div>
          <div>
            <h4>Layers and feedback</h4>
            <p>${external('https://arxiv.org/abs/2505.21541','DiffDecompose')} made me ask what a photograph can reveal about paint layers. ${external('https://styledrop.github.io/','StyleDrop')} raised the question of when an artist’s feedback should affect the next image.</p>
          </div>
        </div>
      </div>
    `);
    const templates = (rows,key,draw) => rows.map((_,i)=>
      `<template data-am-panel="${key}-${i}">${draw(i)}</template>`).join('');
    return [language,directions,models,workbench,local,clay,reflection,
      templates(studies,'study',studyRow),templates(kilnPairs,'tile',tileRow),
      templates(trials,'trial',trialImages),templates(trials,'copy',trialCopy)].join('');
  }

  function setup(article,listen) {
    // Scope controls to the mounted project and let the site's route cleanup release them.
    const press = button => {
      for (const other of button.parentElement.querySelectorAll('button')) {
        other.setAttribute('aria-pressed',String(button === other));
      }
    };
    listen(article,'click',event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-am-image')) {
        const image = button.querySelector('img');
        const label = button.closest('figure').querySelector('figcaption').textContent;
        showImages([{src:image.getAttribute('src'),alt:image.alt,label}],label,button);
      } else if (button.hasAttribute('data-am-stage')) {
        press(button);
        const view = button.closest('.am-revision-view');
        const item = button.dataset.amStage === '0' ? fishA : revision;
        const picture = view.querySelector('img');
        picture.src = 'assets/authorship/'+item[0];
        picture.alt = item[2];
        view.querySelector('[data-am-image]').setAttribute('aria-label','Enlarge '+item[1]);
        view.querySelector('figcaption').textContent = item[1];
      } else if (button.matches('[data-am-study],[data-am-tile],[data-am-trial]')) {
        press(button);
        const pair = button.hasAttribute('data-am-study') ? ['study','collection',button.dataset.amStudy] :
          button.hasAttribute('data-am-tile') ? ['tile','kiln',button.dataset.amTile] : ['trial','results',button.dataset.amTrial];
        const swap = (key,dest) => {
          const tmpl = article.querySelector('template[data-am-panel="'+key+'-'+pair[2]+'"]');
          article.querySelector('[data-am-'+dest+']').replaceChildren(tmpl.content.cloneNode(true));
        };
        swap(pair[0],pair[1]);
        if (pair[0]==='trial') swap('copy','trial-copy');
      } else if (button.hasAttribute('data-am-focus')) {
        press(button);
        button.closest('.am-lab').dataset.focus=button.dataset.amFocus;
      } else if (button.hasAttribute('data-am-pick')) {
        press(button);
      } else if (button.matches('[data-am-reveal],[data-am-reset]')) {
        const view = button.closest('.am-choice');
        const reveal = view.querySelector('[data-am-reveal]');
        const panel = view.querySelector('#am-observation');
        const visible = panel.hidden;
        panel.hidden = !visible;
        reveal.setAttribute('aria-expanded',String(visible));
        reveal.textContent = visible ? 'Hide my choice' : 'See my choice';
        view.querySelector('[data-am-privacy]').hidden=visible;
        if (button.hasAttribute('data-am-reset')) {
          view.querySelectorAll('[data-am-pick]').forEach(el=>el.setAttribute('aria-pressed','false'));
          view.querySelector('[data-am-pick]').focus({preventScroll:true});
        }
      } else if (button.hasAttribute('data-am-mask')) {
        const open = button.closest('.am-repair').classList.toggle('am-show-mask');
        button.setAttribute('aria-pressed',String(open));
        button.textContent=open?'Hide the editable area':'Show the editable area';
      } else if (button.hasAttribute('data-am-area')) {
        press(button);
        const reader = button.closest('.am-reader');
        const index = Number(button.dataset.amArea);
        reader.dataset.area = index;
        reader.querySelector('[data-am-readout]').innerHTML = regionInfo(regions[index]);
      } else if (button.hasAttribute('data-am-samples')) {
        const showing = button.closest('.am-fish').classList.toggle('am-show');
        button.setAttribute('aria-pressed',String(showing));
        button.textContent = showing ? 'Hide sample areas' : 'Show sample areas';
      } else if (button.hasAttribute('data-am-change')) {
        press(button);
        const change = changes[Number(button.dataset.amChange)];
        const root = button.closest('.am-swan');
        const target = root.querySelector('figure:nth-child(2)');
        const image = target.querySelector('img');
        image.src = 'assets/authorship/' + change[1];
        image.alt = change[3];
        target.querySelector('figcaption').textContent = change[2];
        target.querySelector('button').setAttribute('aria-label','Enlarge ' + change[2]);
        root.querySelector('[data-am-swan-info]').innerHTML = swanInfo(change);
      }
    });
  }
  window.AuthorshipStudy = {chapters,cover,body,setup};
})();
