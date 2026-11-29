/* PHYS 201 · Chapter 29 problems: 6 selected from Serway 9e Chapter 31, warm-up → hard, one per type. */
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
sol: meth(R`Method: $\oint\vec E\cdot d\vec l = -d\Phi_B/dt$ on a circle of radius $r$ inside the solenoid, where $B = \mu_0nI$ (Book Section 29.5; the notes do not treat induced E-fields).`) +
st('@@k:29.10@@ @@k:28.23@@', R`(a) Inside ($r\lt R$): $E(2\pi r) = \pi r^2\dfrac{dB}{dt}$, so $E = \dfrac r2\mu_0n\dfrac{dI}{dt}$.`) +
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

window.SITE.add(ch);
})();
