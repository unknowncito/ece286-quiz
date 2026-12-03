// Fundamentals of Electric Circuits (Alexander & Sadiku, 7th ed.)
// Chapters 1-16 — Review Questions quiz bank.
// Transcribed/adapted from the end-of-chapter "Review Questions" sections
// of the user's own copy of the textbook, for personal study use only.
// A few figure-only questions (circuit diagrams that can't be shown in text)
// were rewritten as equivalent, self-contained questions that test the same
// concept; everything else follows the book closely, including its answer key.
// `multi: true` questions have more than one correct option (select all that apply).

const QUESTIONS = [

// ============================= CHAPTER 1: BASIC CONCEPTS =============================
{
  category: "Ch1: Basic Concepts",
  question: "One millivolt is one millionth of a volt.",
  options: ["True", "False"],
  answer: 1,
  explanation: "Milli- means 10⁻³, so a millivolt is one-thousandth of a volt. One-millionth of a volt is a microvolt (10⁻⁶ V)."
},
{
  category: "Ch1: Basic Concepts",
  question: "The prefix micro stands for:",
  options: ["10⁶", "10³", "10⁻³", "10⁻⁶"],
  answer: 3,
  explanation: "micro (μ) = 10⁻⁶."
},
{
  category: "Ch1: Basic Concepts",
  question: "The voltage 2,000,000 V can be expressed in powers of 10 as:",
  options: ["2 mV", "2 kV", "2 MV", "2 GV"],
  answer: 2,
  explanation: "2,000,000 = 2 × 10⁶ V = 2 MV (mega)."
},
{
  category: "Ch1: Basic Concepts",
  question: "A charge of 2 C flowing past a given point each second is a current of 2 A.",
  options: ["True", "False"],
  answer: 0,
  explanation: "By definition i = dq/dt, so 2 coulombs per second is exactly 2 amperes."
},
{
  category: "Ch1: Basic Concepts",
  question: "The unit of current is:",
  options: ["coulomb", "ampere", "volt", "joule"],
  answer: 1,
  explanation: "Current is measured in amperes (A); the coulomb is the unit of charge."
},
{
  category: "Ch1: Basic Concepts",
  question: "Voltage is measured in:",
  options: ["watts", "amperes", "volts", "joules per second"],
  answer: 2,
  explanation: "Voltage (energy per unit charge) is measured in volts."
},
{
  category: "Ch1: Basic Concepts",
  question: "A 4-A current charging a dielectric material will accumulate a charge of 24 C after 6 s.",
  options: ["True", "False"],
  answer: 0,
  explanation: "Q = I × t = 4 A × 6 s = 24 C."
},
{
  category: "Ch1: Basic Concepts",
  question: "The voltage across a 1.1-kW toaster that produces a current of 10 A is:",
  options: ["11 kV", "1100 V", "110 V", "11 V"],
  answer: 2,
  explanation: "P = VI, so V = P/I = 1100 W / 10 A = 110 V."
},
{
  category: "Ch1: Basic Concepts",
  question: "Which of these is not an electrical quantity?",
  options: ["charge", "time", "voltage", "current", "power"],
  answer: 1,
  explanation: "Time is a fundamental physical quantity, not an electrical one; charge, voltage, current, and power are all electrical quantities."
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
  explanation: "The diamond-shaped source (6i\u2080) is a current source whose value is six times the current i\u2080 flowing through the resistor beside it \u2014 a current-controlled current source (CCCS)."
},

// ============================== CHAPTER 2: BASIC LAWS ==============================
{
  category: "Ch2: Basic Laws",
  question: "The reciprocal of resistance is:",
  options: ["voltage", "current", "conductance", "coulombs"],
  answer: 2,
  explanation: "Conductance G = 1/R."
},
{
  category: "Ch2: Basic Laws",
  question: "An electric heater draws 10 A from a 120-V line. The resistance of the heater is:",
  options: ["1200 Ω", "120 Ω", "12 Ω", "1.2 Ω"],
  answer: 2,
  explanation: "R = V/I = 120 V / 10 A = 12 Ω."
},
{
  category: "Ch2: Basic Laws",
  question: "The voltage drop across a 1.5-kW toaster that draws 12 A of current is:",
  options: ["18 kV", "125 V", "120 V", "10.42 V"],
  answer: 1,
  explanation: "V = P/I = 1500 W / 12 A = 125 V."
},
{
  category: "Ch2: Basic Laws",
  question: "The maximum current that a 2-W, 80-kΩ resistor can safely conduct is:",
  options: ["160 kA", "40 kA", "5 mA", "25 μA"],
  answer: 2,
  explanation: "P = I²R, so I = √(P/R) = √(2 / 80,000) = 5 mA."
},
{
  category: "Ch2: Basic Laws",
  question: "A network has 12 branches and 8 independent loops. How many nodes are there in the network?",
  options: ["19", "17", "5", "4"],
  answer: 2,
  explanation: "b = l + n − 1, so n = b − l + 1 = 12 − 8 + 1 = 5 nodes."
},
{
  category: "Ch2: Basic Laws",
  question: "The current I in the circuit of Fig. 2.63 is:",
  image: "images/fig_2_63.png",
  options: ["−0.8 A", "−0.2 A", "0.2 A", "0.8 A"],
  answer: 1,
  explanation: "The 3 V and 5 V sources oppose each other around the loop: net EMF = 5 − 3 = 2 V; I = 2 V / (4 Ω + 6 Ω) = 0.2 A. Relative to the reference direction shown, I = −0.2 A."
},
{
  category: "Ch2: Basic Laws",
  question: "The current Io of Fig. 2.64 is:",
  image: "images/fig_2_64.png",
  options: ["−4 A", "−2 A", "4 A", "16 A"],
  answer: 0,
  explanation: "By KCL at the center node, the 10 A entering must equal the 2 A, 4 A, and Io leaving: 10 = 2 + 4 + Io(out), so the outward current is 4 A. Since Io is referenced pointing down (into the node from above), Io = −4 A."
},
{
  category: "Ch2: Basic Laws",
  question: "In the circuit in Fig. 2.65, V is:",
  image: "images/fig_2_65.png",
  options: ["30 V", "14 V", "10 V", "6 V"],
  answer: 3,
  explanation: "Going around the loop: −12 + 10 + 8 + V = 0 (tracking the polarities shown), giving V = 6 V."
},
{
  category: "Ch2: Basic Laws",
  question: "Which of the circuits in Fig. 2.66 will give you Vab = 7 V?",
  image: "images/fig_2_66.png",
  options: ["(a)", "(b)", "(c)", "(d)"],
  answer: 3,
  explanation: "Tracing the path from a to b through the 5 V, 3 V, and 1 V sources and adding up the rises and drops according to the polarity marks shown, only configuration (d) sums to Vab = 7 V."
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
  explanation: "Decreasing R3 shrinks R2∥R3, which lowers the voltage across the parallel section — that's also the voltage across R3 and R2, so power in R2 (V²/R2) drops too. Meanwhile total current rises, so voltage across R1 actually increases, and current through R3 itself can increase as R3 shrinks faster than the divider voltage."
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
  explanation: "Summing currents leaving node 1 and setting equal to the current entering (2 A plus the current from the 12 V source through the 3 Ω resistor) gives option (a)."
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
  explanation: "Current in from node 1 through the 4 Ω resistor plus the current supplied through the 8 Ω resistor must equal the current leaving through the 6 Ω resistor to ground."
},
{
  category: "Ch3: Methods of Analysis",
  question: "For the circuit in Fig. 3.47, v1 and v2 are related as:",
  image: "images/fig_3_47.png",
  options: ["v1 = 6i + 8 + v2", "v1 = 6i − 8 + v2", "v1 = −6i + 8 + v2", "v1 = −6i − 8 + v2"],
  answer: 0,
  explanation: "Applying KVL along the path from v1 through the 6 Ω resistor and the 8 V source to v2 gives v1 = 6i + 8 + v2."
},
{
  category: "Ch3: Methods of Analysis",
  question: "In the circuit of Fig. 3.47, the voltage v2 is:",
  image: "images/fig_3_47.png",
  options: ["−8 V", "−1.6 V", "1.6 V", "8 V"],
  answer: 2,
  explanation: "Solving the circuit's node/loop equations gives v2 = 1.6 V."
},
{
  category: "Ch3: Methods of Analysis",
  question: "The current i in the circuit of Fig. 3.48 is:",
  image: "images/fig_3_48.png",
  options: ["−2.667 A", "−0.667 A", "0.667 A", "2.667 A"],
  answer: 2,
  explanation: "KVL: −10 + 4i + 6 + 2i = 0 → 6i = 4 → i = 0.667 A."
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
  explanation: "Summing voltage drops around the loop starting from the 10 V source gives −10 + 4i + 6 + 2i = 0."
},
{
  category: "Ch3: Methods of Analysis",
  question: "In the circuit of Fig. 3.49, current i1 is:",
  image: "images/fig_3_49.png",
  options: ["4 A", "3 A", "2 A", "1 A"],
  answer: 3,
  explanation: "Solving the mesh equations (with the 2 A current source constraint) gives i1 = 1 A."
},
{
  category: "Ch3: Methods of Analysis",
  question: "The voltage v across the current source in the circuit of Fig. 3.49 is:",
  image: "images/fig_3_49.png",
  options: ["20 V", "15 V", "10 V", "5 V"],
  answer: 1,
  explanation: "Using the mesh currents found and Ohm's law around the current-source branch gives v = 15 V."
},
{
  category: "Ch3: Methods of Analysis",
  question: "The PSpice part name for a current-controlled voltage source is:",
  options: ["EX", "FX", "HX", "GX"],
  answer: 2,
  explanation: "In PSpice, E = VCVS, F = CCCS, H = CCVS, G = VCCS."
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
  explanation: "IPROBE only displays/prints the branch current (it doesn't plot a waveform) and it cannot measure voltage since it must be in series, not parallel."
},

// ========================= CHAPTER 4: CIRCUIT THEOREMS =========================
{
  category: "Ch4: Circuit Theorems",
  question: "The current through a branch in a linear network is 2 A when the input source voltage is 10 V. If the voltage is reduced to 1 V and the polarity is reversed, the current through the branch is:",
  options: ["−2 A", "−0.2 A", "0.2 A", "2 A", "20 A"],
  answer: 1,
  explanation: "By linearity/proportionality, current scales with voltage: (1/10) × 2 A = 0.2 A, and reversing polarity flips the sign, giving −0.2 A."
},
{
  category: "Ch4: Circuit Theorems",
  question: "For superposition, it is not required that only one independent source be considered at a time; any number of independent sources may be considered simultaneously.",
  options: ["True", "False"],
  answer: 0,
  explanation: "You can group any subset of sources together in one application step (zeroing the rest), as long as every source is eventually accounted for exactly once across all the partial responses you sum."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The superposition principle applies to power calculation.",
  options: ["True", "False"],
  answer: 1,
  explanation: "Power is a nonlinear (quadratic) function of voltage/current, so superposition cannot be applied directly to power."
},
{
  category: "Ch4: Circuit Theorems",
  question: "Refer to Fig. 4.67. The Thevenin resistance at terminals a and b is:",
  image: "images/fig_4_67.png",
  options: ["25 Ω", "20 Ω", "5 Ω", "4 Ω"],
  answer: 3,
  explanation: "Zeroing the source (short it), RTh looking into a-b is 20 Ω ∥ 5 Ω = (20×5)/25 = 4 Ω."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The Thevenin voltage across terminals a and b of the circuit in Fig. 4.67 is:",
  image: "images/fig_4_67.png",
  options: ["50 V", "40 V", "20 V", "10 V"],
  answer: 1,
  explanation: "By the voltage divider rule, VTh = 50 V × 20/(20+5) = 40 V."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The Norton current at terminals a and b of the circuit in Fig. 4.67 is:",
  image: "images/fig_4_67.png",
  options: ["10 A", "2.5 A", "2 A", "0 A"],
  answer: 0,
  explanation: "IN = VTh / RTh = 40 V / 4 Ω = 10 A."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The Norton resistance RN is exactly equal to the Thevenin resistance RTh.",
  options: ["True", "False"],
  answer: 0,
  explanation: "By definition, RN = RTh for any linear network."
},
{
  category: "Ch4: Circuit Theorems",
  question: "Which pair of circuits in Fig. 4.68 are equivalent?",
  image: "images/fig_4_68.png",
  options: ["a and b", "b and d", "a and c", "c and d"],
  answer: 2,
  explanation: "By source transformation, the 20 V source in series with 5 Ω in (a) becomes a 4 A (=20V/5Ω) current source in parallel with the same 5 Ω resistor — exactly circuit (c). So (a) and (c) are equivalent."
},
{
  category: "Ch4: Circuit Theorems",
  question: "A load is connected to a network. At the terminals to which the load is connected, RTh = 10 Ω and VTh = 40 V. The maximum possible power supplied to the load is:",
  options: ["160 W", "80 W", "40 W", "1 W"],
  answer: 2,
  explanation: "Pmax = VTh² / (4·RTh) = 1600 / 40 = 40 W."
},
{
  category: "Ch4: Circuit Theorems",
  question: "The source is supplying the maximum power to the load when the load resistance equals the source resistance.",
  options: ["True", "False"],
  answer: 0,
  explanation: "This is the maximum power transfer theorem (for purely resistive networks)."
},

// ====================== CHAPTER 5: OPERATIONAL AMPLIFIERS ======================
{
  category: "Ch5: Operational Amplifiers",
  question: "The two input terminals of an op amp are labeled as:",
  options: ["high and low", "positive and negative", "inverting and noninverting", "differential and nondifferential"],
  answer: 2,
  explanation: "The two inputs are the inverting (−) and noninverting (+) terminals."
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
  explanation: "An ideal op amp's input resistance is infinite (not zero), and its output CAN supply current to a load — those two statements are false."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "For the circuit in Fig. 5.40, voltage vo is:",
  image: "images/fig_5_40.png",
  options: ["−6 V", "−5 V", "−1.2 V", "−0.2 V"],
  answer: 1,
  explanation: "This is an inverting amplifier: gain = −Rf/Rin = −10 kΩ/2 kΩ = −5; vo = −5 × 1 V = −5 V."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "For the circuit in Fig. 5.40, current ix is:",
  image: "images/fig_5_40.png",
  options: ["600 μA", "500 μA", "200 μA", "1/12 μA"],
  answer: 1,
  explanation: "Since the inverting input is a virtual ground, ix = Vin/Rin = 1 V / 2 kΩ = 500 μA."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "If vs = 0 in the circuit of Fig. 5.41, current io is:",
  image: "images/fig_5_41.png",
  options: ["−10 μA", "−2.5 μA", "10/12 μA", "10/14 μA"],
  answer: 0,
  explanation: "With vs = 0, the noninverting input (and so node a, by the virtual short) sits at 0 V. Nodal analysis gives vo = −20 mV, so io = vo/2 kΩ = −10 μA."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "If vs = 8 mV in the circuit of Fig. 5.41, the output voltage is:",
  image: "images/fig_5_41.png",
  options: ["−44 mV", "−8 mV", "4 mV", "7 mV"],
  answer: 2,
  explanation: "Node a sits at vs (virtual short). KCL at node a: (10 mV − vs)/4 kΩ = (vs − vo)/8 kΩ, which gives vo = 3vs − 20 mV = 3(8 mV) − 20 mV = 4 mV."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "Refer to Fig. 5.41. If vs = 8 mV, voltage va is:",
  image: "images/fig_5_41.png",
  options: ["−8 mV", "0 mV", "10/3 mV", "8 mV"],
  answer: 3,
  explanation: "Node a is the inverting input, and the noninverting input is wired directly to vs. Since an ideal op amp forces the two inputs to the same voltage, va = vs = 8 mV."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "The power absorbed by the 4-kΩ resistor in Fig. 5.42 is:",
  image: "images/fig_5_42.png",
  options: ["9 mW", "4 mW", "2 mW", "1 mW"],
  answer: 1,
  explanation: "The op amp is wired as a voltage follower, so its output equals 6 V; that drives the external 4 kΩ-2 kΩ divider. Current through them: I = 6 V/(4 kΩ+2 kΩ) = 1 mA, so P₄ₖ = I²×4 kΩ = 4 mW."
},
{
  category: "Ch5: Operational Amplifiers",
  question: "Which of these amplifiers is used in a digital-to-analog converter?",
  options: ["noninverter", "voltage follower", "summer", "difference amplifier"],
  answer: 2,
  explanation: "A summing amplifier combines weighted binary inputs into a single analog output, which is the basis of a simple D/A converter."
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
  explanation: "A difference amplifier is itself a subtracting amplifier, and cascades of them form the core of instrumentation amplifiers."
},

// ===================== CHAPTER 6: CAPACITORS AND INDUCTORS =====================
{
  category: "Ch6: Capacitors and Inductors",
  question: "What charge is on a 5-F capacitor when it is connected across a 120-V source?",
  options: ["600 C", "300 C", "24 C", "12 C"],
  answer: 0,
  explanation: "Q = CV = 5 F × 120 V = 600 C."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "Capacitance is measured in:",
  options: ["coulombs", "joules", "henrys", "farads"],
  answer: 3,
  explanation: "Capacitance is measured in farads (F)."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "When the total charge in a capacitor is doubled, the energy stored:",
  options: ["remains the same", "is halved", "is doubled", "is quadrupled"],
  answer: 3,
  explanation: "W = Q²/(2C), so doubling Q quadruples the stored energy."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "Can the voltage waveform in Fig. 6.42 be associated with a real capacitor?",
  image: "images/fig_6_42.png",
  options: ["Yes", "No"],
  answer: 1,
  explanation: "The waveform jumps instantly from +10 V to −10 V at t = 1. The voltage across a capacitor cannot change instantaneously (that would require infinite current), so this cannot be a real capacitor voltage."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "The total capacitance of two 40-mF series-connected capacitors in parallel with a 4-mF capacitor is:",
  options: ["3.8 mF", "5 mF", "24 mF", "44 mF", "84 mF"],
  answer: 2,
  explanation: "40 mF in series with 40 mF gives 20 mF; 20 mF + 4 mF (parallel) = 24 mF."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "In Fig. 6.43, if i = cos 4t and v = sin 4t, the element is:",
  image: "images/fig_6_43.png",
  options: ["a resistor", "a capacitor", "an inductor"],
  answer: 1,
  explanation: "For a capacitor, i = C dv/dt. If v = sin 4t, then dv/dt = 4cos 4t, which is proportional to i = cos 4t — the current leads the voltage by 90°, exactly as for a capacitor."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "A 5-H inductor changes its current by 3 A in 0.2 s. The voltage produced at the terminals of the inductor is:",
  options: ["75 V", "8.888 V", "3 V", "1.2 V"],
  answer: 0,
  explanation: "V = L(ΔI/Δt) = 5 H × (3 A / 0.2 s) = 75 V."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "If the current through a 10-mH inductor increases from zero to 2 A, how much energy is stored in the inductor?",
  options: ["40 mJ", "20 mJ", "10 mJ", "5 mJ"],
  answer: 1,
  explanation: "W = ½LI² = ½ × 0.01 H × (2 A)² = 0.02 J = 20 mJ."
},
{
  category: "Ch6: Capacitors and Inductors",
  question: "Inductors in parallel can be combined just like resistors in parallel.",
  options: ["True", "False"],
  answer: 0,
  explanation: "Yes — the reciprocal formula for combining parallel inductors is the same form as for parallel resistors."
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
  explanation: "Just like resistors in series, voltage divides in proportion to inductance: v1 = L1/(L1+L2) × vs."
},

// ========================= CHAPTER 7: FIRST-ORDER CIRCUITS =========================
{
  category: "Ch7: First-Order Circuits",
  question: "An RC circuit has R = 2 Ω and C = 4 F. The time constant is:",
  options: ["0.5 s", "2 s", "4 s", "8 s", "15 s"],
  answer: 3,
  explanation: "τ = RC = 2 × 4 = 8 s."
},
{
  category: "Ch7: First-Order Circuits",
  question: "The time constant for an RL circuit with R = 2 Ω and L = 4 H is:",
  options: ["0.5 s", "2 s", "4 s", "8 s", "15 s"],
  answer: 1,
  explanation: "τ = L/R = 4/2 = 2 s."
},
{
  category: "Ch7: First-Order Circuits",
  question: "A capacitor in an RC circuit with R = 2 Ω and C = 4 F is being charged. The time required for the capacitor voltage to reach 63.2% of its steady-state value is:",
  options: ["2 s", "4 s", "8 s", "16 s", "none of the above"],
  answer: 2,
  explanation: "By definition, the time constant τ = RC = 8 s is exactly the time to reach 63.2% of the final value."
},
{
  category: "Ch7: First-Order Circuits",
  question: "An RL circuit has R = 2 Ω and L = 4 H. The time needed for the inductor current to reach 40 percent of its steady-state value is:",
  options: ["0.5 s", "1 s", "2 s", "4 s", "none of the above"],
  answer: 1,
  explanation: "τ = 2 s. Solving 1 − e^(−t/τ) = 0.4 gives t = −τ·ln(0.6) ≈ 1.02 s ≈ 1 s."
},
{
  category: "Ch7: First-Order Circuits",
  question: "In the circuit of Fig. 7.79, the capacitor voltage just before t = 0 is:",
  image: "images/fig_7_79.png",
  options: ["10 V", "7 V", "6 V", "4 V", "0 V"],
  answer: 3,
  explanation: "Before t = 0 the switch is closed, so at dc steady state (capacitor open) current flows through the 3 Ω and 2 Ω resistors in series: I = 10V/5Ω = 2 A, giving v(0⁻) = 2 A × 2 Ω = 4 V."
},
{
  category: "Ch7: First-Order Circuits",
  question: "In the circuit in Fig. 7.79, v(∞) is:",
  image: "images/fig_7_79.png",
  options: ["10 V", "7 V", "6 V", "4 V", "0 V"],
  answer: 0,
  explanation: "Opening the switch removes the 2 Ω resistor that was loading the capacitor, so no steady current flows anywhere and the capacitor eventually charges to the full 10 V source voltage."
},
{
  category: "Ch7: First-Order Circuits",
  question: "For the circuit in Fig. 7.80, the inductor current just before t = 0 is:",
  image: "images/fig_7_80.png",
  options: ["8 A", "6 A", "4 A", "2 A", "0 A"],
  answer: 2,
  explanation: "Before t = 0 the switch is closed; at dc steady state the inductor is a short, so its branch is just the 3 Ω resistor. Current divides between the 2 Ω branch and this 3 Ω branch: i(0⁻) = 10 A × 2/(2+3) = 4 A."
},
{
  category: "Ch7: First-Order Circuits",
  question: "In the circuit of Fig. 7.80, i(∞) is:",
  image: "images/fig_7_80.png",
  options: ["10 A", "6 A", "4 A", "2 A", "0 A"],
  answer: 4,
  explanation: "Opening the switch disconnects the inductor branch from the current source entirely, leaving no energy source to sustain the current, so it decays to zero."
},
{
  category: "Ch7: First-Order Circuits",
  question: "If vs changes from 2 V to 4 V at t = 0, we may express vs as (select all that apply):",
  options: ["δ(t) V", "2u(t) V", "2u(−t) + 4u(t) V", "2 + 2u(t) V", "4u(t) − 2 V"],
  multi: true,
  answer: [2, 3],
  explanation: "2u(−t)+4u(t) directly encodes 2 V for t<0 and 4 V for t>0. Also, 2+2u(t) gives 2 for t<0 (u(t)=0) and 2+2=4 for t>0 (u(t)=1) — an equivalent, equally valid expression."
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
  explanation: "2u(t) turns the pulse on at t=0 with height 2; subtracting 2u(t−1) turns it back off (to 0) at t=1."
},

// ========================= CHAPTER 8: SECOND-ORDER CIRCUITS =========================
{
  category: "Ch8: Second-Order Circuits",
  question: "For the circuit in Fig. 8.58, the capacitor voltage at t = 0⁻ (just before the switch is closed) is:",
  image: "images/fig_8_58.png",
  options: ["0 V", "4 V", "8 V", "12 V"],
  answer: 0,
  explanation: "Whether the switch is open or closed, the capacitor sees no current through the 4 Ω resistor at dc steady state, and the inductor (a short) pins that node to 0 V, so vC(0⁻) = 0 V."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "For the circuit in Fig. 8.58, the initial inductor current (at t = 0) is:",
  options: ["0 A", "2 A", "6 A", "12 A"],
  image: "images/fig_8_58.png",
  answer: 2,
  explanation: "At dc steady state, the inductor is a short and the capacitor branch carries no current either way, so all the source current flows through the 2 Ω resistor and the inductor: iL(0⁻) = 12 V / 2 Ω = 6 A."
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
  explanation: "At dc steady state, a capacitor acts as an open circuit and an inductor acts as a short (closed) circuit."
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
  explanation: "Two distinct real roots give an overdamped response of the form Ae^(s1·t) + Be^(s2·t)."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "In a series RLC circuit, setting R = 0 will produce:",
  options: ["an overdamped response", "a critically damped response", "an underdamped response", "an undamped response", "none of the above"],
  answer: 3,
  explanation: "With R = 0, the neper frequency α = R/2L = 0, giving a purely oscillatory (undamped) response."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "A parallel RLC circuit has L = 2 H and C = 0.25 F. The value of R that will produce a unity neper frequency (α = 1) is:",
  options: ["0.5 Ω", "1 Ω", "2 Ω", "4 Ω"],
  answer: 2,
  explanation: "For parallel RLC, α = 1/(2RC) = 1 → R = 1/(2C) = 1/0.5 = 2 Ω."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "Refer to the series RLC circuit in Fig. 8.59. What kind of response will it produce?",
  image: "images/fig_8_59.png",
  options: ["overdamped", "underdamped", "critically damped", "none of the above"],
  answer: 1,
  explanation: "With R = 1 Ω, L = 1 H, C = 1 F: α = R/2L = 0.5; ω0 = 1/√(LC) = 1. Since α < ω0, the response is underdamped."
},
{
  category: "Ch8: Second-Order Circuits",
  question: "Consider the parallel RLC circuit in Fig. 8.60. What type of response will it produce?",
  image: "images/fig_8_60.png",
  options: ["overdamped", "underdamped", "critically damped", "none of the above"],
  answer: 1,
  explanation: "With R = 1 Ω, L = 1 H, C = 1 F: α = 1/(2RC) = 0.5; ω0 = 1/√(LC) = 1. Since α < ω0, the response is underdamped."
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
  explanation: "A parallel RLC circuit has R, L, and C all sharing the same pair of nodes (same voltage across each), typically driven by a current source. (Adapted from the book's Fig. 8.61 circuit-matching question.)"
},
{
  category: "Ch8: Second-Order Circuits",
  question: "In an electric circuit, the dual of resistance is:",
  options: ["conductance", "inductance", "capacitance", "open circuit", "short circuit"],
  answer: 0,
  explanation: "Duality swaps series↔parallel, voltage↔current, R↔G, L↔C, open circuit↔short circuit. The dual of resistance (R) is conductance (G)."
},

// ========================= CHAPTER 9: SINUSOIDS AND PHASORS =========================
{
  category: "Ch9: Sinusoids and Phasors",
  question: "Which of the following is NOT a correct way to express the sinusoid A cos ωt?",
  options: ["A cos 2πft", "A cos(2πt/T)", "A cos ω(t − T)", "A sin(ωt − 90°)"],
  answer: 3,
  explanation: "A sin(ωt − 90°) = −A cos ωt — the negative of the original signal, not an equivalent expression of it."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "A function that repeats itself after fixed intervals is said to be:",
  options: ["a phasor", "harmonic", "periodic", "reactive"],
  answer: 2,
  explanation: "By definition, a function that repeats at fixed intervals is periodic."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "Which of these frequencies has the shorter period?",
  options: ["1 krad/s", "1 kHz"],
  answer: 1,
  explanation: "1 kHz corresponds to ω = 2π × 1000 ≈ 6283 rad/s, a much higher angular frequency than 1 krad/s, so T = 2π/ω is shorter for 1 kHz."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "If v1 = 30 sin(ωt + 10°) and v2 = 20 sin(ωt + 50°), which of these statements are true? (select all that apply)",
  options: ["v1 leads v2", "v2 leads v1", "v2 lags v1", "v1 lags v2", "v1 and v2 are in phase"],
  multi: true,
  answer: [1, 3],
  explanation: "v2's phase angle (50°) is greater than v1's (10°), so v2 leads v1 by 40° — equivalently, v1 lags v2."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "The voltage across an inductor leads the current through it by 90°.",
  options: ["True", "False"],
  answer: 0,
  explanation: "For an inductor, v = L di/dt, which puts the voltage 90° ahead of the current."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "The imaginary part of impedance is called:",
  options: ["resistance", "admittance", "susceptance", "conductance", "reactance"],
  answer: 4,
  explanation: "Z = R + jX, where X is the reactance (the imaginary part of impedance)."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "The impedance of a capacitor increases with increasing frequency.",
  options: ["True", "False"],
  answer: 1,
  explanation: "Zc = 1/(jωC), so its magnitude decreases as frequency (ω) increases."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "At what frequency will the output voltage vo(t) in Fig. 9.39 be equal to the input voltage v(t)?",
  image: "images/fig_9_39.png",
  options: ["0 rad/s", "1 rad/s", "4 rad/s", "∞ rad/s", "none of the above"],
  answer: 3,
  explanation: "As ω → ∞, the inductor's impedance jωL dominates over the 1 Ω resistor, so essentially all of the input voltage appears across the inductor."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "A series RC circuit has |VR| = 12 V and |VC| = 5 V. The magnitude of the supply voltage is:",
  options: ["−7 V", "7 V", "13 V", "17 V"],
  answer: 2,
  explanation: "VR and VC are 90° out of phase, so |Vs| = √(12² + 5²) = √169 = 13 V."
},
{
  category: "Ch9: Sinusoids and Phasors",
  question: "A series RLC circuit has R = 30 Ω, XC = 50 Ω, and XL = 90 Ω. The impedance of the circuit is:",
  options: ["30 + j140 Ω", "30 + j40 Ω", "30 − j40 Ω", "−30 − j40 Ω", "−30 + j40 Ω"],
  answer: 1,
  explanation: "Z = R + j(XL − XC) = 30 + j(90 − 50) = 30 + j40 Ω."
},

// =================== CHAPTER 10: SINUSOIDAL STEADY-STATE ANALYSIS ===================
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "The voltage Vo across the capacitor in Fig. 10.43 is:",
  image: "images/fig_10_43.png",
  options: ["5∠0° V", "7.071∠45° V", "7.071∠−45° V", "5∠−45° V"],
  answer: 2,
  explanation: "Voltage divider: Vo = 10∠0° × (−j1)/(1−j1) = 10 × (1∠−90°)/(1.414∠−45°) = 7.07∠−45° V."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "The value of the current Io in the circuit of Fig. 10.44 is:",
  image: "images/fig_10_44.png",
  options: ["4∠0° A", "2.4∠−90° A", "0.6∠0° A", "−1 A"],
  answer: 0,
  explanation: "Current divider between the two parallel branches: Io = 3∠0° × (j8)/(j8−j2) = 3 × (8/6) = 4∠0° A."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "Using nodal analysis, the value of Vo in the circuit of Fig. 10.45 is:",
  image: "images/fig_10_45.png",
  options: ["−24 V", "−8 V", "8 V", "24 V"],
  answer: 3,
  explanation: "Nodal analysis at the top node, with the j6 Ω and −j3 Ω branches in parallel feeding the 4∠90° A source to ground, gives Vo = 24 V."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "In the circuit of Fig. 10.46, current i(t) is:",
  image: "images/fig_10_46.png",
  options: ["10 cos t A", "10 sin t A", "5 cos t A", "5 sin t A", "4.472 cos(t − 63.43°) A"],
  answer: 0,
  explanation: "At ω = 1 rad/s, jωL = j1 Ω and 1/(jωC) = −j1 Ω cancel exactly, leaving just the 1 Ω resistor: i(t) = v(t)/1Ω = 10 cos(t) A."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "Refer to the circuit in Fig. 10.47 and observe that the two sources do not have the same frequency. The current ix(t) can be obtained by:",
  image: "images/fig_10_47.png",
  options: ["source transformation", "the superposition theorem", "PSpice"],
  answer: 1,
  explanation: "Sources at different frequencies must be analyzed one at a time (different phasor circuits for each ω) and the time-domain results summed — that's superposition."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "For the circuit in Fig. 10.48, the Thevenin impedance at terminals a-b is:",
  image: "images/fig_10_48.png",
  options: ["1 Ω", "0.5 − j0.5 Ω", "0.5 + j0.5 Ω", "1 + j2 Ω", "1 − j2 Ω"],
  answer: 2,
  explanation: "Zero the source: from a, the 1 H inductor (j1 Ω) leads to a node where the 1 Ω resistor and 1 F capacitor (−j1 Ω) sit in parallel down to b. That parallel pair is (1)(−j1)/(1−j1) = 0.5−j0.5 Ω, so ZTh = j1 + (0.5−j0.5) = 0.5 + j0.5 Ω."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "In the circuit of Fig. 10.48, the Thevenin voltage at terminals a-b is:",
  image: "images/fig_10_48.png",
  options: ["3.535∠−45° V", "3.535∠45° V", "7.071∠−45° V", "7.071∠45° V"],
  answer: 0,
  explanation: "With a-b open, no current flows in the inductor, so Va equals the voltage at the R-C junction. That junction forms a simple loop with the source: I = 5∠0°/(1−j1) = 3.535∠45° A, and VTh = I×(−j1Ω) = 3.535∠−45° V."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "Refer to the circuit in Fig. 10.49. The Norton equivalent impedance at terminals a-b is:",
  image: "images/fig_10_49.png",
  options: ["−j4 Ω", "−j2 Ω", "j2 Ω", "j4 Ω"],
  answer: 0,
  explanation: "Zeroing the source turns the capacitor and inductor into two parallel paths between a and b: ZN = (j4)(−j2)/(j4−j2) = 8/(j2) = −j4 Ω."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "The Norton current at terminals a-b in the circuit of Fig. 10.49 is:",
  image: "images/fig_10_49.png",
  options: ["1∠0° A", "1.5∠−90° A", "1.5∠90° A", "3∠90° A"],
  answer: 3,
  explanation: "Shorting a to b also shorts out the inductor, so all source current flows through the capacitor into the short: IN = 6∠0°/(−j2) = 3∠90° A."
},
{
  category: "Ch10: Sinusoidal Steady-State Analysis",
  question: "PSpice can handle a circuit with two independent sources of different frequencies.",
  options: ["True", "False"],
  answer: 1,
  explanation: "A single ac sweep in PSpice assumes one frequency at a time, so circuits with sources at different frequencies require separate analyses, not one combined ac sweep."
},

