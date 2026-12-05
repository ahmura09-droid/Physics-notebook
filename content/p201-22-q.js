/* PHYS 201 · Chapter 22 problems: 6 selected from Serway 9e Chapter 24, warm-up → hard, one per type. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_22;
const P = ch.problems;

P.push({ n: 12, level: 'Example', topic: 'Flux through a closed surface (cube)', sec: "Section 24.2 Gauss's Law",
q: R`A charge of 170 $\mu$C is at the center of a cube of edge 80.0 cm. No other charges are nearby. (a) Find the flux through each face of the cube. (b) Find the flux through the whole surface of the cube. (c) <b>What If?</b> Would your answers to either part (a) or part (b) change if the charge were not at the center? Explain.`,
sol: meth("Method: Gauss's law, total flux = enclosed charge / ε₀, whatever the shape of the surface @@n:15@@ @@n:16@@.") +
st('@@n:15@@ @@k:22.8@@', R`(b) Total flux: $\Phi_E = \dfrac{q}{\epsilon_0} = \dfrac{170\times10^{-6}}{8.854\times10^{-12}} = 1.92\times10^{7}$ N·m²/C. The edge length is not needed.`) +
st('', R`(a) The charge is at the center, so by symmetry all six faces get equal flux: $\Phi_{\text{face}} = \dfrac{1.92\times10^7}{6} = 3.20\times10^{6}$ N·m²/C.`) +
st('@@k:22.7@@', R`(c) The total flux depends only on the enclosed charge, so (b) does not change. The symmetry is lost, so the flux through each face changes: (a) changes.`) +
ans(R`(a) $3.20\times10^{6}$ N·m²/C &nbsp; (b) $1.92\times10^{7}$ N·m²/C &nbsp; (c) (a) changes, (b) does not`) });

P.push({ n: 35, level: 'Medium', topic: 'Uniformly charged solid sphere', sec: "Section 24.3 Application of Gauss's Law to Various Charge Distributions",
q: R`A solid sphere of radius 40.0 cm has a total positive charge of 26.0 $\mu$C uniformly distributed throughout its volume. Calculate the magnitude of the electric field (a) 0 cm, (b) 10.0 cm, (c) 40.0 cm, and (d) 60.0 cm from the center of the sphere.`,
sol: meth('Method: the uniformly charged solid sphere in the notes: spherical Gaussian surface, enclosed charge from the volume ratio @@n:19@@.') +
st('@@n:19@@', R`Inside ($r\le R$): $Q_{\text{encl}} = Q\dfrac{r^3}{R^3}$, so $E\cdot4\pi r^2 = \dfrac{Qr^3}{\epsilon_0R^3}\Rightarrow E = \dfrac{kQr}{R^3}$. Outside ($r\ge R$): $E = \dfrac{kQ}{r^2}$.`) +
st('', R`(a) $r=0$: $E=0$.`) +
st('', R`(b) $E = \dfrac{(8.99\times10^9)(26.0\times10^{-6})(0.100)}{(0.400)^3} = 3.65\times10^{5}$ N/C.`) +
st('', R`(c) $r=R$: $E = \dfrac{(8.99\times10^9)(26.0\times10^{-6})}{(0.400)^2} = 1.46\times10^{6}$ N/C (both formulas agree here).`) +
st('@@k:22.6@@', R`(d) $E = \dfrac{(8.99\times10^9)(26.0\times10^{-6})}{(0.600)^2} = 6.49\times10^{5}$ N/C.`) +
ans(R`(a) 0 &nbsp; (b) $3.65\times10^5$ N/C &nbsp; (c) $1.46\times10^6$ N/C &nbsp; (d) $6.49\times10^5$ N/C`) });

P.push({ n: 45, level: 'Medium', topic: 'Line charge inside a conducting cylinder', sec: 'Section 24.4 Conductors in Electrostatic Equilibrium',
q: R`A long, straight wire is surrounded by a hollow metal cylinder whose axis coincides with that of the wire. The wire has a charge per unit length of $\lambda$, and the cylinder has a net charge per unit length of $2\lambda$. From this information, use Gauss's law to find (a) the charge per unit length on the inner surface of the cylinder, (b) the charge per unit length on the outer surface of the cylinder, and (c) the electric field outside the cylinder a distance $r$ from the axis.`,
sol: meth('Method: the "line charge inside a conducting cylindrical shell" example in the notes; E = 0 inside the metal @@n:25@@ @@n:21@@.') +
st('@@n:21@@ @@n:25@@', R`(a) Take a coaxial Gaussian cylinder of length $\ell$ whose curved surface lies <b>inside the metal</b>. There $E=0$, so $Q_{\text{encl}}=0$: $\lambda\ell + \lambda_{\text{in}}\ell = 0 \Rightarrow \lambda_{\text{in}} = -\lambda$.`) +
st('', R`(b) The cylinder's total is $2\lambda$: $\lambda_{\text{out}} = 2\lambda - (-\lambda) = 3\lambda$.`) +
st('@@n:17@@ @@k:22.8@@', R`(c) Gaussian cylinder of radius $r$ outside: $E\,(2\pi r\ell) = \dfrac{(\lambda + 2\lambda)\ell}{\epsilon_0}$ (the end caps give zero flux).`) +
ans(R`(a) $-\lambda$ &nbsp; (b) $+3\lambda$ &nbsp; (c) $E = \dfrac{3\lambda}{2\pi\epsilon_0 r} = \dfrac{6k_e\lambda}{r}$, radially outward`) });

P.push({ n: 47, level: 'Medium', topic: 'Conducting sphere inside a conducting shell', sec: 'Section 24.4 Conductors in Electrostatic Equilibrium',
q: R`A solid conducting sphere of radius 2.00 cm has a charge of 8.00 $\mu$C. A conducting spherical shell of inner radius 4.00 cm and outer radius 5.00 cm is concentric with the solid sphere and has a charge of $-4.00\ \mu$C. Find the electric field at (a) $r = 1.00$ cm, (b) $r = 3.00$ cm, (c) $r = 4.50$ cm, and (d) $r = 7.00$ cm from the center of this charge configuration.`,
sol: meth('Method: the "conducting sphere inside a conducting shell" example in the notes. For each region, draw a Gaussian sphere and count the enclosed charge @@n:23@@.') +
st('@@n:21@@', R`(a) $r = 1$ cm is inside the conducting sphere: $E = 0$.`) +
st('@@n:23@@ @@k:22.8@@', R`(b) Between the conductors only the sphere's $8.00\ \mu$C is enclosed: $E = \dfrac{kQ}{r^2} = \dfrac{(8.99\times10^9)(8.00\times10^{-6})}{(0.0300)^2} = 7.99\times10^{7}$ N/C, outward.`) +
st('@@n:22@@', R`(c) $r = 4.5$ cm is inside the metal of the shell: $E = 0$. (So the inner surface carries $-8\ \mu$C and the outer surface $+4\ \mu$C.)`) +
st('@@n:23@@', R`(d) Enclosed: $8.00 - 4.00 = 4.00\ \mu$C: $E = \dfrac{(8.99\times10^9)(4.00\times10^{-6})}{(0.0700)^2} = 7.34\times10^{6}$ N/C, outward.`) +
ans(R`(a) 0 &nbsp; (b) $7.99\times10^7$ N/C outward &nbsp; (c) 0 &nbsp; (d) $7.34\times10^6$ N/C outward`) });

P.push({ n: 56, level: 'Example', topic: 'Two infinite sheets (superposition)', sec: 'Additional Problems',
q: R`Two infinite, nonconducting sheets of charge are parallel to each other. The sheet on the left has a uniform surface charge density $\sigma$, and the one on the right has a uniform charge density $-\sigma$. Calculate the electric field at points (a) to the left of, (b) in between, and (c) to the right of the two sheets. (d) <b>What If?</b> Find the electric fields in all three regions if both sheets have <i>positive</i> uniform surface charge densities of value $\sigma$.`,
sol: meth('Method: the field of one sheet from a Gaussian pillbox, then superposition of the two sheets, as in the "two sheets" example in the notes @@n:17@@ @@n:18@@.') +
st('@@n:17@@ @@k:21.12@@', R`One sheet: $E = \dfrac{\sigma}{2\epsilon_0}$, pointing away from a positive sheet and toward a negative one, on both sides.`) +
st('@@n:18@@', R`(a) Left: the $+\sigma$ sheet's field points left, the $-\sigma$ sheet's field points right; they cancel: $E=0$. (c) Right: the same cancellation, $E = 0$.`) +
st('@@n:18@@', R`(b) Between: both fields point right (away from $+$, toward $-$): $E = \dfrac{\sigma}{2\epsilon_0}+\dfrac{\sigma}{2\epsilon_0} = \dfrac{\sigma}{\epsilon_0}$.`) +
st('', R`(d) Both $+\sigma$: to the left both fields point left ($\sigma/\epsilon_0$ to the left); between they are opposite (0); to the right both point right ($\sigma/\epsilon_0$ to the right).`) +
ans(R`(a) 0 &nbsp; (b) $\sigma/\epsilon_0$, to the right &nbsp; (c) 0 &nbsp; (d) left: $\sigma/\epsilon_0$ to the left; between: 0; right: $\sigma/\epsilon_0$ to the right`) });

P.push({ n: 65, level: 'Hard', topic: 'Non-uniform charge density ρ = a/r', sec: 'Additional Problems',
q: R`A spherically symmetric charge distribution has a charge density given by $\rho = a/r$, where $a$ is constant. Find the electric field within the charge distribution as a function of $r$. <i>Note:</i> The volume element $dV$ for a spherical shell of radius $r$ and thickness $dr$ is equal to $4\pi r^2dr$.`,
sol: meth('Method: this is exactly the non-uniform sphere ρ = a/r in the notes: integrate the density shell by shell to get the enclosed charge @@n:20@@.') +
st('@@n:20@@', R`Enclosed charge in a sphere of radius $r$: $Q_{\text{encl}} = \displaystyle\int_0^r \rho\,dV = \int_0^r \frac{a}{r'}\,4\pi r'^2\,dr' = 4\pi a\int_0^r r'\,dr' = 2\pi a r^2$.`) +
st('@@n:20@@ @@k:22.8@@', R`Gauss's law on a sphere of radius $r$: $E\cdot4\pi r^2 = \dfrac{2\pi a r^2}{\epsilon_0}$.`) +
st('', R`$E = \dfrac{a}{2\epsilon_0}$: the field is the <b>same at every radius</b> inside the distribution. The $1/r$ density exactly offsets the $1/r^2$ falloff. It points radially outward if $a>0$.`) +
ans(R`$E = \dfrac{a}{2\epsilon_0}$ (constant, radial)`) });

/* Problems assigned in class (added). */
P.push({ n: 'ex1', label: 'Example 24.1', level: 'Example', topic: 'Flux through a cube in a uniform field', sec: 'Section 24.1 Electric Flux', fig: 'S24-E1.jpg',
q: R`Consider a uniform electric field $\vec E$ oriented in the $x$ direction in empty space. A cube of edge length $\ell$ is placed in the field, oriented as shown in Figure 24.5. Find the net electric flux through the surface of the cube.`,
sol: meth(R`Method: flux through each face from the definition $\Phi = \int\vec E\cdot d\vec A$, with $d\vec A$ pointing <b>outward</b> from the closed surface @@n:15@@.`) +
st('@@n:15@@ @@k:22.3@@', R`Faces ③, ④ and the two faces parallel to the $xy$ plane: $\vec E$ is parallel to the face, so $\vec E\perp d\vec A$ and the flux is 0.`) +
st('@@k:22.1@@', R`Face ①: $\vec E$ points in, $d\vec A_1$ points out ($\phi = 180^\circ$): $\Phi_1 = E\ell^2\cos180^\circ = -E\ell^2$.`) +
st('@@k:22.1@@', R`Face ②: $\vec E$ and $d\vec A_2$ both along $+x$ ($\phi = 0$): $\Phi_2 = +E\ell^2$.`) +
st('@@n:15@@ @@k:22.8@@', R`Net: $\Phi_E = -E\ell^2 + E\ell^2 + 0 + 0 + 0 + 0 = 0$, as Gauss's law requires: no charge inside.`) +
ans(R`$\Phi_E = 0$`) });

