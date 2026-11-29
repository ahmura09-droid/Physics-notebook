/* PHYS 201 · Chapter 27. Theory: Young & Freedman 15e, Ch. 27 (pp. 878–906). Problems: Serway & Jewett 9e, Ch. 29.
   Solution sources: "Phys 201 genel not" pp. 62–68 (Notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_27 = {
  course: 'p201', id: '27',
  title: 'Magnetic Field and Magnetic Forces',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 27 (pp. 878–906). Problems: Serway & Jewett 9e, Chapter 29 "Magnetic Fields".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 29, from a warm-up example to a hard problem, one per problem type',
  problemBook: 'Serway 29',
  pfx: '29.',
  equations: {
    '27.1': { tex: R`F = |q|v_\perp B = |q|vB\sin\phi`, desc: R`Magnitude of the magnetic force on a charge $q$ moving with speed $v$ at angle $\phi$ to $\vec B$.`, sec: 's2' },
    '27.2': { tex: R`\vec F = q\vec v\times\vec B`, desc: R`Magnetic force on a moving charge: perpendicular to both $\vec v$ and $\vec B$ (right-hand rule; reversed for $q\lt 0$).`, sec: 's2' },
    '27.3': { tex: R`F = |q|vB_\perp`, desc: R`Same magnitude using the component of $\vec B$ perpendicular to $\vec v$.`, sec: 's2' },
    '27.4': { tex: R`\vec F = q(\vec E + \vec v\times\vec B)`, desc: R`Total (Lorentz) force when both electric and magnetic fields are present.`, sec: 's2' },
    '27.5': { tex: R`d\Phi_B = B_\perp\,dA = B\cos\phi\,dA = \vec B\cdot d\vec A`, desc: R`Magnetic flux through an area element.`, sec: 's3' },
    '27.6': { tex: R`\Phi_B = \int B\cos\phi\,dA = \int B_\perp\,dA = \int\vec B\cdot d\vec A`, desc: R`Magnetic flux through a surface. Unit: weber, 1 Wb = 1 T·m².`, sec: 's3' },
    '27.7': { tex: R`\Phi_B = B_\perp A = BA\cos\phi`, desc: R`Flux of a uniform field through a flat area $A$.`, sec: 's3' },
    '27.8': { tex: R`\oint\vec B\cdot d\vec A = 0`, desc: R`<b>Gauss's law for magnetism:</b> the total magnetic flux through any closed surface is zero, because there are no magnetic monopoles.`, sec: 's3' },
    '27.9': { tex: R`B = \frac{d\Phi_B}{dA_\perp}`, desc: R`Magnetic field as flux per unit perpendicular area ("flux density"): 1 T = 1 Wb/m².`, sec: 's3' },
    '27.10': { tex: R`F = |q|vB = m\frac{v^2}{R}`, desc: R`Newton's second law for a charge moving perpendicular to a uniform $\vec B$ (uniform circular motion).`, sec: 's4' },
    '27.11': { tex: R`R = \frac{mv}{|q|B}`, desc: R`Radius of the circular orbit.`, sec: 's4' },
    '27.12': { tex: R`\omega = \frac{v}{R} = \frac{|q|B}{m}`, desc: R`Angular speed (cyclotron frequency): independent of the speed and the radius.`, sec: 's4' },
    '27.13': { tex: R`v = \frac{E}{B}`, desc: R`Velocity selector: crossed $\vec E$ and $\vec B$ fields pass only particles with this speed undeflected.`, sec: 's5' },
    '27.14': { tex: R`\tfrac12mv^2 = eV\qquad v = \sqrt{\frac{2eV}{m}}`, desc: R`Speed of an electron accelerated from rest through a potential difference $V$.`, sec: 's5' },
    '27.15': { tex: R`\frac Em = \frac{E^2}{2VB^2}`, desc: R`Thomson's $e/m$ measurement: velocity selector combined with the accelerating voltage.`, sec: 's5' },
    '27.16': { tex: R`F = (nAl)(qv_dB) = (nqv_dA)(lB)`, desc: R`Total force on the moving charges in a straight segment of length $l$ perpendicular to $\vec B$.`, sec: 's6' },
    '27.17': { tex: R`F = IlB`, desc: R`Force on a straight wire perpendicular to a uniform field.`, sec: 's6' },
    '27.18': { tex: R`F = IlB_\perp = IlB\sin\phi`, desc: R`Force on a straight wire at angle $\phi$ to the field.`, sec: 's6' },
    '27.19': { tex: R`\vec F = I\vec l\times\vec B`, desc: R`Magnetic force on a straight wire segment; $\vec l$ points along the current.`, sec: 's6' },
    '27.20': { tex: R`d\vec F = I\,d\vec l\times\vec B`, desc: R`Force on an infinitesimal segment; integrate for a curved wire or a nonuniform field.`, sec: 's6' },
    '27.21': { tex: R`F = IaB`, desc: R`Force on a side of length $a$ of a rectangular loop that is perpendicular to $\vec B$.`, sec: 's7' },
    '27.22': { tex: R`\tau = 2F\,\tfrac b2\sin\phi = (IBa)(b\sin\phi)`, desc: R`Torque on a rectangular loop (sides $a$, $b$); $\phi$ is the angle between the normal and $\vec B$.`, sec: 's7' },
    '27.23': { tex: R`\tau = IBA\sin\phi`, desc: R`Magnitude of the torque on a current loop of area $A$.`, sec: 's7' },
    '27.24': { tex: R`\mu = IA`, desc: R`Magnetic dipole moment of a loop. Direction: normal to the loop, by the right-hand rule. Unit: A·m².`, sec: 's7' },
    '27.25': { tex: R`\tau = \mu B\sin\phi`, desc: R`Torque magnitude in terms of the magnetic moment.`, sec: 's7' },
    '27.26': { tex: R`\vec\tau = \vec\mu\times\vec B`, desc: R`Vector torque on a magnetic dipole; it turns $\vec\mu$ toward $\vec B$. Compare $\vec\tau = \vec p\times\vec E$.`, sec: 's7' },
    '27.27': { tex: R`U = -\vec\mu\cdot\vec B = -\mu B\cos\phi`, desc: R`Potential energy of a magnetic dipole; minimum when $\vec\mu$ is parallel to $\vec B$.`, sec: 's7' },
    '27.28': { tex: R`\tau = NIAB\sin\phi`, desc: R`Torque on a coil (or solenoid) of $N$ turns: $\mu = NIA$.`, sec: 's7' },
    '27.29': { tex: R`V_{ab} = \mathcal{E} + Ir`, desc: R`Dc motor: the terminal voltage equals the induced (back) emf plus the drop in the rotor's resistance.`, sec: 's8' },
    '27.30': { tex: R`nq = \frac{-J_xB_y}{E_z}`, desc: R`Hall effect: the sign and density of the charge carriers from the measured transverse field $E_z$.`, sec: 's9' }
  },
  sections: [
{ id: 's1', title: '27.1 Magnetism', pages: '878–880', html: R`
<p>Every magnet has a north (N) and a south (S) pole. Like poles repel, unlike poles attract. A compass needle points along the earth's field, whose "north" geographic pole is near a magnetic S pole.</p>
<div class="box"><p><b>No magnetic monopoles:</b> breaking a magnet gives two smaller magnets, each with N and S poles. Isolated poles have never been observed (Notes p.62).</p>
<p>Oersted (1820) found that a current deflects a compass. All magnetic fields come from <b>moving charges</b>: currents in wires or the motion and spin of electrons in atoms.</p></div>
<ul><li>A moving charge or current creates a magnetic field (Chapter 28).</li><li>The magnetic field exerts a force on any other moving charge or current (this chapter).</li></ul>
` },
{ id: 's2', title: '27.2 Magnetic field', pages: '880–884', html: R`
<p>The magnetic force on a moving charge is proportional to $|q|$, $v$ and $B$, and depends on the direction of motion: it is zero along $\vec B$ and maximum perpendicular to it.</p>
@@E:27.1@@
@@E:27.2@@
@@E:27.3@@
<p>The SI unit of $B$ is the <b>tesla</b>: 1 T = 1 N/(A·m). The gauss is $10^{-4}$ T. The earth's field is about $0.5\times10^{-4}$ T.</p>
<div class="box tip"><p><b>Right-hand rule:</b> point your fingers along $\vec v$, curl them toward $\vec B$; your thumb gives $\vec F$ for a positive charge. For a negative charge, reverse it.</p></div>
<p>With both fields present:</p>
@@E:27.4@@
<div class="box ex"><p><b>Example 27.1 (Book p.883):</b> a proton beam at $3.0\times10^5$ m/s through a 2.0 T field at $30^\circ$: $F = qvB\sin30^\circ = 4.8\times10^{-14}$ N, perpendicular to both.</p></div>
` },
{ id: 's3', title: '27.3 Magnetic field lines and magnetic flux', pages: '884–888', html: R`
<p>Magnetic field lines are drawn tangent to $\vec B$, closer together where the field is stronger. They are <b>not</b> lines of force: the force is perpendicular to them. Magnetic field lines have no ends: they form closed loops.</p>
@@E:27.5@@
@@E:27.6@@
@@E:27.7@@
@@E:27.8@@
@@E:27.9@@
<div class="box"><p>Compare with Gauss's law for $\vec E$: $\oint\vec E\cdot d\vec A = Q/\epsilon_0$. For $\vec B$ the right-hand side is always zero, because there is no magnetic charge (Notes p.82).</p></div>
<div class="box ex"><p><b>Example 27.2 (Book p.887):</b> flux through a flat area tilted in a uniform field: $\Phi_B = BA\cos\phi$, using the angle between $\vec B$ and the normal.</p></div>
` },
{ id: 's4', title: '27.4 Motion of charged particles in a magnetic field', pages: '888–891', html: R`
<p>The magnetic force is always perpendicular to $\vec v$, so it <b>does no work</b>: speed and kinetic energy stay constant (Notes p.64). In a uniform field with $\vec v\perp\vec B$ the particle moves in a circle:</p>
@@E:27.10@@
@@E:27.11@@
@@E:27.12@@
<p>Period $T = 2\pi m/|q|B$: faster particles move on bigger circles in the same time.</p>
<p>If $\vec v$ has a component along $\vec B$, that component is unchanged, and the motion is a <b>helix</b>.</p>
<div class="box ex"><p><b>Example 27.4 (Book p.890):</b> a proton in a 0.500 T field along $x$ with $v_x = 1.50\times10^5$ m/s and a perpendicular component moves on a helix: the radius comes from $v_\perp$, the pitch from $v_x T$.</p></div>
<p>In a nonuniform field, particles can be trapped in a "magnetic bottle"; the earth's Van Allen belts work this way.</p>
` },
{ id: 's5', title: '27.5 Applications of motion of charged particles', pages: '891–893', html: R`
<h3>Velocity selector</h3>
<p>Crossed fields: the electric force $qE$ and magnetic force $qvB$ point opposite ways. They cancel only for one speed (Notes p.63):</p>
@@E:27.13@@
<h3>Thomson's e/m experiment</h3>
@@E:27.14@@
@@E:27.15@@
<h3>Mass spectrometer</h3>
<p>Ions from a velocity selector enter a region of field $B'$ and move in semicircles of radius $R = mv/|q|B'$. Since $v = E/B$ is known, measuring $R$ gives the mass: $m = R|q|BB'/E$. Isotopes separate.</p>
` },
{ id: 's6', title: '27.6 Magnetic force on a current-carrying conductor', pages: '893–897', html: R`
<p>Add up the forces on the moving charges in a segment of length $l$ (Notes p.65):</p>
@@E:27.16@@
@@E:27.17@@
@@E:27.18@@
@@E:27.19@@
@@E:27.20@@
<div class="box"><p><b>Uniform field, any wire shape (Notes p.67):</b> $\vec F = I\left(\int d\vec l\right)\times\vec B = I\vec L\times\vec B$, where $\vec L$ goes straight from the start to the end of the wire. For a <b>closed loop</b> in a uniform field, $\vec L = 0$, so the net force is <b>zero</b>.</p></div>
<div class="box ex"><p><b>Example 27.7 (Book p.895):</b> 50.0 A west to east, field 1.20 T toward the northeast: $F/l = IB\sin45^\circ = 42.4$ N/m, vertical.</p>
<p><b>Example 27.8 (Book p.896):</b> a semicircle of radius $R$ plus two straight pieces: the total force is $2IRB$, the same as a straight wire across the ends.</p></div>
` },
{ id: 's7', title: '27.7 Force and torque on a current loop', pages: '897–902', html: R`
<p>A rectangular loop (sides $a$, $b$) in a uniform field: the net force is zero, but the forces on the two sides of length $a$ form a couple (Notes p.68):</p>
@@E:27.21@@
@@E:27.22@@
@@E:27.23@@
@@E:27.24@@
@@E:27.25@@
@@E:27.26@@
@@E:27.27@@
@@E:27.28@@
<div class="box tip"><p>These results hold for a planar loop of <b>any shape</b>. The analogy with the electric dipole is exact: $\vec\tau = \vec p\times\vec E$, $U = -\vec p\cdot\vec E$.</p></div>
<div class="box ex"><p><b>Example 27.9 (Book p.900):</b> a 30-turn coil of radius 0.0500 m, current 5.00 A, in a 1.20 T horizontal field: $\mu = NI\pi r^2 = 1.18$ A·m², maximum torque $\mu B = 1.41$ N·m.</p></div>
<p>Atoms behave like tiny current loops. In a <b>paramagnetic</b> or <b>ferromagnetic</b> material, the atomic moments line up with an applied field, so a magnet attracts iron.</p>
` },
{ id: 's8', title: '27.8 The direct-current motor', pages: '902–904', html: R`
<p>A coil (rotor) in a magnetic field feels a torque. A <b>commutator</b> reverses the current every half turn so that the torque always acts in the same direction, and the rotor keeps turning.</p>
<p>As it turns, the rotor generates an induced emf (a "back emf", Chapter 29) that opposes the current. The terminal voltage is:</p>
@@E:27.29@@
<div class="box ex"><p><b>Example 27.11 (Book p.903):</b> a series motor: input power $V_{ab}I$; mechanical output $\mathcal{E}I$; losses $I^2r$ in the windings.</p></div>
` },
{ id: 's9', title: '27.9 The Hall effect', pages: '904–906', html: R`
<p>A current $J_x$ in a strip with a field $B_y$: the magnetic force pushes the carriers toward one face, where they pile up and create a transverse field $E_z$. In steady state the electric force cancels the magnetic force: $qE_z + qv_dB_y = 0$. With $J_x = nqv_d$:</p>
@@E:27.30@@
<p>The <b>sign</b> of the Hall voltage shows whether the carriers are positive or negative, and its magnitude gives their density. For a strip of thickness $t$ (along $\vec B$): $V_H = \dfrac{IB}{nqt}$. Hall probes are used to measure $B$.</p>
<div class="box ex"><p><b>Example 27.12 (Book p.905):</b> a copper strip in 0.40 T carrying 75 A gives a Hall voltage of 0.81 mV, from which $n$ for copper is found. The carriers turn out to be negative (electrons).</p></div>
` }
  ],
  problems: []
};
})();
