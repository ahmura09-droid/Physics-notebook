/* PHYS 201 · Chapter 21. Theory: Young & Freedman 15e, Ch. 21 (pp. 679–706). Problems: Serway & Jewett 9e, Ch. 23.
   Solution sources: "Phys 201 genel not" pp. 1–14 (Notes), then Young (Book). */
(function () {
const R = String.raw;
window.__p201_21 = {
  course: 'p201', id: '21',
  title: 'Electric Charge and Electric Field',
  source: 'Theory: Young & Freedman, University Physics 15e, Chapter 21 (pp. 679–706). Problems: Serway & Jewett 9e, Chapter 23 "Electric Fields".',
  problemSource: 'Selected from Serway & Jewett 9e, Chapter 23, from a warm-up example to a hard problem, one per problem type',
  problemBook: 'Serway 23',
  pfx: '23.',
  equations: {
    '21.1': { tex: R`F = k\,\frac{|q_1 q_2|}{r^2}`, desc: R`Coulomb's law: magnitude of the electric force between two point charges. The force acts along the line joining them.`, sec: 's3' },
    '21.2': { tex: R`F = \frac{1}{4\pi\epsilon_0}\,\frac{|q_1 q_2|}{r^2}`, desc: R`Coulomb's law in SI form, with $\dfrac{1}{4\pi\epsilon_0} = k = 8.988\times10^{9}\ \mathrm{N\,m^2/C^2}$ and $\epsilon_0 = 8.854\times10^{-12}\ \mathrm{C^2/(N\,m^2)}$.`, sec: 's3' },
    '21.3': { tex: R`\vec E = \frac{\vec F_0}{q_0}`, desc: R`Definition of electric field: force per unit charge on a small positive test charge. Unit: N/C.`, sec: 's4' },
    '21.4': { tex: R`\vec F_0 = q_0 \vec E`, desc: R`Force on a charge $q_0$ placed in a known field. If $q_0\lt 0$ the force is opposite to $\vec E$.`, sec: 's4' },
    '21.5': { tex: R`\vec F_g = m_0\,\vec g`, desc: R`Gravitational analogy: $\vec g$ is force per unit mass, just as $\vec E$ is force per unit charge.`, sec: 's4' },
    '21.6': { tex: R`E = \frac{1}{4\pi\epsilon_0}\,\frac{|q|}{r^2}`, desc: R`Magnitude of the field of a point charge at distance $r$.`, sec: 's4' },
    '21.7': { tex: R`\vec E = \frac{1}{4\pi\epsilon_0}\,\frac{q}{r^2}\,\hat r`, desc: R`Field of a point charge (vector). $\hat r$ points from the source point to the field point; for $q\lt 0$ the field points toward the charge.`, sec: 's4' },
    '21.8': { tex: R`\vec E = \frac{1}{4\pi\epsilon_0}\,\frac{Qx}{(x^2+a^2)^{3/2}}\,\hat\imath`, desc: R`Field on the axis of a uniformly charged ring (radius $a$, charge $Q$) at distance $x$ from its center.`, sec: 's5' },
    '21.9': { tex: R`\vec E = \frac{1}{4\pi\epsilon_0}\,\frac{Q}{x\sqrt{x^2+a^2}}\,\hat\imath`, desc: R`Field on the perpendicular bisector of a uniformly charged line segment (length $2a$, charge $Q$) at distance $x$.`, sec: 's5' },
    '21.10': { tex: R`\vec E = \frac{\lambda}{2\pi\epsilon_0 x}\,\hat\imath`, desc: R`Field at distance $x$ from an infinite line of charge with linear density $\lambda$.`, sec: 's5' },
    '21.11': { tex: R`\vec E = \frac{\sigma}{2\epsilon_0}\left[1-\frac{1}{\sqrt{(R^2/x^2)+1}}\right]\hat\imath`, desc: R`Field on the axis of a uniformly charged disk (radius $R$, surface density $\sigma$) at distance $x$.`, sec: 's5' },
    '21.12': { tex: R`E = \frac{\sigma}{2\epsilon_0}`, desc: R`Field of an infinite plane sheet of charge: independent of distance, perpendicular to the sheet.`, sec: 's5' },
    '21.13': { tex: R`\tau = (qE)(d\sin\phi)`, desc: R`Torque on a dipole in a uniform field: force $qE$ times the perpendicular distance between the two lines of action.`, sec: 's7' },
    '21.14': { tex: R`p = qd`, desc: R`Magnitude of the electric dipole moment. Direction: from $-q$ to $+q$. Unit: C·m.`, sec: 's7' },
    '21.15': { tex: R`\tau = pE\sin\phi`, desc: R`Magnitude of the torque on a dipole; $\phi$ is the angle between $\vec p$ and $\vec E$.`, sec: 's7' },
    '21.16': { tex: R`\vec\tau = \vec p\times\vec E`, desc: R`Torque on a dipole in vector form. It tends to line $\vec p$ up with $\vec E$.`, sec: 's7' },
    '21.17': { tex: R`U(\phi) = -pE\cos\phi`, desc: R`Potential energy of a dipole in a uniform field. Minimum at $\phi=0$ (stable equilibrium).`, sec: 's7' },
    '21.18': { tex: R`U = -\vec p\cdot\vec E`, desc: R`Potential energy of a dipole, vector form.`, sec: 's7' }
  },
  sections: [
{ id: 's1', title: '21.1 Electric charge', pages: '679–682', html: R`
<p>There are two kinds of electric charge: <b>positive</b> and <b>negative</b>. Like charges <span class="hl">repel</span>, unlike charges <span class="hl">attract</span>. A plastic rod rubbed with fur becomes negative; a glass rod rubbed with silk becomes positive.</p>
<h3>Charge and the structure of matter</h3>
<p>Ordinary matter is made of protons (+), neutrons (neutral) and electrons (−). The proton and electron charges have exactly the same magnitude, $e = 1.602\times10^{-19}\ \mathrm{C}$. A neutral atom has equal numbers of protons and electrons. An object that loses electrons becomes positive; one that gains electrons becomes negative. An atom that has lost or gained electrons is an <b>ion</b>.</p>
<div class="box"><p><b>Conservation of charge:</b> the algebraic sum of all the charges in a closed system is constant. Rubbing does not create charge; it transfers charge from one body to another.</p>
<p><b>Quantization of charge:</b> every charge is an integer multiple of $e$: $q = 0,\ \pm e,\ \pm 2e,\dots$</p></div>
<p>The SI unit of charge is the <b>coulomb</b> (C): the charge that passes a cross section of a wire in 1 s when the current is 1 A. One coulomb is about $6\times10^{18}$ electron charges, so everyday charges are usually nC or μC.</p>
` },
{ id: 's2', title: '21.2 Conductors, insulators, and induced charges', pages: '682–685', html: R`
<p>In <b>conductors</b> (most metals) charge moves easily, because some electrons are not bound to atoms and move freely through the material. In <b>insulators</b> (plastic, glass, rubber) charge cannot move. Semiconductors are in between.</p>
<h3>Charging by induction</h3>
<ol>
<li>Bring a negatively charged rod near a neutral metal sphere. Free electrons are pushed to the far side; the near side is left positive. These are <b>induced charges</b>; the sphere is still neutral.</li>
<li>Ground the far side with a wire: electrons flow to the ground.</li>
<li>Remove the wire, then remove the rod. The sphere now has a net <b>positive</b> charge, and the rod has lost none of its charge.</li>
</ol>
<h3>Forces on neutral objects: polarization</h3>
<p>A charged object also attracts a neutral insulator. The charge distribution in its molecules shifts slightly (<b>polarization</b>), so charge of the opposite sign sits on the near side. The nearer charge is closer, so the attraction wins and the net force is attractive. That is why a charged comb picks up bits of paper.</p>
` },
{ id: 's3', title: "21.3 Coulomb's law", pages: '685–690', html: R`
<p>Using a torsion balance, Coulomb found that the force between two point charges is proportional to the product of the charges and inversely proportional to the square of the distance between them:</p>
@@E:21.1@@
<p>In SI units the constant $k$ is written as $1/4\pi\epsilon_0$:</p>
@@E:21.2@@
<div class="box tip"><p><b>Direction:</b> @@e:21.2@@ gives only the magnitude (absolute values). The force acts along the line joining the charges: repulsive for like charges, attractive for unlike charges. The two forces obey Newton's third law: equal magnitude, opposite direction.</p></div>
<h3>Superposition of forces</h3>
<p>When several charges act on one charge, the total force is the <b>vector sum</b> of the individual forces:</p>
\[ \vec F_{\text{net}} = \vec F_{1} + \vec F_{2} + \dots + \vec F_{n} \]
<div class="box ex"><p><b>Example 21.1 (Book p.687):</b> for two α particles, the electric repulsion is about $3.1\times10^{35}$ times the gravitational attraction. At atomic scale gravity is completely negligible.</p></div>
<h3>Problem-solving strategy (Book p.688)</h3>
<ol>
<li>Draw a sketch with the charges and coordinate axes.</li>
<li>Find each force magnitude with @@e:21.2@@ (absolute values).</li>
<li>Find each direction from the signs and resolve into components.</li>
<li>Add the x and y components separately; magnitude $\sqrt{F_x^2+F_y^2}$, direction $\tan^{-1}(F_y/F_x)$.</li>
<li>Use symmetry: some components often cancel.</li>
</ol>
` },
{ id: 's4', title: '21.4 Electric field and electric forces', pages: '690–695', html: R`
<p>A charge changes the space around it by producing an <b>electric field</b>. Another charge in that field feels a force. So "action at a distance" splits into two steps: (1) the source charge creates a field, (2) the field exerts a force on a charge placed in it.</p>
<p>To measure the field at a point, place a small positive <b>test charge</b> $q_0$ there and measure the force on it:</p>
@@E:21.3@@
@@E:21.4@@
<p>This is like the gravitational field in @@e:21.5@@, where $\vec g$ is force per unit mass.</p>
@@E:21.5@@
<h3>Field of a point charge</h3>
<p>Put $q_0$ at distance $r$ from a source charge $q$. Coulomb's law and @@e:21.3@@ give:</p>
@@E:21.6@@
@@E:21.7@@
<p>Here $\hat r$ is the unit vector pointing <b>from the source point to the field point</b>. The field of a positive charge points away from it; the field of a negative charge points toward it.</p>
<div class="box tip"><p><b>Careful:</b> the field at a point exists whether or not a charge is there. A charge does not feel its own field. The force on a negative charge, $\vec F = q\vec E$, is opposite to the field.</p></div>
<div class="box ex"><p><b>Example 21.7 (Book p.694):</b> an electron released in a uniform field has constant acceleration $\vec a = q\vec E/m$, so the constant-acceleration equations apply. A charge entering with horizontal velocity follows a parabola, like a projectile.</p></div>
` },
{ id: 's5', title: '21.5 Electric-field calculations', pages: '695–700', html: R`
<h3>Superposition of fields</h3>
<p>The total field of many point charges is the vector sum of their individual fields:</p>
\[ \vec E = \vec E_1 + \vec E_2 + \vec E_3 + \dots \]
<h3>Continuous charge distributions</h3>
<p>When charge is spread along a line, a surface or a volume, divide it into small pieces $dq$, write each piece's field with @@e:21.7@@ and integrate:</p>
\[ d\vec E = \frac{1}{4\pi\epsilon_0}\frac{dq}{r^2}\hat r,\qquad \vec E=\int d\vec E \]
<p>Charge densities: linear $\lambda$ (C/m, $dq=\lambda\,dl$), surface $\sigma$ (C/m², $dq=\sigma\,dA$), volume $\rho$ (C/m³, $dq=\rho\,dV$).</p>
<div class="box tip"><p><b>Method:</b> (1) write $dq$, (2) write $r$ and $\hat r$ from $dq$ to the field point, (3) drop components that cancel by symmetry, (4) integrate the remaining component.</p></div>
<h3>Uniformly charged ring (Example 21.9)</h3>
<p>On the axis, perpendicular components cancel by symmetry and only the axial component survives. Every piece of the ring is at the same distance $r=\sqrt{x^2+a^2}$:</p>
@@E:21.8@@
<p>At the center ($x=0$) the field is zero; far away ($x\gg a$) $E\approx Q/4\pi\epsilon_0x^2$, like a point charge.</p>
<h3>Uniformly charged line segment (Example 21.10)</h3>
<p>On the perpendicular bisector of a segment of length $2a$, the y components cancel:</p>
@@E:21.9@@
<p>For a very long segment ($a\gg x$) we get the infinite line, whose field falls off as $1/x$:</p>
@@E:21.10@@
<h3>Uniformly charged disk (Example 21.11)</h3>
<p>Divide the disk into rings of radius $r$ and width $dr$, take each ring's field from @@e:21.8@@ and integrate from $r=0$ to $R$:</p>
@@E:21.11@@
<p>For a very large disk ($R\gg x$) the bracket goes to 1 and we get the <b>infinite sheet</b>:</p>
@@E:21.12@@
<h3>Two oppositely charged sheets (Example 21.12)</h3>
<p>With $+\sigma$ on one sheet and $-\sigma$ on the other, the fields add between the sheets, $E = \sigma/\epsilon_0$ (uniform), and cancel outside, $E=0$.</p>
` },
{ id: 's6', title: '21.6 Electric field lines', pages: '700–701', html: R`
<p>An electric field line is an imaginary curve whose tangent at every point is in the direction of $\vec E$ there.</p>
<ul>
<li>Field lines <b>start on positive charges and end on negative charges</b>.</li>
<li>Where lines are close together the field is strong: the number of lines per unit area perpendicular to them is proportional to $E$.</li>
<li>The number of lines leaving or entering a charge is proportional to its magnitude.</li>
<li>Field lines <b>never cross</b>, because the field has only one direction at each point.</li>
<li>Field lines are not trajectories: a released charge does not in general follow a field line.</li>
</ul>
<p>In a uniform field the lines are straight, parallel and evenly spaced (for example between two oppositely charged plates).</p>
` },
{ id: 's7', title: '21.7 Electric dipoles', pages: '701–706', html: R`
<p>An <b>electric dipole</b> is a pair of charges of equal magnitude and opposite sign ($+q$ and $-q$) separated by a distance $d$. The water molecule is a permanent dipole.</p>
<h3>Force and torque on a dipole in a uniform field</h3>
<p>In a uniform $\vec E$, the force on $+q$ is $q\vec E$ and on $-q$ is $-q\vec E$: the <b>net force is zero</b>. But if the two forces do not act along the same line, there is a <b>torque</b>:</p>
@@E:21.13@@
<p>Define the dipole moment (direction from $-q$ to $+q$):</p>
@@E:21.14@@
@@E:21.15@@
@@E:21.16@@
<p>The torque always tends to turn $\vec p$ into line with $\vec E$. $\phi=0$ is stable equilibrium; $\phi=\pi$ is unstable.</p>
<h3>Potential energy of a dipole</h3>
<p>The work done by the torque is $dW=\tau\,d\phi$, and $W=U_1-U_2$ gives:</p>
@@E:21.17@@
@@E:21.18@@
<h3>Field of a dipole</h3>
<p>The dipole field follows from superposition. On the dipole axis, far away ($y\gg d$), $E\approx \dfrac{p}{2\pi\epsilon_0 y^3}$ (Example 21.14, Book p.705). It falls off as the <b>cube</b> of the distance, much faster than a point charge, because from far away the two opposite charges almost cancel.</p>
` }
  ],
  problems: []
};
})();