P.push({ n: 'ex7', label: 'Example 24.7', level: 'Example', topic: 'Sphere inside a conducting spherical shell', sec: 'Section 24.4 Conductors in Electrostatic Equilibrium', fig: 'S24-E7.jpg',
q: R`A solid insulating sphere of radius $a$ carries a net positive charge $Q$ uniformly distributed throughout its volume. A conducting spherical shell of inner radius $b$ and outer radius $c$ is concentric with the solid sphere and carries a net charge $-2Q$. Using Gauss's law, find the electric field in the regions labeled ①, ②, ③, and ④ in Figure 24.19 and the charge distribution on the shell when the entire system is in electrostatic equilibrium.`,
sol: meth(R`Method: spherical symmetry, so use a spherical gaussian surface of radius $r$ in each region; inside the conductor $E = 0$ @@n:19@@ @@n:23@@.`) +
st('@@n:19@@ @@k:22.8@@', R`① $r\lt a$: enclosed charge $Q\dfrac{r^3}{a^3}$, so $E\cdot4\pi r^2 = \dfrac{Qr^3}{\epsilon_0a^3}$: $E_1 = k_e\dfrac{Q}{a^3}\,r$ (outward).`) +
st('@@n:16@@ @@k:22.8@@', R`② $a\lt r\lt b$: enclosed $+Q$: $E_2 = k_e\dfrac{Q}{r^2}$ (outward).`) +
st('@@n:21@@', R`③ $b\lt r\lt c$: inside the metal of a conductor in equilibrium, $E_3 = 0$.`) +
st('@@n:23@@ @@k:22.8@@', R`④ $r > c$: enclosed $Q - 2Q = -Q$: $E_4 = -k_e\dfrac{Q}{r^2}$ (i.e. $k_eQ/r^2$ pointing inward).`) +
st('@@n:23@@', R`Charges on the shell: a gaussian sphere inside the metal has $E = 0$, so $q_{\text{in}} = 0 = Q + q_{\text{inner}}$: $q_{\text{inner}} = -Q$. The shell's total is $-2Q$, so $q_{\text{outer}} = -2Q - (-Q) = -Q$.`) +
ans(R`$E_1 = k_eQr/a^3$, $E_2 = k_eQ/r^2$, $E_3 = 0$, $E_4 = -k_eQ/r^2$ (inward); inner surface $-Q$, outer surface $-Q$`) });

