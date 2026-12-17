(()=>{
 const $=lab.el,sidebar=document.querySelector('aside'),main=document.querySelector('main'), nav=$('doc-nav'), article=$('article');
 sidebar.querySelector('h1').hidden=true;
 const input=lab.make('input','docSearch');input.placeholder='Search notes and formulas';input.type='search';input.setAttribute('aria-label','Search notes and formulas');
 const pin=lab.make('div','pinned');
 for(const [title,slug] of [['Numerical atoms','archive-prime-frequency-plots'],['Bounded logs','mse-2026'],['Integers','periodic-table-for-numbers']]){
   pin.append(lab.button(title,()=>openDoc(slug)));
 }
 sidebar.prepend(input,pin);
 lab.drawer(sidebar,'Math Docs',main);
 $('btn-view-reader').textContent='Reader';$('btn-view-graph').textContent='Graph';
 $('btn-admin').textContent='Edit';$('btn-export').textContent='Export';$('btn-import').textContent='Import';$('btn-reset').textContent='Reset';
 const font=lab.make('div','typeSize');
 const resize=(delta)=>{const p=Math.max(13,Math.min(24,parseFloat(getComputedStyle(article).fontSize)+delta));article.style.fontSize=p+'px'};
 font.append(lab.button('A−',()=>resize(-1)),lab.button('A+',()=>resize(1)));
 document.querySelector('.view-toggle').append(font);
 function openDoc(slug){
   if(location.hash==='#'+slug)loadDoc(slug);
   else location.hash=slug;
   if(innerWidth<760)lab.hidePanel()
 }
 input.oninput=()=>{
    const q=input.value.toLowerCase().trim();
    for(const el of nav.children){
      if(!el.dataset.slug){el.hidden=!!q;continue}
      const file=realDocs().find(d=>d.slug===el.dataset.slug)?.file;
      el.hidden=!((el.innerText+' '+(TAU_NOTES[file]||'')).toLowerCase().includes(q))
    }
 };
 nav.addEventListener('click',e=>{if(e.target.closest('a')&&innerWidth<760)lab.hidePanel()});
 const original='archive-prime-frequency-plots';
 window.tauArticle=slug=>{
   article.querySelector('.docLab')?.remove();
   const band=lab.make('div','docLab');
   const demo=(title,id)=>lab.button(title+' ↗',()=>lab.send('example',id));
   if([original,'mse-2026','mse-2026-copy'].includes(slug)){
      band.append(lab.make('span','caption','Reproduce'),demo('Guide A · 6','top-6'),demo('Guide A · φ','top-phi'),demo('Atom · 6','orbit-6'),demo('φ · 39','phi-39'),demo('φ · 1,000','orbit-phi'));
      if(slug===original){
         const answer=[...article.querySelectorAll('h2')].find(e=>e.textContent.includes('Answers'));
         if(answer){
            const factors=lab.make('div','docLab');
            factors.append(lab.make('span','caption','Self-answer'),lab.button('Compare sₙ and ṡₙ in 2D ↗',()=>lab.send('factor')),demo('sₙ · 10','factor-10'));answer.after(factors)
         }
         if(answer)band.append(lab.button('Self-answer ↓',()=>answer.scrollIntoView({block:'start'})));
         for(const el of article.querySelectorAll('img'))if(el.parentElement.tagName==='A'){el.parentElement.href=el.src;el.parentElement.target='_blank';el.parentElement.rel='noopener'}
      }
   }else if(slug==='periodic-table-for-numbers'||slug==='why-mod-10')band.append(lab.button('Inspect integer factors ↗',()=>lab.send('factor')),demo('sₙ in Explorer','factor-10'));
   else if(!slug?.includes('life'))band.append(demo('Open stepped radius','steps'),demo('Open bounded orbit','phi-39'));
   const main=['main-question','irrational-periods'].includes(slug), reply=['main-answer','irrational-periods-self-answer'].includes(slug);
   const replay=id=>lab.button('Interactive · '+id+' ↗',()=>{if(parent===window)location.href='../CurveExplorer.html#mse-'+id;else lab.send('mse',id)},'doc-replay');
   if(slug==='big-drum-manin')band.prepend(lab.button('Big Drum walkthrough ↗',()=>lab.send('tool','walk')));
   if(main||reply||slug===original){
     band.prepend(replay(main?'Q01':reply?'A01':'P01'));
     const figures=[...article.querySelectorAll('img, a')].filter(el=>el.tagName==='IMG'||el.textContent==='View original illustration online ↗');
     figures.forEach((el,i)=>{
       const id=(main?'Q':reply?'A':i<13?'P':'S')+String(!main&&!reply&&i>=13?i-12:i+1).padStart(2,'0');
       (el.closest('a')||el).after(replay(id))
     })
   }
   if(band.children.length)article.prepend(band);
   for(const link of article.querySelectorAll('a[href^=http]')){link.target='_blank';link.rel='noreferrer'}
 };
 if(article.querySelector('h1')&&!article.querySelector('.docLab'))window.tauArticle(location.hash.slice(1)||original);
 lab.open=slug=>{if(typeof slug==='string')openDoc(slug);if(document.body.classList.contains('graph-view'))requestAnimationFrame(renderGraph)};
})();

