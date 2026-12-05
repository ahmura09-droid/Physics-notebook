/* PHYS 201 · Chapter 26 problems: 6 selected from Serway 9e Chapter 28, warm-up → hard, one per type. */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p201_26;
const P = ch.problems;

P.push({ n: 1, level: 'Example', topic: 'Emf and internal resistance', sec: 'Section 28.1 Electromotive Force',
q: R`A battery has an emf of 15.0 V. The terminal voltage of the battery is 11.6 V when it is delivering 20.0 W of power to an external load resistor $R$. (a) What is the value of $R$? (b) What is the internal resistance of the battery?`,
sol: meth(R`Method: power in the load $P = V_{ab}I$, and the terminal voltage $V_{ab} = \mathcal{E} - Ir$ @@n:53@@ @@n:55@@.`) +
st('@@n:55@@ @@k:25.17@@', R`Current: $I = \dfrac{P}{V_{ab}} = \dfrac{20.0}{11.6} = 1.72$ A.`) +
st('@@k:25.11@@', R`(a) $R = \dfrac{V_{ab}}{I} = \dfrac{11.6}{1.72} = 6.73$ Ω. (Or $R = V^2/P = 11.6^2/20.0$.)`) +
st('@@k:25.15@@', R`(b) $\mathcal{E} - V_{ab} = Ir$: $r = \dfrac{15.0 - 11.6}{1.72} = 1.97$ Ω.`) +
ans(R`(a) 6.73 Ω &nbsp; (b) 1.97 Ω`) });

P.push({ n: 31, level: 'Medium', topic: "Kirchhoff's rules: three batteries", sec: "Section 28.3 Kirchhoff's Rules", fig: 'S28-31.jpg',
q: R`Using Kirchhoff's rules, (a) find the current in each resistor shown in Figure P28.31 and (b) find the potential difference between points $c$ and $f$.`,
sol: meth(R`Method: junction rule plus loop rules, as in the multiloop example in the notes @@n:56@@ @@n:54@@. Here it is fastest to use the node potential of $c$ (take $f$ as 0 V).`) +
st('', R`Points $a$, $f$, $e$ are joined by the bottom wire through $R_1$; $b$ and $c$ are joined by a wire. Take $V_f = V_e = 0$. With the positive terminals up: $V_d = 80.0$ V, and $V_c = V_b = V_a + 70.0$.`) +
st('@@n:54@@', R`Currents flowing <b>into</b> node $c$: from the left branch $\dfrac{70.0 - V_c}{2.00\ \text{k}\Omega}$ (through $R_1$ and $\mathcal E_1$), from the middle branch $\dfrac{60.0 - V_c}{3.00\ \text{k}\Omega}$, from $d$ through $R_3$: $\dfrac{80.0 - V_c}{4.00\ \text{k}\Omega}$.`) +
st('@@n:53@@ @@k:26.5@@', R`Junction rule: $\dfrac{70-V_c}{2} + \dfrac{60-V_c}{3} + \dfrac{80-V_c}{4} = 0$. Multiply by 12: $900 = 13V_c$, so $V_c = 69.2$ V.`) +
st('', R`(a) $R_1$: $(70.0-69.2)/2.00 = 0.385$ mA. $R_2$: $(60.0-69.2)/3.00 = -3.08$ mA, i.e. 3.08 mA flowing <b>down</b> from $c$ toward $f$. $R_3$: $(80.0-69.2)/4.00 = 2.69$ mA from $d$ to $c$. Check: $0.385 + 2.69 = 3.08$ ✓.`) +
st('@@k:26.6@@', R`(b) $V_c - V_f = 69.2$ V, with $c$ at the higher potential. (Check along the middle branch: $60.0 + (3.08\ \text{mA})(3.00\ \text{k}\Omega) = 69.2$ V ✓.)`) +
ans(R`(a) $I_{R_1} = 0.385$ mA, $I_{R_2} = 3.08$ mA, $I_{R_3} = 2.69$ mA &nbsp; (b) $\Delta V_{cf} = 69.2$ V, $c$ higher`) });

