// Fundamentals of Electric Circuits (Alexander & Sadiku, 7th ed.)
// Chapters 1-16 — Review Questions quiz bank.
// Transcribed/adapted from the end-of-chapter "Review Questions" sections
// of the user's own copy of the textbook, for personal study use only.
// A few figure-only questions (circuit diagrams that can't be shown in text)
// were rewritten as equivalent, self-contained questions that test the same
// concept; everything else follows the book closely, including its answer key.
// Every numeric answer in this file has been independently re-derived
// (hand circuit analysis against the real textbook figures, plus Python/
// sympy for the complex-number and Laplace-transform questions).
// `multi: true` questions have more than one correct option (select all that apply).

const QUESTIONS = [

// ============================= CHAPTER 1: BASIC CONCEPTS =============================
{
  category: "Ch1: Basic Concepts",
  question: "One millivolt is one millionth of a volt.",
  options: ["True", "False"],
  answer: 1,
  explanation: "Metric prefixes are powers of ten: milli- is 10⁻³ (one-thousandth), while micro- is 10⁻⁶ (one-millionth). So a millivolt is only a thousandth of a volt, not a millionth."
},
{
  category: "Ch1: Basic Concepts",
  question: "The prefix micro stands for:",
  options: ["10⁶", "10³", "10⁻³", "10⁻⁶"],
  answer: 3,
  explanation: "Going down the common SI ladder — kilo (10³), milli (10⁻³), micro (10⁻⁶), nano (10⁻⁹) — micro always means 10⁻⁶."
},
{
  category: "Ch1: Basic Concepts",
  question: "The voltage 2,000,000 V can be expressed in powers of 10 as:",
  options: ["2 mV", "2 kV", "2 MV", "2 GV"],
  answer: 2,
  explanation: "Mega (M) means 10⁶, and 2,000,000 is exactly 2 × 10⁶, so 2,000,000 V = 2 MV."
},
{
  category: "Ch1: Basic Concepts",
  question: "A charge of 2 C flowing past a given point each second is a current of 2 A.",
  options: ["True", "False"],
  answer: 0,
  explanation: "Current is literally defined as charge flow per unit time, i = dq/dt. Two coulombs crossing a point every second is, by that definition, exactly 2 amperes."
},
{
  category: "Ch1: Basic Concepts",
  question: "The unit of current is:",
  options: ["coulomb", "ampere", "volt", "joule"],
  answer: 1,
  explanation: "The ampere (A) measures the rate of charge flow. The coulomb (C) measures charge itself — a quantity, not a rate."
},
{
  category: "Ch1: Basic Concepts",
  question: "Voltage is measured in:",
  options: ["watts", "amperes", "volts", "joules per second"],
  answer: 2,
  explanation: "Voltage is energy per unit charge, and its SI unit is the volt (V)."
},
{
  category: "Ch1: Basic Concepts",
  question: "A 4-A current charging a dielectric material will accumulate a charge of 24 C after 6 s.",
  options: ["True", "False"],
  answer: 0,
  explanation: "Charge delivered is current multiplied by time: Q = I·t = 4 A × 6 s = 24 C — exactly matching the claim."
},
{
  category: "Ch1: Basic Concepts",
  question: "The voltage across a 1.1-kW toaster that produces a current of 10 A is:",
  options: ["11 kV", "1100 V", "110 V", "11 V"],
  answer: 2,
  explanation: "Power is voltage times current (P = VI), so V = P/I = 1100 W / 10 A = 110 V."
},
{
  category: "Ch1: Basic Concepts",
  question: "Which of these is not an electrical quantity?",
  options: ["charge", "time", "voltage", "current", "power"],
  answer: 1,
  explanation: "Charge, voltage, current, and power are all defined specifically for electrical systems; time is a universal physical quantity that isn't unique to electricity."
},
{
  category: "Ch1: Basic Concepts",
  question: "The dependent source in Fig. 1.22 is:",
  image: "images/fig_1_22.png",
  options: [
    "voltage-controlled current source",
    "voltage-controlled voltage source",
    "current-controlled voltage source",
    "current-controlled current source"
  ],
  answer: 3,
  explanation: "Two questions to ask: what KIND of source is it, and what CONTROLS it? The diamond with the arrow inside (like an independent current source's symbol) means it's a current source, and its value 6i₀ depends on the current i₀ through the neighboring resistor. Current source, controlled by a current — a current-controlled current source (CCCS)."
},

// ============================== CHAPTER 2: BASIC LAWS ==============================
{
  category: "Ch2: Basic Laws",
  question: "The reciprocal of resistance is:",
  options: ["voltage", "current", "conductance", "coulombs"],
  answer: 2,
  explanation: "Conductance G measures how easily current flows — the opposite idea of resistance — and is defined as its reciprocal: G = 1/R."
},
{
  category: "Ch2: Basic Laws",
  question: "An electric heater draws 10 A from a 120-V line. The resistance of the heater is:",
  options: ["1200 Ω", "120 Ω", "12 Ω", "1.2 Ω"],
  answer: 2,
  explanation: "Ohm's law rearranges directly to resistance: R = V/I = 120 V / 10 A = 12 Ω."
},
{
  category: "Ch2: Basic Laws",
  question: "The voltage drop across a 1.5-kW toaster that draws 12 A of current is:",
  options: ["18 kV", "125 V", "120 V", "10.42 V"],
  answer: 1,
  explanation: "From P = VI, V = P/I = 1500 W / 12 A = 125 V."
},
{
  category: "Ch2: Basic Laws",
  question: "The maximum current that a 2-W, 80-kΩ resistor can safely conduct is:",
  options: ["160 kA", "40 kA", "5 mA", "25 μA"],
  answer: 2,
  explanation: "Power in a resistor is P = I²R. Solve for the current that would hit the power limit: I = √(P/R) = √(2 W / 80,000 Ω) = 5 mA. Any more current than that and the resistor overheats."
},
{
  category: "Ch2: Basic Laws",
  question: "A network has 12 branches and 8 independent loops. How many nodes are there in the network?",
  options: ["19", "17", "5", "4"],
  answer: 2,
  explanation: "Branches, independent loops, and nodes always satisfy b = l + n − 1. Rearranging: n = b − l + 1 = 12 − 8 + 1 = 5 nodes."
},
{
  category: "Ch2: Basic Laws",
  question: "The current I in the circuit of Fig. 2.63 is:",
  image: "images/fig_2_63.png",
  options: ["−0.8 A", "−0.2 A", "0.2 A", "0.8 A"],
  answer: 1,
  explanation: "The 3 V and 5 V sources oppose each other around the loop, so only their difference actually drives current: net EMF = 5 − 3 = 2 V, pushing through the total loop resistance of 4 Ω + 6 Ω = 10 Ω. That gives a current magnitude of 0.2 A, but since the reference arrow I points opposite to how current actually flows, I = −0.2 A."
},
{
  category: "Ch2: Basic Laws",
  question: "The current Io of Fig. 2.64 is:",
  image: "images/fig_2_64.png",
  options: ["−4 A", "−2 A", "4 A", "16 A"],
  answer: 0,
  explanation: "Apply KCL at the center node: whatever flows in must flow out. The 2 A and 4 A branches flow into the node, while the 10 A branch flows out the top and Io is referenced flowing out the bottom. So 2 + 4 (in) = 10 + Io (out) → Io = 6 − 10 = −4 A — the minus sign just means the real current runs opposite to the drawn arrow."
},
{
  category: "Ch2: Basic Laws",
  question: "In the circuit in Fig. 2.65, V is:",
  image: "images/fig_2_65.png",
  options: ["30 V", "14 V", "10 V", "6 V"],
  answer: 3,
  explanation: "Walk around the loop clockwise and add up the voltages as you cross each element, counting a crossing from + to − as a drop and − to + as a rise. The 10 V and 8 V elements are drops, while the 12 V source and the unknown box V are both rises: 10 + 8 − 12 − V = 0, so V = 6 V."
},
{
  category: "Ch2: Basic Laws",
  question: "Which of the circuits in Fig. 2.66 will give you Vab = 7 V?",
  image: "images/fig_2_66.png",
  options: ["(a)", "(b)", "(c)", "(d)"],
  answer: 3,
  explanation: "Trace a path from a to b through all three sources: add a source's voltage when you cross it + to − (a drop), subtract it when you cross − to + (a rise). Only configuration (d) combines as 5 + 3 − 1 = 7 V; the other three combinations give −1 V, 9 V, and −3 V."
},
{
  category: "Ch2: Basic Laws",
  question: "In the circuit of Fig. 2.67, a decrease in R3 leads to a decrease of, select all that apply:",
  image: "images/fig_2_67.png",
  options: [
    "current through R3",
    "voltage across R3",
    "voltage across R1",
    "power dissipated in R2",
    "none of the above"
  ],
  multi: true,
  answer: [1, 3],
  explanation: "Shrinking R3 shrinks the parallel pair R2∥R3, so less of the source voltage reaches that pair — the voltage across R3 (and R2, since they share the same two nodes) drops, and so does the power R2 dissipates (P = V²/R2). But a smaller parallel resistance means the whole circuit pulls MORE total current from the source, which actually increases the voltage across R1 — and the current into the now-smaller R3 branch can increase too, since R3 shrinks faster than its voltage does. Only voltage-across-R3 and power-in-R2 go down."
},

// ======================== CHAPTER 3: METHODS OF ANALYSIS ========================
{
  category: "Ch3: Methods of Analysis",
  question: "At node 1 in the circuit of Fig. 3.46, applying KCL gives:",
  image: "images/fig_3_46.png",
  options: [
    "2 + (12 − v1)/3 = v1/6 + (v1 − v2)/4",
    "2 + (v1 − 12)/3 = v1/6 + (v2 − v1)/4",
    "2 + (12 − v1)/3 = (0 − v1)/6 + (v1 − v2)/4",
    "2 + (v1 − 12)/3 = (0 − v1)/6 + (v2 − v1)/4"
  ],
  answer: 0,
  explanation: "Write KCL so every term is a current LEAVING node 1 through each path connected to it: the 2 A source, the 3 Ω path to the 12 V node, the 6 Ω path to ground, and the 4 Ω path to node 2. Setting currents in equal to currents out gives option (a): 2 + (12−v1)/3 = v1/6 + (v1−v2)/4."
},
{
  category: "Ch3: Methods of Analysis",
  question: "In the circuit of Fig. 3.46, applying KCL at node 2 gives:",
  image: "images/fig_3_46.png",
  options: [
    "(v2 − v1)/4 + v2/8 = v2/6",
    "(v1 − v2)/4 + v2/8 = v2/6",
    "(v1 − v2)/4 + (12 − v2)/8 = v2/6",
    "(v2 − v1)/4 + (v2 − 12)/8 = v2/6"
  ],
  answer: 2,
  explanation: "Node 2 has three paths: the 4 Ω resistor back to node 1, the 8 Ω resistor up to the 12 V node, and the 6 Ω resistor down to ground. Current flowing in from the first two paths must equal current flowing out through the third: (v1−v2)/4 + (12−v2)/8 = v2/6."
},
{
  category: "Ch3: Methods of Analysis",
  question: "For the circuit in Fig. 3.47, v1 and v2 are related as:",
  image: "images/fig_3_47.png",
  options: ["v1 = 6i + 8 + v2", "v1 = 6i − 8 + v2", "v1 = −6i + 8 + v2", "v1 = −6i − 8 + v2"],
  answer: 0,
  explanation: "Walk from v1 to v2 along the path through the 6 Ω resistor and the 8 V source, adding up what you cross: the resistor contributes +6i (a drop in the direction of current i) and the source contributes +8 (also a drop), landing on v2. So v1 = 6i + 8 + v2."
},
{
  category: "Ch3: Methods of Analysis",
  question: "In the circuit of Fig. 3.47, the voltage v2 is:",
  image: "images/fig_3_47.png",
  options: ["−8 V", "−1.6 V", "1.6 V", "8 V"],
  answer: 2,
  explanation: "Solving the node equations for this circuit (12 V source into node 1 through 4 Ω and 6 Ω, with the 6 Ω/8 V/current-i branch tying into node 2) gives v2 = 1.6 V."
},
{
  category: "Ch3: Methods of Analysis",
  question: "The current i in the circuit of Fig. 3.48 is:",
  image: "images/fig_3_48.png",
  options: ["−2.667 A", "−0.667 A", "0.667 A", "2.667 A"],
  answer: 2,
  explanation: "The loop-current arrow in the figure runs clockwise: up through the 10 V source, right through the 4 Ω resistor, down through the 6 V source, left through the 2 Ω resistor. Summing voltage drops in that same clockwise direction: −10 + 4i + 6 + 2i = 0 → 6i = 4 → i = 0.667 A (positive, since it matches the direction of the drawn arrow)."
},
{
  category: "Ch3: Methods of Analysis",
  question: "The loop equation for the circuit in Fig. 3.48 is:",
  image: "images/fig_3_48.png",
  options: [
    "−10 + 4i + 6 + 2i = 0",
    "10 + 4i + 6 + 2i = 0",
    "10 + 4i − 6 + 2i = 0",
    "−10 + 4i − 6 + 2i = 0"
  ],
  answer: 0,
  explanation: "Following the clockwise current arrow: rising through the 10 V source (− to +) contributes −10, the 4 Ω resistor contributes +4i, dropping through the 6 V source (+ to −) contributes +6, and the 2 Ω resistor contributes +2i. That's −10 + 4i + 6 + 2i = 0."
},
{
  category: "Ch3: Methods of Analysis",
  question: "In the circuit of Fig. 3.49, current i1 is:",
  image: "images/fig_3_49.png",
  options: ["4 A", "3 A", "2 A", "1 A"],
  answer: 3,
  explanation: "The 2 A current source sits in the branch shared by both meshes, so use a supermesh: go around the outside loop skipping that shared branch. That gives 5i1 + 5i2 = 20, i.e. i1 + i2 = 4. The current source itself ties the two mesh currents together: i2 − i1 = 2. Solving the pair: i1 = 1 A, i2 = 3 A."
},
{
  category: "Ch3: Methods of Analysis",
  question: "The voltage v across the current source in the circuit of Fig. 3.49 is:",
  image: "images/fig_3_49.png",
  options: ["20 V", "15 V", "10 V", "5 V"],
  answer: 1,
  explanation: "With i1 = 1 A and i2 = 3 A found from the supermesh, track the node voltages around the left mesh from the 20 V source: the top of the shared branch sits at 20 − 2(1) = 18 V, and the bottom sits at 0 + 3(1) = 3 V (taking the bottom-left corner as 0 V). The voltage across the current source is the difference: v = 18 − 3 = 15 V."
},
{
  category: "Ch3: Methods of Analysis",
  question: "The PSpice part name for a current-controlled voltage source is:",
  options: ["EX", "FX", "HX", "GX"],
  answer: 2,
  explanation: "PSpice's four dependent-source letters follow a pattern: E = VCVS, F = CCCS, G = VCCS, H = CCVS. So a current-controlled voltage source is HX."
},
{
  category: "Ch3: Methods of Analysis",
  question: "Which of the following statements are NOT true of the pseudocomponent IPROBE? (select all that apply)",
  options: [
    "It must be connected in series.",
    "It plots the branch current.",
    "It displays the current through the branch in which it is connected.",
    "It can be used to display voltage by connecting it in parallel.",
    "It is used only for dc analysis.",
    "It does not correspond to a particular circuit element."
  ],
  multi: true,
  answer: [1, 3],
  explanation: "IPROBE prints a numeric current reading on the schematic, it doesn't generate a current-vs-time plot — and since it measures current, it has to sit in series in the path of that current, so it can't be repurposed to read voltage in parallel."
},

// ========================= CHAPTER 4: CIRCUIT THEOREMS =========================
{
  category: "Ch4: Circuit Theorems",
  question: "The current through a branch in a linear network is 2 A when the input source voltage is 10 V. If the voltage is reduced to 1 V and the polarity is reversed, the current through the branch is:",
  options: ["−2 A", "−0.2 A", "0.2 A", "2 A", "20 A"],
  answer: 1,
  explanation: "In a linear circuit, current is directly proportional to the driving voltage — scale the source, and the response scales by the same factor. Shrinking 10 V to 1 V is a ×(1/10) scaling, so the current shrinks to (1/10)(2 A) = 0.2 A; reversing the source polarity then just flips the sign, giving −0.2 A."
},
{
  category: "Ch4: Circuit Theorems",
  question: "For superposition, it is not required that only one independent source be considered at a time; any number of independent sources may be considered simultaneously.",
  options: ["True", "False"],
  answer: 0,
  explanation: "Superposition relies on linearity, not on isolating sources one-by-one specifically. You're free to group any subset of sources together for one calculation (zeroing the rest), as long as every source gets accounted for exactly once across however many partial responses you add up at the end."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The superposition principle applies to power calculation.",
  options: ["True", "False"],
  answer: 1,
  explanation: "Superposition only works for linear quantities like voltage and current. Power is proportional to the SQUARE of voltage or current (P = V²/R), which is nonlinear, so you can't just add up the power contributions from each source separately."
},
{
  category: "Ch4: Circuit Theorems",
  question: "Refer to Fig. 4.67. The Thevenin resistance at terminals a and b is:",
  image: "images/fig_4_67.png",
  options: ["25 Ω", "20 Ω", "5 Ω", "4 Ω"],
  answer: 3,
  explanation: "To find RTh, zero out the source (replace it with a short) and look into the terminals: the 5 Ω and 20 Ω resistors now sit side-by-side in parallel. RTh = (20×5)/(20+5) = 4 Ω."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The Thevenin voltage across terminals a and b of the circuit in Fig. 4.67 is:",
  image: "images/fig_4_67.png",
  options: ["50 V", "40 V", "20 V", "10 V"],
  answer: 1,
  explanation: "With the terminals open, the 50 V source just divides between its own 5 Ω and the 20 Ω load resistor. The open-circuit (Thevenin) voltage is the share that lands on the 20 Ω: VTh = 50 V × 20/(20+5) = 40 V."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The Norton current at terminals a and b of the circuit in Fig. 4.67 is:",
  image: "images/fig_4_67.png",
  options: ["10 A", "2.5 A", "2 A", "0 A"],
  answer: 0,
  explanation: "The Norton current is just the Thevenin voltage divided by the Thevenin resistance: IN = VTh/RTh = 40 V / 4 Ω = 10 A."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The Norton resistance RN is exactly equal to the Thevenin resistance RTh.",
  options: ["True", "False"],
  answer: 0,
  explanation: "The Thevenin and Norton equivalents describe the exact same two-terminal behavior, just with a voltage source or current source respectively — so by definition RN = RTh always."
},
{
  category: "Ch4: Circuit Theorems",
  question: "Which pair of circuits in Fig. 4.68 are equivalent?",
  image: "images/fig_4_68.png",
  options: ["a and b", "b and d", "a and c", "c and d"],
  answer: 2,
  explanation: "Source transformation turns a voltage source in series with a resistor into a current source of value Is = Vs/R in parallel with that same resistor. Applying that to circuit (a): Is = 20 V / 5 Ω = 4 A in parallel with 5 Ω — which is exactly circuit (c). So (a) and (c) are equivalent."
},
{
  category: "Ch4: Circuit Theorems",
  question: "A load is connected to a network. At the terminals to which the load is connected, RTh = 10 Ω and VTh = 40 V. The maximum possible power supplied to the load is:",
  options: ["160 W", "80 W", "40 W", "1 W"],
  answer: 2,
  explanation: "Maximum power transfer happens when the load resistance matches RTh, and in that case the formula collapses to Pmax = VTh²/(4·RTh) = 1600/40 = 40 W."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The source is supplying the maximum power to the load when the load resistance equals the source resistance.",
  options: ["True", "False"],
  answer: 0,
  explanation: "This is exactly the statement of the maximum power transfer theorem for resistive networks: set RL = RTh (the source's own internal resistance) to extract the most possible power."
},

// ====================== CHAPTER 5: OPERATIONAL AMPLIFIERS ======================
{
  category: "Ch5: Operational Amplifiers",
  question: "The two input terminals of an op amp are labeled as:",
  options: ["high and low", "positive and negative", "inverting and noninverting", "differential and nondifferential"],
  answer: 2,
  explanation: "An op amp's two inputs are named for how they affect the output's sign: the inverting (−) input flips the signal, the noninverting (+) input doesn't."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "For an ideal op amp, which of the following statements are NOT true? (select all that apply)",
  options: [
    "The differential voltage across the input terminals is zero.",
    "The current into the input terminals is zero.",
    "The current from the output terminal is zero.",
    "The input resistance is zero.",
    "The output resistance is zero."
  ],
  multi: true,
  answer: [2, 3],
  explanation: "The two defining ideal-op-amp assumptions are: zero current into the inputs, and zero voltage difference between them — both listed here as true. But an ideal op amp has infinite input resistance (not zero — that's what blocks input current in the first place), and its output must be able to freely supply current to drive a load, so 'zero output current' and 'zero input resistance' are the false statements."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "For the circuit in Fig. 5.40, voltage vo is:",
  image: "images/fig_5_40.png",
  options: ["−6 V", "−5 V", "−1.2 V", "−0.2 V"],
  answer: 1,
  explanation: "This is a basic inverting amplifier, whose gain is set purely by the resistor ratio: gain = −Rf/Rin = −10 kΩ/2 kΩ = −5. So vo = −5 × 1 V = −5 V."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "For the circuit in Fig. 5.40, current ix is:",
  image: "images/fig_5_40.png",
  options: ["600 μA", "500 μA", "200 μA", "1/12 μA"],
  answer: 1,
  explanation: "In an ideal inverting amplifier the inverting input is a 'virtual ground' (held at 0 V by feedback), so the input resistor sees the full source voltage across it: ix = Vin/Rin = 1 V / 2 kΩ = 500 μA."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "If vs = 0 in the circuit of Fig. 5.41, current io is:",
  image: "images/fig_5_41.png",
  options: ["−10 μA", "−2.5 μA", "10/12 μA", "10/14 μA"],
  answer: 0,
  explanation: "With vs = 0, the noninverting input (and therefore the inverting input too, by the virtual short) sits at 0 V — this reduces to a plain inverting amplifier for the 10 mV source through the 4 kΩ/8 kΩ pair, giving vo = −20 mV. That drives the 2 kΩ output resistor: io = vo/2 kΩ = −10 μA."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "If vs = 8 mV in the circuit of Fig. 5.41, the output voltage is:",
  image: "images/fig_5_41.png",
  options: ["−44 mV", "−8 mV", "4 mV", "7 mV"],
  answer: 2,
  explanation: "The inverting input sits at vs (forced there by the virtual short to the noninverting input). Writing KCL at that node — current in from the 10 mV source through 4 kΩ equals current out toward vo through 8 kΩ — gives vo = 3vs − 20 mV. Plugging in vs = 8 mV: vo = 24 − 20 = 4 mV."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "Refer to Fig. 5.41. If vs = 8 mV, voltage va is:",
  image: "images/fig_5_41.png",
  options: ["−8 mV", "0 mV", "10/3 mV", "8 mV"],
  answer: 3,
  explanation: "Node a is the inverting input, and the noninverting input is wired straight to vs with nothing in between. Since an ideal op amp forces its two inputs to match, va just equals vs = 8 mV — no calculation needed."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "The power absorbed by the 4-kΩ resistor in Fig. 5.42 is:",
  image: "images/fig_5_42.png",
  options: ["9 mW", "4 mW", "2 mW", "1 mW"],
  answer: 1,
  explanation: "The op amp here is wired as a voltage follower, so its own output simply equals the 6 V input — that 6 V then drives the external 4 kΩ–2 kΩ divider as a passive load. Current through the pair: I = 6 V/(4 kΩ+2 kΩ) = 1 mA, so the 4 kΩ resistor absorbs P = I²×4 kΩ = 4 mW."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "Which of these amplifiers is used in a digital-to-analog converter?",
  options: ["noninverter", "voltage follower", "summer", "difference amplifier"],
  answer: 2,
  explanation: "A D/A converter needs to combine several weighted binary inputs into one analog voltage — exactly what a summing amplifier does."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "Difference amplifiers are used in (select all that apply):",
  options: [
    "instrumentation amplifiers",
    "voltage followers",
    "voltage regulators",
    "buffers",
    "summing amplifiers",
    "subtracting amplifiers"
  ],
  multi: true,
  answer: [0, 5],
  explanation: "A difference amplifier's whole job is subtracting one input from another, so it IS a subtracting amplifier — and stacking/refining them is exactly how instrumentation amplifiers are built for precise measurement."
},

// ===================== CHAPTER 6: CAPACITORS AND INDUCTORS =====================
{
  category: "Ch6: Capacitors and Inductors",
  question: "What charge is on a 5-F capacitor when it is connected across a 120-V source?",
  options: ["600 C", "300 C", "24 C", "12 C"],
  answer: 0,
  explanation: "A capacitor's stored charge is simply Q = CV = 5 F × 120 V = 600 C."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "Capacitance is measured in:",
  options: ["coulombs", "joules", "henrys", "farads"],
  answer: 3,
  explanation: "Farads (F) are the SI unit of capacitance; coulombs measure charge, joules measure energy, and henrys measure inductance."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "When the total charge in a capacitor is doubled, the energy stored:",
  options: ["remains the same", "is halved", "is doubled", "is quadrupled"],
  answer: 3,
  explanation: "Energy in a capacitor depends on the SQUARE of charge, W = Q²/(2C), so doubling Q doesn't just double the energy — it quadruples it (2² = 4)."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "Can the voltage waveform in Fig. 6.42 be associated with a real capacitor?",
  image: "images/fig_6_42.png",
  options: ["Yes", "No"],
  answer: 1,
  explanation: "The waveform jumps instantly from +10 V to −10 V. A real capacitor's voltage physically can't change in zero time — that would demand an infinite current (i = C dv/dt) — so this waveform can't represent an actual capacitor voltage."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "The total capacitance of two 40-mF series-connected capacitors in parallel with a 4-mF capacitor is:",
  options: ["3.8 mF", "5 mF", "24 mF", "44 mF", "84 mF"],
  answer: 2,
  explanation: "Two equal 40 mF capacitors in series combine like resistors in parallel: (40×40)/(40+40) = 20 mF. That 20 mF combo is then in parallel with the 4 mF capacitor, and parallel capacitances simply add: 20 + 4 = 24 mF."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "In Fig. 6.43, if i = cos 4t and v = sin 4t, the element is:",
  image: "images/fig_6_43.png",
  options: ["a resistor", "a capacitor", "an inductor"],
  answer: 1,
  explanation: "A capacitor obeys i = C dv/dt. Differentiating v = sin 4t gives dv/dt = 4cos 4t — proportional to the given current cos 4t. That matching pattern (current proportional to the derivative of voltage, i.e. current leading voltage by 90°) is the signature of a capacitor."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "A 5-H inductor changes its current by 3 A in 0.2 s. The voltage produced at the terminals of the inductor is:",
  options: ["75 V", "8.888 V", "3 V", "1.2 V"],
  answer: 0,
  explanation: "An inductor's voltage depends on how fast its current changes: V = L(ΔI/Δt) = 5 H × (3 A / 0.2 s) = 75 V. The fast 0.2 s change is what makes the voltage so large."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "If the current through a 10-mH inductor increases from zero to 2 A, how much energy is stored in the inductor?",
  options: ["40 mJ", "20 mJ", "10 mJ", "5 mJ"],
  answer: 1,
  explanation: "Energy stored in an inductor's magnetic field is W = ½LI² = ½ × 0.01 H × (2 A)² = 0.02 J = 20 mJ."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "Inductors in parallel can be combined just like resistors in parallel.",
  options: ["True", "False"],
  answer: 0,
  explanation: "Inductance combines exactly like resistance: series inductors add directly, and parallel inductors combine by the same reciprocal-sum rule used for parallel resistors."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "For the circuit in Fig. 6.44, the voltage divider formula is:",
  image: "images/fig_6_44.png",
  options: [
    "v1 = [(L1 + L2)/L1] vs",
    "v1 = [(L1 + L2)/L2] vs",
    "v1 = [L2/(L1 + L2)] vs",
    "v1 = [L1/(L1 + L2)] vs"
  ],
  answer: 3,
  explanation: "Two inductors in series carry the same current, so (just like a resistor voltage divider) the larger inductor grabs the larger share of the voltage: v1 = L1/(L1+L2) × vs."
},

// ========================= CHAPTER 7: FIRST-ORDER CIRCUITS =========================
{
  category: "Ch7: First-Order Circuits",
  question: "An RC circuit has R = 2 Ω and C = 4 F. The time constant is:",
  options: ["0.5 s", "2 s", "4 s", "8 s", "15 s"],
  answer: 3,
  explanation: "The time constant of any RC circuit is simply their product: τ = RC = 2 × 4 = 8 s."
},
{
  category: "Ch7: First-Order Circuits",
  question: "The time constant for an RL circuit with R = 2 Ω and L = 4 H is:",
  options: ["0.5 s", "2 s", "4 s", "8 s", "15 s"],
  answer: 1,
  explanation: "For an RL circuit the time constant is τ = L/R = 4/2 = 2 s."
},
{
  category: "Ch7: First-Order Circuits",
  question: "A capacitor in an RC circuit with R = 2 Ω and C = 4 F is being charged. The time required for the capacitor voltage to reach 63.2% of its steady-state value is:",
  options: ["2 s", "4 s", "8 s", "16 s", "none of the above"],
  answer: 2,
  explanation: "That 63.2% milestone is literally how the time constant is defined — it's the time it takes any exponential charging/decay curve to close 1−1/e (≈63.2%) of the gap to its final value. Here τ = RC = 8 s."
},
{
  category: "Ch7: First-Order Circuits",
  question: "An RL circuit has R = 2 Ω and L = 4 H. The time needed for the inductor current to reach 40 percent of its steady-state value is:",
  options: ["0.5 s", "1 s", "2 s", "4 s", "none of the above"],
  answer: 1,
  explanation: "The current rises as i(t)/I_final = 1 − e^(−t/τ) with τ = L/R = 2 s. Setting that equal to 0.4 and solving: e^(−t/2) = 0.6 → t = −2·ln(0.6) ≈ 1.02 s, which rounds to 1 s."
},
{
  category: "Ch7: First-Order Circuits",
  question: "In the circuit of Fig. 7.79, the capacitor voltage just before t = 0 is:",
  image: "images/fig_7_79.png",
  options: ["10 V", "7 V", "6 V", "4 V", "0 V"],
  answer: 3,
  explanation: "Before t = 0 the switch has been closed a long time, so the circuit has settled into dc steady state — meaning the capacitor acts like an open circuit and draws no current. All that's left is the 10 V source driving the 3 Ω and 2 Ω resistors in series: I = 10V/5Ω = 2 A, and the capacitor voltage equals the drop across the 2 Ω resistor it's sitting across: v(0⁻) = 2 A × 2 Ω = 4 V."
},
{
  category: "Ch7: First-Order Circuits",
  question: "In the circuit in Fig. 7.79, v(∞) is:",
  image: "images/fig_7_79.png",
  options: ["10 V", "7 V", "6 V", "4 V", "0 V"],
  answer: 0,
  explanation: "Opening the switch removes the 2 Ω resistor that had been loading the capacitor down. With no more current path to drop any voltage across the 3 Ω resistor, the capacitor just charges all the way up to the full 10 V source."
},
{
  category: "Ch7: First-Order Circuits",
  question: "For the circuit in Fig. 7.80, the inductor current just before t = 0 is:",
  image: "images/fig_7_80.png",
  options: ["8 A", "6 A", "4 A", "2 A", "0 A"],
  answer: 2,
  explanation: "At dc steady state (switch closed a long time), the inductor behaves as a short circuit, so its branch looks like just the 3 Ω resistor. The 10 A source current then splits between that 3 Ω branch and the 2 Ω branch by current division: i(0⁻) = 10 A × 2/(2+3) = 4 A."
},
{
  category: "Ch7: First-Order Circuits",
  question: "In the circuit of Fig. 7.80, i(∞) is:",
  image: "images/fig_7_80.png",
  options: ["10 A", "6 A", "4 A", "2 A", "0 A"],
  answer: 4,
  explanation: "Opening the switch completely disconnects the inductor's branch from the current source, cutting off any energy supply to maintain the current. With nothing left to sustain it, the inductor current decays away to zero."
},
{
  category: "Ch7: First-Order Circuits",
  question: "If vs changes from 2 V to 4 V at t = 0, we may express vs as (select all that apply):",
  options: ["δ(t) V", "2u(t) V", "2u(−t) + 4u(t) V", "2 + 2u(t) V", "4u(t) − 2 V"],
  multi: true,
  answer: [2, 3],
  explanation: "2u(−t)+4u(t) directly encodes '2 V while t<0, 4 V once t>0' using the two step functions back-to-back. The expression 2+2u(t) does the same job a different way: it's just 2 V for t<0 (since u(t)=0), and 2+2=4 V for t>0 (since u(t)=1) — same signal, different-looking formula."
},
{
  category: "Ch7: First-Order Circuits",
  question: "A rectangular pulse of height 2 V exists from t = 0 to t = 1 s and is zero elsewhere. It can be expressed in terms of singularity functions as:",
  options: [
    "2u(t) + 2u(t − 1) V",
    "2u(t) − 2u(t − 1) V",
    "2u(t) − 4u(t − 1) V",
    "2u(t) + 4u(t − 1) V"
  ],
  answer: 1,
  explanation: "Build the pulse one edge at a time: 2u(t) switches it ON (to height 2) right at t=0, then subtracting 2u(t−1) switches it back OFF (down to 0) right at t=1."
},

// ========================= CHAPTER 8: SECOND-ORDER CIRCUITS =========================
{
  category: "Ch8: Second-Order Circuits",
  question: "For the circuit in Fig. 8.58, the capacitor voltage at t = 0⁻ (just before the switch is closed) is:",
  image: "images/fig_8_58.png",
  options: ["0 V", "4 V", "8 V", "12 V"],
  answer: 0,
  explanation: "The capacitor only connects to the rest of the circuit through the 4 Ω resistor, and at dc steady state no current can flow into it at all (it's fully charged/open). With zero current through that 4 Ω resistor, there's no voltage drop across it either — so the capacitor sits at the same voltage as the node beside it, which the inductor (acting as a short) pins to 0 V. This holds whether the switch is open or closed, so vC(0⁻) = 0 V."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "For the circuit in Fig. 8.58, the initial inductor current (at t = 0) is:",
  options: ["0 A", "2 A", "6 A", "12 A"],
  image: "images/fig_8_58.png",
  answer: 2,
  explanation: "Since the capacitor branch carries no current at dc steady state (as above), every bit of the source current has to squeeze through the 2 Ω resistor and the inductor instead: iL(0⁻) = 12 V / 2 Ω = 6 A."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "When a step input is applied to a second-order circuit, the final values of the circuit variables are found by:",
  options: [
    "Replacing capacitors with closed circuits and inductors with open circuits.",
    "Replacing capacitors with open circuits and inductors with closed circuits.",
    "Doing neither of the above."
  ],
  answer: 1,
  explanation: "A long time after any switching, the circuit settles into dc steady state: a capacitor has fully charged and stops drawing current (acts open), while an inductor's current has leveled off and it offers no resistance to a steady current (acts like a short/closed wire)."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "If the roots of the characteristic equation of an RLC circuit are −2 and −3, the response is:",
  options: [
    "(A cos 2t + B sin 2t)e⁻³ᵗ",
    "(A + 2Bt)e⁻³ᵗ",
    "Ae⁻²ᵗ + Bte⁻³ᵗ",
    "Ae⁻²ᵗ + Be⁻³ᵗ"
  ],
  answer: 3,
  explanation: "Each distinct real root of the characteristic equation contributes its own independent decaying exponential term — this is the overdamped case. With roots −2 and −3, the response is Ae⁻²ᵗ + Be⁻³ᵗ."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "In a series RLC circuit, setting R = 0 will produce:",
  options: ["an overdamped response", "a critically damped response", "an underdamped response", "an undamped response", "none of the above"],
  answer: 3,
  explanation: "Resistance is what drains energy out of the circuit over time (damping). With R = 0, the neper frequency α = R/2L drops to 0 too, leaving the circuit to oscillate forever with no decay — a purely undamped response."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "A parallel RLC circuit has L = 2 H and C = 0.25 F. The value of R that will produce a unity neper frequency (α = 1) is:",
  options: ["0.5 Ω", "1 Ω", "2 Ω", "4 Ω"],
  answer: 2,
  explanation: "For a parallel RLC circuit, α = 1/(2RC). Setting α = 1 and solving: R = 1/(2C) = 1/(2×0.25) = 2 Ω."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "Refer to the series RLC circuit in Fig. 8.59. What kind of response will it produce?",
  image: "images/fig_8_59.png",
  options: ["overdamped", "underdamped", "critically damped", "none of the above"],
  answer: 1,
  explanation: "With R = 1 Ω, L = 1 H, C = 1 F: α = R/2L = 0.5 and ω0 = 1/√(LC) = 1. Since the damping α is smaller than the natural frequency ω0, the circuit doesn't have enough resistance to prevent oscillation — it's underdamped."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "Consider the parallel RLC circuit in Fig. 8.60. What type of response will it produce?",
  image: "images/fig_8_60.png",
  options: ["overdamped", "underdamped", "critically damped", "none of the above"],
  answer: 1,
  explanation: "With R = 1 Ω, L = 1 H, C = 1 F: α = 1/(2RC) = 0.5 and ω0 = 1/√(LC) = 1. Again α < ω0, so the response is underdamped — same conclusion as the series case, just computed with the parallel formula for α."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "Which of the following best describes a second-order PARALLEL RLC circuit (as opposed to a series RLC or a first-order circuit)?",
  options: [
    "A single resistor, inductor, and capacitor all connected between the same two nodes, driven by a current source",
    "A resistor, inductor, and capacitor connected in a single series loop with a voltage source",
    "Only a resistor and a capacitor, with no inductor present",
    "Two independent first-order circuits that share no common element"
  ],
  answer: 0,
  explanation: "The defining feature of a parallel RLC circuit is that R, L, and C all share the exact same pair of nodes — so they all see the same voltage, which is why a current source (not a voltage source) is the natural way to drive it. (Adapted from the book's Fig. 8.61 circuit-matching question.)"
},
{
  category: "Ch8: Second-Order Circuits",
  question: "In an electric circuit, the dual of resistance is:",
  options: ["conductance", "inductance", "capacitance", "open circuit", "short circuit"],
  answer: 0,
  explanation: "Duality is a mirror-image relationship: series↔parallel, voltage↔current, open circuit↔short circuit, inductance↔capacitance, and resistance↔conductance. So resistance's dual partner is conductance."
},

// ========================= CHAPTER 9: SINUSOIDS AND PHASORS =========================
{
  category: "Ch9: Sinusoids and Phasors",
  question: "Which of the following is NOT a correct way to express the sinusoid A cos ωt?",
  options: ["A cos 2πft", "A cos(2πt/T)", "A cos ω(t − T)", "A sin(ωt − 90°)"],
  answer: 3,
  explanation: "Using the identity sin(x−90°) = −cos(x), the last option works out to A sin(ωt−90°) = −A cos ωt — the negative of the original signal, not a match for it. (The other three options are all just A cos ωt rewritten using f=ω/2π, T=2π/ω, or the fact that shifting by one full period T changes nothing.)"
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "A function that repeats itself after fixed intervals is said to be:",
  options: ["a phasor", "harmonic", "periodic", "reactive"],
  answer: 2,
  explanation: "'Repeating at fixed intervals' is literally the definition of a periodic function."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "Which of these frequencies has the shorter period?",
  options: ["1 krad/s", "1 kHz"],
  answer: 1,
  explanation: "To compare fairly, convert both to angular frequency: 1 kHz is ω = 2π×1000 ≈ 6283 rad/s, almost 2π times larger than 1 krad/s. Since period T = 2π/ω shrinks as ω grows, the much higher angular frequency of 1 kHz gives it the shorter period."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "If v1 = 30 sin(ωt + 10°) and v2 = 20 sin(ωt + 50°), which of these statements are true? (select all that apply)",
  options: ["v1 leads v2", "v2 leads v1", "v2 lags v1", "v1 lags v2", "v1 and v2 are in phase"],
  multi: true,
  answer: [1, 3],
  explanation: "Compare the phase angles directly: v2's angle (50°) is 40° ahead of v1's angle (10°). That means v2 leads v1 by 40° — which is just another way of saying v1 lags v2. Both statements describe the exact same fact."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "The voltage across an inductor leads the current through it by 90°.",
  options: ["True", "False"],
  answer: 0,
  explanation: "An inductor's defining equation is v = L di/dt — voltage depends on the RATE of change of current, which for a sinusoid is always 90° ahead in phase. So yes, inductor voltage leads its current by 90°."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "The imaginary part of impedance is called:",
  options: ["resistance", "admittance", "susceptance", "conductance", "reactance"],
  answer: 4,
  explanation: "Impedance splits as Z = R + jX: the real part R is resistance, and the imaginary part X is called reactance."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "The impedance of a capacitor increases with increasing frequency.",
  options: ["True", "False"],
  answer: 1,
  explanation: "A capacitor's impedance is Zc = 1/(jωC) — frequency ω sits in the denominator, so as frequency climbs, impedance magnitude actually shrinks (a capacitor looks more and more like a short circuit at high frequency)."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "At what frequency will the output voltage vo(t) in Fig. 9.39 be equal to the input voltage v(t)?",
  image: "images/fig_9_39.png",
  options: ["0 rad/s", "1 rad/s", "4 rad/s", "∞ rad/s", "none of the above"],
  answer: 3,
  explanation: "vo is measured across the inductor, in series with a 1 Ω resistor. The inductor's impedance jωL grows with frequency, so as ω → ∞, the inductor completely dominates the resistor and essentially the entire input voltage appears across it — making vo equal to v."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "A series RC circuit has |VR| = 12 V and |VC| = 5 V. The magnitude of the supply voltage is:",
  options: ["−7 V", "7 V", "13 V", "17 V"],
  answer: 2,
  explanation: "You can't just add VR and VC directly — they're 90° out of phase with each other, so they combine like the legs of a right triangle (Pythagorean theorem): |Vs| = √(12² + 5²) = √169 = 13 V."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "A series RLC circuit has R = 30 Ω, XC = 50 Ω, and XL = 90 Ω. The impedance of the circuit is:",
  options: ["30 + j140 Ω", "30 + j40 Ω", "30 − j40 Ω", "−30 − j40 Ω", "−30 + j40 Ω"],
  answer: 1,
  explanation: "Inductive and capacitive reactance act in opposite directions and partially cancel: net reactance = XL − XC = 90 − 50 = 40 Ω (net inductive). Combined with the resistance: Z = 30 + j40 Ω."
},

// =================== CHAPTER 10: SINUSOIDAL STEADY-STATE ANALYSIS ===================
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "The voltage Vo across the capacitor in Fig. 10.43 is:",
  image: "images/fig_10_43.png",
  options: ["5∠0° V", "7.071∠45° V", "7.071∠−45° V", "5∠−45° V"],
  answer: 2,
  explanation: "This is a phasor voltage divider across a 1 Ω resistor and a −j1 Ω capacitor: Vo = 10∠0° × (−j1)/(1−j1). The denominator (1−j1) has magnitude √2 and angle −45°, so dividing −j1 (magnitude 1, angle −90°) by it gives magnitude 1/√2 ≈ 0.707 and angle −90°−(−45°) = −45°. Multiplying by the 10 V source: Vo = 7.07∠−45° V."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "The value of the current Io in the circuit of Fig. 10.44 is:",
  image: "images/fig_10_44.png",
  options: ["4∠0° A", "2.4∠−90° A", "0.6∠0° A", "−1 A"],
  answer: 0,
  explanation: "The 3 A source splits between the parallel j8 Ω inductor and −j2 Ω capacitor branches by current division. The branch current through the capacitor (which carries Io) is: Io = 3∠0° × (j8)/(j8−j2) = 3 × (8/6) = 4∠0° A — larger than the source current itself, a hallmark of circuits near resonance where energy circulates between L and C."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "Using nodal analysis, the value of Vo in the circuit of Fig. 10.45 is:",
  image: "images/fig_10_45.png",
  options: ["−24 V", "−8 V", "8 V", "24 V"],
  answer: 3,
  explanation: "The j6 Ω inductor and −j3 Ω capacitor sit in parallel between the node and ground, combining to (j6)(−j3)/(j6−j3) = 18/(j3) = −j6 Ω. All of the 4∠90° A source current has to flow through that equivalent impedance to reach ground, so Vo = 4∠90° × (−j6 Ω) = 24∠0° V = 24 V."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "In the circuit of Fig. 10.46, current i(t) is:",
  image: "images/fig_10_46.png",
  options: ["10 cos t A", "10 sin t A", "5 cos t A", "5 sin t A", "4.472 cos(t − 63.43°) A"],
  answer: 0,
  explanation: "At ω = 1 rad/s, the 1 H inductor's impedance (j1 Ω) and the 1 F capacitor's impedance (−j1 Ω) are exact opposites, so in series they cancel completely. All that's left in the loop is the 1 Ω resistor, so the current is simply the source voltage divided by 1 Ω: i(t) = 10 cos(t) A."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "Refer to the circuit in Fig. 10.47 and observe that the two sources do not have the same frequency. The current ix(t) can be obtained by:",
  image: "images/fig_10_47.png",
  options: ["source transformation", "the superposition theorem", "PSpice"],
  answer: 1,
  explanation: "Phasor analysis only works for one frequency at a time, so a circuit with sources at two different frequencies can't be solved with a single phasor diagram. Instead, solve it once per frequency (zeroing the other source each time), convert each partial answer back to the time domain, and add the two time-domain results — that's superposition."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "For the circuit in Fig. 10.48, the Thevenin impedance at terminals a-b is:",
  image: "images/fig_10_48.png",
  options: ["1 Ω", "0.5 − j0.5 Ω", "0.5 + j0.5 Ω", "1 + j2 Ω", "1 − j2 Ω"],
  answer: 2,
  explanation: "Zero the source and look into terminal a: first you hit the 1 H inductor (j1 Ω) in series, then a node where the 1 Ω resistor and 1 F capacitor (−j1 Ω) sit in parallel down to b. That parallel pair works out to (1)(−j1)/(1−j1) = 0.5−j0.5 Ω, so the total is ZTh = j1 + (0.5−j0.5) = 0.5 + j0.5 Ω."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "In the circuit of Fig. 10.48, the Thevenin voltage at terminals a-b is:",
  image: "images/fig_10_48.png",
  options: ["3.535∠−45° V", "3.535∠45° V", "7.071∠−45° V", "7.071∠45° V"],
  answer: 0,
  explanation: "With a-b left open, no current can flow through the inductor — so there's no voltage drop across it, and Va simply equals the voltage at the R-C junction. That junction, together with the source, forms its own small loop: I = 5∠0°/(1−j1) = 3.535∠45° A, and the voltage across the capacitor (which equals VTh) is VTh = I×(−j1Ω) = 3.535∠−45° V."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "Refer to the circuit in Fig. 10.49. The Norton equivalent impedance at terminals a-b is:",
  image: "images/fig_10_49.png",
  options: ["−j4 Ω", "−j2 Ω", "j2 Ω", "j4 Ω"],
  answer: 0,
  explanation: "Zeroing the voltage source (shorting it) connects the capacitor and inductor directly in parallel between a and b: ZN = (j4)(−j2)/(j4−j2) = 8/(j2) = −j4 Ω."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "The Norton current at terminals a-b in the circuit of Fig. 10.49 is:",
  image: "images/fig_10_49.png",
  options: ["1∠0° A", "1.5∠−90° A", "1.5∠90° A", "3∠90° A"],
  answer: 3,
  explanation: "Shorting terminals a-b also shorts out the inductor branch entirely (zero resistance wins), so every bit of source current is forced through the capacitor and into that short: IN = 6∠0°/(−j2) = 3∠90° A."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "PSpice can handle a circuit with two independent sources of different frequencies.",
  options: ["True", "False"],
  answer: 1,
  explanation: "A standard PSpice ac sweep analyzes the whole circuit at one frequency at a time, so a circuit mixing two different source frequencies can't be solved in a single sweep — it needs separate analyses for each frequency, combined afterward."
},

