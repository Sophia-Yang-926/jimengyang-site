/* A garden made from Sophia's paintings and her Project 3 model studies.
   The painted petals hinge independently around their points of attachment. */
(() => {
  'use strict';
  const LILY_TOP = 'M223 1034C192 1000 194 953 221 901C243 857 264 818 302 790L369 764C310 723 280 666 261 603C313 630 343 650 402 685C347 618 317 594 331 556C382 552 432 581 490 644C472 555 493 484 520 438L600 414C618 497 621 569 629 635C708 471 817 355 927 316C915 384 861 447 827 497C788 578 741 647 686 705C749 672 795 677 833 708C882 756 887 825 857 877C815 889 793 810 789 787C745 751 699 785 653 817C606 852 581 878 545 932C523 982 504 1022 478 1035C445 988 436 943 449 902C386 914 340 919 296 965C260 1006 245 1037 223 1034Z';
  const LILY_LOW = 'M230 1740C209 1700 213 1650 251 1573C270 1513 275 1490 294 1470C247 1406 232 1320 257 1267C275 1232 322 1210 366 1222C444 1232 470 1283 491 1316C460 1224 459 1135 475 1090C486 1056 518 1030 541 1024C517 1091 552 1120 579 1164C614 1214 617 1270 603 1320C734 1162 841 1103 965 1052C987 1066 980 1091 995 1117C1044 1180 1030 1270 960 1322C937 1371 908 1401 838 1422C756 1450 705 1462 651 1461C774 1462 842 1489 897 1551C943 1615 963 1670 992 1743C953 1775 931 1782 903 1768C828 1718 759 1676 718 1625C758 1744 705 1792 655 1770C587 1756 593 1696 568 1625C524 1638 510 1672 460 1668C428 1670 418 1620 413 1580C358 1647 308 1680 278 1718Z';
  // The source studies include painted grounds. Outline each flower in its own
  // image coordinates so the same contours work for every petal.
  const blush = 'M67 187Q73 175 102 161Q118 135 137 134Q179 145 222 164L215 141Q223 131 243 136L257 152Q293 104 291 43Q294 5 331 4C389 4 413 28 400 66Q386 106 352 125L314 165C308 216 347 293 307 356Q288 389 260 396L272 502L263 504L243 400Q187 378 178 320Q164 258 126 243Q69 219 67 187Z';
  const highBud = 'M75 83L78 78Q70 58 95 41L130 42L143 36Q152 37 166 59Q190 78 169 104L151 119Q150 144 191 190L215 207Q178 190 145 140C124 122 81 134 75 83Z';
  const lowBud = 'M211 293L218 287L233 294L236 281L254 288L263 281L268 294L294 290L299 303L305 315L292 346L277 363L262 374Q286 431 248 505L242 502Q274 410 255 375Q224 367 215 349L195 311L201 301Z';
  const spray = 'M90 138L138 128L201 193L230 195L214 170L150 146L165 103L134 76L175 1L230 2L244 63L346 130L301 207L280 281L226 312L234 369L181 404L192 302L207 272L143 270Z';
  const cream = 'M68 232Q80 224 70 214L78 188Q99 150 137 173C83 123 180 100 193 143Q201 168 173 172L183 192Q208 131 271 173L282 194L278 217Q343 204 355 270L329 294L316 295Q316 331 281 340Q258 348 240 310L229 293Q216 331 171 332Q127 315 148 272L171 254L142 226Q117 247 68 232Z';
  function study(id, name, label, path, crop) {
    return {id, kind:'flower', label, src:'assets/garden/'+name+'.png', path, crop,
      ratio:crop[2]/crop[3], size:[512,640]};
  }
  // Natural silhouettes measured on three of Sophia's original painted panels.
  // Coordinates refer to the complete panel, so no duplicate files are needed.
  function panel(id, number, crop, path) {
    const size={2:[650,692],6:[650,628],7:[880,489]}[number];
    return {id,src:`assets/art/2026/after-sophia-yang-0${number}-original.webp`,
      size,crop,path,panel:number,ratio:crop[2]/crop[3]};
  }
  const posies = [
    panel('snow',6,[314,290,127,134],
      'M363 324Q362 314 372 308Q376 295 392 312Q404 287 416 304Q430 312 421 329Q438 323 432 347L423 351Q435 354 427 369Q423 380 400 377Q405 392 396 391L381 388Q390 408 374 416Q360 419 360 402Q341 417 331 388Q335 378 348 371L358 363Q344 372 340 356Q326 353 328 377Q313 358 328 346Q337 331 346 345Q354 330 376 342Q366 338 363 324Z'),
    panel('pearl',6,[507,198,141,148],
      'M514 261Q510 249 524 242Q524 224 544 221L558 229Q557 194 590 211L609 226Q635 212 636 244Q653 276 614 278L599 286Q621 290 613 314Q608 336 593 329Q575 357 556 304L556 289Q540 325 522 318Q503 306 537 280Q520 278 514 261Z'),
    panel('star',6,[200,478,100,125],
      'M211 513Q212 486 240 494Q260 474 261 508Q268 482 270 485L275 501L269 529L282 536Q292 522 282 514Q304 514 285 544L268 554Q290 590 247 596Q231 592 252 548Q230 584 206 552Q210 540 217 531Q208 526 211 513Z'),
    panel('peach',7,[211,150,162,148],
      'M218 229Q219 205 244 194Q231 174 261 164Q279 155 290 168L302 158Q312 166 307 192L325 178L318 207Q342 158 356 217Q373 230 357 252L347 279L329 282L316 252Q301 277 280 288L244 262L232 238Q211 252 218 229Z'),
    panel('flame',7,[395,130,282,177],
      'M408 262Q399 237 409 226Q416 216 437 221C426 209 443 203 431 185Q448 188 463 206Q477 218 476 207Q468 192 458 189L480 180Q490 175 483 162Q509 158 516 174Q517 156 527 147Q547 133 554 161Q567 127 589 156Q611 156 610 187Q591 179 591 204C604 186 613 186 624 193Q640 206 612 225Q629 227 643 213Q655 211 663 233Q666 246 640 254Q612 265 601 260Q625 268 615 277Q596 289 572 290Q558 287 562 269Q550 266 550 287Q539 304 524 291Q510 292 499 277Q490 272 504 243Q497 240 492 258Q486 279 461 275C432 301 409 281 408 262Z'),
    panel('sister',2,[339,425,247,237],
      'M354 541C350 510 375 478 385 471Q393 462 405 475Q409 472 406 489Q410 459 441 451Q448 440 464 445Q485 423 516 449Q533 442 547 462Q577 482 572 503Q561 510 546 509Q566 514 568 530Q574 549 568 565Q576 577 559 596Q562 613 544 630Q531 641 518 635L512 627Q487 638 470 611Q469 599 453 614Q434 609 428 591Q412 592 411 579Q374 579 354 541Z'),
    panel('teal',2,[320,318,330,127],
      'M326 379Q334 348 368 333Q391 321 431 347Q453 333 486 346C533 331 565 366 596 374Q621 382 642 380Q629 399 608 405C563 423 534 440 497 422Q460 422 442 396Q433 387 429 364C392 410 344 383 326 379Z')
  ];


  const mist = 'M31 144L43 111L70 80L83 47L113 27L135 19L153 44L201 32L232 68L256 80L288 74L319 123L288 144L256 161L238 180L204 180L183 206L135 216L105 189L80 193L48 174Z';
  const pieces = [
    ...posies,
    study('mist','pink-small-cluster','Pink blossoms',mist,[18,9,315,220]),
    study('spray','spray','Move the small blossoms',spray,[85,0,266,410]),
    study('blush','blush-bloom','Open the blush flower',blush,[56,0,363,510]),
    study('cream','cream-small-cluster','Open the cream blossoms',cream,[60,108,307,250]),
    study('high-bud','burgundy-buds','Open the upper rosebud',highBud,[68,28,152,184]),
    study('low-bud','burgundy-buds','Open the lower rosebud',lowBud,[187,272,125,240]),
    { id: 'leaf-high', kind: 'leaf', label: 'Brush the high leaves', src: 'assets/botanicals/branch-painted.webp', ratio: 1165 / 1350 },
    { id: 'leaf-low', kind: 'leaf', label: 'Brush the trailing leaves', src: 'assets/botanicals/branch-painted.webp', ratio: 1165 / 1350 },
    { id: 'lily-tall', kind: 'flower', label: 'Unfold the red lily', src: 'assets/garden/lilies-painting.jpg', crop: [175, 285, 790, 790], path: LILY_TOP, ratio: 1 },
    { id: 'painted-bloom', kind: 'flower', label: 'Unfold the painted blossom', src: 'assets/botanicals/bloom-original-painting.webp', ratio: 1384 / 1789 },
    { id: 'lily-low', kind: 'flower', label: 'Unfold the orange lily', src: 'assets/garden/lilies-painting.jpg', crop: [180, 990, 900, 840], path: LILY_LOW, ratio: 900 / 840 },
    { id: 'peony', kind: 'flower', label: 'Unfold the peony petals', src: 'assets/botanicals/bloom-peony.webp', ratio: 1 }
  ];
  const mounted = new WeakMap();
  let instance = 0;

  // The gaps between the lobes are different in each painting. Each mask is
  // traced in the local viewBox, with a small overlap under the next petal.
  // Each entry pairs a fold axis angle with a silhouette in percentages.
  const hinges = {
    'lily-tall': {center:[50,60], blades:[
      [-127,'49 65,0 35,0 0,36 0,41 44,47 51,55 61'],
      [-93,'44 63,39 44,33 0,61 0,58 45,55 59'],
      [-52,'46 63,56 43,59 0,100 0,100 44,66 54,52 64'],
      [12,'46 60,65 52,100 42,100 100,76 100,60 67'],
      [-161,'52 59,29 49,0 33,0 66,25 62,48 66'],
      [141,'55 57,24 59,0 63,0 100,24 100,36 80,51 69'],
      [116,'54 55,42 64,34 78,21 100,80 100,62 65']
    ]},
    'lily-low': {center:[44,48], blades:[
      [-98,'42 54,33 40,22 0,54 0,48 40,49 51'],
      [-32,'40 52,46 38,51 0,100 0,100 57,52 57'],
      [-143,'49 51,36 37,27 0,0 0,0 62,14 59,42 56'],
      [32,'43 46,52 54,100 54,100 100,64 100,59 76,46 59'],
      [140,'47 48,38 51,12 56,0 59,0 100,20 100,27 72,44 57'],
      [93,'41 45,25 71,18 100,67 100,61 75,50 56']
    ]},
    peony: {center:[52,36], blades:[
      [-144,'50 39,26 44,0 37,0 0,44 0,44 23,54 34'],
      [-89,'47 38,42 22,39 0,71 0,69 21,62 36'],
      [-47,'49 37,65 18,68 0,100 0,100 32,83 37,62 44'],
      [9,'48 36,76 33,100 30,100 48,80 53,72 54,59 48'],
      [43,'52 38,76 50,100 45,100 77,64 77,59 61,49 49'],
      [85,'50 36,61 48,67 72,40 70,32 59,40 46'],
      [158,'55 34,35 38,0 31,0 56,29 60,40 58,53 46'],
      [125,'53 37,38 47,21 51,28 63,45 67,52 57,60 44']
    ],base:'0 50,18 55,34 61,50 65,67 69,100 73,100 100,0 100'},
    blush: {center:[54,48], blades:[
      [-50,'46 52,35 0,100 0,100 54,61 58'],
      [-153,'55 55,0 52,0 0,38 0,50 28,68 40'],
      [38,'52 34,72 30,100 48,100 82,51 84,47 62'],
      [143,'57 39,33 45,0 46,0 84,56 84,62 58']
    ],base:'20 65,85 65,85 100,20 100'},
    'painted-bloom': {center:[42,56], blades:[
      [-72,'36 61,6 23,57 20,72 33,68 45,50 60'],
      [-22,'39 56,57 33,77 38,100 39,100 70,66 79,45 70'],
      [42,'39 53,81 64,100 61,100 100,39 100,30 69'],
      [108,'43 54,54 76,42 100,0 100,0 72,21 66'],
      [178,'47 55,20 45,17 30,0 29,0 82,18 72,31 67']
    ],base:'42 0,100 0,100 39,76 43,62 32,47 25'}
  };
  // Only transparent artwork ever reaches a moving layer. The original RGB
  // studies stay offscreen, including during decode, hover and spring-back.
  function layer(p,part='whole'){
    return `<canvas class="garden-fallback" aria-hidden="true" data-paint="${p.id}" data-part="${part}"></canvas>`;
  }
  function blossom(piece) {
    const {center,blades,base} = hinges[piece.id];
    const petals=blades.map(([angle],i)=>{
      const a=Math.PI*angle/180;
      const axis=[-Math.sin(a),Math.cos(a)].map(n=>n.toFixed(3)).join(',');
      const direction=Math.cos(a)<0?-1:1;
      const bend=Math.round(32+10*Math.abs(Math.cos(a))+i%3*3);
      const twist=direction*(Math.sin(a)<0?15:6);
      return `<span class="petal" style="--axis:${axis},0;--fold:${bend}deg;--bend:${twist}deg;--rest:${Math.round(17+10*Math.abs(Math.cos(a))+i%3*2)}deg;--tilt:${direction*(2+i%3)}deg;--delay:${(3*i%blades.length)*37}ms">${layer(piece,i)}</span>`;
    }).join('');
    return `<span class="corolla" aria-hidden="true" style="--hinge:${center.join('% ')}%">${base?layer(piece,'base'):''}${petals}${layer(piece,'heart')}</span>`;
  }

  function texture(p,img){
    const [w,h]=p.size || [img.naturalWidth,img.naturalHeight];
    const [x,y,width,height]=p.crop || [0,0,w,h];
    const canvas=document.createElement('canvas');
    const cap=hinges[p.id]?650:360;
    const scale=Math.min(img.naturalWidth/w,cap/Math.max(width,height));
    canvas.width=Math.round(width*scale);
    canvas.height=Math.round(height*scale);
    const ctx=canvas.getContext('2d',{willReadFrequently:p.id==='spray'});
    ctx.scale(canvas.width/width,canvas.height/height);
    ctx.translate(-x,-y);
    if(p.path){
      const silhouette=new Path2D(p.path);
      if(p.panel){
        // Keep the broken brush edge of the small blooms at high pixel density.
        ctx.shadowBlur=Math.max(2,canvas.width*.016);
        ctx.shadowColor='black';
        ctx.fill(silhouette);
        ctx.shadowBlur=0;
        ctx.globalCompositeOperation='source-in';
      }else ctx.clip(silhouette);
    }
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(img,0,0,w,h);
    if(p.id==='spray'){
      // Isolate the warm blossom flecks from the olive wash once, in sRGB.
      const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);
      const rgba=pixels.data;
      for(let i=0;i<rgba.length;i+=4){
        const a=rgba[i+3];
        rgba[i+3]=Math.min(a,Math.max(0,14*(rgba[i]-rgba[i+1])+a-393));
      }
      ctx.putImageData(pixels,0,0);
    }
    return canvas;
  }

  function renderLayer(canvas,source,p){
    const w=canvas.width=source.width, h=canvas.height=source.height;
    const ctx=canvas.getContext('2d');
    const part=canvas.dataset.part;
    if(part==='whole'){
      ctx.drawImage(source,0,0);
      return;
    }
    const {center,blades,base}=hinges[p.id];
    // The heart overlaps the moving lobes, keeping a continuous painted centre.
    if(part==='heart'){
      ctx.save();
      ctx.translate(w*center[0]/100,h*center[1]/100);
      ctx.scale(w*.191,h*.162);
      const feather=ctx.createRadialGradient(0,0,.28,0,0,1);
      feather.addColorStop(0,'black');
      feather.addColorStop(.5,'rgba(0,0,0,.78)');
      feather.addColorStop(1,'transparent');
      ctx.fillStyle=feather;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
    }else{
      const coords=part==='base'?base:blades[Number(part)][1];
      const pts=coords.split(',').map(pair=>pair.split(' ').map(Number));
      ctx.beginPath();
      pts.forEach(([x,y],i)=>ctx[i?'lineTo':'moveTo'](x*w/100,y*h/100));
      ctx.closePath();
      ctx.shadowColor='black';
      ctx.shadowBlur=w*.015;
      ctx.fill();
      ctx.shadowBlur=0;
      if(p.id==='blush'){
        const stem=part==='base';
        const fade=ctx.createLinearGradient(0,.675*h,0,.805*h);
        fade.addColorStop(0,stem?'transparent':'black');
        fade.addColorStop(1,stem?'black':'transparent');
        ctx.globalCompositeOperation='destination-in';
        ctx.fillStyle=fade;ctx.fillRect(0,0,w,h);
      }
    }
    ctx.globalCompositeOperation='source-in';
    ctx.drawImage(source,0,0);
  }
  function paintGarden(garden,signal){
    const images=new Map();
    for(const p of pieces){
      const layers=garden.querySelectorAll(`canvas[data-paint="${p.id}"]`);
      if(!layers.length) continue;
      if(!images.has(p.src)){
        const img=new Image();
        img.decoding='async';
        img.src=p.src;
        images.set(p.src,img.decode().then(()=>img));
      }
      images.get(p.src).then(img=>{
        if(signal.aborted) return;
        const source=texture(p,img);
        layers.forEach(node=>renderLayer(node,source,p));
        source.width=source.height=0;
      }).catch(error=>{
        if(!signal.aborted) console.warn('Unable to render '+p.id,error);
      });
    }
  }


  // A flowering twig from the same drawing runs behind the painted studies.
  function lineFlower(x, y, r, tip, group) {
    const shapes = [
      'M0 1C-5-8-21-28-10-40C-4-48 10-45 13-37C17-24 4-4 0 1Z',
      'M0 0C-7-5-16-21-14-30C-10-44 8-43 11-32C16-19 7-12 0 0Z'
    ];
    return `<g transform="translate(${x} ${y}) rotate(${tip}) scale(${r})" data-follow="${group}">
      ${[-146,-75,-6,67,133].map((a,i)=>`<path class="ink-petal" style="--open:${a}deg;--resting:${a*.86}deg;--closed:${a*.27+16}deg;--pause:${i*48}ms" d="${shapes[i%2]}"/>`).join('')}
      <path d="M1 0l-3-14m7 5L1 0l10-8M-6-8L0 0l-11-6m12 6l-4 6"/>
      <circle cx="0" cy="0" r="3"/></g>`;
  }
  function branches(){
    return `<svg class="garden-stems" viewBox="0 0 1440 310" aria-hidden="true" fill="none" stroke-linecap="round">
      <g class="boughs">
        <path d="M-16 236C74 236 129 153 207 160S310 228 417 213C521 198 580 146 716 171S854 256 962 195S1105 116 1240 176Q1331 212 1468 131"/>
        <path d="M171 166Q229 137 281 153M505 187Q547 167 621 229M653 165Q686 166 731 136M804 195Q865 208 913 156M915 217Q961 225 1037 144M1214 166Q1278 192 1319 151"/>
        <path class="west-twig" d="M178 217Q230 207 256 173"/>
        <path class="blush-stalk" d="M490 188Q489 195 476 198"/>
      </g>
      <g class="ink-shoots">
        <g class="east-shoot">
          <path d="M994 169Q975 228 899 245M918 241Q875 255 861 243Q877 226 918 241M919 241Q899 238 878 244M941 232Q934 267 898 279Q904 247 941 232M936 237Q918 252 906 271M961 215Q953 249 918 266M968 213Q997 188 1029 196Q1012 212 968 213M947 238Q971 238 987 255"/>
          ${lineFlower(998,256,.72,24,'lily-low')}${lineFlower(952,265,.39,-12,'lily-low')}
        </g>
        <path d="M-4 138Q45 117 101 145C202 194 249 230 342 205Q434 184 434 103M234 162Q111 153 58 69M111 124Q126 151 73 202M298 202Q375 235 471 257Q522 269 555 238M452 253Q486 249 503 226M539 168Q570 147 579 79M577 100Q565 79 545 68M591 166Q746 226 842 156Q901 116 877 61M867 134Q918 104 967 101M912 111Q928 97 930 69M949 210C1045 168 1076 296 1194 240Q1248 214 1220 146M1112 249Q1154 245 1165 211M1212 176Q1141 129 1153 59M1167 120Q1193 108 1199 87M1318 178Q1378 147 1416 72M1360 146Q1405 131 1459 156"/>
        <path d="M64 159Q41 162 34 194Q53 187 64 159M74 160Q95 145 110 117Q82 131 74 160M385 231Q416 226 425 238Q408 240 385 231M461 254Q482 270 490 282Q473 282 461 254M571 126Q543 103 540 87Q565 92 571 126M855 144Q850 123 826 113Q835 137 855 144M904 112Q879 102 878 85Q896 91 904 112M1086 240Q1101 239 1118 218Q1096 221 1086 240M1156 90Q1136 80 1132 65Q1149 67 1156 90M1395 110Q1390 82 1375 75Q1371 92 1395 110"/>
        ${lineFlower(58,69,.81,-14,'lily-tall')}${lineFlower(434,103,.54,30,'blush')}
        ${lineFlower(555,238,.82,16,'blush')}${lineFlower(503,226,.38,3,'blush')}
        ${lineFlower(579,79,1.02,4,'peony')}${lineFlower(545,68,.42,-16,'peony')}
        ${lineFlower(877,61,.79,10,'peony')}${lineFlower(930,69,.47,35,'lily-low')}
        ${lineFlower(1165,211,.69,14,'lily-low')}${lineFlower(1153,59,.67,-20,'painted-bloom')}
        ${lineFlower(1199,87,.42,26,'painted-bloom')}${lineFlower(1416,72,.96,-12,'painted-bloom')}
      </g>
    </svg>`;
  }

  const companions = {
    'lily-tall':['spray','high-bud','snow','peach'],
    'blush':['leaf-low','pearl'],
    'peony':['cream','low-bud','teal','sister'],
    'lily-low':['mist','flame'],
    'painted-bloom':['leaf-high','star']
  };
  // The two lilies share panel 05, the two peonies share panel 02.
  // The blush flower was generated separately with the artist’s personal LoRA.
  function sourceCaption(id) {
    const follow = '<span class="garden-arrow" aria-hidden="true">→</span>';
    if (id==='blush') {
      return `<a class="garden-source" hidden href="#project/authorship/models">AI study in <cite>Authorship in the Making</cite> ${follow}</a>`;
    }
    const panel=id.startsWith('lily-') ? '05' : '02';
    const part={'lily-tall':'Red lily','lily-low':'Orange lily',peony:'Peony','painted-bloom':'Peony bud'}[id];
    const index=panelArt.images.findIndex(image=>image.label==='No. '+panel);
    return `<button class="garden-source" type="button" hidden data-artwork="transfers" data-index="${index}">${part} from <cite>After Sophia Yang</cite>, No. ${panel} ${follow}</button>`;
  }

  window.gardenMarkup = function gardenMarkup(){
    const prefix = `garden-${++instance}`;
    const piece = id=>pieces.find(p=>p.id===id);
    const groups = Object.keys(companions).map(id=>{
      const flower = piece(id);
      const leaves = companions[id].map(k=>{
        const p = piece(k);
        return `<span class="garden-piece garden-${k}" style="--ratio:${p.ratio}" data-follow="${id}" aria-hidden="true"><span class="shoot">${layer(p)}</span></span>`;
      }).join('');
      return `${leaves}<button type="button" class="garden-piece garden-${id}" style="--ratio:${flower.ratio}" data-garden-piece="${id}" aria-label="${flower.label}" aria-pressed="false">${blossom(flower)}<span class="garden-hit" aria-hidden="true"></span></button>${sourceCaption(id)}`;
    }).join('');
    return `<div class="garden" data-garden role="group" aria-label="A garden of painted flowers" aria-describedby="${prefix}-help">
      <span class="garden-accessible-note" id="${prefix}-help">Hover or focus to open a flower. Tap or press Enter to hold it open. Tab to visit its source. Press again on the flower to let it droop.</span>
      <div class="garden-arrangement">
        ${branches()}
        <img class="garden-line line-west" src="assets/botanicals/line-leaves.svg" alt="" draggable="false">
        <img class="garden-line line-east" src="assets/botanicals/line-apricot.svg" alt="" draggable="false">
        ${groups}
        <span class="garden-invite" aria-hidden="true">Open a flower to see where it began.</span>
      </div></div>`;
  };

  window.setupGarden = function setupGarden(root=document){
    const garden=root.querySelector('[data-garden]');
    if (!garden) return ()=>{};
    mounted.get(garden)?.();
    const abort=new AbortController();
    const disposers=[];
    paintGarden(garden,abort.signal);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const invite=garden.querySelector('.garden-invite');
    let activeSource, switching;
    function showSource(source){
      clearTimeout(switching);
      if(activeSource===source) return;
      if(activeSource) activeSource.hidden=true;
      invite.hidden=!!source;
      if(source) source.hidden=false;
      activeSource=source;
    }
    for (const button of garden.querySelectorAll('[data-garden-piece]')) {
      const source=button.nextElementSibling;
      const accents=garden.querySelectorAll(`[data-follow="${button.dataset.gardenPiece}"]`);
      let pinned=false, hovered=false, focused=false, timer;
      function state(value){
        clearTimeout(timer);
        button.dataset.phase=value;
        accents.forEach(node=>node.dataset.phase=value);
      }
      function bow(){
        state('bow');
        timer=setTimeout(()=>state('rest'),reduced.matches ? 0 : 210);
      }
      const listen=(type,fn)=>button.addEventListener(type,fn,{signal:abort.signal});
      listen('pointerenter',e=>{
        if(e.pointerType==='touch') return;
        hovered=true;
        // Don't swap the caption when crossing another bloom on the way to it.
        if(activeSource && activeSource!==source) {
          switching=setTimeout(()=>showSource(source),160);
        } else showSource(source);
        if(!pinned) state('bloom');
      });
      listen('pointerleave',()=>{
        hovered=false;
        clearTimeout(switching);
        if(!pinned && !focused && button.dataset.phase==='bloom') state('rest');
      });
      listen('focus',()=>{
        focused=button.matches(':focus-visible');
        if(focused) {showSource(source);state('bloom');}
      });
      listen('blur',()=>{
        focused=false;
        if(!hovered && !pinned && button.dataset.phase==='bloom') state('rest');
      });
      listen('click',()=>{
        pinned=!pinned;
        button.setAttribute('aria-pressed',String(pinned));
        if(pinned) {showSource(source);state('bloom');}
        else {
          if(activeSource===source) showSource(null);
          bow();
        }
      });
      listen('keydown',e=>{
        if(e.key!=='Escape') return;
        pinned=false;
        if(activeSource===source) showSource(null);
        button.setAttribute('aria-pressed','false');
        state('rest');
      });
      disposers.push(()=>clearTimeout(timer));
    }
    const cleanup=()=>{
      clearTimeout(switching);
      abort.abort();
      disposers.forEach(stop=>stop());
      mounted.delete(garden);
    };
    mounted.set(garden,cleanup);
    return cleanup;
  };
})();
