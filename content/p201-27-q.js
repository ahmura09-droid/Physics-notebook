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

/* Problems assigned in class (added). */
P.push({ n: 'qq4', label: 'Quick Quiz 29.4', level: 'Example', topic: 'Torque and force on loops in a uniform field', sec: 'Section 29.5 Torque on a Current Loop in a Uniform Magnetic Field', fig: 'S29-QQ4.jpg',
q: R`(i) Rank the magnitudes of the torques acting on the rectangular loops (a), (b), and (c) shown edge-on in Figure 29.24 from highest to lowest. All loops are identical and carry the same current. (ii) Rank the magnitudes of the net forces acting on the rectangular loops shown in Figure 29.24 from highest to lowest.`,
sol: meth(R`Method: $\tau = \mu B\sin\theta$ with $\theta$ the angle between $\vec\mu$ (normal to the loop) and $\vec B$; in a uniform field the forces on opposite sides cancel @@n:68@@.`) +
st('@@n:68@@ @@k:27.25@@', R`(a) The loop's plane is perpendicular to $\vec B$, so $\vec\mu\parallel\vec B$: $\theta = 0$, $\tau = 0$. (c) The plane contains $\vec B$, so $\vec\mu\perp\vec B$: $\theta = 90^\circ$, $\tau = \mu B$ (largest). (b) In between.`) +
st('@@n:65@@ @@k:27.19@@', R`(ii) In a uniform field the forces $I\vec L\times\vec B$ on opposite sides of a closed loop are equal and opposite: the net force is zero for all three.`) +
ans(R`(i) (c), (b), (a) &nbsp; (ii) all equal (zero)`) });

P.push({ n: 2, level: 'Example', topic: 'Direction of the magnetic force', sec: 'Section 29.1 Analysis Model: Particle in a Field (Magnetic)', fig: 'S29-2.jpg',
q: R`Determine the initial direction of the deflection of charged particles as they enter the magnetic fields shown in Figure P29.2.`,
sol: meth(R`Method: $\vec F = q\vec v\times\vec B$ (right-hand rule), with the sign of $q$ @@n:63@@. Axes: $\hat\imath$ right, $\hat\jmath$ up the page, $\hat k$ out of the page.`) +
st('@@n:63@@ @@k:27.2@@', R`(a) $+q$, $\vec v$ right, $\vec B$ into the page: $\hat\imath\times(-\hat k) = +\hat\jmath$: up.`) +
st('@@k:27.2@@', R`(b) Electron, $\vec v$ left, $\vec B$ up: $(-\hat\imath)\times\hat\jmath = -\hat k$; the negative charge reverses it: $+\hat k$, out of the page.`) +
st('@@k:27.1@@', R`(c) $\vec v$ antiparallel to $\vec B$: $\sin180^\circ = 0$, no force, no deflection.`) +
st('@@k:27.2@@', R`(d) $+q$, $\vec v$ up, $\vec B$ up-right at 45°: $\hat\jmath\times\dfrac{\hat\imath + \hat\jmath}{\sqrt2} = -\dfrac{\hat k}{\sqrt2}$: into the page.`) +
ans(R`(a) up &nbsp; (b) out of the page &nbsp; (c) no deflection &nbsp; (d) into the page`) });

