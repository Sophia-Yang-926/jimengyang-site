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
  const pieces = [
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

  function fallback(piece, prefix) {
    if (!piece.crop) return `<img class="garden-fallback" src="${piece.src}" alt="" draggable="false" decoding="async">`;
    return `<svg class="garden-fallback" viewBox="${piece.crop.join(' ')}" aria-hidden="true"><defs><clipPath id="${prefix}-${piece.id}"><path d="${piece.path}"/></clipPath></defs><image href="${piece.src}" width="${piece.size?.[0] || 1303}" height="${piece.size?.[1] || 2400}" clip-path="url(#${prefix}-${piece.id})"/></svg>`;
  }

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
  function polygon(points){
    return points.split(',').map(pair=>pair.split(' ').join('% ')+'%').join(',');
  }
  function blossom(piece, prefix) {
    const {center,blades,base} = hinges[piece.id];
    const mask = base ? `<span class="calyx" style="clip-path:polygon(${polygon(base)})">${fallback(piece,prefix+'-base')}</span>` : '';
    const petals = blades.map(([angle,points],i)=>{
      const a = Math.PI*angle/180;
      const axis = [-Math.sin(a), Math.cos(a)].map(n=>n.toFixed(3)).join(',');
      const direction = Math.cos(a)<0 ? -1 : 1;
      const bend = Math.round(39+13*Math.abs(Math.cos(a))+i%3*4);
      const twist = direction*(Math.sin(a)<0?19:7);
      return `<span class="petal" style="clip-path:polygon(${polygon(points)});--axis:${axis},0;--fold:${bend}deg;--bend:${twist}deg;--rest:${Math.round(18+12*Math.abs(Math.cos(a))+i%3*2)}deg;--tilt:${direction*(2+i%3)}deg;--delay:${(3*i%blades.length)*37}ms">${fallback(piece,prefix+'-petal'+i)}</span>`;
    }).join('');
    return `<span class="corolla" aria-hidden="true" style="--hinge:${center.join('% ')}%">${mask}${petals}<span class="heart">${fallback(piece,prefix+'-heart')}</span></span>`;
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
    'lily-tall':['spray','high-bud'],
    'blush':['leaf-low'],
    'peony':['cream','low-bud'],
    'lily-low':[],
    'painted-bloom':['leaf-high']
  };
  window.gardenMarkup = function gardenMarkup(){
    const prefix = `garden-${++instance}`;
    const piece = id=>pieces.find(p=>p.id===id);
    const groups = Object.keys(companions).map(id=>{
      const flower = piece(id);
      const leaves = companions[id].map(k=>{
        const p = piece(k);
        return `<span class="garden-piece garden-${k}" style="--ratio:${p.ratio}" data-follow="${id}" aria-hidden="true"><span class="shoot">${fallback(p,prefix)}</span></span>`;
      }).join('');
      return `${leaves}<button type="button" class="garden-piece garden-${id}" style="--ratio:${flower.ratio}" data-garden-piece="${id}" aria-label="${flower.label}" aria-pressed="false">${blossom(flower,prefix)}<span class="garden-hit" aria-hidden="true"></span></button>`;
    }).join('');
    return `<div class="garden" data-garden role="group" aria-label="A garden of painted flowers" aria-describedby="${prefix}-help">
      <span class="garden-accessible-note" id="${prefix}-help">Hover or focus to open a flower. Tap or press Enter to hold it open. Press again to let it droop.</span>
      <div class="garden-arrangement">
        <svg width="0" height="0" aria-hidden="true" style="position:absolute">
          <defs><filter id="spray-ink" color-interpolation-filters="sRGB">
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  14 -14 0 1 -1.54"/>
          </filter></defs>
        </svg>
        ${branches()}
        <img class="garden-line line-west" src="assets/botanicals/line-leaves.svg" alt="" draggable="false">
        <img class="garden-line line-east" src="assets/botanicals/line-apricot.svg" alt="" draggable="false">
        ${groups}
      </div></div>`;
  };

  window.setupGarden = function setupGarden(root=document){
    const garden=root.querySelector('[data-garden]');
    if (!garden) return ()=>{};
    mounted.get(garden)?.();
    const abort=new AbortController();
    const disposers=[];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    for (const button of garden.querySelectorAll('[data-garden-piece]')) {
      const accents=garden.querySelectorAll(`[data-follow="${button.dataset.gardenPiece}"]`);
      let pinned=false, hovered=false, focused=false, timer;
      function state(value){
        clearTimeout(timer);
        button.dataset.phase=value;
        accents.forEach(node=>node.dataset.phase=value);
      }
      function bow(){
        state('bow');
        timer=setTimeout(()=>state('rest'),reduced.matches ? 700 : 1420);
      }
      const listen=(type,fn)=>button.addEventListener(type,fn,{signal:abort.signal});
      listen('pointerenter',e=>{
        if(e.pointerType==='touch') return;
        hovered=true;
        if(!pinned) state('bloom');
      });
      listen('pointerleave',()=>{
        hovered=false;
        if(!pinned && !focused && button.dataset.phase==='bloom') bow();
      });
      listen('focus',()=>{
        focused=button.matches(':focus-visible');
        if(focused) state('bloom');
      });
      listen('blur',()=>{
        focused=false;
        if(!hovered && !pinned && button.dataset.phase==='bloom') bow();
      });
      listen('click',()=>{
        pinned=!pinned;
        button.setAttribute('aria-pressed',String(pinned));
        if(pinned) state('bloom'); else bow();
      });
      listen('keydown',e=>{
        if(e.key!=='Escape') return;
        pinned=false;
        button.setAttribute('aria-pressed','false');
        state('rest');
      });
      disposers.push(()=>clearTimeout(timer));
    }
    const cleanup=()=>{
      abort.abort();
      disposers.forEach(stop=>stop());
      mounted.delete(garden);
    };
    mounted.set(garden,cleanup);
    return cleanup;
  };
})();
