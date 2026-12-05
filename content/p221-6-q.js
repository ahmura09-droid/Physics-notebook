/* PHYS 221 · Chapter 6 problems: 6 selected from Reif Chapter 6, warm-up → hard. Answers checked with the book's answer key (p.384). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p221_6;
const P = ch.problems;

P.push({ n: 14, level: 'Example', topic: 'Mean values for a molecule in a gas', sec: 'Section 6.3 Discussion of the Maxwell distribution',
q: R`A gas of molecules, each having mass $m$, is at rest in thermal equilibrium at the absolute temperature $T$. Denote the velocity of a molecule by $\mathbf v$, its three cartesian components by $v_x$, $v_y$, $v_z$, and its speed by $v$. Find the following mean values: (a) $\overline{v_x}$, (b) $\overline{v_x^2}$, (c) $\overline{v^2v_x}$, (d) $\overline{v_x^3v_y}$, (e) $\overline{(v_x + bv_y)^2}$, where $b$ is a constant. (Symmetry arguments and the equipartition theorem should suffice, without any significant calculation.)`,
sol: meth(R`Method: $f(\mathbf v)$ depends only on $v$, so it is unchanged by $v_x\to-v_x$ (or $v_y\to-v_y$). Any mean that changes sign under such a flip is zero. Quadratic means come from equipartition.`) +
st('@@k:6.26@@', R`(a) $\overline{v_x} = 0$.`) +
st('@@k:6.48@@', R`(b) $\tfrac12m\overline{v_x^2} = \tfrac12kT\Rightarrow\overline{v_x^2} = kT/m$.`) +
st('@@k:6.18@@', R`(c) $v^2v_x$ changes sign when $v_x\to-v_x$ ($v^2$ does not): $\overline{v^2v_x} = 0$.`) +
st('@@k:6.18@@', R`(d) $v_x^3v_y$ changes sign when $v_y\to-v_y$: $\overline{v_x^3v_y} = 0$.`) +
st('@@k:6.48@@', R`(e) $\overline{(v_x + bv_y)^2} = \overline{v_x^2} + 2b\,\overline{v_xv_y} + b^2\overline{v_y^2} = \dfrac{kT}{m}(1 + b^2)$, since $\overline{v_xv_y} = 0$.`) +
ans(R`(a) 0 &nbsp; (b) $kT/m$ &nbsp; (c) 0 &nbsp; (d) 0 &nbsp; (e) $(kT/m)(1 + b^2)$`) });

P.push({ n: 2, level: 'Example', topic: 'Ideal gas in a gravitational field', sec: 'Section 6.2 Maxwell velocity distribution',
q: R`An ideal gas at the absolute temperature $T$ is in equilibrium in a gravitational field with acceleration $g$ in the $-z$ direction. The mass of each molecule is $m$. (a) Use the canonical distribution in its classical form to find the probability $\mathcal P(\mathbf r,\mathbf p)\,d^3r\,d^3p$ that a molecule has a position between $\mathbf r$ and $\mathbf r + d\mathbf r$ and a momentum between $\mathbf p$ and $\mathbf p + d\mathbf p$. (b) Find (to within a constant) the probability $\mathcal P'(\mathbf v)\,d^3v$ that a molecule has a velocity between $\mathbf v$ and $\mathbf v + d\mathbf v$, irrespective of its position. Compare with the case of no gravitational field. (c) Find (to within a constant) the probability $\mathcal P''(z)\,dz$ that a molecule is at a height between $z$ and $z + dz$, irrespective of its velocity or its horizontal position.`,
sol: meth(R`Method: classical canonical distribution with $E = p^2/2m + mgz$; then integrate out the variables you do not care about.`) +
st('@@k:6.10@@', R`(a) $\mathcal P(\mathbf r,\mathbf p)\,d^3r\,d^3p \propto e^{-\beta(p^2/2m + mgz)}\,d^3r\,d^3p$.`) +
st('@@k:6.17@@', R`(b) The exponential factors as $e^{-\beta p^2/2m}\cdot e^{-\beta mgz}$. Integrating over $\mathbf r$ just gives a constant: $\mathcal P'(\mathbf v)\,d^3v\propto e^{-\frac12\beta mv^2}d^3v$, the <b>same</b> Maxwell distribution as without gravity @@k:6.17@@.`) +
st('@@k:6.14@@', R`(c) Integrating over $\mathbf p$, $x$, $y$ leaves $\mathcal P''(z)\,dz\propto e^{-\beta mgz}\,dz = e^{-mgz/kT}dz$.`) +
st('@@k:4.92@@', R`So the density (and with $\bar p = nkT$ the pressure) falls off exponentially with height at constant $T$: the "law of atmospheres", with scale height $kT/mg\approx8$ km for N$_2$.`) +
ans(R`(a) $\propto e^{-\beta[p^2/2m + mgz]}d^3r\,d^3p$ &nbsp; (b) $\propto e^{-\frac12\beta mv^2}d^3v$ (unchanged) &nbsp; (c) $\propto e^{-\beta mgz}dz$`) });

P.push({ n: 7, level: 'Medium', topic: 'Most probable kinetic energy', sec: 'Section 6.3 Discussion of the Maxwell distribution',
q: R`What is the most probable kinetic energy $\tilde\epsilon$ of a molecule described by a Maxwellian velocity distribution? Is it equal to $\tfrac12m\tilde v^2$, where $\tilde v$ is the most probable speed of the molecule?`,
sol: meth(R`Method: change variables from $v$ to $\epsilon = \tfrac12mv^2$ in the speed distribution, then find the maximum.`) +
st('@@k:6.30@@', R`$F(v)\,dv\propto v^2e^{-\beta mv^2/2}dv$. With $v = (2\epsilon/m)^{1/2}$, $dv = d\epsilon/(2m\epsilon)^{1/2}$: the energy distribution is $\propto\epsilon\cdot\epsilon^{-1/2}e^{-\beta\epsilon}d\epsilon = \epsilon^{1/2}e^{-\beta\epsilon}d\epsilon$.`) +
st('@@k:6.30@@', R`$\dfrac{d}{d\epsilon}\left(\epsilon^{1/2}e^{-\beta\epsilon}\right) = 0\Rightarrow\dfrac1{2\epsilon} = \beta\Rightarrow\tilde\epsilon = \tfrac12kT$.`) +
st('@@k:6.32@@', R`But $\tfrac12m\tilde v^2 = \tfrac12m\cdot\dfrac{2kT}m = kT \ne\tilde\epsilon$. The maximum of a distribution moves when you change variables, because $dv$ and $d\epsilon$ are not proportional.`) +
ans(R`$\tilde\epsilon = \tfrac12kT$; no, $\tfrac12m\tilde v^2 = kT$`) });

P.push({ n: 10, level: 'Medium', topic: 'Pressure drop through a small leak', sec: 'Section 6.4 Effusion and molecular beams',
q: R`A thin-walled vessel of volume $V$, kept at constant temperature $T$, contains a gas which slowly leaks out through a small hole of area $A$. The outside pressure is low enough so that leakage back into the vessel is negligible. Estimate the time required for the pressure in the vessel to decrease to half of its original value. Express your answer in terms of $A$, $V$, and the mean molecular speed $\bar v$.`,
sol: meth(R`Method: effusion. The number of molecules leaving per second is $\mathcal J_0A = \tfrac14n\bar vA$; at constant $T$, $\bar v$ stays fixed and $\bar p\propto n$.`) +
st('@@k:6.40@@', R`$\dfrac{d(nV)}{dt} = -\tfrac14n\bar vA\Rightarrow\dfrac{dn}{dt} = -\dfrac{A\bar v}{4V}n$.`) +
st('@@k:6.40@@', R`$n(t) = n_0e^{-t/\tau}$ with $\tau = \dfrac{4V}{A\bar v}$. Since $\bar p = nkT$ with $T$ fixed, $\bar p$ decays the same way.`) +
st('@@k:6.40@@', R`Half: $e^{-t/\tau} = \tfrac12\Rightarrow t = \tau\ln2 = \dfrac{4V\ln2}{A\bar v}$.`) +
st('@@k:1.18@@', R`(Compare Prob. 1.7, where the rough flux $\tfrac16n\bar v$ was used and only 1% escaped, so $n$ could be held fixed.)`) +
ans(R`$t = 4V(\ln2)/(A\bar v)$`) });

P.push({ n: 19, level: 'Medium', topic: 'Anharmonic oscillator: equipartition', sec: 'Section 6.5 Equipartition theorem',
q: R`Consider a one-dimensional oscillator (not simple harmonic) with position $x$ and momentum $p$, whose energy is $\epsilon = \dfrac{p^2}{2m} + bx^4$, where the first term is the kinetic energy and the second the potential energy ($b$ is a constant). The oscillator is in equilibrium with a heat reservoir at a temperature $T$ high enough that classical mechanics is a good approximation. (a) What is its mean kinetic energy? (b) What is its mean potential energy? (c) What is its mean total energy? (d) For an assembly of weakly interacting particles, each vibrating in one dimension with this energy, what is the molar specific heat at constant volume? (No integral needs to be evaluated explicitly.)`,
sol: meth(R`Method: the general formula $\bar\epsilon_i = -\partial\ln\left(\int e^{-\beta\epsilon_i}\right)/\partial\beta$. For a power law the $\beta$-dependence of the integral follows from a change of variable.`) +
st('@@k:6.48@@', R`(a) $p^2/2m$ is quadratic: $\overline{\epsilon_{kin}} = \tfrac12kT$.`) +
st('@@k:6.46@@', R`(b) $\displaystyle\int e^{-\beta bx^4}dx$: put $y = \beta^{1/4}x$, so it equals $\beta^{-1/4}\int e^{-by^4}dy = \beta^{-1/4}\times\text{const}$. Then $\overline{\epsilon_{pot}} = -\dfrac{\partial}{\partial\beta}\left(-\tfrac14\ln\beta\right) = \dfrac1{4\beta} = \tfrac14kT$.`) +
st('@@k:6.48@@', R`(c) $\bar\epsilon = \tfrac12kT + \tfrac14kT = \tfrac34kT$.`) +
st('@@k:5.23@@', R`(d) Per mole, $\bar E = \tfrac34N_akT = \tfrac34RT$, so $c_V = \tfrac34R$.`) +
st('@@k:6.46@@', R`General rule: a term $\propto|x|^s$ has mean $kT/s$; $s = 2$ gives equipartition.`) +
ans(R`(a) $\tfrac12kT$ &nbsp; (b) $\tfrac14kT$ &nbsp; (c) $\tfrac34kT$ &nbsp; (d) $c_V = \tfrac34R$`) });

P.push({ n: 21, level: 'Hard', topic: 'Einstein model of the specific heat of solids', sec: 'Section 6.7 Specific heats of solids',
q: R`Treat the atomic vibrations in a solid by quantum mechanics, assuming each atom vibrates independently with the same angular frequency $\omega$ in each of its three directions. A solid of $N$ atoms is then equivalent to $3N$ independent one-dimensional oscillators with energies $\epsilon_n = (n + \tfrac12)\hbar\omega$, $n = 0,1,2,\dots$ (a) At temperature $T$, use the canonical distribution (as in Prob. 4.22) to calculate the mean energy $\bar\epsilon$ of an oscillator and the total mean energy $\bar E$. (b) Calculate the molar specific heat $c_V$. (c) Show that it can be written $c_V = 3R\,f_E(\Theta/T)$ with $f_E(y) = \dfrac{y^2e^y}{(e^y - 1)^2}$ and $\Theta = \hbar\omega/k$. (d) Show that for $T\gg\Theta$, $c_V\to3R$. (e) Show that $c_V\to0$ as $T\to0$. (f) Find an approximate expression for $c_V$ when $T\ll\Theta$. (g) Sketch $c_V(T)$. (h) Below what temperature is the classical approximation not expected to apply?`,
sol: meth(R`Method: reuse the oscillator result of Prob. 4.22, multiply by $3N$, differentiate with respect to $T$, then take limits.`) +
st('@@k:4.73@@', R`(a) From Prob. 4.22: $\bar\epsilon = \hbar\omega\left[\dfrac12 + \dfrac1{e^{\beta\hbar\omega} - 1}\right]$, so $\bar E = 3N\hbar\omega\left[\dfrac12 + \dfrac1{e^{\hbar\omega/kT} - 1}\right]$.`) +
st('@@k:5.23@@', R`(b) Per mole ($N = N_a$, $N_ak = R$): $c_V = \dfrac{d\bar E}{dT} = 3N_a\hbar\omega\dfrac{e^{\hbar\omega/kT}(\hbar\omega/kT^2)}{(e^{\hbar\omega/kT} - 1)^2} = 3R\left(\dfrac{\hbar\omega}{kT}\right)^2\dfrac{e^{\hbar\omega/kT}}{(e^{\hbar\omega/kT} - 1)^2}$.`) +
st('@@k:6.70@@', R`(c) With $y = \hbar\omega/kT = \Theta/T$, this is $c_V = 3R\,\dfrac{y^2e^y}{(e^y - 1)^2}$.`) +
st('@@k:6.64@@', R`(d) $T\gg\Theta$: $y\ll1$, $e^y - 1\approx y$, $e^y\approx1$, so $f_E\to1$ and $c_V\to3R$ (Dulong–Petit) ✓.`) +
st('@@k:6.70@@', R`(e), (f) $T\ll\Theta$: $y\gg1$, $(e^y - 1)^2\approx e^{2y}$, so $c_V\approx3R\left(\dfrac\Theta T\right)^2e^{-\Theta/T}\to0$ as $T\to0$ (the exponential wins).`) +
st('@@k:6.64@@', R`(g) Sketch: $c_V$ is flat near 0 at low $T$, rises steeply around $T\sim0.2$–$0.5\,\Theta$, and levels off at $3R$ for $T\gtrsim\Theta$.`) +
st('@@k:6.1@@', R`(h) Level spacing $\Delta\epsilon = \hbar\omega$; classical needs $kT\gg\hbar\omega$, so it fails for $T\lesssim\Theta = \hbar\omega/k$, the same as condition (6.70).`) +
ans(R`(a) $\bar E = 3N\hbar\omega[\tfrac12 + (e^{\hbar\omega/kT} - 1)^{-1}]$ &nbsp; (b) $c_V = 3R(\hbar\omega/kT)^2e^{\hbar\omega/kT}(e^{\hbar\omega/kT} - 1)^{-2}$ &nbsp; (f) $3R(\Theta/T)^2e^{-\Theta/T}$ &nbsp; (h) $T\lesssim\hbar\omega/k$`) });

window.SITE.add(ch);
})();
