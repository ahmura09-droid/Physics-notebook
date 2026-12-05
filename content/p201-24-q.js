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

/* Problems assigned in class (added). */
P.push({ n: 12, level: 'Example', topic: 'Charged object hanging between capacitor plates', sec: 'Section 26.1 Definition of Capacitance',
q: R`<b>Review.</b> A small object of mass $m$ carries a charge $q$ and is suspended by a thread between the vertical plates of a parallel-plate capacitor. The plate separation is $d$. If the thread makes an angle $\theta$ with the vertical, what is the potential difference between the plates?`,
sol: meth(R`Method: equilibrium of the hanging object (as for the hanging charged spheres in the notes), then $\Delta V = Ed$ for the uniform field between the plates @@n:1@@ @@n:38@@.`) +
st('@@n:1@@', R`Forces: weight $mg$ down, tension $T$ along the thread, electric force $qE$ horizontal. $x$: $T\sin\theta = qE$; $y$: $T\cos\theta = mg$. Divide: $qE = mg\tan\theta$, so $E = \dfrac{mg\tan\theta}{q}$.`) +
st('@@n:38@@ @@k:23.17@@', R`Uniform field between the plates: $\Delta V = Ed = \dfrac{mgd\tan\theta}{q}$.`) +
ans(R`$\Delta V = \dfrac{mgd\tan\theta}{q}$`) });

P.push({ n: 24, level: 'Medium', topic: 'Charged capacitor shares its charge', sec: 'Section 26.3 Combinations of Capacitors', fig: 'S26-24.jpg',
q: R`Consider the circuit shown in Figure P26.24, where $C_1 = 6.00\ \mu$F, $C_2 = 3.00\ \mu$F, and $\Delta V = 20.0$ V. Capacitor $C_1$ is first charged by closing switch $S_1$. Switch $S_1$ is then opened, and the charged capacitor is connected to the uncharged capacitor by closing $S_2$. Calculate (a) the initial charge acquired by $C_1$ and (b) the final charge on each capacitor.`,
sol: meth(R`Method: $Q = CV$; after $S_2$ closes the two capacitors are in parallel (same $V$) and the total charge is conserved @@n:41@@.`) +
st('@@k:24.1@@', R`(a) $Q_0 = C_1\Delta V = (6.00\ \mu\text{F})(20.0) = 120\ \mu$C.`) +
st('@@n:41@@ @@k:24.7@@', R`(b) Isolated from the battery, the 120 μC spreads over $C_1$ and $C_2$ in parallel: $V = \dfrac{Q_0}{C_1 + C_2} = \dfrac{120}{9.00} = 13.3$ V.`) +
st('@@k:24.1@@', R`$Q_1 = C_1V = 6.00(13.3) = 80.0\ \mu$C, &nbsp; $Q_2 = C_2V = 3.00(13.3) = 40.0\ \mu$C. Check: $80 + 40 = 120$. ✓`) +
ans(R`(a) 120 μC &nbsp; (b) $Q_1 = 80.0\ \mu$C, $Q_2 = 40.0\ \mu$C`) });

P.push({ n: 36, level: 'Medium', topic: 'Energy change when one plate gap is doubled', sec: 'Section 26.4 Energy Stored in a Charged Capacitor',
q: R`Two identical parallel-plate capacitors, each with capacitance $C$, are charged to potential difference $\Delta V$ and then disconnected from the battery. They are then connected to each other in parallel with plates of like sign connected. Finally, the plate separation in one of the capacitors is doubled. (a) Find the total energy of the system of two capacitors <i>before</i> the plate separation is doubled. (b) Find the potential difference across each capacitor <i>after</i> the plate separation is doubled. (c) Find the total energy of the system <i>after</i> the plate separation is doubled. (d) Reconcile the difference in the answers to parts (a) and (c) with the law of conservation of energy.`,
sol: meth(R`Method: the total charge $2C\Delta V$ stays fixed (isolated); $C\propto1/d$; parallel means same $V$; $U = \tfrac12CV^2$ @@n:41@@ @@n:38@@.`) +
st('@@k:24.9@@', R`(a) $U_i = 2\cdot\tfrac12C(\Delta V)^2 = C(\Delta V)^2$.`) +
st('@@n:38@@ @@k:24.2@@', R`Doubling $d$ halves that capacitor: $C/2$. In parallel: $C_{\text{eq}} = C + C/2 = \tfrac32C$.`) +
st('@@n:41@@', R`(b) Charge conserved: $V = \dfrac{2C\Delta V}{\tfrac32C} = \dfrac43\Delta V$ (on both).`) +
st('@@k:24.9@@', R`(c) $U_f = \tfrac12\left(\tfrac32C\right)\left(\tfrac43\Delta V\right)^2 = \tfrac43C(\Delta V)^2$.`) +
st('@@n:48@@', R`(d) The energy grew by $\tfrac13C(\Delta V)^2$. The plates attract each other, so pulling them apart takes positive work by whoever does it; that work becomes the extra stored energy.`) +
ans(R`(a) $C(\Delta V)^2$ &nbsp; (b) $\tfrac43\Delta V$ &nbsp; (c) $\tfrac43C(\Delta V)^2$ &nbsp; (d) the extra $\tfrac13C(\Delta V)^2$ is the work done to separate the plates`) });