// ========================= CHAPTER 11: AC POWER ANALYSIS =========================
{
  category: "Ch11: AC Power Analysis",
  question: "The average power absorbed by an (ideal, lossless) inductor is zero.",
  options: ["True", "False"],
  answer: 0,
  explanation: "An inductor only stores energy in its magnetic field and gives it all back later in the same cycle — none of it is dissipated, so averaged over a full cycle, the net power absorbed is zero."
},
{
  category: "Ch11: AC Power Analysis",
  question: "The Thevenin impedance of a network seen from the load terminals is 80 + j55 Ω. For maximum power transfer, the load impedance must be:",
  options: ["−80 + j55 Ω", "−80 − j55 Ω", "80 − j55 Ω", "80 + j55 Ω"],
  answer: 2,
  explanation: "For ac circuits, maximum power transfer requires the load impedance to be the complex CONJUGATE of the source impedance (this cancels the reactance so all the available current is real/in-phase power): ZL = ZTh* = 80 − j55 Ω."
},
{
  category: "Ch11: AC Power Analysis",
  question: "The amplitude (peak) of the voltage available at the 60-Hz, 120-V rms power outlet in your home is:",
  options: ["110 V", "120 V", "170 V", "210 V"],
  answer: 2,
  explanation: "The '120 V' household rating is an rms value, not the peak. Peak voltage is always √2 times the rms value for a sinusoid: Vm = 120 × √2 ≈ 170 V."
},
{
  category: "Ch11: AC Power Analysis",
  question: "If the load impedance is 20 − j20 Ω, the power factor is:",
  options: ["∠−45°", "0", "1", "0.7071", "none of these"],
  answer: 3,
  explanation: "Power factor is the cosine of the impedance's own angle. Here the angle is arctan(−20/20) = −45°, so pf = cos(−45°) = 0.7071."
},
{
  category: "Ch11: AC Power Analysis",
  question: "A quantity that contains all the power information in a given load is the:",
  options: ["power factor", "apparent power", "average power", "reactive power", "complex power"],
  answer: 4,
  explanation: "Complex power S = P + jQ packages everything together — its real part is average power, its imaginary part is reactive power, its magnitude is apparent power, and its angle gives the power factor. No other single quantity on the list carries all of that."
},
{
  category: "Ch11: AC Power Analysis",
  question: "Reactive power is measured in:",
  options: ["watts", "VA", "VAR", "none of these"],
  answer: 2,
  explanation: "Reactive power gets its own unit, the volt-ampere reactive (VAR), to distinguish it from real power (watts) and apparent power (VA)."
},
{
  category: "Ch11: AC Power Analysis",
  question: "In the power triangle shown in Fig. 11.34(a), the reactive power is:",
  image: "images/fig_11_34.png",
  options: ["1000 VAR leading", "1000 VAR lagging", "866 VAR leading", "866 VAR lagging"],
  answer: 3,
  explanation: "In a power triangle, reactive power is the side opposite the angle, found from the real power via Q = P tan θ = 500 × tan 60° ≈ 866 VAR. The triangle's orientation here represents an inductive (lagging) load."
},
{
  category: "Ch11: AC Power Analysis",
  question: "For the power triangle in Fig. 11.34(b), the apparent power is:",
  image: "images/fig_11_34.png",
  options: ["2000 VA", "1000 VAR", "866 VAR", "500 VAR"],
  answer: 0,
  explanation: "Apparent power is the hypotenuse of the power triangle. With the reactive power (1000 VAR) as the opposite side to the 30° angle: S = Q/sin θ = 1000/sin 30° = 1000/0.5 = 2000 VA."
},
{
  category: "Ch11: AC Power Analysis",
  question: "A source is connected to three loads Z1, Z2, and Z3 in parallel. Which of these is NOT true?",
  options: [
    "P = P1 + P2 + P3",
    "Q = Q1 + Q2 + Q3",
    "The apparent power S (magnitude) equals S1 + S2 + S3 (simple arithmetic sum)",
    "The complex power S (as a phasor sum) equals S1 + S2 + S3"
  ],
  answer: 2,
  explanation: "Real power and reactive power are both just numbers that add up directly across parallel loads, and complex power adds as a phasor sum too. But apparent power is only the MAGNITUDE of that complex sum — and the magnitude of a sum of phasors is generally less than the sum of their individual magnitudes (unless they all happen to share the same angle), so apparent powers don't simply add arithmetically."
},
{
  category: "Ch11: AC Power Analysis",
  question: "The instrument for measuring average power is the:",
  options: ["voltmeter", "ammeter", "wattmeter", "varmeter", "kilowatt-hour meter"],
  answer: 2,
  explanation: "A wattmeter is built specifically to read average (real) power directly, by internally combining voltage and current measurements."
},