P.push({ n: 3, level: 'Example', topic: 'Direction of B from F and v', sec: 'Section 29.1 Analysis Model: Particle in a Field (Magnetic)', fig: 'S29-3.jpg',
q: R`Find the direction of the magnetic field acting on a positively charged particle moving in the various situations shown in Figure P29.3 if the direction of the magnetic force acting on it is as indicated.`,
sol: meth(R`Method: $\vec F = q\vec v\times\vec B$ is perpendicular to both $\vec v$ and $\vec B$; try the directions perpendicular to $\vec F$ and $\vec v$ @@n:63@@. (Only the part of $\vec B$ perpendicular to $\vec v$ can be found.)`) +
st('@@n:63@@ @@k:27.2@@', R`(a) $\vec v = \hat\imath$, $\vec F = \hat\jmath$: $\hat\imath\times(-\hat k) = \hat\jmath$, so $\vec B$ is into the page.`) +
st('@@k:27.2@@', R`(b) $\vec v = \hat k$ (out), $\vec F = \hat\jmath$: $\hat k\times\hat\imath = \hat\jmath$, so $\vec B$ points to the right.`) +
st('@@k:27.2@@', R`(c) $\vec v = -\hat k$ (in), $\vec F = -\hat\imath$: $(-\hat k)\times(-\hat\jmath) = -\hat\imath$, so $\vec B$ points toward the bottom of the page.`) +
ans(R`(a) into the page &nbsp; (b) to the right &nbsp; (c) toward the bottom of the page`) });

P.push({ n: 8, level: 'Example', topic: 'Magnetic force with vectors', sec: 'Section 29.1 Analysis Model: Particle in a Field (Magnetic)',
q: R`A proton moves with a velocity of $\vec v = (2\hat\imath - 4\hat\jmath + \hat k)$ m/s in a region in which the magnetic field is $\vec B = (\hat\imath + 2\hat\jmath - \hat k)$ T. What is the magnitude of the magnetic force this particle experiences?`,
sol: meth(R`Method: $\vec F = q\vec v\times\vec B$ with the cross product as a determinant @@n:63@@.`) +
st('@@n:63@@ @@k:27.2@@', R`$\vec v\times\vec B = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ 2 & -4 & 1\\ 1 & 2 & -1\end{vmatrix} = \hat\imath(4 - 2) - \hat\jmath(-2 - 1) + \hat k(4 + 4) = (2\hat\imath + 3\hat\jmath + 8\hat k)$.`) +
st('', R`$|\vec v\times\vec B| = \sqrt{4 + 9 + 64} = \sqrt{77} = 8.77$ T·m/s, so $F = (1.60\times10^{-19})(8.77) = 1.40\times10^{-18}$ N.`) +
ans(R`$F = 1.40\times10^{-18}$ N`) });

P.push({ n: 22, level: 'Medium', topic: 'Electron turning around in a field region', sec: 'Section 29.2 Motion of a Charged Particle in a Uniform Magnetic Field', fig: 'S29-22.jpg',
q: R`Assume the region to the right of a certain plane contains a uniform magnetic field of magnitude 1.00 mT and the field is zero in the region to the left of the plane as shown in Figure P29.22. An electron, originally traveling perpendicular to the boundary plane, passes into the region of the field. (a) Determine the time interval required for the electron to leave the "field-filled" region, noting that the electron's path is a semicircle. (b) Assuming the maximum depth of penetration into the field is 2.00 cm, find the kinetic energy of the electron.`,
sol: meth(R`Method: circular motion in $\vec B$: $r = mv/eB$ and period $T = 2\pi m/eB$ @@n:64@@.`) +
st('@@n:64@@ @@k:27.12@@', R`(a) A semicircle takes half a period: $t = \dfrac{\pi m}{eB} = \dfrac{\pi(9.11\times10^{-31})}{(1.60\times10^{-19})(1.00\times10^{-3})} = 1.79\times10^{-8}$ s (independent of the speed).`) +
st('@@k:27.11@@', R`(b) Maximum depth = radius, $r = 0.0200$ m: $v = \dfrac{eBr}{m} = \dfrac{(1.60\times10^{-19})(1.00\times10^{-3})(0.0200)}{9.11\times10^{-31}} = 3.51\times10^6$ m/s.`) +
st('', R`$K = \tfrac12mv^2 = \tfrac12(9.11\times10^{-31})(3.51\times10^6)^2 = 5.62\times10^{-18}$ J $= 35.1$ eV.`) +
ans(R`(a) $1.79\times10^{-8}$ s &nbsp; (b) $5.62\times10^{-18}$ J = 35.1 eV`) });

