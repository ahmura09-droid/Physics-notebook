/* PHYS 221 · Chapter 2. Theory and problems: Reif, Statistical Physics, Ch. 2 (pp. 55–97). */
(function () {
const R = String.raw;
window.__p221_2 = {
  course: 'p221', id: '2',
  title: 'Basic Probability Concepts',
  source: 'Theory: Reif, Statistical Physics (Berkeley Physics Course, Vol. 5), Chapter 2 (pp. 55–97).',
  problemSource: 'Selected from the end-of-chapter problems of Reif Chapter 2, from warm-up dice problems to the diffusion of an atom. Answers checked against the answer key at the back of the book.',
  problemBook: 'Reif 2',
  pfx: '2.',
  equations: {
    '2.1': { tex: R`P_r = \lim_{\mathcal N\to\infty}\frac{\mathcal N_r}{\mathcal N}`, desc: R`Probability of outcome $r$: the fraction of systems in a very large <b>ensemble</b> of $\mathcal N$ similar systems that show outcome $r$.`, sec: 's1' },
    '2.3': { tex: R`\sum_{r=1}^{\alpha} P_r = 1`, desc: R`Normalization: the probabilities of all $\alpha$ mutually exclusive outcomes add to 1.`, sec: 's2' },
    '2.4': { tex: R`P(r\ \text{or}\ s) = P_r + P_s`, desc: R`Mutually exclusive outcomes: probabilities add.`, sec: 's2' },
    '2.5': { tex: R`P_{rs} = P_rP_s`, desc: R`Statistically independent events: the probability that both occur is the product.`, sec: 's2' },
    '2.10': { tex: R`P(n) = C_N(n)\,p^nq^{N-n}`, desc: R`Probability that $n$ of $N$ independent moments point up, when each is up with probability $p$ ($q = 1 - p$).`, sec: 's3' },
    '2.15': { tex: R`P(n) = \frac{N!}{n!\,n'!}\,p^nq^{n'},\qquad n' = N - n`, desc: R`The <b>binomial distribution</b>; $C_N(n) = N!/(n!\,n'!)$ is the number of ways to choose which $n$ point up.`, sec: 's3' },
    '2.16': { tex: R`P(n) = \frac{N!}{n!\,n'!}\left(\frac12\right)^N\quad (p = q = \tfrac12)`, desc: R`Special case of equal probabilities.`, sec: 's3' },
    '2.22': { tex: R`M = (n - n')\mu_0 = m\mu_0`, desc: R`Total magnetic moment of $N$ spins, each $\pm\mu_0$.`, sec: 's3' },
    '2.24': { tex: R`m = n - n' = 2n - N`, desc: R`$m$ changes in steps of 2.`, sec: 's3' },
    '2.26': { tex: R`P'(m) = P\!\left(\frac{N+m}{2}\right)`, desc: R`Probability of total moment $m\mu_0$ (or of displacement $m\ell$ in a random walk).`, sec: 's3' },
    '2.28': { tex: R`p = \frac{V}{V_0}`, desc: R`Ideal gas: probability that a given molecule is in subvolume $V$ of the container $V_0 = V + V'$.`, sec: 's3' },
    '2.30': { tex: R`\bar u = \sum_r P_ru_r`, desc: R`Mean value of $u$.`, sec: 's4' },
    '2.31': { tex: R`\overline{f(u)} = \sum_r P_rf(u_r)`, desc: R`Mean value of a function of $u$.`, sec: 's4' },
    '2.32': { tex: R`\overline{f + g} = \bar f + \bar g`, desc: R`The mean of a sum is the sum of the means.`, sec: 's4' },
    '2.33': { tex: R`\overline{cf} = c\bar f`, desc: R`A constant factor comes out of the mean.`, sec: 's4' },
    '2.36': { tex: R`\overline{fg} = \bar f\,\bar g\quad\text{(independent } u, v)`, desc: R`For statistically independent variables the mean of a product is the product of the means.`, sec: 's4' },
    '2.37': { tex: R`\Delta u \equiv u - \bar u`, desc: R`Deviation from the mean; $\overline{\Delta u} = 0$.`, sec: 's4' },
    '2.39': { tex: R`\overline{(\Delta u)^2} = \sum_r P_r(u_r - \bar u)^2 = \overline{u^2} - \bar u^{\,2}`, desc: R`<b>Dispersion</b> (variance). The last form is Prob. 2.8.`, sec: 's4' },
    '2.41': { tex: R`\Delta^*u = \left[\overline{(\Delta u)^2}\right]^{1/2}`, desc: R`Standard deviation: width of the distribution about its mean.`, sec: 's4' },
    '2.44': { tex: R`\bar M = N\bar\mu`, desc: R`Mean total moment of $N$ similar spins: $N$ times the mean of one.`, sec: 's5' },
    '2.52': { tex: R`\overline{(\Delta M)^2} = N\,\overline{(\Delta\mu)^2}`, desc: R`Dispersion of $N$ <b>independent</b> spins: cross terms $\overline{\Delta\mu_i\Delta\mu_j}$ vanish.`, sec: 's5' },
    '2.53': { tex: R`\Delta^*M = \sqrt N\,\Delta^*\mu`, desc: R`So $\Delta^*M/\bar M \propto 1/\sqrt N$: relative fluctuations shrink for large $N$.`, sec: 's5' },
    '2.55': { tex: R`\bar\mu = p\mu_0 + q(-\mu_0) = (p - q)\mu_0`, desc: R`Mean moment of one spin.`, sec: 's5' },
    '2.57': { tex: R`\overline{(\Delta\mu)^2} = 4pq\,\mu_0^2`, desc: R`Dispersion of one spin.`, sec: 's5' },
    '2.58': { tex: R`\bar M = N(p - q)\mu_0`, desc: R`Mean total moment of $N$ spins.`, sec: 's5' },
    '2.59': { tex: R`\overline{(\Delta M)^2} = 4Npq\,\mu_0^2`, desc: R`Dispersion of the total moment; $\Delta^*M = 2\sqrt{Npq}\,\mu_0$.`, sec: 's5' },
    '2.66': { tex: R`\bar n = Np`, desc: R`Mean of the binomial distribution.`, sec: 's5' },
    '2.67': { tex: R`\overline{(\Delta n)^2} = Npq`, desc: R`Dispersion of the binomial distribution.`, sec: 's5' },
    '2.69': { tex: R`\frac{\Delta^*n}{\bar n} = \sqrt{\frac qp}\,\frac{1}{\sqrt N}`, desc: R`Relative width: about $10^{-12}$ for $N\sim10^{24}$.`, sec: 's5' },
    '2.76': { tex: R`\int_{a_1}^{a_2}\mathcal P(u)\,du = 1`, desc: R`Normalization of a continuous distribution; $\mathcal P(u)\,du$ is the probability of a value between $u$ and $u + du$.`, sec: 's6' },
    '2.78': { tex: R`\overline{f(u)} = \int_{a_1}^{a_2}\mathcal P(u)f(u)\,du`, desc: R`Mean value for a continuous variable.`, sec: 's6' }
  },
  sections: [
{ id: 's1', title: '2.1 Statistical ensembles', pages: '56–64', html: R`
<p class="ref">Reif Sec. 2.1, pp. 56–64. Gives precise meaning to the "fraction of movie frames" used in Sec. 1.1 (@@e:p221:1.4@@).</p>
<p><b>Symbols:</b></p>
<ul class="sym"><li><b>Ensemble</b>: a very large number $\mathcal N$ of systems, all prepared in the same way (same macroscopic conditions).</li>
<li>$r$: label of a possible outcome (e.g. a face of a die, $r = 1,\dots,6$); $\alpha$: number of possible outcomes.</li>
<li>$\mathcal N_r$: number of systems in the ensemble that show outcome $r$.</li>
<li>$P_r$: <b>probability</b> of outcome $r$.</li></ul>
<p>We cannot predict the outcome for one system, but we can predict the fraction of systems in an ensemble that show it. Probability is <b>defined</b> as this fraction in the limit of an infinitely large ensemble:</p>
@@E:2.1@@
<p>Examples: a symmetric die gives $P_r = 1/6$ for each face (from symmetry: no face is preferred); a spin up or down; a gas molecule in the left half of a box ($P = \tfrac12$).</p>
<div class="box"><p>Two pictures of an ensemble: many copies of the system at one time, or one system watched at many times (the movie of Chapter 1). For a system in equilibrium they give the same probabilities.</p></div>
` },
{ id: 's2', title: '2.2 Elementary relations among probabilities', pages: '64–67', html: R`
<p class="ref">Reif Sec. 2.2, pp. 64–67. All three rules follow directly from the definition @@e:2.1@@.</p>
<div class="deriv"><div class="dh">Derivation of (2.3) (Reif p. 63)</div>
<p>Every system in the ensemble shows exactly one outcome, so $\mathcal N_1 + \mathcal N_2 + \cdots + \mathcal N_\alpha = \mathcal N$. Divide by $\mathcal N$ and use @@e:2.1@@. Also each $\mathcal N_r\ge0$, so $0\le P_r\le1$.</p></div>
@@E:2.3@@
<div class="deriv"><div class="dh">Derivation of (2.4) (Reif p. 64)</div>
<p>If outcomes $r$ and $s$ cannot happen together (<b>mutually exclusive</b>), the number of systems showing "$r$ or $s$" is $\mathcal N_r + \mathcal N_s$. Divide by $\mathcal N$.</p></div>
@@E:2.4@@
<div class="deriv"><div class="dh">Derivation of (2.5) (Reif pp. 65–66)</div>
<p>Two events are <b>statistically independent</b> if the outcome of one has no influence on the other (e.g. two separate dice). Let $P_{rs}$ be the probability that the first shows $r$ <b>and</b> the second shows $s$.</p>
<p>1. Of the $\mathcal N$ systems, $\mathcal N_r = P_r\mathcal N$ show $r$ for the first event.</p>
<p>2. Independence means that among these the fraction showing $s$ for the second event is still $P_s$. So the number showing both is $(P_r\mathcal N)P_s$.</p>
<p>3. Divide by $\mathcal N$:</p></div>
@@E:2.5@@
<div class="box ex"><p><b>Example:</b> two sixes with two dice: $\tfrac16\cdot\tfrac16 = \tfrac1{36}$. A six on die 1 <b>or</b> on die 2: these are not mutually exclusive, so @@e:2.4@@ does not apply directly; counting the 36 equally likely outcomes gives $11/36$, not $2/6$.</p></div>
` },
{ id: 's3', title: '2.3 The binomial distribution', pages: '67–75', html: R`
<p class="ref">Reif Sec. 2.3, pp. 67–75. Uses @@e:2.4@@ and @@e:2.5@@. Justifies $C(n)$ of Sec. 1.1 (@@e:p221:1.4@@). Used in Chapter 3 to count states of spin systems.</p>
<p><b>Symbols:</b></p>
<ul class="sym"><li>$N$: number of spins (magnetic moments), each independent.</li>
<li>$p$: probability that a given spin points up; $q = 1 - p$: probability it points down.</li>
<li>$n$: number of spins up; $n' = N - n$: number down.</li>
<li>$C_N(n)$: number of distinct configurations with exactly $n$ spins up.</li>
<li>$P(n)$: probability that exactly $n$ spins point up.</li></ul>
<div class="deriv"><div class="dh">Derivation of (2.10) (Reif pp. 67–68)</div>
<p>1. Take one particular configuration with $n$ up and $n'$ down (e.g. the first $n$ up). The spins are independent, so by @@e:2.5@@ its probability is the product $p\cdot p\cdots p\cdot q\cdots q = p^nq^{n'}$.</p>
<p>2. Every configuration with $n$ up has this same probability, and different configurations are mutually exclusive. By @@e:2.4@@ add them: multiply by their number $C_N(n)$.</p></div>
@@E:2.10@@
<div class="deriv"><div class="dh">Derivation of $C_N(n)$ (Reif pp. 68–69)</div>
<p>1. Give the $n$ "up" labels distinct names $U_1,\dots,U_n$. $U_1$ can go on any of $N$ spins, $U_2$ on any of the remaining $N - 1$, …, $U_n$ on any of $N - n + 1$. Number of ways: $N(N-1)\cdots(N-n+1) = \dfrac{N!}{(N-n)!}$ (this is (2.11)).</p>
<p>2. But the labels are really identical: the $n!$ ways of permuting $U_1,\dots,U_n$ among the same chosen spins give the same configuration. Divide by $n!$: $C_N(n) = \dfrac{N!}{n!\,(N-n)!}$.</p></div>
@@E:2.15@@
<p>It is called <b>binomial</b> because by the binomial theorem $\sum_nP(n) = (p + q)^N = 1^N = 1$, consistent with @@e:2.3@@. For $p = q = \tfrac12$, $p^nq^{n'} = (\tfrac12)^N$ for every $n$:</p>
@@E:2.16@@
<p><b>Total magnetic moment.</b> Let each spin have moment component $+\mu_0$ (up) or $-\mu_0$ (down). Adding $n$ terms $+\mu_0$ and $n'$ terms $-\mu_0$:</p>
@@E:2.22@@
<p>Using $n' = N - n$:</p>
@@E:2.24@@
<p>So $m$ determines $n = \tfrac12(N + m)$ uniquely, and the probability of a total moment $m\mu_0$ equals the probability of that $n$:</p>
@@E:2.26@@
<p>The same mathematics covers the <b>random walk</b> ($N$ steps of length $\ell$, each to the right with probability $p$; displacement $m\ell$) and the <b>ideal gas</b>. For the gas, a molecule moves independently of the others and, in equilibrium, is equally likely to be anywhere in the container of volume $V_0$; so the probability of finding it in a part of volume $V$ is the fraction of the volume (reasoning from uniformity, Reif p. 73):</p>
@@E:2.28@@
` },
{ id: 's4', title: '2.4 Mean values', pages: '75–80', html: R`
<p class="ref">Reif Sec. 2.4, pp. 75–80. Tools used in every later chapter (e.g. mean energy @@e:4.52@@, mean pressure @@e:4.89@@).</p>
<p><b>Symbols:</b> $u$ is a variable that can take the values $u_1,\dots,u_\alpha$ with probabilities $P_1,\dots,P_\alpha$; $f(u)$ is any function of it.</p>
<div class="deriv"><div class="dh">Where (2.30) comes from (Reif p. 75: definition, motivated by the ensemble)</div>
<p>In an ensemble of $\mathcal N$ systems, $\mathcal N_r$ have the value $u_r$. The ordinary average over the ensemble is $\dfrac{\sum_r\mathcal N_ru_r}{\mathcal N} = \sum_r\dfrac{\mathcal N_r}{\mathcal N}u_r = \sum_rP_ru_r$ by @@e:2.1@@. This is taken as the definition of the <b>mean value</b>.</p></div>
@@E:2.30@@
@@E:2.31@@
<div class="deriv"><div class="dh">Derivation of (2.32) and (2.33) (Reif p. 75)</div>
<p>$\overline{f+g} = \sum_rP_r[f(u_r) + g(u_r)] = \sum_rP_rf(u_r) + \sum_rP_rg(u_r) = \bar f + \bar g$. Similarly a constant $c$ factors out of every term of the sum.</p></div>
@@E:2.32@@
@@E:2.33@@
<div class="deriv"><div class="dh">Derivation of (2.36) (Reif p. 76)</div>
<p>Let $u$ (values $u_r$) and $v$ (values $v_s$) be independent, so $P_{rs} = P_rP_s$ by @@e:2.5@@. Then $\overline{fg} = \sum_r\sum_sP_rP_sf(u_r)g(v_s) = \left[\sum_rP_rf(u_r)\right]\left[\sum_sP_sg(v_s)\right] = \bar f\,\bar g$.</p></div>
@@E:2.36@@
<p><b>Width of a distribution.</b> Define the deviation of $u$ from its mean:</p>
@@E:2.37@@
<p>Its mean vanishes, $\overline{\Delta u} = \bar u - \bar u = 0$ (by @@e:2.32@@, @@e:2.33@@), so it does not measure the spread. Its square is never negative, so its mean, the <b>dispersion</b>, does:</p>
@@E:2.39@@
<div class="deriv"><div class="dh">Derivation of the short form $\overline{u^2} - \bar u^{\,2}$ (Reif pp. 77–78 and Prob. 2.8)</div>
<p>$\overline{(u - \bar u)^2} = \overline{u^2 - 2\bar uu + \bar u^{\,2}} = \overline{u^2} - 2\bar u\,\bar u + \bar u^{\,2} = \overline{u^2} - \bar u^{\,2}$, using @@e:2.32@@ and @@e:2.33@@ with the constant $\bar u$.</p></div>
<p>Since every term $(u_r - \bar u)^2\ge0$, the dispersion is $\ge0$, with equality only if a single value has nonzero probability. Hence $\overline{u^2}\ge\bar u^{\,2}$. The square root has the same units as $u$ and is the <b>standard deviation</b>, a measure of the width:</p>
@@E:2.41@@
` },
{ id: 's5', title: '2.5 Calculation of mean values for a spin system', pages: '80–86', html: R`
<p class="ref">Reif Sec. 2.5, pp. 80–86. Uses @@e:2.32@@, @@e:2.36@@, @@e:2.39@@. Proves the $1/\sqrt N$ sharpness claimed in Sec. 1.1.</p>
<p><b>Symbols:</b> $\mu_i$ = moment component of spin $i$ ($\pm\mu_0$); $M = \sum_{i=1}^N\mu_i$ = total moment; $\bar\mu$ = mean moment of one spin (the same for all spins).</p>
<div class="deriv"><div class="dh">Derivation of (2.44) (Reif p. 80)</div>
<p>$\bar M = \overline{\mu_1 + \cdots + \mu_N} = \bar\mu_1 + \cdots + \bar\mu_N$ by @@e:2.32@@. All $N$ terms equal $\bar\mu$.</p></div>
@@E:2.44@@
<div class="deriv"><div class="dh">Derivation of (2.52) (Reif pp. 80–81)</div>
<p>1. $\Delta M = M - \bar M = \sum_i(\mu_i - \bar\mu) = \sum_i\Delta\mu_i$.</p>
<p>2. Square: $(\Delta M)^2 = \sum_i(\Delta\mu_i)^2 + \sum_{i\ne j}\Delta\mu_i\,\Delta\mu_j$ (squares plus cross terms).</p>
<p>3. For $i\ne j$ the spins are independent, so by @@e:2.36@@ $\overline{\Delta\mu_i\,\Delta\mu_j} = \overline{\Delta\mu_i}\;\overline{\Delta\mu_j} = 0\cdot0 = 0$.</p>
<p>4. The $N$ squared terms all have the same mean $\overline{(\Delta\mu)^2}$:</p></div>
@@E:2.52@@
<p>Taking square roots:</p>
@@E:2.53@@
<p>So $\Delta^*M/\bar M = (\Delta^*\mu/\bar\mu)/\sqrt N$: the relative width shrinks like $1/\sqrt N$.</p>
<div class="deriv"><div class="dh">Derivation of (2.55) and (2.57) for one spin (Reif p. 82)</div>
<p>By @@e:2.30@@: $\bar\mu = p(+\mu_0) + q(-\mu_0) = (p - q)\mu_0$. Also $\overline{\mu^2} = p\mu_0^2 + q\mu_0^2 = \mu_0^2$. By the short form of @@e:2.39@@: $\overline{(\Delta\mu)^2} = \mu_0^2 - (p-q)^2\mu_0^2 = [(p+q)^2 - (p-q)^2]\mu_0^2 = 4pq\mu_0^2$ (using $p + q = 1$).</p></div>
@@E:2.55@@
@@E:2.57@@
<p>Insert into @@e:2.44@@ and @@e:2.52@@:</p>
@@E:2.58@@
@@E:2.59@@
<div class="deriv"><div class="dh">Derivation of (2.66), (2.67) (Reif p. 84)</div>
<p>From @@e:2.22@@ and @@e:2.24@@, $M = m\mu_0$ with $m = 2n - N$, so $n = \tfrac12(N + m)$. Then $\bar m = \bar M/\mu_0 = N(p - q)$, and $\bar n = \tfrac12(N + N(p-q)) = \tfrac12N(1 + p - q) = Np$ (since $1 - q = p$). For the width, $\Delta n = \tfrac12\Delta m$, so $\overline{(\Delta n)^2} = \tfrac14\overline{(\Delta m)^2} = \tfrac14\cdot4Npq$.</p></div>
@@E:2.66@@
@@E:2.67@@
<p>Dividing $\Delta^*n = \sqrt{Npq}$ by $\bar n = Np$:</p>
@@E:2.69@@
<div class="box"><p>This $1/\sqrt N$ law is why macroscopic quantities look sharp: for $N\sim10^{24}$ the relative fluctuation is $\sim10^{-12}$.</p></div>
` },
{ id: 's6', title: '2.6 Continuous probability distributions', pages: '86–91', html: R`
<p class="ref">Reif Sec. 2.6, pp. 86–91. Needed for velocities and positions in Chapter 6 (Maxwell distribution, @@e:p221:6.17@@).</p>
<p>When $N$ is large, $P(n)$ changes little between neighboring $n$, and a variable may also take continuous values (a position, a velocity). Then it makes no sense to ask for the probability of one exact value.</p>
<p><b>Symbol:</b> $\mathcal P(u)\,du$ = probability that $u$ lies between $u$ and $u + du$; $\mathcal P(u)$ is the <b>probability density</b> (probability per unit $u$). The allowed range is $a_1\le u\le a_2$.</p>
<div class="deriv"><div class="dh">Derivation of (2.76) and (2.78) (Reif pp. 87–88)</div>
<p>Divide the range into small intervals $du$. "u lies in interval $j$" are mutually exclusive outcomes with probabilities $\mathcal P(u_j)\,du$. Then the discrete rules carry over with sums becoming integrals: normalization @@e:2.3@@ becomes @@e:2.76@@, and the mean @@e:2.31@@ becomes @@e:2.78@@.</p></div>
@@E:2.76@@
@@E:2.78@@
<div class="box ex"><p><b>Example:</b> a variable spread uniformly on $0\le u\le a$: normalization @@e:2.76@@ gives $\mathcal P = 1/a$. Then @@e:2.78@@ gives $\bar u = a/2$, $\overline{u^2} = a^2/3$, so by @@e:2.39@@ $\overline{(\Delta u)^2} = a^2/3 - a^2/4 = a^2/12$.</p></div>
` }
  ],
  problems: []
};
})();
