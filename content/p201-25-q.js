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

window.SITE.add(ch);
})();
