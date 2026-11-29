/* PHYS 201 · Chapter 28. Theory: Young & Freedman 15e, Ch. 28 (pp. 918–942). Problems: Serway & Jewett 9e, Ch. 30.
   Solution sources: "Phys 201 genel not" pp. 69–82 (Notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_28 = {
  course: 'p201', id: '28',
  title: 'Sources of Magnetic Field',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 28 (pp. 918–942). Problems: Serway & Jewett 9e, Chapter 30 "Sources of the Magnetic Field".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 30, from a warm-up example to a hard problem, one per problem type',
  problemBook: 'Serway 30',
  pfx: '30.',
  equations: {
    '28.1': { tex: R`B = \frac{\mu_0}{4\pi}\frac{|q|v\sin\phi}{r^2}`, desc: R`Magnitude of the magnetic field of a point charge moving with velocity $\vec v$; $\phi$ is the angle between $\vec v$ and the line to the field point.`, sec: 's1' },
    '28.2': { tex: R`\vec B = \frac{\mu_0}{4\pi}\frac{q\vec v\times\hat r}{r^2}`, desc: R`Magnetic field of a moving point charge (vector). $\hat r$ points from the charge to the field point.`, sec: 's1' },
    '28.3': { tex: R`\mu_0 = 4\pi\times10^{-7}\ \mathrm{T\cdot m/A}`, desc: R`Magnetic constant (permeability of free space); to high precision $1.25663706\times10^{-6}$ T·m/A.`, sec: 's1' },
    '28.4': { tex: R`c = \frac{1}{\sqrt{\epsilon_0\mu_0}}`, desc: R`The speed of light follows from the electric and magnetic constants.`, sec: 's1' },
    '28.5': { tex: R`dB = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\phi}{r^2}`, desc: R`Magnitude of the field of a current element $I\,d\vec l$.`, sec: 's2' },
    '28.6': { tex: R`d\vec B = \frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2}`, desc: R`<b>Biot–Savart law</b> for a current element.`, sec: 's2' },
    '28.7': { tex: R`\vec B = \frac{\mu_0}{4\pi}\int\frac{I\,d\vec l\times\hat r}{r^2}`, desc: R`Total field of a current distribution: integrate the Biot–Savart law along the conductor.`, sec: 's2' },
    '28.8': { tex: R`B = \frac{\mu_0I}{4\pi}\frac{2a}{x\sqrt{x^2+a^2}}`, desc: R`Field at distance $x$ from the midpoint of a straight segment of length $2a$, on its perpendicular bisector.`, sec: 's3' },
    '28.9': { tex: R`B = \frac{\mu_0I}{2\pi r}`, desc: R`Field at distance $r$ from a long straight wire. The field lines are circles around the wire (right-hand rule).`, sec: 's3' },
    '28.10': { tex: R`\oint\vec B\cdot d\vec A = 0`, desc: R`Magnetic flux through any closed surface is zero.`, sec: 's3' },
    '28.11': { tex: R`\frac FL = \frac{\mu_0II'}{2\pi r}`, desc: R`Force per unit length between two long parallel wires a distance $r$ apart: <b>attractive</b> for parallel currents, repulsive for antiparallel.`, sec: 's4' },
    '28.12': { tex: R`dB = \frac{\mu_0I}{4\pi}\frac{dl}{x^2+a^2}`, desc: R`Field magnitude at a point on the axis of a circular loop due to one element (here $d\vec l\perp\hat r$).`, sec: 's5' },
    '28.13': { tex: R`dB_x = dB\cos\theta = \frac{\mu_0I}{4\pi}\frac{dl}{x^2+a^2}\frac{a}{\sqrt{x^2+a^2}}`, desc: R`Axial component of the element's field; these components add.`, sec: 's5' },
    '28.14': { tex: R`dB_y = dB\sin\theta = \frac{\mu_0I}{4\pi}\frac{dl}{x^2+a^2}\frac{x}{\sqrt{x^2+a^2}}`, desc: R`Perpendicular component; it cancels around the loop by symmetry.`, sec: 's5' },
    '28.15': { tex: R`B_x = \frac{\mu_0Ia^2}{2(x^2+a^2)^{3/2}}`, desc: R`Field on the axis of a circular loop of radius $a$ at distance $x$ from its center.`, sec: 's5' },
    '28.16': { tex: R`B_x = \frac{\mu_0NIa^2}{2(x^2+a^2)^{3/2}}`, desc: R`On the axis of a coil of $N$ circular turns.`, sec: 's5' },
    '28.17': { tex: R`B_x = \frac{\mu_0NI}{2a}`, desc: R`At the center of $N$ circular loops ($x=0$).`, sec: 's5' },
    '28.18': { tex: R`\oint\vec B\cdot d\vec l = \oint B_\parallel\,dl = B\oint dl = \frac{\mu_0I}{2\pi r}(2\pi r) = \mu_0I`, desc: R`Line integral of the field of a long straight wire around a circle centered on it.`, sec: 's6' },
    '28.19': { tex: R`\oint\vec B\cdot d\vec l = \mu_0I`, desc: R`The result does not depend on the shape of the path, as long as it encircles the wire once.`, sec: 's6' },
    '28.20': { tex: R`\oint\vec B\cdot d\vec l = \mu_0I_{\text{encl}}`, desc: R`<b>Ampere's law:</b> the line integral of $\vec B$ around any closed path equals $\mu_0$ times the net current through the path (sign by the right-hand rule).`, sec: 's6' },
    '28.21': { tex: R`B = \frac{\mu_0I}{2\pi}\frac{r}{R^2}`, desc: R`Inside a long cylindrical conductor of radius $R$ with uniform current: grows linearly with $r$.`, sec: 's7' },
    '28.22': { tex: R`B = \frac{\mu_0I}{2\pi r}`, desc: R`Outside the cylindrical conductor ($r>R$): same as a thin wire.`, sec: 's7' },
    '28.23': { tex: R`B = \mu_0nI`, desc: R`Inside a long solenoid with $n$ turns per unit length; uniform, and nearly zero outside.`, sec: 's7' },
    '28.24': { tex: R`B = \frac{\mu_0NI}{2\pi r}`, desc: R`Inside a toroidal solenoid with $N$ turns at distance $r$ from its center; zero outside.`, sec: 's7' },
    '28.25': { tex: R`\mu = \frac{ev}{2\pi r}(\pi r^2) = \frac{evr}{2}`, desc: R`Magnetic moment of an electron in a circular orbit (Bohr model).`, sec: 's8' },
    '28.26': { tex: R`\mu = \frac{e}{2m}L`, desc: R`Orbital magnetic moment is proportional to the orbital angular momentum.`, sec: 's8' },
    '28.27': { tex: R`\mu_B = \frac{e}{2m}\frac{h}{2\pi} = \frac{eh}{4\pi m}`, desc: R`Bohr magneton: the natural unit of atomic magnetic moment, $9.274\times10^{-24}$ A·m².`, sec: 's8' },
    '28.28': { tex: R`\vec M = \frac{\vec\mu_{\text{total}}}{V}`, desc: R`Magnetization: magnetic moment per unit volume.`, sec: 's8' },
    '28.29': { tex: R`\vec B = \vec B_0 + \mu_0\vec M`, desc: R`Total field in a magnetized material that fills the space around the source.`, sec: 's8' },
    '28.30': { tex: R`\mu = K_m\mu_0`, desc: R`Permeability of a material; $K_m$ is the relative permeability.`, sec: 's8' },
    '28.31': { tex: R`\chi_m = K_m - 1`, desc: R`Magnetic susceptibility: positive for paramagnetic, negative for diamagnetic materials.`, sec: 's8' },
    '28.32': { tex: R`M = C\frac BT`, desc: R`Curie's law for paramagnetic materials; $C$ is the Curie constant.`, sec: 's8' }
  },
  sections: [
{ id: 's1', title: '28.1 Magnetic field of a moving charge', pages: '918–921', html: R`
<p>A moving point charge creates a magnetic field. Its magnitude is proportional to $|q|$ and $v$ and falls off as $1/r^2$, like Coulomb's law, but it also depends on direction (Notes p.69):</p>
@@E:28.1@@
@@E:28.2@@
<p>$\vec B$ is perpendicular to both $\vec v$ and $\hat r$; it is zero along the line of motion. The field lines are circles around the line of motion.</p>
@@E:28.3@@
@@E:28.4@@
<div class="box ex"><p><b>Example 28.1 (Book p.920):</b> two protons moving parallel to the $x$-axis in opposite directions: the ratio of magnetic to electric force is $v^2/c^2$, tiny unless the speeds approach the speed of light.</p></div>
` },
{ id: 's2', title: '28.2 Magnetic field of a current element', pages: '921–923', html: R`
<p>A current is many moving charges. The segment $d\vec l$ contains $nA\,dl$ charges, so replace $q\vec v$ with $I\,d\vec l$:</p>
@@E:28.5@@
@@E:28.6@@
@@E:28.7@@
<div class="box tip"><p><b>Strategy (Notes p.69–73):</b> choose an element $d\vec l$, find $\hat r$ toward the field point and $r$, evaluate $d\vec l\times\hat r$ (its direction is often the same for every element), then integrate. Use symmetry to cancel components.</p></div>
` },
{ id: 's3', title: '28.3 Magnetic field of a straight current-carrying conductor', pages: '923–926', html: R`
<p>For a straight segment from $-a$ to $a$ on the $y$ axis and a point at distance $x$, every $d\vec l\times\hat r$ points the same way, and integration gives (Notes p.70):</p>
@@E:28.8@@
<div class="box"><p>General form (Notes p.70): $B = \dfrac{\mu_0I}{4\pi x}(\cos\theta_1 - \cos\theta_2)$, using the angles between the wire and the lines to its two ends. A <b>semi-infinite</b> wire ending at the foot of the perpendicular gives half the infinite-wire field (Notes p.71).</p></div>
<p>For an infinitely long wire ($a\to\infty$):</p>
@@E:28.9@@
<p>The field lines are circles around the wire: grasp the wire with your right thumb along $I$; your fingers curl along $\vec B$.</p>
@@E:28.10@@
<div class="box ex"><p><b>Example 28.4 (Book p.925):</b> two long parallel wires: add the two fields as vectors at each point, each one tangent to a circle around its own wire.</p></div>
` },
{ id: 's4', title: '28.4 Force between parallel conductors', pages: '926–927', html: R`
<p>Wire 1 creates $B = \mu_0I/2\pi r$ at wire 2; the force on a length $L$ of wire 2 is $F = I'LB$ (Notes p.75):</p>
@@E:28.11@@
<div class="box"><p><b>Parallel currents attract; antiparallel currents repel.</b> (Opposite to the rule for charges!)</p>
<p>The <b>ampere</b> was defined this way: two parallel wires 1 m apart carrying 1 A each attract with $2\times10^{-7}$ N per meter.</p></div>
<div class="box ex"><p><b>Example 28.5 (Book p.927):</b> two superconducting wires 4.5 mm apart carrying 15,000 A in opposite directions: $F/L = \dfrac{\mu_0I^2}{2\pi r} = 1.0\times10^4$ N/m, repulsive.</p></div>
` },
{ id: 's5', title: '28.5 Magnetic field of a circular current loop', pages: '927–930', html: R`
<p>Loop of radius $a$ in the $yz$-plane, point $P$ on the $x$ axis. Each element is perpendicular to $\hat r$ (Notes p.72):</p>
@@E:28.12@@
@@E:28.13@@
@@E:28.14@@
<p>The $y$ (perpendicular) components cancel in pairs; the axial components add, and $\oint dl = 2\pi a$:</p>
@@E:28.15@@
@@E:28.16@@
@@E:28.17@@
<div class="box tip"><p><b>Arc at its center (Notes p.73):</b> an arc of angle $\theta$ (radians) and radius $R$ gives $B = \dfrac{\mu_0I\theta}{4\pi R}$. Straight wires pointing radially at the center contribute nothing, since $d\vec l\parallel\hat r$.</p></div>
<p>Far from the loop ($x\gg a$), $B\approx\dfrac{\mu_0}{2\pi}\dfrac{\mu}{x^3}$ with $\mu = I\pi a^2$: a <b>magnetic dipole</b> field.</p>
<div class="box ex"><p><b>Example 28.6 (Book p.929):</b> a coil of $N$ turns: the field on the axis is $N$ times the single-loop field.</p></div>
` },
{ id: 's6', title: "28.6 Ampere's law", pages: '930–933', html: R`
<p>Gauss's law relates the flux of $\vec E$ to charge. Ampere's law relates the <b>line integral</b> of $\vec B$ around a closed path to the <b>current</b> through it (Notes p.76).</p>
@@E:28.18@@
@@E:28.19@@
@@E:28.20@@
<div class="box"><ul>
<li>Curl the fingers of your right hand along the path; currents along your thumb count positive.</li>
<li>Currents outside the path change $\vec B$ on the path but not the integral.</li>
<li>$\oint\vec B\cdot d\vec l = 0$ does <b>not</b> mean $\vec B = 0$ everywhere on the path.</li>
<li>This form holds for steady currents; Chapter 29 adds the displacement current.</li>
</ul></div>
` },
{ id: 's7', title: "28.7 Applications of Ampere's law", pages: '933–937', html: R`
<p>Like Gauss's law, Ampere's law gives $B$ easily only with enough symmetry. Choose a path on which $B$ is constant and parallel to $d\vec l$ (or perpendicular, giving zero).</p>
<h3>Long straight wire (Example 28.7, Book p.934; Notes p.77)</h3>
<p>Circle of radius $r$: $B(2\pi r) = \mu_0I$, giving @@e:28.9@@ again.</p>
<h3>Long cylindrical conductor (Example 28.8, Book p.934; Notes p.78)</h3>
<p>Uniform current density: inside, $I_{\text{encl}} = I r^2/R^2$:</p>
@@E:28.21@@
@@E:28.22@@
<h3>Solenoid (Example 28.9, Book p.935; Notes p.81)</h3>
<p>A rectangular path with one side of length $L$ inside: only that side contributes, and it encloses $nLI$ of current:</p>
@@E:28.23@@
<h3>Toroidal solenoid (Example 28.10, Book p.936; Notes p.82)</h3>
<p>A circle of radius $r$ inside the core encloses $NI$:</p>
@@E:28.24@@
<div class="box tip"><p><b>Infinite current sheet</b> with surface current density $J_s$ (current per unit width): $B = \mu_0J_s/2$ on each side, parallel to the sheet (Notes p.80).</p></div>
` },
{ id: 's8', title: '28.8 Magnetic materials', pages: '937–942', html: R`
<p>An orbiting electron is a tiny current loop:</p>
@@E:28.25@@
@@E:28.26@@
@@E:28.27@@
<p>Electrons also have <b>spin</b> magnetic moments of about one Bohr magneton. The net moment of the atoms determines the material's behavior.</p>
@@E:28.28@@
@@E:28.29@@
@@E:28.30@@
@@E:28.31@@
<div class="box"><ul>
<li><b>Paramagnetic</b> ($\chi_m$ small, positive): atoms have moments that partly align with $\vec B$ and are weakly attracted. Alignment drops with temperature: @@e:28.32@@.</li>
<li><b>Diamagnetic</b> ($\chi_m$ small, negative): no net atomic moment; an induced moment opposes $\vec B$, giving weak repulsion.</li>
<li><b>Ferromagnetic</b> (iron, nickel, cobalt): $K_m$ from thousands up to $10^5$. Domains align strongly and can stay aligned (permanent magnets). The $B$–$H$ curve shows <b>hysteresis</b>.</li>
</ul></div>
@@E:28.32@@
` }
  ],
  problems: []
};
})();
