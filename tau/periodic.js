/* The ordering below reproduces TAU_Catalogue.csv, including the two
   supplemental N values. IDs describe parameter tuples, not equivalence classes. */
(() => {
'use strict';
const {h,geometry,view,paint,phase,angle,number,stages,form,interact,recipeFor,save,hash}=TauPlots;
const range=n=>Array.from({length:n},(_,i)=>i+1);
const ticks=n=>n>13?[1,5,8,13]:range(n);
const turns=['2','3','4','5','7','13','5/3','8/5','13/8','21/13','34/21','phi','sqrt2'];
const bounds=['3','6','10','13','5/3','8/5','13/8','21/13','34/21','55/34','phi','sqrt2'];
const names=['Flower','Wormhole','Atom'], counts=[...range(13),100,200];
const entries=[],byKey=new Map();
const tuple=s=>[s.law,s.N,s.M,s.mc,s.turn,s.stage].join(':');
function add(law,N,M,mc,turn,stage){
  const id=(law==='steps'?'TAU-':'ORB-')+String(law==='steps'?entries.length+1:entries.length+1-33189).padStart(5,'0');
  const r={id,law,N,M,mc,turn,stage,dr:.05,first:+(law==='bounded'),lines:false,primes:false,highlight:false};
  entries.push(r);byKey.set(tuple(r),r)
}
for(const N of counts)for(const M of ticks(N))for(const c of ticks(N))for(const t of turns)for(const stage of names)add('steps',N,M,c,t,stage);
const sizes=[6,10,11,13,21,34,39,55,89,144,233,500,1000];
for(const n of sizes)for(const c of [5,6,10,13,18])for(const t of bounds)for(const stage of ['Guide',...names])add('bounded',n,1,c,t,stage);
const find=id=>entries[(id.startsWith('ORB-')?33189:0)+Number(id.split('-').at(-1))-1];
let state=byKey.get('steps:13:1:13:phi:Atom'),cam,preview,observer,showPrimes=false;
const root=$('periodic');
const fmt=t=>h(phase(t).tex);
const menu=(id,label,options,val)=>'<label><span>'+label+'</span><select id="'+id+'">'+options.map(i=>'<option '+(String(i)===String(val)?'selected':'')+'>'+i+'</option>').join('')+'</select></label>';
const stamp=s=>s.id.slice(-5);
const choose=s=>byKey.get(tuple(s));
let sequence=0;
function build(){
 const base=state,orb=base.law==='bounded',cols=orb?bounds:turns,rows=orb?sizes:ticks(base.N);
 root.innerHTML='<div class="pt-main"><div class="topline"><div><div class="eyebrow">Tau &nbsp; / &nbsp; Geometry</div><h1>Periodic table of atoms</h1></div><div class="switcher"><button id="stepsTab" class="'+(!orb?'selected':'')+'">Stepped · 33,189</button><button id="orbitsTab" class="'+(orb?'selected':'')+'">Bounded · 3,120</button></div></div>'+
 '<div class="pt-options">'+(orb?'':menu('ptN','Terms '+h('N'),counts,base.N))+menu('ptMc','Colors '+h('M_c'),orb?[5,6,10,13,18]:ticks(base.N),base.mc)+menu('ptStage','Symmetry',orb?['Guide',...names]:names,base.stage)+
 '<form id="ptJump"><label>Go to ID<input type="search" id="ptId" placeholder="TAU-00001" aria-label="Catalog ID"></label><button class="ghost">Go</button></form><button id="ptAbout" class="ghost">How to read</button></div>'+
 '<div class="pt-key"><span>Rows &nbsp;'+(orb?'terms '+h('N'):'steps per radius '+h('M'))+'</span><span>Columns &nbsp;'+h('T_0')+'</span><span class="integer">Integer</span><span class="pt-ratio">Ratio</span><span class="irrational">Irrational</span></div>'+
 '<div class="pt-scroll"><div id="ptBoard" style="--cols:'+cols.length+'"></div></div>'+
 '<div class="pt-end"><span>'+number(rows.length*cols.length)+' configurations on this sheet</span><button id="ptUser">My library ↗</button><button id="ptAtlas">Historical Atlas ↗</button><button id="ptExport">Export sheet CSV ↓</button></div></div>'+
 '<aside id="ptDetail" aria-label="Selected atom"></aside>';
 $('stepsTab').onclick=()=>go('steps:13:1:13:phi:Atom');
 $('orbitsTab').onclick=()=>go('bounded:39:1:6:6:Atom');
 if(!orb)$('ptN').onchange=e=>{
   const N=+e.target.value,options=ticks(N);
   go(tuple({...base,N,M:options.includes(state.M)?state.M:1,turn:state.turn,mc:options.includes(base.mc)?base.mc:options.at(-1)}))
 };
 $('ptStage').onchange=e=>go(tuple({...state,stage:e.target.value}));
 $('ptMc').onchange=e=>go(tuple({...state,mc:+e.target.value}));
 $('ptJump').onsubmit=e=>{
   e.preventDefault();
   let code=$('ptId').value.toUpperCase().trim().match(/^(?:(TAU|ORB)-?)?(\d{1,5})$/);
   if(code){const id=(code[1]||(orb?'ORB':'TAU'))+'-'+code[2].padStart(5,'0');if(find(id)?.id===id)return open(id)}
   $('ptId').setCustomValidity('Enter TAU-00001 to TAU-33189 or ORB-00001 to ORB-03120.');$('ptId').reportValidity()
 };
 $('ptId').oninput=()=>{ $('ptId').setCustomValidity('') };
 $('ptAtlas').onclick=()=>tau.catalog();$('ptUser').onclick=()=>tau.catalog('recipes');
 $('ptAbout').onclick=()=>{
  tau.modal('Reading the table','Geometry · Catalog','<div class="pt-info"><h3>One change at a time</h3><p>Read across for a different turn. Read down to change how long the radius holds, or how many terms the bounded curve contains. The number inside each tile is its ID. Open a tile in Explorer to change the recipe or save a local copy.</p>'+
  '<h3>Which period?</h3><p>For a reduced ratio '+h('T_0=a/b')+', the first positive return of the direction is '+h('a')+'. To return to the color as well, wait '+h('\\operatorname{lcm}(a,M_c)')+' terms. With a growing radius, full positions need not return. Irrational turns are evaluated numerically.</p>'+
  '<h3>What the ID records</h3><p>TAU reproduces the zero-based catalog, with '+h('1\\le M,M_c\\le N\\le13')+' plus selected rows for 100 and 200. ORB extends it with 13 bounded lengths, five color moduli, 12 turns and four symmetry sets. Each ID represents a parameter choice. Several choices can trace the same shape. Camera, point style and prime overlays never change the ID.</p>'+
  '<h3>One point, several copies</h3><p>Flower keeps the height fixed under planar swaps and signs. Wormhole also reverses height. Atom uses all 48 signed coordinate permutations. Points on a symmetry plane may coincide.</p>'+
  '<button id="integersTab" class="ghost">Explore integer factorization ↗</button></div>');
  $('integersTab').onclick=()=>tau.tool('factor')
 };
 const board=$('ptBoard');
 board.innerHTML='<b class="pt-axis">'+h(orb?'N':'M')+'</b>'+cols.map(t=>'<b class="'+(t.includes('/')?'pt-ratio':phase(t).order?'integer':'irrational')+'">'+fmt(t)+'</b>').join('');
 const sheet=[];
 const seq=++sequence,queue=[];
 rows.forEach((val,i)=>{
    const label=document.createElement('b');label.textContent=val;label.className='pt-row';board.append(label);
    cols.forEach((turn,j)=>{
      const r=choose({...base,turn,[orb?'N':'M']:val});
      const btn=document.createElement('button');btn.className='pt-tile '+(turn.includes('/')?'pt-ratio':phase(turn).order?'integer':'irrational');btn.dataset.atom=r.id;
      btn.innerHTML='<canvas width="108" height="108" aria-hidden="true"></canvas><span>'+stamp(r)+'</span>';
      btn.title=r.id+' · '+r.stage+' · '+(orb?'N ':'M ')+val+' · '+turn;
      btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed','false');
      btn.onclick=()=>detail(r);
      btn.ondblclick=()=>load(r);
      btn.onkeydown=e=>{
        const offset={ArrowUp:-cols.length,ArrowDown:cols.length,ArrowLeft:-1,ArrowRight:1}[e.key];
        if(!offset)return;
        e.preventDefault();const target=sheet[i*cols.length+j+offset];
        if(target){const node=board.querySelector('[data-atom="'+target.id+'"]');node.focus();node.click()}
      };
      board.append(btn);sheet.push(r);queue.push([btn.firstChild,r])
    })
 });
 function fill(){
   if(seq!==sequence)return;
   const begin=performance.now();
   do{const [cv,r]=queue.shift();paint(cv,geometry(r),view(r),{mini:true})}while(queue.length&&performance.now()-begin<18);
   if(queue.length)requestAnimationFrame(fill)
 }
 fill();
 $('ptExport').onclick=()=>{
   const lines=['id,law,N,first_n,M,Mc,T0,T0_numeric,dr,height,stage,branches,point_instances,angular_period,joint_phase_colour_period'];
   for(const r of sheet){const a=angle(r);lines.push([r.id,r.law,r.N,r.first,orb?'':r.M,r.mc,r.turn,phase(r.turn).T,orb?'':r.dr,orb?'r':'log2(r)',r.stage,stages[r.stage].length,stages[r.stage].length*r.N,a.order,a.joint].join(','))}
   saveAs(new Blob([lines.join('\r\n')],{type:'text/csv'}),'Tau-'+base.law+'-sheet.csv')
 };
 detail(base);
}
function redraw(){if(preview&&!root.hidden)paint($('ptPreview'),preview,cam,{primes:showPrimes,highlight:showPrimes})}
function load(r){tau.load(recipeFor({...r,primes:showPrimes,highlight:showPrimes},cam))}
function detail(r){
 state=r;cam=view(r);preview=geometry(r);hash('periodic-'+r.id);
 const selected=root.querySelector('[data-atom="'+r.id+'"]');
 root.querySelector('[aria-pressed="true"][data-atom]')?.setAttribute('aria-pressed','false');
 selected.setAttribute('aria-pressed','true');
 const box=root.querySelector('.pt-scroll');
 const x=selected.offsetLeft,y=selected.offsetTop;
 if(x<box.scrollLeft+41||x+selected.offsetWidth>box.scrollLeft+box.clientWidth)box.scrollLeft=x-box.clientWidth/2;
 if(y<box.scrollTop+40||y+selected.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=y-box.clientHeight/2;
 const {order,joint}=angle(r),bounded=r.law==='bounded';
 $('ptDetail').innerHTML='<div class="pt-heading"><div><div class="eyebrow">'+r.id+'</div><h2>'+r.stage+' &nbsp;'+h('T_0='+phase(r.turn).tex)+'</h2></div><button id="ptReset" title="Reset camera">Reset view</button></div>'+
 '<canvas id="ptPreview" aria-label="Rotate the selected configuration with arrow keys or drag. Zoom with plus and minus."></canvas>'+
 '<div class="pt-actions"><button class="solid" id="ptOpen">Open in Explorer ↗</button><button class="ghost" id="ptDownload" title="Export Explorer recipe">JSON ↓</button><label><input type="checkbox" id="ptPrimes" '+(showPrimes?'checked':'')+'> Primes</label></div>'+
 '<div class="pt-props">'+[['Terms',h('n='+r.first+'\\ldots '+(r.first+r.N-1))],['Instances',number(preview.curves.length*r.N)],['Angular order',order||'No return'],['Angle + color',joint||'No return']].map(([k,v])=>'<div><span>'+k+'</span><strong>'+v+'</strong></div>').join('')+'</div>'+
 '<div class="pt-math">'+TauMath.lines(...form(r),'Z_n=r_n e^{2\\pi i n/T_0},\\quad C_n=n\\bmod '+r.mc,...(bounded?[]:['M='+r.M+',\\quad \\Delta r_0=0.05']))+'</div>'+
 '<button id="ptRead" class="doclink">'+(bounded?'Bounded prime orbits':'The original question')+' ↗</button>';
 $('ptRead').onclick=()=>tau.tool('mse',bounded?'P05':'Q01');
 $('ptOpen').onclick=()=>load(r);
 $('ptDownload').onclick=()=>save(recipeFor({...r,primes:showPrimes,highlight:showPrimes},cam),r.id);
 $('ptPrimes').onchange=e=>{showPrimes=e.target.checked;redraw()};
 $('ptReset').onclick=()=>{cam=view(r);redraw()};
 observer?.disconnect();observer=new ResizeObserver(redraw);observer.observe($('ptPreview'));
 interact($('ptPreview'),()=>cam,redraw);redraw()
}
function go(key){state=byKey.get(key);build()}
function open(id){
 if(id&&find(id)?.id===id){state=find(id);build()}
 else if(!preview)build();else{redraw();hash('periodic-'+state.id)}
}
tau.periodic={open,entries,get selected(){return state}};
})();