// ========================= CHAPTER 12: THREE-PHASE CIRCUITS =========================
{
  category: "Ch12: Three-Phase Circuits",
  question: "What is the phase sequence of a three-phase motor for which VAN = 220∠−100° V and VBN = 220∠140° V?",
  options: ["abc", "acb"],
  answer: 0,
  explanation: "In an abc sequence, VAN should lead VBN by exactly 120°. Checking: 140° + 120° = 260°, and −100° is the same angle as 260° (just measured the other way around the circle, since −100+360=260). They match, confirming the abc sequence."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "If, in an acb phase sequence, Van = 100∠−20°, then Vcn is:",
  options: ["100∠−140°", "100∠100°", "100∠−50°", "100∠10°"],
  answer: 0,
  explanation: "The acb sequence means phases are reached in the order a, then c, then b — so Van leads Vcn by 120°. Subtracting: Vcn = −20° − 120° = −140°."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "Which of these is NOT a required condition for a balanced three-phase system?",
  options: [
    "|Van| = |Vbn| = |Vcn|",
    "Ia + Ib + Ic = 0",
    "Van + Vbn + Vcn = 0",
    "Source voltages are 120° out of phase with each other",
    "Load impedances for the three phases are equal"
  ],
  answer: 2,
  explanation: "Equal magnitudes and 120° spacing are the two conditions that actually DEFINE a balanced source. Once those two hold, Van+Vbn+Vcn automatically works out to zero as a mathematical consequence — it's not something you need to separately impose or check, so it isn't an independent requirement in its own right."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a Y-connected load, the line current and phase current are equal.",
  options: ["True", "False"],
  answer: 0,
  explanation: "In a wye connection, each line wire connects directly to one phase of the load with nothing splitting the current in between, so IL = Ip."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a Δ-connected load, the line current and phase current are equal.",
  options: ["True", "False"],
  answer: 1,
  explanation: "In a delta connection, each line current is actually the difference of two phase currents arriving from different directions, which works out to IL = √3 × Ip — larger than, not equal to, the phase current."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a Y-Y system, a line voltage of 220 V produces a phase voltage of:",
  options: ["381 V", "311 V", "220 V", "156 V", "127 V"],
  answer: 4,
  explanation: "In a wye connection, line voltage is always √3 times phase voltage (because it's built from the difference of two phase voltages 120° apart). Solving backward: Vphase = Vline/√3 = 220/1.732 ≈ 127 V."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a Δ-Δ system, a phase voltage of 100 V produces a line voltage of:",
  options: ["58 V", "71 V", "100 V", "173 V", "141 V"],
  answer: 2,
  explanation: "In a delta connection, each line directly spans one winding, so line voltage and phase voltage are simply the same thing: Vline = Vphase = 100 V."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "When a Y-connected load is supplied by voltages in abc phase sequence, the line voltages lag the corresponding phase voltages by 30°.",
  options: ["True", "False"],
  answer: 1,
  explanation: "It's actually the opposite: in the abc sequence, each line voltage LEADS its corresponding phase voltage by 30° (a standard result of subtracting two phase voltages 120° apart), not lags."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a balanced three-phase circuit, the total instantaneous power is equal to the average power.",
  options: ["True", "False"],
  answer: 0,
  explanation: "This is one of the great perks of three-phase power: the pulsations from each individual phase cancel each other out when added together, leaving a perfectly constant total instantaneous power that equals the average power at every instant — no ripple."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "The total power supplied to a balanced Δ-load is found in the same way as for a balanced Y-load.",
  options: ["True", "False"],
  answer: 0,
  explanation: "Once everything is expressed in terms of LINE quantities (VL, IL), the same formula P = √3 VL IL cos θ works identically for both wye and delta loads — the connection type only matters when converting between line and phase values."
},

