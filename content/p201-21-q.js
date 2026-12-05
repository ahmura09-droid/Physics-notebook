/* PHYS 201 · Chapter 21 problems: 6 selected from Serway 9e Chapter 23, warm-up → hard, one per type. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_21;
const P = ch.problems;

P.push({ n: 12, level: 'Example', topic: "Coulomb's law · superposition on a line", sec: "Section 23.3 Coulomb's Law", fig: 'S23-12.jpg',
q: R`Three point charges lie along a straight line as shown in Figure P23.12, where $q_1 = 6.00\ \mu$C, $q_2 = 1.50\ \mu$C, and $q_3 = -2.00\ \mu$C. The separation distances are $d_1 = 3.00$ cm and $d_2 = 2.00$ cm. Calculate the magnitude and direction of the net electric force on (a) $q_1$, (b) $q_2$, and (c) $q_3$.`,
sol: meth('Method: Coulomb force for each pair, then add with signs along the line (+x to the right) @@n:1@@ @@n:3@@.') +
st('@@n:1@@ @@k:21.2@@', R`Pair forces: $F_{12} = k\dfrac{(6.00)(1.50)\times10^{-12}}{(0.0300)^2} = 89.9$ N (repulsive), $F_{13} = k\dfrac{(6.00)(2.00)\times10^{-12}}{(0.0500)^2} = 43.2$ N (attractive), $F_{23} = k\dfrac{(1.50)(2.00)\times10^{-12}}{(0.0200)^2} = 67.4$ N (attractive).`) +
st('@@n:3@@', R`(a) On $q_1$: $q_2$ pushes it left ($-89.9$), $q_3$ pulls it right ($+43.2$): $F_1 = -46.7$ N.`) +
st('@@n:3@@', R`(b) On $q_2$: $q_1$ pushes it right ($+89.9$), $q_3$ pulls it right ($+67.4$): $F_2 = +157$ N.`) +
st('@@n:3@@', R`(c) On $q_3$: $q_1$ pulls it left ($-43.2$), $q_2$ pulls it left ($-67.4$): $F_3 = -111$ N. Check: $F_1+F_2+F_3 = 0$ (internal forces, Newton's third law).`) +
ans(R`(a) 46.7 N to the left &nbsp; (b) 157 N to the right &nbsp; (c) 111 N to the left`) });

P.push({ n: 16, level: 'Example', topic: 'Equilibrium of hanging charges', sec: "Section 23.3 Coulomb's Law", fig: 'S23-16.jpg',
q: R`Two small metallic spheres, each of mass $m = 0.200$ g, are suspended as pendulums by light strings of length $L$ as shown in Figure P23.16. The spheres are given the same electric charge of 7.2 nC, and they come to equilibrium when each string is at an angle of $\theta = 5.00^\circ$ with the vertical. How long are the strings?`,
sol: meth('Method: the hanging-charges example in the notes, free-body diagram @@n:1@@.') +
st('@@n:1@@', R`x direction: $F_e = T\sin\theta$; y direction: $T\cos\theta = mg$. So $F_e = mg\tan\theta$.`) +
st('@@n:1@@', R`Separation $r = 2L\sin\theta$. As in the notes: $k\dfrac{q^2}{(2L\sin\theta)^2} = mg\tan\theta$.`) +
st('', R`$L = \dfrac{q}{2\sin\theta}\sqrt{\dfrac{k}{mg\tan\theta}} = \dfrac{7.2\times10^{-9}}{2\sin5^\circ}\sqrt{\dfrac{8.99\times10^9}{(2.00\times10^{-4})(9.80)\tan5^\circ}}$`) +
ans(R`$L \approx 0.299$ m`) });

P.push({ n: 25, level: 'Medium', topic: 'Field of several point charges', sec: 'Section 23.4 Particle in a Field (Electric)', fig: 'S23-25.jpg',
q: R`Four charged particles are at the corners of a square of side $a$ as shown in Figure P23.25. Determine (a) the electric field at the location of charge $q$ and (b) the total electric force exerted on $q$.`,
sol: meth('Method: field of each charge from the point-charge formula @@n:5@@, then superposition @@n:6@@.') +
st('', R`Coordinates: $3q$ at the origin, $4q$ at $(a,0)$, $2q$ at $(0,a)$, $q$ at $(a,a)$.`) +
st('@@n:5@@ @@k:21.7@@', R`From $2q$: $\dfrac{2kq}{a^2}\hat\imath$. From $4q$: $\dfrac{4kq}{a^2}\hat\jmath$. From $3q$ (distance $a\sqrt2$, along the diagonal): $\dfrac{3kq}{2a^2}\cdot\dfrac{\hat\imath+\hat\jmath}{\sqrt2} = \dfrac{kq}{a^2}(1.06\,\hat\imath+1.06\,\hat\jmath)$.`) +
st('@@n:6@@', R`(a) $\vec E = \dfrac{kq}{a^2}(3.06\,\hat\imath + 5.06\,\hat\jmath)$; magnitude $5.91\,kq/a^2$, angle $\tan^{-1}(5.06/3.06)=58.8^\circ$.`) +
st('@@k:21.4@@', R`(b) $\vec F = q\vec E$.`) +
ans(R`(a) $\vec E = \dfrac{k_eq}{a^2}(3.06\,\hat\imath+5.06\,\hat\jmath)$, i.e. $5.91\,k_eq/a^2$ at $58.8^\circ$ &nbsp; (b) $\vec F = \dfrac{k_eq^2}{a^2}(3.06\,\hat\imath+5.06\,\hat\jmath)$, i.e. $5.91\,k_eq^2/a^2$ at $58.8^\circ$`) });

P.push({ n: 44, level: 'Medium', topic: 'Continuous charge: finite rod', sec: 'Section 23.5 Electric Field of a Continuous Charge Distribution', fig: 'S23-44.jpg',
q: R`A thin rod of length $\ell$ and uniform charge per unit length $\lambda$ lies along the $x$ axis as shown in Figure P23.44. (a) Show that the electric field at $P$, a distance $d$ from the rod along its perpendicular bisector, has no $x$ component and is given by $E = 2k_e\lambda\sin\theta_0/d$. (b) <b>What If?</b> Using your result to part (a), show that the field of a rod of infinite length is $E = 2k_e\lambda/d$.`,
sol: meth('This is the "uniformly charged thin rod" example in the notes @@n:11@@.') +
st('@@n:11@@', R`Symmetry: the x components from pieces at $x$ and $-x$ cancel. $dE_y = \dfrac{k\lambda\,dx}{r^2}\cos\theta$.`) +
st('@@n:11@@', R`Change variables: $x = d\tan\theta$, $dx = \dfrac{d\,d\theta}{\cos^2\theta}$, $r = \dfrac{d}{\cos\theta}$:
\[E = \frac{k\lambda}{d}\int_{-\theta_0}^{\theta_0}\cos\theta\,d\theta = \frac{2k\lambda\sin\theta_0}{d}\]`) +
st('@@n:11@@ @@k:21.10@@', R`(b) Infinite rod: $\theta_0\to90^\circ$, $\sin\theta_0\to1$, so $E = \dfrac{2k\lambda}{d} = \dfrac{\lambda}{2\pi\epsilon_0 d}$.`) +
ans(R`(a) $E_x=0$, $E = 2k_e\lambda\sin\theta_0/d$ &nbsp; (b) $E = 2k_e\lambda/d$`) });

P.push({ n: 57, level: 'Medium', topic: 'Charged particle in a uniform field', sec: 'Section 23.7 Motion of a Charged Particle in a Uniform Electric Field',
q: R`A proton moves at $4.50\times10^5$ m/s in the horizontal direction. It enters a uniform vertical electric field with a magnitude of $9.60\times10^3$ N/C. Ignoring any gravitational effects, find (a) the time interval required for the proton to travel 5.00 cm horizontally, (b) its vertical displacement during the time interval in which it travels 5.00 cm horizontally, and (c) the horizontal and vertical components of its velocity after it has traveled 5.00 cm horizontally.`,
sol: meth(R`Method: "motion of charged particles in a uniform E field" in the notes: $\vec a = (q/m)\vec E$ is constant, so use simple kinematics @@n:14@@.`) +
st('@@n:14@@', R`(a) Constant horizontal velocity: $t = \dfrac{0.0500}{4.50\times10^5} = 1.11\times10^{-7}$ s.`) +
st('@@n:14@@ @@k:21.4@@', R`$a = \dfrac{eE}{m_p} = \dfrac{(1.60\times10^{-19})(9.60\times10^3)}{1.67\times10^{-27}} = 9.20\times10^{11}$ m/s². (b) $y = \tfrac12at^2$ &nbsp; (c) $v_y = at$, $v_x$ unchanged.`) +
ans(R`(a) $1.11\times10^{-7}$ s &nbsp; (b) 5.68 mm &nbsp; (c) $v_x = 4.50\times10^5$ m/s, $v_y = 1.02\times10^5$ m/s`) });

P.push({ n: 87, level: 'Hard', topic: 'Dipole oscillating in a uniform field', sec: 'Challenge Problems', fig: 'S23-87.jpg',
q: R`<b>Review.</b> An electric dipole in a uniform horizontal electric field is displaced slightly from its equilibrium position as shown in Figure P23.87, where $\theta$ is small. The separation of the charges is $2a$, and each of the two particles has mass $m$. (a) Assuming the dipole is released from this position, show that its angular orientation exhibits simple harmonic motion with a frequency $f = \dfrac{1}{2\pi}\sqrt{\dfrac{qE}{ma}}$. <b>What If?</b> (b) Suppose the masses of the two charged particles in the dipole are not the same even though each particle continues to have charge $q$. Let the masses of the particles be $m_1$ and $m_2$. Show that the frequency of the oscillation in this case is $f = \dfrac{1}{2\pi}\sqrt{\dfrac{qE(m_1+m_2)}{2am_1m_2}}$.`,
sol: meth(R`This is the "dipole released at a small angle" example in the notes: $\tau = I\alpha$ with the small-angle approximation @@n:8@@ @@n:9@@.`) +
st('@@n:8@@ @@k:21.15@@', R`Torque: $\tau = -pE\sin\theta$ with $p = q(2a)$. Small angle: $\sin\theta\approx\theta$.`) +
st('@@n:9@@', R`(a) About the center, $I = 2ma^2$. $I\ddot\theta = -2qaE\,\theta\Rightarrow\ddot\theta = -\dfrac{qE}{ma}\theta$: SHM with $\omega^2 = \dfrac{qE}{ma}$, and $f = \omega/2\pi$.`) +
st('@@n:9@@', R`(b) The net force is zero, so the center of mass stays at rest and the dipole rotates about it. $r_1 = \dfrac{2am_2}{m_1+m_2}$, $r_2 = \dfrac{2am_1}{m_1+m_2}$, so $I = m_1r_1^2+m_2r_2^2 = \dfrac{4a^2m_1m_2}{m_1+m_2}$. The torque of a force couple does not depend on the axis: $2qaE\,\theta$.`) +
st('', R`$\omega^2 = \dfrac{2qaE}{I} = \dfrac{qE(m_1+m_2)}{2am_1m_2}$`) +
ans(R`(a) $f = \dfrac1{2\pi}\sqrt{\dfrac{qE}{ma}}$ ✓ &nbsp; (b) $f = \dfrac1{2\pi}\sqrt{\dfrac{qE(m_1+m_2)}{2am_1m_2}}$ ✓`) });

/* Problems assigned in class (added). */
P.push({ n: 19, level: 'Medium', topic: 'Net force from two charges (vector sum)', sec: "Section 23.3 Coulomb's Law", fig: 'S23-19.jpg',
q: R`A point charge $+2Q$ is at the origin and a point charge $-Q$ is located along the $x$ axis at $x = d$ as in Figure P23.19. Find a symbolic expression for the net force on a third point charge $+Q$ located along the $y$ axis at $y = d$.`,
sol: meth(R`Method: Coulomb force from each charge as a vector (magnitude from Coulomb's law, direction along the line joining them), then add components @@n:1@@ @@n:3@@.`) +
st('@@n:1@@ @@k:21.2@@', R`From $+2Q$ (distance $d$, repulsive, pushes $+Q$ up): $\vec F_1 = \dfrac{k(2Q)(Q)}{d^2}\,\hat\jmath = \dfrac{2kQ^2}{d^2}\,\hat\jmath$.`) +
st('@@n:3@@ @@k:21.2@@', R`From $-Q$ at $(d, 0)$: distance $d\sqrt2$, attractive, so it pulls $+Q$ toward $(d,0)$, i.e. along $\dfrac{\hat\imath - \hat\jmath}{\sqrt2}$. Magnitude $\dfrac{kQ^2}{2d^2}$: $\vec F_2 = \dfrac{kQ^2}{2\sqrt2\,d^2}(\hat\imath - \hat\jmath)$.`) +
st('@@n:3@@', R`Superposition: $\vec F = \dfrac{kQ^2}{d^2}\left[\dfrac{1}{2\sqrt2}\,\hat\imath + \left(2 - \dfrac1{2\sqrt2}\right)\hat\jmath\right] = \dfrac{kQ^2}{d^2}\,(0.354\,\hat\imath + 1.65\,\hat\jmath)$.`) +
st('@@k:21.2@@', R`Magnitude $\sqrt{0.354^2 + 1.646^2} = 1.68$; angle $\tan^{-1}(1.646/0.354) = 77.9^\circ$ above the $+x$ axis.`) +
ans(R`$\vec F = \dfrac{k_eQ^2}{d^2}\left[\dfrac{1}{2\sqrt2}\hat\imath + \left(2 - \dfrac{1}{2\sqrt2}\right)\hat\jmath\right] \approx 1.68\,\dfrac{k_eQ^2}{d^2}$ at $77.9^\circ$ above $+x$`) });

