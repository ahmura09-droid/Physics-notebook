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

/* Problems assigned in class (added). */
P.push({ n: 5, level: 'Example', topic: 'ΔV along a path in a uniform field', sec: 'Section 25.2 Potential Difference in a Uniform Electric Field', fig: 'S25-5.jpg',
q: R`A uniform electric field of magnitude 325 V/m is directed in the negative $y$ direction in Figure P25.5. The coordinates of point Ⓐ are $(-0.200, -0.300)$ m, and those of point Ⓑ are $(0.400, 0.500)$ m. Calculate the electric potential difference $V_B - V_A$ using the dashed-line path.`,
sol: meth(R`Method: $V_B - V_A = -\int_A^B\vec E\cdot d\vec s$ along the given path, one straight piece at a time @@n:26@@.`) +
st('@@n:26@@ @@k:23.17@@', R`$\vec E = -325\,\hat\jmath$ V/m. Vertical piece (from $y = -0.300$ to $0.500$, at $x = -0.200$): $d\vec s = dy\,\hat\jmath$, so $-\displaystyle\int_{-0.300}^{0.500}(-325)\,dy = 325(0.800) = +260$ V.`) +
st('@@n:27@@', R`Horizontal piece: $d\vec s = dx\,\hat\imath\perp\vec E$, so $\vec E\cdot d\vec s = 0$: no change (it runs along an equipotential).`) +
st('', R`$V_B - V_A = 260 + 0 = +260$ V. (Moving against $\vec E$ raises the potential.)`) +
ans(R`$V_B - V_A = +260$ V`) });

P.push({ n: 24, level: 'Medium', topic: 'Work to assemble four charges on a square', sec: 'Section 25.3 Electric Potential and Potential Energy Due to Point Charges',
q: R`Show that the amount of work required to assemble four identical charged particles of magnitude $Q$ at the corners of a square of side $s$ is $5.41k_eQ^2/s$.`,
sol: meth(R`Method: work to assemble = potential energy of the system = sum over every pair once @@n:28@@.`) +
st('@@n:28@@ @@k:23.11@@', R`4 charges give $\binom42 = 6$ pairs: 4 along the sides (distance $s$) and 2 along the diagonals (distance $s\sqrt2$).`) +
st('@@k:23.11@@', R`$W = U = \dfrac{k_eQ^2}{s}\left(4 + \dfrac{2}{\sqrt2}\right) = \dfrac{k_eQ^2}{s}(4 + 1.414) = 5.41\,\dfrac{k_eQ^2}{s}$. ✓`) +
ans(R`$W = 5.41\,k_eQ^2/s$`) });

P.push({ n: 42, level: 'Medium', topic: 'E from V for a charged rod', sec: 'Section 25.4 Obtaining the Value of the Electric Field from the Electric Potential',
q: R`It is shown in Example 25.7 that the potential at a point $P$ a distance $a$ above one end of a uniformly charged rod of length $\ell$ lying along the $x$ axis is $$V = k_e\frac{Q}{\ell}\ln\left(\frac{\ell + \sqrt{a^2 + \ell^2}}{a}\right)$$ Use this result to derive an expression for the $y$ component of the electric field at $P$.`,
sol: meth(R`Method: $E_y = -\partial V/\partial y$; here the $y$ coordinate of $P$ is $a$, so differentiate with respect to $a$ @@n:34@@.`) +
st('@@n:34@@ @@k:23.19@@', R`$E_y = -\dfrac{\partial V}{\partial a}$. Write $s = \sqrt{a^2 + \ell^2}$, so $V = \dfrac{k_eQ}{\ell}\left[\ln(\ell + s) - \ln a\right]$ and $\dfrac{ds}{da} = \dfrac as$.`) +
st('', R`$\dfrac{\partial V}{\partial a} = \dfrac{k_eQ}{\ell}\left[\dfrac{a/s}{\ell + s} - \dfrac1a\right] = \dfrac{k_eQ}{\ell}\cdot\dfrac{a^2 - s\ell - s^2}{as(\ell + s)}$.`) +
st('', R`Use $s^2 = a^2 + \ell^2$: numerator $= -\ell^2 - s\ell = -\ell(\ell + s)$, which cancels: $\dfrac{\partial V}{\partial a} = -\dfrac{k_eQ}{as}$.`) +
st('@@k:21.9@@', R`$E_y = \dfrac{k_eQ}{a\sqrt{a^2 + \ell^2}}$. Check: the same as $E_y$ found by direct integration in Serway Prob. 23.42 (Chapter 21 problems here).`) +
ans(R`$E_y = \dfrac{k_eQ}{a\sqrt{a^2 + \ell^2}}$`) });