P.push({ n: 6, level: 'Example', topic: 'Flux of a nonuniform field through a rectangle', sec: 'Section 24.1 Electric Flux',
q: R`A nonuniform electric field is given by the expression $\vec E = ay\,\hat\imath + bz\,\hat\jmath + cx\,\hat k$ where $a$, $b$, and $c$ are constants. Determine the electric flux through a rectangular surface in the $xy$ plane, extending from $x = 0$ to $x = w$ and from $y = 0$ to $y = h$.`,
sol: meth(R`Method: the field changes over the surface, so integrate $\vec E\cdot d\vec A$ @@n:15@@.`) +
st('@@k:22.4@@', R`A surface in the $xy$ plane has $d\vec A = dx\,dy\,\hat k$, so only $E_z = cx$ contributes: $\vec E\cdot d\vec A = cx\,dx\,dy$.`) +
st('@@n:15@@ @@k:22.5@@', R`$\Phi_E = \displaystyle\int_0^h\!\!\int_0^w cx\,dx\,dy = c\cdot h\cdot\frac{w^2}{2}$.`) +
ans(R`$\Phi_E = \tfrac12chw^2$`) });

P.push({ n: 17, level: 'Medium', topic: 'Flux of a line charge through a sphere', sec: "Section 24.2 Gauss's Law", fig: 'S24-17.jpg',
q: R`An infinitely long line charge having a uniform charge per unit length $\lambda$ lies a distance $d$ from point $O$ as shown in Figure P24.17. Determine the total electric flux through the surface of a sphere of radius $R$ centered at $O$ resulting from this line charge. Consider both cases, where (a) $R\lt d$ and (b) $R > d$.`,
sol: meth(R`Method: Gauss's law: the flux through a closed surface depends only on the charge inside @@n:15@@.`) +
st('@@n:15@@ @@k:22.8@@', R`(a) $R\lt d$: the line does not pass through the sphere, $Q_{\text{encl}} = 0$, so $\Phi_E = 0$.`) +
st('', R`(b) $R > d$: the line cuts the sphere along a chord at distance $d$ from the center. Half-length of the chord: $\sqrt{R^2 - d^2}$ (Pythagoras), so the length inside is $2\sqrt{R^2 - d^2}$ and $Q_{\text{encl}} = 2\lambda\sqrt{R^2 - d^2}$.`) +
st('@@k:22.8@@', R`$\Phi_E = \dfrac{2\lambda\sqrt{R^2 - d^2}}{\epsilon_0}$.`) +
ans(R`(a) 0 &nbsp; (b) $\dfrac{2\lambda\sqrt{R^2 - d^2}}{\epsilon_0}$`) });

