/* Authorship in the Making. The essay uses saved studio records. All image
   inspection runs in the browser. Each study stays tied to its own source. */
(() => {
  const chapters = [
    ['authorship-language', 'Research basis', 'Authorship and judgment'],
    ['authorship-directions', 'Workflow', 'Developing the workflow'],
    ['authorship-models', 'Model training', 'Training a personal model'],
    ['authorship-workbench', 'Workbench', 'Building the workbench'],
    ['authorship-revision', 'Digital studies', 'Digital studies'],
    ['authorship-clay', 'Ceramics', 'Repainting in clay'],
    ['authorship-reflection', 'Reflection', 'Challenges and reflection']
  ];
  const dimensions = {"lotus-leaves.png":[512,896],"rain-street.png":[512,512],"fish-v3.png":[512,896],"fish-v4.png":[512,896],"flower-arc.png":[512,896],"flower-leaf.png":[512,896],"swan-theatre.png":[512,512],"swan-base.png":[512,512],"swan-text.png":[512,512],"lotus-source.jpg":[640,1200],"fish-source.jpg":[627,1200],"swan-weight.png":[512,512],"swan-mode.png":[512,512],"swan-guide.png":[512,512],"stones-source.png":[512,512],"stones-edges.png":[512,512],"stones-09.png":[512,512],"stones-ip.png":[512,512],"stones-control.png":[512,512],"lotus-c.jpg":[1472,2760],"flower-c.jpg":[1491,2752],"fish-c.jpg":[1471,2816],"lines-o.jpg":[1500,1489],"lines-c.jpg":[2031,2016],"new_right-o.jpg":[480,912],"new_right-s1.jpg":[640,768],"painted-05.webp":[1200,1200],"fired-05.webp":[1200,1200]};
  Object.assign(dimensions, {"studio/fish-original.jpg":[627,1200],"studio/fish-a.png":[512,896],"studio/fish-b.png":[512,896],"studio/fish-first-pass.png":[512,896],"studio/fish-revised.png":[512,896],"studio/fish-guide-1.png":[512,896],"studio/fish-guide-2.png":[512,896],"studio/fish-mask.png":[512,896],"studio/fish-full.png":[512,896],"studio/fish-alternate.png":[512,896],"studio/stones-original.jpg":[1200,1127],"studio/stones-a.png":[512,512],"studio/stones-b.png":[512,512],"studio/stones-test.png":[512,512],"studio/lotus-reference.png":[512,896],"studio/lotus-a.png":[512,896],"studio/lotus-b.png":[512,896],"studio/fish-color-text.png":[512,896],"studio/fish-color-target.png":[512,896],"studio/lotus-vertical.png":[512,896],"studio/lotus-horizontal.png":[512,896],"studio/fish-flat.jpg":[1471,2816],"studio/pear-original.jpg":[1400,2400],"studio/pear-flat.jpg":[1536,2634],"studio/crane-original.jpg":[1367,2400],"studio/crane-flat.jpg":[1530,2688],"studio/lotus-flat.jpg":[1472,2760],"studio/white-original.jpg":[1500,1420],"studio/white-flat.jpg":[2080,1968],"studio/lines-flat.jpg":[2031,2016],"studio/stone-flat.jpg":[2111,1984],"studio/flower-original.jpg":[814,1500],"studio/flower-flat.jpg":[1491,2752],"studio/img8053-original.jpg":[1500,1421],"studio/img8053-flat.jpg":[2080,1970],"studio/img8065-original.jpg":[1500,1394],"studio/img8065-flat.jpg":[2099,1952],"studio/painted-01.webp":[1200,1200],"studio/fired-01.webp":[1200,1200],"studio/painted-02.webp":[1200,1200],"studio/fired-02.webp":[1200,1200],"studio/painted-03.webp":[1200,1200],"studio/fired-03.webp":[1200,1200],"studio/painted-04.webp":[1200,1200],"studio/fired-04.webp":[1200,1200],"studio/painted-06.webp":[1200,1200],"studio/fired-06.webp":[1200,1200],"studio/painted-07.webp":[1200,1200],"studio/fired-07.webp":[1200,1200],"studio/painted-08.webp":[1200,1200],"studio/fired-08.webp":[1200,1200],"studio/stones-weight-high.png":[512,512],"studio/stones-weight-low.png":[512,512],"studio/stones-uniform.png":[512,512],"studio/stones-overlap.png":[512,512],"studio/stones-noise.png":[512,512],"studio/stones-patches.png":[512,512]});
  const measurements = 'assets/authorship/measurements.json';
  const repo = PROJECTS.authorship.links[0].url.split('#')[0];
  const tech = repo + '/blob/main/technical/';
  const source = name => name.startsWith('p3-') ? 'assets/cases/'+name+'.webp'
    : name.startsWith('assets/') ? name : 'assets/authorship/'+name;
  const picture = (e,name,alt,early=false) => {
    const src = source(name);
    const [w,h] = dimensions[name] || originalSizes[src];
    return `<img src="${e(src)}" width="${w}" height="${h}" alt="${e(alt)}" loading="${early?'eager':'lazy'}" decoding="async">`;
  };
  function plate(e, [name,label,alt], early=false) {
    return `<figure class="case-figure am-figure">
      <button class="am-image" data-am-image type="button" aria-label="Enlarge ${e(label)}">${picture(e,name,alt,early)}</button>
      <figcaption>${e(label)}</figcaption>
    </figure>`;
  }
  const cover = e => `<figure class="am-fish-cover">
    <div class="am-fish-images">
      ${[
        ['painting','studio/fish-original.jpg','Little Fish · Original painting','Fish and rose-colored marks on a painted green ground.'],
        ['revision','studio/fish-revised.png','Little Fish · Digital revision','Orange and indigo fish curve together in turquoise water.'],
        ['tile','studio/fired-04.webp','Fish and green planes · Glaze-fired tile','A hand-painted fish against curved green planes on a circular tile.']
      ].map(([part,name,label,alt])=>`<button type="button" class="am-image am-${part}" data-am-image data-am-label="${e(label)}" aria-label="Enlarge ${e(label)}">${picture(e,name,alt,true)}</button>`).join('')}
    </div>
    <figcaption><em>Little Fish</em> · Original painting, digital revision and a fired tile from an earlier study.</figcaption>
  </figure>`;
  const blossoms = e => `<div class="am-plates am-blossoms" role="group" aria-label="White Blossoms, from painting through two directions to a fired tile">
    ${[
      ['p3-wall-original','Original painting','White blossoms scattered over the painted grid of a wall.'],
      ['p3-wall-color-blocks','Color study','A simplified grid of greens and ochres reveals the spaces between white blossoms.'],
      ['p3-wall-vertical','Regrouped flowers','One proposal gathers the white flowers toward the middle of the wall.'],
      ['p3-wall-horizontal','Diagonal bands','In a separate proposal small white marks run along the seams between slanted bands.'],
      ['p3-wall-underglaze','Underglaze','I carried the diagonal composition onto a round tile in underglaze.'],
      ['p3-wall-fired','Fired tile','The same ceramic tile after glaze firing, with deeper green, ochre and violet bands.']
    ].map(row=>plate(e,row)).join('')}
  </div>`;
  function body({e,external}) {
    const p = PROJECTS.authorship;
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
    const tileNames = ['Lilies and color planes','Blue landscape','Flowers across blue bands','Fish and green planes','Flowers and a vessel','Lines and color fields','Leaves and looping lines','Flowers and a red grid'];
    const images = (layout,rows) => `<div class="am-plates ${layout}">${rows.map(row=>plate(e,row)).join('')}</div>`;
    const chapter = (number,content) => {
      const [id,,title] = chapters[number-1];
      return `<section class="story-section case-chapter nm-chapter am-chapter" id="${id}" aria-labelledby="${id}-title">
        <h2 id="${id}-title"><span aria-hidden="true">0${number}</span>${title}</h2>
        ${content}
      </section>`;
    };
    const notebook = [];
    function note(id,label,title,content) {
      notebook.push(`<template id="am-note-${id}"><header><h3>${e(title)}</h3>
        <button type="button" data-am-close>Close</button></header><div class="am-leaf">${content}</div></template>`);
      return `<button type="button" class="am-text-link" data-am-open="${id}" aria-haspopup="dialog">${e(label)}</button>`;
    }
    const readings = [
      ['Henri Matisse','Notes of a Painter','https://assets.moma.org/documents/moma_catalogue_1903_300086892.pdf#page=33',
        'Matisse describes how the spaces between objects carry expression. I traced the intervals between white marks to see what survived when the flowers lost their shape.'],
      ['Margaret Boden','Creativity and Conceptual Spaces','https://www.uni-heidelberg.de/imperia/md/content/fakultaeten/chemgeo/geographie/knowledgeandspace/abstracts/symposium2/abstract_boden.pdf',
        'Boden distinguishes exploring possibilities within a set of rules from changing those rules. I used that distinction to develop two directions from a single painting.'],
      ['Lucy Suchman','Situated Actions','https://www.cambridge.org/core/books/abs/humanmachine-reconfigurations/situated-actions/F4AA82303887FF0875BD656977661875',
        'Suchman describes how a plan changes as we act. I began saving what I intended before a render alongside what I decided after seeing it.']
    ];
    const research = chapter(1,`
      <div class="am-columns am-premise">
        <div>
          <h3>The decision behind a tile</h3>
          <p>${e(p.note)}</p>
          <p>One proposal for <em>White Blossoms</em> gathered the flowers against a wall. In another, the flowers almost disappeared. A few white marks stitched diagonal bands of color together. I chose the second composition for clay.</p>
          <p>The finished tile leaves out the other direction I could have taken. I began keeping both proposals, along with my reasons for continuing one of them.</p>
        </div>
        ${blossoms(e)}
      </div>
      <div id="authorship-reading" class="am-theory am-space">
        <h3>Three ideas behind the study</h3>
        ${readings.map(([author,title,url,application])=>`<a class="am-reading-row" href="${e(url)}" target="_blank" rel="noopener noreferrer">
          <span><span class="am-author">${e(author)}</span><cite>${e(title)}</cite></span>
          <span class="am-application">${e(application)}</span>
        </a>`).join('')}
      </div>`);

    const collection = note('paintings','View the ten paintings and color studies','Ten paintings and their color studies',`
      <p>For each pair I checked what Gemini had simplified. A line could cross a color boundary, or one layer could show through another. I went back to the painting whenever a study obscured a relationship.</p>
      <p class="am-note">My original paintings are on the left. Each label records the painting’s role in the first LoRA experiment. I trained on the original photographs.</p>
      <div class="am-pair-archive">${studies.map(([name,painting,flat,split])=>`<section>
        <h4>${e(name)}</h4>
        ${images('am-study-pair',[[painting,'Original · '+split,'My painting, '+name+'.'],[flat,'Color study','Simplified shapes and colors from '+name+'.']])}
      </section>`).join('')}</div>`);
    const directions = chapter(2,`
      <div class="am-split">
        <div>
          <h3>Reading a painting</h3>
          <p>I developed an observation guide for Gemini around <strong>color, line, layers, composition, form and surface</strong>. For each observation I asked it to locate a second example or an exception.</p>
          <p>I made color studies of ten paintings with Gemini. This optional step helped me separate shapes from brush texture. In <em>Colored Stones</em> I checked whether the thin lines still crossed translucent fields of color.</p>
          ${collection}
        </div>
        ${images('am-two',[
          ['studio/stones-original.jpg','Colored Stones · Painting','Diagonal hatching crosses overlapping washes of blue, yellow and violet.'],
          ['studio/stone-flat.jpg','Gemini color study','The same crossing lines and flat fields of color in a simplified study.']
        ])}
      </div>
      <div class="am-space">
        <h3>Two ways to continue</h3>
        <div class="am-columns">
          <p><strong>Vertical exploration</strong> keeps a subject and develops its composition. I can regroup the white blossoms and change the open space around them.</p>
          <p><strong>Horizontal exploration</strong> gives a familiar relationship a new role. In the tile, scattered petals became a line joining separate bands of color.</p>
        </div>
        ${images('am-three am-fruit am-small-space',[
          [p.sections[0].images[0].src,'Fruit & Curved Forms · Original','Rounded fruits and dark leaves on a pink ground.'],
          [p.sections[0].images[1].src,'Horizontal exploration','Dark folds grow from the original fruit contours against pink.'],
          [p.sections[0].images[2].src,'Vertical continuation','The folds gather around a larger dark curve in a second composition.']
        ])}
        <p class="am-note">I could start again from any proposal. Here I kept the folds in the middle image and developed them in the next one. I use these terms for the direction of an idea, regardless of the canvas orientation.</p>
      </div>`);


    const training = note('training','Read the training log and comparisons','LoRA training log',`
      <h4>What I trained</h4>
      <p>I paired photographs of paintings with captions. With Stable Diffusion 1.5 frozen, I trained a rank-4 LoRA in the attention layers. The error in predicting noise added to each encoded painting updated 797,184 parameters. I used Python, PyTorch, Diffusers and PEFT.</p>
      <p>I compared 120 and 480 updates on seven paintings, then tested captions describing visual relationships at 120 and 360 updates. In a separate run I added detail views over five stages.</p>
      <table class="am-table">
        <caption>Five stages, 1,300 updates. Works and views recur across stages.</caption>
        <thead><tr><th scope="col">Focus</th><th scope="col">Works</th><th scope="col">Views</th><th scope="col">Updates</th></tr></thead>
        <tbody>
          <tr><th scope="row">Whole paintings</th><td>7</td><td>7</td><td>360</td></tr>
          <tr><th scope="row">Hatching</th><td>7</td><td>17</td><td>300</td></tr>
          <tr><th scope="row">Local color</th><td>7</td><td>15</td><td>200</td></tr>
          <tr><th scope="row">Eight more paintings</th><td>15</td><td>23</td><td>200</td></tr>
          <tr><th scope="row">Overlapping forms</th><td>8</td><td>17</td><td>240</td></tr>
        </tbody>
      </table>
      <h4>Checking the weights</h4>
      <p>ComfyUI initially failed to load some weights. I excluded those renders, remapped the Diffusers names and restored the scaling values. I verified all 256 tensors before comparing the results.</p>
      <h4>Paired tests on Colored Stones</h4>
      <p>I held the seed at 806423, IP-Adapter at 0.60 and ControlNet at 0.40. I examined the diagonal marks at the top and the changes in color underneath.</p>
      ${images('am-three',[
        ['stones-source.png','Reference image','Closely spaced lines over several colors.'],
        ['studio/stones-weight-high.png','LoRA strength 1.85','Strong adapter influence on the reference image.'],
        ['studio/stones-weight-low.png','LoRA strength 0.65','Long lines return at the lower weight.']
      ])}
      <p>From the 1,300-update checkpoint I trained two branches for 48 updates each. One weighted locations equally. In the other, the whole image contributed 50% of the loss, selected areas 30% and neighborhood averages 20%.</p>
      ${images('am-two am-weights',[
        ['studio/stones-uniform.png','Uniform loss','Colored Stones with uniform spatial weighting.'],
        ['studio/stones-overlap.png','Weighted loss','Colored Stones with additional weight on overlapping forms.']
      ])}
      <p>I also trained two fresh adapters for 112 updates each with Min-SNR weighting. To test whether the model could preserve local differences in color, I added a comparison of decoded patches to the second run.</p>
      ${images('am-two am-weights',[
        ['studio/stones-noise.png','Noise prediction','The baseline adapter trained on whole paintings and details.'],
        ['studio/stones-patches.png','With a local color loss','Adapter trained with an extra check on local lightness and color.']
      ])}
      <div class="am-links">${external(tech+'train_lora.py','Training code')}${external(tech+'convert_for_comfy.py','Weight conversion')}${external('assets/authorship/studio/study-record.json','Study data')}</div>`);

    const models = chapter(3,`
      <div class="nm-part">
        <h3>Learning across paintings</h3>
        <p>I wanted to know whether the way I group colors and bend contours would carry into a new subject. I froze Stable Diffusion 1.5 and trained a small set of additional weights called a <strong>LoRA</strong>. I began with seven paintings, reserved two for development and kept one aside for testing.</p>
      </div>
      ${images('am-four',[
        ['p3-lora-base','Base model','Yellow fruit on a table before training.'],
        ['p3-lora-40','40 updates','The same still life after forty updates to the adapter.'],
        ['p3-lora-80','80 updates','Two yellow fruits lengthen and begin to touch.'],
        ['p3-lora-120','120 updates','The elongated shapes meet above the horizontal table edge.']
      ])}
      <p class="am-note">I kept the still-life prompt and starting noise fixed. The fruit lengthened and touched while the edge of the table stayed level.</p>
      <div class="am-columns am-space">
        <div><h3>Training on details</h3>
          <p>The fruit changed shape, but I still couldn’t tell whether the model could keep a line independent of the color beneath it. Over 1,300 updates, I trained on <strong>44 views of 17 paintings</strong>, including close-ups of hatching and overlapping colors. I then tested how much weight to give those areas during training.</p>
          ${training}
        </div>
        <div><h3>Separating the controls</h3>
          <p>I reviewed twelve versions of <em>Colored Stones</em> with their settings hidden. Image 09 caught my eye. It used the painting as a reference and a separate edge guide. <strong>My LoRA was off.</strong> I tested each control alone, then paused training to work on directing specific changes.</p>
        </div>
      </div>
      ${images('am-four am-small-space',[
        ['stones-edges.png','Canny edge map','Thin light edges outline the bands in the original painting.'],
        ['stones-ip.png','Image reference only','Diagonal lines return near the top with IP-Adapter Plus alone.'],
        ['stones-control.png','Edge guide only','ControlNet turns the contours into a landscape of horizontal panels.'],
        ['stones-09.png','Image 09 · Both controls','Diagonal marks return over broader, more uniform fields of blue and yellow.']
      ])}
      <p class="am-note">The single-control tests used the same starting seed as image 09. Some lines came back, but the range of colors behind them narrowed.</p>`);

    const method = note('method','View the guide, mask and test results','How I directed a local revision',`
      <h4>From a proposal to a spatial guide</h4>
      <p>My React and TypeScript interface passes a validated proposal through Node.js and a local Python bridge to ComfyUI. CLIP Vision and IP-Adapter Plus carry image features. The workbench renders the proposed paths and uses Canny edges with ControlNet to guide placement. A mask limits where sampling can change the draft.</p>
      ${images('am-three',[
        ['studio/fish-guide-1.png','First guide','Paths for an initial fish proposal that held the bodies within one contour.'],
        ['studio/fish-guide-2.png','Revised guide','Revised paths describe separate, overlapping fish.'],
        ['studio/fish-mask.png','Shared edit mask','White identifies the editable region, surrounded by a protected black area.']
      ])}
      <p>I softened the inner edge of the mask and composited each edit onto its parent. I used Canvas and Sharp to compare local color and lightness in CIELAB. I saved the prompt, guide, seed, workflow and SHA-256 file fingerprints. I could keep a comment private, apply it once or carry it forward on the same work until withdrawn.</p>
      <h4>Attributing the layout</h4><p>In my earlier <em>Rain Street</em> study, ChatGPT suggested umbrellas and wrote a separate layout script. I liked the result, but saving the render alone hid who had arranged the picture. In the later studies I kept Gemini’s proposal and the instructions I actually used as separate records.</p><h4>Position and emphasis</h4>
      <p>In four matched runs, the guide improved alignment with the intended edges. Over three seeds, 12 of 12 images matched their own guide more closely than the alternative at a four-pixel tolerance. At eight pixels the count fell to 11.</p>
      <p>I compared contrast at three scales across nine regions to flag a concentration near the center. This describes the image. I would need a separate study to measure where viewers looked.</p>
      <h4>Color and locality</h4>
      ${images('am-two am-weights',[
        ['studio/fish-color-text.png','Text and mask','A color revision guided by text in a selected area.'],
        ['studio/fish-color-target.png','With target swatches','A second revision using proposed colors for the same local regions.']
      ])}
      <p>Gemini selected connected regions and suggested target colors. Across four tests on two paintings, 95–99% of selected pixels moved closer to their swatch. Only 44% and 48% reached my specified tolerance in the two fish trials (ΔE76 ≤ 12).</p>
      <div class="am-links">${external(repo+'/tree/main/technical','Code and workflows')}${external('assets/authorship/studio/study-record.json','Test data')}</div>`);


    const workbench = chapter(4,`
      <div class="am-split am-control">
        <div>
          <h3>The edit that erased my lines</h3>
          <p>I asked Gemini to open a closed contour in the lower left of a composition. It opened the shape and erased the hatching beside it. I wanted the opening from the new version and the lines from the old one.</p>
          <p>I connected my workbench to ComfyUI so I could combine the two versions with a mask. I used the revised image inside the white area and kept the previous version everywhere else.</p>
        </div>
        ${images('am-blue',[
          ['p3-blue-horizontal','Before the edit','Three dark blue bands cross washes of color and diagonal lines.'],
          ['p3-gemini-detail','Lost hatching','A detail of Gemini’s edit with the hatching erased.'],
          ['p3-edit-mask','Edit mask','White shows where I allowed the revision through.'],
          ['p3-composite-detail','Restored lines','Hatching survives next to the open contour in the composite.']
        ])}
      </div>
      <div id="authorship-tools" class="am-space">
        <h3>From feedback to a new image</h3>
        <p>My first prototype saved comments. To make a comment useful in the next image, I needed to connect it to a version, a location and an instruction. I developed the interface with coding assistance. Each revision keeps a link to its source, settings and my notes.</p>
        <div class="am-trio am-small-space">
          <div><h4>Observation</h4><p>I send a painting and its current study to Gemini in the browser. It describes the visual relationships before seeing my feedback.</p></div>
          <div><h4>Composition</h4><p>I share selected notes. Gemini proposes the prompt and layout. I bring both into my workbench by hand, where I can revise or discard them.</p></div>
          <div><h4>Revision</h4><p>IP-Adapter Plus carries the reference. ControlNet guides placement. I can limit a change to one region, run it locally and return the result to Gemini for another pass.</p></div>
        </div>
        <div class="am-links">${method}</div>
      </div>`);

    const lotus = [
      ['studio/lotus-reference.png','Starting image','Muted green and ochre bands above rounded forms.'],
      ['studio/lotus-a.png','Accents below','New orange and yellow marks gather in the bottom third.'],
      ['studio/lotus-b.png','Accents throughout','Yellow and orange marks recur at different heights.']
    ];
    const lens = `<div class="am-lens" data-am-lens role="group" aria-label="Lotus Leaves, aligned color details">
      <p id="am-help" class="am-note">Hover or tap to compare the same detail in all three images.<span class="am-key-help"> You can also focus a painting and use the arrow keys.</span></p>
      <div class="am-plates am-three">${lotus.map(([name,label,alt])=>`<figure class="case-figure am-figure">
        <button type="button" class="am-lens-surface" aria-label="Inspect ${e(label)}" aria-describedby="am-help">
          ${picture(e,name,alt)}<span class="am-frame" aria-hidden="true"></span>
        </button>
        <div class="am-detail" aria-hidden="true">${picture(e,name,'')}</div>
        <figcaption>${e(label)}</figcaption>
      </figure>`).join('')}</div>
    </div>`;
    const fishNotes = note('fish','Inspect the local revision tests','Little Fish · What the mask protected',`
      <p>Changing a description of the water had changed the fish as well. In an earlier test, just 23% of two samples on the fish were dark in one image, compared with 52% in another. I preferred the first one because I could still see the warmer colors through the curve.</p>
      ${images('am-two am-weights',[
        ['fish-v3.png','Water prompt 1','Pink and orange patches break through the dark arc of the fish.'],
        ['fish-v4.png','Water prompt 2','Dark color occupies more of the body after changing the water description.']
      ])}
      <h4>Testing the limits of a mask</h4>
      <p>In the later workbench test I used the first draft as the parent for both local revisions. I kept the mask, seed (112916), reference strength (0.60) and ControlNet strength (0.50) fixed. Gemini changed the prompt and the paths together.</p>
      ${images('am-three',[
        ['studio/fish-full.png','Full redraw','A full redraw with the first guide changes the surrounding water.'],
        ['studio/fish-revised.png','Second local edit','Interlocking blue and orange fish with the original water preserved.'],
        ['studio/fish-alternate.png','Another seed','With seed 112917 the shapes turn red and become more abstract.']
      ])}
      <p>All seven local runs protected the 347,182 pixels outside the mask. Changing the seed still affected how readily I could recognize the fish.</p>
      <div class="am-links">${external(measurements,'Color measurements')}${external('assets/authorship/studio/study-record.json','Mask checks')}</div>`);
    const results = chapter(5,`
      <div class="am-split am-lotus">
        <div>
          <h3>Lotus Leaves</h3>
          <p>One early proposal placed a single form so centrally that my eye stayed there. I asked for a different distribution of visual weight and let Gemini propose the layouts.</p>
          <p>I saw the two proposals without labels. The leaf shapes, dots and broken lines helped me recognize the <strong>vertical</strong> study. In the <strong>horizontal</strong> study, those marks opened into a hazy landscape. I kept both.</p>
        </div>
        ${images('am-three am-leaves',[
          ['lotus-source.jpg','Original','Green leaf forms and dark broken lines against a gray ground.'],
          ['studio/lotus-vertical.png','Vertical study','Groups of leaves, dots and white strokes move across an olive ground.'],
          ['studio/lotus-horizontal.png','Horizontal study','The marks spread into an abstract green and gray landscape.']
        ])}
      </div>
      <div class="am-split am-lotus-color am-space">
        <div>
          <h3>What I meant by a “pop” of color</h3>
          <p>In another study I missed the pale yellows and oranges of the original. I preferred the last revision. A yellow near the top echoed one below, and the smaller marks at the bottom gave my eye somewhere to linger.</p>
          <p>The middle image differed from the starting image in <strong>2.54%</strong> of its pixels, all in the lower third. The last differed in only <strong>1.85%</strong>, with changes near the top, middle and bottom. I had been asking for a rhythm between colors.</p>
          <p class="am-note">I recorded my response first. The edits followed different paths, so the counts describe where each image changed without explaining the preference on their own.</p>
        </div>
        ${lens}
      </div>
      <div id="authorship-fish" class="am-space">
        <h3>Little Fish</h3>
        <div class="am-columns">
          <p>I loved the water in the first proposal. The fish looked like a plate of dumplings. A single rating would have lost half my response, so I kept the water and asked for a new arrangement of bodies.</p>
          <p>The first local edit still enclosed the fish in a shell. I showed Gemini the result. It revised the wording and the guide. Starting from the same draft and mask, the bodies finally separated.</p>
        </div>
        ${images('am-four am-fish am-small-space',[
          ['studio/fish-original.jpg','Original painting','Pink and orange patches inside a dark curve over green water.'],
          ['studio/fish-a.png','First proposal','Pink shapes gathered in a pod in blue-green water.'],
          ['studio/fish-first-pass.png','First local edit','A single shell still encloses the shapes.'],
          ['studio/fish-revised.png','After the second pass','Three blue and orange fish interlock in turquoise water above two trailing pink spots.']
        ])}
        <p class="am-note">Both local edits preserved all 347,182 pixels outside the mask. I could check that boundary exactly. It still took a second look to recognize the fish.</p>
        ${fishNotes}
      </div>
      <div class="am-split am-space" id="authorship-stones">
        <div>
          <h3>Colored Stones</h3>
          <p>I wanted to keep the lines crossing translucent layers. I preferred the fuller composition. The other had more sharp edges, yet it felt fragmented against a hazy ground. Lowering the edge count in a revision still left the relationship between the layers for me to judge.</p>
        </div>
        ${images('am-three',[
          ['studio/stones-a.png','My selection','Yellow, violet and blue forms fill the frame.'],
          ['studio/stones-b.png','Fragmented study','Black fragments are scattered across a diffuse field.'],
          ['studio/stones-test.png','Revised structure','Broad angular planes replace some scattered marks.']
        ])}
      </div>`);


    const bowl = note('bowl','See how I selected the bowl study','Flowers and a vessel · Image guidance',`
      <p>I used my original painting as the reference. A coding assistant proposed the bowl and prepared its guide. I varied the IP-Adapter weight while keeping the prompt, guide, starting noise and model fixed.</p>
      ${images('am-four',[
        ['p3-reference-0','Reference off','A shallow vessel on the table with the image reference off.'],
        ['p3-reference-020','Weight 0.20','Flowers on a pale pink ground at a low reference weight.'],
        ['p3-reference-035','Weight 0.35 · S1','A brighter center and more defined leaves around the shallow bowl.'],
        ['p3-reference-100','Weight 1.00','Denser flowers and brighter yellows at full reference weight.']
      ])}
      <p>At 0.35 I could see a blue shadow in the leaves and a brighter yellow in the bowl. There was still space between the flowers. I chose this version to repaint.</p>
      <p class="am-note">ComfyUI · Stable Diffusion 1.5 · 120-update LoRA at 0.60 · ControlNet at 0.65 · seed 112916</p>`);
    const tileArchive = note('kiln','View all eight tiles before and after firing','Eight tiles, two states',`
      <p>I photographed each underglaze painting before applying clear glaze and again after the glaze firing. I used these pairs to judge how the kiln changed the balance of the colors.</p>
      <div class="am-pair-archive">${kilnPairs.map(([first,last],i)=>`<section>
        <h4>0${i+1} &nbsp; ${e(tileNames[i])}</h4>
        ${images('am-two',[[first,'Before glaze','The underglaze painting for '+tileNames[i]+'.'],[last,'After firing','The glaze-fired tile for '+tileNames[i]+'.']])}
      </section>`).join('')}</div>`);
    const ceramics = chapter(6,`
      <div class="am-columns">
        <div><h3>Composing for a circle</h3>
          <p>I brought selected vertical and horizontal studies back into the studio. For <em>Flowers and a Vessel</em>, I chose a horizontal study that opened up my dense floral painting. I redrew the bowl and stems to fit the round tile and mixed a new palette from the available underglazes.</p>
          ${bowl}
        </div>
        <div><h3>Working between firings</h3>
          <p>Clay drew water from my brush as I painted. On this tile I sketched in underglaze, bisque-fired it, added color and bisque-fired it again. After the clear glaze firing, the leaves looked almost black. The yellow-green center now drew my eye into the bowl.</p>
        </div>
      </div>
      ${images('am-vessel am-small-space',[
        ['new_right-o.jpg','Pink & Violet Flowers','The original painting is densely filled with pink and violet blooms.'],
        ['new_right-s1.jpg','Horizontal study · S1','Pink flowers sit in and around an oval bowl on a pink ground.'],
        ['painted-05.webp','Tile 05 · Underglaze','A hand-painted bowl on a round tile with blue leaves.'],
        ['fired-05.webp','Tile 05 · Fired','Leaves darken and the yellow-green center becomes brighter after firing.']
      ])}
      <div class="am-space">
        <h3>The lily tile</h3>
        <p>I finished painting the lilies on unfired clay. The petals changed little in the bisque firing. After the clear glaze firing, the upper petals appeared brighter yellow against the deeper blue.</p>
        ${images('am-making am-small-space',[
          ['p3-cutting-clay','Cutting the clay','A round cutter on a slab of clay.'],
          ['p3-painting-clay','Underglaze sketch','Brushes beside a hand-drawn tile.'],
          ['p3-lily-contours','Lily contours','The lily’s drawn contours on unfired clay.'],
          ['p3-lily-underglaze','Before clear glaze','Pale petals over a blue ground, before glazing.'],
          ['p3-lily-fired','After glaze firing','Yellow petals above blue and green areas on the fired tile.']
        ])}
        <p class="am-note">Mayco Fundamentals underglaze · cone 04 bisque · clear glaze fired to cone 6</p>
        ${tileArchive}
      </div>`);

    const references = note('references','View the technical references','Technical reading',`
      <h4>Subject and style</h4>
      <p>${external('https://openaccess.thecvf.com/content/ICCV2025/papers/Fu_Co-Painter_Fine-Grained_Controllable_Image_Stylization_via_Implicit_Decoupling_and_Adaptive_ICCV_2025_paper.pdf','Co-Painter')} and ${external('https://arxiv.org/abs/2412.04465','UnZipLoRA')} led me to evaluate color, stroke and subject separately.</p>
      <h4>Image guidance</h4>
      <p>${external('https://paircustomization.github.io/','Pair Customization')} and ${external('https://arxiv.org/abs/2302.08453','T2I-Adapter')} informed how I tested each input in paired renders.</p>
      <h4>Training objectives</h4>
      <p>I used ${external('https://arxiv.org/abs/2303.09556','Min-SNR')} weighting in the later paired runs. ${external('https://arxiv.org/abs/2411.04873','Boosting Latent Diffusion with Perceptual Objectives')} prompted my test with decoded patches.</p>
      <h4>Layers and feedback</h4>
      <p>${external('https://arxiv.org/abs/2505.21541','DiffDecompose')} raised the question of how much a photograph can reveal about layers of paint. ${external('https://styledrop.github.io/','StyleDrop')} made me consider when feedback should influence a new image.</p>`);
    const reflection = chapter(7,`
      <div class="am-split" id="authorship-swan">
        <div>
          <h3>Where control fell short</h3>
          <p>In my swan studies I could bring back the hatching, yet in seven vertical variations I still struggled to trace each head to its body. I kept a horizontal study, <em>Empty Theater</em>, where the curves took on a new use as tiers of seats.</p>
          <p>When I changed the seed in <em>Little Fish</em>, the water stayed intact and the fish became harder to recognize. I could reliably protect a region. I couldn’t guarantee what would appear inside it.</p>
        </div>
        ${images('am-two',[
          ['swan-base.png','Swan · Vertical study','A wing and the long curves of a neck become difficult to separate.'],
          ['swan-theatre.png','Empty Theater · Horizontal study','Curving tiers echo the arcs in the swan study.']
        ])}
      </div>
      <div class="am-columns am-space">
        <div><h3>What I learned</h3>
          <p>I began by trying to teach a model how I paint. In the process I learned that I might want only the water in an image, or the distance between two yellows. I could finally name something I had been doing by instinct.</p>
          <p>I locate my authorship in deciding which of those relationships to carry forward, which to change and how to make them again by hand.</p>
        </div>
        <div><h3>Beyond my own practice</h3>
          <p>So far, the choices I have studied are my own. Simplifying brush texture helped me see color. For another painter, the texture might be the point. That is why the color study is optional.</p>
          <p>I want to invite people without formal art training to compare proposals for one work, then make a second with the suggestions hidden. What do they notice and change on their own?</p>
        </div>
      </div>
      <div class="am-links am-end">${references}</div>`);
    return [research,directions,models,workbench,results,ceramics,reflection,
      '<dialog class="am-folio" aria-labelledby="am-folio-title"></dialog>',...notebook].join('');
  }


  function setup(article,listen) {
    const folio = article.querySelector('.am-folio');
    let returnTo = null;
    listen(article,'click',event=>{
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-am-image')) {
        const image = button.querySelector('img');
        const label = button.dataset.amLabel || button.closest('figure').querySelector('figcaption').textContent;
        showImages([{src:image.getAttribute('src'),alt:image.alt,label}],label,button);
      } else if (button.dataset.amOpen) {
        const entry = article.querySelector('#am-note-'+button.dataset.amOpen);
        if (!entry || folio.open) return;
        returnTo = button;
        folio.replaceChildren(entry.content.cloneNode(true));
        folio.querySelector('h3').id='am-folio-title';
        folio.showModal();
        folio.scrollTop = 0;
      } else if (button.hasAttribute('data-am-close')) folio.close();
    });
    listen(folio,'click',event=>{
      if (event.target!==folio) return;
      const r=folio.getBoundingClientRect();
      if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) folio.close();
    });
    listen(folio,'close',()=>{
      if (folio.open) return;
      folio.replaceChildren();
      if (returnTo?.isConnected) returnTo.focus({preventScroll:true});
      returnTo=null;
    });
    // A single normalized sampling rectangle drives all three registered views.
    // The full images remain visible. Crops are CSS views into the same files.
    const lens=article.querySelector('[data-am-lens]');
    const w=0.4, h=w*512/896*0.7;
    let x=0.70,y=0.85;
    function position(cx,cy) {
      x=Math.max(w/2,Math.min(1-w/2,cx));
      y=Math.max(h/2,Math.min(1-h/2,cy));
      lens.style.setProperty('--am-x',(100*(x-w/2))+'%');
      lens.style.setProperty('--am-y',(100*(y-h/2))+'%');
      lens.style.setProperty('--am-w',100*w+'%');
      lens.style.setProperty('--am-h',100*h+'%');
    }
    position(x,y);
    for (const pane of lens.querySelectorAll('.am-lens-surface')) {
      const atPointer=event=>{
        const rect=pane.getBoundingClientRect();
        if (rect.width && rect.height) position((event.clientX-rect.left)/rect.width,(event.clientY-rect.top)/rect.height);
      };
      listen(pane,'pointermove',event=>{if(event.pointerType!=='touch') atPointer(event)});
      listen(pane,'click',event=>{
        if (event.detail) atPointer(event);
        else position(.71, y>.5 ? .15 : .85);
      });
      listen(pane,'keydown',event=>{
        const step = event.shiftKey ? .1 : .025;
        const delta={ArrowUp:[0,-step],ArrowDown:[0,step],ArrowLeft:[-step,0],ArrowRight:[step,0]}[event.key];
        if (!delta) return;
        event.preventDefault();
        position(x+delta[0],y+delta[1]);
      });
    }
  }
  window.AuthorshipStudy = {chapters,cover,body,setup};
})();
