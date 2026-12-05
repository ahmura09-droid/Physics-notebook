/* PHYS 221 · Chapter 3 problems: 6 selected from Reif Chapter 3, warm-up → hard. Answers checked with the book's answer key (p.381). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p221_3;
const P = ch.problems;

P.push({ n: 2, level: 'Example', topic: 'One spin in contact with a small spin system', sec: 'Section 3.4 Probability calculations',
q: R`Consider a system $A$ consisting of a spin $\tfrac12$ having magnetic moment $\mu_0$, and another system $A'$ consisting of 3 spins $\tfrac12$ each having magnetic moment $\mu_0$. Both systems are located in the same magnetic field $B$. The systems are placed in contact with each other so that they are free to exchange energy. Suppose that, when the moment of $A$ points up, two of the moments of $A'$ point up and one of them points down. Count the total number of states accessible to the combined system $A + A'$ when the moment of $A$ points up, and when it points down. Hence calculate the ratio $P_-/P_+$, where $P_-$ is the probability that the moment of $A$ points down and $P_+$ is the probability that it points up. Assume that the total system $A + A'$ is isolated.`,
sol: meth(R`Method: the combined system is isolated, so all its accessible states (at the fixed total energy) are equally likely. Count them for each orientation of $A$.`) +
st('@@K:Sec. 3.1@@', R`A moment parallel to $B$ has energy $-\mu_0B$; antiparallel, $+\mu_0B$. Total energy: $E = -\mu_0B + (-2 + 1)\mu_0B = -2\mu_0B$.`) +
st('@@k:3.18@@', R`$A$ up: $A'$ has 2 up, 1 down: $\binom31 = 3$ states.`) +
st('@@k:3.47@@', R`$A$ down: $A$ gains $2\mu_0B$, so $A'$ must lose $2\mu_0B$: one more spin of $A'$ up, i.e. all 3 up: 1 state.`) +
st('@@k:3.20@@', R`$P_-/P_+ = \Omega_-/\Omega_+ = 1/3$.`) +
ans(R`4 states in all (3 with $A$ up, 1 with $A$ down); $P_-/P_+ = 1/3$`) });

P.push({ n: 3, level: 'Medium', topic: 'One spin in contact with a large spin system', sec: 'Section 3.4 Probability calculations',
q: R`Generalize the preceding problem by considering the case where the system $A'$ consists of some arbitrarily large number $N$ of spins $\tfrac12$ each having magnetic moment $\mu_0$. The system $A$ consists again of a single spin $\tfrac12$ with magnetic moment $\mu_0$. Both $A$ and $A'$ are in the same field $B$ and are free to exchange energy. When the moment of $A$ points up, $n$ of the moments of $A'$ point up and the remaining $n' = N - n$ point down. (a) When the moment of $A$ points up, find the number of states accessible to the combined system $A + A'$. (b) Suppose now that the moment of $A$ points down. How many of the moments of $A'$ now point up, and how many point down? Correspondingly, find the number of states accessible to the combined system. (c) Calculate the ratio $P_-/P_+$. Simplify using $n\gg1$ and $n'\gg1$. Is $P_-/P_+$ larger or smaller than unity if $n > n'$?`,
sol: meth(R`Method: same counting as Prob. 3.2. Flipping $A$ down costs $2\mu_0B$, which must come from flipping one spin of $A'$ from down to up.`) +
st('@@k:2.15@@', R`(a) $\Omega_+ = \dfrac{N!}{n!\,n'!}$ (ways to choose which $n$ spins of $A'$ point up).`) +
st('@@k:3.47@@', R`(b) $A'$ must have $n + 1$ up and $n' - 1$ down: $\Omega_- = \dfrac{N!}{(n+1)!\,(n'-1)!}$.`) +
st('@@k:3.20@@', R`(c) $\dfrac{P_-}{P_+} = \dfrac{\Omega_-}{\Omega_+} = \dfrac{n!\,n'!}{(n+1)!\,(n'-1)!} = \dfrac{n'}{n+1}\approx\dfrac{n'}{n}$.`) +
st('@@k:3.20@@', R`If $n > n'$ (most spins of $A'$ already up, i.e. $A'$ has low energy), $P_- \lt P_+$: $A$ is more likely to be in its lower-energy state.`) +
ans(R`(a) $N!/[n!\,(N-n)!]$ &nbsp; (b) $n+1$ up, $n'-1$ down; $N!/[(n+1)!(n'-1)!]$ &nbsp; (c) $P_-/P_+\approx n'/n$, smaller than 1`) });

P.push({ n: 4, level: 'Medium', topic: 'Spin with moment 2μ₀ in contact with a spin system', sec: 'Section 3.4 Probability calculations',
q: R`Suppose that in the preceding problem the magnetic moment of $A$ had the value $2\mu_0$. Calculate again the ratio $P_-/P_+$ of the probabilities that this moment points down or up.`,
sol: meth(R`Method: as in Prob. 3.3, but now flipping $A$ costs $4\mu_0B$, so two spins of $A'$ must flip from down to up.`) +
st('@@k:3.47@@', R`$A$ down: $A'$ has $n + 2$ up and $n' - 2$ down.`) +
st('@@k:3.20@@', R`$\dfrac{P_-}{P_+} = \dfrac{n!\,n'!}{(n+2)!\,(n'-2)!} = \dfrac{n'(n'-1)}{(n+1)(n+2)}\approx\left(\dfrac{n'}{n}\right)^2$.`) +
st('@@k:3.20@@', R`Pattern: each extra $2\mu_0B$ of energy multiplies the probability by $n'/n$. This is the start of the exponential (Boltzmann) factor of Prob. 3.5.`) +
ans(R`$P_-/P_+ \approx (n'/n)^2$`) });

P.push({ n: 6, level: 'Medium', topic: 'Pressure of an ideal gas from quantum states', sec: 'Section 3.7 Interaction between systems',
q: R`Consider a single particle, of mass $m$, confined within a box of edge lengths $L_x, L_y, L_z$, in the quantum state $r$ given by $n_x, n_y, n_z$, with energy $E_r$ given by (15). If the right wall ($x = L_x$) is slowly moved out by $dL_x$, the work done on the particle is $-F_r\,dL_x = dE_r$, so the force on the wall is $F_r = -\partial E_r/\partial L_x$. (a) Calculate the force $F$ exerted by the particle on the right wall in the state $n_x, n_y, n_z$. (b) The particle is one of many in a gas and can be in many states. Express the mean force $\bar F$ in terms of $\overline{n_x^2}$. Assume a cubic box, $L_x = L_y = L_z = L$, so that $\overline{n_x^2} = \overline{n_y^2} = \overline{n_z^2}$. Use this to relate $\bar F$ to the mean energy $\bar E$ of the particle. (c) If there are $N$ similar particles, the mean force is $N\bar F$. Show that the mean pressure is $\bar p = \tfrac23 n\bar E$, where $n = N/V$. (d) Compare with (1.21).`,
sol: meth(R`Method: the state's energy depends on the box size; the force is minus the derivative of the energy level with respect to the wall position (work done on the particle = energy change).`) +
st('@@k:3.15@@', R`(a) $E_r = \dfrac{\pi^2\hbar^2}{2m}\left(\dfrac{n_x^2}{L_x^2} + \dfrac{n_y^2}{L_y^2} + \dfrac{n_z^2}{L_z^2}\right)$, so $F_r = -\dfrac{\partial E_r}{\partial L_x} = \dfrac{\pi^2\hbar^2}{2m}\,\dfrac{n_x^2}{L_x^2}\cdot\dfrac2{L_x} = \dfrac{\pi^2\hbar^2n_x^2}{mL_x^3}$.`) +
st('@@k:3.21@@', R`(b) $\bar F = \dfrac{\pi^2\hbar^2}{mL^3}\overline{n_x^2}$. Also $\bar E = \dfrac{\pi^2\hbar^2}{2mL^2}\left(\overline{n_x^2} + \overline{n_y^2} + \overline{n_z^2}\right) = \dfrac{3\pi^2\hbar^2}{2mL^2}\overline{n_x^2}$.`) +
st('@@k:3.21@@', R`Dividing: $\bar F = \dfrac23\,\dfrac{\bar E}{L}$.`) +
st('@@K:Sec. 1.6@@', R`(c) $\bar p = \dfrac{N\bar F}{L^2} = \dfrac23\,\dfrac{N}{L^3}\,\bar E = \dfrac23n\bar E$.`) +
st('@@k:1.21@@', R`(d) This is exactly the rough classical estimate (1.21): the factor $\tfrac23$ is now exact.`) +
ans(R`(a) $F = \dfrac{\pi^2\hbar^2}{2m}\dfrac{n_x^2}{L_x^2}\dfrac2{L_x}$ &nbsp; (b) $\bar F = \tfrac23\bar E/L$ &nbsp; (c) $\bar p = \tfrac23 n\bar E$`) });

P.push({ n: 7, level: 'Medium', topic: 'Number of states of a gas molecule', sec: 'Section 3.5 Number of states accessible to a macroscopic system',
q: R`The mean energy $E$ of a nitrogen (N$_2$) molecule at room temperature was found in (1.28) to be about $6\times10^{-14}$ erg. (a) Use (31) to calculate numerically the number of states $\Phi(E)$, with energy less than $E$, accessible to such a molecule enclosed in a box having a volume of one liter ($10^3$ cm³). (b) Consider a small energy interval $\delta E = 10^{-24}$ erg, which is very much smaller than $E$ itself. Calculate the number of states $\Omega(E)$ accessible to the molecule in the range between $E$ and $E + \delta E$. (c) Show that this number of states is very large, despite the small magnitude of $\delta E$.`,
sol: meth(R`Method: plug numbers into the single-particle formula $\Phi(E)$, then $\Omega = (d\Phi/dE)\,\delta E$. CGS: $\hbar = 1.05\times10^{-27}$ erg·s, $m = 4.65\times10^{-23}$ g.`) +
st('@@k:3.31@@', R`(a) $2mE = 2(4.65\times10^{-23})(6\times10^{-14}) = 5.6\times10^{-36}$, $(2mE)^{3/2} = 1.3\times10^{-53}$. $\Phi = \dfrac{10^3\,(1.3\times10^{-53})}{6\pi^2(1.05\times10^{-27})^3} \approx 1.9\times10^{29}$.`) +
st('@@k:3.25@@', R`(b) $\Phi\propto E^{3/2}$, so $\dfrac{d\Phi}{dE} = \dfrac32\dfrac\Phi E$ and $\Omega = \dfrac32\,\dfrac{1.9\times10^{29}}{6\times10^{-14}}\,(10^{-24}) \approx 5\times10^{18}$.`) +
st('@@k:3.23@@', R`(c) Even an energy window of $10^{-24}$ erg ($10^{-10}$ of $E$) holds about $10^{18}$ states: the levels are extremely dense, so $\Omega(E)$ can be treated as a smooth function.`) +
ans(R`(a) $\Phi \approx 1.9\times10^{29}$ &nbsp; (b) $\Omega \approx 5\times10^{18}$ (key: $4.5\times10^{18}$, the difference is rounding)`) });

P.push({ n: 5, level: 'Hard', topic: 'Any system in contact with a large spin system', sec: 'Section 3.7 Interaction between systems',
q: R`Consider any system $A$ (a single atom or a macroscopic system) placed in thermal contact with a system $A'$ consisting of $N$ spins $\tfrac12$, each with magnetic moment $\mu_0$, in a field $B$. $N$ is very large compared with the number of degrees of freedom of $A$. When $A$ is in its lowest state of energy $E_0$, $n$ of the moments of $A'$ point up and $n' = N - n$ point down ($n\gg1$, $n'\gg1$). (a) When $A$ is in its lowest state $E_0$, find the total number of states accessible to $A + A'$. (b) Suppose $A$ is in some other state $r$ with energy $E_r > E_0$. To conserve the total energy there must then be $(n + \Delta n)$ moments of $A'$ which point up, and $(n' - \Delta n)$ which point down. Express $\Delta n$ in terms of $E_r - E_0$ (assume $E_r - E_0\gg\mu_0B$). (c) When $A$ is in state $r$, find the total number of accessible states. (d) Find the ratio $P_r/P_0$, using $\Delta n\ll n$ and $\Delta n\ll n'$. (e) Show that $P_r = Ce^{-\beta E_r}$, where $C$ is a constant. Express $\beta$ in terms of $\mu_0B$ and $n/n'$. (f) If $n > n'$, is $\beta$ positive or negative? If the states of $A$ are equally spaced, $E_r = a + br$ ($r = 0,1,2,\dots$), compare the probability of finding $A$ in state $r$ with that of finding it in $r = 0$.`,
sol: meth(R`Method: generalize Probs. 3.3–3.4. The energy $A$ gains must come from $A'$: each moment of $A'$ that turns from down ($+\mu_0B$) to up ($-\mu_0B$) releases $2\mu_0B$. Count states, take the ratio, then take logs.`) +
st('@@k:2.15@@', R`(a) $\Omega_0 = \dfrac{N!}{n!\,n'!}$.`) +
st('@@k:3.47@@', R`(b) $A'$ loses $E_r - E_0 = 2\mu_0B\,\Delta n$, so $\Delta n = \dfrac{E_r - E_0}{2\mu_0B}$.`) +
st('@@k:2.15@@', R`(c) $\Omega_r = \dfrac{N!}{(n + \Delta n)!\,(n' - \Delta n)!}$.`) +
st('@@k:3.20@@', R`(d) $\dfrac{P_r}{P_0} = \dfrac{\Omega_r}{\Omega_0} = \dfrac{n!}{(n+\Delta n)!}\cdot\dfrac{n'!}{(n'-\Delta n)!}$. The first factor is a product of $\Delta n$ factors each $\approx 1/n$, the second of $\Delta n$ factors each $\approx n'$: $\dfrac{P_r}{P_0}\approx\left(\dfrac{n'}{n}\right)^{\Delta n}$.`) +
st('@@k:3.20@@', R`(e) $\ln\dfrac{P_r}{P_0} = -\Delta n\ln\dfrac n{n'} = -\beta(E_r - E_0)$ with $\beta = \dfrac{1}{2\mu_0B}\ln\dfrac{n}{n'}$. So $P_r = \left(P_0e^{\beta E_0}\right)e^{-\beta E_r} = Ce^{-\beta E_r}$.`) +
st('@@k:3.20@@', R`(f) If $n > n'$, $\ln(n/n') > 0$, so $\beta > 0$: higher-energy states of $A$ are less probable. For $E_r = a + br$: $\dfrac{P_r}{P_0} = e^{-\beta br}$, a geometric decrease with $r$.`) +
st('@@k:4.49@@', R`This is the <b>canonical (Boltzmann) distribution</b>, derived in general in Chapter 4, @@e:p221:4.49@@.`) +
ans(R`(a) $N!/(n!\,n'!)$ &nbsp; (b) $\Delta n = (E_r - E_0)/2\mu_0B$ &nbsp; (d) $(n'/n)^{\Delta n}$ &nbsp; (e) $\beta = \ln(n/n')/2\mu_0B$ &nbsp; (f) $\beta > 0$; $P_r/P_0 = e^{-\beta br}$`) });

window.SITE.add(ch);
})();