P.push({ n: 37, level: 'Example', topic: 'Charging an RC circuit', sec: 'Section 28.4 RC Circuits',
q: R`An uncharged capacitor and a resistor are connected in series to a source of emf. If $\mathcal{E} = 9.00$ V, $C = 20.0\ \mu$F, and $R = 100$ Ω, find (a) the time constant of the circuit, (b) the maximum charge on the capacitor, and (c) the charge on the capacitor at a time equal to one time constant after the battery is connected.`,
sol: meth(R`Method: charging solution $q(t) = C\mathcal{E}(1 - e^{-t/RC})$ from the notes @@n:57@@ @@n:58@@.`) +
st('@@n:58@@ @@k:26.14@@', R`(a) $\tau = RC = (100)(20.0\times10^{-6}) = 2.00\times10^{-3}$ s.`) +
st('@@n:57@@ @@k:26.11@@', R`(b) $Q_{\max} = C\mathcal{E} = (20.0\ \mu\text{F})(9.00) = 180\ \mu$C.`) +
st('@@k:26.12@@', R`(c) $q(\tau) = Q_{\max}(1 - e^{-1}) = 180(0.632) = 114\ \mu$C.`) +
ans(R`(a) 2.00 ms &nbsp; (b) 180 μC &nbsp; (c) 114 μC`) });

P.push({ n: 41, level: 'Hard', topic: 'RC circuit with a switch', sec: 'Section 28.4 RC Circuits', fig: 'S28-41.jpg',
q: R`In the circuit of Figure P28.41, the switch S has been open for a long time. It is then suddenly closed. Take $\mathcal{E} = 10.0$ V, $R_1 = 50.0$ kΩ, $R_2 = 100$ kΩ, and $C = 10.0\ \mu$F. Determine the time constant (a) before the switch is closed and (b) after the switch is closed. (c) Let the switch be closed at $t = 0$. Determine the current in the switch as a function of time.`,
sol: meth(R`Method: identify which resistance the capacitor charges or discharges through, as in the switch exercise in the notes @@n:61@@. Then add the two currents that flow through the switch.`) +
st('@@n:57@@ @@k:26.14@@', R`(a) Switch open: $\mathcal{E}$, $R_1$, $C$ and $R_2$ form one series loop, so $\tau = (R_1+R_2)C = (150\ \text{k}\Omega)(10.0\ \mu\text{F}) = 1.50$ s.`) +
st('@@n:61@@', R`After a long time the capacitor is fully charged to $\mathcal{E} = 10.0$ V and no current flows.`) +
st('@@n:59@@ @@k:26.16@@', R`(b) Switch closed: the switch connects the top and bottom wires. The capacitor's loop is now $C$, $R_2$ and the switch, so it discharges through $R_2$ alone: $\tau = R_2C = 1.00$ s.`) +
st('@@n:61@@', R`(c) The battery loop is $\mathcal{E}$, $R_1$ and the switch: a steady $\dfrac{\mathcal{E}}{R_1} = \dfrac{10.0}{50.0\ \text{k}\Omega} = 200\ \mu$A down through the switch.`) +
st('@@k:26.17@@', R`The discharge current of $C$ also passes through the switch, in the same direction: $\dfrac{\mathcal{E}}{R_2}e^{-t/R_2C} = 100\ \mu\text{A}\ e^{-t/1.00\,\text{s}}$.`) +
ans(R`(a) 1.50 s &nbsp; (b) 1.00 s &nbsp; (c) $I(t) = 200\ \mu\text{A} + (100\ \mu\text{A})\,e^{-t/1.00\ \text{s}}$`) });