P.push({ n: 46, level: 'Hard', topic: 'Potential of a rod with λ = αx (off the axis)', sec: 'Section 25.5 Electric Potential Due to Continuous Charge Distributions', fig: 'S25-45.jpg',
q: R`For the arrangement described in Problem 45 (a rod of length $L$ along the $x$ axis with its left end at the origin and a nonuniform charge density $\lambda = \alpha x$, where $\alpha$ is a positive constant), calculate the electric potential at point $B$, which lies on the perpendicular bisector of the rod a distance $b$ above the $x$ axis.`,
sol: meth(R`Method: $V = k_e\int dq/r$ with $dq = \alpha x\,dx$, integrated explicitly @@n:30@@.`) +
st('@@n:30@@ @@k:23.16@@', R`$B = (L/2,\ b)$. Piece at $x$: $dq = \alpha x\,dx$, distance $r = \sqrt{(x - L/2)^2 + b^2}$. So $V_B = k_e\alpha\displaystyle\int_0^L\frac{x\,dx}{\sqrt{(x - L/2)^2 + b^2}}$.`) +
st('', R`Substitute $u = x - L/2$ ($x = u + L/2$, $dx = du$, $u$ from $-L/2$ to $L/2$): $V_B = k_e\alpha\displaystyle\int_{-L/2}^{L/2}\frac{u\,du}{\sqrt{u^2 + b^2}} + k_e\alpha\frac L2\int_{-L/2}^{L/2}\frac{du}{\sqrt{u^2 + b^2}}$.`) +
st('', R`First integral: $\left[\sqrt{u^2 + b^2}\right]_{-L/2}^{L/2} = 0$ (odd integrand on a symmetric range). Second: $\displaystyle\int\frac{du}{\sqrt{u^2 + b^2}} = \ln\left(u + \sqrt{u^2 + b^2}\right)$ (check: its derivative is $\dfrac{1 + u/\sqrt{u^2 + b^2}}{u + \sqrt{u^2 + b^2}} = \dfrac{1}{\sqrt{u^2 + b^2}}$).`) +
st('', R`$V_B = \dfrac{k_e\alpha L}{2}\ln\dfrac{L/2 + \sqrt{L^2/4 + b^2}}{-L/2 + \sqrt{L^2/4 + b^2}} = \dfrac{k_e\alpha L}{2}\ln\dfrac{\sqrt{L^2 + 4b^2} + L}{\sqrt{L^2 + 4b^2} - L}$.`) +
ans(R`$V_B = \dfrac{k_e\alpha L}{2}\ln\left(\dfrac{\sqrt{L^2 + 4b^2} + L}{\sqrt{L^2 + 4b^2} - L}\right)$`) });

P.push({ n: 65, level: 'Example', topic: 'ΔV for a line charge', sec: 'Additional Problems',
q: R`From Gauss's law, the electric field set up by a uniform line of charge is $$\vec E = \left(\frac{\lambda}{2\pi\epsilon_0r}\right)\hat r$$ where $\hat r$ is a unit vector pointing radially away from the line and $\lambda$ is the linear charge density along the line. Derive an expression for the potential difference between $r = r_1$ and $r = r_2$.`,
sol: meth(R`Method: $\Delta V = -\int\vec E\cdot d\vec s$ along a radial path, as for the coaxial cable in the notes @@n:26@@ @@n:36@@.`) +
st('@@n:36@@ @@k:23.17@@', R`Radial path: $d\vec s = \hat r\,dr$, so $\vec E\cdot d\vec s = \dfrac{\lambda}{2\pi\epsilon_0r}dr$.`) +
st('@@n:26@@', R`$V_2 - V_1 = -\displaystyle\int_{r_1}^{r_2}\frac{\lambda}{2\pi\epsilon_0r}dr = -\frac{\lambda}{2\pi\epsilon_0}\Big[\ln r\Big]_{r_1}^{r_2} = \frac{\lambda}{2\pi\epsilon_0}\ln\frac{r_1}{r_2}$.`) +
st('', R`Check: for $\lambda > 0$ and $r_2 > r_1$ this is negative: the potential drops moving away from a positive line.`) +
ans(R`$V_2 - V_1 = \dfrac{\lambda}{2\pi\epsilon_0}\ln\dfrac{r_1}{r_2}$`) });

P.push({ n: 67, level: 'Medium', topic: 'Potential of a rod at a point off its end', sec: 'Additional Problems', fig: 'S25-67.jpg',
q: R`The thin, uniformly charged rod shown in Figure P25.67 has a linear charge density $\lambda$. Find an expression for the electric potential at $P$.`,
sol: meth(R`Method: $V = k_e\int dq/r$, every piece $dq = \lambda\,dx$ at distance $\sqrt{x^2 + b^2}$ from $P$ @@n:30@@.`) +
st('@@n:30@@ @@k:23.16@@', R`Rod from $x = a$ to $x = a + L$, $P = (0, b)$: $V = k_e\lambda\displaystyle\int_a^{a + L}\frac{dx}{\sqrt{x^2 + b^2}}$.`) +
st('', R`$\displaystyle\int\frac{dx}{\sqrt{x^2 + b^2}} = \ln\left(x + \sqrt{x^2 + b^2}\right)$ (differentiate to check, as in Prob. 46).`) +
st('', R`$V = k_e\lambda\left[\ln\left(x + \sqrt{x^2 + b^2}\right)\right]_a^{a + L} = k_e\lambda\ln\dfrac{a + L + \sqrt{(a + L)^2 + b^2}}{a + \sqrt{a^2 + b^2}}$.`) +
ans(R`$V = k_e\lambda\ln\left[\dfrac{a + L + \sqrt{(a + L)^2 + b^2}}{a + \sqrt{a^2 + b^2}}\right]$`) });

