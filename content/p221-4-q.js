/* PHYS 221 · Chapter 4 problems: 6 selected from Reif Chapter 4, warm-up → hard. Answers checked with the book's answer key (p.382). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p221_4;
const P = ch.problems;

P.push({ n: 2, level: 'Example', topic: 'Value of kT at room temperature', sec: 'Section 4.8 Mean pressure of an ideal gas',
q: R`One mole of any gas at room temperature and atmospheric pressure ($10^6$ dynes/cm²) is found experimentally to occupy a volume of approximately 24 liters (i.e., $24\times10^3$ cm³). Use this result to estimate the value of $kT$ at room temperature. Express your answer in ergs and also in electron volts. (1 electron volt = $1.60\times10^{-12}$ erg.)`,
sol: meth(R`Method: the ideal-gas law $\bar pV = NkT$ with $N = N_a$ for one mole.`) +
st('@@k:4.92@@', R`$\bar p = nkT = \dfrac{N_a}{V}kT\Rightarrow kT = \dfrac{\bar pV}{N_a}$.`) +
st('@@k:1.26@@', R`$kT = \dfrac{(10^6)(24\times10^3)}{6.02\times10^{23}} = 4.0\times10^{-14}$ erg.`) +
st('@@K:inside cover, 1 eV = 1.60×10⁻¹² erg@@', R`In eV: $\dfrac{4.0\times10^{-14}}{1.60\times10^{-12}} = 0.025$ eV $\approx\tfrac1{40}$ eV.`) +
ans(R`$kT\approx4.0\times10^{-14}$ erg $\approx0.025$ eV`) });

P.push({ n: 3, level: 'Medium', topic: 'How fast the number of states grows', sec: 'Section 4.4 Small heat transfer',
q: R`Consider any macroscopic system at room temperature. (a) Use the definition of absolute temperature to find the percentage increase in the number of states accessible to such a system when its energy is increased by $10^{-3}$ electron volt. (b) Suppose that such a system absorbs a single photon of visible light (having a wavelength of $5\times10^{-5}$ cm). By what factor does the number of states accessible to the system increase as a result?`,
sol: meth(R`Method: for a small energy $Q$ the temperature stays fixed and $\Delta\ln\Omega = Q/kT$, i.e. $\Omega_f/\Omega_i = e^{Q/kT}$.`) +
st('@@k:4.40@@', R`(a) $\dfrac{Q}{kT} = \dfrac{10^{-3}}{0.025} = 0.04$. $\Omega_f/\Omega_i = e^{0.04}\approx1.04$: a 4% increase.`) +
st('@@k:3.6@@', R`(b) Photon energy: $Q = \dfrac{hc}{\lambda} = \dfrac{(6.63\times10^{-27})(3.0\times10^{10})}{5\times10^{-5}} = 4.0\times10^{-12}$ erg $\approx2.5$ eV.`) +
st('@@k:4.40@@', R`$\dfrac{Q}{kT} = \dfrac{4.0\times10^{-12}}{4.0\times10^{-14}} = 100$, so $\Omega_f/\Omega_i = e^{100}\approx10^{43}$. (Book key: $5\times10^{43}$; since the exponent is $\approx100$, a 1% change in $kT$ changes the factor by $e^1$.)`) +
ans(R`(a) about 4% &nbsp; (b) $e^{100}\sim10^{43}$`) });

P.push({ n: 4, level: 'Medium', topic: 'Spin polarization by cooling', sec: 'Section 4.6 Paramagnetism',
q: R`Consider a substance which contains magnetic atoms having a spin $\tfrac12$ and a magnetic moment $\mu_0$ of the order of a Bohr magneton, $\mu_0\sim10^{-20}$ erg/gauss. To polarize the spins one applies a large magnetic field $B$ and cools the substance. The largest field which can conveniently be produced in the laboratory is about 50,000 gauss. Find the absolute temperature $T$ which must be attained so that the number of atomic moments pointing parallel to the field is at least 3 times as large as the number pointing in the opposite direction. Express your answer in terms of the ratio $T/T_R$ where $T_R$ is room temperature.`,
sol: meth(R`Method: canonical distribution for one spin. Parallel: energy $-\mu_0B$; antiparallel: $+\mu_0B$. The ratio of the numbers is the ratio of the probabilities.`) +
st('@@k:4.55@@', R`$\dfrac{N_+}{N_-} = \dfrac{P_+}{P_-} = e^{2\mu_0B/kT}$.`) +
st('@@k:4.55@@', R`Set $e^{2\mu_0B/kT} = 3$: $kT = \dfrac{2\mu_0B}{\ln3} = \dfrac{2(10^{-20})(5\times10^4)}{1.10} = 9.1\times10^{-16}$ erg.`) +
st('@@k:4.12@@', R`With $kT_R\approx4\times10^{-14}$ erg (Prob. 4.2): $\dfrac{T}{T_R} = \dfrac{9.1\times10^{-16}}{4\times10^{-14}}\approx2\times10^{-2}$, i.e. $T\approx7$ K.`) +
st('@@K:answer key, Prob. 4.4@@', R`Note: the book's key gives $1.1\times10^{-2}$, which is what one gets from $e^{\mu_0B/kT} = 3$ (no factor 2). The energy difference between the two orientations is $2\mu_0B$, so the factor 2 belongs; either way the answer is "a few kelvin" (liquid-helium temperatures).`) +
ans(R`$T/T_R = 2\mu_0B/(kT_R\ln3)\approx2\times10^{-2}$ (key: $1.1\times10^{-2}$), a few kelvin`) });

P.push({ n: 21, level: 'Medium', topic: 'Mean energy of a magnetic moment', sec: 'Section 4.7 Mean energy of an ideal gas',
q: R`Consider a single spin $\tfrac12$ in contact with a heat reservoir at the absolute temperature $T$. The spin has a magnetic moment $\mu_0$ and is located in an external magnetic field $B$. (a) Calculate the partition function $Z$ of this spin. (b) Using your result for $Z$, apply the general relation $\bar E = -\partial\ln Z/\partial\beta$ (Prob. 4.18) to obtain the mean energy $\bar E$ of this spin as a function of $T$ and $B$. (c) Verify that your expression for $\bar E$ satisfies $\bar E = -\bar\mu B$ where $\bar\mu$ is the mean component of magnetic moment derived in Eq. (59).`,
sol: meth(R`Method: two states, $\epsilon_\pm = \mp\mu_0B$; sum the Boltzmann factors, then differentiate $\ln Z$.`) +
st('@@k:4.73@@', R`(a) $Z = e^{\beta\mu_0B} + e^{-\beta\mu_0B} = 2\cosh(\beta\mu_0B)$.`) +
st('@@k:4.73@@', R`(b) $\bar E = -\dfrac{\partial\ln Z}{\partial\beta} = -\mu_0B\,\dfrac{\sinh(\beta\mu_0B)}{\cosh(\beta\mu_0B)} = -\mu_0B\tanh\dfrac{\mu_0B}{kT}$.`) +
st('@@k:4.59@@', R`(c) $\bar\mu = \mu_0\tanh(\mu_0B/kT)$, so $-\bar\mu B = -\mu_0B\tanh(\mu_0B/kT) = \bar E$ ✓.`) +
ans(R`(a) $Z = 2\cosh(\mu_0B/kT)$ &nbsp; (b) $\bar E = -\mu_0B\tanh(\mu_0B/kT)$`) });

P.push({ n: 9, level: 'Hard', topic: 'Elastic properties of rubber', sec: 'Section 4.5 System in contact with a heat reservoir',
q: R`A strip of rubber maintained at an absolute temperature $T$ is fastened at one end to a peg; from its other end hangs a weight $w$. Assume the following simple microscopic model for the rubber band: it consists of a linked polymer chain of $N$ segments joined end to end; each segment has length $a$ and can be oriented either parallel or antiparallel to the vertical direction. Find an expression for the resultant mean length $\bar L$ of the rubber band as a function of $w$. (Neglect the kinetic energies or weights of the segments themselves, or any interaction between the segments.)`,
sol: meth(R`Method: each segment is an independent two-state system in contact with a reservoir at $T$, just like a spin in a field. The only energy is the potential energy of the weight, $-wL$.`) +
st('@@k:4.55@@', R`A segment pointing down adds $+a$ to the length and lowers the weight: energy $-wa$. Pointing up: adds $-a$, energy $+wa$. (Compare $\epsilon_\pm = \mp\mu_0B$ with $\mu_0B\to wa$.)`) +
st('@@k:4.49@@', R`$P_{\downarrow} = Ce^{\beta wa}$, $P_\uparrow = Ce^{-\beta wa}$, so the mean length of one segment is $a\dfrac{e^{\beta wa} - e^{-\beta wa}}{e^{\beta wa} + e^{-\beta wa}} = a\tanh\dfrac{wa}{kT}$.`) +
st('@@k:2.44@@', R`$\bar L = N\cdot a\tanh\dfrac{wa}{kT}$.`) +
st('@@k:4.62@@', R`Small load ($wa\ll kT$): $\bar L\approx\dfrac{Na^2}{kT}w$, a Hooke's-law stretch that is <b>smaller</b> at higher $T$ (rubber contracts when heated).`) +
ans(R`$\bar L = Na\tanh(wa/kT)$`) });

P.push({ n: 22, level: 'Hard', topic: 'Mean energy of a harmonic oscillator', sec: 'Section 4.7 Mean energy of an ideal gas',
q: R`A harmonic oscillator of classical angular frequency $\omega$ has, quantum mechanically, the energies $E_n = (n + \tfrac12)\hbar\omega$, $n = 0,1,2,3,\dots$ It is in thermal equilibrium with a heat reservoir at the absolute temperature $T$. (a) Calculate the partition function $Z$ of the oscillator. (b) Use $\bar E = -\partial\ln Z/\partial\beta$ to calculate the mean energy of the oscillator. (c) Sketch how $\bar E$ depends on $T$. (d) For $kT\ll\hbar\omega$, what can you say about $\bar E$ without any calculation, using only the energy levels? Does your result in (b) approach this limit? (e) For $kT\gg\hbar\omega$, what is the limiting value of $\bar E$? How does it depend on $T$ and on $\omega$?`,
sol: meth(R`Method: the sum in $Z$ is a geometric series; then differentiate $\ln Z$.`) +
st('@@k:4.73@@', R`(a) $Z = \sum_{n=0}^\infty e^{-\beta(n+\frac12)\hbar\omega} = e^{-\beta\hbar\omega/2}\sum_n\left(e^{-\beta\hbar\omega}\right)^n = \dfrac{e^{-\beta\hbar\omega/2}}{1 - e^{-\beta\hbar\omega}}$.`) +
st('@@k:4.73@@', R`(b) $\ln Z = -\tfrac12\beta\hbar\omega - \ln(1 - e^{-\beta\hbar\omega})$, so $\bar E = -\dfrac{\partial\ln Z}{\partial\beta} = \hbar\omega\left[\dfrac12 + \dfrac{1}{e^{\beta\hbar\omega} - 1}\right]$.`) +
st('@@k:4.49@@', R`(d) $kT\ll\hbar\omega$: the oscillator is almost surely in its ground state, $\bar E\to\tfrac12\hbar\omega$. Formula: $e^{\beta\hbar\omega}\to\infty$, second term $\to0$ ✓.`) +
st('@@k:6.58@@', R`(e) $kT\gg\hbar\omega$: $e^{x} - 1\approx x$ with $x = \hbar\omega/kT$, so $\bar E\approx\tfrac12\hbar\omega + kT\approx kT$. It grows linearly with $T$ and does not depend on $\omega$ (the classical result, Chapter 6).`) +
st('@@k:6.70@@', R`(c) Sketch: flat at $\tfrac12\hbar\omega$ for $kT\lesssim0.2\hbar\omega$, then bending up to approach the straight line $\bar E = kT$ for $kT\gtrsim\hbar\omega$.`) +
ans(R`(a) $Z = e^{-\beta\hbar\omega/2}(1 - e^{-\beta\hbar\omega})^{-1}$ &nbsp; (b) $\bar E = \hbar\omega[\tfrac12 + (e^{\hbar\omega/kT} - 1)^{-1}]$ &nbsp; (d) $\tfrac12\hbar\omega$ &nbsp; (e) $kT$`) });

window.SITE.add(ch);
})();