P.push({ n: 29, level: 'Medium', topic: 'Velocity selector for an electron', sec: 'Section 29.3 Applications Involving Charged Particles Moving in a Magnetic Field',
q: R`A velocity selector consists of electric and magnetic fields described by the expressions $\vec E = E\hat k$ and $\vec B = B\hat\jmath$, with $B = 15.0$ mT. Find the value of $E$ such that a 750-eV electron moving in the negative $x$ direction is undeflected.`,
sol: meth(R`Method: undeflected means $q(\vec E + \vec v\times\vec B) = 0$, i.e. $v = E/B$, as for the velocity selector in the notes @@n:63@@.`) +
st('@@k:27.14@@', R`Speed: $v = \sqrt{\dfrac{2K}{m}} = \sqrt{\dfrac{2(750)(1.60\times10^{-19})}{9.11\times10^{-31}}} = 1.62\times10^7$ m/s.`) +
st('@@n:63@@ @@k:27.4@@', R`$\vec E = -\vec v\times\vec B = -(-v\hat\imath)\times(B\hat\jmath) = +vB\,\hat k$. (The charge sign drops out of this condition.)`) +
st('@@k:27.13@@', R`$E = vB = (1.62\times10^7)(0.0150) = 2.43\times10^5$ V/m, along $+\hat k$.`) +
ans(R`$\vec E = +2.43\times10^5\,\hat k$ V/m`) });

P.push({ n: 38, level: 'Medium', topic: 'Rod rolling on current-carrying rails', sec: 'Section 29.4 Magnetic Force Acting on a Current-Carrying Conductor', fig: 'S29-37.jpg',
q: R`<b>Review.</b> A rod of mass $m$ and radius $R$ rests on two parallel rails (Fig. P29.37) that are a distance $d$ apart and have a length $L$. The rod carries a current $I$ in the direction shown and rolls along the rails without slipping. A uniform magnetic field $B$ is directed perpendicular to the rod and the rails. If it starts from rest, what is the speed of the rod as it leaves the rails?`,
sol: meth(R`Method: the magnetic force $IdB$ on the part of the rod between the rails is constant; its work over $L$ becomes translational plus rotational kinetic energy @@n:65@@.`) +
st('@@n:65@@ @@k:27.17@@', R`Force along the rails: $F = IdB$. Work over the length $L$: $W = IdBL$.`) +
st('', R`Rolling without slipping: $\omega = v/R$, and for a solid cylinder $I_{\text{cm}} = \tfrac12mR^2$. $K = \tfrac12mv^2 + \tfrac12\left(\tfrac12mR^2\right)\dfrac{v^2}{R^2} = \tfrac34mv^2$.`) +
st('', R`$IdBL = \tfrac34mv^2\Rightarrow v = \sqrt{\dfrac{4IdBL}{3m}}$.`) +
ans(R`$v = \sqrt{\dfrac{4IdBL}{3m}}$`) });