P.push({ n: 20, level: 'Hard', topic: 'Small oscillations between two fixed charges', sec: "Section 23.3 Coulomb's Law", fig: 'S23-20.jpg',
q: R`<b>Review.</b> Two identical particles, each having charge $+q$, are fixed in space and separated by a distance $d$. A third particle with charge $-Q$ is free to move and lies initially at rest on the perpendicular bisector of the two fixed charges a distance $x$ from the midpoint between those charges (Fig. P23.20). (a) Show that if $x$ is small compared with $d$, the motion of $-Q$ is simple harmonic along the perpendicular bisector. (b) Determine the period of that motion. (c) How fast will the charge $-Q$ be moving when it is at the midpoint between the two fixed charges if initially it is released at a distance $a \ll d$ from the midpoint?`,
sol: meth(R`Method: the same setup as the oscillating-charge example in the notes: find the net force, keep the term linear in $x$, and compare with $F = -m\omega^2x$ @@n:2@@. Call the mass of $-Q$ $m$.`) +
st('@@n:2@@ @@k:21.2@@', R`Each $+q$ attracts $-Q$ with magnitude $\dfrac{kqQ}{x^2 + d^2/4}$. The components along the line joining the fixed charges cancel; the components along $x$ add, each with the factor $\cos\theta = \dfrac{x}{\sqrt{x^2 + d^2/4}}$.`) +
st('@@n:2@@', R`(a) $F_x = -\dfrac{2kqQ\,x}{(x^2 + d^2/4)^{3/2}}$. For $x\ll d$, drop $x^2$: $F_x \approx -\dfrac{2kqQ}{(d/2)^3}x = -\dfrac{16kqQ}{d^3}\,x$. A restoring force proportional to the displacement: simple harmonic motion.`) +
st('@@n:2@@', R`Compare with $m\ddot x = -m\omega^2x$: $\omega^2 = \dfrac{16kqQ}{md^3}$.`) +
st('@@n:2@@', R`(b) $T = \dfrac{2\pi}\omega = \dfrac{2\pi}{4}\sqrt{\dfrac{md^3}{kqQ}} = \dfrac\pi2\sqrt{\dfrac{md^3}{k_eqQ}}$.`) +
st('@@n:2@@', R`(c) Released from rest at amplitude $a$: the speed is largest at the center, $v_{\max} = \omega a = 4a\sqrt{\dfrac{k_eqQ}{md^3}}$.`) +
ans(R`(a) $F_x\approx-(16k_eqQ/d^3)\,x$ ⇒ SHM &nbsp; (b) $T = \dfrac\pi2\sqrt{\dfrac{md^3}{k_eqQ}}$ &nbsp; (c) $v = 4a\sqrt{\dfrac{k_eqQ}{md^3}}$`) });