P.push({ n: 21, level: 'Medium', topic: 'Flux through a hemisphere', sec: "Section 24.2 Gauss's Law", fig: 'S24-21.jpg',
q: R`A particle with charge $Q$ is located a small distance $\delta$ immediately above the center of the flat face of a hemisphere of radius $R$ as shown in Figure P24.21. What is the electric flux (a) through the curved surface and (b) through the flat face as $\delta\to0$?`,
sol: meth(R`Method: the hemisphere is a closed surface with no charge inside (the charge is just above it), so the fluxes through its two parts cancel. As $\delta\to0$ the flat face fills the whole half-space below the charge @@n:15@@ @@n:16@@.`) +
st('@@n:16@@ @@k:22.7@@', R`The total flux leaving $Q$ is $Q/\epsilon_0$, spread out evenly in all directions. As $\delta\to0$, all the field lines going downward (half of them) cross the flat face.`) +
st('@@n:15@@', R`(b) On the flat face the outward normal points up (toward $Q$), but these field lines go down: the flux is negative, $\Phi_{\text{flat}} = -\dfrac{Q}{2\epsilon_0}$.`) +
st('@@k:22.8@@', R`(a) No charge inside the hemisphere: $\Phi_{\text{curved}} + \Phi_{\text{flat}} = 0$, so $\Phi_{\text{curved}} = +\dfrac{Q}{2\epsilon_0}$.`) +
ans(R`(a) $+\dfrac{Q}{2\epsilon_0}$ &nbsp; (b) $-\dfrac{Q}{2\epsilon_0}$`) });

