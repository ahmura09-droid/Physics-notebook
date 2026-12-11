/* PHYS 201 · Chapter 29 problems: 6 selected from Serway 9e Chapter 31, warm-up → hard, one per type,
   then the worked examples of the "Finale kadar" lecture notes (badges "Final notes p."). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_29;
const P = ch.problems;

P.push({ n: 9, level: 'Example', topic: "Faraday's law with B(t)", sec: "Section 31.1 Faraday's Law of Induction",
q: R`A 30-turn circular coil of radius 4.00 cm and resistance 1.00 Ω is placed in a magnetic field directed perpendicular to the plane of the coil. The magnitude of the magnetic field varies in time according to the expression $B = 0.0100t + 0.0400t^2$, where $B$ is in teslas and $t$ is in seconds. Calculate the induced emf in the coil at $t = 5.00$ s.`,
sol: meth(R`Method: Faraday's law $\mathcal{E} = -N\,d\Phi_B/dt$ with $\Phi_B = BA$ @@n:83@@.`) +
st('@@n:83@@ @@k:29.4@@', R`The area is fixed and $\vec B\perp$ plane: $|\mathcal{E}| = NA\dfrac{dB}{dt}$, with $\dfrac{dB}{dt} = 0.0100 + 0.0800t$.`) +
st('', R`At $t = 5.00$ s: $dB/dt = 0.0100 + 0.400 = 0.410$ T/s. $A = \pi(0.0400)^2 = 5.03\times10^{-3}$ m².`) +
st('', R`$|\mathcal{E}| = (30)(5.03\times10^{-3})(0.410) = 6.18\times10^{-2}$ V. (The induced current would be 61.8 mA in the 1.00 Ω coil.)`) +
ans(R`$|\mathcal{E}| = 61.8$ mV`) });

P.push({ n: 13, level: 'Medium', topic: 'Flux of a long wire through a loop', sec: "Section 31.1 Faraday's Law of Induction", fig: 'S31-13.jpg',
q: R`A loop of wire in the shape of a rectangle of width $w$ and length $L$ and a long, straight wire carrying a current $I$ lie on a tabletop as shown in Figure P31.13. (a) Determine the magnetic flux through the loop due to the current $I$. (b) Suppose the current is changing with time according to $I = a + bt$, where $a$ and $b$ are constants. Determine the emf that is induced in the loop if $b = 10.0$ A/s, $h = 1.00$ cm, $w = 10.0$ cm, and $L = 1.00$ m. (c) What is the direction of the induced current in the rectangle?`,
sol: meth(R`Method: $B = \mu_0I/2\pi r$ varies across the loop, so integrate over strips of width $dr$, as in the notes' wire-and-loop example @@n:86@@ @@n:87@@.`) +
st('@@n:86@@ @@k:28.9@@', R`(a) A strip at distance $r$ with area $L\,dr$: $d\Phi_B = \dfrac{\mu_0I}{2\pi r}L\,dr$. $\Phi_B = \dfrac{\mu_0IL}{2\pi}\displaystyle\int_h^{h+w}\frac{dr}{r} = \frac{\mu_0IL}{2\pi}\ln\frac{h+w}{h}$.`) +
st('@@n:83@@ @@k:29.3@@', R`(b) Only $I$ changes: $|\mathcal{E}| = \dfrac{\mu_0L}{2\pi}\ln\dfrac{h+w}{h}\dfrac{dI}{dt} = (2\times10^{-7})(1.00)(\ln11)(10.0) = 4.80\times10^{-6}$ V.`) +
st('@@n:83@@', R`(c) Below a wire with current to the right, $\vec B$ points into the table (page). That flux is increasing, so by Lenz's law the induced current makes a field out of the page inside the loop: <b>counterclockwise</b>.`) +
ans(R`(a) $\Phi_B = \dfrac{\mu_0IL}{2\pi}\ln\dfrac{h+w}{h}$ &nbsp; (b) $4.80\ \mu$V &nbsp; (c) counterclockwise`) });

P.push({ n: 27, level: 'Example', topic: 'Slidewire generator: force and power', sec: "Section 31.3 Lenz's Law", fig: 'S31-26.jpg',
q: R`Figure P31.26 shows a top view of a bar that can slide on two frictionless rails. The resistor is $R = 6.00$ Ω, and a 2.50-T magnetic field is directed perpendicularly downward, into the paper. Let $\ell = 1.20$ m. (a) Calculate the applied force required to move the bar to the right at a constant speed of 2.00 m/s. (b) At what rate is energy delivered to the resistor?`,
sol: meth(R`Method: motional emf $B\ell v$ @@n:84@@, the current, then the magnetic force on the bar, as in the sliding-bar example of the notes @@n:87@@.`) +
st('@@n:84@@ @@k:29.6@@', R`$\mathcal{E} = B\ell v = (2.50)(1.20)(2.00) = 6.00$ V, so $I = \mathcal{E}/R = 1.00$ A.`) +
st('@@n:87@@ @@k:27.17@@', R`(a) Force on the bar: $F_B = I\ell B = (1.00)(1.20)(2.50) = 3.00$ N, to the left (Lenz). Constant speed needs $F_{\text{app}} = 3.00$ N to the right.`) +
st('@@k:25.18@@', R`(b) $P = I^2R = (1.00)^2(6.00) = 6.00$ W. Check: $F_{\text{app}}v = (3.00)(2.00) = 6.00$ W ✓.`) +
ans(R`(a) 3.00 N, to the right &nbsp; (b) 6.00 W`) });

P.push({ n: 28, level: 'Hard', topic: 'Coasting bar: magnetic braking', sec: "Section 31.3 Lenz's Law", fig: 'S31-26.jpg',
q: R`A metal rod of mass $m$ slides without friction along two parallel horizontal rails, separated by a distance $\ell$ and connected by a resistor $R$, as shown in Figure P31.26. A uniform vertical magnetic field of magnitude $B$ is applied perpendicular to the plane of the paper. The applied force shown in the figure acts only for a moment, to give the rod a speed $v$. In terms of $m$, $\ell$, $R$, $B$, and $v$, find the distance the rod will then slide as it coasts to a stop.`,
sol: meth(R`Method: exactly the "conducting bar sliding on rails" example in the notes: Newton's second law with the magnetic drag force @@n:87@@ @@n:88@@.`) +
st('@@n:87@@', R`At speed $v'$: $\mathcal{E} = B\ell v'$, $I = B\ell v'/R$, and the drag force is $F = I\ell B = \dfrac{B^2\ell^2v'}{R}$, opposite to the motion.`) +
st('@@n:88@@', R`Newton: $m\dfrac{dv'}{dt} = -\dfrac{B^2\ell^2}{R}v'$, so $v'(t) = v\,e^{-t/\tau}$ with $\tau = \dfrac{mR}{B^2\ell^2}$, as in the notes.`) +
st('', R`Distance: $x = \displaystyle\int_0^\infty v\,e^{-t/\tau}dt = v\tau$. (Or write $m\,v'\dfrac{dv'}{dx} = -\dfrac{B^2\ell^2}{R}v'$, so $dv' = -\dfrac{B^2\ell^2}{mR}dx$: the speed drops linearly with distance.)`) +
ans(R`$x = \dfrac{mvR}{B^2\ell^2}$`) });

P.push({ n: 41, level: 'Medium', topic: 'Induced electric field inside a solenoid', sec: 'Section 31.4 Induced emf and Electric Fields',
q: R`A long solenoid with $1.00\times10^3$ turns per meter and radius 2.00 cm carries an oscillating current $I = 5.00\sin100\pi t$, where $I$ is in amperes and $t$ is in seconds. (a) What is the electric field induced at a radius $r = 1.00$ cm from the axis of the solenoid? (b) What is the direction of this electric field when the current is increasing counterclockwise in the solenoid?`,
sol: meth(R`Method: $\oint\vec E\cdot d\vec l = -d\Phi_B/dt$ on a circle of radius $r$ inside the solenoid, where $B = \mu_0nI$ the same Faradian-loop method as the solenoid example of the notes @@f:10@@.`) +
st('@@f:10@@ @@k:29.10@@ @@k:28.23@@', R`(a) Inside ($r\lt R$): $E(2\pi r) = \pi r^2\dfrac{dB}{dt}$, so $E = \dfrac r2\mu_0n\dfrac{dI}{dt}$.`) +
st('', R`$\dfrac{dI}{dt} = 500\pi\cos100\pi t$. $E = \dfrac{0.0100}{2}(4\pi\times10^{-7})(1000)(500\pi)\cos100\pi t = (9.87\times10^{-3}\ \text{V/m})\cos100\pi t$.`) +
st('', R`(b) A counterclockwise current makes $\vec B$ out of the page, and it is increasing. The induced $\vec E$ drives charges so as to oppose this (Lenz): <b>clockwise</b>.`) +
ans(R`(a) $E = (9.87\ \text{mV/m})\cos(100\pi t)$ &nbsp; (b) clockwise`) });

P.push({ n: 74, level: 'Medium', topic: 'Motional emf in a nonuniform field', sec: 'Additional Problems', fig: 'S31-74.jpg',
q: R`A conducting rod of length $\ell$ moves with velocity $\vec v$ parallel to a long wire carrying a steady current $I$. The axis of the rod is maintained perpendicular to the wire with the near end a distance $r$ away (Fig. P31.74). Show that the magnitude of the emf induced in the rod is $|\mathcal{E}| = \dfrac{\mu_0Iv}{2\pi}\ln\left(1+\dfrac{\ell}{r}\right)$.`,
sol: meth(R`Method: the same setup as the rod-near-a-wire example in the notes: $\mathcal{E} = \int(\vec v\times\vec B)\cdot d\vec l$ with $B = \mu_0I/2\pi x$ @@n:86@@.`) +
st('@@n:86@@ @@k:29.7@@', R`At distance $x$ from the wire, $B = \dfrac{\mu_0I}{2\pi x}$, perpendicular to both $\vec v$ and the rod. A piece $dx$ contributes $d\mathcal{E} = vB\,dx$.`) +
st('', R`$|\mathcal{E}| = \displaystyle\int_r^{r+\ell}\frac{\mu_0Iv}{2\pi x}dx = \frac{\mu_0Iv}{2\pi}\ln\frac{r+\ell}{r} = \frac{\mu_0Iv}{2\pi}\ln\left(1+\frac{\ell}{r}\right)$ ✓.`) +
st('@@k:29.6@@', R`Direction: to the right of a wire with current up, $\vec B$ is into the page. $\vec v\times\vec B = \hat\jmath\times(-\hat k) = -\hat\imath$, so positive charges are pushed toward the wire: the <b>near end is at the higher potential</b>.`) +
ans(R`$|\mathcal{E}| = \dfrac{\mu_0Iv}{2\pi}\ln\left(1+\dfrac{\ell}{r}\right)$ ✓ (near end positive)`) });

/* ---- Worked examples from the lecture notes "Finale kadar" (Final notes pp. 7–11, 22–26) ---- */
P.push({ n: 'N1', label: 'Notes example 1', book: 'Lecture notes', level: 'Example', topic: 'Rod pushed by a battery on rails', sec: 'Final notes p.7 · Motional emf', fig: 'N-rodbattery.jpg',
q: R`A conducting rod of mass $m$ and length $\ell$ rests on two horizontal frictionless rails of zero resistance (the circuit has resistance $R$). The rails are connected through a switch $S$ to a battery of emf $\mathcal{E}_0$, and a uniform field $\vec B$ points into the page. The switch is closed at $t = 0$ with the rod at rest. Find the velocity $v(t)$ of the rod.`,
sol: meth(R`Method (notes): the battery current gives a magnetic force; as the rod moves, its motional emf $B\ell v$ opposes the battery; write Newton's second law and integrate @@f:7@@.`) +
st('@@f:7@@ @@k:27.19@@', R`Just after closing: $I_0 = \mathcal{E}_0/R$ and the force on the rod is $\vec F_0 = I_0\vec\ell\times\vec B = I_0\ell B\,\hat\imath$, so the rod starts to the right.`) +
st('@@f:7@@ @@k:29.3@@', R`With $dA$ out of the page, $\Phi = \int\vec B\cdot d\vec A = -B\ell x$. The induced emf is $\mathcal{E}_i = -\dfrac{d\Phi}{dt} = B\ell\dfrac{dx}{dt} = B\ell v$ (counterclockwise, against the battery).`) +
st('@@f:7@@', R`Net emf $\mathcal{E}_0 - B\ell v$ (clockwise), so $I = \dfrac{\mathcal{E}_0 - B\ell v}{R}$ and $F = I\ell B = \dfrac{(\mathcal{E}_0 - B\ell v)\ell B}{R}$.`) +
st('@@f:7@@', R`$m\dfrac{dv}{dt} = \dfrac{(\mathcal{E}_0 - B\ell v)\ell B}{R}\Rightarrow\displaystyle\int_0^{v}\frac{dv}{\mathcal{E}_0 - B\ell v} = \frac{B\ell}{mR}\int_0^t dt\Rightarrow -\frac{1}{B\ell}\ln\frac{\mathcal{E}_0 - B\ell v}{\mathcal{E}_0} = \frac{B\ell}{mR}t$.`) +
st('', R`Solve for $v$: $\mathcal{E}_0 - B\ell v = \mathcal{E}_0e^{-B^2\ell^2t/mR}$. As $t\to\infty$ the current stops when $B\ell v = \mathcal{E}_0$.`) +
ans(R`$v(t) = \dfrac{\mathcal{E}_0}{B\ell}\left(1 - e^{-B^2\ell^2t/mR}\right)$, terminal speed $\mathcal{E}_0/B\ell$`) });