P.push({ n: 42, level: 'Medium', topic: 'Rod: field at a point off its end', sec: 'Section 23.5 Electric Field of a Continuous Charge Distribution', fig: 'S23-42.jpg',
q: R`A uniformly charged rod of length $L$ and total charge $Q$ lies along the $x$ axis as shown in Figure P23.42. (a) Find the components of the electric field at the point $P$ on the $y$ axis a distance $d$ from the origin. (b) What are the approximate values of the field components when $d \gg L$? Explain why you would expect these results.`,
sol: meth(R`Method: split the rod into pieces $dq = \lambda\,dx$ with $\lambda = Q/L$, write $d\vec E$ of each piece, and integrate each component @@n:9@@ @@n:11@@.`) +
st('@@n:9@@ @@k:21.7@@', R`Piece at $x$ (from 0 to $L$): distance $r = \sqrt{x^2 + d^2}$, and $d\vec E$ points from the piece to $P$, along $\dfrac{-x\,\hat\imath + d\,\hat\jmath}{r}$. So $dE_x = -\dfrac{k\lambda\,x\,dx}{(x^2 + d^2)^{3/2}}$, $dE_y = \dfrac{k\lambda\,d\,dx}{(x^2 + d^2)^{3/2}}$.`) +
st('@@n:11@@', R`$E_x = -k\lambda\displaystyle\int_0^L\frac{x\,dx}{(x^2 + d^2)^{3/2}} = -k\lambda\left[-\frac{1}{\sqrt{x^2 + d^2}}\right]_0^L = -k\lambda\left(\frac1d - \frac1{\sqrt{L^2 + d^2}}\right)$.`) +
st('@@n:11@@', R`$E_y = k\lambda d\displaystyle\int_0^L\frac{dx}{(x^2 + d^2)^{3/2}} = k\lambda d\left[\frac{x}{d^2\sqrt{x^2 + d^2}}\right]_0^L = \frac{k\lambda L}{d\sqrt{L^2 + d^2}}$ (same integral as with $x = d\tan\theta$ in the notes).`) +
st('', R`(a) With $\lambda = Q/L$: $E_x = -\dfrac{k_eQ}{Ld}\left(1 - \dfrac{d}{\sqrt{L^2 + d^2}}\right)$, &nbsp; $E_y = \dfrac{k_eQ}{d\sqrt{L^2 + d^2}}$.`) +
st('@@k:21.7@@', R`(b) $d\gg L$: $E_y \to \dfrac{k_eQ}{d^2}$. For $E_x$, $\dfrac{d}{\sqrt{L^2 + d^2}} \approx 1 - \dfrac{L^2}{2d^2}$, so $E_x \approx -\dfrac{k_eQL}{2d^3}\to0$. From far away the rod looks like a point charge at the origin, whose field at $P$ is $k_eQ/d^2$ straight along $+y$.`) +
ans(R`(a) $E_x = -\dfrac{k_eQ}{Ld}\left(1 - \dfrac{d}{\sqrt{L^2 + d^2}}\right)$, $E_y = \dfrac{k_eQ}{d\sqrt{L^2 + d^2}}$ &nbsp; (b) $E_x\approx0$, $E_y\approx k_eQ/d^2$ (point charge)`) });