P.push({ n: 40, level: 'Medium', topic: 'Wire lifted by a magnetic force', sec: 'Section 29.4 Magnetic Force Acting on a Current-Carrying Conductor', fig: 'S29-40.jpg',
q: R`Consider the system pictured in Figure P29.40. A 15.0-cm horizontal wire of mass 15.0 g is placed between two thin, vertical conductors, and a uniform magnetic field acts perpendicular to the page. The wire is free to move vertically without friction on the two vertical conductors. When a 5.00-A current is directed as shown in the figure, the horizontal wire moves upward at constant velocity in the presence of gravity. (a) What forces act on the horizontal wire, and (b) under what condition is the wire able to move upward at constant velocity? (c) Find the magnitude and direction of the minimum magnetic field required to move the wire at constant speed. (d) What happens if the magnetic field exceeds this minimum value?`,
sol: meth(R`Method: constant velocity means zero net force; the magnetic force $I\vec L\times\vec B$ must balance gravity @@n:65@@.`) +
st('', R`(a) Gravity $mg$ downward and the magnetic force $I\vec L\times\vec B$ (upward); no friction.`) +
st('', R`(b) Constant velocity requires zero net force: $ILB = mg$ (the wire must already be moving up).`) +
st('@@n:65@@ @@k:27.17@@', R`(c) $B = \dfrac{mg}{IL} = \dfrac{(0.0150)(9.80)}{(5.00)(0.150)} = 0.196$ T. Current to the left: $(-\hat\imath)\times\vec B = +\hat\jmath$ needs $\vec B = +\hat k$, out of the page.`) +
st('', R`(d) A larger field gives a net upward force, so the wire accelerates upward.`) +
ans(R`(a) gravity down, magnetic force up &nbsp; (b) $ILB = mg$ &nbsp; (c) 0.196 T out of the page &nbsp; (d) the wire accelerates upward`) });

P.push({ n: 42, level: 'Hard', topic: 'Force on a ring above a magnet', sec: 'Section 29.4 Magnetic Force Acting on a Current-Carrying Conductor', fig: 'S29-42.jpg',
q: R`A strong magnet is placed under a horizontal conducting ring of radius $r$ that carries current $I$ as shown in Figure P29.42. If the magnetic field $\vec B$ makes an angle $\theta$ with the vertical at the ring's location, what are (a) the magnitude and (b) the direction of the resultant magnetic force on the ring?`,
sol: meth(R`Method: split $\vec B$ at the ring into a vertical part $B\cos\theta$ and a radial (outward) part $B\sin\theta$, then add $d\vec F = I\,d\vec l\times\vec B$ around the ring @@n:65@@.`) +
st('@@n:65@@ @@k:27.20@@', R`Vertical part: $d\vec l\times B\cos\theta\,\hat k$ is horizontal and radial; around the ring these forces cancel.`) +
st('@@k:27.20@@', R`Radial part: $d\vec l$ (tangent) is perpendicular to it, so each element feels $dF = I\,dl\,B\sin\theta$, all in the same vertical direction.`) +
st('', R`(a) $F = IB\sin\theta\displaystyle\oint dl = 2\pi rIB\sin\theta$.`) +
st('@@k:27.19@@', R`(b) For the current direction shown (clockwise seen from above): at the front of the ring $d\vec l$ points left and the radial field points toward the viewer, and the right-hand rule gives $+\hat k$: up.`) +
ans(R`(a) $F = 2\pi rIB\sin\theta$ &nbsp; (b) vertically upward`) });

P.push({ n: 44, level: 'Medium', topic: 'Forces on the sides of a closed loop on a cube', sec: 'Section 29.4 Magnetic Force Acting on a Current-Carrying Conductor', fig: 'S29-44.jpg',
q: R`In Figure P29.44, the cube is 40.0 cm on each edge. Four straight segments of wire—$ab$, $bc$, $cd$, and $da$—form a closed loop that carries a current $I = 5.00$ A in the direction shown. A uniform magnetic field of magnitude $B = 0.0200$ T is in the positive $y$ direction. Determine the magnetic force vector on (a) $ab$, (b) $bc$, (c) $cd$, and (d) $da$. (e) Explain how you could find the force exerted on the fourth of these segments from the forces on the other three, without further calculation involving the magnetic field.`,
sol: meth(R`Method: $\vec F = I\vec L\times\vec B$ for each straight piece, with $\vec L$ from its start to its end @@n:65@@. Corners: $a = (L, L, 0)$, $b = (L, 0, 0)$, $c = (L, 0, L)$, $d = (0, L, L)$, $L = 0.400$ m; $ILB = (5.00)(0.400)(0.0200) = 0.0400$ N.`) +
st('@@n:65@@ @@k:27.19@@', R`(a) $\vec L_{ab} = -L\hat\jmath\parallel\vec B$: $\vec F = 0$.`) +
st('@@k:27.19@@', R`(b) $\vec L_{bc} = L\hat k$: $\vec F = ILB\,(\hat k\times\hat\jmath) = -0.0400\,\hat\imath$ N.`) +
st('@@k:27.19@@', R`(c) $\vec L_{cd} = -L\hat\imath + L\hat\jmath$: $\vec F = ILB\,(-\hat\imath\times\hat\jmath) = -0.0400\,\hat k$ N.`) +
st('@@k:27.19@@', R`(d) $\vec L_{da} = L\hat\imath - L\hat k$: $\vec F = ILB\,(\hat\imath\times\hat\jmath - \hat k\times\hat\jmath) = (0.0400\,\hat\imath + 0.0400\,\hat k)$ N.`) +
st('', R`(e) The net force on a closed loop in a uniform field is zero, so the fourth force is minus the sum of the other three. ✓ (They add to zero.)`) +
ans(R`(a) 0 &nbsp; (b) $-40.0\,\hat\imath$ mN &nbsp; (c) $-40.0\,\hat k$ mN &nbsp; (d) $(40.0\,\hat\imath + 40.0\,\hat k)$ mN &nbsp; (e) the forces on a closed loop add to zero`) });

