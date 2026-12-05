/* PHYS 201 · Chapter 28 problems: 6 selected from Serway 9e Chapter 30, warm-up → hard, one per type. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_28;
const P = ch.problems;

P.push({ n: 5, level: 'Medium', topic: 'Biot–Savart: square loop vs circle', sec: 'Section 30.1 The Biot–Savart Law', fig: 'S30-5.jpg',
q: R`(a) A conducting loop in the shape of a square of edge length $\ell = 0.400$ m carries a current $I = 10.0$ A as shown in Figure P30.5. Calculate the magnitude and direction of the magnetic field at the center of the square. (b) <b>What If?</b> If this conductor is reshaped to form a circular loop and carries the same current, what is the value of the magnetic field at the center?`,
sol: meth(R`Method: the finite straight segment result from the notes, $B = \dfrac{\mu_0I}{4\pi a}(\cos\theta_1-\cos\theta_2)$ @@n:70@@, for each of the four sides; then the loop-center formula @@n:72@@.`) +
st('@@n:70@@ @@k:28.8@@', R`One side seen from the center: perpendicular distance $a = \ell/2 = 0.200$ m, and the ends are at $45^\circ$: $B_1 = \dfrac{\mu_0I}{4\pi a}(\cos45^\circ + \cos45^\circ) = \dfrac{\sqrt2\,\mu_0I}{4\pi a}$.`) +
st('', R`All four sides give the same direction, so $B = 4B_1 = \dfrac{\sqrt2\,\mu_0I}{\pi a} = \dfrac{2\sqrt2\,\mu_0I}{\pi\ell} = \dfrac{2\sqrt2(4\pi\times10^{-7})(10.0)}{\pi(0.400)} = 2.83\times10^{-5}$ T.`) +
st('@@k:28.6@@', R`Direction: the current goes up the left side, i.e. <b>clockwise</b> around the loop; by the right-hand rule $\vec B$ at the center points <b>into the page</b>.`) +
st('@@n:72@@ @@k:28.17@@', R`(b) Same wire length: $2\pi R = 4\ell = 1.60$ m, so $R = 0.255$ m. $B = \dfrac{\mu_0I}{2R} = \dfrac{(4\pi\times10^{-7})(10.0)}{2(0.255)} = 2.47\times10^{-5}$ T, into the page. This is a bit smaller than for the square.`) +
ans(R`(a) $28.3\ \mu$T into the page &nbsp; (b) $24.7\ \mu$T into the page`) });

P.push({ n: 13, level: 'Example', topic: 'Arc + radial wires', sec: 'Section 30.1 The Biot–Savart Law', fig: 'S30-13.jpg',
q: R`A current path shaped as shown in Figure P30.13 produces a magnetic field at $P$, the center of the arc. If the arc subtends an angle of $\theta = 30.0^\circ$ and the radius of the arc is 0.600 m, what are the magnitude and direction of the field produced at $P$ if the current is 3.00 A?`,
sol: meth(R`Method: as in the "find B at O" arc example in the notes: radial pieces give zero, the arc gives $\mu_0I\theta/4\pi R$ @@n:73@@.`) +
st('@@n:73@@ @@k:28.6@@', R`Straight pieces: they point along the radius toward $P$, so $d\vec l\parallel\hat r$ and $d\vec l\times\hat r = 0$. They contribute nothing.`) +
st('@@n:73@@', R`Arc: every element is at distance $R$ and perpendicular to $\hat r$: $B = \dfrac{\mu_0I}{4\pi R^2}\displaystyle\int dl = \dfrac{\mu_0I}{4\pi R^2}(R\theta) = \dfrac{\mu_0I\theta}{4\pi R}$.`) +
st('', R`$B = \dfrac{(10^{-7})(3.00)(\pi/6)}{0.600} = 2.62\times10^{-7}$ T.`) +
st('', R`Direction: current comes in along the top line, runs down the arc and leaves along the bottom line. Around $P$ that is <b>clockwise</b>, so $\vec B$ points <b>into the page</b>.`) +
ans(R`262 nT, into the page`) });

P.push({ n: 17, level: 'Hard', topic: 'Superposition: two semi-infinite wires + segment', sec: 'Section 30.1 The Biot–Savart Law', fig: 'S30-17.jpg',
q: R`Determine the magnetic field (in terms of $I$, $a$, and $d$) at the origin due to the current loop in Figure P30.17. The loop extends to infinity above the figure.`,
sol: meth(R`Method: split into three straight pieces and use the finite-segment result for each @@n:70@@ @@n:71@@; then add with signs (out of page +).`) +
st('@@n:70@@ @@k:28.8@@', R`Horizontal piece at height $d$ from $x=-a$ to $x=+a$, current to the right, $O$ below it: $B_h = \dfrac{\mu_0I}{4\pi d}\cdot\dfrac{2a}{\sqrt{a^2+d^2}}$. $d\vec l\times\hat r = \hat\imath\times(-\hat\jmath) = -\hat k$: <b>into</b> the page.`) +
st('@@n:71@@', R`Left vertical piece at $x=-a$, from $y=d$ to $\infty$, current down. Perpendicular distance from $O$ is $a$; the angles give $B_v = \dfrac{\mu_0I}{4\pi a}\left(1 - \dfrac{d}{\sqrt{a^2+d^2}}\right)$. $(-\hat\jmath)\times\hat\imath = +\hat k$: <b>out</b> of the page. The right piece (current up, at $x=+a$) gives the same, also out.`) +
st('', R`Net (out positive): $B = 2B_v - B_h = \dfrac{\mu_0I}{2\pi}\left[\dfrac1a - \dfrac{d}{a\sqrt{a^2+d^2}} - \dfrac{a}{d\sqrt{a^2+d^2}}\right] = \dfrac{\mu_0I}{2\pi}\left[\dfrac1a - \dfrac{\sqrt{a^2+d^2}}{ad}\right]$.`) +
st('', R`$= \dfrac{\mu_0I}{2\pi ad}\left(d - \sqrt{a^2+d^2}\right) \lt  0$, so the net field points <b>into</b> the page.`) +
ans(R`$B = \dfrac{\mu_0I\left(\sqrt{a^2+d^2} - d\right)}{2\pi ad}$, into the page`) });

P.push({ n: 21, level: 'Example', topic: 'Force between parallel wires', sec: 'Section 30.2 The Magnetic Force Between Two Parallel Conductors',
q: R`Two long, parallel conductors, separated by 10.0 cm, carry currents in the same direction. The first wire carries a current $I_1 = 5.00$ A, and the second carries $I_2 = 8.00$ A. (a) What is the magnitude of the magnetic field created by $I_1$ at the location of $I_2$? (b) What is the force per unit length exerted by $I_1$ on $I_2$? (c) What is the magnitude of the magnetic field created by $I_2$ at the location of $I_1$? (d) What is the force per length exerted by $I_2$ on $I_1$?`,
sol: meth(R`Method: field of a long wire, then $F = I\ell B$, as in the "magnetic force between parallel wires" page of the notes @@n:75@@.`) +
st('@@n:71@@ @@k:28.9@@', R`(a) $B_1 = \dfrac{\mu_0I_1}{2\pi d} = \dfrac{(2\times10^{-7})(5.00)}{0.100} = 1.00\times10^{-5}$ T.`) +
st('@@n:75@@ @@k:28.11@@', R`(b) $F/\ell = I_2B_1 = (8.00)(1.00\times10^{-5}) = 8.00\times10^{-5}$ N/m, toward wire 1 (same-direction currents attract).`) +
st('', R`(c) $B_2 = \dfrac{(2\times10^{-7})(8.00)}{0.100} = 1.60\times10^{-5}$ T.`) +
st('', R`(d) $F/\ell = I_1B_2 = 8.00\times10^{-5}$ N/m, toward wire 2. The same as (b), as Newton's third law requires, even though the fields differ.`) +
ans(R`(a) 10.0 μT &nbsp; (b) $8.00\times10^{-5}$ N/m, attractive &nbsp; (c) 16.0 μT &nbsp; (d) $8.00\times10^{-5}$ N/m, attractive`) });

P.push({ n: 38, level: 'Medium', topic: "Ampere's law with non-uniform J", sec: "Section 30.3 Ampère's Law",
q: R`A long, cylindrical conductor of radius $R$ carries a current $I$ as shown in Figure P30.38. The current density $J$, however, is not uniform over the cross section of the conductor but rather is a function of the radius according to $J = br$, where $b$ is a constant. Find an expression for the magnetic field magnitude $B$ (a) at a distance $r_1 \lt  R$ and (b) at a distance $r_2 > R$, measured from the center of the conductor.`,
sol: meth(R`Method: Ampere's law with a circular path; the enclosed current is $\int J\,dA$ with rings $dA = 2\pi r\,dr$, as in the notes' cylindrical examples @@n:78@@ @@n:79@@.`) +
st('@@n:79@@', R`Enclosed current inside radius $r$: $I_{\text{encl}} = \displaystyle\int_0^r (br')\,2\pi r'\,dr' = \frac{2\pi b r^3}{3}$.`) +
st('@@n:76@@ @@k:28.20@@', R`(a) Circle of radius $r_1$: $B(2\pi r_1) = \mu_0\dfrac{2\pi br_1^3}{3}\Rightarrow B = \dfrac{\mu_0br_1^2}{3}$.`) +
st('@@n:78@@', R`(b) Outside, the whole current is enclosed: $I = \dfrac{2\pi bR^3}{3}$. $B(2\pi r_2) = \mu_0\dfrac{2\pi bR^3}{3}\Rightarrow B = \dfrac{\mu_0bR^3}{3r_2}$ (the same as $\mu_0I/2\pi r_2$).`) +
ans(R`(a) $B = \dfrac{\mu_0br_1^2}{3}$ &nbsp; (b) $B = \dfrac{\mu_0bR^3}{3r_2}$`) });

P.push({ n: 55, level: 'Medium', topic: 'Rotating charged ring = current loop', sec: 'Additional Problems',
q: R`A nonconducting ring of radius 10.0 cm is uniformly charged with a total positive charge 10.0 $\mu$C. The ring rotates at a constant angular speed 20.0 rad/s about an axis through its center, perpendicular to the plane of the ring. What is the magnitude of the magnetic field on the axis of the ring 5.00 cm from its center?`,
sol: meth(R`Method: a rotating charge is a current, $I = q/T = q\omega/2\pi$, as in the rotating-disk example in the notes @@n:74@@; then the field on the axis of a loop @@n:72@@.`) +
st('@@n:74@@', R`$I = \dfrac{q\omega}{2\pi} = \dfrac{(10.0\times10^{-6})(20.0)}{2\pi} = 3.18\times10^{-5}$ A.`) +
st('@@n:72@@ @@k:28.15@@', R`$B = \dfrac{\mu_0IR^2}{2(R^2+x^2)^{3/2}} = \dfrac{(4\pi\times10^{-7})(3.18\times10^{-5})(0.100)^2}{2\left[(0.100)^2+(0.0500)^2\right]^{3/2}}$`) +
st('', R`$(0.0125)^{3/2} = 1.40\times10^{-3}$, so $B = 1.43\times10^{-10}$ T.`) +
ans(R`$B = 1.43\times10^{-10}$ T (along the axis)`) });

/* Problems assigned in class (added). */
P.push({ n: 9, level: 'Medium', topic: 'Two long wires: unknown current', sec: 'Section 30.1 The Biot–Savart Law', fig: 'S30-9.jpg',
q: R`Two long, straight, parallel wires carry currents that are directed perpendicular to the page as shown in Figure P30.9. Wire 1 carries a current $I_1$ into the page (in the negative $z$ direction) and passes through the $x$ axis at $x = +a$. Wire 2 passes through the $x$ axis at $x = -2a$ and carries an unknown current $I_2$. The total magnetic field at the origin due to the current-carrying wires has the magnitude $2\mu_0I_1/(2\pi a)$. The current $I_2$ can have either of two possible values. (a) Find the value of $I_2$ with the smaller magnitude, stating it in terms of $I_1$ and giving its direction. (b) Find the other possible value of $I_2$.`,
sol: meth(R`Method: field of a long wire $\mu_0I/2\pi r$, direction from $\hat I\times\hat r$ (right-hand rule), then superpose @@n:71@@. Write $B_0 = \mu_0I_1/2\pi a$.`) +
st('@@n:71@@ @@k:28.9@@', R`Wire 1 at distance $a$: $B_1 = B_0$. Direction: $(-\hat k)\times(-\hat\imath) = +\hat\jmath$.`) +
st('@@k:28.9@@', R`Wire 2 at distance $2a$: $B_2 = \dfrac{\mu_0I_2}{2\pi(2a)} = B_0\dfrac{I_2}{2I_1}$, along $+\hat\jmath$ if $I_2$ is out of the page ($\hat k\times\hat\imath = \hat\jmath$), along $-\hat\jmath$ if into the page.`) +
st('', R`Total $\pm2B_0$: either $B_0 + B_2 = 2B_0$ with $B_2$ along $+\hat\jmath$, or $B_0 - B_2 = -2B_0$ with $B_2$ along $-\hat\jmath$.`) +
st('', R`(a) First case: $\dfrac{I_2}{2I_1} = 1\Rightarrow I_2 = 2I_1$, out of the page. (b) Second case: $\dfrac{I_2}{2I_1} = 3\Rightarrow I_2 = 6I_1$, into the page.`) +
ans(R`(a) $I_2 = 2I_1$ out of the page &nbsp; (b) $I_2 = 6I_1$ into the page`) });