P.push({ n: 38, level: 'Medium', topic: 'Force between capacitor plates', sec: 'Section 26.4 Energy Stored in a Charged Capacitor',
q: R`A parallel-plate capacitor has a charge $Q$ and plates of area $A$. What force acts on one plate to attract it toward the other plate? Because the electric field between the plates is $E = Q/A\epsilon_0$, you might think the force is $F = QE = Q^2/A\epsilon_0$. This conclusion is wrong because the field $E$ includes contributions from both plates, and the field created by the positive plate cannot exert any force on the positive plate. Show that the force exerted on each plate is actually $F = Q^2/2A\epsilon_0$. <i>Suggestion:</i> Let $C = \epsilon_0A/x$ for an arbitrary plate separation $x$ and note that the work done in separating the two charged plates is $W = \int F\,dx$.`,
sol: meth(R`Method: exactly the "force between the plates of a capacitor" page of the notes: at fixed $Q$, $F = dU/dx$ @@n:48@@.`) +
st('@@n:48@@ @@k:24.9@@', R`At separation $x$: $C = \epsilon_0A/x$, so $U(x) = \dfrac{Q^2}{2C} = \dfrac{Q^2x}{2\epsilon_0A}$.`) +
st('@@n:48@@', R`Pulling the plates apart by $dx$ slowly takes work $F\,dx$, which is stored: $F\,dx = dU$, so $F = \dfrac{dU}{dx} = \dfrac{Q^2}{2\epsilon_0A}$ (constant, attractive).`) +
st('@@k:22.10@@', R`Check with fields: the other plate alone makes $E' = \sigma/2\epsilon_0 = Q/2A\epsilon_0$, and $F = QE' = Q^2/2A\epsilon_0$. ✓`) +
ans(R`$F = \dfrac{Q^2}{2A\epsilon_0}$`) });

