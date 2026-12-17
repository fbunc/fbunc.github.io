// The suite hosts each lab in its own document to retain the independent engines and state.
const lab={
 app:document.body.dataset.app, el:id=>document.getElementById(id),
 make(tag,cls='',text=''){const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=text;return e},
 button(text,fn,cls=''){const e=this.make('button',cls,text);e.type='button';e.onclick=fn;return e},
 send(tau,payload){if(parent!==window)parent.postMessage({tau,payload},'*');else location.href='../CurveExplorer.html#'+(tau==='example'?payload:tau)},
 open(){},sleep(){},
 download(data,name){const link=this.make('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)},
 drawer(rail,title,view){
    if(!rail)return;
    rail.classList.add('rail');
    const head=this.make('div','railhead');
    head.append(this.make('h1','',title),this.button('×',()=>this.hidePanel(),'hidepanel'));
    head.lastChild.title='Hide controls';head.lastChild.setAttribute('aria-label','Hide controls');
    rail.prepend(head);
    const b=this.button('☰  Controls',()=>{document.body.classList.remove('hide-panel');document.body.classList.add('show-panel');this.resize()},'showpanel');
    b.setAttribute('aria-label','Show controls');view.append(b);
    document.addEventListener('keydown',ev=>{if(ev.key==='Escape')this.hidePanel()});
    document.addEventListener('click',ev=>{if(innerWidth<760&&!rail.contains(ev.target)&&!b.contains(ev.target))document.body.classList.remove('show-panel')});
 },
 hidePanel(){document.body.classList.remove('show-panel');if(innerWidth>=760)document.body.classList.add('hide-panel');this.resize()},
 resize(){requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))},
 group(title,items=[],className=''){
    const group=this.make('section','block '+className);group.append(this.make('h3','caption',title),...items);return group
 },
 details(title,items=[]){
    const d=this.make('details','extra');d.append(this.make('summary','',title),...items);return d
 },
 clean(node){
    const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
    let n;while(n=walker.nextNode())n.textContent=n.textContent.replace(/[🎹📷💾📘🧪🎲🗑🎨🖼📐🧩🌈🧊🚀️]/gu,'').replace(/^\s+([^\s])/,'$1')
 },
 notice(text){
   let e=document.getElementById('labStatus');
   if(!e){e=this.make('div');e.id='labStatus';e.role='status';document.body.append(e)}
   e.textContent=text;e.hidden=false;clearTimeout(this.timer);this.timer=setTimeout(()=>e.hidden=true,3900)
 },
 midiOptions(){
   const out=this.el('midi-output-select');
   out.parentElement.after(this.button('Connect MIDI output',()=>initWebMidi()));
   const label=this.make('label');label.innerHTML='<input type="checkbox" id="online-samples"> Allow online instrument samples';
   return label;
 }
};
window.addEventListener('message',e=>{
 if(parent===window||e.source!==parent)return;
 if(e.data?.tau==='sleep')lab.sleep();
 if(e.data?.tau==='open'){lab.open(e.data.payload);lab.resize()}
});

