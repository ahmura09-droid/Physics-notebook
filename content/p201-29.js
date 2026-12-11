/* PHYS 201 · Chapter 29. Theory: Young & Freedman 15e, Ch. 29 (pp. 954–977). Problems: Serway & Jewett 9e, Ch. 31.
   Solution sources: "Phys 201 genel not" pp. 83–88 (Notes), "Finale kadar" pp. 7–11, 22–26 (Final notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_29 = {
  course: 'p201', id: '29',
  title: 'Electromagnetic Induction',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 29 (pp. 954–977). Problems: Serway & Jewett 9e, Chapter 31 "Faraday\'s Law".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 31, from a warm-up example to a hard problem, one per problem type, plus the worked examples of the lecture notes ("Finale kadar")',
  problemBook: 'Serway 31',
  pfx: '31.',
  equations: {
    '29.1': { tex: R`\Phi_B = \int\vec B\cdot d\vec A = \int B\,dA\cos\phi`, desc: R`Magnetic flux through a surface bounded by the circuit.`, sec: 's2' },
    '29.2': { tex: R`\Phi_B = \vec B\cdot\vec A = BA\cos\phi`, desc: R`Flux of a uniform field through a flat area.`, sec: 's2' },
    '29.3': { tex: R`\mathcal{E} = -\frac{d\Phi_B}{dt}`, desc: R`<b>Faraday's law:</b> the induced emf in a closed loop equals minus the rate of change of magnetic flux through it.`, sec: 's2' },
    '29.4': { tex: R`\mathcal{E} = -N\frac{d\Phi_B}{dt}`, desc: R`Coil of $N$ identical turns: the emfs of the turns add.`, sec: 's2' },
    '29.5': { tex: R`V_{ab} = EL = vBL`, desc: R`Potential difference across a rod of length $L$ moving at speed $v$ perpendicular to $\vec B$ (open circuit).`, sec: 's4' },
    '29.6': { tex: R`\mathcal{E} = vBL`, desc: R`Motional emf of a rod; $\vec v$, $\vec B$ and the rod mutually perpendicular.`, sec: 's4' },
    '29.7': { tex: R`\mathcal{E} = \oint(\vec v\times\vec B)\cdot d\vec l`, desc: R`General motional emf of a closed loop moving in a magnetic field.`, sec: 's4' },
    '29.8': { tex: R`\mathcal{E} = -\frac{d\Phi_B}{dt} = -\mu_0nA\frac{dI}{dt}`, desc: R`Emf in a loop around a long solenoid with changing current.`, sec: 's5' },
    '29.9': { tex: R`\oint\vec E\cdot d\vec l = \mathcal{E}`, desc: R`The emf is the work per unit charge done by the induced (nonconservative) electric field around the loop.`, sec: 's5' },
    '29.10': { tex: R`\oint\vec E\cdot d\vec l = -\frac{d\Phi_B}{dt}`, desc: R`Faraday's law in terms of the induced electric field (stationary path).`, sec: 's5' },
    '29.11': { tex: R`E = \frac{1}{2\pi r}\left|\frac{d\Phi_B}{dt}\right|`, desc: R`Magnitude of the induced field on a circle of radius $r$ (circular symmetry).`, sec: 's5' },
    '29.12': { tex: R`q = Cv = \frac{\epsilon A}{d}(Ed) = \epsilon EA = \epsilon\Phi_E`, desc: R`Charge on a capacitor in terms of the electric flux between the plates.`, sec: 's7' },
    '29.13': { tex: R`i_C = \frac{dq}{dt} = \epsilon\frac{d\Phi_E}{dt}`, desc: R`Conduction current into the plate in terms of the changing electric flux.`, sec: 's7' },
    '29.14': { tex: R`i_D = \epsilon\frac{d\Phi_E}{dt}`, desc: R`Displacement current through an area.`, sec: 's7' },
    '29.15': { tex: R`\oint\vec B\cdot d\vec l = \mu_0(i_C + i_D)_{\text{encl}}`, desc: R`Generalized Ampere's law, valid for any surface bounded by the path.`, sec: 's7' },
    '29.16': { tex: R`j_D = \epsilon\frac{dE}{dt}`, desc: R`Displacement current density.`, sec: 's7' },
    '29.17': { tex: R`B = \frac{\mu_0}{2\pi}\frac{r}{R^2}\,i_C`, desc: R`Magnetic field between circular capacitor plates of radius $R$ at distance $r\lt R$ from the axis.`, sec: 's7' },
    '29.18': { tex: R`\oint\vec E\cdot d\vec A = \frac{Q_{\text{encl}}}{\epsilon_0}`, desc: R`Maxwell's equations (1): Gauss's law for $\vec E$.`, sec: 's7' },
    '29.19': { tex: R`\oint\vec B\cdot d\vec A = 0`, desc: R`Maxwell's equations (2): Gauss's law for $\vec B$.`, sec: 's7' },
    '29.20': { tex: R`\oint\vec E\cdot d\vec l = -\frac{d\Phi_B}{dt}`, desc: R`Maxwell's equations (3): Faraday's law.`, sec: 's7' },
    '29.21': { tex: R`\oint\vec B\cdot d\vec l = \mu_0\left(i_C + \epsilon_0\frac{d\Phi_E}{dt}\right)_{\text{encl}}`, desc: R`Maxwell's equations (4): Ampere's law with displacement current.`, sec: 's7' },
    '29.22': { tex: R`\oint\vec E\cdot d\vec l = -\frac{d}{dt}\int\vec B\cdot d\vec A`, desc: R`In empty space: a changing $\vec B$ produces $\vec E$...`, sec: 's7' },
    '29.23': { tex: R`\oint\vec B\cdot d\vec l = \mu_0\epsilon_0\frac{d}{dt}\int\vec E\cdot d\vec A`, desc: R`...and a changing $\vec E$ produces $\vec B$: together they allow electromagnetic waves.`, sec: 's7' },
    '29.24': { tex: R`\vec F = q(\vec E + \vec v\times\vec B)`, desc: R`The Lorentz force completes the description: it defines $\vec E$ and $\vec B$ by their effect on charges.`, sec: 's7' }
  },
  sections: [
{ id: 's1', title: '29.1 Induction experiments', pages: '954–955', html: R`
<p>Faraday and Henry found that a current appears in a coil (an <b>induced current</b>, from an <b>induced emf</b>) whenever the magnetic flux through it changes:</p>
<ul><li>a magnet is moved toward or away from the coil;</li><li>the current in a nearby coil is switched on or off, or changed;</li><li>the coil is moved, rotated, or its area is changed in a field.</li></ul>
<p>A <b>steady</b> field through a stationary coil induces nothing. What matters is the <b>rate of change of flux</b>.</p>
` },
{ id: 's2', title: "29.2 Faraday's law", pages: '955–962', html: R`
@@E:29.1@@
@@E:29.2@@
@@E:29.3@@
@@E:29.4@@
<div class="box"><p>The flux can change because $B$ changes, the area changes, or the angle changes (Notes p.83). The minus sign is Lenz's law (next section).</p>
<p><b>Sign rule (Book p.957):</b> choose a direction for $\vec A$; curl your right fingers around it to get the positive direction of emf. If $d\Phi_B/dt>0$, the emf is negative (opposite to the fingers).</p></div>
<div class="box ex"><p><b>Example 29.1 (Book p.956):</b> loop area 120 cm², $dB/dt = 0.020$ T/s: $|\mathcal{E}| = A\,dB/dt = 2.4\times10^{-4}$ V.</p>
<p><b>Example 29.2 (Book p.958):</b> 500 turns, radius 4.00 cm, $\vec B$ at $60^\circ$ to the plane (so $\phi = 30^\circ$ to the normal), decreasing at 0.200 T/s: $|\mathcal{E}| = NA\cos30^\circ\,|dB/dt| = 0.435$ V.</p></div>
<h3>Generators</h3>
<p><b>Alternator (Example 29.3, Book p.959):</b> a loop of area $A$ rotating at angular speed $\omega$: $\Phi_B = BA\cos\omega t$, so $\mathcal{E} = \omega BA\sin\omega t$, a sinusoidal (ac) emf.</p>
<p><b>Slidewire generator (Example 29.5, Book p.961):</b> a rod of length $L$ moving at $v$ on U-shaped rails: $\Phi_B = BLx$, so $|\mathcal{E}| = BLv$. The mechanical power put in equals the electrical power $I^2R$ (Example 29.6).</p>
` },
{ id: 's3', title: "29.3 Lenz's law", pages: '962–965', html: R`
<div class="box"><p><b>Lenz's law:</b> the direction of any magnetic induction effect is such as to <b>oppose the cause</b> of the effect.</p></div>
<ul>
<li>Flux through a loop increasing: the induced current makes a field <b>opposite</b> to the external one.</li>
<li>Flux decreasing: the induced field is in the <b>same</b> direction, trying to keep the flux constant (Notes p.83).</li>
<li>A moving conductor feels a magnetic force that <b>opposes its motion</b>. Otherwise energy would come from nowhere.</li>
</ul>
<div class="box ex"><p><b>Example 29.7 (Book p.963):</b> in the slidewire generator the force on the induced current opposes the rod's velocity, so an external force is needed to keep it moving.</p></div>
` },
{ id: 's4', title: '29.4 Motional emf', pages: '965–967', html: R`
<p>Charges in a rod moving through $\vec B$ feel $q\vec v\times\vec B$, pushing positive charges to one end. Charge builds up until the electric force balances: $qE = qvB$ (Notes p.84).</p>
@@E:29.5@@
@@E:29.6@@
@@E:29.7@@
<div class="box tip"><p>For a rod in a nonuniform field (e.g. near a long wire), integrate: $\mathcal{E} = \int(\vec v\times\vec B)\cdot d\vec l$ with the local $B$ (Notes p.86).</p></div>
<div class="box ex"><p><b>Example 29.10 (Book p.966), Faraday disk dynamo:</b> a disk of radius $R$ rotating at $\omega$ in a uniform $B$: each piece $dr$ moves at $v=\omega r$, so $\mathcal{E} = \int_0^R\omega rB\,dr = \tfrac12\omega BR^2$. The same result holds for a rotating rod (Notes p.85).</p></div>
` },
{ id: 's5', title: '29.5 Induced electric fields', pages: '967–969', html: R`
<p>A stationary loop around a solenoid with changing current also gets an emf, but the loop is not moving and there is no $\vec B$ at the loop. The charges are pushed by an <b>induced electric field</b>:</p>
@@E:29.8@@
@@E:29.9@@
@@E:29.10@@
@@E:29.11@@
<div class="box"><p>The induced $\vec E$ is <b>nonconservative</b>: its line integral around a closed loop is not zero, so it cannot be described by a potential. Its field lines are closed loops. It is produced by a changing magnetic field, not by charges.</p></div>
<div class="box ex"><p><b>Example 29.11 (Book p.969):</b> a solenoid with 500 turns/m, cross section 4.0 cm², current increasing at 100 A/s: $|\mathcal{E}| = \mu_0nA\,dI/dt = 25\ \mu$V in a loop around it.</p></div>
` },
{ id: 's6', title: '29.6 Eddy currents', pages: '969–970', html: R`
<p>When a bulk piece of metal moves in a field (or the field through it changes), circulating <b>eddy currents</b> are induced. By Lenz's law they oppose the motion, producing a drag force and heating.</p>
<ul><li>Uses: magnetic braking, induction cooktops and furnaces, metal detectors.</li><li>Unwanted in transformer cores: laminated (layered, insulated) cores reduce them.</li></ul>
` },
{ id: 's7', title: "29.7 Displacement current and Maxwell's equations", pages: '970–975', html: R`
<p>Ampere's law, applied to a charging capacitor, gives different answers depending on which surface we choose: one surface is crossed by the wire's current, another passes between the plates where there is none. Maxwell fixed this with the <b>displacement current</b>:</p>
@@E:29.12@@
@@E:29.13@@
@@E:29.14@@
@@E:29.15@@
@@E:29.16@@
@@E:29.17@@
<h3>Maxwell's equations</h3>
@@E:29.18@@
@@E:29.19@@
@@E:29.20@@
@@E:29.21@@
@@E:29.22@@
@@E:29.23@@
@@E:29.24@@
<div class="box"><p>These four equations plus the Lorentz force contain all of classical electromagnetism. In empty space, a changing $\vec B$ creates $\vec E$ and a changing $\vec E$ creates $\vec B$: this is how electromagnetic waves (light) travel, at $c = 1/\sqrt{\epsilon_0\mu_0}$.</p></div>
` },
{ id: 's8', title: '29.8 Superconductivity', pages: '975–977', html: R`
<p>Below a critical temperature $T_c$, a superconductor has zero resistance. It also expels magnetic field from its interior (the <b>Meissner effect</b>): inside, $\vec B = 0$.</p>
<ul><li><b>Type I</b> superconductors lose superconductivity above a critical field $B_c$.</li><li><b>Type II</b> superconductors let field penetrate in thin filaments and can carry large currents in strong fields: used in MRI magnets and particle accelerators.</li></ul>
<p>Because $B$ inside cannot change, any change of external flux induces surface currents that cancel it, an extreme case of Lenz's law.</p>
` }
  ],
  problems: []
};
})();