P.push({ n: 43, level: 'Medium', topic: 'Capacitor in a bridge: steady state, then discharge', sec: 'Section 28.4 RC Circuits', fig: 'S28-43.jpg',
q: R`The circuit in Figure P28.43 has been connected for a long time. (a) What is the potential difference across the capacitor? (b) If the battery is disconnected from the circuit, over what time interval does the capacitor discharge to one-tenth its initial voltage?`,
sol: meth(R`Method: in steady state the capacitor carries no current (open circuit) @@n:57@@; then discharge with $\tau = R_{\text{eq}}C$ @@n:59@@.`) +
st('@@n:55@@', R`(a) No current through $C$: the battery drives two separate paths from the top corner (10.0 V) to the bottom corner (0 V). Left path 1.00 Ω + 4.00 Ω: the left corner is at $10.0 - 10.0\cdot\tfrac15 = 8.00$ V. Right path 8.00 Ω + 2.00 Ω: the right corner is at $10.0 - 10.0\cdot\tfrac{8}{10} = 2.00$ V.`) +
st('', R`$\Delta V_C = 8.00 - 2.00 = 6.00$ V.`) +
st('@@n:55@@ @@k:26.2@@', R`(b) Battery removed: the capacitor discharges through two paths between its plates: over the top ($1+8 = 9$ Ω) and under the bottom ($4+2 = 6$ Ω), in parallel: $R_{\text{eq}} = \dfrac{9\cdot6}{15} = 3.60$ Ω. $\tau = (3.60)(1.00\ \mu\text{F}) = 3.60\ \mu$s.`) +
st('@@n:59@@ @@k:26.16@@', R`$V = V_0e^{-t/\tau} = V_0/10 \Rightarrow t = \tau\ln10 = (3.60\ \mu\text{s})(2.303) = 8.29\ \mu$s.`) +
ans(R`(a) 6.00 V &nbsp; (b) 8.29 μs`) });

P.push({ n: 61, level: 'Medium', topic: 'Unknown resistors from series and parallel power', sec: 'Additional Problems',
q: R`When two unknown resistors are connected in series with a battery, the battery delivers 225 W and carries a total current of 5.00 A. For the same total current, 50.0 W is delivered when the resistors are connected in parallel. Determine the value of each resistor.`,
sol: meth(R`Method: $P = I^2R_{\text{eq}}$ for each connection, then series and parallel formulas @@n:55@@.`) +
st('@@n:55@@ @@k:25.18@@', R`Series: $R_1 + R_2 = \dfrac{P}{I^2} = \dfrac{225}{25.0} = 9.00$ Ω.`) +
st('@@k:26.3@@', R`Parallel: $\dfrac{R_1R_2}{R_1+R_2} = \dfrac{50.0}{25.0} = 2.00$ Ω, so $R_1R_2 = 2.00\times9.00 = 18.0$ Ω².`) +
st('', R`$R_1$, $R_2$ are the roots of $x^2 - 9x + 18 = 0 = (x-3)(x-6)$.`) +
ans(R`3.00 Ω and 6.00 Ω`) });