// ========================= CHAPTER 11: AC POWER ANALYSIS =========================
{
  category: "Ch11: AC Power Analysis",
  question: "The average power absorbed by an (ideal, lossless) inductor is zero.",
  options: ["True", "False"],
  answer: 0,
  explanation: "An inductor stores and releases energy every cycle with no net average power absorbed."
},
{
  category: "Ch11: AC Power Analysis",
  question: "The Thevenin impedance of a network seen from the load terminals is 80 + j55 Ω. For maximum power transfer, the load impedance must be:",
  options: ["−80 + j55 Ω", "−80 − j55 Ω", "80 − j55 Ω", "80 + j55 Ω"],
  answer: 2,
  explanation: "Maximum average power transfer requires ZL = ZTh* (the complex conjugate), so ZL = 80 − j55 Ω."
},
{
  category: "Ch11: AC Power Analysis",
  question: "The amplitude (peak) of the voltage available at the 60-Hz, 120-V rms power outlet in your home is:",
  options: ["110 V", "120 V", "170 V", "210 V"],
  answer: 2,
  explanation: "Vm = Vrms × √2 = 120 × 1.414 ≈ 170 V."
},
{
  category: "Ch11: AC Power Analysis",
  question: "If the load impedance is 20 − j20 Ω, the power factor is:",
  options: ["∠−45°", "0", "1", "0.7071", "none of these"],
  answer: 3,
  explanation: "The angle of Z is arctan(−20/20) = −45°; pf = cos(−45°) = 0.7071."
},
{
  category: "Ch11: AC Power Analysis",
  question: "A quantity that contains all the power information in a given load is the:",
  options: ["power factor", "apparent power", "average power", "reactive power", "complex power"],
  answer: 4,
  explanation: "Complex power S = P + jQ encodes real power, reactive power, apparent power, and power factor all at once."
},
{
  category: "Ch11: AC Power Analysis",
  question: "Reactive power is measured in:",
  options: ["watts", "VA", "VAR", "none of these"],
  answer: 2,
  explanation: "Reactive power is measured in volt-amperes reactive (VAR)."
},
{
  category: "Ch11: AC Power Analysis",
  question: "In the power triangle shown in Fig. 11.34(a), the reactive power is:",
  image: "images/fig_11_34.png",
  options: ["1000 VAR leading", "1000 VAR lagging", "866 VAR leading", "866 VAR lagging"],
  answer: 3,
  explanation: "Q = P tan θ = 500 × tan 60° ≈ 866 VAR; an inductive (lagging) load is the typical convention here."
},
{
  category: "Ch11: AC Power Analysis",
  question: "For the power triangle in Fig. 11.34(b), the apparent power is:",
  image: "images/fig_11_34.png",
  options: ["2000 VA", "1000 VAR", "866 VAR", "500 VAR"],
  answer: 0,
  explanation: "S = Q / sin θ = 1000 / sin 30° = 1000 / 0.5 = 2000 VA."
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
  explanation: "Real power and reactive power add algebraically, and complex power adds as phasors — but apparent power (the magnitude |S|) generally does NOT equal the simple arithmetic sum of the individual apparent powers."
},
{
  category: "Ch11: AC Power Analysis",
  question: "The instrument for measuring average power is the:",
  options: ["voltmeter", "ammeter", "wattmeter", "varmeter", "kilowatt-hour meter"],
  answer: 2,
  explanation: "A wattmeter directly measures average (real) power."
},

