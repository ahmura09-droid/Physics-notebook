/* PHYS 201 · Chapter 24. Theory: Young & Freedman 15e, Ch. 24 (pp. 781–803). Problems: Serway & Jewett 9e, Ch. 26.
   Solution sources: "Phys 201 genel not" pp. 37–48 (Notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_24 = {
  course: 'p201', id: '24',
  title: 'Capacitance and Dielectrics',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 24 (pp. 781–803). Problems: Serway & Jewett 9e, Chapter 26 "Capacitance and Dielectrics".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 26, from a warm-up example to a hard problem, one per problem type',
  problemBook: 'Serway 26',
  pfx: '26.',
  equations: {
    '24.1': { tex: R`C = \frac{Q}{V_{ab}}`, desc: R`Definition of capacitance: charge on either conductor divided by the potential difference between them. Unit: farad, 1 F = 1 C/V.`, sec: 's1' },
    '24.2': { tex: R`C = \frac{Q}{V_{ab}} = \epsilon_0\frac{A}{d}`, desc: R`Capacitance of a parallel-plate capacitor in vacuum (plate area $A$, separation $d$). Depends only on geometry.`, sec: 's1' },
    '24.3': { tex: R`\frac{V}{Q} = \frac{1}{C_1} + \frac{1}{C_2}`, desc: R`Two capacitors in series: same charge $Q$, the voltages add.`, sec: 's2' },
    '24.4': { tex: R`C_{\text{eq}} = \frac{Q}{V}`, desc: R`Definition of the equivalent capacitance of a combination.`, sec: 's2' },
    '24.5': { tex: R`\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3} + \cdots`, desc: R`Capacitors in <b>series</b>: reciprocals add. $C_{\text{eq}}$ is smaller than every individual capacitance.`, sec: 's2' },
    '24.6': { tex: R`\frac{Q}{V} = C_1 + C_2`, desc: R`Two capacitors in parallel: same voltage $V$, the charges add.`, sec: 's2' },
    '24.7': { tex: R`C_{\text{eq}} = C_1 + C_2 + C_3 + \cdots`, desc: R`Capacitors in <b>parallel</b>: capacitances add.`, sec: 's2' },
    '24.8': { tex: R`W = \frac{1}{C}\int_0^Q q\,dq = \frac{Q^2}{2C}`, desc: R`Total work needed to charge a capacitor from 0 to $Q$.`, sec: 's3' },
    '24.9': { tex: R`U = \frac{Q^2}{2C} = \frac12 CV^2 = \frac12 QV`, desc: R`Potential energy stored in a capacitor, in its three equivalent forms.`, sec: 's3' },
    '24.10': { tex: R`u = \frac{\tfrac12 CV^2}{Ad}`, desc: R`Energy density (energy per volume) in a parallel-plate capacitor.`, sec: 's3' },
    '24.11': { tex: R`u = \frac12\epsilon_0 E^2`, desc: R`Electric energy density in vacuum. Valid for <b>any</b> electric field, not only capacitors.`, sec: 's3' },
    '24.12': { tex: R`K = \frac{C}{C_0}`, desc: R`Dielectric constant: ratio of the capacitance with the dielectric to that without it ($K\ge1$).`, sec: 's4' },
    '24.13': { tex: R`V = \frac{V_0}{K}`, desc: R`With $Q$ held constant, inserting a dielectric lowers the voltage by a factor $K$.`, sec: 's4' },
    '24.14': { tex: R`E = \frac{E_0}{K}`, desc: R`With $Q$ held constant, the field inside the dielectric is reduced by a factor $K$.`, sec: 's4' },
    '24.15': { tex: R`E_0 = \frac{\sigma}{\epsilon_0}\qquad E = \frac{\sigma - \sigma_i}{\epsilon_0}`, desc: R`Field without and with the dielectric; $\sigma_i$ is the induced surface charge density on the dielectric.`, sec: 's4' },
    '24.16': { tex: R`\sigma_i = \sigma\left(1 - \frac{1}{K}\right)`, desc: R`Induced surface charge density on the dielectric's faces.`, sec: 's4' },
    '24.17': { tex: R`\epsilon = K\epsilon_0`, desc: R`Permittivity of the dielectric.`, sec: 's4' },
    '24.18': { tex: R`E = \frac{\sigma}{\epsilon}`, desc: R`Field between the plates when the space is filled with a dielectric of permittivity $\epsilon$.`, sec: 's4' },
    '24.19': { tex: R`C = KC_0 = K\epsilon_0\frac{A}{d} = \epsilon\frac{A}{d}`, desc: R`Parallel-plate capacitor filled with a dielectric.`, sec: 's4' },
    '24.20': { tex: R`u = \frac12 K\epsilon_0E^2 = \frac12\epsilon E^2`, desc: R`Electric energy density in a dielectric.`, sec: 's4' },
    '24.21': { tex: R`EA = \frac{(\sigma - \sigma_i)A}{\epsilon_0}`, desc: R`Gauss's law applied to a box enclosing one plate and the adjacent dielectric face.`, sec: 's6' },
    '24.22': { tex: R`KEA = \frac{\sigma A}{\epsilon_0}`, desc: R`The same result written with the free charge only, using $\sigma - \sigma_i = \sigma/K$.`, sec: 's6' },
    '24.23': { tex: R`\oint K\vec E\cdot d\vec A = \frac{Q_{\text{encl-free}}}{\epsilon_0}`, desc: R`Gauss's law in a dielectric: only the <b>free</b> charge appears on the right; the bound charge is absorbed into $K$.`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '24.1 Capacitors and capacitance', pages: '781–786', html: R`
<p>A <b>capacitor</b> is any two conductors separated by an insulator (or vacuum). When charged, the conductors carry equal and opposite charges $+Q$ and $-Q$, and there is a potential difference $V_{ab}$ between them. $Q$ and $V_{ab}$ are proportional, and the ratio is the <b>capacitance</b>:</p>
@@E:24.1@@
<p>$C$ depends only on the shapes, sizes and separation of the conductors (and the material between them), not on $Q$ or $V$. Practical capacitors are in μF, nF, or pF.</p>
<h3>How to calculate C (notes method)</h3>
<ol><li>Put $+Q$ and $-Q$ on the conductors.</li><li>Find $\vec E$ between them with Gauss's law.</li><li>Find $V_{ab} = \int_a^b \vec E\cdot d\vec l$.</li><li>$C = Q/V_{ab}$: $Q$ always cancels.</li></ol>
<h3>Parallel plates</h3>
<p>Between plates of area $A$ a distance $d$ apart, $E = \sigma/\epsilon_0 = Q/\epsilon_0A$ and $V_{ab} = Ed$:</p>
@@E:24.2@@
<table class="tbl">
<tr><th>Geometry</th><th>Capacitance</th></tr>
<tr><td>Parallel plates (Ex. 24.2, p.784)</td><td>$\epsilon_0A/d$</td></tr>
<tr><td>Spherical, radii $r_a\lt r_b$ (Ex. 24.3, p.785)</td><td>$4\pi\epsilon_0\dfrac{r_ar_b}{r_b-r_a}$</td></tr>
<tr><td>Cylindrical, per length $L$ (Ex. 24.4, p.785)</td><td>$\dfrac{C}{L} = \dfrac{2\pi\epsilon_0}{\ln(r_b/r_a)}$</td></tr>
<tr><td>Isolated sphere, radius $R$ ($r_b\to\infty$)</td><td>$4\pi\epsilon_0R$</td></tr>
</table>
<div class="box ex"><p><b>Example 24.1 (Book p.784):</b> a 1.0 F capacitor with plates 1.0 mm apart needs $A = Cd/\epsilon_0 = 1.1\times10^8$ m², a square about 10 km on a side. A farad is huge.</p>
<p><b>Example 24.2 (Book p.784):</b> $A = 2.00$ m², $d = 5.00$ mm, $V = 10.0$ kV: $C = 3.54$ nF, $Q = 35.4\ \mu$C, $E = V/d = 2.00\times10^6$ V/m.</p></div>
` },
{ id: 's2', title: '24.2 Capacitors in series and parallel', pages: '786–790', html: R`
<h3>Series</h3>
<p>Connected one after another, the inner plates are charged only by induction, so <b>every capacitor has the same charge $Q$</b>. The voltages add: $V = V_1 + V_2 = Q/C_1 + Q/C_2$.</p>
@@E:24.3@@
@@E:24.4@@
@@E:24.5@@
<h3>Parallel</h3>
<p>Connected side by side, <b>every capacitor has the same voltage $V$</b>. The charges add: $Q = Q_1+Q_2 = (C_1+C_2)V$.</p>
@@E:24.6@@
@@E:24.7@@
<div class="box tip"><p><b>Strategy (Book p.788):</b> replace series and parallel groups step by step with their equivalents. Then work back: same $Q$ in a series group, same $V$ in a parallel group. Note: capacitors combine the <b>opposite</b> way to resistors.</p></div>
<div class="box ex"><p><b>Example 24.6 (Book p.789):</b> a five-capacitor network reduced step by step to one equivalent capacitor.</p></div>
` },
{ id: 's3', title: '24.3 Energy storage in capacitors and electric-field energy', pages: '790–793', html: R`
<p>Charging a capacitor means moving charge $dq$ from one plate to the other against the potential difference $v = q/C$. The work is $dW = v\,dq = (q/C)\,dq$:</p>
@@E:24.8@@
@@E:24.9@@
<p>Think of the energy as stored in the <b>field</b> between the plates. For parallel plates the volume is $Ad$:</p>
@@E:24.10@@
@@E:24.11@@
<div class="box"><p>@@e:24.11@@ holds for every electric field in vacuum. Total energy of any field: $U = \int u\,dV$, integrated over all space where $E\neq0$ (Notes p.42).</p></div>
<div class="box ex"><p><b>Example 24.7 (Book p.792):</b> a charged 8.0 μF capacitor is connected to an uncharged 4.0 μF capacitor. Charge is conserved but energy is <b>not</b>: one-third of the energy is lost (to heat and radiation) as the charge redistributes.</p>
<p><b>Example 24.9 (Book p.793):</b> spherical capacitor: $U = Q^2/2C$ and $\int \tfrac12\epsilon_0E^2\,4\pi r^2dr$ give the same result, $\dfrac{Q^2}{8\pi\epsilon_0}\left(\dfrac1{r_a}-\dfrac1{r_b}\right)$.</p></div>
` },
{ id: 's4', title: '24.4 Dielectrics', pages: '793–799', html: R`
<p>Filling the gap with an insulating <b>dielectric</b> (1) keeps the plates apart mechanically, (2) raises the maximum voltage before breakdown (higher <b>dielectric strength</b>), and (3) increases the capacitance.</p>
@@E:24.12@@
<p>If the capacitor is isolated (constant $Q$) and a dielectric is inserted, the voltage and field drop:</p>
@@E:24.13@@
@@E:24.14@@
<h3>Induced charge</h3>
<p>The field polarizes the dielectric, leaving induced charges $\mp\sigma_i$ on its faces, opposite in sign to the neighboring plate. They partly cancel the plates' field:</p>
@@E:24.15@@
@@E:24.16@@
<p>Writing $\epsilon = K\epsilon_0$ (the <b>permittivity</b>):</p>
@@E:24.17@@
@@E:24.18@@
@@E:24.19@@
@@E:24.20@@
<div class="box tip"><p><b>Battery connected or not?</b> Disconnected: $Q$ is fixed, so $V\to V_0/K$ and $U\to U_0/K$. Connected: $V$ is fixed, so $Q\to KQ_0$ and $U\to KU_0$.</p></div>
<div class="box ex"><p><b>Example 24.10 (Book p.796):</b> plates 0.200 m², 1.00 cm apart, charged to 3.00 kV, then a plastic sheet is inserted with the supply disconnected. The measured drop in voltage gives $K$, the induced charge, and the reduced field.</p>
<p><b>Example 24.11 (Book p.797):</b> the stored energy falls by the factor $K$; the dielectric is pulled into the capacitor, and the field does work on it.</p></div>
` },
{ id: 's5', title: '24.5 Molecular model of induced charge', pages: '799–801', html: R`
<p>Molecules are either <b>polar</b> (permanent dipole moment, like water) or <b>nonpolar</b>. In a field, polar molecules partially <b>align</b> with $\vec E$; in nonpolar molecules the field <b>induces</b> a dipole by displacing the charges.</p>
<p>Either way, inside the material the + and − ends cancel, but a thin layer of <b>bound charge</b> is left on each surface: this is $\sigma_i$. The bound charges are not free to move; they only shift slightly. Their field opposes the applied field, which reduces the net field (Notes p.44).</p>
<p>The polarization also explains why a charged object attracts a neutral dielectric: the field is nonuniform, so the dipoles feel a net force toward the stronger field.</p>
<div class="box"><p><b>Dielectric breakdown:</b> if $E$ exceeds the dielectric strength, electrons are torn free and the material conducts (a spark). Air: about $3\times10^6$ V/m.</p></div>
` },
{ id: 's6', title: "24.6 Gauss's law in dielectrics", pages: '801–803', html: R`
<p>Take a box enclosing the left plate and the adjacent dielectric face. The enclosed charge is free plus bound:</p>
@@E:24.21@@
<p>Since $\sigma - \sigma_i = \sigma/K$:</p>
@@E:24.22@@
<p>In general:</p>
@@E:24.23@@
<div class="box"><p>Use the <b>free</b> charge (the charge on the plates/conductors) on the right-hand side, and multiply $\vec E$ by the local $K$. This lets you handle dielectrics with Gauss's law without knowing the bound charges (Notes p.46).</p></div>
<div class="box ex"><p><b>Example 24.12 (Book p.802):</b> a spherical capacitor filled with dielectric: $\oint K\vec E\cdot d\vec A = Q/\epsilon_0$ gives $E = Q/(4\pi K\epsilon_0r^2)$, so the capacitance is $K$ times the vacuum value, $C = 4\pi K\epsilon_0\dfrac{r_ar_b}{r_b-r_a}$.</p></div>
` }
  ],
  problems: []
};
})();
