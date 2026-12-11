/* PHYS 201 · Chapter 30 problems: 6 selected from Serway 9e Chapter 32, warm-up → hard, one per type.
   Solutions follow the "Finale kadar" lecture notes (Ch. 30, badges "Final notes p."), then the book.
   The notes' worked examples are added at the end. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_30;
const P = ch.problems;

P.push({ n: 4, level: 'Example', topic: 'Inductance of a solenoid', sec: 'Section 32.1 Self-Induction and Inductance',
q: R`A solenoid of radius 2.50 cm has 400 turns and a length of 20.0 cm. Find (a) its inductance and (b) the rate at which current must change through it to produce an emf of 75.0 mV.`,
sol: meth(R`Method: $L = N\Phi_B/i$ with the solenoid field $B = \mu_0ni$, as in the solenoid example of the notes @@f:13@@, then $|\mathcal{E}| = L\,di/dt$ @@f:12@@.`) +
st('@@f:13@@ @@k:28.23@@', R`$B = \mu_0\dfrac N\ell i$, $\Phi_B = BA$, so $L = \dfrac{N\Phi_B}{i} = \dfrac{\mu_0N^2A}{\ell}$.`) +
st('@@k:30.6@@', R`(a) $L = \dfrac{(4\pi\times10^{-7})(400)^2\pi(0.0250)^2}{0.200} = 1.97\times10^{-3}$ H.`) +
st('@@k:30.7@@', R`(b) $\dfrac{di}{dt} = \dfrac{|\mathcal{E}|}{L} = \dfrac{75.0\times10^{-3}}{1.97\times10^{-3}} = 38.0$ A/s.`) +
ans(R`(a) 1.97 mH &nbsp; (b) 38.0 A/s`) });

P.push({ n: 16, level: 'Example', topic: 'Current growth in an RL circuit', sec: 'Section 32.2 RL Circuits',
q: R`A 12.0-V battery is connected into a series circuit containing a 10.0-Ω resistor and a 2.00-H inductor. In what time interval will the current reach (a) 50.0% and (b) 90.0% of its final value?`,
sol: meth(R`Method: $i = I_f(1 - e^{-t/\tau})$ with $\tau = L/R$, from the loop rule in the notes @@f:17@@.`) +
st('@@f:17@@ @@k:30.16@@', R`$\tau = \dfrac LR = \dfrac{2.00}{10.0} = 0.200$ s.`) +
st('@@k:30.14@@', R`$\dfrac{i}{I_f} = 1 - e^{-t/\tau}\Rightarrow t = -\tau\ln\left(1 - \dfrac{i}{I_f}\right)$. (The emf only sets $I_f = 1.20$ A, not the times.)`) +
st('', R`(a) $t = 0.200\ln2 = 0.139$ s. (b) $t = 0.200\ln10 = 0.461$ s.`) +
ans(R`(a) 0.139 s &nbsp; (b) 0.461 s`) });

P.push({ n: 43, level: 'Medium', topic: 'Mutual inductance from flux data', sec: 'Section 32.4 Mutual Inductance',
q: R`Two solenoids A and B, spaced close to each other and sharing the same cylindrical axis, have 400 and 700 turns, respectively. A current of 3.50 A in solenoid A produces an average flux of 300 $\mu$Wb through each turn of A and a flux of 90.0 $\mu$Wb through each turn of B. (a) Calculate the mutual inductance of the two solenoids. (b) What is the inductance of A? (c) What emf is induced in B when the current in A changes at the rate of 0.500 A/s?`,
sol: meth(R`Method: definitions $M = N_B\Phi_B/i_A$ and $L = N\Phi/i$ (Book Sections 30.1–30.2).`) +
st('@@k:30.5@@', R`(a) $M = \dfrac{N_B\Phi_{B}}{i_A} = \dfrac{(700)(90.0\times10^{-6})}{3.50} = 1.80\times10^{-2}$ H = 18.0 mH.`) +
st('@@k:30.6@@', R`(b) $L_A = \dfrac{N_A\Phi_A}{i_A} = \dfrac{(400)(300\times10^{-6})}{3.50} = 3.43\times10^{-2}$ H = 34.3 mH.`) +
st('@@k:30.4@@', R`(c) $|\mathcal{E}_B| = M\dfrac{di_A}{dt} = (0.0180)(0.500) = 9.00\times10^{-3}$ V.`) +
ans(R`(a) 18.0 mH &nbsp; (b) 34.3 mH &nbsp; (c) 9.00 mV`) });

P.push({ n: 49, level: 'Medium', topic: 'LC oscillations: energy', sec: 'Section 32.5 Oscillations in an LC Circuit',
q: R`A 1.00-$\mu$F capacitor is charged by a 40.0-V power supply. The fully charged capacitor is then discharged through a 10.0-mH inductor. Find the maximum current in the resulting oscillations.`,
sol: meth(R`Method: energy conservation in an L–C circuit: all of $Q^2/2C$ becomes $\tfrac12LI_{\max}^2$ when $q = 0$ (Book Eq. 30.25; notes L–C circuit @@f:21@@).`) +
st('@@k:24.9@@', R`$U = \tfrac12CV^2 = \tfrac12(1.00\times10^{-6})(40.0)^2 = 8.00\times10^{-4}$ J.`) +
st('@@f:21@@ @@k:30.25@@ @@k:30.9@@', R`$\tfrac12LI_{\max}^2 = U\Rightarrow I_{\max} = \sqrt{\dfrac{2U}{L}} = \sqrt{\dfrac{1.60\times10^{-3}}{0.0100}} = 0.400$ A.`) +
st('@@k:30.22@@', R`Check: $I_{\max} = \omega Q = \dfrac{CV}{\sqrt{LC}} = \dfrac{40.0\times10^{-6}}{10^{-4}} = 0.400$ A ✓.`) +
ans(R`$I_{\max} = 0.400$ A`) });

P.push({ n: 57, level: 'Medium', topic: 'Damped RLC oscillations', sec: 'Section 32.6 The RLC Circuit',
q: R`In Figure P32.56, let $R = 7.60$ Ω, $L = 2.20$ mH, and $C = 1.80\ \mu$F. (a) Calculate the frequency of the damped oscillation of the circuit when the switch is thrown to position $b$. (b) What is the critical resistance for damped oscillations?`,
sol: meth(R`Method: underdamped frequency $\omega' = \sqrt{1/LC - R^2/4L^2}$ (Book Section 30.6).`) +
st('@@k:30.29@@', R`$\dfrac1{LC} = \dfrac{1}{(2.20\times10^{-3})(1.80\times10^{-6})} = 2.525\times10^8$ s⁻²; $\dfrac{R^2}{4L^2} = \dfrac{(7.60)^2}{4(2.20\times10^{-3})^2} = 2.98\times10^6$ s⁻².`) +
st('', R`(a) $\omega' = \sqrt{2.525\times10^8 - 2.98\times10^6} = 1.58\times10^4$ rad/s, so $f' = \omega'/2\pi = 2.51$ kHz. The damping barely changes the frequency here.`) +
st('', R`(b) Oscillations stop when $R^2/4L^2 = 1/LC$: $R_c = \sqrt{\dfrac{4L}{C}} = \sqrt{\dfrac{4(2.20\times10^{-3})}{1.80\times10^{-6}}} = 69.9$ Ω.`) +
ans(R`(a) 2.51 kHz &nbsp; (b) 69.9 Ω`) });

P.push({ n: 77, level: 'Hard', topic: 'Magnetic energy inside a wire', sec: 'Additional Problems',
q: R`A wire of nonmagnetic material, with radius $R$, carries current uniformly distributed over its cross section. The total current carried by the wire is $I$. Show that the magnetic energy per unit length inside the wire is $\mu_0I^2/16\pi$.`,
sol: meth(R`Method: get $B(r)$ inside from Ampere's law, as in the thick-wire example of the notes @@n:78@@, then integrate the energy density $u = B^2/2\mu_0$ over thin cylindrical shells, as in the coaxial-cable example @@f:19@@ @@f:20@@.`) +
st('@@n:78@@ @@k:28.21@@', R`Inside ($r\lt R$): $B = \dfrac{\mu_0Ir}{2\pi R^2}$.`) +
st('@@f:19@@ @@k:30.10@@', R`$u = \dfrac{B^2}{2\mu_0} = \dfrac{\mu_0I^2r^2}{8\pi^2R^4}$.`) +
st('', R`A shell of radius $r$, thickness $dr$, length $\ell$ has volume $2\pi r\ell\,dr$: $\dfrac U\ell = \displaystyle\int_0^R\frac{\mu_0I^2r^2}{8\pi^2R^4}2\pi r\,dr = \frac{\mu_0I^2}{4\pi R^4}\cdot\frac{R^4}{4}$.`) +
ans(R`$\dfrac{U}{\ell} = \dfrac{\mu_0I^2}{16\pi}$ ✓ (independent of $R$)`) });

/* ---- Worked examples from the lecture notes "Finale kadar" (Final notes pp. 13–21) ---- */
P.push({ n: 'N1', label: 'Notes example 1', book: 'Lecture notes', level: 'Example', topic: 'Inductance of a toroid', sec: 'Final notes p.14 · Calculation of inductance', fig: 'N-toroid.jpg',
q: R`A toroid with a rectangular cross section (inner radius $a$, outer radius $b$, height $c$) has $N$ turns carrying current $I$. Find its inductance.`,
sol: meth(R`Method (notes): $L = N\Phi/I$. First find $B$ with Ampere's law, then the flux through one turn @@f:13@@ @@f:14@@.`) +
st('@@f:14@@ @@k:28.20@@', R`By symmetry $\vec B$ exists only inside the toroid, along $\hat\theta$. Amperian circle of radius $r$ inside: $B(2\pi r) = \mu_0NI\Rightarrow B = \dfrac{\mu_0NI}{2\pi r}$.`) +
st('@@f:14@@', R`Flux through one turn, strips $dA = c\,dr$: $\Phi = \displaystyle\int_a^b\frac{\mu_0NI}{2\pi r}c\,dr = \frac{\mu_0NIc}{2\pi}\ln\frac ba$.`) +
st('@@f:14@@ @@k:30.6@@', R`$L = \dfrac{N\Phi}{I} = \dfrac{\mu_0N^2c}{2\pi}\ln\dfrac ba$. Like a capacitance, it depends only on the geometry @@f:12@@.`) +
ans(R`$L = \dfrac{\mu_0N^2c}{2\pi}\ln\dfrac ba$`) });