// ========================= CHAPTER 12: THREE-PHASE CIRCUITS =========================
{
  category: "Ch12: Three-Phase Circuits",
  question: "What is the phase sequence of a three-phase motor for which VAN = 220∠−100° V and VBN = 220∠140° V?",
  options: ["abc", "acb"],
  answer: 0,
  explanation: "Checking VAN vs VBN + 120°: 140° + 120° = 260° ≡ −100° (mod 360°), so VAN leads VBN by 120° — the abc sequence."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "If, in an acb phase sequence, Van = 100∠−20°, then Vcn is:",
  options: ["100∠−140°", "100∠100°", "100∠−50°", "100∠10°"],
  answer: 0,
  explanation: "In an acb sequence, Van leads Vcn by 120°, so Vcn = Van − 120° = −20° − 120° = −140°."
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
  explanation: "Van+Vbn+Vcn = 0 is a consequence of equal-magnitude, 120°-apart phasors, rather than an independently required defining condition in the textbook's list."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a Y-connected load, the line current and phase current are equal.",
  options: ["True", "False"],
  answer: 0,
  explanation: "For a wye connection, IL = Ip since each line directly carries the phase current."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a Δ-connected load, the line current and phase current are equal.",
  options: ["True", "False"],
  answer: 1,
  explanation: "For a delta connection, IL = √3 × Ip — they are not equal."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a Y-Y system, a line voltage of 220 V produces a phase voltage of:",
  options: ["381 V", "311 V", "220 V", "156 V", "127 V"],
  answer: 4,
  explanation: "Vphase = Vline / √3 = 220 / 1.732 ≈ 127 V."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a Δ-Δ system, a phase voltage of 100 V produces a line voltage of:",
  options: ["58 V", "71 V", "100 V", "173 V", "141 V"],
  answer: 2,
  explanation: "For a delta connection, Vline = Vphase, so the line voltage is also 100 V."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "When a Y-connected load is supplied by voltages in abc phase sequence, the line voltages lag the corresponding phase voltages by 30°.",
  options: ["True", "False"],
  answer: 1,
  explanation: "In the abc sequence, the line voltages actually LEAD the corresponding phase voltages by 30°, not lag."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "In a balanced three-phase circuit, the total instantaneous power is equal to the average power.",
  options: ["True", "False"],
  answer: 0,
  explanation: "A key property of balanced 3-phase systems: the instantaneous power sums to a constant (equal to the average power) rather than pulsating."
},
{
  category: "Ch12: Three-Phase Circuits",
  question: "The total power supplied to a balanced Δ-load is found in the same way as for a balanced Y-load.",
  options: ["True", "False"],
  answer: 0,
  explanation: "Once expressed with line quantities, the formula P = √3 VL IL cos θ applies the same way to both configurations."
},