P.push({ n: 40, level: 'Hard', topic: 'Charge sharing between two far-apart spheres', sec: 'Section 26.4 Energy Stored in a Charged Capacitor',
q: R`Consider two conducting spheres with radii $R_1$ and $R_2$ separated by a distance much greater than either radius. A total charge $Q$ is shared between the spheres. We wish to show that when the electric potential energy of the system has a minimum value, the potential difference between the spheres is zero. The total charge $Q$ is equal to $q_1 + q_2$, where $q_1$ represents the charge on the first sphere and $q_2$ the charge on the second. Because the spheres are very far apart, you can assume the charge of each is uniformly distributed over its surface. (a) Show that the energy associated with a single conducting sphere of radius $R$ and charge $q$ surrounded by a vacuum is $U = k_eq^2/2R$. (b) Find the total energy of the system of two spheres in terms of $q_1$, the total charge $Q$, and the radii $R_1$ and $R_2$. (c) To minimize the energy, differentiate the result to part (b) with respect to $q_1$ and set the derivative equal to zero. Solve for $q_1$ in terms of $Q$ and the radii. (d) From the result to part (c), find the charge $q_2$. (e) Find the potential of each sphere. (f) What is the potential difference between the spheres?`,
sol: meth(R`Method: build up the charge as in the notes ($dU = V\,dq$), or use $U = q^2/2C$ with $C = 4\pi\epsilon_0R$; then minimize @@n:41@@ @@n:32@@.`) +
st('@@n:32@@ @@n:41@@', R`(a) With charge $q'$ the sphere is at $V = k_eq'/R$. Adding $dq'$ costs $V\,dq'$: $U = \displaystyle\int_0^q\frac{k_eq'}{R}dq' = \frac{k_eq^2}{2R}$.`) +
st('', R`(b) Far apart, so no interaction term: $U = \dfrac{k_eq_1^2}{2R_1} + \dfrac{k_e(Q - q_1)^2}{2R_2}$.`) +
st('', R`(c) $\dfrac{dU}{dq_1} = \dfrac{k_eq_1}{R_1} - \dfrac{k_e(Q - q_1)}{R_2} = 0\Rightarrow q_1R_2 = (Q - q_1)R_1\Rightarrow q_1 = \dfrac{R_1Q}{R_1 + R_2}$.`) +
st('', R`(d) $q_2 = Q - q_1 = \dfrac{R_2Q}{R_1 + R_2}$.`) +
st('@@n:32@@ @@k:23.14@@', R`(e) $V_1 = \dfrac{k_eq_1}{R_1} = \dfrac{k_eQ}{R_1 + R_2}$, &nbsp; $V_2 = \dfrac{k_eq_2}{R_2} = \dfrac{k_eQ}{R_1 + R_2}$.`) +
st('@@n:35@@', R`(f) $V_1 - V_2 = 0$: the minimum-energy sharing is the one where the spheres are at the same potential, which is what happens if they are joined by a wire.`) +
ans(R`(a) $k_eq^2/2R$ &nbsp; (b) $\dfrac{k_eq_1^2}{2R_1} + \dfrac{k_e(Q - q_1)^2}{2R_2}$ &nbsp; (c) $q_1 = \dfrac{R_1Q}{R_1 + R_2}$ &nbsp; (d) $q_2 = \dfrac{R_2Q}{R_1 + R_2}$ &nbsp; (e) both $\dfrac{k_eQ}{R_1 + R_2}$ &nbsp; (f) 0`) });

P.push({ n: 52, level: 'Medium', topic: 'Dipole in a nonuniform field', sec: 'Section 26.6 Electric Dipole in an Electric Field',
q: R`A small object with electric dipole moment $\vec p$ is placed in a nonuniform electric field $\vec E = E(x)\,\hat\imath$. That is, the field is in the $x$ direction, and its magnitude depends only on the coordinate $x$. Let $\theta$ represent the angle between the dipole moment and the $x$ direction. Prove that the net force on the dipole is $$F = p\left(\frac{dE}{dx}\right)\cos\theta$$ acting in the direction of increasing field.`,
sol: meth(R`Method: the dipole is $+q$ and $-q$ a distance $d$ apart (notes, dipole page); add the forces on the two charges @@n:7@@.`) +
st('@@n:7@@ @@k:21.14@@', R`Place $-q$ at $x$. $\vec p$ points from $-q$ to $+q$ at angle $\theta$ to the $x$ axis, so $+q$ is at $x + d\cos\theta$ (and $p = qd$).`) +
st('@@k:21.4@@', R`Net force (along $x$): $F = qE(x + d\cos\theta) - qE(x)$.`) +
st('', R`The object is small, so $E(x + d\cos\theta)\approx E(x) + \dfrac{dE}{dx}d\cos\theta$. Then $F = q\,d\cos\theta\,\dfrac{dE}{dx} = p\dfrac{dE}{dx}\cos\theta$.`) +
st('', R`For $\cos\theta > 0$, $F$ has the sign of $dE/dx$: it points toward where the field is larger. (In a uniform field $dE/dx = 0$: only a torque, no net force.)`) +
ans(R`$F = p\,\dfrac{dE}{dx}\cos\theta$, toward increasing field`) });

