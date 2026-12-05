/* PHYS 221 · Chapter 7. Theory and problems: Reif, Statistical Physics, Ch. 7 (pp. 263–316). */
(function () {
const R = String.raw;
window.__p221_7 = {
  course: 'p221', id: '7',
  title: 'General Thermodynamic Interaction',
  source: 'Theory: Reif, Statistical Physics (Berkeley Physics Course, Vol. 5), Chapter 7 (pp. 263–316).',
  problemSource: 'Selected from the end-of-chapter problems of Reif Chapter 7: adiabatic processes of an ideal gas, specific heats, phase equilibrium, heat pumps and maximum work. Answers checked against the answer key at the back of the book.',
  problemBook: 'Reif 7',
  pfx: '7.',
  equations: {
    '7.8': { tex: R`\bar X\,dx = đW`, desc: R`$x$ = an external parameter (volume, field…); $\bar X$ = mean <b>generalized force</b> conjugate to $x$; $đW$ = work done <b>on</b> the system when $x$ changes quasi-statically by $dx$.`, sec: 's1' },
    '7.13': { tex: R`\left(\frac{\partial\ln\Omega}{\partial x}\right)_E = -\beta\bar X`, desc: R`How the number of states at fixed energy changes with an external parameter.`, sec: 's1' },
    '7.15': { tex: R`\left(\frac{\partial\ln\Omega}{\partial V}\right)_E = \beta\bar p`, desc: R`Special case $x = V$, $\bar X = -\bar p$. Equivalently $(\partial S/\partial V)_E = \bar p/T$ (Reif's (7.15a)).`, sec: 's1' },
    '7.17': { tex: R`\ln\Omega(E + đW,\ x + dx) = \ln\Omega(E,\ x)`, desc: R`Quasi-static change of $x$ in a thermally insulated system: the number of accessible states does not change.`, sec: 's1' },
    '7.21': { tex: R`\Omega^* = \Omega(E,V)\,\Omega'(E',V')`, desc: R`$A$ and $A'$ exchange both energy and volume; $E + E' = E^*$, $V + V' = V^*$ fixed (Reif's (7.19), (7.20)).`, sec: 's2' },
    '7.24': { tex: R`d\ln\Omega = \beta\,dE + \beta\bar p\,dV`, desc: R`Change of $\ln\Omega(E,V)$, using (4.9) and (7.15).`, sec: 's2' },
    '7.26': { tex: R`(\beta - \beta')\,dE + (\beta\bar p - \beta'\bar p')\,dV = 0`, desc: R`Condition for the maximum of $\Omega^*$, for arbitrary $dE$ and $dV$.`, sec: 's2' },
    '7.27': { tex: R`\beta = \beta'\quad(T = T'),\qquad \bar p = \bar p'`, desc: R`Equilibrium when both heat and volume can be exchanged.`, sec: 's2' },
    '7.30': { tex: R`d\ln\Omega = \beta\,dE - \beta\sum_\alpha\bar X_\alpha\,dx_\alpha`, desc: R`General system with several external parameters $x_\alpha$.`, sec: 's2' },
    '7.31': { tex: R`d\ln\Omega = \beta\,(dE - đW) = \beta\,đQ`, desc: R`Using $đW = \sum\bar X_\alpha dx_\alpha$ (7.8) and the first law.`, sec: 's2' },
    '7.32': { tex: R`dS = \frac{đQ}{T}`, desc: R`Valid for <b>any</b> infinitesimal quasi-static process (not only at fixed external parameters, as in (4.42)).`, sec: 's2' },
    '7.33': { tex: R`T\,dS = đQ = dE - đW`, desc: R`Fundamental thermodynamic relation.`, sec: 's2' },
    '7.34': { tex: R`T\,dS = dE + \bar p\,dV`, desc: R`When the only external parameter is the volume.`, sec: 's2' },
    '7.36': { tex: R`S_b - S_a = \int_a^b\frac{đQ}{T}`, desc: R`Same value for every quasi-static path from $a$ to $b$, because $S$ is a function of the state.`, sec: 's2' },
    '7.37': { tex: R`\bar pV = \nu RT`, desc: R`Ideal-gas equation of state (4.93).`, sec: 's3' },
    '7.38': { tex: R`\bar E = \bar E(T)`, desc: R`Ideal gas: energy independent of $V$ (4.86).`, sec: 's3' },
    '7.40': { tex: R`d\bar E = \nu c_V\,dT`, desc: R`$c_V$ = molar specific heat at constant volume (5.23); by (7.38) this holds for any process.`, sec: 's3' },
    '7.43': { tex: R`đQ = \nu c_V\,dT + \frac{\nu RT}{V}\,dV`, desc: R`Heat absorbed by an ideal gas in a quasi-static process.`, sec: 's3' },
    '7.44': { tex: R`dS = \nu c_V\frac{dT}{T} + \nu R\frac{dV}{V}`, desc: R`Entropy change of an ideal gas.`, sec: 's3' },
    '7.50': { tex: R`S(T,V) = \nu\left[c_V\ln T + R\ln V + \text{const}\right]`, desc: R`Entropy of an ideal gas with constant $c_V$.`, sec: 's3' },
    '7.55': { tex: R`T^{c_V/R}\,V = \text{constant}`, desc: R`Quasi-static adiabatic process of an ideal gas.`, sec: 's3' },
    '7.56': { tex: R`\bar pV^\gamma = \text{constant}`, desc: R`The same in terms of pressure and volume.`, sec: 's3' },
    '7.57': { tex: R`\gamma = 1 + \frac{R}{c_V}`, desc: R`For a monatomic gas, $c_V = \tfrac32R$, so $\gamma = \tfrac53$.`, sec: 's3' },
    '7.58': { tex: R`\bar pV = \text{constant}`, desc: R`Isothermal process, for comparison: the adiabat is steeper since $\gamma > 1$.`, sec: 's3' },
    '7.59': { tex: R`\text{isolated system:}\quad \bar E = \text{constant}`, desc: R`First law, part 1 (energy conservation).`, sec: 's4' },
    '7.60': { tex: R`\Delta\bar E = W + Q`, desc: R`First law, part 2 (heat defined through it).`, sec: 's4' },
    '7.62': { tex: R`\Delta S \ge 0`, desc: R`Second law: in any process of an isolated system the entropy does not decrease.`, sec: 's4' },
    '7.63': { tex: R`T\to0^+:\quad S\to S_0`, desc: R`Third law: $S_0$ is a constant independent of all parameters (often 0).`, sec: 's4' },
    '7.64': { tex: R`P\propto e^{S/k}`, desc: R`Statistical relation: probability of a macrostate of an isolated system.`, sec: 's4' },
    '7.65': { tex: R`S = k\ln\Omega`, desc: R`Statistical definition of entropy (4.14).`, sec: 's4' },
    '7.67': { tex: R`P(y) = P_0\,e^{\Delta S/k}`, desc: R`Isolated system: probability that a parameter $y$ has a value differing from its most probable $y_0$; $\Delta S = S(y) - S(y_0)\le0$.`, sec: 's5' },
    '7.76': { tex: R`G \equiv \bar E - T'S + \bar p'V`, desc: R`<b>Gibbs free energy</b> of a system $A$ kept at the temperature $T'$ and pressure $\bar p'$ of a reservoir.`, sec: 's5' },
    '7.77': { tex: R`\Delta S^* = -\frac{\Delta G}{T'}`, desc: R`Total entropy change of system + reservoir.`, sec: 's5' },
    '7.79': { tex: R`\Delta G \le 0`, desc: R`At constant $T$ and $p$ a system changes so that $G$ decreases; equilibrium is the minimum of $G$ (Reif's (7.78)).`, sec: 's5' },
    '7.80': { tex: R`P = P_0\,e^{-\Delta G/kT'}`, desc: R`Probability of a deviation from equilibrium at constant $T$ and $p$.`, sec: 's5' },
    '7.86': { tex: R`G = N_1g_1 + N_2g_2`, desc: R`Two phases; $g_i(T,p)$ = Gibbs free energy per molecule in phase $i$.`, sec: 's6' },
    '7.88': { tex: R`g_1(T,p) = g_2(T,p)`, desc: R`Condition for two phases to coexist in equilibrium; it defines the phase-boundary curve $p(T)$.`, sec: 's6' },
    '7.91': { tex: R`dg = -s\,dT + v\,dp`, desc: R`$s$, $v$ = entropy and volume per molecule.`, sec: 's6' },
    '7.93': { tex: R`\frac{dp}{dT} = \frac{s_2 - s_1}{v_2 - v_1} = \frac{\Delta s}{\Delta v}`, desc: R`<b>Clausius–Clapeyron equation</b>: slope of the phase-boundary curve.`, sec: 's6' },
    '7.95': { tex: R`\frac{dp}{dT} = \frac{L_{12}}{T\,\Delta V}`, desc: R`With the latent heat $L_{12} = T\Delta S$ per mole (or per given amount), $\Delta V$ the volume change for the same amount.`, sec: 's6' },
    '7.97': { tex: R`\frac1p\frac{dp}{dT} \approx \frac{L}{RT^2}`, desc: R`Vapor in equilibrium with liquid or solid: $\Delta V\approx V_{\text{vapor}} = RT/p$ per mole.`, sec: 's6' },
    '7.98': { tex: R`p \approx p_0\,e^{-L/RT}`, desc: R`Vapor pressure when $L$ is constant.`, sec: 's6' },
    '7.99': { tex: R`\Delta S^* = \Delta S + \Delta S' \ge 0`, desc: R`Second law applied to a system $A$ plus its surroundings $A'$.`, sec: 's7' },
    '7.105': { tex: R`w = q - q'`, desc: R`Engine in a cycle: work done = heat taken from the hot reservoir minus heat given to the cold one.`, sec: 's7' },
    '7.106': { tex: R`\frac{w}{q} \le \frac{T - T'}{T}`, desc: R`From $\Delta S^* = -q/T + q'/T' \ge 0$ (Reif's (7.104)).`, sec: 's7' },
    '7.107': { tex: R`\eta \equiv \frac{w}{q}`, desc: R`Efficiency of a heat engine.`, sec: 's7' },
    '7.108': { tex: R`\eta \le \eta_{\max} = \frac{T - T'}{T}`, desc: R`Maximum efficiency between reservoirs at $T$ and $T' \lt T$.`, sec: 's7' }
  },
  sections: [
{ id: 's1', title: '7.1 Dependence of the number of states on the external parameters', pages: '265–270', html: R`
<p class="ref">Reif Sec. 7.1, pp. 265–270. Extends Chapter 4 (which kept external parameters fixed) to systems whose external parameters change. Uses $\beta = \partial\ln\Omega/\partial E$ (@@e:4.9@@) and the meaning of work in Sec. 3.7 (@@e:3.51@@).</p>
<p><b>Symbols:</b></p>
<ul class="sym"><li>$x$: an <b>external parameter</b> (a macroscopic quantity we control, e.g. volume $V$ or magnetic field $B$).</li>
<li>$E_r(x)$: energy of quantum state $r$; it depends on $x$ (e.g. particle-in-a-box levels depend on $L$, @@e:3.15@@).</li>
<li>$X_r \equiv \partial E_r/\partial x$: <b>generalized force</b> in state $r$ (Reif's (7.2)); $\bar X$: its mean value.</li>
<li>$\Omega(E,x)$: number of states with energy between $E$ and $E + \delta E$ at parameter value $x$; $S = k\ln\Omega$.</li></ul>
<div class="deriv"><div class="dh">Derivation of (7.8) (Reif pp. 266–267)</div>
<p>When $x$ changes slowly by $dx$, the system stays in the same state $r$ and its energy changes by $\dfrac{\partial E_r}{\partial x}dx = X_r\,dx$. With no heat exchanged, this energy change is the work done on the system (definition @@e:3.51@@). Averaging over the states: $đW = \bar X\,dx$.</p></div>
@@E:7.8@@
<div class="deriv"><div class="dh">Derivation of (7.13) (Reif pp. 267–268)</div>
<p>1. As $x$ increases by $dx$, every level moves by $X_r\,dx$. Levels move across the energy $E$; the number crossing it (from below to above) is $\Omega(E)\,\dfrac{\bar X\,dx}{\delta E}$ (the number of states within $\bar X\,dx$ below $E$; Reif's (7.4)).</p>
<p>2. The change of the number of states in the range $E$ to $E + \delta E$ is (states entering at the bottom) minus (states leaving at the top): $\dfrac{\partial\Omega}{\partial x}dx = \Gamma(E) - \Gamma(E + \delta E) = -\dfrac{\partial\Gamma}{\partial E}\delta E$, with $\Gamma = \Omega\bar X\,dx/\delta E$ (Reif's (7.9)).</p>
<p>3. So $\dfrac{\partial\Omega}{\partial x} = -\dfrac{\partial(\Omega\bar X)}{\partial E} = -\dfrac{\partial\Omega}{\partial E}\bar X - \Omega\dfrac{\partial\bar X}{\partial E}$. Divide by $\Omega$: $\dfrac{\partial\ln\Omega}{\partial x} = -\dfrac{\partial\ln\Omega}{\partial E}\bar X - \dfrac{\partial\bar X}{\partial E}$ (Reif's (7.11)).</p>
<p>4. The first term is of order $f\bar X/(E - E_0)$, $f\sim10^{24}$ times larger than the second, $\sim\bar X/(E - E_0)$ (same argument as @@e:3.40@@). Drop the second and use $\partial\ln\Omega/\partial E = \beta$ (@@e:4.9@@).</p></div>
@@E:7.13@@
<p>For $x = V$: the work on the system is $đW = -\bar p\,dV$ (@@e:5.14@@), so comparing with @@e:7.8@@, $\bar X = -\bar p$:</p>
@@E:7.15@@
<p>Multiplying by $k$ and using $k\beta = 1/T$: $(\partial S/\partial V)_E = \bar p/T$. So the pressure can be found from the entropy as a function of volume.</p>
<div class="deriv"><div class="dh">Derivation of (7.17): quasi-static adiabatic process (Reif pp. 268–270)</div>
<p>Insulate the system and change $x$ slowly by $dx$. Its energy changes by the work, $dE = đW = \bar X\,dx$. Then $d\ln\Omega = \dfrac{\partial\ln\Omega}{\partial E}dE + \dfrac{\partial\ln\Omega}{\partial x}dx = \beta\bar X\,dx - \beta\bar X\,dx = 0$ by @@e:7.13@@ (Reif's (7.16)).</p></div>
@@E:7.17@@
<div class="box"><p>Statement (Reif's (7.18)): if the external parameters of a thermally isolated system are changed <b>quasi-statically</b>, its entropy does not change. Physically: each state keeps its place among the others as the levels move slowly, so the system just follows its states. A fast (non-quasi-static) change can increase $S$, as in the free expansion of Prob. 1.5.</p></div>
` },
{ id: 's2', title: '7.2 General relations valid in equilibrium', pages: '270–275', html: R`
<p class="ref">Reif Sec. 7.2, pp. 270–275. Generalizes the thermal equilibrium of Sec. 4.1 (@@e:4.4@@, @@e:4.8@@) to exchange of volume; generalizes (@@e:4.42@@) to any quasi-static process. Used in Sec. 7.3 and in Chapter 5's entropy measurements.</p>
<p><b>Symbols:</b> $A$, $A'$ = two systems that exchange energy <b>and</b> volume (e.g. separated by a movable, heat-conducting piston); $V$, $V'$ = their volumes; $\bar p$, $\bar p'$ = their mean pressures; $\Omega^*$ = number of states of the isolated combined system.</p>
<div class="deriv"><div class="dh">Derivation of (7.21)–(7.27) (Reif pp. 271–272)</div>
<p>1. The combined system is isolated: $E + E' = E^*$ and $V + V' = V^*$ are fixed (Reif's (7.19), (7.20)).</p>
<p>2. Any state of $A$ combines with any state of $A'$, as in (@@e:4.4@@): @@e:7.21@@. So $\ln\Omega^* = \ln\Omega + \ln\Omega'$ (Reif's (7.22)).</p>
<p>3. The most probable situation is the maximum of $\Omega^*$ (by @@e:3.20@@, as in Sec. 4.1): $d\ln\Omega + d\ln\Omega' = 0$ (Reif's (7.23)).</p>
<p>4. By (@@e:4.9@@) and @@e:7.15@@, $d\ln\Omega = \beta\,dE + \beta\bar p\,dV$; for $A'$, with $dE' = -dE$ and $dV' = -dV$: $d\ln\Omega' = -\beta'dE - \beta'\bar p'dV$ (Reif's (7.25)).</p>
<p>5. Adding gives @@e:7.26@@. $dE$ and $dV$ can be chosen independently, so both coefficients must vanish.</p></div>
@@E:7.21@@
@@E:7.24@@
@@E:7.26@@
@@E:7.27@@
<p>(Equal pressures is what mechanical equilibrium of a piston requires, as expected.)</p>
<div class="deriv"><div class="dh">Derivation of (7.30)–(7.32) (Reif pp. 273–274)</div>
<p>1. For several external parameters $x_1, x_2,\dots$: $d\ln\Omega = \dfrac{\partial\ln\Omega}{\partial E}dE + \sum_\alpha\dfrac{\partial\ln\Omega}{\partial x_\alpha}dx_\alpha$ (Reif's (7.28)).</p>
<p>2. Use $\partial\ln\Omega/\partial E = \beta$ and @@e:7.13@@ for each $x_\alpha$ (Reif's (7.29)): @@e:7.30@@.</p>
<p>3. In a quasi-static process the work done on the system is $đW = \sum_\alpha\bar X_\alpha dx_\alpha$ @@e:7.8@@. By the first law (@@e:3.54@@), $dE - đW = đQ$: @@e:7.31@@.</p>
<p>4. Multiply by $k$; $k\ln\Omega = S$ and $k\beta = 1/T$: @@e:7.32@@.</p></div>
@@E:7.30@@
@@E:7.31@@
@@E:7.32@@
<p>Rearranged with the first law:</p>
@@E:7.33@@
@@E:7.34@@
<div class="deriv"><div class="dh">Derivation of (7.36) (Reif pp. 274–275)</div>
<p>Add up @@e:7.32@@ along a quasi-static path from macrostate $a$ to $b$: $\int đQ/T = \int dS = S_b - S_a$ (Reif's (7.35)). $S = k\ln\Omega$ depends only on the macrostate, so the result is the same for every quasi-static path, although $\int đQ$ itself depends on the path.</p></div>
@@E:7.36@@
` },
{ id: 's3', title: '7.3 Applications to an ideal gas', pages: '275–280', html: R`
<p class="ref">Reif Sec. 7.3, pp. 275–280. Uses the ideal-gas results of Secs. 4.7–4.8 (@@e:4.86@@, @@e:4.93@@), the heat capacity (@@e:5.23@@) and @@e:7.32@@, @@e:7.34@@. Used in Probs. 7.2–7.4 and the Carnot cycle (Prob. 7.17).</p>
<p><b>Symbols:</b> $\nu$ = number of moles; $c_V$ = molar specific heat at constant volume; $\gamma$ = ratio defined in @@e:7.57@@.</p>
<p>From Chapter 4, for $\nu$ moles:</p>
@@E:7.37@@
@@E:7.38@@
<div class="deriv"><div class="dh">Derivation of (7.40) (Reif p. 276)</div>
<p>At constant volume no work is done, so $đQ = d\bar E = \nu c_V\,dT$ by the definition (@@e:5.23@@). Since $\bar E$ depends only on $T$ @@e:7.38@@, the same $d\bar E$ goes with the same $dT$ in <b>any</b> process. If $c_V$ is constant, $\bar E = \nu c_VT + $ const (Reif's (7.41)).</p></div>
@@E:7.40@@
<div class="deriv"><div class="dh">Derivation of (7.43), (7.44) (Reif p. 276)</div>
<p>1. First law with $đW = -\bar p\,dV$: $đQ = d\bar E + \bar p\,dV$ (Reif's (7.42)).</p>
<p>2. Insert @@e:7.40@@ and $\bar p = \nu RT/V$ from @@e:7.37@@: @@e:7.43@@.</p>
<p>3. Divide by $T$ and use @@e:7.32@@: @@e:7.44@@.</p></div>
@@E:7.43@@
@@E:7.44@@
<div class="deriv"><div class="dh">Derivation of (7.50) (Reif pp. 277–278)</div>
<p>@@e:7.36@@ says any quasi-static path will do. Go from $(T_0,V_0)$ to $(T,V_0)$ at constant volume, then to $(T,V)$ at constant temperature. Integrating @@e:7.44@@: $S(T,V) - S(T_0,V_0) = \nu\left[\displaystyle\int_{T_0}^Tc_V\frac{dT'}{T'} + R\ln\frac{V}{V_0}\right]$ (Reif's (7.47)). For constant $c_V$ the integral is $c_V\ln(T/T_0)$ (Reif's (7.49)); collecting the constants gives @@e:7.50@@.</p></div>
@@E:7.50@@
<div class="deriv"><div class="dh">Derivation of (7.55)–(7.57): quasi-static adiabatic process (Reif p. 279)</div>
<p>1. Insulated, quasi-static: $đQ = 0$, so by @@e:7.43@@ $\nu c_V\,dT + \nu RT\,dV/V = 0$. (Equivalently $dS = 0$, as stated after @@e:7.17@@.)</p>
<p>2. Divide by $\nu RT$: $\dfrac{c_V}{R}\dfrac{dT}{T} + \dfrac{dV}{V} = 0$ (Reif's (7.53)). Integrate: $\dfrac{c_V}{R}\ln T + \ln V = $ const (Reif's (7.54)), i.e. @@e:7.55@@.</p>
<p>3. Eliminate $T = \bar pV/\nu R$ @@e:7.37@@: $(\bar pV)^{c_V/R}V = $ const. Raise to the power $R/c_V$: $\bar pV^{1 + R/c_V} = $ const.</p></div>
@@E:7.55@@
@@E:7.56@@
@@E:7.57@@
<p>For comparison, an isothermal process ($T$ constant) gives, from @@e:7.37@@:</p>
@@E:7.58@@
<div class="box"><p>Since $\gamma > 1$, the adiabat is steeper in the $p$–$V$ diagram: compressing an insulated gas raises its temperature (Prob. 7.2). Also $c_p = c_V + R$ and $\gamma = c_p/c_V$ (Prob. 7.4).</p></div>
` },
{ id: 's4', title: '7.4 Basic statements of statistical thermodynamics', pages: '280–285', html: R`
<p class="ref">Reif Sec. 7.4, pp. 280–285. A summary of results derived earlier: Secs. 3.3, 3.7, 4.2, 4.3, 5.2 and 7.2.</p>
<p>The laws of thermodynamics, each with where it was derived:</p>
<ul><li><b>Zeroth law:</b> two systems each in equilibrium with a third are in equilibrium with each other (from @@e:4.8@@, Sec. 4.3).</li></ul>
@@E:7.59@@
@@E:7.60@@
<p>(Sec. 3.7, @@e:3.53@@.) <b>Second law:</b> there is a state function $S$ with $dS = đQ/T$ in a quasi-static process @@e:7.32@@, and for an isolated system (from @@e:4.20@@ and Sec. 3.6):</p>
@@E:7.62@@
<p><b>Third law</b> (Sec. 5.2, @@e:5.11@@):</p>
@@E:7.63@@
<p><b>Statistical relations</b>, which connect these macroscopic laws to the microscopic states: the probability of a macrostate is proportional to its number of states (@@e:3.20@@), and</p>
@@E:7.65@@
@@E:7.64@@
<div class="box"><p>Thermodynamics (the four laws) can be used alone, with measured quantities, without knowing the microscopic picture. Statistical mechanics adds the means to <b>calculate</b> $S$, $\bar E$, $\bar p$ from the microscopic states.</p></div>
` },
{ id: 's5', title: '7.5 Equilibrium conditions', pages: '285–291', html: R`
<p class="ref">Reif Sec. 7.5, pp. 285–291. Uses @@e:7.64@@, @@e:7.32@@ and @@e:7.62@@. The Gibbs free energy is used for phases in Sec. 7.6.</p>
<p><b>Symbols:</b> $y$ = some macroscopic parameter of a system (e.g. the amount in one phase); $y_0$ = its most probable (equilibrium) value; $P(y)$ = its probability.</p>
<div class="deriv"><div class="dh">Derivation of (7.67) (Reif pp. 285–286)</div>
<p>For an isolated system, by @@e:7.64@@, $P(y)\propto e^{S(y)/k}$. Divide by the same expression at $y_0$: $P(y) = P(y_0)e^{[S(y) - S(y_0)]/k}$. Equilibrium is the maximum of $S$; any change toward it has $\Delta S\ge0$ (Reif's (7.69)).</p></div>
@@E:7.67@@
<p><b>System in contact with a reservoir at constant $T'$ and $\bar p'$.</b> Symbols: $A'$ = reservoir (temperature $T'$, pressure $\bar p'$); $S^* = S + S'$ = total entropy.</p>
<div class="deriv"><div class="dh">Derivation of (7.76), (7.77) (Reif pp. 288–289)</div>
<p>1. $A + A'$ is isolated, so @@e:7.67@@ applies to the total entropy: $P\propto e^{\Delta S^*/k}$, with $\Delta S^* = \Delta S + \Delta S'$ (Reif's (7.70)–(7.72)).</p>
<p>2. The reservoir is large, so its changes are quasi-static at fixed $T'$: $\Delta S' = Q'/T'$ by @@e:7.32@@ (Reif's (7.73)).</p>
<p>3. The heat it absorbs is $Q' = \Delta E' - W'$ (Reif's (7.74)). Energy and volume are conserved: $\Delta E' = -\Delta\bar E$, and the work done on $A'$ is $W' = -\bar p'\Delta V' = \bar p'\Delta V$. So $Q' = -\Delta\bar E - \bar p'\Delta V$.</p>
<p>4. Then $\Delta S^* = \Delta S - \dfrac{\Delta\bar E + \bar p'\Delta V}{T'} = -\dfrac{\Delta(\bar E - T'S + \bar p'V)}{T'}$ (Reif's (7.75)), since $T'$ and $\bar p'$ are constants. Name the bracket $G$.</p></div>
@@E:7.76@@
@@E:7.77@@
<p>Since $\Delta S^*\ge0$ @@e:7.62@@, $\Delta G\le0$: maximum total entropy means minimum $G$ (Reif's (7.78)). Putting @@e:7.77@@ into $P\propto e^{\Delta S^*/k}$:</p>
@@E:7.79@@
@@E:7.80@@
<div class="box"><p>Advantage: $G$ involves only properties of the system itself (the reservoir enters only through $T'$ and $\bar p'$). In equilibrium $T = T'$ and $\bar p = \bar p'$ @@e:7.27@@, so $G = \bar E - TS + \bar pV$.</p></div>
` },
{ id: 's6', title: '7.6 Equilibrium between phases', pages: '291–298', html: R`
<p class="ref">Reif Sec. 7.6, pp. 291–298. Uses the minimum of $G$ (Sec. 7.5, @@e:7.79@@), @@e:7.34@@ and @@e:7.32@@. Used in Probs. 7.8–7.9.</p>
<p><b>Symbols:</b> a substance in two <b>phases</b> (e.g. liquid 1 and vapor 2) at temperature $T$ and pressure $p$; $N_1$, $N_2$ = numbers of molecules in each ($N_1 + N_2 = N$ fixed, Reif's (7.82)); $g_i(T,p)$, $s_i$, $v_i$ = Gibbs free energy, entropy and volume per molecule in phase $i$; $L_{12}$ = <b>latent heat</b> (heat absorbed in the change 1 → 2).</p>
<div class="deriv"><div class="dh">Derivation of (7.86)–(7.88) (Reif pp. 292–294)</div>
<p>1. $G$ is extensive (Sec. 5.6), so $G = G_1 + G_2$ (Reif's (7.84)); each $G_i$ is proportional to the amount present: $G_i = N_ig_i$ (Reif's (7.85)). That is @@e:7.86@@.</p>
<p>2. At fixed $T$, $p$, moving $dN$ molecules from 1 to 2 changes $G$ by $(g_2 - g_1)dN$. In equilibrium $G$ is minimum @@e:7.79@@. If $g_1 > g_2$, all molecules go to phase 2 (and vice versa). The phases can <b>coexist</b> only if $g_1 = g_2$ (Reif's (7.87)).</p></div>
@@E:7.86@@
@@E:7.88@@
<div class="deriv"><div class="dh">Derivation of (7.91) and (7.93) (Reif p. 294)</div>
<p>1. Move along the coexistence curve to $(T + dT,\ p + dp)$: @@e:7.88@@ holds there too (Reif's (7.89)). Subtracting: $dg_1 = dg_2$ (Reif's (7.90)).</p>
<p>2. For one molecule, $g = \epsilon - Ts + pv$, so $dg = d\epsilon - T\,ds - s\,dT + p\,dv + v\,dp$. By @@e:7.34@@, $T\,ds = d\epsilon + p\,dv$, which cancels three terms: @@e:7.91@@.</p>
<p>3. So $-s_1dT + v_1dp = -s_2dT + v_2dp$, i.e. $(v_2 - v_1)\,dp = (s_2 - s_1)\,dT$ (Reif's (7.92)).</p></div>
@@E:7.91@@
@@E:7.93@@
<div class="deriv"><div class="dh">Derivation of (7.95) (Reif p. 295)</div>
<p>The phase change happens at constant $T$, so by @@e:7.32@@ the entropy change is the latent heat over $T$: $\Delta S = L_{12}/T$ (Reif's (7.94)). Multiply numerator and denominator of @@e:7.93@@ by the amount transformed.</p></div>
@@E:7.95@@
<div class="deriv"><div class="dh">Derivation of (7.97), (7.98): vapor pressure (Reif pp. 296–297; approximations)</div>
<p>1. Per mole, the vapor volume is much larger than that of the liquid or solid: $\Delta V\approx V_{\text{vapor}}$.</p>
<p>2. Treat the vapor as an ideal gas: $V_{\text{vapor}} = RT/p$ @@e:7.37@@ (Reif's (7.96)). Then @@e:7.95@@ gives @@e:7.97@@.</p>
<p>3. If $L$ is constant (approximately true; observation), integrate: $\ln p = -\dfrac{L}{RT} + $ const, i.e. @@e:7.98@@.</p></div>
@@E:7.97@@
@@E:7.98@@
<div class="box ex"><p>Melting: for water the solid is less dense ($\Delta V\lt0$ on melting) while $L > 0$, so $dp/dT\lt0$: pressure lowers the melting point (ice skating). For most substances $\Delta V > 0$ and $dp/dT > 0$.</p></div>
` },
{ id: 's7', title: '7.7 The transformation of randomness into order', pages: '298–306', html: R`
<p class="ref">Reif Sec. 7.7, pp. 298–306. Applies the second law (@@e:7.62@@) and $\Delta S = Q/T$ for reservoirs (@@e:7.32@@). Used in Probs. 7.15–7.17.</p>
<p>Can the random (internal) energy of a system be turned into ordered energy (work)? Total entropy decides.</p>
<p><b>Symbols:</b> $A$ = hot reservoir at temperature $T$; $A'$ = cold reservoir at $T'\lt T$; in one cycle of an engine: $q$ = heat taken from $A$, $q'$ = heat given to $A'$, $w$ = work done by the engine; $\eta$ = efficiency.</p>
<p>For the engine, its reservoirs and the work receiver, together isolated, @@e:7.62@@ gives:</p>
@@E:7.99@@
<div class="deriv"><div class="dh">A "perfect" engine is impossible (Reif pp. 300–301)</div>
<p>An engine working in a cycle returns to its initial state, so its own entropy does not change. If it took heat $q$ from $A$ and turned all of it into work, only $A$ would change: $\Delta S = -q/T\lt0$ (Reif's (7.101)), violating @@e:7.99@@. This is the Kelvin form of the second law.</p></div>
<div class="deriv"><div class="dh">Derivation of (7.105), (7.106) (Reif pp. 302–303)</div>
<p>1. Add the cold reservoir. It absorbs $q'$, so $\Delta S' = q'/T'$ (Reif's (7.102)). @@e:7.99@@ becomes $-\dfrac qT + \dfrac{q'}{T'}\ge0$ (Reif's (7.104)).</p>
<p>2. Energy conservation over a cycle: @@e:7.105@@.</p>
<p>3. Put $q' = q - w$ into step 1: $\dfrac{q - w}{T'}\ge\dfrac qT$, so $w\le q\left(1 - \dfrac{T'}{T}\right)$.</p></div>
@@E:7.105@@
@@E:7.106@@
@@E:7.107@@
@@E:7.108@@
<div class="box"><p>The equal sign holds for a quasi-static engine (no entropy produced), so all quasi-static engines between the same two reservoirs have the same efficiency $(T - T')/T$ (Reif p. 304, (7.109)); the Carnot cycle of Prob. 7.17 is an example. Running an engine backward gives a refrigerator (Reif Prob. 7.14) or a heat pump (Prob. 7.15). In biology, a reaction with $\Delta G > 0$ can be driven by coupling it to one with a larger negative $\Delta G$ (Reif pp. 304–305).</p></div>
` }
  ],
  problems: []
};
})();