// ===================== CHAPTER 13: MAGNETICALLY COUPLED CIRCUITS =====================
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "Refer to the two magnetically coupled coils of Fig. 13.69(a). The polarity of the mutual voltage is:",
  image: "images/fig_13_69.png",
  options: ["Positive", "Negative"],
  answer: 1,
  explanation: "In (a) the dots sit on opposite sides of the two coils (crossed), so with i1 and i2 both entering at the top, one enters a dotted terminal while the other enters an undotted terminal — making the mutual term negative."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "For the two magnetically coupled coils of Fig. 13.69(b), the polarity of the mutual voltage is:",
  image: "images/fig_13_69.png",
  options: ["Positive", "Negative"],
  answer: 0,
  explanation: "In (b) the dots sit on the same side of both coils, so i1 and i2 (both entering at the top) consistently enter undotted terminals together — making the mutual term positive."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "The coefficient of coupling for two coils having L1 = 2 H, L2 = 8 H, M = 3 H is:",
  options: ["0.1875", "0.75", "1.333", "5.333"],
  answer: 1,
  explanation: "k = M / √(L1L2) = 3 / √16 = 3/4 = 0.75."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "A transformer is used in stepping down or stepping up:",
  options: ["dc voltages", "ac voltages", "both dc and ac voltages"],
  answer: 1,
  explanation: "Transformers rely on a changing magnetic flux, so they only work with ac (time-varying) voltages, not steady dc."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "The ideal transformer in Fig. 13.70(a) has N2/N1 = 10. The ratio V2/V1 is:",
  image: "images/fig_13_70.png",
  options: ["10", "0.1", "−0.1", "−10"],
  answer: 3,
  explanation: "The turns ratio gives |V2/V1| = n = 10; the dot/polarity markings shown make the ratio V2/V1 = −10."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "For the ideal transformer in Fig. 13.70(b), N2/N1 = 10. The ratio I2/I1 is:",
  image: "images/fig_13_70.png",
  options: ["10", "0.1", "−0.1", "−10"],
  answer: 1,
  explanation: "For an ideal transformer, |I2/I1| = 1/n = 0.1; the dot markings and reference current directions shown make the ratio I2/I1 = +0.1."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "A three-winding transformer is connected as portrayed in Fig. 13.71(a). The value of the output voltage Vo is:",
  image: "images/fig_13_71.png",
  options: ["10", "6", "−6", "−10"],
  answer: 2,
  explanation: "The 50 V primary induces 8 V and 2 V in the two secondary windings. Connected in series opposition (per the dot markings) with Vo's reference as shown, Vo = −(8 − 2) = −6 V."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "If the three-winding transformer is connected as in Fig. 13.71(b), the value of the output voltage Vo is:",
  image: "images/fig_13_71.png",
  options: ["10", "6", "−6", "−10"],
  answer: 0,
  explanation: "With the two secondary windings connected in series aiding, Vo = 8 + 2 = 10 V."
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
  explanation: "To reflect a lower load impedance up to a higher source impedance for matching, a step-down ideal transformer (which reflects ZL/n²) is needed since n < 1 here."
},
{
  category: "Ch13: Magnetically Coupled Circuits",
  question: "Which of these transformers can be used as an isolation device?",
  options: ["linear transformer", "ideal transformer", "autotransformer", "all of the above"],
  answer: 1,
  explanation: "An ideal (iron-core) transformer provides electrical isolation between primary and secondary; an autotransformer shares a common winding and does not isolate."
},

