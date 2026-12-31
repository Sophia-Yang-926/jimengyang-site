/* Flowers and a Vessel. The archive plates stay at a fixed size. The clock
   reveals their pixels with independent brush paths, never an image warp.
   The control atlas is grayscale timing data, not a photograph. */
(() => {
  'use strict';
  const MILESTONES = [0,4.40,5.57,7.97,10.24,12.26,20];
  const PERIOD = MILESTONES[6];
  const LABELS = ['Photograph and translate the painting','Analyze line and color','Compose the drawing','Render the first study','Revise the color','Beyond the workbench'];
  const limit = t => t <= 0 ? 0 : t >= 1 ? 1 : t;
  const range = (t,a,b) => limit((t-a)/(b-a));
  const ease = t => t*t*(3-2*t);
  const rise = (t,a,b) => ease(range(t,a,b));
  const interval = (t,a,b,c,d) => rise(t,a,b)*(1-rise(t,c,d));
  const PLATES = [
    [360,684,0,220,418,'canvas','flat'],
    [460,552,418,300,360,'revision','render'],
    [552,552,778,384,384,'fired','wash']
  ];
  // Original guide from the composition script, followed by a separate
  // contour traced on the photograph of the underglaze. The two rims differ.
  const OUTLINES = [[[[["t",355,396],["r",-18]],[["M-236 -5 C-240 -88 -104 -145 9 -142 C134 -139 235 -68 234 7 C236 82 100 133 -9 131 C-129 128 -239 76 -236 -5 Z",1188]]],[[["t",355,396],["r",-18]],[["M-215 -7 C-216 -75 -97 -119 8 -119 C119 -116 214 -56 213 6 C212 68 94 111 -8 109 C-115 107 -216 62 -215 -7 Z",1052]]],[[["t",355,396],["r",-18]],[["M-235 6 C-217 86 -170 149 -70 164 C58 184 187 130 232 13",611],["M-170 119 C-84 154 40 159 133 119",311]]],[[["t",355,396],["r",-18],["t",-77,-26],["r",22],["s",0.74]],[["M-55 2 C-70 -13 -64 -35 -43 -36 C-49 -54 -24 -65 -11 -47",102],["M-5 -51 C10 -69 34 -53 29 -35 C53 -43 70 -21 52 -4",111],["M59 5 C71 27 49 44 29 30 C29 54 6 61 -6 38",113],["M-17 44 C-37 57 -57 41 -44 22 C-63 27 -77 10 -63 -1",97]]],[[["t",355,396],["r",-18],["t",-77,-26],["r",22],["s",0.74]],[["M-31 -7 C-32 -27 -14 -35 3 -24",50],["M9 -25 C31 -32 43 -9 26 6",53],["M22 13 C28 33 1 38 -13 22",52],["M-20 23 C-37 19 -42 1 -25 -7",43],["M-14 -12 C3 -23 22 -8 11 6 C-3 16 -18 6 -14 -3",81]]],[[["t",355,396],["r",-18],["t",86,18],["r",-9],["s",0.76]],[["M-8 -11 C-32 -32 -55 -68 -36 -58 C-18 -47 -9 -28 -5 -13",124],["M1 -16 C-6 -43 4 -78 16 -71 C26 -56 10 -27 4 -12",127],["M11 -12 C27 -38 54 -59 59 -45 C59 -28 35 -16 15 -7",127],["M23 -4 C45 -15 80 -17 74 -1 C69 13 42 10 23 6",116],["M20 15 C41 22 56 45 43 49 C27 46 19 31 11 19",95],["M7 24 C19 48 11 78 -2 64 C-11 46 -3 35 1 22",100],["M-8 19 C-24 46 -48 60 -48 42 C-42 27 -25 21 -12 13",106],["M-18 7 C-43 22 -81 24 -70 7 C-56 -4 -38 3 -19 1",118],["M-18 -8 C-43 -14 -69 -39 -57 -44 C-39 -43 -28 -24 -14 -13",115]]],[[["t",355,396],["r",-18],["t",86,18],["r",-9],["s",0.76]],[["M-8 -3 C-1 -10 10 -5 9 3 C3 11 -10 6 -8 -3",49]]],[[["t",355,396],["r",-18]],[["M-84 14 C-61 59 -9 87 52 79 C88 72 110 52 101 31",240],["M-24 61 C-19 29 11 3 47 -3 C39 31 13 53 -24 61",204],["M-14 71 C18 91 55 92 90 67",112]]],[[["t",355,396],["r",-18]],[["M-172 -61 C-133 -83 -110 -87 -86 -88",92],["M123 -65 C154 -48 178 -31 186 -8",87]]],[[["t",115,157],["r",-25],["s",0.99]],[["M-55 2 C-70 -13 -64 -35 -43 -36 C-49 -54 -24 -65 -11 -47",102],["M-5 -51 C10 -69 34 -53 29 -35 C53 -43 70 -21 52 -4",111],["M59 5 C71 27 49 44 29 30 C29 54 6 61 -6 38",113],["M-17 44 C-37 57 -57 41 -44 22 C-63 27 -77 10 -63 -1",97]]],[[["t",115,157],["r",-25],["s",0.99]],[["M-31 -7 C-32 -27 -14 -35 3 -24",50],["M9 -25 C31 -32 43 -9 26 6",53],["M22 13 C28 33 1 38 -13 22",52],["M-20 23 C-37 19 -42 1 -25 -7",43],["M-14 -12 C3 -23 22 -8 11 6 C-3 16 -18 6 -14 -3",81]]],[[],[["M120 202 C108 272 69 336 38 422",236],["M127 202 C114 275 77 340 44 425",239],["M34 420 L48 427",16]]],[[],[["M73 333 C92 282 150 251 209 254 C185 301 126 335 73 333 Z",333]]],[[],[["M79 330 C120 310 153 284 201 259",142]]],[[["t",100,608],["r",32],["s",0.89]],[["M-8 -11 C-32 -32 -55 -68 -36 -58 C-18 -47 -9 -28 -5 -13",124],["M1 -16 C-6 -43 4 -78 16 -71 C26 -56 10 -27 4 -12",127],["M11 -12 C27 -38 54 -59 59 -45 C59 -28 35 -16 15 -7",127],["M23 -4 C45 -15 80 -17 74 -1 C69 13 42 10 23 6",116],["M20 15 C41 22 56 45 43 49 C27 46 19 31 11 19",95],["M7 24 C19 48 11 78 -2 64 C-11 46 -3 35 1 22",100],["M-8 19 C-24 46 -48 60 -48 42 C-42 27 -25 21 -12 13",106],["M-18 7 C-43 22 -81 24 -70 7 C-56 -4 -38 3 -19 1",118],["M-18 -8 C-43 -14 -69 -39 -57 -44 C-39 -43 -28 -24 -14 -13",115]]],[[["t",100,608],["r",32],["s",0.89]],[["M-8 -3 C-1 -10 10 -5 9 3 C3 11 -10 6 -8 -3",49]]],[[],[["M130 639 C181 676 233 689 291 714",179],["M135 633 C185 669 240 683 295 709",178],["M286 713 L298 709",13]]],[[],[["M196 679 C219 638 269 625 310 641 C278 668 239 687 196 679 Z",256]]],[[],[["M37 480 C-9 443 24 408 55 431 C83 453 62 488 37 480",174],["M533 179 C570 150 599 171 584 194 C566 212 542 206 547 190",132]]],[[],[["M14 72 C189 31 367 69 564 16",555],["M403 744 C493 709 568 712 635 679",242]]],[[],[["M206 618 C317 655 467 632 586 556",398],["M227 641 C342 681 473 649 558 601",343]]]],[[[],[["M383 763 C354 480 984 498 981 733 C978 957 380 984 383 763",1551]]],[[],[["M429 760 C417 575 867 562 930 708 C984 921 443 909 429 760",1246]]],[[],[["M381 762 C411 1014 824 1088 948 805",753]]],[[],[["M414 718 Q515 502 843 617",491],["M448 824 Q673 947 924 820",498]]],[[],[["M775 554 Q628 516 565 269 Q731 304 779 546",745],["M772 544 Q724 332 864 156 Q956 378 800 554",842]]],[[],[["M837 489 Q934 263 1084 208 Q1039 369 857 502",764],["M806 563 Q928 408 1171 520 Q1010 643 814 566",780]]],[[],[["M99 780 Q135 475 276 386",446],["M139 606 Q243 455 413 438 Q349 577 139 606",669]]],[[],[["M198 427 Q159 400 190 368 Q66 378 135 301 Q129 259 212 269 Q151 202 230 123 Q262 105 284 157 Q352 97 371 190 Q484 168 407 271 Q482 331 403 369 Q363 342 342 372 Q323 486 260 384 Q208 449 198 427",1259]]],[[],[["M273 238 Q343 190 322 298 Q264 341 269 262",222]]],[[],[["M135 866 Q32 681 186 829 Q185 636 235 814 Q346 688 261 861 Q400 879 245 925 Q318 1061 194 936 Q103 1034 152 909 Q54 930 98 862",1214]]],[[],[["M268 965 C553 1155 771 1098 1006 1014",776],["M359 1027 Q506 1183 763 1122",437]]],[[],[["M510 735 Q473 687 556 705 Q533 634 608 706 Q648 737 606 750 Q660 816 578 783 Q491 810 513 745",462]]],[[],[["M749 750 Q671 664 750 716 Q779 638 768 744 Q855 674 790 754 Q880 791 787 780 Q833 868 757 783 Q695 864 737 781 Q646 779 746 746",741]]],[[],[["M252 134 Q635 191 972 132",724],["M638 638 Q785 652 850 706",226]]]]];
  const marks = OUTLINES.map(groups => {
    let distance=0, pieces=[];
    for (const [transforms,lines] of groups) {
      for(const [path,length] of lines) {
        const span = Math.pow(length,.79);
        pieces.push({path,length,transforms,from:distance,span});
        distance+=span;
      }
    }
    return {distance,pieces};
  });
  function drawContour(g,layer,p,alpha,w,h) {
    if(p<=0||alpha<=0)return;
    g.save();
    g.scale(w/(layer?1200:640),h/(layer?1200:768));
    g.lineWidth=layer?6:3;
    g.lineCap='round';g.lineJoin='round';g.globalAlpha=alpha;
    g.strokeStyle=layer?'#6c4657':'#35232a';
    const {distance,pieces} = marks[layer],cur=distance*limit(p);
    for (const part of pieces) {
      if(cur<=part.from)break;
      if(!part.shape)part.shape=new Path2D(part.path);
      g.save();
      for(const [op,a,b] of part.transforms) {
        if(op==='t')g.translate(a,b);
        else if(op==='r')g.rotate(a*Math.PI/180);
        else g.scale(a,a);
      }
      const prop=limit((cur-part.from)/part.span);
      if(prop<1)g.setLineDash([part.length*prop,part.length*2]);
      g.stroke(part.shape);g.restore();
    }
    g.restore();
  }
  // The same instant always yields the same pixels. No random draws, timers
  // or incremental frame history enter the pigment or clear-glaze pass.
  function paintLayer(index,w,h,source,other,clock) {
    const n=w*h,ground=new Uint8ClampedArray(4*n);
    const onset=new Uint8Array(n),scumble=new Uint8Array(n),later=new Uint8Array(n);
    const tint=index===0?[246,232,218]:index===1?[253,251,245]:[237,220,197];
    const first=index?other:source;
    const Lum=i=>(first[4*i]*.26+first[4*i+1]*.64+first[4*i+2]*.1);
    let seed=123456+index;
    const bins=new Int32Array(256),cdf=new Float32Array(256);
    for(let j=0;j<n;j++)if(first[j*4+3]>127)bins[clock[j*4]]++;
    let total=0;
    for(let i=0;i<256;i++){cdf[i]=total+.5*bins[i];total+=bins[i]}
    for(let j=0;j<n;j++) {
      let k=j*4,phase=clock[k],x=(j%w)/w,y=(j/w|0)/h;
      let v=Lum(j);
      const diff=j>2*w+2&&j<n-2*w-2?Math.max(0,(Lum(j-2)+Lum(j+2)+Lum(j-2*w)+Lum(j+2*w))*.25-v):0;
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const tooth=seed/4294967296-.5;
      const contour=diff*(index===0?1.15:index===1?.24:.84);
      for(let k1=0;k1<3;k1++) {
        let strength=index===0?.29:index===1?.04:.12;
        ground[k+k1]=tint[k1]+(first[k+k1]-tint[k1])*strength-contour+tooth*(index===2?13:7);
      }
      ground[k+3]=source[k+3];
      // Dark, short accents lag the broad wash. Accounting for the area swept
      // by each stroke keeps wide strokes from filling the picture in one beat.
      const pass=(phase/255*.33+cdf[phase]/total*.67)*.90;
      onset[j]=Math.round(255*limit(pass+limit((149-v)/117)*.045+Math.min(diff*.0007,.03)+tooth*.018));
      // A transparent underpainting arrives from the outside of the flower
      // or along the edge of the bowl. Stronger local pigment follows it.
      const wash=index===0?.36*x+.58*y+.085*Math.sin(y*13+x*4):
        index===1?.18*x+.73*y+.11*Math.sin(x*5-y*4):
        .28*y+.12*x+.54*Math.hypot((x-.57)*1.55,(y-.63)*1.5)+.045*Math.sin(x*12+y*10);
      scumble[j]=Math.round(255*limit(.80*wash+.14*pass+.033*tooth));
      if(index===0)later[j]=Math.round(255*limit(.76*pass+.22*y+.045*x));
      if(index===1)later[j]=Math.round(255*limit(.78*pass+.17*(1-y)+.05*x));
      if(index===2)later[j]=Math.round(255*limit(.72*y+.24*x+.082*Math.sin(x*5.7+y*3.1)+.09*pass));
    }
    return {source,other,ground,onset,scumble,later};
  }
  // One quiet pencil gesture links the two flowers on the canvas to their
  // new position in the drawing. On clay it follows the lower rim instead.
  function illuminate(g,index,t,w,h){
    const outline=(x,y,rx,ry,turn,start,span,hold,end,partial=false)=>{
      if(t<=start||t>=end)return;
      const amount=rise(t,start,start+span),angle=turn*Math.PI/180;
      g.save();g.globalAlpha=.91*interval(t,start,start+.16,hold,end);
      g.translate(x*w,y*h);g.rotate(angle);g.lineCap='round';g.lineJoin='round';
      g.strokeStyle='#fff9de';g.lineWidth=Math.max(2.2,w*.0064);
      g.beginPath();
      const begin=partial?.21*Math.PI:-.8*Math.PI;
      const phase=(partial?.66:2.065)*Math.PI;
      const len=128*amount;
      for(let i=0;i<=Math.ceil(len);i++){
        const a=begin+phase*Math.min(i,len)/128;
        const r=1+.019*Math.cos(3*a-.7)+.009*Math.sin(a*5+1.7)+.004*Math.sin(a*9);
        const px=rx*w*Math.cos(a)*r,py=ry*h*Math.sin(a)*r;
        if(i)g.lineTo(px,py);else g.moveTo(px,py);
      }
      g.stroke();g.restore();
    };
    if(index===0){
      outline(.43,.465,.245,.132,-12,3.25,.64,4.9,5.37);
      outline(.697,.105,.209,.085,13,3.81,.52,4.9,5.37);
    }else if(index===1){
      outline(.423,.508,.097,.076,-19,9.37,.57,10.93,11.5);
      outline(.694,.499,.092,.082,10,9.9,.54,11.07,11.6);
    }else outline(.521,.478,.439,.437,4,16.07,.8,17.66,18.33,true);
  }
  function animation(index,canvas,images,makeCanvas) {
    const [w,h,top,mw,mh,key,end]=PLATES[index];
    canvas.width=w;canvas.height=h;
    const g=canvas.getContext('2d'),scratch=makeCanvas(w,h);
    const r=scratch.getContext('2d',{willReadFrequently:true});
    r.imageSmoothingEnabled=true;r.imageSmoothingQuality='high';
    const take=(im,...crop)=>{
      r.clearRect(0,0,w,h);r.drawImage(im,...crop,0,0,w,h);
      return r.getImageData(0,0,w,h).data;
    };
    const {source,other,ground,onset,scumble,later}=paintLayer(index,w,h,
      take(images[key]),take(images[end]),take(images.times,0,top,mw,mh));
    const pic=g.createImageData(w,h),out=pic.data;
    const lut=new Float32Array(256),veil=new Float32Array(256);
    const stage=(from,to,amount=1,field=null,p=0,feather=.061,light=false)=>{
      const pigment=field===onset;
      if(field){
        for(let i=0;i<256;i++){
          const a=i/255;
          if(pigment)veil[i]=(index===0?.38:index===1?.56:.49)*rise(p,a*.45,a*.45+.19);
          lut[i]=amount*rise(p*(1+feather*2)-feather,a-feather,a+feather);
        }
      }
      if(amount===0||field&&p<=0){out.set(from);return}
      if(amount===1&&(!field||p>=1)){out.set(to);return}
      for(let i=0,j=0;i<out.length;i+=4,j++) {
        let f=field?lut[field[j]]:amount;
        if(pigment)f+=veil[scumble[j]]*(1-f);
        const l=light?22*f*(1-f):0;
        out[i]=from[i]+(to[i]-from[i])*f+l;
        out[i+1]=from[i+1]+(to[i+1]-from[i+1])*f+l;
        out[i+2]=from[i+2]+(to[i+2]-from[i+2])*f+l;
        out[i+3]=from[i+3]+(to[i+3]-from[i+3])*f;
      }
    };
    // Reveal areas in the recorded guide with a graphite line, paint over
    // those lines, and only then bring in the second rendering.
    let idle=false;
    return t=>{
      let line=0,alpha=0;
      const rest=index===0?(t<=.18||t>=6.27):index===1?(t<=5.57||t>=11.95):(t<=12.26||t>=18.9);
      if(rest){
        if(!idle){out.set(source);g.putImageData(pic,0,0);idle=true}
        return;
      }
      idle=false;
      if(index===0) {
        if(t<.90)stage(source,ground,rise(t,.18,.90));
        else if(t<=3.76)stage(ground,source,1,onset,range(t,.9,3.54),.069);
        else if(t<=5.57)stage(source,other,1,later,range(t,3.76,5.09),.087);
        else stage(other,source,rise(t,5.57,6.27));
      } else if(index===1) {
        if(t<6.28)stage(source,ground,rise(t,5.57,6.28));
        else if(t<=10.24)stage(ground,other,1,onset,range(t,7.97,9.9),.08);
        else stage(other,source,1,later,range(t,10.24,11.79),.1);
        line=range(t,5.83,7.68);alpha=interval(t,5.83,6.18,7.97,9.37);
      } else {
        if(t<13.03)stage(source,ground,rise(t,12.26,13.03));
        else if(t<=17.29)stage(ground,other,1,onset,range(t,13.83,16.84),.057);
        else stage(other,source,1,later,range(t,17.29,18.90),.23,true);
        line=range(t,12.64,14.07);alpha=.81*interval(t,12.64,13.08,13.95,16.4);
      }
      g.putImageData(pic,0,0);
      if(alpha>0)drawContour(g,index-1,line,alpha,w,h);
      illuminate(g,index,t,w,h);
    };
  }
  function status(t) {
    const i=Math.max(0,MILESTONES.slice(1,6).filter(at=>t>=at).length);
    const fraction=range(t,MILESTONES[i],MILESTONES[i+1]);
    return {i,fraction,pos:(i+fraction)/6,text:
      i===5?LABELS[i]+', '+(t>=18.25?'glaze-fired tile':t>=14?'painting in underglaze':'drawing on clay'):LABELS[i]};
  }
  const atPosition = value => {
    const x=limit(value)*6,i=Math.min(5,Math.floor(x));
    return MILESTONES[i]+(x-i)*(MILESTONES[i+1]-MILESTONES[i]);
  };
  if(typeof module!=='undefined'&&module.exports) {
    module.exports={PERIOD,MILESTONES,PLATES,animation,status,atPosition,interval,range,rise,marks};
    return;
  }
  if(typeof customElements==='undefined'||customElements.get('am-process'))return;
  class ArchiveLoop extends HTMLElement {
    connectedCallback() {
      if(this._mounted)return;
      this._mounted=true;
      const aborter=new AbortController();
      const {signal}=aborter;
      const track=this.querySelector('[data-playhead]'),button=this.querySelector('[data-play-loop]');
      const triptych=this.querySelector('.am-triptych'),steps=Array.from(this.querySelectorAll('.am-station'));
      const canvases=Array.from(this.querySelectorAll('canvas'));
      const preference=matchMedia('(prefers-reduced-motion: reduce)');
      let playing=!preference.matches&&!navigator.connection?.saveData;
      let time=0,raf=0,last=null,active=-1,prevText='',drawing=null,preparing=false,visible=false,preload,observer;
      const listen=(object,event,fn)=>object.addEventListener(event,fn,{signal});
      const label=()=>{
        const value=playing?'Pause loop':'Play loop';
        if(button.textContent!==value)button.textContent=value;
        this.toggleAttribute('data-paused',!playing);
      };
      const fill=t=>{
        if(!drawing)return;
        for(const panel of drawing)panel(t);
        const {i,pos,text}=status(t);
        if(i!==active){
          steps[active]?.removeAttribute('data-current');
          steps[i].setAttribute('data-current','');
          active=i;
        }
        this.style.setProperty('--flow-pos',(pos*100).toFixed(3)+'%');
        this.style.setProperty('--taper',(playing?interval(t,0,.25,19.42,20):1).toFixed(3));
        this.style.setProperty('--bud-alpha',(playing?interval(t,0,.32,19.64,20):1).toFixed(3));
        track.value=String(Math.round(600*pos));
        if(prevText!==text){
          track.setAttribute('aria-valuetext',text);
          prevText=text;
        }
      };
      // Let a hidden tab or an off-screen archive hold its place. Clamp long
      // frames instead of leaping over the painting when a device is busy.
      const tick=stamp=>{
        raf=0;
        if(!visible||document.hidden||!playing||!drawing||signal.aborted)return;
        if(last===null)last=stamp;
        const dt=stamp-last;
        if(dt>=32){
          last=stamp;
          time=(time+Math.min(68,dt)/1000)%PERIOD;
          fill(time);
        }
        raf=requestAnimationFrame(tick);
      };
      const schedule=()=>{
        if(raf)cancelAnimationFrame(raf);
        raf=0;last=null;
        if(visible&&!document.hidden&&playing&&drawing&&!signal.aborted)raf=requestAnimationFrame(tick);
      };
      const makeCanvas=(w,h)=>{
        const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;
      };
      const prepare=async()=>{
        if(preparing||drawing||signal.aborted)return;
        preparing=true;
        try {
          const sources={};
          await Promise.all(Array.from(this.querySelectorAll('[data-sheet]')).map(async node=>{
            const img=node instanceof HTMLImageElement?node:new Image();
            if(node.dataset.src)img.src=node.dataset.src;
            if(img.decode)await img.decode();
            else if(!img.complete)await new Promise((ok,no)=>{img.onload=ok;img.onerror=no});
            if(!img.naturalWidth)throw new Error('Unavailable archive image');
            sources[node.dataset.sheet]=img;
          }));
          if(signal.aborted)return;
          if(sources.times.naturalWidth!==384||sources.times.naturalHeight!==1162)throw new Error('Timing atlas mismatch');
          const frames=[];
          for(let i=0;i<3;i++) {
            // Avoid three large synchronous reads on first paint.
            if(signal.aborted)return;
            frames.push(animation(i,canvases[i],sources,makeCanvas));
            if(i<2)await new Promise(done=>requestAnimationFrame(done));
          }
          if(signal.aborted)return;
          drawing=frames;
          fill(time);this.setAttribute('data-animated','');
          track.disabled=false;button.disabled=false;label();schedule();
        }catch(error){
          if(!signal.aborted){
            // The three actual photos and all six chapter links remain usable.
            this.removeAttribute('data-animated');this.setAttribute('data-static','');
            button.hidden=true;track.hidden=true;playing=false;drawing=null;
          }
        }
      };
      const play=()=>{
        playing=!playing;
        if(!drawing){prepare();label();return}
        if(playing&&time>=PERIOD-.005)time=0;
        label();fill(time);schedule();
      };
      listen(button,'click',play);
      listen(track,'input',()=>{
        playing=false;
        time=atPosition(Number(track.value)/600);label();fill(time);schedule();
      });
      listen(track,'pointerdown',()=>{
        if(playing){playing=false;label();schedule()}
      });
      listen(track,'keydown',event=>{
        if(!['PageUp','PageDown'].includes(event.key))return;
        event.preventDefault();
        const i=status(time).i,next=Math.max(0,Math.min(5,i+(event.key==='PageUp'?1:-1)));
        playing=false;time=[3.59,5.29,7.85,10.12,12.04,19.35][next];label();fill(time);schedule();
      });
      listen(document,'visibilitychange',schedule);
      listen(window,'pageshow',schedule);
      listen(preference,'change',()=>{
        if(preference.matches){playing=false;time=0;fill(0)}
        else playing=true;
        label();schedule();
      });
      label();
      if('IntersectionObserver' in window){
        preload=new IntersectionObserver(entries=>{
          if(entries.some(x=>x.isIntersecting)){
            preload.disconnect();prepare();
          }
        },{rootMargin:'450px 0px'});
        observer=new IntersectionObserver(entries=>{
          const entry=entries[entries.length-1];
          visible=entry.isIntersecting&&entry.intersectionRatio>=.22;
          if(visible)prepare();
          schedule();
        },{threshold:[0,.22]});
        preload.observe(this);observer.observe(triptych);
      }else {visible=true;prepare()}
      this._stop=()=>{
        aborter.abort();if(raf)cancelAnimationFrame(raf);
        observer?.disconnect();preload?.disconnect();drawing=null;
      };
    }
    disconnectedCallback(){this._stop?.();this._stop=null;this._mounted=false}
  }
  customElements.define('am-process',ArchiveLoop);
})();
