// Adapted from fbunc StartHere.html v6 at 368e74b. See README.md for integration changes.
const tauFunctions=new Map();
const PHI = (1 + Math.sqrt(5)) / 2;
const SQRT2 = Math.sqrt(2);

const transforms = [
    {name:"A",group:"F0_xyz",func:(u,v,w)=>[u,v,w]},{name:"B",group:"F0_xyz",func:(u,v,w)=>[u,-v,w]},{name:"C",group:"F0_xyz",func:(u,v,w)=>[-u,v,w]},{name:"D",group:"F0_xyz",func:(u,v,w)=>[-u,-v,w]},{name:"E",group:"F0_yxz",func:(u,v,w)=>[v,u,w]},{name:"F",group:"F0_yxz",func:(u,v,w)=>[v,-u,w]},{name:"G",group:"F0_yxz",func:(u,v,w)=>[-v,u,w]},{name:"H",group:"F0_yxz",func:(u,v,w)=>[-v,-u,w]},{name:"I",group:"F1_xyNz",func:(u,v,w)=>[u,v,-w]},{name:"J",group:"F1_xyNz",func:(u,v,w)=>[u,-v,-w]},{name:"K",group:"F1_xyNz",func:(u,v,w)=>[-u,v,-w]},{name:"L",group:"F1_xyNz",func:(u,v,w)=>[-u,-v,-w]},{name:"M",group:"F1_yxNz",func:(u,v,w)=>[v,u,-w]},{name:"N",group:"F1_yxNz",func:(u,v,w)=>[v,-u,-w]},{name:"O",group:"F1_yxNz",func:(u,v,w)=>[-v,u,-w]},{name:"P",group:"F1_yxNz",func:(u,v,w)=>[-v,-u,-w]},{name:"Q",group:"F2_zxy",func:(u,v,w)=>[w,u,v]},{name:"R",group:"F2_zxy",func:(u,v,w)=>[w,u,-v]},{name:"S",group:"F2_zxy",func:(u,v,w)=>[w,-u,v]},{name:"T",group:"F2_zxy",func:(u,v,w)=>[w,-u,-v]},{name:"U",group:"F2_zyx",func:(u,v,w)=>[w,v,u]},{name:"V",group:"F2_zyx",func:(u,v,w)=>[w,v,-u]},{name:"W",group:"F2_zyx",func:(u,v,w)=>[w,-v,u]},{name:"X",group:"F2_zyx",func:(u,v,w)=>[w,-v,-u]},{name:"alpha",group:"F3_Nzxy",func:(u,v,w)=>[-w,u,v]},{name:"beta",group:"F3_Nzxy",func:(u,v,w)=>[-w,u,-v]},{name:"gamma_t",group:"F3_Nzxy",func:(u,v,w)=>[-w,-u,v]},{name:"delta",group:"F3_Nzxy",func:(u,v,w)=>[-w,-u,-v]},{name:"epsilon",group:"F3_Nzyx",func:(u,v,w)=>[-w,v,u]},{name:"zeta",group:"F3_Nzyx",func:(u,v,w)=>[-w,v,-u]},{name:"eta",group:"F3_Nzyx",func:(u,v,w)=>[-w,-v,u]},{name:"theta",group:"F3_Nzyx",func:(u,v,w)=>[-w,-v,-u]},{name:"iota",group:"F4_xzy",func:(u,v,w)=>[u,w,v]},{name:"kappa",group:"F4_xzy",func:(u,v,w)=>[u,w,-v]},{name:"lambda_f",group:"F4_xzy",func:(u,v,w)=>[-u,w,v]},{name:"mu",group:"F4_xzy",func:(u,v,w)=>[-u,w,-v]},{name:"nu",group:"F4_yzx",func:(u,v,w)=>[v,w,u]},{name:"xi",group:"F4_yzx",func:(u,v,w)=>[v,w,-u]},{name:"omicron_p",group:"F4_yzx",func:(u,v,w)=>[-v,w,u]},{name:"pi_f",group:"F4_yzx",func:(u,v,w)=>[-v,w,-u]},{name:"rho",group:"F5_xNzy",func:(u,v,w)=>[u,-w,v]},{name:"sigma_f",group:"F5_xNzy",func:(u,v,w)=>[u,-w,-v]},{name:"tau_p",group:"F5_xNzy",func:(u,v,w)=>[-u,-w,v]},{name:"upsilon",group:"F5_xNzy",func:(u,v,w)=>[-u,-w,-v]},{name:"phi_p",group:"F5_yNzx",func:(u,v,w)=>[v,-w,u]},{name:"chi",group:"F5_yNzx",func:(u,v,w)=>[v,-w,-u]},{name:"psi",group:"F5_yNzx",func:(u,v,w)=>[-v,-w,u]},{name:"omega_p",group:"F5_yNzx",func:(u,v,w)=>[-v,-w,-u]}
];

const markdownContent = `
## Binary counting and coordinate shifting of a curve in space 
Given N "monads" describing  a curve in space $\\vec{\\mathbf{X_n}}$ , created by a single array of complex numbers $Z_n$ created recursively. 

$$\\vec{\\mathbf{X_n}}=(u_n,v_n,w_n)$$

Considering:
$$n \\in \\mathbb{N}_0$$

$$T_o \\in \\mathbb{Q}$$


We have

$$
r_k=
\\begin{cases}
0 & k < 0 \\\\
r_{k-1}+\\Delta r_o & k \\geq 0 \\text{ and } k \\equiv 0 \\pmod{M} \\\\
r_{k-1} & k > 0 \\text{ and } k \\not\\equiv 0 \\pmod{M}
\\end{cases}
$$
$$k \\in \\mathbb{Z}$$


So :

$$\\omega=e^{\\frac{2\\pi i}{T_o}}$$

$$Z_n=r_n\\omega^n$$





## Coloring

The color $C_n$ in these examples is based on  "hsv" or "coolwarm" colormaps with $M_c$ colors:

$$C_n \\equiv n \\pmod{M_{c}}$$





## Coordinates
And cartesian coordinates for the sequences describing a curve in space:
$$\\vec{\\mathbf{X_n}}=(u_n,v_n,w_n)$$


$$\\Omega_o=\\frac{2\\pi }{T_o}$$

And the spatial coordinates arrays for index $n$

$$u_n=\\frac{1}{2}(Z_n+\\overline{Z_n})=r_n \\cos(\\Omega_o n)$$

$$v_n=\\frac{1}{2i}(Z_n-\\overline{Z_n})=r_n \\sin(\\Omega_o n)$$

$$w_n=\\log_{2}(|Z_n|)$$

# Examples with just one curve in space where periodicity is shown by the color of the scatter plot

The gray colored lines are the line between two consecutive dots. 



## $M=13$ $M_c=13$ $T_o=13$

Because of the properties of the roots of unity, for rational $T_o$ we will always have periodicity in $\\omega^n$ 
[![mod_13_basic_log_wheel][1]][1]


## $M=1$ $M_c=13$ $T_o=13$
[![enter image description here][2]][2]


## $M=1$ $T_o=M_c=3$
[![enter image description here][3]][3]


## $M=1$ with big $T_o=M_c=10^5$

[![enter image description here][4]][4]


Evolves to: 
[![enter image description here][5]][5]


# Question: What about irrational $T_o=\\varphi$ corresponding to an integer $M_c$ providing some sense of "irrational-periodicity"

$$\\varphi=\\frac{1}{2}(1+\\sqrt{5})$$

It is well known that, When dealing with "discrete-time" sequences, if $T_o$ is  an irrational number,  the traditional sense of periodicity fails, so  $f[n+P] \\neq f[n]$ 

$$\\omega^{n}\\omega^{P}\\neq\\omega^{n}$$ 

$$\\omega=e^{\\frac{2\\pi i}{T_o}}$$

$$P \\in \\mathbb{N}$$ 

But clearly there is some periodicity in an extended sense, that can be seen in this graphs. I'd like to know how is this kind of periodicity  properly described in math. 

In this plots we use a rational approximations of an irrational number, what delivers a drifting effect that is very convenient to describe a predictable pattern that is not periodic in the traditional sense, and that appears to use the space more efficiently.

## $M_c=M=13$ $T_o=\\varphi$
[![enter image description here][6]][6]


Evolves to:
[![enter image description here][7]][7]


[![enter image description here][8]][8]

[![enter image description here][9]][9]
## Other irrational example $T_o=\\sqrt{2}$ and $M_c=16$

[![enter image description here][10]][10]


# Introduction at the end, The order matters : Math, Rhythm, Counting, Monads, Particles, Universe

Disclaimer: This is  a recreational math question from a math hobbyist  looking for guidance


This is TLDR introduction for the question, but the reason is to give context of why I'm looking for guidance and good reads on how to describe some mathematical definitions as periodicity in an extended sense.  

I left this at the end so the important part of the question is at the top.


I saw a post in X  that said:

**"Numbers are particles"**

I immediately thought I agree, without even  understanding clearly the meaning  in the real world of such a statement. just thought in my infinite ignorance, I agree. That sounds nice. 

That's what I've been thinking  about monads, trying to understand how just the process of evolving-time could be enough to create geometry and this way creating everything that is observable, expanding from an initial spatial and temporal coordinate and evolving according to  a simple set of initial rules. 

Math is the best infinite game available for  humans (not only mathematicians), and I had the "irrational" impulse of start working on a model of a toy-universe where  math is creating everything using the energy and information associated to the beat of a "drum" or the tick of a "clock" at the center of coordinates, what in our game  would be "the center of the universe".

So we can think of a model of a toy-universe  using a set of initial conditions and simple set of rules that ends up describing a set of orbi-curves able to describe some fundamental geometric shapes flexible enough to create everything else, all monads information being  governed by local phenomena and the timing and syncing governed by a binary clock at the center of the universe. 


¿How does a mathematician think about designing/describing ad-hoc bridges between binary counting, geometric shapes, monads, vectors using complex numbers?

I know many of the relations described here are well known, and that periodicity has enhanced meanings in different contexts, but I'd love some one to point me to some reading discussing these kind of constructions. 

# About why choosing the word Monad for the toy-universe game

We can think of a monad as a virtual particle, that is able to "reflect" or "refract" some information with it's own essential bias, a feature that can be seen as a color or an associated symbol  . 

Another way we can imagine a monad for our experiment is as a musical note able to create in connection with others a geometry that is predictable by our brains, making it more enjoyable. 

When I think of  monads I think about an "a-priori-random"  set of events that leave as a trace of their occurrence a set of "a-priori-indivisible" entities that have some information associated to them, and this information can be thought as a biased-reflection of their immediate context and the whole system state, but at the same time these entities have their own essence given  by the "universe-architect" at the "beginning", being able to position the monad in context with others, in a specific spatial and temporal coordinate, working as some kind of universe-building-celular-automata governed by the simplest central rules (Central binary clock or "Drum"). 

But using Wikipedia we see some of the real meanings of the word:

* In philosophy: An ultimate atom, or simple, unextended point; something ultimate and indivisible. 

* In functional programming: A data type which represents a specific form of computation, along with the operations "return" and "bind". 

* In category theory: A monoid object in the category of endo-functors of a fixed category. ¿¿¿What???

* Co-monad as  a monad of the opposite category. This makes me think for example "monads" 1 with -1 as the main items in the category positive and negative integers, but also as a sense of direction in space like spin. 


* For context we should mention Leibniz's "La Monadologie" 

* Leibniz surmised that there are indefinitely many substances individually 'programmed' to act in a predetermined way, each substance being coordinated with all the others. 

* This is the pre-established harmony which solved the mind-body problem, but at the cost of declaring any interaction between substances a mere appearance.



# The clock at the center of the universe

We can imagine a tick of a clock in the center of the toy-universe, that is there from the beginning. Each tick is transmitted to the whole universe through 
a  time-wave that travels "instantaneously" everywhere bringing motion to everything that is being built since the "Big Drum Celular Automata Process" started. 


## Why binary counting

We can imagine each monad in the system as being created and transformed by every tick of the clock. This can be thought as some kind of universal digital circuit, where a main clock syncs everything with everything else. In this toy-universe-game the idea is to allow this central clock to provide a geometry where "reality" is displayed. 


# Binary counting and coordinate shifting of a curve in space 

Given N "monads" describing  a curve in space $\\vec{\\mathbf{X_n}}$ , created by a single array of complex numbers $Z_n$

$$\\vec{\\mathbf{X_n}}=(u_n,v_n,w_n)$$

Considering:
$$n \\in \\mathbb{N}_0$$

$$T_o \\in \\mathbb{R}$$

We have

$$\\omega=e^{\\frac{2\\pi i}{T_o}}$$


And 

$$Z_n=r_n\\omega^n$$

$$\\overline{Z_n}=r_n\\omega^{-n}$$


The modulus of $Z_n$ can have many growth rules, for the initial set of examples we will use the following recursive rules to keep things simple:

$$|Z_n|=r_n$$

## Coloring

The color $C_n$ in these examples is based on  "hsv" or "coolwarm" colormaps with $M_c$ colors:

$$C_n \\equiv n \\pmod{M_{c}}$$



## Designing the modulus of $Z_n$ recursively

For a given positive integer $M$, as the maximum amount of monads allowed per same-radius-circumference, and a real number $\\Delta r_o$ defining in this case the discrete growth of r_n every time $n \\equiv 0 \\pmod{M}$. 



$$
r_k=
\\begin{cases}
0 & k < 0 \\\\
r_{k-1}+\\Delta r_o & k \\geq 0 \\text{ and } k \\equiv 0 \\pmod{M} \\\\
r_{k-1} & k \\geq 0 \\text{ and } k \\not\\equiv 0 \\pmod{M}
\\end{cases}
$$

Considering:

$$k \\in \\mathbb{Z}$$

$$\\Delta r_o \\in \\mathbb{R}$$




So we can imagine a "discrete-time" main index for the model of creation process in the proposed toy-universe:



$$n=[0,1,2,3,4,...,N-1]$$



We define the main set of arrays describing a curve in space

$$\\vec{\\mathbf{X_n}}=(u_n,v_n,w_n)$$


$$\\Omega_o=\\frac{2\\pi }{T_o}$$

And the spatial coordinates arrays for index $n$

$$u_n=\\frac{1}{2}(Z_n+\\overline{Z_n})=r_n \\cos(\\Omega_o n)$$

$$v_n=\\frac{1}{2i}(Z_n-\\overline{Z_n})=r_n \\sin(\\Omega_o n)$$

$$w_n=\\frac{\\log(|Z_n|)}{\\log(2)}$$


So we have an analogous way to see that:


$$Z_n=u_n+iv_n$$

$$\\overline{Z_n}=u_n-iv_n$$




So from a simple 2D numbers array $Z_n$, we can construct  8 curves in space , given by the $2^{3}$ symmetries in the positive $w$ direction


Consider:

$$R_n=\\frac{v_n}{u_n}$$

$$\\vec{\\mathbf{V_n}}=(k_u u_n,k_v v_n,k_w w_n)$$

* xyz x4 - Four basic symmetries for a complex number

| Binary | Decimal | Curve| LSb Symmetry | $k_u$| $k_v$| $k_w$ |
|--------|---------|-----|--------------|------|------|-------|
| 000    | 0       | A   | $u_n+ iv_n$  | 1 | 1 | 1 |
| 001    | 1       | B   | $u_n- iv_n$  | 1 | -1| 1 | 
| 010    | 2       | C   | $-u_n+ iv_n$ | -1 | 1| 1 |
| 011    | 3       | D   | $-u_n- iv_n$ | -1 |- 1| 1 |




* yxz x4 - Four basic symmetries for a coordinate shift on a complex number

| Binary | Decimal | Curve| LSb Symmetry | $k_u$| $k_v$| $k_w$ |
|--------|---------|-----|--------------|------|------|-------|
| 100    | 4       | E   | $v_n +iu_n$  | $R_n$    |  $\\frac{1}{R_n}$ |  1 |
| 101    | 5       | F   | $v_n -iu_n$  | $R_n$    |  $-\\frac{1}{R_n}$ |  1 |
| 110    | 6       | G   | $-v_n +iu_n$ | $-R_n$    |  $\\frac{1}{R_n}$ |  1 |
| 111    | 7       | H   | $-v_n -iu_n$ | $-R_n$    |  $-\\frac{1}{R_n}$ |  1 | 


We could continue this table for $k_w=-1$, with the mirrored curves totaling  $2^4$ mirrored curves


This change is iust to indicate more clearly that up to 48 curves can be created mirroring the same $\\vec{X}$, being the first 8 paths:



$$\\vec{X_n}=(k_u u_n,k_v v_n,k_w w_n)$$

For example an array describing a set of curves we will call "Flower" uses 8 mirrored arrays :

* xyz x4

$$\\vec{A_n}=(u_n,v_n,w_n)$$
$$\\vec{B_n}=(u_n,-v_n,w_n)$$
$$\\vec{C_n}=(-u_n,v_n,w_n)$$
$$\\vec{D_n}=(-u_n,-v_n,w_n)$$

* yxz x4

$$\\vec{E_n}=(v_n,u_n,w_n)$$
$$\\vec{F_n}=(v_n,-u_n,w_n)$$
$$\\vec{G_n}=(-v_n,u_n,w_n)$$
$$\\vec{H_n}=(-v_n,-u_n,w_n)$$




## Other alphabets describing  mirrored set of curves

Following the previous logic, we can imagine:

### "Wormhole" structure created by counting 

"Wormhole" using 16 Mirrored curves :


* xyz x4

$$\\vec{A_n}=(u_n,v_n,w_n)$$

$$\\vec{B_n}=(u_n,-v_n,w_n)$$

$$\\vec{C_n}=(-u_n,v_n,w_n)$$

$$\\vec{D_n}=(-u_n,-v_n,w_n)$$

* yxz x4

$$\\vec{E_n}=(v_n,u_n,w_n)$$

$$\\vec{F_n}=(v_n,-u_n,w_n)$$

$$\\vec{G_n}=(-v_n,u_n,w_n)$$

$$\\vec{H_n}=(-v_n,-u_n,w_n)$$


* xy(-z) x4
$$\\vec{I_n}=(u_n,v_n,-w_n)$$

$$\\vec{J_n}=(u_n,-v_n,-w_n)$$

$$\\vec{K_n}=(-u_n,v_n,-w_n)$$

$$\\vec{L_n}=(-u_n,-v_n,-w_n)$$



* yx(-z) x4
$$\\vec{M_n}=(v_n,u_n,-w_n)$$

$$\\vec{N_n}=(v_n,-u_n,-w_n)$$

$$\\vec{O_n}=(-v_n,u_n,-w_n)$$

$$\\vec{P_n}=(-v_n,-u_n,-w_n)$$



### "Atomic" structure created by counting
"Atom" structure uses 6*8=48 curves using all possible basic-combinations of shifted coordinates :

#### $F_0$

* xyz x4

$$\\vec{A_n}=(u_n,v_n,w_n)$$

$$\\vec{B_n}=(u_n,-v_n,w_n)$$

$$\\vec{C_n}=(-u_n,v_n,w_n)$$

$$\\vec{D_n}=(-u_n,-v_n,w_n)$$

* yxz x4

$$\\vec{E_n}=(v_n,u_n,w_n)$$

$$\\vec{F_n}=(v_n,-u_n,w_n)$$

$$\\vec{G_n}=(-v_n,u_n,w_n)$$

$$\\vec{H_n}=(-v_n,-u_n,w_n)$$

#### $F_1$

* xy(-z) x4
$$\\vec{I_n}=(u_n,v_n,-w_n)$$

$$\\vec{J_n}=(u_n,-v_n,-w_n)$$

$$\\vec{K_n}=(-u_n,v_n,-w_n)$$

$$\\vec{L_n}=(-u_n,-v_n,-w_n)$$



* yx(-z) x4
$$\\vec{M_n}=(v_n,u_n,-w_n)$$

$$\\vec{N_n}=(v_n,-u_n,-w_n)$$

$$\\vec{O_n}=(-v_n,u_n,-w_n)$$

$$\\vec{P_n}=(-v_n,-u_n,-w_n)$$

#### $F_2$
* zxy x4

$$\\vec{Q_n}=(w_n,u_n,v_n)$$

$$\\vec{R_n}=(w_n,u_n,-v_n)$$

$$\\vec{S_n}=(w_n,-u_n,v_n)$$

$$\\vec{T_n}=(w_n,-u_n,-v_n)$$


* zyx x4

$$\\vec{U_n}=(w_n,v_n,u_n)$$

$$\\vec{V_n}=(w_n,v_n,-u_n)$$

$$\\vec{W_n}=(w_n,-v_n,u_n)$$

$$\\vec{X_n}=(w_n,-v_n,-u_n)$$
  

#### $F_3$

* (-z)xy x4

$$\\vec{\\alpha_n}=(-w_n,u_n,v_n)$$

$$\\vec{\\beta_n}=(-w_n,u_n,-v_n)$$

$$\\vec{\\gamma_n}=(-w_n,-u_n,v_n)$$

$$\\vec{\\delta_n}=(-w_n,-u_n,-v_n)$$



* (-z)yx x4

$$\\vec{\\epsilon_n}=(-w_n,v_n,u_n)$$

$$\\vec{\\zeta_n}=(-w_n,v_n,-u_n)$$

$$\\vec{\\eta_n}=(-w_n,-v_n,u_n)$$

$$\\vec{\\theta_n}=(-w_n,-v_n,-u_n)$$

#### $F_4$

* xzy x4

$$\\vec{\\iota_n}=(u_n,w_n,v_n)$$

$$\\vec{\\kappa_n}=(u_n,w_n,-v_n)$$

$$\\vec{\\lambda_n}=(-u_n,w_n,v_n)$$

$$\\vec{\\mu_n}=(-u_n,w_n,-v_n)$$






* yzx x4

$$\\vec{\\nu_n}=(v_n,w_n,u_n)$$

$$\\vec{\\xi_n}=(v_n,w_n,-u_n)$$

$$\\vec{O_n}=(-v_n,w_n,u_n)$$

$$\\vec{\\pi_n}=(-v_n,w_n,-u_n)$$




#### $F_5$
* x(-z)y x4


$$\\vec{\\rho_n}=(u_n,-w_n,v_n)$$

$$\\vec{\\sigma_n}=(u_n,-w_n,-v_n)$$

$$\\vec{\\tau_n}=(-u_n,-w_n,v_n)$$

$$\\vec{\\upsilon_n}=(-u_n,-w_n,-v_n)$$




* y(-z)x x4

$$\\vec{\\phi_n}=(v_n,-w_n,u_n)$$

$$\\vec{\\chi_n}=(v_n,-w_n,-u_n)$$

$$\\vec{\\psi_n}=(-v_n,-w_n,u_n)$$

$$\\vec{\\omega_n}=(-v_n,-w_n,-u_n)$$



  [1]: https://i.sstatic.net/GsCyncRQ.png
  [2]: https://i.sstatic.net/fzlwPBz6.png
  [3]: https://i.sstatic.net/vN05u4o7.png
  [4]: https://i.sstatic.net/4hzOpNJL.png
  [5]: https://i.sstatic.net/vz2CDSo7.png
  [6]: https://i.sstatic.net/nS94qJjP.png
  [7]: https://i.sstatic.net/XWFqLAFc.png
  [8]: https://i.sstatic.net/828Dol6T.png
  [9]: https://i.sstatic.net/53s9Dy5H.png
  [10]: https://i.sstatic.net/eAHXACOv.png
`; 


