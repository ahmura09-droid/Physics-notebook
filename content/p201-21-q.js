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

window.SITE.add(ch);
})();
