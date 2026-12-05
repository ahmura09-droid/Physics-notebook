/* PHYS 221 · Chapter 1 problems: 6 selected from Reif Chapter 1, warm-up → hard. Answers checked with the book's answer key (p.379). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p221_1;
const P = ch.problems;

P.push({ n: 1, level: 'Example', topic: 'Fluctuations in a spin system', sec: 'Section 1.1 Fluctuations in equilibrium',
q: R`Consider an ideal system of 5 spins in the absence of an external magnetic field. Suppose that one took a movie of this spin system in equilibrium. What fraction of the movie frames would show $n$ spins pointing up? Consider all the possibilities $n$ = 0, 1, 2, 3, 4, and 5.`,
sol: meth(R`Method: every one of the $2^5$ configurations is equally likely; count the configurations with $n$ up (Book Section 1.1).`) +
st('@@k:1.4@@', R`$P_n = C(n)/2^N$ with $N = 5$, $2^5 = 32$.`) +
st('@@k:1.4@@', R`$C(n) = \dbinom5n = \dfrac{5!}{n!(5-n)!}$: $C = 1, 5, 10, 10, 5, 1$ for $n = 0,\dots,5$. (Check: sum = 32.)`) +
st('@@k:1.5@@', R`The distribution is symmetric about $n = 2.5$; $n = 2$ and $3$ are the most frequent.`) +
ans(R`$P_0 = P_5 = \tfrac1{32}$, $P_1 = P_4 = \tfrac5{32}$, $P_2 = P_3 = \tfrac{10}{32}$`) });

P.push({ n: 6, level: 'Example', topic: 'Molecules hitting a wall', sec: 'Section 1.6 Typical magnitudes',
q: R`Consider nitrogen (N$_2$) gas at room temperature and atmospheric pressure. Using the numerical values given in the text, find the average number of N$_2$ molecules striking a 1-cm² area of the container walls per second.`,
sol: meth(R`Method: the rough flux estimate $\mathcal J_0 \approx \tfrac16 n\bar v$ with the text's numbers for N$_2$.`) +
st('@@k:1.27@@ @@k:1.30@@', R`$n \approx 2.5\times10^{19}$ cm$^{-3}$, $\bar v \approx 5.1\times10^4$ cm/s.`) +
st('@@k:1.18@@', R`$\mathcal J_0 \approx \tfrac16(2.5\times10^{19})(5.1\times10^4) = 2.1\times10^{23}$ cm$^{-2}$s$^{-1}$.`) +
ans(R`$\approx 2\times10^{23}$ molecules per cm² per second`) });

P.push({ n: 5, level: 'Medium', topic: 'Free expansion: energy and pressure', sec: 'Section 1.6 Typical magnitudes',
q: R`A container is divided into two parts by a partition. One of these parts has a volume $V_i$ and is filled with a dilute gas; the other part is empty. Remove the partition and wait until the final equilibrium condition is attained where the molecules of the gas are uniformly distributed throughout the entire container of volume $V_f$. (a) Has the total energy of the gas been changed? Use this result to compare the average energy per molecule and the average speed of a molecule in the equilibrium situations before and after the removal of the partition. (b) What is the ratio of the pressure exerted by the gas in the final situation to that of the pressure exerted by it in the initial situation?`,
sol: meth(R`Method: the gas is isolated and does no work (it expands into vacuum), so its energy stays the same; then use $\bar p \approx \tfrac23 n\bar\epsilon$.`) +
st('@@s:35@@', R`(a) No heat flows in (insulated walls) and no work is done (nothing pushes back). So $E$ is unchanged.`) +
st('@@k:1.20@@', R`The number of molecules $N$ is unchanged, so $\bar\epsilon = E/N$ is unchanged. For a dilute (ideal) gas the energy is kinetic, $\bar\epsilon \approx \tfrac12m\bar v^2$ @@k:1.20@@, so $\bar v$ is unchanged too.`) +
st('@@k:1.21@@', R`(b) $\bar p \approx \tfrac23 n\bar\epsilon$ with $n = N/V$ and $\bar\epsilon$ fixed: $\bar p \propto 1/V$.`) +
st('@@k:1.19@@', R`$\dfrac{\bar p_f}{\bar p_i} = \dfrac{n_f}{n_i} = \dfrac{V_i}{V_f}$.`) +
ans(R`(a) $E$, $\bar\epsilon$ and $\bar v$ unchanged &nbsp; (b) $\bar p_f/\bar p_i = V_i/V_f$`) });

P.push({ n: 8, level: 'Medium', topic: 'Time between collisions', sec: 'Section 1.6 Typical magnitudes',
q: R`Consider nitrogen gas at room temperature and atmospheric pressure. Using the numerical values given in the text, find the average time a N$_2$ molecule travels before colliding with another molecule.`,
sol: meth(R`Method: between collisions a molecule travels the mean free path $l$ at speed $\bar v$, so $\tau = l/\bar v$.`) +
st('@@k:1.32@@ @@k:1.33@@', R`$l \approx \dfrac1{n\sigma} \approx \dfrac{1}{(2.5\times10^{19})(12\times10^{-16})} \approx 3\times10^{-5}$ cm.`) +
st('@@k:1.30@@', R`$\tau \approx \dfrac{l}{\bar v} = \dfrac{3\times10^{-5}}{5.1\times10^4} \approx 6\times10^{-10}$ s.`) +
st('@@k:1.32@@', R`So a molecule collides about $1.7\times10^9$ times per second.`) +
ans(R`$\tau \approx 6\times10^{-10}$ s`) });

P.push({ n: 10, level: 'Medium', topic: 'Molecular speeds in a gas mixture', sec: 'Section 1.4 Properties of the equilibrium situation',
q: R`Consider a gas mixture enclosed in some container and consisting of monatomic molecules of two different masses $m_1$ and $m_2$. (a) Suppose that this gas mixture is in equilibrium. Use the result of the preceding problem (in equilibrium the average energies of the two kinds of atoms are equal, $\bar\epsilon_1 = \bar\epsilon_2$) to find the approximate ratio of the average speed $\bar v_1$ of a molecule of mass $m_1$ to the average speed $\bar v_2$ of a molecule of mass $m_2$. (b) Suppose that the two kinds of molecules are He (helium) and Ar (argon) which have atomic weights equal to 4 and 40, respectively. What is the ratio of the average speed of a He atom to that of an Ar atom?`,
sol: meth(R`Method: equal average kinetic energies in equilibrium, with $\bar\epsilon \approx \tfrac12m\bar v^2$.`) +
st('@@k:1.9@@ @@k:1.20@@', R`(a) $\tfrac12m_1\bar v_1^{\,2} \approx \tfrac12m_2\bar v_2^{\,2}$, so $\dfrac{\bar v_1}{\bar v_2} \approx \sqrt{\dfrac{m_2}{m_1}}$.`) +
st('@@k:1.20@@', R`(b) The mass ratio equals the atomic-weight ratio: $\dfrac{\bar v_{He}}{\bar v_{Ar}} \approx \sqrt{\dfrac{40}{4}} = \sqrt{10} \approx 3.2$.`) +
ans(R`(a) $\bar v_1/\bar v_2 \approx (m_2/m_1)^{1/2}$ &nbsp; (b) $\approx 3.2$`) });

P.push({ n: 7, level: 'Hard', topic: 'Leak rate through a pinhole', sec: 'Section 1.6 Typical magnitudes',
q: R`A 1-liter glass bulb contains N$_2$ gas at room temperature and atmospheric pressure. The glass bulb, which is to be used in conjunction with some other experiment, is itself enclosed in a large evacuated chamber. Unfortunately the glass bulb has, unbeknown to the experimenter, a small pinhole about $10^{-5}$ cm in radius. To assess the importance of this hole, estimate the time required for 1 percent of the N$_2$ molecules to escape from the bulb into the surrounding vacuum.`,
sol: meth(R`Method: every molecule that "hits" the area of the hole escapes; the escape rate is $\mathcal J_0A$. Since only 1% leaves, $n$ (and so the rate) stays almost constant.`) +
st('@@k:1.18@@', R`From Prob. 1.6: $\mathcal J_0 \approx 2.1\times10^{23}$ cm$^{-2}$s$^{-1}$.`) +
st('@@k:1.18@@', R`Hole area $A = \pi(10^{-5})^2 = 3.1\times10^{-10}$ cm². Escape rate: $\mathcal J_0A \approx 6.6\times10^{13}$ s$^{-1}$.`) +
st('@@k:1.27@@', R`$N = nV = (2.5\times10^{19})(10^3) = 2.5\times10^{22}$; 1% is $2.5\times10^{20}$ molecules.`) +
st('@@k:1.18@@', R`$t \approx \dfrac{2.5\times10^{20}}{6.6\times10^{13}} \approx 3.8\times10^6$ s $\approx 44$ days. (The hole radius $10^{-5}$ cm is smaller than $l \approx 3\times10^{-5}$ cm, so molecules pass through one by one, as assumed.)`) +
ans(R`$t \approx 4\times10^6$ s, about 45 days`) });

window.SITE.add(ch);
})();