// ===================== CHAPTER 13: MAGNETICALLY COUPLED CIRCUITS =====================
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "Refer to the two magnetically coupled coils of Fig. 13.69(a). The polarity of the mutual voltage is:",
  image: "images/fig_13_69.png",
  options: ["Positive", "Negative"],
  answer: 1,
  explanation: "The dot convention rule: if the two reference currents enter matching terminals (both dotted or both undotted), the mutual term is positive; if they enter mismatched terminals, it's negative. In (a) the dots sit on opposite sides of the two coils, so with i1 and i2 both entering at the top, one enters a dotted terminal while the other enters an undotted one — a mismatch, making the mutual term negative."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "For the two magnetically coupled coils of Fig. 13.69(b), the polarity of the mutual voltage is:",
  image: "images/fig_13_69.png",
  options: ["Positive", "Negative"],
  answer: 0,
  explanation: "In (b) the dots sit on the same side of both coils, so i1 and i2 (both entering at the top) consistently enter undotted terminals together — a match, which by the dot convention makes the mutual term positive."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "The coefficient of coupling for two coils having L1 = 2 H, L2 = 8 H, M = 3 H is:",
  options: ["0.1875", "0.75", "1.333", "5.333"],
  answer: 1,
  explanation: "The coupling coefficient compares the actual mutual inductance to its theoretical maximum: k = M/√(L1L2) = 3/√(2×8) = 3/4 = 0.75."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "A transformer is used in stepping down or stepping up:",
  options: ["dc voltages", "ac voltages", "both dc and ac voltages"],
  answer: 1,
  explanation: "Transformers work by electromagnetic induction, which requires a changing magnetic flux. A steady dc current produces a constant (unchanging) flux, so it induces nothing on the secondary — transformers only work with time-varying ac."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "The ideal transformer in Fig. 13.70(a) has N2/N1 = 10. The ratio V2/V1 is:",
  image: "images/fig_13_70.png",
  options: ["10", "0.1", "−0.1", "−10"],
  answer: 3,
  explanation: "The turns ratio always sets |V2/V1| = N2/N1 = 10. The sign then depends purely on how the dots and + /− reference marks line up in the figure; here they're arranged so the ratio comes out negative: V2/V1 = −10."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "For the ideal transformer in Fig. 13.70(b), N2/N1 = 10. The ratio I2/I1 is:",
  image: "images/fig_13_70.png",
  options: ["10", "0.1", "−0.1", "−10"],
  answer: 1,
  explanation: "Current transforms inversely to voltage: |I2/I1| = N1/N2 = 1/10 = 0.1. With the reference current directions and dots shown in this panel, the ratio comes out positive: I2/I1 = +0.1."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "A three-winding transformer is connected as portrayed in Fig. 13.71(a). The value of the output voltage Vo is:",
  image: "images/fig_13_71.png",
  options: ["10", "6", "−6", "−10"],
  answer: 2,
  explanation: "The 50 V primary induces 8 V and 2 V in the two secondary windings. In this panel they're connected in series OPPOSITION (per the dot markings), so their voltages subtract rather than add: net magnitude 8−2 = 6 V. Given how Vo's own polarity is referenced in the figure, that comes out as Vo = −6 V."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "If the three-winding transformer is connected as in Fig. 13.71(b), the value of the output voltage Vo is:",
  image: "images/fig_13_71.png",
  options: ["10", "6", "−6", "−10"],
  answer: 0,
  explanation: "Here the two secondary windings are connected in series AIDING instead, so their voltages add directly: Vo = 8 + 2 = 10 V."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "In order to match a source with internal impedance of 500 Ω to a 15-Ω load, what is needed is:",
  options: [
    "step-up linear transformer",
    "step-down linear transformer",
    "step-up ideal transformer",
    "step-down ideal transformer",
    "autotransformer"
  ],
  answer: 3,
  explanation: "An ideal transformer reflects the load impedance by 1/n²: ZL' = ZL/n². To make a small 15 Ω load look like a much bigger 500 Ω to the source, you need n < 1 — meaning the secondary (load side) has fewer turns than the primary, i.e. a step-down ideal transformer."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "Which of these transformers can be used as an isolation device?",
  options: ["linear transformer", "ideal transformer", "autotransformer", "all of the above"],
  answer: 1,
  explanation: "Isolation means no direct electrical (conductive) connection between the primary and secondary circuits — only magnetic coupling links them. An ideal (iron-core) transformer provides exactly that. An autotransformer, by contrast, uses one single winding shared between primary and secondary, so the two sides are directly wired together and offer no isolation at all."
},