P.push({ n: 33, level: 'Example', topic: 'Inside a uniformly charged long cylinder', sec: "Section 24.3 Application of Gauss's Law to Various Charge Distributions",
q: R`Consider a long, cylindrical charge distribution of radius $R$ with a uniform charge density $\rho$. Find the electric field at distance $r$ from the axis, where $r\lt R$.`,
sol: meth(R`Method: cylindrical symmetry, gaussian cylinder of radius $r$ and length $\ell$, as for the line charge in the notes; only the curved side has flux @@n:17@@.`) +
st('@@n:17@@', R`$\vec E$ is radial and has the same magnitude on the curved side; the end caps have $\vec E\perp d\vec A$, so $\Phi = E(2\pi r\ell)$.`) +
st('@@n:19@@', R`Enclosed charge: volume $\pi r^2\ell$ times $\rho$: $Q_{\text{encl}} = \rho\pi r^2\ell$.`) +
st('@@k:22.8@@', R`$E(2\pi r\ell) = \dfrac{\rho\pi r^2\ell}{\epsilon_0}\Rightarrow E = \dfrac{\rho r}{2\epsilon_0}$, radially outward (for $\rho > 0$).`) +
ans(R`$E = \dfrac{\rho r}{2\epsilon_0}$, radially outward`) });

P.push({ n: 44, level: 'Medium', topic: 'Induced charge on a neutral conducting plate', sec: 'Section 24.4 Conductors in Electrostatic Equilibrium',
q: R`A square plate of copper with 50.0-cm sides has no net charge and is placed in a region of uniform electric field of 80.0 kN/C directed perpendicularly to the plate. Find (a) the charge density of each face of the plate and (b) the total charge on each face.`,
sol: meth(R`Method: inside the conductor $E = 0$; just outside a conductor $E = \sigma/\epsilon_0$ @@n:22@@. The plate is neutral, so its two faces carry opposite charges.`) +
st('@@n:22@@ @@k:22.10@@', R`(a) Each face: $\sigma = \epsilon_0E = (8.85\times10^{-12})(8.00\times10^4) = 7.08\times10^{-7}$ C/m². The face where the field leaves is $+$, the face where it enters is $-$.`) +
st('@@n:21@@', R`(The two induced layers together cancel the outside field inside the metal, which is why $E = 0$ there.)`) +
st('', R`(b) $Q = \sigma A = (7.08\times10^{-7})(0.500)^2 = 1.77\times10^{-7}$ C on each face, with opposite signs; total 0.`) +
ans(R`(a) $\pm708$ nC/m² &nbsp; (b) $\pm177$ nC`) });

