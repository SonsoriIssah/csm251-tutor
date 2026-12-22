/* Guided, step-by-step solutions drawn on the past-paper diagrams.
   HOT[fig][part] = [x, y, w, h] in percent of the diagram image (measured on a grid overlay).
   WALK[question] = { fig, steps: [...] }. Each step:
     hl  parts to highlight          t   which part of the diagram we work on
     why why this step comes next     rule "Rule name: where the equation comes from"
     eq  the equation with numbers    res the result
     v,u optional value (and unit) the student types before the working is shown
     lb  label drawn on the diagram once the step is revealed      fig  switch to another figure
   Text uses _X or _{..} for subscripts. */

var HOT = {
  fig2: { a: [2, 6, 27, 66], a_bat: [2, 28, 9, 32], a_d: [18, 6, 9, 17], b: [37, 9, 27, 63], b_bat: [37, 28, 9, 28], b_d: [55, 27, 9, 23], c: [72, 2, 28, 72], c_bat: [72, 28, 10, 28], c_d: [85, 27, 9, 23] },
  fig3: { v20: [18, 2, 24, 8], r1: [11, 20, 28, 11], B: [24, 32, 37, 8], r2: [12, 40, 27, 12], gnd: [26, 60, 17, 7], d: [52, 34, 11, 11], r3: [56, 45, 33, 10], vneg: [50, 79, 22, 10], I: [65, 55, 10, 24] },
  fig4: { v15: [24, 0, 20, 7], r5: [33, 19, 24, 12], node: [32, 32, 31, 6], d2: [29, 36, 12, 9], d1: [55, 36, 12, 9], r10: [59, 43, 28, 13], gnd: [28, 55, 18, 7], vneg: [53, 80, 18, 10], I1: [18, 11, 12, 18], I2: [14, 44, 13, 18], I3: [72, 53, 9, 18] },
  fig5: { v5: [63, 1, 18, 7], r5: [70, 21, 26, 10], d1: [67, 33, 22, 7], B: [30, 39, 46, 7], r10: [19, 30, 37, 12], gnd: [9, 41, 18, 7], d2: [36, 53, 12, 8], vneg: [31, 81, 25, 8], I1: [57, 9, 12, 17], I2: [46, 26, 8, 16], I3: [29, 57, 9, 16] },
  fig6: { bat: [5, 32, 37, 24], r: [42, 5, 20, 23], d: [70, 4, 14, 24], loop: [30, 9, 68, 73] },
  q56: { vcc: [52, 2, 17, 8], re: [62, 18, 23, 15], ve: [62, 33, 30, 7], t: [49, 42, 22, 19], vb: [14, 48, 37, 7], rb: [3, 52, 30, 32], vc: [62, 60, 29, 7], rc: [63, 68, 24, 16], vee: [52, 90, 24, 9] },
  q58: { ve: [50, 1, 14, 10], t: [50, 44, 17, 21], vb: [7, 51, 45, 8], rb: [11, 64, 23, 30], vc: [61, 66, 33, 7], rc: [59, 74, 18, 16] },
  q59: { ve: [49, 1, 13, 9], t: [47, 43, 18, 22], vb: [4, 49, 46, 9], rbc: [26, 56, 34, 22], vc: [58, 63, 35, 9], r20: [58, 72, 23, 15] },
  q60: { vcc: [49, 2, 32, 8], re: [33, 18, 44, 17], t: [53, 42, 24, 20], base: [3, 50, 53, 27], rc: [35, 69, 42, 17], vee: [56, 92, 31, 8] },
  q64: { vcc: [66, 1, 28, 8], rc: [48, 18, 40, 16], vbb: [4, 28, 15, 27], rb: [30, 50, 37, 15], t: [68, 43, 23, 22], e: [80, 63, 14, 35] },
  q68: { vcc: [54, 3, 37, 8], rc: [30, 19, 53, 15], t: [57, 43, 28, 22], base: [2, 52, 58, 29], e: [70, 62, 10, 14], re: [32, 73, 55, 18] },
  q69: { vbb: [5, 52, 19, 40], rb: [24, 43, 17, 21], t: [42, 47, 12, 24], rc: [40, 8, 26, 36], vcc: [72, 38, 22, 25], vce: [48, 44, 9, 28] },
  q70: { vcc: [53, 2, 16, 13], rc: [58, 19, 25, 21], c: [60, 46, 31, 7], t: [54, 55, 12, 22], rb: [27, 55, 19, 21], vin: [3, 62, 16, 10] },
  q71: { vcc: [44, 0, 32, 8], rc: [56, 18, 25, 13], c: [57, 30, 9, 13], t: [44, 42, 22, 18], base: [8, 48, 40, 14], re: [60, 68, 24, 13], vee: [50, 90, 31, 9] },
  q74: { vccl: [18, 2, 24, 9], rb: [10, 29, 26, 15], bwire: [27, 43, 34, 28], vccr: [61, 2, 22, 13], rc: [52, 23, 27, 13], t: [56, 63, 12, 14], ic: [73, 44, 15, 14], vce: [74, 61, 17, 21] },
  bridge: { tr: [8, 6, 22, 64], plus: [24, 6, 22, 16], minus: [22, 55, 26, 12], d1: [33, 10, 12, 22], d2: [46, 13, 11, 23], d3: [33, 38, 12, 19], d4: [46, 38, 11, 19], left: [28, 30, 7, 12], bottom: [40, 59, 9, 9], out: [55, 33, 10, 9], c1: [55, 46, 14, 30], r1: [65, 30, 8, 12], d5: [76, 50, 14, 27], rl: [91, 48, 9, 24], gnd: [30, 83, 64, 9] },
  wave: { A: [0, 0, 57, 42], B: [66, 0, 34, 40], C: [3, 52, 53, 46], D: [63, 45, 35, 48] }
};