P.push({ n: 'N2', label: 'Notes example 2', book: 'Lecture notes', level: 'Medium', topic: 'Inductance of two parallel wires', sec: 'Final notes p.15 · Calculation of inductance', fig: 'N-twowires.jpg',
q: R`Two very long parallel wires of radius $a$, with centers a distance $b$ apart, carry the same current $I$ in opposite directions. Neglecting the flux inside the wires themselves, find the inductance per unit length.`,
sol: meth(R`Method (notes): flux through a length $\ell$ of the region between the wires, adding the fields of both wires, then $L = N\Phi/I$ with $N = 1$ @@f:15@@.`) +
st('@@f:15@@ @@k:28.9@@', R`At distance $r$ from the left wire, both fields point the same way (opposite currents): $B = \dfrac{\mu_0I}{2\pi r} + \dfrac{\mu_0I}{2\pi(b-r)}$.`) +
st('@@f:15@@', R`$dA = \ell\,dr$, from $r = a$ to $b - a$: $\Phi = \dfrac{\mu_0I\ell}{2\pi}\displaystyle\int_a^{b-a}\left(\frac1r + \frac{1}{b-r}\right)dr = \frac{\mu_0I\ell}{2\pi}\cdot2\ln\frac{b-a}{a} = \frac{\mu_0I\ell}{\pi}\ln\left(\frac ba - 1\right)$.`) +
st('@@f:15@@ @@k:30.6@@', R`$L = \dfrac{\Phi}{I} = \dfrac{\mu_0\ell}{\pi}\ln\left(\dfrac ba - 1\right)$.`) +
ans(R`$\dfrac L\ell = \dfrac{\mu_0}{\pi}\ln\left(\dfrac ba - 1\right)$`) });