P.push({ n: 'N2', label: 'Notes example 2', book: 'Lecture notes', level: 'Example', topic: 'Induced E inside and outside a solenoid', sec: 'Final notes p.10 · Induced electric fields', fig: 'N-solenoidE.jpg',
q: R`A long solenoid has radius $R$ and $n$ turns per unit length. The current $I(t)$ in the solenoid varies with time. Find the induced electric field both inside ($r\lt R$) and outside ($r\gt R$).`,
sol: meth(R`Method (notes): Faraday's law for the induced field, $\oint\vec E\cdot d\vec l = -\dfrac{d}{dt}\int\vec B\cdot d\vec A$, on a circular "Faradian loop" of radius $r$; $B = \mu_0nI$ inside and $0$ outside @@f:9@@ @@f:10@@.`) +
st('@@f:10@@ @@k:28.23@@', R`Take $\vec B$ into the page, $d\vec A$ out of the page, so $d\vec l$ is counterclockwise (right-hand rule). If the answer comes out negative, $\vec E$ points the other way.`) +
st('@@f:10@@ @@k:29.22@@', R`(i) $r\lt R$: $E(2\pi r) = -\dfrac{d}{dt}\left(-\mu_0nI\,\pi r^2\right)\Rightarrow\vec E = \dfrac12\mu_0n\dfrac{dI}{dt}\,r\,\hat\theta$.`) +
st('@@f:10@@', R`(ii) $r\gt R$: flux exists only inside $R$ (use $R$, not $r$, in the area): $E(2\pi r) = \dfrac{d}{dt}\left(\mu_0nI\,\pi R^2\right)\Rightarrow\vec E = \dfrac12\mu_0nR^2\dfrac{dI}{dt}\dfrac1r\,\hat\theta$.`) +
st('@@k:29.11@@', R`Check at $r = R$ both give $\tfrac12\mu_0nR\,dI/dt$: $E$ is continuous, grows like $r$ inside and falls like $1/r$ outside even though $B = 0$ there.`) +
ans(R`$E = \tfrac12\mu_0n\dfrac{dI}{dt}r$ for $r\lt R$; &nbsp; $E = \dfrac{\mu_0nR^2}{2r}\dfrac{dI}{dt}$ for $r\gt R$ (tangential, $\hat\theta$)`) });