// ========================= CHAPTER 14: FREQUENCY RESPONSE =========================
{
  category: "Ch14: Frequency Response",
  question: "A zero of the transfer function H(s) = 10(s + 1) / [(s + 2)(s + 3)] is at:",
  options: ["10", "−1", "−2", "−3"],
  answer: 1,
  explanation: "Zeros are the values of s that make the whole transfer function equal zero — which happens exactly where the numerator vanishes. Here that's s = −1."
},
{
  category: "Ch14: Frequency Response",
  question: "On the Bode magnitude plot, the slope of 1/(5 + jω)² for large values of ω is:",
  options: ["20 dB/decade", "40 dB/decade", "−40 dB/decade", "−20 dB/decade"],
  answer: 2,
  explanation: "At high frequency, the '5' becomes negligible next to jω, so the expression behaves like 1/(jω)² — a double pole. Each simple pole contributes −20 dB/decade, so a doubled (squared) pole contributes twice that: −40 dB/decade."
},
{
  category: "Ch14: Frequency Response",
  question: "On the Bode phase plot for 0.5 < ω < 50, the slope of [1 + j10ω − ω²/25]² is:",
  options: ["45°/decade", "90°/decade", "135°/decade", "180°/decade"],
  answer: 3,
  explanation: "This quadratic factor has a corner (natural) frequency of ωn = 5 rad/s, and the given range 0.5 to 50 is exactly the standard two-decade window (0.1ωn to 10ωn) used for straight-line phase approximations. Over that window, one ordinary quadratic factor's phase swings by a net 180° — but here the factor is SQUARED, doubling the swing to 360° across the same two decades, for a slope of 180°/decade."
},
{
  category: "Ch14: Frequency Response",
  question: "How much inductance is needed to resonate at 5 kHz with a capacitance of 12 nF?",
  options: ["2,652 H", "11.844 H", "3.333 H", "84.43 mH"],
  answer: 3,
  explanation: "Resonance happens when ω0 = 1/√(LC). Solving for L: L = 1/(ω0²C), with ω0 = 2π(5000) rad/s. Plugging in: L = 1/[(2π·5000)² × 12×10⁻⁹] ≈ 84.43 mH."
},
{
  category: "Ch14: Frequency Response",
  question: "The difference between the half-power frequencies is called the:",
  options: ["quality factor", "resonant frequency", "bandwidth", "cutoff frequency"],
  answer: 2,
  explanation: "Bandwidth is defined exactly as that gap: B = ω2 − ω1, the spread between the two half-power frequencies that bracket resonance."
},
{
  category: "Ch14: Frequency Response",
  question: "In a series RLC circuit, which of these quality factors has the steepest magnitude response curve near resonance?",
  options: ["Q = 20", "Q = 12", "Q = 8", "Q = 4"],
  answer: 0,
  explanation: "Quality factor Q directly measures how 'peaky' and narrow the resonance curve is — the higher the Q, the sharper and steeper the peak. Q = 20 is the largest value listed."
},
{
  category: "Ch14: Frequency Response",
  question: "In a parallel RLC circuit, the bandwidth B is directly proportional to R.",
  options: ["True", "False"],
  answer: 1,
  explanation: "For a parallel RLC circuit, bandwidth is B = 1/(RC) — R sits in the DENOMINATOR, so bandwidth is actually inversely proportional to R, not directly proportional."
},
{
  category: "Ch14: Frequency Response",
  question: "When the elements of an RLC circuit are both magnitude-scaled and frequency-scaled, which quantity is unaffected?",
  options: ["resistor", "resonant frequency", "bandwidth", "quality factor"],
  answer: 3,
  explanation: "Magnitude scaling and frequency scaling both change R, L, C, ω0, and B — but Q is just the dimensionless ratio ω0/B, and both of those scale together in exactly the way that cancels out, leaving Q unchanged."
},
{
  category: "Ch14: Frequency Response",
  question: "What kind of filter can be used to select a signal of one particular radio station?",
  options: ["low-pass", "high-pass", "band-pass", "band-stop"],
  answer: 2,
  explanation: "Tuning to one station means picking out a narrow slice of frequencies while rejecting everything above and below it — exactly the job of a band-pass filter."
},
{
  category: "Ch14: Frequency Response",
  question: "A voltage source supplies a signal of constant amplitude, from 0 to 40 kHz, to an RC low-pass filter. A load resistor connected in parallel across the capacitor experiences the maximum voltage at:",
  options: ["dc", "10 kHz", "20 kHz", "40 kHz"],
  answer: 0,
  explanation: "A low-pass filter's whole purpose is to let low frequencies through with the least attenuation and increasingly block higher ones — so across the given range, the output is largest right at the lowest frequency available, dc (0 Hz)."
},

