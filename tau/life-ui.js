(()=>{
 const $=lab.el, is3=lab.app==='life3d', view=$(is3?'wrap':'canvasWrapper'), rail=lab.make('aside');
 const [first,second]=Array.from(document.querySelectorAll('body > .controls')),ruleHelp=document.querySelector('details'),stats=document.querySelector('.stats');
 const title=is3?'Game of Life 3D':'Radial Life 2D';
 document.querySelector('h1').hidden=true;document.body.prepend(rail);
 lab.clean(first);lab.clean(second);lab.clean(ruleHelp);
 const [go,halt,next,clearB,mix,...misc]=Array.from(first.children);
 go.textContent='▶ Start';halt.textContent='Ⅱ Pause';next.textContent='Step →';
 if(!is3){
    const [grid,image]=second.children;
    const wrap=(name,node)=>{const label=lab.make('label','',name);label.append(node);return label};
    grid.replaceChildren(wrap('Columns',$('colsInput')),wrap('Rows',$('rowsInput')),wrap('Cell size',$('cellSizeSlider')),$('cellSizeValue'),$('applyResBtn'));
    image.replaceChildren(lab.make('h3','caption','Seed from an image'),$('imageInput'),wrap('Threshold',$('thresholdSlider')),$('thresholdValue'),$('invertToggle').closest('label'));
 }
 const playbar=lab.make('div','lifeTransport');playbar.append(go,halt,next,...misc.slice(0,1));
 const lifeStage=lab.make('main','lifeStage');document.body.append(lifeStage);
 lifeStage.append(view,playbar,stats);
 lab.drawer(rail,title,view);
 const buttons=lab.make('div','quick');buttons.append(clearB,mix);
 const seed=lab.button('Use Explorer frame ↗',()=>lab.send('importSeed'),'primary');
 const restore=lab.button('Reset to seed',()=>{
   if(last)apply(is3?{...last,rule:ruleInput.value,boundary,wrap,colorMode}:last,last);
 },'secondary');
 const stash=lab.button('Remember generation',()=>{last=capture();voxelUI?.remember();lab.notice('Saved this generation as the reset point.')});
 const states=lab.make('div','statePresets');
 const savePNG=lab.button('Save image',()=>{const a=lab.make('a');a.href=$(is3?'cv':'gameCanvas').toDataURL('image/png');a.download='tau-life-'+generation+'.png';a.click()});
 const controls=lab.group('Starting pattern',[seed,states,buttons,restore,stash]);
 rail.append(controls,lab.group('Color & grid',misc.slice(1)),second,lab.group('Snapshot',[savePNG]),ruleHelp);
 ruleHelp.querySelector('summary').textContent='Rules & controls';
 const ruleBox=lab.make('div','formula-panel');
 const ruleMath=()=>{
   const rule=is3?ruleInput.value:'B3/S23';
   const groups=rule.match(/^B([\d,]*)\/S([\d,]*)$/i);
   if(!groups)return;
   const counts=x=>x?'\\{'+(is3?x:x.split('').join(','))+'\\}':'\\varnothing';
   TauMath.set(ruleBox,'B='+counts(groups[1])+',\\quad S='+counts(groups[2]));
   ruleBox.title='Birth and survival counts for living neighbors'
 };
 rail.querySelectorAll('.block')[1].append(ruleBox);
 if(is3)ruleInput.addEventListener('change',ruleMath);
 ruleMath();
 let last,voxelUI;
 function capture(){
   const points=[];
   if(is3){
     for(let k=0;k<grid.length;k++)if(grid[k])points.push({x:k%N,y:Math.floor(k/N)%N,z:Math.floor(k/N/N),hue:hue[k]});
     return {points,grid:[N,N,N],generation,rule:ruleInput.value,boundary,wrap,colorMode}
   }
   for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(grid[y][x])points.push({x,y,hue:colorGrid[y][x]});
   return {grid:[COLS,ROWS],points,cellSize:CELL_SIZE,generation,colorMode}
 }
 function apply(data,resetPoint){
   if(!Array.isArray(data?.points)||!Array.isArray(data?.grid)||!data.grid.every(n=>Number.isInteger(n)&&n>0))throw Error('Use a Life JSON file.');
   if(is3){
     importInitState(data);sizeInput.value=N;
     if(data.colorMode){colorMode=data.colorMode;colorModeSel.value=colorMode}
     generation=data.generation||0;render();fitView();ruleMath()
   }else{
     if(data.grid.length!==2||data.grid.some(n=>n>1200)||data.grid[0]*data.grid[1]>MAX_CELLS)throw Error('Expected a two-dimensional Life grid.');
     resize(...data.grid,data.cellSize||CELL_SIZE);
     for(const p of data.points)if(Number.isInteger(p?.y)&&grid[p.y]&&Number.isInteger(p.x)&&p.x>=0&&p.x<COLS){
       grid[p.y][p.x]=1;colorGrid[p.y][p.x]=Number.isFinite(p.hue)?p.hue:getHueForCell(p.y,p.x)
     }
     colorMode=data.colorMode||'inherit';$('colorMode').value=colorMode;
     generation=data.generation||0;render();updateStats();autoFit=true;fitZoom()
   }
   // Keep continuous samples to re-fit a fresh curve when the boundary changes.
   last=resetPoint||(is3&&data.continuous?data:capture());
 }
 function example(kind){
   const points=[];
   if(is3){
     const n=32;
     for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
       const [a,b,c]=[x-15.5,y-15.5,z-15.5];
       const r=Math.hypot(a,b);
       if(kind==='Shell'?Math.abs(Math.hypot(r,c)-11)<.42:Math.abs(Math.hypot(r-9,c)-3.8)<.55)points.push({x,y,z})
     }
     apply({points,grid:[n,n,n]});
   }else{
     const blinkers=[[-1,0],[0,0],[1,0]];
     const glider=[[1,0],[2,1],[0,2],[1,2],[2,2]];
     if(kind==='Gliders'){
       for(let j=0;j<8;j++)for(const [x,y] of glider)points.push({x:6+j*8+x,y:7+j*4+y})
     }else{
       for(const i of [-1,1])for(const j of [-1,1])for(const [x,y] of blinkers)for(const d of [1,6]){
         points.push({x:36+i*(4+x),y:24+j*d},{x:36+i*d,y:24+j*(4+x)})
       }
     }
     apply({points,grid:[72,48],cellSize:10})
   }
 }
 for(const kind of is3?['Shell','Torus']:['Pulsar','Gliders'])states.append(lab.button(kind,()=>example(kind)));
 if(!is3){
    $('overlay').classList.add('hidden');
    const file=lab.make('input');file.type='file';file.accept='.json';file.hidden=true;
    file.onchange=async()=>{try{apply(JSON.parse(await file.files[0].text()))}catch(err){lab.notice(err.message)}file.value=''};
    savePNG.after(lab.button('Save JSON',()=>lab.download(capture(),'tau-life-2d-'+generation+'.json')),lab.button('Open JSON',()=>file.click()),file,
      lab.button('Quick guide',()=>$('overlay').classList.remove('hidden')));
    $('imageInput').addEventListener('change',()=>setTimeout(()=>{last=capture()},750));
    example('Pulsar');
    const draw=e=>{if(e.pointerType==='mouse'||isRunning)return;e.preventDefault();const {row,col}=getCellFromMouse(e);if(row>=0&&row<ROWS&&col>=0&&col<COLS){setCell(row,col,1);render();updateStats()}};
    canvas.addEventListener('pointerdown',draw);canvas.addEventListener('pointermove',e=>{if(e.buttons)draw(e)});
 }else{
    new ResizeObserver(()=>{if(view.clientWidth)resizeCanvas()}).observe(view);
    // The suite supplies an Explorer snapshot on open. Only a standalone
    // document without an Explorer uses the old example as its fallback.
    if(parent===window)example('Torus');
    let touch=null;
    cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){touch=e;cv.setPointerCapture(e.pointerId)}});
    cv.addEventListener('pointermove',e=>{if(touch){camYaw+=(e.clientX-touch.clientX)*.01;camPitch=Math.min(1.52,Math.max(-1.52,camPitch+(e.clientY-touch.clientY)*.01));touch=e;render()}});
    cv.addEventListener('pointerup',()=>touch=null);cv.addEventListener('pointercancel',()=>touch=null);
    voxelUI=mountVoxels({states,capture,apply,restore,controls,rail,seed,ruleBox,getSeed:()=>last});
    window.lifeImported=()=>{last=capture();voxelUI.current('JSON seed');voxelUI.frameLive()}
 }
 mix.addEventListener('click',()=>{last=capture()});
 lab.open=data=>{
   if(!data?.points?.length)return;
   if(is3){
     if(data.automatic&&!$('followExplorer').checked)return;
     voxelUI.fromExplorer(data);
     if(data.automatic)return;
   }
   else{
      let r=0;for(const p of data.points)r=Math.max(r,Math.abs(p.x),Math.abs(p.y));r=r||1;
      const s=(Math.min(COLS,ROWS)-4)*.5/r;
      apply({points:data.points.map(p=>({x:Math.round((COLS-1)/2+p.x*s),y:Math.round((ROWS-1)/2-p.y*s),hue:p.hue})),grid:[COLS,ROWS]});
   }
   lab.notice('Explorer frame loaded · '+$('popCount').textContent+' live '+(is3?'voxels':'cells · XY projection'));
   if(innerWidth<760)lab.hidePanel()
 };
 lab.sleep=()=>{
   if(isRunning)pause();
   voxelUI?.stopSpin();
   if($('labStatus'))$('labStatus').hidden=true;
 };
})();

