/* PHYS 221 · Chapter 2 problems: 6 selected from Reif Chapter 2, warm-up → hard. Answers checked with the book's answer key (p.380). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p221_2;
const P = ch.problems;

P.push({ n: 1, level: 'Example', topic: 'An elementary dice problem', sec: 'Section 2.2 Elementary relations among probabilities',
q: R`What is the probability of throwing a total of 6 points or less with 3 dice?`,
sol: meth(R`Method: all $6^3 = 216$ outcomes are equally likely and mutually exclusive; count the favorable ones and add.`) +
st('@@k:2.5@@', R`Independent dice: each ordered triple has probability $(1/6)^3 = 1/216$.`) +
st('@@k:2.4@@', R`Count ordered triples $(a,b,c)$, each $\ge1$, with sum $s$: the number is $\dbinom{s-1}{2}$. Sum 3: 1; sum 4: 3; sum 5: 6; sum 6: 10.`) +
st('@@k:2.4@@', R`Total: $1 + 3 + 6 + 10 = 20$ outcomes, so $P = \dfrac{20}{216} = \dfrac5{54}$.`) +
ans(R`$P = 5/54 \approx 0.092$`) });

P.push({ n: 3, level: 'Example', topic: 'Tossing five dice', sec: 'Section 2.3 The binomial distribution',
q: R`Assume that each face of a die is equally likely to land uppermost. Consider a game which involves the tossing of 5 such dice. Find the probability that the number "6" appears uppermost (a) in exactly one die, (b) in at least one die, (c) in exactly two dice.`,
sol: meth(R`Method: binomial distribution with $N = 5$, "success" = a six, $p = 1/6$, $q = 5/6$.`) +
st('@@k:2.15@@', R`(a) $P(1) = \dfrac{5!}{1!\,4!}\left(\tfrac16\right)\left(\tfrac56\right)^4 = \left(\tfrac56\right)^5 = 0.40$.`) +
st('@@k:2.3@@', R`(b) "At least one" is the complement of "none": $1 - P(0) = 1 - \left(\tfrac56\right)^5 = 0.60$.`) +
st('@@k:2.15@@', R`(c) $P(2) = \dfrac{5!}{2!\,3!}\left(\tfrac16\right)^2\left(\tfrac56\right)^3 = 10\cdot\dfrac{125}{7776} = 0.16$.`) +
ans(R`(a) $(5/6)^5\approx0.40$ &nbsp; (b) $1 - (5/6)^5\approx0.60$ &nbsp; (c) $\approx0.16$`) });

P.push({ n: 6, level: 'Medium', topic: 'Random walk: returning to the start', sec: 'Section 2.3 The binomial distribution',
q: R`A man starts out from a lamppost in the middle of a street, taking steps of equal length $\ell$. Each step is to the right or to the left with equal probability ($p = q = \tfrac12$), and his steps are statistically independent. What is the probability that the man will again be at the lamppost after taking $N$ steps (a) if $N$ is even? (b) if $N$ is odd?`,
sol: meth(R`Method: the walk is the spin problem in disguise. Displacement $m\ell$ with $m = n - n'$; he is back at the post when $m = 0$, i.e. $n = N/2$.`) +
st('@@k:2.24@@ @@k:2.26@@', R`$m = 2n - N = 0\Rightarrow n = n' = N/2$.`) +
st('@@k:2.16@@', R`(a) $N$ even: $P'(0) = P\!\left(\tfrac N2\right) = \dfrac{N!}{[(N/2)!]^2}\left(\dfrac12\right)^N$.`) +
st('@@k:2.24@@', R`(b) $N$ odd: $N/2$ is not an integer, so $m = 2n - N$ is always odd and never 0. $P = 0$.`) +
st('@@k:2.16@@', R`Check, $N = 4$: $\dfrac{4!}{2!\,2!}\cdot\dfrac1{16} = \dfrac6{16}$.`) +
ans(R`(a) $\dfrac{N!}{[(N/2)!]^2}\,2^{-N}$ &nbsp; (b) 0`) });

P.push({ n: 9, level: 'Medium', topic: 'Mean values for a single spin', sec: 'Section 2.5 Calculation of mean values for a spin system',
q: R`The magnetic moment of a spin $\tfrac12$ is such that its component $\mu$ in the up direction has probability $p$ of being equal to $\mu_0$, and probability $q = 1 - p$ of being equal to $-\mu_0$. (a) Calculate $\bar\mu$ and $\overline{\mu^2}$. (b) Use the expression $\overline{(\Delta u)^2} = \overline{u^2} - \bar u^{\,2}$ (Prob. 2.8) to calculate $\overline{(\Delta\mu)^2}$. Show that your result agrees with that given in Eq. (57) of the text.`,
sol: meth(R`Method: direct use of the definition of a mean value, then the short form of the dispersion.`) +
st('@@k:2.30@@', R`(a) $\bar\mu = p\mu_0 + q(-\mu_0) = (p - q)\mu_0 = (2p - 1)\mu_0$.`) +
st('@@k:2.31@@', R`$\overline{\mu^2} = p\mu_0^2 + q(-\mu_0)^2 = (p + q)\mu_0^2 = \mu_0^2$.`) +
st('@@k:2.39@@', R`(b) $\overline{(\Delta\mu)^2} = \mu_0^2 - (p - q)^2\mu_0^2 = [(p + q)^2 - (p - q)^2]\mu_0^2 = 4pq\,\mu_0^2$.`) +
st('@@k:2.57@@', R`This is Eq. (57). ✓`) +
ans(R`(a) $\bar\mu = (2p - 1)\mu_0$, $\overline{\mu^2} = \mu_0^2$ &nbsp; (b) $\overline{(\Delta\mu)^2} = 4pq\,\mu_0^2$`) });

P.push({ n: 13, level: 'Medium', topic: 'System of nuclei with spin 1', sec: 'Section 2.5 Calculation of mean values for a spin system',
q: R`Consider a nucleus having spin 1. Its component $\mu$ of magnetic moment along a given direction can then have three possible values, namely $+\mu_0$, 0, or $-\mu_0$. The nucleus is ellipsoidal and tends to be oriented with its major axis parallel to a given direction in the crystal. There is thus a probability $p$ that $\mu = \mu_0$, and a probability $p$ that $\mu = -\mu_0$; the probability that $\mu = 0$ is then $1 - 2p$. (a) Calculate $\bar\mu$ and $\overline{\mu^2}$. (b) Calculate $\overline{(\Delta\mu)^2}$. (c) Suppose that the solid contains $N$ such nuclei which interact with each other to a negligible extent. Let $M$ denote the total component of magnetic moment, along the specified direction, of all these nuclei. Calculate $\bar M$ and its standard deviation $\Delta^*M$ in terms of $N$, $p$, and $\mu_0$.`,
sol: meth(R`Method: mean values for one nucleus, then the $N$-particle rules $\bar M = N\bar\mu$ and $\overline{(\Delta M)^2} = N\overline{(\Delta\mu)^2}$ for independent nuclei.`) +
st('@@k:2.30@@', R`(a) $\bar\mu = p\mu_0 + (1 - 2p)\cdot0 + p(-\mu_0) = 0$; &nbsp; $\overline{\mu^2} = p\mu_0^2 + 0 + p\mu_0^2 = 2p\mu_0^2$.`) +
st('@@k:2.39@@', R`(b) $\overline{(\Delta\mu)^2} = \overline{\mu^2} - \bar\mu^2 = 2p\mu_0^2$.`) +
st('@@k:2.44@@', R`(c) $\bar M = N\bar\mu = 0$.`) +
st('@@k:2.52@@ @@k:2.53@@', R`$\overline{(\Delta M)^2} = N\cdot2p\mu_0^2$, so $\Delta^*M = \sqrt{2Np}\,\mu_0$.`) +
ans(R`(a) $\bar\mu = 0$, $\overline{\mu^2} = 2p\mu_0^2$ &nbsp; (b) $2p\mu_0^2$ &nbsp; (c) $\bar M = 0$, $\overline{(\Delta M)^2} = 2Np\mu_0^2$, $\Delta^*M = (2Np)^{1/2}\mu_0$`) });

P.push({ n: 7, level: 'Hard', topic: 'One-dimensional diffusion of an atom', sec: 'Section 2.5 Calculation of mean values for a spin system',
q: R`Consider a thin copper wire stretched out along the $x$ axis. A few of the copper atoms, located near $x = 0$, are made radioactive. When the temperature of the wire is raised, each atom can jump to an adjacent lattice site, either to the right ($+x$) or to the left ($-x$), with equal probability. The lattice sites are separated by a distance $\ell$. One has to wait a time $\tau$ before a given atom jumps to an adjacent site. The wire is raised to a high temperature at $t = 0$ and kept there; assume $t\gg\tau$. (a) Let $\mathcal P(x)\,dx$ denote the probability that a radioactive atom is found between $x$ and $x + dx$ after a time $t$. Describe roughly how $\mathcal P(x)$ looks (1) shortly after $t = 0$; (2) after a moderately long time; (3) after an extremely long time. (b) What is the mean displacement $\bar x$ of a radioactive atom after a time $t$? (c) Find an explicit expression for the standard deviation $\Delta^*x$ of the displacement after a time $t$.`,
sol: meth(R`Method: diffusion is a random walk. In time $t$ the atom makes $N = t/\tau$ independent jumps of length $\ell$ with $p = q = \tfrac12$; its displacement is $x = m\ell$.`) +
st('@@k:2.24@@', R`$N = t/\tau$ steps, $x = m\ell$ with $m = n - n'$, exactly as for the spin moment $M = m\mu_0$ @@k:2.22@@.`) +
st('@@k:2.58@@', R`(b) Mean: $\bar m = N(p - q) = 0$, so $\bar x = 0$ (no preferred direction).`) +
st('@@k:2.59@@', R`(c) $\overline{(\Delta m)^2} = 4Npq = N$, so $\overline{(\Delta x)^2} = N\ell^2 = \dfrac t\tau\ell^2$ and $\Delta^*x = \ell\sqrt{t/\tau}$.`) +
st('@@k:2.76@@', R`(a) $\mathcal P(x)$ is always symmetric about $x = 0$ and normalized to 1. (1) Just after $t = 0$: a tall narrow peak at $x = 0$. (2) Later: a bell-shaped curve centered at 0 with width $\sim\ell\sqrt{t/\tau}$, lower in height. (3) Very long time: very broad and flat; the atoms are spread almost uniformly along the wire.`) +
st('@@k:2.53@@', R`Note the width grows like $\sqrt t$, not like $t$: typical of diffusion.`) +
ans(R`(b) $\bar x = 0$ &nbsp; (c) $\Delta^*x = (t/\tau)^{1/2}\,\ell$`) });

window.SITE.add(ch);
})();