// ========================= CHAPTER 14: FREQUENCY RESPONSE =========================
{
  category: "Ch14: Frequency Response",
  question: "A zero of the transfer function H(s) = 10(s + 1) / [(s + 2)(s + 3)] is at:",
  options: ["10", "−1", "−2", "−3"],
  answer: 1,
  explanation: "Zeros are the values of s that make H(s) = 0; here s = −1 makes the numerator zero."
},
{
  category: "Ch14: Frequency Response",
  question: "On the Bode magnitude plot, the slope of 1/(5 + jω)² for large values of ω is:",
  options: ["20 dB/decade", "40 dB/decade", "−40 dB/decade", "−20 dB/decade"],
  answer: 2,
  explanation: "A repeated pole of order 2 in the denominator contributes −40 dB/decade at high frequency."
},
{
  category: "Ch14: Frequency Response",
  question: "On the Bode phase plot for 0.5 < ω < 50, the slope of [1 + j10ω − ω²/25]² is:",
  options: ["45°/decade", "90°/decade", "135°/decade", "180°/decade"],
  answer: 3,
  explanation: "This is a squared quadratic factor, contributing double the usual 90°/decade phase slope, i.e. 180°/decade."
},
{
  category: "Ch14: Frequency Response",
  question: "How much inductance is needed to resonate at 5 kHz with a capacitance of 12 nF?",
  options: ["2,652 H", "11.844 H", "3.333 H", "84.43 mH"],
  answer: 3,
  explanation: "ω0 = 2πf = 2π(5000); L = 1/(ω0²C) = 1/[(2π·5000)²·12×10⁻⁹] ≈ 84.43 mH."
},
{
  category: "Ch14: Frequency Response",
  question: "The difference between the half-power frequencies is called the:",
  options: ["quality factor", "resonant frequency", "bandwidth", "cutoff frequency"],
  answer: 2,
  explanation: "Bandwidth B = ω2 − ω1, the difference between the two half-power frequencies."
},
{
  category: "Ch14: Frequency Response",
  question: "In a series RLC circuit, which of these quality factors has the steepest magnitude response curve near resonance?",
  options: ["Q = 20", "Q = 12", "Q = 8", "Q = 4"],
  answer: 0,
  explanation: "A higher quality factor Q gives a sharper, steeper resonance peak."
},
{
  category: "Ch14: Frequency Response",
  question: "In a parallel RLC circuit, the bandwidth B is directly proportional to R.",
  options: ["True", "False"],
  answer: 1,
  explanation: "For a parallel RLC circuit, B = 1/(RC), which is INVERSELY proportional to R."
},
{
  category: "Ch14: Frequency Response",
  question: "When the elements of an RLC circuit are both magnitude-scaled and frequency-scaled, which quantity is unaffected?",
  options: ["resistor", "resonant frequency", "bandwidth", "quality factor"],
  answer: 3,
  explanation: "The quality factor Q is a dimensionless ratio (ω0/B) and remains unchanged under magnitude and frequency scaling."
},
{
  category: "Ch14: Frequency Response",
  question: "What kind of filter can be used to select a signal of one particular radio station?",
  options: ["low-pass", "high-pass", "band-pass", "band-stop"],
  answer: 2,
  explanation: "A band-pass filter isolates a narrow range of frequencies, exactly what's needed to tune to one station."
},
{
  category: "Ch14: Frequency Response",
  question: "A voltage source supplies a signal of constant amplitude, from 0 to 40 kHz, to an RC low-pass filter. A load resistor connected in parallel across the capacitor experiences the maximum voltage at:",
  options: ["dc", "10 kHz", "20 kHz", "40 kHz"],
  answer: 0,
  explanation: "A low-pass filter passes low frequencies with the least attenuation, so the maximum output occurs at dc (0 Hz)."
},

