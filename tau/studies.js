// The zero-based studies use Laboratory v1.2's step rule. The Atlas separately starts at 1.
(() => {
  const {html:h,num}=TauMath;
  const stepped=(N,T,M,mc,dr,all)=>({
    ...INITIAL_PARAMS,formula_set:"User's Formulas",tau_index:'n',start_index:0,
    num_points:N,T_o_period:T,M_r_update:M,M_c_color:mc,delta_r_initial:dr,
    active_curves:all?ATOM_CURVES:['A'],scatter_size:all?(N>100?2.1:4.3):6,
    line_between_dots:!all,line_width:1,highlight_primes:false,prime_lines:false,animation_fps:18
  });
  const periods=[3,13,PHI,Math.SQRT2].map((t,i)=>({
    id:'compare-'+['three','thirteen','phi','sqrt2'][i],name:'Angular study · '+['3','13','φ','√2'][i],parameters:stepped(200,t,1,13,.05,false)
  }));
  const counts=[10,11,13].map(n=>({id:'compare-n'+n,name:'Linear radius · N '+n,parameters:stepped(n,PHI,1,5,1,true)}));
  const mirror={id:'compare-260',name:'48 mirrors · Δr = 1 (inferred)',parameters:stepped(260,PHI,13,13,1,true)};
  examples.splice(-1,0,...periods,...counts,mirror);
  const groups=[
    ['Angle',periods,'A single guide. The first two directions repeat every 3 and 13 terms. The radius keeps growing.', 'M=1,\\quad M_c=13,\\quad N=200,\\quad r_n=0.05(n+1)'],
    ['Number of terms',counts,'All 48 transforms with the provisional linear radius shown in the comparison. Only the number of terms changes.', 'T_0=\\varphi,\\quad M_c=5,\\quad r_n=n+1'],
    ['48 mirrors',[mirror],'Illustrative reconstruction. The caption specifies the turn, count and two moduli. A unit radial increment gives the approximate scale of the picture. It was not specified in the caption.', 'N=260,\\quad T_0=\\varphi,\\quad M=M_c=13,\\quad r_n=1+\\lfloor n/13\\rfloor']
  ];
  const coordinates=({parameters:p})=>{
    const d=computeUserCoordinatesJS(p.num_points,p.M_r_update,p.delta_r_initial,p.T_o_period,false,'','','',0);
    const ts=transforms.filter(t=>p.active_curves.includes(t.name));
    const points=[];
    for(const n of d.n_array)for(const t of ts){
      const xyz=t.func(d.u_base[n],d.v_base[n],d.w_base[n],n,n);
      points.push([...xyz,360*(n%p.M_c_color)/p.M_c_color]);
    }
    return points;
  };
  function compare(group=0){
    const [label,states,note,params]=groups[group];
    const names=groups.map(([n],k)=>'<button data-study="'+k+'" class="'+(group===k?'selected':'')+'">'+n+'</button>').join('');
    tau.modal('Compare plots','Tau · Zero-based sequences',
     '<div class="study-controls"><div class="switcher">'+names+'</div><button class="ghost" id="studyReset">Reset angle</button></div>'+
     '<section class="study-legend">'+h(params)+h('n=0,\\ldots,N-1,\\quad Z_n=r_ne^{2\\pi in/T_0},\\quad w_n=\\log_2 r_n')+'</section>'+
     '<p class="study-note">'+note+' Drag a plot to rotate all panels.</p><div id="studyGrid" class="cols'+states.length+'"></div>','study-dialog');
    let yaw=.65,elev=.4,start=null;
    const boards=[];
    for(const el of document.querySelectorAll('[data-study]'))el.onclick=()=>compare(+el.dataset.study);
    for(const row of states){
      const p=row.parameters,points=coordinates(row);
      const section=document.createElement('section');
      const title=group===1?'N='+p.num_points:'T_0='+num(p.T_o_period);
      const desc=group===0?(Number.isInteger(p.T_o_period)?'Rational':'Irrational'):group===1?(p.num_points*48)+' point instances':'12,480 point instances';
      section.innerHTML='<div class="study-title">'+h(title)+'<span>'+desc+'</span><button>Open in Explorer ↗</button></div>';
      const cv=document.createElement('canvas');cv.tabIndex=0;cv.setAttribute('aria-label',row.name+', drag to turn or use arrow keys');
      section.append(cv);$('studyGrid').append(section);
      boards.push({cv,points,p});
      section.querySelector('button').onclick=()=>{tau.load(row);tau.camera(camera())};
      cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);start=e};
      cv.onpointermove=e=>{if(!start)return;yaw+=(start.clientX-e.clientX)*.009;elev=clamp(elev+(e.clientY-start.clientY)*.009,-1.56,1.56);start=e;paint()};
      cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>start=null;
      cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=({ArrowLeft:.1,ArrowRight:-.1}[e.key]||0);elev=clamp(elev+({ArrowUp:.1,ArrowDown:-.1}[e.key]||0),-1.56,1.56);paint()}}
    }
    const bound=boards.reduce((r,b)=>b.points.reduce((r,[x,y,z])=>Math.max(r,Math.hypot(x,y,z)),r),1);
    function camera(){
      return {eye:{x:2.3*Math.cos(yaw)*Math.cos(elev),y:2.3*Math.sin(yaw)*Math.cos(elev),z:2.3*Math.sin(elev)},up:{x:0,y:0,z:1},center:{x:0,y:0,z:0}};
    }
    function paint(){
      const a=Math.sin(yaw),b=Math.cos(yaw),c=Math.sin(elev),d=Math.cos(elev);
      for(const {cv,points,p} of boards){
        const w=cv.clientWidth,H=cv.clientHeight;if(!w||!H)continue;
        const ratio=Math.min(2,devicePixelRatio||1);cv.width=w*ratio;cv.height=H*ratio;
        const ctx=cv.getContext('2d');ctx.scale(ratio,ratio);
        const s=.46*Math.min(w,H)/bound;
        const project=([x,y,z,hue])=>[w/2+s*(-a*x+b*y),H/2-s*(d*z-c*(b*x+a*y)),d*(b*x+a*y)+c*z,hue];
        ctx.fillStyle='black';ctx.fillRect(0,0,w,H);
        for(const [i,name] of ['u','v','w'].entries()){
          const xyz=[0,0,0];xyz[i]=bound*.95;const [x,y]=project(xyz);
          ctx.beginPath();ctx.moveTo(w-x,H-y);ctx.lineTo(x,y);ctx.strokeStyle='#31363c';ctx.stroke();ctx.fillStyle='#ccd2d9';ctx.font='italic 13px serif';ctx.fillText(name,x+3,y-3);
        }
        const pts=points.map(project);
        if(p.line_between_dots){
          ctx.strokeStyle='rgba(180,195,211,.33)';ctx.lineWidth=.8;ctx.beginPath();
          for(const [x,y] of pts)ctx.lineTo(x,y);
          ctx.stroke();
        }
        const size=points.length>1000?1.1:points.length>300?2.25:2.55;
        for(const [x,y,z,hue] of pts.sort((a,b)=>a[2]-b[2])){
          ctx.fillStyle='hsl('+hue+',96%,61%)';ctx.globalAlpha=clamp(.91+.22*z/bound,.50,1);
          ctx.beginPath();ctx.arc(x,y,size,0,2*Math.PI);ctx.fill();
        }
      }
    }
    $('studyReset').onclick=()=>{yaw=.65;elev=.4;paint()};
    tau.studyObserver?.disconnect();tau.studyObserver=new ResizeObserver(paint);tau.studyObserver.observe($('studyGrid'));paint();
  }
  $('dialog').addEventListener('close',()=>tau.studyObserver?.disconnect());
  $('compareStud').onclick=()=>compare();
  tau.compare=compare;
  const initial=()=>{if(location.hash==='#compare')compare()};
  window.addEventListener('hashchange',initial);window.addEventListener('DOMContentLoaded',initial);
})();

