/* CSM 251 end-of-semester course: the teaching lessons.
   Built from the lecture notes in the Electronics folder:
     Basic semiconductor theory2022std-1.pdf, The diode2025 (1).pdf, ELECTRO3-Rectifier_circuits.pdf
   and the PHY251 study pack. BJT lessons follow the past paper (Q37-74), which spends 38 of 80 questions on BJTs.

   LESSONS fields: id, unit, name, short, mins, prereq [ids], summary, goals [], body (HTML),
   formulas [[name, formula, note]], mistakes [], recall [[prompt with ____, answer]],
   check [{q, o[4], a, s}], qs [past-paper question numbers], drills [drill ids].
   In body: {{img:name|caption}} shows a diagram from source/diagrams, {{svg:name}} a drawn figure. */

var UNITS = [
  { id: "A", name: "Semiconductor physics", note: "From the semiconductor-theory lectures. Midsem material, still examined at the end of semester." },
  { id: "B", name: "Diodes", note: "From the diode lectures. Midsem material, still examined at the end of semester." },
  { id: "C", name: "DC power supplies: rectifiers, filters and regulators", note: "New since the midsem (the rectifier lecture notes)." },
  { id: "D", name: "Bipolar junction transistors", note: "Not in your notes folder yet, but 38 of the 80 past-paper questions are on BJTs. Learn it unless your lecturer says it is out." }
];