P.push({ n: 52, level: 'Hard', topic: 'Torque on a pivoted rectangular loop, piece by piece', sec: 'Section 29.5 Torque on a Current Loop in a Uniform Magnetic Field', fig: 'S29-52.jpg',
q: R`A rectangular loop of wire has dimensions 0.500 m by 0.300 m. The loop is pivoted at the $x$ axis and lies in the $xy$ plane as shown in Figure P29.52. A uniform magnetic field of magnitude 1.50 T is directed at an angle of 40.0° with respect to the $y$ axis with field lines parallel to the $yz$ plane. The loop carries a current of 0.900 A in the direction shown. (Ignore gravitation.) We wish to evaluate the torque on the current loop. (a) What is the direction of the magnetic force exerted on wire segment $ab$? (b) What is the direction of the torque associated with this force about an axis through the origin? (c) What is the direction of the magnetic force exerted on segment $cd$? (d) What is the direction of the torque associated with this force about an axis through the origin? (e) Can the forces examined in parts (a) and (c) combine to cause the loop to rotate around the $x$ axis? (f) Can they affect the motion of the loop in any way? Explain. (g) What is the direction of the magnetic force exerted on segment $bc$? (h) What is the direction of the torque associated with this force about an axis through the origin? (i) What is the torque on segment $ad$ about an axis through the origin? (j) From the point of view of Figure P29.52, once the loop is released from rest at the position shown, will it rotate clockwise or counterclockwise around the $x$ axis? (k) Compute the magnitude of the magnetic moment of the loop. (l) What is the angle between the magnetic moment vector and the magnetic field? (m) Compute the torque on the loop using the results to parts (k) and (l).`,
sol: meth(R`Method: $\vec F = I\vec L\times\vec B$ on each side and $\vec\tau = \vec r\times\vec F$ about the origin; then check with $\vec\tau = \vec\mu\times\vec B$ @@n:65@@ @@n:68@@. Corners: $a = (0,0,0)$, $b = (0, 0.300, 0)$, $c = (0.500, 0.300, 0)$, $d = (0.500, 0, 0)$; the current goes $a\to b\to c\to d\to a$. $\vec B = 1.50(\cos40^\circ\,\hat\jmath + \sin40^\circ\,\hat k) = (1.149\,\hat\jmath + 0.964\,\hat k)$ T.`) +
st('@@n:65@@ @@k:27.19@@', R`(a) $\vec L_{ab} = 0.300\,\hat\jmath$: $\vec F = 0.900(0.300)(0.964)(\hat\jmath\times\hat k) = +0.260\,\hat\imath$ N: in $+x$.`) +
st('', R`(b) Its line of action is at $y = 0.150$ m: $\vec\tau = 0.150\,\hat\jmath\times0.260\,\hat\imath = -0.039\,\hat k$: in $-z$.`) +
st('@@k:27.19@@', R`(c) $\vec L_{cd} = -0.300\,\hat\jmath$: $\vec F = -0.260\,\hat\imath$: in $-x$. (d) $\vec r = (0.500, 0.150, 0)$: $\vec\tau = +0.039\,\hat k$: in $+z$.`) +
st('', R`(e) No: both torques are along $z$, not $x$, and they cancel. (f) No: the forces are equal and opposite along the same line (they only stretch the loop), so they add no net force or torque.`) +
st('@@k:27.19@@', R`(g) $\vec L_{bc} = 0.500\,\hat\imath$: $\vec F = 0.450\,\hat\imath\times(1.149\,\hat\jmath + 0.964\,\hat k) = (-0.434\,\hat\jmath + 0.517\,\hat k)$ N: in the $yz$ plane, up and toward $-y$ (perpendicular to $\vec B$).`) +
st('', R`(h) $\vec r = (0.250, 0.300, 0)$: $\vec\tau = \vec r\times\vec F = (0.155\,\hat\imath - 0.129\,\hat\jmath - 0.109\,\hat k)$ N·m: it has a $+x$ part.`) +
st('', R`(i) $ad$ lies on the $x$ axis, so $\vec r\parallel\hat\imath$ and its torque, $(0.129\,\hat\jmath + 0.109\,\hat k)$ N·m, has no $x$ part: zero torque about the $x$ axis. Adding all four: $\vec\tau = 0.155\,\hat\imath$ N·m.`) +
st('', R`(j) A torque along $+x$ lifts side $bc$ (the $+z$ force on it); seen from the figure (the $+x$ axis points toward the viewer), the loop turns counterclockwise.`) +
st('@@n:68@@ @@k:27.24@@', R`(k) $\mu = IA = (0.900)(0.500)(0.300) = 0.135$ A·m². The current $a\to b\to c\to d$ is clockwise seen from $+z$, so $\vec\mu = -0.135\,\hat k$.`) +
st('', R`(l) $\cos\phi = \dfrac{\vec\mu\cdot\vec B}{\mu B} = -\sin40^\circ$: $\phi = 130^\circ$.`) +
st('@@k:27.25@@', R`(m) $\tau = \mu B\sin\phi = (0.135)(1.50)\sin130^\circ = 0.155$ N·m, the same as the sum in (i). ✓`) +
ans(R`(a) $+x$ &nbsp; (b) $-z$ &nbsp; (c) $-x$ &nbsp; (d) $+z$ &nbsp; (e) no &nbsp; (f) no &nbsp; (g) $(-0.434\,\hat\jmath + 0.517\,\hat k)$ N &nbsp; (h) $(0.155\,\hat\imath - 0.129\,\hat\jmath - 0.109\,\hat k)$ N·m &nbsp; (i) 0 about the $x$ axis &nbsp; (j) counterclockwise &nbsp; (k) 0.135 A·m² &nbsp; (l) 130° &nbsp; (m) 0.155 N·m`) });