P.push({ n: 45, level: 'Medium', topic: 'Semicircular rod: field at the center', sec: 'Section 23.5 Electric Field of a Continuous Charge Distribution', fig: 'S23-45.jpg',
q: R`A uniformly charged insulating rod of length 14.0 cm is bent into the shape of a semicircle as shown in Figure P23.45. The rod has a total charge of $-7.50\ \mu$C. Find (a) the magnitude and (b) the direction of the electric field at $O$, the center of the semicircle.`,
sol: meth(R`Method: the semicircle example in the notes, with constant $\lambda$: every piece is at distance $R$, the components along the diameter cancel @@n:10@@.`) +
st('', R`Radius: $\pi R = 0.140$ m, so $R = 0.0446$ m. Charge per length: $|\lambda| = \dfrac{7.50\times10^{-6}}{0.140} = 5.36\times10^{-5}$ C/m.`) +
st('@@n:10@@ @@k:21.7@@', R`A piece at angle $\theta$ (measured from the symmetry axis) gives $dE = \dfrac{k|\lambda|R\,d\theta}{R^2}$; only the component along the axis survives: $E = \dfrac{k|\lambda|}{R}\displaystyle\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta = \dfrac{2k|\lambda|}{R}$.`) +
st('', R`(a) $E = \dfrac{2(8.99\times10^9)(5.36\times10^{-5})}{0.0446} = 2.16\times10^7$ N/C.`) +
st('@@k:21.7@@', R`(b) The charge is negative, so the field points toward the rod: from $O$ toward the middle of the arc, i.e. to the left in the figure.`) +
ans(R`(a) $2.16\times10^7$ N/C &nbsp; (b) to the left (toward the rod)`) });

