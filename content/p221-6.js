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
<p>When the energy levels are closely spaced compared with $kT$, the system can be treated classically:</p>
@@E:6.1@@
@@E:6.2@@
<p>A classical state is a point $(q_1,\dots,q_f,p_1,\dots,p_f)$ in <b>phase space</b>. Divide it into cells:</p>
@@E:6.5@@
<p>Each cell plays the role of one quantum state, so the canonical distribution applies to cells:</p>
@@E:6.7@@
<p>A small volume element $dq_1\cdots dp_f$ contains many cells of nearly equal energy, so</p>
@@E:6.10@@
<p>The constant $C$ follows from normalization, $C^{-1} = \int e^{-\beta E}\,dq_1\cdots dp_f$. Mean values are ratios of such integrals.</p>
` },
{ id: 's2', title: '6.2 Maxwell velocity distribution', pages: '231–235', html: R`
<p>For a molecule of a dilute gas, $E = p^2/2m$ (plus internal energy, which separates out). With $\mathbf p = m\mathbf v$:</p>
@@E:6.14@@
@@E:6.17@@
@@E:6.18@@
<p>The integral factors into three Gaussians, $\int e^{-\frac12\beta mv_x^2}dv_x = (2\pi/\beta m)^{1/2}$:</p>
@@E:6.20@@
<div class="box"><p>The result holds for any gas, even with intermolecular forces, if the interaction depends only on positions. In an external field (gravity) the position part gives an extra factor $e^{-\beta U(\mathbf r)}$.</p></div>
` },
{ id: 's3', title: '6.3 Discussion of the Maxwell distribution', pages: '235–240', html: R`
<p>One component: $g(v_x)\propto e^{-\frac12\beta mv_x^2}$, a Gaussian about 0 of width $(kT/m)^{1/2}$.</p>
@@E:6.26@@
<p>Distribution of speeds (all directions):</p>
@@E:6.29@@
@@E:6.30@@
@@E:6.31@@
<p>$F$ is zero at $v = 0$ (factor $v^2$), peaks, then decays (Gaussian). Setting $dF/dv = 0$:</p>
@@E:6.32@@
@@E:6.33@@
<p>Other averages: $\bar v = \sqrt{8kT/\pi m}$, $v_{rms} = \sqrt{3kT/m}$, with $\tilde v \lt \bar v \lt v_{rms}$.</p>
` },
{ id: 's4', title: '6.4 Effusion and molecular beams', pages: '240–246', html: R`
<p>A small hole (smaller than the mean free path) lets molecules escape without disturbing the gas: <b>effusion</b>. Molecules with speed near $v$ cross unit area per unit time at a rate</p>
@@E:6.40@@
@@E:6.42@@
<div class="box"><p>Because of the extra factor $v$, fast molecules are over-represented in the beam. Light molecules effuse faster: the basis of isotope separation (e.g. U-235 and U-238 as UF$_6$).</p></div>
` },
{ id: 's5', title: '6.5 Equipartition theorem', pages: '246–248', html: R`
@@E:6.43@@
<p>In $\bar\epsilon_i = \int\epsilon_ie^{-\beta E}/\int e^{-\beta E}$ the integrals over the other variables cancel:</p>
@@E:6.46@@
<p>If the term is quadratic,</p>
@@E:6.47@@
<p>then $\int e^{-\beta bp_i^2}dp_i = (\pi/\beta b)^{1/2}$ and $\ln(\dots) = -\tfrac12\ln\beta + \text{const}$:</p>
@@E:6.48@@
` },
{ id: 's6', title: '6.6 Applications of the equipartition theorem', pages: '248–250', html: R`
<p><b>Monatomic gas:</b> $\epsilon = (p_x^2 + p_y^2 + p_z^2)/2m$.</p>
@@E:6.50@@
@@E:6.51@@
<p><b>Brownian motion:</b> a macroscopic particle of mass $M$ in a liquid also has $\tfrac12M\overline{v_x^2} = \tfrac12kT$, which is why it jiggles visibly when $M$ is small.</p>
<p><b>Harmonic oscillator:</b></p>
@@E:6.58@@
` },
{ id: 's7', title: '6.7 Specific heats of solids', pages: '250–257', html: R`
<p>Each atom of a solid vibrates about its lattice site in three directions, $\epsilon = \epsilon_x + \epsilon_y + \epsilon_z$ with $\epsilon_x = p_x^2/2m + \tfrac12\kappa x^2$, so $\bar\epsilon_x = kT$:</p>
@@E:6.63@@
@@E:6.64@@
@@E:6.65@@
<p>At low temperatures the measured $c_V$ falls below $3R$ and goes to 0. Classical mechanics fails when $kT$ is not large compared with the level spacing $\hbar\omega$ of the oscillators:</p>
@@E:6.70@@
<div class="box ex"><p>Estimating $\omega$ from the elastic properties (compressibility) of the solid gives $\Theta$ of order a few hundred kelvin; the book's estimate is $\Theta\approx230$ K. So the classical result is only marginal at room temperature, and quantum effects (Einstein model, Prob. 6.21) are needed below it.</p></div>
` }
  ],
  problems: []
};
})();
