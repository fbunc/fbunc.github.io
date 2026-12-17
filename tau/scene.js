// Orthographic projection of real 3D coordinates. Both renderers consume the same v6 traces.
const $=id=>document.getElementById(id);
const clamp=(val,lo,hi)=>Math.min(hi,Math.max(lo,val));
// Plotly interpolates vertex colors. Give each prime chord its own endpoints
// so one chord's destination cannot override the next chord's source.
function glPrimeChords(t,normalize){
   const x=[],y=[],z=[],colors=[],ramp=t.meta.ramp;
   for(let i=1;i<t.x.length;i++){
      x.push(t.x[i-1],t.x[i],null);
      y.push(t.y[i-1],t.y[i],null);
      z.push(t.z[i-1],t.z[i],null);
      const first=normalize(t.line.color[i-1]),last=ramp?ramp[1]:first;
      colors.push(first,last,last)
   }
   return {...t,x,y,z,connectgaps:false,line:{...t.line,color:colors}}
}
const tau={
 indices:[], traces:[], gl:false, loop:false, importedBase:null, spin:false,
 normal:{eye:{x:1.8,y:1.12,z:.86},up:{x:0,y:0,z:1},center:{x:0,y:0,z:0}},
 top:{eye:{x:0,y:0,z:2.3},up:{x:0,y:1,z:0},center:{x:0,y:0,z:0}},
 getCamera(){
   if(this.gl && $('plotDiv').layout?.scene?.camera)return structuredClone($('plotDiv').layout.scene.camera);
   return structuredClone(this.cam);
 },
 camera(cam,repaint=true){
   this.cam=structuredClone(cam||this.normal);
   const {eye:e}=this.cam;
   this.yaw=Math.atan2(e.y,e.x);
   this.pitch=Math.atan2(e.z,Math.hypot(e.x,e.y));
   this.zoom=2.3/(Math.hypot(e.x,e.y,e.z)||2.3);
   if(this.gl && $('plotDiv').layout)Plotly.relayout('plotDiv',{'scene.camera':this.cam});
   if(repaint)this.paint();
 },
 orient(){
   const r=2.3/this.zoom, c=Math.cos(this.pitch);
   this.cam.eye={x:r*c*Math.cos(this.yaw),y:r*c*Math.sin(this.yaw),z:r*Math.sin(this.pitch)};
   this.cam.up={x:0,y:0,z:1};
   if(this.gl && $('plotDiv').layout)Plotly.relayout('plotDiv',{'scene.camera':this.cam});
   this.paint();
 },
 axes(){
   const {eye,up}=this.cam, norm=(v)=>{const len=Math.hypot(...v)||1;return v.map(k=>k/len)};
   const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
   const w=norm([eye.x,eye.y,eye.z]);
   let u=norm(cross([up.x,up.y,up.z],w));
   if(!Math.hypot(...u))u=[1,0,0];
   return [u,norm(cross(w,u)),w];
 },
 prepare(){
   this.extent=0;
   const {n_array:n,u_base:u,v_base:v,w_base:w}=fullCoordDataCache;
   for(let i=0;i<n.length;i++){
     const r=Math.hypot(u[i],v[i],w[i]);
     if(Number.isFinite(r))this.extent=Math.max(this.extent,r);
   }
   $('scrub').max=n.length;
   this.updateUI();
 },
 frame(count){
   const b=fullCoordDataCache;
   count=clamp(count|0,1,b.n_array.length);
   currentAnimationFramePointIndex=count;
   drawPlotData(...[b.n_array,b.u_base,b.v_base,b.w_base].map(a=>a.slice(0,count)));
 },
 refresh(){this.frame(this.frameSize||fullCoordDataCache.n_array.length)},
 draw(traces,indices){
   this.traces=traces; this.indices=indices; this.frameSize=indices.length;
   $('scrub').value=indices.length;
   $('progress').textContent=indices.length.toLocaleString('en-US')+' / '+fullCoordDataCache.n_array.length.toLocaleString('en-US');
   $('scrub').style.setProperty('--fill',100*indices.length/Math.max(1,fullCoordDataCache.n_array.length)+'%');
   $('empty').hidden=!!traces.length;
   if(this.gl)this.renderGL();
   else this.paint();
 },
 renderGL(){
   if(!this.gl||!window.Plotly)return;
   const axis={visible:false,showgrid:false,zeroline:false,showticklabels:false,title:''};
   // Normalize CSS colors before sending marker and chord arrays to Plotly.
   // Otherwise the WebGL export can shift high hues (e.g. magenta) to blue.
   const css=this.colorContext??=document.createElement('canvas').getContext('2d');
   const converted=new Map();
   const normalize=value=>{
     if(!value?.startsWith('hsl('))return value;
     if(!converted.has(value)){
        css.fillStyle=value;converted.set(value,css.fillStyle)
     }
     return converted.get(value)
   };
   const local=this.traces.map(t=>{
     if(t.meta?.primeSource)return glPrimeChords(t,normalize);
     if(t.marker)return {...t,marker:{...t.marker,color:t.marker.color.map(normalize),opacity:.9,symbol:t.marker.symbol.map(s=>s==='star'?'cross':s)}};
     if(Array.isArray(t.line?.color))return {...t,line:{...t.line,color:t.line.color.map(normalize)}};
     return t
   });
   this.ready=Plotly.react('plotDiv',local,{
      scene:{xaxis:{...axis},yaxis:{...axis},zaxis:{...axis},bgcolor:'#000',camera:this.cam,aspectmode:'data'},
      paper_bgcolor:'#000',plot_bgcolor:'#000',margin:{t:0,b:0,l:0,r:0},showlegend:false,uirevision:'tau'
   },{displaylogo:false,scrollZoom:true,responsive:true}).then(gd=>{
     if(!this.glLinked){
        gd.on('plotly_relayout',ev=>{if(ev['scene.camera'])this.cam=ev['scene.camera']});
        this.glLinked=true;
     }
   }).catch(()=>{this.useGL(false);this.notify('WebGL unavailable. Interactive Canvas is active.')});
 },
 async useGL(on){
   if(on){
     const webgl=document.createElement('canvas').getContext('webgl');
     if(!webgl){this.notify('WebGL is unavailable in this browser.');$('renderer').value='canvas';return}
     webgl.getExtension('WEBGL_lose_context')?.loseContext();
     if(!window.Plotly)await this.script('vendor/plotly.min.js');
   } else if(this.gl){this.cam=this.getCamera();Plotly.purge('plotDiv');this.glLinked=false}
   this.gl=on;$('renderer').value=on?'gl':'canvas';
   $('canvas').hidden=$('axes').hidden=on;$('plotDiv').hidden=!on;
   $('view').classList.toggle('webgl',on);
   this.camera(this.cam);
   if(on)this.renderGL();
 },
 script(file){return new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='tau/'+file;script.onload=resolve;script.onerror=reject;document.head.append(script)})},
 paint(target){
   if(!this.cam||(!target&&(this.gl||$('workspace').hidden)))return;
   const cv=target||$('canvas'), rect=cv.getBoundingClientRect();
   const W=target?1400:rect.width,H=target?900:rect.height;
   if(W<2||H<2)return;
   const d=target?1:Math.min(2,devicePixelRatio||1);
   if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
   const ctx=cv.getContext('2d',{alpha:false});ctx.setTransform(d,0,0,d,0,0);
   ctx.fillStyle='black';ctx.fillRect(0,0,W,H);
   const [a,b,c]=this.axes();
   let r=this.extent||1;
   if(getActiveZnCurves().length)for(const tr of this.traces)for(let i=0;i<tr.x.length;i++){
     const v=Math.hypot(tr.x[i],tr.y[i],tr.z[i]);if(isFinite(v))r=Math.max(r,v)
   }
   const m=Math.min(W,H),s=m*(W<650?.397:.442)*this.zoom/r;
   const center=this.cam.center||{}, X=W/2+(center.x||0)*m, Y=H/2-(center.y||0)*m+(W<650?8:0);
   const pts=[], many=this.traces.length>20;
   const finish=$('canvasFinish')?.value||'depth';
   const detail=finish==='depth',quiet=finish==='fine';
   const high=this.traces.length*this.indices.length>80000;
   const palette=new Map();
   const color=(t)=>{
     if(!t||typeof t!=='string')return '#d8f8ff';
     if(!palette.has(t))palette.set(t,t.replace(',100%,50%',',95%,66%'));
     return palette.get(t);
   };
   for(const tr of this.traces){
      const link=!tr.marker;
      const line=tr.line, stroke=line?.color,gradient=Array.isArray(stroke),ramp=tr.meta?.ramp;
      const width=link?line.width:line?.width;
      if(line){
         ctx.lineWidth=Math.max(.3,width*(many?.72:1));
         ctx.strokeStyle=gradient?'#aaa':link?stroke:'rgba(184,203,230,.72)';
         ctx.globalAlpha=(link?(many?.27:.93):(many?.42:.88));
         if(quiet)ctx.globalAlpha*=.45;
         else if(detail&&many)ctx.globalAlpha*=Math.max(.15,.67/Math.sqrt(Math.max(1,this.indices.length/100)));
         ctx.beginPath();
      }
      let prev=null;
      for(let i=0;i<tr.x.length;i++){
        const x=tr.x[i],y=tr.y[i],z=tr.z[i];
        if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(z)){prev=null;continue}
        const u=X+s*(x*a[0]+y*a[1]+z*a[2]),v=Y-s*(x*b[0]+y*b[1]+z*b[2]);
        if(line){
           if(!prev)ctx.moveTo(u,v);
           else if(gradient){
              ctx.beginPath();
              if(ramp){
                 const fade=ctx.createLinearGradient(prev[0],prev[1],u,v);
                 fade.addColorStop(0,ramp[0]);fade.addColorStop(1,ramp[1]);ctx.strokeStyle=fade
              }else ctx.strokeStyle=tr.meta?.primeSource?color(stroke[i-1]):stroke[i-1];
              ctx.moveTo(...prev);ctx.lineTo(u,v);ctx.stroke()
           }
           else ctx.lineTo(u,v);
           prev=[u,v];
        }
        if(!link && u>-40 && v>-40 && u<W+40 && v<H+40){
           const depth=(x*c[0]+y*c[1]+z*c[2])/r;
           const sz=(tr.marker.size[i]??tr.marker.size)*.52*clamp(m/530,.70,1.3);
           pts.push({u,v,depth,r:sz*(.95+.17*depth),fill:color(tr.marker.color[i]),symbol:tr.marker.symbol[i],text:tr.text?.[i],tr,i});
        }
      }
      if(line&&!gradient)ctx.stroke();
   }
   ctx.globalAlpha=1;
   if(!high)pts.sort((p,q)=>p.depth-q.depth);
   ctx.textBaseline='middle';ctx.textAlign='center';ctx.font='12px Inter, sans-serif';
   for(const p of pts){
     const {u,v,depth,r:rad,fill,symbol,text}=p;
     ctx.globalAlpha=clamp(.79+.29*depth,.28,1);
     ctx.fillStyle=fill;
     if(rad>0){
       if(!quiet&&rad>1.5 && pts.length<3500){
          ctx.globalAlpha*=.105;ctx.beginPath();ctx.arc(u,v,rad*2.05,0,Math.PI*2);ctx.fill();ctx.globalAlpha=clamp(.8+.32*depth,.32,1)
       }
       if(high||rad<.7){const l=Math.max(1,rad*1.9);ctx.fillRect(u-l/2,v-l/2,l,l)}
       else{
          ctx.beginPath();
          if(symbol==='diamond'){ctx.moveTo(u,v-rad*1.2);ctx.lineTo(u+rad,v);ctx.lineTo(u,v+rad*1.2);ctx.lineTo(u-rad,v);ctx.closePath()}
          else if(symbol==='star')for(let j=0;j<10;j++){const t=j*Math.PI/5-Math.PI/2,rr=rad*(j%2?.48:1.25);ctx.lineTo(u+Math.cos(t)*rr,v+Math.sin(t)*rr)}
          else ctx.arc(u,v,rad,0,Math.PI*2);
          ctx.fill();
          if(detail&&rad>=2&&pts.length<=5500){
            ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();
            ctx.arc(u-rad*.24,v-rad*.3,rad*.29,0,Math.PI*2);ctx.fill()
          }
       }
     }
     if(text){ctx.fillStyle=rad?'#fff':fill;ctx.fillText(text,u,v)}
   }
   ctx.globalAlpha=1;
   if(target)return;
   this.screen=pts;
   const cx=$('axes').getContext('2d');cx.clearRect(0,0,140,140);cx.font='bold 20px Inter';cx.textAlign='center';cx.textBaseline='middle';
   for(const k of [0,1,2]){
     cx.strokeStyle=cx.fillStyle=['#f79e88','#b2eab2','#95bdfa'][k];cx.lineWidth=2;
     cx.beginPath();cx.moveTo(70,70);cx.lineTo(70+a[k]*39,70-b[k]*39);cx.stroke();
     if(Math.hypot(a[k],b[k])>.12)cx.fillText('xyz'[k],70+a[k]*54,70-b[k]*54);
   }
   const top=Math.abs(this.cam.eye.z)>0 && Math.hypot(this.cam.eye.x,this.cam.eye.y)<1e-5;
   $('perspective').classList.toggle('selected',!top);$('resetViewButton').classList.toggle('selected',top);
 },
 async image(){
    if(this.gl){await this.ready;return Plotly.toImage('plotDiv',{format:'png',width:1400,height:900})}
    const cv=document.createElement('canvas');this.paint(cv);return cv.toDataURL('image/png')
 },
 async saveImage(options={}){const a=document.createElement('a');a.download=(options.filename||'Tau-'+Date.now())+'.png';a.href=await this.image();a.click()},
 gifWorker(){return this.workerSrc ||= URL.createObjectURL(new Blob([TAU_DATA.worker],{type:'text/javascript'}))},
 interaction(){
    const cv=$('canvas'), tip=$('tooltip');
    const active=new Map(), dist=()=>{const [a,b]=active.values();return Math.hypot(a.x-b.x,a.y-b.y)};
    const orbit=(dx,dy)=>{
       if(Math.abs(this.pitch)>1.56)this.yaw=-Math.PI/2;
       this.yaw-=dx*.008;this.pitch=clamp(this.pitch+dy*.008,-1.56,1.56);this.orient();
    };
    const zoom=factor=>{this.zoom=clamp(this.zoom*factor,.05,40);const {eye}=this.cam;
       const s=2.3/(Math.hypot(eye.x,eye.y,eye.z)*this.zoom);for(const key of ['x','y','z'])eye[key]*=s;this.paint()};
    cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);active.set(e.pointerId,{x:e.clientX,y:e.clientY});tip.hidden=true};
    cv.onpointerup=cv.onpointercancel=e=>active.delete(e.pointerId);
    cv.onpointerleave=()=>tip.hidden=true;
    cv.onpointermove=e=>{
      const last=active.get(e.pointerId);
      if(last){
        const d=active.size===2?dist():0;
        active.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(d>0)return zoom(dist()/d);
        const dx=e.clientX-last.x,dy=e.clientY-last.y;
        if(e.shiftKey || e.buttons===2){
           const size=Math.min(cv.clientWidth,cv.clientHeight);this.cam.center.x+=dx/size;this.cam.center.y-=dy/size;this.paint()
        }else orbit(dx,dy);
      } else if(this.screen){
        let hit;let min=65;
        for(const p of this.screen){const D=(p.u-e.offsetX)**2+(p.v-e.offsetY)**2;if(D<=min){hit=p;min=D}}
        tip.hidden=!hit;
        if(hit){const {tr,i}=hit,n=this.indices[i];
          const id=getNumberValueFromPlotIndex(n);
          tip.textContent=tr.name+'   ·   n = '+n+(n!==id?'  ·  label '+id:'')+(isPrime(id)?'   ◆ Prime':'')+'\n('+[tr.x[i],tr.y[i],tr.z[i]].map(v=>v.toFixed(4)).join(', ')+')';
          tip.style.left=Math.max(2,Math.min(cv.clientWidth-238,hit.u+14))+'px';tip.style.top=Math.max(1,hit.v-63)+'px'
        }
      }
    };
    cv.oncontextmenu=e=>e.preventDefault();
    cv.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015))};
    cv.onkeydown=e=>{
        const [x,y]=({ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowDown:[0,12],ArrowUp:[0,-12]})[e.key]||[];
        if(x||y){e.preventDefault();orbit(x,y)}
        if(e.key==='+'||e.key==='=')zoom(1.1);
        if(e.key==='-')zoom(.9);
    };
    $('rotate').onclick=()=>{
      this.spin=!this.spin;$('rotate').classList.toggle('selected',this.spin);
      cancelAnimationFrame(this.spinHandle);
      let prev=performance.now();
      const tick=t=>{if(!this.spin)return;
        if(!$('workspace').hidden&&!$('dialog').open){orbit(Math.min(t-prev,50)*.038,0)}
        prev=t;this.spinHandle=requestAnimationFrame(tick)};
      if(this.spin)this.spinHandle=requestAnimationFrame(tick);
    };
    $('renderer').onchange=e=>this.useGL(e.target.value==='gl');
    $('perspective').onclick=()=>this.camera(this.normal);
    $('snapshot').onclick=()=>this.saveImage();
    new ResizeObserver(()=>{if(this.gl&&$('plotDiv').layout) Plotly.Plots.resize($('plotDiv'));else this.paint()}).observe($('view'));
 }
};