P.push({ n: 46, level: 'Hard', topic: 'Cylinders built from rings and disks', sec: 'Section 23.5 Electric Field of a Continuous Charge Distribution', fig: 'S23-46.jpg',
q: R`(a) Consider a uniformly charged, thin-walled, right circular cylindrical shell having total charge $Q$, radius $R$, and length $\ell$. Determine the electric field at a point a distance $d$ from the right side of the cylinder as shown in Figure P23.46. <i>Suggestion:</i> Use the result of Example 23.8 and treat the cylinder as a collection of ring charges. (b) <b>What If?</b> Consider now a solid cylinder with the same dimensions and carrying the same charge, uniformly distributed through its volume. Use the result of Example 23.9 to find the field it creates at the same point.`,
sol: meth(R`Method: slice the cylinder perpendicular to its axis. (a) Each slice is a ring (notes, ring on its axis); (b) each slice is a disk (notes, disk on its axis). Add the slices with an integral @@n:12@@ @@n:13@@.`) +
st('@@n:12@@ @@k:21.8@@', R`(a) Ring of charge $q$ and radius $R$, at axial distance $x$: $E = \dfrac{kq\,x}{(x^2 + R^2)^{3/2}}$. A slice of thickness $dx$ carries $dq = \dfrac{Q}{\ell}dx$. Slices lie between $x = d$ and $x = d + \ell$ from the point.`) +
st('@@n:12@@', R`$E = \dfrac{kQ}{\ell}\displaystyle\int_d^{d + \ell}\frac{x\,dx}{(x^2 + R^2)^{3/2}} = \dfrac{kQ}{\ell}\left[-\frac{1}{\sqrt{x^2 + R^2}}\right]_d^{d + \ell} = \dfrac{k_eQ}{\ell}\left[\dfrac{1}{\sqrt{d^2 + R^2}} - \dfrac{1}{\sqrt{(d + \ell)^2 + R^2}}\right]$, along the axis (away from the cylinder for $Q > 0$).`) +
st('@@n:13@@ @@k:21.11@@', R`(b) Disk with charge density $\sigma$: $E = 2\pi k\sigma\left[1 - \dfrac{x}{\sqrt{x^2 + R^2}}\right]$. A slice of thickness $dx$ has charge $\dfrac Q\ell dx$ spread over $\pi R^2$: $\sigma = \dfrac{Q\,dx}{\pi R^2\ell}$. So $dE = \dfrac{2kQ}{R^2\ell}\left[1 - \dfrac{x}{\sqrt{x^2 + R^2}}\right]dx$.`) +
st('@@n:13@@', R`$E = \dfrac{2kQ}{R^2\ell}\Big[x - \sqrt{x^2 + R^2}\Big]_d^{d + \ell} = \dfrac{2k_eQ}{R^2\ell}\left[\ell + \sqrt{d^2 + R^2} - \sqrt{(d + \ell)^2 + R^2}\right]$.`) +
st('@@k:21.7@@', R`Check: for $d\gg R,\ell$ both reduce to $k_eQ/d^2$ (expand the roots), as for a point charge.`) +
ans(R`(a) $E = \dfrac{k_eQ}{\ell}\left[\dfrac{1}{\sqrt{d^2 + R^2}} - \dfrac{1}{\sqrt{(d + \ell)^2 + R^2}}\right]$ &nbsp; (b) $E = \dfrac{2k_eQ}{R^2\ell}\left[\ell + \sqrt{d^2 + R^2} - \sqrt{(d + \ell)^2 + R^2}\right]$, both along the axis`) });

