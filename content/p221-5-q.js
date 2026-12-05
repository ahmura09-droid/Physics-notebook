/* PHYS 221 · Chapter 5 problems: 6 selected from Reif Chapter 5, warm-up → hard. Answers checked with the book's answer key (p.383). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p221_5;
const P = ch.problems;

P.push({ n: 3, level: 'Example', topic: 'Isothermal compression of an ideal gas', sec: 'Section 5.3 Work, internal energy, and heat',
q: R`Consider $\nu$ moles of an ideal gas contained in a cylinder closed by a piston. Find the work that must be done on the gas to compress it very slowly from some initial volume $V_1$ to some final volume $V_2$ while it is maintained at a constant temperature $T$ (by being kept in contact with a heat reservoir at this temperature).`,
sol: meth(R`Method: quasi-static, so $\bar p$ is given by the equation of state at every stage; integrate $đW = -\bar p\,dV$ at fixed $T$.`) +
st('@@k:4.93@@', R`$\bar p = \dfrac{\nu RT}{V}$.`) +
st('@@k:5.15@@', R`$W = -\displaystyle\int_{V_1}^{V_2}\frac{\nu RT}{V}\,dV = -\nu RT\ln\frac{V_2}{V_1} = \nu RT\ln\frac{V_1}{V_2}$.`) +
st('@@k:5.13@@', R`For a compression $V_2\lt V_1$, so $W > 0$: work is done on the gas. Since $\bar E = \bar E(T)$ @@k:4.86@@ is unchanged, the gas gives the same amount of heat to the reservoir, $Q = -W$.`) +
ans(R`$W = \nu RT\ln(V_1/V_2)$ (positive for compression)`) });

P.push({ n: 18, level: 'Example', topic: 'Free expansion of a gas (Joule)', sec: 'Section 5.3 Work, internal energy, and heat',
q: R`In Joule's experiment, a system $A$ is a closed rigid container subdivided by a partition, with a gas in one side only; $A$ is immersed in water with a thermometer. The valve is opened and the gas comes to equilibrium throughout the entire container. The thermometer indicates that the temperature of the water remains unchanged. (a) What is the work done on $A$? (The container walls are rigid and do not move.) (b) What is the heat absorbed by $A$? (c) What is the change in the internal energy of $A$? (d) Since the temperature of the gas is unchanged, what conclusion can one draw about the dependence of the internal energy of the gas on its volume at a fixed temperature?`,
sol: meth(R`Method: apply the first law to $A$ as a whole (container + gas).`) +
st('@@k:5.14@@', R`(a) The outer walls do not move: no external parameter of $A$ changes, so $W = 0$.`) +
st('@@k:5.19@@', R`(b) The water's temperature does not change, so it gives or takes no heat: $Q = 0$.`) +
st('@@k:5.13@@', R`(c) $\Delta\bar E = W + Q = 0$.`) +
st('@@k:4.86@@', R`(d) The volume changed at constant $T$ with no change of $\bar E$: the internal energy of the (ideal) gas is independent of its volume, $\bar E = \bar E(T)$.`) +
ans(R`(a) 0 &nbsp; (b) 0 &nbsp; (c) 0 &nbsp; (d) $\bar E$ is independent of $V$ at fixed $T$`) });

P.push({ n: 16, level: 'Medium', topic: 'Entropy of melting', sec: 'Section 5.5 Entropy',
q: R`Ice and water coexist in equilibrium at a temperature of 0 °C (273 K). It requires 6000 joules of heat to melt 1 mole of ice at this temperature. (a) Calculate the difference in entropy between 1 mole of water and 1 mole of ice at this temperature. (b) Find the ratio of the number of states accessible to water to that accessible to ice at this temperature.`,
sol: meth(R`Method: melting happens at constant $T$, so $\Delta S = Q/T$. Then invert $S = k\ln\Omega$.`) +
st('@@k:5.28@@', R`(a) $\Delta S = \dfrac{Q}{T} = \dfrac{6000}{273} = 22.0$ J/K.`) +
st('@@k:4.14@@', R`(b) $\dfrac{\Omega_w}{\Omega_i} = e^{\Delta S/k}$, with $k = 1.38\times10^{-23}$ J/K: $\dfrac{\Delta S}{k} = 1.6\times10^{24}$.`) +
st('@@k:4.14@@', R`In powers of 10: $e^{1.6\times10^{24}} = 10^{1.6\times10^{24}/2.30} = 10^{6.9\times10^{23}}$. Water has vastly more states (its molecules are disordered).`) +
ans(R`(a) $\Delta S\approx22$ J/K &nbsp; (b) $\Omega_w/\Omega_i = e^{1.6\times10^{24}}\approx10^{6.9\times10^{23}}$`) });

P.push({ n: 12, level: 'Medium', topic: 'Heat capacity of a spin system', sec: 'Section 5.4 Heat capacity and specific heat',
q: R`A system of $N$ atoms, each having spin $\tfrac12$ and magnetic moment $\mu_0$, is located in an external magnetic field $B$ and is in equilibrium at the absolute temperature $T$. Focus attention on the spins only. (a) Without doing any computations, find the limiting values of the mean energy $\bar E(T)$ as $T\to0$ and as $T\to\infty$. (b) Without doing any computations, find the limiting values of the heat capacity $C(T)$, at constant magnetic field, as $T\to0$ and as $T\to\infty$. (c) Calculate $\bar E(T)$. Sketch $\bar E$ versus $T$. (d) Calculate $C(T)$. Sketch $C$ versus $T$.`,
sol: meth(R`Method: each spin is independent with mean energy $-\mu_0B\tanh(\mu_0B/kT)$ (Prob. 4.21); then $C = d\bar E/dT$.`) +
st('@@k:4.59@@', R`(a) $T\to0$: all moments parallel, $\bar E\to-N\mu_0B$. $T\to\infty$: up and down equally likely, $\bar E\to0$.`) +
st('@@k:5.23@@', R`(b) At both ends $\bar E$ stops changing with $T$, so $C\to0$ as $T\to0$ and as $T\to\infty$.`) +
st('@@k:4.59@@ @@k:2.44@@', R`(c) $\bar E = -N\bar\mu B = -N\mu_0B\tanh\dfrac{\mu_0B}{kT}$. Sketch: starts flat at $-N\mu_0B$, rises around $kT\sim\mu_0B$, approaches 0 from below.`) +
st('@@k:5.23@@', R`(d) With $x = \mu_0B/kT$, $\dfrac{d}{dT}\tanh x = \operatorname{sech}^2x\cdot\left(-\dfrac{x}{T}\right)$: $C = Nk\left(\dfrac{\mu_0B}{kT}\right)^2\operatorname{sech}^2\dfrac{\mu_0B}{kT}$.`) +
st('@@k:5.32@@', R`Sketch: zero at $T = 0$, a single maximum near $kT\approx0.8\mu_0B$ (Schottky peak), then falls off like $1/T^2$.`) +
ans(R`(a) $-N\mu_0B$, 0 &nbsp; (b) 0, 0 &nbsp; (c) $\bar E = -N\mu_0B\tanh(\mu_0B/kT)$ &nbsp; (d) $C = Nk(\mu_0B/kT)^2[\cosh(\mu_0B/kT)]^{-2}$`) });

P.push({ n: 13, level: 'Hard', topic: 'Thermal effects of nonspherical nuclei', sec: 'Section 5.4 Heat capacity and specific heat',
q: R`The nuclei of atoms in a certain crystalline solid have spin 1. Each nucleus can be in any one of three quantum states labeled by $m = 1, 0, -1$. Because the nucleus is ellipsoidal, a nucleus has the same energy $E = \epsilon$ in the states $m = 1$ and $m = -1$, compared with an energy $E = 0$ in the state $m = 0$. (a) Find an expression, as a function of $T$, of the nuclear contribution to the mean internal energy per mole of the solid. (b) Make a qualitative graph of the temperature dependence of the nuclear contribution to the molar specific heat. Calculate its temperature dependence explicitly. What is its temperature dependence for large $T$?`,
sol: meth(R`Method: canonical distribution over three states (one at 0, two at $\epsilon$), times $N_a$ independent nuclei; then $c = d\bar E/dT$.`) +
st('@@k:4.51@@', R`One nucleus: $Z = 1 + 2e^{-\beta\epsilon}$, $\bar\epsilon = \dfrac{2\epsilon e^{-\beta\epsilon}}{1 + 2e^{-\beta\epsilon}} = \dfrac{2\epsilon}{e^{\epsilon/kT} + 2}$.`) +
st('@@k:2.44@@', R`(a) Per mole: $\bar E = \dfrac{2N_a\epsilon}{e^{\epsilon/kT} + 2}$. Limits: 0 as $T\to0$; $\tfrac23N_a\epsilon$ as $T\to\infty$ (all three states equally likely).`) +
st('@@k:5.23@@', R`(b) $c = \dfrac{d\bar E}{dT} = 2N_a\epsilon\,\dfrac{e^{\epsilon/kT}\,(\epsilon/kT^2)}{(e^{\epsilon/kT} + 2)^2} = \dfrac{2N_a\epsilon^2}{kT^2}\,\dfrac{e^{\epsilon/kT}}{(e^{\epsilon/kT} + 2)^2}$.`) +
st('@@k:5.23@@', R`Large $T$ ($\epsilon\ll kT$): $e^{\epsilon/kT}\to1$, so $c\approx\dfrac{2N_a\epsilon^2}{9kT^2}\propto T^{-2}$. Graph: zero at $T = 0$, a peak near $kT\sim\epsilon$, then a $1/T^2$ tail (a Schottky anomaly).`) +
ans(R`(a) $\bar E = 2N_a\epsilon/(e^{\epsilon/kT} + 2)$ &nbsp; (b) $c = (2N_a\epsilon^2/kT^2)e^{\epsilon/kT}(e^{\epsilon/kT} + 2)^{-2}\to2N_a\epsilon^2/9kT^2$`) });

P.push({ n: 14, level: 'Hard', topic: 'Entropy change in thermal contact', sec: 'Section 5.5 Entropy',
q: R`Consider a system $A$ (e.g., a copper block) and a system $B$ (e.g., a container filled with water) which initially are in equilibrium at the temperatures $T_A$ and $T_B$. Their volumes stay essentially unchanged and their heat capacities $C_A$ and $C_B$ are essentially temperature-independent. The systems are placed in thermal contact and reach a final equilibrium at temperature $T$. (a) Use conservation of energy to find $T$ in terms of $T_A$, $T_B$, $C_A$, $C_B$. (b) Use Eq. (31) to calculate $\Delta S_A$, $\Delta S_B$, and the total $\Delta S = \Delta S_A + \Delta S_B$. (c) Show that $\Delta S$ can never be negative, and that it is zero only if $T_A = T_B$. (Use the inequality $\ln x \ge 1 - x^{-1}$.)`,
sol: meth(R`Method: heat lost by one equals heat gained by the other; each entropy change is computed along a quasi-static heating path.`) +
st('@@k:4.21@@', R`(a) $C_A(T - T_A) + C_B(T - T_B) = 0\Rightarrow T = \dfrac{C_AT_A + C_BT_B}{C_A + C_B}$.`) +
st('@@k:5.31@@', R`(b) $\Delta S_A = C_A\ln\dfrac{T}{T_A}$, $\Delta S_B = C_B\ln\dfrac{T}{T_B}$, $\Delta S = C_A\ln\dfrac{T}{T_A} + C_B\ln\dfrac T{T_B}$.`) +
st('@@k:4.20@@', R`(c) With $x = T/T_A$: $\ln\dfrac{T}{T_A}\ge1 - \dfrac{T_A}{T}$, and similarly for $B$. So $\Delta S\ge C_A\left(1 - \dfrac{T_A}T\right) + C_B\left(1 - \dfrac{T_B}T\right) = \dfrac{(C_A + C_B)T - C_AT_A - C_BT_B}{T} = 0$ by (a).`) +
st('@@k:4.20@@', R`Equality in $\ln x\ge1 - 1/x$ holds only for $x = 1$, i.e. $T = T_A = T_B$. So $\Delta S > 0$ whenever heat actually flows: the process is irreversible.`) +
ans(R`(a) $T = (C_AT_A + C_BT_B)/(C_A + C_B)$ &nbsp; (b) $\Delta S = C_A\ln(T/T_A) + C_B\ln(T/T_B)$ &nbsp; (c) $\Delta S\ge0$`) });

window.SITE.add(ch);
})();
