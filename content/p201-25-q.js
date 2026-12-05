/* PHYS 201 · Chapter 25 problems: 6 selected from Serway 9e Chapter 27, warm-up → hard, one per type. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_25;
const P = ch.problems;

P.push({ n: 9, level: 'Example', topic: 'Current from charge q(t); current density', sec: 'Section 27.1 Electric Current',
q: R`The quantity of charge $q$ (in coulombs) that has passed through a surface of area 2.00 cm² varies with time according to the equation $q = 4t^3 + 5t + 6$, where $t$ is in seconds. (a) What is the instantaneous current through the surface at $t = 1.00$ s? (b) What is the value of the current density?`,
sol: meth(R`Method: the definitions $I = dq/dt$ and $J = I/A$ @@n:49@@ @@n:50@@.`) +
st('@@n:49@@ @@k:25.1@@', R`(a) $I = \dfrac{dq}{dt} = 12t^2 + 5$. At $t = 1.00$ s: $I = 12 + 5 = 17.0$ A.`) +
st('@@n:50@@ @@k:25.3@@', R`(b) $J = \dfrac IA = \dfrac{17.0}{2.00\times10^{-4}} = 8.50\times10^{4}$ A/m².`) +
ans(R`(a) 17.0 A &nbsp; (b) $8.50\times10^4$ A/m²`) });

P.push({ n: 24, level: 'Medium', topic: 'Drift speed from material data', sec: 'Section 27.3 A Model for Electrical Conduction',
q: R`An iron wire has a cross-sectional area equal to $5.00\times10^{-6}$ m². Carry out the following steps to determine the drift speed of the conduction electrons in the wire if it carries a current of 30.0 A. (a) How many kilograms are there in 1.00 mole of iron? (b) Starting with the density of iron and the result of part (a), compute the molar density of iron (the number of moles of iron per cubic meter). (c) Calculate the number density of iron atoms using Avogadro's number. (d) Obtain the number density of conduction electrons given that there are two conduction electrons per iron atom. (e) Calculate the drift speed of conduction electrons in this wire.`,
sol: meth(R`Method: find the carrier density $n$, then use $I = nqv_dA$ @@n:50@@.`) +
st('', R`(a) Molar mass of iron: 55.85 g/mol, so $M = 0.05585$ kg.`) +
st('', R`(b) Density of iron $7.86\times10^3$ kg/m³: $\dfrac{7860}{0.05585} = 1.41\times10^{5}$ mol/m³.`) +
st('', R`(c) $(1.41\times10^5)(6.02\times10^{23}) = 8.48\times10^{28}$ atoms/m³.`) +
st('', R`(d) Two electrons per atom: $n = 1.70\times10^{29}$ m⁻³.`) +
st('@@n:50@@ @@k:25.2@@', R`(e) $v_d = \dfrac{I}{nqA} = \dfrac{30.0}{(1.70\times10^{29})(1.60\times10^{-19})(5.00\times10^{-6})} = 2.21\times10^{-4}$ m/s. Very slow, as in Book Example 25.1.`) +
ans(R`(a) 0.0559 kg &nbsp; (b) $1.41\times10^5$ mol/m³ &nbsp; (c) $8.48\times10^{28}$ m⁻³ &nbsp; (d) $1.70\times10^{29}$ m⁻³ &nbsp; (e) $2.21\times10^{-4}$ m/s`) });

P.push({ n: 31, level: 'Medium', topic: 'Resistance and temperature', sec: 'Section 27.4 Resistance and Temperature',
q: R`(a) A 34.5-m length of copper wire at 20.0°C has a radius of 0.25 mm. If a potential difference of 9.00 V is applied across the length of the wire, determine the current in the wire. (b) If the wire is heated to 30.0°C while the 9.00-V potential difference is maintained, what is the resulting current in the wire?`,
sol: meth(R`Method: $R = \rho L/A$ and $V = IR$ @@n:51@@, then $R(T) = R_0[1+\alpha(T-T_0)]$ (Book Eq. 25.12). Copper: $\rho = 1.7\times10^{-8}$ Ω·m, $\alpha = 3.9\times10^{-3}$ /°C (Serway Table 27.2).`) +
st('@@n:51@@ @@k:25.10@@', R`$A = \pi(0.25\times10^{-3})^2 = 1.96\times10^{-7}$ m². $R = \dfrac{(1.7\times10^{-8})(34.5)}{1.96\times10^{-7}} = 2.99$ Ω.`) +
st('@@n:51@@ @@k:25.11@@', R`(a) $I = \dfrac VR = \dfrac{9.00}{2.99} = 3.01$ A.`) +
st('@@k:25.12@@', R`(b) $R = 2.99[1 + (3.9\times10^{-3})(10.0)] = 3.10$ Ω, so $I = 9.00/3.10 = 2.90$ A. Hotter metal, larger resistance, less current.`) +
ans(R`(a) 3.01 A &nbsp; (b) 2.90 A`) });

P.push({ n: 60, level: 'Example', topic: 'Power ratings of light bulbs', sec: 'Additional Problems',
q: R`Lightbulb A is marked "25 W 120 V," and lightbulb B is marked "100 W 120 V." These labels mean that each lightbulb has its respective power delivered to it when it is connected to a constant 120-V source. (a) Find the resistance of each lightbulb. (b) During what time interval does 1.00 C pass into lightbulb A? (c) Is this charge different upon its exit versus its entry into the lightbulb? Explain. (d) In what time interval does 1.00 J pass into lightbulb A? (e) By what mechanisms does this energy enter and exit the lightbulb? Explain. (f) Find the cost of running lightbulb A continuously for 30.0 days, assuming the electric company sells its product at \$0.110 per kWh.`,
sol: meth(R`Method: $P = V^2/R = VI$ @@n:55@@.`) +
st('@@n:55@@ @@k:25.18@@', R`(a) $R = \dfrac{V^2}{P}$: $R_A = \dfrac{120^2}{25} = 576$ Ω, $R_B = \dfrac{120^2}{100} = 144$ Ω. The brighter bulb has the <b>smaller</b> resistance.`) +
st('@@k:25.17@@ @@n:49@@', R`(b) $I_A = P/V = 25/120 = 0.208$ A, so $\Delta t = Q/I = 1.00/0.208 = 4.80$ s.`) +
st('', R`(c) No: charge is conserved and current is not "used up". The same 1.00 C leaves the bulb; only its potential energy has decreased.`) +
st('', R`(d) $\Delta t = E/P = 1.00/25 = 0.0400$ s.`) +
st('', R`(e) It enters by electrical transmission (work done by the field on the charges). It leaves as heat and electromagnetic radiation (light).`) +
st('', R`(f) $E = (0.025\ \text{kW})(30\times24\ \text{h}) = 18.0$ kWh; cost $= 18.0\times0.110 = \$1.98$.`) +
ans(R`(a) 576 Ω, 144 Ω &nbsp; (b) 4.80 s &nbsp; (c) no &nbsp; (d) 0.0400 s &nbsp; (e) electrical transmission in; heat and light out &nbsp; (f) \$1.98`) });

P.push({ n: 67, level: 'Medium', topic: 'Field, resistance, current and J in a wire', sec: 'Additional Problems',
q: R`A straight, cylindrical wire lying along the $x$ axis has a length of 0.500 m and a diameter of 0.200 mm. It is made of a material described by Ohm's law with a resistivity of $\rho = 4.00\times10^{-8}$ Ω·m. Assume a potential of 4.00 V is maintained at the left end of the wire at $x = 0$. Also assume $V = 0$ at $x = 0.500$ m. Find (a) the magnitude and direction of the electric field in the wire, (b) the resistance of the wire, (c) the magnitude and direction of the electric current in the wire, and (d) the current density in the wire. (e) Show that $E = \rho J$.`,
sol: meth(R`Method: the cylindrical wire derivation in the notes: $V = EL$, $R = \rho L/A$, $I = V/R$, $J = I/A$ @@n:51@@.`) +
st('@@n:51@@', R`(a) Uniform field: $E = \dfrac{V}{L} = \dfrac{4.00}{0.500} = 8.00$ V/m, in the $+x$ direction (from high to low potential).`) +
st('@@k:25.10@@', R`(b) $A = \pi(1.00\times10^{-4})^2 = 3.14\times10^{-8}$ m², $R = \dfrac{(4.00\times10^{-8})(0.500)}{3.14\times10^{-8}} = 0.637$ Ω.`) +
st('@@k:25.11@@', R`(c) $I = V/R = 4.00/0.637 = 6.28$ A, in the $+x$ direction.`) +
st('@@k:25.3@@', R`(d) $J = I/A = 6.28/(3.14\times10^{-8}) = 2.00\times10^{8}$ A/m².`) +
st('@@k:25.7@@', R`(e) $\rho J = (4.00\times10^{-8})(2.00\times10^{8}) = 8.00$ V/m $= E$ ✓.`) +
ans(R`(a) 8.00 V/m, $+x$ &nbsp; (b) 0.637 Ω &nbsp; (c) 6.28 A, $+x$ &nbsp; (d) $2.00\times10^8$ A/m² &nbsp; (e) ✓`) });

P.push({ n: 71, level: 'Hard', topic: 'Radial resistance of a cylindrical shell', sec: 'Additional Problems', fig: 'S27-71.jpg',
q: R`An oceanographer is studying how the ion concentration in seawater depends on depth. She makes a measurement by lowering into the water a pair of concentric metallic cylinders (Fig. P27.71) at the end of a cable and taking data to determine the resistance between these electrodes as a function of depth. The water between the two cylinders forms a cylindrical shell of inner radius $r_a$, outer radius $r_b$, and length $L$ much larger than $r_b$. The scientist applies a potential difference $\Delta V$ between the inner and outer surfaces, producing an outward radial current $I$. Let $\rho$ represent the resistivity of the water. (a) Find the resistance of the water between the cylinders in terms of $L$, $\rho$, $r_a$, and $r_b$. (b) Express the resistivity of the water in terms of the measured quantities $L$, $r_a$, $r_b$, $\Delta V$, and $I$.`,
sol: meth(R`Method: this is case (b) of the "cylindrical resistor" in the notes: the current is radial, so the cross section changes with $r$. Add thin cylindrical shells in series @@n:52@@.`) +
st('@@n:52@@', R`A thin shell of radius $r$ and thickness $dr$: the current crosses it over a length $dr$ through an area $2\pi rL$, so $dR = \dfrac{\rho\,dr}{2\pi rL}$.`) +
st('@@n:52@@ @@k:25.10@@', R`(a) The shells are in series, so the resistances add: $R = \displaystyle\int_{r_a}^{r_b}\frac{\rho\,dr}{2\pi rL} = \frac{\rho}{2\pi L}\ln\frac{r_b}{r_a}$.`) +
st('@@k:25.9@@', R`(b) $R = \Delta V/I$, so $\dfrac{\Delta V}{I} = \dfrac{\rho}{2\pi L}\ln\dfrac{r_b}{r_a}$, and $\rho = \dfrac{2\pi L\,\Delta V}{I\ln(r_b/r_a)}$.`) +
ans(R`(a) $R = \dfrac{\rho}{2\pi L}\ln\dfrac{r_b}{r_a}$ &nbsp; (b) $\rho = \dfrac{2\pi L\,\Delta V}{I\,\ln(r_b/r_a)}$`) });

/* Problems assigned in class (added). */
P.push({ n: 8, level: 'Example', topic: 'Current density in a conductor of varying width', sec: 'Section 27.1 Electric Current', fig: 'S27-8.jpg',
q: R`Figure P27.8 represents a section of a conductor of nonuniform diameter carrying a current of $I = 5.00$ A. The radius of cross-section $A_1$ is $r_1 = 0.400$ cm. (a) What is the magnitude of the current density across $A_1$? The radius $r_2$ at $A_2$ is larger than the radius $r_1$ at $A_1$. (b) Is the current at $A_2$ larger, smaller, or the same? (c) Is the current density at $A_2$ larger, smaller, or the same? Assume $A_2 = 4A_1$. Specify the (d) radius, (e) current, and (f) current density at $A_2$.`,
sol: meth(R`Method: $J = I/A$; in steady state charge does not pile up, so the same current crosses every section @@n:49@@ @@n:50@@.`) +
st('@@n:50@@ @@k:25.3@@', R`(a) $A_1 = \pi(0.00400)^2 = 5.03\times10^{-5}$ m², $J_1 = \dfrac{5.00}{5.03\times10^{-5}} = 9.95\times10^4$ A/m².`) +
st('@@n:49@@ @@k:25.1@@', R`(b) The same: every charge that crosses $A_1$ must cross $A_2$ (no charge builds up in between).`) +
st('@@k:25.3@@', R`(c) Smaller: the same $I$ is spread over a larger area.`) +
st('', R`(d) $A_2 = 4A_1\Rightarrow\pi r_2^2 = 4\pi r_1^2\Rightarrow r_2 = 2r_1 = 0.800$ cm. (e) $I = 5.00$ A. (f) $J_2 = J_1/4 = 2.49\times10^4$ A/m².`) +
ans(R`(a) $9.95\times10^4$ A/m² &nbsp; (b) same &nbsp; (c) smaller &nbsp; (d) 0.800 cm &nbsp; (e) 5.00 A &nbsp; (f) $2.49\times10^4$ A/m²`) });