P.push({ n: 63, level: 'Medium', topic: 'Line charge with nonuniform density', sec: 'Additional Problems',
q: R`A line of charge starts at $x = +x_0$ and extends to positive infinity. The linear charge density is $\lambda = \lambda_0x_0/x$, where $\lambda_0$ is a constant. Determine the electric field at the origin.`,
sol: meth(R`Method: like the nonuniform rod in the notes: $dq = \lambda(x)\,dx$, each piece is a point charge at distance $x$ @@n:4@@ @@n:9@@.`) +
st('@@n:4@@ @@k:21.7@@', R`Piece at $x$: $dq = \dfrac{\lambda_0x_0}{x}dx$, distance $x$ from the origin. Its field at the origin points away from it (for $\lambda_0 > 0$), i.e. in the $-x$ direction: $dE = \dfrac{k\,dq}{x^2} = k\lambda_0x_0\dfrac{dx}{x^3}$.`) +
st('@@n:9@@', R`All pieces give the same direction, so add magnitudes: $E = k\lambda_0x_0\displaystyle\int_{x_0}^{\infty}\frac{dx}{x^3} = k\lambda_0x_0\left[-\frac{1}{2x^2}\right]_{x_0}^{\infty} = \frac{k\lambda_0x_0}{2x_0^2}$.`) +
ans(R`$\vec E = -\dfrac{k_e\lambda_0}{2x_0}\,\hat\imath$ (pointing away from the line)`) });

