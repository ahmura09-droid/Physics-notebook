/* PHYS 221 · Chapter 3. Theory and problems: Reif, Statistical Physics, Ch. 3 (pp. 99–139). */
(function () {
const R = String.raw;
window.__p221_3 = {
  course: 'p221', id: '3',
  title: 'Statistical Description of Systems of Particles',
  source: 'Theory: Reif, Statistical Physics (Berkeley Physics Course, Vol. 5), Chapter 3 (pp. 99–139).',
  problemSource: 'Selected from the end-of-chapter problems of Reif Chapter 3: counting states of spins in thermal contact (building up to the Boltzmann factor), and states of a particle in a box. Answers checked against the answer key at the back of the book.',
  problemBook: 'Reif 3',
  pfx: '3.',
  equations: {
    '3.3': { tex: R`K = \frac{\pi}{L}\,n,\qquad n = 1,2,3,\dots`, desc: R`Particle in a 1D box of length $L$: $\psi = A\sin Kx$ must vanish at $x = 0$ and $x = L$.`, sec: 's1' },
    '3.6': { tex: R`p = \hbar K = \frac h\lambda`, desc: R`de Broglie relation.`, sec: 's1' },
    '3.8': { tex: R`E = \frac{p^2}{2m} = \frac{\pi^2\hbar^2}{2mL^2}\,n^2`, desc: R`Quantized energies of a particle in a 1D box.`, sec: 's1' },
    '3.15': { tex: R`E = \frac{\pi^2\hbar^2}{2m}\left(\frac{n_x^2}{L_x^2} + \frac{n_y^2}{L_y^2} + \frac{n_z^2}{L_z^2}\right)`, desc: R`Particle in a 3D box; a state is given by the three positive integers $n_x, n_y, n_z$.`, sec: 's1' },
    '3.16': { tex: R`E = \epsilon_1 + \epsilon_2 + \cdots + \epsilon_N`, desc: R`Ideal gas: total energy is the sum of single-particle energies (interactions negligible).`, sec: 's1' },
    '3.18': { tex: R`\text{Isolated system in equilibrium: equally likely to be in each accessible state}`, desc: R`The <b>fundamental postulate</b> of statistical mechanics (postulate of equal a priori probabilities).`, sec: 's3' },
    '3.20': { tex: R`P_i = \frac{\Omega_i}{\Omega}`, desc: R`Probability that a parameter $y$ has value $y_i$: fraction of the $\Omega$ accessible states in which $y = y_i$.`, sec: 's4' },
    '3.21': { tex: R`\bar y = \sum_i P_iy_i = \frac1\Omega\sum_i\Omega_iy_i`, desc: R`Mean value of $y$ in equilibrium.`, sec: 's4' },
    '3.23': { tex: R`\Omega(E) = \rho(E)\,\delta E`, desc: R`Number of states between $E$ and $E + \delta E$; $\rho$ is the density of states.`, sec: 's5' },
    '3.25': { tex: R`\Omega(E) = \Phi(E + \delta E) - \Phi(E) = \frac{d\Phi}{dE}\,\delta E`, desc: R`$\Phi(E)$ = number of states with energy less than $E$.`, sec: 's5' },
    '3.28': { tex: R`\Phi(E) = n = \frac{L}{\pi\hbar}(2mE)^{1/2}`, desc: R`One particle in 1D.`, sec: 's5' },
    '3.29': { tex: R`\Omega(E) = \frac{L}{2\pi\hbar}(2m)^{1/2}E^{-1/2}\,\delta E`, desc: R`One particle in 1D.`, sec: 's5' },
    '3.31': { tex: R`\Phi(E) = \frac18\cdot\frac{4\pi}{3}\left[\frac{L}{\pi\hbar}(2mE)^{1/2}\right]^3 = \frac{V}{6\pi^2\hbar^3}(2mE)^{3/2}`, desc: R`One particle in a cubic box of volume $V = L^3$: states inside one octant of a sphere in $(n_x,n_y,n_z)$ space.`, sec: 's5' },
    '3.32': { tex: R`\Omega(E) = \frac{V}{4\pi^2\hbar^3}(2m)^{3/2}E^{1/2}\,\delta E`, desc: R`One particle in 3D, from (3.25).`, sec: 's5' },
    '3.35': { tex: R`\Phi(E) \sim [\varphi(\epsilon)]^f`, desc: R`System with $f$ degrees of freedom; $\varphi(\epsilon)$ = number of values of one quantum number for energy per degree of freedom $\epsilon\approx(E - E_0)/f$.`, sec: 's5' },
    '3.38': { tex: R`\Omega(E) \propto (E - E_0)^{f}`, desc: R`Roughly ($E_0$ = ground-state energy): $\Omega$ grows extremely rapidly with energy, since $f\sim10^{24}$.`, sec: 's5' },
    '3.40': { tex: R`\ln\Omega \approx f\ln\varphi(\epsilon)`, desc: R`$\ln\Omega$ is of order $f$ and does not depend on the size of $\delta E$ in practice.`, sec: 's5' },
    '3.47': { tex: R`\Delta E + \Delta E' = 0`, desc: R`Energy conservation in an interaction between $A$ and $A'$ (combined system isolated).`, sec: 's7' },
    '3.49': { tex: R`Q = \Delta E`, desc: R`Purely thermal interaction (external parameters fixed): heat absorbed.`, sec: 's7' },
    '3.51': { tex: R`W = \Delta E`, desc: R`Thermally insulated system: work done <b>on</b> it.`, sec: 's7' },
    '3.53': { tex: R`\Delta E = W + Q`, desc: R`General interaction: change of mean energy = work done on the system + heat absorbed (first law).`, sec: 's7' },
    '3.54': { tex: R`dE = đW + đQ`, desc: R`Infinitesimal form; $đ$ marks small quantities that are not differences of a state function.`, sec: 's7' }
  },
  sections: [
{ id: 's1', title: '3.1 Specification of the state of a system', pages: '101–108', html: R`
<p class="ref">Reif Sec. 3.1, pp. 101–108. Uses elementary quantum mechanics (de Broglie relation). Needed for counting states in Sec. 3.5 and for the gas calculations of Secs. 4.7–4.8.</p>
<p>Quantum mechanically, a system can only be in one of a discrete set of <b>quantum states</b> (also called <b>microstates</b>), each labeled by a set of <b>quantum numbers</b>. Examples: one spin $\tfrac12$ has 2 states ($+$ or $-$); $N$ spins have $2^N$ states (one sign per spin).</p>
<p><b>Symbols:</b> $\psi(x)$ = wave function; $L$ = length of the box; $K$ = wave number ($K = 2\pi/\lambda$, $\lambda$ = wavelength); $p$ = momentum; $\hbar = h/2\pi$ (Planck's constant); $E$ = energy.</p>
<div class="deriv"><div class="dh">Derivation of (3.3) (Reif pp. 102–103)</div>
<p>1. Inside the box the particle is free, and the standing wave $\psi = A\sin Kx$ is a solution (Reif's (3.1)).</p>
<p>2. The particle cannot be outside, so $\psi$ must vanish at the walls: $\psi(0) = 0$ (automatic) and $\psi(L) = 0$ (Reif's (3.2)).</p>
<p>3. $\sin KL = 0$ requires $KL = \pi n$ with integer $n$. $n = 0$ gives $\psi = 0$ (no particle) and negative $n$ only flips the sign of $\psi$ (same state), so $n = 1,2,3,\dots$</p></div>
@@E:3.3@@
<p>The momentum is given by the de Broglie relation (a basic law of quantum mechanics, not derived here):</p>
@@E:3.6@@
<div class="deriv"><div class="dh">Derivation of (3.8) (Reif p. 103)</div>
<p>The particle is free inside, so all its energy is kinetic: $E = \tfrac12mv^2 = p^2/2m$ (Reif's (3.7)). Put $p = \hbar K$ from @@e:3.6@@ and $K = \pi n/L$ from @@e:3.3@@: $E = \hbar^2\pi^2n^2/(2mL^2)$.</p></div>
@@E:3.8@@
<div class="deriv"><div class="dh">Derivation of (3.15) (Reif pp. 104–105)</div>
<p>In a box $L_x\times L_y\times L_z$ the solution is a product $\psi = A\sin K_xx\,\sin K_yy\,\sin K_zz$. Vanishing on each pair of walls gives, exactly as in @@e:3.3@@, $K_x = \pi n_x/L_x$, $K_y = \pi n_y/L_y$, $K_z = \pi n_z/L_z$ with $n_x,n_y,n_z = 1,2,3,\dots$ The energy is $E = \hbar^2(K_x^2 + K_y^2 + K_z^2)/2m$ (3D version of $p^2/2m$). Substituting gives @@e:3.15@@.</p></div>
@@E:3.15@@
<p><b>Ideal gas of $N$ particles:</b> a state is given by $3N$ quantum numbers (three per particle). Because the particles do not interact, there is no potential energy between them, and the total energy is just the sum of the single-particle energies $\epsilon_i$ (each of the form @@e:3.15@@):</p>
@@E:3.16@@
<div class="box"><p>Classically, the state is a point in phase space ($x$, $p$). Dividing phase space into cells of size $\delta x\,\delta p\sim h$ gives the same counting as quantum mechanics (used again in Sec. 6.1, @@e:p221:6.5@@).</p></div>
` },
{ id: 's2', title: '3.2 Statistical ensemble', pages: '108–111', html: R`
<p class="ref">Reif Sec. 3.2, pp. 108–111. Applies the ensemble idea of Sec. 2.1 (@@e:p221:2.1@@) to quantum states.</p>
<p>We know only a few macroscopic facts about the system (the <b>constraints</b>): its energy lies between $E$ and $E + \delta E$, its volume, its number of particles. The quantum states consistent with these constraints are called the <b>accessible states</b>. We describe the system by an ensemble of systems all satisfying the same constraints, and ask: with what probability is the system in each accessible state?</p>
` },
{ id: 's3', title: '3.3 Statistical postulates', pages: '111–116', html: R`
<p class="ref">Reif Sec. 3.3, pp. 111–116. Formalizes the assumption already used in Sec. 1.1 (@@e:p221:1.4@@). Everything later rests on it.</p>
<div class="deriv"><div class="dh">Where (3.18) comes from (Reif pp. 112–114: a postulate, not a derivation)</div>
<p>This cannot be derived. Reif argues for it: for an <b>isolated</b> system in equilibrium, nothing in the laws of mechanics singles out one accessible state over another (by symmetry, as for a fair die). So the simplest assumption is equal probabilities. It is accepted because all its consequences agree with experiment.</p></div>
@@E:3.18@@
<p>Reif adds a second statement: if an isolated system is <b>not</b> found with equal probability in each accessible state, it is not in equilibrium, and it changes in time until it reaches the equal-probability situation.</p>
<div class="box ex"><p><b>Example:</b> 3 spins $\tfrac12$ in a field $B$ with total energy $-\mu_0B$. A spin parallel to $B$ has energy $-\mu_0B$, antiparallel $+\mu_0B$, so we need two up and one down: states $(++-), (+-+), (-++)$, each with probability $\tfrac13$. The probability that spin 1 is up is $\tfrac23$ (it is up in two of the three states).</p></div>
` },
{ id: 's4', title: '3.4 Probability calculations', pages: '116–118', html: R`
<p class="ref">Reif Sec. 3.4, pp. 116–118. Direct consequence of @@e:3.18@@. Used in Chapter 4 (@@e:p221:4.5@@).</p>
<p><b>Symbols:</b> $\Omega$ = total number of accessible states; $y$ = some property of the system (e.g. the moment of one spin) with possible values $y_i$; $\Omega_i$ = number of accessible states in which $y = y_i$; $P_i$ = probability that $y = y_i$.</p>
<div class="deriv"><div class="dh">Derivation of (3.20) and (3.21) (Reif p. 116)</div>
<p>By @@e:3.18@@ each accessible state has probability $1/\Omega$. The states with $y = y_i$ are mutually exclusive, so by @@e:2.4@@ add their probabilities: $P_i = \Omega_i\times(1/\Omega)$. Then the mean value definition @@e:2.30@@ gives @@e:3.21@@.</p></div>
@@E:3.20@@
@@E:3.21@@
<p>So every equilibrium probability calculation reduces to <b>counting states</b>.</p>
` },
{ id: 's5', title: '3.5 Number of states accessible to a macroscopic system', pages: '118–124', html: R`
<p class="ref">Reif Sec. 3.5, pp. 118–124. Uses the energies @@e:3.8@@, @@e:3.15@@. The result (3.37)–@@e:3.38@@ is the key input of Chapter 4.</p>
<p><b>Symbols:</b></p>
<ul class="sym"><li>$\Omega(E)$: number of states with energy between $E$ and $E + \delta E$ (<b>number of accessible microstates</b>).</li>
<li>$\delta E$: a small energy interval, large compared with the spacing of levels, small compared with macroscopic accuracy.</li>
<li>$\rho(E)$: <b>density of states</b>, number of states per unit energy.</li>
<li>$\Phi(E)$: number of states with energy <b>less than</b> $E$.</li>
<li>$f$: number of <b>degrees of freedom</b> (number of quantum numbers needed to give the state; $f = 3N$ for $N$ particles).</li></ul>
<p>Since levels are extremely close, for small $\delta E$ the count is proportional to $\delta E$ (definition of $\rho$):</p>
@@E:3.23@@
<div class="deriv"><div class="dh">Derivation of (3.25) (Reif p. 119)</div>
<p>States between $E$ and $E + \delta E$ = (states below $E + \delta E$) minus (states below $E$). For small $\delta E$ use the first term of a Taylor expansion.</p></div>
@@E:3.25@@
<div class="deriv"><div class="dh">Derivation of (3.28), (3.29): one particle in 1D (Reif p. 119)</div>
<p>1. Solve @@e:3.8@@ for $n$: $n = \dfrac{L}{\pi\hbar}(2mE)^{1/2}$ (Reif's (3.27)).</p>
<p>2. The states below $E$ are $n' = 1,2,\dots,n$: there are $n$ of them. That is @@e:3.28@@.</p>
<p>3. Differentiate: $\dfrac{d\Phi}{dE} = \dfrac{L}{\pi\hbar}(2m)^{1/2}\cdot\tfrac12E^{-1/2}$, and use @@e:3.25@@. That is @@e:3.29@@.</p></div>
@@E:3.28@@
@@E:3.29@@
<div class="deriv"><div class="dh">Derivation of (3.31), (3.32): one particle in a cubic box (Reif pp. 120–121)</div>
<p>1. For $L_x = L_y = L_z = L$, @@e:3.15@@ reads $n_x^2 + n_y^2 + n_z^2 = R^2$ with $R = \dfrac{L}{\pi\hbar}(2mE)^{1/2}$ (Reif's (3.30)).</p>
<p>2. Plot states as points $(n_x,n_y,n_z)$: they sit one per unit cube. States with energy below $E$ are the points inside a sphere of radius $R$ with all $n$'s positive: one octant.</p>
<p>3. Count = volume of the octant: $\Phi = \tfrac18\cdot\tfrac43\pi R^3$. With $L^3 = V$ this is @@e:3.31@@.</p>
<p>4. $\Phi\propto E^{3/2}$, so $\dfrac{d\Phi}{dE} = \dfrac32\dfrac{\Phi}{E}$. Multiply by $\delta E$: @@e:3.32@@.</p></div>
@@E:3.31@@
@@E:3.32@@
<p><b>General system with $f$ degrees of freedom.</b> Let $\epsilon$ be the energy per degree of freedom ($E - E_0\approx f\epsilon$, $E_0$ = ground-state energy), and $\varphi(\epsilon)$ the number of possible values of <b>one</b> quantum number when its energy is below $\epsilon$. For example $\varphi\propto\epsilon^{1/2}$ by @@e:3.28@@. Generally $\varphi\propto\epsilon^\alpha$ with $\alpha$ of order 1.</p>
<div class="deriv"><div class="dh">Where (3.35) comes from (Reif p. 121: rough reasoning)</div>
<p>If each of the $f$ quantum numbers can independently take about $\varphi$ values, the total number of combinations is $\varphi\times\varphi\times\cdots = \varphi^f$ (a crude estimate, like the octant count above).</p></div>
@@E:3.35@@
<div class="deriv"><div class="dh">Derivation of (3.38) (Reif p. 122)</div>
<p>By @@e:3.25@@, $\Omega = (d\Phi/dE)\,\delta E$. With $\Phi\sim\varphi^f$ and $\epsilon\approx(E - E_0)/f$: $\Omega\sim\varphi^{f-1}(d\varphi/d\epsilon)\,\delta E$ (Reif's (3.36)). Put $\varphi\propto\epsilon^\alpha\propto(E - E_0)^\alpha$ with $\alpha\approx1$ and neglect 1 compared with $f$.</p></div>
<p>Since $f\sim10^{24}$, this gives the central statement (3.37): the number of states accessible to any ordinary macroscopic system is an <b>extremely rapidly increasing</b> function of its energy:</p>
@@E:3.38@@
<div class="deriv"><div class="dh">Derivation of (3.40) (Reif pp. 122–123)</div>
<p>Take the log of $\Omega\sim\varphi^{f-1}(d\varphi/d\epsilon)\delta E$: $\ln\Omega = (f-1)\ln\varphi + \ln[(d\varphi/d\epsilon)\delta E]$ (Reif's (3.39)). The first term is of order $f\sim10^{24}$. The second is the log of some number between 1 and, say, $10^{100}$, so at most about 230: utterly negligible. Also $f - 1\approx f$.</p></div>
@@E:3.40@@
<div class="box"><p>Consequence: $\ln\Omega$ is of order $f$ and does not depend on the choice of $\delta E$. This is why the entropy $S = k\ln\Omega$ @@e:4.14@@ is well defined.</p></div>
` },
{ id: 's6', title: '3.6 Constraints, equilibrium, and irreversibility', pages: '124–129', html: R`
<p class="ref">Reif Sec. 3.6, pp. 124–129. General form of the argument in Sec. 1.2.</p>
<p>Let $\Omega_i$ = number of accessible states before a constraint (e.g. a partition) is removed, $\Omega_f$ = after. Removing a constraint can only add states, so $\Omega_f\ge\Omega_i$. Right after removal the system is still in one of the old $\Omega_i$ states, so by the second part of the postulate (Sec. 3.3) it is not in equilibrium; it evolves until all $\Omega_f$ states are equally likely.</p>
<div class="deriv"><div class="dh">Why the process is irreversible (Reif pp. 126–128)</div>
<p>In the final equilibrium the probability of finding the system back in one of the original states is, by @@e:3.20@@, $\Omega_i/\Omega_f$. Example: a gas of $N$ molecules expands into double the volume; each molecule's state count doubles in position, so $\Omega_i/\Omega_f = (1/2)^N$, the same result as Sec. 1.2.</p></div>
<div class="box"><p>If $\Omega_f\gg\Omega_i$, the process is <b>irreversible</b>: putting the constraint back does not bring the system back.</p></div>
` },
{ id: 's7', title: '3.7 Interaction between systems', pages: '129–136', html: R`
<p class="ref">Reif Sec. 3.7, pp. 129–136. Generalizes @@e:1.13@@–@@e:1.15@@ and leads to the first law, used in Chapter 5 (@@e:p221:5.13@@).</p>
<p><b>Symbols:</b> $\bar E$ = mean energy of the system; $\Delta\bar E$ = its change in a process; $Q$ = heat absorbed; $W$ = work done <b>on</b> the system; $đ$ marks a small amount that is not the change of any function of state.</p>
<p>Two systems $A$ and $A'$ interacting, the pair isolated. Energy conservation, as in @@e:1.13@@:</p>
@@E:3.47@@
<p><b>Thermal interaction</b> (external parameters fixed, so the energy levels $E_r$ do not move; only the occupation probabilities change). The energy change is called heat (definition):</p>
@@E:3.49@@
<p><b>Adiabatic interaction</b> (thermally insulated, external parameters change, so the levels move). The energy change is called work done on the system (definition):</p>
@@E:3.51@@
<div class="deriv"><div class="dh">Derivation of (3.53) (Reif p. 132)</div>
<p>In a general process both happen. Define the heat as whatever part of $\Delta\bar E$ is not due to the work: $Q\equiv\Delta\bar E - W$. Rearranged, this is @@e:3.53@@. (Energy conservation is what makes this a law rather than only a definition: $Q$ measured as the energy given off by another system agrees with it.)</p></div>
@@E:3.53@@
@@E:3.54@@
<div class="deriv"><div class="dh">Microscopic meaning of heat and work (Reif p. 133)</div>
<p>The mean energy is $\bar E = \sum_rP_rE_r$ (Reif's (3.55), from @@e:2.30@@). Differentiate: $d\bar E = \sum_r(E_r\,dP_r + P_r\,dE_r)$. The first term (probabilities change, levels fixed) is the heat $đQ$; the second (levels shift) is the work $đW$.</p></div>
` }
  ],
  problems: []
};
})();
