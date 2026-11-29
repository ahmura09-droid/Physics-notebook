/* PHYS 221 · Chapter 4. Theory and problems: Reif, Statistical Physics, Ch. 4 (pp. 141–189). */
(function () {
const R = String.raw;
window.__p221_4 = {
  course: 'p221', id: '4',
  title: 'Thermal Interaction',
  source: 'Theory: Reif, Statistical Physics (Berkeley Physics Course, Vol. 5), Chapter 4 (pp. 141–189).',
  problemSource: 'Selected from the end-of-chapter problems of Reif Chapter 4: temperature and number of states, spin polarization, a rubber-band model, and partition-function calculations. Answers checked against the answer key at the back of the book.',
  problemBook: 'Reif 4',
  pfx: '4.',
  equations: {
    '4.1': { tex: R`E + E' = E^* = \text{constant}`, desc: R`$A$ and $A'$ in thermal contact, the combined system $A^*$ isolated.`, sec: 's1' },
    '4.4': { tex: R`\Omega^*(E) = \Omega(E)\,\Omega'(E^* - E)`, desc: R`Number of states of $A^*$ when $A$ has energy $E$.`, sec: 's1' },
    '4.5': { tex: R`P(E) = C\,\Omega(E)\,\Omega'(E^* - E)`, desc: R`Probability that $A$ has energy $E$: the product of a rapidly increasing and a rapidly decreasing function has a very sharp maximum.`, sec: 's1' },
    '4.9': { tex: R`\beta(E) \equiv \frac{\partial\ln\Omega}{\partial E}`, desc: R`Definition of the parameter $\beta$ (units: 1/energy).`, sec: 's1' },
    '4.8': { tex: R`\beta(\tilde E) = \beta'(\tilde E')`, desc: R`Condition for the maximum of $P(E)$: most probable energy $\tilde E$.`, sec: 's1' },
    '4.10': { tex: R`\Delta^*E \sim \frac{\tilde E}{\sqrt f}`, desc: R`Width of the maximum of $P(E)$ for a system with $f$ degrees of freedom.`, sec: 's1' },
    '4.11': { tex: R`\Delta^*E \sim 10^{-12}\,\tilde E`, desc: R`For $f\sim10^{24}$: the energy of $A$ practically never differs from $\tilde E$, so $\bar E = \tilde E$.`, sec: 's1' },
    '4.12': { tex: R`kT \equiv \frac1\beta`, desc: R`Absolute temperature $T$; $k = 1.38\times10^{-16}$ erg/K is Boltzmann's constant.`, sec: 's1' },
    '4.13': { tex: R`\frac1T = \frac{\partial S}{\partial E}`, desc: R`Temperature in terms of entropy.`, sec: 's1' },
    '4.14': { tex: R`S \equiv k\ln\Omega`, desc: R`<b>Entropy</b>. Units of energy/temperature.`, sec: 's1' },
    '4.15': { tex: R`S^* = S + S' = \text{maximum}`, desc: R`Equilibrium of the combined system: total entropy maximum.`, sec: 's1' },
    '4.16': { tex: R`T = T'`, desc: R`Thermal equilibrium: equal absolute temperatures.`, sec: 's1' },
    '4.20': { tex: R`\Delta S + \Delta S' \ge 0`, desc: R`Approach to equilibrium: the total entropy never decreases.`, sec: 's2' },
    '4.21': { tex: R`Q + Q' = 0`, desc: R`Heat given off by one system is absorbed by the other.`, sec: 's2' },
    '4.25': { tex: R`\beta = \frac1{kT} = \frac{\partial\ln\Omega}{\partial E}`, desc: R`The absolute temperature from the number of states.`, sec: 's3' },
    '4.26': { tex: R`\beta > 0\quad\text{or}\quad T > 0`, desc: R`For any ordinary system, since $\Omega$ increases with $E$.`, sec: 's3' },
    '4.29': { tex: R`kT \approx \frac{E - E_0}{f}`, desc: R`From $\Omega\propto(E - E_0)^f$: $kT$ is roughly the mean energy per degree of freedom (above the ground state).`, sec: 's3' },
    '4.32': { tex: R`\frac{\partial T}{\partial E} > 0`, desc: R`Temperature increases with energy for an ordinary system.`, sec: 's3' },
    '4.40': { tex: R`\Delta(\ln\Omega) = \beta Q`, desc: R`Small heat $Q$ absorbed ($|Q|\ll$ mean energy, so $\beta$ hardly changes).`, sec: 's4' },
    '4.42': { tex: R`dS = \frac{đQ}{T}`, desc: R`Entropy change for an infinitesimal heat absorbed.`, sec: 's4' },
    '4.44': { tex: R`P_r \propto \Omega'(E^* - E_r)`, desc: R`System $A$ in contact with a <b>heat reservoir</b> $A'$: probability that $A$ is in a particular state $r$.`, sec: 's5' },
    '4.48': { tex: R`\Omega'(E^* - E_r) = \Omega'(E^*)\,e^{-\beta E_r}`, desc: R`Expanding $\ln\Omega'$ for $E_r\ll E^*$; $\beta$ is the reservoir's.`, sec: 's5' },
    '4.49': { tex: R`P_r = Ce^{-\beta E_r}`, desc: R`The <b>canonical distribution</b>; $e^{-\beta E_r}$ is the Boltzmann factor.`, sec: 's5' },
    '4.51': { tex: R`P_r = \frac{e^{-\beta E_r}}{\sum_s e^{-\beta E_s}}`, desc: R`Normalized canonical distribution.`, sec: 's5' },
    '4.52': { tex: R`\bar y = \frac{\sum_r e^{-\beta E_r}y_r}{\sum_r e^{-\beta E_r}}`, desc: R`Mean value of a quantity $y$ for a system at temperature $T$.`, sec: 's5' },
    '4.55': { tex: R`P_+ = Ce^{\beta\mu_0B},\qquad P_- = Ce^{-\beta\mu_0B}`, desc: R`Spin $\tfrac12$ in field $B$: energies $\epsilon_\pm = \mp\mu_0B$.`, sec: 's6' },
    '4.59': { tex: R`\bar\mu = \mu_0\tanh\frac{\mu_0B}{kT}`, desc: R`Mean magnetic moment along $B$.`, sec: 's6' },
    '4.62': { tex: R`\bar\mu \approx \frac{\mu_0^2B}{kT}\qquad(\mu_0B\ll kT)`, desc: R`Weak field / high temperature.`, sec: 's6' },
    '4.63': { tex: R`\bar\mu \approx \mu_0\qquad(\mu_0B\gg kT)`, desc: R`Strong field / low temperature: complete alignment.`, sec: 's6' },
    '4.65': { tex: R`\chi = \frac{N_0\mu_0^2}{kT}`, desc: R`Susceptibility, $\bar M_0 = \chi B$ (for $N_0$ atoms per unit volume, weak field): Curie's law $\chi\propto1/T$.`, sec: 's6' },
    '4.73': { tex: R`Z \equiv \sum_r e^{-\beta\epsilon_r}`, desc: R`The <b>partition function</b> (sum over states). Then $\bar\epsilon = -\partial\ln Z/\partial\beta$.`, sec: 's7' },
    '4.81': { tex: R`Z = V\left(\frac{m}{2\pi\hbar^2\beta}\right)^{3/2}`, desc: R`Translational partition function of one molecule in volume $V$ (sum replaced by an integral).`, sec: 's7' },
    '4.83': { tex: R`\bar\epsilon^{(k)} = \tfrac32kT`, desc: R`Mean translational kinetic energy of a molecule.`, sec: 's7' },
    '4.86': { tex: R`\bar E = \bar E(T)`, desc: R`Ideal gas: mean energy depends on $T$ only, not on $V$.`, sec: 's7' },
    '4.89': { tex: R`\bar F = \frac1\beta\frac{\partial\ln Z}{\partial L_x}`, desc: R`Mean force of one molecule on the wall $x = L_x$, from $F_r = -\partial\epsilon_r/\partial L_x$.`, sec: 's8' },
    '4.92': { tex: R`\bar p = nkT`, desc: R`Ideal-gas equation of state ($n = N/V$).`, sec: 's8' },
    '4.93': { tex: R`\bar pV = \nu RT`, desc: R`For $\nu$ moles, $N = \nu N_a$.`, sec: 's8' },
    '4.94': { tex: R`R = N_ak = 8.31\times10^{7}\ \text{erg/(mol·K)}`, desc: R`Gas constant.`, sec: 's8' }
  },
  sections: [
{ id: 's1', title: '4.1 Distribution of energy between macroscopic systems', pages: '142–147', html: R`
<p>Two macroscopic systems $A$, $A'$ exchange heat, external parameters fixed:</p>
@@E:4.1@@
<p>By the fundamental postulate, $P(E)$ is proportional to the number of states of $A^*$:</p>
@@E:4.4@@
@@E:4.5@@
<p>$\Omega(E)$ increases extremely rapidly, $\Omega'(E^* - E)$ decreases extremely rapidly, so $P(E)$ has a very sharp maximum at $\tilde E$. Setting $\partial\ln P/\partial E = 0$:</p>
@@E:4.9@@
@@E:4.8@@
@@E:4.10@@
@@E:4.11@@
<p>Names: temperature and entropy.</p>
@@E:4.12@@
@@E:4.13@@
@@E:4.14@@
<p>The most probable situation is the one of maximum total entropy:</p>
@@E:4.15@@
@@E:4.16@@
` },
{ id: 's2', title: '4.2 Approach to thermal equilibrium', pages: '147–149', html: R`
<p>If initially $\beta_i\ne\beta_i'$, the systems exchange energy until the final energies are the most probable ones, $\beta_f = \beta_f'$. The probability of the final situation cannot be less than the initial one, so</p>
@@E:4.20@@
@@E:4.21@@
<div class="box"><p>The system with the larger $\beta$ (lower $T$) absorbs heat: heat flows from the higher temperature to the lower temperature.</p></div>
` },
{ id: 's3', title: '4.3 Temperature', pages: '149–155', html: R`
<p><b>Zeroth law:</b> if two systems are each in thermal equilibrium with a third, they are in equilibrium with each other. So a thermometer can compare temperatures, and it measures $\beta$ of the system.</p>
@@E:4.25@@
<p>Properties for an ordinary system ($\Omega\propto(E - E_0)^f$):</p>
@@E:4.26@@
@@E:4.29@@
@@E:4.32@@
<div class="box ex"><p><b>Numbers:</b> $k = 1.38\times10^{-16}$ erg/K. At room temperature ($T\approx300$ K), $kT\approx4\times10^{-14}$ erg $\approx\tfrac1{40}$ eV. The ice point is 273.15 K.</p></div>
` },
{ id: 's4', title: '4.4 Small heat transfer', pages: '155–157', html: R`
<p>If a system absorbs a heat $Q$ small enough that its temperature hardly changes, then $\ln\Omega(E + Q) - \ln\Omega(E) \approx (\partial\ln\Omega/\partial E)Q$:</p>
@@E:4.40@@
<p>In terms of the entropy, $\Delta S = Q/T$; infinitesimally:</p>
@@E:4.42@@
` },
{ id: 's5', title: '4.5 System in contact with a heat reservoir', pages: '157–163', html: R`
<p>A <b>heat reservoir</b> $A'$ is so large that its temperature does not change when it exchanges heat with $A$. If $A$ is in one definite state $r$ (energy $E_r$), the reservoir has $E^* - E_r$:</p>
@@E:4.44@@
<p>Expand $\ln\Omega'(E^* - E_r) \approx \ln\Omega'(E^*) - \beta E_r$:</p>
@@E:4.48@@
@@E:4.49@@
@@E:4.51@@
@@E:4.52@@
<div class="box"><p>$A$ can be anything small compared with the reservoir, even a single atom. States of higher energy are exponentially less probable; the scale of energy is $kT$.</p></div>
` },
{ id: 's6', title: '4.6 Paramagnetism', pages: '163–166', html: R`
<p>An atom of spin $\tfrac12$, moment $\mu_0$, in field $B$, at temperature $T$:</p>
@@E:4.55@@
<p>$\bar\mu = P_+\mu_0 + P_-(-\mu_0) = \mu_0\dfrac{e^{\beta\mu_0B} - e^{-\beta\mu_0B}}{e^{\beta\mu_0B} + e^{-\beta\mu_0B}}$:</p>
@@E:4.59@@
@@E:4.62@@
@@E:4.63@@
<p>Magnetization (moment per unit volume) $\bar M_0 = N_0\bar\mu$. In the weak-field limit $\bar M_0 = \chi B$ with</p>
@@E:4.65@@
` },
{ id: 's7', title: '4.7 Mean energy of an ideal gas', pages: '166–172', html: R`
<p>A molecule in a gas at temperature $T$ is a small system in contact with a reservoir (the rest of the gas). Its energy separates into translational and internal parts, $\epsilon_r = \epsilon^{(k)} + \epsilon^{(i)}$, with $\epsilon^{(k)}$ the particle-in-a-box energy (3.15). Define</p>
@@E:4.73@@
<p>Then $\bar\epsilon = \dfrac{\sum\epsilon_re^{-\beta\epsilon_r}}{Z} = -\dfrac1Z\dfrac{\partial Z}{\partial\beta} = -\dfrac{\partial\ln Z}{\partial\beta}$. For translation, the sum over $n_x, n_y, n_z$ factors and can be replaced by Gaussian integrals:</p>
@@E:4.81@@
<p>$\ln Z = \ln V - \tfrac32\ln\beta + \text{const}$, so</p>
@@E:4.83@@
@@E:4.86@@
` },
{ id: 's8', title: '4.8 Mean pressure of an ideal gas', pages: '172–178', html: R`
<p>The force in state $r$ is $F_r = -\partial\epsilon_r/\partial L_x$. Averaging with the canonical distribution:</p>
@@E:4.89@@
<p>Only $\ln V = \ln L_x + \ln L_y + \ln L_z$ in $\ln Z$ depends on $L_x$: $\bar F = kT/L_x$. For $N$ molecules, $\bar p = N\bar F/(L_yL_z)$:</p>
@@E:4.92@@
@@E:4.93@@
@@E:4.94@@
<div class="box"><p>Combining with $\bar\epsilon = \tfrac32kT$: $\bar p = \tfrac23n\bar\epsilon$, the result of (1.21) and Prob. 3.6, now exact.</p></div>
` }
  ],
  problems: []
};
})();