P.push({ n: 82, level: 'Hard', topic: 'Charge oscillating on the axis of a ring', sec: 'Additional Problems', fig: 'S23-82.jpg',
q: R`<b>Review.</b> A negatively charged particle $-q$ is placed at the center of a uniformly charged ring, where the ring has a total positive charge $Q$ as shown in Figure P23.82. The particle, confined to move along the $x$ axis, is moved a small distance $x$ along the axis (where $x\ll a$) and released. Show that the particle oscillates in simple harmonic motion with a frequency given by $$f = \frac{1}{2\pi}\left(\frac{k_eqQ}{ma^3}\right)^{1/2}$$`,
sol: meth(R`Method: field of a ring on its axis (notes), force $\vec F = (-q)\vec E$, then linearize as in the oscillation example of the notes @@n:12@@ @@n:2@@.`) +
st('@@n:12@@ @@k:21.8@@', R`On the axis: $E_x = \dfrac{kQx}{(x^2 + a^2)^{3/2}}$ (away from the ring center for $x > 0$).`) +
st('@@k:21.4@@', R`Force on $-q$: $F_x = -qE_x = -\dfrac{kqQ\,x}{(x^2 + a^2)^{3/2}}$, back toward the center on either side.`) +
st('@@n:2@@', R`For $x\ll a$: $F_x\approx-\dfrac{kqQ}{a^3}\,x$, a linear restoring force, so the motion is SHM with $\omega^2 = \dfrac{kqQ}{ma^3}$.`) +
st('@@n:2@@', R`$f = \dfrac{\omega}{2\pi} = \dfrac{1}{2\pi}\sqrt{\dfrac{k_eqQ}{ma^3}}$. ✓`) +
ans(R`$F_x\approx-(k_eqQ/a^3)\,x$ ⇒ SHM with $f = \dfrac1{2\pi}\sqrt{\dfrac{k_eqQ}{ma^3}}$`) });