P.push({ n: 'N3', label: 'Notes example 3', book: 'Lecture notes', level: 'Example', topic: 'Circular RC circuit in a changing B', sec: 'Final notes p.11 · Induced electric fields', fig: 'N-circRC.jpg',
q: R`A circular circuit of radius $a$ contains a resistor $R$ and a capacitor $C$. A uniform field $\vec B(t)$ out of the page fills the circle and decreases as $dB/dt = -k$ ($k\gt0$). (i) Find the induced electric field and emf in the wire. (ii) Find the final charge $Q$ on the capacitor when it is fully charged.`,
sol: meth(R`Method (notes): use the circuit itself as the Faradian loop and apply Faraday's law; the capacitor finally charges to the emf, $Q = \mathcal{E}C$ @@f:11@@.`) +
st('@@f:11@@ @@k:29.22@@', R`(i) $\oint\vec E\cdot d\vec l = -\dfrac{d}{dt}\int\vec B\cdot d\vec A\Rightarrow E(2\pi a) = -\dfrac{d}{dt}(B\pi a^2)\Rightarrow E = -\dfrac12\dfrac{dB}{dt}a = \dfrac12ka$.`) +
st('@@f:11@@ @@k:29.3@@', R`Emf: $\mathcal{E} = -\dfrac{d\Phi}{dt} = -\dfrac{d}{dt}(B\pi a^2) = k\pi a^2$ (equal to $E\cdot2\pi a$ ✓).`) +
st('@@f:11@@ @@k:24.1@@', R`(ii) When the current stops, the capacitor voltage equals the emf: $Q = \mathcal{E}C = k\pi a^2C$.`) +
ans(R`(i) $E = \tfrac12ka$, $\mathcal{E} = k\pi a^2$ &nbsp; (ii) $Q = k\pi a^2C$`) });