P.push({ n: 72, level: 'Hard', topic: 'Energy of a uniformly charged sphere', sec: 'Additional Problems',
q: R`A solid sphere of radius $R$ has a uniform charge density $\rho$ and total charge $Q$. Derive an expression for its total electric potential energy. <i>Suggestion:</i> Imagine the sphere is constructed by adding successive layers of concentric shells of charge $dq = (4\pi r^2\,dr)\rho$ and use $dU = V\,dq$.`,
sol: meth(R`Method: exactly the "energy of a uniformly charged solid sphere" page of the notes: build it shell by shell @@n:33@@.`) +
st('@@n:33@@ @@k:23.14@@', R`When the sphere has grown to radius $r$ it holds $q = \rho\cdot\tfrac43\pi r^3 = Q\dfrac{r^3}{R^3}$, and the potential at its surface is $V = \dfrac{k_eq}{r} = \dfrac{k_eQr^2}{R^3}$.`) +
st('@@n:33@@', R`Next shell: $dq = \rho\,4\pi r^2dr = \dfrac{3Q}{4\pi R^3}4\pi r^2dr = \dfrac{3Qr^2}{R^3}dr$. Bringing it from infinity costs $dU = V\,dq = \dfrac{3k_eQ^2r^4}{R^6}dr$.`) +
st('@@n:33@@', R`$U = \displaystyle\int_0^R\frac{3k_eQ^2}{R^6}r^4\,dr = \frac{3k_eQ^2}{R^6}\cdot\frac{R^5}{5} = \frac{3k_eQ^2}{5R}$.`) +
ans(R`$U = \dfrac{3k_eQ^2}{5R}$`) });

P.push({ n: 73, level: 'Hard', topic: 'Disk with σ = Cr: potential on the axis', sec: 'Additional Problems', fig: 'S25-73.jpg',
q: R`A disk of radius $R$ (Fig. P25.73) has a nonuniform surface charge density $\sigma = Cr$, where $C$ is a constant and $r$ is measured from the center of the disk to a point on the surface of the disk. Find (by direct integration) the electric potential at $P$.`,
sol: meth(R`Method: split the disk into rings (as for the uniform disk in the notes), each ring at the same distance from $P$, then integrate explicitly @@n:31@@.`) +
st('@@n:31@@ @@k:23.16@@', R`Ring of radius $r$, width $dr$: $dq = \sigma\,2\pi r\,dr = 2\pi Cr^2dr$, all of it at distance $\sqrt{r^2 + x^2}$ from $P$. So $V = 2\pi k_eC\displaystyle\int_0^R\frac{r^2\,dr}{\sqrt{r^2 + x^2}}$.`) +
st('', R`Let $s = \sqrt{r^2 + x^2}$. Write $\dfrac{r^2}{s} = \dfrac{s^2 - x^2}{s} = s - \dfrac{x^2}{s}$. Standard integrals: $\displaystyle\int s\,dr = \frac r2s + \frac{x^2}{2}\ln(r + s)$ and $\displaystyle\int\frac{dr}{s} = \ln(r + s)$.`) +
st('', R`So $\displaystyle\int\frac{r^2}{s}dr = \frac r2s - \frac{x^2}{2}\ln(r + s)$. Check by differentiating: $\dfrac s2 + \dfrac{r^2}{2s} - \dfrac{x^2}{2s} = \dfrac{s^2 + r^2 - x^2}{2s} = \dfrac{r^2}{s}$. ✓`) +
st('', R`Limits $0\to R$ (at $r = 0$: $s = x$, so the log term is $\ln x$): $\displaystyle\int_0^R = \frac R2\sqrt{R^2 + x^2} - \frac{x^2}{2}\ln\frac{R + \sqrt{R^2 + x^2}}{x}$.`) +
st('', R`$V = \pi k_eC\left[R\sqrt{R^2 + x^2} - x^2\ln\left(\dfrac{R + \sqrt{R^2 + x^2}}{x}\right)\right]$.`) +
ans(R`$V = \pi k_eC\left[R\sqrt{R^2 + x^2} + x^2\ln\left(\dfrac{x}{R + \sqrt{R^2 + x^2}}\right)\right]$`) });

P.sort((a, b) => (typeof a.n === 'number' ? 1 : 0) - (typeof b.n === 'number' ? 1 : 0) || (typeof a.n === 'number' ? a.n - b.n : String(a.n).localeCompare(String(b.n))));
window.SITE.add(ch);
})();