var LESSONS = [
/* =========================== UNIT A =========================== */
{ id: "bands", unit: "A", name: "Atoms, bonds and energy bands", short: "Energy bands", mins: 25, prereq: [],
  summary: "Why semiconductors are special: valence electrons, covalent bonds, energy bands and the band gap.",
  goals: ["Describe the silicon crystal: four valence electrons, four covalent bonds", "Explain how discrete levels become the valence and conduction bands", "Compare insulators, semiconductors and conductors using the band gap", "Explain why a semiconductor is an insulator at 0 K"],
  body: `
<p>Diodes, transistors and integrated circuits all do one job: they <b>control current and voltage</b> (rectify, switch, amplify, regulate). They can do it because a semiconductor's conductivity is not fixed. Impurities, temperature and light all change it. This lesson builds the picture every later lesson uses: <b>energy bands</b>.</p>
<h3>1. Atoms, valence electrons and covalent bonds</h3>
<ul>
<li>An atom is a nucleus (protons and neutrons) with electrons in shells. The outermost shell is the <b>valence shell</b>; its electrons are the <b>valence electrons</b>, the ones that bond and conduct.</li>
<li>Silicon (14 electrons: 2, 8, 4) and germanium (32 electrons: 2, 8, 18, 4) are <b>group IV</b> elements with <b>four valence electrons</b>. They are called <b>tetravalent</b>.</li>
<li>In the crystal each Si atom shares one electron with each of its <b>four nearest neighbours</b>. A shared pair is a <b>covalent bond</b>. Every atom then has 8 shared electrons around it, which is stable.</li>
</ul>
{{svg:lattice}}
<h3>2. From energy levels to energy bands</h3>
<p>An isolated atom has <b>discrete</b> energy levels. A silicon crystal packs about 5 × 10<sup>22</sup> atoms into each cm³. With the atoms this close, every level splits into so many closely spaced levels that they form a continuous <b>band</b>.</p>
<ul>
<li><b>Valence band</b>: the energies of electrons held in covalent bonds. Its top edge is E<sub>V</sub>.</li>
<li><b>Conduction band</b>: higher energies. An electron here is free to move through the crystal and carry current. Its bottom edge is E<sub>C</sub>.</li>
<li><b>Band gap</b> E<sub>g</sub> = E<sub>C</sub> − E<sub>V</sub>: a <b>forbidden</b> range with <b>no allowed states</b>. To jump across, an electron must gain at least E<sub>g</sub>, from heat (thermal excitation) or light (photon excitation).</li>
</ul>
{{svg:bands}}
<table class="tbl"><tr><th>Material</th><th>Band gap</th><th>Result</th></tr>
<tr><td>Insulator</td><td>Large (several eV)</td><td>Electrons cannot reach the conduction band, so no current flows</td></tr>
<tr><td>Semiconductor</td><td>Moderate, about 1 eV (Si ≈ 1.1 eV, Ge ≈ 0.67 eV)</td><td>A few electrons cross, leaving holes: a small current that we can control</td></tr>
<tr><td>Conductor (metal)</td><td>Very small or none (the bands overlap)</td><td>Electrons move freely: a large current</td></tr></table>
<p class="small muted">The slides quote Si = 1.1 eV in one place and Si = 1.2 eV, Ge = 0.76 eV in another (those are values near 0 K). In an exam, use the value the question gives.</p>
<p>The <b>electron-volt</b> (eV) is the energy an electron gains moving through 1 V: <b>1 eV = 1.602 × 10<sup>−19</sup> J</b>.</p>
<div class="ex"><b>Worked example.</b> Express the silicon band gap in joules.<br>E<sub>g</sub> = 1.1 eV × 1.602 × 10<sup>−19</sup> J/eV = <b>1.76 × 10<sup>−19</sup> J</b>.</div>
<h3>3. What happens at 0 K</h3>
<p>At absolute zero every bond is intact. The valence band is <b>completely full</b> and the conduction band is <b>completely empty</b>. A full band cannot carry current, because no electron has an empty state to move into. So at 0 K a semiconductor is an <b>insulator</b>. Conduction needs electrons in the conduction band (and the holes they leave in the valence band). This is exactly Q1 of the past paper.</p>
<h3>4. Semiconductor materials</h3>
<p><b>Elemental:</b> silicon (by far the most used) and germanium. <b>Compound:</b> GaAs, GaP, AlAs, AlP and InP (used for LEDs and high-speed devices).</p>`,
  formulas: [["Band gap", "E<sub>g</sub> = E<sub>C</sub> − E<sub>V</sub>", "Si ≈ 1.1 eV, Ge ≈ 0.67 eV at room temperature"], ["Electron-volt", "1 eV = 1.602 × 10<sup>−19</sup> J", "Energy gained by one electron through 1 V"]],
  mistakes: ["Saying valence electrons can move freely at 0 K. A full band cannot conduct.", "Thinking the band gap has a few allowed states in a pure crystal. It has none; dopant levels only appear after doping.", "Mixing up the valence <i>shell</i> of one atom with the valence <i>band</i> of the crystal."],
  recall: [["Silicon and germanium have ____ valence electrons and belong to group ____.", "four; IV"], ["A bond in which two atoms share a pair of electrons is a ____ bond.", "covalent"], ["When atoms form a crystal, their discrete energy levels broaden into ____.", "energy bands"], ["The forbidden range between the valence and conduction bands is the ____.", "band gap (energy gap)"], ["1 eV = ____ J.", "1.602 × 10⁻¹⁹"], ["At 0 K a semiconductor behaves as an ____.", "insulator"]],
  check: [
    { q: "Which type of material has the largest band gap?", o: ["Conductor", "Semiconductor", "Insulator", "All are equal"], a: "c", s: "Insulators have a large gap, semiconductors about 1 eV, conductors little or none." },
    { q: "At 0 K the electrons of a silicon crystal:", o: ["Fill the valence band completely and cannot conduct", "Are mostly in the conduction band", "Move freely under an applied field", "Are all in the band gap"], a: "a", s: "No bonds are broken at 0 K: a full valence band and an empty conduction band, so no conduction." },
    { q: "The band gap of silicon at room temperature is about:", o: ["0.026 eV", "0.67 eV", "1.1 eV", "5 eV"], a: "c", s: "Si ≈ 1.1 eV. 0.67 eV is germanium; 0.026 eV is kT at room temperature." },
    { q: "Each atom in a silicon crystal forms covalent bonds with:", o: ["Two neighbours", "Four neighbours", "Five neighbours", "Eight neighbours"], a: "b", s: "Four valence electrons, one shared with each of four nearest neighbours (8 shared electrons in total)." }],
  qs: [1, 11], drills: [] },

{ id: "intrinsic", unit: "A", name: "Intrinsic semiconductors, carriers and temperature", short: "Intrinsic material", mins: 25, prereq: ["bands"],
  summary: "Electron-hole pairs, generation and recombination, n = p = nᵢ, and why resistance falls as temperature rises.",
  goals: ["Explain thermal generation, recombination and what a hole is", "Use n = p = nᵢ and the nᵢ formula", "Explain the negative temperature coefficient", "State which way electrons and holes drift in a field"],
  body: `
<p>An <b>intrinsic</b> semiconductor is a <b>pure</b> one that has not been doped, such as pure silicon.</p>
<h3>1. Generation, recombination and holes</h3>
<ul>
<li>At room temperature, thermal energy breaks some covalent bonds. Each broken bond frees one electron into the conduction band and leaves one vacancy in the valence band. The vacancy is a <b>hole</b>. Together they are an <b>electron-hole pair</b>. This is <b>generation</b>.</li>
<li>A free electron that meets a hole drops back into the bond and both disappear. This is <b>recombination</b>.</li>
<li>At <b>thermal equilibrium</b> the generation rate equals the recombination rate, so the numbers of carriers stay constant.</li>
<li>A hole <b>moves</b> when a neighbouring bonded electron jumps into it: the vacancy shifts the other way. It behaves like a <b>positive</b> charge carrier.</li>
</ul>
<div class="note"><b>Picture it.</b> A hole is an empty seat in a full row. When the person next to it slides over, the empty seat moves the opposite way.</div>
<h3>2. Carrier concentration</h3>
<p>Every generated electron comes with a hole, so in intrinsic material <b>n = p = n<sub>i</sub></b>, the <b>intrinsic carrier concentration</b>. It depends strongly on temperature and on the band gap:</p>
<div class="eq">n<sub>i</sub> = B T<sup>3/2</sup> exp(−E<sub>g</sub> / 2kT)</div>
<p>B is a material constant (≈ 5.2 × 10<sup>15</sup> cm<sup>−3</sup>K<sup>−3/2</sup> for Si), T is in <b>kelvin</b>, and k = 8.62 × 10<sup>−5</sup> eV/K so that E<sub>g</sub>/kT has no units. For silicon the slides give n<sub>i</sub> ≈ 1.08 × 10<sup>10</sup> cm<sup>−3</sup> at 300 K (1.5 × 10<sup>10</sup> is also widely used) and 1.54 × 10<sup>15</sup> cm<sup>−3</sup> at 600 K.</p>
<div class="ex"><b>Worked example (from the diode notes).</b> Find n<sub>i</sub> for silicon at 400 K, with B = 5.23 × 10<sup>15</sup> and E<sub>g</sub> = 1.1 eV.<ol class="steps">
<li>kT = 86 × 10<sup>−6</sup> × 400 = 0.0344 eV, so 2kT = 0.0688 eV.</li>
<li>E<sub>g</sub>/2kT = 1.1 / 0.0688 = 15.99, and e<sup>−15.99</sup> = 1.14 × 10<sup>−7</sup>.</li>
<li>T<sup>3/2</sup> = 400<sup>1.5</sup> = 8000.</li>
<li>n<sub>i</sub> = 5.23 × 10<sup>15</sup> × 8000 × 1.14 × 10<sup>−7</sup> = <b>4.76 × 10<sup>12</sup> cm<sup>−3</sup></b>.</li></ol></div>
<p>Compare 10<sup>10</sup> carriers with 5 × 10<sup>22</sup> atoms per cm³: only about one bond in 10<sup>12</sup> is broken at room temperature. Pure silicon carries very little current, which is why we dope it (next lesson).</p>
<h3>3. Temperature: a negative temperature coefficient</h3>
<p>Heating gives more electrons enough energy to cross the gap, so n<sub>i</sub> rises steeply and the <b>resistance falls</b>. Resistance that falls as temperature rises is a <b>negative temperature coefficient</b> (NTC). Metals are the opposite (positive coefficient).</p>
<h3>4. Moving in an electric field</h3>
<p>Electrons are negative, so they drift <b>against</b> the field. Holes are positive, so they drift <b>with</b> the field. Both give conventional current in the direction of the field. Electrons are more mobile than holes: μ<sub>n</sub> ≈ 1350 and μ<sub>p</sub> ≈ 480 cm²/V·s in Si. The conductivity is</p>
<div class="eq">σ = q (n μ<sub>n</sub> + p μ<sub>p</sub>)</div>`,
  formulas: [["Intrinsic material", "n = p = n<sub>i</sub>", ""], ["Intrinsic concentration", "n<sub>i</sub> = B T<sup>3/2</sup> exp(−E<sub>g</sub>/2kT)", "T in kelvin; k = 8.62 × 10<sup>−5</sup> eV/K"], ["Conductivity", "σ = q(nμ<sub>n</sub> + pμ<sub>p</sub>)", "μ<sub>n</sub> &gt; μ<sub>p</sub>"]],
  mistakes: ["Saying holes drift against the field. Holes are positive: they move with the field (Q5).", "Using °C in the n<sub>i</sub> formula. T must be in kelvin.", "Saying semiconductor resistance rises with temperature. It falls (negative coefficient, Q9)."],
  recall: [["A pure, undoped semiconductor is called ____.", "intrinsic"], ["Creating free electrons and holes is ____; their disappearance is ____.", "generation; recombination"], ["In intrinsic material n = p = ____.", "nᵢ"], ["At thermal equilibrium the generation rate ____ the recombination rate.", "equals"], ["Semiconductors have a ____ temperature coefficient of resistance.", "negative"], ["In an electric field holes drift ____ the field and electrons drift ____ it.", "with (along); against (opposite to)"]],
  check: [
    { q: "In intrinsic silicon at room temperature:", o: ["n &gt; p", "n &lt; p", "n = p = nᵢ", "n = p = 0"], a: "c", s: "Each broken bond gives one electron and one hole." },
    { q: "As the temperature of a semiconductor rises, its resistance:", o: ["Rises", "Falls", "Stays the same", "Becomes infinite"], a: "b", s: "More bonds break, more carriers, lower resistance: a negative temperature coefficient." },
    { q: "An electric field points to the left inside a semiconductor. Holes drift:", o: ["To the left", "To the right", "Up", "They do not drift"], a: "a", s: "Holes are positive, so they move in the direction of the field." },
    { q: "In the formula nᵢ = B T<sup>3/2</sup> exp(−E<sub>g</sub>/2kT), T must be in:", o: ["°C", "kelvin", "eV", "volts"], a: "b", s: "Absolute temperature, in kelvin." }],
  qs: [5, 9], drills: ["ni"] },

{ id: "doping", unit: "A", name: "Doping: n-type and p-type semiconductors", short: "Doping", mins: 35, prereq: ["intrinsic"],
  summary: "Donors and acceptors, majority and minority carriers, donor/acceptor energy levels and the mass-action law np = nᵢ².",
  goals: ["Explain donor (group V) and acceptor (group III) doping", "Name majority and minority carriers in each type", "Place E<sub>D</sub> and E<sub>A</sub> on the band diagram", "Use np = nᵢ² to find minority-carrier concentrations"],
  body: `
<p><b>Doping</b> is the controlled addition of a very small amount of impurity to a pure semiconductor to change its conductivity. Silicon has about 5 × 10<sup>22</sup> atoms/cm³; typical doping is only about 10<sup>15</sup> atoms/cm³ (roughly one impurity per 10<sup>7</sup> atoms), yet it raises the conductivity enormously. Doped material is called <b>extrinsic</b>.</p>
<p>The impurity atom <b>replaces</b> a silicon atom in the lattice (it is <b>substitutional</b>). The <b>crystal structure does not change</b>; the <b>electronic structure</b> does (new energy levels, extra carriers). Q2 tests exactly this.</p>
{{svg:dopants}}
<h3>1. n-type: donor doping</h3>
<ul>
<li>Add a <b>group V (pentavalent)</b> impurity: phosphorus (P), arsenic (As) or antimony (Sb).</li>
<li>Four of its five valence electrons bond with neighbouring Si atoms. The <b>fifth</b> is only weakly held and is easily freed. The impurity <b>donates</b> an electron, so it is a <b>donor</b>, and it becomes a fixed <b>positive ion</b>.</li>
<li>Its electron sits at the <b>donor level E<sub>D</sub></b>, just <b>below E<sub>C</sub></b> (about 0.045 eV for phosphorus). kT ≈ 0.026 eV at room temperature, so almost every donor is ionised.</li>
<li><b>Majority carriers: electrons. Minority carriers: holes.</b></li>
</ul>
<h3>2. p-type: acceptor doping</h3>
<ul>
<li>Add a <b>group III (trivalent)</b> impurity: boron (B), aluminium (Al), gallium (Ga) or indium (In).</li>
<li>It has only three valence electrons for four bonds, leaving an <b>incomplete bond</b>. It can <b>accept</b> an electron, so it is an <b>acceptor</b>; once it does, it is a fixed <b>negative ion</b>.</li>
<li>The empty state is the <b>acceptor level E<sub>A</sub></b>, just <b>above E<sub>V</sub></b> (about 0.044 eV for boron). Valence electrons jump up into it easily, <b>completing</b> the bond and leaving a <b>hole</b> in the valence band.</li>
<li><b>Majority carriers: holes. Minority carriers: electrons.</b></li>
</ul>
{{svg:levels}}
<div class="flag"><b>Still neutral.</b> Doped material is <b>electrically neutral</b>. Every free electron in n-type is balanced by a fixed positive donor ion; every hole in p-type by a fixed negative acceptor ion. “n” and “p” name the majority carrier, not the net charge (Q6).</div>
<table class="tbl"><tr><th></th><th>n-type</th><th>p-type</th></tr>
<tr><td>Impurity</td><td>Group V, pentavalent (P, As, Sb)</td><td>Group III, trivalent (B, Al, Ga, In)</td></tr>
<tr><td>Name</td><td>Donor (gives an electron)</td><td>Acceptor (takes an electron, makes a hole)</td></tr>
<tr><td>Energy level</td><td>E<sub>D</sub> just below E<sub>C</sub></td><td>E<sub>A</sub> just above E<sub>V</sub></td></tr>
<tr><td>Fixed ion left behind</td><td>Positive</td><td>Negative</td></tr>
<tr><td>Majority / minority</td><td>Electrons / holes</td><td>Holes / electrons</td></tr></table>
<h3>3. How many carriers? The mass-action law</h3>
<p>In thermal equilibrium the product of the electron and hole concentrations is fixed, whatever the doping:</p>
<div class="eq">n p = n<sub>i</sub><sup>2</sup></div>
<ul><li>n-type (donor concentration N<sub>D</sub>): majority <b>n ≈ N<sub>D</sub></b>, minority <b>p ≈ n<sub>i</sub>²/N<sub>D</sub></b>.</li>
<li>p-type (acceptor concentration N<sub>A</sub>): majority <b>p ≈ N<sub>A</sub></b>, minority <b>n ≈ n<sub>i</sub>²/N<sub>A</sub></b>.</li></ul>
<p>Adding electrons does not just add carriers; it also <b>suppresses</b> the holes (more recombination).</p>
<div class="ex"><b>Worked example.</b> Silicon is doped with N<sub>D</sub> = 10<sup>16</sup> cm<sup>−3</sup>; n<sub>i</sub> = 1.5 × 10<sup>10</sup> cm<sup>−3</sup>.<ol class="steps">
<li>Majority electrons: n ≈ N<sub>D</sub> = <b>10<sup>16</sup> cm<sup>−3</sup></b>.</li>
<li>Minority holes: p = n<sub>i</sub>²/N<sub>D</sub> = (2.25 × 10<sup>20</sup>) / 10<sup>16</sup> = <b>2.25 × 10<sup>4</sup> cm<sup>−3</sup></b>.</li>
<li>Electrons outnumber holes by about 4 × 10<sup>11</sup> to 1.</li></ol></div>
<h3>4. Temperature and doped material</h3>
<p>The <b>majority</b> concentration is set by the doping, almost independent of temperature. The <b>minority</b> concentration (n<sub>i</sub>²/N) rises steeply with temperature. If the material is heated enough, n<sub>i</sub> overtakes the doping and it behaves like intrinsic material again.</p>`,
  formulas: [["Mass-action law", "n p = n<sub>i</sub><sup>2</sup>", "Holds in thermal equilibrium"], ["n-type", "n ≈ N<sub>D</sub>; p ≈ n<sub>i</sub><sup>2</sup>/N<sub>D</sub>", ""], ["p-type", "p ≈ N<sub>A</sub>; n ≈ n<sub>i</sub><sup>2</sup>/N<sub>A</sub>", ""], ["Dopant levels (Si)", "E<sub>C</sub> − E<sub>D</sub> ≈ 0.045 eV (P); E<sub>A</sub> − E<sub>V</sub> ≈ 0.044 eV (B)", "The past paper's Q8 marks 0.025 eV"]],
  mistakes: ["Calling p-type material positively charged. It is neutral (Q6).", "Saying doping changes the crystal structure. Only the electronic structure changes (Q2).", "Saying acceptors “break” bonds. Valence electrons move up to <i>complete</i> the acceptor's bond, leaving a hole (Q7).", "Forgetting to square nᵢ in p = nᵢ²/N<sub>D</sub>."],
  recall: [["A doped semiconductor is called ____.", "extrinsic"], ["n-type silicon is made with group ____ (____valent) impurities such as phosphorus.", "V; penta"], ["p-type silicon is made with group ____ (____valent) impurities such as boron.", "III; tri"], ["Majority carriers in n-type are ____; minority carriers are ____.", "electrons; holes"], ["The donor level lies just ____ E_C; the acceptor level lies just ____ E_V.", "below; above"], ["The mass-action law: n p = ____.", "nᵢ²"], ["Overall, doped material is electrically ____.", "neutral"]],
  check: [
    { q: "Which impurity makes silicon p-type?", o: ["Phosphorus", "Arsenic", "Boron", "Antimony"], a: "c", s: "Boron is group III (trivalent): an acceptor." },
    { q: "Silicon is doped with N<sub>D</sub> = 10<sup>17</sup> cm<sup>−3</sup>, nᵢ = 1.5 × 10<sup>10</sup> cm<sup>−3</sup>. The hole concentration is:", o: ["2.25 × 10<sup>3</sup> cm<sup>−3</sup>", "1.5 × 10<sup>10</sup> cm<sup>−3</sup>", "10<sup>17</sup> cm<sup>−3</sup>", "1.5 × 10<sup>−7</sup> cm<sup>−3</sup>"], a: "a", s: "p = nᵢ²/N<sub>D</sub> = 2.25 × 10<sup>20</sup> / 10<sup>17</sup> = 2.25 × 10<sup>3</sup> cm<sup>−3</sup>." },
    { q: "The majority-carrier concentration in a doped semiconductor depends mainly on:", o: ["Temperature", "The doping level", "The band gap only", "The applied voltage"], a: "b", s: "Majority carriers ≈ N<sub>D</sub> or N<sub>A</sub>; the minority carriers are the temperature-sensitive ones." },
    { q: "In n-type silicon, the fixed ions left behind by the donors are:", o: ["Positive", "Negative", "Neutral", "Holes"], a: "a", s: "A donor that has given away its electron is a positive ion." }],
  qs: [2, 3, 6, 7, 8, 10], drills: ["carriers"] },

{ id: "drift", unit: "A", name: "Drift and diffusion currents", short: "Drift and diffusion", mins: 15, prereq: ["doping"],
  summary: "The two ways carriers move: drift (pushed by an electric field) and diffusion (spreading from high to low concentration).",
  goals: ["Define drift and diffusion current", "Give the drift directions of electrons and holes", "Explain mobility and drift velocity"],
  body: `
<p>Current is moving charge. In a semiconductor the charges are <b>carriers</b>: negative electrons and positive holes. They move by two processes.</p>
<h3>1. Drift: caused by an electric field</h3>
<ul>
<li>An electric field E pushes on charges. <b>Holes</b> drift <b>with</b> the field; <b>electrons</b> drift <b>against</b> it.</li>
<li>Both produce conventional current in the direction of E.</li>
<li>Average drift velocity is proportional to the field: <b>v<sub>d</sub> = μE</b>, where μ is the <b>mobility</b> (cm²/V·s). Electrons are faster: μ<sub>n</sub> ≈ 1350, μ<sub>p</sub> ≈ 480 cm²/V·s in Si.</li>
</ul>
<div class="ex"><b>Worked example.</b> A field of 100 V/cm acts on electrons in Si (μ<sub>n</sub> = 1350 cm²/V·s): v<sub>d</sub> = 1350 × 100 = <b>1.35 × 10<sup>5</sup> cm/s</b>. Holes in the same field: 480 × 100 = 4.8 × 10<sup>4</sup> cm/s.</div>
<h3>2. Diffusion: caused by a concentration difference</h3>
<ul>
<li>Carriers in random thermal motion spread from where they are <b>crowded</b> to where they are <b>scarce</b>, like perfume spreading through a room. No field is needed.</li>
<li>The resulting current is the <b>diffusion current</b>. It flows whenever the concentration is <b>non-uniform</b>, for example across a p–n junction.</li>
</ul>
<table class="tbl"><tr><th>Drift</th><th>Diffusion</th></tr>
<tr><td>Cause: an electric field</td><td>Cause: a concentration gradient</td></tr>
<tr><td>Holes along E, electrons against E</td><td>Both spread from high to low concentration</td></tr>
<tr><td>In a p–n junction: carried by minority carriers swept by the depletion field</td><td>In a p–n junction: carried by majority carriers crossing the junction</td></tr></table>
<div class="note"><b>Picture it.</b> Drift is people on a moving walkway (the field carries them). Diffusion is a crowd thinning out into an empty hall.</div>`,
  formulas: [["Drift velocity", "v<sub>d</sub> = μE", "μ<sub>n</sub> ≈ 1350, μ<sub>p</sub> ≈ 480 cm²/V·s (Si)"], ["Drift current density", "J = q(nμ<sub>n</sub> + pμ<sub>p</sub>)E = σE", ""]],
  mistakes: ["Calling the concentration-driven current “drift”. That is diffusion (Q12).", "Calling drift velocity a current (Q12 option c)."],
  recall: [["Carrier movement caused by an electric field is ____.", "drift"], ["Carrier movement from high to low concentration is ____.", "diffusion"], ["Electrons drift ____ the field; holes drift ____ it.", "against (opposite to); with (along)"], ["v_d = μE, where μ is the ____.", "mobility"]],
  check: [
    { q: "Diffusion current is caused by:", o: ["An electric field", "A difference in carrier concentration", "A magnetic field", "Recombination"], a: "b", s: "Diffusion: carriers spread from high to low concentration." },
    { q: "Electrons in a field that points east drift:", o: ["East", "West", "North", "They do not move"], a: "b", s: "Negative charges move against the field." },
    { q: "Why do electrons in Si drift faster than holes in the same field?", o: ["Electrons have a higher mobility", "Electrons carry more charge", "Holes are heavier atoms", "Holes do not drift"], a: "a", s: "μ<sub>n</sub> ≈ 1350 vs μ<sub>p</sub> ≈ 480 cm²/V·s, and v<sub>d</sub> = μE." }],
  qs: [12], drills: [] },

{ id: "junction", unit: "A", name: "The p–n junction at equilibrium", short: "p–n junction", mins: 35, prereq: ["drift"],
  summary: "How the depletion region and barrier form, the balance of drift and diffusion, and the built-in potential V<sub>bi</sub> = V<sub>T</sub> ln(N<sub>A</sub>N<sub>D</sub>/nᵢ²).",
  goals: ["Describe the four stages of junction formation", "Explain what the depletion (space-charge) region contains", "State the directions of the drift and diffusion currents", "Calculate the thermal voltage and the built-in potential"],
  body: `
<p>Join p-type and n-type silicon in one crystal and you get a <b>p–n junction</b>, the heart of every diode and transistor. With no external connection (open circuit) four things happen in order.</p>
<ol class="steps">
<li><b>Diffusion.</b> The n side is full of electrons and the p side full of holes. Electrons diffuse n → p and holes diffuse p → n.</li>
<li><b>Space charge.</b> Near the junction they recombine. That leaves the dopant ions <b>uncovered</b>: fixed <b>positive donor ions</b> on the n side and fixed <b>negative acceptor ions</b> on the p side. This layer, emptied of mobile carriers, is the <b>depletion region</b>, also called the <b>space-charge region</b>.</li>
<li><b>Field and drift.</b> The bound charges set up an electric field pointing from n to p. It <b>opposes further diffusion</b> of majority carriers and <b>sweeps minority carriers</b> across the junction (drift).</li>
<li><b>Equilibrium.</b> The diffusion current and the drift current become <b>equal and opposite</b>, so the net current is <b>zero</b>.</li>
</ol>
{{svg:junction}}
<h3>Directions to remember</h3>
<ul>
<li><b>Diffusion current</b> (majority carriers): conventional direction <b>p → n</b>.</li>
<li><b>Drift current</b> (minority carriers swept by the field): conventional direction <b>n → p</b> (your slide 125: “the direction of drift current is from n side to p side”).</li>
<li>The drift current (called I<sub>S</sub>) is carried by <b>thermally generated</b> minority carriers, so it depends <b>strongly on temperature</b>. It is <b>independent of the barrier voltage</b>: every minority carrier that reaches the edge is swept across, however big the field. (These facts settle Q13.)</li>
<li>The charge in the depletion region belongs to the <b>bound ions</b>, not to a current (Q4).</li>
<li>Equal and opposite charge on the two sides means the depletion region reaches <b>further into the more lightly doped side</b>.</li>
</ul>
<h3>The built-in potential</h3>
<p>The field corresponds to a potential difference across the depletion region: the <b>built-in potential</b> (barrier potential) V<sub>bi</sub> or V<sub>0</sub>. For silicon it is roughly 0.6–0.9 V.</p>
<div class="eq">V<sub>bi</sub> = V<sub>T</sub> ln( N<sub>A</sub>N<sub>D</sub> / n<sub>i</sub><sup>2</sup> ),    V<sub>T</sub> = kT/q</div>
<p>V<sub>T</sub> is the <b>thermal voltage</b>: k = 1.38 × 10<sup>−23</sup> J/K, q = 1.6 × 10<sup>−19</sup> C, so V<sub>T</sub> ≈ 0.026 V at 300 K. (With k in eV/K, V<sub>T</sub> in volts is simply kT: 86 × 10<sup>−6</sup> × T.)</p>
<div class="ex"><b>Example 1 (diode notes).</b> Si junction at 300 K, N<sub>A</sub> = 10<sup>16</sup>, N<sub>D</sub> = 10<sup>17</sup> cm<sup>−3</sup>, n<sub>i</sub> = 1.5 × 10<sup>10</sup> cm<sup>−3</sup>.<ol class="steps">
<li>N<sub>A</sub>N<sub>D</sub> / n<sub>i</sub>² = 10<sup>33</sup> / 2.25 × 10<sup>20</sup> = 4.44 × 10<sup>12</sup>.</li>
<li>ln(4.44 × 10<sup>12</sup>) = 29.12.</li>
<li>V<sub>bi</sub> = 0.026 × 29.12 = <b>0.757 V</b>.</li></ol></div>
<div class="ex"><b>Example 2 (diode notes).</b> Si at 400 K, N<sub>D</sub> = 10<sup>18</sup>, N<sub>A</sub> = 10<sup>19</sup> cm<sup>−3</sup>, B = 5.23 × 10<sup>15</sup>, E<sub>g</sub> = 1.1 eV.<ol class="steps">
<li>V<sub>T</sub> = 86 × 10<sup>−6</sup> × 400 = 0.0344 V.</li>
<li>n<sub>i</sub> = B T<sup>3/2</sup> e<sup>−E<sub>g</sub>/2kT</sup> = 4.76 × 10<sup>12</sup> cm<sup>−3</sup> (worked in the intrinsic lesson).</li>
<li>V<sub>bi</sub> = 0.0344 × ln(10<sup>37</sup> / (4.76 × 10<sup>12</sup>)²) = 0.0344 × 26.8 = <b>0.922 V</b>.</li></ol></div>`,
  formulas: [["Thermal voltage", "V<sub>T</sub> = kT/q", "≈ 0.026 V at 300 K; 0.0344 V at 400 K"], ["Built-in potential", "V<sub>bi</sub> = V<sub>T</sub> ln(N<sub>A</sub>N<sub>D</sub>/n<sub>i</sub><sup>2</sup>)", "Same units for all concentrations"]],
  mistakes: ["Saying the depletion region has no charge. It has no <i>mobile</i> carriers but is full of fixed ion charge.", "Putting the negative ions on the n side. Negative acceptor ions are on the p side.", "Forgetting to square nᵢ, or using log₁₀ instead of ln in V<sub>bi</sub>.", "Thinking the drift current grows with the barrier voltage. It does not (Q13)."],
  recall: [["The region near the junction emptied of mobile carriers is the ____ region, also called the ____ region.", "depletion; space-charge"], ["It contains fixed positive ____ ions on the n side and negative ____ ions on the p side.", "donor; acceptor"], ["At equilibrium the drift current equals the ____ current, so the net current is ____.", "diffusion; zero"], ["The conventional drift current flows from the ____ side to the ____ side.", "n; p"], ["V_T = ____ ≈ ____ V at 300 K.", "kT/q; 0.026"], ["V_bi = V_T ln( ____ ).", "N_A N_D / nᵢ²"]],
  check: [
    { q: "The depletion region of an open-circuit p–n junction contains:", o: ["Many free electrons and holes", "Fixed (bound) donor and acceptor ions", "No charge at all", "Only holes"], a: "b", s: "Recombination uncovers the fixed ions: + on the n side, − on the p side." },
    { q: "Find V<sub>bi</sub> for N<sub>A</sub> = N<sub>D</sub> = 10<sup>16</sup> cm<sup>−3</sup>, nᵢ = 1.5 × 10<sup>10</sup> cm<sup>−3</sup>, V<sub>T</sub> = 0.026 V.", o: ["0.70 V", "0.36 V", "0.82 V", "0.026 V"], a: "a", s: "ln(10<sup>32</sup>/2.25 × 10<sup>20</sup>) = ln(4.44 × 10<sup>11</sup>) = 26.8; 0.026 × 26.8 = 0.70 V." },
    { q: "Under open-circuit conditions the net junction current is zero because:", o: ["No carriers move", "The drift and diffusion currents are equal and opposite", "The depletion region is an insulator", "All carriers have recombined"], a: "b", s: "Carriers still move both ways; the two currents cancel." },
    { q: "The drift current across a p–n junction is carried by:", o: ["Majority carriers", "Thermally generated minority carriers", "Fixed ions", "Photons"], a: "b", s: "Minority carriers that wander to the edge of the depletion region are swept across by its field." }],
  qs: [4, 13], drills: ["vbi"] },

{ id: "bias", unit: "A", name: "Forward bias, reverse bias and breakdown", short: "Bias and breakdown", mins: 30, prereq: ["junction"],
  summary: "What an external voltage does to the barrier and depletion width, the I–V curve, and Zener versus avalanche breakdown.",
  goals: ["Compare forward and reverse bias (connections, barrier, depletion width, current)", "Sketch the I–V characteristic with its three regions", "Explain Zener and avalanche breakdown and tell them apart"],
  body: `
<h3>1. Forward bias</h3>
<p>Connect the <b>positive</b> terminal to the <b>p</b> side and the negative to the n side.</p>
<ul><li>The applied voltage <b>opposes</b> the built-in field: the barrier falls from V<sub>0</sub> to V<sub>0</sub> − V<sub>F</sub>.</li>
<li>The depletion region <b>narrows</b>.</li>
<li>Majority carriers cross easily, so the diffusion current grows <b>exponentially</b>. A large current flows once V<sub>F</sub> passes the turn-on voltage (≈ 0.7 V Si, ≈ 0.25–0.3 V Ge).</li></ul>
<h3>2. Reverse bias</h3>
<p>Connect the <b>positive</b> terminal to the <b>n</b> side.</p>
<ul><li>The barrier rises to V<sub>0</sub> + V<sub>R</sub>, and the field in the junction <b>increases</b>.</li>
<li>Majority carriers are pulled away from the junction: the depletion region <b>widens</b>.</li>
<li>Only the tiny drift current of <b>thermally generated minority carriers</b> flows: the <b>reverse saturation current</b> I<sub>S</sub> (nanoamps or less in a small Si diode; the slides show about 30 μA for a 1N4001 power diode). It rises strongly with temperature.</li></ul>
<table class="tbl"><tr><th></th><th>Forward bias</th><th>Reverse bias</th></tr>
<tr><td>Connection</td><td>+ to p, − to n</td><td>+ to n, − to p</td></tr>
<tr><td>Barrier</td><td>Lowered</td><td>Raised</td></tr>
<tr><td>Depletion region</td><td>Narrows</td><td>Widens</td></tr>
<tr><td>Field in junction</td><td>Weaker</td><td>Stronger</td></tr>
<tr><td>Current</td><td>Large (majority carriers, diffusion)</td><td>Tiny I<sub>S</sub> (minority carriers, drift) until breakdown</td></tr></table>
<h3>3. The I–V characteristic</h3>
{{svg:iv}}
<p>Three regions: <b>forward</b> (current rises sharply after the knee), <b>reverse</b> (tiny, nearly constant −I<sub>S</sub>) and <b>breakdown</b> (at the breakdown voltage V<sub>BR</sub> the reverse current suddenly increases while the voltage stays almost constant).</p>
<h3>4. Breakdown: two mechanisms</h3>
<table class="tbl"><tr><th>Zener breakdown</th><th>Avalanche breakdown</th></tr>
<tr><td>Heavily doped junction, so a very thin depletion layer and a huge field</td><td>Lightly doped junction, wider depletion layer</td></tr>
<tr><td>The <b>field itself</b> pulls electrons out of covalent bonds (field emission)</td><td>Minority carriers <b>accelerated</b> by the field gain enough kinetic energy to knock electrons out of bonds when they collide (impact ionisation); each new carrier does the same, a chain reaction</td></tr>
<tr><td>Low breakdown voltage, below about 5 V</td><td>Higher breakdown voltage, above about 7 V</td></tr></table>
<p>Between about 5 V and 7 V both mechanisms contribute. Breakdown is not destructive in itself; the diode is only damaged if the current (and power) is not limited. Zener diodes are designed to work there.</p>
<div class="tip"><b>Memory hook.</b> Zener: the <b>field</b> breaks the bond. Avalanche: a <b>fast carrier</b> breaks the bond (Q15, Q16).</div>`,
  formulas: [["Barrier under bias", "Forward: V<sub>0</sub> − V<sub>F</sub>. Reverse: V<sub>0</sub> + V<sub>R</sub>", ""], ["Turn-on voltage", "Si ≈ 0.7 V; Ge ≈ 0.25–0.3 V", ""]],
  mistakes: ["Saying the depletion region narrows in reverse bias. It widens (Q14).", "Swapping the Zener and avalanche descriptions (Q15, Q16).", "Saying the reverse current is zero in a real diode. A small I<sub>S</sub> flows."],
  recall: [["In forward bias the positive terminal goes to the ____ side.", "p"], ["In reverse bias the depletion region ____ and the barrier ____.", "widens; rises"], ["Before breakdown a reverse-biased diode carries only the small reverse ____ current.", "saturation (leakage)"], ["Zener breakdown: the strong ____ breaks covalent bonds; typical below ____ V.", "electric field; 5"], ["Avalanche breakdown: carriers break bonds by ____; typical above ____ V.", "collision (impact ionisation); 7"]],
  check: [
    { q: "In reverse bias the depletion region of a p–n junction:", o: ["Narrows", "Widens", "Disappears", "Stays the same"], a: "b", s: "Majority carriers are pulled away, uncovering more fixed charge." },
    { q: "Avalanche breakdown is caused by:", o: ["The field pulling electrons straight out of bonds", "Accelerated carriers knocking electrons out of bonds by collision", "Recombination of majority carriers", "Forward current above 0.7 V"], a: "b", s: "Impact ionisation and carrier multiplication." },
    { q: "A junction is forward biased when:", o: ["The p side is connected to the positive terminal", "The n side is connected to the positive terminal", "Both sides are grounded", "The current is zero"], a: "a", s: "+ to p, − to n." },
    { q: "A diode with a breakdown voltage of 3.3 V most likely breaks down by:", o: ["Avalanche", "The Zener mechanism", "Forward conduction", "Thermal runaway"], a: "b", s: "Low breakdown voltages (below about 5 V) come from heavily doped junctions: Zener breakdown." }],
  qs: [14, 15, 16], drills: [] },

/* =========================== UNIT B =========================== */
{ id: "ideal", unit: "B", name: "The diode and the ideal diode model", short: "Ideal diode", mins: 25, prereq: ["bias"],
  summary: "Anode and cathode, the one-way-valve idea, the ideal diode (short or open), reading bias from a circuit, and ohmmeter tests.",
  goals: ["Identify the anode and cathode on the symbol", "Replace an ideal diode by a short (on) or open (off)", "Decide whether a diode in a circuit is forward or reverse biased", "Predict ohmmeter readings on a good and a faulty diode"],
  body: `
<p>A <b>diode</b> is a p–n junction with two terminals: the <b>anode</b> (p side) and the <b>cathode</b> (n side). Its job is to <b>control the direction of current</b>: it conducts easily one way and blocks the other, like a one-way valve in a water pipe. That one-way property is what makes <b>rectifier circuits</b> possible (Q17).</p>
{{svg:diodesym}}
<p>In the symbol the triangle points in the direction of <b>conventional current</b> (anode → cathode); the bar is the cathode. Forward bias means the anode is at a <b>higher</b> potential than the cathode.</p>
<h3>The ideal diode</h3>
<p>The ideal diode is a <b>model</b>, a perfect switch:</p>
<table class="tbl"><tr><th>State</th><th>Behaviour</th><th>Replace it with</th></tr>
<tr><td>Forward biased (ON)</td><td>Any current the circuit pushes; <b>zero voltage drop</b></td><td>A short circuit (closed switch)</td></tr>
<tr><td>Reverse biased (OFF)</td><td><b>Zero current</b>; any reverse voltage</td><td>An open circuit (open switch)</td></tr></table>
<p>An ideal diode <b>never breaks down</b>, has no 0.7 V drop and no leakage. Those belong to real diodes (Q18, Q19). Because an ON diode is a short, the <b>external circuit must limit the current</b>, usually with a series resistor.</p>
<div class="ex"><b>Worked example (lecture).</b> A 10 V source, a 1 kΩ resistor and an ideal diode in series.<ol class="steps">
<li>Diode pointing with the current: ON, so it is a short. I = 10 V / 1 kΩ = <b>10 mA</b>, V<sub>D</sub> = 0.</li>
<li>Diode reversed: OFF, so it is open. I = 0, no drop across the resistor, and the full <b>10 V appears across the diode</b> (as reverse voltage).</li></ol></div>
<h3>Reading bias from a circuit</h3>
<ol class="steps"><li>Find which end of the diode connects (through resistors) to the <b>+</b> terminal of the source. Look carefully at the battery's + and − marks; a battery drawn upside down flips everything (Figure 2(c), Q21).</li>
<li>If the <b>triangle (anode)</b> side leads back to + and the <b>bar (cathode)</b> side to −, it is forward biased.</li>
<li>With numbers: forward biased if V<sub>anode</sub> &gt; V<sub>cathode</sub>. Anode at −2 V and cathode at −5 V is still forward biased.</li></ol>
<h3>Testing a diode with an ohmmeter</h3>
<ul><li>+ lead on the anode, − on the cathode: forward biased, <b>low</b> resistance.</li>
<li>+ lead on the cathode, − on the anode: reverse biased, <b>very high</b> resistance, nearly open (Q22).</li>
<li>Low both ways: <b>shorted</b> diode. High both ways: <b>open</b> diode. A good diode is low one way and high the other.</li></ul>`,
  formulas: [["Ideal diode", "ON: V<sub>D</sub> = 0 (short). OFF: I<sub>D</sub> = 0 (open)", ""], ["Forward bias test", "V<sub>anode</sub> &gt; V<sub>cathode</sub>", ""]],
  mistakes: ["Using 0.7 V for an <i>ideal</i> diode. Ideal means 0 V (Q19).", "Giving the ideal diode a breakdown region (Q18).", "Ignoring the polarity marks on the battery (Q21)."],
  recall: [["A diode's main function is to control the ____ of current.", "direction"], ["The p side of a diode is the ____ and the n side is the ____.", "anode; cathode"], ["An ideal ON diode is replaced by a ____ circuit with ____ V across it.", "short; 0"], ["An ideal OFF diode is replaced by an ____ circuit.", "open"], ["10 V across 1 kΩ in series with an ideal ON diode gives ____ mA.", "10"]],
  check: [
    { q: "A reverse-biased ideal diode behaves as:", o: ["A short circuit", "An open circuit", "A 0.7 V battery", "A 20 Ω resistor"], a: "b", s: "OFF: zero current, open switch." },
    { q: "The anode of a diode is at −2 V and the cathode at −5 V. The diode is:", o: ["Forward biased", "Reverse biased", "Unbiased", "In breakdown"], a: "a", s: "The anode (−2 V) is higher than the cathode (−5 V)." },
    { q: "A 12 V source drives an ideal forward-biased diode through 2 kΩ. The current is:", o: ["6 mA", "5.65 mA", "24 mA", "0 mA"], a: "a", s: "Ideal: no drop. 12 V / 2 kΩ = 6 mA." },
    { q: "A diode reads low resistance in both directions on an ohmmeter. It is:", o: ["Good", "Shorted", "Open", "Reverse biased"], a: "b", s: "A good diode is low one way and high the other." }],
  qs: [17, 18, 19, 20, 21, 22], drills: [] },

{ id: "dcirc", unit: "B", name: "Circuits with ideal diodes: assume and check", short: "Diode circuits", mins: 40, prereq: ["ideal"],
  summary: "The assume-and-check method for one or two ideal diodes, Thévenin simplification, and what-if (reverse-biased) questions.",
  goals: ["Solve a circuit with one or two ideal diodes by assume-and-check", "Use Thévenin's theorem to simplify the circuit feeding a diode", "Handle “if D is reverse biased” questions"],
  body: `
<p>When a circuit has several diodes you usually cannot tell at a glance which are on. The lecture's method: <b>make a plausible assumption, solve, then check that the answer is consistent</b>.</p>
<h3>The method</h3>
<ol class="steps">
<li><b>Assume</b> a state for every diode (start with the ones that look obviously on).</li>
<li><b>Replace</b> each assumed-ON diode by a short (V<sub>D</sub> = 0) and each assumed-OFF diode by an open (I<sub>D</sub> = 0).</li>
<li><b>Solve</b> with Ohm's law, KVL and KCL (node equations).</li>
<li><b>Check</b>: every ON diode must carry current from anode to cathode (I<sub>D</sub> &gt; 0); every OFF diode must have V<sub>anode</sub> ≤ V<sub>cathode</sub>.</li>
<li>If a check fails (for example an ON diode gives negative current), <b>change that diode's state</b> and solve again.</li></ol>
<h3>Lecture example (two circuits, both diodes ideal)</h3>
{{svg:twodiode}}
<p>In both circuits +10 V feeds D<sub>2</sub> through the top resistor, D<sub>2</sub>'s cathode is node B, B returns to −10 V through the bottom resistor, and D<sub>1</sub> runs from ground (anode) to B (cathode). Find I (through D<sub>1</sub>) and V (= V<sub>B</sub>).</p>
<div class="ex"><b>(a) Top 10 kΩ, bottom 5 kΩ.</b> Assume both on.<ol class="steps">
<li>D<sub>1</sub> on ties B to ground: V<sub>B</sub> = 0, so V = 0.</li>
<li>I<sub>D2</sub> = (10 − 0) / 10 kΩ = 1 mA.</li>
<li>Node B: current in = current out. I + 1 mA = (0 − (−10)) / 5 kΩ = 2 mA, so <b>I = 1 mA</b>.</li>
<li>Check: I &gt; 0 and I<sub>D2</sub> &gt; 0. Both on is consistent: <b>I = 1 mA, V = 0 V</b>.</li></ol></div>
<div class="ex"><b>(b) Top 5 kΩ, bottom 10 kΩ.</b> Assume both on.<ol class="steps">
<li>V<sub>B</sub> = 0. I<sub>D2</sub> = 10 / 5 kΩ = 2 mA.</li>
<li>Node B: I + 2 = 10 / 10 kΩ = 1 mA, so I = −1 mA. <b>Impossible</b>: D<sub>1</sub> cannot carry current backwards.</li>
<li>Try D<sub>1</sub> off, D<sub>2</sub> on: one loop, I<sub>D2</sub> = (10 − (−10)) / (5 + 10) kΩ = 1.33 mA.</li>
<li>V<sub>B</sub> = −10 + 1.33 × 10 = +3.3 V.</li>
<li>Check D<sub>1</sub>: anode 0 V, cathode +3.3 V, so it really is off. <b>I = 0, V = 3.3 V</b>.</li></ol></div>
<h3>Thévenin trick (Figure 3 style)</h3>
<p>If a diode is fed from a voltage divider, replace everything feeding it by its Thévenin equivalent: <b>V<sub>Th</sub></b> = the open-circuit voltage at the node, <b>R<sub>Th</sub></b> = the resistance seen with sources set to zero. Two equal resistors R from V to ground give V<sub>Th</sub> = V/2 and R<sub>Th</sub> = R/2. Then the diode loop is a single series circuit: I = (V<sub>Th</sub> − V<sub>end</sub>) / (R<sub>Th</sub> + R).</p>
<div class="flag"><b>Past paper quirk (Q23–24).</b> The paper asks for “the voltage at node B” and means V<sub>Th</sub> = 10 V, then computes I = 20 V / 20 kΩ = 1.0 mA. Strictly, R<sub>Th</sub> = 10 kΩ is in series too (I = 0.667 mA). Know both; pick the option that is offered.</div>
<h3>“If D is reverse biased…”</h3>
<p>That is a what-if: <b>delete the diode</b> (open circuit) and re-solve the simpler circuit. In Figure 4 with D<sub>2</sub> removed, one loop remains: I = (15 − (−10)) / (5 + 10) kΩ = 1.67 mA (Q26).</p>`,
  formulas: [["Ohm's law", "I = V/R", ""], ["KCL at a node", "Σ currents in = Σ currents out", ""], ["Voltage divider", "V<sub>out</sub> = V<sub>in</sub> R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>)", ""], ["Thévenin", "V<sub>Th</sub> = open-circuit voltage; R<sub>Th</sub> = R<sub>1</sub>∥R<sub>2</sub> for a divider", ""]],
  mistakes: ["Accepting an assumption without checking the current direction.", "Forgetting that a node tied to ground or a rail by an ON ideal diode is at that rail's voltage.", "Mixing mA and kΩ: V / kΩ gives mA."],
  recall: [["In assume-and-check, an assumed-ON diode is confirmed if its current flows from ____ to ____.", "anode; cathode"], ["If an assumed-ON diode gives a negative current, re-solve with that diode ____.", "OFF"], ["Two equal resistors R from V to ground: V_Th = ____ and R_Th = ____.", "V/2; R/2"], ["“If D is reverse biased” means: replace D by an ____ circuit.", "open"]],
  check: [
    { q: "In the assume-and-check method, an assumed-ON ideal diode is confirmed when:", o: ["Its current flows from anode to cathode", "Its voltage is 0.7 V", "Its current is negative", "Its cathode is higher than its anode"], a: "a", s: "ON needs I<sub>D</sub> &gt; 0 in the anode-to-cathode direction." },
    { q: "+10 V → 10 kΩ → ideal diode (pointing right) → 10 kΩ → −10 V. The current is:", o: ["1 mA", "0.5 mA", "2 mA", "0 mA"], a: "a", s: "Diode on: I = (10 − (−10)) / 20 kΩ = 1 mA." },
    { q: "Two 20 kΩ resistors divide +20 V to node B (one to ground). V<sub>Th</sub> and R<sub>Th</sub> at B are:", o: ["10 V, 10 kΩ", "20 V, 40 kΩ", "10 V, 40 kΩ", "20 V, 10 kΩ"], a: "a", s: "Equal divider: V/2 and R/2." },
    { q: "Your assumption gives a negative current through a diode you assumed ON. You should:", o: ["Keep the answer and change the sign", "Re-solve with that diode OFF", "Use 0.7 V instead", "Assume all diodes are off"], a: "b", s: "A diode cannot conduct backwards; the assumption was wrong." }],
  qs: [23, 24, 25, 26, 27, 28, 29, 30], drills: ["twodiode"] },

{ id: "real", unit: "B", name: "The real diode and the diode equation", short: "Diode equation", mins: 30, prereq: ["ideal"],
  summary: "The Shockley equation i = I<sub>S</sub>(e<sup>v/nV<sub>T</sub></sup> − 1), thermal voltage, the 60 mV per decade rule and Si/Ge turn-on voltages.",
  goals: ["Name every symbol in the diode equation", "Calculate a diode current from its voltage (and back)", "Use the decade rule: 2.3 nV<sub>T</sub> ≈ 60 mV per decade for n = 1"],
  body: `
<p>A real diode has a small forward drop, a tiny reverse current and a breakdown region. In forward and reverse bias (before breakdown) it follows the <b>diode (Shockley) equation</b>:</p>
<div class="eq">i<sub>D</sub> = I<sub>S</sub> ( e<sup>v<sub>D</sub> / nV<sub>T</sub></sup> − 1 )</div>
<table class="tbl"><tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>I<sub>S</sub></td><td><b>Reverse saturation current</b>: tiny (about 10<sup>−15</sup> to 10<sup>−13</sup> A for small Si diodes), proportional to junction area, rises strongly with temperature</td></tr>
<tr><td>V<sub>T</sub></td><td><b>Thermal voltage</b> = kT/q ≈ 0.026 V (26 mV) at room temperature (Q34, Q35)</td></tr>
<tr><td>n</td><td><b>Emission coefficient</b> (ideality factor), between 1 and 2</td></tr>
<tr><td>v<sub>D</sub>, i<sub>D</sub></td><td>Diode voltage and current</td></tr></table>
<h3>Forward and reverse forms</h3>
<ul><li>Forward bias with appreciable current (i ≫ I<sub>S</sub>): the −1 is negligible, so <b>i ≈ I<sub>S</sub> e<sup>v/nV<sub>T</sub></sup></b>, or in log form <b>v = nV<sub>T</sub> ln(i/I<sub>S</sub>)</b>.</li>
<li>Reverse bias (v a few V<sub>T</sub> negative): the exponential vanishes and <b>i ≈ −I<sub>S</sub></b>.</li></ul>
<div class="ex"><b>Worked example (lecture).</b> I<sub>S</sub> = 10<sup>−14</sup> A, n = 1, T = 300 K (V<sub>T</sub> = 0.026 V).<ol class="steps">
<li>v<sub>D</sub> = +0.70 V: 0.70/0.026 = 26.92, e<sup>26.92</sup> = 4.93 × 10<sup>11</sup>, so i = 10<sup>−14</sup> × 4.93 × 10<sup>11</sup> = <b>4.9 mA</b>.</li>
<li>v<sub>D</sub> = −0.70 V: e<sup>−26.92</sup> ≈ 0, so i ≈ −I<sub>S</sub> = <b>−10<sup>−14</sup> A</b>, a very small current.</li></ol></div>
<h3>The decade rule</h3>
<p>Write the equation for two points (V<sub>1</sub>, I<sub>1</sub>) and (V<sub>2</sub>, I<sub>2</sub>) and divide:</p>
<div class="eq">V<sub>2</sub> − V<sub>1</sub> = nV<sub>T</sub> ln(I<sub>2</sub>/I<sub>1</sub>) = 2.3 nV<sub>T</sub> log<sub>10</sub>(I<sub>2</sub>/I<sub>1</sub>)</div>
<p>For a <b>decade</b> (10×) change in current, log<sub>10</sub> = 1, so ΔV = 2.3 nV<sub>T</sub> ≈ <b>60 mV for n = 1</b> and ≈ 120 mV for n = 2 (Q36).</p>
<div class="ex"><b>Worked example.</b> A diode (n = 1) drops 0.70 V at 1 mA. Find V at 10 mA and at 0.1 mA.<ol class="steps">
<li>10 mA is one decade up: V = 0.70 + 0.06 = <b>0.76 V</b>.</li>
<li>0.1 mA is one decade down: V = 0.70 − 0.06 = <b>0.64 V</b>.</li>
<li>A 100× change in current moves the voltage only 0.12 V. That is why “about 0.7 V” works so well for a conducting silicon diode.</li></ol></div>
<h3>Turn-on (cut-in) voltages</h3>
<p>Below the turn-on voltage the current is negligible; above it the current climbs steeply. The lecture's approximations: <b>silicon ≈ 0.7 V</b>, <b>germanium ≈ 0.25 V</b> (other slides and books use 0.65 V and 0.2–0.3 V).</p>`,
  formulas: [["Diode equation", "i = I<sub>S</sub>(e<sup>v/nV<sub>T</sub></sup> − 1)", "1 ≤ n ≤ 2"], ["Forward approximation", "i ≈ I<sub>S</sub> e<sup>v/nV<sub>T</sub></sup>; v = nV<sub>T</sub> ln(i/I<sub>S</sub>)", "when i ≫ I<sub>S</sub>"], ["Two points", "V<sub>2</sub> − V<sub>1</sub> = 2.3 nV<sub>T</sub> log<sub>10</sub>(I<sub>2</sub>/I<sub>1</sub>)", "60 mV/decade (n = 1), 120 mV/decade (n = 2)"], ["Thermal voltage", "V<sub>T</sub> = kT/q ≈ 26 mV", "k = 1.38 × 10<sup>−23</sup> J/K, q = 1.6 × 10<sup>−19</sup> C"]],
  mistakes: ["Calling V<sub>T</sub> the threshold voltage. V<sub>T</sub> is the thermal voltage (≈ 26 mV); the threshold is ≈ 0.7 V (Q34).", "Using log₁₀ without the 2.3 factor (or ln with it).", "Writing V<sub>T</sub> = kq/T or Tq/k (Q35)."],
  recall: [["In the diode equation, I_S is the ____ current.", "reverse saturation"], ["V_T is the ____ voltage, ≈ ____ mV at room temperature.", "thermal; 26"], ["n is the ____ coefficient, between ____ and ____.", "emission; 1; 2"], ["For a decade change in current, ΔV ≈ ____ nV_T ≈ ____ mV when n = 1.", "2.3; 60"], ["Lecture turn-on voltages: Si ≈ ____ V, Ge ≈ ____ V.", "0.7; 0.25"]],
  check: [
    { q: "The thermal voltage at room temperature is about:", o: ["0.7 V", "26 mV", "1.1 V", "60 mV"], a: "b", s: "V<sub>T</sub> = kT/q ≈ 0.026 V." },
    { q: "A diode (n = 1) carries 1 mA at 0.70 V. At 100 mA its voltage is about:", o: ["0.76 V", "0.82 V", "0.70 V", "1.30 V"], a: "b", s: "Two decades × 60 mV = 0.12 V; 0.70 + 0.12 = 0.82 V." },
    { q: "The reverse saturation current of a small silicon diode is of the order of:", o: ["10<sup>−14</sup> A", "1 mA", "1 A", "10<sup>−3</sup> A"], a: "a", s: "I<sub>S</sub> ≈ 10<sup>−15</sup> to 10<sup>−13</sup> A." },
    { q: "Strongly reverse-biased (before breakdown), a real diode's current is about:", o: ["Zero exactly", "−I<sub>S</sub>", "+I<sub>S</sub>", "Very large"], a: "b", s: "e<sup>v/nV<sub>T</sub></sup> → 0, leaving i ≈ −I<sub>S</sub>." }],
  qs: [34, 35, 36], drills: ["shockley", "decade"] },

{ id: "models", unit: "B", name: "Diode models: constant drop, piecewise-linear and iteration", short: "Diode models", mins: 30, prereq: ["real", "dcirc"],
  summary: "Three ways to replace a real diode in a circuit, all worked on the lecture's 5 V, 1 kΩ example, plus Figure 6 of the past paper.",
  goals: ["Solve a diode circuit with the constant-voltage-drop model", "Use the piecewise-linear model (V<sub>DO</sub> and r<sub>D</sub>)", "Carry out iterative analysis with the decade rule", "Choose the model a question asks for"],
  body: `
<p>The exponential equation is accurate but awkward inside a circuit. So we replace the diode by a simpler <b>model</b>. All the examples below use the lecture circuit: V<sub>DD</sub> = 5 V, R = 1 kΩ and a diode in series.</p>
{{svg:models}}
<h3>1. Iterative (exponential) analysis</h3>
<p>Given: the diode passes 1 mA at 0.7 V and its voltage changes by 0.1 V per decade of current (so 2.3nV<sub>T</sub> = 0.1 V).</p>
<div class="ex"><ol class="steps">
<li>Start with V<sub>D</sub> = 0.7 V: I<sub>D</sub> = (5 − 0.7)/1 kΩ = 4.3 mA.</li>
<li>Update V<sub>D</sub>: V<sub>2</sub> = 0.7 + 0.1 log<sub>10</sub>(4.3/1) = 0.763 V.</li>
<li>Second pass: I<sub>D</sub> = (5 − 0.763)/1 kΩ = 4.237 mA; V<sub>2</sub> = 0.763 + 0.1 log<sub>10</sub>(4.237/4.3) = 0.762 V.</li>
<li>The values have settled: <b>I<sub>D</sub> = 4.237 mA, V<sub>D</sub> = 0.762 V</b>.</li></ol></div>
<h3>2. Piecewise-linear (PWL) model</h3>
<p>Replace the conducting diode by a battery <b>V<sub>DO</sub></b> in series with a small resistance <b>r<sub>D</sub></b> (a straight line fitted to the curve). The lecture uses V<sub>DO</sub> = 0.65 V and r<sub>D</sub> = 20 Ω.</p>
<div class="eq">I<sub>D</sub> = (V<sub>DD</sub> − V<sub>DO</sub>) / (R + r<sub>D</sub>),    V<sub>D</sub> = V<sub>DO</sub> + I<sub>D</sub> r<sub>D</sub></div>
<div class="ex">I<sub>D</sub> = (5 − 0.65)/(1000 + 20) = <b>4.26 mA</b>; V<sub>D</sub> = 0.65 + 4.26 mA × 20 Ω = <b>0.735 V</b>.</div>
<h3>3. Constant-voltage-drop model</h3>
<p>Treat a conducting silicon diode as a fixed <b>0.7 V</b> drop with no resistance.</p>
<div class="eq">I<sub>D</sub> = (V<sub>DD</sub> − 0.7) / R</div>
<div class="ex">I<sub>D</sub> = (5 − 0.7)/1 kΩ = <b>4.3 mA</b>, V<sub>D</sub> = 0.7 V.</div>
<h3>4. Ideal model (for comparison)</h3>
<div class="ex">I<sub>D</sub> = 5 V / 1 kΩ = 5 mA, V<sub>D</sub> = 0.</div>
<table class="tbl"><tr><th>Model</th><th>Diode becomes</th><th>5 V, 1 kΩ result</th></tr>
<tr><td>Ideal</td><td>Short (on) / open (off)</td><td>5 mA, 0 V</td></tr>
<tr><td>Constant drop</td><td>0.7 V battery</td><td>4.3 mA, 0.7 V</td></tr>
<tr><td>Piecewise-linear</td><td>0.65 V battery + 20 Ω</td><td>4.26 mA, 0.735 V</td></tr>
<tr><td>Iterative (exponential)</td><td>The real curve</td><td>4.237 mA, 0.762 V</td></tr></table>
<p>The bigger the supply compared with 0.7 V, the less the choice matters. In an exam, use the model the question names.</p>
<div class="flag"><b>Figure 6 (Q31–33): 20 V, 470 Ω.</b> PWL: I = (20 − 0.65)/(470 + 20) = 39.4 mA and V<sub>D</sub> = 0.65 + 0.0394 × 20 = 1.44 V. Constant drop: I = (20 − 0.7)/470 = 0.041 A. Watch the units in the options.</div>`,
  formulas: [["Constant-drop model", "I<sub>D</sub> = (V<sub>DD</sub> − 0.7)/R", "V<sub>D</sub> = 0.7 V"], ["Piecewise-linear model", "I<sub>D</sub> = (V<sub>DD</sub> − V<sub>DO</sub>)/(R + r<sub>D</sub>); V<sub>D</sub> = V<sub>DO</sub> + I<sub>D</sub>r<sub>D</sub>", "Lecture: V<sub>DO</sub> = 0.65 V, r<sub>D</sub> = 20 Ω"], ["Iteration update", "V<sub>2</sub> = V<sub>1</sub> + 2.3nV<sub>T</sub> log<sub>10</sub>(I<sub>2</sub>/I<sub>1</sub>)", ""]],
  mistakes: ["Forgetting the I r<sub>D</sub> term when asked for the PWL diode voltage (Q32).", "Adding r<sub>D</sub> in the constant-drop model.", "Unit slips: 0.041 A is 41 mA, not 0.041 mA (Q33)."],
  recall: [["The three analysis approaches in the lecture: piecewise-linear, constant-voltage-drop and ____.", "iterative"], ["In the constant-drop model a silicon diode drops ____ V.", "0.7"], ["The PWL model is a voltage V_DO in series with a resistance ____.", "r_D"], ["The lecture's PWL values: V_DO = ____ V, r_D = ____ Ω.", "0.65; 20"], ["For 5 V and 1 kΩ, the constant-drop current is ____ mA.", "4.3"]],
  check: [
    { q: "Constant-drop model: 9 V source, 1 kΩ, silicon diode. I<sub>D</sub> =", o: ["8.3 mA", "9 mA", "9.7 mA", "0.83 mA"], a: "a", s: "(9 − 0.7)/1 kΩ = 8.3 mA." },
    { q: "PWL model (V<sub>DO</sub> = 0.65 V, r<sub>D</sub> = 20 Ω), 5 V source, R = 980 Ω. V<sub>D</sub> =", o: ["0.737 V", "0.65 V", "0.70 V", "4.35 V"], a: "a", s: "I = 4.35/1000 = 4.35 mA; V<sub>D</sub> = 0.65 + 4.35 mA × 20 Ω = 0.737 V." },
    { q: "Which model treats the diode as a battery in series with a resistor?", o: ["Ideal", "Constant drop", "Piecewise-linear", "None"], a: "c", s: "V<sub>DO</sub> + r<sub>D</sub>." },
    { q: "Iterating the 5 V, 1 kΩ example converges to about:", o: ["4.24 mA, 0.762 V", "5 mA, 0 V", "4.3 mA, 0.7 V", "4.26 mA, 0.735 V"], a: "a", s: "4.237 mA and 0.762 V after the second iteration." }],
  qs: [31, 32, 33], drills: ["series"] },

{ id: "types", unit: "B", name: "Diode types and applications", short: "Diode types", mins: 15, prereq: ["real"],
  summary: "Rectifier, signal, Zener and light-emitting diodes, the LED series resistor, and the applications list from the lecture.",
  goals: ["Say what each diode type is designed for", "Size an LED's series resistor", "List the diode applications named in the lecture"],
  body: `
<table class="tbl"><tr><th>Type</th><th>Designed for</th></tr>
<tr><td><b>Rectifier diode</b></td><td>Carrying the <b>high current</b> needed in power supplies (e.g. the 1N4001 family, 1 A)</td></tr>
<tr><td><b>Signal diode</b></td><td><b>Speed</b>: low-current and switching applications</td></tr>
<tr><td><b>Zener diode</b></td><td>Conducting in <b>reverse</b> at a precise breakdown voltage V<sub>Z</sub>; used for <b>voltage regulation</b> in power supplies</td></tr>
<tr><td><b>LED</b> (light-emitting diode)</td><td>Emitting <b>light</b>: electrons lose energy as <b>photons</b> when they recombine</td></tr></table>
<h3>LEDs</h3>
<ul><li>LEDs use compound semiconductors (such as GaAs and GaP), not plain silicon. The photon energy is about the band gap, so the colour depends on the material.</li>
<li>Typical forward drop ≈ <b>2 V</b> (red about 1.8 V, blue and white about 3 V).</li>
<li>An LED <b>must have a series current-limiting resistor</b>:</li></ul>
<div class="eq">R = (V<sub>S</sub> − V<sub>LED</sub>) / I<sub>LED</sub></div>
<div class="ex"><b>Worked example.</b> A red LED (2 V) at 15 mA from a 9 V battery: R = (9 − 2)/0.015 = <b>467 Ω</b>; use the next standard value up, 470 Ω.</div>
<h3>Zener diodes</h3>
<p>A Zener is an ordinary junction doped so that it breaks down at a chosen voltage (3.3 V, 5.1 V, 12 V, …). In breakdown its voltage stays almost constant over a wide range of current, which is what makes it a regulator. Its symbol has a bent bar. See the regulator lesson in unit C.</p>
<h3>Applications listed in the lecture</h3>
<ul><li><b>Rectifiers</b> (half-wave, full-wave with a centre-tapped transformer, bridge) and the <b>peak rectifier</b> (rectifier plus capacitor): unit C.</li>
<li><b>Voltage regulator</b> (Zener): unit C.</li>
<li><b>Limiter</b> (clipper): diodes that clip a signal so it cannot go beyond about ±0.7 V (or a chosen level).</li></ul>`,
  formulas: [["LED resistor", "R = (V<sub>S</sub> − V<sub>LED</sub>)/I<sub>LED</sub>", "V<sub>LED</sub> ≈ 2 V"]],
  mistakes: ["Connecting an LED without a series resistor.", "Calling a Zener a forward-biased device: it regulates in reverse breakdown."],
  recall: [["A ____ diode carries the high current needed in power supplies.", "rectifier"], ["A ____ diode is optimised for speed in low-current switching.", "signal"], ["A ____ diode conducts in reverse at a precise breakdown voltage.", "Zener"], ["An LED emits a ____ when an electron loses energy; typical V_F ≈ ____ V.", "photon (light); 2"], ["An LED needs a series ____-limiting resistor.", "current"]],
  check: [
    { q: "Which diode is designed to operate in reverse breakdown?", o: ["Signal diode", "Zener diode", "LED", "Rectifier diode"], a: "b", s: "Zener diodes regulate in breakdown." },
    { q: "An LED (V<sub>F</sub> = 2 V) runs from 9 V at 20 mA. The series resistor is:", o: ["350 Ω", "450 Ω", "100 Ω", "550 Ω"], a: "a", s: "(9 − 2)/0.02 = 350 Ω." },
    { q: "A diode optimised for speed in low-current switching is a:", o: ["Rectifier diode", "Signal diode", "Zener diode", "Power diode"], a: "b", s: "Signal diodes are small and fast." },
    { q: "An LED emits light because:", o: ["The resistor heats up", "Electrons lose energy as photons when they recombine", "The junction breaks down", "Holes are destroyed by the field"], a: "b", s: "Recombination energy comes out as a photon." }],
  qs: [], drills: ["led"] },

/* =========================== UNIT C =========================== */
{ id: "supply", unit: "C", name: "AC, DC and the DC power supply", short: "Power supply chain", mins: 20, prereq: ["types"],
  summary: "Why electronics need DC, peak/RMS/average values, the transformer turns ratio, and the transformer → rectifier → filter → regulator chain.",
  goals: ["Distinguish AC and DC", "Convert between peak, peak-to-peak and RMS", "Use the turns ratio to find the secondary voltage", "Name the four blocks of a DC power supply and what each does"],
  body: `
<table class="tbl"><tr><th>Direct current (DC)</th><th>Alternating current (AC)</th></tr>
<tr><td>Flows one way (unidirectional), usually constant</td><td>Reverses direction every half-cycle, usually a sine wave</td></tr>
<tr><td>Batteries, dynamos, rectified AC</td><td>Alternators; the mains in houses</td></tr>
<tr><td>Used at low voltages in electronics</td><td>Used to distribute power at high voltages</td></tr></table>
<p>Heaters, kettles and bulbs do not care about polarity, but circuits with diodes and transistors need a <b>fixed polarity</b> (that is why battery orientation matters). So every mains-powered electronic system contains a <b>DC power supply</b>.</p>
{{img:r-supply-blocks|The DC power supply: transformer → rectifier → filter → regulator → load}}
<table class="tbl"><tr><th>Block</th><th>Job</th><th>Waveform out</th></tr>
<tr><td>Transformer</td><td>Steps the mains voltage down (and isolates the circuit)</td><td>Smaller AC sine wave</td></tr>
<tr><td>Rectifier</td><td>Diodes make the current unidirectional</td><td>Pulsating DC</td></tr>
<tr><td>Filter</td><td>A capacitor smooths the pulses</td><td>DC with a small ripple</td></tr>
<tr><td>Regulator</td><td>Holds the output constant despite mains and load changes</td><td>Steady DC</td></tr></table>
<h3>Describing a sine wave</h3>
{{svg:sine}}
<ul><li><b>Peak</b> V<sub>p</sub>: the maximum. <b>Peak-to-peak</b> V<sub>pp</sub> = 2V<sub>p</sub>.</li>
<li><b>RMS</b> (the “heating” value meters and mains ratings quote): <b>V<sub>rms</sub> = V<sub>p</sub>/√2 = 0.707 V<sub>p</sub></b>, so V<sub>p</sub> = 1.414 V<sub>rms</sub>.</li>
<li>Period T = 1/f. Mains in Ghana: 230 V rms, 50 Hz (V<sub>p</sub> ≈ 325 V). The slides use the US mains: 120 V rms, 60 Hz (V<sub>p</sub> = 169.7 V).</li></ul>
<h3>The transformer</h3>
<div class="eq">V<sub>sec</sub> = V<sub>pri</sub> × N<sub>sec</sub> / N<sub>pri</sub></div>
<p>A “17 : 1” step-down transformer divides the voltage by 17. It works the same for peak or RMS values (just stay consistent).</p>
<div class="ex"><b>Worked example (slides).</b> 120 V rms mains, 17 : 1 transformer.<ol class="steps">
<li>Primary peak = 1.414 × 120 = 169.7 V.</li>
<li>Secondary peak = 169.7 / 17 = <b>9.98 V</b> (secondary RMS = 120/17 = 7.06 V).</li></ol>
<b>Ghana version.</b> 230 V rms, 20 : 1: secondary RMS = 11.5 V, secondary peak = 1.414 × 11.5 = <b>16.3 V</b>.</div>`,
  formulas: [["RMS and peak", "V<sub>rms</sub> = V<sub>p</sub>/√2 = 0.707V<sub>p</sub>; V<sub>p</sub> = 1.414V<sub>rms</sub>", "V<sub>pp</sub> = 2V<sub>p</sub>"], ["Turns ratio", "V<sub>sec</sub> = V<sub>pri</sub> N<sub>sec</sub>/N<sub>pri</sub>", ""], ["Period", "T = 1/f", "50 Hz → 20 ms"]],
  mistakes: ["Forgetting that the mains rating (230 V) is RMS: the peak is 325 V.", "Mixing peak and RMS in one calculation."],
  recall: [["DC is a ____ flow of charge; AC changes direction ____.", "unidirectional; cyclically (every half-cycle)"], ["V_rms = V_p / ____.", "√2 (0.707 V_p)"], ["The four blocks of a DC supply: ____, ____, ____, ____.", "transformer; rectifier; filter; regulator"], ["Ghana mains: ____ V rms at ____ Hz.", "230; 50"]],
  check: [
    { q: "A secondary voltage of 12 V rms has a peak value of:", o: ["16.97 V", "8.49 V", "24 V", "12 V"], a: "a", s: "1.414 × 12 = 16.97 V." },
    { q: "230 V rms mains feeds a 10 : 1 step-down transformer. The secondary peak voltage is about:", o: ["23 V", "32.5 V", "16.3 V", "325 V"], a: "b", s: "Secondary RMS = 23 V; peak = 1.414 × 23 = 32.5 V." },
    { q: "The correct order of blocks in a DC power supply is:", o: ["Rectifier, transformer, regulator, filter", "Transformer, rectifier, filter, regulator", "Transformer, filter, rectifier, regulator", "Filter, rectifier, transformer, regulator"], a: "b", s: "Step down, rectify, smooth, regulate." },
    { q: "The block that keeps the output constant when the load changes is the:", o: ["Transformer", "Rectifier", "Filter", "Regulator"], a: "d", s: "Regulation handles both mains and load changes." }],
  qs: [], drills: ["rms"] },

{ id: "halfwave", unit: "C", name: "The half-wave rectifier", short: "Half-wave rectifier", mins: 25, prereq: ["supply"],
  summary: "One diode passes the positive half-cycles. Peak and average output, output frequency, PIV and choosing a diode.",
  goals: ["Explain how the half-wave rectifier works on each half-cycle", "Calculate V<sub>p(out)</sub>, V<sub>avg</sub> and the output frequency", "Find the peak inverse voltage and pick a safe diode rating"],
  body: `
{{img:r-hw-circuit|Half-wave rectifier: a 17 : 1 transformer, one silicon diode D<sub>1</sub> and the load R<sub>L</sub> (169.7 V peak input)}}
<h3>How it works</h3>
<ul><li><b>Positive half-cycle:</b> the diode is forward biased and conducts. Current flows through R<sub>L</sub> and the output follows the input (minus 0.7 V).</li></ul>
{{img:r-hw-pos|Positive half-cycle: the diode is ON and current flows through the load}}
<ul><li><b>Negative half-cycle:</b> the diode is reverse biased. No current flows, so the voltage across R<sub>L</sub> is <b>zero</b>.</li></ul>
{{img:r-hw-neg|Negative half-cycle: the diode is OFF and the output is 0 V}}
{{svg:hw}}
<p>The output is a train of positive pulses with gaps: <b>pulsating DC</b>. One pulse per input cycle, so the <b>output frequency equals the input frequency</b> (50 Hz in, 50 Hz out).</p>
<h3>The numbers</h3>
<div class="eq">V<sub>p(out)</sub> = V<sub>p(sec)</sub> − 0.7 V,    V<sub>avg</sub> = V<sub>p(out)</sub> / π = 0.318 V<sub>p(out)</sub></div>
<p>V<sub>avg</sub> (the DC value) is what a DC voltmeter reads on the output.</p>
{{img:r-hw-output|Half-wave output from the slides: V<sub>peak</sub> = 9.3 V, V<sub>avg</sub> = 2.96 V}}
<div class="ex"><b>Worked example (slides).</b> 169.7 V peak mains, 17 : 1, silicon diode.<ol class="steps">
<li>V<sub>p(sec)</sub> = 169.7/17 = 9.98 V.</li>
<li>V<sub>p(out)</sub> = 9.98 − 0.7 = 9.28 ≈ <b>9.3 V</b>.</li>
<li>V<sub>avg</sub> = 9.28/π = <b>2.96 V</b> (as on the slide).</li></ol></div>
<h3>Peak inverse voltage (PIV)</h3>
<p>When choosing a rectifier diode the lecture says two ratings matter:</p>
<ol class="steps"><li>Its <b>current rating</b>: the largest current it must carry.</li>
<li>Its <b>PIV</b>: the largest reverse voltage it must withstand without breaking down.</li></ol>
<p>On the negative peak the diode is off, no current flows, so the <b>whole secondary peak appears across the diode</b>:</p>
<div class="eq">PIV = V<sub>p(sec)</sub>    (half-wave, no capacitor)</div>
{{img:r-piv-curve|The PIV must stay out of the breakdown region (1N4001 shown: reverse current ≈ 30 μA)}}
<p>It is prudent to choose a diode whose breakdown voltage is <b>at least 50 % above</b> the expected PIV. For the slide example: PIV = 9.98 V, so choose a diode rated at least 15 V. (With a filter capacitor the half-wave PIV rises to about 2V<sub>p</sub>; see the filter lesson.)</p>
<h3>Drawbacks</h3>
<p>It throws away half of every cycle, V<sub>avg</sub> is small (0.318 V<sub>p</sub>), and the output is very bumpy and hard to smooth. The full-wave rectifier fixes this.</p>`,
  formulas: [["Half-wave peak", "V<sub>p(out)</sub> = V<sub>p(sec)</sub> − 0.7", "Ideal diode: V<sub>p(out)</sub> = V<sub>p(sec)</sub>"], ["Half-wave average", "V<sub>avg</sub> = V<sub>p</sub>/π = 0.318V<sub>p</sub>", ""], ["Half-wave PIV", "PIV = V<sub>p(sec)</sub>", "Choose a rating ≥ 1.5 × PIV"], ["Output frequency", "f<sub>out</sub> = f<sub>in</sub>", ""]],
  mistakes: ["Using the RMS secondary voltage instead of the peak.", "Dividing by 2π or using 0.637 (that is full-wave).", "Forgetting the 0.7 V drop when the question says “silicon diode”."],
  recall: [["In a half-wave rectifier the diode conducts on the ____ half-cycle only.", "positive"], ["V_avg (half-wave) = V_p / ____.", "π (0.318 V_p)"], ["The output frequency of a half-wave rectifier ____ the input frequency.", "equals"], ["PIV is the largest ____ voltage the diode must withstand.", "reverse"], ["Choose a diode with a breakdown voltage at least ____ % above the PIV.", "50"]],
  check: [
    { q: "Half-wave, V<sub>p(sec)</sub> = 20 V, silicon diode. V<sub>avg</sub> is:", o: ["6.14 V", "12.3 V", "19.3 V", "6.37 V"], a: "a", s: "V<sub>p(out)</sub> = 19.3 V; 19.3/π = 6.14 V." },
    { q: "A half-wave rectifier runs on 50 Hz mains. The output frequency is:", o: ["25 Hz", "50 Hz", "100 Hz", "0 Hz"], a: "b", s: "One pulse per input cycle." },
    { q: "The PIV of a half-wave rectifier (no capacitor) with V<sub>p(sec)</sub> = 15 V is:", o: ["7.5 V", "14.3 V", "15 V", "30 V"], a: "c", s: "The full secondary peak appears across the off diode." },
    { q: "On the negative half-cycle of a half-wave rectifier, the voltage across the load is:", o: ["The full negative peak", "Zero", "0.7 V", "Half the peak"], a: "b", s: "The diode is off, no current, no voltage across R<sub>L</sub>." }],
  qs: [], drills: ["halfwave"] },

{ id: "fullwave", unit: "C", name: "Full-wave rectifiers: centre-tapped and bridge", short: "Full-wave rectifiers", mins: 35, prereq: ["halfwave"],
  summary: "Using both half-cycles: the centre-tapped and bridge circuits, which diodes conduct, V<sub>avg</sub> = 2V<sub>p</sub>/π, double frequency and PIV.",
  goals: ["Trace the current path through a centre-tapped and a bridge rectifier on each half-cycle", "Calculate V<sub>p(out)</sub>, V<sub>avg</sub>, f<sub>out</sub> and PIV for both", "Compare half-wave, centre-tapped and bridge rectifiers"],
  body: `
<p>A full-wave rectifier makes current flow through the load <b>in the same direction on both half-cycles</b>, so it uses the <b>whole</b> input cycle (Q76).</p>
{{svg:fw}}
<ul><li>There are now <b>two pulses per input cycle</b>: <b>f<sub>out</sub> = 2f<sub>in</sub></b> (100 Hz from 50 Hz mains).</li>
<li>The average doubles: <b>V<sub>avg</sub> = 2V<sub>p</sub>/π = 0.637 V<sub>p</sub></b>.</li></ul>
<h3>1. Centre-tapped (CT) full-wave rectifier</h3>
{{img:r-ct-circuit|Centre-tapped full-wave rectifier: the centre tap is grounded and each half of the secondary feeds one diode}}
<p>The centre tap splits the secondary into <b>two equal halves</b>, each giving half the total secondary voltage.</p>
<ul><li><b>Positive half-cycle:</b> D<sub>1</sub> forward biased, D<sub>2</sub> reverse biased. Current flows through D<sub>1</sub> and the load.</li></ul>
{{img:r-ct-pos|Positive half-cycle: D<sub>1</sub> ON, D<sub>2</sub> OFF}}
<ul><li><b>Negative half-cycle:</b> D<sub>2</sub> forward biased, D<sub>1</sub> reverse biased. Current flows through D<sub>2</sub> and the load, <b>in the same direction</b>.</li></ul>
{{img:r-ct-neg|Negative half-cycle: D<sub>2</sub> ON, D<sub>1</sub> OFF}}
<div class="eq">V<sub>p(out)</sub> = V<sub>p(sec)</sub>/2 − 0.7,    PIV = 2V<sub>p(out)</sub> + 0.7 (≈ V<sub>p(sec)</sub> − 0.7)</div>
<p>Each diode must withstand almost the <b>whole</b> secondary peak: the off diode has the full secondary across it, minus the on diode's 0.7 V.</p>
<h3>2. Bridge full-wave rectifier</h3>
{{img:r-bridge-circuit|Bridge rectifier: four diodes D<sub>1</sub>–D<sub>4</sub>, no centre tap needed}}
<p>Four diodes in a diamond. On each half-cycle <b>two diodes in series</b> (on opposite sides of the bridge) conduct, and the other two are reverse biased.</p>
{{img:r-bridge-floyd|(a) Positive half-cycle: D<sub>1</sub> and D<sub>2</sub> conduct. (b) Negative half-cycle: D<sub>3</sub> and D<sub>4</sub> conduct. The load current is in the same direction both times}}
<div class="note"><b>How to find the conducting pair in any bridge (Q75).</b> Start at the + end of the secondary. Go through the only diode that points <b>away</b> from that corner (anode to cathode) to the + output. Pass through the load to the − output, then through the diode that points <b>towards</b> the − end of the secondary. Diode labels differ between drawings, so always trace; never memorise “D1 and D2”.</div>
{{img:r-bridge-output|Bridge output: back-to-back humps, no gaps}}
<div class="eq">V<sub>p(out)</sub> = V<sub>p(sec)</sub> − 1.4 V,    PIV = V<sub>p(out)</sub> + 0.7 (≈ V<sub>p(sec)</sub> − 0.7)</div>
<p>Two diodes are in the current path, so <b>two drops</b> (1.4 V) come off the peak.</p>
<div class="ex"><b>Worked example.</b> A 12 V rms secondary feeds a silicon bridge (50 Hz mains).<ol class="steps">
<li>V<sub>p(sec)</sub> = 1.414 × 12 = 16.97 V.</li>
<li>V<sub>p(out)</sub> = 16.97 − 1.4 = <b>15.57 V</b>.</li>
<li>V<sub>avg</sub> = 2 × 15.57/π = <b>9.91 V</b>.</li>
<li>PIV = 15.57 + 0.7 = <b>16.3 V</b>; f<sub>out</sub> = <b>100 Hz</b>.</li></ol>
<b>Same idea, centre-tapped:</b> to get a similar output you need a 24 V rms (12-0-12) secondary: V<sub>p(sec)</sub> = 33.9 V, V<sub>p(out)</sub> = 16.97 − 0.7 = 16.3 V, but PIV = 2 × 16.3 + 0.7 = <b>33.2 V</b>, about twice the bridge's.</div>
<h3>Comparison</h3>
<table class="tbl"><tr><th></th><th>Half-wave</th><th>Centre-tapped</th><th>Bridge</th></tr>
<tr><td>Diodes</td><td>1</td><td>2</td><td>4</td></tr>
<tr><td>Transformer</td><td>Ordinary</td><td>Centre-tapped</td><td>Ordinary</td></tr>
<tr><td>V<sub>p(out)</sub></td><td>V<sub>p(sec)</sub> − 0.7</td><td>V<sub>p(sec)</sub>/2 − 0.7</td><td>V<sub>p(sec)</sub> − 1.4</td></tr>
<tr><td>V<sub>avg</sub></td><td>V<sub>p</sub>/π</td><td>2V<sub>p</sub>/π</td><td>2V<sub>p</sub>/π</td></tr>
<tr><td>f<sub>out</sub></td><td>f<sub>in</sub></td><td>2f<sub>in</sub></td><td>2f<sub>in</sub></td></tr>
<tr><td>PIV</td><td>V<sub>p(sec)</sub></td><td>2V<sub>p(out)</sub> + 0.7</td><td>V<sub>p(out)</sub> + 0.7</td></tr></table>
<p>The bridge needs no centre tap and its diodes need only about half the PIV of the centre-tapped circuit, at the cost of four diodes and an extra 0.7 V drop. If one bridge diode burns <b>open</b>, the circuit becomes a half-wave rectifier: the output frequency drops to f<sub>in</sub> and V<sub>avg</sub> halves.</p>`,
  formulas: [["Full-wave average", "V<sub>avg</sub> = 2V<sub>p</sub>/π = 0.637V<sub>p</sub>", ""], ["Full-wave frequency", "f<sub>out</sub> = 2f<sub>in</sub>", "100 Hz on 50 Hz mains"], ["Centre-tapped", "V<sub>p(out)</sub> = V<sub>p(sec)</sub>/2 − 0.7; PIV = 2V<sub>p(out)</sub> + 0.7", ""], ["Bridge", "V<sub>p(out)</sub> = V<sub>p(sec)</sub> − 1.4; PIV = V<sub>p(out)</sub> + 0.7", ""]],
  mistakes: ["Subtracting only one diode drop in a bridge (two diodes conduct at a time).", "Forgetting to halve the secondary in a centre-tapped circuit.", "Saying the full-wave output frequency equals the input frequency (it doubles).", "Memorising “D1 and D2 conduct” instead of tracing the drawing in front of you (Q75)."],
  recall: [["A full-wave rectifier uses ____ halves of the input cycle.", "both"], ["Full-wave V_avg = ____ V_p.", "2/π (0.637)"], ["Full-wave output frequency = ____ × input frequency.", "2"], ["In a bridge, ____ diodes conduct on each half-cycle, so V_p(out) = V_p(sec) − ____ V.", "two; 1.4"], ["Bridge PIV = V_p(out) + ____.", "0.7 V"]],
  check: [
    { q: "Bridge rectifier, V<sub>p(sec)</sub> = 15 V, silicon diodes. V<sub>p(out)</sub> =", o: ["13.6 V", "14.3 V", "7.5 V", "6.8 V"], a: "a", s: "Two diode drops: 15 − 1.4 = 13.6 V." },
    { q: "A full-wave rectifier runs on 50 Hz mains. The output pulse frequency is:", o: ["25 Hz", "50 Hz", "100 Hz", "200 Hz"], a: "c", s: "Two pulses per input cycle." },
    { q: "Compared with a centre-tapped full-wave rectifier, a bridge rectifier:", o: ["Needs a centre-tapped transformer", "Needs diodes with roughly half the PIV for the same output", "Uses only one diode", "Gives half-wave output"], a: "b", s: "Bridge PIV ≈ V<sub>p(out)</sub> + 0.7; CT PIV ≈ 2V<sub>p(out)</sub> + 0.7." },
    { q: "A full-wave output has V<sub>p</sub> = 15.7 V. V<sub>avg</sub> =", o: ["5.0 V", "10.0 V", "15.7 V", "11.1 V"], a: "b", s: "0.637 × 15.7 = 10.0 V." }],
  qs: [75, 76, 79], drills: ["bridge", "centretap"] },

{ id: "filter", unit: "C", name: "The capacitor-input filter and ripple", short: "Capacitor filter", mins: 30, prereq: ["fullwave"],
  summary: "How a reservoir capacitor smooths pulsating DC, ripple voltage V<sub>r(pp)</sub> ≈ V<sub>p</sub>/(fR<sub>L</sub>C), DC output, ripple factor and why full-wave is easier to filter.",
  goals: ["Describe the charge and discharge cycle of the filter capacitor", "Calculate ripple voltage, DC output and ripple factor", "Explain how C, R<sub>L</sub> and the rectifier type affect ripple"],
  body: `
<p>Pulsating DC is still far from a good DC source. A capacitor across the output acts as a <b>reservoir</b>: it stores charge at each peak and supplies the load in the low spots (Q77: its <i>function</i> is to filter).</p>
<h3>Charge and discharge (half-wave example)</h3>
{{img:r-cap-charge|(a) At switch-on the diode conducts and C charges to V<sub>p(in)</sub> − 0.7 V}}
{{img:r-cap-discharge|(b) After the peak the input falls below V<sub>C</sub>: the diode turns off and C discharges slowly through R<sub>L</sub>}}
{{img:r-cap-recharge|(c) When the input rises above V<sub>C</sub> again, the diode conducts briefly and tops C back up to the peak}}
<p>So the diode conducts only in <b>short bursts near each peak</b>, and the output becomes DC with a small sawtooth <b>ripple</b> (Q80).</p>
{{svg:filt}}
<h3>The numbers</h3>
<div class="eq">V<sub>r(pp)</sub> ≈ V<sub>p(rect)</sub> / (f R<sub>L</sub> C),    V<sub>DC</sub> ≈ V<sub>p(rect)</sub> − V<sub>r(pp)</sub>/2</div>
<ul><li>V<sub>p(rect)</sub> is the peak of the rectified voltage (after the diode drops).</li>
<li><b>f is the ripple frequency</b>: f<sub>in</sub> for half-wave (50 Hz), <b>2f<sub>in</sub> for full-wave</b> (100 Hz).</li>
<li>Since V<sub>p</sub>/R<sub>L</sub> ≈ I<sub>L</sub>, the same formula is V<sub>r(pp)</sub> ≈ I<sub>L</sub>/(fC).</li>
<li><b>Ripple factor</b> r = V<sub>r(pp)</sub>/V<sub>DC</sub>, often quoted as a percentage. Smaller is better.</li></ul>
<div class="ex"><b>Worked example.</b> Bridge rectifier, V<sub>p(rect)</sub> = 15.57 V, 50 Hz mains, R<sub>L</sub> = 1 kΩ, C = 1000 μF.<ol class="steps">
<li>Full-wave, so f = 100 Hz.</li>
<li>V<sub>r(pp)</sub> = 15.57 / (100 × 1000 × 0.001) = <b>0.156 V</b>.</li>
<li>V<sub>DC</sub> = 15.57 − 0.078 = <b>15.49 V</b>.</li>
<li>r = 0.156/15.49 = 0.010 = <b>1.0 %</b>.</li>
<li>Half-wave with the same parts: f = 50 Hz, so the ripple doubles to 0.31 V.</li></ol></div>
<h3>What reduces ripple</h3>
<ul><li><b>Bigger C</b>: stores more charge, droops less (double C → half the ripple).</li>
<li><b>Bigger R<sub>L</sub></b> (lighter load, less current): discharges more slowly.</li>
<li><b>Full-wave</b>: the capacitor is recharged twice as often, so it has only half as long to droop.</li></ul>
{{img:r-bridge-filter|Bridge rectifier with capacitor-input filter: a small C gives large ripple (c); a large C gives small ripple (d)}}
<h3>Two side effects</h3>
<ul><li><b>Surge current:</b> at switch-on the empty capacitor looks like a short circuit, so a large current flows through the diodes for a moment. Diodes need a surge rating; a fuse protects the transformer.</li>
<li><b>PIV rises in the half-wave circuit:</b> the capacitor holds +V<sub>p</sub> while the secondary swings to −V<sub>p</sub>, so PIV ≈ 2V<sub>p(in)</sub> − 0.7. (For full-wave circuits the PIV stays as in the previous lesson.)</li></ul>
<p>The regulator that follows (next lesson) removes most of the ripple that is left.</p>`,
  formulas: [["Ripple (peak-to-peak)", "V<sub>r(pp)</sub> ≈ V<sub>p(rect)</sub>/(fR<sub>L</sub>C) ≈ I<sub>L</sub>/(fC)", "f = f<sub>in</sub> (half-wave), 2f<sub>in</sub> (full-wave)"], ["DC output", "V<sub>DC</sub> ≈ V<sub>p(rect)</sub> − V<sub>r(pp)</sub>/2", ""], ["Ripple factor", "r = V<sub>r(pp)</sub>/V<sub>DC</sub>", "× 100 for %"], ["Half-wave PIV with C", "PIV ≈ 2V<sub>p(in)</sub> − 0.7", ""]],
  mistakes: ["Using 50 Hz for a full-wave ripple calculation (it is 100 Hz).", "Using μF as F: 1000 μF = 0.001 F.", "Saying the capacitor's job is “to store charge”: storing charge is <i>how</i> it filters (Q77)."],
  recall: [["The filter capacitor charges near each ____ and discharges through ____ between peaks.", "peak; the load (R_L)"], ["V_r(pp) ≈ V_p(rect) / ( ____ ).", "f R_L C"], ["For a full-wave rectifier, the ripple frequency is ____ the mains frequency.", "twice"], ["Doubling C ____ the ripple.", "halves"], ["Ripple factor r = ____ / ____.", "V_r(pp); V_DC"]],
  check: [
    { q: "Doubling the filter capacitance (same load) makes the ripple voltage:", o: ["About half", "About double", "Unchanged", "Zero"], a: "a", s: "V<sub>r</sub> ∝ 1/C." },
    { q: "Half-wave, V<sub>p(rect)</sub> = 20 V, 50 Hz, R<sub>L</sub> = 2 kΩ, C = 500 μF. V<sub>r(pp)</sub> ≈", o: ["0.4 V", "0.2 V", "4 V", "0.04 V"], a: "a", s: "20 / (50 × 2000 × 0.0005) = 20/50 = 0.4 V." },
    { q: "Why is a full-wave output easier to filter than a half-wave output?", o: ["The capacitor is recharged twice as often", "It has a higher peak voltage", "It has no diodes", "It runs at a lower frequency"], a: "a", s: "Ripple frequency 2f<sub>in</sub>: half the discharge time." },
    { q: "With a filter capacitor, the diodes of a rectifier conduct:", o: ["All the time", "Only in short bursts near each peak", "Only when the input is negative", "Never"], a: "b", s: "Only when the input rises above the capacitor voltage." }],
  qs: [77, 80], drills: ["ripple"] },

{ id: "regulator", unit: "C", name: "Voltage regulators: Zener and IC regulators", short: "Regulators", mins: 35, prereq: ["filter"],
  summary: "Why regulation is needed, the Zener I–V curve (I<sub>ZK</sub>, I<sub>ZT</sub>, I<sub>ZM</sub>), designing a Zener regulator, and the 78XX, 79XX and LM317 ICs.",
  goals: ["Explain why a supply needs a regulator", "Analyse a Zener regulator: I<sub>R</sub>, I<sub>L</sub>, I<sub>Z</sub>", "Choose the series resistor and spot when the Zener drops out", "Use 78XX/79XX part numbers and the LM317 formula"],
  body: `
{{img:r-need-reg|Changes in the mains and in the load change the filtered DC; the regulator keeps the output constant}}
<p>The filtered DC still has ripple, rises and falls with the mains, and sags when the load draws more current. A <b>voltage regulator</b> holds the output constant despite <b>input (line) changes</b> and <b>load changes</b>.</p>
<h3>1. The Zener diode in breakdown</h3>
{{img:r-zener-iv|Zener reverse characteristic: V<sub>Z</sub> at the test current I<sub>ZT</sub>, knee current I<sub>ZK</sub> and maximum current I<sub>ZM</sub>}}
<ul><li>Once past the knee, the reverse voltage stays almost exactly <b>V<sub>Z</sub></b> while the current changes a lot. That steep line is what makes it a regulator.</li>
<li><b>I<sub>ZK</sub></b> (knee current): the <b>minimum</b> current needed to stay in regulation (a few mA).</li>
<li><b>I<sub>ZT</sub></b>: the test current at which V<sub>Z</sub> is specified. <b>I<sub>ZM</sub></b>: the <b>maximum</b> current before the Zener overheats (P<sub>Z(max)</sub> = V<sub>Z</sub>I<sub>ZM</sub>).</li></ul>
<h3>2. The Zener regulator</h3>
{{img:r-zener-reg|The Zener regulator: R<sub>1</sub> in series from V<sub>in</sub>, the Zener in parallel with the load, V<sub>out</sub> = V<sub>Z</sub>}}
<div class="eq">V<sub>out</sub> = V<sub>Z</sub>,   I<sub>R</sub> = (V<sub>in</sub> − V<sub>Z</sub>)/R<sub>1</sub>,   I<sub>L</sub> = V<sub>Z</sub>/R<sub>L</sub>,   I<sub>Z</sub> = I<sub>R</sub> − I<sub>L</sub></div>
<p>R<sub>1</sub> drops the excess voltage. If the load draws more, the Zener takes less (and the other way round), so the load voltage stays at V<sub>Z</sub> (Q78).</p>
<div class="ex"><b>Worked example.</b> V<sub>in</sub> = 18 V, V<sub>Z</sub> = 12 V, R<sub>1</sub> = 220 Ω, R<sub>L</sub> = 1 kΩ.<ol class="steps">
<li>I<sub>R</sub> = (18 − 12)/220 = <b>27.3 mA</b>.</li>
<li>I<sub>L</sub> = 12/1000 = <b>12 mA</b>.</li>
<li>I<sub>Z</sub> = 27.3 − 12 = <b>15.3 mA</b>; Zener power = 12 × 0.0153 = 0.18 W.</li></ol></div>
<h3>3. Conditions for it to work</h3>
<ul><li>Keep at least I<sub>ZK</sub> flowing in the Zener in the worst case (lowest V<sub>in</sub>, heaviest load). From the slide: (V<sub>in</sub> − V<sub>out</sub>)/R<sub>1</sub> = I<sub>Z</sub> + V<sub>out</sub>/R<sub>load</sub> sets the requirement on R<sub>1</sub>:</li></ul>
<div class="eq">R<sub>1</sub> ≤ (V<sub>in(min)</sub> − V<sub>Z</sub>) / (I<sub>ZK</sub> + I<sub>L(max)</sub>)</div>
<ul><li>Keep I<sub>Z</sub> below I<sub>ZM</sub> in the other worst case (highest V<sub>in</sub>, no load).</li>
<li>If the load current increases too much, the Zener <b>shuts off</b> (the node drops below breakdown) and you just have a <b>voltage divider</b>: V<sub>L</sub> = V<sub>in</sub>R<sub>L</sub>/(R<sub>1</sub> + R<sub>L</sub>), below V<sub>Z</sub>.</li></ul>
<div class="ex"><b>Check for drop-out.</b> In the example above, what is the smallest R<sub>L</sub> that still regulates? The Zener drops out when I<sub>L</sub> reaches I<sub>R</sub> = 27.3 mA (taking I<sub>ZK</sub> ≈ 0): R<sub>L(min)</sub> = 12/0.0273 = <b>440 Ω</b>. With R<sub>L</sub> = 330 Ω the output is only 18 × 330/(220 + 330) = 10.8 V.</div>
<p class="small muted">Quality measures (from the textbook): line regulation = ΔV<sub>out</sub>/ΔV<sub>in</sub> × 100 %; load regulation = (V<sub>NL</sub> − V<sub>FL</sub>)/V<sub>FL</sub> × 100 %. Smaller is better.</p>
<h3>4. IC regulators</h3>
<p>A regulator IC is a whole circuit (transistors, resistors, a Zener reference) in a three-pin package. It trims ripply DC to a precise, rock-steady value.</p>
{{img:r-78xx|78XX fixed positive regulators: the last two digits give the output voltage. Pins: 1 input, 2 ground, 3 output}}
<ul><li><b>78XX</b>: fixed <b>positive</b> outputs (7805 = +5 V, 7812 = +12 V, 7815 = +15 V). <b>79XX</b>: fixed <b>negative</b> outputs (7905 = −5 V, 7915 = −15 V).</li>
<li>They typically need the input <b>at least about 3 V above</b> the output (a 7805 needs about 8 V in), even at the bottom of the ripple.</li>
<li>Pins differ: 78XX = input, ground, output; 79XX = ground, input, output. The metal tab is <b>not always ground</b>.</li>
<li><b>LM317</b> (positive) and <b>LM337</b> (negative) are adjustable, 1.2–37 V, up to 1.5 A:</li></ul>
<div class="eq">V<sub>out</sub> = 1.25 V (1 + R<sub>2</sub>/R<sub>1</sub>) + I<sub>adj</sub>R<sub>2</sub></div>
<div class="ex"><b>Worked example.</b> LM317 with R<sub>1</sub> = 240 Ω and R<sub>2</sub> = 2.2 kΩ (I<sub>adj</sub> ≈ 50 μA, often ignored): V<sub>out</sub> = 1.25 × (1 + 2200/240) + 0.00005 × 2200 = 1.25 × 10.17 + 0.11 = <b>12.8 V</b>.</div>
{{img:r-lm317|Lecture slide: 78XX/79XX pin-outs and the LM317 adjustable regulator}}`,
  formulas: [["Zener regulator", "V<sub>out</sub> = V<sub>Z</sub>; I<sub>R</sub> = (V<sub>in</sub> − V<sub>Z</sub>)/R; I<sub>L</sub> = V<sub>Z</sub>/R<sub>L</sub>; I<sub>Z</sub> = I<sub>R</sub> − I<sub>L</sub>", ""], ["Series resistor", "R ≤ (V<sub>in(min)</sub> − V<sub>Z</sub>)/(I<sub>ZK</sub> + I<sub>L(max)</sub>)", ""], ["Zener drop-out", "V<sub>L</sub> = V<sub>in</sub>R<sub>L</sub>/(R + R<sub>L</sub>) when this is below V<sub>Z</sub>", ""], ["LM317", "V<sub>out</sub> = 1.25(1 + R<sub>2</sub>/R<sub>1</sub>) + I<sub>adj</sub>R<sub>2</sub>", "1.2–37 V, up to 1.5 A"], ["78XX / 79XX", "+XX V / −XX V; input ≥ output + ~3 V", ""]],
  mistakes: ["Adding I<sub>L</sub> to I<sub>R</sub> to get I<sub>Z</sub>: the Zener gets what is left over, I<sub>R</sub> − I<sub>L</sub>.", "Assuming V<sub>out</sub> = V<sub>Z</sub> without checking that I<sub>Z</sub> is positive (above I<sub>ZK</sub>).", "Thinking 79XX regulators give positive outputs."],
  recall: [["A regulator keeps the output constant despite changes in the ____ and the ____.", "input (mains); load"], ["The minimum Zener current for regulation is the ____ current I_ZK.", "knee"], ["In a Zener regulator, I_Z = ____ − ____.", "I_R; I_L"], ["If the load draws too much current the Zener ____ and the circuit becomes a voltage ____.", "drops out of breakdown (shuts off); divider"], ["A 7815 gives ____ V; a 7915 gives ____ V.", "+15; −15"], ["LM317: V_out = 1.25(1 + ____).", "R₂/R₁"]],
  check: [
    { q: "Zener regulator: V<sub>in</sub> = 15 V, V<sub>Z</sub> = 9.1 V, R = 270 Ω, R<sub>L</sub> = 1 kΩ. I<sub>Z</sub> ≈", o: ["12.8 mA", "21.9 mA", "9.1 mA", "31.0 mA"], a: "a", s: "I<sub>R</sub> = 5.9/270 = 21.9 mA; I<sub>L</sub> = 9.1 mA; I<sub>Z</sub> = 12.8 mA." },
    { q: "A 7912 regulator gives an output of:", o: ["+12 V", "−12 V", "+9 V", "1.25 V"], a: "b", s: "79XX = negative, XX = 12." },
    { q: "If the load on a Zener regulator draws too much current:", o: ["The output rises above V<sub>Z</sub>", "The Zener leaves breakdown and the output falls below V<sub>Z</sub>", "The Zener current increases", "Nothing changes"], a: "b", s: "I<sub>Z</sub> = I<sub>R</sub> − I<sub>L</sub> falls to zero; the circuit becomes a divider." },
    { q: "LM317 with R<sub>1</sub> = 240 Ω and R<sub>2</sub> = 720 Ω (ignore I<sub>adj</sub>). V<sub>out</sub> =", o: ["3.75 V", "5.0 V", "1.25 V", "4.0 V"], a: "b", s: "1.25 × (1 + 3) = 5.0 V." }],
  qs: [78], drills: ["zener", "lm317"] },

{ id: "complete", unit: "C", name: "The complete supply and fault-finding", short: "Complete supply", mins: 30, prereq: ["regulator"],
  summary: "Analyse whole supplies block by block (the past-paper Zener supply and the lecture's 7805 supply) and diagnose faults from meter readings.",
  goals: ["Follow the waveform through every block of a supply", "Check component ratings in a complete design", "Diagnose open diodes, open or shorted capacitors and open connections from readings"],
  body: `
<h3>1. The 12 V Zener supply (the past-paper figure)</h3>
{{img:r-zener-supply|AC input → transformer → bridge (D<sub>1</sub>–D<sub>4</sub>) → capacitive filter C<sub>1</sub> → Zener regulator (R<sub>1</sub> + 12 V D<sub>5</sub>) → load}}
<table class="tbl"><tr><th>Point</th><th>Waveform</th><th>Past paper</th></tr>
<tr><td>Transformer secondary</td><td>Smaller AC sine wave</td><td></td></tr>
<tr><td>Bridge output (no C)</td><td>Full-wave humps, no gaps, 2f<sub>in</sub></td><td>Q79 waveform C; Q75 the conducting pair; Q76 “uses both halves”</td></tr>
<tr><td>Across C<sub>1</sub></td><td>DC with a sawtooth ripple</td><td>Q77 filter; Q80 waveform A</td></tr>
<tr><td>Across R<sub>L</sub></td><td>Flat 12 V DC</td><td>Q78 the Zener holds the voltage constant</td></tr></table>
<h3>2. The 5 V, 500 mA IC supply from the lecture</h3>
{{img:r-ic-supply|½ A fuse, ON/OFF switch, 117 V → 12.6 V transformer, 1 A bridge diodes, 3 × 1000 μF 35 V capacitors (3000 μF), 7805 regulator: +5 V at 500 mA}}
<div class="ex"><b>Check the design (US mains: 60 Hz, so the ripple frequency is 120 Hz).</b><ol class="steps">
<li>V<sub>p(sec)</sub> = 1.414 × 12.6 = 17.8 V; V<sub>p(rect)</sub> = 17.8 − 1.4 = 16.4 V.</li>
<li>Ripple at 500 mA: V<sub>r(pp)</sub> ≈ I/(fC) = 0.5/(120 × 0.003) = 1.4 V, so the input to the 7805 dips to about 15 V.</li>
<li>The 7805 needs at least 5 + 3 = 8 V: 15 V is plenty.</li>
<li>Capacitor rating 35 V &gt; 16.4 V ✓. Diode PIV ≈ 16.4 + 0.7 = 17.1 V. Each diode carries half the load current on average (0.25 A) against a 1 A rating ✓.</li>
<li>The 7805 drops about 15.7 − 5 ≈ 10.7 V at 0.5 A, about 5 W, so it needs a heat sink.</li></ol></div>
<h3>3. Fault-finding</h3>
<p>Work out what each meter <b>should</b> read, compare it with what it <b>does</b> read, and find the first block where they disagree.</p>
<table class="tbl"><tr><th>Fault</th><th>Symptom</th></tr>
<tr><td>One bridge diode open</td><td>Output becomes half-wave: ripple frequency f<sub>in</sub>, ripple roughly doubles, DC falls</td></tr>
<tr><td>Filter capacitor open</td><td>No smoothing: a DC meter reads the full-wave average ≈ 0.637V<sub>p</sub> instead of ≈ V<sub>p</sub></td></tr>
<tr><td>Filter capacitor shorted</td><td>Output 0 V; diodes or fuse blow; transformer overloaded</td></tr>
<tr><td>Leaky (degraded) capacitor</td><td>Lower DC and larger ripple</td></tr>
<tr><td>Zener open</td><td>Output rises above V<sub>Z</sub> (towards V<sub>in</sub>R<sub>L</sub>/(R + R<sub>L</sub>))</td></tr>
<tr><td>Open connection to the load</td><td>0 V at the load while the earlier stages read normally</td></tr></table>
<div class="ex"><b>The lecture's question: “What could be wrong with this circuit?”</b>
{{img:r-fault|115 V rms, 10 : 1 transformer, bridge, C = 100 μF, R<sub>L</sub> = 10 kΩ. DMM1 = 11.5 V ac, DMM2 = 10.3 V dc, DMM3 = 0 V dc}}
<ol class="steps"><li><b>DMM1:</b> 115/10 = 11.5 V rms. Correct, so the mains and transformer are fine.</li>
<li><b>Expected DMM2:</b> V<sub>p(sec)</sub> = 1.414 × 11.5 = 16.3 V; after the bridge about 14.9 V. With 100 μF and a light 10 kΩ load the ripple is tiny (≈ 14.9/(120 × 10 000 × 0.0001) ≈ 0.12 V), so DMM2 should read about <b>14.8 V</b>.</li>
<li><b>Measured DMM2 = 10.3 V</b> ≈ 0.637 × 16.3 V: exactly what a DC meter reads on <b>unfiltered</b> full-wave pulses. The rectifier works but nothing is smoothing: the <b>capacitor is open</b> (or disconnected).</li>
<li><b>DMM3 = 0 V</b> while DMM2 shows 10.3 V: no voltage reaches R<sub>L</sub>, so there is an <b>open connection</b> between the filter output and the load (at the terminal marked ○).</li>
<li>Conclusion: two faults: an <b>open filter capacitor</b> and an <b>open line to the load</b>.</li></ol></div>`,
  formulas: [["Rectifier + filter + regulator check", "V<sub>min</sub> = V<sub>p(rect)</sub> − V<sub>r(pp)</sub> ≥ V<sub>out</sub> + ~3 V", "For a 78XX regulator"], ["Regulator dissipation", "P ≈ (V<sub>in(avg)</sub> − V<sub>out</sub>) × I<sub>L</sub>", ""]],
  mistakes: ["Forgetting that a DC voltmeter reads the <i>average</i> of a pulsating waveform.", "Blaming the transformer when the AC reading is correct: start from the first wrong reading."],
  recall: [["An open diode in a bridge makes the output ____-wave, with ripple frequency ____ the mains frequency.", "half; equal to"], ["An open filter capacitor makes a DC meter read about ____ V_p on a full-wave output.", "0.637"], ["A 7805 needs its input to stay at least about ____ V.", "8"], ["Fault-finding: find the first point where the ____ reading differs from the ____ one.", "measured; expected"]],
  check: [
    { q: "A bridge supply's DC meter reads about 0.637 V<sub>p</sub> instead of nearly V<sub>p</sub>. The most likely fault is:", o: ["Open filter capacitor", "Shorted transformer", "Open Zener", "Open fuse"], a: "a", s: "0.637 V<sub>p</sub> is the average of unfiltered full-wave pulses." },
    { q: "One diode in a bridge rectifier on 50 Hz mains goes open. The ripple frequency becomes:", o: ["100 Hz", "50 Hz", "25 Hz", "0 Hz"], a: "b", s: "It now works as a half-wave rectifier." },
    { q: "The output of a 12 V Zener regulator rises to 16 V. A likely cause is:", o: ["Zener diode open", "Load shorted", "Capacitor too large", "Fuse blown"], a: "a", s: "Without the Zener, the output is just the divider (or V<sub>in</sub> with a light load)." },
    { q: "In the lecture's 7805 supply the input dips to about 15 V. Is that enough?", o: ["Yes, it needs only about 8 V", "No, it needs at least 20 V", "No, it needs exactly 5 V", "Yes, any voltage works"], a: "a", s: "Output + about 3 V = 8 V." }],
  qs: [], drills: [] },

/* =========================== UNIT D =========================== */
{ id: "bjt", unit: "D", name: "BJT basics: structure, currents, α and β", short: "BJT basics", mins: 40, prereq: ["bias"],
  summary: "NPN and PNP structure and symbols, how a BJT works, I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub>, α and β, operating regions, switching and ohmmeter tests.",
  goals: ["Draw NPN and PNP symbols with their current directions", "Use I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub>, I<sub>C</sub> = βI<sub>B</sub> and α = β/(β + 1)", "Name the bias of each junction in each region", "Predict ohmmeter readings on a transistor"],
  body: `
<p>A bipolar junction transistor (BJT) is <b>three</b> doped regions forming <b>two</b> p–n junctions: <b>emitter</b> (heavily doped), <b>base</b> (very thin, lightly doped) and <b>collector</b> (large, moderately doped). NPN has a p-type base; PNP has an n-type base.</p>
{{svg:bjt}}
<p>The arrow is on the <b>emitter</b> and shows <b>conventional</b> emitter current (Q38): out for NPN (“<b>N</b>ot <b>P</b>ointing i<b>N</b>”), in for PNP.</p>
<h3>How it works (NPN, active region)</h3>
<ol class="steps"><li>The base-emitter junction is <b>forward</b> biased: the emitter injects electrons into the base.</li>
<li>The base is <b>thin and lightly doped</b>, so very few of those electrons <b>recombine</b> there (Q40). That small recombination current is I<sub>B</sub>.</li>
<li>The base-collector junction is <b>reverse</b> biased: its field sweeps almost all the electrons into the collector as I<sub>C</sub>.</li>
<li>A small base current controls a large collector current: the BJT is a <b>current-controlled</b> device (Q37, Q50). (FETs are voltage-controlled.)</li></ol>
<h3>Currents, α and β</h3>
<div class="eq">I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub>,   I<sub>C</sub> = βI<sub>B</sub>,   I<sub>C</sub> = αI<sub>E</sub>,   I<sub>E</sub> = (β + 1)I<sub>B</sub></div>
<div class="eq">α = β/(β + 1),    β = α/(1 − α)</div>
<ul><li><b>β</b> (β<sub>DC</sub>, h<sub>FE</sub>) is the <b>common-emitter</b> current gain, typically 50–300 (Q41).</li>
<li><b>α</b> is the <b>common-base</b> gain. Since I<sub>E</sub> &gt; I<sub>C</sub>, α is always <b>just below 1</b> (0.95–0.995) (Q42).</li></ul>
<div class="ex"><b>Worked example.</b> β = 99 and I<sub>C</sub> = 10 mA.<ol class="steps"><li>I<sub>B</sub> = 10/99 = 0.101 mA.</li><li>I<sub>E</sub> = 10 + 0.101 = 10.1 mA.</li><li>α = 99/100 = 0.99 (check: 10/10.1 = 0.99).</li></ol></div>
<h3>Operating regions</h3>
<table class="tbl"><tr><th>Region</th><th>B–E junction</th><th>B–C junction</th><th>Use</th></tr>
<tr><td>Cutoff</td><td>Reverse (or off)</td><td>Reverse</td><td>Switch OFF: I<sub>C</sub> ≈ 0</td></tr>
<tr><td>Active</td><td>Forward</td><td>Reverse</td><td>Amplifier: I<sub>C</sub> = βI<sub>B</sub></td></tr>
<tr><td>Saturation</td><td>Forward</td><td>Forward</td><td>Switch ON: V<sub>CE(sat)</sub> ≈ 0.2 V</td></tr>
<tr><td>Reverse-active</td><td>Reverse</td><td>Forward</td><td>Rarely used</td></tr></table>
<p>As a <b>switch</b> the transistor sits in <b>cutoff</b> or <b>saturation</b> (Q54). In the <b>active</b> region its collector-emitter path acts like a resistance set by I<sub>B</sub>, a <b>variable resistor</b>, which is how it amplifies (Q46).</p>
<p><b>Polarities for active operation.</b> NPN: base <b>positive</b> relative to the emitter, <b>negative</b> relative to the collector. PNP: base <b>negative</b> relative to the emitter, <b>positive</b> relative to the collector (Q52). Forward-biased V<sub>BE</sub> ≈ 0.7 V (Si), 0.3 V (Ge) (Q53).</p>
<h3>Electron flow versus conventional current</h3>
<p>NPN: conventional current flows <b>in</b> at the collector and base and <b>out</b> at the emitter, so electrons flow in at the emitter. PNP: conventional current in at the emitter, out at the base and collector, so electrons flow <b>in at the collector and the base</b> (Q43).</p>
<h3>Testing with an ohmmeter</h3>
<p>Treat the BJT as two diodes back to back meeting at the base. NPN: both anodes at the base. With the + probe on an NPN base, both the B–E and B–C junctions are forward biased, so both read <b>low</b> (Q45); with the − probe on the base both read high. Collector to emitter reads high both ways. A junction that reads <b>low both ways (shorted) or high both ways (open)</b> means the transistor is <b>faulty</b> (Q51).</p>`,
  formulas: [["Currents", "I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub>; I<sub>C</sub> = βI<sub>B</sub>; I<sub>E</sub> = (β + 1)I<sub>B</sub>", ""], ["α and β", "α = I<sub>C</sub>/I<sub>E</sub> = β/(β + 1); β = α/(1 − α)", "α &lt; 1 always"], ["Junction drops", "V<sub>BE</sub> ≈ 0.7 V (Si), 0.3 V (Ge); V<sub>CE(sat)</sub> ≈ 0.2 V", ""]],
  mistakes: ["Saying the emitter arrow shows electron flow. It shows conventional current (Q38).", "Mixing up the region table (saturation = both junctions forward, Q39).", "Dividing I<sub>B</sub> by I<sub>C</sub> to get β (gives 0.011 in Q55).", "Forgetting the base terminal when asked where electrons enter a PNP (Q43)."],
  recall: [["The three BJT terminals are the ____, ____ and ____.", "emitter; base; collector"], ["The base is made thin and lightly doped so that ____ in the base is minimal.", "recombination"], ["β is the common-____ current gain; α is the common-____ current gain.", "emitter; base"], ["α = β / ( ____ ).", "β + 1"], ["Saturation: both junctions ____ biased. Cutoff: both ____ biased.", "forward; reverse"], ["A BJT switch uses the ____ and ____ regions.", "cutoff; saturation"]],
  check: [
    { q: "A transistor has β = 120. Its α is:", o: ["0.992", "0.99", "1.008", "121"], a: "a", s: "120/121 = 0.9917." },
    { q: "In the active region of an NPN transistor:", o: ["B–E forward, B–C reverse", "Both forward", "Both reverse", "B–E reverse, B–C forward"], a: "a", s: "Active = amplifier region." },
    { q: "I<sub>E</sub> = 5 mA and β = 99. I<sub>B</sub> =", o: ["0.05 mA", "0.0505 mA", "4.95 mA", "0.5 mA"], a: "a", s: "I<sub>B</sub> = I<sub>E</sub>/(β + 1) = 5/100 = 0.05 mA." },
    { q: "The emitter arrow on an NPN symbol:", o: ["Points out of the emitter", "Points into the emitter", "Shows electron flow", "Is on the base"], a: "a", s: "NPN: Not Pointing iN." }],
  qs: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55], drills: ["alphabeta"] },