/* Problems assigned in class (added). */
P.push({ n: 16, level: 'Medium', topic: 'Series–parallel network in symbols', sec: 'Section 28.2 Resistors in Series and Parallel', fig: 'S28-16.jpg',
q: R`Four resistors are connected to a battery as shown in Figure P28.16. (a) Determine the potential difference across each resistor in terms of $\mathcal E$. (b) Determine the current in each resistor in terms of $I$. (c) <b>What If?</b> If $R_3$ is increased, explain what happens to the current in each of the resistors. (d) In the limit that $R_3\to\infty$, what are the new values of the current in each resistor in terms of $I$, the original current in the battery?`,
sol: meth(R`Method: read the figure carefully: $R_2$ and $R_3$ are on the same path (series), and that path is in parallel with $R_4$; $R_1$ is in series with the battery @@n:53@@.`) +
st('@@k:26.1@@ @@k:26.3@@', R`$R_2 + R_3 = 6R$; in parallel with $R_4 = 3R$: $\dfrac{(6R)(3R)}{9R} = 2R$. Total: $R + 2R = 3R$, so $I = \dfrac{\mathcal E}{3R}$.`) +
st('@@k:25.11@@', R`(a) $\Delta V_1 = IR = \dfrac{\mathcal E}{3}$; the parallel part has $\Delta V = I(2R) = \dfrac{2\mathcal E}{3} = \Delta V_4$. Current in the $R_2R_3$ path: $\dfrac{2\mathcal E/3}{6R} = \dfrac{\mathcal E}{9R}$, so $\Delta V_2 = \dfrac{2\mathcal E}{9}$, $\Delta V_3 = \dfrac{4\mathcal E}{9}$.`) +
st('@@k:26.4@@', R`(b) $I_1 = I$. The parallel paths split $I$ inversely to their resistances (3R vs 6R): $I_4 = \dfrac23I$, $I_2 = I_3 = \dfrac13I$.`) +
st('@@k:26.5@@', R`(c) Larger $R_3$: the parallel part's resistance rises, so the total current $I_1$ falls, $\Delta V_1$ falls and the voltage across the parallel part rises. So $I_4$ increases, while $I_2 = I_3 = I_1 - I_4$ decreases.`) +
st('@@k:26.1@@', R`(d) $R_3\to\infty$: no current in $R_2$, $R_3$. The circuit is $R + 3R = 4R$: $I' = \dfrac{\mathcal E}{4R} = \dfrac34I$ (since $\mathcal E = 3IR$). So $I_1 = I_4 = \dfrac34I$, $I_2 = I_3 = 0$.`) +
ans(R`(a) $\Delta V_1 = \mathcal E/3$, $\Delta V_2 = 2\mathcal E/9$, $\Delta V_3 = 4\mathcal E/9$, $\Delta V_4 = 2\mathcal E/3$ &nbsp; (b) $I_1 = I$, $I_2 = I_3 = I/3$, $I_4 = 2I/3$ &nbsp; (c) $I_1$, $I_2$, $I_3$ decrease; $I_4$ increases &nbsp; (d) $I_1 = I_4 = 3I/4$, $I_2 = I_3 = 0$`) });

P.push({ n: 19, level: 'Example', topic: 'Power in each resistor', sec: 'Section 28.2 Resistors in Series and Parallel', fig: 'S28-19.jpg',
q: R`Calculate the power delivered to each resistor in the circuit shown in Figure P28.19.`,
sol: meth(R`Method: reduce to one resistor to get the battery current, then $P = I^2R$ or $P = (\Delta V)^2/R$ for each @@n:53@@ @@n:55@@.`) +
st('@@k:26.3@@', R`3.00 Ω ∥ 1.00 Ω: $\dfrac{3(1)}{4} = 0.750$ Ω. In series with 2.00 and 4.00 Ω: $R_{\text{eq}} = 6.75$ Ω.`) +
st('@@k:25.11@@', R`$I = \dfrac{18.0}{6.75} = 2.67$ A through the 2.00 and 4.00 Ω resistors. The parallel pair has $\Delta V = (2.67)(0.750) = 2.00$ V.`) +
st('@@n:55@@ @@k:25.18@@', R`$P_2 = (2.67)^2(2.00) = 14.2$ W; $P_4 = (2.67)^2(4.00) = 28.4$ W; $P_3 = \dfrac{(2.00)^2}{3.00} = 1.33$ W; $P_1 = \dfrac{(2.00)^2}{1.00} = 4.00$ W.`) +
st('@@k:25.17@@', R`Check: total $48.0$ W $= (18.0)(2.67)$. ✓`) +
ans(R`2.00 Ω: 14.2 W; 4.00 Ω: 28.4 W; 3.00 Ω: 1.33 W; 1.00 Ω: 4.00 W`) });

