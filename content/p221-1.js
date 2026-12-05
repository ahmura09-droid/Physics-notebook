/* PHYS 221 · Chapter 1. Theory and problems: Reif, Statistical Physics (Berkeley Physics Course Vol. 5), Ch. 1 (pp. 1–51). CGS units, as in the book. */
(function () {
const R = String.raw;
window.__p221_1 = {
  course: 'p221', id: '1',
  title: 'Characteristic Features of Macroscopic Systems',
  source: 'Theory: Reif, Statistical Physics (Berkeley Physics Course, Vol. 5), Chapter 1 (pp. 1–51). Units are CGS, as in the book.',
  problemSource: 'Selected from the end-of-chapter problems of Reif Chapter 1, from a warm-up to a hard estimate. Answers checked against the answer key at the back of the book.',
  problemBook: 'Reif 1',
  pfx: '1.',
  equations: {
    '1.4': { tex: R`P_n = \frac{C(n)}{2^N}`, desc: R`Fraction of the time (of a long movie) that an ideal system of $N$ spins shows $n$ spins up; $C(n)$ is the number of configurations with $n$ up.`, sec: 's1' },
    '1.5': { tex: R`\Delta n \equiv n - \tfrac12 N`, desc: R`Deviation from the even split. Large $|\Delta n|$ is extremely rare when $N$ is large.`, sec: 's1' },
    '1.6': { tex: R`\overline{[n(t)]}_\tau = \frac1\tau\int_t^{t+\tau} n(t')\,dt'`, desc: R`Time average of a fluctuating quantity over an interval $\tau$.`, sec: 's1' },
    '1.8': { tex: R`E + E' = \text{constant}`, desc: R`Two systems in contact, together insulated: total energy is conserved.`, sec: 's4' },
    '1.9': { tex: R`\bar\epsilon = \bar\epsilon'`, desc: R`Equilibrium between two gases: average energy per molecule is the same for both.`, sec: 's4' },
    '1.13': { tex: R`\Delta E + \Delta E' = 0`, desc: R`Energy changes in a thermal interaction between $A$ and $A'$.`, sec: 's5' },
    '1.14': { tex: R`Q + Q' = 0`, desc: R`Heat absorbed by $A$ equals heat given off by $A'$.`, sec: 's5' },
    '1.15': { tex: R`Q = \Delta E = E_f - E_i`, desc: R`Heat: energy change of a system with no macroscopic work done.`, sec: 's5' },
    '1.18': { tex: R`\mathcal J_0 \approx \tfrac16\, n\bar v`, desc: R`Molecules striking unit area of a wall per unit time ($n$ = number density, $\bar v$ = mean speed). Rough estimate: 1/6 of the molecules move toward the wall.`, sec: 's6' },
    '1.19': { tex: R`\bar p \approx \tfrac13\, n m\bar v^{2}`, desc: R`Mean pressure: each hit transfers momentum $2m\bar v$, so $\bar p \approx (2m\bar v)\mathcal J_0$.`, sec: 's6' },
    '1.20': { tex: R`\overline{\epsilon^{(k)}} \approx \tfrac12 m\bar v^{2}`, desc: R`Mean kinetic energy of a molecule.`, sec: 's6' },
    '1.21': { tex: R`\bar p \approx \tfrac23\, n\,\overline{\epsilon^{(k)}}`, desc: R`Pressure of a dilute gas in terms of the mean kinetic energy per molecule.`, sec: 's6' },
    '1.26': { tex: R`N_a = 6.02\times10^{23}\ \text{molecules/mole}`, desc: R`Avogadro's number.`, sec: 's6' },
    '1.27': { tex: R`n \approx 2.5\times10^{19}\ \text{molecules/cm}^3`, desc: R`N$_2$ at room temperature and 1 atm ($\approx10^6$ dyne/cm²).`, sec: 's6' },
    '1.28': { tex: R`\overline{\epsilon^{(k)}} \approx \frac32\frac{\bar p}{n} \approx 6.0\times10^{-14}\ \text{erg}`, desc: R`Mean kinetic energy of a N$_2$ molecule at room temperature.`, sec: 's6' },
    '1.30': { tex: R`\bar v \approx 5.1\times10^{4}\ \text{cm/s}`, desc: R`Typical speed of a N$_2$ molecule ($m = 4.65\times10^{-23}$ g) at room temperature.`, sec: 's6' },
    '1.31': { tex: R`\sigma = \pi(2a)^2 = 4\pi a^2`, desc: R`Total scattering cross section of hard spheres of radius $a$.`, sec: 's6' },
    '1.32': { tex: R`l \approx \frac{1}{n\sigma}`, desc: R`Mean free path: the disk $\sigma$ sweeps volume $\sigma l$, which should contain about one molecule.`, sec: 's6' },
    '1.33': { tex: R`l \approx 3\times10^{-5}\ \text{cm}`, desc: R`N$_2$ at room conditions ($a\approx10^{-8}$ cm, $\sigma\approx12\times10^{-16}$ cm²). Note $l\gg a$.`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '1.1 Fluctuations in equilibrium', pages: '4–15', html: R`
<p class="ref">Reif Sec. 1.1, pp. 4–15. Made precise later in Sec. 2.3 (binomial counting, @@e:p221:2.15@@) and Sec. 3.3 (the equal-probability postulate, @@e:p221:3.18@@).</p>
<p>A <b>macroscopic</b> system contains a huge number of particles (of order $10^{23}$). We cannot follow each particle, but simple <b>probability</b> arguments give its large-scale behavior. Reif starts with two simple models:</p>
<ul><li><b>Ideal gas:</b> molecules interact so weakly that their mutual potential energy is negligible; between rare collisions they move freely.</li>
<li><b>Ideal spin system:</b> $N$ magnetic moments ("spins"), each pointing either "up" or "down", with negligible interaction between them.</li></ul>
<p><b>Symbols used below.</b></p>
<ul class="sym">
<li>$N$: total number of spins (or of gas molecules).</li>
<li>$n$: number of spins pointing up (or of molecules in the left half of the box); $n' = N - n$ point down (or are in the right half).</li>
<li>$C(n)$: number of <b>configurations</b> (microscopic arrangements: which particular spins are up) that have exactly $n$ spins up.</li>
<li>$P_n$: fraction of the time (fraction of frames in a long movie) in which exactly $n$ spins are up.</li></ul>
<div class="deriv"><div class="dh">Where (1.4) comes from (Reif pp. 6–9: reasoning, not yet a proof)</div>
<p>1. Each spin can be up or down, so $N$ spins have $2\times2\times\cdots\times2 = 2^N$ possible configurations.</p>
<p>2. The system is isolated and in equilibrium, and there is no reason (no symmetry-breaking field) to prefer any one configuration. Reif therefore <b>assumes</b> that in a long movie every configuration appears equally often, i.e. each has probability $1/2^N$. (This assumption becomes the basic postulate of Chapter 3, @@e:p221:3.18@@.)</p>
<p>3. The probability of "$n$ up" is the number of configurations with $n$ up times the probability of each:</p></div>
@@E:1.4@@
<p><b>Counting $C(n)$:</b> choose which $n$ of the $N$ spins point up, $C(n) = \dfrac{N!}{n!\,(N-n)!}$ (the counting is derived in Sec. 2.3; see @@e:p221:2.15@@). For $N = 4$: $C(n) = 1, 4, 6, 4, 1$ for $n = 0,\dots,4$ (total $16 = 2^4$), so $P_2 = 6/16$ while $P_0 = 1/16$. The most even split is the most probable because it can be realized in the most ways.</p>
<p>To measure how far a frame is from the even split, define the <b>deviation</b> $\Delta n$ of $n$ from its mean value $\tfrac12N$:</p>
@@E:1.5@@
<p>The larger $N$ is, the more sharply $P_n$ is peaked at $n = \tfrac12N$: frames with $|\Delta n|$ comparable to $N$ become fantastically rare. In Sec. 2.5 it is derived that the typical size of $|\Delta n|$ is only $\sim\sqrt N$ (from @@e:p221:2.67@@, $\Delta^*n = \sqrt{N}/2$ for $p = q$), so the <b>relative</b> fluctuation $|\Delta n|/N\sim1/\sqrt N$, about $10^{-12}$ for $N\sim10^{24}$.</p>
<p>A quantity that fluctuates in time, such as $n(t)$, can be smoothed by averaging over a time interval $\tau$ (definition):</p>
@@E:1.6@@
<div class="box"><p><b>Equilibrium</b> (definition): a macroscopic system is in equilibrium when the probabilities of its configurations, and hence all its average properties, do not change in time. Fluctuations about the averages still occur.</p></div>
` },
{ id: 's2', title: '1.2 Irreversibility and the approach to equilibrium', pages: '15–29', html: R`
<p class="ref">Reif Sec. 1.2, pp. 15–29. Uses the counting of Sec. 1.1. Made quantitative in Sec. 3.6 (constraints and irreversibility) and Sec. 4.2 (entropy increase, @@e:p221:4.20@@).</p>
<p>Start a gas with all $N$ molecules in the left half of a box and let it evolve. The molecules spread out until, on the average, they are uniformly distributed.</p>
<div class="deriv"><div class="dh">Why the reverse never happens (Reif pp. 18–22: derived from probability)</div>
<p>Each molecule, moving independently, spends half the time in either half, so the probability that a given molecule is in the left half is $\tfrac12$. For independent events probabilities multiply (Sec. 2.2, @@e:p221:2.5@@), so the probability that <b>all</b> $N$ are in the left half at once is</p>
<p>\[ P_{\text{all left}} = \left(\tfrac12\right)^N. \]</p>
<p>For $N = 4$ this is $1/16$ (seen often); for $N = 40$ it is $\approx10^{-12}$; for $N\sim10^{23}$ it is so small that it never happens in the lifetime of the universe.</p></div>
<div class="box"><p><b>Irreversible process</b> (definition): one whose time-reversed movie shows something that, in practice, never happens. An isolated system that is not in its most random (equilibrium) situation changes toward it, never back. The laws of motion of the molecules are themselves time-reversible; irreversibility is a statement about probability for large $N$.</p></div>
<p>Examples: a drop of ink spreading in water; a sliding block coming to rest by friction (ordered motion of the block turns into random motion of molecules); two gases mixing.</p>
` },
{ id: 's3', title: '1.3 Further illustrations', pages: '29–31', html: R`
<p class="ref">Reif Sec. 1.3, pp. 29–31. Same argument as Sec. 1.2, applied to other systems.</p>
<p>A swinging pendulum slows down in air, heat flows from hot to cold, a spin system with all moments aligned becomes random. In each case the "ordered" situation decays because random situations can be realized in overwhelmingly more ways (more configurations), exactly as $C(n)$ in @@e:1.4@@ is largest for the even split.</p>
` },
{ id: 's4', title: '1.4 Properties of the equilibrium situation', pages: '31–35', html: R`
<p class="ref">Reif Sec. 1.4, pp. 31–35. Leads to temperature (Sec. 4.3, @@e:p221:4.16@@).</p>
<p><b>Symbols:</b></p>
<ul class="sym"><li>$A$, $A'$: two gases separated by a fixed partition that lets energy (but not molecules) pass.</li>
<li>$E$, $E'$: their total energies; $\bar\epsilon$, $\bar\epsilon'$: their average energies <b>per molecule</b>.</li></ul>
<p>If the combined system $A + A'$ is insulated, energy can only move between $A$ and $A'$, so by <b>conservation of energy</b>:</p>
@@E:1.8@@
<div class="deriv"><div class="dh">Where (1.9) comes from (Reif p. 34: physical reasoning; proved for collisions in Prob. 1.9)</div>
<p>Energy moves between the gases through many random molecular collisions with the partition. The most random (equilibrium) situation is the one in which no gas is favored: on the average a molecule of $A$ carries the same energy as one of $A'$. Prob. 1.9 checks this by averaging the energy transfer in a two-atom collision, which vanishes only when the average energies are equal, even for different masses.</p></div>
@@E:1.9@@
<p>So the average energy per molecule is a quantity that becomes equal for systems in equilibrium with each other. This is the first idea behind <b>temperature</b>; Chapter 4 replaces it with the exact definition @@e:4.12@@.</p>
` },
{ id: 's5', title: '1.5 Heat, work, and temperature', pages: '35–39', html: R`
<p class="ref">Reif Sec. 1.5, pp. 35–39. Generalized in Sec. 3.7 (@@e:p221:3.53@@) and Sec. 5.3.</p>
<p>Energy exchanged between systems is split into two kinds (definitions):</p>
<ul><li><b>Work</b> $W$: energy transfer that comes with a change of an <b>external parameter</b> (a macroscopic quantity we control, such as the volume set by a piston or an applied magnetic field).</li>
<li><b>Heat</b> $Q$: energy transfer with all external parameters fixed (a <b>thermal interaction</b>). Sign: $Q > 0$ means the system absorbs energy.</li></ul>
<div class="deriv"><div class="dh">Derivation of (1.13)–(1.15) (Reif p. 36)</div>
<p>Let $A$ and $A'$ interact thermally, the pair being isolated. Write $E_i$, $E_f$ for the initial and final energies of $A$ (and $E_i'$, $E_f'$ for $A'$). Energy conservation @@e:1.8@@ gives $E_f + E_f' = E_i + E_i'$. Moving terms:</p></div>
@@E:1.13@@
<p>where $\Delta E = E_f - E_i$. Since no external parameter changes, the whole energy change is heat; this is the definition of $Q$:</p>
@@E:1.15@@
<p>Substituting $Q = \Delta E$ and $Q' = \Delta E'$ into @@e:1.13@@:</p>
@@E:1.14@@
<p>The heat absorbed by one system equals the heat given off by the other. The system that gives off heat is called the "hotter" one.</p>
<div class="box"><p><b>Thermometer</b> (definition): a small system with one easily read macroscopic parameter (e.g. the length of a mercury column). Put in contact with a system, it reaches equilibrium and its reading then characterizes the system.</p></div>
` },
{ id: 's6', title: '1.6 Typical magnitudes', pages: '39–45', html: R`
<p class="ref">Reif Sec. 1.6, pp. 39–45. These are rough estimates; the exact versions come in Prob. 3.6 and Sec. 4.8 (pressure, @@e:p221:4.92@@) and Sec. 6.4 (wall flux, @@e:p221:6.40@@).</p>
<p><b>Symbols:</b></p>
<ul class="sym"><li>$n$: number of molecules per unit volume (number density), $n = N/V$.</li>
<li>$m$: mass of a molecule; $\bar v$: a typical (average) speed of a molecule.</li>
<li>$\mathcal J_0$: number of molecules striking unit area of a wall per unit time (the wall <b>flux</b>).</li>
<li>$\bar p$: mean pressure, the average force per unit area on the wall.</li>
<li>$\overline{\epsilon^{(k)}}$: mean kinetic energy of a molecule.</li></ul>
<div class="deriv"><div class="dh">Derivation of (1.18) (Reif pp. 39–40: a rough model)</div>
<p>1. Simplify: pretend every molecule moves with the same speed $\bar v$ along one of the six directions $\pm x$, $\pm y$, $\pm z$, each with probability $\tfrac16$.</p>
<p>2. Take a wall area $A$ perpendicular to $x$. In time $dt$, a molecule moving in $+x$ hits it if it lies within distance $\bar v\,dt$, i.e. inside a cylinder of volume $A\bar v\,dt$.</p>
<p>3. That cylinder holds $nA\bar v\,dt$ molecules, of which $\tfrac16$ move toward the wall. So $\tfrac16nA\bar v\,dt$ molecules hit in time $dt$. Divide by $A\,dt$:</p></div>
@@E:1.18@@
<div class="deriv"><div class="dh">Derivation of (1.19)–(1.21) (Reif pp. 40–41)</div>
<p>1. A molecule hitting the wall with momentum $m\bar v$ bounces back with $-m\bar v$, so the wall receives momentum $2m\bar v$ per hit.</p>
<p>2. Force = momentum delivered per unit time (Newton's second law). Per unit area: $\bar p \approx (2m\bar v)\times\mathcal J_0 = (2m\bar v)(\tfrac16n\bar v)$, which gives @@e:1.19@@.</p>
<p>3. The kinetic energy of a molecule is $\tfrac12mv^2$, so with all speeds $\approx\bar v$ we get @@e:1.20@@.</p>
<p>4. In @@e:1.19@@ write $\tfrac13nm\bar v^2 = \tfrac23n\left(\tfrac12m\bar v^2\right)$ and use @@e:1.20@@: this is @@e:1.21@@.</p></div>
@@E:1.19@@
@@E:1.20@@
@@E:1.21@@
<p>Only the number density and the mean energy appear, not the kind of molecule. The careful calculation (Prob. 3.6 with quantum states; Sec. 4.8 with $\bar\epsilon = \tfrac32kT$) gives exactly the same result as @@e:1.21@@; the factor $\tfrac16$ in @@e:1.18@@, however, becomes $\tfrac14$ (Sec. 6.4).</p>
<p><b>Numbers for N$_2$ at room temperature and 1 atm.</b> Avogadro's number $N_a$ is the number of molecules in one mole (measured experimentally):</p>
@@E:1.26@@
<div class="deriv"><div class="dh">Derivation of (1.27), (1.28), (1.30) (Reif pp. 42–43: from measured data)</div>
<p>1. <b>Observation:</b> 1 liter ($10^3$ cm³) of N$_2$ at room conditions has a mass of about 1.15 g. A mole of N$_2$ (molecular weight 28) has mass 28 g, so 1.15 g holds $\dfrac{1.15}{28}\times6.02\times10^{23} = 2.47\times10^{22}$ molecules. Dividing by $10^3$ cm³ gives @@e:1.27@@.</p>
<p>2. Solve @@e:1.21@@ for the energy with $\bar p = 10^6$ dyne/cm² (1 atm): $\overline{\epsilon^{(k)}} = \tfrac32\bar p/n = \tfrac32(10^6)/(2.5\times10^{19})$, which is @@e:1.28@@.</p>
<p>3. Mass of one molecule: $m = 28/N_a = 4.65\times10^{-23}$ g. From @@e:1.20@@: $\bar v = \sqrt{2\overline{\epsilon^{(k)}}/m} = \sqrt{2(6.0\times10^{-14})/(4.65\times10^{-23})}$, which is @@e:1.30@@, about the speed of sound.</p></div>
@@E:1.27@@
@@E:1.28@@
@@E:1.30@@
<p><b>Mean free path.</b> Symbols: $a$ = radius of a molecule (modeled as a hard sphere, $a\approx10^{-8}$ cm); $\sigma$ = <b>total cross section</b> (effective target area); $l$ = <b>mean free path</b> (average distance traveled between collisions).</p>
<div class="deriv"><div class="dh">Derivation of (1.31)–(1.33) (Reif pp. 43–44)</div>
<p>1. Two hard spheres of radius $a$ touch when their centers are $2a$ apart. So molecule $A$ hits $A'$ if the center of $A'$ comes within $2a$ of the path of the center of $A$. Equivalently, $A$ carries a disk of radius $2a$ and hits every molecule whose center the disk sweeps through. Its area is @@e:1.31@@.</p>
<p>2. Moving a distance $l$, the disk sweeps a cylinder of volume $\sigma l$, which contains $n\sigma l$ molecule centers on average.</p>
<p>3. On average one collision occurs when this number reaches 1: $n\sigma l\approx1$, which is @@e:1.32@@.</p>
<p>4. Numbers: $\sigma = 4\pi(10^{-8})^2\approx12\times10^{-16}$ cm², so $l\approx1/[(2.5\times10^{19})(12\times10^{-16})]$, which is @@e:1.33@@.</p></div>
@@E:1.31@@
@@E:1.32@@
@@E:1.33@@
<p>Since $l\approx3\times10^{-5}$ cm is about 3000 times the molecular radius, a molecule moves freely most of the time: the gas is nearly ideal. The mean time between collisions is $\tau\approx l/\bar v$ (Prob. 1.8).</p>
` },
{ id: 's7', title: '1.7 Important problems of macroscopic physics', pages: '45–51', html: R`
<p class="ref">Reif Sec. 1.7, pp. 45–51. Outline of the rest of the book.</p>
<p>The rest of the book asks: what are the equilibrium properties of macroscopic systems (Chapters 3–7), and how do they follow from the laws governing the particles? The basic tool is probability (Chapter 2). The typical magnitudes above show why this works: with $N\sim10^{23}$, relative fluctuations ($\sim1/\sqrt N$) are tiny, so averages are sharp and behave like definite macroscopic quantities.</p>
` }
  ],
  problems: []
};
})();