P.push({ n: 'N3', label: 'Notes example 3', book: 'Lecture notes', level: 'Example', topic: 'R–L circuit: growth and decay of current', sec: 'Final notes pp.17–18 · The L–R circuit',
q: R`A battery $\mathcal{E}$, a resistor $R$ and an inductor $L$ are connected in series through a switch. (a) At $t = 0$ the switch connects the battery; find $I(t)$. (b) After a very long time the battery is removed from the loop (switch to $b$) and the time is reset to zero; find $I(t)$.`,
sol: meth(R`Method (notes): Kirchhoff's loop rule with the inductor drop $L\,dI/dt$; the inductor opposes a sudden change, so $I(0^+) = I(0^-)$; separate variables and integrate @@f:16@@ @@f:17@@.`) +
st('@@f:17@@ @@k:30.12@@', R`(a) Loop: $\mathcal{E} - IR - L\dfrac{dI}{dt} = 0$, with $I(0^+) = 0$ because the inductor opposes the change in current.`) +
st('@@f:17@@', R`$\displaystyle\int_0^{I}\frac{dI}{\mathcal{E} - IR} = \frac1L\int_0^t dt\Rightarrow -\frac1R\ln\frac{\mathcal{E} - IR}{\mathcal{E}} = \frac tL$.`) +
st('@@f:17@@ @@k:30.14@@ @@k:30.16@@', R`$I(t) = \dfrac{\mathcal{E}}{R}\left(1 - e^{-Rt/L}\right) = \dfrac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right)$, $\tau = L/R$; $I(0) = 0$, $I(\infty) = \mathcal{E}/R$.`) +
st('@@f:18@@ @@k:30.18@@', R`(b) Loop without the battery: $-IR - L\dfrac{dI}{dt} = 0$, $I(0) = \mathcal{E}/R$. $\displaystyle\int_{\mathcal{E}/R}^{I}\frac{dI}{I} = -\frac RL\int_0^t dt\Rightarrow I(t) = \frac{\mathcal{E}}{R}e^{-Rt/L}$.`) +
ans(R`(a) $I = \dfrac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right)$ &nbsp; (b) $I = \dfrac{\mathcal{E}}{R}e^{-t/\tau}$, &nbsp; $\tau = L/R$`) });

