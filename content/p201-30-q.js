/* PHYS 201 · Chapter 30 problems: 6 selected from Serway 9e Chapter 32, warm-up → hard, one per type.
   The notes end at Ch. 29; solutions follow the book, citing Notes only for reused tools (Ampere, RC analogies). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_30;
const P = ch.problems;

P.push({ n: 4, level: 'Example', topic: 'Inductance of a solenoid', sec: 'Section 32.1 Self-Induction and Inductance',
q: R`A solenoid of radius 2.50 cm has 400 turns and a length of 20.0 cm. Find (a) its inductance and (b) the rate at which current must change through it to produce an emf of 75.0 mV.`,
sol: meth(R`Method: $L = N\Phi_B/i$ with the solenoid field $B = \mu_0ni$ from the notes @@n:81@@, then $|\mathcal{E}| = L\,di/dt$ (Book).`) +
st('@@n:81@@ @@k:28.23@@', R`$B = \mu_0\dfrac N\ell i$, $\Phi_B = BA$, so $L = \dfrac{N\Phi_B}{i} = \dfrac{\mu_0N^2A}{\ell}$.`) +
st('@@k:30.6@@', R`(a) $L = \dfrac{(4\pi\times10^{-7})(400)^2\pi(0.0250)^2}{0.200} = 1.97\times10^{-3}$ H.`) +
st('@@k:30.7@@', R`(b) $\dfrac{di}{dt} = \dfrac{|\mathcal{E}|}{L} = \dfrac{75.0\times10^{-3}}{1.97\times10^{-3}} = 38.0$ A/s.`) +
ans(R`(a) 1.97 mH &nbsp; (b) 38.0 A/s`) });

P.push({ n: 16, level: 'Example', topic: 'Current growth in an RL circuit', sec: 'Section 32.2 RL Circuits',
q: R`A 12.0-V battery is connected into a series circuit containing a 10.0-Ω resistor and a 2.00-H inductor. In what time interval will the current reach (a) 50.0% and (b) 90.0% of its final value?`,
sol: meth(R`Method: $i = I_f(1 - e^{-t/\tau})$ with $\tau = L/R$; the same exponential as RC charging in the notes @@n:58@@.`) +
st('@@k:30.16@@', R`$\tau = \dfrac LR = \dfrac{2.00}{10.0} = 0.200$ s.`) +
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
sol: meth(R`Method: energy conservation in an L–C circuit: all of $Q^2/2C$ becomes $\tfrac12LI_{\max}^2$ when $q = 0$ (Book Eq. 30.25).`) +
st('@@k:24.9@@', R`$U = \tfrac12CV^2 = \tfrac12(1.00\times10^{-6})(40.0)^2 = 8.00\times10^{-4}$ J.`) +
st('@@k:30.25@@ @@k:30.9@@', R`$\tfrac12LI_{\max}^2 = U\Rightarrow I_{\max} = \sqrt{\dfrac{2U}{L}} = \sqrt{\dfrac{1.60\times10^{-3}}{0.0100}} = 0.400$ A.`) +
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
sol: meth(R`Method: get $B(r)$ inside from Ampere's law, as in the thick-wire example of the notes @@n:78@@, then integrate the energy density $u = B^2/2\mu_0$ over thin cylindrical shells.`) +
st('@@n:78@@ @@k:28.21@@', R`Inside ($r\lt R$): $B = \dfrac{\mu_0Ir}{2\pi R^2}$.`) +
st('@@k:30.10@@', R`$u = \dfrac{B^2}{2\mu_0} = \dfrac{\mu_0I^2r^2}{8\pi^2R^4}$.`) +
st('', R`A shell of radius $r$, thickness $dr$, length $\ell$ has volume $2\pi r\ell\,dr$: $\dfrac U\ell = \displaystyle\int_0^R\frac{\mu_0I^2r^2}{8\pi^2R^4}2\pi r\,dr = \frac{\mu_0I^2}{4\pi R^4}\cdot\frac{R^4}{4}$.`) +
ans(R`$\dfrac{U}{\ell} = \dfrac{\mu_0I^2}{16\pi}$ ✓ (independent of $R$)`) });

window.SITE.add(ch);
})();
