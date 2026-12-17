/* One local TeX renderer for notes, modal explanations and dynamic controls.
   Code and data are never read back from rendered expressions. */
(() => {
  'use strict';
  const raw=String.raw, failures=[];
  const clean=tex=>String(tex).trim()
    .replace(/\\mspace\{([-\d.]+)mu\}/g,'\\mkern$1mu ')
    .replace(/\\overset\{¯\}/g,'\\overline').replace(/\\overset\{˙\}/g,'\\dot')
    .replace(/\\overset\{¨\}/g,'\\ddot').replace(/(?<![A-Za-z])\{(Re|Im)\}\(/g,'\\operatorname{$1}(').replace(/≢/g,'\\not\\equiv ').replace(/¯/g,'\\bar{}')
    .replace(/\\begin\{align\*\}/g,'\\begin{aligned}').replace(/\\end\{align\*\}/g,'\\end{aligned}')
    .replace(/(?<![a-zA-Z\\])(sin|cos|tan|log|exp)(?=[_([])/g,'\\$1');
  const escape=s=>String(s).replace(/[\\{}$%&#_^~]/g,x=>({'\\':'\\backslash ','^':'\\textasciicircum{}','~':'\\textasciitilde{}'}[x]||'\\'+x));
  function html(src,display=false){
    const tex=clean(src);
    try{
      return katex.renderToString(tex,{displayMode:display,trust:false,throwOnError:true,strict:'ignore',maxExpand:1200,output:'htmlAndMathml'});
    }catch(error){
      failures.push({tex,message:error.message});
      const t=document.createElement('span');t.className='math-problem';
      t.textContent='Incomplete expression · check the source';t.title=error.message;
      return t.outerHTML;
    }
  }
  function set(el,tex,display=false){
    if(!el)return;
    const code=(display?'d':'i')+tex;
    if(el._mathCode===code&&el.querySelector('.katex'))return;
    el.innerHTML=html(tex,display);el._mathCode=code
  }
  const lines=(...items)=>items.filter(Boolean).map(t=>'<div class="math-line">'+html(t)+'</div>').join('');
  function auto(el){
    if(!el)return;
    renderMathInElement(el,{
      delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false},{left:'$',right:'$',display:false}],
      ignoredTags:['script','noscript','style','textarea','pre','code','option','select','input','math','svg'],
      ignoredClasses:['katex','katex-display','math-problem'],preProcess:clean,
      strict:'ignore',throwOnError:false,trust:false
    })
  }
  // Repair only verified transcription problems in the presentation layer.
  // Original markdown, the bundled offline strings and all export data stay intact.
  function prepare(text,file,all){
    let s=String(text).replace(/\r\n?/g,'\n');
    const notes=[];
    if(/^11-/.test(file)&&all){
      const parallels=all['60-essay-numbers-live-in-space-and-time.md']?.match(/\$\$\s*\|\\(?:alpha|beta)_k\|=\s*\\begin\{cases\}[\s\S]*?\\end\{cases\}\s*\$\$/g);
      if(parallels?.length===3){
        let i=0;
        s=s.replace(/\$\$\s*\|\\(?:alpha|beta)_k\|=\s*\\begin\{cases\}\s*0 &  k   0[^\n]*\n\\end\{cases\}\s*\$\$/g,()=>parallels[i++]);
        if(i)notes.push('Three truncated recurrences use the full forms from “Numbers live in space and time”.')
      }
    }
    if(/^14-/.test(file)&&all){
      const eq=all['01-main-question.md']?.match(/\$\$\s*r_k=\s*\\begin\{cases\}[\s\S]*?\\end\{cases\}\s*\$\$/)?.[0];
      if(eq){
        s=s.replace(/\$\$\s*r_k=\s*\\begin\{cases\}\s*0 &  k  [^\n]*(?:\n\\end\{cases\}\s*\$\$)?/g,()=>eq);
        notes.push('The two damaged radius recurrences use the parallel definition from “Main question”.')
      }
    }
    if(/^16-/.test(file)){
      s=s.replace(/(\$2x=.*?\\underbrace\{.*\})_\{\s*$/m,(_,core)=>core+'$');
      notes.push('The saved answer cuts off after the underbrace. Its missing label is left unspecified.')
    }
    if(/^17-/.test(file)){
      s=s.replace(/^\$\$(r_\{min\}|-\\pi|0)\s*$/gm,(_,fragment)=>'$$'+fragment+'\\quad\\text{[source incomplete]}$$\n');
      notes.push('Three cut-off bounds survive only as fragments. They are marked where they occur.')
    }
    if(/^07-/.test(file)){
      s=s.replace(/^\[\s*\n([\s\S]*?)^\] *$/gm,(_,eq)=>'$$'+eq.replace(/^={3,}$/gm,'=').replace(/\\omega\^p,p/g,'\\omega^p\\,p')+'$$')
        .replace('e_p(n),\\omega','e_p(n)\\,\\omega')
        .replace(/\((s_n|S\(s\)|\\zeta\(s\)|\\omega\^p|\\frac\{p\^\{-s\}\}\{1-p\^\{-s\}\})\)/g,(_,code)=>'$'+code+'$');
      notes.push('The reader restores display brackets, equals signs and multiplication spacing in the archived transcription.')
    }
    s=s.replace(/!\[The real part of s_p\}[^\]]*\]/g,'![Real part of a prime direction equals one half]');
    if(/^35-/.test(file)){
      // Pandoc simple tables carry fixed-width column boundaries in the rule line.
      const rows=s.split('\n');
      for(let i=1;i<rows.length;i++){
        if(!/^  -{3,}( +-+){3,} *$/.test(rows[i]))continue;
        const widths=[...rows[i].matchAll(/-+/g)].map(m=>m.index);
        const fields=str=>widths.map((p,j)=>str.slice(p,widths[j+1]).trim());
        let header=fields(rows[i-1]);
        if(header.length>6){
          header=['$n$','$b_n$','$q_n$','Prime $n$','$\\pi(n)/n$','$(\\operatorname{li}(n)-\\frac12\\operatorname{li}(\\sqrt n))/n$','New $b$','Total new $b$','Rate $b$','New $q$','Total new $q$','Rate $q$','$r_n$ decimal','$r_n$ fraction','Prime $b$','Prime $q$','Prime $b$ count','Prime $b$ rate','Prime $q$ count','Prime $q$ rate','Either','Either count','Either rate'];
        }
        const pipe=a=>'| '+a.join(' | ')+' |';
        rows[i-1]=pipe(header);
        rows[i]=pipe(widths.map(()=> '---'));
        for(let j=i+1;j<rows.length&&rows[j].trim();j++)rows[j]=pipe(fields(rows[j]));
      }
      s=rows.join('\n').replace('give s_n = 0','give $s_n = 0$');
    }
    return {s,notes}
  }
  function markdown(text,file='',all=null){
    const {s,notes}=prepare(text,file,all);
    // Tokenize in reading order. Exclude fenced programs, inline code and image labels.
    // Replace after GFM parsing so pipes, underscores and inequalities remain TeX.
    const blocks=[];
    const tag='TAUMATH'+Math.random().toString(36).slice(2)+'X';
    const mark=(body,display)=>tag+(blocks.push([body,display])-1)+'X';
    const source=s.replace(/^(?:[ \t]*)(\x60{3,}|~{3,})([^\n]*)\n([\s\S]*?)^[ \t]*\1[ \t]*$|\x60+[^\x60\n]+\x60+|!\[[^\]\n]*\]|\\\$|\$\$([\s\S]+?)\$\$|\\\[([\s\S]*?)\\\]|\\\((.*?)\\\)|\$([^$\n]+?)\$|\\begin\{align\*\}[\s\S]*?\\end\{align\*\}/gm,
      (whole,fence,lang,body,a,b,c,d)=>{
        if(fence)return /^(?:tex|math|latex)$/i.test(lang.trim())?mark(body,true):whole;
        if(a!==undefined||b!==undefined)return mark(a??b,true);
        if(c!==undefined||d!==undefined)return mark(c??d,false);
        if(whole.startsWith('\\begin'))return mark(whole,true);
        return whole;
      });
    const body=marked.parse(source,{gfm:true,breaks:false}).replace(new RegExp(tag+'(\\d+)X','g'),(_,i)=>html(...blocks[+i]));
    return (notes.length?'<div class="reader-note">'+notes.join(' ')+'</div>':'')+body;
  }
  function compact(s){
    return String(s).replace(/E=mc\^2/g,'E=mc²').replace(/\$([^$]+)\$/g,(_,t)=>t.replace(/\\varphi/g,'φ').replace(/30\^\{2345\}/g,'30²³⁴⁵'))
     .replace(/(?:s_ddot|s̈)_n/g,'s̈ₙ').replace(/(?:s_dot|ṡ|\\dot s)_n/g,'ṡₙ').replace(/\\ddot s_n/g,'s̈ₙ')
     .replace(/([sZrwuva])_n\b/g,'$1ₙ').replace(/M_c\b/g,'M꜀').replace(/T_o\b/g,'T₀').replace(/\bp\^e\b/g,'prime powers')
  }
  window.TauMath={raw,html,set,auto,lines,markdown,clean,compact,escape,failures};
})();