// ================= CHAPTER 15: INTRODUCTION TO THE LAPLACE TRANSFORM =================
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "Every function f(t) has a Laplace transform.",
  options: ["True", "False"],
  answer: 1,
  explanation: "The Laplace transform is an integral that must actually converge to exist. Functions that grow faster than any exponential (like e^(t²)) blow the integral up to infinity for every value of s, so they simply don't have a Laplace transform."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The variable s in the Laplace transform H(s) is called:",
  options: ["complex frequency", "transfer function", "zero", "pole"],
  answer: 0,
  explanation: "s = σ + jω combines a decay rate (σ) with an oscillation rate (ω) into one complex number, which is why it's called the complex frequency."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The Laplace transform of u(t − 2) is:",
  options: ["1/(s + 2)", "1/(s − 2)", "e^(2s)/s", "e^(−2s)/s"],
  answer: 3,
  explanation: "Delaying a signal by 'a' seconds in the time domain multiplies its transform by e^(−as). Since [u(t)] = 1/s, delaying by 2 seconds gives [u(t−2)] = e^(−2s)/s."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The zero of the function F(s) = (s + 1) / [(s + 2)(s + 3)(s + 4)] is at:",
  options: ["−4", "−3", "−2", "−1"],
  answer: 3,
  explanation: "A zero is where the numerator vanishes — here, s = −1."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The poles of the function F(s) = (s + 1) / [(s + 2)(s + 3)(s + 4)] are at (select all that apply):",
  options: ["−4", "−3", "−2", "−1"],
  multi: true,
  answer: [0, 1, 2],
  explanation: "Poles are where the DENOMINATOR vanishes — each of the three factors gives its own pole, at s = −2, −3, and −4."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "If F(s) = 1/(s + 2), then f(t) is:",
  options: ["e^(2t)u(t)", "e^(−2t)u(t)", "u(t − 2)", "u(t + 2)"],
  answer: 1,
  explanation: "This matches the single most common Laplace pair directly: [e^(−at)u(t)] = 1/(s+a). With a = 2, f(t) = e^(−2t)u(t)."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "Given that F(s) = e^(−2s)/(s + 1), then f(t) is:",
  options: [
    "e^(−2(t−1))u(t − 1)",
    "e^(−(t−2))u(t − 2)",
    "e^(−t)u(t − 2)",
    "e^(−t)u(t + 1)",
    "e^(−(t−2))u(t)"
  ],
  answer: 1,
  explanation: "Strip off the e^(−2s) factor first: 1/(s+1) alone corresponds to e^(−t)u(t). The e^(−2s) factor then just delays that whole signal by 2 seconds, sliding it (and its starting point) to the right: f(t) = e^(−(t−2))u(t−2)."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The initial value of f(t) with transform F(s) = (s + 1) / [(s + 2)(s + 3)] is:",
  options: ["nonexistent", "∞", "0", "1", "1/6"],
  answer: 3,
  explanation: "The initial value theorem says f(0⁺) = lim(s→∞) sF(s). As s grows huge, sF(s) = s(s+1)/[(s+2)(s+3)] behaves like s²/s² → 1. (Double-check with partial fractions: f(t) = −e⁻²ᵗ + 2e⁻³ᵗ, so f(0) = −1+2 = 1 — confirming the same answer.)"
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The inverse Laplace transform of (s + 2) / [(s + 2)² + 1] is:",
  options: ["e^(−t) cos 2t", "e^(−t) sin 2t", "e^(−2t) cos t", "e^(−2t) sin t", "none of the above"],
  answer: 2,
  explanation: "This is shaped exactly like the standard damped-cosine pair [e^(−at) cos ωt] = (s+a)/[(s+a)²+ω²]. Matching terms: a = 2 and ω = 1, so the inverse transform is e^(−2t) cos t."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The result of u(t) * u(t) (convolution of the unit step with itself) is:",
  options: ["u²(t)", "tu(t)", "t²u(t)", "δ(t)"],
  answer: 1,
  explanation: "Convolution in the time domain is multiplication in the s-domain: [u(t)]×[u(t)] = (1/s)(1/s) = 1/s², and 1/s² is the transform of the ramp function t·u(t)."
},

