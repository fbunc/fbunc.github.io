/* Nested Universe · the proposed "universe within a monad" construction.
   Spatial periods, playback clocks and the camera are independent. */
(() => {
  'use strict';
  const root=$('nested'), {html:tex,lines}=TauMath, raw=String.raw;
  const closeTo = v => Number(v.toFixed(6));
  const fieldValue = v => v===PHI ? closeTo(v) : v;
  function periodMath(key,v){
    if(v===PHI)return key+'=\\varphi';
    return key+(closeTo(v)===v?'=':'\\approx ')+closeTo(v);
  }
  const names=['atom','center'];
  const titles={atom:'Atom',center:'Center'};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const home=()=>({yaw:-.38,tilt:.89,zoom:1});
  const clock=(period,count,position,rate)=>({period,count,position,rate,forward:true,enabled:true});
  const s={
    atom:clock(6,39,10,3),center:clock(PHI,13,9,.7),
    mode:'nested',stage:'Atom',scale:.18,law:'bounded',step:13,
    mod:13,color:'modular',pointsOnly:false,primes:false,path:true,
    playing:!reduced,spin:!reduced,camera:home()
  };
  let g, draw, bounds, raf=0, last=null, active=false, sweep=null;
  const isNested=()=>s.mode==='nested';
  const elem=id=>$('nu-'+id);
  const each=(query,fn)=>root.querySelectorAll(query).forEach(fn);
  const button=(id,glyph,label,caption='')=>
    `<button id="nu-${id}" title="${label}" aria-label="${label}">${icon(glyph)}${caption}</button>`;
  const field=(key,title,min,max,step=1)=>`<input id="nu-${key}" type="number" aria-label="${title}" title="${title}" min="${min}" max="${max}" step="${step}">`;
  const slider=(key,title,min,max,step=1)=>`<input type="range" aria-label="${title}" title="${title}" min="${min}" max="${max}" step="${step}" id="nu-${key}">`;
  const label=k=>k==='atom'?'T_0':'T_c';
  function controls(k) {
    const name=titles[k], a=k==='atom';
    return `<section class="nu-clock nu-${k}" aria-label="${name} rhythm">
      <div class="nu-line">
        <label class="nu-name" for="nu-${k}T"><i></i>${name} rhythm</label>
        <label class="nu-period">${tex(label(k))}${field(k+'T',name+' period in events per turn',.1,1000,'any')}</label>
      </div>
      <div class="nu-line nu-period-row">
         ${slider(k+'Range',name+' period',.1,20,.01)}
         <div class="nu-presets">${['phi',3,6,13].map(t=>`<button data-period="${t}" data-clock="${k}" title="${name} period · ${t==='phi'?'golden ratio':t}">${t==='phi'?'φ':t}</button>`).join('')}</div>
      </div>
      <div class="nu-line nu-rate">
        <label>${a?'Events':'Centers'} ${field(k+'Count',a?'Number of inner events':'Number of centers',2,a?240:24)}</label>
        <label>${field(k+'Rate',name+' beats per second',.05,60,'any')} beats/s</label>
      </div>
    </section>`;
  }
  function track(k){
    const name=titles[k];
    return `<div class="nu-track nu-${k}">
      ${button(k+'Hold','pause','Hold '+name.toLowerCase()+' clock')}
      ${slider(k+'Seek',name+' beat',1,s[k].count)}
      <output id="nu-${k}Read" for="nu-${k}Seek" aria-live="off"></output>
    </div>`;
  }
  function mount(){
    root.innerHTML=`<aside class="nu-panel" aria-label="Nested Universe controls">
      <header class="nu-title">
        <span class="eyebrow">Experimental geometry</span>
        <h1>Nested Universe</h1>
        <div class="nu-modes" role="group" aria-label="Construction">
          <button data-mode="monad" title="One guide curve">Monad</button>
          <button data-mode="single" title="One transformed atom at the origin">Single atom</button>
          <button data-mode="nested" title="Replicate the atom at every center">Nested</button>
        </div>
        <p>Set the beats per turn. Pause either clock below the plot to watch the other evolve.</p>
      </header>
      ${names.map(controls).join('')}
      <div class="nu-demo nu-center">
        <button id="nu-demo">${icon('play')} Compare centers ${tex('6\\to\\varphi')}</button>
        <span id="nu-demoHint">Keep the inner period at 6 and move only the centers.</span>
      </div>
      <section class="nu-geometry">
        <div class="nu-line"><h2>Geometry</h2><button id="nu-math">${icon('book')} Equations</button></div>
        <div class="nu-grid">
          <label>Symmetry<select id="nu-stage">
            <option value="Guide">1 · Guide</option><option value="Flower">8 · Flower</option>
            <option value="Wormhole">16 · Wormhole</option><option value="Atom">48 · Atom</option>
          </select></label>
          <label>Inner radius<select id="nu-law"><option value="bounded">Bounded</option><option value="steps">Stepped</option><option value="unit">Unit circle</option></select></label>
        </div>
        <label class="nu-line" id="nu-stepRow">Events per step ${tex('M')}${field('step','Events per radius step',1,240)}</label>
        <label class="nu-line nu-center">Scale ${tex('\\lambda')} ${slider('scaleRange','Nested atom scale',.03,.45,.01)}${field('scale','Scale of each atom',.03,.45,.01)}</label>
        <div class="nu-line">
          <select id="nu-color" aria-label="Color rule"><option value="modular">Modular color</option><option value="direction">Differential color</option></select>
          <label class="nu-mod">${tex('M_c')}${field('mod','Color modulus',2,34)}</label>
        </div>
        <p id="nu-colorHint"></p>
        <div class="nu-checks">
          <label><input type="checkbox" id="nu-pointsOnly"> Points only</label>
          <label><input type="checkbox" id="nu-primes"> Prime links</label>
          <label class="nu-center"><input type="checkbox" id="nu-path"> Center path</label>
        </div>
      </section>
    </aside>
    <section class="nu-work" aria-label="Animated three-dimensional geometry">
      <header class="nu-bar">
        <div class="nu-legend">
          ${names.map(k=>`<span class="nu-${k}"><i></i><span id="nu-${k}Tag"></span></span>`).join('')}
        </div>
        <div class="nu-tools">
          ${button('spin','spin','Toggle automatic camera rotation','<span>Auto-orbit</span>')}
          <button id="nu-out" title="Zoom out" aria-label="Zoom out">−</button>
          <button id="nu-zoom" title="Fit whole construction" aria-label="Fit whole construction">100%</button>
          <button id="nu-in" title="Zoom in" aria-label="Zoom in">+</button>
          ${button('reset','undo','Reset camera')}
          ${button('camera','camera','Save this frame as PNG')}
          ${button('expand','expand','Expand view')}
        </div>
      </header>
      <div class="nu-sky">
        <canvas id="nu-sky" tabindex="0" aria-label="Nested Universe in 3D. Drag or use arrow keys to orbit. Pinch or scroll to zoom. Space plays or pauses."></canvas>
      </div>
      <div class="nu-caption">
        <button id="nu-formula" title="Read the current equations"></button>
        <span id="nu-status"></span>
      </div>
      <footer class="nu-playback">
        <div class="nu-actions">
          <button class="solid" id="nu-play"></button>
          ${button('restart','restart','Restart from the first beat')}
          ${button('stepBeat','next','Pause and advance the enabled clocks by one beat')}
        </div>
        <div class="nu-tracks">${names.map(track).join('')}</div>
      </footer>
    </section>`;
    draw=NestedScene.renderer(elem('sky'));
    listen();
    new ResizeObserver(()=>refresh()).observe(elem('sky'));
    sync();
  }
  function setFill(input,value) {
    const f=clamp((value-Number(input.min))/(input.max-input.min),0,1);
    input.style.setProperty('--fill',(100*f)+'%');
  }
  function setValue(id,value) {
    const el=elem(id);
    if(el!==document.activeElement || el.type==='range')el.value=value;
    if(el.type==='range')setFill(el,value);
  }
  function setPeriod(k){
    const v=s[k].period, el=elem(k+'T');
    setValue(k+'T',sweep ? closeTo(v) : fieldValue(v));
    el.title=titles[k]+' period · '+(v===PHI?'φ = ':'')+v+' beats per turn';
    elem(k+'Range').max=Math.max(20,Math.ceil(v));
    setValue(k+'Range',v);
    each('[data-clock="'+k+'"]',btn=>btn.setAttribute('aria-pressed',periodOf(btn)===v));
    const node=elem(k+'Tag');
    // During the comparison avoid rebuilding the KaTeX tree every frame.
    if(k==='center'&&sweep){
      if(!node.querySelector('output'))node.innerHTML=tex('T_c\\approx')+'<output aria-live="off"></output>';
      node.lastChild.textContent=v.toFixed(3);
    }
    else {if(node.querySelector('output'))node.replaceChildren();TauMath.set(node,periodMath(label(k),v))}
  }
  const periodOf=b=>b.dataset.period==='phi'?PHI:Number(b.dataset.period);
  function equation() {
    const z=s.law==='bounded'?'A':'B';
    if(isNested())return 'X_{j,n,g}=C_j+'+s.scale+'\\, G_g '+z+'(n,T_0)';
    return s.mode==='monad'?'X_n='+z+'(n,T_0)':'X_{n,g}=G_g '+z+'(n,T_0)';
  }
  function sync(){
    root.dataset.mode=s.mode;
    each('[data-mode]',b=>b.setAttribute('aria-pressed',b.dataset.mode===s.mode));
    each('.nu-center',e=>e.hidden=!isNested());
    for(const k of names){
      setPeriod(k);
      setValue(k+'Count',s[k].count);setValue(k+'Rate',s[k].rate);
      elem(k+'Seek').max=s[k].count;
    }
    for(const id of ['scale','step','mod','law','stage','color'])setValue(id,s[id]);
    setValue('scaleRange',s.scale);
    for(const id of ['path','pointsOnly','primes'])elem(id).checked=s[id];
    elem('stage').disabled=s.mode==='monad';
    if (s.mode==='monad')elem('stage').value='Guide';
    elem('stepRow').hidden=s.law!=='steps';
    elem('mod').disabled=s.color!=='modular';
    elem('colorHint').textContent=s.color==='modular'?'Color repeats every '+s.mod+' inner events.':'Hue follows direction in the xy plane. Width follows 3D step length.';
    TauMath.set(elem('formula'),equation());
    playback(); refresh();
  }
  function playback() {
    const master=elem('play');
    master.innerHTML=icon(s.playing?'pause':'play')+(s.playing?'Pause':'Play');
    master.title=s.playing?'Pause all motion':'Play enabled clocks';
    for (const k of names){
      const hold=elem(k+'Hold');
      hold.innerHTML=icon(s[k].enabled?'pause':'play')+titles[k];
      const label=(s[k].enabled?'Hold ':'Enable ')+k+' clock';
      hold.title=label;hold.setAttribute('aria-label',label);
      hold.setAttribute('aria-pressed',!s[k].enabled);
    }
    elem('spin').setAttribute('aria-pressed',s.spin);
    elem('demo').innerHTML=icon(sweep?'close':'play')+(sweep?'Stop comparison':'Compare centers '+tex(raw`6\to\varphi`));
    elem('demoHint').textContent=sweep?'The atom is fixed at 6. Only the center period is changing.':'Hold the atom at 6 and move only the centers.';
  }
  function equations(){
    const law=s.law, p=s.atom.period,c=s.center.period;
    const rule=law==='steps'?raw`r_n=0.05\left\lceil n/${s.step}\right\rceil,\quad w_n=\log_2 r_n`:
       law==='unit'?raw`r_n=1,\quad w_n=0`:raw`r_n=w_n=r(n)`;
    tau.modal('A universe within a monad','Experimental geometry',
      '<p>Each beat selects a new index. A period sets the number of beats in one full turn. The playback controls change how quickly the drawing grows and retraces.</p>'+
      lines(raw`r(k)=3-\frac{2}{k+1},\quad\theta(k,T)=\frac{2\pi k}{T}`,
        raw`A(k,T)=r(k)\big(\cos\theta(k,T),\,\sin\theta(k,T),\,1\big)`)+
      '<h3>Inner sequence</h3>'+
      lines(raw`1\le n\le ${s.atom.count},\qquad ${periodMath('T_0',p)}`,rule,
        law!=='bounded'&&raw`B(n,T)=(r_n\cos\theta(n,T),\,r_n\sin\theta(n,T),\,w_n)`)+
      (isNested()?'<h3>Centers</h3>'+lines(raw`1\le j\le ${s.center.count},\qquad ${periodMath('T_c',c)}`,raw`C_j=A(j,T_c),\quad \lambda=${s.scale}`):'')+
      '<h3>Displayed coordinates</h3>'+lines(equation())+
      '<p>'+g.a.branches.length+' of the 48 signed permutations in Explorer order. The selected inner rule applies to each copy. '+(isNested()?'Centers always use the bounded rule.':'The single construction sits at the origin.')+'</p>'+
      (s.color==='modular'?lines(raw`c(n)=n\bmod ${s.mod}`):lines(raw`\Delta P_n=P_n-P_{n-1},\quad P_n=G_g ${s.law==='bounded'?'A':'B'}(n,T_0)`,raw`h_n=\operatorname{atan2}(\Delta y_n,\Delta x_n),\quad d_n=\lVert\Delta P_n\rVert`))+
      '<p>Prime links connect consecutive prime indices on each inner branch, beginning with 2, 3, 5 and 7. The moving lights trace the edges between samples. The construction is a geometric experiment.</p>');
  }
  function refresh(){
    if(!active||!draw)return;
    g=NestedScene.geometry(s,g);
    bounds=draw(s,g);
    for (const k of names) {
      const c=s[k], n=Math.floor(c.position);
      setValue(k+'Seek',n);
      setFill(elem(k+'Seek'),c.position);
      const str=n+' / '+c.count;
      if(elem(k+'Read').textContent!==str)elem(k+'Read').textContent=str;
    }
    const status=sweep?'Comparing centers · '+Math.round(sweep.time/sweep.duration*100)+'%':
      (isNested()?Math.floor(s.center.position)+(s.center.position<2?' center  ·  ':' centers  ·  '):'')+
      g.a.branches.length+(g.a.branches.length===1?' guide':' transforms');
    if(elem('status').textContent!==status)elem('status').textContent=status;
    const zoom=Math.round(100*s.camera.zoom)+'%';
    if(elem('zoom').textContent!==zoom)elem('zoom').textContent=zoom;
    schedule();
  }
  function schedule(){
    if(!active||document.hidden||!s.playing||raf)return;
    if(sweep||s.spin||s.atom.enabled||(isNested()&&s.center.enabled))raf=requestAnimationFrame(tick);
  }
  function stopFrame(){
    cancelAnimationFrame(raf);raf=0;last=null;
  }
  function advance(c, distance){
    // Reflect the continuous beat at both ends. Even long runs can use
    // every sample, without a jump from the last sample to an empty scene.
    const length=c.count-1;
    const t=((c.forward?c.position-1:2*length-(c.position-1))+distance)%(2*length);
    c.forward=t<length;
    c.position=1+(c.forward?t:2*length-t);
  }
  function tick(now){
    raf=0;
    if(!active||!s.playing)return;
    if(last===null)last=now;
    const dt=Math.min(.25,(now-last)/1000);
    if($('dialog').open){last=now; schedule();return}
    if(dt<1/45){schedule();return}
    last=now;
    if(sweep){
      sweep.time+=dt;
      const u=clamp((sweep.time-.7)/(sweep.duration-1.4),0,1);
      // Interpolate turns per beat, giving a smooth angular velocity.
      s.center.period=u===1?PHI:closeTo(1/(1/6+(1/PHI-1/6)*u*u*(3-2*u)));
      if(sweep.time>=sweep.duration)finishSweep();
      else setPeriod('center');
    }else{
      if(s.atom.enabled)advance(s.atom,dt*s.atom.rate);
      if(isNested()&&s.center.enabled)advance(s.center,dt*s.center.rate);
      if(s.spin&&!pointers.size)s.camera.yaw=(s.camera.yaw+dt*.115)%(Math.PI*2);
    }
    refresh();
  }
  function play(){
    s.playing=!s.playing;
    if(s.playing&&!sweep&&!s.spin&&!s.atom.enabled&&(!isNested()||!s.center.enabled)){
      s.atom.enabled=true;if(isNested())s.center.enabled=true;
    }
    stopFrame();playback();refresh();
  }
  function finishSweep(){
    if(!sweep)return;
    sweep=null;s.playing=false;
    stopFrame();setPeriod('center');playback();
  }
  function comparison(){
    if(sweep){finishSweep();refresh();return}
    s.mode='nested';s.stage='Atom';s.law='bounded';s.scale=.18;
    Object.assign(s.atom,{period:6,count:39,position:39,forward:false,enabled:true});
    Object.assign(s.center,{period:6,count:13,position:13,forward:false,enabled:true});
    s.playing=true;s.spin=false;s.path=true;
    sweep={time:0,duration:11};
    stopFrame();sync();
  }
  function step(){
    finishSweep();s.playing=false;stopFrame();
    for(const k of names){
      if(k==='center'&&!isNested())continue;
      const c=s[k];
      if(c.enabled){c.position=c.forward?Math.floor(c.position):Math.ceil(c.position);advance(c,1)}
    }
    playback();refresh();
  }
  function restart(){
    finishSweep();stopFrame();
    for(const k of names)if(k==='atom'||isNested())Object.assign(s[k],{position:1,forward:true});
    playback();refresh();
  }
  function input(id,update,read,integer=false){
    const el=elem(id);
    const valid=()=>el.value!==''&&Number.isFinite(el.valueAsNumber)&&el.valueAsNumber>=+el.min&&el.valueAsNumber<=+el.max&&(!integer||Number.isInteger(el.valueAsNumber));
    el.oninput=()=>{
      if(!valid())return;
      finishSweep();
      update(el.valueAsNumber);
      sync();
    };
    el.onblur=()=>{el.value=read()};
    el.onkeydown=e=>{if(e.key==='Enter')el.blur()};
  }
  const pointers=new Map();
  const distance=()=>{
    const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)
  };
  function zoom(f){
    s.camera.zoom=clamp(s.camera.zoom*f,.32,5);refresh();
  }
  function drag(dx,dy){
    s.camera.yaw+=dx*.009;
    s.camera.tilt=clamp(s.camera.tilt+dy*.009,-Math.PI/2,Math.PI/2);
    refresh();
  }
  function focus(){
    const big=root.classList.toggle('nu-focus');
    elem('expand').title=big?'Show controls':'Expand view';
    elem('expand').setAttribute('aria-label',elem('expand').title);
    elem('expand').setAttribute('aria-pressed',big);
  }
  function cameraControls(){
    const cv=elem('sky');
    cv.onpointerdown=e=>{
      if(e.button!==0)return;
      cv.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    };
    cv.onpointermove=e=>{
      const p=pointers.get(e.pointerId);if(!p)return;
      const old=pointers.size===2?distance():0;
      const dx=e.clientX-p.x,dy=e.clientY-p.y;
      p.x=e.clientX;p.y=e.clientY;
      if(pointers.size===1)drag(dx,dy);
      else if(old>0)zoom(distance()/old);
    };
    cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=e=>pointers.delete(e.pointerId);
    cv.addEventListener('wheel',e=>{
      e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-140,140)*.0015));
    },{passive:false});
    elem('in').onclick=()=>zoom(1.2);
    elem('out').onclick=()=>zoom(1/1.2);
    elem('zoom').onclick=()=>{s.camera.zoom=1;refresh()};
    elem('reset').onclick=cv.ondblclick=()=>{s.camera=home();refresh()};
    elem('spin').onclick=()=>{finishSweep();s.spin=!s.spin;playback();refresh()};
    elem('camera').onclick=()=>cv.toBlob(blob=>{
      if(blob)saveAs(blob,'Tau-'+s.mode+'-'+Date.now()+'.png');
    });
    elem('expand').onclick=focus;
    document.addEventListener('keydown',e=>{
      if(!active||$('dialog').open||e.ctrlKey||e.altKey||e.metaKey)return;
      if(e.key==='Escape'&&root.classList.contains('nu-focus'))focus();
      if(e.target.matches('button,input,select,textarea,a'))return;
      const action={' ':play,ArrowUp:()=>drag(0,-8),ArrowDown:()=>drag(0,8),
        ArrowLeft:()=>drag(-8,0),ArrowRight:()=>drag(8,0),'+':()=>zoom(1.15),
        '-':()=>zoom(1/1.15),'0':()=>elem('reset').click(),']':step};
      if(Object.hasOwn(action,e.key)){e.preventDefault();action[e.key]()}
    });
  }
  function listen(){
    each('[data-mode]',b=>b.onclick=()=>{
      finishSweep();s.mode=b.dataset.mode;sync();
    });
    each('[data-period]',b=>b.onclick=()=>{
      finishSweep();const k=b.dataset.clock;s[k].period=periodOf(b);setPeriod(k);refresh();
    });
    for(const k of names){
      const c=s[k];
      input(k+'T',v=>c.period=v,()=>fieldValue(c.period));
      input(k+'Rate',v=>c.rate=v,()=>c.rate);
      input(k+'Count',v=>{c.count=v;c.position=Math.min(c.position,v)},()=>c.count,true);
      elem(k+'Range').oninput=e=>{finishSweep();c.period=+e.target.value;setPeriod(k);refresh()};
      elem(k+'Hold').onclick=()=>{
        finishSweep();c.enabled=!c.enabled;last=null;playback();refresh();
      };
      elem(k+'Seek').oninput=e=>{
        finishSweep();
        if(s.playing)c.enabled=false;
        c.position=+e.target.value;c.forward=c.position<c.count;
        playback();refresh();
      };
    }
    for(const id of ['mod','step','scale'])input(id,v=>s[id]=v,()=>s[id],id!=='scale');
    elem('scaleRange').oninput=e=>{s.scale=+e.target.value;sync()};
    for(const id of ['stage','color','law'])elem(id).onchange=e=>{
      finishSweep();s[id]=e.target.value;sync();
    };
    for(const id of ['pointsOnly','primes','path'])elem(id).onchange=e=>{
      s[id]=e.target.checked;refresh();
    };
    elem('demo').onclick=comparison;
    elem('play').onclick=play;elem('stepBeat').onclick=step;elem('restart').onclick=restart;
    elem('formula').onclick=elem('math').onclick=equations;
    document.addEventListener('visibilitychange',()=>{stopFrame();if(!document.hidden)refresh()});
    cameraControls();
  }
  tau.nested={
    open(payload){
      active=true;
      if(!draw)mount();
      if(payload==='compare')comparison();
      TauPlots.hash(payload==='compare'?'nested-compare':'nested');
      last=null;refresh();
    },
    pause(){active=false;pointers.clear();stopFrame()},
    get state(){return structuredClone(s)},
    get geometry(){return g},
    get viewport(){return bounds}
  };
})();