P.push({ n: 52, level: 'Medium', topic: 'Flux through a spherical cap', sec: 'Additional Problems', fig: 'S24-51.jpg',
q: R`A sphere of radius $R$ surrounds a particle with charge $Q$ located at its center as shown in Figure P24.51. Find the electric flux through a circular cap of half-angle $\theta$.`,
sol: meth(R`Method: on the sphere $E = k_eQ/R^2$ is constant and perpendicular to the surface, so $\Phi = E\times(\text{cap area})$. Integrate to get the cap area @@n:16@@.`) +
st('@@n:16@@ @@k:22.6@@', R`On the sphere $\vec E\parallel d\vec A$ and $E = \dfrac{Q}{4\pi\epsilon_0R^2}$, so $\Phi = E\,A_{\text{cap}}$.`) +
st('', R`Cap area: a ring at polar angle $\theta'$ has radius $R\sin\theta'$ and width $R\,d\theta'$: $A_{\text{cap}} = \displaystyle\int_0^\theta2\pi R\sin\theta'\,R\,d\theta' = 2\pi R^2(1 - \cos\theta)$.`) +
st('@@k:22.5@@', R`$\Phi = \dfrac{Q}{4\pi\epsilon_0R^2}\cdot2\pi R^2(1 - \cos\theta) = \dfrac{Q}{2\epsilon_0}(1 - \cos\theta)$.`) +
st('@@k:22.7@@', R`Check: $\theta = 180^\circ$ (whole sphere) gives $Q/\epsilon_0$. ✓ (For Prob. 51, $Q = 50.0\ \mu$C, $\theta = 45^\circ$: $8.27\times10^5$ N·m²/C.)`) +
ans(R`$\Phi_E = \dfrac{Q}{2\epsilon_0}(1 - \cos\theta)$`) });

P.push({ n: 60, level: 'Medium', topic: 'Line charge inside a thick charged cylinder', sec: 'Additional Problems',
q: R`An infinitely long, cylindrical, insulating shell of inner radius $a$ and outer radius $b$ has a uniform volume charge density $\rho$. A line of uniform linear charge density $\lambda$ is placed along the axis of the shell. Determine the electric field for (a) $r\lt a$, (b) $a\lt r\lt b$, and (c) $r > b$.`,
sol: meth(R`Method: gaussian cylinder of radius $r$, length $\ell$ (as for the line charge, notes); $E(2\pi r\ell) = Q_{\text{encl}}/\epsilon_0$ @@n:17@@ @@n:25@@.`) +
st('@@n:17@@ @@k:22.8@@', R`(a) $r\lt a$: only the line is inside, $Q_{\text{encl}} = \lambda\ell$: $E = \dfrac{\lambda}{2\pi\epsilon_0r}$.`) +
st('@@n:25@@ @@k:22.8@@', R`(b) $a\lt r\lt b$: line plus the part of the shell between $a$ and $r$: $Q_{\text{encl}} = \lambda\ell + \rho\pi(r^2 - a^2)\ell$, so $E = \dfrac{\lambda + \rho\pi(r^2 - a^2)}{2\pi\epsilon_0r}$.`) +
st('@@k:22.8@@', R`(c) $r > b$: the whole shell: $E = \dfrac{\lambda + \rho\pi(b^2 - a^2)}{2\pi\epsilon_0r}$.`) +
ans(R`(a) $\dfrac{\lambda}{2\pi\epsilon_0r}$ &nbsp; (b) $\dfrac{\lambda + \rho\pi(r^2 - a^2)}{2\pi\epsilon_0r}$ &nbsp; (c) $\dfrac{\lambda + \rho\pi(b^2 - a^2)}{2\pi\epsilon_0r}$, all radially outward`) });

