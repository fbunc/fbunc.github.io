/* Calculated previews and addressable sections. Page state stays in memory
   while tools are switched. The original Explorer remains the recipe editor. */
(() => {
'use strict';
const {html:h}=TauMath;
const stages={Guide:['A'],Flower:FLOWER_CURVES,Wormhole:WORMHOLE_CURVES,Atom:ATOM_CURVES};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(x,m)=>((x%m)+m)%m;
const phase=key=>{
  if(key==='phi')return {T:PHI,tex:'\\varphi',order:null};
  if(key==='sqrt2')return {T:Math.SQRT2,tex:'\\sqrt2',order:null};
  if(key==='decimal')return {T:1.618033988749895,tex:'\\tfrac{1618033988749895}{10^{15}}',order:323606797749979};
  const [a,b=1]=String(key).split('/').map(Number);
  return {T:a/b,tex:b===1?String(a):'\\tfrac{'+a+'}{'+b+'}',order:a/gcd(a,b)}
};
const number=n=>n.toLocaleString('en-US');
function angle(s){const {order}=phase(s.turn);return order?{order,joint:order/gcd(order,s.mc)*s.mc}:{order:null,joint:null}}
const prime=n=>n>1&&(n<=MAX_PRECOMPUTE_PRIME?minPrimes[n]===n:isPrime(n));
const form=s=>s.law==='bounded'?['r_n=2+\\frac{n-1}{n+1}','w_n=r_n']:s.law==='log'?['r_n=\\ln(n+2)','w_n=0']:s.law==='linear'?['r_n=n','w_n=0']:['r_n=\\Delta r_0(1+\\lfloor n/M\\rfloor)','w_n=\\log_2 r_n'];
function geometry(s) {
  const {N,M,mc,dr=0.05,first=0,law,stage,turn}=s;
  const {T}=phase(turn);
  const d=computeUserCoordinatesJS(N,M,dr,T,false,'','','','',first);
  const curves=transforms.filter(t=>stages[stage].includes(t.name));
  let ext=0;
  const data=d.n_array.map((n,i)=>{
    let x=d.u_base[i],y=d.v_base[i],z=d.w_base[i];
    if(law!=='steps'){
      const r=law==='bounded'?2+(n-1)/(n+1):law==='linear'?n:Math.log(n+2);
      x=r*Math.cos(2*Math.PI*n/T);y=r*Math.sin(2*Math.PI*n/T);z=law==='bounded'?r:0
    }
    ext=Math.max(ext,Math.hypot(x,y,z));
    return {n,x,y,z,c:n%mc,prime:prime(n)}
  });
  return {data,curves,ext:ext||1,s};
}
function view(s){
  return {az:s.top?-Math.PI/2:s.az??.58,el:s.top?Math.PI/2:s.el??.39,zoom:s.zoom||1,dx:0,dy:0}
}
function render(cv,mini=false){
  const w=mini?cv.width:cv.clientWidth,H=mini?cv.height:cv.clientHeight;
  const density=mini?1:Math.min(2,devicePixelRatio||1);
  if(!mini){cv.width=Math.round(w*density);cv.height=Math.round(H*density)}
  const ctx=cv.getContext('2d');
  ctx.setTransform(density,0,0,density,0,0);ctx.globalAlpha=1;
  ctx.fillStyle='#000';ctx.fillRect(0,0,w,H);
  return {ctx,w,H}
}
const transitionColors={'11':'#ff424e','15':'#fb62fe','51':'#ffe664','55':'#5395ff'};
function paint(cv,g,v,opts={}){
  const {s,data,curves,ext}=g,{ctx,w,H}=render(cv,opts.mini);
  if(!w||!H)return;
  const {az,el,zoom,dx,dy}=v,a=Math.cos(az),b=Math.sin(az),c=Math.cos(el),d=Math.sin(el);
  const end=opts.end??s.N,mini=opts.mini,drawn=curves.length*end;
  const count=end<=1?1:end;
  const scale=.466*Math.min(w,H)*zoom/ext;
  const ox=w/2+dx,oy=H/2+dy;
  const dot=mini?(drawn>3000?1.1:drawn>400?1.7:2.6):clamp(Math.min(w,H)*.34/Math.sqrt(drawn),1,4.2);
  const shades=new Map(), marks=[];
  function tint(i){
    if(!shades.has(i)){
      const t=i/s.mc;
      shades.set(i,s.cold?'hsl('+(t<.5?220:8)+' 90% '+(52+42*(1-Math.abs(t*2-1)))+'%)':'hsl('+360*t+' 96% 62%)')
    }
    return shades.get(i)
  }
  let prev;
  const stride=drawn>60000?Math.ceil(drawn/60000):1;
  for(const branch of curves){
    let primePrev;
    if(opts.lines){ctx.beginPath();ctx.lineWidth=.7;ctx.strokeStyle=drawn>4000?'rgba(219,230,245,.085)':'rgba(216,225,245,.31)'}
    const chords=[];
    for(let i=0;i<count;i++){
      const p=data[i];
      const [x,y,z]=branch.func(p.x,p.y,p.z);
      const u=ox+scale*(-b*x+a*y),vv=oy-scale*(c*z-d*(a*x+b*y));
      if(opts.lines)ctx.lineTo(u,vv);
      if(opts.primes&&p.prime&&(!s.transitions||p.n>=5)){
        if(primePrev)chords.push([primePrev.u,primePrev.v,u,vv,primePrev.r+String(p.n%6)]);
        primePrev={u,v:vv,r:p.n%6}
      }
      if(i%stride===0&&u>-9&&u<w+9&&vv>-9&&vv<H+9)marks.push([u,vv,(c*(a*x+b*y)+d*z)/ext,p]);
      prev=[u,vv]
    }
    if(opts.lines)ctx.stroke();
    if(chords.length){
      ctx.lineWidth=drawn>3000?.75:1.1;ctx.globalAlpha=drawn>15000?.32:.76;
      ctx.beginPath();ctx.strokeStyle='#ff3247';
      for(const [x,y,u,k,r] of chords){
        if(s.transitions){ctx.beginPath();ctx.lineWidth=r[0]===r[1]?3:.7;ctx.strokeStyle=transitionColors[r];ctx.globalAlpha=r[0]===r[1]?.9:.29}
        ctx.moveTo(x,y);ctx.lineTo(u,k);if(s.transitions)ctx.stroke()
      }
      if(!s.transitions)ctx.stroke();ctx.globalAlpha=1
    }
  }
  if(!mini&&marks.length<16000)marks.sort((a,b)=>a[2]-b[2]);
  for(const [u,y,z,p] of marks){
    const star=opts.highlight&&p.prime;
    ctx.fillStyle=tint(p.c);
    ctx.globalAlpha=clamp((s.ghost?.29:drawn>6000?.60:.84)+.27*z,.17,1);
    if(star){
      const t=1.45*dot;ctx.beginPath();ctx.moveTo(u,y-t);ctx.lineTo(u+t,y);ctx.lineTo(u,y+t);ctx.lineTo(u-t,y);ctx.closePath();ctx.fill();
      if(dot>2){ctx.strokeStyle='#fff';ctx.lineWidth=.7;ctx.stroke()}
    }else if(dot<1.8)ctx.fillRect(u-dot/2,y-dot/2,dot,dot);
    else{ctx.beginPath();ctx.arc(u,y,dot,0,2*Math.PI);ctx.fill()}
  }
  ctx.globalAlpha=1;
  if(opts.target&&prev){ctx.beginPath();ctx.strokeStyle='#fff';ctx.arc(...prev,7,0,Math.PI*2);ctx.stroke()}
}
function interact(cv,getView,repaint,pan=false){
  let drag;
  cv.tabIndex=0;
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=e};
  cv.onpointerup=cv.onlostpointercapture=cv.onpointercancel=()=>drag=null;
  function move(x,y,shift){
    const v=getView();
    if(pan||shift){v.dx+=x;v.dy+=y}
    else {v.az-=x*.009;v.el=clamp(v.el+y*.009,-Math.PI/2,Math.PI/2)}
    repaint()
  }
  cv.onpointermove=e=>{if(drag){move(e.clientX-drag.clientX,e.clientY-drag.clientY,e.shiftKey);drag=e}};
  cv.onwheel=e=>{e.preventDefault();const v=getView();v.zoom=clamp(v.zoom*Math.exp(-e.deltaY*.001),.15,18);repaint()};
  cv.onkeydown=e=>{
    if(e.key.startsWith('Arrow')){
      e.preventDefault();move(({ArrowLeft:-12,ArrowRight:12})[e.key]||0,({ArrowUp:-12,ArrowDown:12})[e.key]||0,e.shiftKey)
    }else if(['+','=','-'].includes(e.key)){e.preventDefault();const v=getView();v.zoom=clamp(v.zoom*(e.key==='-'?.8:1.25),.15,18);repaint()}
  }
}
function recipeFor(s,v=view(s)){
  const {T}=phase(s.turn),curves=stages[s.stage];
  const parameters={...INITIAL_PARAMS,active_curves:curves,tau_index:'n',num_points:s.N,start_index:s.first||0,M_r_update:s.M||1,delta_r_initial:s.dr??.05,T_o_period:T,M_c_color:s.mc,highlight_primes:!!s.highlight,line_between_dots:!!s.lines,prime_lines:!!s.primes,scatter_size:s.N*curves.length>4000?1.55:4,prime_line_width:1,line_width:1,animation_fps:18};
  if(s.law==='bounded')parameters.tau_model='bounded';
  if(['linear','log'].includes(s.law))Object.assign(parameters,{use_custom_function:true,custom_r_function:s.law==='log'?'Math.log(n+2)':'n',custom_theta_function:'2 * np.pi * n / 6',custom_wn_function:'0'});
  const {az,el,zoom}=v,r=2.15/zoom;
  return {name:s.id+' · '+(s.title||s.stage),version:'v6',preset:'Custom',parameters:recipe(parameters),
    camera:{eye:{x:r*Math.cos(az)*Math.cos(el),y:r*Math.sin(az)*Math.cos(el),z:r*Math.sin(el)},up:Math.abs(Math.cos(el))<.0001?{x:-Math.cos(az),y:-Math.sin(az),z:0}:{x:0,y:0,z:1},center:{x:0,y:0,z:0}},
    source:{id:s.id,turn:s.turn,law:s.law,stage:s.stage}}
}
const save=(o,name)=>saveAs(new Blob([JSON.stringify(o,null,2)],{type:'application/json'}),name+'.json');
const hash=key=>{if(location.hash!=='#'+key)history.replaceState(null,'','#'+key)};
window.TauPlots={h,stages,gcd,mod,phase,number,angle,prime,form,geometry,view,render,paint,interact,recipeFor,save,hash,transitionColors};
})();