P.push({ n: 10, level: 'Example', topic: 'Wire bent at a right angle', sec: 'Section 30.1 The Biot–Savart Law', fig: 'S30-10.jpg',
q: R`An infinitely long wire carrying a current $I$ is bent at a right angle as shown in Figure P30.10. Determine the magnetic field at point $P$, located a distance $x$ from the corner of the wire.`,
sol: meth(R`Method: two semi-infinite straight pieces, each from the finite-segment result of the notes @@n:70@@.`) +
st('@@n:70@@ @@k:28.6@@', R`Horizontal piece: $P$ is on its line, so $d\vec l\parallel\hat r$ and $d\vec l\times\hat r = 0$: no field.`) +
st('@@n:70@@', R`Vertical piece: perpendicular distance $x$, running from the foot of the perpendicular (the corner) to infinity, i.e. half of an infinite wire: $B = \dfrac12\cdot\dfrac{\mu_0I}{2\pi x} = \dfrac{\mu_0I}{4\pi x}$.`) +
st('@@k:28.6@@', R`Direction: $d\vec l$ up, $\hat r$ to the right: $\hat\jmath\times\hat\imath = -\hat k$: into the page.`) +
ans(R`$B = \dfrac{\mu_0I}{4\pi x}$, into the page`) });

P.push({ n: 19, level: 'Example', topic: 'Two antiparallel wires', sec: 'Section 30.1 The Biot–Savart Law', fig: 'S30-19.jpg',
q: R`The two wires shown in Figure P30.19 are separated by $d = 10.0$ cm and carry currents of $I = 5.00$ A in opposite directions. Find the magnitude and direction of the net magnetic field (a) at a point midway between the wires; (b) at point $P_1$, 10.0 cm to the right of the wire on the right; and (c) at point $P_2$, $2d = 20.0$ cm to the left of the wire on the left.`,
sol: meth(R`Method: $B = \mu_0I/2\pi r$ for each wire, direction by the right-hand rule, then add @@n:71@@. $\dfrac{\mu_0I}{2\pi} = (2\times10^{-7})(5.00) = 1.00\times10^{-6}$ T·m.`) +
st('@@n:71@@ @@k:28.9@@', R`(a) Each wire at 0.0500 m: $2.00\times10^{-5}$ T. Left wire (up) to its right: into the page; right wire (down) to its left: also into the page. Total $4.00\times10^{-5}$ T into the page.`) +
st('@@k:28.9@@', R`(b) Right wire at 0.100 m: $1.00\times10^{-5}$ T out of the page; left wire at 0.200 m: $0.500\times10^{-5}$ T into. Net $5.00\times10^{-6}$ T out of the page.`) +
st('@@k:28.9@@', R`(c) Left wire at 0.200 m: $5.00\times10^{-6}$ T out of the page; right wire at 0.300 m: $3.33\times10^{-6}$ T into. Net $1.67\times10^{-6}$ T out of the page.`) +
ans(R`(a) 40.0 μT into the page &nbsp; (b) 5.00 μT out of the page &nbsp; (c) 1.67 μT out of the page`) });