P.push({ n: 59, level: 'Medium', topic: 'Lorentz force with vectors', sec: 'Additional Problems',
q: R`A particle with positive charge $q = 3.20\times10^{-19}$ C moves with a velocity $\vec v = (2\hat\imath + 3\hat\jmath - \hat k)$ m/s through a region where both a uniform magnetic field and a uniform electric field exist. (a) Calculate the total force on the moving particle (in unit-vector notation), taking $\vec B = (2\hat\imath + 4\hat\jmath + \hat k)$ T and $\vec E = (4\hat\imath - \hat\jmath - 2\hat k)$ V/m. (b) What angle does the force vector make with the positive $x$ axis?`,
sol: meth(R`Method: total (Lorentz) force $\vec F = q(\vec E + \vec v\times\vec B)$ @@n:63@@.`) +
st('@@n:63@@ @@k:27.2@@', R`$\vec v\times\vec B = \begin{vmatrix}\hat\imath & \hat\jmath & \hat k\\ 2 & 3 & -1\\ 2 & 4 & 1\end{vmatrix} = \hat\imath(3 + 4) - \hat\jmath(2 + 2) + \hat k(8 - 6) = (7\hat\imath - 4\hat\jmath + 2\hat k)$.`) +
st('@@k:27.4@@', R`(a) $\vec E + \vec v\times\vec B = (11\hat\imath - 5\hat\jmath + 0\hat k)$, so $\vec F = (3.52\,\hat\imath - 1.60\,\hat\jmath)\times10^{-18}$ N.`) +
st('', R`(b) $\cos\theta = \dfrac{F_x}{F} = \dfrac{11}{\sqrt{11^2 + 5^2}} = \dfrac{11}{12.08}$: $\theta = 24.4^\circ$ (below the $+x$ axis).`) +
ans(R`(a) $(3.52\,\hat\imath - 1.60\,\hat\jmath)\times10^{-18}$ N &nbsp; (b) 24.4°`) });