P.push({ n: 61, level: 'Hard', topic: 'Slab with charge density ρ = Cx²', sec: 'Challenge Problems', fig: 'S24-61.jpg',
q: R`A slab of insulating material has a nonuniform positive charge density $\rho = Cx^2$, where $x$ is measured from the center of the slab as shown in Figure P24.61 and $C$ is a constant. The slab is infinite in the $y$ and $z$ directions. Derive expressions for the electric field in (a) the exterior regions ($|x| > d/2$) and (b) the interior region of the slab ($-d/2\lt x\lt d/2$).`,
sol: meth(R`Method: the slab example in the notes: a gaussian box (or cylinder) of face area $A$ symmetric about $x = 0$, with faces at $\pm x$. By symmetry $\vec E$ is along $\pm x$, equal in size on both faces, pointing away from the center @@n:24@@.`) +
st('@@n:24@@', R`Flux: only the two faces, $\Phi = 2EA$.`) +
st('@@n:20@@', R`(b) Inside: $Q_{\text{encl}} = \displaystyle\int_{-x}^{x}Cx'^2A\,dx' = \frac{2ACx^3}{3}$.`) +
st('@@k:22.8@@', R`$2EA = \dfrac{2ACx^3}{3\epsilon_0}\Rightarrow E = \dfrac{Cx^3}{3\epsilon_0}$ (for $x\lt0$ this is negative: pointing in $-x$, away from the center).`) +
st('@@n:24@@ @@k:22.8@@', R`(a) Outside: the box contains the whole thickness, $Q_{\text{encl}} = \dfrac{2AC(d/2)^3}{3}$, so $E = \dfrac{C(d/2)^3}{3\epsilon_0} = \dfrac{Cd^3}{24\epsilon_0}$, constant, pointing away from the slab.`) +
ans(R`(a) $E = \dfrac{Cd^3}{24\epsilon_0}$, away from the slab &nbsp; (b) $E = \dfrac{Cx^3}{3\epsilon_0}\,\hat\imath$`) });

P.push({ n: 63, level: 'Medium', topic: 'Flux of a nonuniform field through a box', sec: 'Challenge Problems', fig: 'S24-63.jpg',
q: R`A closed surface with dimensions $a = b = 0.400$ m and $c = 0.600$ m is located as shown in Figure P24.63. The left edge of the closed surface is located at position $x = a$. The electric field throughout the region is nonuniform and is given by $\vec E = (3.00 + 2.00x^2)\,\hat\imath$ N/C, where $x$ is in meters. (a) Calculate the net electric flux leaving the closed surface. (b) What net charge is enclosed by the surface?`,
sol: meth(R`Method: $\vec E$ is along $x$, so only the two faces perpendicular to $x$ have flux. Then Gauss's law gives the charge @@n:15@@.`) +
st('', R`Those faces have area $ab = (0.400)(0.400) = 0.160$ m², at $x = a = 0.400$ m (left) and $x = a + c = 1.00$ m (right).`) +
st('@@k:22.1@@', R`Right face (outward normal $+\hat\imath$): $E = 3.00 + 2.00(1.00)^2 = 5.00$ N/C, $\Phi = +5.00(0.160) = 0.800$. Left face (outward normal $-\hat\imath$): $E = 3.00 + 2.00(0.400)^2 = 3.32$ N/C, $\Phi = -3.32(0.160) = -0.531$.`) +
st('', R`(a) $\Phi_E = 0.800 - 0.531 = 0.269$ N·m²/C.`) +
st('@@k:22.8@@', R`(b) $Q_{\text{encl}} = \epsilon_0\Phi_E = (8.85\times10^{-12})(0.269) = 2.38\times10^{-12}$ C.`) +
ans(R`(a) 0.269 N·m²/C &nbsp; (b) 2.38 pC`) });

