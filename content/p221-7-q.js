/* PHYS 221 · Chapter 7 problems: 6 selected from Reif Chapter 7, warm-up → hard. Answers checked with the book's answer key (p.385). */
(function () {
const R = String.raw;
const st = (src, body) => '<div class="step">' + (src ? src + ' ' : '') + body + '</div>';
const ans = s => '<div class="ans">' + s + '</div>';
const meth = s => '<p class="meth">' + s + '</p>';
const ch = window.__p221_7;
const P = ch.problems;

P.push({ n: 2, level: 'Example', topic: 'Adiabatic compression of a gas', sec: 'Section 7.3 Applications to an ideal gas',
q: R`Consider a monatomic ideal gas which is thermally insulated. Suppose that, starting at a temperature of 400 K and at a pressure of one atmosphere, this gas is slowly compressed to one-third of its original volume. (a) What is the final pressure of the gas? (b) What is the final temperature of the gas?`,
sol: meth(R`Method: "thermally insulated" + "slowly" = quasi-static adiabatic process, so $\bar pV^\gamma$ and $TV^{\gamma - 1}$ are constant.`) +
st('@@k:7.57@@', R`Monatomic gas: $c_V = \tfrac32R$ (@@e:5.26@@), so $\gamma = 1 + R/c_V = 1 + \tfrac23 = \tfrac53$.`) +
st('@@k:7.56@@', R`(a) $\bar p_fV_f^\gamma = \bar p_iV_i^\gamma\Rightarrow\bar p_f = \bar p_i\left(\dfrac{V_i}{V_f}\right)^\gamma = (1\text{ atm})\,3^{5/3} = 6.24$ atm.`) +
st('@@k:7.55@@', R`(b) $T^{c_V/R}V = $ const with $c_V/R = \tfrac32$: $T_f = T_i\left(\dfrac{V_i}{V_f}\right)^{R/c_V} = 400\cdot3^{2/3} = 832$ K.`) +
st('@@k:7.37@@', R`Check: $\dfrac{\bar p_fV_f}{\bar p_iV_i} = \dfrac{T_f}{T_i}$: $6.24/3 = 2.08 = 832/400$. ✓`) +
ans(R`(a) $\bar p_f = 3^{5/3}$ atm $\approx6.2$ atm &nbsp; (b) $T_f = 400\cdot3^{2/3}\approx832$ K`) });

P.push({ n: 4, level: 'Example', topic: 'Specific heat difference c_p − c_V of an ideal gas', sec: 'Section 7.3 Applications to an ideal gas',
q: R`Consider an ideal gas enclosed in a vertical cylinder closed by a piston. The piston is free to move and supports a weight; thus the gas is always kept at the same pressure (equal to the weight of the piston divided by its area) irrespective of its volume. (a) If the gas is kept at a constant pressure, use (43) to calculate the heat $đQ$ absorbed by it if its temperature is increased by an amount $dT$. Use this result to show that its molar specific heat $c_p$, measured at constant pressure, is related to its molar specific heat $c_V$, at constant volume, by $c_p = c_V + R$. (b) What is the value of $c_p$ for a monatomic gas such as helium? (c) Show that the ratio $c_p/c_V$ is equal to the quantity $\gamma$ defined in (57). What is the value of this ratio in the case of a monatomic ideal gas?`,
sol: meth(R`Method: at constant pressure the volume changes with $T$; find $dV$ from the equation of state and insert it into (7.43).`) +
st('@@k:7.37@@', R`At constant $\bar p$: $\bar p\,dV = \nu R\,dT$, so $dV = \nu R\,dT/\bar p = (V/T)\,dT$.`) +
st('@@k:7.43@@', R`(a) $đQ = \nu c_V\,dT + \dfrac{\nu RT}{V}\cdot\dfrac{V}{T}dT = \nu(c_V + R)\,dT$.`) +
st('@@k:5.23@@', R`Definition of molar specific heat, now at constant $p$: $c_p = \dfrac1\nu\left(\dfrac{đQ}{dT}\right)_p = c_V + R$.`) +
st('@@k:5.26@@', R`(b) Helium: $c_V = \tfrac32R$, so $c_p = \tfrac52R = \tfrac52(8.314) = 20.8$ J mol⁻¹ K⁻¹.`) +
st('@@k:7.57@@', R`(c) $\dfrac{c_p}{c_V} = \dfrac{c_V + R}{c_V} = 1 + \dfrac R{c_V} = \gamma$. Monatomic: $\gamma = \dfrac{5/2}{3/2} = \dfrac53$.`) +
ans(R`(a) $c_p = c_V + R$ &nbsp; (b) $\tfrac52R\approx20.8$ J mol⁻¹ K⁻¹ &nbsp; (c) $c_p/c_V = \gamma = 5/3$`) });

P.push({ n: 3, level: 'Medium', topic: 'Work done on an ideal gas in a quasi-static adiabatic process', sec: 'Section 7.3 Applications to an ideal gas',
q: R`A thermally insulated ideal gas has a molar specific heat $c_V$ (at constant volume) independent of temperature. Suppose that this gas is compressed quasi-statically from an initial macrostate, where its volume is $V_i$ and its mean pressure is $\bar p_i$, to a final macrostate, where its volume is $V_f$ and its mean pressure is $\bar p_f$. (a) Calculate directly the work done on the gas in this process, expressing your answer in terms of the initial and final pressures and volumes. (b) Express your answer to part (a) in terms of the initial and final absolute temperatures $T_i$ and $T_f$ of the gas. Show that this result would follow immediately from a consideration of the change of internal energy of the gas.`,
sol: meth(R`Method: integrate $W = -\int\bar p\,dV$ along the adiabat $\bar p = KV^{-\gamma}$; then compare with $\Delta\bar E$.`) +
st('@@k:5.14@@', R`Work done on the gas: $W = -\displaystyle\int_{V_i}^{V_f}\bar p\,dV$.`) +
st('@@k:7.56@@', R`On the adiabat $\bar p = KV^{-\gamma}$ with $K = \bar p_iV_i^\gamma = \bar p_fV_f^\gamma$.`) +
st('@@k:7.56@@', R`$W = -K\dfrac{V_f^{1 - \gamma} - V_i^{1 - \gamma}}{1 - \gamma} = \dfrac{KV_f^{1 - \gamma} - KV_i^{1 - \gamma}}{\gamma - 1} = \dfrac{\bar p_fV_f - \bar p_iV_i}{\gamma - 1}$.`) +
st('@@k:7.57@@', R`(a) $\gamma - 1 = R/c_V$, so $W = \dfrac{c_V}{R}(\bar p_fV_f - \bar p_iV_i)$.`) +
st('@@k:7.37@@', R`(b) $\bar pV = \nu RT$: $W = \dfrac{c_V}{R}\nu R(T_f - T_i) = \nu c_V(T_f - T_i)$.`) +
st('@@k:7.40@@', R`Check: insulated, so $Q = 0$ and by the first law (@@e:7.60@@) $W = \Delta\bar E = \nu c_V(T_f - T_i)$. Same result. ✓`) +
ans(R`(a) $W = \dfrac{c_V}{R}(\bar p_fV_f - \bar p_iV_i)$ &nbsp; (b) $W = \nu c_V(T_f - T_i) = \Delta\bar E$`) });

P.push({ n: 8, level: 'Medium', topic: 'Triple point of ammonia', sec: 'Section 7.6 Equilibrium between phases',
q: R`The vapor pressure $p$ (in millimeters of mercury) of solid ammonia is given by $\ln p = 23.03 - 3754/T$ while that of liquid ammonia is given by $\ln p = 19.49 - 3063/T$. Use this information to answer the following questions: (a) What is the temperature of the triple point of ammonia? (b) What are the latent heats of sublimation and vaporization of ammonia at the triple point? (c) What is the latent heat of melting of ammonia at the triple point?`,
sol: meth(R`Method: at the triple point solid, liquid and vapor coexist, so both vapor-pressure curves give the same $p$. Compare each curve with $\ln p = -L/RT + $ const.`) +
st('@@k:7.88@@', R`(a) All three phases in equilibrium: the two curves meet. $23.03 - 3754/T = 19.49 - 3063/T\Rightarrow 3.54 = 691/T\Rightarrow T = 195$ K.`) +
st('@@k:7.98@@', R`(b) $\ln p = \text{const} - \dfrac{L}{R}\dfrac1T$. Solid → vapor: $L_{\text{sub}}/R = 3754$ K, so $L_{\text{sub}} = 3754\times8.314 = 3.12\times10^4$ J/mol.`) +
st('@@k:7.98@@', R`Liquid → vapor: $L_{\text{vap}} = 3063\times8.314 = 2.55\times10^4$ J/mol.`) +
st('@@k:7.60@@', R`(c) At the triple point, solid → vapor can go directly or via liquid; the same start and end states (in fact $\Delta\bar E$ and the $p\,\Delta V$ work, i.e. the enthalpy, are state functions), so $L_{\text{sub}} = L_{\text{melt}} + L_{\text{vap}}$.`) +
st('@@s:385@@', R`$L_{\text{melt}} = (3754 - 3063)R = 691\times8.314 = 5.7\times10^3$ J/mol.`) +
ans(R`(a) $T\approx195$ K &nbsp; (b) $L_{\text{sub}}\approx3.12\times10^4$ J/mol, $L_{\text{vap}}\approx2.55\times10^4$ J/mol &nbsp; (c) $L_{\text{melt}}\approx5.7\times10^3$ J/mol`) });

P.push({ n: 15, level: 'Medium', topic: 'Heat pumps', sec: 'Section 7.7 The transformation of randomness into order',
q: R`Refrigeration cycles have been developed for heating buildings. The procedure is to design a device which absorbs heat from the surrounding earth or air outside the house, and then delivers heat at a higher temperature to the interior of the building. (Such a device is called a heat pump.) (a) If a device is used in this way, operating between the outside absolute temperature $T_o$ and an interior absolute temperature $T_i$, what would be the maximum number of kilowatt-hours of heat that could be supplied to the building for every kilowatt-hour of electrical energy needed to operate the device? (Suggestion: Use entropy considerations.) (b) Obtain a numerical answer for the case that the outside temperature is 0°C and the interior temperature is 25°C. (c) Compare the cost of power necessary to operate this heat pump with the cost of power necessary to provide the same amount of heat to the interior of the house by means of an electrical resistance heater.`,
sol: meth(R`Method: per cycle the pump takes $q_o$ from outside, receives work $w$, delivers $q_i$ inside. Use energy conservation and $\Delta S^*\ge0$ (as for the engine in Sec. 7.7, run backward).`) +
st('@@k:7.105@@', R`Energy conservation per cycle (the device returns to its state): $q_i = q_o + w$.`) +
st('@@k:7.32@@', R`Entropy changes: outside loses $q_o$ at $T_o$: $-q_o/T_o$; inside gains $q_i$ at $T_i$: $+q_i/T_i$; device: 0 (cycle).`) +
st('@@k:7.99@@', R`$\dfrac{q_i}{T_i} - \dfrac{q_o}{T_o}\ge0\Rightarrow q_o\le q_i\dfrac{T_o}{T_i}$.`) +
st('@@k:7.105@@', R`(a) $w = q_i - q_o\ge q_i\left(1 - \dfrac{T_o}{T_i}\right)$, so $\dfrac{q_i}{w}\le\dfrac{T_i}{T_i - T_o}$ kWh of heat per kWh of electricity.`) +
st('@@s:385@@', R`(b) $T_i = 298$ K, $T_o = 273$ K: $\dfrac{298}{25} = 11.9$.`) +
st('@@K:Prob. 7.14 (refrigerators)@@', R`(c) A resistance heater gives 1 kWh of heat per kWh. The ideal heat pump needs only $1/11.9$ of that power: about 12 times cheaper (real pumps are less efficient).`) +
ans(R`(a) $\dfrac{T_i}{T_i - T_o}$ &nbsp; (b) $\approx11.9$ &nbsp; (c) cost $\approx1/12$ that of resistance heating`) });

P.push({ n: 16, level: 'Hard', topic: 'Maximum work obtainable from two identical systems', sec: 'Section 7.7 The transformation of randomness into order',
q: R`Consider two identical bodies $A_1$ and $A_2$, each characterized by a heat capacity $C$ which is temperature-independent. The bodies are initially at temperatures $T_1$ and $T_2$, respectively, where $T_1 > T_2$. It is desired to operate an engine between $A_1$ and $A_2$ so as to convert some of their internal energy into work. As a result of the operation of the engine, the bodies ultimately will attain a common final temperature $T_f$. (a) What is the total amount of work $W$ done by the engine? Express your answer in terms of $C$, $T_1$, $T_2$, and $T_f$. (b) Use arguments based upon entropy considerations to derive an inequality relating $T_f$ to the initial temperatures $T_1$ and $T_2$. (c) For given initial temperatures $T_1$ and $T_2$, what is the maximum amount of work obtainable from the engine?`,
sol: meth(R`Method: the bodies are not reservoirs (their temperatures change), so integrate $dS = C\,dT/T$. Energy conservation gives $W$; $\Delta S^*\ge0$ limits $T_f$.`) +
st('@@k:7.105@@', R`(a) The engine works in cycles, so the work equals the energy lost by the bodies: $W = C(T_1 - T_f) - C(T_f - T_2) = C(T_1 + T_2 - 2T_f)$.`) +
st('@@k:7.32@@', R`(b) Entropy change of body 1 (heat $đQ = C\,dT$): $\Delta S_1 = \displaystyle\int_{T_1}^{T_f}\frac{C\,dT}{T} = C\ln\frac{T_f}{T_1}$; likewise $\Delta S_2 = C\ln\dfrac{T_f}{T_2}$.`) +
st('@@k:7.99@@', R`Engine returns to its state, so $\Delta S^* = C\ln\dfrac{T_f^2}{T_1T_2}\ge0\Rightarrow T_f\ge\sqrt{T_1T_2}$.`) +
st('@@k:7.106@@', R`(c) $W$ decreases as $T_f$ increases, so $W$ is largest for the smallest allowed $T_f = \sqrt{T_1T_2}$ (quasi-static engine, $\Delta S^* = 0$).`) +
st('@@s:385@@', R`$W_{\max} = C(T_1 + T_2 - 2\sqrt{T_1T_2}) = C(\sqrt{T_1} - \sqrt{T_2})^2$.`) +
st('@@K:Sec. 4.1@@', R`Check: direct contact (no engine) gives $W = 0$ and $T_f = (T_1 + T_2)/2\ge\sqrt{T_1T_2}$ (arithmetic ≥ geometric mean), consistent with (b).`) +
ans(R`(a) $W = C(T_1 + T_2 - 2T_f)$ &nbsp; (b) $T_f\ge\sqrt{T_1T_2}$ &nbsp; (c) $W_{\max} = C(\sqrt{T_1} - \sqrt{T_2})^2$`) });

window.SITE.add(ch);
})();