P.push({ n: 20, level: 'Medium', topic: 'Two parallel currents: field off the line', sec: 'Section 30.1 The Biot–Savart Law', fig: 'S30-20.jpg',
q: R`Two long, parallel wires carry currents of $I_1 = 3.00$ A and $I_2 = 5.00$ A in the directions indicated in Figure P30.20. (a) Find the magnitude and direction of the magnetic field at a point midway between the wires. (b) Find the magnitude and direction of the magnetic field at point $P$, located $d = 20.0$ cm above the wire carrying the 5.00-A current.`,
sol: meth(R`Method: both currents are out of the page; each makes a circular field $\mu_0I/2\pi r$, and the vectors are added in components @@n:71@@. Axes: $x$ right, $y$ up; $I_1$ at the origin, $I_2$ at $(0.200, 0)$ m.`) +
st('@@n:71@@ @@k:28.9@@', R`(a) Midpoint $(0.100, 0)$: $I_1$ gives $\dfrac{(2\times10^{-7})(3.00)}{0.100} = 6.00\ \mu$T along $\hat k\times\hat\imath = +\hat\jmath$; $I_2$ gives $10.0\ \mu$T along $\hat k\times(-\hat\imath) = -\hat\jmath$. Net $4.00\ \mu$T, $-\hat\jmath$ (toward the bottom of the page).`) +
st('@@k:28.9@@', R`(b) $I_2$: $r = 0.200$ m straight below $P$: $5.00\ \mu$T along $\hat k\times\hat\jmath = -\hat\imath$.`) +
st('@@k:28.9@@', R`$I_1$: $r = 0.200\sqrt2 = 0.283$ m along $(\hat\imath + \hat\jmath)/\sqrt2$: $\dfrac{(2\times10^{-7})(3.00)}{0.283} = 2.12\ \mu$T along $\hat k\times\dfrac{\hat\imath + \hat\jmath}{\sqrt2} = \dfrac{-\hat\imath + \hat\jmath}{\sqrt2}$: $(-1.50\,\hat\imath + 1.50\,\hat\jmath)\ \mu$T.`) +
st('', R`Sum: $(-6.50\,\hat\imath + 1.50\,\hat\jmath)\ \mu$T; magnitude $6.67\ \mu$T, at $\tan^{-1}(1.50/6.50) = 13.0^\circ$ above the $-x$ direction (left and slightly up).`) +
ans(R`(a) 4.00 μT toward the bottom of the page &nbsp; (b) 6.67 μT at 13.0° above the $-x$ direction`) });

