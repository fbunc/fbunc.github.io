/* The organized reading edition is independent of the preserved source text. */
(() => {
'use strict';
const {h,phase,angle,number,form,interact,recipeFor,hash,transitionColors}=TauPlots;
const {compute,draw,densityKeys,colors,factorInfo}=TauCharts;
const root=$('mse'),figures=tau.figures;
const groups={
 Q:['Original question','The geometry of counting','4911385','How can an integer color cycle bring out structure in an irrational rotation?'],
 A:['Self-answer','When does the clock return?','4912797','Compare a rational approximation with the actual irrational parameter. Then follow the answer into music and epicycles.'],
 P:['Prime orbits','From bounded logs to atoms','5119904','How much arithmetic can we read from a spatial sequence of integer and prime events?'],
 S:['Self-answer','Factorization as a walk','5119904','What survives when each prime factor becomes a unit vector? This sum uses the same symbol as the guide in a different sense.'],
 X:['Further examples','Experiments from the text','01 · 02','These interactive examples illustrate passages without a separate image.']
};
const cache=new Map();
let s,g,v,probe,end,raf,observer;
const fmt=x=>String(+x.toFixed(5));
function pause(){cancelAnimationFrame(raf);raf=null;if($('msePlay'))$('msePlay').textContent='Play'}
function start(){
 if(raf)return pause();
 if(end===maximum())end=minimum();
 let last=performance.now();
 function step(now){
   if(now-last>(s.kind==='fifths'&&s.N<=100?180:48)){
      const inc=Math.max(1,Math.ceil(maximum()/180));
      end=Math.min(maximum(),end+inc);last=now;
      $('mseScrub').value=end;redraw(true)
   }
   if(end===maximum()){pause();redraw(true);return}
   raf=requestAnimationFrame(step)
 }
 $('msePlay').textContent='Pause';raf=requestAnimationFrame(step)
}
const maximum=()=>g.data.length-(s.kind==='density'?1:0);
const minimum=()=>s.kind==='density'?10:1;
function readout(){
  const p=g.data[s.kind==='density'?Math.min(end,probe):end-1],box=$('mseInfo');
  if(s.kind==='space'){
    const {order,joint}=angle(s);
    box.innerHTML='<div class="mse-stat">'+(s.transitions?Object.entries(transitionColors).map(([key,col])=>'<span style="color:'+col+'">'+key[0]+' → '+key[1]+' &nbsp; '+number(p.counts[key])+'</span>').join(''):'<span>Angular return <b>'+(order?number(order):'None')+'</b></span><span>With color <b>'+(joint?number(joint):'None')+'</b></span>')+'</div>'+TauMath.lines('n='+p.n+',\\quad C_n='+p.c,'(u,v,w)\\approx ('+[p.x,p.y,p.z].map(fmt).join(',')+')');
  }else if(s.kind==='density'){
    box.innerHTML=TauMath.lines('n='+p.n+',\\quad r_n=\\frac{'+p.b+'}{'+p.q+'}', '\\pi(n)='+p.np+',\\quad U_b='+p.bn+',\\quad U_q='+p.qn)+'<p>Click the log scale to probe an index. Frequencies use the first '+number(p.n+1)+' rows.</p>'
  }else if(s.kind==='factor')box.innerHTML=factorInfo(s,g.data[Math.min(end,probe)-1]);
  else box.innerHTML=TauMath.lines('n='+p.n+',\\quad ' + (s.kind==='difference'?'\\nabla^{'+s.order+'} C_n='+p.y:s.kind==='sample'?'(\\cos,\\sin)\\approx('+fmt(p.y)+','+fmt(p.z)+')':'(x,y)\\approx ('+fmt(p.x)+','+fmt(p.y)+')'));
}
function redraw(update=false){
  if(root.hidden||!g)return;
  const cv=$('mseGraph');
  if(s.kind==='space')TauPlots.paint(cv,g,v,{...s,end,target:end<maximum()});
  else draw(cv,s,g,end,v,probe);
  if(update){
    $("mseScrub").style.setProperty("--fill", Math.max(0,100*(end-minimum())/Math.max(1,maximum()-minimum()))+"%");
    $('msePos').textContent=number(end)+' / '+number(maximum());
    readout()
  }
}
function formulas(){
 const key=s.dot?'\\dot{s}_n':'s_n';
 switch(s.kind){
 case 'space':return [...form(s),'Z_n=r_ne^{2\\pi i n/T_0}','T_0='+phase(s.turn).tex+',\\quad C_n=n\\bmod '+s.mc,
 ...(s.law==='steps'?['M='+s.M+',\\quad \\Delta r_0='+s.dr]:[]),
 'n='+s.first+',\\ldots,'+(s.first+s.N-1),
 ...(s.transitions?['\\Delta_j=Z_{p_{j+1}}-Z_{p_j}']:[])];
 case 'density':return ['r_n=\\frac{3n+1}{n+1}=\\frac{b_n}{q_n}','d=\\gcd(2,n+1),\\quad q_n=\\frac{n+1}{d}','{\\pi(n)}/{n},\\quad \\frac{\\operatorname{li}(n)-\\tfrac12\\operatorname{li}(\\sqrt n)}{n}'];
 case 'factor':return ['n=\\prod_{k=1}^{m_n}d_k^{e_k},\\quad\\omega=e^{2\\pi i/'+s.mod+'}',key+'=\\sum_{k=1}^{m_n}'+(s.dot?'':'e_k')+'\\omega^{d_k}',
   s.part==='plane'?'(\\Re '+key+',\\Im '+key+')':s.part==='real'?'y_n=\\Re '+key:'y_n=|'+key+'|'];
 case 'fifths':return ['S_k=e^{2\\pi i k/12},\\quad k\\in\\{7,11,3\\}','Z_{j+1}=\\tfrac12(Z_j+S_k)'];
 case 'ellipse':return ['Z(t)=R_pe^{it}+R_q e^{-it}','F_{\\pm}=\\pm2\\sqrt{R_pR_q}','R_p=e^{i\\alpha},\\quad R_q='+s.rq+'e^{i\\alpha}'];
 case 'dirichlet':return ['s_n=\\sigma+2\\pi i n/T_0','Z_n=n^{-s_n}=n^{-\\sigma}e^{-2\\pi i n\\ln n/T_0}'];
 case 'sample':return ['z_n=e^{2\\pi i nf/f_s}','P=\\frac{f_s}{\\gcd(f,f_s)}='+(s.fs/TauPlots.gcd(s.fs,s.frequency))];
 case 'difference':return ['C_n='+s.step+'n\\bmod 13','\\nabla C_n=C_n-C_{n-1}'];
 }
}
function setEq(){$('mseEq').innerHTML=TauMath.lines(...formulas())}
function refresh(){
 g=compute(s);end=maximum();probe=clamp(probe,1,s.N);
 $('mseScrub').min=minimum();$('mseScrub').max=end;$('mseScrub').value=end;
 $('mseOpen')?.toggleAttribute('hidden',s.N>10000&&s.kind==='space');
 setEq();redraw(true)
}
function controls(){
 const box=$('mseControls'),rail=$('mseParams');
 function field(name,label,min,max,step=1,initial=s[name]){
   const wrap=document.createElement('label');
   wrap.innerHTML=label+'<input id="mse-'+name+'" value="'+initial+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'">';
   const el=wrap.lastChild;
   el.onchange=()=>{
      pause();const value=clamp(Math.round((Number(el.value)||0)/step)*step,min,max);
      el.value=+value.toFixed(6);
      if(name==='probe'){probe=+el.value;if(probe>end){end=probe;$('mseScrub').value=end}redraw(true);return}
      s[name]=+el.value;
      if(s.kind==='space'&&s.stage!=='Guide')s.N=Math.min(s.N,10000);
      if($('mse-N'))$('mse-N').value=s.N;
      if($('mse-probe')){$('mse-probe').max=s.N;$('mse-probe').value=Math.min(probe,s.N)}
      refresh()
   };
   rail.append(wrap)
 }
 function flag(key,label,action,host=box){
   const l=document.createElement('label');l.innerHTML='<input type="checkbox" '+(s[key]?'checked':'')+'>'+label;
   l.firstChild.onchange=e=>{s[key]=e.target.checked;action?action():redraw()};
   host.append(l)
 }
 function select(key,label,opts){
   const l=document.createElement('label');l.innerHTML=label+'<select id="mse-'+key+'">'+opts.map(k=>'<option '+(s[key]===k?'selected':'')+'>'+k+'</option>').join('')+'</select>';
   l.lastChild.onchange=e=>{
     pause();s[key]=e.target.value;
     if(s.stage!=='Guide'){s.N=Math.min(s.N,10000);$('mse-N').value=s.N}
     refresh()
   };rail.append(l)
 }
 const button=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;box.append(b);return b};
 field('N',s.kind==='density'?'Upper index':s.kind==='difference'?'Initial terms':'Terms',s.kind==='density'?10:s.kind==='difference'?8:s.kind==='ellipse'?10:1,s.kind==='space'&&s.stage==='Guide'?100001:s.kind==='density'?100000:10000);
 if(s.kind==='space'){
   if(s.variants)flag("stepped","Alternate stepped rule",()=>{Object.assign(s,s.stepped?{law:"steps",first:0,mc:18,dr:.05}:{law:"bounded",first:1,mc:6});box.replaceChildren();rail.replaceChildren();controls();refresh()});
   if(!s.transitions)select('stage','Branches',Object.keys(TauPlots.stages));
   if(s.law==='steps'){field('M',h('M'),1,10000);field('dr',h('\\Delta r_0'),.001,100,.001)}
   if(!s.transitions)field('mc',h('M_c'),1,100000);
   button('Top',()=>{v.el=Math.PI/2;v.az=-Math.PI/2;redraw()});
   button('3D',()=>{v.az=.58;v.el=.39;redraw()});
   flag('lines','Trace');flag('primes','Prime chords');flag('highlight','Mark primes');
   if(s.law==='steps')flag('cold','Cool–warm')
 }else if(s.kind==='density'){
   field('probe','Probe '+h('n'),1,s.N,1,probe);
   for(const [i,label] of densityKeys.entries()){
     const e=document.createElement('label');e.innerHTML='<input type="checkbox" '+(s.show[i]?'checked':'')+'><span style="color:'+colors[i]+'">'+label+'</span>';
     e.firstChild.onchange=()=>{s.show[i]=e.firstChild.checked;redraw()};box.append(e)
   }
 }else if(s.kind==='factor'){
   field('probe','Probe '+h('n'),1,s.N,1,probe);flag('dot','Distinct factors',refresh);flag('links','Trace');flag('labels','Labels ≤ 600');
 }else if(s.kind==='ellipse'){field('rq',h('|R_q|'),0,.99,.01);field('tilt','Tilt °',-180,180)}
 else if(s.kind==='fifths'){field('seed','Random seed',0,9999999);flag('trail','Trace')}
 else if(s.kind==='dirichlet'){field('sigma',h('\\sigma'),0,4,.01);field('period',h('T_0'),.1,100,.1)}
 else if(s.kind==='sample'){field('frequency',h('f'),1,100);field('fs',h('f_s'),1,100);box.insertAdjacentHTML('beforeend','<span style="color:#8ee6fa">Cosine</span><span style="color:#efa7ff">Sine</span>')}
 else if(s.kind==='difference'){field('step','Step',1,12);field('order','Order',0,6)}
 if(s.kind!=='density'){
   button('−',()=>{v.zoom=Math.max(.15,v.zoom*.8);redraw()}).ariaLabel='Zoom out';
   button('+',()=>{v.zoom=Math.min(18,v.zoom*1.25);redraw()}).ariaLabel='Zoom in';
   button('Reset view',()=>{v=TauPlots.view(s);redraw()})
 }
}
function open(id,reset=false){
 if(!id&&s){hash('mse-'+s.id);redraw(true);return}
 pause();
 if(s&&!reset)cache.set(s.id,{s,v,probe,end});
 const entry=figures.find(t=>t.id===id)||figures[0];
 const stored=!reset&&cache.get(entry.id);
 s=stored?.s||{...entry,show:[true,true,true,true,true,true]};v=stored?.v||TauPlots.view(s);probe=stored?.probe||(s.kind==='density'?1000:Math.min(60,s.N));
 hash('mse-'+s.id);
 const group=s.id[0],idx=figures.indexOf(entry),[label,name,qid,prompt]=groups[group];
 const part=idx<18?'Irrational periods':idx<37?'Prime orbits':'Further examples';
 let nav='';
 for(const [prefix,[groupName]] of Object.entries(groups)){
   nav+='<button class="mse-group" data-jump="'+prefix+'01"><span>'+prefix+' &nbsp; '+groupName+'</span><span>'+(prefix===group?'−':'+')+'</span></button>';
   if(prefix===group)for(const plate of figures.filter(p=>p.id.startsWith(group)))nav+='<button data-jump="'+plate.id+'" class="mse-link '+(s.id===plate.id?'here':'')+'"><small>'+plate.id+'</small>'+plate.title+'</button>';
 }
 const early=idx<18,external=early&&s.id!=='A05';
 const original=s.id==='A05'?'docs/images/q4931222_0ce96b6c33.png':s.source;
 root.innerHTML='<aside class="mse-index"><div class="eyebrow">Math Stack Exchange</div><h1>Interactive notes</h1><nav>'+nav+'</nav></aside>'+
 '<div class="mse-center"><div class="mse-page"><div><div class="eyebrow">'+part+' &nbsp;/&nbsp; '+label+' &nbsp;·&nbsp; '+s.id+'</div><h1>'+s.title+'</h1></div><select id="mseIndex" aria-label="Choose a figure">'+figures.map(r=>'<option value="'+r.id+'" '+(r.id===s.id?'selected':'')+'>'+r.id+' &nbsp; '+r.title+'</option>').join('')+'</select></div>'+
 '<div class="mse-canvas"><canvas id="mseGraph" tabindex="0" aria-label="'+s.title+'"></canvas><div class="mse-guide">'+(s.kind==='space'?'Drag to turn · Shift to pan':s.kind==='density'?'Index on log scale · click to inspect':s.kind==='factor'?'Click a point to inspect · drag to pan':'Drag to pan')+'</div></div>'+
 '<div id="mseControls"></div><div class="mse-transport"><button id="msePlay" class="solid">Play</button><button id="mseBack" aria-label="Back one step">−1</button><input id="mseScrub" type="range" aria-label="Visible terms"><button id="mseForward" aria-label="Advance one step">+1</button><span id="msePos"></span></div>'+
 '<div class="mse-turn"><button class="ghost" id="msePrev" '+(idx?'':'disabled')+'>← Previous</button><button id="mseReset">Restore example</button><button id="mseNext" class="ghost">'+(idx===figures.length-1?'Start again':'Next')+' →</button></div></div>'+
 '<aside class="mse-reader"><div class="eyebrow">'+qid+' &nbsp;/&nbsp; '+label+'</div><h2>'+name+'</h2><p class="mse-ask">'+prompt+'</p><div class="mse-prose">'+TauMath.markdown(s.text)+'</div><div id="mseEq"></div><div id="mseParams"></div><div class="eyebrow">Inspect</div><div id="mseInfo"></div>'+
 (s.kind==='space'||s.kind==='factor'?'<button id="mseOpen" class="solid">Open in '+(s.kind==='factor'?'Factorization':'Explorer')+' ↗</button>':'')+
 '<details class="mse-record" open><summary>Reconstruction notes</summary><div class="mse-prose">'+TauMath.markdown([s.note,early?'Settings missing from the caption are adjustable reconstructions.':idx<37?'Cameras, point sizes and unspecified ranges are illustrative.':'',s.kind==='space'?'The Explorer receives the sequence, branches and camera. The drawing palette and transition colors are specific to this plate.':''].filter(Boolean).join(' '))+'</div></details>'+
 '<div class="mse-record"><button id="mseSource" class="doclink">Read original '+(group==='Q'||group==='P'?'question':'answer')+' ↗</button>'+
 (original?'<a target="_blank" rel="noreferrer" href="'+original+'">'+(external?'Original image online':'Original image')+' ↗</a>':'')+
 '<button id="msePNG">Save plot PNG ↓</button></div></aside>';
 root.scrollTop=0;
 for(const b of root.querySelectorAll('[data-jump]'))b.onclick=()=>open(b.dataset.jump);
 $('mseIndex').onchange=e=>open(e.target.value);
 $('msePrev').onclick=()=>open(figures[idx-1]?.id);$('mseNext').onclick=()=>open(figures[(idx+1)%figures.length].id);
 $('mseSource').onclick=()=>tau.tool('docs',s.id==='X04'?'main-question':s.slug);
 $('mseReset').onclick=()=>open(s.id,true);
 $('msePNG').onclick=()=>$('mseGraph').toBlob(b=>saveAs(b,'Tau-'+s.id+'-'+end+'.png'));
 if($('mseOpen'))$('mseOpen').onclick=()=>s.kind==='space'?tau.load(recipeFor(s,v)):tau.tool('factor',{N:s.N,To:s.mod,type:s.dot?'s_dot_n':'s_n'});
 const cv=$('mseGraph');
 if(s.kind!=='density')interact(cv,()=>v,redraw,s.kind!=='space');
 if(s.kind==='density'||s.kind==='factor')cv.onclick=e=>{
    if(!g.toPoint)return;
    probe=clamp(g.toPoint(e),1,s.N);$('mse-probe').value=probe;
    if(probe>end){end=probe;$('mseScrub').value=end}redraw(true)
 };
 $('msePlay').onclick=start;
 const seek=n=>{pause();end=clamp(n,minimum(),maximum());$('mseScrub').value=end;redraw(true)};
 $('mseScrub').oninput=e=>seek(+e.target.value);$('mseBack').onclick=()=>seek(end-1);$('mseForward').onclick=()=>seek(end+1);
 controls();refresh();
 if(stored)seek(stored.end);
 observer?.disconnect();observer=new ResizeObserver(()=>redraw());observer.observe(cv);
 const here=root.querySelector('.here');
 if(innerWidth>1060)here.scrollIntoView({block:'nearest'})
}
tau.mse={open,pause,get state(){return s},get data(){return g?.data}};
})();
