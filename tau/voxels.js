/* Project a voxel's three visible faces in the current orthographic camera.
   Geometry is shared across cells and lighting is computed once per view. */
const voxelStyle={mode:'solid',gap:.09,box:true,sphere:true};
// The orthographic silhouette is a circle at every angle. Project a few
// meridians and parallels with the voxel camera to communicate depth.
function sphereGuide(W,H){
 const c=(N-1)/2,center=project(c,c,c,W,H),radius=center.size*N/2;
 const rim=new Path2D(),line=window.devicePixelRatio||1;
 rim.arc(center.px,center.py,radius,0,2*Math.PI);
 if(!voxelStyle.sphere)return {rim};
 const back=new Path2D(),front=new Path2D();
 const tint=ctx.createRadialGradient(center.px,center.py,0,center.px,center.py,radius);
 tint.addColorStop(0,'#02070a');tint.addColorStop(.88,'#061118');tint.addColorStop(1,'#102935');
 function ring(angle,latitude){
   const a=Math.cos(angle),b=Math.sin(angle);
   let previous,current;
   for(let j=0;j<=128;j++){
     const t=j*Math.PI/64,u=N/2*Math.cos(t),v=N/2*Math.sin(t);
     const p=latitude?project(c+a*u,c+a*v,c+b*N/2,W,H):project(c+a*u,c+b*u,c+v,W,H);
     if(previous){
       const path=previous.depth+p.depth>=0?front:back;
       if(current!==path)path.moveTo(previous.px,previous.py);
       path.lineTo(p.px,p.py);current=path
     }
     previous=p
   }
 }
 for(let i=-2;i<=2;i++)ring(i*Math.PI/6,true);
 for(let i=0;i<6;i++)ring(i*Math.PI/6,false);
 return {rim,line,front,back,tint}
}
function cubePainter(W,H,total){
 const {mode,gap}=voxelStyle,origin=project(0,0,0,W,H);
 if(mode==='legacy')return drawCube;
 const axis=[[1,0,0],[0,1,0],[0,0,1]].map(x=>{
   const q=project(...x,W,H);return [q.px-origin.px,q.py-origin.py,(q.depth-origin.depth)]
 });
 const half=.5*(1-gap),faces=[];
 for(let k=0;k<3;k++){
    const a=axis[k],b=axis[(k+1)%3],d=axis[(k+2)%3],sign=Math.sign(a[2]);
    if(Math.abs(a[2])<1e-6)continue;
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[
      half*(sign*a[0]+u*b[0]+v*d[0]),half*(sign*a[1]+u*b[1]+v*d[1])]);
    const nx=sign*a[0]/origin.size,ny=sign*a[1]/origin.size,nz=sign*a[2];
    const light=Math.max(0,-nx*.4-ny*.67+nz*.64);
    faces.push({corners,l:Math.round(27+light*42)})
 }
 const palette=new Map();
 return (p,h)=>{
   const hue=Math.round(h),depth=p.depth/N;
   const shade=clampLife(Math.round(12*depth),-8,8);
   const tone=l=>{
     const key=hue*100+l;
     if(!palette.has(key))palette.set(key,'hsl('+hue+' 88% '+l+'%)');
     return palette.get(key)
   };
   if(mode==='points'||total>42000||p.size<2.4){
      const r=Math.max(1,(mode==='points'?.64:.99)*p.size);
      ctx.fillStyle=tone(57+shade);
      if(total>42000||r<3)ctx.fillRect(p.px-r/2,p.py-r/2,r,r);
      else{ctx.beginPath();ctx.arc(p.px,p.py,r*.5,0,2*Math.PI);ctx.fill()}
      return
   }
   for(const face of faces){
     ctx.beginPath();
     for(const [x,y] of face.corners)ctx.lineTo(p.px+x,p.py+y);
     ctx.closePath();
     ctx.fillStyle=tone(face.l+shade);ctx.fill();
     if(p.size>=6){ctx.strokeStyle='rgba(255,255,255,.13)';ctx.lineWidth=.52;ctx.stroke()}
   }
 }
}
function clampLife(x,min,max){return Math.max(min,Math.min(max,x))}
// Bays describes survival first. Store every entry in the engine's birth-first
// notation. In the 2006 list the survival counts are discrete, not intervals.
const lifeRuleGroups=[
 ['Bays · classic',[
   ['Bays 5766','B6/S5,6,7'],['Bays 4555','B5/S4,5'],
   ['Bays 5655','B5/S5,6'],['Bays 6855','B5/S6,7,8']
 ]],
 ['Tau · experiments',[
   ['Explosive','B3/S4,5,6,7'],['Crystal','B4,5/S5'],['3D Seeds','B2/S'],
   ['Dual birth','B6,7/S5,6'],['Four neighbors','B4/S4']
 ]],
 ['Bays · 2006',[
   'B5/S2,3','B5/S2,5','B5/S2,7','B5/S3,5','B5/S3,6','B5/S3,7',
   'B5/S3,8','B5/S4','B5/S4,7','B6/S5,7','B5/S5,8','B5/S8'
 ].map(rule=>['Bays 2006',rule])]
];
function mountLifeRules(controls,ruleBox){
 const menu=lab.make('select'),buttons=lab.make('div','life-rules');
 menu.id='rulePresets';menu.setAttribute('aria-label','Rule preset');
 const choose=rule=>{
   if(!rule){ruleInput.focus();ruleInput.select();return}
   ruleInput.value=rule;
   ruleInput.dispatchEvent(new Event('change'))
 };
 for(const [index,[group,options]] of lifeRuleGroups.entries()){
   const g=lab.make('optgroup');g.label=group;menu.append(g);
   for(const [name,rule] of options){
     const label=name+' · '+rule;
     g.append(new Option(label,rule));
     const explosive=name==='Explosive';
     if(index!==0&&!explosive)continue;
     const b=lab.button(explosive?name:name.slice(5),()=>choose(rule));
     b.title=label;b.dataset.rule=rule;b.setAttribute('aria-label',label);
     if(explosive){
       b.id='explosiveRule';b.append(lab.make('span','',rule));
     }
     buttons.append(b)
   }
 }
 menu.append(new Option('Custom rule…',''));
 const panel=lab.group('Bays presets',[buttons,menu,ruleInput.parentElement,ruleBox],'life-rule-panel');
 panel.firstChild.append(lab.make('span','',menu.options.length-1+' rules'));
 controls.before(panel);
 const sync=()=>{
   const rule=ruleInput.value;
   const match=[...menu.options].find(o=>o.value===rule);
   menu.value=match?.value||'';
   for(const b of buttons.children)b.setAttribute('aria-pressed',b.dataset.rule===rule);
   lab.el('liveRule').textContent=match?.text||rule;
 };
 menu.onchange=()=>choose(menu.value);
 ruleInput.addEventListener('change',sync);
 ruleInput.addEventListener('blur',sync);
 sync()
}
function mountVoxels(api){
 const $=lab.el;
 const {states,apply,capture,restore,controls,seed,ruleBox,getSeed}=api;
 const seeds=['Torus','Shell','Twin rings','Octahedron','Three hoops','Cube frame','Double helix','Cross planes'];
 const standalone=parent===window;
 let picked=-1,previous=null,spin=0,active='',source='',resetLabel;
 const key='tau.life3d.presets.v1';
 function shape(name,n,width=1,radius=100){
   const points=[],c=(n-1)/2,k=(n/32)*(radius/100);
   // A thin seed must still reach the nearest voxel.
   const thickness=t=>Math.max(t*width,.501/k);
   for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
     const a=(x-c)/k,b=(y-c)/k,d=(z-c)/k,r=Math.hypot(a,b),A=Math.abs(a),B=Math.abs(b),D=Math.abs(d);
     let good;
     switch(name){
       case 'Torus':good=Math.abs(Math.hypot(r-9,d)-3.8)<.55*width;break;
       case 'Shell':good=Math.abs(Math.hypot(r,d)-11)<.42*width;break;
       case 'Twin rings':good=Math.hypot(r-9,D-5)<1.39*width;break;
       case 'Octahedron':good=Math.abs(A+B+D-14)<thickness(.7);break;
       case 'Three hoops':good=Math.min(Math.hypot(r-11,d),Math.hypot(Math.hypot(b,d)-11,a),Math.hypot(Math.hypot(a,d)-11,b))<1.62*width;break;
       case 'Cube frame':good=Math.max(A,B,D)<=10+thickness(1)&&[A,B,D].filter(v=>Math.abs(v-10)<thickness(1)).length>=2;break;
       case 'Double helix':{
         const ang=d*Math.PI/7,t=8*Math.cos(ang),u=8*Math.sin(ang);
         good=D<13&&Math.min(Math.hypot(a-t,b-u),Math.hypot(a+t,b+u))<1.7*width;break
       }
       case 'Cross planes':good=Math.hypot(r,d)<11&&Math.min(A,B,D)<thickness(.61);break;
     }
     if(good&&(boundary!=='sphere'||insideSphere(x,y,z,n)))points.push({x,y,z,hue:(Math.atan2(b,a)*180/Math.PI+180)%360})
   }
   return {grid:[n,n,n],points,rule:ruleInput.value,boundary,wrap,colorMode}
 }
 function preview(cv,shape){
   const c=cv.getContext('2d'),n=shape.grid[0],m=cv.width/n*.83;
   c.fillStyle='#030405';c.fillRect(0,0,cv.width,cv.height);
   for(const {x,y,z,hue} of shape.points){
      const a=x-n/2,b=y-n/2,d=z-n/2;
      c.fillStyle='hsl('+hue+' 93% 64%)';c.fillRect(cv.width/2+m*(.8*a-.6*b),cv.height/2-m*(.32*a+.42*b+.85*d),2.5,2.5)
   }
 }
 const follow=lab.make('div','follow-curve');
 follow.innerHTML='<label title="Load the new curve when you return to Life 3D"><input type="checkbox" id="followExplorer" checked>Follow Explorer</label>';
 seed.before(follow);follow.append(seed);
 seed.id='useExplorerSeed';seed.className='';
 seed.textContent=standalone?'Open in Tau ↗':'Reload curve';
 if(standalone){
    follow.firstChild.hidden=true;
    seed.onclick=()=>location.href='../CurveExplorer.html#life3d'
 }
 $('followExplorer').onchange=e=>{if(e.target.checked)lab.send('importSeed')};
 const preset=lab.make('div','presetBox');
 preset.innerHTML='<div class="presetHead"><button aria-label="Previous pattern" id="lifePrev">‹</button><strong id="seedName"></strong><button aria-label="Next pattern" id="lifeNext">›</button></div><div id="lifeTiles"></div><div class="presetFields"><label>Grid<select id="presetN">'+[16,24,32,40,48,64].map(n=>'<option '+(n===32?'selected':'')+' value="'+n+'">'+n+'³</option>').join('')+'</select></label><label>Size<select id="presetScale"><option value="75">75%</option><option value="100" selected>100%</option><option value="110">110%</option></select></label><label>Width<select id="presetWidth"><option value=".8">Thin</option><option value="1" selected>Classic</option><option value="1.45">Thick</option></select></label></div><div id="seedStats" aria-live="polite"></div><div class="quick"><button id="loadSeed" class="primary">Load seed</button><button id="undoSeed" disabled>Undo load</button></div>';
 states.replaceWith(preset);
 const resetRow=lab.make('div','quick');
 restore.before(resetRow);resetRow.append(restore,$('undoSeed'));
 let pending;
 function pick(i){
    picked=i===null?-1:(i+seeds.length)%seeds.length;
    const name=seeds[picked];$('seedName').textContent=name||'Shape presets';
    [...$('lifeTiles').children].forEach((b,j)=>{if(b.getAttribute('aria-pressed')==='true'&&j!==picked)preview(b.firstChild,shape(seeds[j],32));b.setAttribute('aria-pressed',j===picked)});
    for(const e of [preset.querySelector('.presetFields'),$('seedStats'),$('loadSeed').parentElement])e.hidden=!name;
    if(!name){pending=null;return}
    pending=shape(name,+$('presetN').value,+$('presetWidth').value,+$('presetScale').value);
    preview($('lifeTiles').children[picked].firstChild,pending);
    $('seedStats').textContent=pending.points.length.toLocaleString('en-US')+' voxels · current rule · '+(wrap?'wrapped':boundary);
    $('loadSeed').disabled=!pending.points.length
 }
 for(const [i,name] of seeds.entries()){
    const b=lab.button('',()=>pick(i));b.title=name;b.setAttribute('aria-label',name);
    const thumb=lab.make('canvas');thumb.width=thumb.height=96;preview(thumb,shape(name,32));b.append(thumb);
    b.ondblclick=()=>activate();$('lifeTiles').append(b)
 }
 const caption=lab.make('div','voxel-title');
 caption.innerHTML='<div class="caption" id="liveRule"></div><strong id="lifeActive"></strong><span id="lifeSource"></span>';
 viewHost().append(caption);
 function viewHost(){return $('wrap')}
 function remember(){resetLabel={active,source};restore.disabled=false}
 function current(name,detail='',save=true){
   if($('labStatus'))$('labStatus').hidden=true;
   active=name;source=detail;$('lifeActive').textContent=active;$('lifeSource').textContent=source;
   if(save)remember();
 }
 function savePrevious(){
   previous={data:capture(),name:active,source,resetLabel,seed:getSeed()};
   $('undoSeed').disabled=false;
 }
 function load(data,name,detail='',undo=null){
   if(resetLabel)savePrevious();
   apply({...data,rule:data.rule||ruleInput.value},undo?.seed);
   current(name,detail);
   if(undo)resetLabel=undo.resetLabel;
   frameLive();
   if(innerWidth<760)lab.hidePanel()
 }
 function fromExplorer(data){
   pick(null);
   const terms=data.terms===1?'1 term':data.terms+' terms';
   const curves=data.curves===1?'1 curve':data.curves+' curves';
   load({points:data.points,continuous:true,grid:[N,N,N],boundary,wrap,colorMode},
     data.label||'Explorer frame','Explorer · '+terms+' · '+curves)
 }
 function activate(){if(pending?.points.length)load({...pending,rule:ruleInput.value,boundary,wrap,colorMode},seeds[picked])}
 $('lifePrev').onclick=()=>pick(Math.max(0,picked)-1);$('lifeNext').onclick=()=>pick(picked+1);
 $('loadSeed').onclick=activate;
 $('undoSeed').onclick=()=>{if(previous){pick(null);load(previous.data,previous.name,previous.source,previous)}};
 for(const el of [$('presetN'),$('presetScale'),$('presetWidth')])el.addEventListener('change',()=>{if(picked>=0)pick(picked)});
 pick(standalone?0:null);
 restore.disabled=!standalone;
 current(standalone?'Torus':'Choose a curve or pattern','',standalone);
 const custom=lab.make('div','voxel-presets');
 custom.innerHTML='<div class="quick"><input id="saveLifeName" type="text" placeholder="Name this generation" maxlength="60" aria-label="Local preset name"><button id="saveLife">Save</button></div><div class="quick"><select id="myLife" aria-label="My 3D Life seeds"></select><button id="applyLife">Load</button></div><p>Saved in this browser. Use Save JSON for a portable file.</p>';
 controls.after(lab.details('My 3D presets',[custom]));
 function list(){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}}
 function choices(){
   const presets=list();$('myLife').replaceChildren(...presets.map((x,i)=>new Option(x.name+' · '+x.data.grid[0]+'³',i)));
   $('applyLife').disabled=!presets.length;
   if(!presets.length)$('myLife').append(new Option('No saved seeds',''))
 }
 choices();
 $('saveLife').onclick=()=>{
   const name=$('saveLifeName').value.trim()||active+' · generation '+generation;
   try{localStorage.setItem(key,JSON.stringify([{name,data:capture()},...list()]));choices();lab.notice('Saved '+name);$('saveLifeName').value=''}
   catch{lab.notice('Browser storage unavailable or full. Use Save JSON to keep this seed.')}
 };
 $('applyLife').onclick=()=>{const preset=list()[+$('myLife').value];if(preset)load(preset.data,preset.name)};
 mountLifeRules(controls,ruleBox);
 controls.before(boundaryPanel);
 $('sphereRule').innerHTML=TauMath.lines('c=\\frac{N-1}{2},\\quad R=\\frac{N}{2}',
   '(x-c)^2+(y-c)^2+(z-c)^2\\le R^2');
 boundaryPanel.addEventListener('boundarychange',()=>{
   $('sphereOutline').hidden=!sphereMask;
   [...$('lifeTiles').children].forEach((b,i)=>preview(b.firstChild,shape(seeds[i],32)));
   if(picked>=0)pick(picked)
 });
 boundaryPanel.addEventListener('change',e=>{
   const next=e.target.value;
   if(next===boundary)return;
   const wasRunning=isRunning;
   const fresh=getSeed();
   if(!generation&&source&&fresh?.continuous&&(next==='sphere'||sphereMask)){
     // Start the same continuous curve in the new space without cutting off
     // its outermost points, or accumulating resampling errors on later flips.
     apply({...fresh,rule:ruleInput.value,boundary:next,colorMode},fresh);
     frameLive();
     if(wasRunning)start();
     return
   }
   if(next==='sphere'&&resetLabel&&grid.some((alive,i)=>
     alive&&!insideSphere(i%N,Math.floor(i/N)%N,Math.floor(i/N/N),N)))savePrevious();
   setBoundary(next);
   if(sphereMask){
     let removed=0;
     for(let i=0;i<grid.length;i++)if(grid[i]&&!sphereMask[i]){
       grid[i]=0;hue[i]=-1;removed++
     }
     if(removed)lab.notice(removed.toLocaleString('en-US')+' outside the sphere · Undo load restores the grid')
   }
   render()
 });
 const bar=lab.make('div','life-cam');
 bar.innerHTML='<select aria-label="3D rendering style" id="voxelMode"><option value="solid">Cubes</option><option value="points">Points</option><option value="legacy">Classic</option></select><button id="isoLife">3D</button><button id="topLife">Top</button><button id="frontLife">Front</button><button id="spinLife" aria-pressed="false">Orbit</button><button id="frameLife">Fit live</button>';
 viewHost().append(bar);
 function frameLive(){
   const W=cv.width,H=cv.height;
   camZoom=1;camPanX=0;camPanY=0;
   let r=0;
   for(let i=0;i<grid.length;i++)if(grid[i]){
     const x=i%N,y=Math.floor(i/N)%N,z=Math.floor(i/N/N),c=(N-1)/2;
     r=Math.max(r,Math.hypot(x-c,y-c,z-c))
   }
   if(r)camZoom=Math.min(5,.69*N/(r+1));
   if(sphereMask)camZoom=Math.min(camZoom,1.32);
   render()
 }
 $('voxelMode').onchange=e=>{voxelStyle.mode=e.target.value;render()};
 for(const [id,y,p] of [['isoLife',.7,-.76],['topLife',0,0],['frontLife',0,-Math.PI/2]]){
   $(id).onclick=()=>{camYaw=y;camPitch=p;frameLive()}
 }
 $('frameLife').onclick=frameLive;
 function stopSpin(){cancelAnimationFrame(spin);spin=0;$('spinLife').setAttribute('aria-pressed','false')}
 $('spinLife').onclick=()=>{
   if(spin)return stopSpin();
   let start=performance.now();
   function rotate(now){
     if(now-start>32){camYaw+=Math.min(100,now-start)*.00033;start=now;render()}
     spin=requestAnimationFrame(rotate)
   }
   spin=requestAnimationFrame(rotate);$('spinLife').setAttribute('aria-pressed','true')
 };
 const display=lab.make('div','voxel-presets');
 display.innerHTML='<label>Voxel gap<input id="voxelGap" type="range" min="0" max="60" value="9"></label><label>Box outline<input type="checkbox" id="lifeBox" checked></label><label id="sphereOutline" hidden>Sphere outline<input type="checkbox" id="lifeSphere" checked></label>';
 controls.after(lab.details('Voxel display',[display]));
 $('voxelGap').oninput=e=>{voxelStyle.gap=e.target.value/100;render()};
 $('lifeBox').onchange=e=>{voxelStyle.box=e.target.checked;render()};
 $('lifeSphere').onchange=e=>{voxelStyle.sphere=e.target.checked;render()};
 cv.tabIndex=0;cv.setAttribute('aria-label','Three-dimensional Life. Arrow keys rotate. Plus and minus change zoom.');
 cv.onkeydown=e=>{
   if(e.key.startsWith('Arrow')){
     e.preventDefault();camYaw+=({ArrowLeft:-.12,ArrowRight:.12}[e.key]||0);
     camPitch=clampLife(camPitch+({ArrowUp:.12,ArrowDown:-.12}[e.key]||0),-Math.PI/2,Math.PI/2);render()
   }else if(['+','=','-'].includes(e.key)){camZoom=clampLife(camZoom*(e.key==='-'?.8:1.25),.1,8);render()}
 };
 $('randBtn').addEventListener('click',()=>current('Random'));
 $('clearBtn').addEventListener('click',()=>current('Empty grid','',false));
 $('applySizeBtn').addEventListener('click',()=>current('Resized grid','',false));
 restore.addEventListener('click',()=>{if(resetLabel)current(resetLabel.active,resetLabel.source);frameLive()});
 camPitch=-.76;frameLive();
 return {stopSpin,current,frameLive,fromExplorer,remember}
}
