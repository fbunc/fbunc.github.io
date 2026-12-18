/* Nested Universe. All samples and signed permutations are evaluated in world
   space. An orthographic camera gives P(C + λG A) = P(C) + λP(G A).
   The local projection is therefore reusable at every center in one frame. */
const NestedScene = (() => {
  'use strict';
  const turn = Math.PI * 2;
  const length = p => Math.hypot(p[0], p[1], p[2]);
  const bounded = k => 3 - 2 / (k + 1);
  function point(k, T, law = 'bounded', M = 1) {
    const r = law === 'unit' ? 1 : law === 'steps' ? .05 * Math.ceil(k / M) : bounded(k);
    const w = law === 'unit' ? 0 : law === 'steps' ? Math.log2(r) : r;
    const a = turn * k / T;
    return [r * Math.cos(a), r * Math.sin(a), w];
  }
  function centers(s) {
    if (s.mode !== 'nested') return [[0, 0, 0]];
    return Array.from({length:s.center.count}, (_, i) => point(i + 1, s.center.period));
  }
  function atom(s) {
    const group = s.mode === 'monad' ? 'Guide' : s.stage;
    const ops = transforms.filter(t => TauPlots.stages[group].includes(t.name));
    const base = Array.from({length:s.atom.count}, (_, i) =>
      point(i + 1, s.atom.period, s.law, s.step));
    const primes = base.map((_, i) => i + 1).filter(TauPlots.prime);
    const branches = ops.map(op => {
      const points = base.map(p => op.func(...p));
      const ink = points.map(([x,y,z], i) => {
        const hue = 191 + 360 * ((i + 1) % s.mod) / s.mod;
        if (s.color === 'modular' || !i) return {hue:Math.round(hue % 360), width:1};
        const [u,v,w] = points[i-1];
        // Hue gives the azimuth of the transformed displacement. Quantizing
        // the visual widths and hues keeps dense plots efficient to stroke.
        return {hue: Math.round(36 * Math.atan2(y-v,x-u) / turn) * 10,
          width: Math.round(4 * Math.min(3, .45 + Math.hypot(x-u,y-v,z-w) * .39)) / 4};
      });
      return {name:op.name, points, ink};
    });
    const z = base.map(p => p[2]);
    // Only an isolated guide can be reframed. A nested atom must keep
    // the exact transformed height relative to its own center marker.
    const mid = s.mode === 'nested' || ops.length > 8 ? 0 : (Math.max(...z) + Math.min(...z)) / 2;
    const extent = Math.max(...base.map(([x,y,z]) => Math.hypot(x,y,z-mid)));
    return {branches, primes, mid, extent};
  }
  function geometry(s, old) {
    const ak = [s.mode, s.atom.period, s.atom.count, s.stage, s.law, s.step, s.mod, s.color].join('/');
    const ck = [s.mode, s.center.period, s.center.count].join('/');
    const a = old && old.ak === ak ? old.a : atom(s);
    const c = old && old.ck === ck ? old.c : centers(s);
    const k = s.mode === 'nested' ? s.scale : 1;
    const pivot = s.mode === 'nested' ? (bounded(1) + bounded(s.center.count)) / 2 : 0;
    // The entire sequence fits at any viewing angle, even before it is
    // revealed. These bounds are independent of clocks and spatial periods.
    const radius = Math.max(...c.map(([x,y,z]) => Math.hypot(x,y,z-pivot))) + k * a.extent;
    return {a, c, ak, ck, k, pivot, radius,
      sample(j,n,g) {
        const p = a.branches[g].points[n-1];
        return c[j-1].map((v,i) => v + k * p[i]);
      }
    };
  }
  function projector(cam) {
    const u = Math.cos(cam.yaw), v = Math.sin(cam.yaw);
    const d = Math.sin(cam.tilt), e = Math.cos(cam.tilt);
    return ([x,y,z], scale, mid) => {
      const back = v*x + u*y;
      return {x: scale*(u*x-v*y), y: -scale*(d*back + e*(z-mid)), depth:d*(z-mid)-e*back};
    };
  }
  function line(ctx, p, q) {ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y)}
  function circle(ctx, p, radius) {ctx.moveTo(p.x+radius,p.y);ctx.arc(p.x,p.y,radius,0,turn)}
  function dot(ctx, p, r, ink) {
    ctx.fillStyle = ink; ctx.beginPath(); circle(ctx,p,r); ctx.fill();
  }
  function bloom(ctx, p, radius, color) {
    const grad = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,radius);
    grad.addColorStop(0,color); grad.addColorStop(1,'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(p.x-radius,p.y-radius,2*radius,2*radius);
  }
  function resize(canvas, width, height, ratio) {
    const w = Math.ceil(ratio*width), h = Math.ceil(ratio*height);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio,0,0,ratio,0,0);
    return ctx;
  }
  const brush = (h,l) => 'hsl('+h+' 95% '+l+'%)';
  function drawAtom(ctx,s,g,project,scale) {
    const a = g.a, radius = a.extent * scale;
    const count = Math.floor(s.atom.position), f = s.atom.position-count;
    const total = a.branches.length * count;
    const size = clamp(radius * .57 / Math.sqrt(total), 1.03, Math.min(4, Math.max(1,radius/11)));
    const dim = clamp(2.5 * radius / Math.sqrt(total) / 6, .42, 1);
    const paths = new Map(), dots = new Map(), chords = [], tips = [];
    const stroke = (p,q,ink) => {
      const id = ink.hue*16+ink.width;
      if (!paths.has(id)) paths.set(id,{ink,segments:[]});
      paths.get(id).segments.push(p,q);
    };
    for (const {points,ink} of a.branches) {
      const projected = [];
      for (let i=0;i<count;i++) {
        const p = project(points[i],scale,a.mid);
        projected.push(p);
        const tone = ink[i].hue;
        if (!dots.has(tone)) dots.set(tone,[]);
        dots.get(tone).push(p);
        if (i && !s.pointsOnly) stroke(projected[i-1],p,ink[i]);
      }
      if (s.primes) for (let i=1;i<a.primes.length && a.primes[i]<=count;i++) {
        chords.push(projected[a.primes[i-1]-1],projected[a.primes[i]-1]);
      }
      // Only integer samples receive data points. The leading light traces
      // the next edge continuously between events.
      let tip = projected[count-1];
      if (f>0 && !s.pointsOnly && count<points.length) {
        const next = project(points[count],scale,a.mid);
        const lead = {x:tip.x+(next.x-tip.x)*f, y:tip.y+(next.y-tip.y)*f};
        stroke(tip,lead,ink[count]);
        tip=lead;
      }
      tips.push({p:tip,h:ink[count-1].hue});
    }
    ctx.lineCap='round';
    const fine = Math.min(.7, .405*dim + 1.6/Math.sqrt(total));
    const glow = radius>32 && total<=2500 && paths.size<120;
    const strength = clamp(radius/144,.77,1.42);
    for (const {ink,segments} of paths.values()) {
      ctx.beginPath();
      for (let i=0;i<segments.length;i+=2) line(ctx,segments[i],segments[i+1]);
      if(glow){
        ctx.strokeStyle=brush(ink.hue,51);ctx.globalAlpha=fine*.19;
        ctx.lineWidth=ink.width*strength*4;ctx.stroke();
      }
      ctx.strokeStyle=brush(ink.hue,61);ctx.globalAlpha=fine;
      ctx.lineWidth=ink.width*strength;ctx.stroke();
    }
    if (chords.length) {
      ctx.strokeStyle='#ff747c'; ctx.lineWidth=clamp(size*.66,.85,1.9);
      ctx.globalAlpha = clamp(4/Math.sqrt(total),.35,.95); ctx.beginPath();
      for(let i=0;i<chords.length;i+=2) line(ctx,chords[i],chords[i+1]);
      ctx.stroke();
    }
    for (const [h,points] of dots) {
      if(glow){
        ctx.beginPath();
        for(const p of points) circle(ctx,p,size*2.6);
        ctx.fillStyle=brush(h,52);ctx.globalAlpha=.135*dim;ctx.fill();
      }
      ctx.beginPath();
      for (const p of points) circle(ctx,p,size*clamp(1+.24*p.depth/a.extent,.7,1.3));
      ctx.fillStyle = brush(h,61); ctx.globalAlpha = .68+.32*dim; ctx.fill();
    }
    ctx.globalAlpha=1;
    const pulse=1-.33*Math.sin(Math.PI*f);
    for(const {p,h} of tips) {
      const r = clamp(size*1.39,1.55,4.5)*pulse;
      if (total<7000) bloom(ctx,p,r*3.3,brush(h,47));
      dot(ctx,p,r,brush(h,77));dot(ctx,p,r*.52,'#fff');
    }
  }
  function guide(ctx,points,n,f,show) {
    if(!show)return;
    ctx.lineWidth=1.3;
    ctx.strokeStyle='rgba(255,196,107,.69)';ctx.beginPath();
    for (let i=1;i<n;i++) line(ctx,points[i-1],points[i]);
    if (n<points.length && f) {
      const p=points[n-1], q=points[n];
      const tip={x:p.x+f*(q.x-p.x),y:p.y+f*(q.y-p.y)};
      line(ctx,p,tip);ctx.stroke();ctx.beginPath();
      bloom(ctx,tip,8,'#ffbd4b98');dot(ctx,tip,2,'#fff6c1');
    }
    else ctx.stroke();
    for (let i=n;i<points.length;i++) dot(ctx,points[i],1.45,'#977f56');
  }
  function drawCenter(ctx,p,active,f) {
    const r = active ? 3.15 : 2.5;
    bloom(ctx,p,active?18:11,active?'#ffb234bc':'#ff9b2794');
    dot(ctx,p,r+1.3,'#42280b');dot(ctx,p,r,'#ffbd55');dot(ctx,p,r*.6,'#fff6c9');
    ctx.strokeStyle = active ? '#ffd589' : '#feb752c5';
    ctx.lineWidth = active?1.45:1; ctx.beginPath(); circle(ctx,p,active?7+f*3:5.4);ctx.stroke();
  }
  function axes(ctx,project,w,h) {
    if (w<440 || h<300)return;
    ctx.save();ctx.translate(53,h-52);ctx.lineWidth=1.25;ctx.font='11px Inter,sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';
    const labels=[];
    for (const [i,name,color] of [[0,'x','#ff8989'],[1,'y','#90d5ba'],[2,'z','#91baf6']]) {
      const axis=[0,0,0];axis[i]=1;
      const p=project(axis,24,0);
      ctx.strokeStyle=ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(p.x,p.y);ctx.stroke();
      let lx=p.x*1.43,ly=p.y*1.43;
      const neighbor=labels.find(([x,y])=>Math.hypot(x-lx,y-ly)<14);
      if(neighbor)lx+=lx>neighbor[0]?14:-14;
      ctx.fillText(name,lx,ly);labels.push([lx,ly]);
    }
    ctx.restore();
  }
  function renderer(canvas) {
    const layer = document.createElement('canvas');
    let cache=null;
    return (s,g) => {
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w||!h)return;
      const ratio=Math.min(devicePixelRatio||1,2);
      const ctx=resize(canvas,w,h,ratio);
      const project=projector(s.camera);
      const scale=Math.max(1,Math.min(w,h)*.475-12)*s.camera.zoom/g.radius;
      ctx.fillStyle='black';ctx.fillRect(0,0,w,h);
      const isNested=s.mode==='nested';
      const pts=g.c.map((p,i)=>({...project(p,scale,g.pivot),j:i+1}));
      const n=isNested?Math.floor(s.center.position):1,f=isNested?s.center.position-n:0;
      ctx.save();ctx.translate(w/2,h/2);
      if(isNested)guide(ctx,pts,n,f,s.path);
      // Cache only the camera projection. Rotation always reprojects 3D
      // coordinates, while a center-only change costs one blit per atom.
      const box=2*Math.ceil(scale*g.a.extent*g.k+18);
      const res=Math.min(Math.max(2,ratio),2600/box);
      const key=[g.ak,s.atom.position,s.camera.yaw,s.camera.tilt,g.k,scale,res,s.pointsOnly,s.primes].join('|');
      if(cache!==key) {
        const local=resize(layer,box,box,res);
        local.clearRect(0,0,box,box);local.translate(box/2,box/2);
        drawAtom(local,s,g,project,scale*g.k);cache=key;
      }
      const ordered=pts.slice(0,n).sort((p,q)=>p.depth-q.depth);
      for (const p of ordered) {
        ctx.globalAlpha=isNested ? .91 + .09*p.depth/g.radius : 1;
        ctx.drawImage(layer,p.x-box/2,p.y-box/2,layer.width/res,layer.height/res);
      }
      ctx.globalAlpha=1;
      if(isNested) for(const p of ordered)drawCenter(ctx,p,p.j===n,f);
      ctx.restore();axes(ctx,project,w,h);
      return {w,h,scale,margin:Math.min(w,h)/2-g.radius*scale};
    };
  }
  return {point,geometry,renderer,projector};
})();