// ================= CHAPTER 15: INTRODUCTION TO THE LAPLACE TRANSFORM =================
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "Every function f(t) has a Laplace transform.",
  options: ["True", "False"],
  answer: 1,
  explanation: "Some functions (e.g., ones that grow faster than any exponential) do not have a Laplace transform that converges."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The variable s in the Laplace transform H(s) is called:",
  options: ["complex frequency", "transfer function", "zero", "pole"],
  answer: 0,
  explanation: "s = σ + jω is referred to as the complex frequency."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The Laplace transform of u(t − 2) is:",
  options: ["1/(s + 2)", "1/(s − 2)", "e^(2s)/s", "e^(−2s)/s"],
  answer: 3,
  explanation: "By the time-shift property, [u(t−a)] = e^(−as)/s; here a = 2."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The zero of the function F(s) = (s + 1) / [(s + 2)(s + 3)(s + 4)] is at:",
  options: ["−4", "−3", "−2", "−1"],
  answer: 3,
  explanation: "The zero occurs where the numerator is zero: s = −1."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The poles of the function F(s) = (s + 1) / [(s + 2)(s + 3)(s + 4)] are at (select all that apply):",
  options: ["−4", "−3", "−2", "−1"],
  multi: true,
  answer: [0, 1, 2],
  explanation: "Poles occur where the denominator is zero: s = −2, −3, and −4."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "If F(s) = 1/(s + 2), then f(t) is:",
  options: ["e^(2t)u(t)", "e^(−2t)u(t)", "u(t − 2)", "u(t + 2)"],
  answer: 1,
  explanation: "The standard Laplace pair is [e^(−at)u(t)] = 1/(s+a); here a = 2."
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
  explanation: "By the time-shift property, e^(−2s)·[1/(s+1)] corresponds to shifting e^(−t)u(t) by 2: e^(−(t−2))u(t−2)."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The initial value of f(t) with transform F(s) = (s + 1) / [(s + 2)(s + 3)] is:",
  options: ["nonexistent", "∞", "0", "1", "1/6"],
  answer: 3,
  explanation: "Initial value theorem: f(0⁺) = lim(s→∞) sF(s) = lim(s→∞) (s² + s)/(s² + 5s + 6) = 1 (dividing through by s²). Check: partial fractions give f(t) = −e⁻²ᵗ + 2e⁻³ᵗ, so f(0) = −1 + 2 = 1."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The inverse Laplace transform of (s + 2) / [(s + 2)² + 1] is:",
  options: ["e^(−t) cos 2t", "e^(−t) sin 2t", "e^(−2t) cos t", "e^(−2t) sin t", "none of the above"],
  answer: 2,
  explanation: "This matches the standard pair [e^(−at) cos ωt] = (s+a)/[(s+a)²+ω²] with a = 2, ω = 1."
},
{
  category: "Ch15: Introduction to the Laplace Transform",
  question: "The result of u(t) * u(t) (convolution of the unit step with itself) is:",
  options: ["u²(t)", "tu(t)", "t²u(t)", "δ(t)"],
  answer: 1,
  explanation: "Convolving two unit steps gives a ramp: u(t) * u(t) = t·u(t)."
},