P.push({ n: 'N4', label: 'Notes example 4', book: 'Lecture notes', level: 'Medium', topic: 'B field of a charging capacitor (displacement current)', sec: "Final notes pp.22–26 · Maxwell's equations", fig: 'N-capacitor.jpg',
q: R`A parallel-plate capacitor with circular plates of radius $R$ is being charged by a current $I$. Find the magnetic field (a) outside the capacitor on the wire, at distance $r$ from the axis, (b) between the plates for $r\lt R$, and (c) between the plates for $r\gt R$. Show why Ampere's law without the displacement current fails.`,
sol: meth(R`Method (notes): find $dE/dt$ between the plates with Gauss's law, then use the Ampere–Maxwell law $\oint\vec B\cdot d\vec l = \mu_0I_{\text{enc}} + \mu_0\epsilon_0\dfrac{d}{dt}\int\vec E\cdot d\vec A$ on circles of radius $r$ @@f:22@@ @@f:24@@.`) +
st('@@f:23@@ @@k:29.18@@', R`Gauss's law on a cylinder around the left plate ($E$ only between the plates, over area $\pi R^2$): $E\pi R^2 = \dfrac{q}{\epsilon_0}\Rightarrow\dfrac{dE}{dt} = \dfrac{1}{\pi\epsilon_0R^2}\dfrac{dq}{dt} = \dfrac{I}{\pi\epsilon_0R^2}$.`) +
st('@@f:24@@ @@k:28.20@@', R`(a) Around the wire with a flat surface $S_1$: $B(2\pi r) = \mu_0I\Rightarrow B = \dfrac{\mu_0I}{2\pi r}$. With a bag-shaped surface $S_2$ through the gap, no current crosses, so plain Ampere gives $B = 0$: a contradiction, because a surface bounded by a loop is not unique @@f:23@@.`) +
st('@@f:25@@ @@k:29.14@@', R`The extra term fixes it: through $S_2$, $\mu_0\epsilon_0\dfrac{d}{dt}\displaystyle\int\vec E\cdot d\vec A = \mu_0\epsilon_0\dfrac{d}{dt}\frac{q}{\epsilon_0} = \mu_0I$, so again $B = \dfrac{\mu_0I}{2\pi r}$ ✓. $I_d = \epsilon_0\dfrac{d}{dt}\int\vec E\cdot d\vec A$ is the displacement current.`) +
st('@@f:26@@ @@k:29.17@@', R`(b) $r\lt R$: $B(2\pi r) = 0 + \mu_0\epsilon_0\dfrac{dE}{dt}\pi r^2\Rightarrow B = \dfrac{\mu_0\epsilon_0}{2}\dfrac{dE}{dt}r = \dfrac{\mu_0I}{2\pi R^2}r$.`) +
st('@@f:26@@', R`(c) $r\gt R$: only the area $\pi R^2$ has $E$: $B(2\pi r) = \mu_0\epsilon_0\dfrac{dE}{dt}\pi R^2\Rightarrow B = \dfrac{\mu_0I}{2\pi r}$, the same as around the wire.`) +
ans(R`(a) $\dfrac{\mu_0I}{2\pi r}$ &nbsp; (b) $\dfrac{\mu_0Ir}{2\pi R^2}$ ($r\lt R$) &nbsp; (c) $\dfrac{\mu_0I}{2\pi r}$ ($r\gt R$); direction $\hat\theta$`) });

window.SITE.add(ch);
})();