P.push({ n: 84, level: 'Hard', topic: 'Force between two charged rods', sec: 'Challenge Problems', fig: 'S23-84.jpg',
q: R`Identical thin rods of length $2a$ carry equal charges $+Q$ uniformly distributed along their lengths. The rods lie along the $x$ axis with their centers separated by a distance $b > 2a$ (Fig. P23.84). Show that the magnitude of the force exerted by the left rod on the right one is $$F = \left(\frac{k_eQ^2}{4a^2}\right)\ln\left(\frac{b^2}{b^2 - 4a^2}\right)$$`,
sol: meth(R`Method: field of the left rod at a point on its axis (notes: rod, field at $x$ beyond its end), then the force on each piece $dq$ of the right rod, integrated @@n:10@@ @@n:9@@.`) +
st('@@n:10@@ @@k:21.7@@', R`Left rod from $-a$ to $a$, $\lambda = Q/2a$. At a point $x > a$: $E(x) = k\lambda\displaystyle\int_{-a}^{a}\frac{dx'}{(x - x')^2} = k\lambda\left[\frac{1}{x - a} - \frac{1}{x + a}\right]$, along $+x$.`) +
st('@@k:21.4@@', R`A piece $dq = \lambda\,dx$ of the right rod (from $b - a$ to $b + a$) feels $dF = E(x)\,\lambda\,dx$.`) +
st('@@n:9@@', R`$F = k\lambda^2\displaystyle\int_{b-a}^{b+a}\left[\frac{1}{x - a} - \frac{1}{x + a}\right]dx = k\lambda^2\Big[\ln\frac{x - a}{x + a}\Big]_{b-a}^{b+a} = k\lambda^2\left[\ln\frac{b}{b + 2a} - \ln\frac{b - 2a}{b}\right]$.`) +
st('', R`$= k\lambda^2\ln\dfrac{b^2}{(b + 2a)(b - 2a)} = \dfrac{k_eQ^2}{4a^2}\ln\dfrac{b^2}{b^2 - 4a^2}$, using $\lambda^2 = Q^2/4a^2$. ✓`) +
st('@@k:21.2@@', R`Check: for $b\gg a$, $\ln\dfrac{1}{1 - 4a^2/b^2}\approx\dfrac{4a^2}{b^2}$, so $F\to k_eQ^2/b^2$, Coulomb's law for two point charges.`) +
ans(R`$F = \dfrac{k_eQ^2}{4a^2}\ln\dfrac{b^2}{b^2 - 4a^2}$ (repulsive)`) });

P.sort((a, b) => (typeof a.n === 'number' ? 1 : 0) - (typeof b.n === 'number' ? 1 : 0) || (typeof a.n === 'number' ? a.n - b.n : String(a.n).localeCompare(String(b.n))));
window.SITE.add(ch);
})();
