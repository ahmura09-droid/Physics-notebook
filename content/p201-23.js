/* PHYS 201 · Chapter 23. Theory: Young & Freedman 15e, Ch. 23 (pp. 747–770). Problems: Serway & Jewett 9e, Ch. 25.
   Solution sources: "Phys 201 genel not" pp. 26–36 (Notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_23 = {
  course: 'p201', id: '23',
  title: 'Electric Potential',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 23 (pp. 747–770). Problems: Serway & Jewett 9e, Chapter 25 "Electric Potential".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 25, from a warm-up example to a hard problem, one per problem type',
  problemBook: 'Serway 25',
  pfx: '25.',
  equations: {
    '23.1': { tex: R`W_{a\to b} = \int_a^b \vec F\cdot d\vec l = \int_a^b F\cos\phi\,dl`, desc: R`Work done by a force along a path from $a$ to $b$, written as a line integral.`, sec: 's1' },
    '23.2': { tex: R`W_{a\to b} = U_a - U_b = -(U_b - U_a) = -\Delta U`, desc: R`For a conservative force, work equals minus the change in potential energy.`, sec: 's1' },
    '23.3': { tex: R`K_a + U_a = K_b + U_b`, desc: R`Conservation of total mechanical energy when only conservative (electric) forces do work.`, sec: 's1' },
    '23.4': { tex: R`W_{a\to b} = Fd = q_0 E d`, desc: R`Work done by a uniform field $\vec E$ on $q_0$ moving a distance $d$ along the field.`, sec: 's1' },
    '23.5': { tex: R`U = q_0 E y`, desc: R`Potential energy of $q_0$ in a uniform field $\vec E$ (pointing in $-y$), measured from $y=0$. Same form as $mgy$.`, sec: 's1' },
    '23.6': { tex: R`W_{a\to b} = -\Delta U = -(U_b - U_a) = q_0E\,(y_a - y_b)`, desc: R`Work done by the uniform field as $q_0$ moves from height $y_a$ to $y_b$.`, sec: 's1' },
    '23.7': { tex: R`F_r = \frac{1}{4\pi\epsilon_0}\frac{q q_0}{r^2}`, desc: R`Radial component of the Coulomb force of $q$ on $q_0$ (positive means repulsive).`, sec: 's1' },
    '23.8': { tex: R`W_{a\to b} = \frac{q q_0}{4\pi\epsilon_0}\left(\frac{1}{r_a} - \frac{1}{r_b}\right)`, desc: R`Work done by the field of a point charge $q$ on $q_0$; it depends only on the end distances, not on the path.`, sec: 's1' },
    '23.9': { tex: R`U = \frac{1}{4\pi\epsilon_0}\frac{q q_0}{r}`, desc: R`Electric potential energy of two point charges a distance $r$ apart ($U=0$ at infinite separation).`, sec: 's1' },
    '23.10': { tex: R`U = \frac{q_0}{4\pi\epsilon_0}\left(\frac{q_1}{r_1}+\frac{q_2}{r_2}+\frac{q_3}{r_3}+\cdots\right) = \frac{q_0}{4\pi\epsilon_0}\sum_i \frac{q_i}{r_i}`, desc: R`Potential energy of $q_0$ in the presence of several point charges.`, sec: 's1' },
    '23.11': { tex: R`U = \frac{1}{4\pi\epsilon_0}\sum_{i\lt j}\frac{q_i q_j}{r_{ij}}`, desc: R`Total potential energy of a system of point charges: sum over every <b>pair</b> once. It equals the work needed to assemble the charges from infinity.`, sec: 's1' },
    '23.12': { tex: R`V = \frac{U}{q_0}`, desc: R`Electric potential: potential energy per unit charge. Unit: volt, 1 V = 1 J/C.`, sec: 's2' },
    '23.13': { tex: R`\frac{W_{a\to b}}{q_0} = -\frac{\Delta U}{q_0} = V_a - V_b`, desc: R`The potential difference $V_{ab}=V_a-V_b$ is the work done by the electric force per unit charge from $a$ to $b$.`, sec: 's2' },
    '23.14': { tex: R`V = \frac{1}{4\pi\epsilon_0}\frac{q}{r}`, desc: R`Potential of a point charge ($V=0$ at infinity). It has the sign of $q$.`, sec: 's2' },
    '23.15': { tex: R`V = \frac{1}{4\pi\epsilon_0}\sum_i \frac{q_i}{r_i}`, desc: R`Potential of a collection of point charges: an ordinary (scalar) sum.`, sec: 's2' },
    '23.16': { tex: R`V = \frac{1}{4\pi\epsilon_0}\int \frac{dq}{r}`, desc: R`Potential of a continuous charge distribution.`, sec: 's2' },
    '23.17': { tex: R`V_a - V_b = \int_a^b \vec E\cdot d\vec l = \int_a^b E\cos\phi\,dl`, desc: R`Potential difference as a line integral of the field. Moving along $\vec E$, the potential decreases.`, sec: 's2' },
    '23.18': { tex: R`V_a - V_b = -\int_b^a \vec E\cdot d\vec l`, desc: R`Same relation with the limits reversed.`, sec: 's2' },
    '23.19': { tex: R`E_x = -\frac{\partial V}{\partial x}\qquad E_y = -\frac{\partial V}{\partial y}\qquad E_z = -\frac{\partial V}{\partial z}`, desc: R`Field components from the potential.`, sec: 's5' },
    '23.20': { tex: R`\vec E = -\left(\hat\imath\frac{\partial V}{\partial x} + \hat\jmath\frac{\partial V}{\partial y} + \hat k\frac{\partial V}{\partial z}\right)`, desc: R`The field vector from the potential.`, sec: 's5' },
    '23.21': { tex: R`\vec\nabla f = \left(\hat\imath\frac{\partial}{\partial x} + \hat\jmath\frac{\partial}{\partial y} + \hat k\frac{\partial}{\partial z}\right) f`, desc: R`Definition of the gradient of a scalar function $f$.`, sec: 's5' },
    '23.22': { tex: R`\vec E = -\vec\nabla V`, desc: R`The field is minus the gradient of the potential: it points in the direction of fastest <b>decrease</b> of $V$.`, sec: 's5' },
    '23.23': { tex: R`E_r = -\frac{\partial V}{\partial r}`, desc: R`Radial field component for a spherically symmetric potential.`, sec: 's5' }
  },
  sections: [
{ id: 's1', title: '23.1 Electric potential energy', pages: '747–754', html: R`
<p>The electric force is <b>conservative</b>: the work it does depends only on the start and end points, so we can define a potential energy $U$. Work done by a force along a path:</p>
@@E:23.1@@
@@E:23.2@@
@@E:23.3@@
<h3>Uniform field</h3>
<p>A charge $q_0$ in a uniform field between parallel plates behaves like a mass in gravity:</p>
@@E:23.4@@
@@E:23.5@@
@@E:23.6@@
<div class="box tip"><p><b>Sign rule:</b> $U$ increases when $q_0$ moves <b>against</b> the electric force: a positive charge moving opposite to $\vec E$, or a negative charge moving along $\vec E$.</p></div>
<h3>Two point charges</h3>
<p>The force of $q$ on $q_0$ is radial:</p>
@@E:23.7@@
<p>Integrating from $r_a$ to $r_b$, along any path:</p>
@@E:23.8@@
<p>So the potential energy (zero at $r=\infty$) is:</p>
@@E:23.9@@
<p>$U>0$ for like charges (repulsion: work was needed to push them together), $U\lt 0$ for unlike charges.</p>
<h3>Several charges</h3>
@@E:23.10@@
@@E:23.11@@
<div class="box ex"><p><b>Example 23.1 (Book p.751):</b> a positron moving away from an α particle: use $K_a+U_a=K_b+U_b$ with $U$ from @@e:23.9@@ to find its speed at a larger distance.</p>
<p><b>Example 23.2 (Book p.753):</b> three point charges: the work to bring in a third charge is $q_3$ times the potential of the first two; the total energy is the sum over the three pairs.</p></div>
` },
{ id: 's2', title: '23.2 Electric potential', pages: '754–760', html: R`
<p>Potential energy depends on the test charge; dividing it out gives a property of the field alone, the <b>potential</b>:</p>
@@E:23.12@@
@@E:23.13@@
<p>$V_{ab} = V_a - V_b$ is the potential of $a$ <b>with respect to</b> $b$. A battery labelled 12 V keeps one terminal 12 V higher than the other.</p>
<h3>Potential from charges</h3>
@@E:23.14@@
@@E:23.15@@
@@E:23.16@@
<p>Potential is a <b>scalar</b>, so there are no components to add, which makes it much easier to compute than $\vec E$.</p>
<h3>Potential from the field</h3>
@@E:23.17@@
@@E:23.18@@
<div class="box"><p>Moving <b>in the direction of $\vec E$</b>, the potential <b>decreases</b>. A positive charge "falls" toward lower $V$; a negative charge moves toward higher $V$.</p>
<p>Units: from @@e:23.17@@, 1 V/m = 1 N/C. The <b>electron volt</b>: $1\ \text{eV} = 1.602\times10^{-19}$ J, the energy gained by charge $e$ across 1 V.</p></div>
<div class="box ex"><p><b>Example 23.4 (Book p.758):</b> potential of two point charges at a point: add $kq_i/r_i$ with signs.</p>
<p><b>Example 23.6 (Book p.759):</b> integrating $\vec E$ of a point charge from $r$ to $\infty$ reproduces $V = q/4\pi\epsilon_0 r$.</p>
<p><b>Example 23.7 (Book p.759):</b> a dust particle moving between two charges: $\Delta K = -q\,\Delta V$.</p></div>
` },
{ id: 's3', title: '23.3 Calculating electric potential', pages: '760–764', html: R`
<h3>Problem-solving strategy (Book p.760)</h3>
<ol>
<li>For point charges or a continuous distribution, use @@e:23.15@@ or @@e:23.16@@ (with $V=0$ at infinity).</li>
<li>If $\vec E$ is known (often from Gauss's law), integrate it with @@e:23.17@@.</li>
<li>When the charge extends to infinity (infinite line or plane), $V=0$ at infinity does not work: choose another reference point.</li>
</ol>
<h3>Standard results</h3>
<table class="tbl">
<tr><th>Charge distribution</th><th>Potential</th></tr>
<tr><td>Charged conducting sphere, radius $R$ (Ex. 23.8, p.761)</td><td>$V = \dfrac{q}{4\pi\epsilon_0 r}$ for $r\ge R$; constant $\dfrac{q}{4\pi\epsilon_0 R}$ inside</td></tr>
<tr><td>Parallel plates, field $E$ (Ex. 23.9, p.762)</td><td>$V_{ab} = Ed$; $V = Ey$ from the negative plate</td></tr>
<tr><td>Infinite line / conducting cylinder (Ex. 23.10, p.763)</td><td>$V = \dfrac{\lambda}{2\pi\epsilon_0}\ln\dfrac{r_0}{r}$ ($V=0$ at $r_0$)</td></tr>
<tr><td>Ring of radius $a$, on its axis (Ex. 23.11, p.763)</td><td>$V = \dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{\sqrt{x^2+a^2}}$</td></tr>
<tr><td>Line segment $2a$, on its bisector (Ex. 23.12, p.764)</td><td>$V = \dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{2a}\ln\dfrac{\sqrt{a^2+x^2}+a}{\sqrt{a^2+x^2}-a}$</td></tr>
</table>
<div class="box tip"><p><b>Conducting sphere:</b> the maximum potential is limited by the <b>dielectric strength</b> of air ($E_m\approx3\times10^6$ V/m): $V_m = RE_m$. Small radius, high field: this is why sharp points discharge easily.</p></div>
` },
{ id: 's4', title: '23.4 Equipotential surfaces', pages: '764–766', html: R`
<p>An <b>equipotential surface</b> is a surface on which $V$ has the same value everywhere. Moving a charge along it requires no work.</p>
<div class="box"><ul>
<li>Field lines and equipotentials are always <b>perpendicular</b>. If $\vec E$ had a component along the surface, work would be done moving along it.</li>
<li>Point charge: equipotentials are concentric spheres. Uniform field: planes perpendicular to $\vec E$.</li>
<li>Where equipotentials (drawn at equal steps of $V$) are close together, the field is strong.</li>
</ul></div>
<h3>Conductors</h3>
<p>In electrostatics, $\vec E=0$ inside a conductor and $\vec E$ is perpendicular to its surface, so the <b>whole conductor is at one potential</b>: its surface is an equipotential. Inside an empty cavity of a conductor, $E=0$ and $V$ is constant.</p>
` },
{ id: 's5', title: '23.5 Potential gradient', pages: '766–770', html: R`
<p>@@e:23.17@@ gets $V$ from $\vec E$. The reverse: since $V_a - V_b = -\int_b^a dV$, we have $-dV = \vec E\cdot d\vec l$. Taking $d\vec l$ along each axis:</p>
@@E:23.19@@
@@E:23.20@@
<p>With the <b>gradient</b> operator:</p>
@@E:23.21@@
@@E:23.22@@
@@E:23.23@@
<div class="box"><p>$\vec E$ points in the direction in which $V$ <b>decreases fastest</b>, and $|\vec E|$ is that rate of decrease. Where $V$ is constant over a region, $\vec E=0$ there; but $V=0$ at a point does <b>not</b> mean $\vec E=0$ there.</p></div>
<div class="box ex"><p><b>Example 23.13 (Book p.769):</b> $V = kq/r$ gives $E_r = -\partial V/\partial r = kq/r^2$, which is Coulomb's field.</p>
<p><b>Example 23.14 (Book p.769):</b> ring: $E_x = -\dfrac{\partial}{\partial x}\dfrac{kQ}{\sqrt{x^2+a^2}} = \dfrac{kQx}{(x^2+a^2)^{3/2}}$, which matches @@e:21.8@@.</p></div>
` }
  ],
  problems: []
};
})();