const FLOWER_CURVES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const WORMHOLE_CURVES = [...FLOWER_CURVES, "I", "J", "K", "L", "M", "N", "O", "P"];
const ATOM_CURVES = transforms.map(t => t.name);

const INITIAL_PARAMS = {
    formula_set: "User's Formulas", num_points: 500, start_index: 0,
    M_r_update: 13, delta_r_initial: 0.1, T_o_period: 1.618033988749895,
    D_dimension: 4.0, M_c_color: 13,
    active_curves: [...FLOWER_CURVES],
    highlight_primes: true,
    prime_marker: 'diamond',
    line_between_dots: true,
    prime_lines: false,
    prime_line_width: 2.0,
    prime_lines_color_by_distance: false,
    prime_lines_color_by_source: false,
    prime_lines_source_style: 'point',
    prime_lines_color_by_angle: false,
    show_all_point_indices: false, 
    show_prime_point_indices: false,
    show_index_mod_mc: false,
    reverse_order: false,
    animate_points: false,      
    animation_fps: 1,           
    scatter_size: 5.0, prime_size_factor: 2.0, line_width: 0.1,
    use_custom_function: false,
    custom_zn_function: '',
    custom_r_function: '',
    custom_theta_function: '',
    custom_wn_function: '',
    factorization_type: 's_n',
    factorization_To: 10,
    factorization_w_zero: false,
    factorization_custom_wn: '',
};