P.push({ n: 12, level: 'Example', topic: 'Charge from a time-varying current', sec: 'Section 27.1 Electric Current',
q: R`An electric current in a conductor varies with time according to the expression $I(t) = 100\sin(120\pi t)$, where $I$ is in amperes and $t$ is in seconds. What is the total charge passing a given point in the conductor from $t = 0$ to $t = \tfrac{1}{240}$ s?`,
sol: meth(R`Method: $I = dq/dt$, so $q = \int I\,dt$ @@n:49@@.`) +
st('@@n:49@@ @@k:25.1@@', R`$q = \displaystyle\int_0^{1/240}100\sin(120\pi t)\,dt = \frac{100}{120\pi}\Big[-\cos(120\pi t)\Big]_0^{1/240}$.`) +
st('', R`At $t = 1/240$ s: $120\pi t = \pi/2$, $\cos = 0$. At $t = 0$: $\cos = 1$. So $q = \dfrac{100}{120\pi}(1 - 0) = 0.265$ C.`) +
ans(R`$q = 0.265$ C`) });

P.push({ n: 63, level: 'Medium', topic: 'Energy lost when a capacitor shares its charge', sec: 'Additional Problems', fig: 'S27-63.jpg',
q: R`A charge $Q$ is placed on a capacitor of capacitance $C$. The capacitor is connected into the circuit shown in Figure P27.63, with an open switch, a resistor, and an initially uncharged capacitor of capacitance $3C$. The switch is then closed, and the circuit comes to equilibrium. In terms of $Q$ and $C$, find (a) the final potential difference between the plates of each capacitor, (b) the charge on each capacitor, and (c) the final energy stored in each capacitor. (d) Find the internal energy appearing in the resistor.`,
sol: meth(R`Method: at equilibrium no current flows, so no voltage across $R$: the capacitors have the same $\Delta V$ (parallel), and the total charge $Q$ is conserved. Energy: $U = q^2/2C$ @@n:41@@.`) +
st('@@n:41@@ @@k:24.7@@', R`(a) $\Delta V = \dfrac{Q}{C + 3C} = \dfrac{Q}{4C}$ on both.`) +
st('@@k:24.1@@', R`(b) $q_C = C\dfrac{Q}{4C} = \dfrac Q4$, &nbsp; $q_{3C} = 3C\dfrac{Q}{4C} = \dfrac{3Q}{4}$.`) +
st('@@k:24.9@@', R`(c) $U_C = \dfrac{(Q/4)^2}{2C} = \dfrac{Q^2}{32C}$, &nbsp; $U_{3C} = \dfrac{(3Q/4)^2}{2(3C)} = \dfrac{3Q^2}{32C}$.`) +
st('@@n:55@@', R`(d) Initially $U_0 = \dfrac{Q^2}{2C} = \dfrac{16Q^2}{32C}$; finally $\dfrac{4Q^2}{32C}$. The difference went into the resistor as internal energy: $\dfrac{12Q^2}{32C} = \dfrac{3Q^2}{8C}$ (independent of $R$).`) +
ans(R`(a) $Q/4C$ &nbsp; (b) $Q/4$ and $3Q/4$ &nbsp; (c) $Q^2/32C$ and $3Q^2/32C$ &nbsp; (d) $3Q^2/8C$`) });