P.push({ n: 26, level: 'Medium', topic: 'Net force on a rectangular loop near a wire', sec: 'Section 30.2 The Magnetic Force Between Two Parallel Conductors', fig: 'S30-25.jpg',
q: R`In Figure P30.25, the current in the long, straight wire is $I_1$ and the wire lies in the plane of a rectangular loop, which carries a current $I_2$. The loop is of length $\ell$ and width $a$. Its left end is a distance $c$ from the wire. Find the magnitude and direction of the net force exerted on the loop by the magnetic field created by the wire.`,
sol: meth(R`Method: force between parallel wires (notes): parallel currents attract, antiparallel repel, $F = \mu_0I_1I_2\ell/2\pi r$ @@n:75@@.`) +
st('', R`Top and bottom sides: same distances, opposite currents, so their forces cancel.`) +
st('@@n:75@@ @@k:28.11@@', R`Left side ($I_2$ up, parallel to $I_1$) at distance $c$: attracted, $F_1 = \dfrac{\mu_0I_1I_2\ell}{2\pi c}$ toward the wire.`) +
st('@@k:28.11@@', R`Right side ($I_2$ down) at $c + a$: repelled, $F_2 = \dfrac{\mu_0I_1I_2\ell}{2\pi(c + a)}$ away from the wire.`) +
st('', R`$F = F_1 - F_2 = \dfrac{\mu_0I_1I_2\ell}{2\pi}\left(\dfrac1c - \dfrac1{c + a}\right) = \dfrac{\mu_0I_1I_2\ell a}{2\pi c(c + a)}$, toward the wire. (With the numbers of Prob. 25: $2.70\times10^{-5}$ N.)`) +
ans(R`$F = \dfrac{\mu_0I_1I_2\ell a}{2\pi c(c + a)}$, toward the wire (attractive)`) });

