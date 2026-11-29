/* PHYS 201 · Chapter 27 problems: 6 selected from Serway 9e Chapter 29, warm-up → hard, one per type. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_27;
const P = ch.problems;

P.push({ n: 13, level: 'Example', topic: 'Circular motion in a uniform B', sec: 'Section 29.2 Motion of a Charged Particle in a Uniform Magnetic Field',
q: R`An electron moves in a circular path perpendicular to a uniform magnetic field with a magnitude of 2.00 mT. If the speed of the electron is $1.50\times10^7$ m/s, determine (a) the radius of the circular path and (b) the time interval required to complete one revolution.`,
sol: meth(R`Method: $|q|vB = mv^2/r$, from the circular-motion page in the notes @@n:64@@.`) +
st('@@n:64@@ @@k:27.11@@', R`(a) $r = \dfrac{mv}{|q|B} = \dfrac{(9.11\times10^{-31})(1.50\times10^7)}{(1.60\times10^{-19})(2.00\times10^{-3})} = 4.27\times10^{-2}$ m = 4.27 cm.`) +
st('@@n:64@@ @@k:27.12@@', R`(b) $T = \dfrac{2\pi r}{v} = \dfrac{2\pi m}{|q|B} = \dfrac{2\pi(9.11\times10^{-31})}{(1.60\times10^{-19})(2.00\times10^{-3})} = 1.79\times10^{-8}$ s. It does not depend on the speed.`) +
ans(R`(a) 4.27 cm &nbsp; (b) 17.9 ns`) });

P.push({ n: 25, level: 'Medium', topic: 'Velocity selector + mass spectrometer', sec: 'Section 29.3 Applications Involving Charged Particles Moving in a Magnetic Field',
q: R`Consider the mass spectrometer shown schematically in Figure 29.14. The magnitude of the electric field between the plates of the velocity selector is $2.50\times10^3$ V/m, and the magnetic field in both the velocity selector and the deflection chamber has a magnitude of 0.0350 T. Calculate the radius of the path for a singly charged ion having a mass $m = 2.18\times10^{-26}$ kg.`,
sol: meth(R`Method: the velocity selector from the notes passes only $v = E/B$ @@n:63@@; then the circle radius $r = mv/qB$ @@n:64@@.`) +
st('@@n:63@@ @@k:27.13@@', R`Selected speed: $qE = qvB\Rightarrow v = \dfrac EB = \dfrac{2.50\times10^3}{0.0350} = 7.14\times10^4$ m/s.`) +
st('@@n:64@@ @@k:27.11@@', R`In the deflection chamber: $r = \dfrac{mv}{qB} = \dfrac{(2.18\times10^{-26})(7.14\times10^4)}{(1.60\times10^{-19})(0.0350)} = 0.278$ m.`) +
ans(R`$r = 0.278$ m`) });

P.push({ n: 39, level: 'Example', topic: 'Force on a straight wire (levitation)', sec: 'Section 29.4 Magnetic Force Acting on a Current-Carrying Conductor',
q: R`A wire having a mass per unit length of 0.500 g/cm carries a 2.00-A current horizontally to the south. What are (a) the direction and (b) the magnitude of the minimum magnetic field needed to lift this wire vertically upward?`,
sol: meth(R`Method: force on a straight wire $\vec F = I\vec L\times\vec B$ @@n:65@@; minimum $B$ means $\vec B\perp\vec L$.`) +
st('@@n:65@@ @@k:27.19@@', R`(a) Axes: east $=\hat\imath$, north $=\hat\jmath$, up $=\hat k$. $\vec L$ points south ($-\hat\jmath$) and the force must be up ($+\hat k$). $(-\hat\jmath)\times\hat\imath = \hat k$, so $\vec B$ points <b>east</b>.`) +
st('@@k:27.17@@', R`(b) Per unit length: $ILB = mg \Rightarrow B = \dfrac{(m/L)g}{I} = \dfrac{(0.0500\ \text{kg/m})(9.80)}{2.00} = 0.245$ T.`) +
ans(R`(a) toward the east &nbsp; (b) 0.245 T`) });

P.push({ n: 51, level: 'Medium', topic: 'Torque on a coil', sec: 'Section 29.5 Torque on a Current Loop in a Uniform Magnetic Field', fig: 'S29-51.jpg',
q: R`A rectangular coil consists of $N = 100$ closely wrapped turns and has dimensions $a = 0.400$ m and $b = 0.300$ m. The coil is hinged along the $y$ axis, and its plane makes an angle $\theta = 30.0^\circ$ with the $x$ axis (Fig. P29.51). (a) What is the magnitude of the torque exerted on the coil by a uniform magnetic field $B = 0.800$ T directed in the positive $x$ direction when the current is $I = 1.20$ A in the direction shown? (b) What is the expected direction of rotation of the coil?`,
sol: meth(R`Method: torque on a loop $\vec\tau = \vec\mu\times\vec B$, $\mu = NIA$, from the magnetic-torque page in the notes @@n:68@@.`) +
st('@@n:68@@ @@k:27.24@@', R`$\mu = NIab = (100)(1.20)(0.400)(0.300) = 14.4$ A·m².`) +
st('', R`The plane of the coil is at $30^\circ$ to $\vec B$, so its normal $\vec\mu$ is at $\phi = 90^\circ - 30^\circ = 60^\circ$ to $\vec B$.`) +
st('@@k:27.28@@', R`(a) $\tau = \mu B\sin\phi = (14.4)(0.800)\sin60^\circ = 9.98$ N·m.`) +
st('@@k:27.26@@', R`(b) The torque turns $\vec\mu$ toward $\vec B$ (+x), which means the coil rotates about the hinge ($y$ axis) toward the orientation where its plane is perpendicular to $x$. Seen from above (from $+y$), this is a <b>clockwise</b> rotation.`) +
ans(R`(a) 9.98 N·m &nbsp; (b) clockwise as seen from above (from $+y$)`) });

P.push({ n: 54, level: 'Medium', topic: 'Hall effect', sec: 'Section 29.6 The Hall Effect',
q: R`A Hall-effect probe operates with a 120-mA current. When the probe is placed in a uniform magnetic field of magnitude 0.0800 T, it produces a Hall voltage of 0.700 $\mu$V. (a) When it is used to measure an unknown magnetic field, the Hall voltage is 0.330 $\mu$V. What is the magnitude of the unknown field? (b) The thickness of the probe in the direction of $\vec B$ is 2.00 mm. Find the density of the charge carriers, each of which has charge of magnitude $e$.`,
sol: meth(R`Method: Hall voltage $V_H = \dfrac{IB}{nqt}$ (Book Section 27.9; the Hall effect is not in the notes).`) +
st('@@k:27.30@@', R`(a) For a given probe and current, $V_H\propto B$: $B = 0.0800\times\dfrac{0.330}{0.700} = 0.0377$ T.`) +
st('@@k:27.30@@', R`(b) $n = \dfrac{IB}{qtV_H} = \dfrac{(0.120)(0.0800)}{(1.60\times10^{-19})(2.00\times10^{-3})(0.700\times10^{-6})} = 4.29\times10^{25}$ m⁻³.`) +
ans(R`(a) 0.0377 T (37.7 mT) &nbsp; (b) $4.29\times10^{25}$ m⁻³`) });

P.push({ n: 78, level: 'Hard', topic: 'Deflection by a field region of finite width', sec: 'Challenge Problems', fig: 'S29-78.jpg',
q: R`Protons having a kinetic energy of 5.00 MeV ($1\ \text{eV} = 1.60\times10^{-19}$ J) are moving in the positive $x$ direction and enter a magnetic field $\vec B = 0.0500\hat k$ T directed out of the plane of the page and extending from $x = 0$ to $x = 1.00$ m as shown in Figure P29.78. (a) Ignoring relativistic effects, find the angle $\alpha$ between the initial velocity vector of the proton beam and the velocity vector after the beam emerges from the field. (b) Calculate the $y$ component of the protons' momenta as they leave the magnetic field.`,
sol: meth(R`Method: the speed is constant and the path inside the field is a circular arc with $r = mv/qB$ @@n:64@@. Geometry of the arc gives the exit angle.`) +
st('@@n:64@@', R`Speed: $v = \sqrt{\dfrac{2K}{m}} = \sqrt{\dfrac{2(5.00\times10^6)(1.60\times10^{-19})}{1.67\times10^{-27}}} = 3.09\times10^7$ m/s.`) +
st('@@k:27.11@@', R`Radius: $r = \dfrac{mv}{eB} = \dfrac{(1.67\times10^{-27})(3.09\times10^7)}{(1.60\times10^{-19})(0.0500)} = 6.46$ m.`) +
st('@@k:27.2@@', R`Direction: $\vec F = e\,v\hat\imath\times B\hat k = -evB\,\hat\jmath$, so the beam curves toward $-y$ (as in the figure). The circle's center is at $(0, -r)$.`) +
st('', R`(a) The proton leaves at $x = 1.00$ m. On the arc, the velocity has turned through the same angle as the radius: $\sin\alpha = \dfrac{x}{r} = \dfrac{1.00}{6.46}$, so $\alpha = 8.90^\circ$.`) +
st('', R`(b) $p_y = -mv\sin\alpha = -(1.67\times10^{-27})(3.09\times10^7)(0.155) = -8.00\times10^{-21}$ kg·m/s.`) +
ans(R`(a) $\alpha = 8.90^\circ$ (below the $x$ axis) &nbsp; (b) $p_y = -8.00\times10^{-21}$ kg·m/s`) });

window.SITE.add(ch);
})();
