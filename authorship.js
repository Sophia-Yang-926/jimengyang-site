/* Authorship in the Making. These are saved comparisons from the studio archive.
 * The reader changes which observations are shown. No request is sent to an image model.
 */
(() => {
  const chapters = [
    ['authorship-language', 'Visual language'],
    ['authorship-directions', 'Composition'],
    ['authorship-revision', 'Local revision'],
    ['authorship-models', 'Model experiments'],
    ['authorship-workbench', 'Creative workbench'],
    ['authorship-clay', 'Ceramics'],
    ['authorship-reflection', 'Reflection']
  ];
  const dimensions = {"lotus-leaves.png":[512,896],"rain-street.png":[512,512],"fish-v3.png":[512,896],"fish-v4.png":[512,896],"flower-arc.png":[512,896],"flower-leaf.png":[512,896],"swan-theatre.png":[512,512],"swan-base.png":[512,512],"swan-text.png":[512,512],"lotus-source.jpg":[640,1200],"fish-source.jpg":[627,1200],"swan-weight.png":[512,512],"swan-mode.png":[512,512],"swan-guide.png":[512,512],"stones-source.png":[512,512],"stones-edges.png":[512,512],"stones-09.png":[512,512],"stones-ip.png":[512,512],"stones-control.png":[512,512],"lotus-c.jpg":[1472,2760],"flower-c.jpg":[1491,2752],"fish-c.jpg":[1471,2816],"lines-o.jpg":[1500,1489],"lines-c.jpg":[2031,2016],"new_right-o.jpg":[480,912],"new_right-s1.jpg":[640,768],"painted-05.webp":[1200,1200],"fired-05.webp":[1200,1200]};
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

  function body({e, external, studyExplorer}) {
    const p = PROJECTS.authorship;
    const plate = (name, label, alt, extra='') => {
      const existing = name.startsWith('p3-');
      const src = existing ? 'assets/cases/'+name+'.webp' : 'assets/authorship/'+name;
      const [w,h] = existing ? originalSizes[src] : dimensions[name];
      return `<figure class="case-figure am-figure">
        <button type="button" class="am-image" data-am-image aria-label="Enlarge ${e(label)}">
          <img src="${src}" width="${w}" height="${h}" alt="${e(alt)}" loading="lazy" decoding="async">${extra}
        </button><figcaption>${e(label)}</figcaption>
      </figure>`;
    };
    const pict = (cls, rows) => `<div class="am-plates ${cls}">${rows.map(row=>plate(...row)).join('')}</div>`;
    const band = (label,items) => `<div class="am-settings"><span>${label}</span><dl>${items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`;
    const more = (text,html) => `<details class="am-more"><summary>${text}</summary><div>${html}</div></details>`;

    const language = chapter(1, `
      <header class="nm-part">
        <h3>Reading a painting before generating</h3>
        <p>I used <strong>Gemini</strong> to translate ten of my paintings into flat areas of color. With less surface texture, I could see where a line followed a shape and where it continued across a color boundary. I compared every study with the original before deciding which relationships to carry forward.</p>
      </header>
      <div class="am-pair am-reader" data-area="2">
        ${pict('am-two',[
          ['fish-source.jpg','Original fish painting','A curved fish with a patchwork of pink and brown above tangled green brushstrokes.','<i class="am-focus" aria-hidden="true"></i>'],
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
      <div class="am-columns am-space">
        <div>
          <h3>What I look for</h3>
          <p>I check <strong>color and line</strong> together. How far does a stroke travel across a change of color? I count groups of marks and the strokes in each group, then look for a second example or an exception.</p>
        </div>
        <div>
          <h3>What the numbers miss</h3>
          <p>I follow <strong>shape and composition</strong> through the gaps between forms. I look at <strong>layers and surface</strong> to see where an earlier color shows through. A photograph can suggest an overlap, but I need a record of the painting process to know how I made it.</p>
        </div>
      </div>
      <div class="am-links">${external(archive+'results/#fish','Browse the painting series')}${external(measurements,'Open the measurements')}</div>
    `);

    const directions = chapter(2, `
      <header class="nm-part">
        <h3>Two directions from Lotus Leaves</h3>
        <p>In my original, a line sometimes follows a leaf and sometimes slips past it. I used the same color study with two different composition guides in <strong>ComfyUI</strong>. Stable Diffusion 1.5 generated these two explorations.</p>
      </header>
      ${pict('am-lotus',[
        ['lotus-source.jpg','Original painting','Dark rippling lines, teal patches and pale leaves on a brushed gray ground.'],
        ['lotus-c.jpg','Gemini color study','Pale leaf shapes and teal bands crossed by dark contours.'],
        ['lotus-leaves.png','Vertical study of leaf clusters','Leaves part on either side of a dark channel traversed by fine lines.'],
        ['rain-street.png','Horizontal study for Rain Street','Pale umbrellas above orange and blue pavement crossed by oblique white lines.']
      ])}
      <div class="am-columns am-small-space">
        <div><h4>Vertical exploration</h4><p>I kept the leaves and changed the space between them. They open to either side of a channel, with thin lines passing across it.</p></div>
        <div><h4>Horizontal exploration</h4><p>I looked for the same relationship in a new subject. The bright lines now cross umbrellas and pavement. I liked the direction when I saw the result.</p></div>
      </div>
      <div class="am-space">
        <h3>Who proposed the street?</h3>
        <p>In this early test, <strong>ChatGPT</strong> suggested the umbrellas and wrote the layout script and prompt outside my workbench. I had a record of how the image was generated, but the idea had come from a separate conversation. I began recording who proposed a change, how it was executed and why I kept it.</p>
      </div>
      <div class="am-pair am-space">
        <div>
          <h3>Opening the space behind a flower</h3>
          <p>In the lilies, breaking the arc of the vase lets a pale area continue behind the flowers. Adding a broad leaf draws the blooms together. I kept both ideas in my notes and left the final composition open.</p>
        </div>
        ${pict('am-lilies',[
          ['flower-c.jpg','Color study','Red-orange lilies, dark leaves and a curved vase over a pale background.'],
          ['flower-arc.png','Broken arc','An open curve lets the pale ground continue behind two blooms.'],
          ['flower-leaf.png','Added leaf','A broad olive leaf turns down the right side of the flowers.']
        ])}
      </div>
      ${more('Follow a second branch through the fruit studies',`<div class="am-pair">
        <div><h4>A proposal becomes the next starting point</h4><p>I saved a horizontal change to the fruit painting and used that version as the source of a vertical study. Select each stage to follow the branch.</p></div>
        ${studyExplorer()}
      </div>`)}
    `);

    const revision = chapter(3, `
      <header class="nm-part" id="authorship-fish">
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
          <p class="am-note">I measured two fixed rectangles on the fish in both studies. The pink-orange range estimates warm areas. The earlier 15.45% reading used a resized preview of the original.</p>
        </div>
      </div>
      <div class="am-space"><h3>Opening a contour without losing the hatching</h3></div>
      <div class="am-pair">
        <div>
          <p>In another painting, I asked Gemini to open a closed outline. The edit also removed the fine hatching. I wanted to keep the opening and recover those marks.</p>
          <p>I combined the source proposal, the Gemini revision and a <strong>mask</strong> in ComfyUI. The mask limited the edit to one area. Everywhere else the original proposal remained. I ran the composite locally and then repeated it through the workbench.</p>
        </div>
        ${pict('am-two',[
          ['p3-blue-original','Original painting','The painting used for the blue-band study.'],
          ['p3-blue-horizontal','Horizontal proposal','The chosen composition before local revision.']
        ])}
      </div>
      ${pict('am-three am-details am-small-space',[
        ['p3-gemini-detail','Gemini edit without the hatching','A detail of the revision where the contour opens and the hatching disappears.'],
        ['p3-edit-mask','Mask for the revised area','Black and white mask for applying only part of the revision.'],
        ['p3-composite-detail','Composite with the hatching restored','The contour stays open and the neighboring hatching returns.']
      ])}
    `);

    const models = chapter(4, `
      <header class="nm-part">
        <h3>Training a personal adapter</h3>
        <p>Could a model learn how I group colors and carry lines across forms? With coding assistance, I trained a <strong>rank-4 LoRA</strong> on seven of my paintings with captions. I reserved two paintings for development and one for a separate check. I kept the base model fixed.</p>
      </header>
      ${band('First training run',[['Model','SD 1.5'],['Trainable parameters','797,184'],['Updates','120']])}
      ${pict('am-four',[
        ['p3-lora-base','Base model','Still life before loading the adapter.'],
        ['p3-lora-40','40 updates','Still life with the first saved adapter.'],
        ['p3-lora-80','80 updates','Still life after eighty training updates.'],
        ['p3-lora-120','120 updates','Yellow fruits have grown longer and closer together above the table edge.']
      ])}
      <p class="am-note">Same prompt and starting noise. The yellow fruits lengthen and touch while the table edge stays level.</p>
      ${more('How I checked that the trained weights loaded',`
        <p>I used Python, PyTorch, Diffusers and PEFT to train small matrices in the attention layers. In an early run, ComfyUI skipped some weights because it expected different names. I excluded those outputs, converted the names, supplied the scale information and checked all 256 tensors before rerunning the comparison.</p>
        <div class="am-links">${external(tech+'#code','Training program')}${external(tech+'convert_for_comfy.py','Weight conversion code')}</div>`)}
      <div class="am-space" id="authorship-stones">
        <h3>What carried the lines in Colored Stones?</h3>
        <p>I reviewed <strong>twelve images with the settings hidden</strong>. For each of three seeds I compared four settings. I tried the base model alone, then added either my LoRA, image and edge guidance together, or all three controls. Image 09 caught my attention. When I checked its settings, the LoRA was off.</p>
        <p>I then separated the two forms of guidance. Look at the hatching at the top. Some diagonal lines already appeared with the image reference alone. Combining it with the edge guide sharpened the divisions, but the colors under the lines became more uniform.</p>
      </div>
      ${pict('am-five am-small-space',[
        ['stones-source.png','Painting input','Blue and yellow bands with hatching crossing shifts in the painted ground.'],
        ['stones-edges.png','Canny edge map','A black and white edge map of the painting input.'],
        ['stones-ip.png','IP-Adapter only','Yellow and blue fields divided by a dark vertical band with diagonal marks above.'],
        ['stones-control.png','ControlNet only','The edge guide gives rise to an outlined landscape in horizontal panels.'],
        ['stones-09.png','Image 09 with both controls','Dark rising bands and diagonal lines cross a more uniform blue and yellow ground.']
      ])}
      <p class="am-note">All three outputs use seed 806423 with personal LoRA off. The single-control tests followed the blind review. I did not choose a final image from this set.</p>
      <div class="am-columns am-space">
        <div><h4>Further training</h4><p>The blind review used a separate adapter trained over 1,300 updates. I later trained two new adapters for 112 updates each with the same Min-SNR weighting. One also compared color and lightness differences in small image patches.</p></div>
        <div><h4>Why I paused</h4><p>Both new versions could bring back diagonal marks. Neither reliably recovered the changes of color beneath them in this study. I paused training to learn which relationships I could already direct through references, guides and revision.</p></div>
      </div>
      ${more('Compare four levels of image guidance',`
        <p>In this bowl study, IP-Adapter supplied a visual reference while the text and a separate bowl guide stayed active. I chose 0.35 for the version I repainted on clay.</p>
        ${pict('am-four am-small-space',[
          ['p3-reference-0','Reference weight set to 0.00','Bowl study with the image reference turned off.'],
          ['p3-reference-020','Low reference weight of 0.20','Bowl study with a low image weight.'],
          ['p3-reference-035','My chosen weight of 0.35','Shallow bowl with flowers against a pink ground.'],
          ['p3-reference-100','Default weight of 1.00','Floral bowl study at the default weight.']
        ])}
        <div class="am-links">${external(tech+'#comparisons','View the saved comparisons')}</div>`)}
    `);

    const workbench = chapter(5, `
      <header class="nm-part">
        <h3>From a comment to a controlled comparison</h3>
        <p>I built a workbench to connect an image with its parent, reference, prompt, settings and my review. A swan study showed me why saving a comment was only the first step. I needed to see which part of the next run actually changed.</p>
      </header>
      ${pict('am-three',[
        ['lines-o.jpg','Lines, Planes & Curved Bands','An original painting of layered pink and green fields crossed by fine curving lines.'],
        ['lines-c.jpg','Color study 01B','Fine hatching and looping contours cross several planes of color.'],
        ['swan-theatre.png','Horizontal study for Empty Theater','A horizontal study where arcs and tiers surround an open central space.']
      ])}
      <div class="am-columns am-small-space">
        <div><h4>Up close</h4><p>I looked at how short and long strokes interweave. Near the eye, beak and neck I wanted denser hatching at turns and breaks in the contour elsewhere.</p></div>
        <div><h4>From a distance</h4><p>I kept the curved tiers in <em>Empty Theater</em>. In the vertical studies, I wanted to trace each of two heads back to its body and see where the wings met the shoulders. All seven versions fell short.</p></div>
      </div>
      <div class="am-space" id="authorship-swan">
        <h3>Change one condition</h3>
        <p>Choose what to vary in the second image. These are five of the seven saved versions. I used the same color-corrected reference and seed, with personal LoRA off.</p>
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
      <div class="am-space">
        <h3>What I added to the local prototype</h3>
        <div class="am-steps">
          <div><h4>Read the original</h4><p>I can compare color samples, fine dark marks and edges between similar lightness values. I can mark two examples, add an exception and check how a different threshold changes the reading.</p></div>
          <div><h4>Keep, edit or reject</h4><p>I can mark a relationship in one proposal and a composition in another, edit the wording or reject them all. A note can stay private, apply once or follow this work until I withdraw it.</p></div>
          <div><h4>Check the next run</h4><p>I can inspect the edited draft, record where a guide came from and isolate one change against a saved run. I added file checks after finding two different swan references with the same name.</p></div>
        </div>
      </div>
      <div class="am-links">${external(p.links[0].url,'Open the earlier online workbench')}${external(measurements,'Review the data')}</div>
      ${more('What I verified locally',`
        <p>Seventy repeated image calculations matched. Across ten pairs and six lightness cutoffs, Chrome and Sharp agreed on the location and direction of the largest change in 59 of 60 checks. Changing the cutoff often moved that location, so I use it to decide where to look.</p>
        <p>I checked 34 archived jobs and found 33 distinct outputs. One image appeared again as a baseline. These checks measure the consistency of the reading and the records. The proposal handoff was tested offline with sample replies.</p>`)}
    `);

    const clay = chapter(6, `
      <header class="nm-part">
        <h3>From a rectangle to a circle</h3>
        <p>I selected the bowl study because the blossoms kept their familiar shapes and palette, with more space between them. On the round tile I pushed the flowers toward the edge, left the bowl’s rim clear and adjusted the colors to the underglazes I had.</p>
      </header>
      ${pict('am-vessel',[
        ['new_right-o.jpg','Pink & Violet Flowers','Dense clusters of pink and violet flowers in the original painting.'],
        ['new_right-s1.jpg','My chosen study S1','Two flowers inside a shallow oval bowl, with a sprig above it on a pink ground.'],
        ['painted-05.webp','Underglaze on tile 05','Hand-painted round tile before clear glaze with muted purple, green and blue.'],
        ['fired-05.webp','Tile 05 after firing','The fired tile has dark leaves above a bowl with a bright yellow-green center.']
      ])}
      <div class="am-columns am-small-space">
        <div><h4>The source I used</h4><p>A coding assistant proposed the bowl arrangement and prepared the guide. For S1, I used the painting directly with the early 120-update LoRA, IP-Adapter at 0.35 and ControlNet. The flat color study came later.</p></div>
        <div><h4>The shift after firing</h4><p>In the fired piece, the leaves look almost black and the yellow-green inside the bowl looks brighter. The bowl draws my eye first. I kept photographs of eight tiles before and after firing.</p></div>
      </div>
      <div class="am-space">
        <h3>Making the tiles</h3>
        <p>Cutting the clay set the boundary for the drawing. I bisque-fired the tiles to cone 04, painted with underglaze, added a clear glaze and fired to cone 6.</p>
      </div>
      ${pict('am-making am-small-space',[
        ['p3-cutting-clay','Cutting the round tile','Making a round blank in clay.'],
        ['p3-painting-clay','Painting by hand','Applying color to the tile by hand.'],
        ['p3-lily-contours','Drawing the lily’s contours','The first drawn contours of the lily on clay.'],
        ['p3-lily-underglaze','Painting the lily with underglaze','Color applied inside the lily drawing before clear glaze.'],
        ['p3-lily-fired','The lily after firing','Brighter upper yellow petals against a deeper blue on the fired surface.']
      ])}
      <p class="am-note">The lily’s upper petals appeared brighter yellow and the blue fields deepened. These tiles come from the earlier digital studies.</p>
      ${more('Follow the white blossoms from the cover to the kiln',`
        <p>This earlier branch uses its own original color study. I kept the horizontal proposal that turned blossoms into a connection between two bands of color.</p>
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
      <div class="am-columns">
        <div>
          <h3>How I recognize my own work</h3>
          <p>My decisions became easier to describe when I put versions side by side. I could point to the pink inside the fish, the line running past a leaf and the empty space I wanted around a bowl. Those preferences guided what I asked the system to change and what I repainted myself.</p>
        </div>
        <div>
          <h3>Could someone else use it?</h3>
          <p>Another artist might want to keep the surface texture I removed. I want to try the workbench with other creators, then give them a second painting with the suggestions hidden. Which relationships would they notice and what would they choose to change on their own?</p>
        </div>
      </div>
      <div class="am-space">
        <h3>The next test</h3>
        <p>I designed a request for Gemini to propose two vertical and two horizontal directions, explain the visual evidence for each and supply editable prompts. I tested the exchange offline with sample replies. I still need to see whether the model can repeatedly propose distinct, relevant compositions without someone first specifying the subject and layout.</p>
      </div>
      <div class="am-space am-tools" id="authorship-tools">
        <h3>Tools and methods</h3>
        <dl>
          <div><dt>Painting and analysis</dt><dd>Original paintings, photography and Gemini for color studies. I used browser Canvas, Sharp and CIELAB lightness to compare the whole image with local areas.</dd></div>
          <div><dt>Training</dt><dd>Python, PyTorch, Diffusers, PEFT and rank-4 LoRA for adapting Stable Diffusion 1.5. I compared checkpoints, revised training objectives and checked that the base weights stayed fixed.</dd></div>
          <div><dt>Image generation</dt><dd>ComfyUI connected CLIP Vision and IP-Adapter Plus for image reference, ControlNet and Canny for structure, and masks for local compositing. I saved prompts, seeds and workflow settings.</dd></div>
          <div><dt>Workbench</dt><dd>TypeScript, React, Node.js and a Python bridge to ComfyUI. I used ChatGPT and coding assistance to develop the observation method, build the interface and check the records. SHA-256 fingerprints distinguish source files.</dd></div>
          <div><dt>Material studies</dt><dd>Hand-cut ceramic tiles, underglaze, clear glaze, kiln firing and paired photographs.</dd></div>
        </dl>
        <div class="am-links">${external(tech,'Code and workflows')}${external(p.links[1].url,'Artwork archive')}${external(p.links[3].url,p.links[3].label)}</div>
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
    return [language,directions,revision,models,workbench,clay,reflection].join('');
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
  window.AuthorshipStudy = {chapters,body,setup};
})();