var WALK = {
21: { fig: "fig2", steps: [
  { hl: ["a_bat", "a_d"], t: "Circuit (a): the 20 V battery and D_1", why: "A diode is forward biased when its anode (triangle side) is at a higher potential than its cathode (bar side). So follow the wire from the battery's + terminal and see which side of the diode it reaches first.", rule: "Forward-bias rule: V_anode > V_cathode, i.e. + leads to the triangle, − to the bar", eq: "+ → 470 Ω → triangle (anode) of D_1 → bar (cathode) → back to −", res: "D_1 is forward biased", lb: "forward" },
  { hl: ["b_bat", "b_d"], t: "Circuit (b): the 5 V battery and D_2", why: "Same test. Here the + terminal feeds the 470 Ω and then the top of D_2. The bar is drawn on top, so that is the cathode.", rule: "Forward-bias rule: + must reach the anode", eq: "+ → 470 Ω → bar (cathode) of D_2; anode → −", res: "D_2 is reverse biased", lb: "reverse" },
  { hl: ["c_bat", "c_d"], t: "Circuit (c): read the battery marks first", why: "This battery is drawn the other way up: its long (+) plate is at the bottom, so the − terminal is at the top. That flips which side of D_3 is higher.", rule: "Forward-bias rule, after checking polarity", eq: "− (top) → 1.0 kΩ → bar (cathode) of D_3; + (bottom) → triangle (anode)", res: "D_3 is forward biased", lb: "forward" },
  { hl: ["a_d", "c_d"], t: "Answer", why: "Collect the results.", rule: "Conclusion", eq: "D_1 forward, D_2 reverse, D_3 forward", res: "D_1 and D_3: answer (d)" }] },

23: { fig: "fig3", steps: [
  { hl: ["d", "r3", "vneg"], t: "Take out the diode branch", why: "Thévenin's theorem replaces everything feeding node B by one source V_Th in series with R_Th. V_Th is the open-circuit voltage at B, so we first disconnect the load (the diode branch).", rule: "Thévenin's theorem: V_Th = voltage at the terminals with the load removed", eq: "What remains: +20 V → 20 kΩ → B → 20 kΩ → ground", res: "A simple voltage divider" },
  { hl: ["v20", "r1", "B", "r2", "gnd"], t: "Voltage at B from the divider", why: "With the branch removed the same current flows through both 20 kΩ resistors, so the 20 V splits in proportion to the resistances.", rule: "Voltage divider (Ohm's law with one series current): V_out = V × R_bottom / (R_top + R_bottom)", eq: "V_Th = 20 × 20 / (20 + 20)", res: "V_B = V_Th = 10 V", v: 10, u: "V", lb: "10 V" },
  { hl: ["r1", "r2"], t: "R_Th (you need it for Q24)", why: "Turn the 20 V source off (replace it by a wire to ground). Seen from B, the two 20 kΩ resistors now both go to ground: they are in parallel.", rule: "Parallel resistors: R_1 R_2 / (R_1 + R_2)", eq: "R_Th = 20 × 20 / (20 + 20)", res: "R_Th = 10 kΩ", v: 10, u: "kΩ", lb: "R_Th = 10 kΩ" },
  { hl: ["B"], t: "Answer", why: "The question asks for the Thévenin voltage at node B.", rule: "Conclusion", eq: "V_Th = 10 V", res: "Answer (b) 10 V. (With the diode reconnected, B actually settles at 3.33 V, which is not an option.)" }] },

24: { fig: "fig3", steps: [
  { hl: ["B", "d", "vneg"], t: "Is the diode on?", why: "The diode's anode side is node B (+10 V from Q23); its cathode side goes through 20 kΩ to −10 V. The anode is higher, so the diode is forward biased.", rule: "Ideal diode model: ON = short circuit, 0 V across it", eq: "V_anode = +10 V > V_cathode side (−10 V)", res: "Diode ON: treat it as a wire", lb: "ON" },
  { hl: ["r3", "I"], t: "Current down the 20 kΩ to −10 V", why: "With the diode a short, the top of this 20 kΩ is at V_B = 10 V and the bottom is at −10 V. We know both ends, so Ohm's law gives the current.", rule: "Ohm's law: I = (V_top − V_bottom) / R", eq: "I = (10 − (−10)) / 20 kΩ = 20 / 20", res: "I = 1.0 mA (answer c)", v: 1, u: "mA", lb: "I = 1.0 mA" },
  { hl: ["B", "r1", "r2"], t: "Why the strict answer is different", why: "Node B is not a fixed 10 V supply: R_Th = 10 kΩ sits behind it, in series with the diode branch.", rule: "Thévenin series loop: I = (V_Th − V_end) / (R_Th + R)", eq: "I = (10 − (−10)) / (10 + 20) kΩ", res: "0.667 mA strictly; not an option, so the paper's method (1.0 mA) is the one marked" }] },

25: { fig: "fig4", steps: [
  { hl: ["d2", "gnd", "node"], t: "Assume both diodes ON; start with D_2", why: "With two diodes we cannot tell at a glance, so we use assume-and-check: guess both ON, solve, then check the currents flow the right way. D_2 runs from the node straight to ground.", rule: "Ideal diode ON = short circuit, so the node is pulled to ground", eq: "V_node = 0 V", res: "The node under the 5 kΩ is at 0 V", lb: "0 V" },
  { hl: ["d1", "r10"], t: "D_1 ON as well", why: "D_1 is also a short, so the top of the 10 kΩ resistor is at the same 0 V.", rule: "Ideal diode ON = short circuit", eq: "V at top of 10 kΩ = 0 V", res: "We now know both ends of the 10 kΩ" },
  { hl: ["r10", "vneg", "I3"], t: "I_3 through the 10 kΩ", why: "Both ends of this resistor are known: 0 V at the top, −10 V at the bottom.", rule: "Ohm's law: I = (V_top − V_bottom) / R", eq: "I_3 = (0 − (−10)) / 10 kΩ", res: "I_3 = 1 mA", v: 1, u: "mA", lb: "I_3 = 1 mA" },
  { hl: ["v15", "r5", "I1"], t: "Check: I_1 through the 5 kΩ", why: "To check D_2 we need the current arriving at the node.", rule: "Ohm's law", eq: "I_1 = (15 − 0) / 5 kΩ", res: "I_1 = 3 mA", v: 3, u: "mA", lb: "I_1 = 3 mA" },
  { hl: ["node", "d2", "I2"], t: "Check: KCL at the node", why: "I_1 arrives at the node and leaves as I_2 (through D_2) and I_3 (through D_1). D_2 is only really ON if I_2 comes out positive.", rule: "Kirchhoff's current law: current in = current out", eq: "I_2 = I_1 − I_3 = 3 − 1", res: "I_2 = 2 mA > 0 and I_3 > 0: both assumptions hold. Answer (a) 1 mA", v: 2, u: "mA", lb: "I_2 = 2 mA" }] },

26: { fig: "fig4", steps: [
  { hl: ["d2"], t: "“D_2 reverse biased”: remove it", why: "This is a what-if. A reverse-biased ideal diode carries no current, so delete it from the circuit.", rule: "Ideal diode OFF = open circuit, I_2 = 0", eq: "I_2 = 0", res: "Only one path is left", lb: "OFF" },
  { hl: ["v15", "r5", "d1", "r10", "vneg"], t: "One series loop", why: "Current now goes +15 V → 5 kΩ → D_1 (a short) → 10 kΩ → −10 V. Series resistors add, and the driving voltage is the difference between the two rails.", rule: "KVL for a series loop: I = (V_top − V_bottom) / (R_1 + R_2)", eq: "Total V = 15 − (−10) = 25 V; total R = 5 + 10 = 15 kΩ", res: "25 V across 15 kΩ" },
  { hl: ["I3"], t: "I_3", why: "In a single loop the same current flows everywhere, so I_3 = I_1.", rule: "Ohm's law", eq: "I_3 = 25 / 15 kΩ", res: "I_3 = 1.67 mA (answer d)", v: 1.667, u: "mA", lb: "I_3 = 1.67 mA" }] },

27: { fig: "fig5", steps: [
  { hl: ["d2", "vneg", "B"], t: "Assume both ON; D_2 ties B to −10 V", why: "Assume-and-check again. D_2 runs from node B to the −10 V rail; if it is ON it is a wire.", rule: "Ideal diode ON = short circuit", eq: "V_B = −10 V", res: "V_B = −10 V", v: -10, u: "V", lb: "V_B = −10 V" },
  { hl: ["v5", "r5", "d1", "I1"], t: "Check D_1: current through the 5 kΩ", why: "D_1 is only ON if current flows down through it (anode to cathode). The 5 kΩ has +5 V at the top and, through the ON diode, V_B = −10 V at the bottom.", rule: "Ohm's law", eq: "I_1 = (5 − (−10)) / 5 kΩ = 15 / 5", res: "I_1 = 3 mA > 0: D_1 is ON ✓", v: 3, u: "mA", lb: "I_1 = 3 mA" },
  { hl: ["gnd", "r10", "I2"], t: "Current through the 10 kΩ", why: "Its top is at ground (0 V) and its bottom at B (−10 V).", rule: "Ohm's law", eq: "I_2 = (0 − (−10)) / 10 kΩ", res: "I_2 = 1 mA", v: 1, u: "mA", lb: "I_2 = 1 mA" },
  { hl: ["B", "d2", "I3"], t: "Check D_2 with KCL at B", why: "Both I_1 and I_2 flow into B; they must leave through D_2. D_2 is ON only if that current is positive.", rule: "Kirchhoff's current law at node B", eq: "I_3 = I_1 + I_2 = 3 + 1 = 4 mA > 0 ✓", res: "Both assumptions hold: V_B = −10 V (answer b)", lb: "I_3 = 4 mA" }] },

28: { fig: "fig5", steps: [
  { hl: ["d2", "vneg", "B"], t: "V_B first", why: "As in Q27, D_2 is ON and connects B to −10 V.", rule: "Ideal diode ON = short circuit", eq: "V_B = −10 V", res: "V_B = −10 V", lb: "−10 V" },
  { hl: ["v5", "r5", "I1"], t: "I_1", why: "+5 V at the top of the 5 kΩ, −10 V at the bottom (through D_1).", rule: "Ohm's law", eq: "I_1 = (5 − (−10)) / 5 kΩ", res: "I_1 = 3 mA", v: 3, u: "mA", lb: "3 mA" },
  { hl: ["gnd", "r10", "I2"], t: "I_2", why: "Ground at the top of the 10 kΩ, −10 V at the bottom.", rule: "Ohm's law", eq: "I_2 = (0 − (−10)) / 10 kΩ", res: "I_2 = 1 mA", v: 1, u: "mA", lb: "1 mA" },
  { hl: ["B", "I3"], t: "I_3 by KCL at B", why: "Everything that flows into B leaves through D_2.", rule: "Kirchhoff's current law", eq: "I_3 = I_1 + I_2 = 3 + 1", res: "I_3 = 4 mA (answer d)", v: 4, u: "mA", lb: "I_3 = 4 mA" }] },

29: { fig: "fig5", steps: [
  { hl: ["d1", "r5"], t: "“D_1 reverse biased”: remove it", why: "An OFF diode is an open circuit, so the whole 5 V branch carries no current.", rule: "Ideal diode OFF = open circuit", eq: "I_1 = 0", res: "The 5 V branch drops out", lb: "OFF" },
  { hl: ["d2", "B", "vneg"], t: "D_2 still ON", why: "Ground still pushes current through the 10 kΩ into B and down through D_2, so D_2 stays ON and B stays at −10 V.", rule: "Ideal diode ON = short", eq: "V_B = −10 V", res: "V_B = −10 V" },
  { hl: ["gnd", "r10", "I3"], t: "I_3 = I_2", why: "Only one path is left: ground → 10 kΩ → B → D_2 → −10 V.", rule: "Ohm's law", eq: "I_3 = (0 − (−10)) / 10 kΩ", res: "I_3 = 1 mA (answer a)", v: 1, u: "mA", lb: "I_3 = 1 mA" }] },

30: { fig: "fig5", steps: [
  { hl: ["d2"], t: "“D_2 reverse biased”: remove it", why: "An OFF diode carries no current.", rule: "Ideal diode OFF = open circuit", eq: "I_3 = 0", res: "B is no longer tied to −10 V", lb: "OFF" },
  { hl: ["v5", "r5", "d1", "B", "r10", "gnd"], t: "One loop: 5 V → 5 kΩ → D_1 → B → 10 kΩ → ground", why: "With D_1 a short, the 5 kΩ and the 10 kΩ are in series between +5 V and ground.", rule: "Series loop (KVL): I = V / (R_1 + R_2)", eq: "I_1 = 5 / (5 + 10) kΩ = 5 / 15", res: "I_1 = 0.333 mA (answer d)", v: 0.333, u: "mA", lb: "I_1 = 0.33 mA" },
  { hl: ["B", "r10"], t: "Bonus: V_B", why: "The 0.333 mA flows up through the 10 kΩ from B to ground, so B sits above ground.", rule: "Ohm's law: V = IR", eq: "V_B = 0.333 mA × 10 kΩ", res: "V_B = +3.33 V", v: 3.33, u: "V", lb: "V_B = 3.33 V" }] },

31: { fig: "fig6", steps: [
  { hl: ["d"], t: "Replace D_1 with the piecewise-linear model", why: "The question names the model. PWL says a conducting diode behaves like a small battery V_DO in series with a small resistance r_D.", rule: "Piecewise-linear model: diode = V_DO (0.65 V) + r_D (20 Ω) in series", eq: "D_1 → 0.65 V battery + 20 Ω", res: "The circuit is now one series loop", lb: "0.65 V + 20 Ω" },
  { hl: ["loop"], t: "KVL around the loop", why: "The battery's 20 V is shared between the 470 Ω, the 0.65 V and the 20 Ω. The same current I flows through all of them.", rule: "Kirchhoff's voltage law: source voltage = sum of the drops", eq: "20 = 470 I + 0.65 + 20 I", res: "One equation, one unknown" },
  { hl: ["r", "d"], t: "Solve for I", why: "Collect the I terms.", rule: "Algebra on the KVL equation", eq: "I = (20 − 0.65) / (470 + 20) = 19.35 / 490", res: "I = 0.0395 A = 39.4 mA (answer a)", v: 39.4, u: "mA", lb: "I = 39.4 mA" }] },

32: { fig: "fig6", steps: [
  { hl: ["loop"], t: "Current first (from Q31)", why: "The PWL diode voltage depends on the current through r_D, so we need I.", rule: "KVL with the PWL model", eq: "I = (20 − 0.65) / (470 + 20)", res: "I = 39.5 mA", v: 39.5, u: "mA" },
  { hl: ["d"], t: "Voltage across the diode", why: "In the PWL model the diode's voltage is the 0.65 V battery plus the drop across its 20 Ω.", rule: "Piecewise-linear model: V_D = V_DO + I r_D", eq: "V_D = 0.65 + 0.0395 × 20 = 0.65 + 0.79", res: "V_D = 1.44 V (answer d)", v: 1.44, u: "V", lb: "V_D = 1.44 V" }] },

33: { fig: "fig6", steps: [
  { hl: ["d"], t: "Replace D_1 with the constant-drop model", why: "The question names the model. A conducting silicon diode is treated as a fixed 0.7 V drop, with no resistance.", rule: "Constant-voltage-drop model: V_D = 0.7 V (Si)", eq: "D_1 → 0.7 V", res: "One series loop again", lb: "0.7 V" },
  { hl: ["loop", "r"], t: "KVL, then Ohm's law on the 470 Ω", why: "Whatever is not dropped by the diode is dropped by the resistor.", rule: "KVL: 20 = 470 I + 0.7", eq: "I = (20 − 0.7) / 470 = 19.3 / 470", res: "I = 0.041 A (answer d). Note: 0.041 mA would be 1000 times too small", v: 0.041, u: "A", lb: "I = 41 mA" }] },

56: { fig: "q56", steps: [
  { hl: ["t"], t: "Identify the transistor", why: "The arrow on the emitter points IN, so it is a PNP. In an active PNP the emitter is 0.7 V above the base.", rule: "Symbol rule: the emitter arrow shows conventional current; arrow in = PNP", eq: "V_EB = V_E − V_B = 1.7 − 1.0 = 0.7 V", res: "PNP, emitter-base junction ON (active)", lb: "PNP" },
  { hl: ["vcc", "re", "ve"], t: "Emitter current through the top 5 kΩ", why: "We know the voltage at both ends of this resistor: +10 V at the top and V_E = 1.7 V at the bottom. All of that current enters the emitter.", rule: "Ohm's law: I = (V_top − V_bottom) / R", eq: "I_E = (10 − 1.7) / 5 kΩ = 8.3 / 5", res: "I_E = 1.66 mA", v: 1.66, u: "mA", lb: "I_E = 1.66 mA" },
  { hl: ["vb", "rb"], t: "Base current through the 100 kΩ", why: "Both ends are known: V_B = 1.0 V and ground. In a PNP the base current flows OUT of the base, down this resistor.", rule: "Ohm's law", eq: "I_B = (1.0 − 0) / 100 kΩ", res: "I_B = 0.01 mA", v: 0.01, u: "mA", lb: "I_B = 0.01 mA" },
  { hl: ["t"], t: "Collector current by KCL", why: "Current into the transistor = current out: I_E in, I_B and I_C out.", rule: "Kirchhoff's current law: I_E = I_C + I_B", eq: "I_C = 1.66 − 0.01", res: "I_C = 1.65 mA", v: 1.65, u: "mA" },
  { hl: ["t"], t: "β", why: "β is defined as collector current over base current.", rule: "Definition: β = I_C / I_B", eq: "β = 1.65 / 0.01", res: "β = 165 (answer d)", v: 165, u: "", lb: "β = 165" }] },

57: { fig: "q56", steps: [
  { hl: ["ve", "vb", "t"], t: "Collector current (from Q56)", why: "V_C depends on how much current flows down the bottom 5 kΩ, which is I_C.", rule: "Ohm's law + KCL (as in Q56)", eq: "I_E = 8.3/5 = 1.66 mA, I_B = 0.01 mA, I_C = 1.65 mA", res: "I_C = 1.65 mA", v: 1.65, u: "mA" },
  { hl: ["vc", "rc", "vee"], t: "Voltage at the collector", why: "I_C flows down through the 5 kΩ to the −10 V rail, so the collector sits I_C × 5 kΩ above −10 V.", rule: "Ohm's law: V across R = IR; V_C = V_bottom + IR", eq: "V_C = −10 + 1.65 × 5 = −10 + 8.25", res: "V_C = −1.75 V (answer d)", v: -1.75, u: "V", lb: "V_C = −1.75 V" }] },

58: { fig: "q58", steps: [
  { hl: ["t", "ve", "vb"], t: "Identify and check the transistor", why: "Arrow in: PNP. The emitter (+5 V) is 0.7 V above the base (+4.3 V), so the junction is ON.", rule: "PNP active: V_E − V_B = 0.7 V", eq: "5 − 4.3 = 0.7 V", res: "Active PNP", lb: "PNP, on" },
  { hl: ["vb", "rb"], t: "Base current through the 430 kΩ", why: "The base current leaves the base and flows down the 430 kΩ to ground. Both ends known: 4.3 V and 0 V.", rule: "Ohm's law", eq: "I_B = 4.3 / 430 kΩ", res: "I_B = 0.01 mA (10 μA)", v: 0.01, u: "mA", lb: "I_B = 10 μA" },
  { hl: ["vc", "rc"], t: "Collector current through the 2 kΩ", why: "Only the collector current flows in the 2 kΩ here. Both ends known: 1.2 V and ground.", rule: "Ohm's law", eq: "I_C = 1.2 / 2 kΩ", res: "I_C = 0.6 mA", v: 0.6, u: "mA", lb: "I_C = 0.6 mA" },
  { hl: ["t"], t: "β", why: "Divide.", rule: "Definition: β = I_C / I_B", eq: "β = 0.6 / 0.01", res: "β = 60 (answer b)", v: 60, u: "" }] },

59: { fig: "q59", steps: [
  { hl: ["t", "ve", "vb"], t: "Identify and check", why: "Arrow in: PNP. 5 − 4.3 = 0.7 V, so it is ON.", rule: "PNP active: V_EB = 0.7 V", eq: "5 − 4.3 = 0.7 V", res: "Active PNP" },
  { hl: ["vb", "rbc", "vc"], t: "Base current through the 200 kΩ", why: "This resistor connects the base (4.3 V) to the collector node (2.3 V), not to ground. The base current flows through it.", rule: "Ohm's law with the voltage across the resistor", eq: "I_B = (4.3 − 2.3) / 200 kΩ = 2 / 200", res: "I_B = 0.01 mA", v: 0.01, u: "mA", lb: "I_B = 10 μA" },
  { hl: ["vc", "r20"], t: "Current down the 20 kΩ", why: "Both ends known: 2.3 V and ground.", rule: "Ohm's law", eq: "I_20k = 2.3 / 20 kΩ", res: "0.115 mA", v: 0.115, u: "mA", lb: "0.115 mA" },
  { hl: ["vc"], t: "Which current is that? KCL at the collector node", why: "Two currents meet at this node and both go down the 20 kΩ: I_C from the transistor and I_B arriving through the 200 kΩ.", rule: "Kirchhoff's current law: I_20k = I_C + I_B", eq: "Strict: I_C = 0.115 − 0.010 = 0.105 mA, β = 10.5. Exam method: I_C ≈ 0.115 mA, β = 11.5", res: "Choose 11.5 (answer d): the only option near either value" }] },

60: { fig: "q60", steps: [
  { hl: ["t"], t: "Identify the transistor", why: "Arrow into the emitter: PNP. Its base is grounded.", rule: "Symbol rule: arrow in = PNP", eq: "PNP, V_B = 0 V", res: "PNP with grounded base", lb: "PNP" },
  { hl: ["base", "t"], t: "Find V_E", why: "In an active PNP the emitter sits one junction drop ABOVE the base.", rule: "PNP active: V_E = V_B + 0.7 V", eq: "V_E = 0 + 0.7", res: "V_E = +0.7 V", v: 0.7, u: "V", lb: "V_E = 0.7 V" },
  { hl: ["vcc", "re"], t: "Emitter current through R_e", why: "Now both ends of R_e are known: +10 V and +0.7 V.", rule: "Ohm's law", eq: "I_E = (10 − 0.7) / 2 kΩ = 9.3 / 2", res: "I_E = 4.65 mA (answer a)", v: 4.65, u: "mA", lb: "I_E = 4.65 mA" }] },

61: { fig: "q60", steps: [
  { hl: ["vcc", "re"], t: "Emitter current (from Q60)", why: "V_E = +0.7 V, so R_e carries (10 − 0.7)/2 kΩ.", rule: "Ohm's law", eq: "I_E = 9.3 / 2", res: "I_E = 4.65 mA", v: 4.65, u: "mA" },
  { hl: ["t", "base"], t: "Split the emitter current", why: "I_E = I_C + I_B and I_C = βI_B, so I_E = (β + 1) I_B.", rule: "KCL + definition of β: I_B = I_E / (β + 1)", eq: "I_B = 4.65 / 101", res: "I_B = 0.046 mA ≈ 0.05 mA (answer a)", v: 0.046, u: "mA", lb: "I_B = 0.046 mA" }] },

62: { fig: "q60", steps: [
  { hl: ["vcc", "re"], t: "Emitter current", why: "From Q60.", rule: "Ohm's law", eq: "I_E = (10 − 0.7)/2 kΩ", res: "I_E = 4.65 mA", v: 4.65, u: "mA" },
  { hl: ["t"], t: "Collector current", why: "The fraction of I_E that reaches the collector is α.", rule: "α = β/(β + 1); I_C = α I_E", eq: "α = 100/101 = 0.990; I_C = 0.990 × 4.65", res: "I_C = 4.60 mA (answer a)", v: 4.6, u: "mA", lb: "I_C = 4.6 mA" },
  { hl: ["rc", "vee"], t: "Check it is really active", why: "If the collector came out above the emitter, the transistor would be saturated and I_C = βI_B would be wrong.", rule: "Ohm's law, then V_EC > 0.2 V", eq: "V_C = −10 + 4.6 × 1 = −5.4 V; V_EC = 0.7 − (−5.4) = 6.1 V", res: "6.1 V > 0.2 V: active ✓" }] },

63: { fig: "q60", steps: [
  { hl: ["base"], t: "The base voltage", why: "The base is wired straight to ground.", rule: "A grounded node is at 0 V", eq: "V_B = 0", res: "V_B = 0 V" },
  { hl: ["t"], t: "PNP: emitter above base", why: "A forward-biased PNP emitter-base junction puts the emitter 0.7 V above the base. (For an NPN it would be 0.7 V below: Q71.)", rule: "PNP active: V_E = V_B + 0.7", eq: "V_E = 0 + 0.7", res: "V_E = +0.7 V (answer d)", v: 0.7, u: "V", lb: "+0.7 V" }] },

64: { fig: "q64", steps: [
  { hl: ["t", "e"], t: "Identify the transistor and V_B", why: "Arrow out: NPN. The emitter is wired to ground, and an active NPN base sits 0.7 V above its emitter.", rule: "NPN active: V_B = V_E + 0.7", eq: "V_E = 0, so V_B = 0.7 V", res: "V_B = 0.7 V", v: 0.7, u: "V", lb: "V_B = 0.7 V" },
  { hl: ["vbb", "rb"], t: "Base current through R_b", why: "R_b has +5 V on one end and the base (0.7 V) on the other.", rule: "Ohm's law", eq: "I_B = (5 − 0.7) / 100 kΩ = 4.3 / 100", res: "I_B = 0.043 mA (answer a)", v: 0.043, u: "mA", lb: "I_B = 43 μA" }] },

65: { fig: "q64", steps: [
  { hl: ["vbb", "rb"], t: "Base current (from Q64)", why: "Needed to get I_C.", rule: "Ohm's law", eq: "I_B = 4.3 / 100 kΩ", res: "I_B = 0.043 mA", v: 0.043, u: "mA" },
  { hl: ["t"], t: "Collector current, assuming active", why: "In the active region the collector current is β times the base current.", rule: "Active region: I_C = β I_B", eq: "I_C = 100 × 0.043", res: "I_C = 4.3 mA", v: 4.3, u: "mA", lb: "I_C = 4.3 mA" },
  { hl: ["vcc", "rc"], t: "Check it is not saturated", why: "I_C = βI_B only holds if V_CE stays above about 0.2 V.", rule: "KVL in the collector loop: V_CE = V_CC − I_C R_C", eq: "V_CE = 10 − 4.3 × 2", res: "V_CE = 1.4 V > 0.2 V: active ✓ (answer a)", v: 1.4, u: "V", lb: "V_CE = 1.4 V" }] },

66: { fig: "q64", steps: [
  { hl: ["rb", "t"], t: "Base and collector currents", why: "From Q64–65.", rule: "Ohm's law; I_C = βI_B", eq: "I_B = 0.043 mA, I_C = 4.3 mA", res: "Both known" },
  { hl: ["t", "e"], t: "Emitter current by KCL", why: "Both I_B and I_C flow into an NPN and leave together through the emitter.", rule: "Kirchhoff's current law: I_E = I_C + I_B", eq: "I_E = 4.3 + 0.043", res: "I_E = 4.343 mA (answer b)", v: 4.343, u: "mA", lb: "I_E = 4.343 mA" }] },

67: { fig: "q64", steps: [
  { hl: ["e"], t: "Look at the emitter wire", why: "The emitter is connected straight to ground, with no resistor in between.", rule: "A node wired to ground is at 0 V", eq: "V_E = 0", res: "V_E = 0 V (answer d). 0.7 V is the base voltage, not the emitter", v: 0, u: "V", lb: "V_E = 0" }] },

68: { fig: "q68", steps: [
  { hl: ["t"], t: "Identify the transistor", why: "Arrow out: NPN. To conduct, its base must be about 0.7 V above its emitter.", rule: "NPN conducts only if V_BE ≈ +0.7 V", eq: "Need V_B − V_E = 0.7 V", res: "Check whether that is possible" },
  { hl: ["base"], t: "The base is grounded", why: "The base wire goes straight to ground.", rule: "Grounded node = 0 V", eq: "V_B = 0 V", res: "V_B = 0", lb: "V_B = 0" },
  { hl: ["e", "re"], t: "Can the emitter reach −0.7 V?", why: "The emitter returns to ground through R_e. There is no negative supply, so no current can pull the emitter below 0 V.", rule: "Ohm's law: V_E = I_E R_e ≥ 0 when I_E ≥ 0", eq: "V_E ≥ 0, so V_BE = V_B − V_E ≤ 0", res: "The B–E junction cannot be forward biased", lb: "V_E ≥ 0" },
  { hl: ["t", "rc", "vcc"], t: "Conclusion", why: "No base current means no collector current: nothing drops across R_c.", rule: "Cutoff: both junctions not forward biased", eq: "I_B = I_C = I_E = 0; V_C = +10 V", res: "Cut off (answer c)" }] },

69: { fig: "q69", steps: [
  { hl: ["vbb", "rb", "t"], t: "Is the base-emitter junction on?", why: "V_BB = 5 V pushes current through R_B into the base; the emitter is grounded. 5 V is far more than the 0.7 V a silicon junction needs.", rule: "A conducting silicon pn junction drops ≈ 0.7 V", eq: "V_BE ≈ 0.7 V", res: "V_BE = 0.7 V (answer b)", v: 0.7, u: "V", lb: "V_BE = 0.7 V" },
  { hl: ["vbb", "rb"], t: "Practice: base current", why: "Not asked, but this is how a full question continues.", rule: "Ohm's law on R_B", eq: "I_B = (5 − 0.7) / 5 kΩ", res: "I_B = 0.86 mA", v: 0.86, u: "mA" },
  { hl: ["t"], t: "Practice: collector current", why: "Assume active.", rule: "I_C = β_DC I_B", eq: "I_C = 25 × 0.86", res: "I_C = 21.5 mA", v: 21.5, u: "mA" },
  { hl: ["vcc", "rc", "vce"], t: "Practice: V_CE", why: "The collector loop: V_CC is shared between R_C and the transistor.", rule: "KVL: V_CE = V_CC − I_C R_C", eq: "V_CE = 20 − 0.0215 × 470 = 20 − 10.1", res: "V_CE = 9.9 V: active ✓", v: 9.9, u: "V", lb: "V_CE = 9.9 V" }] },

70: { fig: "q70", steps: [
  { hl: ["c", "t"], t: "What V_CE = 0.2 V tells you", why: "0.2 V across collector-emitter is V_CE(sat): the transistor is saturated. In saturation I_C is no longer βI_B; it is set by the collector circuit.", rule: "Saturation: V_CE = V_{CE(sat)} ≈ 0.2 V", eq: "V_C = 0.2 V", res: "Saturated: use the collector loop, not β", lb: "0.2 V" },
  { hl: ["vcc", "rc"], t: "Collector loop", why: "The 10 V supply is shared between the 4.7 kΩ and the 0.2 V across the transistor.", rule: "KVL: V_CC = I_C R_C + V_CE", eq: "I_C = (10 − 0.2) / 4.7 kΩ = 9.8 / 4.7", res: "I_C = 2.085 mA (answer b)", v: 2.085, u: "mA", lb: "I_C = 2.085 mA" },
  { hl: ["rb", "vin"], t: "Practice: what input saturates it?", why: "To saturate, the base must supply at least I_C(sat)/β.", rule: "I_B(min) = I_{C(sat)} / β; then Ohm's law on R_B", eq: "I_B = 2.085 / 200 = 10.4 μA; V_IN = 0.7 + 10.4 μA × 1.2 MΩ", res: "V_IN ≥ 13.2 V", v: 13.2, u: "V" }] },

71: { fig: "q71", steps: [
  { hl: ["t"], t: "Identify the transistor", why: "The arrow points OUT of the emitter: an NPN (the answer sheet calls it a PNP, but the symbol shows NPN).", rule: "Symbol rule: arrow out = NPN", eq: "NPN, base grounded", res: "NPN", lb: "NPN" },
  { hl: ["base", "t"], t: "Find V_E", why: "In an active NPN the emitter sits 0.7 V BELOW the base.", rule: "NPN active: V_E = V_B − 0.7", eq: "V_E = 0 − 0.7", res: "V_E = −0.7 V", v: -0.7, u: "V", lb: "V_E = −0.7 V" },
  { hl: ["re", "vee"], t: "Voltage across R_E", why: "R_E runs from the emitter (−0.7 V) down to −15 V.", rule: "Voltage across a resistor = V_top − V_bottom", eq: "−0.7 − (−15)", res: "14.3 V", v: 14.3, u: "V" },
  { hl: ["re"], t: "Choose R_E", why: "We want 4.3 mA through it.", rule: "Design with Ohm's law: R = V / I", eq: "R_E = 14.3 V / 4.3 mA", res: "R_E = 3.33 kΩ (answer b)", v: 3.33, u: "kΩ", lb: "R_E = 3.33 kΩ" }] },

72: { fig: "q71", steps: [
  { hl: ["re"], t: "Emitter current given", why: "The question fixes I_E = 4.3 mA.", rule: "Given", eq: "I_E = 4.3 mA", res: "Known" },
  { hl: ["base", "t"], t: "Base current", why: "I_E = I_C + I_B = (β + 1) I_B.", rule: "KCL + definition of β: I_B = I_E / (β + 1)", eq: "I_B = 4.3 / 101", res: "I_B = 0.043 mA (answer a)", v: 0.0426, u: "mA", lb: "I_B = 0.043 mA" }] },

73: { fig: "q71", steps: [
  { hl: ["vcc", "rc", "c"], t: "What R_C must drop", why: "The top of R_C is at +15 V and you want the collector (its bottom end) at +5 V.", rule: "Voltage across a resistor = V_top − V_bottom", eq: "15 − 5", res: "10 V across R_C", v: 10, u: "V" },
  { hl: ["rc"], t: "Choose R_C", why: "It must carry the 5 mA collector current while dropping 10 V.", rule: "Design with Ohm's law: R = V / I", eq: "R_C = 10 V / 5 mA", res: "R_C = 2 kΩ (answer c)", v: 2, u: "kΩ", lb: "R_C = 2 kΩ" }] },

74: { fig: "q74", steps: [
  { hl: ["t"], t: "Base voltage", why: "NPN with the emitter grounded: the base sits 0.7 V above ground when it conducts.", rule: "NPN active: V_B = V_E + 0.7", eq: "V_B = 0 + 0.7", res: "V_B = 0.7 V", lb: "0.7 V" },
  { hl: ["vccl", "rb", "bwire"], t: "Voltage across R_B", why: "R_B runs from +V_CC (15 V) to the base (0.7 V).", rule: "Voltage across a resistor = V_top − V_bottom", eq: "15 − 0.7", res: "14.3 V", v: 14.3, u: "V" },
  { hl: ["rb"], t: "Choose R_B", why: "It must carry the wanted base current, 0.0715 mA.", rule: "Design with Ohm's law: R = V / I", eq: "R_B = 14.3 V / 0.0715 mA", res: "R_B = 200 kΩ (answer a)", v: 200, u: "kΩ", lb: "R_B = 200 kΩ" },
  { hl: ["rc", "ic"], t: "Bonus: the collector current", why: "Active region.", rule: "I_C = β I_B", eq: "I_C = 100 × 0.0715", res: "I_C = 7.15 mA", v: 7.15, u: "mA" }] },

75: { fig: "bridge", steps: [
  { hl: ["tr", "plus", "minus"], t: "Start at the transformer secondary", why: "The + and − marks show this half-cycle's polarity. Current leaves the + end, must go through the load and return to the − end, passing diodes only from anode (triangle) to cathode (bar).", rule: "Diode rule: current flows only along the arrow (anode → cathode)", eq: "+ end: top wire → top corner of the bridge", res: "Follow the current from the top corner" },
  { hl: ["plus", "d1", "d2"], t: "Top corner: which diode can it leave by?", why: "Two diodes meet here. D_1's bar (cathode) touches this corner, so current cannot leave through D_1. D_2's triangle (anode) is at this corner, so it can.", rule: "Diode rule: anode → cathode only", eq: "D_1 blocks; D_2 conducts", res: "D_2 ON", lb: "D_2 ON" },
  { hl: ["d2", "out", "c1", "r1", "d5", "rl"], t: "Through the load", why: "D_2 delivers the current to the right-hand corner, the + output. It flows through C_1 and R_1, the Zener and the load.", rule: "The current path continues through the output circuit", eq: "Right corner → C_1 / R_1 / D_5 / R_L", res: "Down to the ground rail" },
  { hl: ["gnd", "left"], t: "Back along the ground rail", why: "The ground rail connects back to the LEFT corner of the bridge.", rule: "Follow the wire", eq: "Ground rail → left corner", res: "Now at the left corner" },
  { hl: ["left", "d3", "bottom", "minus"], t: "Left corner: which diode leads to the − end?", why: "From the left corner, D_3 points down towards the bottom corner, and the bottom corner is wired to the − end of the secondary. D_1 would point back to the top (+) corner, against the current.", rule: "Diode rule: anode → cathode only", eq: "Left corner → D_3 → bottom corner → − end", res: "D_3 ON", lb: "D_3 ON" },
  { hl: ["d2", "d3"], t: "Answer", why: "Two diodes on opposite sides of the bridge conduct together. On the next half-cycle the other pair (D_4 and D_1) takes over.", rule: "Conclusion", eq: "D_2 and D_3", res: "Answer (b)" }] },

76: { fig: "bridge", steps: [
  { hl: ["d2", "d3"], t: "One half-cycle", why: "From Q75: with the polarity shown, D_2 and D_3 carry the current through the load.", rule: "Bridge rule: one pair per half-cycle", eq: "+ half: D_2, D_3", res: "Load current flows one way", lb: "half 1" },
  { hl: ["d1", "d4"], t: "The other half-cycle", why: "When the secondary reverses, D_4 and D_1 conduct, and the current goes through the load in the SAME direction.", rule: "Bridge rule", eq: "− half: D_4, D_1", res: "Same load direction", lb: "half 2" },
  { hl: ["rl"], t: "Answer", why: "Both halves of the sine wave drive the load.", rule: "Definition: full-wave = uses both halves", eq: "Both half-cycles used", res: "Answer (c)" }] },

77: { fig: "bridge", steps: [
  { hl: ["out", "c1"], t: "Where C_1 sits", why: "C_1 is connected straight across the bridge output.", rule: "Reservoir capacitor: charges to each peak, supplies the load between peaks", eq: "Pulsating DC in → smoothed DC with ripple out", res: "Its job is to filter (answer b)", lb: "filter" },
  { hl: ["r1", "d5"], t: "Not the regulator", why: "Holding the voltage constant is the Zener's job (Q78). Storing charge is how C_1 filters, not its function.", rule: "Block diagram: rectifier → filter → regulator", eq: "C_1 = filter; R_1 + D_5 = regulator", res: "(b)" }] },

78: { fig: "bridge", steps: [
  { hl: ["d5", "rl"], t: "The Zener is in parallel with the load", why: "D_5 is reverse biased in breakdown, where its voltage stays at 12 V over a wide range of current. Anything in parallel with it gets the same 12 V.", rule: "Zener in breakdown: V = V_Z (≈ constant)", eq: "V_L = V_Z = 12 V", res: "Constant 12 V across R_L", lb: "12 V" },
  { hl: ["r1"], t: "R_1 drops the excess", why: "The capacitor voltage is above 12 V; the difference appears across R_1.", rule: "Ohm's law: I_R = (V_C1 − V_Z) / R_1", eq: "I_Z = I_R − I_L", res: "If the load takes more current, the Zener takes less, and V_L stays at 12 V" },
  { hl: ["d5"], t: "Answer", why: "Constant voltage despite changes in current.", rule: "Conclusion", eq: "V_L = 12 V", res: "Answer (b)" }] },

79: { fig: "wave", steps: [
  { hl: ["C"], t: "What a bridge outputs", why: "Every half-cycle becomes a positive hump (Q75–76), so the humps sit back to back with no gaps: full-wave pulsating DC at twice the mains frequency.", rule: "Full-wave rectifier output", eq: "Back-to-back humps", res: "Waveform C", lb: "bridge output" },
  { hl: ["B"], t: "Not B", why: "Humps with gaps between them: only one half-cycle is used.", rule: "Half-wave rectifier output", eq: "Gaps", res: "Half-wave, so not this circuit" },
  { hl: ["A", "D"], t: "Not A or D", why: "A is smoothed (after the capacitor); D is flat DC (after the Zener).", rule: "Filter and regulator outputs", eq: "A = after C_1; D = after D_5", res: "Answer (c)" }] },

80: { fig: "wave", steps: [
  { hl: ["A"], t: "What the capacitor does to the humps", why: "C_1 charges to each peak, then discharges slowly through the load until the next hump tops it up: DC with a small sawtooth ripple.", rule: "Capacitor-input filter: charge near peaks, discharge between", eq: "DC + ripple", res: "Waveform A (answer a)", lb: "after C_1" },
  { hl: ["C", "D"], t: "Not C or D", why: "C is the bridge output before smoothing (Q79). D, perfectly flat, needs the Zener regulator too.", rule: "Rectifier → filter → regulator", eq: "C before C_1; D after D_5", res: "(a)" }] }
};
