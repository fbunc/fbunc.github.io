(()=>{
 const $=lab.el,controls=$('controls'),view=$('canvas-container'),bar=lab.make('div','factorBar');
 lab.clean(controls);
 const [about,mode,plot,number,rotation,run,style,save,table,music,legacyTitle]=Array.from(controls.children);
 const definition=about.children[1];
 mode.querySelector('label').textContent='Panels';plot.querySelector('label').textContent='Sequence';
 number.querySelector('label').textContent='Integers · N';rotation.querySelector('label').textContent='Period · T₀';
 table.querySelector('button').textContent='Symbolic table';
 const [midiModal,midiGo,spessa]=music.querySelectorAll('button');
 midiGo.textContent='Send to MIDI Playground ↗';midiModal.textContent='Open MIDI here';spessa.textContent='SpessaSynth online ↗';spessa.title='Open the external synthesizer in a new tab';spessa.onclick=()=>window.open(SPESSASYNTH_URL,'_blank','noopener,noreferrer');
 const formula=lab.make('div','formula-panel');
 const quick=lab.make('div','quick');
 for(const val of [6,10,13,(1+Math.sqrt(5))/2,Math.PI])quick.append(lab.button(val===Math.PI?'π':val<2?'φ':val,()=>{
     $('inp-to').value=val;params.To=val;recompute()
 }));
 const send=lab.button('Open sequence in 3D ↗',()=>lab.send('factorRecipe',{N:params.N,To:params.To,type:params.activePlot.startsWith('sdot')?'s_dot_n':'s_n'}));
 const transfer=lab.make('div','transfer');transfer.append(send,midiGo,lab.button('Number table in Docs ↗',()=>lab.send('tool','docs','periodic-table-for-numbers')));
 transfer.lastElementChild.onclick=()=>lab.send('numberDocs');
 controls.replaceChildren(lab.group('Factor sequences',[mode,plot,formula,number,rotation,quick]),lab.group('Draw',[style,run]),lab.group('Explore',[table,transfer]),lab.details('Export & audio',[save,midiModal,spessa]),lab.details('Sequence definitions',[definition]));
 const bottom=lab.make('div','plotread');bottom.innerHTML='<div><label for="probe">Inspect integer</label><input id="probe" type="number" value="60" min="1"></div><div id="decomp"></div><div id="pointvalue"></div>';
 const area=lab.make('main','factorArea');
 document.body.prepend(area);area.append(view,bottom);
 lab.drawer(controls,'Factorization',view);document.body.prepend(controls);
 $('midi-controls').append(lab.midiOptions());
 const zoom=lab.make('div','zoomTools');
 for(const [caption,scale] of [['−',.8],['Fit',0],['+',1.25]])zoom.append(lab.button(caption,()=>{window.labScale=scale?Math.min(20,Math.max(.2,(window.labScale||1)*scale)):1;draw()}));
 view.append(zoom);
 const inp=$('probe');
 function update(){
   const distinct=params.activePlot.startsWith('sdot'),power=distinct?'\\dot{s}_n':'s_n';
   const eq=power+'=\\sum_{k=1}^{m_n}'+(distinct?'':'e_k\\,')+'\\omega^{d_k}';
   const tex=params.viewMode==='quad'?eq+'\\qquad \\omega=e^{2\\pi i/T_0}':eq+'\\quad \\omega=e^{2\\pi i/T_0}';
   TauMath.set(formula,tex);
   inp.max=params.N;let n=Math.min(params.N,Math.max(1,+inp.value|0));if(!Number.isFinite(n))return;
   if(inp!==document.activeElement)inp.value=n;
   let t=n;const factors=[];
   for(let k=2;k*k<=t;k++)while(t%k===0){factors.push(k);t/=k}
   if(t>1)factors.push(t);
   $('decomp').textContent=n===1?'1 · unit':n+' = '+factors.join(' × ')+(isPrimeArr[n]?'  ·  prime':'');
   const fmt=(x,y)=>x.toFixed(3)+(y<0?' − ':' + ')+Math.abs(y).toFixed(3)+'i';
   $('pointvalue').textContent='sₙ   '+fmt(snRe[n],snIm[n])+'     ṡₙ   '+fmt(sdotRe[n],sdotIm[n])
 }
 inp.oninput=update;
 const original=draw;
 draw=()=>{original();update()};
 for(const el of style.querySelectorAll('input'))el.addEventListener('change',()=>draw());
 const dims=new ResizeObserver(()=>{if(view.clientWidth>0)resize()});dims.observe(view);
 $('mainCanvas').onclick=e=>{
   const {offsetX:x,offsetY:y}=e;
   let best=Infinity,answer=0;
   for(const plot of Object.values(window.tauBounds||{})){
     if(params.viewMode==='single'&&plot.type!==params.activePlot||x<plot.x||y<plot.y||x>plot.x+plot.w||y>plot.y+plot.h)continue;
     const {originX,originY,xScale,yScale,scale,reArr,imArr,magArr,isComplex}=plot;
     for(let i=1;i<=params.N;i++){
       const a=originX+(isComplex?reArr[i]*scale:i*xScale);
       const b=originY-(isComplex?imArr[i]*scale:magArr[i]*yScale);
       const d=(x-a)**2+(y-b)**2;
       if(d<best){best=d;answer=i}
     }
   }
   if(answer){inp.value=answer;update()}
 };
 $('mainCanvas').title='Select the nearest point to inspect its prime factors';
 lab.open=payload=>{if(payload?.To>0){params.To=+payload.To;$('inp-to').value=params.To;params.N=$('inp-n').valueAsNumber=payload.N;
 if(payload.type){params.activePlot=payload.type==='s_dot_n'?'sdot_complex':'sn_complex';plot.querySelector('select').value=params.activePlot;setViewMode('single')}
 recompute()}resize()};
 lab.sleep=()=>{if(params.running)toggleAnimation();stopMidiPlayback()};
 resize()
})();