P.push({ n: 54, level: 'Example', topic: 'Equivalent capacitance of a network', sec: 'Additional Problems', fig: 'S26-54.jpg',
q: R`Find the equivalent capacitance of the group of capacitors shown in Figure P26.54.`,
sol: meth(R`Method: reduce step by step: parallel capacitors add, series capacitors add as reciprocals @@n:41@@.`) +
st('@@k:24.7@@', R`Top: 5.00 and 4.00 μF in parallel: 9.00 μF. Middle right: 2.00, 3.00, 7.00 μF in parallel: 12.0 μF.`) +
st('@@k:24.5@@', R`Top branch: 9.00 in series with 3.00: $\left(\tfrac19 + \tfrac13\right)^{-1} = 2.25\ \mu$F. Middle branch: 6.00 in series with 12.0: $\left(\tfrac16 + \tfrac1{12}\right)^{-1} = 4.00\ \mu$F.`) +
st('@@k:24.7@@', R`The two branches connect the same two wires, so they are in parallel: $C_{\text{eq}} = 2.25 + 4.00 = 6.25\ \mu$F.`) +
ans(R`$C_{\text{eq}} = 6.25\ \mu$F`) });

P.push({ n: 58, level: 'Hard', topic: 'Charged plate between two grounded plates', sec: 'Additional Problems', fig: 'S26-58.jpg',
q: R`Two large, parallel metal plates, each of area $A$, are oriented horizontally and separated by a distance $3d$. A grounded conducting wire joins them, and initially each plate carries no charge. Now a third identical plate carrying charge $Q$ is inserted between the two plates, parallel to them and located a distance $d$ from the upper plate as shown in Figure P26.58. (a) What induced charge appears on each of the two original plates? (b) What potential difference appears between the middle plate and each of the other plates?`,
sol: meth(R`Method: the outer plates are joined, so they are at the same potential. The middle plate forms two capacitors with them that have the same $\Delta V$: a parallel combination @@n:38@@ @@n:41@@.`) +
st('@@n:38@@ @@k:24.2@@', R`Upper gap: $C_u = \dfrac{\epsilon_0A}{d}$. Lower gap: $C_l = \dfrac{\epsilon_0A}{2d} = \tfrac12C_u$.`) +
st('@@n:41@@ @@k:24.6@@', R`Same $\Delta V$, so the charge $Q$ divides in proportion to $C$: $Q_u = \tfrac23Q$ (upper face of the middle plate), $Q_l = \tfrac13Q$ (lower face).`) +
st('@@n:21@@', R`(a) Each face's charge induces the opposite charge on the facing plate: upper plate $-\tfrac23Q$, lower plate $-\tfrac13Q$.`) +
st('@@k:24.1@@', R`(b) $\Delta V = \dfrac{Q_u}{C_u} = \dfrac{(2Q/3)\,d}{\epsilon_0A} = \dfrac{2Qd}{3\epsilon_0A}$, the same for both gaps (check: $\dfrac{(Q/3)(2d)}{\epsilon_0A}$ ✓).`) +
ans(R`(a) upper plate $-2Q/3$, lower plate $-Q/3$ &nbsp; (b) $\dfrac{2Qd}{3\epsilon_0A}$ for both`) });

P.push({ n: 66, level: 'Hard', topic: 'Capacitance of two distant spheres', sec: 'Additional Problems',
q: R`(a) Two spheres have radii $a$ and $b$, and their centers are a distance $d$ apart. Show that the capacitance of this system is $$C = \frac{4\pi\epsilon_0}{\dfrac1a + \dfrac1b - \dfrac2d}$$ provided $d$ is large compared with $a$ and $b$. <i>Suggestion:</i> Because the spheres are far apart, assume the potential of each equals the sum of the potentials due to each sphere. (b) Show that as $d$ approaches infinity, the above result reduces to that of two spherical capacitors in series.`,
sol: meth(R`Method: put $+Q$ on sphere $a$ and $-Q$ on sphere $b$; each sphere acts like a point charge for the other; $C = Q/\Delta V$ @@n:32@@ @@k:24.1@@.`) +
st('@@n:32@@ @@k:23.15@@', R`$V_a = \dfrac{k_eQ}{a} - \dfrac{k_eQ}{d}$ (own surface + other sphere), &nbsp; $V_b = -\dfrac{k_eQ}{b} + \dfrac{k_eQ}{d}$.`) +
st('', R`$\Delta V = V_a - V_b = k_eQ\left(\dfrac1a + \dfrac1b - \dfrac2d\right)$.`) +
st('@@k:24.1@@', R`(a) $C = \dfrac{Q}{\Delta V} = \dfrac{1}{k_e(1/a + 1/b - 2/d)} = \dfrac{4\pi\epsilon_0}{1/a + 1/b - 2/d}$. ✓`) +
st('@@k:24.5@@', R`(b) $d\to\infty$: $\dfrac1C = \dfrac{1}{4\pi\epsilon_0a} + \dfrac{1}{4\pi\epsilon_0b}$: two isolated spheres ($C = 4\pi\epsilon_0R$ each, from the spherical capacitor with outer radius $\to\infty$ @@n:40@@) in series.`) +
ans(R`(a) $C = \dfrac{4\pi\epsilon_0}{1/a + 1/b - 2/d}$ &nbsp; (b) $1/C = 1/(4\pi\epsilon_0a) + 1/(4\pi\epsilon_0b)$, series`) });

