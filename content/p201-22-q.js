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

window.SITE.add(ch);
})();