const PRESETS = {
    "Custom": { ...INITIAL_PARAMS, active_curves: [...INITIAL_PARAMS.active_curves] },
    "Flower Set": { ...INITIAL_PARAMS, active_curves: [...FLOWER_CURVES] },
    "Wormhole Set": { ...INITIAL_PARAMS, active_curves: [...WORMHOLE_CURVES] },
    "Atom Set (All)": { ...INITIAL_PARAMS, active_curves: [...ATOM_CURVES] },
    "No Curves": { ...INITIAL_PARAMS, active_curves: [] },
    "User Ex1: M=13,To=13,Mc=13": { ...INITIAL_PARAMS, formula_set: "User's Formulas", num_points: 500, M_r_update: 13, delta_r_initial: 0.1, T_o_period: 13.0, M_c_color: 13, active_curves: [...FLOWER_CURVES], },
    "User Ex2: To=phi,Mc=13": { ...INITIAL_PARAMS, formula_set: "User's Formulas", num_points: 1500, M_r_update: 13, delta_r_initial: 0.05, T_o_period: PHI, M_c_color: 13, active_curves: [...WORMHOLE_CURVES], scatter_size: 3.0, prime_size_factor: 2.5, },
    "User Ex3: To=sqrt(2),Mc=16": { ...INITIAL_PARAMS, formula_set: "User's Formulas", num_points: 1000, M_r_update: 1, delta_r_initial: 0.05, T_o_period: SQRT2, M_c_color: 16, active_curves: [...FLOWER_CURVES], highlight_primes: false, },
    "User Ex4: M=1,To=Mc=3": { ...INITIAL_PARAMS, formula_set: "User's Formulas", num_points: 100, M_r_update: 1, delta_r_initial: 0.2, T_o_period: 3.0, M_c_color: 3, active_curves: [...FLOWER_CURVES], },
    "User Ex5: r_n=(n-1)/(n+1)": { ...INITIAL_PARAMS, formula_set: "User's Formulas", num_points: 1000, T_o_period: PHI, M_c_color: 13, active_curves: [...FLOWER_CURVES], use_custom_function: true, custom_r_function: '(n-1)/(n+1)', custom_theta_function: '2 * np.pi * n / ' + PHI },
    "User Ex6: Primes Mod 6 Line Color": { ...INITIAL_PARAMS, formula_set: "User's Formulas", num_points: 1000, T_o_period: PHI, M_c_color: 6, active_curves: [...FLOWER_CURVES], highlight_primes: true, prime_lines: true, prime_lines_color_by_source: true, prime_line_width: 3.0, scatter_size: 3.0, prime_size_factor: 2.0 },
    "Factorization Mod 10 (s_n)": { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 1000, start_index: 1, T_o_period: 10.0, M_c_color: 13, active_curves: ["A"], factorization_type: 's_n', factorization_To: 10, factorization_w_zero: true },
    "Factorization Mod 6 (s_n)": { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 1000, start_index: 1, T_o_period: 6.0, M_c_color: 6, active_curves: ["A"], factorization_type: 's_n', factorization_To: 6, factorization_w_zero: true, highlight_primes: true },
    "Factorization Mod 10 (ṡ_n)": { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 1000, start_index: 1, T_o_period: 10.0, M_c_color: 10, active_curves: ["A"], factorization_type: 's_dot_n', factorization_To: 10, factorization_w_zero: true, highlight_primes: true },
    // ── Notebook examples: s_n, T₀ ∈ {6,10,12,100,1000,10000} ──
    "NB s_n T₀=6":     { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 6,  active_curves: ["A"], factorization_type: 's_n', factorization_To: 6,     factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB s_n T₀=10":    { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 10, active_curves: ["A"], factorization_type: 's_n', factorization_To: 10,    factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB s_n T₀=12":    { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_n', factorization_To: 12,    factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB s_n T₀=100":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 10, active_curves: ["A"], factorization_type: 's_n', factorization_To: 100,   factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    "NB s_n T₀=1e3":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_n', factorization_To: 1000,  factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    "NB s_n T₀=1e4":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 13, active_curves: ["A"], factorization_type: 's_n', factorization_To: 10000, factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    // ── Notebook examples: ṡ_n (distinct primes), T₀ ∈ {6,10,12,100,1000,10000} ──
    "NB ṡ_n T₀=6":     { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 6,  active_curves: ["A"], factorization_type: 's_dot_n', factorization_To: 6,     factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB ṡ_n T₀=10":    { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 10, active_curves: ["A"], factorization_type: 's_dot_n', factorization_To: 10,    factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB ṡ_n T₀=12":    { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_dot_n', factorization_To: 12,    factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB ṡ_n T₀=100":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 10, active_curves: ["A"], factorization_type: 's_dot_n', factorization_To: 100,   factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    "NB ṡ_n T₀=1e3":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_dot_n', factorization_To: 1000,  factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    "NB ṡ_n T₀=1e4":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 13, active_curves: ["A"], factorization_type: 's_dot_n', factorization_To: 10000, factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    // ── Notebook examples: s̈_n (prime powers p^e), T₀ ∈ {6,10,12,100,1000,10000} ──
    "NB s̈_n T₀=6":     { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 6,  active_curves: ["A"], factorization_type: 's_ddot_n', factorization_To: 6,     factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB s̈_n T₀=10":    { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 10, active_curves: ["A"], factorization_type: 's_ddot_n', factorization_To: 10,    factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB s̈_n T₀=12":    { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_ddot_n', factorization_To: 12,    factorization_w_zero: true, highlight_primes: true,  scatter_size: 3.0 },
    "NB s̈_n T₀=100":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 10, active_curves: ["A"], factorization_type: 's_ddot_n', factorization_To: 100,   factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    "NB s̈_n T₀=1e3":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_ddot_n', factorization_To: 1000,  factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    "NB s̈_n T₀=1e4":   { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 13, active_curves: ["A"], factorization_type: 's_ddot_n', factorization_To: 10000, factorization_w_zero: true, highlight_primes: false, scatter_size: 3.0 },
    // ── Notebook examples: 3D embeddings (T₀=24, s_n, z = n / M_n / m_n) ──
    "NB 3D s_n T₀=24 z=n":    { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_n', factorization_To: 24, factorization_w_zero: false, factorization_custom_wn: 'n',                               highlight_primes: true, scatter_size: 3.0 },
    "NB 3D s_n T₀=24 z=Ω(n)": { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_n', factorization_To: 24, factorization_w_zero: false, factorization_custom_wn: 'getPrimeFactors(n, false).length', highlight_primes: true, scatter_size: 3.0 },
    "NB 3D s_n T₀=24 z=ω(n)": { ...INITIAL_PARAMS, formula_set: "Factorization in 2D", num_points: 5000, start_index: 1, M_c_color: 12, active_curves: ["A"], factorization_type: 's_n', factorization_To: 24, factorization_w_zero: false, factorization_custom_wn: 'getPrimeFactors(n, true).length',  highlight_primes: true, scatter_size: 3.0 },
    "Inspirational Default": { ...INITIAL_PARAMS, formula_set: "Inspirational Formulas", num_points: 1000, D_dimension: 4.0, M_c_color: 21, active_curves: [...ATOM_CURVES], line_between_dots: false, scatter_size: 2.0, }
};

let currentParams = { ...INITIAL_PARAMS };
let curveCheckboxes = {};
let persistedUserCamera = { up: { x: 0, y: 0, z: 1 }, center: { x: 0, y: 0, z: 0 }, eye: { x: 1.6, y: 1.6, z: 0.8 } };
let isFirstPlot = true;

let animationFrameId = null;
let currentAnimationFramePointIndex = 0;
let lastFrameTime = 0;
let fullCoordDataCache = null;


// DOM Element References
const presetDropdown = document.getElementById('preset-dropdown');
const formulaSetRadios = document.getElementsByName('formulaSetRadio');
const numPointsSlider = document.getElementById('num-points-slider'); const numPointsInput = document.getElementById('num-points-input');
const mcColorSlider = document.getElementById('mc-color-slider'); const mcColorInput = document.getElementById('mc-color-input');
const mrUpdateSlider = document.getElementById('mr-update-slider'); const mrUpdateInput = document.getElementById('mr-update-input');
const deltaRSlider = document.getElementById('delta-r-slider'); const deltaRInput = document.getElementById('delta-r-input');
const toPeriodSlider = document.getElementById('to-period-slider'); const toPeriodInput = document.getElementById('to-period-input');
const dDimSlider = document.getElementById('d-dim-slider'); const dDimInput = document.getElementById('d-dim-input');
const scatterSizeSlider = document.getElementById('scatter-size-slider'); const scatterSizeInput = document.getElementById('scatter-size-input');
const primeSizeFactorSlider = document.getElementById('prime-size-factor-slider'); const primeSizeFactorInput = document.getElementById('prime-size-factor-input');
const lineWidthSlider = document.getElementById('line-width-slider'); const lineWidthInput = document.getElementById('line-width-input');
const highlightPrimesCheck = document.getElementById('highlight-primes-check');
const primeMarkerControls = document.getElementById('prime-marker-controls');
const primeMarkerSelect = document.getElementById('prime-marker-select');
const lineBetweenDotsCheck = document.getElementById('line-between-dots-check');
const primeLinesCheck = document.getElementById('prime-lines-check');
const primeLineControls = document.getElementById('prime-line-controls');
const primeLineWidthSlider = document.getElementById('prime-line-width-slider');
const primeLineWidthInput = document.getElementById('prime-line-width-input');
const primeLinesColorByDistanceCheck = document.getElementById('prime-lines-color-by-distance-check');
const sourceCheck=document.getElementById('prime-lines-color-by-source-check');
const angleCheck=document.getElementById('prime-lines-color-by-angle-check');
const sourceStyle=document.getElementById('prime-source-style');
const primeColorModes=[sourceCheck,angleCheck,primeLinesColorByDistanceCheck];
const primeRamps={'red-blue':['#ff384b','#3585ff'],'blue-red':['#3585ff','#ff384b']};
function syncPrimeColors(active){
    for(const mode of primeColorModes)mode.checked=mode===active;
    document.getElementById('prime-source-settings').hidden=!sourceCheck.checked;
    const hint=document.getElementById('prime-source-note'),ramp=primeRamps[sourceStyle.value];
    if(ramp){
        const swatch=document.createElement('i');
        swatch.style.background='linear-gradient(to right,'+ramp.join(',')+')';
        hint.replaceChildren(swatch,'From each prime to the next in drawing order.');
    }else{
        hint.textContent=sourceStyle.value==='point'?
          'Each line keeps its starting point’s color.':'One color per starting prime modulo 6. Lines from 2 and 3 are gray.';
    }
}
const showAllPointIndicesCheck = document.getElementById('show-all-point-indices-check'); 
const showPrimeIndicesCheck = document.getElementById('show-prime-indices-check'); 
const showIndexModMcCheck = document.getElementById('show-index-mod-mc-check');
const reverseOrderCheck = document.getElementById('reverse-order-check');
const animatePointsCheck = document.getElementById('animate-points-check'); 
const animationFpsControls = document.getElementById('animation-fps-controls'); 
const animationFpsSlider = document.getElementById('animation-fps-slider'); 
const animationFpsInput = document.getElementById('animation-fps-input');   
const showInfoButton = document.getElementById('showInfoButton');
const infoModalBody = document.getElementById('infoModalBody');
const infoModalElement = document.getElementById('infoModal');
let infoModalInstance = null;
const saveViewButton = document.getElementById('saveViewButton');
const loadViewButton = document.getElementById('loadViewButton');
const loadViewFileInput = document.getElementById('loadViewFileInput');
const userFormulaSlidersDiv = document.getElementById('user-formula-sliders');
const inspFormulaSlidersDiv = document.getElementById('insp-formula-sliders');
const curveSelectionPanel = document.getElementById('curve-selection-panel');
const tNumeratorInput = document.getElementById('t-numerator-input');
const tDenominatorInput = document.getElementById('t-denominator-input');
const applyFractionBtn = document.getElementById('apply-fraction-btn');
const useCustomFunctionCheck = document.getElementById('use-custom-function-check');
const customFunctionInputs = document.getElementById('custom-function-inputs');
const customZnFunction = document.getElementById('custom-zn-function');
const customRFunction = document.getElementById('custom-r-function');
const customThetaFunction = document.getElementById('custom-theta-function');
const applyCustomFunctionBtn = document.getElementById('apply-custom-function-btn');
const factorizationCustomWnInput = document.getElementById('factorization-custom-wn-input');
const factorizationToPhiBtn = document.getElementById('factorization-to-phi-btn');
const factorizationToPiBtn = document.getElementById('factorization-to-pi-btn');
const factorizationToSqrt2Btn = document.getElementById('factorization-to-sqrt2-btn');
const mainToPhiBtn = document.getElementById('main-to-phi-btn');
const mainToPiBtn = document.getElementById('main-to-pi-btn');
const mainToSqrt2Btn = document.getElementById('main-to-sqrt2-btn');
const factorizationToolsButton = document.getElementById('factorization-tools-button');
const factorizationToolsModalElement = document.getElementById('factorizationToolsModal');
let factorizationToolsModalInstance = null;

// --- Prime Utilities for Custom Functions ---
const MAX_PRECOMPUTE_PRIME = 10000000;
const minPrimes = new Int32Array(MAX_PRECOMPUTE_PRIME + 1);

function sieve() {
    // Mark SPF for composite numbers
    for (let i = 2; i * i <= MAX_PRECOMPUTE_PRIME; i++) {
        if (minPrimes[i] === 0) {
            for (let j = i * i; j <= MAX_PRECOMPUTE_PRIME; j += i) {
                if (minPrimes[j] === 0) minPrimes[j] = i;
            }
        }
    }
    // Mark SPF for prime numbers
    for (let i = 2; i <= MAX_PRECOMPUTE_PRIME; i++) {
        if (minPrimes[i] === 0) minPrimes[i] = i;
    }
}
// Initialize sieve immediately
sieve();

function getPrimeFactors(n, distinct = false) {
    if (n <= 1) return [];
    if (n > MAX_PRECOMPUTE_PRIME) return []; // Too large
    const factors = [];
    let temp = n;
    while (temp > 1) {
        let p = minPrimes[temp];
        if (distinct) {
            if (factors.length === 0 || factors[factors.length - 1] !== p) {
                factors.push(p);
            }
        } else {
            factors.push(p);
        }
        temp = Math.floor(temp / p);
    }
    return factors;
}

// Complex number support for custom functions
class Complex {
    constructor(real, imag) {
        this.real = real;
        this.imag = imag;
    }
    
    static fromPolar(r, theta) {
        return new Complex(r * Math.cos(theta), r * Math.sin(theta));
    }
    
    add(other) {
        return new Complex(this.real + other.real, this.imag + other.imag);
    }
    
    multiply(other) {
        if (typeof other === 'number') {
            return new Complex(this.real * other, this.imag * other);
        }
        return new Complex(
            this.real * other.real - this.imag * other.imag,
            this.real * other.imag + this.imag * other.real
        );
    }
    
    exp() {
        const expReal = Math.exp(this.real);
        return new Complex(expReal * Math.cos(this.imag), expReal * Math.sin(this.imag));
    }
    
    magnitude() {
        return Math.sqrt(this.real * this.real + this.imag * this.imag);
    }
}

// --- Factorization in 2D: s_n, ṡ_n, s̈_n functions (for Custom Z_n) ---
function calculateFactorizationComplex(n, sequenceType = 's_n', To = null) {
    if (n < 1) return new Complex(0, 0);
    if (n > MAX_PRECOMPUTE_PRIME) return new Complex(0, 0);
    if (typeof To !== 'number') To = currentParams.T_o_period;

    const twoPiOverTo = (Math.PI * 2) / To;
    let sumRe = 0, sumIm = 0;

    if (sequenceType === 's_n') {
        const factors = getPrimeFactors(n, false);
        for (let i = 0; i < factors.length; i++) {
            const theta = factors[i] * twoPiOverTo;
            sumRe += Math.cos(theta);
            sumIm += Math.sin(theta);
        }
    } else if (sequenceType === 's_dot_n') {
        const factors = getPrimeFactors(n, true);
        for (let i = 0; i < factors.length; i++) {
            const theta = factors[i] * twoPiOverTo;
            sumRe += Math.cos(theta);
            sumIm += Math.sin(theta);
        }
    } else if (sequenceType === 's_ddot_n') {
        const factors = {};
        let d = 2;
        let temp = n;
        while (d * d <= temp) {
            while (temp % d === 0) {
                factors[d] = (factors[d] || 0) + 1;
                temp = Math.floor(temp / d);
            }
            d++;
        }
        if (temp > 1) factors[temp] = (factors[temp] || 0) + 1;

        for (const pStr in factors) {
            const p = parseInt(pStr);
            const e = factors[pStr];
            const theta = Math.pow(p, e) * twoPiOverTo;
            sumRe += Math.cos(theta);
            sumIm += Math.sin(theta);
        }
    }

    return new Complex(sumRe, sumIm);
}

function calculateSn(n, To = null) {
    return calculateFactorizationComplex(n, 's_n', To);
}

function calculateSdotn(n, To = null) {
    return calculateFactorizationComplex(n, 's_dot_n', To);
}

// Added s_ddot_n support
function calculateSdotdotn(n, To = null) {
    return calculateFactorizationComplex(n, 's_ddot_n', To);
}

// Numpy-like math functions for custom function evaluation
const np = {
    sin: Math.sin,
    cos: Math.cos,
    exp: (x) => {
        if (x instanceof Complex) return x.exp();
        if (typeof x === 'number') return Math.exp(x);
        return Math.exp(x);
    },
    sqrt: Math.sqrt,
    log: Math.log,
    abs: (x) => {
        if (x instanceof Complex) return x.magnitude();
        return Math.abs(x);
    },
    pi: Math.PI,
    e: Math.E
};

function evaluateCustomFunction(funcStr, n) {
    try {
        // Replace 1j with Complex object notation
        let processedStr = funcStr.replace(/s_n\[n\]/g,'s_n(n)').replace(/(\d*\.?\d+)j/g, (match, num) => {
            const coefficient = num ? parseFloat(num) : 1;
            return `new Complex(0, ${coefficient})`;
        });
        
        // Expose function aliases: s, s_dot, s_ddot
        // Passed as arguments to new Function
        const func = tauFunctions.get(processedStr) || new Function('n', 'np', 'Math', 'Complex', 's_n', 's_dot_n', 's_ddot_n', 's', 'dot_s', 'dotdot_s', 'getPrimeFactors', 'To', 'T_o', 'log', 'phi', 'M', 'delta_r', `return ${processedStr}`);
        
        if(tauFunctions.size>200)tauFunctions.clear();tauFunctions.set(processedStr,func);
        return func(
            n, np, Math, Complex, 
            calculateSn, calculateSdotn, calculateSdotdotn, // Standard names
            calculateSn, calculateSdotn, calculateSdotdotn, // Aliases: s, dot_s, dotdot_s
            getPrimeFactors, currentParams.T_o_period, currentParams.T_o_period, Math.log, PHI, currentParams.M_r_update, currentParams.delta_r_initial
        );
    } catch (e) {
        console.error('Error evaluating function:', e);
        return NaN;
    }
}

function computeCustomCoordinatesJS(num_points, znFunc, rFunc, thetaFunc, start_index = 0, wnFuncStr = null) {
    const n_arr = new Array(num_points);
    const u_b = new Array(num_points);
    const v_b = new Array(num_points);
    const w_b = new Array(num_points);
    
    if (num_points === 0) return {n_array:[], u_base:[], v_base:[], w_base:[]};
    
    for (let i = 0; i < num_points; i++) {
        const n = i + start_index; // n matches index + start
        n_arr[i] = n;
        
        let z_re, z_im, r_mag;
        
        if (znFunc && znFunc.trim()) {
            // Direct Z_n function (can return complex)
            let result = evaluateCustomFunction(znFunc, n); // n passed as argument
            
            if (result instanceof Complex) {
                z_re = result.real;
                z_im = result.imag;
            } else if (typeof result === 'object' && result !== null && 'real' in result) {
                z_re = result.real;
                z_im = result.imag;
            } else if (typeof result === 'number') {
                z_re = result;
                z_im = 0;
            } else {
                z_re = 0;
                z_im = 0;
            }
            r_mag = Math.sqrt(z_re * z_re + z_im * z_im);
        } else if (rFunc && thetaFunc) {
            // Polar form
            // ... existing logic ...
            let r = evaluateCustomFunction(rFunc, n);
            let theta = evaluateCustomFunction(thetaFunc, n);
             if (r instanceof Complex) r = r.real;
            if (theta instanceof Complex) theta = theta.real;
            z_re = r * Math.cos(theta);
            z_im = r * Math.sin(theta);
            r_mag = Math.abs(r);
        } else {
            z_re = 0; z_im = 0; r_mag = 0;
        }
        
        u_b[i] = z_re;
        v_b[i] = z_im;
        
        // Handle W_n (Z-axis) - Custom Functionality
        if (wnFuncStr && wnFuncStr.trim()) {
             let w_val = evaluateCustomFunction(wnFuncStr, n);
             // If complex, take magnitude or real? Usually real for axis.
             if (w_val instanceof Complex) w_val = w_val.real; 
             w_b[i] = (typeof w_val === 'number' && !isNaN(w_val)) ? w_val : 0;
        } else {
            // Default behavior
            w_b[i] = (r_mag > 0) ? Math.log2(r_mag) : (r_mag === 0 ? -Infinity : NaN);
        }
    }
    
    return {n_array: n_arr, u_base: u_b, v_base: v_b, w_base: w_b};
}

function isPrime(num) { if (num < 2) return false; for (let i = 2; i * i <= num; i++) if (num % i === 0) return false; return true; }

function isFactorizationFormulaSet() {
    return currentParams && currentParams.formula_set === "Factorization in 2D";
}

function getNumberValueFromPlotIndex(nVal) {
    return isFactorizationFormulaSet() || currentParams.tau_index === 'n' ? nVal : nVal + 1;
}

function isPrimeAtPlotIndex(nVal) {
    return isPrime(getNumberValueFromPlotIndex(nVal));
}

function updatePrimeTable(n_array) {
    const tableBody = document.getElementById('prime-table-body');
    const overlay = document.getElementById('prime-table-overlay');
    if (!n_array || n_array.length === 0) {
        overlay.style.display = 'none';
        return;
    }

    // Find primes in the current dataset using the active formula set indexing convention.
    const primes = [];
    for (let i = 0; i < n_array.length; i++) {
        const val = getNumberValueFromPlotIndex(n_array[i]);
        if (isPrime(val)) {
            primes.push(val);
        }
    }

    if (primes.length === 0) {
         overlay.style.display = 'none';
         return;
    }

    overlay.style.display = 'block';
    // Last 48 primes
    const lastPrimes = primes.slice(-48);
    
    // Render 8 columns x 6 rows (or as many rows as needed)
    // 48 / 8 = 6 rows.
    // We want to fill it row by row or column by column? Usually row by row is easier to read.
    // Let's do row by row.
    
    let html = '';
    // Pad with empty if < 48? Or just show what we have.
    // If we want fixed 8x6 grid:
    const totalCells = 48;
    const cells = new Array(totalCells).fill('');
    
    // Fill from end? "Last 48 primes".
    // Usually we list them in increasing order.
    // So if we have [2, 3, 5], we show 2, 3, 5. 
    // If we have 100 primes, we show the last 48: p_53 ... p_100.
    // So we just take `lastPrimes` (which is already sorted) and fill cells.
    
    for (let i = 0; i < lastPrimes.length; i++) {
        cells[i] = lastPrimes[i];
    }
    
    // Now build table
    for (let r = 0; r < 6; r++) {
        html += '<tr>';
        for (let c = 0; c < 8; c++) {
            const idx = r * 8 + c;
            const val = cells[idx] !== '' ? cells[idx] : '';
            html += `<td style="padding: 2px 5px; text-align: right; color: #ffffff;">${val}</td>`;
        }
        html += '</tr>';
    }
    tableBody.innerHTML = html;
}

function generatePointColorStrings(n_array, M_c, useSpecial, a, b) { 
    if (useSpecial) {
        const c = []; 
        const mod = (M_c <= 0) ? 1 : M_c;
        const paramA = (a !== undefined) ? a : 8;
        const paramB = (b !== undefined) ? b : 3;
        for (let i=0; i < n_array.length; i++) {
            const val = (paramA * n_array[i] + paramB) % mod;
            // Ensure positive modulo result
            const positiveVal = (val < 0) ? (val + mod) : val;
            c.push(`hsl(${Math.floor(positiveVal * (360/mod))},100%,50%)`); 
        }
        return c;
    }
    if (M_c <= 0) M_c = 1; 
    const c = []; 
    for (let i=0; i < n_array.length; i++) c.push(`hsl(${Math.floor((n_array[i]%M_c)*(360/M_c))},100%,50%)`); 
    return c; 
}

// Build a full save payload (base data + derived curves) for rehydrating animations offline.
function buildSavePayload(camera) {
    const base = fullCoordDataCache ? {
        n_array: [...fullCoordDataCache.n_array],
        u_base: [...fullCoordDataCache.u_base],
        v_base: [...fullCoordDataCache.v_base],
        w_base: [...fullCoordDataCache.w_base]
    } : null;

    const derivedCurves = {};
    if (base) {
        const len = base.n_array.length;
        transforms.forEach(t => {
            const xs = new Array(len), ys = new Array(len), zs = new Array(len);
            for (let i = 0; i < len; i++) {
                const [x, y, z] = t.func(base.u_base[i], base.v_base[i], base.w_base[i], base.n_array[i], i);
                xs[i] = x; ys[i] = y; zs[i] = z;
            }
            derivedCurves[t.name] = { group: t.group, x: xs, y: ys, z: zs };
        });
    }

    const pointColors = base ? generatePointColorStrings(base.n_array, currentParams.M_c_color, currentParams.use_special_coloring, currentParams.color_a, currentParams.color_b) : [];

    return {
        version: 'v6',
        timestamp: new Date().toISOString(),
        parameters: { ...currentParams },
        camera: camera || null,
        preset: presetDropdown ? presetDropdown.value : null,
        data: {
            base,
            derived_curves: derivedCurves,
            point_colors: pointColors,
            active_curves: [...currentParams.active_curves],
        }
    };
}
function computeUserCoordinatesJS(num_points, M_r_update, delta_r_initial, T_o_period, use_custom = false, custom_zn = '', custom_r = '', custom_theta = '', custom_wn = '', start_index = 0) {
    // If custom function enabled, use it instead
    if (use_custom && (custom_zn || (custom_r && custom_theta))) {
        return computeCustomCoordinatesJS(num_points, custom_zn, custom_r, custom_theta, start_index, custom_wn);
    }
    
    // Standard computation
    const n_arr = Array.from({length:num_points},(_,i)=>i + start_index);
    const r_arr = new Array(num_points).fill(0);
    if(num_points===0) return {n_array:[], u_base:[], v_base:[], w_base:[]};
    if(M_r_update<=0)M_r_update=1;
    
    // Calculate starting radius based on start_index
    // r starts at delta_r_initial for n=0 and increases every time n % M_r_update == 0
    // So r_n = (floor(n / M_r_update) + 1) * delta_r_initial
    
    for(let i=0; i<num_points; i++){
        const n = n_arr[i]; // n starts at start_index
        r_arr[i] = (Math.floor(n / M_r_update) + 1) * delta_r_initial;
    }
    
    const Omega_o=(T_o_period===0)?0:(2*Math.PI/T_o_period);
    const u_b=new Array(num_points),v_b=new Array(num_points),w_b=new Array(num_points);
    for(let i=0;i<num_points;i++){
        const ang=Omega_o*n_arr[i],r_v=r_arr[i];
        u_b[i]=r_v*Math.cos(ang);
        v_b[i]=r_v*Math.sin(ang);
        w_b[i]=(r_v>0)?Math.log2(r_v): (r_v === 0 ? -Infinity : NaN);
    }
    return {n_array:n_arr, u_base:u_b, v_base:v_b, w_base:w_b};
}
function computeCompassCoordinatesJS(N, filterType, start_index = 0) {
    const n_arr = Array.from({length: N}, (_, i) => i + start_index);
    const u_b = new Array(N), v_b = new Array(N), w_b = new Array(N);
    
    // Constants from notebook
    const T_y = 7, T_m = 12, T_d = 31, T_h = 24;
    let r_y = 1, r_m = 1, r_d = 1, r_h = 1;
    
    if (filterType === 'filter1') {
        r_y = 24; r_m = 12; r_d = 3; r_h = 1;
    } else if (filterType === 'filter2') {
        r_y = 1/Math.pow(2, 2);
        r_m = 1/Math.pow(2, 4);
        r_d = 1/Math.pow(2, 2*Math.PI);
        r_h = 1/Math.pow(2, 10);
    }

    const startDate = new Date('2023-01-01T00:00:00');

    for (let i = 0; i < N; i++) {
        const n = n_arr[i];
        // Calculate date components (n is hours since start)
        const currentDate = new Date(startDate.getTime() + n * 3600 * 1000);
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1; // 1-12
        const day = currentDate.getDate();
        const hour = currentDate.getHours();

        // Calculate compass components
        const theta_y = (2 * Math.PI / T_y) * year;
        const theta_m = (2 * Math.PI / T_m) * month;
        const theta_d = (2 * Math.PI / T_d) * day;
        const theta_h = (2 * Math.PI / T_h) * hour;

        const y_re = r_y * Math.cos(theta_y), y_im = r_y * Math.sin(theta_y);
        const m_re = r_m * Math.cos(theta_m), m_im = r_m * Math.sin(theta_m);
        const d_re = r_d * Math.cos(theta_d), d_im = r_d * Math.sin(theta_d);
        const h_re = r_h * Math.cos(theta_h), h_im = r_h * Math.sin(theta_h);

        // Atlas = sum
        const atlas_re = y_re + m_re + d_re + h_re;
        const atlas_im = y_im + m_im + d_im + h_im;

        u_b[i] = atlas_re;
        v_b[i] = atlas_im;
        
        const r = Math.sqrt(atlas_re*atlas_re + atlas_im*atlas_im);
        w_b[i] = (r > 0) ? Math.log(r) : -10; 
    }
    
    return { n_array: n_arr, u_base: u_b, v_base: v_b, w_base: w_b };
}

// ================================================================================
// FACTORIZATION IN 2D - Compute s_n, ṡ_n, s̈_n as base Z_n coordinates
// Given ω = e^(2πi/T_o), factorization maps n → Z_n = Σ ω^(factor_k)
// ================================================================================
function computeFactorizationCoordinatesJS(num_points, factorizationType, factorizationTo, start_index = 0, forceWZero = false, customWnExpr = '') {
    const n_arr = new Array(num_points);
    const u_b = new Array(num_points);
    const v_b = new Array(num_points);
    const w_b = new Array(num_points);
    
    if (num_points === 0) return {n_array:[], u_base:[], v_base:[], w_base:[]};
    
    const To = (typeof factorizationTo === 'number') ? factorizationTo : parseFloat(factorizationTo || 10);
    const startN = Math.max(1, start_index);
    
    for (let i = 0; i < num_points; i++) {
        const n = i + startN;
        n_arr[i] = n;
        const zVal = calculateFactorizationComplex(n, factorizationType, To);
        const sumRe = zVal.real;
        const sumIm = zVal.imag;
        
        u_b[i] = sumRe;
        v_b[i] = sumIm;
        const rMag = Math.sqrt(sumRe * sumRe + sumIm * sumIm);

        if (customWnExpr && customWnExpr.trim()) {
            let wVal;
            const constCandidate = Number(customWnExpr);
            if (Number.isFinite(constCandidate)) {
                wVal = constCandidate;
            } else {
                wVal = evaluateCustomFunction(customWnExpr, n);
                if (wVal instanceof Complex) wVal = wVal.real;
            }
            w_b[i] = (typeof wVal === 'number' && !isNaN(wVal)) ? wVal : 0;
        } else {
            w_b[i] = forceWZero ? 0 : ((rMag > 0) ? Math.log2(rMag) : (rMag === 0 ? -Infinity : NaN));
        }
    }
    
    return {n_array: n_arr, u_base: u_b, v_base: v_b, w_base: w_b};
}

function formatFactorizationNumber(val) {
    if (!isFinite(val)) return String(val);
    return Number(val).toFixed(6).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
}

function buildSnTableHtml(To, count = 36) {
    let html = '<table class="table table-sm table-dark table-striped"><thead><tr><th>$n$</th><th>Prime factors</th><th>$\\operatorname{Re}(s_n)$</th><th>$\\operatorname{Im}(s_n)$</th><th>$|s_n|$</th></tr></thead><tbody>';
    for (let n = 1; n <= count; n++) {
        const factors = getPrimeFactors(n, false);
        const z = calculateFactorizationComplex(n, 's_n', To);
        const mag = Math.hypot(z.real, z.imag);
        html += `<tr><td>${n}</td><td>${factors.length ? factors.join('·') : '-'}</td><td>${formatFactorizationNumber(z.real)}</td><td>${formatFactorizationNumber(z.imag)}</td><td>${formatFactorizationNumber(mag)}</td></tr>`;
    }
    html += '</tbody></table>';
    return html;
}

function updateFactorizationToolsTable() {
    const tableEl = document.getElementById('factorization-sn-table');
    if (!tableEl) return;
    const To = parseFloat(currentParams.factorization_To || 10);
    tableEl.innerHTML = buildSnTableHtml(To, 36);TauMath.auto(tableEl);
}

async function loadFactorizationMarkdownIntoModal() {
    const mdContainer = document.getElementById('factorization-md-content');
    if (!mdContainer) return;
    try {
        const res = location.protocol==='file:' ? new Response(TAU_DATA.analysis) : await fetch(`counting_and_geometry.md?ts=${Date.now()}`);
        if (!res.ok) throw new Error('Unable to fetch counting_and_geometry.md');
        const mdText = await res.text();
        mdContainer.innerHTML=TauMath.markdown(mdText,'analysis');
    } catch (e) {
        mdContainer.innerHTML = '<p>Could not load counting_and_geometry.md. Ensure app is served from a local web server.</p>';
    }
}

function getFactorizationExportRange() {
    const startInput = document.getElementById('factorization-export-start-input');
    const endInput = document.getElementById('factorization-export-end-input');
    const frameStepInput = document.getElementById('factorization-export-frame-step-input');
    const fpsInput = document.getElementById('factorization-export-fps-input');
    const startN = Math.max(1, parseInt(startInput?.value || '1'));
    const endN = Math.max(startN, parseInt(endInput?.value || String(startN)));
    const frameStep = Math.max(1, parseInt(frameStepInput?.value || '1'));
    const fps = Math.max(1, Math.min(60, parseInt(fpsInput?.value || '12')));
    return { startN, endN, frameStep, fps };
}

function setFactorizationExportStatus(text) {
    const statusEl = document.getElementById('factorization-export-status');
    if (statusEl) statusEl.textContent = text;
}

function dataURLToBlob(dataURL) {
    const parts = dataURL.split(',');
    const mime = parts[0].match(/:(.*?);/)[1];
    const binary = atob(parts[1]);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
}

async function captureFactorizationFrameDataUrls(startN, endN, frameStep) {
    const numPoints = endN - startN + 1;
    const localData = computeFactorizationCoordinatesJS(
        numPoints,
        currentParams.factorization_type,
        currentParams.factorization_To,
        startN,
        currentParams.factorization_w_zero,
        currentParams.factorization_custom_wn
    );

    const frames = [];
    const lastPointCounts = [];
    for (let k = 1; k <= numPoints; k += frameStep) lastPointCounts.push(k);
    if (lastPointCounts[lastPointCounts.length - 1] !== numPoints) lastPointCounts.push(numPoints);

    for (let idx = 0; idx < lastPointCounts.length; idx++) {
        const k = lastPointCounts[idx];
        setFactorizationExportStatus(`Capturing frame ${idx + 1}/${lastPointCounts.length}...`);
        drawPlotData(
            localData.n_array.slice(0, k),
            localData.u_base.slice(0, k),
            localData.v_base.slice(0, k),
            localData.w_base.slice(0, k)
        );
        await new Promise(resolve => setTimeout(resolve, 25));
        const url = await tau.image();
        frames.push({ url, n: localData.n_array[k - 1] });
    }

    updatePlot();
    return frames;
}

async function downloadFactorizationCsv() {
    const { startN, endN } = getFactorizationExportRange();
    const numPoints = endN - startN + 1;
    const data = computeFactorizationCoordinatesJS(
        numPoints,
        currentParams.factorization_type,
        currentParams.factorization_To,
        startN,
        currentParams.factorization_w_zero,
        currentParams.factorization_custom_wn
    );

    const rows = ['n,u_n,v_n,w_n,abs_s_n,is_prime'];
    for (let i = 0; i < data.n_array.length; i++) {
        const n = data.n_array[i];
        const u = data.u_base[i];
        const v = data.v_base[i];
        const w = data.w_base[i];
        const mag = Math.hypot(u, v);
        rows.push(`${n},${u},${v},${w},${mag},${isPrime(n) ? 1 : 0}`);
    }

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `factorization_${currentParams.factorization_type}_To_${currentParams.factorization_To}_n_${startN}_to_${endN}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

async function downloadFactorizationGif() {
    if (typeof GIF === 'undefined') {
        alert('GIF library not loaded. Please retry after page refresh.');
        return;
    }
    const { startN, endN, frameStep, fps } = getFactorizationExportRange();
    const frames = await captureFactorizationFrameDataUrls(startN, endN, frameStep);
    setFactorizationExportStatus('Encoding GIF...');

    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 900;
    const ctx = canvas.getContext('2d');
    const gif = new GIF({
        workers: 2,
        quality: 10,
        workerScript: tau.gifWorker(),
        width: 1400,
        height: 900
    });

    for (let i = 0; i < frames.length; i++) {
        const img = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = frames[i].url;
        });
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        gif.addFrame(canvas, { copy: true, delay: Math.round(1000 / fps) });
    }

    await new Promise((resolve) => {
        gif.on('finished', (blob) => {
            saveAs(blob, `factorization_animation_${startN}_to_${endN}.gif`);
            resolve();
        });
        gif.render();
    });
    setFactorizationExportStatus('GIF downloaded.');
}

async function downloadFactorizationZipFrames() {
    if (typeof JSZip === 'undefined') {
        alert('JSZip library not loaded. Please retry after page refresh.');
        return;
    }
    const { startN, endN, frameStep } = getFactorizationExportRange();
    const frames = await captureFactorizationFrameDataUrls(startN, endN, frameStep);
    setFactorizationExportStatus('Creating ZIP with frame-by-frame PNGs...');

    const zip = new JSZip();
    frames.forEach((frame, idx) => {
        const blob = dataURLToBlob(frame.url);
        const name = `frame_${String(idx + 1).padStart(4, '0')}_n_${frame.n}.png`;
        zip.file(name, blob);
    });

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, `factorization_frames_${startN}_to_${endN}.zip`);
    setFactorizationExportStatus('ZIP downloaded.');
}

function computeInspirationalCoordinatesJS(N,D,start_index=0){ const D_c=(D===0)?1e-9:parseFloat(D),r_o_c=1/D_c,sD1=(D_c-1<0)?Math.sqrt(Math.abs(D_c-1)):Math.sqrt(D_c-1),r_e_re=0.5,r_e_im=sD1/2,t_o_c=D_c+3+3+3,sD2=(D_c+1<0)?Math.sqrt(Math.abs(D_c+1)):Math.sqrt(D_c+1),T_o_i=4*Math.PI*(1+sD2),O_i=(T_o_i===0)?0:(2*Math.PI/T_o_i); const n_arr=Array.from({length:N},(_,i)=>i+start_index),u_b=new Array(N),v_b=new Array(N),w_b=new Array(N); for(let i=0;i<N;i++){const n1=n_arr[i]+1,e_a=-O_i*n1,e_re=Math.cos(e_a),e_im=Math.sin(e_a),tau_re=r_o_c*(r_e_re*e_re-r_e_im*e_im),tau_im=r_o_c*(r_e_re*e_im+r_e_im*e_re),tca=r_o_c+t_o_c-(n1/(2*(r_o_c||1e-9))),alpha=tca*tau_re,tcb=r_o_c+t_o_c-((sD1*n1)/2),beta=tcb*tau_im; u_b[i]=alpha;v_b[i]=beta;const msq=alpha*alpha+beta*beta;w_b[i]=(msq>0)?(0.5*Math.log2(msq)):(msq===0?-Infinity:NaN);} return {n_array:n_arr,u_base:u_b,v_base:v_b,w_base:w_b};}
function createCurveCheckboxes(initialActiveCurves = []) { 
    curveSelectionPanel.innerHTML = '<h5>Active Curves</h5>'; 
    const groups = {}; 
    const specialNameToLabel = {
        "alpha": "α", "beta": "β", "gamma_t": "γ", "delta": "δ",
        "epsilon": "ε", "zeta": "ζ", "eta": "η", "theta": "θ",
        "iota": "ι", "kappa": "κ", "lambda_f": "λ", "mu": "μ",
        "nu": "ν", "xi": "ξ", "omicron_p": "ο", "pi_f": "π",
        "rho": "ρ", "sigma_f": "σ", "tau_p": "τ", "upsilon": "υ",
        "phi_p": "φ", "chi": "χ", "psi": "ψ", "omega_p": "ω"
    };
    transforms.forEach(t => { 
        if (!groups[t.group]) { 
            const gD=document.createElement('div'); 
            gD.className='curve-group-container'; 
            const gT=document.createElement('h6'); 
            gT.textContent=t.group.replace(/_/g,' ').replace('Nz','N(z)').replace('N','(-)'); 
            gD.appendChild(gT); 
            curveSelectionPanel.appendChild(gD); 
            groups[t.group]=gD; 
        } 
        const fcD=document.createElement('div'); 
        fcD.className='form-check form-check-inline'; 
        const cb=document.createElement('input'); 
        cb.type='checkbox'; 
        cb.className='form-check-input curve-select-checkbox'; 
        cb.id=`curve_checkbox_${t.name}`; 
        cb.value=t.name; 
        cb.checked=initialActiveCurves.includes(t.name); 
        const lbl=document.createElement('label'); 
        lbl.className='form-check-label'; 
        lbl.htmlFor=cb.id; 
        lbl.textContent=specialNameToLabel[t.name]||t.name; 
        fcD.appendChild(cb); 
        fcD.appendChild(lbl); 
        groups[t.group].appendChild(fcD); 
        curveCheckboxes[t.name]=cb; 
        cb.addEventListener('change',()=>{setPresetToCustom(); currentParams.active_curves=transforms.filter(tc=>curveCheckboxes[tc.name]&&curveCheckboxes[tc.name].checked).map(tc=>tc.name); updatePlot();}); 
    }); 
}

function gatherCurrentParams() {
    currentParams.formula_set = document.querySelector('input[name="formulaSetRadio"]:checked').value;
    const compassFilterSelect = document.getElementById('compass-filter-select');
    if (compassFilterSelect) currentParams.compass_filter = compassFilterSelect.value;
    const factorizationTypeSelect = document.getElementById('factorization-type-select');
    if (factorizationTypeSelect) currentParams.factorization_type = factorizationTypeSelect.value;
    const factorizationToInput = document.getElementById('factorization-to-input');
    if (factorizationToInput) {
        const parsedFactorizationTo = parseFloatOrConstant(factorizationToInput.value);
        currentParams.factorization_To = (typeof parsedFactorizationTo === 'number' && !isNaN(parsedFactorizationTo)) ? parsedFactorizationTo : 10;
    }
    const factorizationW0Check = document.getElementById('factorization-w0-check');
    if (factorizationW0Check) currentParams.factorization_w_zero = factorizationW0Check.checked;
    if (factorizationCustomWnInput) currentParams.factorization_custom_wn = factorizationCustomWnInput.value.trim();
    currentParams.num_points = parseInt(numPointsInput.value); 
    currentParams.start_index = parseInt(document.getElementById('start-index-input').value) || 0;
    currentParams.M_c_color = parseInt(mcColorInput.value);
    currentParams.use_special_coloring = document.getElementById('use-special-coloring-check').checked;
    currentParams.color_a = parseInt(document.getElementById('color-a-input').value);
    currentParams.color_b = parseInt(document.getElementById('color-b-input').value);
    currentParams.M_r_update = parseInt(mrUpdateInput.value); 
    currentParams.delta_r_initial = parseFloat(deltaRInput.value);
    currentParams.T_o_period = parseFloatOrConstant(toPeriodInput.value); 
    if (typeof currentParams.T_o_period !== 'number' || isNaN(currentParams.T_o_period)) currentParams.T_o_period = PHI;
    currentParams.D_dimension = parseFloat(dDimInput.value);
    currentParams.highlight_primes = highlightPrimesCheck.checked;
    currentParams.prime_marker = primeMarkerSelect.value;
    currentParams.line_between_dots = lineBetweenDotsCheck.checked;
    currentParams.prime_lines = primeLinesCheck.checked;
    currentParams.prime_line_width = parseFloat(primeLineWidthInput.value);
    currentParams.prime_lines_color_by_distance = primeLinesColorByDistanceCheck.checked;
    currentParams.prime_lines_color_by_source = sourceCheck.checked;
    currentParams.prime_lines_source_style = sourceStyle.value;
    currentParams.prime_lines_color_by_angle = angleCheck.checked;
    currentParams.show_all_point_indices = showAllPointIndicesCheck.checked;
    currentParams.show_prime_point_indices = showPrimeIndicesCheck.checked;
    currentParams.show_index_mod_mc = showIndexModMcCheck.checked;
    currentParams.reverse_order = reverseOrderCheck.checked;
    currentParams.animate_points = animatePointsCheck.checked;
    currentParams.animation_fps = parseInt(animationFpsInput.value);
    currentParams.scatter_size = parseFloat(scatterSizeInput.value); 
    currentParams.prime_size_factor = parseFloat(primeSizeFactorInput.value);
    currentParams.line_width = parseFloat(lineWidthInput.value);
    currentParams.use_custom_function = useCustomFunctionCheck.checked;
    currentParams.custom_zn_function = customZnFunction.value.trim();
    currentParams.custom_r_function = customRFunction.value.trim();
    currentParams.custom_theta_function = customThetaFunction.value.trim();
    currentParams.custom_wn_function = document.getElementById('custom-wn-function').value.trim();
}

function updatePlot() {
    if (animationFrameId !== null) { cancelAnimationFrame(animationFrameId); animationFrameId = null; }
    currentAnimationFramePointIndex = 0; lastFrameTime = 0;
    gatherCurrentParams();
    tau.sync();
    animationFpsControls.style.display = currentParams.animate_points ? 'flex' : 'none';

    if (currentParams.formula_set === "User's Formulas") {
        fullCoordDataCache = computeUserCoordinatesJS(
            currentParams.num_points, 
            currentParams.M_r_update, 
            currentParams.delta_r_initial, 
            currentParams.T_o_period,
            currentParams.use_custom_function,
            currentParams.custom_zn_function,
            currentParams.custom_r_function,
            currentParams.custom_theta_function,
            currentParams.custom_wn_function, // Added wn support
            currentParams.start_index
        );
    } else if (currentParams.formula_set === "Compass Numbers") {
        fullCoordDataCache = computeCompassCoordinatesJS(currentParams.num_points, currentParams.compass_filter, currentParams.start_index);
    } else if (currentParams.formula_set === "Factorization in 2D") {
        fullCoordDataCache = computeFactorizationCoordinatesJS(
            currentParams.num_points,
            currentParams.factorization_type,
            currentParams.factorization_To,
            currentParams.start_index,
            currentParams.factorization_w_zero,
            currentParams.factorization_custom_wn
        );
    } else {
        fullCoordDataCache = computeInspirationalCoordinatesJS(currentParams.num_points, currentParams.D_dimension, currentParams.start_index);
    }

    if (currentParams.reverse_order && fullCoordDataCache) {
        const reverseArray = (arr) => Array.isArray(arr) ? [...arr].reverse() : [];
        fullCoordDataCache = {
            n_array: reverseArray(fullCoordDataCache.n_array),
            u_base: reverseArray(fullCoordDataCache.u_base),
            v_base: reverseArray(fullCoordDataCache.v_base),
            w_base: reverseArray(fullCoordDataCache.w_base)
        };
    }

    if(tau.importedBase) fullCoordDataCache=tau.importedBase;
    tau.prepare();
    if (currentParams.animate_points) {
        if (fullCoordDataCache.n_array.length > 0) { animateNextFrame(performance.now()); } 
        else { drawPlotData([], [], [], []); }
    } else {
        drawPlotData(fullCoordDataCache.n_array, fullCoordDataCache.u_base, fullCoordDataCache.v_base, fullCoordDataCache.w_base);
    }
}


function animateNextFrame(currentTime) {
    if (!currentParams.animate_points || !fullCoordDataCache?.n_array.length) return;
    const delay = 1000 / Math.max(1,currentParams.animation_fps);
    if(!lastFrameTime || currentTime-lastFrameTime >= delay){
        lastFrameTime=currentTime;
        tau.frame(Math.min(currentAnimationFramePointIndex+1,fullCoordDataCache.n_array.length));
    }
    if(currentAnimationFramePointIndex<fullCoordDataCache.n_array.length)
        animationFrameId=requestAnimationFrame(animateNextFrame);
    else if(tau.loop){currentAnimationFramePointIndex=0;animationFrameId=requestAnimationFrame(animateNextFrame)}
    else tau.pause();
}

function drawPlotData(...arrays) { return drawPlotDataWithZn(...arrays); }
function setPresetToCustom() { if (presetDropdown.value !== "Custom") presetDropdown.value = "Custom"; currentParams.active_curves = transforms.filter(t => curveCheckboxes[t.name] && curveCheckboxes[t.name].checked).map(t => t.name); }
function toggleFormulaSliderVisibility() { 
    const sel = document.querySelector('input[name="formulaSetRadio"]:checked').value; 
    userFormulaSlidersDiv.style.display = (sel === "User's Formulas") ? 'block' : 'none'; 
    inspFormulaSlidersDiv.style.display = (sel === "Inspirational Formulas") ? 'block' : 'none'; 
    const compassOptions = document.getElementById('compass-options');
    if (compassOptions) compassOptions.style.display = (sel === "Compass Numbers") ? 'block' : 'none';
    const factorizationOptions = document.getElementById('factorization-options');
    if (factorizationOptions) factorizationOptions.style.display = (sel === "Factorization in 2D") ? 'block' : 'none';
}

function updateControlsFromCurrentParams() {
    Array.from(formulaSetRadios).find(r=>r.value===currentParams.formula_set).checked=true;
    document.getElementById('custom-wn-function').value=currentParams.custom_wn_function || '';
    document.getElementById('compass-filter-select').value=currentParams.compass_filter || 'unfiltered';
    for(const [name,box] of Object.entries(znCurveCheckboxes))box.checked=(currentParams.zn_curves||[]).includes(name);
    document.getElementById('start-index-input').value = currentParams.start_index || 0;
    numPointsSlider.value = currentParams.num_points; numPointsInput.value = currentParams.num_points;
    mcColorSlider.value = currentParams.M_c_color; mcColorInput.value = currentParams.M_c_color;
    document.getElementById('use-special-coloring-check').checked = currentParams.use_special_coloring || false;
    document.getElementById('special-coloring-inputs').style.display = currentParams.use_special_coloring ? 'block' : 'none';
    document.getElementById('color-a-input').value = (currentParams.color_a !== undefined) ? currentParams.color_a : 8;
    document.getElementById('color-b-input').value = (currentParams.color_b !== undefined) ? currentParams.color_b : 3;
    mrUpdateSlider.value = currentParams.M_r_update; mrUpdateInput.value = currentParams.M_r_update;
    deltaRSlider.value = currentParams.delta_r_initial; deltaRInput.value = currentParams.delta_r_initial; 
    toPeriodSlider.value = currentParams.T_o_period; toPeriodInput.value = currentParams.T_o_period; 
    dDimSlider.value = currentParams.D_dimension; dDimInput.value = currentParams.D_dimension; 
    scatterSizeSlider.value = currentParams.scatter_size; scatterSizeInput.value = currentParams.scatter_size; 
    primeSizeFactorSlider.value = currentParams.prime_size_factor; primeSizeFactorInput.value = currentParams.prime_size_factor; 
    lineWidthSlider.value = currentParams.line_width; lineWidthInput.value = currentParams.line_width; 
    animationFpsSlider.value = currentParams.animation_fps; animationFpsInput.value = currentParams.animation_fps; 
    highlightPrimesCheck.checked = currentParams.highlight_primes;
    primeMarkerSelect.value = currentParams.prime_marker || 'diamond';
    primeMarkerControls.style.display = currentParams.highlight_primes ? 'block' : 'none';
    lineBetweenDotsCheck.checked = currentParams.line_between_dots;
    primeLinesCheck.checked = currentParams.prime_lines || false;
    primeLineWidthSlider.value = currentParams.prime_line_width || 2.0;
    primeLineWidthInput.value = currentParams.prime_line_width || 2.0;
    primeLineControls.style.display = currentParams.prime_lines ? 'block' : 'none';
    sourceStyle.value=currentParams.prime_lines_source_style||'point';
    if(!sourceStyle.value)sourceStyle.value='point';
    syncPrimeColors(currentParams.prime_lines_color_by_source?sourceCheck:
      currentParams.prime_lines_color_by_angle?angleCheck:
      currentParams.prime_lines_color_by_distance?primeLinesColorByDistanceCheck:null);
    showAllPointIndicesCheck.checked = currentParams.show_all_point_indices; 
    showPrimeIndicesCheck.checked = currentParams.show_prime_point_indices;
    showIndexModMcCheck.checked = currentParams.show_index_mod_mc || false;
    reverseOrderCheck.checked = currentParams.reverse_order || false;
    animatePointsCheck.checked = currentParams.animate_points; 
    animationFpsControls.style.display = currentParams.animate_points ? 'flex' : 'none';
    useCustomFunctionCheck.checked = currentParams.use_custom_function || false;
    customFunctionInputs.style.display = useCustomFunctionCheck.checked ? 'block' : 'none';
    customZnFunction.value = currentParams.custom_zn_function || '';
    customRFunction.value = currentParams.custom_r_function || '';
    customThetaFunction.value = currentParams.custom_theta_function || '';
    const factorizationTypeSelect = document.getElementById('factorization-type-select');
    if (factorizationTypeSelect) factorizationTypeSelect.value = currentParams.factorization_type || 's_n';
    const factorizationToSlider = document.getElementById('factorization-to-slider');
    const factorizationToInput = document.getElementById('factorization-to-input');
    if (factorizationToSlider && factorizationToInput) {
        const fTo = currentParams.factorization_To || 10;
        factorizationToSlider.value = fTo;
        factorizationToInput.value = fTo;
    }
    const factorizationW0Check = document.getElementById('factorization-w0-check');
    if (factorizationW0Check) factorizationW0Check.checked = !!currentParams.factorization_w_zero;
    if (factorizationCustomWnInput) factorizationCustomWnInput.value = currentParams.factorization_custom_wn || '';
    const curves = currentParams.active_curves || [];
    Object.values(curveCheckboxes).forEach(cb => { if (cb) cb.checked = curves.includes(cb.value); });
    toggleFormulaSliderVisibility();
}

function applyPreset() { const presetName = presetDropdown.value; if (PRESETS[presetName]) tau.load({parameters:PRESETS[presetName],preset:presetName},presetName); }
function selectCurveSet(curveNames) { Object.values(curveCheckboxes).forEach(cb => { if (cb) cb.checked = curveNames.includes(cb.value); }); currentParams.active_curves = [...curveNames]; setPresetToCustom(); updatePlot(); }

function parseFloatOrConstant(rawValue) {
    const text = String(rawValue ?? '').trim();
    if (!text) return NaN;
    const normalized = text.toLowerCase().replace(/\s+/g, '');
    if (normalized === 'phi' || normalized === 'φ' || normalized === 'golden' || normalized === 'goldenratio') return PHI;
    if (normalized === 'pi' || normalized === 'π') return Math.PI;
    if (normalized === 'sqrt2' || normalized === '√2' || normalized === 'sqrt(2)' || normalized === 'root2') return SQRT2;
    return parseFloat(text);
}

function syncSliderAndNumberInput(sliderEl, numEl, isFloat = false, allowConstants = false) {
    const commonUpdateActions = () => { setPresetToCustom(); updatePlot(); };
    const sliderUpdate = () => { numEl.value = sliderEl.value; commonUpdateActions(); };
    const numberUpdate = () => {
        let userVal = numEl.value; 
        let val = isFloat
            ? (allowConstants ? parseFloatOrConstant(userVal) : parseFloat(userVal))
            : parseInt(userVal);
        const min = parseFloat(sliderEl.min), max = parseFloat(sliderEl.max);
        
        // Check for valid number
        if (isNaN(val) || val === null || val === undefined) { 
            val = isFloat ? 0.1 : min; 
            numEl.value = val;
        } 
        
        if (!isFloat) {
            // Integer fields: enforce min/max and round
            if (val < min) { val = min; } 
            if (val > max) { val = max; }
            val = Math.round(val);
            sliderEl.value = val;
            numEl.value = val;
        } else {
            // Float fields: allow any value, only constrain slider
            let sliderVal = val;
            if (sliderVal < min) sliderVal = min;
            if (sliderVal > max) sliderVal = max;
            sliderEl.value = sliderVal;
            // Keep user's input value without constraints
            numEl.value = val;
        }
        commonUpdateActions();
    };
    sliderEl.addEventListener('input', sliderUpdate); 
    numEl.addEventListener('change', numberUpdate);
    numEl.value = sliderEl.value;
}

function setLinkedToValue(sliderEl, inputEl, value) {
    if (!sliderEl || !inputEl) return;
    const min = parseFloat(sliderEl.min);
    const max = parseFloat(sliderEl.max);
    inputEl.value = value;
    sliderEl.value = Math.max(min, Math.min(max, value));
    setPresetToCustom();
    updatePlot();
}

function setupControls() {
    for (const name in PRESETS) { const o=document.createElement('option'); o.value=name; o.textContent=name; presetDropdown.appendChild(o); }
    createCurveCheckboxes(currentParams.active_curves); updateControlsFromCurrentParams();
    let initPreset = "Custom"; const initActiveSort = [...currentParams.active_curves].sort().join(',');
    for (const n in PRESETS) { if (n!=="Custom"&&PRESETS[n].active_curves){ const pActiveSort=[...PRESETS[n].active_curves].sort().join(','); if (pActiveSort===initActiveSort&&PRESETS[n].formula_set===currentParams.formula_set&&PRESETS[n].num_points==currentParams.num_points){ initPreset=n;break;}}}
    if (initPreset==="Custom"&&JSON.stringify(INITIAL_PARAMS.active_curves.sort())===JSON.stringify(FLOWER_CURVES.sort())) initPreset="Flower Set";
    presetDropdown.value = initPreset;

    document.getElementById('start-index-input').addEventListener('change', () => { setPresetToCustom(); updatePlot(); });
    syncSliderAndNumberInput(numPointsSlider, numPointsInput); 
    syncSliderAndNumberInput(mcColorSlider, mcColorInput);
    syncSliderAndNumberInput(mrUpdateSlider, mrUpdateInput); 
    syncSliderAndNumberInput(deltaRSlider, deltaRInput, true);
    syncSliderAndNumberInput(toPeriodSlider, toPeriodInput, true, true); 
    syncSliderAndNumberInput(dDimSlider, dDimInput, true);
    syncSliderAndNumberInput(scatterSizeSlider, scatterSizeInput, true); 
    syncSliderAndNumberInput(primeSizeFactorSlider, primeSizeFactorInput, true);
    syncSliderAndNumberInput(lineWidthSlider, lineWidthInput, true);
    syncSliderAndNumberInput(primeLineWidthSlider, primeLineWidthInput, true);
    syncSliderAndNumberInput(animationFpsSlider, animationFpsInput);

    // T₀ fraction apply handler
    applyFractionBtn.addEventListener('click', () => {
        const numerator = parseFloat(tNumeratorInput.value);
        const denominator = parseFloat(tDenominatorInput.value);
        if (!isNaN(numerator) && !isNaN(denominator) && denominator !== 0) {
            const fraction = numerator / denominator;
            toPeriodInput.value = fraction;
            toPeriodSlider.value = Math.max(parseFloat(toPeriodSlider.min), Math.min(parseFloat(toPeriodSlider.max), fraction));
            setPresetToCustom();
            updatePlot();
        } else {
            alert('Invalid fraction: ensure denominator is not zero and both are valid numbers.');
        }
    });

    // Custom function checkbox handler
    useCustomFunctionCheck.addEventListener('change', () => {
        customFunctionInputs.style.display = useCustomFunctionCheck.checked ? 'block' : 'none';
        currentParams.use_custom_function = useCustomFunctionCheck.checked;
        if (!useCustomFunctionCheck.checked) {
            setPresetToCustom();
            updatePlot();
        }
    });

    // Custom function apply handler
    applyCustomFunctionBtn.addEventListener('click', () => {
        const znFunc = customZnFunction.value.trim();
        const rFunc = customRFunction.value.trim();
        const thetaFunc = customThetaFunction.value.trim();
        const wnFunc = document.getElementById('custom-wn-function').value.trim();
        
        // Validate: either Z_n function OR both r(n) and theta(n)
        if (znFunc && (rFunc || thetaFunc)) {
            alert('Specify either Z_n function OR polar form (r(n) and theta(n)), not both.');
            return;
        }
        if (!znFunc && !(rFunc && thetaFunc)) {
            alert('Specify either Z_n function OR both r(n) and theta(n) functions.');
            return;
        }
        
        currentParams.custom_zn_function = znFunc;
        currentParams.custom_r_function = rFunc;
        currentParams.custom_theta_function = thetaFunc;
        currentParams.custom_wn_function = wnFunc;
        setPresetToCustom();
        updatePlot();
    });

    presetDropdown.addEventListener('change', applyPreset);
    formulaSetRadios.forEach(r => r.addEventListener('change', () => { toggleFormulaSliderVisibility(); setPresetToCustom(); updatePlot(); }));
    
    // Factorization in 2D controls
    const factorizationTypeSelect = document.getElementById('factorization-type-select');
    if (factorizationTypeSelect) {
        factorizationTypeSelect.addEventListener('change', () => { setPresetToCustom(); updatePlot(); });
    }
    const factorizationToSlider = document.getElementById('factorization-to-slider');
    const factorizationToInputEl = document.getElementById('factorization-to-input');
    if (factorizationToSlider && factorizationToInputEl) {
        syncSliderAndNumberInput(factorizationToSlider, factorizationToInputEl, true, true);
    }
    if (factorizationToPhiBtn) factorizationToPhiBtn.addEventListener('click', () => setLinkedToValue(factorizationToSlider, factorizationToInputEl, PHI));
    if (factorizationToPiBtn) factorizationToPiBtn.addEventListener('click', () => setLinkedToValue(factorizationToSlider, factorizationToInputEl, Math.PI));
    if (factorizationToSqrt2Btn) factorizationToSqrt2Btn.addEventListener('click', () => setLinkedToValue(factorizationToSlider, factorizationToInputEl, SQRT2));
    const factorizationW0Check = document.getElementById('factorization-w0-check');
    if (factorizationW0Check) {
        factorizationW0Check.addEventListener('change', () => { setPresetToCustom(); updatePlot(); });
    }
    if (factorizationCustomWnInput) {
        factorizationCustomWnInput.addEventListener('change', () => { setPresetToCustom(); updatePlot(); });
    }

    if (mainToPhiBtn) mainToPhiBtn.addEventListener('click', () => setLinkedToValue(toPeriodSlider, toPeriodInput, PHI));
    if (mainToPiBtn) mainToPiBtn.addEventListener('click', () => setLinkedToValue(toPeriodSlider, toPeriodInput, Math.PI));
    if (mainToSqrt2Btn) mainToSqrt2Btn.addEventListener('click', () => setLinkedToValue(toPeriodSlider, toPeriodInput, SQRT2));

    if (factorizationToolsButton && factorizationToolsModalElement) {
        // Render KaTeX in the hardcoded notation section on first show
        let notationKatexRendered = false;
        factorizationToolsModalElement.addEventListener('shown.bs.modal', () => {
            if (!notationKatexRendered && typeof renderMathInElement !== 'undefined') {
                const notationDiv = document.getElementById('factorization-notation-content');
                if (notationDiv) {
                    TauMath.auto(notationDiv);
                }
                notationKatexRendered = true;
            }
            updateFactorizationToolsTable();
        });

        factorizationToolsButton.addEventListener('click', async () => {
            if (!factorizationToolsModalInstance) {
                factorizationToolsModalInstance = new bootstrap.Modal(factorizationToolsModalElement);
            }
            const startInput = document.getElementById('factorization-export-start-input');
            const endInput = document.getElementById('factorization-export-end-input');
            if (startInput) startInput.value = Math.max(1, currentParams.start_index || 1);
            if (endInput) endInput.value = Math.max(1, (currentParams.start_index || 1) + Math.max(1, currentParams.num_points || 1) - 1);
            setFactorizationExportStatus('Ready.');
            factorizationToolsModalInstance.show();
        });
    }

    const refreshFactorizationExplanationBtn = document.getElementById('factorization-refresh-explanation-btn');
    if (refreshFactorizationExplanationBtn) {
        refreshFactorizationExplanationBtn.addEventListener('click', async () => {
            setFactorizationExportStatus('Loading counting_and_geometry.md...');
            await loadFactorizationMarkdownIntoModal();
            updateFactorizationToolsTable();
            setFactorizationExportStatus('Loaded.');
        });
    }

    const factorizationDownloadCsvBtn = document.getElementById('factorization-download-csv-btn');
    if (factorizationDownloadCsvBtn) {
        factorizationDownloadCsvBtn.addEventListener('click', async () => {
            setFactorizationExportStatus('Preparing CSV...');
            await downloadFactorizationCsv();
            setFactorizationExportStatus('CSV downloaded.');
        });
    }

    const factorizationDownloadImageBtn = document.getElementById('factorization-download-image-btn');
    if (factorizationDownloadImageBtn) {
        factorizationDownloadImageBtn.addEventListener('click', () => {
            tau.saveImage({
                format: 'png',
                filename: `factorization_plot_${Date.now()}`,
                width: 1600,
                height: 900
            });
            setFactorizationExportStatus('Image download started.');
        });
    }

    const factorizationDownloadGifBtn = document.getElementById('factorization-download-gif-btn');
    if (factorizationDownloadGifBtn) {
        factorizationDownloadGifBtn.addEventListener('click', async () => {
            try {
                await downloadFactorizationGif();
            } catch (e) {
                console.error(e);
                setFactorizationExportStatus(`GIF export failed: ${e.message || e}`);
            }
        });
    }

    const factorizationDownloadZipBtn = document.getElementById('factorization-download-zip-btn');
    if (factorizationDownloadZipBtn) {
        factorizationDownloadZipBtn.addEventListener('click', async () => {
            try {
                await downloadFactorizationZipFrames();
            } catch (e) {
                console.error(e);
                setFactorizationExportStatus(`ZIP export failed: ${e.message || e}`);
            }
        });
    }

    // Shared "Export 3D plot to Life 3D JSON" — used by both the top button and the modal button.
    // Strategy: 1 voxel per monad. Auto-size grid in [16, 256] until distinct input points map to
    // distinct voxels (or hit the hard cap, in which case we accept some collisions).
    function buildLife3dExportPayload() {
        const gd = {data:tau.traces};
        if (!gd || !gd.data) throw new Error('No plot data.');
        const cssToHue = (css) => {
            if (typeof css !== 'string') return NaN;
            if(css.startsWith('hsl('))return parseFloat(css.slice(4));
            const probe = document.createElement('div');
            probe.style.color = css;
            document.body.appendChild(probe);
            const rgb = getComputedStyle(probe).color;
            document.body.removeChild(probe);
            const m = rgb.match(/rgba?\(([^)]+)\)/);
            if (!m) return NaN;
            const [r, g, b] = m[1].split(',').map(s => parseFloat(s) / 255);
            const max = Math.max(r,g,b), min = Math.min(r,g,b), d = max - min;
            if (d === 0) return 0;
            let h;
            if (max === r) h = ((g-b)/d) % 6;
            else if (max === g) h = (b-r)/d + 2;
            else h = (r-g)/d + 4;
            h *= 60; if (h < 0) h += 360;
            return h;
        };
        const raw = [];
        for (const tr of gd.data) {
            if (!tr.marker || tr.type !== 'scatter3d' || !tr.x || !tr.y || !tr.z) continue;
            const colors = tr.marker && tr.marker.color;
            const N = tr.x.length;
            for (let i = 0; i < N; i++) {
                const x = tr.x[i], y = tr.y[i], z = tr.z[i];
                if (![x,y,z].every(Number.isFinite)) continue;
                const c = Array.isArray(colors) ? colors[i] : colors;
                const h = cssToHue(c);
                const pt = { x, y, z };
                if (!Number.isNaN(h)) pt.hue = +h.toFixed(2);
                raw.push(pt);
            }
        }
        if (!raw.length) throw new Error('No 3D points found in current plot.');
        // Collapse exact duplicates (same monad sent multiple times)
        const dedup = new Map();
        for (const p of raw) {
            const k = `${p.x}|${p.y}|${p.z}`;
            if (!dedup.has(k)) dedup.set(k, p);
        }
        const points = [...dedup.values()];
        // Bounding box
        let minX=Infinity,minY=Infinity,minZ=Infinity,maxX=-Infinity,maxY=-Infinity,maxZ=-Infinity;
        for (const p of points) {
            if (p.x<minX) minX=p.x; if (p.x>maxX) maxX=p.x;
            if (p.y<minY) minY=p.y; if (p.y>maxY) maxY=p.y;
            if (p.z<minZ) minZ=p.z; if (p.z>maxZ) maxZ=p.z;
        }
        const dx = maxX-minX || 1, dy = maxY-minY || 1, dz = maxZ-minZ || 1;
        const D = Math.max(dx, dy, dz);
        // Search smallest cubic side that yields no voxel collisions among unique points.
        // Capped at 128 (Life 3D practical max — bigger than that hangs the tab).
        const HARD_CAP = 128;
        let chosen = HARD_CAP, collisions = 0;
        let side = Math.max(16, Math.min(HARD_CAP, Math.ceil(Math.cbrt(points.length) * 1.5)));
        while (true) {
            const scale = (side - 1) / D;
            const seen = new Set();
            let coll = 0;
            for (const p of points) {
                const xi = Math.round((p.x - minX) * scale);
                const yi = Math.round((p.y - minY) * scale);
                const zi = Math.round((p.z - minZ) * scale);
                const k = (zi*side + yi)*side + xi;
                if (seen.has(k)) coll++; else seen.add(k);
            }
            if (coll === 0) { chosen = side; collisions = 0; break; }
            if (side >= HARD_CAP) { chosen = HARD_CAP; collisions = coll; break; }
            side = Math.min(HARD_CAP, Math.ceil(side * 1.4));
        }
        return { points, side: chosen, collisions };
    }

    function downloadLife3dExport(statusFn) {
        try {
            const { points, side, collisions } = buildLife3dExportPayload();
            const data = { grid: [side, side, side], rule: 'B6/S5,6,7', wrap: true, points };
            const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `curve_to_life3d_${Date.now()}.json`;
            document.body.appendChild(a); a.click(); a.remove();
            URL.revokeObjectURL(a.href);
            const msg = collisions
                ? `Exported ${points.length} points → ${side}³ grid (capped; ${collisions} monads share voxels).`
                : `Exported ${points.length} points → ${side}³ grid (1 voxel per monad). Open Life 3D → Init JSON.`;
            if (statusFn) statusFn(msg);
            return msg;
        } catch (e) {
            console.error(e);
            const m = `Export failed: ${e.message || e}`;
            if (statusFn) statusFn(m); else alert(m);
        }
    }

    const exportLife3dTopBtn = document.getElementById('exportLife3dTopBtn');
    if (exportLife3dTopBtn) {
        exportLife3dTopBtn.addEventListener('click', () => {
            const status = downloadLife3dExport(setFactorizationExportStatus);
            if (status) {
                const old = exportLife3dTopBtn.textContent;
                exportLife3dTopBtn.textContent = '✓ Sent!';
                setTimeout(() => { exportLife3dTopBtn.textContent = old; }, 1400);
            }
        });
    }

    const factorizationExportLife3dBtn = document.getElementById('factorization-export-life3d-btn');
    if (factorizationExportLife3dBtn) {
        factorizationExportLife3dBtn.addEventListener('click', () => {
            downloadLife3dExport(setFactorizationExportStatus);
        });
    }


    document.getElementById('sendToMidiTopBtn').addEventListener('click',()=>tau.sendMidi());
    // Highlight primes checkbox with marker dropdown visibility toggle
    highlightPrimesCheck.addEventListener('change', () => {
        primeMarkerControls.style.display = highlightPrimesCheck.checked ? 'block' : 'none';
        setPresetToCustom();
        updatePlot();
    });
    
    // Prime marker select
    primeMarkerSelect.addEventListener('change', () => {
        setPresetToCustom();
        updatePlot();
    });
    
    // Prime lines checkbox with controls visibility toggle
    primeLinesCheck.addEventListener('change', () => {
        primeLineControls.style.display = primeLinesCheck.checked ? 'block' : 'none';
        setPresetToCustom();
        updatePlot();
    });
    
    // Only one color rule can own a chord. Repaint the current frame without
    // restarting the animation or recomputing user-supplied coordinates.
    for(const control of [...primeColorModes,sourceStyle])control.addEventListener('change',()=>{
        syncPrimeColors(control===sourceStyle?sourceCheck:control.checked?control:null);
        setPresetToCustom();
        currentParams.prime_lines_color_by_source=sourceCheck.checked;
        currentParams.prime_lines_source_style=sourceStyle.value;
        currentParams.prime_lines_color_by_angle=angleCheck.checked;
        currentParams.prime_lines_color_by_distance=primeLinesColorByDistanceCheck.checked;
        tau.refresh();
    });

    // Color A and B inputs
    document.getElementById('color-a-input').addEventListener('change', () => {
        setPresetToCustom();
        updatePlot();
    });
    document.getElementById('color-b-input').addEventListener('change', () => {
        setPresetToCustom();
        updatePlot();
    });
    
    [lineBetweenDotsCheck, showAllPointIndicesCheck, showPrimeIndicesCheck, showIndexModMcCheck, reverseOrderCheck, animatePointsCheck].forEach(c => c.addEventListener('change', () => { 
        setPresetToCustom(); 
        updatePlot(); 
    }));

    document.getElementById('selectFlowerCurves').addEventListener('click',()=>selectCurveSet(FLOWER_CURVES));
    document.getElementById('selectWormholeCurves').addEventListener('click',()=>selectCurveSet(WORMHOLE_CURVES));
    document.getElementById('selectAtomCurves').addEventListener('click',()=>selectCurveSet(ATOM_CURVES));
    document.getElementById('deselectAllCurves').addEventListener('click',()=>selectCurveSet([]));
    
    const resetViewBtn = document.getElementById('resetViewButton');
    if (resetViewBtn) {
        resetViewBtn.addEventListener('click', () => {
            const topView = { up: { x: 0, y: 1, z: 0 }, center: { x: 0, y: 0, z: 0 }, eye: { x: 0, y: 0, z: 2.5 } };
            tau.camera(topView);
        });
    }

    // Save View Button
    if (saveViewButton) {
        saveViewButton.addEventListener('click', async () => {
            try {
                const gd = document.getElementById('plotDiv');
                const camera = tau.getCamera();
                
                // Create timestamp
                const now = new Date();
                const timestamp = now.toISOString().replace(/[:.]/g, '-').split('T')[0] + '_' + 
                                 now.toTimeString().split(' ')[0].replace(/:/g, '-');
                
                // Create short parameter string for filename
                const paramStr = `N${currentParams.num_points}_Mc${currentParams.M_c_color}_` +
                               `${currentParams.formula_set === "User's Formulas" ? 'User' : 'Insp'}`;
                
                // Full save data: include base arrays + derived curves for animation-ready rehydrate
                const saveData = buildSavePayload(camera);
                
                // Try to use File System Access API if available
                if ('showSaveFilePicker' in window) {
                    const dirHandle = await window.showDirectoryPicker();
                    
                    // Create or get 'saved_views' folder
                    const savedViewsDir = await dirHandle.getDirectoryHandle('saved_views', { create: true });
                    
                    // Create subfolder by date
                    const dateFolder = now.toISOString().split('T')[0];
                    const dateDirHandle = await savedViewsDir.getDirectoryHandle(dateFolder, { create: true });
                    
                    const filename = `view_${paramStr}_${timestamp}_${crypto.getRandomValues(new Uint32Array(1))[0].toString(36)}.json`;
                    const fileHandle = await dateDirHandle.getFileHandle(filename, { create: true });
                    const writable = await fileHandle.createWritable();
                    await writable.write(JSON.stringify(saveData, null, 2));
                    await writable.close();
                    
                    alert(`View saved to: saved_views/${dateFolder}/${filename}`);
                } else {
                    // Fallback: download as file
                    const blob = new Blob([JSON.stringify(saveData, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `view_${paramStr}_${timestamp}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                    alert('View downloaded. Please organize into saved_views folder manually.');
                }
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Save error:', err);
                    alert('Error saving view: ' + err.message);
                }
            }
        });
    }

    // Load View Button
    if (loadViewButton && loadViewFileInput) {
        loadViewButton.addEventListener('click', () => {
            loadViewFileInput.click();
        });
        

        window.fbuncLoadView = data => tau.load(data);
        loadViewFileInput.addEventListener('change', async e => {
            const file=e.target.files[0];
            if(!file) return;
            try {
                const view=JSON.parse(await file.text());
                tau.importView(view,file.name);
            } catch(err) { tau.notify('Cannot load view. '+err.message); }
            finally { e.target.value=''; }
        });
    }
    if (showInfoButton) { showInfoButton.addEventListener('click', () => { if (!infoModalInstance) infoModalInstance = new bootstrap.Modal(infoModalElement); if (typeof marked !== 'undefined' && typeof renderMathInElement !== 'undefined') { infoModalBody.innerHTML=TauMath.markdown(markdownContent,'explanation'); } else { infoModalBody.innerHTML = "<p>Markdown/KaTeX library error or content missing.</p>"; } infoModalInstance.show(); }); }
}


document.addEventListener('DOMContentLoaded',()=>{
    setupControls();
    initZnExtension();
    TauMath.controls();tau.start();
});

// ================================================================================
// COMPASS NUMBERS EXTENSION - Z_n Curves from Jupyter Notebook
// This section adds the ability to visualize compass number atlas plots
// where w_n = log(|z_n|) with z_n = x_n + i*y_n (complex log representation)
// ================================================================================

// Z_n Transform definitions - these are optional additions that appear in a separate group
// Each transform includes detailed formula explanation for the info panel
// 
// From the Jupyter notebook compass_numbers.ipynb:
// Given Z_n = u_n + i·v_n (complex number), we compute:
//   r_n = |Z_n| = sqrt(u_n² + v_n²)
//   θ_n = arg(Z_n) = atan2(v_n, u_n)
//   log(Z_n) = log(r_n) + i·θ_n
//   i·log(Z_n) = -θ_n + i·log(r_n)
//
// The notebook uses these representations:
// - atlas.real, atlas.imag → (u_n, v_n)
// - np.abs(atlas), np.angle(atlas) → (r_n, θ_n)  
// - 1j*np.log(atlas) → (-θ_n, log(r_n)) as (real, imag)
// - np.log(atlas) → (log(r_n), θ_n) as (real, imag)

function getCompassComponents(n, filterType) {
    const T_y = 7, T_m = 12, T_d = 31, T_h = 24;
    let r_y = 1, r_m = 1, r_d = 1, r_h = 1;
    
    if (filterType === 'filter1') {
        r_y = 24; r_m = 12; r_d = 3; r_h = 1;
    } else if (filterType === 'filter2') {
        r_y = 1/Math.pow(2, 2);
        r_m = 1/Math.pow(2, 4);
        r_d = 1/Math.pow(2, 2*Math.PI);
        r_h = 1/Math.pow(2, 10);
    }

    const startDate = new Date('2023-01-01T00:00:00');
    const currentDate = new Date(startDate.getTime() + n * 3600 * 1000);
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    const day = currentDate.getDate();
    const hour = currentDate.getHours();

    const theta_y = (2 * Math.PI / T_y) * year;
    const theta_m = (2 * Math.PI / T_m) * month;
    const theta_d = (2 * Math.PI / T_d) * day;
    const theta_h = (2 * Math.PI / T_h) * hour;

    return {
        y: { re: r_y * Math.cos(theta_y), im: r_y * Math.sin(theta_y) },
        m: { re: r_m * Math.cos(theta_m), im: r_m * Math.sin(theta_m) },
        d: { re: r_d * Math.cos(theta_d), im: r_d * Math.sin(theta_d) },
        h: { re: r_h * Math.cos(theta_h), im: r_h * Math.sin(theta_h) }
    };
}

const znTransforms = [
    // Compass Components
    {name:"Z_Year",group:"Zn_components",
     formula:"$Z_y = r_y e^{i \\omega_y y}$",
     pythonRef:"y_hat",
     func:(u,v,w,n)=>{const c=getCompassComponents(n, currentParams.compass_filter).y; const r=Math.sqrt(c.re*c.re+c.im*c.im); return[c.re,c.im,(r>0)?Math.log(r):-10];}},
    {name:"Z_Month",group:"Zn_components",
     formula:"$Z_m = r_m e^{i \\omega_m m}$",
     pythonRef:"m_hat",
     func:(u,v,w,n)=>{const c=getCompassComponents(n, currentParams.compass_filter).m; const r=Math.sqrt(c.re*c.re+c.im*c.im); return[c.re,c.im,(r>0)?Math.log(r):-10];}},
    {name:"Z_Day",group:"Zn_components",
     formula:"$Z_d = r_d e^{i \\omega_d d}$",
     pythonRef:"d_hat",
     func:(u,v,w,n)=>{const c=getCompassComponents(n, currentParams.compass_filter).d; const r=Math.sqrt(c.re*c.re+c.im*c.im); return[c.re,c.im,(r>0)?Math.log(r):-10];}},
    {name:"Z_Hour",group:"Zn_components",
     formula:"$Z_h = r_h e^{i \\omega_h h}$",
     pythonRef:"h_hat",
     func:(u,v,w,n)=>{const c=getCompassComponents(n, currentParams.compass_filter).h; const r=Math.sqrt(c.re*c.re+c.im*c.im); return[c.re,c.im,(r>0)?Math.log(r):-10];}},
    
    // Atlas transforms: (±u, ±v, log(r)) - replicates color_atlas plots with log height
    // Python equivalent: color_atlas(atlas, ...) with w = log(|atlas|)
    {name:"Z_A",group:"Zn_atlas_xyz",
     formula:"$(u_n, v_n, \\log(r_n))$ where $r_n = |Z_n| = \\sqrt{u_n^2 + v_n^2}$",
     pythonRef:"atlas.real, atlas.imag, np.log(np.abs(atlas))",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const w_log=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[u,v,w_log];}},
    {name:"Z_B",group:"Zn_atlas_xyz",
     formula:"$(u_n, -v_n, \\log(r_n))$",
     pythonRef:"atlas.real, -atlas.imag, np.log(np.abs(atlas))",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const w_log=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[u,-v,w_log];}},
    {name:"Z_C",group:"Zn_atlas_xyz",
     formula:"$(-u_n, v_n, \\log(r_n))$",
     pythonRef:"-atlas.real, atlas.imag, np.log(np.abs(atlas))",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const w_log=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[-u,v,w_log];}},
    {name:"Z_D",group:"Zn_atlas_xyz",
     formula:"$(-u_n, -v_n, \\log(r_n))$",
     pythonRef:"-atlas.real, -atlas.imag, np.log(np.abs(atlas))",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const w_log=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[-u,-v,w_log];}},
    {name:"Z_E",group:"Zn_atlas_yxz",
     formula:"$(v_n, u_n, \\log(r_n))$ — axis swap",
     pythonRef:"atlas.imag, atlas.real, np.log(np.abs(atlas))",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const w_log=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[v,u,w_log];}},
    {name:"Z_F",group:"Zn_atlas_yxz",
     formula:"$(v_n, -u_n, \\log(r_n))$",
     pythonRef:"atlas.imag, -atlas.real, np.log(np.abs(atlas))",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const w_log=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[v,-u,w_log];}},
    {name:"Z_G",group:"Zn_atlas_yxz",
     formula:"$(-v_n, u_n, \\log(r_n))$",
     pythonRef:"-atlas.imag, atlas.real, np.log(np.abs(atlas))",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const w_log=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[-v,u,w_log];}},
    {name:"Z_H",group:"Zn_atlas_yxz",
     formula:"$(-v_n, -u_n, \\log(r_n))$",
     pythonRef:"-atlas.imag, -atlas.real, np.log(np.abs(atlas))",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const w_log=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[-v,-u,w_log];}},
    
    // Log-polar transforms: np.log(atlas) = log(r) + i·θ
    // Python: bad_atlas_f2 = np.log(atlas_filter_2); plt.plot(bad_atlas_f2.real, bad_atlas_f2.imag)
    {name:"Z_log_real",group:"Zn_log_plane",
     formula:"$(\\log(r_n), \\theta_n, w_n)$ — $\\log(Z_n) = \\log(r_n) + i\\theta_n$",
     pythonRef:"np.log(atlas).real, np.log(atlas).imag, w",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const theta=Math.atan2(v,u);const log_r=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[log_r,theta,w];}},
    {name:"Z_log_imag",group:"Zn_log_plane",
     formula:"$(\\theta_n, \\log(r_n), w_n)$ — swapped log-polar",
     pythonRef:"np.log(atlas).imag, np.log(atlas).real, w",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const theta=Math.atan2(v,u);const log_r=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[theta,log_r,w];}},
    
    // i·log(Z) transforms: i·log(Z) = i·(log(r) + i·θ) = -θ + i·log(r)
    // Python: bad_atlas_f3 = 1j*np.log(atlas); plt.plot(bad_atlas_f3.real, bad_atlas_f3.imag)
    {name:"Z_ilog_A",group:"Zn_ilog",
     formula:"$(-\\theta_n, \\log(r_n), w_n)$ — $i \\cdot \\log(Z_n) = -\\theta_n + i\\log(r_n)$",
     pythonRef:"(1j*np.log(atlas)).real, (1j*np.log(atlas)).imag, w",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const theta=Math.atan2(v,u);const log_r=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[-theta,log_r,w];}},
    {name:"Z_ilog_B",group:"Zn_ilog",
     formula:"$(\\theta_n, -\\log(r_n), w_n)$ — negated i·log",
     pythonRef:"np.angle(atlas), -np.log(np.abs(atlas)), w",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const theta=Math.atan2(v,u);const log_r=(r>0)?Math.log(r):(r===0?-Infinity:NaN);return[theta,-log_r,w];}},
    
    // Bad atlas transforms: (r, θ) or (θ, r) as coordinates
    // Python: bad_atlas = np.abs(atlas) + 1j*np.angle(atlas); plt.plot(bad_atlas.real, bad_atlas.imag)
    {name:"Z_bad_A",group:"Zn_bad_atlas",
     formula:"$(r_n, \\theta_n, w_n)$ — $B_n = r_n + i\\theta_n$",
     pythonRef:"np.abs(atlas), np.angle(atlas), w",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const theta=Math.atan2(v,u);return[r,theta,w];}},
    {name:"Z_bad_B",group:"Zn_bad_atlas",
     formula:"$(\\theta_n, r_n, w_n)$ — swapped $B_n = \\theta_n + ir_n$",
     pythonRef:"np.angle(atlas), np.abs(atlas), w",
     func:(u,v,w)=>{const r=Math.sqrt(u*u+v*v);const theta=Math.atan2(v,u);return[theta,r,w];}}
];

