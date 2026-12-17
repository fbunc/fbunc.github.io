// Every combination in the finite November Atlas grid.
const rotations=[['5/3',5/3],['8/5',8/5],['13/8',13/8],['21/13',21/13],['34/21',34/21],['55/34',55/34],['φ',PHI],['7',7]];
const cells=[];
for(const M of [1,5,13])for(const N of [10,13,100,200])for(const [label,T] of rotations)
 for(const mc of [5,13])for(const stage of ['Flower','Atom'])
   cells.push({id:'cell-'+cells.length,M,N,T,mc,stage,label,name:stage+' · '+label+' · N '+N+' · M '+M,parameters:atlasParams(T,N,M,mc,stage)});
const readStore=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)??'null')??fallback}catch{return fallback}};
const writeStore=(key,x)=>{try{localStorage.setItem(key,JSON.stringify(x));return true}catch{tau.close();tau.notify('Storage unavailable or full. Use Files to download JSON.');return false}};
const savedKey='tau.explorer.recipes.v1', starsKey='fbunc.views.favorites', labelsKey='fbunc.views.labels';
function recordTitle(row){
  return row.name||readStore(labelsKey,{})[row.file]||(row.file||'').replace(/^Counting_be_like__|^QUESTIONS_ABOUT_PRIMES__/,'').replace(/\.json$/,'').replaceAll('_',' ').replace(/\s+/g,' ').trim()
}
function parameterText(record){
   const p=recipe(structuredClone(record.parameters)),kind=p.tau_model||p.formula_set;
   const factor=kind==='Factorization in 2D', custom=p.use_custom_function && p.formula_set==="User's Formulas";
   const period=factor?p.factorization_To:p.T_o_period;
   const first=factor?Math.max(1,p.start_index||0):p.start_index||0;
   const {num,html,lines}=TauMath;
   const metadata=[
      ['Generator',escapeHTML(kind==='bounded'?'Bounded orbit':kind==='atlas'?'Tau stepped radius':kind)],
      ['Sequence',html('N='+num(p.num_points)+',\\;n='+num(first)+'\\ldots '+num(first+p.num_points-1))],
      ['Labels',factor||p.tau_index==='n'?html('n'):html('n+1')+' (legacy)']];
   if(kind==='Compass Numbers')metadata.push(['Filter',escapeHTML(p.compass_filter||'unfiltered')]);
   else if(kind==='Inspirational Formulas')metadata.push(['Dimension',html('D='+num(p.D_dimension))]);
   else metadata.push(['Turn',html('T_0='+(record.label?.includes('/')?record.label:num(period)))]);
   if(kind==='atlas'||(!custom&&kind==="User's Formulas"))metadata.push(['Growth',html('M='+num(p.M_r_update)+',\\;\\Delta r_0='+num(p.delta_r_initial))]);
   metadata.push(['Transforms',p.active_curves.length+' of 48'+(p.zn_curves?.length?' + '+p.zn_curves.length+' '+html('Z_n'):'')],
     ['Color',html('C_n='+(p.use_special_coloring?'('+num(p.color_a)+'n+'+num(p.color_b)+')':'n')+'\\bmod '+num(p.M_c_color))]);
   const fields=metadata.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'<dd class="inspect-equations">'+lines(...TauMath.model(p))+'</dd>';
   return '<dl>'+fields+'</dl><details><summary>Transform names</summary><p>'+escapeHTML([...p.active_curves,...(p.zn_curves||[])].join(', '))+'</p></details><details><summary>JSON · parameters &amp; display</summary><pre>'+escapeHTML(JSON.stringify(p,null,2))+'</pre></details><details><summary>Camera</summary><pre>'+escapeHTML(JSON.stringify(record.camera||tau.normal,null,2))+'</pre></details>';
}
function inspect(row){
   const p=row.parameters,el=$('inspect');
   el.innerHTML='<div class="eyebrow">Selected configuration</div><h3>'+escapeHTML(recordTitle(row))+'</h3><button class="solid" id="loadPick">'+icon('play')+'Open in Explorer</button>'+parameterText(row)+
     (row.file?'<small>'+escapeHTML(row.file)+'</small><button class="ghost" id="relabel">Rename locally</button>':'')+
     '<button id="exportConfig" class="ghost">Export recipe JSON</button>';
   $('loadPick').onclick=()=>tau.load(row,recordTitle(row));
   $('exportConfig').onclick=()=>saveAs(new Blob([JSON.stringify({version:'v6',parameters:recipe(structuredClone(p)),camera:row.camera||null,preset:row.preset||'Custom'},null,2)],{type:'application/json'}),'tau-recipe-'+Date.now()+'.json');
   if(row.file)$('relabel').onclick=()=>{
      const next=prompt('Label for this view in this browser',recordTitle(row));if(next===null)return;
      const labels=readStore(labelsKey,{});if(next.trim())labels[row.file]=next.trim();else delete labels[row.file];
      writeStore(labelsKey,labels);el.querySelector('h3').textContent=recordTitle(row);$('items').querySelector('.chosen strong').textContent=recordTitle(row)
   }
}
function renderGrid(){
   $('catalogTop').innerHTML='<div class="catalogfilters"><label>Transforms <select id="stageSet"><option value="Atom">Atom · 48</option><option value="Flower">Flower · 8 signs</option></select></label><label>Colors M꜀ <select id="mcSet"><option>13</option><option>5</option></select></label></div><div class="subhead">96 of 384 configurations · Δr = 0.05 · n begins at 1</div>';
   const rebuild=()=>{
     const choice=cells.filter(r=>r.stage===$('stageSet').value&&r.mc===+$('mcSet').value);
     $('items').innerHTML='<div class="matrix"><div class="stub">M / N</div>'+rotations.map(([n])=>'<b>'+n+'</b>').join('')+'</div>';
     const grid=$('items').firstChild;
     for(const r of choice){
       if(r.label==='5/3'){
         if(r.N===10)grid.insertAdjacentHTML('beforeend','<div class="span">M = '+r.M+' <span>· update radius every '+r.M+(r.M===1?' point':' points')+'</span></div>');
         grid.insertAdjacentHTML('beforeend','<b>N '+r.N+'</b>');
       }
       const btn=document.createElement('button');btn.className='tile';btn.title=r.name;btn.setAttribute('aria-label',r.name);
       const cv=document.createElement('canvas');cv.width=cv.height=122;thumbnail(cv,r.parameters);btn.append(cv);grid.append(btn);
       btn.onclick=()=>{grid.querySelector('.chosen')?.classList.remove('chosen');btn.classList.add('chosen');tau.selectedGrid=[r.N,r.M,r.label];inspect(r)};
       btn.ondblclick=()=>tau.load(r,r.name);
       if(String([r.N,r.M,r.label])===String(tau.selectedGrid||[13,1,'φ']))btn.click()
     }
   };
   $('stageSet').onchange=$('mcSet').onchange=rebuild;rebuild();
}
function renderRecords(group){
  const all=({examples:examples.slice(0,-1),views:TAU_DATA.views,recipes:readStore(savedKey,[]),integers:[examples.at(-1),...TAU_DATA.views.filter(r=>r.parameters.formula_set==='Factorization in 2D')]})[group];
  const stars=new Set(readStore(starsKey,[]));
  $('catalogTop').innerHTML='<div class="catalogfilters"><input type="search" placeholder="Find a name, formula, N, period…" aria-label="Find a view" id="searchViews">'+(group==='views'?'<select id="filterView" aria-label="View family"><option value="">All families</option><option value="fav">★ Favorites</option>'+[...new Set(all.map(r=>r.parameters.formula_set))].map(k=>'<option>'+escapeHTML(k)+'</option>').join('')+'</select>':'')+'</div><div class="subhead" id="found"></div>';
  const build=()=>{
    const query=$('searchViews').value.toLowerCase().trim(), filter=$('filterView')?.value;
    const displayed=all.filter(r=>{
       const p=r.parameters;
       if(filter==='fav'&&!stars.has(r.file)||filter&&filter!=='fav'&&filter!==p.formula_set)return false;
       return [recordTitle(r),r.file,p.tau_model,p.formula_set,'N='+p.num_points,'Mc='+p.M_c_color,'To='+(p.formula_set==='Factorization in 2D'?p.factorization_To:p.T_o_period),r.preset,p.custom_r_function,p.custom_theta_function,r.timestamp].join(' ').toLowerCase().includes(query)
    });
    $('found').textContent=displayed.length+' of '+all.length+' configurations';
    const root=$('items');root.innerHTML='';$('inspect').innerHTML='';
    if(!displayed.length)root.innerHTML='<p class="empty">'+(all.length?'No matches. Try a different filter.':'Use “Save to library” in the Explorer to store a new recipe on this device.')+'</p>';
    for(const row of displayed){
      const p=row.parameters, wrap=document.createElement('div');wrap.className='viewrow';
      const desc=(p.tau_model==='bounded'?'Bounded orbit':p.tau_model==='atlas'?'Tau steps':p.formula_set)+'   ·   N '+p.num_points+'   ·   '+p.active_curves.length+' curves · M꜀ '+p.M_c_color;
      const button=document.createElement('button');
      button.innerHTML='<strong>'+escapeHTML(recordTitle(row))+'</strong><small>'+escapeHTML(desc)+'</small>';
      button.onclick=()=>{root.querySelector('.chosen')?.classList.remove('chosen');wrap.classList.add('chosen');inspect(row)};
      button.ondblclick=()=>tau.load(row,recordTitle(row));
      wrap.append(button);
      if(row.file){
        const star=document.createElement('button');star.className='star';star.setAttribute('aria-label','Toggle favorite');star.textContent=stars.has(row.file)?'★':'☆';
        star.onclick=()=>{
          if(stars.has(row.file))stars.delete(row.file);else stars.add(row.file);
          writeStore(starsKey,[...stars]);star.textContent=stars.has(row.file)?'★':'☆';
          if(filter==='fav')build()
        };
        wrap.append(star)
      }
      root.append(wrap);
    }
    root.querySelector('button')?.click()
  };
  $('searchViews').oninput=build;if($('filterView'))$('filterView').onchange=build;build();
}
Object.assign(tau,{
 catalog(group='atlas'){
   const tabs={atlas:'Tau grid',examples:'Other families',views:'98 saved views',recipes:'My library',integers:'Factorization'};
   const descriptions={
    atlas:'Columns change T₀. Rows change N and M. The grid enumerates the 384 combinations of the Atlas bounds, including both color moduli and transform sets.',
    examples:'Explore bounded prime orbits, stepped radii, dimensional sequences and compass curves. Choose a row to inspect the generator.',
    views:'Archived v6 configurations include styles and cameras. Favorites and alternate titles are local to this browser.',
    recipes:'Your named configurations stay in this browser. Download a JSON file to keep a portable copy.',
    integers:'Integer factorization uses prime factors as inputs. These examples form a separate collection from the geometric grid.'};
   this.modal('View library','Tau · Catalog','<div class="switcher subnav">'+Object.entries(tabs).map(([k,t])=>'<button class="'+(k===group?'selected':'')+'" data-section="'+k+'">'+t+'</button>').join('')+'</div><div class="catalogBody"><div class="catalogMain"><p>'+descriptions[group]+'</p><div id="catalogTop"></div><div id="items"></div></div><section id="inspect"></section></div>','libraryModal');
   $('inside').querySelectorAll('[data-section]').forEach(btn=>btn.onclick=()=>this.catalog(btn.dataset.section));
   if(group==='atlas')renderGrid();else renderRecords(group)
 },
 saveDialog(){
   const p=structuredClone(currentParams);p.zn_curves=getActiveZnCurves().map(t=>t.name);
   const state={version:'v6',parameters:p,camera:this.getCamera(),preset:presetDropdown.value,timestamp:new Date().toISOString()};
   this.modal('Save to library','New local recipe','<form id="create"><label for="localName">Recipe name</label><input required maxlength="100" id="localName"><p>Each save creates a new copy in this browser. The recipe stores the formulas, parameters and selected transforms. Use Files to keep the full sampled coordinates.</p><label><input type="checkbox" id="keepCamera" checked> Include this camera</label><button class="solid">Save new recipe</button></form>'+parameterText(state),'saveModal');
   $('localName').value=this.viewName;$('localName').select();
   $('create').onsubmit=e=>{
      e.preventDefault();
      const name=$('localName').value.trim();if(!name)return;
      if(!$('keepCamera').checked)state.camera=null;
      const all=readStore(savedKey,[]);
      all.unshift({...state,name,id:'local-'+Date.now()+'-'+Math.random().toString(36).slice(2)});
      if(writeStore(savedKey,all)){this.close();this.notify('Saved “'+name+'” in Library → My library.')}
   }
 },
 sourceNotes(){
   this.modal('The geometry of counting','Research notes','<div class="source"><button class="doclink" id="mseGuided">Original MSE question · interactive study ↗</button><h3>Bounded prime orbits</h3><p>In Math Stack Exchange question 5119904 the guide is $Z_n=r_n e^{2\\pi i n/T_0}$, with $r_n=2+\\frac{n-1}{n+1}$ and $w_n=r_n$. The presets begin at n = 1. Red links join consecutive prime indices.</p><div class="gridtwo"><button data-direct="top-6">Guide A · 6</button><button data-direct="top-phi">Guide A · φ</button><button data-direct="orbit-6">Atom · 6</button><button data-direct="orbit-phi">Atom · φ</button></div><button class="doclink" data-doc="archive-prime-frequency-plots">Original question, 19 plots &amp; self-answer ↗</button><button class="doclink" data-doc="mse-2026">Playing with bounded logs and prime orbits ↗</button><h3>Tau · stepped radius</h3><p>The Atlas starts at n = 1 with $r_n=\\Delta r_0 \\lceil n/M\\rceil$ and $w_n=\\log_2 r_n$. The original Explorer uses $\\Delta r_0(\\lfloor n/M\\rfloor + 1)$ from n = 0. Eight signed copies in one coordinate order form the Atlas flower. The original Flower A–H remains available separately.</p><button class="doclink" data-direct="steps">Open the stepped atom ↗</button><h3>Integer factorization</h3><button class="doclink" data-doc="periodic-table-for-numbers">A periodic table for numbers ↗</button></div>');
   TauMath.auto($('inside').querySelector('.source'));$('mseGuided').onclick=()=>tau.tool('mse','Q01');
   $('inside').querySelectorAll('[data-direct]').forEach(b=>b.onclick=()=>this.example(b.dataset.direct));
   $('inside').querySelectorAll('[data-doc]').forEach(b=>b.onclick=()=>this.tool('docs',b.dataset.doc))
 }
});
bind('live2',()=>tau.sendLife('life'));bind('live3',()=>tau.sendLife('life3d'));

