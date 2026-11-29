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
<p>We cannot predict the outcome for one system, but we can for an <b>ensemble</b>: a very large number $\mathcal N$ of systems prepared in the same way. If $\mathcal N_r$ of them show outcome $r$:</p>
@@E:2.1@@
<p>Examples: throwing a die ($P_r = 1/6$ for each face if it is symmetric), a spin pointing up or down, a gas molecule being in the left half of a box.</p>
<div class="box"><p>Two ways to think of an ensemble: many copies of the system at one time, or one system observed at many times (a movie). For a system in equilibrium they give the same probabilities.</p></div>
` },
{ id: 's2', title: '2.2 Elementary relations among probabilities', pages: '64–67', html: R`
<p>Each $\mathcal N_r \ge 0$ and $\sum\mathcal N_r = \mathcal N$, so $0\le P_r\le1$ and</p>
@@E:2.3@@
<p>If outcomes $r$ and $s$ cannot both happen:</p>
@@E:2.4@@
<p>If two events are <b>statistically independent</b> (the outcome of one has no influence on the other), e.g. two separate dice:</p>
@@E:2.5@@
<div class="box ex"><p><b>Example:</b> probability of two sixes with two dice: $\tfrac16\cdot\tfrac16 = \tfrac1{36}$. Probability of a six on die 1 <b>or</b> a six on die 2: count the outcomes, $11/36$ (not $2/6$, the two events are not mutually exclusive).</p></div>
` },
{ id: 's3', title: '2.3 The binomial distribution', pages: '67–75', html: R`
<p>$N$ independent spins, each up with probability $p$, down with $q = 1 - p$. One particular configuration with $n$ up and $n' = N - n$ down has probability $p^nq^{n'}$. Multiply by the number of such configurations $C_N(n)$:</p>
@@E:2.10@@
<p>Placing $n$ "up" labels among $N$ moments: $N(N-1)\cdots(N-n+1)$ ordered ways, divided by $n!$ orderings of the labels:</p>
@@E:2.15@@
<p>It is called binomial because $\sum_n P(n) = (p + q)^N = 1$. When $p = q$ the distribution is symmetric:</p>
@@E:2.16@@
<p><b>Total magnetic moment.</b> Each spin contributes $\pm\mu_0$:</p>
@@E:2.22@@
@@E:2.24@@
@@E:2.26@@
<p>The same mathematics covers the <b>random walk</b> ($N$ steps of length $\ell$, each right with probability $p$; displacement $m\ell$) and the <b>ideal gas</b>: each of $N$ molecules is in a subvolume $V$ of the container independently, with</p>
@@E:2.28@@
` },
{ id: 's4', title: '2.4 Mean values', pages: '75–80', html: R`
@@E:2.30@@
@@E:2.31@@
<p>Simple, general properties:</p>
@@E:2.32@@
@@E:2.33@@
<p>For two statistically independent variables $u$ and $v$ (using $P_{rs} = P_rP_s$):</p>
@@E:2.36@@
<p><b>Width.</b> The mean deviation vanishes, so use its square:</p>
@@E:2.37@@
@@E:2.39@@
<p>$\overline{(\Delta u)^2}\ge0$, with equality only if a single value has nonzero probability. Hence $\overline{u^2}\ge\bar u^{\,2}$.</p>
@@E:2.41@@
` },
{ id: 's5', title: '2.5 Calculation of mean values for a spin system', pages: '80–86', html: R`
<p>Write $M = \sum_{i=1}^N\mu_i$. Then, from (2.32):</p>
@@E:2.44@@
<p>For the dispersion, $\Delta M = \sum_i\Delta\mu_i$, so $(\Delta M)^2 = \sum_i(\Delta\mu_i)^2 + \sum_{i\ne j}\Delta\mu_i\Delta\mu_j$. For independent spins $\overline{\Delta\mu_i\Delta\mu_j} = \overline{\Delta\mu_i}\;\overline{\Delta\mu_j} = 0$:</p>
@@E:2.52@@
@@E:2.53@@
<p>For one spin ($+\mu_0$ with probability $p$, $-\mu_0$ with $q$):</p>
@@E:2.55@@
@@E:2.57@@
@@E:2.58@@
@@E:2.59@@
<p>Since $M = (2n - N)\mu_0$, the same results give the mean and width of the binomial distribution:</p>
@@E:2.66@@
@@E:2.67@@
@@E:2.69@@
<div class="box"><p>This $1/\sqrt N$ law is why macroscopic quantities look sharp: the larger the system, the smaller the relative fluctuations.</p></div>
` },
{ id: 's6', title: '2.6 Continuous probability distributions', pages: '86–91', html: R`
<p>When $N$ is large, $P(n)$ changes little between neighboring $n$ and can be treated as a smooth function (for large $N$ it becomes a Gaussian about $\bar n$). For a variable $u$ that takes continuous values, define $\mathcal P(u)\,du$ = probability that $u$ lies between $u$ and $u + du$. Sums become integrals:</p>
@@E:2.76@@
@@E:2.78@@
<div class="box ex"><p><b>Example:</b> a variable spread uniformly on $0\le u\le a$: $\mathcal P = 1/a$, $\bar u = a/2$, $\overline{u^2} = a^2/3$, so $\overline{(\Delta u)^2} = a^2/12$.</p></div>
` }
  ],
  problems: []
};
})();
