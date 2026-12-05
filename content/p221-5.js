/* PHYS 221 · Chapter 5. Theory and problems: Reif, Statistical Physics, Ch. 5 (pp. 191–221). */
(function () {
const R = String.raw;
window.__p221_5 = {
  course: 'p221', id: '5',
  title: 'Microscopic Theory and Macroscopic Measurements',
  source: 'Theory: Reif, Statistical Physics (Berkeley Physics Course, Vol. 5), Chapter 5 (pp. 191–221). This chapter mixes CGS and SI (joules), as in the book.',
  problemSource: 'Selected from the end-of-chapter problems of Reif Chapter 5: work on a gas, heat capacities of spin and nuclear systems, and entropy changes. Answers checked against the answer key at the back of the book.',
  problemBook: 'Reif 5',
  pfx: '5.',
  equations: {
    '5.2': { tex: R`\frac{T_A}{T_B} = \frac{\bar p_A}{\bar p_B}`, desc: R`Constant-volume gas thermometer: since $\bar pV = \nu RT$, the pressure is proportional to $T$.`, sec: 's1' },
    '5.3': { tex: R`T_A = 273.16\,\frac{\bar p_A}{\bar p_t}\ \text{K}`, desc: R`Kelvin scale: the triple point of water is assigned exactly 273.16 K.`, sec: 's1' },
    '5.4': { tex: R`R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}`, desc: R`Gas constant (measured).`, sec: 's1' },
    '5.6': { tex: R`k = \frac{R}{N_a} = 1.381\times10^{-16}\ \text{erg/K}`, desc: R`Boltzmann's constant.`, sec: 's1' },
    '5.7': { tex: R`\theta_C = T - 273.15`, desc: R`Celsius temperature.`, sec: 's1' },
    '5.8': { tex: R`kT \sim \frac{\bar E - E_0}{f}`, desc: R`Order of magnitude of $kT$: energy per degree of freedom above the ground state.`, sec: 's2' },
    '5.11': { tex: R`\text{as } T\to0,\quad S\to0`, desc: R`Third law (Nernst): the entropy approaches zero (a single ground state, $\Omega\to1$).`, sec: 's2' },
    '5.13': { tex: R`\Delta\bar E = W + Q`, desc: R`First law, from (3.53).`, sec: 's3' },
    '5.14': { tex: R`đW = -\bar p\,dV`, desc: R`Work done <b>on</b> a fluid when its volume changes quasi-statically by $dV$.`, sec: 's3' },
    '5.15': { tex: R`W = -\int_{V_i}^{V_f}\bar p\,dV`, desc: R`Total work done on the fluid; it depends on the path in the $p$–$V$ diagram.`, sec: 's3' },
    '5.19': { tex: R`Q_C + Q_B = 0`, desc: R`Calorimetry: heat absorbed by $C$ is measured by the heat given off by a reference system $B$.`, sec: 's3' },
    '5.23': { tex: R`C_x = \left(\frac{đQ}{dT}\right)_x`, desc: R`Heat capacity at constant external parameter $x$ (e.g. $C_V$). Per mole: specific heat $c_x = C_x/\nu$.`, sec: 's4' },
    '5.24': { tex: R`C_x > 0`, desc: R`Follows from $\partial T/\partial E > 0$ (4.32).`, sec: 's4' },
    '5.25': { tex: R`\bar E = \tfrac32N_akT = \tfrac32RT`, desc: R`Mean energy per mole of a monatomic ideal gas.`, sec: 's4' },
    '5.26': { tex: R`c_V = \tfrac32R`, desc: R`Molar specific heat at constant volume of a monatomic ideal gas.`, sec: 's4' },
    '5.27': { tex: R`c_V = 12.47\ \text{J K}^{-1}\text{mol}^{-1}`, desc: R`Agrees well with measurements on He and Ar.`, sec: 's4' },
    '5.28': { tex: R`dS = \frac{đQ}{T}`, desc: R`Entropy change in a quasi-static process, from (4.42).`, sec: 's5' },
    '5.29': { tex: R`dS = \frac{C_x(T)}{T}\,dT`, desc: R`Heating at constant $x$.`, sec: 's5' },
    '5.30': { tex: R`S_b - S_a = \int_{T_a}^{T_b}\frac{C_x(T')}{T'}\,dT'`, desc: R`Entropy difference from measured heat capacities.`, sec: 's5' },
    '5.31': { tex: R`S_b - S_a = C_x\ln\frac{T_b}{T_a}`, desc: R`When $C_x$ is constant over the range.`, sec: 's5' },
    '5.32': { tex: R`\text{as } T\to0,\quad C_x(T)\to0`, desc: R`Required so that the integral (5.30) stays finite down to $T = 0$.`, sec: 's5' }
  },
  sections: [
{ id: 's1', title: '5.1 Determination of the absolute temperature', pages: '192–196', html: R`
<p class="ref">Reif Sec. 5.1, pp. 192–196. Uses the ideal-gas law @@e:4.92@@, derived in Sec. 4.8. Theory (Chapter 4) defined $T$; this section shows how to measure it.</p>
<p><b>Symbols:</b> $T_A$, $T_B$ = absolute temperatures of two systems; $\bar p_A$, $\bar p_B$ = pressures read on the same constant-volume gas thermometer in contact with each; $\bar p_t$ = its reading at the triple point of water; $\theta_C$ = Celsius temperature.</p>
<div class="deriv"><div class="dh">Derivation of (5.2) (Reif p. 193)</div>
<p>A dilute gas at fixed volume $V$ and fixed amount $\nu$ obeys $\bar pV = \nu RT$ @@e:4.93@@, so $\bar p\propto T$. Bring the thermometer to equilibrium with $A$, then with $B$; the ratio of readings is the ratio of temperatures.</p></div>
@@E:5.2@@
<p>@@e:5.2@@ fixes only ratios. The scale is fixed by <b>international agreement</b> (a convention, not a derivation): the triple point of water is exactly 273.16 K. Taking $B$ = triple point in @@e:5.2@@:</p>
@@E:5.3@@
<p>With $T$ now measurable, measure $\bar pV/\nu T$ for a dilute gas: this gives $R$ (an <b>experimental</b> value). Dividing by the measured $N_a$ @@e:1.26@@ gives $k$ from @@e:4.94@@:</p>
@@E:5.4@@
@@E:5.6@@
<p>The Celsius scale is defined by a shift:</p>
@@E:5.7@@
` },
{ id: 's2', title: '5.2 High and low absolute temperatures', pages: '196–198', html: R`
<p class="ref">Reif Sec. 5.2, pp. 196–198. Uses @@e:4.29@@ and the entropy @@e:4.14@@.</p>
<p>From @@e:4.29@@, $\beta = f/(E - E_0)$, so (rewriting with $kT = 1/\beta$):</p>
@@E:5.8@@
<p>So "low temperature" means the system is close to its ground state $E_0$; "high" means many excited states are occupied. Examples range from $\sim10^{-6}$ K (nuclear spin systems) through 4 K (liquid helium) and 300 K (room) to $10^7$ K (center of the Sun).</p>
<div class="deriv"><div class="dh">Where (5.11) comes from (Reif pp. 195–196: reasoning; the third law)</div>
<p>As $E\to E_0$ the system has only its ground state (or a few states) available, so $\Omega\to1$ (or a small number) and $S = k\ln\Omega\to0$ compared with its usual size $\sim fk$ (Reif's (5.10)). Since by @@e:4.32@@ $T$ decreases as $E$ decreases, $E\to E_0$ means $T\to0$.</p></div>
@@E:5.11@@
` },
{ id: 's3', title: '5.3 Work, internal energy, and heat', pages: '198–206', html: R`
<p class="ref">Reif Sec. 5.3, pp. 198–206. Uses the first law @@e:3.53@@. Used in Probs. 5.3, 5.18.</p>
<p><b>Symbols:</b> $\bar p$ = mean pressure of a fluid; $V$ = its volume; $A$ = piston area; $x$ = piston position.</p>
<p>The first law @@e:3.53@@, now with macroscopically measured work and heat:</p>
@@E:5.13@@
<p><b>Quasi-static process</b> (definition): one done so slowly that the system stays in equilibrium at every stage, so $\bar p$ is well defined throughout.</p>
<div class="deriv"><div class="dh">Derivation of (5.14) and (5.15) (Reif pp. 200–201)</div>
<p>1. The fluid pushes on the piston with force $\bar pA$. To move the piston slowly a distance $dx$ <b>into</b> the fluid, we push with the same force, doing work $đW = \bar pA\,dx$ on the fluid.</p>
<p>2. The volume changes by $dV = -A\,dx$. So $đW = -\bar p\,dV$ (positive when compressing).</p>
<p>3. Add up all small steps: @@e:5.15@@.</p></div>
@@E:5.14@@
@@E:5.15@@
<div class="box"><p>$W$ is the area under the curve in the $p$–$V$ diagram (with sign). Different paths between the same two states give different $W$ and different $Q$, but the same $\Delta\bar E$ (since $\bar E$ is a property of the state).</p></div>
<p><b>Measuring heat.</b> A system $B$ that does no work changes its energy only by heat, $\Delta\bar E_B = Q_B$ (Reif's (5.17)). If $B$ exchanges heat only with $C$, energy conservation (as in @@e:4.21@@) gives:</p>
@@E:5.19@@
<p>So the heat absorbed by $C$ is measured by the energy lost by a calibrated $B$ (calorimetry). Old unit: 1 calorie = 4.184 J (heat to raise 1 g of water by 1 °C, an experimental value).</p>
` },
{ id: 's4', title: '5.4 Heat capacity and specific heat', pages: '206–209', html: R`
<p class="ref">Reif Sec. 5.4, pp. 206–209. Uses @@e:4.32@@ and @@e:4.83@@. Used in Probs. 5.12–5.14 and in Sec. 6.7.</p>
<p><b>Symbols:</b> $x$ = the external parameter kept fixed (e.g. volume $V$); $C_x$ = <b>heat capacity</b> at constant $x$; $c_x$ = <b>specific heat per mole</b>; $\nu$ = number of moles.</p>
<p>Definition: heat absorbed per unit temperature rise, with $x$ fixed:</p>
@@E:5.23@@
<div class="deriv"><div class="dh">Derivation of (5.24) (Reif p. 206)</div>
<p>With $x$ fixed no work is done, so $đQ = d\bar E$ and $C_x = (\partial\bar E/\partial T)_x$. By @@e:4.32@@, $\partial T/\partial E > 0$, hence its inverse $\partial E/\partial T > 0$.</p></div>
@@E:5.24@@
<div class="deriv"><div class="dh">Derivation of (5.25)–(5.27) (Reif pp. 206–208)</div>
<p>1. For a monatomic gas the energy is all translational, $\bar\epsilon = \tfrac32kT$ per atom @@e:4.83@@. One mole has $N_a$ atoms, and $N_ak = R$ @@e:4.94@@: @@e:5.25@@.</p>
<p>2. At constant volume, $c_V = d\bar E/dT$ per mole: @@e:5.26@@.</p>
<p>3. With $R = 8.314$ J/(mol·K): $\tfrac32R = 12.47$ J/(mol·K), @@e:5.27@@. <b>Observation:</b> measured values for He and Ar agree.</p></div>
@@E:5.25@@
@@E:5.26@@
@@E:5.27@@
` },
{ id: 's5', title: '5.5 Entropy', pages: '209–211', html: R`
<p class="ref">Reif Sec. 5.5, pp. 209–211. Uses @@e:4.42@@ and the heat capacity @@e:5.23@@. Used in Probs. 5.14, 5.16.</p>
<p>From @@e:4.42@@, for a quasi-static process:</p>
@@E:5.28@@
<div class="deriv"><div class="dh">Derivation of (5.29)–(5.31) (Reif pp. 208–209)</div>
<p>1. Heat at constant $x$ in small quasi-static steps: by @@e:5.23@@, $đQ = C_x\,dT$. Put into @@e:5.28@@: @@e:5.29@@.</p>
<p>2. At each step the system has a definite temperature, so add up the steps from $T_a$ to $T_b$: @@e:5.30@@.</p>
<p>3. If $C_x$ is constant, $\int dT/T = \ln(T_b/T_a)$: @@e:5.31@@.</p></div>
@@E:5.29@@
@@E:5.30@@
@@E:5.31@@
<div class="deriv"><div class="dh">Where (5.32) comes from (Reif p. 209: consequence of the third law)</div>
<p>Take $T_a\to0$ in @@e:5.30@@. By @@e:5.11@@, $S\to0$ there, so $S(T_b) = \int_0^{T_b}C_x\,dT'/T'$ must be finite. If $C_x$ stayed at a nonzero value near $T = 0$, the integral $\int dT'/T'$ would diverge like $\ln T'$. So $C_x$ must go to zero.</p></div>
@@E:5.32@@
<div class="box"><p>Entropy is a function of the state: $\Delta S$ between two equilibrium states can be computed along <b>any</b> quasi-static path joining them, even if the real process was irreversible (used in Prob. 5.14).</p></div>
` },
{ id: 's6', title: '5.6 Intensive and extensive parameters', pages: '211–214', html: R`
<p class="ref">Reif Sec. 5.6, pp. 211–214.</p>
<p>Divide a homogeneous system in equilibrium into two halves. A parameter that is the same in each part ($T$, $\bar p$, density) is <b>intensive</b>. A parameter that is the sum of the parts' values ($V$, $\bar E$, mass) is <b>extensive</b>.</p>
<div class="deriv"><div class="dh">Why entropy is extensive (Reif p. 212)</div>
<p>For two parts with $\Omega_1$ and $\Omega_2$ states, any state of one combines with any state of the other: $\Omega = \Omega_1\Omega_2$ (as in @@e:4.4@@). Then $S = k\ln\Omega = k\ln\Omega_1 + k\ln\Omega_2 = S_1 + S_2$. Similarly $C_x$ is extensive, while a ratio of two extensive quantities (e.g. $c_x = C_x/\nu$) is intensive.</p></div>
` }
  ],
  problems: []
};
})();