P.push({ n: 61, level: 'Medium', topic: 'Wire hanging from springs in a field', sec: 'Additional Problems', fig: 'S29-61.jpg',
q: R`<b>Review.</b> The upper portion of the circuit in Figure P29.61 is fixed. The horizontal wire at the bottom has a mass of 10.0 g and is 5.00 cm long. This wire hangs in the gravitational field of the Earth from identical light springs connected to the upper portion of the circuit. The springs stretch 0.500 cm under the weight of the wire, and the circuit has a total resistance of 12.0 Ω. When a magnetic field is turned on, directed out of the page, the springs stretch an additional 0.300 cm. Only the horizontal wire at the bottom of the circuit is in the magnetic field. What is the magnitude of the magnetic field?`,
sol: meth(R`Method: springs obey Hooke's law, so the extra stretch is proportional to the extra (magnetic) force; then $F = ILB$ @@n:65@@.`) +
st('', R`Weight stretches $0.500$ cm, so $k_{\text{total}} = \dfrac{mg}{0.00500}$. The extra $0.300$ cm means $F_B = mg\dfrac{0.300}{0.500} = (0.0100)(9.80)(0.600) = 0.0588$ N (downward).`) +
st('@@k:25.16@@', R`Current: $I = \dfrac{24.0}{12.0} = 2.00$ A.`) +
st('@@n:65@@ @@k:27.17@@', R`$B = \dfrac{F_B}{IL} = \dfrac{0.0588}{(2.00)(0.0500)} = 0.588$ T.`) +
ans(R`$B = 0.588$ T`) });

P.push({ n: 66, level: 'Example', topic: 'Rod sliding on rails with friction', sec: 'Additional Problems',
q: R`<b>Review.</b> A metal rod of mass $m$ carrying a current $I$ glides on two horizontal rails a distance $d$ apart. If the coefficient of kinetic friction between the rod and rails is $\mu$, what vertical magnetic field is required to keep the rod moving at a constant speed?`,
sol: meth(R`Method: constant speed means the magnetic force (horizontal, along the rails) balances kinetic friction @@n:65@@.`) +
st('@@n:65@@ @@k:27.17@@', R`A vertical field is perpendicular to the rod, so the force is $F_B = IdB$, horizontal.`) +
st('', R`Normal force $n = mg$, friction $f_k = \mu mg$. Balance: $IdB = \mu mg\Rightarrow B = \dfrac{\mu mg}{Id}$.`) +
ans(R`$B = \dfrac{\mu mg}{Id}$`) });