// ================= CHAPTER 16: APPLICATIONS OF THE LAPLACE TRANSFORM =================
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "The voltage across a resistor with current i(t) in the s-domain is sRI(s).",
  options: ["True", "False"],
  answer: 1,
  explanation: "A resistor's s-domain model is simply VR(s) = RI(s) — there's no 's' factor involved (that's only for inductors/capacitors)."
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
  explanation: "The s-domain impedance of a series RL circuit is Z(s) = R + sL, so I(s) = V(s)/Z(s) = V(s)/(R + sL)."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "The impedance of a 10-F capacitor in the s-domain is:",
  options: ["10/s", "s/10", "1/(10s)", "10s"],
  answer: 2,
  explanation: "A capacitor's s-domain impedance is 1/(sC) = 1/(10s)."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "We can usually obtain the Thevenin equivalent of a circuit directly in the time domain (without converting to the s-domain).",
  options: ["True", "False"],
  answer: 1,
  explanation: "Thevenin's theorem is applied in the s-domain for circuits with energy-storage elements and initial conditions; a direct time-domain Thevenin equivalent generally isn't workable there."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "A transfer function is defined only when all initial conditions are zero.",
  options: ["True", "False"],
  answer: 0,
  explanation: "By definition, the transfer function H(s) = Y(s)/X(s) assumes zero initial conditions so that it purely characterizes the system, independent of any stored energy."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "If the input to a linear system is δ(t) and the output is e^(−2t)u(t), the transfer function of the system is:",
  options: ["1/(s + 2)", "1/(s − 2)", "s/(s + 2)", "s/(s − 2)", "none of the above"],
  answer: 0,
  explanation: "The impulse response's Laplace transform IS the transfer function: [e^(−2t)u(t)] = 1/(s+2)."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "If the transfer function of a system is H(s) = (s² + s + 2) / (s³ + 4s² + 5s + 1), it follows that the input is X(s) = s³ + 4s² + 5s + 1, while the output is Y(s) = s² + s + 2.",
  options: ["True", "False"],
  answer: 1,
  explanation: "H(s) = Y(s)/X(s) is a ratio determined by the system itself; you cannot read off specific X(s) and Y(s) values just from H(s) alone without knowing the actual input applied."
},
{
  category: "Ch16: Applications of the Laplace Transform",
  question: "A network has transfer function H(s) = (s + 1) / [(s − 2)(s + 3)]. The network is stable.",
  options: ["True", "False"],
  answer: 1,
  explanation: "A system is stable only if all poles lie in the left half of the s-plane. Here s = +2 is a pole in the right half-plane, so the system is unstable."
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
  explanation: "ẋ = Ax + Bz is the state equation; y = Cx + Dz is the output equation."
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
  explanation: "Since y includes a direct +1·z term, D should equal 1, not 0 — so option (d), D = 0, is incorrect."
}

];
