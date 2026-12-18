const paths={
 orbit:'M21 12a9 9 0 1 1-9-9m8 2L5 20M21 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 external:'M6 18 18 6M7 6h11v11',sliders:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zm6 10h4v4h-4z',
 book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
 undo:'M3 5v6h6m-6 0a9 9 0 1 1 3 8',edit:'m15 5 4 4m-16 12 5-1L21 7l-4-4L4 16z',
 bookmark:'M6 3h12v18l-6-5-6 5z',arrow:'M12 16V3M7 8l5-5 5 5M4 14v6h16v-6',
 cube:'M12 2 2.5 7v10l9.5 5 9.5-5V7zM3 7l9 5 9-5M12 12v10',
 spin:'M2 12a10 5 0 1 0 3-3.6M2 5v7h7M12 3v18',camera:'M3 6h4l2-3h6l2 3h4v14H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 expand:'M9 3H3v6m12-6h6v6M9 21H3v-6m12 6h6v-6',dot:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',diamond:'M12 4l8 8-8 8-8-8z',line:'M2 19 8 9l6 6 8-12',
 hash:'M10 3 6 21M18 3l-4 18M3 9h18M2 15h18',restart:'M5 5v14M19 5 9 12l10 7z',
 prev:'M15 5 8 12l7 7',next:'M9 5l7 7-7 7',play:'M7 4v16l13-8z',pause:'M7 5h3v14H7zm7 0h3v14h-3z',
 loop:'M3 12V9q0-3 3-3h14l-4-4m0 8 4-4M21 12v3q0 3-3 3H4l4 4m0-8-4 4',
 folder:'M3 5h7l2 3h9v12H3z',close:'M5 5l14 14M5 19 19 5',download:'M12 3v12m-6-6 6 6 6-6M3 16v5h18v-5',
 music:'M9 17V5l11-2v12M9 17a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0m11-2a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const bind=(id,action)=>$(id).addEventListener('click',action);
const shapeSets={one:['A'],signs:['A','B','C','D','I','J','K','L'],legacy:FLOWER_CURVES,worm:WORMHOLE_CURVES,all:ATOM_CURVES};
const periodText=t=>Math.abs(t-PHI)<1e-12?'φ':Math.abs(t-Math.PI)<1e-12?'π':String(+Number(t).toPrecision(6));
const orbit=(period,N=39,curves=ATOM_CURVES,lines=false)=>({
  ...INITIAL_PARAMS,tau_model:'bounded',tau_index:'n',start_index:1,num_points:N,T_o_period:period,M_c_color:6,M_r_update:1,
  active_curves:curves,highlight_primes:true,prime_lines:lines,animation_fps:12,
  scatter_size:curves.length===1?7:N>300?1.5:4.2,prime_size_factor:1.55,line_width:curves.length===1?1.5:.7,prime_line_width:curves.length===1?2:.7
});
const atlasParams=(T,N,M,C,stage)=>({
  ...orbit(T,N,stage==='Atom'?ATOM_CURVES:shapeSets.signs),tau_model:'atlas',delta_r_initial:.05,M_r_update:M,M_c_color:C,
  line_between_dots:false,scatter_size:N<20?6:N>100?2.5:3.2
});
function recipe(p){
  const T=p.T_o_period;
  if(!['bounded','atlas'].includes(p.tau_model))return p;
  const bounded=p.tau_model==='bounded';
  p.formula_set="User's Formulas";p.use_custom_function=true;p.custom_zn_function='';
  p.custom_r_function=bounded?'2+(n-1)/(n+1)':p.delta_r_initial+' * Math.ceil(n / '+p.M_r_update+')';
  p.custom_theta_function='2 * np.pi * n / '+T;
  p.custom_wn_function=bounded?p.custom_r_function:'';
  return p;
}
const examples=[
 {id:'phi-39',name:'Golden orbit',desc:'φ · N 39',parameters:orbit(PHI)},
 {id:'orbit-6',name:'Hexagon atom',desc:'6 · N 1,000',parameters:orbit(6,1000,ATOM_CURVES,true)},
 {id:'top-6',name:'Prime path',desc:'6 · Guide A',parameters:orbit(6,39,['A'],true),camera:tau.top},
 {id:'flower',name:'Eight signs',desc:'13/8 · Flower',parameters:atlasParams(13/8,100,1,13,'Flower')},
 {id:'steps',name:'Tau steps',desc:'φ · M 13',parameters:atlasParams(PHI,200,13,13,'Atom')},
 {id:'orbit-phi',name:'Golden atom',desc:'φ · N 1,000',parameters:orbit(PHI,1000)},
 {id:'top-phi',name:'Prime path · φ',desc:'φ · Guide A',parameters:orbit(PHI,39,['A'],true),camera:tau.top},
 {id:'inspiration',name:'Inspirational',desc:'D = 4',parameters:{...INITIAL_PARAMS,formula_set:'Inspirational Formulas',num_points:260,active_curves:ATOM_CURVES,scatter_size:2}},
 {id:'compass',name:'Compass',desc:'Raw atlas',parameters:{...INITIAL_PARAMS,formula_set:'Compass Numbers',num_points:960,active_curves:['A'],compass_filter:'unfiltered',line_width:1}},
 {id:'factor-10',name:'Multiplicities',desc:'sₙ · T₀ 10',parameters:{...INITIAL_PARAMS,formula_set:'Factorization in 2D',start_index:1,num_points:500,factorization_To:10,factorization_w_zero:true,active_curves:['A'],scatter_size:5,line_between_dots:false},camera:tau.top}
];
function thumbnail(cv,p,flat=false){
  const w=cv.width,h=cv.height,ctx=cv.getContext('2d');
  ctx.clearRect(0,0,w,h);
  const curves=transforms.filter(t=>p.active_curves.includes(t.name));
  const max=p.num_points, skip=1;
  let pts=[],ext=0;
  for(let n=p.start_index;n<p.start_index+max;n+=skip){
    const r=p.tau_model==='bounded'?2+(n-1)/(n+1):p.delta_r_initial*Math.ceil(n/p.M_r_update);
    const a=2*Math.PI*n/p.T_o_period,z=p.tau_model==='bounded'?r:Math.log2(r);
    for(const tr of curves){
      let [x,y,k]=tr.func(r*Math.cos(a),r*Math.sin(a),z,n,n-p.start_index);
      let u=flat?x:.81*x-.586*y,v=flat?y:.24*x+.335*y+.911*k;
      pts.push([u,v,n]);ext=Math.max(ext,Math.hypot(u,v));
    }
  }
  const s=.455*Math.min(w,h)/(ext||1);
  ctx.globalAlpha=max>80?.73:.89;
  for(const [x,y,n] of pts){ctx.fillStyle='hsl('+360*(n%p.M_c_color)/p.M_c_color+',92%,67%)';ctx.beginPath();ctx.arc(w/2+x*s,h/2-y*s,clamp(Math.min(w,h)/Math.sqrt(pts.length)*.55,2,4),0,Math.PI*2);ctx.fill()}
}
const toolNames={factor:'Factorization in 2D',life:'Game of Life 2D',life3d:'Game of Life 3D',midi:'MIDI Playground',docs:'Math Docs'};
Object.assign(tau,{
 notify(message){
   $('toast').textContent=message;$('toast').hidden=false;clearTimeout(this.noteTimer);
   this.noteTimer=setTimeout(()=>$('toast').hidden=true,4200)
 },
 modal(title,subtitle,content,cls=''){
   this.parkFiles();
   $('dialog').className=cls;$('kicker').textContent=subtitle;$('dialogTitle').textContent=title;
   $('inside').innerHTML=content;$('inside').scrollTop=0;
   if(!$('dialog').open)$('dialog').showModal()
 },
 parkFiles(){if($('fileActions').parentElement!==$('files'))$('files').append($('fileActions'))},
 close(){if($('dialog').open)$('dialog').close();this.parkFiles()},
 files(){
   this.modal('Files & tools','Experiment','');
   $('inside').append($('fileActions'));
 },
 page(id){
   document.querySelectorAll('#fields > section').forEach(el=>el.hidden=el.id!==id);
   document.querySelectorAll('[data-page]').forEach(el=>el.classList.toggle('selected',el.dataset.page===id));
   $('fields').scrollTop=0;
 },
 pause(){
   cancelAnimationFrame(animationFrameId);animationFrameId=null;
   currentParams.animate_points=animatePointsCheck.checked=false;
   this.playUI();
 },
 play(force=false){
   if(!force&&currentParams.animate_points)return this.pause();
   if(this.frameSize>=fullCoordDataCache.n_array.length)currentAnimationFramePointIndex=0;
   else currentAnimationFramePointIndex=this.frameSize;
   currentParams.animate_points=animatePointsCheck.checked=true;
   lastFrameTime=0;this.playUI();animateNextFrame(performance.now());
 },
 playUI(){
   const on=currentParams.animate_points;
   $('play').innerHTML=icon(on?'pause':'play');
   $('play').title=on?'Pause':'Play sequence';$('play').setAttribute('aria-label',$('play').title);
   animationFpsControls.style.display=on?'flex':'none';
   if(!Array.from($('speed').options).some(o=>+o.value===currentParams.animation_fps))$('speed').add(new Option(currentParams.animation_fps+' fps',currentParams.animation_fps));
   $('speed').value=currentParams.animation_fps;
 },
 seek(n){this.pause();this.frame(n)},
 sync(){
   const p=currentParams;
   if(!Number.isInteger(p.num_points)||p.num_points<1)p.num_points=numPointsInput.value=1;
   if(!Number.isFinite(p.T_o_period)||!p.T_o_period){p.T_o_period=PHI;toPeriodInput.value=PHI}
   if(!Number.isFinite(p.M_r_update)||p.M_r_update<1)p.M_r_update=mrUpdateInput.value=1;
   if(p.tau_model==='atlas'&&p.start_index<1){p.start_index=1;$('start-index-input').value='1'}
   recipe(p);
   if(p.tau_model){
     customZnFunction.value='';customRFunction.value=p.custom_r_function;customThetaFunction.value=p.custom_theta_function;$('custom-wn-function').value=p.custom_wn_function;
     useCustomFunctionCheck.checked=true;
   }
   p.zn_curves=getActiveZnCurves().map(t=>t.name);
 },
 updateUI(){
   const p=currentParams,type=p.tau_model||p.formula_set, bounded=type==='bounded',atlas=type==='atlas';
   $('family').value=type;$('step-field').hidden=bounded;
   $('custom-field').hidden=bounded||atlas;$('unlock').hidden=!(bounded||atlas);
   $('start-index-input').min=atlas?1:0;
   $('indexing').value=p.tau_index==='n'?'n':'legacy';$('numbering').hidden=isFactorizationFormulaSet();
   $('plotFamily').textContent=$('family').selectedOptions[0]?.textContent||p.formula_set;
   toPeriodInput.title=String(p.T_o_period);
   if([PHI,Math.PI,Math.SQRT2].includes(p.T_o_period))toPeriodInput.value=p.T_o_period===PHI?'φ':p.T_o_period===Math.PI?'π':'√2';
   const term=periodText(isFactorizationFormulaSet()?p.factorization_To:p.T_o_period);
   $('plotName').textContent=TauMath.compact(this.viewName||'Custom sequence');
   $('plotStats').textContent='N '+p.num_points.toLocaleString('en-US')+'   ·   '+p.active_curves.length+' curve'+(p.active_curves.length===1?'':'s')+(p.zn_curves.length?' + '+p.zn_curves.length+' Zₙ':'')+((isFactorizationFormulaSet()||p.formula_set==="User's Formulas")?'   ·   T₀ '+term:'');
   $('curveCount').textContent=p.active_curves.length+' of 48 transforms';
   $('shape').value=Object.keys(shapeSets).find(k=>shapeSets[k].length===p.active_curves.length&&shapeSets[k].every(name=>p.active_curves.includes(name)))||'custom';
   if($('shape').value==='custom')$('shape').lastElementChild.textContent='Custom · '+p.active_curves.length+' selected';
   const eq=$('math');
   TauMath.mount(eq,p);
   for(const [id,on] of [['links',p.prime_lines],['primes',p.highlight_primes],['dots',p.line_between_dots]]){
     $(id).classList.toggle('selected',on);$(id).setAttribute('aria-pressed',on)
   }
   document.querySelectorAll('input[type=range]').forEach(el=>el.style.setProperty('--fill',100*(el.value-el.min)/(el.max-el.min)+'%'));
   this.playUI();
 },
 load(data,name){
   const p=data?.parameters;
   if(!p||!Array.isArray(p.active_curves)||!Number.isInteger(p.num_points)||p.num_points<1||
     !Array.from(formulaSetRadios).some(r=>r.value===p.formula_set))throw Error('Choose an Explorer v6 view with a formula and active curves.');
   const b=data.data?.base;
   if(b&&!['n_array','u_base','v_base','w_base'].every(k=>Array.isArray(b[k])&&b[k].length===p.num_points))throw Error('Incomplete coordinate arrays.');
   if(!this.cam)this.camera(this.normal);
   this.pause();
   this.close();if($('workspace').hidden)this.tool('explore');
   this.sourceView=data;this.viewName=name||data.name||data.preset||'Imported view';
   this.importedBase=b||null;
   currentParams={...INITIAL_PARAMS,...structuredClone(p)};
   if(!['bounded','atlas'].includes(currentParams.tau_model))delete currentParams.tau_model;
   recipe(currentParams);
   updateControlsFromCurrentParams();
   presetDropdown.value=PRESETS[data.preset]?data.preset:'Custom';
   this.camera(data.camera?.eye&&data.camera?.up?{center:{x:0,y:0,z:0},...data.camera}:this.normal,false);
   updatePlot();
   this.page('model');
   document.querySelectorAll('#examples button').forEach(b=>b.classList.toggle('chosen',b.dataset.key===data.id));
   if(innerWidth<760)document.body.classList.remove('open-panel')
 },
 importView(view,filename){
   const p=view?.parameters;
   if((p?.use_custom_function||p?.factorization_custom_wn)&&!confirm('This view uses executable custom formulas. Load only files from a source you trust.'))return;
   this.load(view,filename.replace(/\.json$/i,''));
   this.notify('View loaded. Save to library to keep a local recipe.');
 },
 example(id){const data=examples.find(d=>d.id===id);if(data)this.load(data)},
 tool(key,payload=null){
   if(key!=='explore'&&this.spin)$('rotate').click();
   const native=['periodic','mse','walk','nested'];
   if(key!=='explore' && !native.includes(key)&&!Object.hasOwn(toolNames,key))return;
   if(key!=='mse')this.mse?.pause();
   if(key!=='walk')this.walk?.pause();
   if(key!=='nested')this.nested?.pause();
   for(const page of native)$(page).hidden=key!==page;
   if(!native.includes(key)&&/^(#periodic|#mse|#walk|#nested)/.test(location.hash))TauPlots.hash(key);
   this.close();
   const host=$('tools');
   const show=key==='explore';
   if(!show)this.pause();
   $('workspace').hidden=!show;host.hidden=show||native.includes(key);
   document.querySelectorAll('[data-tool]').forEach(el=>{
      el.classList.toggle('selected',el.dataset.tool===key);
      if(el.dataset.tool===key)el.scrollIntoView({block:'nearest',inline:'nearest'})
   });
   for(const child of host.children){
     if(!child.hidden&&child.id!=='tool-'+key)child.contentWindow.postMessage({tau:'sleep'},'*');
     child.hidden=child.id!=='tool-'+key;
   }
   if(native.includes(key)){this[key].open(payload);return}
   if(show){requestAnimationFrame(()=>{if(!this.gl)this.paint();else if($('plotDiv').layout)Plotly.Plots.resize($('plotDiv'))});return}
   let frame=$('tool-'+key);
   // Use the plotted samples, including the current animation frame and selected
   // transforms. Navigating back to an unchanged curve must not restart Life.
   if(key==='life3d'&&!payload)payload=this.lifeFrame(key,true);
   const send=()=>frame.contentWindow.postMessage({tau:'open',payload},'*');
   const onReady=()=>{frame.onload=null;send()};
   if(!frame){
     frame=document.createElement('iframe');frame.id='tool-'+key;frame.title=toolNames[key];
     frame.allow='fullscreen; autoplay; midi';frame.src='tau/'+key+'.html';
     frame.onload=onReady;host.append(frame);
   }else if(!frame.onload)send();
   else if(payload)frame.onload=onReady;
 },
 lifeFrame(which,automatic=false){
   const curves=this.traces.filter(t=>t.marker&&t.x.length);
   if(!curves.length)return this.notify('Select a curve in Explorer or use a Life pattern.');
   const label=$('plotName').textContent||'Explorer frame';
   const source=curves.map(t=>[t.x,t.y,t.z,t.marker.color]);
   const last=this.lastLife3D;
   // Redrawing a plot can recreate these arrays even when only the style changed.
   const equal=(a,b)=>a===b||(a.length===b.length&&a.every((v,i)=>Object.is(v,b[i])));
   if(automatic&&last?.label===label&&source.length===last.source.length&&
      source.every((row,i)=>row.every((a,j)=>equal(a,last.source[i][j]))))return null;
   const points=[];
   for(const t of curves)for(let i=0;i<t.x.length;i++){
      if(![t.x[i],t.y[i],t.z[i]].every(Number.isFinite))continue;
      points.push({x:t.x[i],y:t.y[i],z:t.z[i],hue:parseFloat(t.marker.color[i].slice(4))||0});
   }
   if(!points.length)return this.notify('No finite points in this frame.');
   if(which==='life3d')this.lastLife3D={label,source};
   return {points,label,curves:curves.length,terms:this.frameSize,automatic};
 },
 sendLife(which){
   const frame=this.lifeFrame(which);
   if(frame)this.tool(which,frame)
 },
 sendMidi(){
   const {u_base:u,v_base:v,w_base:w,n_array:n}=fullCoordDataCache;
   const vals=a=>[0,...a.map(x=>Number.isFinite(x)?x:0)],r=u.map((x,i)=>Math.hypot(x,v[i]));
   this.tool('midi',{source:'curve_playground',label:this.viewName,N:n.length,To:isFactorizationFormulaSet()?currentParams.factorization_To:currentParams.T_o_period,
     indices:[0,...n.map(getNumberValueFromPlotIndex)],isPrime:[false,...n.map(isPrimeAtPlotIndex)],
     sources:{primary:vals(w),sn_re:vals(u),sn_im:vals(v),sn_mag:vals(r),sdot_re:vals(u),sdot_im:vals(v),sdot_mag:vals(r)}})
 },
 start(){
   document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
   document.querySelectorAll('[data-tool]').forEach(el=>el.onclick=()=>this.tool(el.dataset.tool));
   document.querySelectorAll('[data-page]').forEach(el=>el.onclick=()=>this.page(el.dataset.page));
   window.addEventListener('message',e=>{
     const source=Array.from($('tools').children).find(frame=>frame.contentWindow===e.source&&!frame.hidden);
     if(!source||!e.data?.tau)return;
     const {tau:key,payload}=e.data;
     if(key==='example')this.example(payload);
     if(key==='mse'&&source.id==='tool-docs')this.tool('mse',payload);
     if(key==='explore')this.tool('explore');
     if(key==='midi'&&source.id==='tool-factor')this.tool('midi',payload);
     if(key==='factor')this.tool('factor');
     if(key==='tool'&&source.id==='tool-docs'&&typeof payload==='string')this.tool(payload);
     if(key==='numberDocs')this.tool('docs','periodic-table-for-numbers');
     if(key==='importSeed'&&['tool-life','tool-life3d'].includes(source.id))this.sendLife(source.id.slice(5));
     if(key==='midiCurve'&&source.id==='tool-midi')this.sendMidi();
     if(key==='factorRecipe'&&source.id==='tool-factor'){
       if(payload.N>10000)this.notify('Opening the first 10,000 terms in Explorer. Factorization retains the full sequence.');
       this.load({parameters:{...examples.at(-1).parameters,num_points:Math.min(payload.N,10000),factorization_To:payload.To,T_o_period:payload.To,factorization_type:payload.type},camera:this.top},'Factorization · T₀ '+periodText(payload.To))
     }
   });
   this.interaction();
   bind('collapse',()=>{if(innerWidth<760)document.body.classList.remove('open-panel');else document.body.classList.add('folded')});
   bind('panel',()=>{document.body.classList.remove('folded');document.body.classList.toggle('open-panel',innerWidth<760)});
   bind('focus',()=>document.body.classList.toggle('focus'));
   bind('revert',()=>this.load(this.sourceView,this.viewName));
   bind('close',()=>this.close());$('dialog').addEventListener('close',()=>this.parkFiles());
   $('dialog').addEventListener('click',e=>{if(e.target===$('dialog')&&e.clientX<$('dialog').getBoundingClientRect().left)this.close()});
   bind('project',()=>this.files());bind('filePng',()=>this.saveImage());
   bind('json',()=>saveAs(new Blob([JSON.stringify(buildSavePayload(this.getCamera()))],{type:'application/json'}),'tau_view_N'+currentParams.num_points+'_'+Date.now()+'.json'));
   const compare=document.createElement('button'); compare.id='toFactor';compare.textContent='Inspect this period in Factorization 2D';$('factorTools').before(compare);
   compare.onclick=()=>{const p=currentParams;if(isFactorizationFormulaSet()&&p.factorization_type==='s_ddot_n')this.notify('The 2D lab compares sₙ and ṡₙ. The prime-power sequence stays in Explorer.');
   this.tool('factor',{N:p.num_points,To:isFactorizationFormulaSet()?p.factorization_To:p.T_o_period,type:isFactorizationFormulaSet()?p.factorization_type:'s_n'})};
   bind('factorTools',()=>{this.close();$('factorization-tools-button').click()});
   bind('theory',()=>this.sourceNotes());bind('table',()=>this.catalog());bind('saveLocal',()=>this.saveDialog());
   bind('allViews',()=>this.catalog('views'));bind('guide',()=>selectCurveSet(['A']));bind('showGuide',()=>selectCurveSet(['A']));
   bind('signs',()=>selectCurveSet(shapeSets.signs));bind('choose',()=>this.page('symmetry'));
   $('shape').onchange=e=>selectCurveSet(shapeSets[e.target.value]);
   $('indexing').onchange=e=>{currentParams.tau_index=e.target.value;updatePlot()};
   $('family').onchange=e=>{
     const family=e.target.value;
     if(family==='bounded')return this.example('phi-39');
     if(family==='atlas')return this.example('steps');
     if(family==="User's Formulas")return this.load({parameters:{...INITIAL_PARAMS,tau_index:'n'}},'Stepped spiral');
     this.load(examples.find(ex=>ex.parameters.formula_set===family))
   };
   bind('unlock',()=>{delete currentParams.tau_model;customFunctionInputs.style.display='block';updatePlot();customRFunction.focus()});
   for(const [id,check] of [['dots',lineBetweenDotsCheck],['links',primeLinesCheck],['primes',highlightPrimesCheck]])bind(id,()=>check.click());
   bind('showNumbers',()=>{$('primewrap').hidden=!$('primewrap').hidden});
   bind('play',()=>this.play());bind('prev',()=>this.seek(this.frameSize-1));bind('next',()=>this.seek(this.frameSize+1));bind('restart',()=>this.seek(1));
   bind('loop',()=>{$('loop').classList.toggle('selected',this.loop=!this.loop)});
   $('scrub').oninput=e=>this.seek(+e.target.value);
   $('speed').onchange=e=>{currentParams.animation_fps=+e.target.value;animationFpsInput.value=animationFpsSlider.value=e.target.value};
   $('fields').addEventListener('input',e=>{
      if(e.target.closest('#model')||e.target.id==='reverse-order-check')this.importedBase=null;
   },true);
   document.addEventListener('keydown',e=>{
     if($('dialog').open||$('workspace').hidden||document.querySelector('.modal.show'))return;
     if(e.key==='Escape'){document.body.classList.remove('focus','open-panel');return}
     if(e.target.matches('input,select,textarea,button')||e.ctrlKey||e.metaKey||e.altKey)return;
     if(e.key===' '){e.preventDefault();this.play()}
     if(e.key==='[')this.seek(this.frameSize-1);if(e.key===']')this.seek(this.frameSize+1)
   });
   for(const ex of examples.slice(0,5)){
     const el=document.createElement('button');el.dataset.key=ex.id;
     el.innerHTML='<canvas width="120" height="120"></canvas><span>'+ex.name+'<small>'+ex.desc+'</small></span>';
     $('examples').append(el);thumbnail(el.firstChild,ex.parameters,!!ex.camera);el.onclick=()=>this.example(ex.id)
   }
   $('canvasFinish').onchange=()=>this.paint();
   this.example('phi-39');
   const fromHash=()=>{const key=location.hash.slice(1);const route=key.match(/^(periodic|mse|walk|nested)(?:-(.*))?$/);
     if(route)this.tool(route[1],route[2]);else if(key==='table')this.catalog();else if(key==='explore'||toolNames[key])this.tool(key);else this.example(key)};
   if(location.hash)fromHash();window.addEventListener('hashchange',fromHash)
 }
});

