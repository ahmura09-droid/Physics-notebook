/* PHYS 201 · Chapter 26. Theory: Young & Freedman 15e, Ch. 26 (pp. 844–867). Problems: Serway & Jewett 9e, Ch. 28.
   Solution sources: "Phys 201 genel not" pp. 53–61 (Notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_26 = {
  course: 'p201', id: '26',
  title: 'Direct-Current Circuits',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 26 (pp. 844–867). Problems: Serway & Jewett 9e, Chapter 28 "Direct-Current Circuits".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 28, from a warm-up example to a hard problem, one per problem type',
  problemBook: 'Serway 28',
  pfx: '28.',
  equations: {
    '26.1': { tex: R`R_{\text{eq}} = R_1 + R_2 + R_3 + \cdots`, desc: R`Resistors in <b>series</b>: same current through each; the resistances add.`, sec: 's1' },
    '26.2': { tex: R`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \cdots`, desc: R`Resistors in <b>parallel</b>: same voltage across each; the reciprocals add. $R_{\text{eq}}$ is smaller than every single resistance.`, sec: 's1' },
    '26.3': { tex: R`R_{\text{eq}} = \frac{R_1R_2}{R_1 + R_2}`, desc: R`Two resistors in parallel ("product over sum").`, sec: 's1' },
    '26.4': { tex: R`\frac{I_1}{I_2} = \frac{R_2}{R_1}`, desc: R`Current divider: in two parallel resistors, more current goes through the <b>smaller</b> resistance.`, sec: 's1' },
    '26.5': { tex: R`\sum I = 0`, desc: R`<b>Kirchhoff's junction rule:</b> the algebraic sum of currents into any junction is zero (conservation of charge).`, sec: 's2' },
    '26.6': { tex: R`\sum V = 0`, desc: R`<b>Kirchhoff's loop rule:</b> the algebraic sum of potential differences around any closed loop is zero (the electrostatic field is conservative).`, sec: 's2' },
    '26.7': { tex: R`I_{\text{fs}}R_c = (I_a - I_{\text{fs}})R_{\text{sh}}`, desc: R`Ammeter: shunt resistor $R_{\text{sh}}$ in parallel with the meter coil ($R_c$, full-scale current $I_{\text{fs}}$) so that the total current $I_a$ gives full-scale deflection.`, sec: 's3' },
    '26.8': { tex: R`V_V = I_{\text{fs}}(R_c + R_s)`, desc: R`Voltmeter: series resistor $R_s$ so that full-scale reading corresponds to voltage $V_V$.`, sec: 's3' },
    '26.9': { tex: R`\mathcal{E} - iR - \frac{q}{C} = 0`, desc: R`Loop rule for a charging $R$–$C$ circuit (instantaneous current $i$, capacitor charge $q$).`, sec: 's4' },
    '26.10': { tex: R`i = \frac{\mathcal{E}}{R} - \frac{q}{RC}`, desc: R`Current while charging; it decreases as the capacitor charges.`, sec: 's4' },
    '26.11': { tex: R`\frac{\mathcal{E}}{R} = \frac{Q_f}{RC}\qquad Q_f = C\mathcal{E}`, desc: R`Final charge on the capacitor, when the current has dropped to zero.`, sec: 's4' },
    '26.12': { tex: R`q = C\mathcal{E}\left(1 - e^{-t/RC}\right) = Q_f\left(1 - e^{-t/RC}\right)`, desc: R`Charge on a charging capacitor (uncharged at $t=0$).`, sec: 's4' },
    '26.13': { tex: R`i = \frac{dq}{dt} = \frac{\mathcal{E}}{R}\,e^{-t/RC} = I_0\,e^{-t/RC}`, desc: R`Current while charging; initial current $I_0 = \mathcal{E}/R$ (the uncharged capacitor acts like a wire).`, sec: 's4' },
    '26.14': { tex: R`\tau = RC`, desc: R`Time constant: after one $\tau$ the charge has reached $1-1/e\approx63\%$ of its final value (or the current has fallen to $1/e\approx37\%$).`, sec: 's4' },
    '26.15': { tex: R`i = \frac{dq}{dt} = -\frac{q}{RC}`, desc: R`Loop rule for a discharging capacitor ($\mathcal{E}=0$).`, sec: 's4' },
    '26.16': { tex: R`q = Q_0\,e^{-t/RC}`, desc: R`Charge on a discharging capacitor.`, sec: 's4' },
    '26.17': { tex: R`i = \frac{dq}{dt} = -\frac{Q_0}{RC}\,e^{-t/RC} = I_0\,e^{-t/RC}`, desc: R`Current while discharging (negative: opposite to the charging direction).`, sec: 's4' },
    '26.18': { tex: R`\mathcal{E}i = i^2R + \frac{iq}{C}`, desc: R`Energy balance while charging: battery power = power dissipated in $R$ + rate of energy storage in $C$.`, sec: 's4' }
  },
  sections: [
{ id: 's1', title: '26.1 Resistors in series and parallel', pages: '844–849', html: R`
<p>Resistors can be combined in many ways. Any combination can be replaced by a single <b>equivalent resistance</b> $R_{\text{eq}} = V_{ab}/I$ that draws the same current at the same voltage.</p>
<h3>Series</h3>
<p>The <b>same current</b> flows through each; the voltages add: $V_{ab} = I(R_1+R_2+R_3)$.</p>
@@E:26.1@@
<h3>Parallel</h3>
<p>The <b>same voltage</b> is across each; the currents add: $I = V_{ab}(1/R_1+1/R_2+1/R_3)$.</p>
@@E:26.2@@
@@E:26.3@@
@@E:26.4@@
<div class="box tip"><p>Resistors combine like capacitors <b>the other way around</b>: series resistors add directly, parallel capacitors add directly.</p></div>
<div class="box ex"><p><b>Example 26.2 (Book p.848):</b> two 2 Ω bulbs on 8 V. Series: 2 A, 4 V and 8 W each (16 W total). Parallel: 4 A, 8 V and 32 W each (64 W total). Bulbs in parallel are much brighter, and if one burns out the other stays on.</p></div>
` },
{ id: 's2', title: "26.2 Kirchhoff's rules", pages: '849–854', html: R`
<p>Many networks cannot be reduced to series and parallel combinations. A <b>junction</b> is a point where three or more conductors meet; a <b>loop</b> is any closed conducting path.</p>
@@E:26.5@@
@@E:26.6@@
<h3>Sign rules for the loop rule (Notes p.54)</h3>
<ul>
<li>Battery, going from − to +: $+\mathcal{E}$; from + to −: $-\mathcal{E}$.</li>
<li>Resistor, going <b>with</b> the assumed current: $-IR$; going <b>against</b> it: $+IR$.</li>
<li>Capacitor, going from − plate to + plate: $+q/C$.</li>
</ul>
<h3>Problem-solving strategy (Book p.850)</h3>
<ol>
<li>Draw the circuit and label every unknown current with an assumed direction. A negative result just means the true direction is opposite.</li>
<li>Apply the junction rule at all but one junction.</li>
<li>Apply the loop rule to enough independent loops, so that the number of equations equals the number of unknowns.</li>
<li>Solve the equations simultaneously, then check with a loop you did not use.</li>
</ol>
<div class="box ex"><p><b>Example 26.4 (Book p.852), charging a battery:</b> a 12 V supply forces current backward through a battery: the loop rule gives the unknown emf and current.</p>
<p><b>Example 26.6 (Book p.853):</b> a network that is not series–parallel: three unknown currents, one junction equation and two loop equations.</p></div>
` },
{ id: 's3', title: '26.3 Electrical measuring instruments', pages: '854–858', html: R`
<p>A <b>d'Arsonval galvanometer</b> deflects in proportion to the current through its coil (resistance $R_c$, full-scale current $I_{\text{fs}}$).</p>
<h3>Ammeter</h3>
<p>Measures current; connected in <b>series</b>. A small <b>shunt</b> resistance in parallel lets most of the current bypass the coil. An ideal ammeter has zero resistance.</p>
@@E:26.7@@
<h3>Voltmeter</h3>
<p>Measures potential difference; connected in <b>parallel</b>. A large resistance in series with the coil. An ideal voltmeter has infinite resistance.</p>
@@E:26.8@@
<p>Real meters disturb the circuit slightly. Ohmmeters and potentiometers (which draw no current at balance) are also described in the book.</p>
` },
{ id: 's4', title: '26.4 R–C circuits', pages: '858–863', html: R`
<h3>Charging a capacitor</h3>
<p>An uncharged capacitor $C$ in series with $R$ and an emf $\mathcal{E}$; the switch closes at $t=0$. The loop rule (Notes p.57):</p>
@@E:26.9@@
@@E:26.10@@
<p>At $t=0$, $q=0$, so $I_0 = \mathcal{E}/R$. As $q$ grows, $i$ falls; at the end $i=0$:</p>
@@E:26.11@@
<p>Separating variables $\dfrac{dq}{q - C\mathcal{E}} = -\dfrac{dt}{RC}$ and integrating (Notes p.58):</p>
@@E:26.12@@
@@E:26.13@@
@@E:26.14@@
<h3>Discharging a capacitor</h3>
<p>A capacitor with initial charge $Q_0$ connected across $R$ (Notes p.59):</p>
@@E:26.15@@
@@E:26.16@@
@@E:26.17@@
<h3>Energy</h3>
@@E:26.18@@
<div class="box"><p>While charging, the battery supplies $Q_f\mathcal{E} = C\mathcal{E}^2$. Half of it, $\tfrac12C\mathcal{E}^2$, is stored in the capacitor; the other half is dissipated in the resistor, <b>whatever the value of $R$</b> (Notes p.60).</p></div>
<div class="box tip"><p><b>Quick limits:</b> right after a switch changes, an uncharged capacitor acts like a <b>wire</b> (its voltage cannot jump). After a long time, a capacitor carries no current: it acts like an <b>open circuit</b>.</p></div>
<div class="box ex"><p><b>Example 26.12 (Book p.862):</b> $R = 10$ MΩ, $C = 1.0\ \mu$F: $\tau = 10$ s. At $t = 46$ s $= 4.6\tau$: $q/Q_f = 1 - e^{-4.6} = 0.99$ and $i/I_0 = 0.010$.</p>
<p><b>Example 26.13 (Book p.862):</b> discharge from $Q_0 = 5.0\ \mu$C to $0.50\ \mu$C takes $t = \tau\ln10 = 23$ s.</p></div>
` },
{ id: 's5', title: '26.5 Power distribution systems', pages: '863–867', html: R`
<p>Household circuits are connected in <b>parallel</b>, so every appliance gets the full line voltage (120 V in North America, 230 V in Europe and Turkey) and works independently.</p>
<ul>
<li>The <b>hot</b> line carries the voltage; the <b>neutral</b> line is grounded; a third <b>ground</b> wire connects metal cases to earth for safety.</li>
<li>Each circuit is protected by a <b>fuse</b> or <b>circuit breaker</b> that opens when the current exceeds a limit (e.g. 15 or 20 A), preventing overheated wires.</li>
<li>A <b>ground-fault interrupter</b> (GFI) trips when the currents in hot and neutral differ, e.g. when current leaks through a person.</li>
</ul>
<div class="box ex"><p><b>Example 26.14 (Book p.866), a kitchen circuit:</b> appliances on one 120 V, 20 A circuit: add their currents $I = P/V$ to see whether the breaker trips.</p></div>
<div class="box tip"><p>Energy is billed in kilowatt-hours: $1\ \text{kWh} = 3.6\times10^6$ J.</p></div>
` }
  ],
  problems: []
};
})();