P.push({ n: 22, level: 'Example', topic: 'Where to put ammeters and voltmeters', sec: "Section 28.3 Kirchhoff's Rules", fig: 'S28-22.jpg',
q: R`In Figure P28.22, show how to add just enough ammeters to measure every different current. Show how to add just enough voltmeters to measure the potential difference across each resistor and across each battery.`,
sol: meth(R`Method: an ammeter goes <b>in series</b> in a branch (it must carry that branch's current); a voltmeter goes <b>in parallel</b> across the element (it compares the potentials at its two ends) @@n:53@@.`) +
st('@@n:53@@ @@k:26.5@@', R`Find the branches: the circuit has two nodes where three wires meet (the top junction above the 5.00 Ω resistor and the bottom wire). Between them run three branches: (1) the 8.00 Ω resistor; (2) 5.00 Ω, 1.00 Ω and the 4.00 V battery; (3) 3.00 Ω, 1.00 Ω and the 12.0 V battery.`) +
st('@@k:26.7@@', R`Every element in one branch carries the same current, so there are only 3 different currents: put one ammeter in series anywhere in each branch, 3 ammeters in total.`) +
st('@@k:26.8@@', R`Voltmeters: one across each of the 5 resistors and one across each of the 2 batteries, connected to the two ends of the element: 7 voltmeters.`) +
ans(R`3 ammeters (one in series in each branch); 7 voltmeters (one in parallel across each resistor and each battery)`) });

P.push({ n: 36, level: 'Medium', topic: "Two-loop circuit with Kirchhoff's rules", sec: "Section 28.3 Kirchhoff's Rules", fig: 'S28-36.jpg',
q: R`(a) Can the circuit shown in Figure P28.36 be reduced to a single resistor connected to a battery? Explain. Calculate the currents (b) $I_1$, (c) $I_2$, and (d) $I_3$.`,
sol: meth(R`Method: junction rule at the right junction plus a loop rule for the upper and the lower loop, as in the multiloop example of the notes @@n:53@@ @@n:56@@.`) +
st('', R`(a) No. The two batteries are in different branches, so no group of resistors is purely in series or purely in parallel; we need Kirchhoff's rules.`) +
st('@@n:53@@ @@k:26.5@@', R`Junction at the right end of the 3.00 Ω: $I_1$ comes in from above and splits into $I_2$ (down) and $I_3$ (left): $I_1 = I_2 + I_3$.`) +
st('@@n:56@@ @@k:26.6@@', R`Upper loop (up through the 24.0 V battery, then clockwise): $24.0 - 2.00I_1 - 4.00I_1 - 3.00I_3 = 0$.`) +
st('@@k:26.6@@', R`Lower loop (up through the 12.0 V battery, right through the 3.00 Ω against $I_3$, down the 1.00 Ω, back through the 5.00 Ω): $12.0 + 3.00I_3 - 1.00I_2 - 5.00I_2 = 0$.`) +
st('', R`Put $I_3 = I_1 - I_2$: upper $9I_1 - 3I_2 = 24$; lower $3I_1 - 9I_2 = -12$. From the first, $I_2 = 3I_1 - 8$; then $3I_1 - 27I_1 + 72 = -12\Rightarrow I_1 = 3.50$ A, $I_2 = 2.50$ A, $I_3 = 1.00$ A.`) +
st('@@k:26.6@@', R`Check, outer loop: $24 + 12 - 2(3.5) - 4(3.5) - 1(2.5) - 5(2.5) = 36 - 21 - 15 = 0$. ✓`) +
ans(R`(a) No &nbsp; (b) $I_1 = 3.50$ A &nbsp; (c) $I_2 = 2.50$ A &nbsp; (d) $I_3 = 1.00$ A`) });