P.push({ n: 31, level: 'Example', topic: 'Field inside and outside a coaxial cable', sec: "Section 30.3 Ampère's Law", fig: 'S30-31.jpg',
q: R`Figure P30.31 is a cross-sectional view of a coaxial cable. The center conductor is surrounded by a rubber layer, an outer conductor, and another rubber layer. In a particular application, the current in the inner conductor is $I_1 = 1.00$ A out of the page and the current in the outer conductor is $I_2 = 3.00$ A into the page. Assuming the distance $d = 1.00$ mm, determine the magnitude and direction of the magnetic field at (a) point $a$ and (b) point $b$.`,
sol: meth(R`Method: Ampère's law with a circle around the axis: $B(2\pi r) = \mu_0I_{\text{encl}}$ @@n:78@@.`) +
st('@@n:78@@ @@k:28.20@@', R`(a) $r = d = 1.00$ mm encloses only $I_1$: $B = \dfrac{\mu_0I_1}{2\pi r} = \dfrac{(2\times10^{-7})(1.00)}{0.00100} = 200\ \mu$T, counterclockwise (current out of the page).`) +
st('@@k:28.20@@', R`(b) $r = 3d = 3.00$ mm encloses both: $1.00 - 3.00 = -2.00$ A (net into the page): $B = \dfrac{(2\times10^{-7})(2.00)}{0.00300} = 133\ \mu$T, clockwise.`) +
ans(R`(a) 200 μT counterclockwise &nbsp; (b) 133 μT clockwise`) });

P.push({ n: 34, level: 'Medium', topic: 'Infinite current sheet', sec: "Section 30.3 Ampère's Law", fig: 'S30-34.jpg',
q: R`An infinite sheet of current lying in the $yz$ plane carries a surface current of linear density $J_s$. The current is in the positive $z$ direction, and $J_s$ represents the current per unit length measured along the $y$ axis. Figure P30.34 is an edge view of the sheet. Prove that the magnetic field near the sheet is parallel to the sheet and perpendicular to the current direction, with magnitude $\mu_0J_s/2$.`,
sol: meth(R`Method: symmetry fixes the direction; then Ampère's law with a rectangle straddling the sheet (like the gaussian box for a charged sheet) @@n:78@@ @@n:24@@.`) +
st('@@n:71@@', R`Direction: think of the sheet as many wires along $z$. Pair each wire at $+y$ with one at $-y$: their $x$ components cancel and their $y$ components add. No wire makes a $z$ component. So $\vec B\parallel\hat\jmath$: parallel to the sheet, perpendicular to the current; $+\hat\jmath$ for $x > 0$ ($\hat k\times\hat\imath$), $-\hat\jmath$ for $x\lt0$, same size at equal distances.`) +
st('@@n:78@@ @@k:28.20@@', R`Rectangle in the $xy$ plane with sides of length $\ell$ along $y$ on each side of the sheet: those two sides give $B\ell$ each (both traversed along $\vec B$); the sides along $x$ are perpendicular to $\vec B$ and give 0. Enclosed current $J_s\ell$.`) +
st('', R`$2B\ell = \mu_0J_s\ell\Rightarrow B = \dfrac{\mu_0J_s}{2}$, independent of the distance from the sheet. ✓`) +
ans(R`$\vec B = \pm\dfrac{\mu_0J_s}{2}\,\hat\jmath$ ($+$ for $x > 0$, $-$ for $x\lt0$)`) });

P.push({ n: 56, level: 'Medium', topic: 'Rotating charged ring: field on the axis', sec: 'Additional Problems',
q: R`A nonconducting ring of radius $R$ is uniformly charged with a total positive charge $q$. The ring rotates at a constant angular speed $\omega$ about an axis through its center, perpendicular to the plane of the ring. What is the magnitude of the magnetic field on the axis of the ring a distance $\tfrac12R$ from its center?`,
sol: meth(R`Method: a rotating charge is a current loop, $I = q/T = q\omega/2\pi$; then the loop-on-axis formula @@n:74@@ @@n:72@@.`) +
st('@@n:74@@', R`$I = \dfrac{q\omega}{2\pi}$.`) +
st('@@n:72@@ @@k:28.15@@', R`$B = \dfrac{\mu_0IR^2}{2(R^2 + x^2)^{3/2}}$ with $x = R/2$: $R^2 + x^2 = \tfrac54R^2$, $(\tfrac54)^{3/2} = \dfrac{5\sqrt5}{8}$.`) +
st('', R`$B = \dfrac{\mu_0}{2R}\cdot\dfrac{q\omega}{2\pi}\cdot\dfrac{8}{5\sqrt5} = \dfrac{2\mu_0q\omega}{5\sqrt5\,\pi R} = 0.0569\,\dfrac{\mu_0q\omega}{R}$.`) +
ans(R`$B = \dfrac{2\mu_0q\omega}{5\sqrt5\,\pi R}\approx0.0569\,\dfrac{\mu_0q\omega}{R}$`) });