P.push({ n: 'N4', label: 'Notes example 4', book: 'Lecture notes', level: 'Medium', topic: 'Coaxial cable: energy and inductance', sec: 'Final notes p.20 · Magnetic-field energy', fig: 'N-coax.jpg',
q: R`A coaxial cable has a thin inner conductor of radius $a$ and a thin outer conductor of radius $b$, carrying equal currents $I$ in opposite directions. Find (i) the energy stored in a length $\ell$ of the cable and (ii) the inductance per unit length.`,
sol: meth(R`Method (notes): $B$ everywhere from Ampere's law, energy density $u = B^2/2\mu_0$ integrated over cylindrical shells, then $U = \tfrac12LI^2$ @@f:19@@ @@f:20@@.`) +
st('@@f:20@@ @@k:28.20@@', R`Amperian circles: $r\lt a$: $I_{\text{enc}} = 0\Rightarrow B = 0$; $a\lt r\lt b$: $B = \dfrac{\mu_0I}{2\pi r}$; $r\gt b$: $I_{\text{enc}} = I - I = 0\Rightarrow B = 0$.`) +
st('@@f:19@@ @@k:30.10@@', R`$u = \dfrac{B^2}{2\mu_0} = \dfrac{\mu_0I^2}{8\pi^2r^2}$ for $a\lt r\lt b$, zero elsewhere.`) +
st('@@f:20@@', R`(i) Shell volume $dV = 2\pi r\ell\,dr$: $U = \displaystyle\int_a^b\frac{\mu_0I^2}{8\pi^2r^2}2\pi r\ell\,dr = \frac{\mu_0\ell I^2}{4\pi}\ln\frac ba$.`) +
st('@@f:20@@ @@k:30.9@@', R`(ii) $\tfrac12LI^2 = \dfrac{\mu_0\ell I^2}{4\pi}\ln\dfrac ba\Rightarrow L = \dfrac{\mu_0\ell}{2\pi}\ln\dfrac ba$. (Same result from $L = \Phi/I$ using a rectangle of length $\ell$ between $a$ and $b$.)`) +
ans(R`(i) $U = \dfrac{\mu_0\ell I^2}{4\pi}\ln\dfrac ba$ &nbsp; (ii) $\dfrac L\ell = \dfrac{\mu_0}{2\pi}\ln\dfrac ba$`) });

