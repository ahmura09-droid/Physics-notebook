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

window.SITE.add(ch);
})();
