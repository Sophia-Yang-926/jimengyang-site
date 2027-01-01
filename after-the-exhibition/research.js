/* Sources: studio notes and installation photos, the artist interview, the archived
   meshes and the Quest scene. Rendered studies are distinct from field records. */
(() => {
 const img='/assets/after/research/', media='/after-the-exhibition/demo/media/'
 const read=(title,href)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${title}</a>`
 const cite={
 eva:read('Eva Hesse’s <i>Expanded Expansion</i>','https://www.guggenheim.org/press-release/guggenheim-museum-presents-eva-hesse-expanded-expansion'),
 still:read('Clyfford Still Museum','https://clyffordstillmuseum.org/art-artist/conservation/'),
 hours:read('Yale’s treatment of <i>The Hours</i>','https://www.getty.edu/publications/conserving-canvas/iv-case-studies/24/'),
 }
 const cci='https://www.canada.ca/en/conservation-institute/services/'
 const note=(name,url)=>read(name,cci+'conservation-preservation-publications/canadian-conservation-institute-notes/'+url+'.html')
 const guide=(name,url)=>read(name,cci+'preventive-conservation/guidelines-collections/'+url+'.html')
 const photo=(name,alt,css='')=>`<img class="${css}" loading="eager" decoding="async" src="${img}${name}.jpg" alt="${alt}">`
 const clip=(name,alt)=>`<video controls playsinline muted preload="none" poster="${img}${name}.jpg" src="${img}${name}.mp4" aria-label="${alt}"></video>`
 const caption=(txt)=>`<figcaption>${txt}</figcaption>`
 const hdr=(title,subtitle)=>`<div class="ate-intro"><h3>${title}</h3><p>${subtitle}</p></div>`
 const opts=(name,items,id,idx=0)=>`<div class="lab-menu" role="group" aria-label="${name}">${items.map((s,i)=>`<button type="button" data-option="${id}" data-i="${i}" aria-pressed="${i===idx}">${s}</button>`).join('')}</div>`
 // Gallery IDs are shared by the 3D labels, packing plans and material studies.
 // Dates here refer to the physical works, independently of the 2026 VR models.
 const originals=[
  {title:'Giverny, Missouri',date:'2026'},
  {title:'Care',date:'2025'},
  {title:'Her body was here before I found it',date:'2026',artist:'Jana Yan',url:'https://www.jana-yan.com/installation/remaining'},
  {title:'A Flame Takes Shape',date:'October 2025'},
  {title:'There Is No Water Like That of Home',date:'2026',artist:'Jana Yan',url:'https://www.jana-yan.com/installation/nowaterlikehome'},
  {title:'After Sophia Yang',date:'2026'},
  {title:'Lavender Takes Flight',date:'October 2025'},
  {title:'A Butterfly Takes Wing',date:'October 2025'},
  {title:'Wedding Song, Second Stanza',date:'2026'},
  {title:'A Sprig of Borrowed Spring',date:'April 2026'}
 ].map(work=>({artist:'Sophia Yang',...work}))
 const workNames=originals.map(work=>work.title)
 const sculpture=originals[2]
 // Map locations expressed in metres. The plan has a small dark annex at its lower left.
 const loc=[[4.22,1.22],[1.25,-1.2],[3.92,-1.51],[-5.87,1.98],[-6.2,-1.99],[.26,2.35],[-2.64,-.19],[-2.76,-1.93],[-1.9,-3.08],[-1.16,-.71]]
 const risks=['Breakage','Deformation','Moisture','Site dependence','Portability']
 const works=[
  [[1,2],'Oil on primed canvas','My 54-inch painting occupies a wall even in storage. Removing the stretcher saves room, but a stiff ground can retain a bend.'],
  [[0,2],'Glazed ceramic, steel and chain','The cage needs clearance. The ceramic pieces need separation. Cutting the steel to save space creates an exposed edge.'],
  [[1,3],'Silicone, plaster, foam, fabric, wire and steel','The body forms took shape on their supports. Changing where the weight rests can change the sculpture’s silhouette.'],
  [[1,2,3],'Paper, rods, air and light','A damp paper tip can curl, changing the moving shadow. Reinstallation also depends on the positions of the rods, the fan and the lamp.'],
  [[3,4],'Two receivers and a projection','Jana sized the receivers to fit a car trunk. The hardware can travel, but alignment with the projected sea has to be rebuilt.'],
  [[0,3,4],'Twenty painted panels in ten pairs','One panel fits in my hands. A loose crossbar can pull wood fibers away. The work also depends on keeping the pairs in sequence.'],
  [[1,3],'Inscribed film and a kite frame','The film twists at the joint. Rehanging the frame also means restoring the direction of the current that makes the writing move.'],
  [[1,3,4],'Cut wings, two tails and moving air','The light wings travel flat. The tails can tangle or crease, and their movement depends on the fan.'],
  [[0,4],'Oil on canvas','This 16-inch square can travel on its stretcher. The surface still needs a gap between the paint and the wrapper.'],
  [[0,4],'Pierced ceramic stool','The stool fits in one box. Its openwork leaves narrow ceramic bridges that need protection from point loads.']
 ]
 const map=`<div class="lab-block lab-map" id="ate-space-tour">
   ${hdr('What has to survive the move?', 'I chose works from our exhibition to compare what makes them difficult to keep. A small object may be easy to carry and easy to break. A large installation may fit in a car but depend on a particular room. Select a handling concern to locate the works it affects.')}
   ${opts('Filter works by a handling concern',['All works',...risks],'risks')}
   <div class="lab-plan-grid">
    <div><div class="lab-plan">${photo('plan','Overhead Unity view of the main gallery and two smaller rooms.')}
      ${loc.map(([x,z],i)=>`<button type="button" data-pin="${i}" style="left:${(x+7.75)*7.82}%;top:${(3.19-z)*13.45}%" aria-label="${workNames[i]}" aria-pressed="${i===1}"><span>${i+1}</span></button>`).join('')}
     </div><div class="ate-small lab-count"><span id="lab-count">10 works in the opening gallery</span><span>Unity floor plan</span></div>
     <div class="lab-worklist" role="group" aria-label="Gallery works">${workNames.map((w,i)=>`<button type="button" data-work="${i}" aria-pressed="${i===1}"><span>${i+1}</span> ${w}</button>`).join('')}</div>
    </div>
    <figure class="lab-work" aria-live="polite"></figure>
   </div>
   <div class="ate-note"><h3>Three decisions in VR</h3><div><p>In <i>Care</i>, I can sacrifice part of the structure to save a fragile object. In <i>Giverny, Missouri</i>, a smaller package means taking tension off a painted surface. In Jana’s sculpture, changing the support can change the form itself. I chose these works because “keeping the original” means something different in each case.</p>
   <details><summary>How I counted the works</summary><p>My working archive contains eleven studies. Ten appear in the opening gallery. I counted the twenty panels of <i>After Sophia Yang</i> as one installation. A separate study of <i>Kitchen Knives</i> stayed outside the gallery. Only the three works above have complete packing and reinstallation paths.</p></details></div></div>
   </div>`
 const stages=[
  ['Scan','scan0','Artec OBJ mesh before reconstruction','The Artec scan of the cage and whole peach produced an OBJ with 10,834,448 vertices and 19,177,753 triangles. It recorded shape without a color map. Isolated fragments remained around the steel, and the base of the peach was partly hidden.'],
  ['Geometry','scan1','Reconstructed steel and peach before texturing','I aligned the scan to the rings, isolated their cross sections and rebuilt the steel strips around the measured profiles. I kept the uneven spacing of the arches and interpolated the hidden underside of the peach.'],
  ['Surface','scan2','Black steel and glazed peach after UV mapping','I used close photographs to match the blackened steel. UV coordinates locate the worn finish on each band. A color map carries pigment, a normal map catches fine scratches and a roughness map softens reflections. I built the peach glaze procedurally.'],
  ['Parts','turn','The basket and dome in the Quest build','The Blender model of <i>Care</i> has four independently positioned objects. The cage, whole peach, half peach and slice each have a local pivot. The half came from a second scan and the slice from an earlier model. In Unity the arched top releases from the basket.']
 ]
 const builds=`<div class="lab-block lab-build">
   ${hdr('Reconstructing <i>Care</i>','In Blender I used the scan as a dimensional reference. To make the sculpture come apart in Unity, I had to recover the profile of each steel band and decide how to reconstruct the surfaces beneath it.')}
   ${opts('Stages of the Care model',stages.map(x=>x[0]),'scan')}
   <div class="lab-build-body"><figure id="lab-scan-frame"></figure><div><div class="lab-stage-copy" aria-live="polite"></div>
    <details><summary>Mesh and texture studies</summary>
    ${photo('raw','Three measured views of the untextured scan','lab-raw')}
    <p>The rebuilt cage uses 126,070 triangles and the whole peach 81,920. Refitting the profiles preserved separate rings and joints that a uniform reduction could merge.</p>
    <div class="lab-atlas">${[['color','Color'],['normal','Normals'],['orm','Surface channels']].map(([k,t])=>`<figure>${photo(k,'Steel texture study, '+t)}${caption(t)}</figure>`).join('')}</div>
    </details></div></div>
  </div>`
 const variants=[
 ['Painting','edge','From a photograph and two videos','I scaled the front to 54 × 26 inches and built the stretcher from four rails, four corner braces and a middle bar. Separate surfaces carry the painted face, plain linen back and irregular primed margin. I placed 67 staples along four edges as a reconstruction.','Canvas turnover and staple line'],
 ['Sculpture','body','From photographs to a support system','I matched three views using the uprights, feet and crossbars as landmarks. The three hanging forms needed independent surfaces, seams and wire cores. Replacing the support could then change the points carrying their weight.','Sections of the reconstructed forms'],
 ['Paper','window','From a traced edge to a moving shadow','Eight traced profiles became individual paper cutouts. In Blender I anchored the joints, delayed the tips and gave the creases a residual bend. Adjusting the wind and lamp showed which marks became visible as shadows.','The paper installation under directional light']
 ]
 const other=`<div class="lab-block lab-other"><div><h3>Building without a scan</h3>
   ${opts('Reconstruction from reference photographs',variants.map(x=>x[0]),'variants')}
   <div class="lab-other-copy" aria-live="polite"></div></div>
   <figure id="lab-reference"></figure></div>`
 const space=`<div class="lab-block lab-medium"><figure>${clip('elevate','A reconstruction of the room layouts, partitions, lights, and installations')}${caption('A reconstruction of the gallery, workbench and storage layouts')}</figure>
   <div><h3>Building the rooms</h3><p>I built a scale model in Unity, setting wall lengths and door openings in meters before placing the works and aiming the lights. The main room needed space to walk around the sculpture. I separated the moving paper from the projection so its light would not wash out the image of the sea.</p>
   <p>In the studio, I placed tools within reach of the work and tested the view across the bench. In storage, the package dimensions determine how much floor area each decision takes up.</p></div>
   </div>`
 const ui=`<div class="lab-touch lab-medium"><figure><img src="/assets/after/handoff.jpg" alt="Six packing choices beside Jana’s sculpture following a new invitation" loading="eager">${caption('Six ways to pack the sculpture, seen through the headset')}</figure>
  <div><h3>Keeping the object in sight</h3><p>I placed translucent choices beside the sculpture. Visitors can see the frame while deciding whether to keep it. The selected method opens its costs, while instructions for handling a tool wait until the workbench.</p>
   <p>In early tests I kept losing the label when I looked from a work to its controls. I gave each work a wider area for leaving than for entering, and let a controller point override a glance.</p>
   <details><summary>How a label opens</summary><p>For the three packable works, the headset checks distance to the nearest visible bounds. A steady look within 2.13 m opens the guide after 0.17 seconds. It can stay open out to 2.52 m. A direct controller ray takes priority after 0.115 seconds. A wall blocks the selection.</p></details></div></div>`


 const storage=`<div class="lab-block lab-storage">
  ${hdr('One plan in three rooms','Change the room while keeping the packages above fixed. Costs update for the selected method and cover four months of storage and handling in the browser scenario. I kept the viewpoint and load constant across the three room studies so the differences in equipment are visible.')}
  ${opts('Storage environment',['Basement','Shared unit','Art storage'],'env',1)}
  <div class="lab-room"><figure id="lab-room-pic"></figure><div class="lab-room-rates" aria-live="polite"></div></div>
  <details><summary>How time and the short loan work on Quest</summary>
   <p>On Quest, each work has a location for each month. A short exhibition takes <i>Care</i> and Jana’s work out of storage for the second month. The painting can join them or stay behind. A work on loan incurs no rent that month. Installation, repacking and transfers are separate charges. The works can return to different rooms.</p>
   <p>For the sculpture, I count a basement month as 1 unit of exposure, a shared unit month as 0.42 and art storage as 0. A loan month adds nothing. These weights control the strength of the visual effect. They are design settings, independent of the fees, and do not represent measured humidity or a probability of damage.</p>
  </details>
  </div>`
 const evidence=`<div class="ate-note lab-caption"><h3>Reading a trace</h3><div><p>In my studio I could document a crease or a torn rail. For the VR scenes, I used conservation studies to locate a plausible change on each surface. The extent and timing of each change are simulated. Select a material to compare the research with the resulting image.</p>
  <details><summary>Two conservation precedents</summary>
   <p>${cite.hours} documents undulations in a canvas with a long storage history. I modeled a shallow bow along the painting’s lower edge. Four months is the duration of my scenario, not a finding from that study.</p>
   <p>The Guggenheim’s work on ${cite.eva} raised a question about how new supports change what survives. Hesse’s latex and Jana’s silicone have different properties. I used that case to frame a decision about support, without transferring a rate of deterioration between materials.</p></details></div></div>`
 const cases=[
 ['Steel','Corrosion at a cut','Cutting through the finish of <i>Care</i> leaves steel exposed. Damp air can accelerate corrosion at that opening.','For cut or flattened arches, a basement interval activates a mark centered on the joint. A surface shader confines the rust to the exposed metal. The simulation keeps the trace when the original steel returns.',note('CCI on iron and steel','care-iron')],
 ['Canvas','An uneven edge','Humidity can change canvas tension. Damp, stagnant air also favors mold. In the simulation, inspection identifies dry stains and rules out active growth.','I displaced the mesh between fasteners to create an uneven edge. Four basement months trigger a separate layer of dark spots. I held the camera still so the marks can be compared with the same area in controlled storage.',guide('CCI on paintings','paintings')+' and '+note('mold on textiles','mould-growth-textiles')],
 ['Silicone','Pressure at a support','Jana described dust collecting on the soft skin. I also explored what might happen when weight shifts from a frame to a set of cables.','I placed contact points on the body meshes. The shader adds dust and pressure marks while the forms rest. As the cables take the load, I bend the geometry near the new contact points. The wires follow the moving surface.',guide('CCI on plastics and rubbers','caring-plastics-rubbers')],
 ['Repair','Original or replacement steel','The flattened arches save space in the crate. Keeping the original metal requires another visit to the shop.','In the Quest model, reshaping and welding use an estimated 1.5 hours at $110 per hour, or $165. New arches add $24.56 for six feet of strip steel. The browser study assumes replacement, at $189.56. Neither estimate includes a shop minimum.',read('Mannon Metal Works',window.ATEmaterials.catalog.shop.url)+' and '+read('steel stock',window.ATEmaterials.catalog.steel.url)]]
 const traces=`<div class="lab-block lab-detail">
   ${opts('Look closely at a simulated condition',cases.map(s=>s[0]),'material')}
   <div class="lab-detail-grid"><div id="lab-damage-photo"></div><div id="lab-damage-info" aria-live="polite"></div></div>
  </div>`
 const ledger=`<details class="lab-receipt"><summary>Trace the costs to material prices</summary>
  <p>Choose any method to check its quantities and source prices. The receipt starts with the sculpture option above. Changing this receipt leaves the comparison unchanged.</p>
  <label for="lab-method">Packing method</label><select id="lab-method"></select>
  <div id="lab-invoice" aria-live="polite"></div>
  <p class="ate-small">I used the project’s December 27, 2026 price sheet and priced the portion of shared stock consumed. Buying full packs can cost more. Each line rounds to cents. Some tape and foam prices assume bulk purchases. The core is a price reference only. Labor hours are estimates for the tasks, separate from paid shop services. The links identify my pricing references. Store prices and availability can change.</p>
  </details>`
 const funds=`<div class="lab-funds">
    <div class="ate-intro"><h3>Why $900?</h3><p>I tested seven budgets between $800 and $1,000. The first that covered packing all three works intact was $900. That left $11.54 for everything that followed. I chose this threshold so that the apparently safest choice would carry a cost elsewhere.</p></div>
    <div class="lab-equation">${['Care','Giverny, Missouri','Jana’s sculpture','Packing alone'].map((label,i)=>`<div><span>${label}</span><strong>${['$78.61','$118.96','$690.89','$888.46'][i]}</strong></div>`).join('')}</div>
    <details><summary>How I tested the budget</summary>
     <p>I combined six approaches for <i>Care</i>, three for the painting and six for the sculpture. In the early prototype I tried all 27 room assignments for month one and again for months two through four. That produced 108 × 27 × 27 = 78,732 simulated accounts per budget.</p>
     <div class="lab-calibration">${window.ATEmaterials.calibration.map(([price,count])=>`<div class="${price===900?'is-cap':''}"><span>$${price.toLocaleString('en-US')}</span><span><i style="width:${count/window.ATEmaterials.calibration.at(-1)[1]*100}%"></i></span><span>${count.toLocaleString('en-US')}</span></div>`).join('')}</div>
     <p class="ate-small">Affordable combinations of packing and room assignments at each budget. The early test charged for an entire indoor unit, ${read('$41',window.ATEmaterials.catalog.compact.url)} per month for smaller items or ${read('$144',window.ATEmaterials.catalog.rent.url)} if the sculpture was stored there. At $900, 7,374 combinations fit.</p>
     <p class="ate-small">I later modeled a shared lease. The study below charges only for occupied floor space, fixes a single room for four months and counts each packing plan once. Both tests measure available choices, not visitor behavior.</p>
    </details></div>`
 const labor=`<label class="lab-pay"><input type="checkbox" id="lab-wages">Pay for the artists’ time</label>
   <p class="ate-small">I valued each hour of packing and reassembly at ${read('$24.37',window.ATEmaterials.catalog.hour.url)}, the 2025 median for museum technicians and conservators in the St. Louis area. I used this as a reference rate for the simulation.</p>`
 const coda=`<div class="ate-note lab-why"><h3>What a budget leaves out</h3><div>
   <p>I gave visitors no score for keeping a work intact. Giving up the steel frame frees money for another work. At reinstallation, the body hangs from cables instead. The same decision appears first as a saving and later as a change in form.</p>
   <p>In my recorded run, the accounts balanced because the artists supplied 34½ hours without pay. Counting those hours at the reference rate brings the cost to <strong>$1,710.93</strong>. Only the ledger records the artists’ contribution to what visitors see in the final room.</p></div></div>`
 function setup(root,listen){
  const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s))
  const press=(b,x)=>b.setAttribute('aria-pressed',String(!!x))
  function group(id,fn,first=0){
   const buttons=all('[data-option="'+id+'"]')
   const apply=n=>{buttons.forEach((btn,i)=>press(btn,n===i));fn(n)}
   buttons.forEach((b,i)=>listen(b,'click',()=>apply(i)))
   apply(first)
  }
  let filter=0,at=1
  const matches=i=>!filter||works[i][0].includes(filter-1)
  function selectWork(i){
   at=i
   for(const group of ['pin','work']) all('[data-'+group+']').forEach((b,j)=>{
     b.disabled=!matches(j);press(b,j===i)
   })
   const w=works[i]
   $('.lab-work').innerHTML=`<div class="lab-specimen specimen-${i}">${photo('map'+i,'Model study of '+workNames[i])}</div>
      <figcaption>${i===2||i===4?'Jana Yan':'Sophia Yang'}<span>${i===5?'Panel 18, model view':'Model view'}</span></figcaption>
      <h4><i>${workNames[i]}</i></h4><p class="ate-small">${w[1]}</p><p>${w[2]}</p>`
   $('#lab-count').textContent=filter?works.filter((w,k)=>matches(k)).length+' works in this group':'10 works in the opening gallery'
  }
  all('[data-pin],[data-work]').forEach(el=>listen(el,'click',()=>selectWork(Number(el.dataset.pin??el.dataset.work))))
  group('risks',v=>{filter=v;selectWork(matches(at)?at:works.findIndex((x,i)=>matches(i)))})
  group('scan',i=>{
    let [label,file,alt,txt]=stages[i]
    $('#lab-scan-frame').innerHTML=(i===3?`<video controls muted playsinline preload="none" poster="/assets/after/care-life.jpg" src="/assets/after/turn.mp4" aria-label="Interacting with the assembled cage in the headset"></video>`:photo(file,alt))+caption(i===3?'Quest 3 recording of the disassembly':'Process reconstruction from the archived meshes')
    $('.lab-stage-copy').innerHTML=`<h4>${['Untextured mesh','Rebuilding the profile','Color, relief and reflection','Independent parts in Blender'][i]}</h4><p>${txt}</p>`
  })
  group('variants',i=>{
    let [_,file,header,txt,alt]=variants[i]
    $('.lab-other-copy').innerHTML=`<h4>${header}</h4><p>${txt}</p>`
    $('#lab-reference').innerHTML=photo(file,alt)+caption(alt)
  })
  group('material',i=>{
    let [_,title,txt,logic,source]=cases[i]
    $('#lab-damage-info').innerHTML=`<h3>${title}</h3><p>${txt}</p><p>${logic}</p><p class="ate-small">${source}</p>`
    $('#lab-damage-photo').innerHTML= i===3 ? `<figure><video controls playsinline muted preload="none" src="/assets/after/weld.mp4" poster="/assets/after/weld.jpg" aria-label="The metal shop in the Quest session"></video>${caption('Repairing the arches in the virtual metal shop')}</figure>` :
       i===2 ? `<figure>${clip('sag','A change in the loaded profile of the sculpture')}${caption('Unity study of deformation near a support')}</figure>` :
       i===0 ? `<figure><img src="/assets/after/rust.jpg" loading="eager" alt="Quest inspection of corrosion on a cut hoop">${caption('Corrosion inspection in the Quest session')}</figure>` :
       `<figure><div class="lab-diptych">${['22','00'].map((id,j)=>`<img src="${media}detail-g2-${id}.webp" loading="eager" alt="Simulated paint edge after ${j?'basement':'climate-controlled'} storage">`).join('')}</div><figcaption><span>Climate control</span><span>Basement</span></figcaption></figure>`
  })
 }

 function money(root,listen,library){
  const $=s=>root.querySelector(s)
  const {db,invoice,cash,time}=library
  const {catalog,methods}=window.ATEmaterials
  const names=[workNames[1],workNames[0],sculpture.title]
  const rooms=['Basement','Shared unit','Art storage']
  const air=[
    'Exposed pipes and masonry identify the basement. I left temperature and humidity uncontrolled. The room costs nothing in this scenario. Exposed metal and the edges of the canvas give visitors a place to look for moisture damage.',
    'The wall unit moderates temperature. Humidity varies independently. Each package occupies a share of the floor, so reducing its footprint reduces the rent.',
    'I added vertical racks and enclosed storage. The model assumes control of temperature and humidity. The facility charges for volume and for moving packages. A controlled room cannot undo a crease made during packing.'
  ]
  const sum=(parts,field)=>parts.reduce((total,p)=>total+p[field],0)
  const methodList=$('#lab-method'), options=Array.from(root.querySelectorAll('[data-option="env"]'))
  methodList.innerHTML=db.work.map((set,j)=>`<optgroup label="${names[j]}">${set.map(m=>`<option value="${m.k}">${j===2?'Sculpture':names[j]} — ${m.name}</option>`).join('')}</optgroup>`).join('')
  const assumptions={
   C0:'I assigned each ceramic object a carton and 6 sq ft of foam for a base, lid and spacers. The intact cage needs 6 more sq ft of foam.',
   C1:'After nesting, the model measures about 30 × 30 × 33 cm. The cage needs 4 sq ft of foam beyond the 18 sq ft for the ceramics, plus 6 sq ft of board for the base and corners.',
   C2:'With the original curves intact, the stacked steel measures about 30 × 30 × 13 cm. I allowed 30 minutes to cut the joints and one hour to align, weld and finish them later.',
   C3:'The flattened steel measures about 50 × 33 × 7 cm. The rings remain. Replacing the arches takes one six-foot steel strip plus shop time.',
   C4:'The longest strip is roughly 93 cm, leaving about 4.5 cm at each end of a 40-inch carton. I allowed four replacement strips and no credit for scrap.',
   C5:'Only the three ceramics enter storage, each in a separate carton. The resulting display has no steel structure.',
   G0:'Each 1.49 × 0.78 m face of the crate takes one sheet of plywood. I used the offcuts for the sides and allowed extra timber beyond the perimeter.',
   G1:'Four layers of board use about 64 sq ft. The old stretcher goes to another use, so reinstallation includes the cost of a new one.',
   G2:'The interleaf covers 1.55 m of canvas plus a 0.96 m turn of the tube, rounded up to three yards. I allowed a new stretcher and roughly one staple every 5 cm.',
   J0:'The six faces of the crate cover about 19 m². Two layers require about thirteen sheets of plywood. I added one sheet for cutting waste.',
   J1:'Three borrowed trays occupy about 44 sq ft. Doubling the pads at points of contact brings the foam to 56 sq ft. The three frame sections travel in one bundle.',
   J2:'I assumed three borrowed trays and two pads for each form. The film overlaps at the seams. Two cables and two grips per form connect to a borrowed beam.',
   J3:'Five sections share three trays. I allowed three new supports, roughly seven meters of pipe, two hours of metalwork and two joints to fill.',
   J4:'Only the central form and its support remain. The display includes a material sample made with fabric offcuts.',
   J5:'Only a box and tissue for the photographic record remain. An exhibition of the photographs cannot restore the original sculpture.'
  }
  function receipt(){
   const p=db.work.flat().find(x=>x.k===methodList.value)
   const describe=(a,s)=>s?a+' '+s:a
   const band=(title,side,total,hrs)=>`<section><h4>${title}</h4><p class="ate-small">${time(hrs)} of artist time</p>
     <dl>${methods[p.k][side].map(([k,n,amount],i)=>{
      const item=catalog[k], unit=p[side][i][1]
      return `<div><dt>${read(item.label,item.url)}<small>${unit} × ${cash(item.cents)} / ${describe(item.per,item.u)}</small></dt><dd>${cash(amount)}</dd></div>`
     }).join('')||'<div><dt>No additional materials</dt></div>'}
     <div><dt>${title} cost</dt><dd>${cash(total)}</dd></div></dl></section>`
   const dims=methods[p.k].packages.map(([a,b,c,n])=>`${n} × (${[a,b,c].map(d=>Number((d/10).toFixed(1))).join(' × ')} cm)`).join(', ')
   $('#lab-invoice').innerHTML=`<p>${assumptions[p.k]}</p><p>${dims}. The first two dimensions give the footprint in storage, ${p.area.toFixed(2)} sq ft in total. The third gives height. Rounded for display.</p><div class="lab-bands">${band('Packing','now',p.pack,p.hours[0])}${band('Reinstallation','later',p.remount,p.hours[1])}</div>`
  }
  listen(methodList,'change',receipt)
  let site=1,method=-1
  function room(){
   options.forEach((e,i)=>e.setAttribute('aria-pressed',String(site===i)))
   const row=invoice(db,[1,2,method],[site,site,site])
   const lots=sum(row.parts,'count'), cube=sum(row.parts,'mm3')/304.8**3
   const rentDetails=[
    `<p>I treated an available basement as borrowed space, with no added rent or handling charge. Access to that space is itself a resource.</p>`,
    `<p>My ${read('St. Louis reference unit',catalog.rent.url)} measured 10 × 15 ft. After reserving a 2 × 15 ft aisle, I divided $144 by the remaining 120 sq ft. That gives $1.20 per square foot per month. The artist rents a share, with a single $29 setup fee.</p>
    <dl>${row.parts.map((p,i)=>`<div><dt>${i===2?'Sculpture':names[i]}<small>${p.area.toFixed(2)} sq ft</small></dt><dd>${cash(p.rent)}</dd></div>`).join('')}</dl>
    <p>${cash(row.month1)} per month × 4 + ${cash(row.setup)} = ${cash(row.storage)}. I used the unrounded dimensions of each package.</p>`,
    `<p>I used a New Jersey fine art warehouse as a specialist benchmark. The older schedule in my notes lists $145 per month plus $1.45 per cubic foot. The current schedule omits those monthly rates. ${read('Renwick’s service schedule',catalog.gate.url)} is the reference for handling. These are scenario rates, separate from the St. Louis rental quote.</p>
    <p>${lots} packages occupy ${cube.toFixed(2)} cu ft. Storage comes to ${cash(row.month1)} a month. Each transfer costs $45 for the first package plus $4.50 for each additional one. The browser study includes intake, pickup and return of <i>Care</i>, and final collection.</p>
    <p>${cash(row.specialist)} for four months + ${cash(row.handling)} for transfers = ${cash(row.storage)}.</p>`
   ]
   const open=$('.lab-room-rates details')?.open
   $('#lab-room-pic').innerHTML=photo('room'+site,'Storage study in the '+rooms[site].toLowerCase())+caption('Unity environment study of the '+['basement','shared unit','art storage facility'][site])
   $('.lab-room-rates').innerHTML=`<h4>${cash(row.storage)} for storage</h4><p>${air[site]}</p>
     <dl><div><dt>Including packing and reinstallation</dt><dd>${cash(row.bill)}</dd></div><div><dt>${row.remaining<0?'Over budget':'Remaining'}</dt><dd>${cash(Math.abs(row.remaining))}</dd></div></dl>
     <details ${open?'open':''}><summary>How I calculated storage</summary>${rentDetails[site]}</details>`
  }
  options.forEach((b,i)=>listen(b,'click',()=>{site=i;room()}))
  return i=>{if(i===method)return; method=i;methodList.value='J'+i;receipt();room()}
 }
 window.ATEresearch={originals,workNames,sculpture,map,builds,variants:other,space,ui,storage,evidence,traces,ledger,funds,labor,coda,setup,money}
})()