P.push({ n: 83, level: 'Hard', topic: 'Resistance of a spherical shell (radial current)', sec: 'Challenge Problems',
q: R`A spherical shell with inner radius $r_a$ and outer radius $r_b$ is formed from a material of resistivity $\rho$. It carries current radially, with uniform density in all directions. Show that its resistance is $$R = \frac{\rho}{4\pi}\left(\frac{1}{r_a} - \frac{1}{r_b}\right)$$`,
sol: meth(R`Method: as for the cylindrical resistor in the notes: split into thin shells the current crosses one after another (in series) and add their resistances @@n:52@@.`) +
st('@@n:52@@ @@k:25.10@@', R`Thin shell of radius $r$, thickness $dr$: length along the current $dr$, area $4\pi r^2$: $dR = \dfrac{\rho\,dr}{4\pi r^2}$.`) +
st('@@n:52@@', R`Series: $R = \displaystyle\int_{r_a}^{r_b}\frac{\rho\,dr}{4\pi r^2} = \frac{\rho}{4\pi}\left[-\frac1r\right]_{r_a}^{r_b} = \frac{\rho}{4\pi}\left(\frac1{r_a} - \frac1{r_b}\right)$. ✓`) +
ans(R`$R = \dfrac{\rho}{4\pi}\left(\dfrac{1}{r_a} - \dfrac{1}{r_b}\right)$`) });

