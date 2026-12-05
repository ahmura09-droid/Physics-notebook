/* PHYS 221 · Chapter 6. Theory and problems: Reif, Statistical Physics, Ch. 6 (pp. 223–263). */
(function () {
const R = String.raw;
window.__p221_6 = {
  course: 'p221', id: '6',
  title: 'Canonical Distribution in the Classical Approximation',
  source: 'Theory: Reif, Statistical Physics (Berkeley Physics Course, Vol. 5), Chapter 6 (pp. 223–263).',
  problemSource: 'Selected from the end-of-chapter problems of Reif Chapter 6: the classical canonical distribution, the Maxwell distribution, effusion, equipartition, and the Einstein solid. Answers checked against the answer key at the back of the book.',
  problemBook: 'Reif 6',
  pfx: '6.',
  equations: {
    '6.1': { tex: R`\text{classical description fails if}\quad kT \lesssim \Delta E`, desc: R`$\Delta E$ = spacing of the quantum energy levels. Classical mechanics needs $kT\gg\Delta E$.`, sec: 's1' },
    '6.2': { tex: R`\Delta q\,\Delta p \gtrsim \hbar`, desc: R`Uncertainty principle: a classical state can only be specified to within such a cell.`, sec: 's1' },
    '6.5': { tex: R`\delta q_i\,\delta p_i = h_0`, desc: R`Phase space is divided into cells of size $h_0$ (quantum mechanics fixes $h_0 = 2\pi\hbar$).`, sec: 's1' },
    '6.7': { tex: R`P_r \propto e^{-\beta E_r}`, desc: R`Canonical distribution (4.49), for the cell $r$ of phase space.`, sec: 's1' },
    '6.10': { tex: R`\mathcal P(q_1,\dots,p_f)\,dq_1\cdots dp_f = Ce^{-\beta E(q_1,\dots,p_f)}\,dq_1\cdots dp_f`, desc: R`<b>Classical canonical distribution</b>: probability that the coordinates and momenta lie in the given ranges.`, sec: 's1' },
    '6.14': { tex: R`\mathcal P(\mathbf r,\mathbf p)\,d^3r\,d^3p \propto e^{-\beta p^2/2m}\,d^3r\,d^3p`, desc: R`One molecule of an ideal gas (no external field).`, sec: 's2' },
    '6.17': { tex: R`f(\mathbf v)\,d^3v = Ce^{-\frac12\beta mv^2}\,d^3v`, desc: R`<b>Maxwell velocity distribution</b>: mean number of molecules per unit volume with velocity in $d^3v$.`, sec: 's2' },
    '6.18': { tex: R`f(\mathbf v) = f(v)`, desc: R`It depends only on the speed: no preferred direction.`, sec: 's2' },
    '6.20': { tex: R`C = n\left(\frac{\beta m}{2\pi}\right)^{3/2}`, desc: R`From normalization $\int f\,d^3v = n$.`, sec: 's2' },
    '6.26': { tex: R`\bar v_x = 0`, desc: R`Symmetry: each velocity component is as often positive as negative.`, sec: 's3' },
    '6.29': { tex: R`F(v)\,dv = 4\pi f(v)\,v^2\,dv`, desc: R`Distribution of speeds: integrate over a spherical shell in velocity space.`, sec: 's3' },
    '6.30': { tex: R`F(v)\,dv = 4\pi Ce^{-\frac12\beta mv^2}\,v^2\,dv`, desc: R`Maxwell speed distribution.`, sec: 's3' },
    '6.31': { tex: R`\int_0^\infty F(v)\,dv = n`, desc: R`Normalization.`, sec: 's3' },
    '6.32': { tex: R`\tilde v = \sqrt{\frac{2kT}{m}}`, desc: R`Most probable speed (maximum of $F$).`, sec: 's3' },
    '6.33': { tex: R`\tilde v \approx 4.2\times10^4\ \text{cm/s}`, desc: R`N$_2$ at room temperature.`, sec: 's3' },
    '6.40': { tex: R`\mathcal J(v)\,dv \approx \tfrac14\,[F(v)\,dv]\,v`, desc: R`Number of molecules with speed in $dv$ striking unit wall area per unit time. Summing over $v$: $\mathcal J_0 = \tfrac14n\bar v$ (compare the rough $\tfrac16n\bar v$ of (1.18)).`, sec: 's4' },
    '6.42': { tex: R`\mathcal J_0 \propto \frac{\bar p}{\sqrt{mT}}`, desc: R`Effusion rate at given pressure, using $n = \bar p/kT$ and $\bar v\propto\sqrt{kT/m}$.`, sec: 's4' },
    '6.43': { tex: R`E = \epsilon_i(p_i) + E'(q_1,\dots,p_f)`, desc: R`Energy splits into a term depending on one variable $p_i$ (or $q_i$) only, plus the rest.`, sec: 's5' },
    '6.46': { tex: R`\bar\epsilon_i = -\frac{\partial}{\partial\beta}\ln\left(\int_{-\infty}^\infty e^{-\beta\epsilon_i}\,dp_i\right)`, desc: R`Mean value of that term: the rest of the variables cancel out.`, sec: 's5' },
    '6.47': { tex: R`\epsilon_i = bp_i^2`, desc: R`A quadratic term.`, sec: 's5' },
    '6.48': { tex: R`\bar\epsilon_i = \tfrac12kT`, desc: R`<b>Equipartition theorem</b>: each independent quadratic term in the energy has mean value $\tfrac12kT$ (classical limit).`, sec: 's5' },
    '6.50': { tex: R`\bar\epsilon = \tfrac32kT`, desc: R`Monatomic molecule: three quadratic momentum terms.`, sec: 's6' },
    '6.51': { tex: R`\bar E = N_a\left(\tfrac32kT\right) = \tfrac32RT`, desc: R`Per mole of monatomic gas; so $c_V = \tfrac32R$.`, sec: 's6' },
    '6.58': { tex: R`\bar\epsilon = \tfrac12kT + \tfrac12kT = kT`, desc: R`1D harmonic oscillator $\epsilon = p^2/2m + \tfrac12\kappa x^2$: two quadratic terms.`, sec: 's6' },
    '6.63': { tex: R`\bar E = 3N_akT = 3RT`, desc: R`Solid: each atom is a 3D oscillator (six quadratic terms).`, sec: 's7' },
    '6.64': { tex: R`c_V = 3R`, desc: R`Law of Dulong and Petit.`, sec: 's7' },
    '6.65': { tex: R`c_V \approx 25\ \text{J mol}^{-1}\text{K}^{-1}`, desc: R`Agrees with most solids at room temperature.`, sec: 's7' },
    '6.70': { tex: R`T\gg\Theta,\qquad \Theta \equiv \frac{\hbar\omega}{k}`, desc: R`Condition for the classical result to hold for an oscillator of angular frequency $\omega$.`, sec: 's7' }
  },
  sections: [
{ id: 's1', title: '6.1 Classical approximation', pages: '224–231', html: R`
<p class="ref">Reif Sec. 6.1, pp. 224–231. Rewrites the canonical distribution @@e:4.49@@ for classical variables. Uses the phase-space counting mentioned in Sec. 3.1.</p>
<p><b>Symbols:</b></p>
<ul class="sym"><li>$\Delta E$: spacing between neighboring quantum energy levels.</li>
<li>$q_1,\dots,q_f$: generalized coordinates (positions); $p_1,\dots,p_f$: their momenta; $f$: number of degrees of freedom.</li>
<li><b>Phase space</b>: the $2f$-dimensional space of all $(q,p)$; a classical state is a point in it.</li>
<li>$h_0$: size $\delta q\,\delta p$ of the cells into which phase space is divided.</li>
<li>$\mathcal P(q,p)\,dq_1\cdots dp_f$: probability that the coordinates and momenta lie in the given small ranges.</li></ul>
<div class="deriv"><div class="dh">Where (6.1) and (6.2) come from (Reif p. 224: reasoning from quantum mechanics)</div>
<p>Classical mechanics treats energy as continuous. That is a good approximation only if the thermal energy $kT$ spans many quantum levels, i.e. $kT\gg\Delta E$; it fails in the opposite case @@e:6.1@@. Also, the uncertainty principle (a law of quantum mechanics) says a coordinate and its momentum cannot both be known better than @@e:6.2@@.</p></div>
@@E:6.1@@
@@E:6.2@@
<p>So a classical state can only be specified up to a cell (choice of the cell size; quantum mechanics shows the correct counting uses $h_0 = 2\pi\hbar$):</p>
@@E:6.5@@
<p>Each cell plays the role of one quantum state $r$, so the canonical distribution @@e:4.49@@ applies to cells:</p>
@@E:6.7@@
<div class="deriv"><div class="dh">Derivation of (6.10) (Reif pp. 229–230)</div>
<p>1. A small volume element $dq_1\cdots dp_f$ of phase space (small macroscopically) still contains many cells: $dq_1\cdots dp_f/h_0^f$ of them.</p>
<p>2. Inside it the energy, and hence the probability @@e:6.7@@ of each cell, is practically the same: $e^{-\beta E(q,p)}$.</p>
<p>3. Cells are mutually exclusive, so add them @@e:2.4@@: probability $\propto e^{-\beta E(q,p)}\,dq_1\cdots dp_f/h_0^f$. Put $1/h_0^f$ into the constant $C$.</p></div>
@@E:6.10@@
<p>$C$ follows from normalization @@e:2.76@@: $C^{-1} = \int e^{-\beta E}\,dq_1\cdots dp_f$ (Reif's (6.11)). Mean values are then ratios of such integrals, as in @@e:2.78@@.</p>
` },
{ id: 's2', title: '6.2 Maxwell velocity distribution', pages: '231–235', html: R`
<p class="ref">Reif Sec. 6.2, pp. 231–235. Application of @@e:6.10@@. Gives the exact version of the "typical speed" of Sec. 1.6 (@@e:p221:1.30@@).</p>
<p><b>Symbols:</b> $\mathbf r$ = position of a molecule; $\mathbf p = m\mathbf v$ = its momentum; $d^3r = dx\,dy\,dz$, $d^3p$, $d^3v$ = small volume elements; $n = N/V$ = number density; $f(\mathbf v)\,d^3v$ = mean number of molecules <b>per unit volume</b> with velocity in the range $d^3v$ about $\mathbf v$.</p>
<div class="deriv"><div class="dh">Derivation of (6.14) (Reif p. 231)</div>
<p>One molecule of a dilute gas is a small system; the rest of the gas is the reservoir. With no external field its energy is $p^2/2m$ (plus internal energy, which does not involve $\mathbf r$ or $\mathbf p$ and so only changes the constant). Apply @@e:6.10@@ with $(q,p) = (\mathbf r,\mathbf p)$.</p></div>
@@E:6.14@@
<div class="deriv"><div class="dh">Derivation of (6.17), (6.18) (Reif p. 232)</div>
<p>1. Change variables $\mathbf p = m\mathbf v$: $d^3p = m^3d^3v$, and $p^2/2m = \tfrac12mv^2$. The constant $m^3$ goes into the proportionality constant (Reif's (6.15)).</p>
<p>2. The probability does not depend on $\mathbf r$: molecules are uniformly spread. For the mean number per unit volume, multiply the probability by $N$ and divide by $V$; this only changes the constant again.</p>
<p>3. The result depends on $\mathbf v$ only through $v^2$, i.e. only on the speed @@e:6.18@@: no direction is preferred.</p></div>
@@E:6.17@@
@@E:6.18@@
<div class="deriv"><div class="dh">Derivation of (6.20) (Reif p. 233)</div>
<p>The total number per unit volume must be $n$: $\int f\,d^3v = n$. The exponential factors, $e^{-\frac12\beta m(v_x^2 + v_y^2 + v_z^2)} = e^{-\frac12\beta mv_x^2}e^{-\frac12\beta mv_y^2}e^{-\frac12\beta mv_z^2}$, and each Gaussian integral is $\int_{-\infty}^\infty e^{-\frac12\beta mv_x^2}dv_x = (2\pi/\beta m)^{1/2}$. So $C(2\pi/\beta m)^{3/2} = n$.</p></div>
@@E:6.20@@
<div class="box"><p>The velocity part holds even when molecules interact, as long as the interaction depends only on positions: then $E = \sum p^2/2m + U(\text{positions})$ and the momentum factor in @@e:6.10@@ separates. In an external field (e.g. gravity) the position part gives an extra factor $e^{-\beta U(\mathbf r)}$ (Prob. 6.2).</p></div>
` },
{ id: 's3', title: '6.3 Discussion of the Maxwell distribution', pages: '235–240', html: R`
<p class="ref">Reif Sec. 6.3, pp. 235–240. Uses @@e:6.17@@, @@e:6.20@@. Prob. 6.7 and 6.14 use these results.</p>
<p><b>One component.</b> Integrating @@e:6.17@@ over $v_y$ and $v_z$ leaves $g(v_x)\propto e^{-\frac12\beta mv_x^2}$, a Gaussian centered at 0 with width $\sim(kT/m)^{1/2}$. It is symmetric under $v_x\to-v_x$, so by @@e:2.30@@ positive and negative values cancel:</p>
@@E:6.26@@
<p><b>Speeds.</b> Symbol: $F(v)\,dv$ = mean number per unit volume with <b>speed</b> between $v$ and $v + dv$, whatever the direction.</p>
<div class="deriv"><div class="dh">Derivation of (6.29), (6.30) (Reif p. 236)</div>
<p>All velocity vectors with speed between $v$ and $v + dv$ fill a thin spherical shell in velocity space, of volume $4\pi v^2\,dv$. Since $f$ depends only on $v$ @@e:6.18@@, it is constant over the shell: multiply. Then put in @@e:6.17@@.</p></div>
@@E:6.29@@
@@E:6.30@@
<p>Normalization, as in @@e:2.76@@:</p>
@@E:6.31@@
<div class="deriv"><div class="dh">Derivation of (6.32), (6.33) (Reif p. 237)</div>
<p>1. $F$ is zero at $v = 0$ (factor $v^2$), rises, then falls (Gaussian factor). At the maximum, $\dfrac{d}{dv}\left(v^2e^{-\frac12\beta mv^2}\right) = (2v - \beta mv^3)e^{-\frac12\beta mv^2} = 0$, so $v^2 = 2/\beta m = 2kT/m$.</p>
<p>2. For N$_2$: $kT\approx4.1\times10^{-14}$ erg, $m = 4.65\times10^{-23}$ g, so $\tilde v = \sqrt{2(4.1\times10^{-14})/(4.65\times10^{-23})}\approx4.2\times10^4$ cm/s. Compare the rough $5.1\times10^4$ of @@e:1.30@@.</p></div>
@@E:6.32@@
@@E:6.33@@
<p>Other averages, from integrals of @@e:6.30@@ (results quoted by Reif): $\bar v = \sqrt{8kT/\pi m}$, $v_{rms} = \sqrt{\overline{v^2}} = \sqrt{3kT/m}$, so $\tilde v\lt\bar v\lt v_{rms}$. The last one also follows from equipartition @@e:6.50@@: $\tfrac12m\overline{v^2} = \tfrac32kT$.</p>
` },
{ id: 's4', title: '6.4 Effusion and molecular beams', pages: '240–246', html: R`
<p class="ref">Reif Sec. 6.4, pp. 240–246. Uses @@e:6.29@@. Exact version of the rough flux @@e:1.18@@. Used in Prob. 6.10 (compare Prob. 1.7).</p>
<p><b>Effusion</b> (definition): molecules escape through a hole so small (smaller than the mean free path @@e:1.32@@) that the gas inside is not disturbed. <b>Symbols:</b> $\mathcal J(v)\,dv$ = number of molecules with speed in $dv$ crossing unit area of the hole per unit time; $\mathcal J_0$ = total over all speeds.</p>
<div class="deriv"><div class="dh">Derivation of (6.40) (Reif pp. 241–242)</div>
<p>1. Take molecules with speed $v$ moving at angle $\theta$ to the wall normal. In time $dt$ those within a slanted cylinder of base area $A$ and height $v\cos\theta\,dt$ reach the hole.</p>
<p>2. Directions are uniform @@e:6.18@@, so the fraction of molecules with direction in a small solid angle $d\Omega$ is $d\Omega/4\pi$. Only the hemisphere moving toward the wall counts.</p>
<p>3. Average $\cos\theta$ over directions: $\displaystyle\int_{\text{hemisphere}}\cos\theta\frac{d\Omega}{4\pi} = \frac1{4\pi}\int_0^{2\pi}\!\!d\phi\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta = \frac1{4\pi}\cdot2\pi\cdot\frac12 = \frac14$.</p>
<p>4. So the number crossing per unit area and time is $\tfrac14[F(v)\,dv]\,v$. Summing over $v$ gives $\mathcal J_0 = \tfrac14n\bar v$, the exact form of the rough $\tfrac16n\bar v$ in @@e:1.18@@.</p></div>
@@E:6.40@@
<div class="deriv"><div class="dh">Derivation of (6.42) (Reif p. 244)</div>
<p>$\mathcal J_0 = \tfrac14n\bar v$, with $n = \bar p/kT$ @@e:4.92@@ and $\bar v\propto(kT/m)^{1/2}$ (Sec. 6.3): $\mathcal J_0\propto\dfrac{\bar p}{kT}\left(\dfrac{kT}m\right)^{1/2} = \dfrac{\bar p}{\sqrt{mkT}}$.</p></div>
@@E:6.42@@
<div class="box"><p>Because of the extra factor $v$ in @@e:6.40@@, fast molecules are over-represented in the beam (Prob. 6.9). By @@e:6.42@@, lighter molecules effuse faster: the basis of isotope separation (e.g. U-235 and U-238 as UF$_6$).</p></div>
` },
{ id: 's5', title: '6.5 Equipartition theorem', pages: '246–248', html: R`
<p class="ref">Reif Sec. 6.5, pp. 246–248. Uses @@e:6.10@@ and the trick $\bar\epsilon = -\partial\ln(\cdot)/\partial\beta$ of Sec. 4.7. Used in Secs. 6.6–6.7 and Probs. 6.14, 6.19.</p>
<p><b>Symbols:</b> $\epsilon_i$ = part of the energy that depends on only one variable, say the momentum $p_i$; $E'$ = the rest of the energy (all other variables); $b$ = a constant.</p>
<p>Assume the energy splits as:</p>
@@E:6.43@@
<div class="deriv"><div class="dh">Derivation of (6.46) (Reif pp. 245–246)</div>
<p>1. By @@e:6.10@@ and @@e:2.78@@: $\bar\epsilon_i = \dfrac{\int\epsilon_ie^{-\beta(\epsilon_i + E')}\,dq_1\cdots dp_f}{\int e^{-\beta(\epsilon_i + E')}\,dq_1\cdots dp_f}$.</p>
<p>2. The exponential factors, $e^{-\beta\epsilon_i}e^{-\beta E'}$, so both integrals split into ($p_i$ integral)×(integral over the rest). The "rest" integrals are equal and cancel: $\bar\epsilon_i = \dfrac{\int\epsilon_ie^{-\beta\epsilon_i}dp_i}{\int e^{-\beta\epsilon_i}dp_i}$.</p>
<p>3. As in Sec. 4.7, $\epsilon_ie^{-\beta\epsilon_i} = -\partial e^{-\beta\epsilon_i}/\partial\beta$, so this is a log-derivative.</p></div>
@@E:6.46@@
<p>Now take a <b>quadratic</b> term:</p>
@@E:6.47@@
<div class="deriv"><div class="dh">Derivation of (6.48) (Reif p. 246)</div>
<p>Substitute $y = \beta^{1/2}p_i$: $\displaystyle\int_{-\infty}^\infty e^{-\beta bp_i^2}dp_i = \beta^{-1/2}\int_{-\infty}^\infty e^{-by^2}dy$. The last integral does not depend on $\beta$. So $\ln(\cdot) = -\tfrac12\ln\beta + $ const, and @@e:6.46@@ gives $\bar\epsilon_i = \dfrac1{2\beta}$. The same holds for a term quadratic in a coordinate, $bq_i^2$.</p></div>
@@E:6.48@@
<p>The value does not depend on $b$: every independent quadratic term gets the same share. (For a non-quadratic term such as $bx^4$ the same substitution gives a different share; see Prob. 6.19.)</p>
` },
{ id: 's6', title: '6.6 Applications of the equipartition theorem', pages: '248–250', html: R`
<p class="ref">Reif Sec. 6.6, pp. 248–250. Applications of @@e:6.48@@. Agrees with the quantum result @@e:4.83@@.</p>
<p><b>Monatomic gas:</b> $\epsilon = (p_x^2 + p_y^2 + p_z^2)/2m$ has three quadratic terms, so by @@e:6.48@@ $\bar\epsilon = 3\times\tfrac12kT$. This agrees with @@e:4.83@@.</p>
@@E:6.50@@
<p>Per mole, multiply by $N_a$ and use $N_ak = R$ @@e:4.94@@:</p>
@@E:6.51@@
<p><b>Brownian motion:</b> a small particle of mass $M$ in a liquid also has $\tfrac12M\overline{v_x^2} = \tfrac12kT$; when $M$ is small, $\sqrt{\overline{v_x^2}} = \sqrt{kT/M}$ is large enough to see the particle jiggle (Reif p. 248).</p>
<p><b>Harmonic oscillator:</b> $\epsilon = \dfrac{p^2}{2m} + \tfrac12\kappa x^2$ ($\kappa$ = spring constant) has two quadratic terms, one in $p$ and one in $x$:</p>
@@E:6.58@@
<p>Compare the quantum result of Prob. 4.22, which gives the same $kT$ only when $kT\gg\hbar\omega$.</p>
` },
{ id: 's7', title: '6.7 Specific heats of solids', pages: '250–257', html: R`
<p class="ref">Reif Sec. 6.7, pp. 250–257. Uses @@e:6.58@@ and @@e:5.23@@. The quantum correction is Prob. 6.21 (Einstein model).</p>
<p><b>Symbols:</b> $\kappa$ = spring constant for an atom displaced from its lattice site; $\omega = \sqrt{\kappa/m}$ = its angular frequency of vibration; $\Theta$ = characteristic temperature.</p>
<div class="deriv"><div class="dh">Derivation of (6.63)–(6.65) (Reif pp. 250–251)</div>
<p>1. Each atom of a solid vibrates about its lattice site in three directions: $\epsilon = \epsilon_x + \epsilon_y + \epsilon_z$ with $\epsilon_x = p_x^2/2m + \tfrac12\kappa x^2$ (Reif's (6.59)–(6.61)).</p>
<p>2. Each direction is an oscillator with mean energy $kT$ by @@e:6.58@@, so $\bar\epsilon = 3kT$ per atom. Per mole, $\bar E = 3N_akT = 3RT$ @@e:6.63@@.</p>
<p>3. $c_V = d\bar E/dT = 3R$ @@e:6.64@@. Numerically $3\times8.31\approx25$ J/(mol·K) @@e:6.65@@.</p></div>
@@E:6.63@@
@@E:6.64@@
@@E:6.65@@
<p><b>Observation:</b> this law of Dulong and Petit agrees with most solids at room temperature. But at low temperatures the measured $c_V$ falls below $3R$ and goes to 0, as required by @@e:5.32@@.</p>
<div class="deriv"><div class="dh">Where (6.70) comes from (Reif pp. 252–253: criterion (6.1) applied)</div>
<p>A quantum oscillator has levels spaced by $\Delta E = \hbar\omega$ (Prob. 4.22). By @@e:6.1@@, the classical result needs $kT\gg\hbar\omega$. Define $\Theta = \hbar\omega/k$.</p></div>
@@E:6.70@@
<div class="box ex"><p>Estimating $\kappa$ (and so $\omega$) from the measured compressibility of the solid gives $\Theta$ of order a few hundred kelvin; the book's estimate is $\Theta\approx230$ K. So the classical result is only marginal at room temperature, and the quantum treatment (Prob. 6.21) is needed below it.</p></div>
` }
  ],
  problems: []
};
})();
