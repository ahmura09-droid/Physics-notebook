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

window.SITE.add(ch);
})();