P.push({ n: 84, level: 'Hard', topic: 'Resistance of a wedge', sec: 'Challenge Problems', fig: 'S27-84.jpg',
q: R`Material with uniform resistivity $\rho$ is formed into a wedge as shown in Figure P27.84. Show that the resistance between face A and face B of this wedge is $$R = \rho\frac{L}{w(y_2 - y_1)}\ln\frac{y_2}{y_1}$$`,
sol: meth(R`Method: slice the wedge perpendicular to the current (along $L$); the slices are in series. Each slice is a thin block with $dR = \rho\,dx/A(x)$ @@n:52@@.`) +
st('', R`Measure $x$ from face A. The height grows linearly: $y(x) = y_1 + \dfrac{y_2 - y_1}{L}x$. Cross-section: $A(x) = w\,y(x)$.`) +
st('@@n:52@@ @@k:25.10@@', R`$R = \displaystyle\int_0^L\frac{\rho\,dx}{w\,y(x)}$. Change variable to $y$: $dx = \dfrac{L}{y_2 - y_1}dy$.`) +
st('', R`$R = \dfrac{\rho L}{w(y_2 - y_1)}\displaystyle\int_{y_1}^{y_2}\frac{dy}{y} = \dfrac{\rho L}{w(y_2 - y_1)}\ln\dfrac{y_2}{y_1}$. ✓`) +
st('@@k:25.10@@', R`Check: $y_2\to y_1 = y$: $\ln(y_2/y_1)\approx(y_2 - y_1)/y$, so $R\to\rho L/(wy)$, a uniform block.`) +
ans(R`$R = \dfrac{\rho L}{w(y_2 - y_1)}\ln\dfrac{y_2}{y_1}$`) });

