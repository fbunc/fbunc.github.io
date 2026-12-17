/* The expression formatter reads input as tokens. It never runs a custom function. */
(() => {
  const {raw:R,html,lines,compact}=TauMath;
  function num(x){
    if(!Number.isFinite(Number(x)))return '\\text{undefined}';
    x=Number(x);
    if(x===Math.PI)return '\\pi';
    if(x===(1+Math.sqrt(5))/2)return '\\varphi';
    if(x===Math.SQRT2)return '\\sqrt{2}';
    return String(x).replace(/e\+?(-?\d+)/,'\\times 10^{$1}');
  }
  function expression(value){
    const src=String(value).replace(/(?:np|Math)\./g,'').replace(/s_n\[n\]/g,'s_n(n)')
      .replace(/getPrimeFactors\(n,\s*false\).length/g,'bigOmega(n)').replace(/getPrimeFactors\(n,\s*true\).length/g,'littleOmega(n)');
    const tokens=src.match(/\d+\.?\d*(?:[eE][+\-]?\d+)?|\.\d+|[A-Za-z_][\w]*|\*\*|\|\||[^\s]/g)||[];
    if(!tokens.length||tokens.length>160)return '\\operatorname{custom}(n)';
    const take=()=>tokens[i++], peek=()=>tokens[i];let i=0;
    const ops={'||':1,'+':2,'-':2,'*':3,'/':3,'%':3,'**':5};
    const fn={log:'\\ln',log2:'\\log_2',log10:'\\log_{10}',exp:'\\exp',sin:'\\sin',cos:'\\cos',tan:'\\tan',bigOmega:'\\Omega',littleOmega:'\\omega'};
    const symbols={n:'n',i:'i',j:'i',pi:'\\pi',PI:'\\pi',To:'T_0',T_o:'T_0',phi:'\\varphi',s_n:'s_n'};
    const group=t=>'\\left('+t+'\\right)';
    function parse(min=0){
      let t=take(),lhs;
      if(!t)throw Error('missing term');
      if(t==='('){lhs=group(parse());if(take()!==')')throw Error('parentheses')}
      else if(t==='-'||t==='+')lhs=t+parse(4);
      else if(/^[\d.]/.test(t))lhs=num(t);
      else if(/^[a-zA-Z_]/.test(t)){
        const name=Object.hasOwn(symbols,t)?symbols[t]:Object.hasOwn(fn,t)?fn[t]:'\\operatorname{'+TauMath.escape(t)+'}';
        if(peek()!=='(')lhs=name;
        else{
          take();const args=[parse()];while(peek()===','){take();args.push(parse())}
          if(take()!==')')throw Error('missing bracket');
          const a=args[0],inner=args.join(', ');
          if(t==='sqrt')lhs='\\sqrt{'+inner+'}';
          else if(t==='ceil'||t==='floor')lhs='\\left\\l'+t+' '+a+'\\right\\r'+t;
          else if(t==='abs')lhs='\\left|'+a+'\\right|';
          else if(t==='s_n'&&a==='n')lhs='s_n';
          else if(t==='exp')lhs='e^{'+a+'}';
          else if(t==='pow'&&args.length===2)lhs='{'+group(a)+'}^{'+args[1]+'}';
          else lhs=name+group(inner);
          if(peek()==='.'){take();let op=take();if(!['real','imag'].includes(op))throw Error('member');lhs='\\operatorname{'+(op==='real'?'Re':'Im')+'}'+group(lhs)}
        }
      }else throw Error('identifier');
      while(ops[peek()]&&ops[peek()]>=min){
        const op=take(),rhs=parse(ops[op]+(op==='**'?0:1));
        if(op==='/')lhs='\\frac{'+lhs+'}{'+rhs+'}';
        else if(op==='**')lhs='{'+lhs+'}^{'+rhs+'}';
        else if(op==='||')lhs+='\\;\\text{or}\\;'+rhs;
        else lhs+=({'*':'\\,\\cdot\\,','%':'\\bmod '}[op]||op)+rhs;
      }
      return lhs;
    }
    try{const result=parse();if(i!==tokens.length)throw Error('tokens');return result}
    catch{return '\\operatorname{custom}(n)'}
  }
  const factorKey=type=>({s_n:'s_n',s_dot_n:'\\dot{s}_n',s_ddot_n:'\\ddot{s}_n'}[type]||'s_n');
  function model(p){
    const turn='Z_n=r_n e^{2\\pi i n/T_0}',log='w_n=\\log_2 |Z_n|';
    if(p.tau_model==='bounded')return ['r_n=2+\\frac{n-1}{n+1}',turn+',\\quad w_n=r_n'];
    if(p.tau_model==='atlas')return ['r_n=\\Delta r_0\\lceil n/M\\rceil,\\; n\\ge 1',turn+',\\quad w_n=\\log_2 r_n'];
    if(p.formula_set==='Factorization in 2D'){
      const key=factorKey(p.factorization_type);
      const term={s_n:'e_k\\,\\omega^{d_k}',s_dot_n:'\\omega^{d_k}',s_ddot_n:'\\omega^{d_k^{e_k}}'}[p.factorization_type]||'e_k\\,\\omega^{d_k}';
      return [key+'=\\sum_{k=1}^{m_n}'+term,'\\omega=e^{2\\pi i/T_0},\\quad w_n='+(p.factorization_custom_wn?expression(p.factorization_custom_wn):p.factorization_w_zero?'0':'\\log_2|'+key+'|')]
    }
    if(p.formula_set==='Compass Numbers')return ['Z_n=Z_y+Z_m+Z_d+Z_h','w_n=\\ln |Z_n|'];
    if(p.formula_set==='Inspirational Formulas')return ['T_0=4\\pi(1+\\sqrt{|D+1|})',log];
    if(p.use_custom_function&&(p.custom_zn_function||p.custom_r_function&&p.custom_theta_function)){
      const polar=!p.custom_zn_function;
      return [...(polar?['r_n='+expression(p.custom_r_function),'\\theta_n='+expression(p.custom_theta_function),'Z_n=r_ne^{i\\theta_n}']:['Z_n='+expression(p.custom_zn_function)]),p.custom_wn_function?'w_n='+expression(p.custom_wn_function):log]
    }
    return ['r_n=\\Delta r_0(1+\\lfloor n/M\\rfloor)',turn+',\\quad '+log]
  }
  function mount(el,p){
    const expr=model(p);
    if(el.dataset.formula===expr.join('|'))return;
    el.innerHTML=lines(...expr);el.dataset.formula=expr.join('|');
  }
  function controls(){
    const text=(selector,code)=>document.querySelectorAll(selector).forEach(el=>el.innerHTML=code);
    const render=(id,code)=>text('label[for="'+id+'"]',code);
    render('num-points-slider','Points · '+html('N'));
    render('to-period-slider','Angular parameter · '+html('T_0'));
    render('delta-r-slider','Increment · '+html('\\Delta r_0'));
    render('mr-update-slider','Steps per radius · '+html('M'));
    render('use-custom-function-check','Custom expression for '+html('Z_n'));
    render('factorization-custom-wn-input','Custom height '+html('w_n')+' as a function of '+html('n'));
    render('factorization-w0-check','Complex plane · '+html('w_n=0'));
    render('factorization-to-slider','Angular parameter · '+html('T_0'));
    render('mc-color-slider','Color modulus · '+html('M_c'));
    render('use-special-coloring-check','Linear color · '+html('(an+b)\\bmod M_c'));
    render('show-index-mod-mc-check','Show index modulo '+html('M_c'));
    render('prime-lines-color-by-angle-check','Color by '+html('\\arg(\\Delta Z)'));
    for(const el of document.querySelectorAll('#custom-function-inputs label,#factorization-options label:not([for])')){
      const t=el.textContent;
      if(t.includes('Z_n'))el.innerHTML='Complex function '+html('Z_n');
      if(t.includes('w_n'))el.innerHTML='Optional height '+html('w_n');
      if(t.includes('controls ω'))el.innerHTML='Use '+html('T_0=10')+' to explore the golden ratio or '+html('T_0=6')+' for hexagonal symmetry.';
    }
    for(const el of document.querySelectorAll('#preset-dropdown option'))el.textContent=compact(el.textContent);
    for(const el of document.querySelectorAll('#curve-selection-panel h6'))el.textContent=compact(el.textContent);
  }
  Object.assign(TauMath,{num,expression,factorKey,model,mount,controls});
})();

