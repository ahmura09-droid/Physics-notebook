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
<p>Chapter 4 defined $T$ through $\beta = \partial\ln\Omega/\partial E$. To <b>measure</b> it, use any thermometer whose relation to $T$ is known, e.g. a dilute gas at constant volume ($\bar p = nkT$):</p>
@@E:5.2@@
@@E:5.3@@
<p>Measuring $\bar pV/\nu T$ for a dilute gas then gives $R$, and with $N_a$ gives $k$:</p>
@@E:5.4@@
@@E:5.6@@
@@E:5.7@@
` },
{ id: 's2', title: '5.2 High and low absolute temperatures', pages: '196–198', html: R`
<p>Meaning of the size of $kT$:</p>
@@E:5.8@@
<p>Low temperature means the system is close to its ground state; high temperature means many excited states are populated. Examples range from $\sim10^{-6}$ K (nuclear spin systems) through 4 K (liquid helium) and 300 K (room) to $10^7$ K (center of the Sun).</p>
<p>As $E\to E_0$, the number of accessible states becomes small and $S = k\ln\Omega$ becomes negligible:</p>
@@E:5.11@@
` },
{ id: 's3', title: '5.3 Work, internal energy, and heat', pages: '198–206', html: R`
<p>The macroscopic first law, in terms of measurable work and heat:</p>
@@E:5.13@@
<p><b>Quasi-static process:</b> slow enough that the system stays in equilibrium at each stage, so $\bar p$ is defined throughout. For a piston of area $A$ moving $dx$ into the gas, $dV = -A\,dx$ and</p>
@@E:5.14@@
@@E:5.15@@
<div class="box"><p>$W$ is the area under the curve in the $p$–$V$ diagram (with sign). Different paths between the same two states give different $W$ and different $Q$, but the same $\Delta\bar E$.</p></div>
<p>Heat can be measured as the energy change of a system that does no work ($Q = \Delta\bar E$), as work done by stirring (Joule), or by comparison with a reference system:</p>
@@E:5.19@@
<p>Old unit: 1 calorie = 4.184 J (heat to raise 1 g of water by 1 °C).</p>
` },
{ id: 's4', title: '5.4 Heat capacity and specific heat', pages: '206–209', html: R`
@@E:5.23@@
@@E:5.24@@
<p><b>Monatomic ideal gas</b> (from (4.83)):</p>
@@E:5.25@@
@@E:5.26@@
@@E:5.27@@
` },
{ id: 's5', title: '5.5 Entropy', pages: '209–211', html: R`
@@E:5.28@@
<p>Heating quasi-statically from $T_a$ to $T_b$, each small step at a well-defined $T$:</p>
@@E:5.29@@
@@E:5.30@@
@@E:5.31@@
@@E:5.32@@
<div class="box"><p>Entropy is a state function: $\Delta S$ between two equilibrium states can be computed along <b>any</b> quasi-static path joining them, even if the real process was irreversible.</p></div>
` },
{ id: 's6', title: '5.6 Intensive and extensive parameters', pages: '211–214', html: R`
<p>Divide a homogeneous system in equilibrium into two halves. A parameter that is the same in each part ($T$, $\bar p$, density) is <b>intensive</b>. A parameter that is the sum of the parts' values ($V$, $\bar E$, $S$, $C$, mass) is <b>extensive</b>. The ratio of two extensive quantities (e.g. specific heat per mole) is intensive.</p>
` }
  ],
  problems: []
};
})();