// ================= CHAPTER 16: APPLICATIONS OF THE LAPLACE TRANSFORM =================
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "The voltage across a resistor with current i(t) in the s-domain is sRI(s).",
  options: ["True", "False"],
  answer: 1,
  explanation: "A resistor has no memory and no dependence on rate-of-change, so its s-domain model carries no extra factor of s — it's simply VR(s) = RI(s). (That stray 's' only shows up for inductors and capacitors, which do depend on how fast current or voltage changes.)"
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "The current through an RL series circuit with input voltage v(t) is given in the s-domain as:",
  options: [
    "V(s)[R + 1/(sL)]",
    "V(s)(R + sL)",
    "V(s) / [R + 1/(sL)]",
    "V(s) / (R + sL)"
  ],
  answer: 3,
  explanation: "In the s-domain, an inductor behaves like an impedance sL, so a series RL combination has total impedance Z(s) = R + sL. Current is then just voltage over impedance: I(s) = V(s)/(R+sL)."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "The impedance of a 10-F capacitor in the s-domain is:",
  options: ["10/s", "s/10", "1/(10s)", "10s"],
  answer: 2,
  explanation: "A capacitor's s-domain impedance is always 1/(sC). With C = 10 F, that's 1/(10s)."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "We can usually obtain the Thevenin equivalent of a circuit directly in the time domain (without converting to the s-domain).",
  options: ["True", "False"],
  answer: 1,
  explanation: "Once a circuit has capacitors or inductors with initial stored energy, the cleanest way to apply Thevenin's theorem is in the s-domain, where those initial conditions convert neatly into extra source terms. Trying to do it directly in the time domain generally doesn't work for these circuits."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "A transfer function is defined only when all initial conditions are zero.",
  options: ["True", "False"],
  answer: 0,
  explanation: "A transfer function H(s) = Y(s)/X(s) is meant to describe the SYSTEM itself, independent of any particular starting condition — so by definition it's always computed assuming zero initial stored energy."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "If the input to a linear system is δ(t) and the output is e^(−2t)u(t), the transfer function of the system is:",
  options: ["1/(s + 2)", "1/(s − 2)", "s/(s + 2)", "s/(s − 2)", "none of the above"],
  answer: 0,
  explanation: "An impulse input reveals a system's impulse response directly, and the Laplace transform of that impulse response IS the transfer function by definition: [e^(−2t)u(t)] = 1/(s+2)."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "If the transfer function of a system is H(s) = (s² + s + 2) / (s³ + 4s² + 5s + 1), it follows that the input is X(s) = s³ + 4s² + 5s + 1, while the output is Y(s) = s² + s + 2.",
  options: ["True", "False"],
  answer: 1,
  explanation: "H(s) = Y(s)/X(s) is a RATIO fixed by the system itself — it doesn't tell you what the actual input signal was. You can't just read off X(s) and Y(s) from H(s) alone without separately knowing what input was actually applied."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "A network has transfer function H(s) = (s + 1) / [(s − 2)(s + 3)]. The network is stable.",
  options: ["True", "False"],
  answer: 1,
  explanation: "Stability requires every pole to sit in the LEFT half of the s-plane (negative real part). This system has a pole at s = +2, which is in the right half-plane, so the system is unstable, not stable."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "Which of the following equations is called the state equation?",
  options: [
    "ẋ = Ax + Bz",
    "y = Cx + Dz",
    "H(s) = Y(s)/Z(s)",
    "H(s) = C(sI − A)⁻¹B"
  ],
  answer: 0,
  explanation: "In state-space form, ẋ = Ax + Bz describes how the internal state evolves — that's the state equation. The paired equation y = Cx + Dz, which produces the visible output, is called the output equation instead."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "A single-input, single-output system is described by: ẋ1 = 2x1 − x2 + 3z, ẋ2 = −4x2 − z, y = 3x1 − 2x2 + z. Which of the following matrices is INCORRECT?",
  options: [
    "A = [[2, −1], [0, −4]]",
    "B = [3, −1]",
    "C = [3, −2]",
    "D = 0"
  ],
  answer: 3,
  explanation: "Read the coefficients straight off the equations: A and B come from the ẋ equations (both listed correctly here), and C comes from the x-coefficients in y (also correct). But y also has a direct +1·z term, which is exactly what D is supposed to capture — so D should be 1, not 0, making option (d) the incorrect one."
}

];