// Context information for Z_n curves - displayed in side panel when selected
// This replicates the mathematical context from compass_numbers.ipynb
const znContextInfo = `
## $Z_n$ Compass Numbers (from Jupyter Notebook)

These curves replicate the atlas visualizations from \`compass_numbers.ipynb\`, using the same coloring scheme (HSV based on $n \\mod M_c$).

### Compass Components
The "Compass Numbers" formula set constructs the Atlas from four components:
- **Year ($Z_y$):** Period $T_y=7$
- **Month ($Z_m$):** Period $T_m=12$
- **Day ($Z_d$):** Period $T_d=31$
- **Hour ($Z_h$):** Period $T_h=24$

$$Z_{total} = Z_y + Z_m + Z_d + Z_h$$

### Filters
- **Unfiltered:** All radii $r=1$.
- **Filter 1:** Weighted radii ($r_y=24, r_m=12, r_d=3, r_h=1$).
- **Filter 2:** Powers of 2 ($r_y=2^{-2}, r_m=2^{-4}, r_d=2^{-2\\pi}, r_h=2^{-10}$).

### Base Complex Number

Given the curve's base coordinates $(u_n, v_n)$, we form:
$$Z_n = u_n + i \\cdot v_n$$

### Derived Quantities

From $Z_n$ we compute:
- **Modulus:** $r_n = |Z_n| = \\sqrt{u_n^2 + v_n^2}$
- **Argument:** $\\theta_n = \\arg(Z_n) = \\operatorname{atan2}(v_n, u_n)$
- **Complex logarithm:** $\\log(Z_n) = \\log(r_n) + i\\theta_n$
- **Rotated log:** $i \\cdot \\log(Z_n) = -\\theta_n + i\\log(r_n)$

### Python Code Reference

From the notebook:
\`\`\`python
# Basic atlas
atlas = y_hat + m_hat + d_hat + h_hat

# Log transformations  
bad_atlas_f3 = 1j * np.log(atlas)  # i·log(Z)
bad_atlas_f2 = np.log(atlas_filter_2)  # log(Z)

# Bad atlas (r, θ as real/imag)
bad_atlas = np.abs(atlas) + 1j * np.angle(atlas)
\`\`\`

---

## Z_n Transform Formulas

### Group: Zn_components (Individual Compass Numbers)
These display the individual components $Z_y, Z_m, Z_d, Z_h$ with $w_n = \\log(r_n)$.

| Curve | Output $(x, y, z)$ | Description |
|-------|-------------------|-------------|
| **Z_Year** | $(Re(Z_y), Im(Z_y), \\log |Z_y|)$ | Year component |
| **Z_Month** | $(Re(Z_m), Im(Z_m), \\log |Z_m|)$ | Month component |
| **Z_Day** | $(Re(Z_d), Im(Z_d), \\log |Z_d|)$ | Day component |
| **Z_Hour** | $(Re(Z_h), Im(Z_h), \\log |Z_h|)$ | Hour component |

### Group: Zn_atlas (u,v,log(r))
These use the original $(u_n, v_n)$ with $w_n = \\log(r_n)$:

| Curve | Output $(x, y, z)$ | Python Equivalent |
|-------|-------------------|-------------------|
| **Z_A** | $(u_n, v_n, \\log r_n)$ | \`atlas.real, atlas.imag, np.log(np.abs(atlas))\` |
| **Z_B** | $(u_n, -v_n, \\log r_n)$ | \`atlas.real, -atlas.imag, ...\` |
| **Z_C** | $(-u_n, v_n, \\log r_n)$ | \`-atlas.real, atlas.imag, ...\` |
| **Z_D** | $(-u_n, -v_n, \\log r_n)$ | \`-atlas.real, -atlas.imag, ...\` |
| **Z_E** | $(v_n, u_n, \\log r_n)$ | \`atlas.imag, atlas.real, ...\` |
| **Z_F** | $(v_n, -u_n, \\log r_n)$ | \`atlas.imag, -atlas.real, ...\` |
| **Z_G** | $(-v_n, u_n, \\log r_n)$ | \`-atlas.imag, atlas.real, ...\` |
| **Z_H** | $(-v_n, -u_n, \\log r_n)$ | \`-atlas.imag, -atlas.real, ...\` |

### Group: Zn_log_plane (log(r), θ)
Using $\\log(Z_n) = \\log(r_n) + i\\theta_n$:

| Curve | Output $(x, y, z)$ | Description |
|-------|-------------------|-------------|
| **Z_log_real** | $(\\log r_n, \\theta_n, w_n)$ | Log-polar: real part first |
| **Z_log_imag** | $(\\theta_n, \\log r_n, w_n)$ | Log-polar: imag part first |

### Group: Zn_ilog (i·log(Z))
Using $i \\cdot \\log(Z_n) = -\\theta_n + i\\log(r_n)$:

| Curve | Output $(x, y, z)$ | Python Reference |
|-------|-------------------|------------------|
| **Z_ilog_A** | $(-\\theta_n, \\log r_n, w_n)$ | \`(1j*np.log(atlas)).real, .imag\` |
| **Z_ilog_B** | $(\\theta_n, -\\log r_n, w_n)$ | Negated version |

### Group: Zn_bad_atlas (r, θ)
The "bad atlas" from notebook: $B_n = r_n + i\\theta_n$

| Curve | Output $(x, y, z)$ | Python Reference |
|-------|-------------------|------------------|
| **Z_bad_A** | $(r_n, \\theta_n, w_n)$ | \`np.abs(atlas), np.angle(atlas)\` |
| **Z_bad_B** | $(\\theta_n, r_n, w_n)$ | Swapped version |

---

### Coloring

Colors use the **same HSV colormap** as main curves:
$$C_n = \\text{HSV}\\left(\\frac{(n \\mod M_c) \\cdot 360}{M_c}, 100\\%, 50\\%\\right)$$

This matches the notebook's \`color_atlas()\` function with \`cmap='hsv'\`.
`;