P.push({ n: 68, level: 'Medium', topic: 'Inserting a dielectric with the battery connected', sec: 'Additional Problems',
q: R`A parallel-plate capacitor of plate separation $d$ is charged to a potential difference $\Delta V_0$. A dielectric slab of thickness $d$ and dielectric constant $\kappa$ is introduced between the plates while the battery remains connected to the plates. (a) Show that the ratio of energy stored after the dielectric is introduced to the energy stored in the empty capacitor is $U/U_0 = \kappa$. (b) Give a physical explanation for this increase in stored energy. (c) What happens to the charge on the capacitor? <i>Note:</i> This situation is not the same as in Example 26.5, in which the battery was removed from the circuit before the dielectric was introduced.`,
sol: meth(R`Method: battery connected means $\Delta V$ stays $\Delta V_0$; the dielectric multiplies $C$ by $\kappa$ @@n:45@@.`) +
st('@@n:45@@ @@k:24.12@@', R`$C = \kappa C_0$, voltage unchanged.`) +
st('@@k:24.9@@', R`(a) $\dfrac{U}{U_0} = \dfrac{\tfrac12\kappa C_0\Delta V_0^2}{\tfrac12C_0\Delta V_0^2} = \kappa$. ✓`) +
st('@@k:24.1@@', R`(c) $Q = C\Delta V_0 = \kappa Q_0$: the charge increases by the factor $\kappa$; the battery pushes the extra $(\kappa - 1)Q_0$ onto the plates.`) +
st('', R`(b) Moving that extra charge, the battery does work $(\kappa - 1)Q_0\Delta V_0$. Half of it is the extra stored energy $\tfrac12(\kappa - 1)Q_0\Delta V_0$; the other half is the work done pulling the slab in (the slab is attracted into the capacitor).`) +
ans(R`(a) $U/U_0 = \kappa$ &nbsp; (b) the battery supplies extra energy as it adds charge &nbsp; (c) $Q = \kappa Q_0$ (increases)`) });

P.push({ n: 74, level: 'Hard', topic: 'Capacitance of two parallel wires', sec: 'Challenge Problems',
q: R`Consider two long, parallel, and oppositely charged wires of radius $r$ with their centers separated by a distance $D$ that is much larger than $r$. Assuming the charge is distributed uniformly on the surface of each wire, show that the capacitance per unit length of this pair of wires is $$\frac{C}{\ell} = \frac{\pi\epsilon_0}{\ln(D/r)}$$`,
sol: meth(R`Method: field of each wire from Gauss's law (line charge, notes), add the two fields on the line between the wires, then $\Delta V = \int E\,dx$ and $C = Q/\Delta V$ @@n:17@@ @@n:39@@.`) +
st('@@n:17@@', R`Charges $+\lambda$ and $-\lambda$ per length. At distance $x$ from the center of the $+$ wire (between the wires) both fields point toward the $-$ wire: $E = \dfrac{\lambda}{2\pi\epsilon_0x} + \dfrac{\lambda}{2\pi\epsilon_0(D - x)}$.`) +
st('@@n:39@@ @@k:23.17@@', R`$\Delta V = \displaystyle\int_r^{D - r}E\,dx = \frac{\lambda}{2\pi\epsilon_0}\Big[\ln x - \ln(D - x)\Big]_r^{D - r} = \frac{\lambda}{2\pi\epsilon_0}\cdot2\ln\frac{D - r}{r} = \frac{\lambda}{\pi\epsilon_0}\ln\frac{D - r}{r}$.`) +
st('', R`$D\gg r$: $\dfrac{D - r}{r}\approx\dfrac Dr$, so $\Delta V\approx\dfrac{\lambda}{\pi\epsilon_0}\ln\dfrac Dr$.`) +
st('@@k:24.1@@', R`$\dfrac{C}{\ell} = \dfrac{\lambda}{\Delta V} = \dfrac{\pi\epsilon_0}{\ln(D/r)}$. ✓`) +
ans(R`$C/\ell = \pi\epsilon_0/\ln(D/r)$`) });