P.push({ n: 69, level: 'Hard', topic: 'Coil holding a sphere on an incline', sec: 'Additional Problems', fig: 'S29-69.jpg',
q: R`A nonconducting sphere has mass 80.0 g and radius 20.0 cm. A flat, compact coil of wire with five turns is wrapped tightly around it, with each turn concentric with the sphere. The sphere is placed on an inclined plane that slopes downward to the left (Fig. P29.69), making an angle $\theta$ with the horizontal so that the coil is parallel to the inclined plane. A uniform magnetic field of 0.350 T vertically upward exists in the region of the sphere. (a) What current in the coil will enable the sphere to rest in equilibrium on the inclined plane? (b) Show that the result does not depend on the value of $\theta$.`,
sol: meth(R`Method: rigid body in equilibrium: net force zero and net torque zero about the center; the magnetic torque is $\mu B\sin\theta$ with $\mu = NI\pi R^2$ @@n:68@@.`) +
st('', R`Forces along the incline: $f = mg\sin\theta$ (static friction up the slope). About the center only friction has a torque: $\tau_f = fR = mgR\sin\theta$.`) +
st('@@n:68@@ @@k:27.28@@', R`$\vec\mu$ is perpendicular to the coil, i.e. to the incline, so it makes the angle $\theta$ with the vertical $\vec B$: $\tau_B = NI\pi R^2B\sin\theta$. It must cancel the friction torque.`) +
st('', R`(a) $NI\pi R^2B\sin\theta = mgR\sin\theta\Rightarrow I = \dfrac{mg}{\pi NRB} = \dfrac{(0.0800)(9.80)}{\pi(5)(0.200)(0.350)} = 0.713$ A.`) +
st('', R`(b) $\sin\theta$ cancels, so $I$ is the same for every angle.`) +
ans(R`(a) $I = 0.713$ A &nbsp; (b) $\sin\theta$ cancels`) });

P.push({ n: 73, level: 'Medium', topic: 'Helix of a positron', sec: 'Additional Problems', fig: 'S29-73.jpg',
q: R`A uniform magnetic field of magnitude 0.150 T is directed along the positive $x$ axis. A positron moving at a speed of $5.00\times10^6$ m/s enters the field along a direction that makes an angle of $\theta = 85.0^\circ$ with the $x$ axis (Fig. P29.73). The motion of the particle is expected to be a helix as described in Section 29.2. Calculate (a) the pitch $p$ and (b) the radius $r$ of the trajectory as defined in Figure P29.73.`,
sol: meth(R`Method: split $\vec v$: the part along $\vec B$ is unchanged, the perpendicular part gives circular motion with $r = mv_\perp/eB$ and period $T = 2\pi m/eB$ @@n:64@@.`) +
st('', R`$v_\parallel = v\cos85.0^\circ = 4.36\times10^5$ m/s, &nbsp; $v_\perp = v\sin85.0^\circ = 4.98\times10^6$ m/s.`) +
st('@@n:64@@ @@k:27.12@@', R`$T = \dfrac{2\pi m}{eB} = \dfrac{2\pi(9.11\times10^{-31})}{(1.60\times10^{-19})(0.150)} = 2.39\times10^{-10}$ s.`) +
st('', R`(a) Pitch = distance along $x$ in one turn: $p = v_\parallel T = (4.36\times10^5)(2.39\times10^{-10}) = 1.04\times10^{-4}$ m.`) +
st('@@k:27.11@@', R`(b) $r = \dfrac{mv_\perp}{eB} = \dfrac{(9.11\times10^{-31})(4.98\times10^6)}{(1.60\times10^{-19})(0.150)} = 1.89\times10^{-4}$ m.`) +
ans(R`(a) $p = 0.104$ mm &nbsp; (b) $r = 0.189$ mm`) });

P.sort((a, b) => (typeof a.n === 'number' ? 1 : 0) - (typeof b.n === 'number' ? 1 : 0) || (typeof a.n === 'number' ? a.n - b.n : String(a.n).localeCompare(String(b.n))));
window.SITE.add(ch);
})();
