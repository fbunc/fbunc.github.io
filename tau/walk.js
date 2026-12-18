/* An independent copy of the actual laboratory runs each chapter. Only
   chapter numbers and IDs are exchanged. Parent experiments remain untouched. */
(() => {
 const {hash}=TauPlots;
 const chapters=[
  ['The first beat','Time struck the drum. Symbol drew a mark. Twelve more beats followed, and the fourteenth landed where the first had been.',
   'Bob counts thirteen places on the rim. Alice starts the counter at zero. After thirteen steps the direction returns.',
   'Z_n=e^{2\\pi i n/13}', 'Press Play. Pause at the thirteenth step. Which mark is about to be visited again?', 'Clock','clock'],
  ['A staircase of color','Symbol refused to erase the first round. Each time the drum came home, she laid the next ring a little farther out.',
   'One color remembers the index modulo thirteen. The radius changes by a fixed amount every thirteen beats. Height records its logarithm.',
   'r_n=0.05(1+\\lfloor n/13\\rfloor)', 'Tilt the wheel and follow one color from the center to the rim.', 'Explorer','Q01'],
  ['The missing downbeat','Time moved the clock by a golden turn. The colors still knew their names. The old meeting place kept slipping away.',
   'Thirteen beats bring a direction close to its starting point. Measure the remaining rotation. The color clock alone resets exactly.',
   '360^\\circ(13/\\varphi-8)\\approx12.40^\\circ', 'Look down from Top and then turn the plot. Compare the first and second visits of the same color.', 'Explorer','Q07'],
  ['The first Flower','Bob hung two mirrors from the rim. Alice exchanged the two axes. Eight paths rose together with one height.',
   'The Flower keeps the third coordinate fixed. Adding the opposite height gives sixteen branches. All signed orders give 48 operators.',
   '8\\longrightarrow16\\longrightarrow3!\\,2^3=48', 'Open the Explorer controls and change Flower to Wormhole, then Atom. Reset the scene to start again.', 'Explorer','flower'],
  ['Inside the atom','The next world could grow forever without reaching its own horizon. Every prime beat left a red thread to the next.',
   'In the bounded question the third coordinate equals the radius. Prime connections follow indices beginning at 2, 3 and 5.',
   'r_n=3-\\frac{2}{n+1},\\quad w_n=r_n', 'Scrub the prime chords into existence, then orbit the atom. Try changing the view below.', 'Explorer','bounded'],
  ['An atlas for the sky','Symbol gave each experiment an address. Now two travelers could return to the same sky, however differently they had turned their telescopes.',
   'A catalog ID records a finite configuration. Camera and styling are independent. Nearby cells show what changes when just one parameter moves.',
   'P_{\\rm joint}=\\operatorname{lcm}(a,M_c)', 'Choose two neighboring tiles. Rotate the selected atom, then open a recipe in Explorer.', 'Periodic table','table'],
  ['Numbers as chords','When the drum struck sixty, Alice heard four voices. Bob heard only three different pitches. Both were counting correctly.',
   'The integer 60 has two copies of the prime 2. Counting each occurrence or each distinct prime produces two different sums.',
   's_{60}=2\\omega^2+\\omega^3+\\omega^5', 'Set the integer probe to 60. Compare the full and distinct sums in the four plots.', 'Factorization','factor'],
  ['The neighbors answer','The drum fell silent. A mark survived only if the marks beside it kept the beat.',
   'Project a golden orbit onto a square grid. Life uses a synchronous local rule. A sequence of independent points has now become a starting state for a different system.',
   'B=\\{3\\},\\quad S=\\{2,3\\}', 'Step once. Predict the population before taking the second step. Use Reset to seed to replay.', 'Radial Life','life'],
  ['A world with depth','The inhabitants of Tau had always counted eight neighbors. Then someone knocked from above.',
   'Map the same sequence to a cubic grid. Each voxel has up to 26 neighbors. Coincident samples count as one living cell. The rule is an experiment in cellular automata.',
   '3^3-1=26', 'Start the simulation. Rotate the scene, try another seed, and compare the first generations.', 'Life 3D','life3d'],
  ['The drum becomes audible','Bob followed the gold thread with his finger. Alice gave each point a pitch. A prime struck the rim a little harder.',
   'The ordered guide gives 24 terms. The proposed pitch choices use the radius or the horizontal coordinate. Prime accents stay tied to the index.',
   'u_n=r_n\\cos(2\\pi n/T_0)', 'Press Play to hear the sequence. Compare Radius and Horizontal, then export a MIDI file.', 'MIDI Playground','midi'],
  ['Back to the notebook','At the end of the day, Time had a rhythm and Symbol had a page full of questions. They left room for another answer.',
   'The Big Drum is the story. The computed rotation preserves modulus under a phase shift. The physical analogies in the essay are imaginative interpretations.',
   'z_{n+k}=e^{ik\\theta}z_n', 'Read the source essay, explore the graph of linked notes or choose a saved experiment to continue.', 'Math Docs','docs']
 ];
 const root=$('walk'),guided=location.hash==='#guided'&&parent!==window;
 let step=0,ready=false,frame,action='scene',selected=0;
 const packet=type=>({tour:type,step,selected});
 function send(type){if(ready)frame.contentWindow.postMessage(packet(type),'*')}
 function useScene(i){
   const name=chapters[i][6];
   const guide=tau.figures.find(p=>p.id===name);
   if(guide)return tau.load(TauPlots.recipeFor(guide),chapters[i][0]);
   if(name==='clock'){
     const p={...INITIAL_PARAMS,active_curves:['A'],num_points:40,start_index:0,tau_index:'n',animation_fps:5,highlight_primes:false,M_c_color:13,T_o_period:13,scatter_size:9,use_custom_function:true,custom_r_function:'1',custom_theta_function:'2 * np.pi * n / 13',custom_wn_function:'0'};
     tau.load({parameters:p,camera:tau.top},'The thirteen-beat clock');tau.seek(13)
   }
   if(name==='flower')tau.load(TauPlots.recipeFor({...tau.figures.find(p=>p.id==='Q06'),stage:'Flower',N:94,lines:false}),'The first Flower');
   if(name==='bounded')tau.load({parameters:orbit(PHI,39,ATOM_CURVES,true)},'The bounded atom');
   if(name==='table')tau.tool('periodic','TAU-25446');
   if(name==='factor')tau.tool('factor',{N:360,To:10,type:'s_n'});
   if(name==='life'||name==='life3d'){tau.example('phi-39');tau.sendLife(name)}
   if(name==='midi'){tau.load({parameters:orbit(PHI,24,['A'])},'Twenty-four beats');tau.sendMidi()}
   if(name==='docs')tau.tool('docs','big-drum-manin')
 }
 if(guided){
   document.body.classList.add('guided','folded');
   window.addEventListener('message',e=>{
     if(e.source!==parent||!e.data?.tour)return;
     const {tour,step,selected}=e.data;
     if(tour==='pause'){
        tau.pause();tau.mse.pause();if(tau.spin)$('rotate').click();
        for(const f of $('tools').children)f.contentWindow.postMessage({tau:'sleep'},'*');
        return
     }
     if(tour==='resume'){window.dispatchEvent(new Event('resize'));return}
     tau.close();document.body.classList.remove('open-panel','focus');
     document.body.classList.add('folded');
     if(tour==='loop'||tour==='gold'){
       const turn=tour==='loop'?13/8:PHI;
       tau.load({parameters:{...INITIAL_PARAMS,active_curves:['A'],num_points:90,start_index:0,tau_index:'n',animation_fps:3,highlight_primes:false,M_c_color:13,T_o_period:turn,scatter_size:7,use_custom_function:true,custom_r_function:'1',custom_theta_function:'2 * np.pi * n / '+turn,custom_wn_function:'0'},camera:tau.top},tour==='loop'?'The 13-step drum':'The golden drum');
       tau.seek(14)
     }
     if(tour==='scene'&&Number.isInteger(step)&&chapters[step])useScene(step);
     if(tour==='archive'&&Number.isInteger(selected)&&TAU_DATA.views[selected]){
       const row=TAU_DATA.views[selected];tau.load(row,recordTitle(row));
       if(!row.parameters.active_curves.length)tau.notify('Empty saved selection. Use Show guide A to display a branch.')
     }
     if(tour==='library')tau.catalog('views')
   });
   tau.walk={open(){},pause(){}};
   return
 }
 function chapter(i){
   step=clamp(i,0,chapters.length-1);action='scene';hash('walk-'+(step+1));
   const [title,tauVoice,earth,math,task,tool]=chapters[step];
   const panel=$('walkPanel');panel.scrollTop=0;
   panel.innerHTML='<div><div class="walk-head"><span class="eyebrow">The Big Drum</span><span>'+String(step+1).padStart(2,'0')+' / '+chapters.length+'</span></div>'+
    '<div class="walk-gauge">'+chapters.map(([name],i)=>'<button class="'+(i<=step?'done':'')+'" data-beat="'+i+'" aria-label="'+name+'" title="'+name+'"></button>').join('')+'</div></div>'+
    '<select id="walkMenu" aria-label="Story chapter">'+chapters.map(([name],k)=>'<option value="'+k+'" '+(step===k?'selected':'')+'>'+(k+1)+' · '+name+'</option>').join('')+'</select>'+
    '<h1>'+title+'</h1><section><div class="eyebrow">Tau voice &nbsp; / &nbsp; Fiction</div><blockquote>'+tauVoice+'</blockquote></section>'+
    '<section><div class="eyebrow">Earth voice &nbsp; / &nbsp; Mathematics</div><p>'+earth+'</p>'+TauMath.lines(math)+'</section>'+
    '<p class="task"><strong>'+tool+'</strong><br>'+task+'</p>'+
    (step===4?'<button class="ghost" id="walkNested">Nested Universe · two rhythms ↗</button>':'')+
    (step===2?'<section><div class="eyebrow">The drum loop · 89 beats</div><div class="walk-turn"><button id="loop13" class="ghost">'+TauMath.html('T_0=13/8')+'</button><button id="gold13" class="ghost">'+TauMath.html('T_0=\\varphi')+'</button></div><p>Count a hit when the hand completes a lap. Both rhythms agree for the first 33 beats. At beat 34 the golden hand crosses first.</p></section>':'')+
    '<div class="walk-turn"><button id="walkBack" '+(!step?'disabled':'')+'>← Back</button><button id="walkReplay" class="ghost">Reset scene</button><button id="walkNext" class="solid">'+(step===chapters.length-1?'Restart':'Next')+' →</button></div>'+
    '<label>Try one of the 98 saved views<select id="walkView"><option value="">Choose an experiment…</option>'+TAU_DATA.views.map((row,k)=>'<option value="'+k+'">'+(k+1)+' · '+escapeHTML(TauMath.compact(recordTitle(row)))+'</option>').join('')+'</select></label>'+
    '<div class="walk-turn"><button id="walkGallery">Browse library</button><button id="walkSource">Read the story ↗</button></div><small>Adapted from the Big Drum essay and Tau manuscript. This session has its own playground. Download a recipe or save to the library to keep changes.</small>';
   for(const el of panel.querySelectorAll('[data-beat]'))el.onclick=()=>chapter(+el.dataset.beat);
   if(step===4)$('walkNested').onclick=()=>tau.tool('nested');
   if(step===2)for(const [id,kind] of [['loop13','loop'],['gold13','gold']])$(id).onclick=()=>{action=kind;send(action)};
   $('walkMenu').onchange=e=>chapter(+e.target.value);
   $('walkBack').onclick=()=>chapter(step-1);$('walkNext').onclick=()=>chapter((step+1)%chapters.length);
   $('walkReplay').onclick=()=>chapter(step);
   $('walkSource').onclick=()=>tau.tool('docs','big-drum-manin');
   $('walkGallery').onclick=()=>send('library');
   $('walkView').onchange=e=>{
     if(e.target.value==='')return chapter(step);
     selected=+e.target.value;action='archive';send(action);
     if(innerWidth<=800)frame.scrollIntoView({block:'start'})
   };
   send(action);root.scrollTop=0
 }
 tau.walk={
   open(payload){
     if(!frame){
       root.innerHTML='<aside class="walk-panel" id="walkPanel"></aside><iframe id="walkLive" title="Big Drum live playground" allow="fullscreen; autoplay; midi"></iframe>';
       frame=$('walkLive');frame.onload=()=>{ready=true;if(!root.hidden)send(action)};frame.src='CurveExplorer.html#guided';
       chapter((Number(payload)||1)-1)
     }else if(payload)chapter((Number(payload)||1)-1);
     else{hash('walk-'+(step+1));send('resume')}
   },
   pause(){send('pause')},get index(){return step},get length(){return chapters.length}
 }
})();
