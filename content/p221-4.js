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
<p class="ref">Reif Sec. 4.1, pp. 142–147. Uses the postulate @@e:3.18@@, the counting rule @@e:3.20@@ and the rapid growth of $\Omega(E)$ @@e:3.38@@. Makes precise the equal-sharing idea of Sec. 1.4 (@@e:p221:1.9@@).</p>
<p><b>Symbols:</b></p>
<ul class="sym"><li>$A$, $A'$: two macroscopic systems in thermal contact (external parameters fixed); $A^* = A + A'$: the combined, isolated system.</li>
<li>$E$, $E'$: energies of $A$ and $A'$; $E^*$: total energy (fixed).</li>
<li>$\Omega(E)$, $\Omega'(E')$: numbers of states of $A$, $A'$ in a small range at these energies; $\Omega^*(E)$: number of states of $A^*$ when $A$ has energy $E$.</li>
<li>$P(E)$: probability that $A$ has energy $E$; $\tilde E$: its most probable value; $f$: number of degrees of freedom of $A$.</li></ul>
<p>Since $A^*$ is isolated, energy conservation gives:</p>
@@E:4.1@@
<div class="deriv"><div class="dh">Derivation of (4.4) and (4.5) (Reif p. 143)</div>
<p>1. If $A$ has energy $E$, then $A'$ must have $E' = E^* - E$ (Reif's (4.2)).</p>
<p>2. Any state of $A$ can be combined with any state of $A'$, so the number of states of $A^*$ is the product, @@e:4.4@@.</p>
<p>3. $A^*$ is isolated, so by @@e:3.20@@ $P(E) = \Omega^*(E)/\Omega^*_{\text{tot}}$; the denominator is a constant, call it $1/C$. That is @@e:4.5@@.</p></div>
@@E:4.4@@
@@E:4.5@@
<p>$\Omega(E)$ increases extremely rapidly with $E$ and $\Omega'(E^* - E)$ decreases extremely rapidly, so their product has a very sharp maximum.</p>
<div class="deriv"><div class="dh">Derivation of (4.8) and (4.9) (Reif pp. 144–145)</div>
<p>1. Work with the logarithm (it varies slowly and has its maximum at the same place): $\ln P = \ln C + \ln\Omega(E) + \ln\Omega'(E')$ (Reif's (4.6)).</p>
<p>2. At the maximum, $\dfrac{\partial\ln P}{\partial E} = 0$. Since $E' = E^* - E$, $\dfrac{\partial E'}{\partial E} = -1$, so $\dfrac{\partial\ln\Omega(E)}{\partial E} - \dfrac{\partial\ln\Omega'(E')}{\partial E'} = 0$.</p>
<p>3. Give the derivative a name, $\beta$ (definition @@e:4.9@@). The condition is then @@e:4.8@@.</p></div>
@@E:4.9@@
@@E:4.8@@
<div class="deriv"><div class="dh">Where (4.10) comes from (Reif p. 145: order-of-magnitude estimate)</div>
<p>Take $\Omega\propto E^f$, $\Omega'\propto E'^{f'}$ (from @@e:3.38@@). Then $\ln P = f\ln E + f'\ln(E^* - E) + $ const. Its second derivative at the maximum is $-f/\tilde E^2 - f'/\tilde E'^2$, of order $-f/\tilde E^2$. Near the maximum $\ln P\approx\ln P_{\max} - \tfrac12(f/\tilde E^2)(E - \tilde E)^2$: a Gaussian of width $\tilde E/\sqrt f$.</p></div>
@@E:4.10@@
<p>With $f\sim10^{24}$:</p>
@@E:4.11@@
<p><b>Names.</b> $\beta$ has units of 1/energy. Its inverse is written as a temperature times a constant (definition of the <b>absolute temperature</b> $T$):</p>
@@E:4.12@@
<p>Define the <b>entropy</b> as $k$ times the log of the number of accessible states (definition):</p>
@@E:4.14@@
<p>Then @@e:4.9@@ and @@e:4.12@@ together read $\dfrac1{kT} = \dfrac{\partial\ln\Omega}{\partial E}$; multiply by $k$:</p>
@@E:4.13@@
<p>By step 1 above, $\ln P = $ const $+ (S + S')/k$, so the most probable situation is the one of maximum total entropy, and condition @@e:4.8@@ becomes equal temperatures:</p>
@@E:4.15@@
@@E:4.16@@
` },
{ id: 's2', title: '4.2 Approach to thermal equilibrium', pages: '147–149', html: R`
<p class="ref">Reif Sec. 4.2, pp. 147–149. Uses Sec. 4.1 and the second part of the postulate in Sec. 3.3. Quantifies the irreversibility of Sec. 1.2.</p>
<div class="deriv"><div class="dh">Derivation of (4.20) (Reif p. 147)</div>
<p>1. Bring together $A$ and $A'$ at initial energies $E_i$, $E_i'$ (not in general the most probable ones).</p>
<p>2. They exchange energy until they reach the most probable situation $E_f = \tilde E$ (Sec. 3.3: a system not in equilibrium evolves toward equal probabilities, which means toward the maximum of $P$).</p>
<p>3. So $P(E_f)\ge P(E_i)$. By (4.6) and @@e:4.14@@, $\ln P = $ const $+ (S + S')/k$, hence $S(E_f) + S'(E_f')\ge S(E_i) + S'(E_i')$.</p></div>
@@E:4.20@@
<p>Energy conservation gives, as in @@e:1.14@@:</p>
@@E:4.21@@
<div class="box"><p>The system with the larger $\beta$ (lower $T$) absorbs heat: heat flows from the higher temperature to the lower one (shown for small heat in Sec. 4.4).</p></div>
` },
{ id: 's3', title: '4.3 Temperature', pages: '149–155', html: R`
<p class="ref">Reif Sec. 4.3, pp. 149–155. Uses @@e:4.9@@, @@e:4.12@@, @@e:3.38@@. Numerical values of $k$ are fixed in Sec. 5.1 (@@e:p221:5.6@@).</p>
<p><b>Zeroth law</b> (follows from @@e:4.8@@): if two systems are each in thermal equilibrium with a third, they are in equilibrium with each other, because all three have the same $\beta$. So a thermometer can compare temperatures: in equilibrium it measures the $\beta$ of the system.</p>
@@E:4.25@@
<div class="deriv"><div class="dh">Derivation of (4.26), (4.29), (4.32) (Reif pp. 152–153)</div>
<p>1. $\Omega(E)$ increases with $E$ (3.37), so $\partial\ln\Omega/\partial E > 0$: $\beta > 0$, $T > 0$.</p>
<p>2. Put $\Omega\propto(E - E_0)^f$ (Reif's (4.28), from @@e:3.38@@): $\ln\Omega = f\ln(E - E_0) + $ const, so $\beta = f/(E - E_0)$. With $\beta = 1/kT$ this is @@e:4.29@@.</p>
<p>3. From step 2, $kT\approx(E - E_0)/f$ grows with $E$. So $\partial T/\partial E > 0$.</p></div>
@@E:4.26@@
@@E:4.29@@
@@E:4.32@@
<p>Interpretation of @@e:4.29@@: $kT$ is roughly the mean energy per degree of freedom above the ground state; compare $\overline{\epsilon^{(k)}}\approx\tfrac32kT$ for three translational degrees of freedom @@e:4.83@@.</p>
<div class="box ex"><p><b>Numbers:</b> $k = 1.38\times10^{-16}$ erg/K. At room temperature ($T\approx300$ K), $kT\approx4\times10^{-14}$ erg $\approx\tfrac1{40}$ eV (Prob. 4.2).</p></div>
` },
{ id: 's4', title: '4.4 Small heat transfer', pages: '155–157', html: R`
<p class="ref">Reif Sec. 4.4, pp. 155–157. Uses @@e:4.9@@. Basis of measuring entropy with heat in Sec. 5.5 (@@e:p221:5.28@@).</p>
<div class="deriv"><div class="dh">Derivation of (4.40) and (4.42) (Reif pp. 155–156)</div>
<p>1. A system absorbs a heat $Q$ so small that $\beta$ hardly changes (condition: $|Q|$ much less than the mean energy above the ground state, Reif's (4.38)).</p>
<p>2. Taylor expansion: $\ln\Omega(E + Q) - \ln\Omega(E)\approx\dfrac{\partial\ln\Omega}{\partial E}Q = \beta Q$. That is @@e:4.40@@.</p>
<p>3. Multiply by $k$ and use $k\beta = 1/T$: $\Delta S = Q/T$; for an infinitesimal heat, @@e:4.42@@.</p></div>
@@E:4.40@@
@@E:4.42@@
` },
{ id: 's5', title: '4.5 System in contact with a heat reservoir', pages: '157–163', html: R`
<p class="ref">Reif Sec. 4.5, pp. 157–163. Uses @@e:3.20@@ and the Taylor step of Sec. 4.4. Previewed by counting in Prob. 3.5. The classical form is @@e:6.10@@.</p>
<p><b>Symbols:</b> $A$ = a small system (it may be a single atom); $A'$ = a <b>heat reservoir</b>: so large that its temperature does not change when it exchanges heat with $A$; $r$ = one particular quantum state of $A$, with energy $E_r$; $P_r$ = probability that $A$ is in state $r$.</p>
<div class="deriv"><div class="dh">Derivation of (4.44)–(4.51) (Reif pp. 157–159)</div>
<p>1. $A + A'$ is isolated with total energy $E^*$. If $A$ is in state $r$, the reservoir has $E' = E^* - E_r$ (Reif's (4.43)).</p>
<p>2. $A$ is in one definite state, so the number of states of $A^*$ is just the number of states of the reservoir, $\Omega'(E^* - E_r)$. By @@e:3.20@@, $P_r$ is proportional to it: @@e:4.44@@.</p>
<p>3. $E_r\ll E^*$, so expand the slowly varying log: $\ln\Omega'(E^* - E_r)\approx\ln\Omega'(E^*) - \beta E_r$, with $\beta = \partial\ln\Omega'/\partial E'$, the reservoir's $\beta$. Exponentiate: @@e:4.48@@.</p>
<p>4. $\Omega'(E^*)$ does not depend on $r$, so it goes into the constant: @@e:4.49@@.</p>
<p>5. The constant follows from normalization $\sum_rP_r = 1$ (Reif's (4.50)): $C = 1/\sum_se^{-\beta E_s}$. That is @@e:4.51@@.</p></div>
@@E:4.44@@
@@E:4.48@@
@@E:4.49@@
@@E:4.51@@
<p>Mean value of any property $y$ of $A$ (values $y_r$), from @@e:2.30@@:</p>
@@E:4.52@@
<div class="box"><p>States of higher energy are exponentially less probable; the energy scale is $kT$. Only the reservoir's temperature enters, not any other detail of it.</p></div>
` },
{ id: 's6', title: '4.6 Paramagnetism', pages: '163–166', html: R`
<p class="ref">Reif Sec. 4.6, pp. 163–166. Application of @@e:4.49@@. Heat capacity of the same system: Prob. 5.12.</p>
<p><b>Symbols:</b> $\mu_0$ = magnetic moment of one atom (spin $\tfrac12$); $B$ = applied field; $\epsilon_\pm = \mp\mu_0B$ = energy of the moment parallel (+) or antiparallel (−) to $B$; $\bar\mu$ = mean moment component along $B$; $N_0$ = number of atoms per unit volume; $\bar M_0$ = <b>magnetization</b> (mean moment per unit volume); $\chi$ = <b>susceptibility</b>.</p>
<p>The atom is a small system and the rest of the solid is the reservoir, so by @@e:4.49@@:</p>
@@E:4.55@@
<div class="deriv"><div class="dh">Derivation of (4.59) (Reif p. 163)</div>
<p>By @@e:2.30@@, $\bar\mu = P_+\mu_0 + P_-(-\mu_0)$. Normalize $P_+ + P_- = 1$, so $C = 1/(e^{\beta\mu_0B} + e^{-\beta\mu_0B})$: $\bar\mu = \mu_0\dfrac{e^{\beta\mu_0B} - e^{-\beta\mu_0B}}{e^{\beta\mu_0B} + e^{-\beta\mu_0B}} = \mu_0\tanh(\beta\mu_0B)$.</p></div>
@@E:4.59@@
<div class="deriv"><div class="dh">Limits (4.62), (4.63) (Reif p. 164)</div>
<p>For small $y$, $\tanh y\approx y$; for large $y$, $\tanh y\to1$. Put $y = \mu_0B/kT$.</p></div>
@@E:4.62@@
@@E:4.63@@
<div class="deriv"><div class="dh">Derivation of (4.65), Curie's law (Reif pp. 164–165)</div>
<p>$\bar M_0 = N_0\bar\mu$ (Reif's (4.61), from @@e:2.44@@). In the weak-field limit @@e:4.62@@, $\bar M_0 = \dfrac{N_0\mu_0^2}{kT}B$. Writing $\bar M_0 = \chi B$ gives $\chi$, which is proportional to $1/T$: this agrees with the observed Curie law.</p></div>
@@E:4.65@@
` },
{ id: 's7', title: '4.7 Mean energy of an ideal gas', pages: '166–172', html: R`
<p class="ref">Reif Sec. 4.7, pp. 166–172. Uses @@e:4.49@@, @@e:4.52@@ and the energy levels @@e:3.15@@. Result used for specific heats in Sec. 5.4 (@@e:p221:5.25@@) and checked classically by equipartition in Sec. 6.5 (@@e:p221:6.50@@).</p>
<p><b>Symbols:</b> $\epsilon_r$ = energy of one molecule in state $r$; $\epsilon^{(k)}$ = its translational (kinetic) energy, given by @@e:3.15@@; $\epsilon^{(i)}$ = internal energy (rotation, vibration); $Z$ = <b>partition function</b>.</p>
<p>A molecule is a small system and the rest of the gas is its reservoir, so it obeys @@e:4.49@@. Its energy separates, $\epsilon_r = \epsilon^{(k)} + \epsilon^{(i)}$. Define the sum over states (definition):</p>
@@E:4.73@@
<div class="deriv"><div class="dh">Derivation of $\bar\epsilon = -\partial\ln Z/\partial\beta$ (Reif p. 167)</div>
<p>From @@e:4.52@@, $\bar\epsilon = \dfrac{\sum_r\epsilon_re^{-\beta\epsilon_r}}{Z}$. Note $\epsilon_re^{-\beta\epsilon_r} = -\dfrac{\partial}{\partial\beta}e^{-\beta\epsilon_r}$, so the numerator is $-\partial Z/\partial\beta$, and $-\dfrac1Z\dfrac{\partial Z}{\partial\beta} = -\dfrac{\partial\ln Z}{\partial\beta}$.</p></div>
<div class="deriv"><div class="dh">Derivation of (4.81) (Reif pp. 168–169)</div>
<p>1. With @@e:3.15@@, $e^{-\beta\epsilon^{(k)}}$ factors into an $x$, a $y$ and a $z$ part, so $Z = Z_xZ_yZ_z$ with $Z_x = \sum_{n_x=1}^\infty\exp\left(-\dfrac{\beta\pi^2\hbar^2}{2mL_x^2}n_x^2\right)$.</p>
<p>2. Successive terms differ very little (levels are close compared with $kT$), so replace the sum by an integral over $n_x$ from 0 to $\infty$.</p>
<p>3. Gaussian integral: $\displaystyle\int_0^\infty e^{-an^2}dn = \tfrac12\sqrt{\pi/a}$ with $a = \beta\pi^2\hbar^2/2mL_x^2$. This gives $Z_x = L_x\left(\dfrac{m}{2\pi\beta\hbar^2}\right)^{1/2}$.</p>
<p>4. Multiply the three factors; $L_xL_yL_z = V$.</p></div>
@@E:4.81@@
<p>So $\ln Z = \ln V - \tfrac32\ln\beta + $ const (Reif's (4.82)), and $-\partial\ln Z/\partial\beta = \tfrac3{2\beta}$:</p>
@@E:4.83@@
<p>Adding the internal part, the mean energy of a molecule depends only on $T$, and the total for $N$ molecules is $N\bar\epsilon$ (Reif's (4.84), (4.85)):</p>
@@E:4.86@@
` },
{ id: 's8', title: '4.8 Mean pressure of an ideal gas', pages: '172–178', html: R`
<p class="ref">Reif Sec. 4.8, pp. 172–178. Uses @@e:4.52@@ and @@e:4.81@@. Same idea as Prob. 3.6. Gives the exact form of the estimate @@e:1.21@@.</p>
<p><b>Symbols:</b> $F_r$ = force exerted by the molecule on the wall at $x = L_x$ in state $r$; $\bar F$ = its mean; $\bar p$ = mean pressure; $\nu$ = number of moles; $R$ = gas constant.</p>
<div class="deriv"><div class="dh">Derivation of (4.89) (Reif pp. 171–172)</div>
<p>1. Move the wall out slowly by $dL_x$. The work done on the molecule, $-F_r\,dL_x$, equals its change of energy $d\epsilon_r$. So $F_r = -\partial\epsilon_r/\partial L_x$ (Reif's (4.87)).</p>
<p>2. Average with @@e:4.52@@: $\bar F = \dfrac{\sum_r(-\partial\epsilon_r/\partial L_x)e^{-\beta\epsilon_r}}{Z}$.</p>
<p>3. Note $-\dfrac{\partial\epsilon_r}{\partial L_x}e^{-\beta\epsilon_r} = \dfrac1\beta\dfrac{\partial}{\partial L_x}e^{-\beta\epsilon_r}$, so $\bar F = \dfrac{1}{\beta Z}\dfrac{\partial Z}{\partial L_x}$.</p></div>
@@E:4.89@@
<div class="deriv"><div class="dh">Derivation of (4.92)–(4.94) (Reif pp. 172–173)</div>
<p>1. In $\ln Z$ from @@e:4.81@@, only $\ln V = \ln L_x + \ln L_y + \ln L_z$ depends on $L_x$: $\partial\ln Z/\partial L_x = 1/L_x$. So $\bar F = kT/L_x$ (Reif's (4.90)).</p>
<p>2. $N$ molecules push with $N\bar F$ on the wall area $L_yL_z$: $\bar p = \dfrac{NkT}{L_xL_yL_z} = \dfrac NVkT$.</p>
<p>3. For $\nu$ moles, $N = \nu N_a$, so $\bar pV = \nu(N_ak)T$; name $R\equiv N_ak$.</p></div>
@@E:4.92@@
@@E:4.93@@
@@E:4.94@@
<div class="box"><p>Combining with $\bar\epsilon = \tfrac32kT$ @@e:4.83@@: $\bar p = \tfrac23n\bar\epsilon$, exactly the rough result @@e:1.21@@ and Prob. 3.6. The observed ideal-gas law confirms that $T$ defined by @@e:4.12@@ is the usual absolute temperature.</p></div>
` }
  ],
  problems: []
};
})();
