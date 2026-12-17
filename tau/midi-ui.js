(()=>{
 const $=lab.el, rail=$('controls'),m=$('midi-content'), c=$('midi-controls'),fx=document.querySelectorAll('#midi-controls')[1];
 const pitch=$('midi-source'), banner=$('midi-session-banner'),layers=$('midi-layer-controls'), roll=$('midi-roll-wrap');
 const play=lab.make('div','playRow'), info=lab.make('div','rollHeader'), tools=lab.make('div','quick');
 const getButton=(fn)=>c.querySelector('button[onclick^="'+fn+'("]');
 const labels=(...ids)=>ids.map(id=>$(id)?.closest('label')).filter(Boolean);
 const factorN=rail.querySelector('#inp-n').parentElement,factorT=rail.querySelector('#inp-to').parentElement;
 const fallback=lab.button('Use factorization',()=>{
    stopMidiPlayback();tauExternal=null;tauPitchNames(false);banner.textContent='Integer factorization · N '+params.N+'  ·  T₀ '+params.To;
    recompute();buildMidiSequence();updateChoice()
 });
 const sourceNames=new Map();
 window.tauPitchNames=curve=>{
    const map={sn_re:'Horizontal · uₙ',sn_im:'Vertical · vₙ',sn_mag:'Radius · |Zₙ|',sn_phase:'Phase · arg Zₙ',sdot_re:'uₙ · layer 2',sdot_im:'vₙ · layer 2',sdot_mag:'Radius · layer 2',sdot_phase:'Phase · layer 2'};
    for(const select of [pitch,...layers.querySelectorAll('select[id$="-source"]')]){
       if(!sourceNames.has(select))sourceNames.set(select,[...select.options].map(o=>o.text));
       if(curve&&!select.querySelector('[value=tau_height]'))select.add(new Option('Height · wₙ','tau_height'));
       if(!curve)select.querySelector('[value=tau_height]')?.remove();
       [...select.options].forEach((opt,i)=>opt.text=curve?(map[opt.value]||opt.text):sourceNames.get(select)[i])
    }
    factorN.querySelector('input').disabled=factorT.querySelector('input').disabled=!!tauExternal;
    tools.hidden=!curve;
 };
 lab.clean(c);
 const extras=lab.midiOptions();
 play.append($('btn-midi-play'),getButton('stopMidiPlayback'), getButton('buildMidiSequence'));
 const imports=[...labels('midi-import-file','midi-session-import-file'),getButton('playImportedMidi')];
 const output=[...c.querySelectorAll('button[onclick^=download],button[onclick^=sendMidi]')];
 const pbutton=lab.button('Use Explorer sequence ↗',()=>lab.send('midiCurve'),'primary');
 const pitchGroup=lab.group('Pitch source',[pbutton,...labels('midi-source'),tools,lab.details('Integer inputs',[factorN,factorT,fallback])]);
 for(const [name,val] of [['Radius','sn_mag'],['Horizontal','sn_re'],['Height','tau_height']]){
    const b=lab.button(name,()=>{pitch.value=val;pitch.dispatchEvent(new Event('change',{bubbles:true}));buildMidiSequence()});b.dataset.pitch=val;tools.append(b)
 }
 const timing=lab.group('Rhythm',labels('midi-bpm','midi-subdiv','midi-velocity','midi-gate','midi-prime-accent','midi-prime-perc'));
 const direct=lab.make('label','demoSwitch');direct.innerHTML='<input type="checkbox" id="demoPitch"> Demo pitch mapping';
 const formula=lab.make('div','pitchFormula');tools.after(direct,formula);
 window.tauDirect=source=>tauExternal?.source==='curve_playground'&&$('demoPitch').checked&&['sn_mag','sn_re'].includes(source);
 direct.firstElementChild.onchange=()=>{stopMidiPlayback();buildMidiSequence();updateChoice()};
 const tone=lab.group('Instrument',labels('midi-instrument','midi-root','midi-scale'));
 const fxgroup=lab.details('Effects & hardware',[...labels('midi-fx-preset'),fx,...labels('midi-output-select'),...Array.from(c.querySelectorAll('button')).filter(b=>!b.hasAttribute('onclick')),extras]);
 const adv=lab.details('Range, mapping & precision',[...c.querySelectorAll('label')].filter(e=>!imports.includes(e)));
 const trans=lab.make('section','audioTools');
 trans.append(lab.details('Import MIDI or session',imports),lab.details('Export files & notes',output));
 const old=Array.from(rail.children);
 rail.replaceChildren(pitchGroup,tone,timing,adv,fxgroup);
 const hidden=lab.make('div');hidden.hidden=true;hidden.append(...old);rail.append(hidden);
 // Keep original event targets and the complete instrument / layer settings.
 const unused=Array.from(c.querySelectorAll('button')).filter(b=>!imports.includes(b)&&!output.includes(b));
 if(unused.length)adv.append(...unused);
 info.append(lab.make('h2','','Note roll'),play);
 m.replaceChildren(info,banner,roll,$('midi-scale-legend'),$('midi-summary'),trans,lab.details('Layers 2–4',[layers]));
 lab.drawer(rail,'MIDI Playground',m);
 const detail=lab.make('div','pitchRead');
 roll.after(detail);
 const describe=(index=0)=>{
   const step=midiState.timelineSteps[index<0?0:index];if(!step?.notes.length)return;
   const note=step.notes[0];
   detail.textContent='n = '+step.n+'   ·   '+note.note+'  ('+note.midi+')   ·   '+note.height+(note.isPrime?'   ·   Prime':'');
   detail.classList.toggle('prime',note.isPrime);
 };
 const showAt=e=>{if(!window.tauRoll)return;const i=Math.floor((e.offsetX-tauRoll.leftPad)/tauRoll.stepPx);if(i>=0)describe(i)};
 $('midi-roll-canvas').addEventListener('pointermove',showAt);
 $('midi-roll-canvas').addEventListener('click',showAt);
 window.tauReport=describe;
 const updateChoice=()=>{
   const mapped=!tools.hidden&&['sn_mag','sn_re'].includes(pitch.value);
   direct.hidden=!mapped;formula.hidden=!mapped||!$('demoPitch').checked;
   TauMath.set(formula,pitch.value==='sn_mag'?'60+12(r_n-2)':'66+4u_n');
   if(formula.lastChild?.nodeType!==Node.TEXT_NODE)formula.append(document.createTextNode(' · closest allowed note'));
   describe();

   for(const b of tools.children)b.classList.toggle('active',pitch.value===b.dataset.pitch);
 };
 window.tauPitchNames(tauExternal?.source==='curve_playground');
 if(!tauExternal)banner.textContent='Integer factorization · N '+params.N+'  ·  T₀ '+params.To;
 pitch.onchange=updateChoice; window.tauAfterSession=updateChoice;
 for(const input of [$('inp-n'),$('inp-to')])input.addEventListener('change',()=>{if(!tauExternal)banner.textContent='Integer factorization · N '+params.N+'  ·  T₀ '+params.To});
 
 const init=window.receiveTauSequence;
 window.receiveTauSequence=payload=>{init(payload);updateChoice()};
 lab.open=payload=>{
   if(payload?.sources){
      window.receiveTauSequence(payload);
      if(innerWidth<760)lab.hidePanel()
   }
   renderMidiRoll()
 };
 lab.sleep=stopMidiPlayback;
 const rollLegend=lab.make('div','pitchLegend','Orange marks accented primes. Select a note to inspect n.');
 detail.after(rollLegend);
 new ResizeObserver(()=>{if(roll.clientWidth)renderMidiRoll()}).observe(roll);
 renderMidiRoll();updateChoice();
})();

