/* PHYS 201 · Chapter 25. Theory: Young & Freedman 15e, Ch. 25 (pp. 812–835). Problems: Serway & Jewett 9e, Ch. 27.
   Solution sources: "Phys 201 genel not" pp. 49–55 (Notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_25 = {
  course: 'p201', id: '25',
  title: 'Current, Resistance, and Electromotive Force',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 25 (pp. 812–835). Problems: Serway & Jewett 9e, Chapter 27 "Current and Resistance".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 27, from a warm-up example to a hard problem, one per problem type',
  problemBook: 'Serway 27',
  pfx: '27.',
  equations: {
    '25.1': { tex: R`I = \frac{dQ}{dt}`, desc: R`Definition of current: net charge passing through a cross section per unit time. Unit: ampere, 1 A = 1 C/s. Current is a scalar.`, sec: 's1' },
    '25.2': { tex: R`I = \frac{dQ}{dt} = n|q|v_dA`, desc: R`Current in terms of the microscopic quantities: concentration $n$ of moving charges, charge $q$ of each, drift speed $v_d$, and cross-sectional area $A$.`, sec: 's1' },
    '25.3': { tex: R`J = \frac{I}{A} = n|q|v_d`, desc: R`Current density: current per unit cross-sectional area. Unit: A/m².`, sec: 's1' },
    '25.4': { tex: R`\vec J = nq\,\vec v_d`, desc: R`Vector current density. It points in the direction of $\vec E$ for both positive and negative carriers.`, sec: 's1' },
    '25.5': { tex: R`\rho = \frac{E}{J}`, desc: R`Resistivity: ratio of the electric field to the current density. Unit: Ω·m. Its reciprocal is the conductivity $\sigma$.`, sec: 's2' },
    '25.6': { tex: R`\rho(T) = \rho_0\left[1 + \alpha(T - T_0)\right]`, desc: R`Approximate temperature dependence of resistivity; $\alpha$ is the temperature coefficient of resistivity.`, sec: 's2' },
    '25.7': { tex: R`\vec E = \rho\vec J`, desc: R`Ohm's law in microscopic (vector) form.`, sec: 's3' },
    '25.8': { tex: R`\frac{V}{L} = \frac{\rho I}{A}\qquad\text{or}\qquad V = \frac{\rho L}{A}\,I`, desc: R`For a uniform wire: $E = V/L$ and $J = I/A$ substituted into $E = \rho J$.`, sec: 's3' },
    '25.9': { tex: R`R = \frac{V}{I}`, desc: R`Definition of resistance. Unit: ohm, 1 Ω = 1 V/A.`, sec: 's3' },
    '25.10': { tex: R`R = \frac{\rho L}{A}`, desc: R`Resistance of a uniform conductor of length $L$ and cross-sectional area $A$.`, sec: 's3' },
    '25.11': { tex: R`V = IR`, desc: R`Voltage across a resistor. Often called Ohm's law; "ohmic" materials have $R$ independent of $V$.`, sec: 's3' },
    '25.12': { tex: R`R(T) = R_0\left[1 + \alpha(T - T_0)\right]`, desc: R`Temperature dependence of resistance (same form as for resistivity).`, sec: 's3' },
    '25.13': { tex: R`V_{ab} = \mathcal{E}`, desc: R`Ideal source of emf with no current: the terminal voltage equals the emf.`, sec: 's4' },
    '25.14': { tex: R`\mathcal{E} = V_{ab} = IR`, desc: R`Ideal source connected to a resistor $R$: the potential rise in the source equals the drop in the resistor.`, sec: 's4' },
    '25.15': { tex: R`V_{ab} = \mathcal{E} - Ir`, desc: R`Terminal voltage of a real source with internal resistance $r$ while it delivers current $I$.`, sec: 's4' },
    '25.16': { tex: R`I = \frac{\mathcal{E}}{R + r}`, desc: R`Current in a single loop: source with emf $\mathcal{E}$ and internal resistance $r$, external resistor $R$.`, sec: 's4' },
    '25.17': { tex: R`P = V_{ab}I`, desc: R`Power delivered to (or extracted from) any circuit element with voltage $V_{ab}$ and current $I$.`, sec: 's5' },
    '25.18': { tex: R`P = V_{ab}I = I^2R = \frac{V_{ab}^2}{R}`, desc: R`Power dissipated in a resistor (Joule heating).`, sec: 's5' },
    '25.19': { tex: R`P = V_{ab}I = \mathcal{E}I - I^2r`, desc: R`Net power output of a source: conversion rate $\mathcal{E}I$ minus the loss $I^2r$ in its internal resistance.`, sec: 's5' },
    '25.20': { tex: R`P = V_{ab}I = \mathcal{E}I + I^2r`, desc: R`Power input to a source being charged (current forced backward through it).`, sec: 's5' },
    '25.21': { tex: R`\rho = \frac{E}{J}`, desc: R`Resistivity, restated for the microscopic model.`, sec: 's6' },
    '25.22': { tex: R`\vec J = nq\,\vec v_d`, desc: R`Current density, restated for the microscopic model.`, sec: 's6' },
    '25.23': { tex: R`\vec v_{\text{av}} = \vec a\,\tau = \frac{q\tau}{m}\vec E`, desc: R`Average (drift) velocity of an electron accelerated by $\vec E$ for the mean free time $\tau$ between collisions.`, sec: 's6' },
    '25.24': { tex: R`\rho = \frac{m}{ne^2\tau}`, desc: R`Resistivity of a metal from the free-electron model.`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '25.1 Current', pages: '813–816', html: R`
<p>In electrostatics $\vec E = 0$ inside a conductor. If a source (a battery) keeps a field inside a wire, charges move and there is a <b>current</b>. The free electrons move randomly at very high speed ($\sim10^6$ m/s), but the field adds only a slow net <b>drift velocity</b> $\vec v_d$ opposite to $\vec E$.</p>
<div class="box tip"><p><b>Conventional current</b> is the direction positive charge would flow, i.e. along $\vec E$. In a metal the electrons move the other way, but the current direction is the same.</p></div>
@@E:25.1@@
<p>In time $dt$ every carrier within a distance $v_d\,dt$ of a cross section passes through it, a volume $Av_d\,dt$ containing $nAv_d\,dt$ carriers:</p>
@@E:25.2@@
@@E:25.3@@
@@E:25.4@@
<p>Current $I$ is a scalar (a property of the whole wire), while $\vec J$ is a vector defined at every point. In general $I = \int\vec J\cdot d\vec A$ (Notes p.50).</p>
<div class="box ex"><p><b>Example 25.1 (Book p.816):</b> an 18-gauge copper wire (diameter 1.02 mm) carrying 1.67 A, with $n = 8.5\times10^{28}$ m⁻³: $J = 2.04\times10^6$ A/m² and $v_d = 1.5\times10^{-4}$ m/s. The drift is very slow; the "signal" moves almost at the speed of light because the field is set up everywhere at once.</p></div>
` },
{ id: 's2', title: '25.2 Resistivity', pages: '816–819', html: R`
<p>The current density in a conductor depends on the field and on the material. For many materials (especially metals) at a given temperature, $J$ is nearly proportional to $E$. The ratio is the <b>resistivity</b>:</p>
@@E:25.5@@
<p>Good conductors have small $\rho$ (copper: $1.72\times10^{-8}$ Ω·m), insulators have huge $\rho$ (glass: $10^{10}$–$10^{14}$ Ω·m). The <b>conductivity</b> is $\sigma = 1/\rho$. A material for which $\rho$ does not depend on $E$ obeys <b>Ohm's law</b>.</p>
<h3>Temperature dependence</h3>
@@E:25.6@@
<p>For metals $\alpha>0$: hotter ions vibrate more and scatter electrons more. For semiconductors such as graphite $\alpha\lt 0$: more charge carriers are freed at higher temperature. Some materials become <b>superconductors</b> ($\rho = 0$) below a critical temperature.</p>
` },
{ id: 's3', title: '25.3 Resistance', pages: '819–822', html: R`
@@E:25.7@@
<p>For a uniform wire of length $L$ and area $A$ with potential difference $V$ between its ends, $E = V/L$ and $J = I/A$:</p>
@@E:25.8@@
@@E:25.9@@
@@E:25.10@@
@@E:25.11@@
<div class="box"><p>$\rho$ is a property of the <b>material</b>; $R$ is a property of a particular <b>object</b>. Longer wire → more resistance; thicker wire → less. Current flows from higher to lower potential through a resistor: $V$ drops by $IR$ in the direction of the current.</p>
<p>If the cross section varies (e.g. radial current in a cylindrical shell), add thin slices in series: $R = \int \rho\,dl/A$ (Notes p.52).</p></div>
@@E:25.12@@
<div class="box ex"><p><b>Example 25.2 (Book p.821):</b> the wire of Example 25.1 ($A = 8.17\times10^{-7}$ m², 1.67 A): $E = \rho J = 0.0352$ V/m; across 50.0 m, $V = EL = 1.76$ V and $R = V/I = 1.05$ Ω.</p>
<p><b>Example 25.3 (Book p.821):</b> the same 1.05 Ω copper wire (at 20°C) has 0.97 Ω at 0°C and 1.38 Ω at 100°C.</p></div>
<p><b>Nonohmic</b> devices (diodes, for example) have a $V$–$I$ graph that is not a straight line.</p>
` },
{ id: 's4', title: '25.4 Electromotive force and circuits', pages: '822–828', html: R`
<p>A steady current needs a <b>complete circuit</b>, and something must raise the charges' potential energy again. A source of <b>electromotive force</b> (emf, $\mathcal{E}$), like a battery or generator, does this with a non-electrostatic force. Despite the name, emf is a potential difference measured in volts: the work done per unit charge, $\mathcal{E} = dW/dq$ (Notes p.53).</p>
@@E:25.13@@
@@E:25.14@@
<h3>Internal resistance</h3>
<p>Real sources have an internal resistance $r$. As current flows through the source, the terminal voltage drops:</p>
@@E:25.15@@
@@E:25.16@@
<div class="box tip"><p><b>Current is not "used up".</b> The same current flows everywhere in a single loop. What changes is the potential: it rises by $\mathcal{E}$ in the source and falls by $Ir$ and $IR$. Around a closed loop the total change is zero (Notes p.54).</p></div>
<div class="box ex"><p><b>Example 25.5 (Book p.825):</b> a battery with $\mathcal{E} = 12$ V and $r = 2$ Ω connected to a 4 Ω resistor: $I = 12/(4+2) = 2$ A, $V_{ab} = IR = 8$ V (12 V minus the 4 V internal drop).</p>
<p><b>Example 25.7 (Book p.826), short circuit:</b> with $R = 0$, $I = \mathcal{E}/r = 6$ A and the terminal voltage is zero.</p></div>
<p>An ideal <b>voltmeter</b> has infinite resistance (connected in parallel); an ideal <b>ammeter</b> has zero resistance (connected in series).</p>
` },
{ id: 's5', title: '25.5 Energy and power in electric circuits', pages: '828–832', html: R`
<p>When charge $dq$ passes through an element with voltage $V_{ab}$, its potential energy changes by $V_{ab}\,dq$. Dividing by $dt$:</p>
@@E:25.17@@
<h3>Resistor</h3>
@@E:25.18@@
<p>This energy becomes internal energy (heat) of the resistor: <b>Joule heating</b>.</p>
<h3>Source</h3>
@@E:25.19@@
@@E:25.20@@
<div class="box ex"><p><b>Example 25.8 (Book p.830):</b> for the circuit of Example 25.5: chemical-to-electrical conversion $\mathcal{E}I = 24$ W, loss in the battery $I^2r = 8$ W, net output $16$ W, all of it dissipated in the 4 Ω resistor ($I^2R = 16$ W).</p>
<p><b>Example 25.10 (Book p.831):</b> short circuit: $\mathcal{E}I = 72$ W is all dissipated inside the battery, which heats up.</p></div>
<div class="box tip"><p><b>Units:</b> 1 W = 1 J/s = 1 V·A. Electric energy is billed in kWh: 1 kWh = $3.6\times10^6$ J.</p></div>
` },
{ id: 's6', title: '25.6 Theory of metallic conduction', pages: '832–835', html: R`
<p>Simple model: free electrons move randomly, colliding with the fixed ions. Between collisions the field accelerates each electron with $\vec a = q\vec E/m$. The average time between collisions is the <b>mean free time</b> $\tau$.</p>
@@E:25.21@@
@@E:25.22@@
<p>On average each electron has been accelerating for a time $\tau$ since its last collision, giving the drift velocity:</p>
@@E:25.23@@
<p>Combining with $\vec J = nq\vec v_d$ and $\rho = E/J$:</p>
@@E:25.24@@
<p>Since $n$ and $\tau$ do not depend on $E$, $\rho$ is independent of $E$: this model explains <b>Ohm's law</b>. Higher temperature means more frequent collisions, so a smaller $\tau$ and a larger $\rho$.</p>
<div class="box ex"><p><b>Example 25.11 (Book p.834):</b> for copper, $\tau = m/(ne^2\rho) \approx 2.4\times10^{-14}$ s.</p></div>
` }
  ],
  problems: []
};
})();