P.push({ n: 57, level: 'Medium', topic: 'Field of a wide thin strip', sec: 'Additional Problems', fig: 'S30-57.jpg',
q: R`A very long, thin strip of metal of width $w$ carries a current $I$ along its length as shown in Figure P30.57. The current is distributed uniformly across the width of the strip. Find the magnetic field at point $P$ in the diagram. Point $P$ is in the plane of the strip at distance $b$ away from its edge.`,
sol: meth(R`Method: split the strip into thin long wires of width $dr$, each carrying $dI = I\,dr/w$, and add their fields (all in the same direction) @@n:71@@.`) +
st('@@n:71@@ @@k:28.9@@', R`A thin wire at distance $r$ from $P$: $dB = \dfrac{\mu_0\,dI}{2\pi r} = \dfrac{\mu_0I}{2\pi w}\dfrac{dr}{r}$. For a current along $+x$ and $P$ on the $+y$ side in the same plane, every $d\vec B$ is along $\hat\imath\times\hat\jmath = +\hat k$.`) +
st('', R`$r$ runs from $b$ to $b + w$: $B = \dfrac{\mu_0I}{2\pi w}\displaystyle\int_b^{b + w}\frac{dr}{r} = \frac{\mu_0I}{2\pi w}\ln\left(1 + \frac wb\right)$.`) +
st('@@k:28.9@@', R`Check: $w\ll b$: $\ln(1 + w/b)\approx w/b$, so $B\to\mu_0I/2\pi b$, a single wire.`) +
ans(R`$\vec B = \dfrac{\mu_0I}{2\pi w}\ln\left(1 + \dfrac wb\right)\hat k$`) });

P.push({ n: 64, level: 'Example', topic: 'Two concentric loops with opposite currents', sec: 'Additional Problems', fig: 'S30-64.jpg',
q: R`Two coplanar and concentric circular loops of wire carry currents of $I_1 = 5.00$ A and $I_2 = 3.00$ A in opposite directions as in Figure P30.64. If $r_1 = 12.0$ cm and $r_2 = 9.00$ cm, what are (a) the magnitude and (b) the direction of the net magnetic field at the center of the two loops? (c) Let $r_1$ remain fixed at 12.0 cm and let $r_2$ be a variable. Determine the value of $r_2$ such that the net field at the center of the loops is zero.`,
sol: meth(R`Method: field at the center of a loop $\mu_0I/2r$ (notes), with opposite directions for opposite currents @@n:72@@.`) +
st('@@n:72@@ @@k:28.17@@', R`$B_1 = \dfrac{\mu_0I_1}{2r_1} = \dfrac{(4\pi\times10^{-7})(5.00)}{0.240} = 26.2\ \mu$T; $B_2 = \dfrac{(4\pi\times10^{-7})(3.00)}{0.180} = 20.9\ \mu$T.`) +
st('', R`(a) Opposite directions: $B = 26.2 - 20.9 = 5.24\ \mu$T. (b) The larger, $I_1$, is clockwise, so the net field points into the page.`) +
st('', R`(c) $\dfrac{I_1}{r_1} = \dfrac{I_2}{r_2}\Rightarrow r_2 = r_1\dfrac{I_2}{I_1} = 12.0\cdot\dfrac{3.00}{5.00} = 7.20$ cm.`) +
ans(R`(a) 5.24 μT &nbsp; (b) into the page &nbsp; (c) 7.20 cm`) });

P.push({ n: 68, level: 'Hard', topic: 'Force on a half-cylinder loop around a wire', sec: 'Additional Problems', fig: 'S30-68.jpg',
q: R`An infinitely long, straight wire carrying a current $I_1$ is partially surrounded by a loop as shown in Figure P30.68. The loop has a length $L$ and radius $R$, and it carries a current $I_2$. The axis of the loop coincides with the wire. Calculate the magnetic force exerted on the loop.`,
sol: meth(R`Method: the wire's field is circular around it; $d\vec F = I_2\,d\vec l\times\vec B$ on each part of the loop @@n:65@@ @@n:75@@.`) +
st('@@n:71@@ @@k:28.9@@', R`On the loop $B = \dfrac{\mu_0I_1}{2\pi R}$, tangent to circles around the wire.`) +
st('@@n:65@@', R`Curved ends (half circles of radius $R$): $d\vec l$ is along the circle, parallel to $\vec B$, so no force.`) +
st('@@n:75@@ @@k:28.11@@', R`Straight sides (length $L$, distance $R$): the side with $I_2$ antiparallel to $I_1$ is repelled, the one with $I_2$ parallel to $I_1$ is attracted. They are on opposite sides of the wire, so both forces point the same way, each $\dfrac{\mu_0I_1I_2L}{2\pi R}$.`) +
st('', R`$F = \dfrac{\mu_0I_1I_2L}{\pi R}$, in the direction from the parallel side toward the antiparallel side (to the right in the figure, the side where $I_2$ points down).`) +
ans(R`$F = \dfrac{\mu_0I_1I_2L}{\pi R}$, toward the side carrying the antiparallel current`) });