// Store for Z_n checkboxes
let znCurveCheckboxes = {};

// Flag to track if Z_n extension is initialized
let znExtensionInitialized = false;

// Initialize Z_n extension (called after main setup)
function initZnExtension() {
    if (znExtensionInitialized) return;
    znExtensionInitialized = true;

    // Add Z_n curve checkboxes to the curve selection panel
    const curveSelectionPanel = document.getElementById('curve-selection-panel');
    if (!curveSelectionPanel) return;

    // Add separator
    const separator = document.createElement('hr');
    separator.style.borderColor = '#00bc8c';
    separator.style.marginTop = '1rem';
    curveSelectionPanel.appendChild(separator);

    // Add Z_n section header
    const znHeader = document.createElement('h5');
    znHeader.textContent = 'Z_n Curves (Compass Numbers)';
    znHeader.style.marginTop = '0.5rem';
    znHeader.style.color = '#f39c12';
    curveSelectionPanel.appendChild(znHeader);

    // Add info button for Z_n context
    const znInfoBtn = document.createElement('button');
    znInfoBtn.type = 'button';
    znInfoBtn.className = 'btn btn-sm btn-outline-warning mb-2';
    znInfoBtn.textContent = 'Z_n Info';
    znInfoBtn.id = 'znInfoButton';
    curveSelectionPanel.appendChild(znInfoBtn);

    // Create modal for Z_n info
    const znModalHtml = `
        <div class="modal fade" id="znInfoModal" tabindex="-1" aria-labelledby="znInfoModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="znInfoModalLabel" style="color: #f39c12;">Z_n Compass Numbers Context</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body" id="znInfoModalBody"></div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', znModalHtml);

    let znInfoModalInstance = null;
    znInfoBtn.addEventListener('click', () => {
        if (!znInfoModalInstance) {
            znInfoModalInstance = new bootstrap.Modal(document.getElementById('znInfoModal'));
        }
        const znModalBody = document.getElementById('znInfoModalBody');
        if (typeof marked !== 'undefined' && typeof renderMathInElement !== 'undefined') {
            znModalBody.innerHTML=TauMath.markdown(znContextInfo,'compass');
        } else {
            znModalBody.innerHTML = '<p>Z_n curves use w_n = log(|z_n|) where z_n = x_n + i*y_n</p>';
        }
        znInfoModalInstance.show();
    });

    // Create checkbox groups for Z_n transforms
    const znGroups = {};
    znTransforms.forEach(t => {
        if (!znGroups[t.group]) {
            const gD = document.createElement('div');
            gD.className = 'curve-group-container';
            gD.style.borderColor = '#f39c12';
            const gT = document.createElement('h6');
            gT.textContent = t.group.replace(/_/g, ' ').replace('Zn ', 'Z_n ');
            gT.style.color = '#f39c12';
            gD.appendChild(gT);
            curveSelectionPanel.appendChild(gD);
            znGroups[t.group] = gD;
        }

        const fcD = document.createElement('div');
        fcD.className = 'form-check form-check-inline';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'form-check-input zn-curve-select-checkbox';
        cb.id = `zn_curve_checkbox_${t.name}`;
        cb.value = t.name;
        cb.checked = false; // Start unchecked
        // Add tooltip with formula and python reference
        cb.title = t.formula ? `${t.formula}\nPython: ${t.pythonRef}` : t.name;
        const lbl = document.createElement('label');
        lbl.className = 'form-check-label';
        lbl.htmlFor = cb.id;
        lbl.textContent = t.name;
        lbl.style.color = '#f39c12';
        lbl.title = cb.title; // Same tooltip on label
        fcD.appendChild(cb);
        fcD.appendChild(lbl);
        znGroups[t.group].appendChild(fcD);
        znCurveCheckboxes[t.name] = cb;

        cb.addEventListener('change', () => {
            setPresetToCustom();
            updateZnPlot();
        });
    });

    // Add helper buttons for Z_n curves
    const znHelperDiv = document.createElement('div');
    znHelperDiv.className = 'mb-2 mt-2';
    znHelperDiv.id = 'zn-curve-helpers';
    
    const selectAllZnBtn = document.createElement('button');
    selectAllZnBtn.type = 'button';
    selectAllZnBtn.className = 'btn btn-sm btn-outline-warning me-1 mb-1';
    selectAllZnBtn.textContent = 'All Z_n';
    selectAllZnBtn.addEventListener('click', () => {
        Object.values(znCurveCheckboxes).forEach(cb => cb.checked = true);
        updateZnPlot();
    });

    const selectAtlasZnBtn = document.createElement('button');
    selectAtlasZnBtn.type = 'button';
    selectAtlasZnBtn.className = 'btn btn-sm btn-outline-warning me-1 mb-1';
    selectAtlasZnBtn.textContent = 'Atlas (u,v,log r)';
    selectAtlasZnBtn.addEventListener('click', () => {
        Object.values(znCurveCheckboxes).forEach(cb => {
            cb.checked = cb.value.startsWith('Z_A') || cb.value.startsWith('Z_B') || 
                         cb.value.startsWith('Z_C') || cb.value.startsWith('Z_D') ||
                         cb.value.startsWith('Z_E') || cb.value.startsWith('Z_F') ||
                         cb.value.startsWith('Z_G') || cb.value.startsWith('Z_H');
        });
        updateZnPlot();
    });

    const selectLogZnBtn = document.createElement('button');
    selectLogZnBtn.type = 'button';
    selectLogZnBtn.className = 'btn btn-sm btn-outline-warning me-1 mb-1';
    selectLogZnBtn.textContent = 'log/ilog';
    selectLogZnBtn.addEventListener('click', () => {
        Object.values(znCurveCheckboxes).forEach(cb => {
            cb.checked = cb.value.includes('log') || cb.value.includes('ilog');
        });
        updateZnPlot();
    });

    const selectBadZnBtn = document.createElement('button');
    selectBadZnBtn.type = 'button';
    selectBadZnBtn.className = 'btn btn-sm btn-outline-warning me-1 mb-1';
    selectBadZnBtn.textContent = 'Bad (r,θ)';
    selectBadZnBtn.addEventListener('click', () => {
        Object.values(znCurveCheckboxes).forEach(cb => {
            cb.checked = cb.value.includes('bad');
        });
        updateZnPlot();
    });

    const deselectAllZnBtn = document.createElement('button');
    deselectAllZnBtn.type = 'button';
    deselectAllZnBtn.className = 'btn btn-sm btn-outline-secondary me-1 mb-1';
    deselectAllZnBtn.textContent = 'None';
    deselectAllZnBtn.addEventListener('click', () => {
        Object.values(znCurveCheckboxes).forEach(cb => cb.checked = false);
        updateZnPlot();
    });

    znHelperDiv.appendChild(selectAllZnBtn);
    znHelperDiv.appendChild(selectAtlasZnBtn);
    znHelperDiv.appendChild(selectLogZnBtn);
    znHelperDiv.appendChild(selectBadZnBtn);
    znHelperDiv.appendChild(deselectAllZnBtn);
    curveSelectionPanel.appendChild(znHelperDiv);
}

// Get active Z_n curves
function getActiveZnCurves() {
    return znTransforms.filter(t => znCurveCheckboxes[t.name] && znCurveCheckboxes[t.name].checked);
}

// Update plot with Z_n curves (called on Z_n checkbox changes)
function updateZnPlot() {
    currentParams.zn_curves=getActiveZnCurves().map(t=>t.name);
    tau.refresh();
}
function drawPlotDataWithZn(n_array_subset, u_base_subset, v_base_subset, w_base_subset) {
    updatePrimeTable(n_array_subset);
    const plotDivEl = document.getElementById('plotDiv');
    if (!plotDivEl) return;

    let isEmptyCall = (!n_array_subset || n_array_subset.length === 0);
    if (currentParams.num_points === 0) { tau.draw([],[]); return; }
    if (isEmptyCall && (!currentParams.animate_points || (currentParams.animate_points && currentAnimationFramePointIndex > 1) || (currentParams.animate_points && fullCoordDataCache && fullCoordDataCache.n_array.length === 0))) {
        tau.draw([],[]); return;
    }
    
    const point_colors_subset = generatePointColorStrings(n_array_subset, currentParams.M_c_color, currentParams.use_special_coloring, currentParams.color_a, currentParams.color_b);
    const active_transforms = transforms.filter(t => curveCheckboxes[t.name] && curveCheckboxes[t.name].checked);
    const active_zn_transforms = getActiveZnCurves();
    const fig_data = []; 
    
    const primes_indices_in_subset = (currentParams.highlight_primes || currentParams.prime_lines || currentParams.show_prime_point_indices) ? 
        n_array_subset.map((n_val, i_subset) => isPrimeAtPlotIndex(n_val) ? i_subset : -1).filter(i => i !== -1) : [];

    // Process original transforms
    for (const t of active_transforms) {
        const x=[],y=[],z=[]; 
        for(let i=0; i < n_array_subset.length; i++){ 
            const[xt,yt,zt]=t.func(u_base_subset[i],v_base_subset[i],w_base_subset[i], n_array_subset[i], i); 
            x.push(xt);y.push(yt);z.push(zt); 
        }
        
        const sz=new Array(n_array_subset.length).fill(currentParams.scatter_size); 
        const sy=new Array(n_array_subset.length).fill('circle'); 
        const mc = [...point_colors_subset]; 
        const mo = new Array(n_array_subset.length).fill(0.9);

        if(currentParams.highlight_primes) {
            const primeMarker = currentParams.prime_marker || 'diamond';
            primes_indices_in_subset.forEach(idx_in_subset =>{ 
                if(idx_in_subset < n_array_subset.length){ 
                    sz[idx_in_subset]=currentParams.scatter_size*currentParams.prime_size_factor; 
                    sy[idx_in_subset]=primeMarker; 
                }
            }); 
        }
        
        let trace_mode = currentParams.line_between_dots ? 'lines+markers' : 'markers';
        let trace_text_values = new Array(n_array_subset.length).fill("");
        let trace_text_font_colors = new Array(n_array_subset.length).fill('rgba(0,0,0,0)');
        let trace_text_font_config;
        let apply_text_styling = false;

        if (currentParams.show_prime_point_indices && n_array_subset.length > 0) {
            trace_mode += '+text';
            apply_text_styling = true;
            primes_indices_in_subset.forEach(idx_in_subset => {
                if (idx_in_subset < n_array_subset.length) {
                    const n_val = n_array_subset[idx_in_subset];
                    const n_display = getNumberValueFromPlotIndex(n_val);
                    const display_val = currentParams.show_index_mod_mc 
                        ? String(n_display % currentParams.M_c_color)
                        : String(n_display);
                    trace_text_values[idx_in_subset] = display_val;      
                    trace_text_font_colors[idx_in_subset] = point_colors_subset[idx_in_subset]; 
                    sz[idx_in_subset] = 0;      
                    mo[idx_in_subset] = 0;      
                }
            });
        } else if (currentParams.show_all_point_indices && n_array_subset.length > 0) {
            trace_mode += '+text';
            apply_text_styling = true;
            trace_text_values = n_array_subset.map(n => {
                const n_display = getNumberValueFromPlotIndex(n);
                const display_val = currentParams.show_index_mod_mc 
                    ? String(n_display % currentParams.M_c_color)
                    : String(n_display);
                return display_val;
            }); 
            trace_text_font_colors.fill('#FFFFFF'); 
        }

        if(apply_text_styling){
            trace_text_font_config = { color: trace_text_font_colors, size: 16 };
        }
        
        fig_data.push({ 
            x,y,z, mode:trace_mode, type:'scatter3d', 
            marker:{size:sz,color:mc,symbol:sy,opacity:mo,line:{width:0.2,color:'rgba(200,200,200,0.3)'}}, 
            line:currentParams.line_between_dots?{width:currentParams.line_width,color:'rgba(150,150,150,0.4)'}:undefined, 
            text: trace_text_values, 
            textfont: trace_text_font_config, 
            textposition: apply_text_styling ? 'middle center' : undefined,
            name:t.name, hoverinfo:'skip' 
        });
    }

    // Process Z_n transforms (using SAME HSV color scheme as main curves to match notebook)
    // This replicates the notebook's color_atlas() with cmap='hsv' and T_color=M_c
    for (const t of active_zn_transforms) {
        const x=[],y=[],z=[]; 
        for(let i=0; i < n_array_subset.length; i++){ 
            const[xt,yt,zt]=t.func(u_base_subset[i],v_base_subset[i],w_base_subset[i], n_array_subset[i], i); 
            x.push(xt);y.push(yt);z.push(zt); 
        }
        
        const sz=new Array(n_array_subset.length).fill(currentParams.scatter_size); 
        const sy=new Array(n_array_subset.length).fill('circle'); 
        // Use the SAME HSV colormap as main curves: hsl(n % M_c * 360/M_c, 100%, 50%)
        // This matches the notebook's: get_color = cm.get_cmap('hsv', T_color); color=get_color(symbol_color % T_color)
        const mc = [...point_colors_subset]; // Same colors as main curves!
        const mo = new Array(n_array_subset.length).fill(0.9);

        if(currentParams.highlight_primes) {
            const primeMarker = currentParams.prime_marker || 'diamond';
            primes_indices_in_subset.forEach(idx_in_subset =>{ 
                if(idx_in_subset < n_array_subset.length){ 
                    sz[idx_in_subset]=currentParams.scatter_size*currentParams.prime_size_factor; 
                    sy[idx_in_subset]=primeMarker; 
                }
            }); 
        }
        
        let trace_mode = currentParams.line_between_dots ? 'lines+markers' : 'markers';
        
        fig_data.push({ 
            x,y,z, mode:trace_mode, type:'scatter3d', 
            marker:{size:sz,color:mc,symbol:sy,opacity:mo,line:{width:0.2,color:'rgba(200,200,200,0.3)'}}, 
            line:currentParams.line_between_dots?{width:currentParams.line_width,color:'rgba(150,150,150,0.4)'}:undefined, 
            name:t.name, hoverinfo:'skip' 
        });
    }
    
    // Add lines between primes if enabled (for main curves)
    if (currentParams.prime_lines && primes_indices_in_subset.length > 1) {
        transforms.filter(t => currentParams.active_curves.includes(t.name)).forEach(t => {
            const primeCoords = [];
            primes_indices_in_subset.forEach(idx_in_subset => {
                if (idx_in_subset < u_base_subset.length) {
                    const [xt, yt, zt] = t.func(
                        u_base_subset[idx_in_subset],
                        v_base_subset[idx_in_subset],
                        w_base_subset[idx_in_subset],
                        n_array_subset[idx_in_subset],
                        idx_in_subset
                    );
                    primeCoords.push({ x: xt, y: yt, z: zt, idx: idx_in_subset });
                }
            });
            
            if (primeCoords.length > 1) {
                primeCoords.sort((a, b) => a.idx - b.idx);
                
                const xLine = primeCoords.map(p => p.x);
                const yLine = primeCoords.map(p => p.y);
                const zLine = primeCoords.map(p => p.z);
                
                let lineConfig;
    
                const sourceMode=currentParams.prime_lines_color_by_source;
                const style=currentParams.prime_lines_source_style;
                const ramp=sourceMode&&primeRamps[style];
                if (sourceMode) {
                    // The original source option uses the same point palette
                    // as the marker. Residue modes use the actual prime label.
                    const colors=primeCoords.map(p=>{
                        if(ramp)return ramp[0];
                        if(style==='point')return point_colors_subset[p.idx];
                        const residue=getNumberValueFromPlotIndex(n_array_subset[p.idx])%6;
                        if(residue!==1&&residue!==5)return '#adb5c2';
                        return primeRamps[style==='mod6-br'?'blue-red':'red-blue'][residue===1?0:1];
                    });
                    lineConfig={width:currentParams.prime_line_width,color:colors};
                } else if (currentParams.prime_lines_color_by_angle) {
                    const segmentColors = [];
                    const invModuli = [];
                    const angles = [];

                    // Calculate differences once
                    for (let i = 1; i < primeCoords.length; i++) {
                        const idx1 = primeCoords[i-1].idx;
                        const idx2 = primeCoords[i].idx;
                        // Complex difference Z_{n} - Z_{n-1}
                        const du = u_base_subset[idx2] - u_base_subset[idx1];
                        const dv = v_base_subset[idx2] - v_base_subset[idx1];
                        
                        const mod = Math.sqrt(du*du + dv*dv);
                        invModuli.push(mod > 0 ? 1/mod : 0);
                        angles.push(Math.atan2(dv, du));
                    }

                    const minInvMod = Math.min(...invModuli);
                    const maxInvMod = Math.max(...invModuli);
                    const rangeInvMod = maxInvMod - minInvMod;

                    for (let i = 0; i < angles.length; i++) {
                        let hue = (angles[i] * 180 / Math.PI);
                        if (hue < 0) hue += 360;
                        
                        let lightness = 50;
                        if (rangeInvMod > 0) {
                            const normalized = (invModuli[i] - minInvMod) / rangeInvMod;
                            // Map to 20%..90%
                            lightness = 20 + (70 * normalized);
                        }
                        
                        segmentColors.push(`hsl(${hue}, 100%, ${lightness}%)`);
                    }
                    
                    // Duplicate last color for vertex coloring in Plotly lines
                    if (angles.length > 0) segmentColors.push(segmentColors[segmentColors.length - 1]);
                    
                    lineConfig = {
                        width: currentParams.prime_line_width,
                        color: segmentColors
                    };
                    
                } else if (currentParams.prime_lines_color_by_distance) {
                    const distances = [];
                    for (let i = 1; i < primeCoords.length; i++) {
                        const dx = primeCoords[i].x - primeCoords[i-1].x;
                        const dy = primeCoords[i].y - primeCoords[i-1].y;
                        const dz = primeCoords[i].z - primeCoords[i-1].z;
                        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
                        distances.push(dist);
                    }
                    
                    const minDist = Math.min(...distances);
                    const maxDist = Math.max(...distances);
                    const distRange = maxDist - minDist;
                    
                    const segmentColors = distances.map(dist => {
                        if (distRange === 0) return 'rgba(255, 0, 0, 0.8)';
                        const normalized = (dist - minDist) / distRange;
                        const r = Math.round(255 * normalized);
                        const b = Math.round(255 * (1 - normalized));
                        return `rgba(${r}, 0, ${b}, 0.8)`;
                    });
                    
                    segmentColors.push(segmentColors[segmentColors.length - 1]);
                    
                    lineConfig = { 
                        width: currentParams.prime_line_width, 
                        color: segmentColors
                    };
                } else {
                    lineConfig = { 
                        width: currentParams.prime_line_width, 
                        color: 'rgba(255, 0, 0, 0.8)' 
                    };
                }
                
                fig_data.push({
                    x: xLine,
                    y: yLine,
                    z: zLine,
                    mode: 'lines',
                    type: 'scatter3d',
                    line: lineConfig,
                    meta: sourceMode?{primeSource:true,ramp:ramp||null}:undefined,
                    name: `${t.name} Prime Links`,
                    hoverinfo: 'skip',
                    showlegend: false
                });
            }
        });
    }


    tau.draw(fig_data,n_array_subset);
}