P.push({ n: 71, level: 'Hard', topic: 'Capacitor charges with a switch open and closed', sec: 'Additional Problems', fig: 'S28-71.jpg',
q: R`Switch S shown in Figure P28.71 has been closed for a long time, and the electric circuit carries a constant current. Take $C_1 = 3.00\ \mu$F, $C_2 = 6.00\ \mu$F, $R_1 = 4.00$ kΩ, and $R_2 = 7.00$ kΩ. The power delivered to $R_2$ is 2.40 W. (a) Find the charge on $C_1$. (b) Now the switch is opened. After many milliseconds, by how much has the charge on $C_2$ changed?`,
sol: meth(R`Method: in steady state capacitors carry no current (open circuit), so with S closed the current flows battery → $R_1$ → S → $R_2$. Each capacitor's voltage is that of the resistor beside it @@n:57@@ @@n:61@@.`) +
st('@@n:55@@ @@k:25.18@@', R`$P_2 = I^2R_2\Rightarrow I = \sqrt{\dfrac{2.40}{7000}} = 1.85\times10^{-2}$ A. Then $\Delta V_{R_2} = IR_2 = 129.6$ V, $\Delta V_{R_1} = IR_1 = 74.1$ V, and $\mathcal E = 203.7$ V.`) +
st('@@n:61@@ @@k:24.1@@', R`(a) $C_1$ sits between the top wire and the switch node, i.e. across $R_1$: $Q_1 = C_1(74.1) = 222\ \mu$C. ($C_2$ is across $R_2$: $Q_2 = 6.00(129.6) = 778\ \mu$C.)`) +
st('@@n:57@@', R`(b) S open: each column is a resistor in series with a capacitor, so after a long time no current flows and each capacitor has the full $\mathcal E$: $Q_2' = 6.00(203.7) = 1222\ \mu$C.`) +
st('', R`Change: $1222 - 778 = 444\ \mu$C (an increase).`) +
ans(R`(a) 222 μC &nbsp; (b) increases by 444 μC`) });

P.push({ n: 75, level: 'Medium', topic: 'RC circuit: steady state and discharge', sec: 'Additional Problems', fig: 'S28-75.jpg',
q: R`In Figure P28.75, suppose the switch has been closed for a time interval sufficiently long for the capacitor to become fully charged. Find (a) the steady-state current in each resistor and (b) the charge $Q_{\max}$ on the capacitor. (c) The switch is now opened at $t = 0$. Write an equation for the current in $R_2$ as a function of time and (d) find the time interval required for the charge on the capacitor to fall to one-fifth its initial value.`,
sol: meth(R`Method: fully charged capacitor = open circuit; then identify the resistance it discharges through and use $q = Q_0e^{-t/RC}$ @@n:57@@ @@n:58@@ @@n:59@@.`) +
st('@@n:57@@ @@k:26.1@@', R`(a) No current in the capacitor branch, so the 3.00 kΩ carries 0. The 12.0 kΩ and $R_2$ are in series: $I = \dfrac{9.00}{27.0\times10^3} = 0.333$ mA in each.`) +
st('@@k:24.1@@', R`(b) The capacitor branch is across $R_2$ (no drop on the 3.00 kΩ): $\Delta V_C = (0.333\times10^{-3})(15.0\times10^3) = 5.00$ V, $Q_{\max} = (10.0\ \mu\text{F})(5.00) = 50.0\ \mu$C.`) +
st('@@n:59@@ @@k:26.14@@', R`(c) Switch open: the capacitor discharges around the loop 3.00 kΩ + $R_2$ = 18.0 kΩ: $\tau = (18.0\times10^3)(10.0\times10^{-6}) = 0.180$ s.`) +
st('@@k:26.17@@', R`$I_0 = \dfrac{5.00}{18.0\times10^3} = 278\ \mu$A, so $i(t) = 278\,e^{-t/0.180\text{ s}}\ \mu$A in $R_2$.`) +
st('@@n:59@@ @@k:26.16@@', R`(d) $e^{-t/\tau} = \tfrac15\Rightarrow t = \tau\ln5 = 0.180(1.609) = 0.290$ s.`) +
ans(R`(a) 0.333 mA in 12.0 kΩ and 15.0 kΩ, 0 in 3.00 kΩ &nbsp; (b) 50.0 μC &nbsp; (c) $i = (278\ \mu\text{A})e^{-t/0.180\text{ s}}$ &nbsp; (d) 290 ms`) });

P.sort((a, b) => (typeof a.n === 'number' ? 1 : 0) - (typeof b.n === 'number' ? 1 : 0) || (typeof a.n === 'number' ? a.n - b.n : String(a.n).localeCompare(String(b.n))));
window.SITE.add(ch);
})();
