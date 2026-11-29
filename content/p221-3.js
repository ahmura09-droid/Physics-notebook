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
<p>Quantum mechanically, a system is in one of a discrete set of <b>quantum states</b>, each labeled by a set of quantum numbers. Examples: a spin $\tfrac12$ (state $+$ or $-$); $N$ spins (one sign per spin, $2^N$ states).</p>
<p><b>Particle in a 1D box.</b> $\psi = A\sin Kx$ with $\psi(0) = \psi(L) = 0$:</p>
@@E:3.3@@
@@E:3.6@@
@@E:3.8@@
<p><b>Particle in a 3D box</b> ($\psi = A\sin K_xx\sin K_yy\sin K_zz$):</p>
@@E:3.15@@
<p><b>Ideal gas of $N$ particles:</b> a state is given by $3N$ quantum numbers, and</p>
@@E:3.16@@
<div class="box"><p>Classically, the state is a point in phase space ($x$, $p$); dividing phase space into cells of size $\delta x\,\delta p = h$ gives the same counting as quantum mechanics.</p></div>
` },
{ id: 's2', title: '3.2 Statistical ensemble', pages: '108–111', html: R`
<p>We know only a few macroscopic constraints (energy within $E$ and $E + \delta E$, volume, number of particles). The states consistent with them are the <b>accessible states</b>. We describe the system by an ensemble of similar systems, all satisfying the constraints, and ask for the probability of each accessible state.</p>
` },
{ id: 's3', title: '3.3 Statistical postulates', pages: '111–116', html: R`
<p>For an <b>isolated</b> system there is no reason to prefer one accessible state over another:</p>
@@E:3.18@@
<p>If the system is <b>not</b> found with equal probability in each accessible state, it is not in equilibrium; it then changes in time until it reaches the equal-probability situation.</p>
<div class="box ex"><p><b>Example:</b> 3 spins $\tfrac12$ in field $B$ with total energy $-\mu_0B$: accessible states $(++-), (+-+), (-++)$, each with probability $\tfrac13$. So the probability that spin 1 points up is $\tfrac23$.</p></div>
` },
{ id: 's4', title: '3.4 Probability calculations', pages: '116–118', html: R`
<p>Let $\Omega$ be the total number of accessible states and $\Omega_i$ the number in which a parameter $y$ has the value $y_i$. Then</p>
@@E:3.20@@
@@E:3.21@@
<p>So every equilibrium probability calculation is a <b>counting</b> of states.</p>
` },
{ id: 's5', title: '3.5 Number of states accessible to a macroscopic system', pages: '118–124', html: R`
<p>For a macroscopic system the energy levels are extremely close, so count the states in a small range $\delta E$ (large compared with the level spacing, small macroscopically):</p>
@@E:3.23@@
@@E:3.25@@
<p><b>One particle in 1D:</b> from (3.8), $n = (L/\pi\hbar)(2mE)^{1/2}$, and the number of states with energy below $E$ equals $n$:</p>
@@E:3.28@@
@@E:3.29@@
<p><b>One particle in 3D:</b> states are points with positive integer coordinates; the energy surface is a sphere of radius $n = (L/\pi\hbar)(2mE)^{1/2}$. Count unit cubes in one octant:</p>
@@E:3.31@@
@@E:3.32@@
<p><b>General system with $f$ degrees of freedom.</b> Each quantum number has $\varphi(\epsilon)$ possible values, with $\varphi\propto\epsilon^\alpha$, $\alpha\sim1$:</p>
@@E:3.35@@
<p>The number of states accessible to any ordinary macroscopic system is an <b>extremely rapidly increasing</b> function of its energy (statement (3.37)):</p>
@@E:3.38@@
@@E:3.40@@
<div class="box"><p>The number of accessible states of a macroscopic system increases <b>extremely rapidly</b> with its energy. This single fact drives the theory of thermal interaction (Chapter 4).</p></div>
` },
{ id: 's6', title: '3.6 Constraints, equilibrium, and irreversibility', pages: '124–129', html: R`
<p>Removing a constraint (e.g. a partition) makes more states accessible: $\Omega_f \ge \Omega_i$. Right after removal the system occupies only a small fraction $\Omega_i/\Omega_f$ of its accessible states, so it is not in equilibrium. It evolves until all $\Omega_f$ states are equally likely.</p>
<div class="box"><p>If $\Omega_f > \Omega_i$, the process is <b>irreversible</b>: restoring the constraint does not bring the system back. Example: a gas fills the doubled volume. The probability of finding all $N$ molecules back in the original half is $\Omega_i/\Omega_f = (1/2)^N$.</p></div>
` },
{ id: 's7', title: '3.7 Interaction between systems', pages: '129–136', html: R`
<p>Two systems $A$ and $A'$ interacting, the combined system isolated:</p>
@@E:3.47@@
<p><b>Thermal interaction</b> (external parameters fixed; energy levels do not move, the occupation probabilities change):</p>
@@E:3.49@@
<p><b>Adiabatic interaction</b> (thermally insulated; external parameters change, so energy levels move):</p>
@@E:3.51@@
<p><b>General interaction:</b></p>
@@E:3.53@@
@@E:3.54@@
<div class="box"><p>Mean energy $\bar E = \sum_rP_rE_r$, so $d\bar E = \sum_r(E_r\,dP_r + P_r\,dE_r)$: the first term is heat (probabilities change), the second is work (levels shift).</p></div>
` }
  ],
  problems: []
};
})();