P.push({ n: 'N5', label: 'Notes example 5', book: 'Lecture notes', level: 'Medium', topic: 'L–C circuit: q(t), I(t) and energy', sec: 'Final notes p.21 · The L–C circuit', fig: 'N-LC.jpg',
q: R`A capacitor $C$ with initial charge $Q_0$ is connected to an inductor $L$ by closing a switch at $t = 0$. Find $q(t)$ and $I(t)$, show that the total energy is constant, and find the times at which $U_C = U_L$.`,
sol: meth(R`Method (notes): the loop rule gives a simple-harmonic-oscillator equation for $q$; then add the two energies @@f:21@@.`) +
st('@@f:21@@ @@k:30.20@@', R`$I(0^+) = 0$. Loop: $\dfrac qC - L\dfrac{dI}{dt} = 0$ with $I = -\dfrac{dq}{dt}$ ($q$ decreasing), so $\dfrac{d^2q}{dt^2} = -\dfrac{1}{LC}q$.`) +
st('@@f:21@@ @@k:30.21@@ @@k:30.22@@', R`Same form as $\ddot x = -\dfrac kmx$: $q(t) = Q_0\cos\omega t$, $\omega = \dfrac{1}{\sqrt{LC}}$; $I = -\dfrac{dq}{dt} = \omega Q_0\sin\omega t$.`) +
st('@@f:21@@ @@k:30.25@@', R`$U_C = \dfrac{q^2}{2C} = \dfrac{Q_0^2\cos^2\omega t}{2C}$, $U_L = \tfrac12LI^2 = \tfrac12L\omega^2Q_0^2\sin^2\omega t = \dfrac{Q_0^2\sin^2\omega t}{2C}$; sum $= \dfrac{Q_0^2}{2C}$, constant (no resistor, no heat).`) +
st('@@f:21@@', R`$U_C = U_L\Rightarrow\tan^2\omega t = 1\Rightarrow\omega t = \dfrac\pi4, \dfrac{3\pi}4, \dfrac{5\pi}4,\dots\Rightarrow t_n = \dfrac{(2n+1)\pi}{4}\sqrt{LC}$.`) +
ans(R`$q = Q_0\cos\omega t$, $I = \omega Q_0\sin\omega t$, $U = Q_0^2/2C$; &nbsp; $t_n = \dfrac{(2n+1)\pi\sqrt{LC}}{4}$, $n = 0, 1, 2,\dots$`) });

window.SITE.add(ch);
})();
