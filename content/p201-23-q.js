/* PHYS 201 · Chapter 23 problems: 6 selected from Serway 9e Chapter 25, warm-up → hard, one per type. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_23;
const P = ch.problems;

P.push({ n: 3, level: 'Example', topic: 'Acceleration through a potential difference', sec: 'Section 25.2 Potential Difference in a Uniform Electric Field',
q: R`(a) Calculate the speed of a proton that is accelerated from rest through an electric potential difference of 120 V. (b) Calculate the speed of an electron that is accelerated through the same electric potential difference.`,
sol: meth(R`Method: energy conservation, where the change in potential energy is $q\,\Delta V$ @@n:26@@.`) +
st('@@n:26@@ @@k:23.3@@', R`$\Delta K = -\Delta U = -q\,\Delta V$. Each particle "falls" through 120 V in the direction that speeds it up, so $\tfrac12mv^2 = |q|\,|\Delta V| = (1.60\times10^{-19})(120) = 1.92\times10^{-17}$ J (= 120 eV).`) +
st('', R`(a) Proton: $v = \sqrt{\dfrac{2(1.92\times10^{-17})}{1.67\times10^{-27}}} = 1.52\times10^{5}$ m/s.`) +
st('', R`(b) Electron: $v = \sqrt{\dfrac{2(1.92\times10^{-17})}{9.11\times10^{-31}}} = 6.49\times10^{6}$ m/s. Same energy, much smaller mass, so it is about 43 times faster.`) +
ans(R`(a) $1.52\times10^5$ m/s &nbsp; (b) $6.49\times10^6$ m/s`) });

P.push({ n: 33, level: 'Medium', topic: 'Energy of a system of charges (assembly work)', sec: 'Section 25.3 Electric Potential and Potential Energy Due to Point Charges',
q: R`How much work is required to assemble eight identical charged particles, each of magnitude $q$, at the corners of a cube of side $s$?`,
sol: meth('Method: the work to assemble = total potential energy = sum of $kq_iq_j/r_{ij}$ over every pair once @@n:28@@.') +
st('@@n:28@@ @@k:23.11@@', R`$W = U = k\displaystyle\sum_{i\lt j}\frac{q_iq_j}{r_{ij}}$. With 8 charges there are $\binom82 = 28$ pairs.`) +
st('', R`Sort the pairs by distance: 12 edges ($s$), 12 face diagonals ($s\sqrt2$), 4 body diagonals ($s\sqrt3$). Check: $12+12+4 = 28$.`) +
st('', R`$U = \dfrac{kq^2}{s}\left(12 + \dfrac{12}{\sqrt2} + \dfrac{4}{\sqrt3}\right) = \dfrac{kq^2}{s}(12 + 8.49 + 2.31)$`) +
ans(R`$W = 22.8\,\dfrac{k_eq^2}{s}$`) });

P.push({ n: 39, level: 'Example', topic: 'Field from the potential (gradient)', sec: 'Section 25.4 Obtaining the Value of the Electric Field from the Electric Potential',
q: R`Over a certain region of space, the electric potential is $V = 5x - 3x^2y + 2yz^2$. (a) Find the expressions for the $x$, $y$, and $z$ components of the electric field over this region. (b) What is the magnitude of the field at the point $P$ that has coordinates $(1.00, 0, -2.00)$ m?`,
sol: meth(R`Method: $\vec E = -\nabla V$, taking a partial derivative for each component, as in the example in the notes @@n:34@@.`) +
st('@@n:34@@ @@k:23.19@@', R`(a) $E_x = -\dfrac{\partial V}{\partial x} = -5 + 6xy$, &nbsp; $E_y = -\dfrac{\partial V}{\partial y} = 3x^2 - 2z^2$, &nbsp; $E_z = -\dfrac{\partial V}{\partial z} = -4yz$.`) +
st('', R`(b) At $(1, 0, -2)$: $E_x = -5$, $E_y = 3 - 8 = -5$, $E_z = 0$ (V/m).`) +
st('', R`$|\vec E| = \sqrt{25+25} = 7.07$ N/C.`) +
ans(R`(a) $E_x = -5+6xy,\ E_y = 3x^2-2z^2,\ E_z = -4yz$ &nbsp; (b) 7.07 N/C`) });

P.push({ n: 45, level: 'Medium', topic: 'Continuous charge: non-uniform rod', sec: 'Section 25.5 Electric Potential Due to Continuous Charge Distributions', fig: 'S25-45.jpg',
q: R`A rod of length $L$ (Fig. P25.45) lies along the $x$ axis with its left end at the origin. It has a nonuniform charge density $\lambda = \alpha x$, where $\alpha$ is a positive constant. (a) What are the units of $\alpha$? (b) Calculate the electric potential at $A$.`,
sol: meth(R`Method: split the rod into pieces $dq$ and add $k\,dq/r$, as for continuous distributions in the notes @@n:30@@.`) +
st('', R`(a) $\lambda$ is in C/m and $x$ in m, so $\alpha = \lambda/x$ has units of <b>C/m²</b>.`) +
st('@@n:30@@ @@k:23.16@@', R`(b) The piece at $x$ has $dq = \alpha x\,dx$ and is a distance $r = d + x$ from $A$: $V_A = k\displaystyle\int_0^L \frac{\alpha x\,dx}{d+x}$.`) +
st('', R`Write $\dfrac{x}{d+x} = 1 - \dfrac{d}{d+x}$: $\displaystyle\int_0^L\Big(1-\frac{d}{d+x}\Big)dx = L - d\ln\frac{d+L}{d}$.`) +
ans(R`(a) C/m² &nbsp; (b) $V_A = k_e\alpha\left[L - d\ln\!\left(1+\dfrac{L}{d}\right)\right]$`) });

P.push({ n: 47, level: 'Hard', topic: 'Semicircle + straight segments', sec: 'Section 25.5 Electric Potential Due to Continuous Charge Distributions', fig: 'S25-47.jpg',
q: R`A wire having a uniform linear charge density $\lambda$ is bent into the shape shown in Figure P25.47. Find the electric potential at point $O$.`,
sol: meth('Method: this is the "semicircular line charge" example in the notes. Superposition: the potential of each piece is computed separately and the scalars are added @@n:30@@.') +
st('@@n:30@@', R`Left straight piece: runs from $r = R$ to $r = 3R$ from $O$. $V_1 = \displaystyle\int_R^{3R}\frac{k\lambda\,dr}{r} = k\lambda\ln3$.`) +
st('@@n:30@@', R`Right straight piece: by symmetry the same, $V_2 = k\lambda\ln3$. (Direction does not matter, since $V$ is a scalar.)`) +
st('@@n:30@@', R`Semicircle: every $dq$ is at distance $R$: $V_3 = \dfrac{k}{R}\displaystyle\int dq = \dfrac{k\lambda(\pi R)}{R} = \pi k\lambda$, independent of $R$.`) +
st('', R`$V_O = V_1+V_2+V_3 = k\lambda(\pi + 2\ln3) = 5.34\,k\lambda$.`) +
ans(R`$V_O = k_e\lambda\,(\pi + 2\ln 3) = \dfrac{\lambda}{4\pi\epsilon_0}(\pi + 2\ln 3)$`) });

P.push({ n: 50, level: 'Medium', topic: 'Charged conductor: field and potential', sec: 'Section 25.6 Electric Potential Due to a Charged Conductor',
q: R`A spherical conductor has a radius of 14.0 cm and a charge of 26.0 $\mu$C. Calculate the electric field and the electric potential at (a) $r = 10.0$ cm, (b) $r = 20.0$ cm, and (c) $r = 14.0$ cm from the center.`,
sol: meth('Method: E from Gauss; the conductor is an equipotential, so V inside equals V at the surface @@n:35@@ @@n:32@@.') +
st('@@n:21@@ @@n:35@@', R`(a) Inside the conductor: $E = 0$. $V$ is constant and equal to the surface value: $V = \dfrac{kQ}{R} = \dfrac{(8.99\times10^9)(26.0\times10^{-6})}{0.140} = 1.67\times10^{6}$ V.`) +
st('@@n:32@@ @@k:23.14@@', R`(b) Outside, it acts like a point charge: $E = \dfrac{kQ}{r^2} = 5.84\times10^{6}$ N/C, &nbsp; $V = \dfrac{kQ}{r} = 1.17\times10^{6}$ V.`) +
st('', R`(c) Just outside the surface: $E = \dfrac{kQ}{R^2} = 1.19\times10^{7}$ N/C, &nbsp; $V = 1.67\times10^{6}$ V (continuous with the inside).`) +
ans(R`(a) $E=0$, $V = 1.67$ MV &nbsp; (b) $E = 5.84\times10^6$ N/C, $V = 1.17$ MV &nbsp; (c) $E = 1.19\times10^7$ N/C, $V = 1.67$ MV`) });

window.SITE.add(ch);
})();