P.push({ n: 71, level: 'Hard', topic: 'Force on a bar above a perpendicular wire', sec: 'Challenge Problems', fig: 'S30-71.jpg',
q: R`A thin copper bar of length $\ell = 10.0$ cm is supported horizontally by two (nonmagnetic) contacts at its ends. The bar carries a current of $I_1 = 100$ A in the negative $x$ direction as shown in Figure P30.71. At a distance $h = 0.500$ cm below one end of the bar, a long, straight wire carries a current of $I_2 = 200$ A in the positive $z$ direction. Determine the magnetic force exerted on the bar.`,
sol: meth(R`Method: the wire's field changes along the bar, so integrate $d\vec F = I_1\,d\vec l\times\vec B$ @@n:65@@ @@n:71@@. Put the wire along $z$ through the origin, the bar at height $y = h$, from $x = 0$ to $x = \ell$.`) +
st('@@n:71@@ @@k:28.9@@', R`At $(x, h)$: $r = \sqrt{x^2 + h^2}$ and $\vec B = \dfrac{\mu_0I_2}{2\pi r}\,\hat k\times\dfrac{x\hat\imath + h\hat\jmath}{r} = \dfrac{\mu_0I_2}{2\pi r^2}(-h\,\hat\imath + x\,\hat\jmath)$.`) +
st('@@n:65@@ @@k:27.20@@', R`$d\vec l = -dx\,\hat\imath$: $d\vec F = I_1(-dx\,\hat\imath)\times\vec B = -\dfrac{\mu_0I_1I_2}{2\pi}\dfrac{x\,dx}{x^2 + h^2}\hat k$ (the $\hat\imath$ part of $\vec B$ gives nothing).`) +
st('', R`$\vec F = -\dfrac{\mu_0I_1I_2}{2\pi}\displaystyle\int_0^\ell\frac{x\,dx}{x^2 + h^2}\hat k = -\frac{\mu_0I_1I_2}{4\pi}\ln\frac{\ell^2 + h^2}{h^2}\,\hat k$.`) +
st('', R`$= -(10^{-7})(100)(200)\ln\dfrac{(10.0)^2 + (0.500)^2}{(0.500)^2}\hat k = -(2.00\times10^{-3})\ln401\,\hat k = -0.0120\,\hat k$ N.`) +
ans(R`$\vec F = -\dfrac{\mu_0I_1I_2}{4\pi}\ln\left(1 + \dfrac{\ell^2}{h^2}\right)\hat k = -12.0\,\hat k$ mN`) });

P.push({ n: 72, level: 'Medium', topic: 'Field on the axis between two parallel wires', sec: 'Challenge Problems', fig: 'S30-72.jpg',
q: R`In Figure P30.72, both currents in the infinitely long wires are 8.00 A in the negative $x$ direction. The wires are separated by the distance $2a = 6.00$ cm. (a) Sketch the magnetic field pattern in the $yz$ plane. (b) What is the value of the magnetic field at the origin? (c) At $(y = 0, z\to\infty)$? (d) Find the magnetic field at points along the $z$ axis as a function of $z$. (e) At what distance $d$ along the positive $z$ axis is the magnetic field a maximum? (f) What is this maximum value?`,
sol: meth(R`Method: superpose the two long-wire fields (vectors); the $z$ components cancel by symmetry @@n:71@@. Wires at $y = \pm a$.`) +
st('', R`(a) Near each wire the lines are circles around it; with equal parallel currents, far away they look like circles around a single wire with $2I$, and on the $z$ axis between them the field is along $y$, zero at the origin.`) +
st('@@n:71@@', R`(b) At the origin the two fields are equal and opposite: $B = 0$. (c) As $z\to\infty$, $B\propto1/z\to0$.`) +
st('@@k:28.9@@', R`(d) Each wire at $r = \sqrt{a^2 + z^2}$ gives $\dfrac{\mu_0I}{2\pi r}$; the $y$ components add with the factor $z/r$: $\vec B = \dfrac{\mu_0Iz}{\pi(a^2 + z^2)}\hat\jmath$ (for currents along $-x$: $(-\hat\imath)\times(\mp a\hat\jmath + z\hat k)$ summed gives $+2z\hat\jmath$).`) +
st('', R`(e) $\dfrac{d}{dz}\dfrac{z}{a^2 + z^2} = \dfrac{a^2 - z^2}{(a^2 + z^2)^2} = 0\Rightarrow d = a = 3.00$ cm.`) +
st('', R`(f) $B_{\max} = \dfrac{\mu_0Ia}{\pi(2a^2)} = \dfrac{\mu_0I}{2\pi a} = \dfrac{(2\times10^{-7})(8.00)}{0.0300} = 53.3\ \mu$T.`) +
ans(R`(b) 0 &nbsp; (c) 0 &nbsp; (d) $\dfrac{\mu_0Iz}{\pi(a^2 + z^2)}\hat\jmath$ &nbsp; (e) 3.00 cm &nbsp; (f) 53.3 μT`) });

