/* PHYS 201 · Chapter 24 problems: 6 selected from Serway 9e Chapter 26, warm-up → hard, one per type. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_24;
const P = ch.problems;

P.push({ n: 4, level: 'Example', topic: 'Spherical capacitor', sec: 'Section 26.2 Calculating Capacitance',
q: R`An air-filled spherical capacitor is constructed with inner- and outer-shell radii of 7.00 cm and 14.0 cm, respectively. (a) Calculate the capacitance of the device. (b) What potential difference between the spheres results in a 4.00-$\mu$C charge on the capacitor?`,
sol: meth(R`Method: the spherical capacitor in the notes: E from Gauss, then $\Delta V$, then $C = Q/\Delta V$ @@n:40@@.`) +
st('@@n:40@@', R`Between the shells $E = kQ/r^2$, so $|\Delta V| = kQ\left(\dfrac1a - \dfrac1b\right) = \dfrac{kQ(b-a)}{ab}$ and $C = \dfrac{ab}{k(b-a)} = 4\pi\epsilon_0\dfrac{ab}{b-a}$.`) +
st('', R`(a) $C = \dfrac{(0.0700)(0.140)}{(8.99\times10^9)(0.0700)} = 1.56\times10^{-11}$ F = 15.6 pF.`) +
st('@@n:37@@ @@k:24.1@@', R`(b) $\Delta V = \dfrac{Q}{C} = \dfrac{4.00\times10^{-6}}{1.56\times10^{-11}} = 2.57\times10^{5}$ V.`) +
ans(R`(a) 15.6 pF &nbsp; (b) 257 kV`) });

P.push({ n: 5, level: 'Example', topic: 'Cylindrical (coaxial) capacitor', sec: 'Section 26.2 Calculating Capacitance',
q: R`A 50.0-m length of coaxial cable has an inner conductor that has a diameter of 2.58 mm and carries a charge of 8.10 $\mu$C. The surrounding conductor has an inner diameter of 7.27 mm and a charge of $-8.10\ \mu$C. Assume the region between the conductors is air. (a) What is the capacitance of this cable? (b) What is the potential difference between the two conductors?`,
sol: meth(R`Method: the cylindrical capacitor in the notes: $E = \lambda/2\pi\epsilon_0 r$ between the conductors, integrate to get $\Delta V$ @@n:39@@.`) +
st('@@n:39@@', R`$\Delta V = \dfrac{\lambda}{2\pi\epsilon_0}\ln\dfrac ba$ with $\lambda = Q/L$, so $C = \dfrac{2\pi\epsilon_0L}{\ln(b/a)}$. Only the ratio of the diameters matters: $b/a = 7.27/2.58 = 2.818$.`) +
st('', R`(a) $C = \dfrac{2\pi(8.85\times10^{-12})(50.0)}{\ln2.818} = 2.68\times10^{-9}$ F = 2.68 nF.`) +
st('@@k:24.1@@', R`(b) $\Delta V = \dfrac QC = \dfrac{8.10\times10^{-6}}{2.68\times10^{-9}} = 3.02\times10^{3}$ V.`) +
ans(R`(a) 2.68 nF &nbsp; (b) 3.02 kV`) });

P.push({ n: 19, level: 'Medium', topic: 'Capacitor network: series and parallel', sec: 'Section 26.3 Combinations of Capacitors', fig: 'S26-19.jpg',
q: R`For the system of four capacitors shown in Figure P26.19, find (a) the equivalent capacitance of the system, (b) the charge on each capacitor, and (c) the potential difference across each capacitor.`,
sol: meth(R`Method: series: same Q, the 1/C add; parallel: same V, the C add @@n:41@@.`) +
st('@@n:41@@ @@k:24.5@@', R`Top branch, 3.00 and 6.00 μF in series: $\left(\tfrac13+\tfrac16\right)^{-1} = 2.00\ \mu$F. Bottom branch, 2.00 and 4.00 μF in series: $\left(\tfrac12+\tfrac14\right)^{-1} = 1.33\ \mu$F.`) +
st('@@n:41@@ @@k:24.7@@', R`(a) The two branches are in parallel: $C_{\text{eq}} = 2.00 + 1.33 = 3.33\ \mu$F.`) +
st('', R`(b) Each branch has the full 90.0 V. Top: $Q = (2.00\ \mu\text{F})(90.0) = 180\ \mu$C on both the 3 μF and the 6 μF. Bottom: $Q = (1.33\ \mu\text{F})(90.0) = 120\ \mu$C on both the 2 μF and the 4 μF.`) +
st('@@k:24.1@@', R`(c) $V = Q/C$: 3 μF: 60.0 V, 6 μF: 30.0 V (sum 90 ✓); 2 μF: 60.0 V, 4 μF: 30.0 V (sum 90 ✓).`) +
ans(R`(a) 3.33 μF &nbsp; (b) 180 μC on 3.00 and 6.00 μF; 120 μC on 2.00 and 4.00 μF &nbsp; (c) 60.0 V, 30.0 V, 60.0 V, 30.0 V`) });

P.push({ n: 34, level: 'Medium', topic: 'Energy stored: series vs parallel', sec: 'Section 26.4 Energy Stored in a Charged Capacitor',
q: R`Two capacitors, $C_1 = 18.0\ \mu$F and $C_2 = 36.0\ \mu$F, are connected in series, and a 12.0-V battery is connected across the two capacitors. Find (a) the equivalent capacitance and (b) the energy stored in this equivalent capacitance. (c) Find the energy stored in each individual capacitor. (d) Show that the sum of these two energies is the same as the energy found in part (b). (e) Will this equality always be true, or does it depend on the number of capacitors and their capacitances? (f) If the same capacitors were connected in parallel, what potential difference would be required across them so that the combination stores the same energy as in part (a)? (g) Which capacitor stores more energy in this situation, $C_1$ or $C_2$?`,
sol: meth(R`Method: series combination, then $U = Q^2/2C = \tfrac12CV^2$ @@n:41@@.`) +
st('@@n:41@@ @@k:24.5@@', R`(a) $C_{\text{eq}} = \left(\tfrac1{18}+\tfrac1{36}\right)^{-1} = 12.0\ \mu$F.`) +
st('@@n:41@@ @@k:24.9@@', R`(b) $U = \tfrac12C_{\text{eq}}V^2 = \tfrac12(12.0\times10^{-6})(12.0)^2 = 864\ \mu$J.`) +
st('', R`(c) Series: the same charge $Q = C_{\text{eq}}V = 144\ \mu$C on each. $U_1 = \dfrac{Q^2}{2C_1} = \dfrac{(144\times10^{-6})^2}{2(18.0\times10^{-6})} = 576\ \mu$J, $U_2 = \dfrac{Q^2}{2C_2} = 288\ \mu$J.`) +
st('', R`(d) $576 + 288 = 864\ \mu$J ✓. (e) Always true: energy is stored in each capacitor's field, and the equivalent capacitor is defined to have the same $Q$ and $V$, so the energies must add, for any number of capacitors.`) +
st('@@k:24.7@@', R`(f) Parallel: $C_p = 54.0\ \mu$F. $\tfrac12C_pV^2 = 864\ \mu$J $\Rightarrow V = \sqrt{\dfrac{2(864\times10^{-6})}{54.0\times10^{-6}}} = 5.66$ V.`) +
st('', R`(g) In parallel both have the same $V$, so $U = \tfrac12CV^2$ is larger for the larger capacitor: $C_2$. (In series it was the opposite: $C_1$.)`) +
ans(R`(a) 12.0 μF &nbsp; (b) 864 μJ &nbsp; (c) 576 μJ, 288 μJ &nbsp; (d) ✓ &nbsp; (e) always &nbsp; (f) 5.66 V &nbsp; (g) $C_2$`) });

P.push({ n: 47, level: 'Medium', topic: 'Dielectric inserted with the battery removed', sec: 'Section 26.5 Capacitors with Dielectrics',
q: R`A parallel-plate capacitor in air has a plate separation of 1.50 cm and a plate area of 25.0 cm². The plates are charged to a potential difference of 250 V and disconnected from the source. The capacitor is then immersed in distilled water. Assume the liquid is an insulator. Determine (a) the charge on the plates before and after immersion, (b) the capacitance and potential difference after immersion, and (c) the change in energy of the capacitor.`,
sol: meth(R`Method: dielectric with an isolated capacitor (Q constant): $C = KC_0$, $V = V_0/K$ @@n:45@@ @@n:44@@. Water: $K = 80$ (Notes p.45, also Serway Table 26.1).`) +
st('@@n:38@@ @@k:24.2@@', R`$C_0 = \dfrac{\epsilon_0A}{d} = \dfrac{(8.85\times10^{-12})(25.0\times10^{-4})}{0.0150} = 1.48$ pF.`) +
st('@@n:37@@', R`(a) $Q = C_0V_0 = (1.48\times10^{-12})(250) = 369$ pC. Disconnected, so the charge has nowhere to go: still 369 pC after immersion.`) +
st('@@n:45@@ @@k:24.19@@ @@k:24.13@@', R`(b) $C = KC_0 = 80(1.48) = 118$ pF; $V = V_0/K = 250/80 = 3.13$ V.`) +
st('@@k:24.9@@', R`(c) $\Delta U = \tfrac12Q(V - V_0) = \tfrac12(369\times10^{-12})(3.13 - 250) = -4.55\times10^{-8}$ J. The energy decreases: the field does work pulling the dielectric in.`) +
ans(R`(a) 369 pC before and after &nbsp; (b) 118 pF, 3.13 V &nbsp; (c) $\Delta U = -45.5$ nJ`) });

P.push({ n: 76, level: 'Hard', topic: 'Wedge-shaped dielectrics (integration)', sec: 'Additional Problems', fig: 'S26-76.jpg',
q: R`A parallel-plate capacitor with plates of area $LW$ and plate separation $t$ has the region between its plates filled with wedges of two dielectric materials as shown in Figure P26.76. Assume $t$ is much less than both $L$ and $W$. (a) Determine its capacitance. (b) Should the capacitance be the same if the labels $\kappa_1$ and $\kappa_2$ are interchanged? Demonstrate that your expression does or does not have this property. (c) Show that if $\kappa_1$ and $\kappa_2$ approach equality to a common value $\kappa$, your result becomes the same as the capacitance of a capacitor containing a single dielectric: $C = \kappa\epsilon_0LW/t$.`,
sol: meth(R`Method: split the capacitor into thin strips side by side (in parallel). Each strip is two dielectric layers stacked on top of each other, which the notes treat as two capacitors in <b>series</b> @@n:47@@ @@n:41@@.`) +
st('@@n:47@@', R`Two stacked layers of thickness $d_1, d_2$ over an area $A$: $C = \dfrac{\epsilon_0A}{d_1/\kappa_1 + d_2/\kappa_2}$.`) +
st('', R`Strip at position $x$ (width $dx$, area $W\,dx$): the boundary is a straight diagonal, so the $\kappa_1$ layer is $t\left(1-\tfrac xL\right)$ thick and the $\kappa_2$ layer is $t\,\tfrac xL$ thick. $dC = \dfrac{\epsilon_0W\,dx}{t\left[\frac{1-x/L}{\kappa_1}+\frac{x/L}{\kappa_2}\right]}$.`) +
st('@@n:41@@ @@k:24.7@@', R`Strips side by side are in parallel, so add them: with $u = x/L$, $C = \dfrac{\epsilon_0WL}{t}\displaystyle\int_0^1\frac{du}{\frac1{\kappa_1} + u\left(\frac1{\kappa_2}-\frac1{\kappa_1}\right)} = \frac{\epsilon_0WL}{t}\cdot\frac{\kappa_1\kappa_2}{\kappa_1-\kappa_2}\ln\frac{\kappa_1}{\kappa_2}$.`) +
st('', R`(b) Swap $\kappa_1\leftrightarrow\kappa_2$: both $\kappa_1-\kappa_2$ and $\ln(\kappa_1/\kappa_2)$ change sign, so $C$ is unchanged. It must be, since swapping only flips the capacitor over.`) +
st('', R`(c) Let $\kappa_1 = \kappa_2(1+\delta)$ with $\delta\to0$: $\ln(1+\delta)\approx\delta$, so $\dfrac{\kappa_1\kappa_2}{\kappa_2\delta}\cdot\delta = \kappa_1\to\kappa$, and $C\to\dfrac{\kappa\epsilon_0LW}{t}$ ✓.`) +
ans(R`(a) $C = \dfrac{\epsilon_0LW}{t}\,\dfrac{\kappa_1\kappa_2}{\kappa_1-\kappa_2}\ln\dfrac{\kappa_1}{\kappa_2}$ &nbsp; (b) yes, symmetric &nbsp; (c) $\to\kappa\epsilon_0LW/t$ ✓`) });

window.SITE.add(ch);
})();