P.push({ n: 85, level: 'Hard', topic: 'Resistance of a truncated cone', sec: 'Challenge Problems', fig: 'S27-85.jpg',
q: R`A material of resistivity $\rho$ is formed into the shape of a truncated cone of height $h$ as shown in Figure P27.85. The bottom end has radius $b$, and the top end has radius $a$. Assume the current is distributed uniformly over any circular cross section of the cone so that the current density does not depend on radial position. (The current density does vary with position along the axis of the cone.) Show that the resistance between the two ends is $$R = \frac{\rho}{\pi}\left(\frac{h}{ab}\right)$$`,
sol: meth(R`Method: thin disks perpendicular to the axis, in series: $dR = \rho\,dz/(\pi r^2)$, with $r$ changing linearly along the axis @@n:52@@.`) +
st('', R`Measure $z$ down from the top: $r(z) = a + \dfrac{b - a}{h}z$, so $dz = \dfrac{h}{b - a}dr$.`) +
st('@@n:52@@ @@k:25.10@@', R`$R = \displaystyle\int_0^h\frac{\rho\,dz}{\pi r^2} = \frac{\rho h}{\pi(b - a)}\int_a^b\frac{dr}{r^2} = \frac{\rho h}{\pi(b - a)}\left(\frac1a - \frac1b\right)$.`) +
st('', R`$\dfrac1a - \dfrac1b = \dfrac{b - a}{ab}$, which cancels: $R = \dfrac{\rho h}{\pi ab}$. ✓ (Check: $a = b$ gives $\rho h/\pi a^2$, a cylinder.)`) +
ans(R`$R = \dfrac{\rho h}{\pi ab}$`) });

P.sort((a, b) => (typeof a.n === 'number' ? 1 : 0) - (typeof b.n === 'number' ? 1 : 0) || (typeof a.n === 'number' ? a.n - b.n : String(a.n).localeCompare(String(b.n))));
window.SITE.add(ch);
})();