P.push({ n: 74, level: 'Hard', topic: 'Rotating charged sphere', sec: 'Challenge Problems', fig: 'S30-74.jpg',
q: R`A sphere of radius $R$ has a uniform volume charge density $\rho$. When the sphere rotates as a rigid object with angular speed $\omega$ about an axis through its center (Fig. P30.74), determine (a) the magnetic field at the center of the sphere and (b) the magnetic moment of the sphere.`,
sol: meth(R`Method: cut the sphere into thin rings around the axis; each rotating ring is a current loop $dI = dq\,\omega/2\pi$ (notes, rotating charge) with known field and moment @@n:74@@ @@n:72@@.`) +
st('@@n:74@@', R`Ring at distance $r$ from the center, polar angle $\theta$, cross-section $dr\times r\,d\theta$, radius $r\sin\theta$: $dq = \rho\,(2\pi r\sin\theta)(r\,d\theta)(dr)$, so $dI = \dfrac{\omega}{2\pi}dq = \rho\omega r^2\sin\theta\,d\theta\,dr$.`) +
st('@@n:72@@ @@k:28.15@@', R`(a) Field at the center of the sphere from this ring (on its axis, at distance $r$ from every point of it): $dB = \dfrac{\mu_0\,dI\,(r\sin\theta)^2}{2r^3} = \dfrac{\mu_0\rho\omega}{2}\,r\sin^3\theta\,d\theta\,dr$.`) +
st('', R`$\displaystyle\int_0^\pi\sin^3\theta\,d\theta = \frac43$, $\displaystyle\int_0^Rr\,dr = \frac{R^2}{2}$: $B = \dfrac{\mu_0\rho\omega}{2}\cdot\dfrac43\cdot\dfrac{R^2}{2} = \dfrac{\mu_0\rho\omega R^2}{3}$, along the rotation axis.`) +
st('@@k:27.24@@', R`(b) $d\mu = dI\cdot\pi(r\sin\theta)^2 = \pi\rho\omega r^4\sin^3\theta\,d\theta\,dr$: $\mu = \pi\rho\omega\cdot\dfrac{R^5}{5}\cdot\dfrac43 = \dfrac{4\pi\rho\omega R^5}{15}$.`) +
ans(R`(a) $B = \dfrac{\mu_0\rho\omega R^2}{3}$ &nbsp; (b) $\mu = \dfrac{4\pi\rho\omega R^5}{15}$`) });

P.push({ n: 76, level: 'Hard', topic: 'Square loop: field on its axis', sec: 'Challenge Problems', fig: 'S30-76.jpg',
q: R`A wire is formed into the shape of a square of edge length $L$ (Fig. P30.76). Show that when the current in the loop is $I$, the magnetic field at point $P$ a distance $x$ from the center of the square along its axis is $$B = \frac{\mu_0IL^2}{2\pi(x^2 + L^2/4)\sqrt{x^2 + L^2/2}}$$`,
sol: meth(R`Method: four straight sides, each from the finite-segment result of the notes; the components perpendicular to the axis cancel in pairs @@n:70@@.`) +
st('@@n:70@@ @@k:28.8@@', R`One side (length $L$) seen from $P$: perpendicular distance $r = \sqrt{x^2 + L^2/4}$, symmetric about the foot of the perpendicular: $B_1 = \dfrac{\mu_0I}{4\pi}\dfrac{L}{r\sqrt{r^2 + L^2/4}} = \dfrac{\mu_0IL}{4\pi r\sqrt{x^2 + L^2/2}}$.`) +
st('', R`$\vec B_1$ is perpendicular to $\vec r$; its component along the axis is $B_1\dfrac{L/2}{r}$. The other components cancel with those of the opposite side.`) +
st('', R`$B = 4B_1\dfrac{L}{2r} = \dfrac{\mu_0IL^2}{2\pi r^2\sqrt{x^2 + L^2/2}} = \dfrac{\mu_0IL^2}{2\pi(x^2 + L^2/4)\sqrt{x^2 + L^2/2}}$. ✓`) +
st('@@k:28.15@@', R`Check: $x\gg L$: $B\to\dfrac{\mu_0IL^2}{2\pi x^3}$, a dipole with $\mu = IL^2$ (like the circular loop $\mu_0IR^2/2x^3$ with $\pi R^2\to L^2$).`) +
ans(R`$B = \dfrac{\mu_0IL^2}{2\pi(x^2 + L^2/4)\sqrt{x^2 + L^2/2}}$`) });

P.sort((a, b) => (typeof a.n === 'number' ? 1 : 0) - (typeof b.n === 'number' ? 1 : 0) || (typeof a.n === 'number' ? a.n - b.n : String(a.n).localeCompare(String(b.n))));
window.SITE.add(ch);
})();
