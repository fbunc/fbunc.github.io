/* Non-spatial examples. Coordinates are cached per configuration, and
   all scrubbing, tracing and inspection use the displayed series. */
(() => {
 const {h,prime,number,mod,gcd,render,geometry}=TauPlots;
 const tau2=2*Math.PI;
 const colors=['#8ee6fa','#efa7ff','#ffb55e','#b4bdff','#d7ff85','#ff7770'];
 const densityKeys=['Fresh numerators','All numerators','Fresh denominators','All denominators','Prime density','Integral estimate'];
 function logIntegral(x){
   // Ei(log x) for x>1. Series terms are positive in this domain.
   const t=Math.log(x);
   let v=.5772156649015329+Math.log(t),term=1;
   for(let k=1;k<=80;k++){term*=t/k;v+=term/k;if(term/k<1e-15)break}
   return v
 }
 function density(N){
   const bSet=new Set(),qSet=new Set(),data=[];
   let bp=0,qp=0,np=0;
   for(let n=0;n<=N;n++){
     const d=gcd(3*n+1,n+1),b=(3*n+1)/d,q=(n+1)/d;
     if(prime(b)){bp++;bSet.add(b)}
     if(prime(q)){qp++;qSet.add(q)}
     if(prime(n))np++;
     const est=n<2?null:(logIntegral(n)-logIntegral(Math.sqrt(n))/2)/n;
     data.push({n,b,q,np,bp,qp,bn:bSet.size,qn:qSet.size,series:[bSet.size/(n+1),bp/(n+1),qSet.size/(n+1),qp/(n+1),n?np/n:null,est]})
   }
   return data
 }
 function compute(s){
   if(s.kind==='space'){
     const g=geometry(s);
     if(s.transitions){
       let prev;
       const counts={'11':0,'15':0,'51':0,'55':0};
       for(const p of g.data){
         if(p.prime&&p.n>=5){
           if(prev)counts[String(prev%6)+p.n%6]++;
           prev=p.n
         }
         p.counts={...counts}
       }
     }
     return g
   }
   if(s.kind==='density')return {data:density(s.N)};
   const data=[];
   if(s.kind==='fifths'){
     let seed=s.seed;
     const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
     let r=rand(),a=tau2*rand(),x=r*Math.cos(a),y=r*Math.sin(a);
     for(let n=1;n<=s.N;n++){
       const k=[7,11,3][Math.floor(3*rand())];
       x=(x+Math.cos(k*tau2/12))/2;y=(y+Math.sin(k*tau2/12))/2;
       data.push({n,x,y,k})
     }
   }
   if(s.kind==='ellipse'){
     const a=s.tilt*tau2/360;
     for(let n=0;n<s.N;n++){
       const t=tau2*n/(s.N-1),u=s.rp*Math.cos(a+t),v=s.rp*Math.sin(a+t);
       data.push({n,x:u+s.rq*Math.cos(a-t),y:v+s.rq*Math.sin(a-t),u,v})
     }
   }
   if(s.kind==='factor'){
     const type=s.dot?'s_dot_n':'s_n';
     const base=computeFactorizationCoordinatesJS(s.N,type,s.mod,1,true);
     for(let n=1;n<=s.N;n++){
       const re=base.u_base[n-1],im=base.v_base[n-1];
       data.push({n,x:s.part==='plane'?re:n,y:s.part==='plane'?im:s.part==='real'?re:Math.hypot(re,im),re,im,prime:prime(n)})
     }
   }
   if(s.kind==='dirichlet')for(let n=1;n<=s.N;n++){
     const a=-Math.log(n)*tau2*n/s.period,r=n**(-s.sigma);
     data.push({n,x:r*Math.cos(a),y:r*Math.sin(a)})
   }
   if(s.kind==='sample')for(let n=0;n<s.N;n++)data.push({n,x:n,y:Math.cos(tau2*s.frequency*n/s.fs),z:Math.sin(tau2*s.frequency*n/s.fs)});
   if(s.kind==='difference'){
     let seq=Array.from({length:s.N},(_,i)=>mod(s.step*i,13));
     for(let j=0;j<s.order;j++)seq=seq.slice(1).map((v,i)=>v-seq[i]);
     seq.forEach((y,i)=>data.push({n:i+s.order,x:i+s.order,y}))
   }
   let xmin=0,xmax=0,ymin=0,ymax=0;
   for(const {x,y} of data){xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y)}
   return {data,xmin,xmax,ymin,ymax}
 }
 function draw(cv,s,g,end,v,probe){
   const {ctx:c,w,H}=render(cv);
   if(!w||!H)return;
   c.lineJoin='round';c.font='11px Inter, sans-serif';
   const point=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,tau2);c.fillStyle=fill;c.fill()};
   const line=(x,y,X,Y,color='#464a50',width=1)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
   const text=(t,x,y,color='#a6acb5')=>{c.fillStyle=color;c.fillText(t,x,y)};
   const {data}=g;
   if(s.kind==='density'){
     const X=n=>40+(w-63)*Math.log10(n)/Math.log10(s.N);
     const Y=n=>12+(H-52)*(1-n);
     for(let k=0;k<=5;k++){
       const y=Y(k/5);line(36,y,w-16,y,'#22272c');text((k/5).toFixed(1),8,y+4)
     }
     for(let n=1;n<=s.N;n*=10){
       const x=X(n);line(x,10,x,H-36,'#22272c');text(number(n),x-12,H-17)
     }
     for(let j=0;j<6;j++){
       if(!s.show[j])continue;
       c.strokeStyle=colors[j];c.lineWidth=1.55;c.setLineDash(j===4?[4,3]:j===5?[2,3]:[]);
       c.beginPath();
       let last=-1;
       for(let n=2;n<=end;n++){
         const x=X(n);if(x-last<.24&&n<end)continue;
         c.lineTo(x,Y(data[n].series[j]));last=x
       }
       c.stroke();c.setLineDash([])
     }
     const n=clamp(probe,1,end);line(X(n),12,X(n),H-38,'#ffffff91');
     for(let i=0;i<6;i++)if(s.show[i]&&data[n].series[i]!=null)point(X(n),Y(data[n].series[i]),3,colors[i]);
     g.toPoint=e=>Math.round(Math.pow(s.N,clamp((e.offsetX-40)/(w-63),0,1)));
     return
   }
   const wide=s.kind==='sample'||s.kind==='difference'||(s.kind==='factor'&&s.part!=='plane');
   let x0=w/2+v.dx,y0=H/2+v.dy,scale=Math.min(w,H)*.4*v.zoom;
   if(s.kind==='ellipse')scale/=(s.rp+s.rq);
   if(s.kind==='factor'&&!wide)scale/=Math.max(-g.xmin,g.xmax,g.ymax,-g.ymin,1);
   let sx=scale,sy=scale;
   if(wide){
     const lo=Math.min(-.01,g.ymin,s.kind==='sample'?-1:0),hi=Math.max(.01,g.ymax,s.kind==='sample'?1:0);
     sx=(w-66)*v.zoom/Math.max(1,s.N-1);sy=(H-88)*v.zoom/Math.max(1,hi-lo);
     x0=40+v.dx;y0=H-45+lo*sy+v.dy
   }
   const X=x=>x0+sx*x,Y=y=>y0-sy*y;
   if(wide){
     for(let i=0;i<6;i++){
       const x=Math.round(i*(s.N-1)/5);line(X(x),22,X(x),H-39,'#1a1d20');text(x,X(x)-5,H-15)
     }
     const diff=Math.max(1,Math.ceil((g.ymax-g.ymin)/7));
     for(let y=Math.floor(g.ymin);y<=Math.max(1,g.ymax)+1e-6;y+=diff){line(35,Y(y),w-14,Y(y),'#24272d');text(y,8,Y(y)+3)}
     text('n',w-17,H-14)
   }else{
     line(0,y0,w,y0,'#22272c');line(x0,0,x0,H,'#22272c');
     text('Re',w-24,y0-5);text('Im',x0+7,16)
   }
   const ring=(x,y,r,color)=>{c.strokeStyle=color;c.lineWidth=1;c.beginPath();c.arc(x,y,r,0,tau2);c.stroke()};
   if(s.kind==='fifths'||s.kind==='factor'&&!wide)ring(x0,y0,scale,'#414954');
   if(s.kind==='fifths'){
     const labels=['A','D','G','C','F','B♭','E♭','A♭','D♭','G♭','B','E'];
     for(let i=0;i<12;i++){
       const x=Math.cos(tau2*i/12),y=Math.sin(tau2*i/12),active=[3,7,11].includes(i);
       point(X(x),Y(y),active?6:3,'hsl('+30*i+' 90% 60%)');
       text(labels[i],X(x*1.12)-5,Y(y*1.12)+4,active?'white':'#9da7b0')
     }
   }
   if(s.kind==='sample'){
     c.beginPath();c.strokeStyle='#cfeeff44';c.lineWidth=1;
     for(let j=0;j<=3*w;j++){
       const n=j/(3*w)*(end-1);
       c.lineTo(X(n),Y(Math.cos(tau2*s.frequency*n/s.fs)))
     }
     c.stroke()
   }
   const selected=data[end-1];
   if(s.kind==='ellipse'){
     const a=s.tilt*tau2/360,f=2*Math.sqrt(s.rp*s.rq);
     for(const sign of [-1,1]){
       const x=X(sign*f*Math.cos(a)),y=Y(sign*f*Math.sin(a));
       line(x-5,y-5,x+5,y+5,'white');line(x-5,y+5,x+5,y-5,'white')
     }
     ring(x0,y0,s.rp*scale,'#26434f');ring(X(selected.u),Y(selected.v),s.rq*scale,'#56384c');
     line(x0,y0,X(selected.u),Y(selected.v),colors[0],1.8);line(X(selected.u),Y(selected.v),X(selected.x),Y(selected.y),colors[1],1.8)
   }
   if(s.links||s.trail||['ellipse','sample','difference','dirichlet'].includes(s.kind)){
     c.beginPath();c.lineWidth=s.kind==='ellipse'?2:1;
     c.strokeStyle=s.kind==='ellipse'?colors[4]:s.kind==='difference'?colors[0]:'#c9edff37';
     for(let i=0;i<end;i++)c.lineTo(X(data[i].x),Y(data[i].y));c.stroke()
   }
   const pos=[],slots=new Map();
   for(let i=0;i<end;i++){
     const p=data[i],x=X(p.x),y=Y(p.y);let color;
     if(s.kind==='factor')color=p.prime?(p.n%6===1?'#ffe666':'#ff659a'):'hsl('+(p.n%6)*60+' 70% 64%)';
     else color='hsl('+(s.kind==='fifths'?p.k*30:i*300/end)+' 98% 64%)';
     if(s.kind==='sample'){point(x,Y(p.z),3,colors[1]);color=colors[0]}
     if(s.kind!=='ellipse')point(x,y,p.prime?3.5:end>1000?1.35:end>200?1.85:3.2,color);
     pos.push({x,y,n:p.n});
     if(s.labels&&end<=600){
       const key=Math.round(x/18)+','+Math.round(y/10);
       const i=slots.get(key)||0;slots.set(key,i+1);
       if(i<7)text(p.n,x+4,y-5-i*10,p.prime?color:'#abb2bacc')
     }
   }
   const focus=s.kind==='factor'?data[Math.min(end,probe)-1]:selected;
   ring(X(focus.x),Y(focus.y),7,'white');
   g.toPoint=e=>pos.reduce((best,p)=>{
      const d=Math.hypot(e.offsetX-p.x,e.offsetY-p.y);
      return d<best.d?{n:p.n,d}:best
   },{d:Infinity,n:1}).n;
 }
 function factorInfo(s,p){
   const factors=getPrimeFactors(p.n),unique=[...new Set(factors)],exp=unique.map(k=>factors.filter(x=>x===k).length);
   const asSum=xs=>xs.map(x=>'\\omega^{'+x+'}').join('+')||'0';
   const tex=unique.map((k,i)=>k+(exp[i]>1?'^{'+exp[i]+'}':'')).join('\\cdot ')||'1';
   return TauMath.lines('n='+p.n+'='+tex,'s_{'+p.n+'}='+asSum(factors),'\\dot s_{'+p.n+'}='+asSum(unique),'\\ddot s_{'+p.n+'}='+asSum(unique.map((x,i)=>x**exp[i])))+
     '<div class="chart-read">'+(p.prime?'Prime':p.n===1?'Unit':'Composite')+' &nbsp; · &nbsp; '+h('('+[p.re,p.im].map(x=>+x.toFixed(5)).join(',')+')')+'</div>'
 }
 window.TauCharts={compute,draw,colors,densityKeys,factorInfo}
})();
