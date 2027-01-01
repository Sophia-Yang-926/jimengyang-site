window.installAfterScan = function(root,cleanups){const $=s=>root.querySelector(s);const clip=(n,l,h)=>Math.max(l,Math.min(h,n));
  function mountCloud() {
    const canvas = $('#cloud'), ctx = canvas.getContext('2d');
    if (!ctx || !window.scanPacked) return;
    const bytes = atob(window.scanPacked);
    const data = new Int16Array(Uint8Array.from(bytes, x => x.charCodeAt(0)).buffer);
    const points = Float32Array.from(data, x => x/112);
    const projected = new Float32Array(points.length);
    const split = window.steelCount * 3;
    let w=0, h=0, density, surface, color, img, buffer, scheduled=false;
    let yaw=-0.38, pitch=0.22, active=null;
    function render() {
      scheduled = false;
      const dpr = Math.min(window.devicePixelRatio || 1,1.65);
      const u=Math.round(canvas.clientWidth*dpr), v=Math.round(canvas.clientHeight*dpr);
      if (!u || !v) return;
      if (w !== u || h !== v) {
        canvas.width = w = u; canvas.height = h = v;
        density = new Float32Array(w*h); surface = new Float32Array(w*h); color = new Uint8Array(w*h);
        img = ctx.createImageData(w,h); buffer = new Uint32Array(img.data.buffer);
      }
      density.fill(0); surface.fill(-500); buffer.fill(0);
      const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
      // Perspective shifts the silhouette as the sculpture tilts. Center its
      // projected bounds, keeping the same camera scale throughout the orbit.
      let left=Infinity, right=-Infinity, top=Infinity, bottom=-Infinity;
      for (let i=0; i<points.length; i+=3) {
        const x=points[i], y=points[i+1], z=points[i+2];
        const z1=sy*x+cy*z, d=cp*z1+sp*y, k=1250/(1250-d);
        const a=(cy*x-sy*z)*k, b=(sp*z1-cp*y)*k;
        projected[i]=a; projected[i+1]=b; projected[i+2]=d;
        left=Math.min(left,a); right=Math.max(right,a);
        top=Math.min(top,b); bottom=Math.max(bottom,b);
      }
      const fit=Math.min(w/440,h/565,.89*w/(right-left),.89*h/(bottom-top));
      const ox=(w-1-(left+right)*fit)/2, oy=(h-1-(top+bottom)*fit)/2;
      const weight = Math.min(2.35,fit*1.12);
      for (let i=0; i<projected.length; i+=3) {
        const px=ox+projected[i]*fit, py=oy+projected[i+1]*fit, d=projected[i+2];
        const ix=px|0, iy=py|0;
        if (ix<1 || iy<1 || ix>=w-2 || iy>=h-2) continue;
        const dx=px-ix, dy=py-iy, index=ix+iy*w, clay=i>=split;
        const gain = (clay ? .82 : 1.25)*weight;
        for(let cell=0; cell<4; cell++) {
          const j=index+(cell&1)+(cell>1?w:0);
          const cover=(cell&1?dx:1-dx)*(cell>1?dy:1-dy);
          density[j]+=gain*cover;
          if(cover>.047 && d>surface[j]) {surface[j]=d; color[j]=clay?1:0;}
        }
      }
      for (let i=0;i<w*h;i++) {
        const a=density[i];
        if(a<.03 || surface[i]<-400) continue;
        const coverage = 255*(1-Math.exp(-.90*a))|0;
        const t = clip(27-surface[i]*.164,0,68)|0;
        const rgb=color[i] ? (157+t)|((52+t)<<8)|((27+t)<<16) : (13+t)|((35+t)<<8)|((51+t)<<16);
        buffer[i] = rgb | (coverage<<24);
      }
      ctx.putImageData(img,0,0);
    }
    function draw(){if (!scheduled) { scheduled=true; requestAnimationFrame(render); }}
    function reset(){yaw=-.38;pitch=.22;draw();}
    function turn(dx,dy=0){yaw+=dx;pitch=clip(pitch+dy,-1.44,1.44);draw();}
    $('#left').addEventListener('click', () => turn(.42));
    $('#rightward').addEventListener('click', () => turn(-.42));
    $('#reset').addEventListener('click',reset);
    canvas.addEventListener('keydown', event => {
      const actions = { ArrowLeft:()=>turn(.16), ArrowRight:()=>turn(-.16), ArrowDown:()=>turn(0,.12), ArrowUp:()=>turn(0,-.12), Home:reset };
      if (actions[event.key]) {event.preventDefault(); actions[event.key]();}
    });
    canvas.addEventListener('pointerdown', e => {
      if(active || e.button!==0) return;
      active={x:e.clientX,y:e.clientY,id:e.pointerId}; canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
      if(active && active.id===e.pointerId) {
        turn((active.x-e.clientX)*.011,(e.clientY-active.y)*.009);
        active.x=e.clientX; active.y=e.clientY;
      }
    });
    canvas.addEventListener('lostpointercapture',() => {active=null;});
    const motion=matchMedia('(prefers-reduced-motion:reduce)')
    const area=canvas.closest('figure')
    let seen=false,last=0
    const observer=new IntersectionObserver(([e])=>{seen=e.isIntersecting},{threshold:0})
    observer.observe(canvas)
    const loop=setInterval(()=>{
      if(!seen||motion.matches||document.hidden||active||!canvas.isConnected||area.matches(':hover,:has(:focus-visible)')||performance.now()-last<1800)return
      turn(.006)
    },65)
    area.addEventListener('pointerdown',()=>last=performance.now())
    area.addEventListener('keydown',()=>last=performance.now())
    cleanups.push(()=>{clearInterval(loop);observer.disconnect()})
    const obs=new ResizeObserver(draw); obs.observe(canvas); cleanups.push(()=>obs.disconnect());
    draw();
  }
  mountCloud();
};
