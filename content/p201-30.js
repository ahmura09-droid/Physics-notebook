/* PHYS 201 · Chapter 30. Theory: Young & Freedman 15e, Ch. 30 (pp. 988–1009). Problems: Serway & Jewett 9e, Ch. 32.
   Solution sources: the notes ("Phys 201 genel not") end at Ch. 29, so solutions cite the Book, plus Notes pages for the tools reused from earlier chapters. */
(function () {
const R = String.raw;
window.__p201_30 = {
  course: 'p201', id: '30',
  title: 'Inductance',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 30 (pp. 988–1009). Problems: Serway & Jewett 9e, Chapter 32 "Inductance".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 32, from a warm-up example to a hard problem, one per problem type. The notes stop at Chapter 29, so these solutions use the book method.',
  problemBook: 'Serway 32',
  pfx: '32.',
  equations: {
    '30.1': { tex: R`\mathcal{E}_2 = -N_2\frac{d\Phi_{B2}}{dt}`, desc: R`Emf induced in coil 2 by the changing flux through each of its $N_2$ turns.`, sec: 's1' },
    '30.2': { tex: R`N_2\Phi_{B2} = M_{21}i_1`, desc: R`The flux linkage of coil 2 is proportional to the current in coil 1.`, sec: 's1' },
    '30.3': { tex: R`\mathcal{E}_2 = -M_{21}\frac{di_1}{dt}`, desc: R`Emf in coil 2 due to a changing current in coil 1.`, sec: 's1' },
    '30.4': { tex: R`\mathcal{E}_2 = -M\frac{di_1}{dt}\qquad\mathcal{E}_1 = -M\frac{di_2}{dt}`, desc: R`Mutually induced emfs; $M_{21} = M_{12} = M$.`, sec: 's1' },
    '30.5': { tex: R`M = \frac{N_2\Phi_{B2}}{i_1} = \frac{N_1\Phi_{B1}}{i_2}`, desc: R`Mutual inductance. Unit: henry, 1 H = 1 Wb/A = 1 V·s/A = 1 Ω·s.`, sec: 's1' },
    '30.6': { tex: R`L = \frac{N\Phi_B}{i}`, desc: R`Self-inductance of a coil: flux linkage per unit of its own current.`, sec: 's2' },
    '30.7': { tex: R`\mathcal{E} = -L\frac{di}{dt}`, desc: R`Self-induced emf: it opposes the <b>change</b> in current.`, sec: 's2' },
    '30.8': { tex: R`P = V_{ab}\,i = Li\frac{di}{dt}`, desc: R`Rate at which energy is delivered to an inductor.`, sec: 's3' },
    '30.9': { tex: R`U = L\int_0^I i\,di = \tfrac12LI^2`, desc: R`Energy stored in an inductor carrying current $I$.`, sec: 's3' },
    '30.10': { tex: R`u = \frac{B^2}{2\mu_0}`, desc: R`Magnetic energy density in vacuum. Compare $u_E = \tfrac12\epsilon_0E^2$.`, sec: 's3' },
    '30.11': { tex: R`u = \frac{B^2}{2\mu}`, desc: R`Magnetic energy density in a material of permeability $\mu$.`, sec: 's3' },
    '30.12': { tex: R`\mathcal{E} - iR - L\frac{di}{dt} = 0`, desc: R`Loop rule for an $R$–$L$ circuit with a source of emf.`, sec: 's4' },
    '30.13': { tex: R`\frac{di}{dt} = \frac{\mathcal{E} - iR}{L} = \frac{\mathcal{E}}{L} - \frac RL\,i`, desc: R`Rate of increase of the current; largest at $t = 0$.`, sec: 's4' },
    '30.14': { tex: R`i = \frac{\mathcal{E}}{R}\left(1 - e^{-(R/L)t}\right)`, desc: R`Current growth in an $R$–$L$ circuit after the switch closes.`, sec: 's4' },
    '30.15': { tex: R`\frac{di}{dt} = \frac{\mathcal{E}}{L}\,e^{-(R/L)t}`, desc: R`Rate of change of current during growth.`, sec: 's4' },
    '30.16': { tex: R`\tau = \frac LR`, desc: R`Time constant of an $R$–$L$ circuit.`, sec: 's4' },
    '30.17': { tex: R`\mathcal{E}i = i^2R + Li\frac{di}{dt}`, desc: R`Energy balance: source power = dissipation in $R$ + rate of energy storage in $L$.`, sec: 's4' },
    '30.18': { tex: R`i = I_0\,e^{-(R/L)t}`, desc: R`Current decay when the source is removed (inductor discharging through $R$).`, sec: 's4' },
    '30.19': { tex: R`0 = i^2R + Li\frac{di}{dt}`, desc: R`During decay the stored energy is dissipated in the resistor.`, sec: 's4' },
    '30.20': { tex: R`\frac{d^2q}{dt^2} + \frac{1}{LC}q = 0`, desc: R`Loop equation of an $L$–$C$ circuit: the same form as a mass on a spring.`, sec: 's5' },
    '30.21': { tex: R`q = Q\cos(\omega t + \phi)`, desc: R`Charge in an $L$–$C$ circuit oscillates sinusoidally.`, sec: 's5' },
    '30.22': { tex: R`\omega = \frac{1}{\sqrt{LC}}`, desc: R`Angular frequency of $L$–$C$ oscillations.`, sec: 's5' },
    '30.23': { tex: R`i = -\omega Q\sin(\omega t + \phi)`, desc: R`Current in an $L$–$C$ circuit, $90^\circ$ out of phase with the charge.`, sec: 's5' },
    '30.24': { tex: R`v_x = \pm\sqrt{\frac km}\sqrt{A^2 - x^2}`, desc: R`Mechanical analogy: velocity of a mass on a spring as a function of position.`, sec: 's5' },
    '30.25': { tex: R`\tfrac12Li^2 + \frac{q^2}{2C} = \frac{Q^2}{2C}`, desc: R`Energy conservation in an $L$–$C$ circuit: energy moves back and forth between $C$ (electric) and $L$ (magnetic).`, sec: 's5' },
    '30.26': { tex: R`i = \pm\frac{1}{\sqrt{LC}}\sqrt{Q^2 - q^2}`, desc: R`Current as a function of charge, from energy conservation.`, sec: 's5' },
    '30.27': { tex: R`\frac{d^2q}{dt^2} + \frac RL\frac{dq}{dt} + \frac{1}{LC}q = 0`, desc: R`Loop equation of an $L$–$R$–$C$ series circuit: a damped oscillator.`, sec: 's6' },
    '30.28': { tex: R`q = Ae^{-(R/2L)t}\cos\left(\sqrt{\frac{1}{LC} - \frac{R^2}{4L^2}}\;t + \phi\right)`, desc: R`Charge in an underdamped $L$–$R$–$C$ circuit ($R^2 \lt 4L/C$).`, sec: 's6' },
    '30.29': { tex: R`\omega' = \sqrt{\frac{1}{LC} - \frac{R^2}{4L^2}}`, desc: R`Angular frequency of underdamped oscillations.`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '30.1 Mutual inductance', pages: '988–992', html: R`
<p>A changing current $i_1$ in coil 1 produces a changing flux through coil 2, which induces an emf in coil 2:</p>
@@E:30.1@@
@@E:30.2@@
@@E:30.3@@
@@E:30.4@@
@@E:30.5@@
<p>$M$ depends only on the geometry of the two coils (and on any magnetic material). It is the same in both directions, $M_{21} = M_{12}$.</p>
<div class="box ex"><p><b>Example 30.1 (Book p.990), Tesla coil:</b> a long solenoid ($N_1$ turns, length $l$, area $A$) with a coil of $N_2$ turns around its center: $B_1 = \mu_0N_1i_1/l$, so $M = \dfrac{\mu_0AN_1N_2}{l}$.</p></div>
<p>Uses: transformers, wireless chargers. Unwanted mutual inductance between nearby circuits causes interference.</p>
` },
{ id: 's2', title: '30.2 Self-inductance and inductors', pages: '992–995', html: R`
<p>A changing current in a coil changes the flux through the coil <b>itself</b>, inducing an emf in it:</p>
@@E:30.6@@
@@E:30.7@@
<div class="box"><p>The self-induced emf opposes the <b>change</b> in current (Lenz's law), not the current itself. An <b>inductor</b> resists sudden changes of current, as a mass resists sudden changes of velocity.</p>
<p>Potential across an inductor: going in the direction of $i$, $V_a - V_b = L\,di/dt$. Its potential drops when the current is increasing and rises when it is decreasing.</p></div>
<div class="box ex"><p><b>Example 30.3 (Book p.994), toroidal solenoid:</b> $B = \mu_0Ni/2\pi r$, $\Phi_B = BA$, so $L = \dfrac{\mu_0N^2A}{2\pi r}$.</p>
<p><b>Long solenoid</b> (same method): $L = \mu_0n^2A\ell = \dfrac{\mu_0N^2A}{\ell}$.</p></div>
` },
{ id: 's3', title: '30.3 Magnetic-field energy', pages: '995–998', html: R`
<p>Building up a current in an inductor requires work against the self-induced emf:</p>
@@E:30.8@@
@@E:30.9@@
<p>Like a capacitor's energy, this energy can be thought of as stored in the <b>field</b>. For a toroidal solenoid, dividing $\tfrac12LI^2$ by the volume $2\pi rA$ gives:</p>
@@E:30.10@@
@@E:30.11@@
<div class="box tip"><p>Compare: capacitor $U = \tfrac12CV^2$, $u_E = \tfrac12\epsilon_0E^2$; inductor $U = \tfrac12LI^2$, $u_B = B^2/2\mu_0$. A resistor dissipates energy; ideal capacitors and inductors only store it.</p></div>
<div class="box ex"><p><b>Example 30.5 (Book p.998):</b> storing 1.00 kWh in a coil carrying 200 A would need $L = 2U/I^2 = 180$ H, a huge inductor.</p></div>
` },
{ id: 's4', title: '30.4 The R–L circuit', pages: '998–1002', html: R`
<h3>Current growth</h3>
<p>Close the switch connecting $\mathcal{E}$, $R$ and $L$ in series at $t = 0$. Kirchhoff's loop rule (same sign rules as Notes p.54):</p>
@@E:30.12@@
@@E:30.13@@
<p>At $t = 0$ the current is zero (an inductor's current cannot jump), so $di/dt = \mathcal{E}/L$. Finally $di/dt = 0$ and $I = \mathcal{E}/R$. Solving:</p>
@@E:30.14@@
@@E:30.15@@
@@E:30.16@@
@@E:30.17@@
<h3>Current decay</h3>
<p>Remove the source (short it out) when the current is $I_0$:</p>
@@E:30.18@@
@@E:30.19@@
<div class="box tip"><p><b>Quick limits:</b> right after a switch changes, an inductor keeps its current (it acts like an <b>open circuit</b> if the current was zero). After a long time it has no emf: it acts like a <b>wire</b>. This is the opposite of a capacitor (Notes p.57–59).</p></div>
<div class="box ex"><p><b>Example 30.6 (Book p.1001):</b> a 175 Ω device must reach no more than 4.9 mA of its final 36 mA in the first 58 μs. From $i = I(1-e^{-Rt/L})$ this gives the minimum $L$ ($\approx 69$ mH).</p></div>
` },
{ id: 's5', title: '30.5 The L–C circuit', pages: '1002–1007', html: R`
<p>A charged capacitor connected to an inductor: the capacitor discharges, the current builds up in $L$, then charges $C$ the other way, and so on. Loop rule $-L\,di/dt - q/C = 0$ with $i = dq/dt$:</p>
@@E:30.20@@
@@E:30.21@@
@@E:30.22@@
@@E:30.23@@
<table class="tbl">
<tr><th>Mass–spring</th><th>L–C circuit</th></tr>
<tr><td>$x$, $v_x = dx/dt$</td><td>$q$, $i = dq/dt$</td></tr>
<tr><td>$m$</td><td>$L$</td></tr>
<tr><td>$k$</td><td>$1/C$</td></tr>
<tr><td>$\tfrac12mv^2 + \tfrac12kx^2 = \tfrac12kA^2$</td><td>$\tfrac12Li^2 + q^2/2C = Q^2/2C$</td></tr>
<tr><td>$\omega = \sqrt{k/m}$</td><td>$\omega = 1/\sqrt{LC}$</td></tr>
</table>
@@E:30.24@@
@@E:30.25@@
@@E:30.26@@
<div class="box ex"><p><b>Example 30.8 (Book p.1005):</b> a capacitor charged and then connected to an inductor: $\omega = 1/\sqrt{LC}$, $f = \omega/2\pi$, $T = 1/f$; the current is maximum when the charge is zero.</p></div>
` },
{ id: 's6', title: '30.6 The L–R–C series circuit', pages: '1007–1009', html: R`
<p>Adding a resistor removes energy every cycle, so the oscillations die out:</p>
@@E:30.27@@
@@E:30.28@@
@@E:30.29@@
<div class="box"><ul>
<li>$R^2 \lt 4L/C$: <b>underdamped</b>, decaying oscillations with frequency $\omega'$.</li>
<li>$R^2 = 4L/C$: <b>critically damped</b>, the fastest return to zero without oscillating.</li>
<li>$R^2 > 4L/C$: <b>overdamped</b>, a slow decay without oscillation.</li>
</ul></div>
<div class="box ex"><p><b>Example 30.10 (Book p.1008):</b> for $\omega' = \omega/2$: $\dfrac1{LC} - \dfrac{R^2}{4L^2} = \dfrac{1}{4LC}$, so $R = \sqrt{3L/C}$.</p></div>
` }
  ],
  problems: []
};
})();
