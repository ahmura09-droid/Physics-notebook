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
<p>A <b>macroscopic</b> system contains a huge number of particles (of order $10^{23}$). We cannot follow each particle, but simple <b>probability</b> arguments give its macroscopic behavior.</p>
<p><b>Ideal gas:</b> molecules interact so weakly that their mutual potential energy is negligible; they move almost freely. <b>Ideal spin system:</b> $N$ magnetic moments, each "up" or "down", with negligible interaction.</p>
<p>Take a long movie of an isolated system in equilibrium. If all configurations are equally likely, the fraction of frames with $n$ spins up (or $n$ molecules in the left half of a box) is</p>
@@E:1.4@@
<p>The distribution is sharply peaked at $n = \tfrac12 N$. Measure the deviation by</p>
@@E:1.5@@
<p>For $N = 4$: $C(n) = 1,4,6,4,1$, so $P_2 = 6/16$. As $N$ grows, the relative fluctuations $|\Delta n|/N$ become tiny; for a macroscopic $N$ they are practically unobservable.</p>
<p>A fluctuating quantity can be smoothed by a time average:</p>
@@E:1.6@@
<div class="box"><p><b>Equilibrium:</b> a macroscopic system is in equilibrium when its probability distribution (and so all macroscopic averages) does not change in time. Fluctuations about the averages remain.</p></div>
` },
{ id: 's2', title: '1.2 Irreversibility and approach to equilibrium', pages: '15–29', html: R`
<p>Start a gas with all $N$ molecules in the left half of a box and let it evolve. The molecules spread out until they are (on average) uniformly distributed. The reverse process, all molecules returning to one half, has probability $(1/2)^N$, which is essentially zero for macroscopic $N$.</p>
<div class="box"><p><b>Irreversible process:</b> one whose time-reversed movie would show a process that, in practice, never happens. An isolated system that is not in its <b>most random</b> (equilibrium) situation changes in time toward it, and never spontaneously back. The laws of molecular motion themselves are time-reversible; irreversibility is a statement about probability for large $N$.</p></div>
<p>Examples: a drop of ink spreading in water; a sliding block coming to rest by friction (ordered kinetic energy becomes random molecular motion); a mixing of two gases.</p>
` },
{ id: 's3', title: '1.3 Further illustrations', pages: '29–31', html: R`
<p>The same ideas apply to any macroscopic system: a swinging pendulum slows down in air, heat flows from hot to cold, a spin system with all moments aligned becomes random. In each case the order ("non-random" situation) decays because the random situations are overwhelmingly more numerous.</p>
` },
{ id: 's4', title: '1.4 Properties of the equilibrium situation', pages: '31–35', html: R`
<p>Let a gas $A$ and a gas $A'$ exchange energy through a partition, the combined system being insulated:</p>
@@E:1.8@@
<p>In the final, most random situation the energy is shared so that, on the average, a molecule of $A$ has the same energy as one of $A'$ (Prob. 1.9 shows this for different masses):</p>
@@E:1.9@@
<p>So the average energy per molecule is a parameter that becomes equal for systems in equilibrium with each other. This is the idea behind <b>temperature</b> (made precise in Chapter 4).</p>
` },
{ id: 's5', title: '1.5 Heat, work, and temperature', pages: '35–39', html: R`
<p>Energy exchanged between systems is split into two kinds:</p>
<ul><li><b>Work</b>: energy transfer that changes an external (macroscopic) parameter, e.g. moving a piston.</li>
<li><b>Heat</b> $Q$: energy transfer with all external parameters fixed (a <b>thermal interaction</b>).</li></ul>
<p>For a thermal interaction between $A$ and $A'$ (combined system isolated):</p>
@@E:1.13@@
@@E:1.14@@
@@E:1.15@@
<p>$Q > 0$ means the system absorbs heat. The system that gives off heat is the "hotter" one.</p>
<div class="box"><p><b>Thermometer:</b> a small system with one easily read macroscopic parameter (e.g. length of a mercury column). Two systems in equilibrium with the same thermometer reading are in equilibrium with each other.</p></div>
` },
{ id: 's6', title: '1.6 Typical magnitudes', pages: '39–45', html: R`
<p><b>Rough kinetic estimate</b> for a dilute gas, $n$ molecules per unit volume, all moving with speed $\approx\bar v$. About $\tfrac16$ of them move toward a given wall (6 directions $\pm x,\pm y,\pm z$), so in time $dt$ those within $\bar v\,dt$ hit it:</p>
@@E:1.18@@
<p>Each hit reverses the momentum, transferring $2m\bar v$. Force per area = momentum per time per area:</p>
@@E:1.19@@
@@E:1.20@@
@@E:1.21@@
<p>Only the number density and mean energy appear, not the kind of molecule. (A careful calculation, Chapter 6, gives the same result as (1.21) exactly.)</p>
<p><b>Numbers for N$_2$ at room temperature and 1 atm.</b> One mole contains</p>
@@E:1.26@@
@@E:1.27@@
<p>With $\bar p \approx 10^6$ dyne/cm² in (1.21):</p>
@@E:1.28@@
<p>With $m = 28/N_a = 4.65\times10^{-23}$ g and (1.20):</p>
@@E:1.30@@
<p><b>Mean free path.</b> Model molecules as hard spheres of radius $a$. Molecule $A$ hits $A'$ if their centers come within $2a$; so $A$ carries a disk of area</p>
@@E:1.31@@
<p>Moving a distance $l$, the disk sweeps a volume $\sigma l$. A collision happens, on average, when this volume holds one molecule: $(\sigma l)n \approx 1$.</p>
@@E:1.32@@
@@E:1.33@@
<p>Mean time between collisions: $\tau \approx l/\bar v$. Since $l \gg a$, a dilute gas is nearly ideal: molecules move freely most of the time.</p>
` },
{ id: 's7', title: '1.7 Important problems of macroscopic physics', pages: '45–51', html: R`
<p>Typical magnitudes show why a statistical treatment works: $N\sim10^{23}$, so relative fluctuations are tiny and the macroscopic averages are sharp.</p>
<div class="box"><p>The rest of the book asks: what are the equilibrium properties of macroscopic systems (Chapters 3–7), and how do they follow from the microscopic laws? The basic tool is probability (Chapter 2).</p></div>
` }
  ],
  problems: []
};
})();