P.push({ n: 66, level: 'Hard', topic: 'Sphere with charge density ρ = Ar²', sec: 'Challenge Problems',
q: R`A solid insulating sphere of radius $R$ has a nonuniform charge density that varies with $r$ according to the expression $\rho = Ar^2$, where $A$ is a constant and $r\lt R$ is measured from the center of the sphere. (a) Show that the magnitude of the electric field outside ($r > R$) the sphere is $E = AR^5/5\epsilon_0r^2$. (b) Show that the magnitude of the electric field inside ($r\lt R$) the sphere is $E = Ar^3/5\epsilon_0$. <i>Note:</i> The volume element $dV$ for a spherical shell of radius $r$ and thickness $dr$ is equal to $4\pi r^2dr$.`,
sol: meth(R`Method: the nonuniform sphere of the notes: add the charge in thin shells $dq = \rho\,4\pi r^2dr$, then Gauss's law with a sphere of radius $r$ @@n:20@@.`) +
st('@@n:20@@', R`Charge inside radius $r$ ($r\le R$): $q(r) = \displaystyle\int_0^rAr'^2\,4\pi r'^2\,dr' = \frac{4\pi Ar^5}{5}$.`) +
st('@@n:20@@ @@k:22.8@@', R`(b) $E\cdot4\pi r^2 = \dfrac{4\pi Ar^5}{5\epsilon_0}\Rightarrow E = \dfrac{Ar^3}{5\epsilon_0}$. ✓`) +
st('@@n:20@@ @@k:22.8@@', R`(a) Outside, all the charge is enclosed, $Q = q(R) = \dfrac{4\pi AR^5}{5}$: $E\cdot4\pi r^2 = \dfrac{4\pi AR^5}{5\epsilon_0}\Rightarrow E = \dfrac{AR^5}{5\epsilon_0r^2}$. ✓`) +
st('', R`Check: both give $AR^3/5\epsilon_0$ at $r = R$, so $E$ is continuous.`) +
ans(R`(a) $E = \dfrac{AR^5}{5\epsilon_0r^2}$ &nbsp; (b) $E = \dfrac{Ar^3}{5\epsilon_0}$`) });

P.push({ n: 67, level: 'Hard', topic: 'Cylinder with charge density ρ₀(a − r/b)', sec: 'Challenge Problems',
q: R`An infinitely long insulating cylinder of radius $R$ has a volume charge density that varies with the radius as $$\rho = \rho_0\left(a - \frac rb\right)$$ where $\rho_0$, $a$, and $b$ are positive constants and $r$ is the distance from the axis of the cylinder. Use Gauss's law to determine the magnitude of the electric field at radial distances (a) $r\lt R$ and (b) $r > R$.`,
sol: meth(R`Method: gaussian cylinder of radius $r$, length $\ell$; the charge is added in thin cylindrical shells $dq = \rho\,(2\pi r'\ell)\,dr'$ (like the nonuniform sphere in the notes, in cylindrical form) @@n:17@@ @@n:20@@.`) +
st('@@n:20@@', R`Charge inside radius $r\le R$: $q(r) = \displaystyle\int_0^r\rho_0\left(a - \frac{r'}{b}\right)2\pi r'\ell\,dr' = 2\pi\rho_0\ell\left(\frac{ar^2}{2} - \frac{r^3}{3b}\right)$.`) +
st('@@n:17@@ @@k:22.8@@', R`(a) $E(2\pi r\ell) = \dfrac{q(r)}{\epsilon_0}\Rightarrow E = \dfrac{\rho_0}{\epsilon_0}\left(\dfrac{ar}{2} - \dfrac{r^2}{3b}\right) = \dfrac{\rho_0r(3ab - 2r)}{6\epsilon_0b}$.`) +
st('@@k:22.8@@', R`(b) $r > R$: enclosed charge is $q(R)$: $E = \dfrac{\rho_0}{\epsilon_0r}\left(\dfrac{aR^2}{2} - \dfrac{R^3}{3b}\right) = \dfrac{\rho_0R^2(3ab - 2R)}{6\epsilon_0br}$.`) +
ans(R`(a) $E = \dfrac{\rho_0r(3ab - 2r)}{6\epsilon_0b}$ &nbsp; (b) $E = \dfrac{\rho_0R^2(3ab - 2R)}{6\epsilon_0br}$`) });

P.sort((a, b) => (typeof a.n === 'number' ? 1 : 0) - (typeof b.n === 'number' ? 1 : 0) || (typeof a.n === 'number' ? a.n - b.n : String(a.n).localeCompare(String(b.n))));
window.SITE.add(ch);
})();