P.push({ n: 78, level: 'Hard', topic: 'Force pulling a dielectric into a capacitor', sec: 'Challenge Problems', fig: 'S26-78.jpg',
q: R`A capacitor is constructed from two square, metallic plates of sides $\ell$ and separation $d$. Charges $+Q$ and $-Q$ are placed on the plates, and the power supply is then removed. A material of dielectric constant $\kappa$ is inserted a distance $x$ into the capacitor as shown in Figure P26.78. Assume $d$ is much smaller than $x$. (a) Find the equivalent capacitance of the device. (b) Calculate the energy stored in the capacitor. (c) Find the direction and magnitude of the force exerted by the plates on the dielectric. (d) Obtain a numerical value for the force when $x = \ell/2$, assuming $\ell = 5.00$ cm, $d = 2.00$ mm, the dielectric is glass ($\kappa = 4.50$), and the capacitor was charged to $2.00\times10^3$ V before the dielectric was inserted. <i>Suggestion:</i> The system can be considered as two capacitors connected in parallel.`,
sol: meth(R`Method: two parallel capacitors (filled part and empty part); $Q$ fixed so $U = Q^2/2C$; the force from $F = -dU/dx$, as in the plate-force page of the notes @@n:41@@ @@n:48@@.`) +
st('@@k:24.19@@ @@k:24.7@@', R`(a) Filled part: width $x$, $C_1 = \dfrac{\kappa\epsilon_0\ell x}{d}$; empty part: $C_2 = \dfrac{\epsilon_0\ell(\ell - x)}{d}$. Parallel: $C = \dfrac{\epsilon_0\ell}{d}\left[\ell + (\kappa - 1)x\right]$.`) +
st('@@k:24.9@@', R`(b) $U = \dfrac{Q^2}{2C} = \dfrac{Q^2d}{2\epsilon_0\ell\left[\ell + (\kappa - 1)x\right]}$.`) +
st('@@n:48@@', R`(c) $F = -\dfrac{dU}{dx} = \dfrac{Q^2d(\kappa - 1)}{2\epsilon_0\ell\left[\ell + (\kappa - 1)x\right]^2}$, positive: it points in the direction of increasing $x$, i.e. the dielectric is pulled into the capacitor.`) +
st('@@k:24.2@@', R`(d) Before insertion: $C_0 = \dfrac{\epsilon_0\ell^2}{d} = \dfrac{(8.854\times10^{-12})(0.0500)^2}{0.00200} = 1.107\times10^{-11}$ F, $Q = C_0V_0 = 2.21\times10^{-8}$ C.`) +
st('', R`At $x = \ell/2$: $\ell + (\kappa - 1)x = 0.0500 + 3.50(0.0250) = 0.1375$ m. $F = \dfrac{(2.21\times10^{-8})^2(0.00200)(3.50)}{2(8.854\times10^{-12})(0.0500)(0.1375)^2} = 2.05\times10^{-4}$ N.`) +
ans(R`(a) $C = \dfrac{\epsilon_0\ell}{d}[\ell + (\kappa - 1)x]$ &nbsp; (b) $U = \dfrac{Q^2d}{2\epsilon_0\ell[\ell + (\kappa - 1)x]}$ &nbsp; (c) $F = \dfrac{Q^2d(\kappa - 1)}{2\epsilon_0\ell[\ell + (\kappa - 1)x]^2}$, into the capacitor &nbsp; (d) $205\ \mu$N`) });

P.sort((a, b) => (typeof a.n === 'number' ? 1 : 0) - (typeof b.n === 'number' ? 1 : 0) || (typeof a.n === 'number' ? a.n - b.n : String(a.n).localeCompare(String(b.n))));
window.SITE.add(ch);
})();