{ id: "bjtdc", unit: "D", name: "BJT DC circuits: measuring β, bias and design", short: "BJT circuits", mins: 45, prereq: ["bjt", "dcirc"],
  summary: "A step-by-step method for BJT DC problems: β from measured voltages, base bias, grounded base, cutoff, saturation checks and designing R<sub>B</sub>, R<sub>C</sub> and R<sub>E</sub>.",
  goals: ["Find β from labelled node voltages", "Solve base-bias and grounded-base circuits", "Check for saturation and cutoff", "Design R<sub>B</sub>, R<sub>C</sub> and R<sub>E</sub> for given currents and voltages"],
  body: `
<h3>The method</h3>
<ol class="steps"><li><b>Identify</b> NPN (arrow out) or PNP (arrow in).</li>
<li><b>Assume active</b>: |V<sub>BE</sub>| = 0.7 V. NPN: V<sub>E</sub> = V<sub>B</sub> − 0.7. PNP: V<sub>E</sub> = V<sub>B</sub> + 0.7.</li>
<li><b>One current from Ohm's law</b>, using the resistor whose two end voltages you know (I<sub>B</sub> through R<sub>B</sub>, or I<sub>E</sub> through R<sub>E</sub>).</li>
<li><b>The other currents</b>: I<sub>C</sub> = βI<sub>B</sub>, I<sub>E</sub> = (β + 1)I<sub>B</sub>, I<sub>C</sub> = αI<sub>E</sub>.</li>
<li><b>Find V<sub>C</sub></b> and check |V<sub>CE</sub>| &gt; 0.2 V. If not, it is <b>saturated</b>: I<sub>C</sub> = (V<sub>CC</sub> − 0.2)/R<sub>C</sub>, and I<sub>C</sub> &lt; βI<sub>B</sub>.</li>
<li>If the B–E junction cannot be forward biased at all, it is in <b>cutoff</b>: all currents zero (Q68).</li></ol>
<h3>1. Base bias (NPN, emitter grounded)</h3>
<div class="eq">I<sub>B</sub> = (V<sub>BB</sub> − 0.7)/R<sub>B</sub>,   I<sub>C</sub> = βI<sub>B</sub>,   V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub></div>
<div class="ex"><b>Q64–67 circuit.</b> V<sub>BB</sub> = 5 V, R<sub>B</sub> = 100 kΩ, V<sub>CC</sub> = 10 V, R<sub>C</sub> = 2 kΩ, β = 100.<ol class="steps">
<li>I<sub>B</sub> = 4.3/100 kΩ = 43 μA.</li><li>I<sub>C</sub> = 100 × 0.043 = 4.3 mA; I<sub>E</sub> = 4.343 mA; V<sub>E</sub> = 0.</li>
<li>V<sub>CE</sub> = 10 − 4.3 × 2 = 1.4 V &gt; 0.2 V: <b>active</b>, so the answers stand.</li>
<li><b>Now try β = 200:</b> βI<sub>B</sub> = 8.6 mA would need a 17.2 V drop across R<sub>C</sub>, more than the 10 V supply. So it is <b>saturated</b>: I<sub>C</sub> = (10 − 0.2)/2 kΩ = <b>4.9 mA</b>, not 8.6 mA.</li></ol></div>
<h3>2. Grounded base with an emitter resistor</h3>
<div class="ex"><b>PNP (Q60–63).</b> R<sub>E</sub> = 2 kΩ to +10 V, base grounded, R<sub>C</sub> = 1 kΩ to −10 V, β = 100.<ol class="steps">
<li>PNP: V<sub>E</sub> = 0 + 0.7 = +0.7 V.</li><li>I<sub>E</sub> = (10 − 0.7)/2 kΩ = 4.65 mA.</li>
<li>I<sub>B</sub> = 4.65/101 = 0.046 mA; I<sub>C</sub> = αI<sub>E</sub> = 0.99 × 4.65 = 4.60 mA.</li>
<li>V<sub>C</sub> = −10 + 4.6 × 1 = −5.4 V; V<sub>EC</sub> = 6.1 V &gt; 0.2 V: active.</li></ol>
<b>NPN (Q71–73).</b> Base grounded, R<sub>E</sub> to −15 V: V<sub>E</sub> = −0.7 V. For I<sub>E</sub> = 4.3 mA: R<sub>E</sub> = (−0.7 − (−15))/4.3 mA = 14.3/4.3 = <b>3.33 kΩ</b>.</div>
<h3>3. Measuring β from node voltages</h3>
<p>Turn every labelled voltage into a current with Ohm's law (current = voltage across the resistor ÷ R), use KCL at the transistor, then β = I<sub>C</sub>/I<sub>B</sub>.</p>
<div class="ex"><b>Q56.</b> PNP, 5 kΩ from +10 V to the emitter, base to ground through 100 kΩ, collector to −10 V through 5 kΩ. Measured V<sub>B</sub> = 1.0 V, V<sub>E</sub> = 1.7 V.<ol class="steps">
<li>I<sub>E</sub> = (10 − 1.7)/5 kΩ = 1.66 mA. I<sub>B</sub> = 1.0/100 kΩ = 0.01 mA.</li>
<li>I<sub>C</sub> = 1.66 − 0.01 = 1.65 mA, so β = 1.65/0.01 = <b>165</b>.</li>
<li>V<sub>C</sub> = −10 + 1.65 × 5 = <b>−1.75 V</b> (Q57).</li></ol>
<b>Careful (Q59):</b> when a resistor carries I<sub>C</sub> + I<sub>B</sub>, subtract I<sub>B</sub> before dividing.</div>
<h3>4. Cutoff and saturation as a switch</h3>
<ul><li><b>Cutoff (Q68):</b> an NPN with its base at 0 V and its emitter returned to ground through a resistor cannot get V<sub>BE</sub> = 0.7 V (the emitter would need to be at −0.7 V). All currents are zero and V<sub>C</sub> = V<sub>CC</sub>.</li>
<li><b>Saturation (Q70):</b> V<sub>CE</sub> = 0.2 V, so I<sub>C</sub> = (V<sub>CC</sub> − 0.2)/R<sub>C</sub> = (10 − 0.2)/4.7 kΩ = 2.085 mA, whatever β says. The minimum base current to get there is I<sub>C(sat)</sub>/β.</li></ul>
<h3>5. Design: choose a resistor</h3>
<div class="eq">R = (voltage it must drop) / (current through it)</div>
<ul><li>R<sub>C</sub> = (V<sub>CC</sub> − V<sub>C</sub>)/I<sub>C</sub>. Q73: (15 − 5)/5 mA = <b>2 kΩ</b>.</li>
<li>R<sub>B</sub> = (V<sub>CC</sub> − 0.7)/I<sub>B</sub>. Q74: (15 − 0.7)/0.0715 mA = <b>200 kΩ</b>.</li>
<li>R<sub>E</sub> = (V<sub>E</sub> − V<sub>EE</sub>)/I<sub>E</sub>.</li></ul>`,
  formulas: [["Base bias", "I<sub>B</sub> = (V<sub>BB</sub> − 0.7)/R<sub>B</sub>; V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub>", ""], ["Saturation", "I<sub>C(sat)</sub> = (V<sub>CC</sub> − 0.2)/R<sub>C</sub>; saturated if βI<sub>B</sub> &gt; I<sub>C(sat)</sub>", ""], ["Grounded base", "NPN: V<sub>E</sub> = −0.7 V. PNP: V<sub>E</sub> = +0.7 V", ""], ["Design", "R = V across it / I through it", ""]],
  mistakes: ["Using I<sub>C</sub> = βI<sub>B</sub> without checking for saturation.", "Putting a PNP emitter 0.7 V <i>below</i> the base (it is above).", "Forgetting a resistor may carry I<sub>C</sub> + I<sub>B</sub> (Q59).", "Answering 0.7 V for V<sub>E</sub> when the emitter is wired straight to ground (Q67)."],
  recall: [["For an NPN with grounded emitter, V_B ≈ ____ V.", "0.7"], ["For a PNP with grounded base, V_E ≈ ____ V.", "+0.7"], ["If βI_B gives V_CE below 0.2 V, the transistor is ____ and I_C = ____.", "saturated; (V_CC − 0.2)/R_C"], ["Design rule: R = ____ / ____.", "voltage across it; current through it"], ["β from measurements: β = ____ / ____.", "I_C; I_B"]],
  check: [
    { q: "NPN: V<sub>BB</sub> = 3 V, R<sub>B</sub> = 23 kΩ, β = 100, V<sub>CC</sub> = 12 V, R<sub>C</sub> = 1 kΩ. V<sub>CE</sub> =", o: ["2 V", "10 V", "0.2 V", "11.9 V"], a: "a", s: "I<sub>B</sub> = 2.3/23k = 0.1 mA; I<sub>C</sub> = 10 mA; V<sub>CE</sub> = 12 − 10 = 2 V." },
    { q: "Same circuit with R<sub>C</sub> = 2 kΩ. The transistor is:", o: ["Active", "Saturated", "Cut off", "Reverse-active"], a: "b", s: "βI<sub>B</sub> = 10 mA would drop 20 V across 2 kΩ, more than 12 V: saturated, I<sub>C</sub> = 11.8/2 = 5.9 mA." },
    { q: "PNP, base grounded, R<sub>E</sub> = 1 kΩ to +5 V. I<sub>E</sub> =", o: ["4.3 mA", "5.0 mA", "5.7 mA", "0.7 mA"], a: "a", s: "V<sub>E</sub> = +0.7 V; (5 − 0.7)/1k = 4.3 mA." },
    { q: "Design R<sub>C</sub> for I<sub>C</sub> = 2 mA and V<sub>C</sub> = 6 V from a 12 V supply:", o: ["3 kΩ", "6 kΩ", "2 kΩ", "12 kΩ"], a: "a", s: "(12 − 6)/2 mA = 3 kΩ." }],
  qs: [56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74], drills: ["basebias", "groundedbase"] }
];
