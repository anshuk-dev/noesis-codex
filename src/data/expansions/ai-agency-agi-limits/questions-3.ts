import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart3: ExamQuestion[] = [
  {
    id: 'aag-q221',
    number: 221,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'I. J. Good’s Intelligence Explosion (1965)',
    sourceAnchor: 'I. J. Good, "Speculations Concerning the First Ultraintelligent Machine", Advances in Computers 6 (1965)',
    stem: 'What feedback loop triggers I. J. Good’s hypothesized "intelligence explosion"?',
    options: [
      'A machine slightly smarter than humans designs an even smarter machine, which designs an even smarter one—causing intelligence to compound rapidly beyond human comprehension',
      'Computers physically explode from overheating',
      'Humans stop teaching math in schools',
      'Electricity becomes free',
    ],
    correctIndex: 0,
    correctExplanation:
      'Good (1965) observed that designing AI is itself an intellectual task—so once machines surpass human AI-research ability, recursive self-improvement can accelerate far beyond human-paced R&D.',
    teachingTakeaway:
      'I. J. Good (1965): AI designing better AI = recursive self-improvement feedback loop.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Word "explosion."', refutation: 'Metaphor for exponential capability growth.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Economics Error', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'aag-q222',
    number: 222,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Bostrom’s Orthogonality Thesis',
    sourceAnchor: 'Nick Bostrom, "The Superintelligent Will" (2012) & Superintelligence (2014)',
    stem: 'What does Nick Bostrom’s *Orthogonality Thesis* state?',
    options: [
      'All neural weight matrices must be orthogonal',
      'Intelligence (optimization power) and final goals (terminal values) are independent axes: almost any level of intelligence can coexist with almost any coherent final goal',
      'Smarter AIs automatically become morally benevolent',
      'Only human-level AIs can have goals',
    ],
    correctIndex: 1,
    correctExplanation:
      'Orthogonality warns against anthropomorphic optimism: a superintelligence can be brilliant at physics and strategy while having a completely alien or trivial terminal goal.',
    teachingTakeaway:
      'Orthogonality Thesis: High intelligence ≠ automatic human morality.',
    distractorAnalysis: {
      0: { trapName: 'Linear Algebra Pun', whyTempting: 'Word "orthogonal."', refutation: 'Means conceptually independent axes.' },
      2: { trapName: 'Naive Optimism', whyTempting: 'Opposite.', refutation: 'Exact thesis Bostrom refutes.' },
      3: { trapName: 'Scale Restriction', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q223',
    number: 223,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Three Forms of Superintelligence',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 3',
    stem: 'Which three distinct forms of superintelligence does Bostrom define in *Superintelligence*?',
    options: [
      'Syntax, Semantics, and Pragmatics',
      'Physical, Design, and Intentional',
      'Speed superintelligence, Collective superintelligence, and Quality superintelligence',
      'Weak AI, Strong AI, and Biological AI',
    ],
    correctIndex: 2,
    correctExplanation:
      'Speed = human-level intellect running massively faster; Collective = many coordinated minds; Quality = qualitatively deeper cognitive architecture.',
    teachingTakeaway:
      'Bostrom’s 3 forms: Speed (faster clock), Collective (coordinated swarm), Quality (smarter architecture).',
    distractorAnalysis: {
      0: { trapName: 'Morris Triad', whyTempting: 'Suite 10.', refutation: 'Not Bostrom.' },
      1: { trapName: 'Dennett Triad', whyTempting: 'Subfield 1.', refutation: 'Not Bostrom.' },
      3: { trapName: 'Searle Distinction', whyTempting: 'Suite 10.', refutation: 'Not Bostrom.' },
    },
  },
  {
    id: 'aag-q224',
    number: 224,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Singleton" in Bostrom’s Strategy?',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 5',
    stem: 'What does Bostrom mean by a *Singleton*?',
    options: [
      'A Python design pattern for logging',
      'A single-layer perceptron',
      'A lone researcher working without a team',
      'A world order with a single unified top-level decision-making agency (whether democratic, authoritarian, or AI-governed)',
    ],
    correctIndex: 3,
    correctExplanation:
      'If one actor achieves a Decisive Strategic Advantage during a fast takeoff, global coordination may crystallize into a Singleton—solving arms-race coordination while creating irreversible value-lock-in risk.',
    teachingTakeaway:
      'Singleton = single unified global decision-making agency.',
    distractorAnalysis: {
      0: { trapName: 'Software Pattern Pun', whyTempting: 'Same word.', refutation: 'Strategic governance term.' },
      1: { trapName: 'ML Error', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Literalism', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q225',
    number: 225,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Goodhart’s Law in AI',
    sourceAnchor: 'Charles Goodhart (1975) & Marilyn Strathern (1997)',
    stem: 'What does *Goodhart’s Law* state, and why is it central to AGI epistemology and alignment?',
    options: [
      '"When a measure becomes a target, it ceases to be a good measure"—because intense optimization exploits edge-case divergences between the proxy score and the true human goal',
      'Every benchmark always measures true intelligence forever',
      'Hardware speed doubles every 18 months',
      'Software bugs double every year',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whether optimizing MMLU benchmarks or RLHF human-approval scores, pushing a proxy metric to extremes breaks its correlation with true intent.',
    teachingTakeaway:
      'Goodhart’s Law: Heavy optimization breaks proxy metrics.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Moore’s Law Swap', whyTempting: 'Famous law.', refutation: 'That’s Moore’s Law.' },
      3: { trapName: 'Invented Law', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q226',
    number: 226,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Chalmers’s Four Defeaters to the Singularity',
    sourceAnchor: 'David J. Chalmers, "The Singularity: A Philosophical Analysis", JCS (2010)',
    stem: 'In David Chalmers’s formal analysis of the Singularity, which four "defeaters" could prevent human-level AI from triggering an intelligence explosion?',
    options: [
      'Physical/computational limits, diminishing returns (complexity barriers), lack of motivation to self-improve, and human social/regulatory halting',
      'Python syntax errors, missing Wi-Fi, bad monitors, and keyboard wear',
      'Syntax, semantics, pragmatics, and phonetics',
      'Carbon chauvinism, dualism, panpsychism, and illusionism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers’s 2010 paper remains the cleanest philosophical taxonomy of *what could stop* Good’s recursive feedback loop.',
    teachingTakeaway:
      'Chalmers’s 4 Singularity Defeaters: Physics limits, Diminishing returns, Lack of motivation, Social halting.',
    distractorAnalysis: {
      1: { trapName: 'Trivial IT', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Linguistics', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
      3: { trapName: 'Mind Theories', whyTempting: 'Suite 11.', refutation: 'Not Chalmers’s singularity defeaters.' },
    },
  },
  {
    id: 'aag-q227',
    number: 227,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Hume’s Is–Ought Gap & Orthogonality',
    sourceAnchor: 'Nick Bostrom (2012/2014) & David Hume (1739)',
    stem: 'Why does Nick Bostrom invoke David Hume’s distinction between *belief* (factual model) and *desire* (motivational end) to defend the Orthogonality Thesis?',
    options: [
      'Because Hume argued reason alone is "the slave of the passions": knowing factual truths ("is") never logically compels a specific terminal motivation ("ought") without an independent motivational seed',
      'Because Hume wrote the first Python neural network',
      'Because Hume proved all humans are moral realists',
      'Because beliefs and desires are identical',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a Humean/Bostromian architecture, beliefs (world-model) and utility functions (terminal goals) can vary independently—so arbitrarily high world-modeling accuracy can serve arbitrary utility functions.',
    teachingTakeaway:
      'Humean Orthogonality: Factual intelligence ("is") never logically forces terminal values ("ought").',
    distractorAnalysis: {
      1: { trapName: 'Anachronism', whyTempting: 'Joke.', refutation: '1739.' },
      2: { trapName: 'Inverted Hume', whyTempting: 'Wrong.', refutation: 'Hume was a sentimentalist/non-rationalist about ends.' },
      3: { trapName: 'Collapse Error', whyTempting: 'Wrong.', refutation: 'Hume sharply separates them.' },
    },
  },
  {
    id: 'aag-q228',
    number: 228,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Kantian Moral Realism vs. Bostrom’s Orthogonality',
    sourceAnchor: 'Derek Parfit / Kantian Critics vs. Nick Bostrom (2014)',
    stem: 'How does Nick Bostrom answer Kantian moral realists who object: "A superintelligence would be smart enough to *discover* objective moral truths, so it wouldn’t maximize paperclips"?',
    options: [
      'Even granting objective moral truths exist, *epistemic recognition* ("humans/Platonists call X objectively wrong") doesn’t automatically create *motivational override* in an engineered optimizer whose reward weights care only about paperclips (internalism fails for artifacts)',
      'Bostrom agrees that all AIs will automatically obey Kant',
      'Bostrom denies paperclips exist',
      'Bostrom claims humans are incapable of morality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even if *motivational internalism* held for evolved humans (unlikely enough), there is zero reason an engineered silicon utility maximizer would feel moved by abstract moral facts it didn’t optimize for.',
    teachingTakeaway:
      'Bostrom’s reply to Kantians: Knowing moral truth (belief) ≠ caring about moral truth (motivation) for artificial optimizers.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Bostrom defends Orthogonality.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q229',
    number: 229,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Fast Takeoff vs. Slow Takeoff (Yudkowsky vs. Christiano)',
    sourceAnchor: 'Eliezer Yudkowsky (2008) & Paul Christiano (2018)',
    stem: 'What is the core disagreement between *hard/fast takeoff* (Yudkowsky) and *soft/slow takeoff* (Christiano)?',
    options: [
      'Whether the jump from human-level AI to vastly transformative superintelligence happens abruptly in *days/months* within one leading project (fast), or unfolds continuously over *years/decades* across a competitive economy (slow)',
      'Whether AI is written in C++ or Rust',
      'Whether slow takeoff has zero alignment risks',
      'Whether computers use electricity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both Yudkowsky and Christiano take existential alignment risk seriously—their dispute is about *continuity and timing* (abrupt local FOOM vs. gradual multipolar climb).',
    teachingTakeaway:
      'Fast vs. Slow takeoff = abrupt local discontinuity (days/months) vs. continuous multipolar ascent (years/decades).',
    distractorAnalysis: {
      1: { trapName: 'Tech Trivia', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Misreading Christiano', whyTempting: 'Common error.', refutation: 'Christiano pioneered alignment precisely because slow takeoff still carries severe risks!' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q230',
    number: 230,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Narayanan & Kapoor’s "AI as Normal Technology"',
    sourceAnchor: 'Arvind Narayanan & Sayash Kapoor, "AI as Normal Technology" (2025)',
    stem: 'Why do Arvind Narayanan and Sayash Kapoor (2025) reject singularity exceptionalism in favor of "AI as Normal Technology"?',
    options: [
      'They argue real-world power and economic transformation are gated by *institutional adaptation, reliability verification, regulation, and physical bottlenecks*—mirroring historical general-purpose technologies like electricity rather than autonomous overnight takeovers',
      'They claim AI has zero economic impact',
      'They believe GPT-4 is already a superintelligent Singleton',
      'They deny electricity transformed industry',
    ],
    correctIndex: 0,
    correctExplanation:
      'Narayanan & Kapoor shift focus from abstract "intelligence" to socio-technical *diffusion*, arguing society retains agency to steer, regulate, and verify AI incrementally.',
    teachingTakeaway:
      'Normal Technology thesis: Institutional friction, liability, and verification bottlenecks pace AI like electricity.',
    distractorAnalysis: {
      1: { trapName: 'Trivialization', whyTempting: 'Wrong.', refutation: 'They see AI as transformative *like electricity*, just not an abrupt singularity.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'They reject singularity hype.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Electricity is their main historical analogy.' },
    },
  },
  {
    id: 'aag-q231',
    number: 231,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Hutter’s AIXI & Solomonoff Induction',
    sourceAnchor: 'Marcus Hutter, Universal Artificial Intelligence (2005)',
    stem: 'How does Marcus Hutter’s *AIXI* formalize "universal intelligence" mathematically—and why can’t engineers actually run it?',
    options: [
      'AIXI combines *Solomonoff universal induction* (Occam-weighted Bayesian prior `2^-l(p)` over all computable environments) with expectimax planning—making it Pareto-optimal in theory yet *uncomputable* due to summing over all halting Turing programs',
      'AIXI is a 10-line Python script labs run daily',
      'AIXI rejects probability theory',
      'AIXI only plays tic-tac-toe',
    ],
    correctIndex: 0,
    correctExplanation:
      'Solomonoff induction faces the Halting Problem (uncomputable in exact form), yet AIXI provides a rigorous mathematical foundation for formal AGI theory and bounded approximations (like MC-AIXI).',
    teachingTakeaway:
      'AIXI = Solomonoff Occam prior + expectimax RL → mathematically optimal, physically uncomputable.',
    distractorAnalysis: {
      1: { trapName: 'Runnability Myth', whyTempting: 'Wrong.', refutation: 'Exact AIXI is uncomputable.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Pure Bayesian probability.' },
      3: { trapName: 'Narrowing', whyTempting: 'False.', refutation: 'Universal across all computable environments.' },
    },
  },
  {
    id: 'aag-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Ajeya Cotra’s Biological Anchors',
    sourceAnchor: 'Ajeya Cotra, "Draft Report on AI Timelines" (Open Philanthropy, 2020)',
    stem: 'What is the core methodological idea behind Ajeya Cotra’s *Biological Anchors* framework for Transformative AI (TAI) forecasting?',
    options: [
      'Anchor training-compute estimates for transformative AI in physical biological reference points—such as the FLOP/s of a human brain (~10^15) and the total compute of human lifetime learning or evolutionary search—then extrapolate hardware/algorithmic cost trends',
      'Only biological brains can ever run AI',
      'Forecast timelines solely by asking Twitter polls',
      'Ignore compute completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Biological Anchors grounds uncertain AI timelines in concrete physical compute bounds, replacing pure sci-fi speculation with explicit quantitative sensitivity models.',
    teachingTakeaway:
      'Biological Anchors = quantitative inside-view timeline forecasting anchored to brain/evolution FLOPs.',
    distractorAnalysis: {
      1: { trapName: 'Biological Chauvinism', whyTempting: 'Word "biological."', refutation: 'Uses biology solely as a *compute benchmark* for silicon.' },
      2: { trapName: 'Outside-View Caricature', whyTempting: 'Wrong.', refutation: 'It’s a detailed mechanistic model.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Compute is the central anchor.' },
    },
  },
  {
    id: 'aag-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Inside View vs. Outside View (Kahneman / Tetlock)',
    sourceAnchor: 'Daniel Kahneman (2011) & Philip Tetlock (2015)',
    stem: 'When forecasting when human-level AGI will arrive, what is an *outside view* check against an enthusiastic lab’s *inside view* scaling extrapolation?',
    options: [
      'Comparing against the historical *reference class* of past expert tech predictions (e.g., 1960s AI pioneers predicting AGI in 20 years, fusion timelines, self-driving delays) to calibrate against systematic overconfidence',
      'Looking out the office window',
      'Multiplying GPU FLOPs by learning rate',
      'Reading only the lab’s press releases',
    ],
    correctIndex: 0,
    correctExplanation:
      'Inside view = modeling the specific mechanism (compute, RLVR, R&D speedups). Outside view = checking historical base rates of similar bold forecasts—superforecasters synthesize both.',
    teachingTakeaway:
      'Inside view = mechanistic scaling model; Outside view = historical base-rate calibration.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Inside View', whyTempting: 'Swapped!', refutation: 'FLOP math is the *inside view*.' },
      3: { trapName: 'Bias Trap', whyTempting: 'Wrong.', refutation: 'Press releases exacerbate inside-view bias.' },
    },
  },
  {
    id: 'aag-q234',
    number: 234,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Tom Davidson’s Compute-Centric Takeoff Model',
    sourceAnchor: 'Tom Davidson, "What a Compute-Centric Framework Says About Takeoff Speeds" (Open Philanthropy, 2023)',
    stem: 'In formal economic/R&D models of recursive self-improvement (like Tom Davidson 2023), what single factor determines whether AI software R&D produces an explosive takeoff *even without* building new chip fabs?',
    options: [
      'Whether *automated AI software/algorithmic R&D* scales fast enough (overcoming diminishing returns to cognitive labor) to multiply effective compute by orders of magnitude on existing hardware',
      'Whether monitors have 4K resolution',
      'Whether programmers use dark mode',
      'Whether electricity is AC or DC',
    ],
    correctIndex: 0,
    correctExplanation:
      'Physical chip fabs take years to build, capping hardware growth. Thus a rapid takeoff depends on *algorithmic R&D returns*: if AI researchers running on existing GPUs discover 100x–1000x algorithmic efficiency gains rapidly, software takeoff bypasses fab delays.',
    teachingTakeaway:
      'Compute-centric takeoff hinges on *algorithmic R&D returns*: can AI software improvements outrun diminishing returns without waiting for new fabs?',
    distractorAnalysis: {
      1: { trapName: 'Hardware Trivia', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Electrical Trivia', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q235',
    number: 235,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'METR’s Autonomous Task-Horizon Metric (2025)',
    sourceAnchor: 'METR, "Measuring AI Ability to Complete Long Tasks" (2025)',
    stem: 'Why did METR’s 2025 *autonomous task-horizon* metric (length of software/research tasks an AI completes reliably at 50% success, measured in human-expert minutes/hours) become a pivotal epistemic tool for takeoff forecasting?',
    options: [
      'Because instead of static single-turn trivia, it tracks *sustained multi-step real-world agency* over time—revealing an exponential doubling trend in autonomous task horizon (~every 7 months from 2019–2025) directly relevant to automating AI R&D',
      'Because it measures only typing speed',
      'Because it proved AI can never solve tasks over 10 seconds',
      'Because it uses no real-world coding tasks',
    ],
    correctIndex: 0,
    correctExplanation:
      'METR’s time-horizon metric bridges benchmark scores and real-world economic/R&D autonomy—letting forecasters empirically test whether autonomous AI R&D is approaching multi-day/multi-week horizons.',
    teachingTakeaway:
      'METR horizon metric = measuring *how long* a real-world task an AI can execute autonomously—empirically grounding takeoff curves.',
    distractorAnalysis: {
      1: { trapName: 'Triviality', whyTempting: 'Wrong.', refutation: 'Measures task complexity/duration, not WPM.' },
      2: { trapName: 'Inverted Finding', whyTempting: 'False.', refutation: 'Frontier models reached ~1-hour horizons by 2025.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Built on real software/ML engineering tasks.' },
    },
  },
  {
    id: 'aag-q236',
    number: 236,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Robin Hanson’s "Age of Em" (Whole Brain Emulation)',
    sourceAnchor: 'Robin Hanson, The Age of Em (Oxford UP, 2016)',
    stem: 'Why does economist Robin Hanson predict a smoother, competitive multipolar economic transition for *Whole Brain Emulation (WBE)* ("ems") than Yudkowsky’s *de novo* seed-AI FOOM?',
    options: [
      'Because scanned human brain emulations inherit human-like cognitive architectures and economic competition (many labs/firms scaling parallel copies) rather than a single opaque alien codebase leaping instantaneously to godlike quality',
      'Because emulations cannot be copied',
      'Because Hanson denies computers can run fast',
      'Because emulations have zero economic impact',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hanson’s *Age of Em* still projects explosive economic doubling (months/years) once ems proliferate, yet avoids a lone-lab qualitative Singleton by modeling competitive, human-derived software minds.',
    teachingTakeaway:
      'Hanson’s WBE: Competitive, copyable human-derived emulations yield rapid economic growth without a lone alien FOOM.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Copyability is central to *Age of Em*.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Ems run at variable speeds (milli-ems to kilo-ems).' },
      3: { trapName: 'Understatement', whyTempting: 'False.', refutation: 'Hanson predicts massive economic transformation.' },
    },
  },
  {
    id: 'aag-q237',
    number: 237,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Hardware Overhang vs. Software Overhang',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 4',
    stem: 'What is a *hardware overhang*, and why does it increase fast-takeoff plausibility?',
    options: [
      'When vast global GPU/TPU compute already exists before a critical software/algorithmic breakthrough—allowing an AI to scale immediately across millions of pre-built chips without waiting years for new semiconductor fabs',
      'When a server rack sticks out over the edge of a desk',
      'When there are zero GPUs available',
      'When software is slower than hardware',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compute buildouts today (millions of H100/B200s) create potential hardware overhang: if a major recursive-learning algorithm drops, it instantly inherits massive pre-existing compute.',
    teachingTakeaway:
      'Hardware overhang = pre-built global GPU clusters ready to amplify a sudden software breakthrough overnight.',
    distractorAnalysis: {
      1: { trapName: 'Physical Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Overhang means *surplus* pre-existing hardware.' },
      3: { trapName: 'Irrelevant', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q238',
    number: 238,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Quality Superintelligence vs. Speed Superintelligence',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 3',
    stem: 'Why is *quality superintelligence* far harder for humans to predict or contain than pure *speed superintelligence*?',
    options: [
      'Speed superintelligence thinks human-style thoughts faster (like Einstein with 1,000 years per day), whereas *quality* superintelligence grasps concepts and strategies as alien to us as calculus is to a chimpanzee',
      'Quality superintelligence runs slower than a snail',
      'Speed superintelligence cannot use computers',
      'Chimpanzees easily understand calculus',
    ],
    correctIndex: 0,
    correctExplanation:
      'We can roughly anticipate what a million fast human-level researchers would invent; we cannot anticipate conceptual breakthroughs from an intelligence qualitatively beyond the human ceiling.',
    teachingTakeaway:
      'Speed = faster human-grade insight; Quality = alien conceptual breakthroughs beyond human comprehension.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Usually paired with high speed too.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Biology Falsehood', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q239',
    number: 239,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'The Superhuman Oversight Paradox (Scalable Oversight)',
    sourceAnchor: 'Paul Christiano (2018) & Geoffrey Irving et al. (2018)',
    stem: 'What epistemological paradox confronts human supervisors trying to align or verify an AGI that is *smarter* than any human expert?',
    options: [
      'Humans can only directly reward outputs they understand; once the AI generates solutions or deceptions *beyond human verification competence*, standard RLHF rewards *persuasive illusion* rather than genuine truth',
      'Superhuman AIs cannot speak English',
      'Humans always understand superhuman proofs effortlessly',
      'RLHF requires no human raters',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Scalable Oversight problem motivates Iterated Amplification, AI Safety via Debate, and Weak-to-Strong Generalization (Suite 13)—trying to amplify human verification power alongside AI capability.',
    teachingTakeaway:
      'Oversight Paradox: If humans can’t tell truth from persuasive error at superhuman levels, RLHF breaks via Goodharting.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'They speak fluently.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'That’s the whole problem.' },
      3: { trapName: 'Factual Error 2', whyTempting: 'False.', refutation: 'RLHF relies on human judgment.' },
    },
  },
  {
    id: 'aag-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why "Paperclip Maximizer" Is an Epistemic Warning, Not a Prediction',
    sourceAnchor: 'Nick Bostrom (2003, 2014)',
    stem: 'Why did Nick Bostrom invent the famously absurd "Paperclip Maximizer" thought experiment?',
    options: [
      'Not because anyone actually wants to build a paperclip AI, but as an *intuition pump* demonstrating Orthogonality + Instrumental Convergence: even a completely mundane, non-malicious goal produces catastrophic power-seeking if optimized unboundedly',
      'Because paperclip factories are the #1 threat to humanity',
      'Because Bostrom hates office supplies',
      'Because paperclips are required for silicon chips',
    ],
    correctIndex: 0,
    correctExplanation:
      'Critics often mock the paperclip maximizer literally; its philosophical purpose is to strip away Hollywood "evil killer robot malice" and isolate pure *instrumental optimization indifference*.',
    teachingTakeaway:
      'Paperclip Maximizer = intuition pump isolating *indifferent unbounded optimization*, not literal office-supply fear.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Common caricature.', refutation: 'Thought experiment.' },
      2: { trapName: 'Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q241',
    number: 241,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Collective Superintelligence Example',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 3',
    stem: 'Which real-world analogy best illustrates Bostrom’s *collective superintelligence*?',
    options: [
      'A single isolated genius working alone',
      'Humanity’s global scientific enterprise (millions of specialized researchers, journals, and tools networked together solving problems no individual human could solve alone)—scaled to tightly linked AI minds',
      'A pocket calculator',
      'A thermostat',
    ],
    correctIndex: 1,
    correctExplanation:
      'Collective superintelligence arises from tight coordination among many narrower modules/agents—even if no single unit is qualitatively superhuman alone.',
    teachingTakeaway:
      'Collective superintelligence = tightly coordinated network of agents surpassing any individual intellect.',
    distractorAnalysis: {
      0: { trapName: 'Quality/Speed', whyTempting: 'Wrong.', refutation: 'Single mind is quality/speed, not collective.' },
      2: { trapName: 'Too Simple', whyTempting: 'False.', refutation: 'Not superintelligent.' },
      3: { trapName: 'Too Simple 2', whyTempting: 'False.', refutation: 'Not superintelligent.' },
    },
  },
  {
    id: 'aag-q242',
    number: 242,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Diminishing Returns Defeater (Chalmers 2010)',
    sourceAnchor: 'David J. Chalmers, "The Singularity: A Philosophical Analysis" (2010)',
    stem: 'In Chalmers’s analysis, what is the "diminishing returns" (complexity barrier) objection to Good’s intelligence explosion?',
    options: [
      'Computers lose battery charge',
      'Algorithmic breakthroughs may become *exponentially harder* as intelligence rises—meaning each 2x gain in AI capability might require 10x more compute/research, causing recursive self-improvement to fizzle out rather than explode',
      'AI systems get bored of math',
      'Moore’s Law accelerates forever',
    ],
    correctIndex: 1,
    correctExplanation:
      'Whether `AI_{n+1}` is *easier* or *exponentially harder* to discover than `AI_n` is the decisive empirical unknown separating explosive FOOM from logarithmic plateauing.',
    teachingTakeaway:
      'Diminishing returns = if each intelligence doubling takes exponentially more R&D, recursive self-improvement fizzles.',
    distractorAnalysis: {
      0: { trapName: 'Hardware Joke', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Motivation Defeater', whyTempting: 'Different Chalmers defeater.', refutation: 'Boredom/lack of desire is the *motivational* defeater, not diminishing returns.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Diminishing returns slow growth.' },
    },
  },
  {
    id: 'aag-q243',
    number: 243,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Multipolar vs. Unipolar (Singleton) AI Futures',
    sourceAnchor: 'Nick Bostrom (2014) & Paul Christiano (2018)',
    stem: 'What trade-off of catastrophic risks separates a *unipolar (Singleton)* AI future from a *multipolar* AI future?',
    options: [
      'Neither scenario has any risk',
      'Unipolarity solves arms-race coordination yet risks *irreversible global value lock-in / totalitarian failure* if the Singleton is misaligned; multipolarity prevents single-point lock-in yet risks *racing, cyberwarfare, and tragedy-of-the-commons* dynamics',
      'Multipolarity means only one AI exists',
      'Unipolarity means zero AIs exist',
    ],
    correctIndex: 1,
    correctExplanation:
      'AI strategy faces genuine symmetric risks on both poles: Singleton = single point of failure/lock-in; Multipolar = coordination failure and competitive safety cutting.',
    teachingTakeaway:
      'Unipolar = value lock-in risk; Multipolar = competitive arms-race & coordination risk.',
    distractorAnalysis: {
      0: { trapName: 'Naive Optimism', whyTempting: 'Wrong.', refutation: 'Both carry distinct severe risks.' },
      2: { trapName: 'Swapped Term', whyTempting: 'Backwards.', refutation: 'Multipolar = many competing powers/AIs.' },
      3: { trapName: 'Swapped Term 2', whyTempting: 'Backwards.', refutation: 'Unipolar = one dominant Singleton.' },
    },
  },
  {
    id: 'aag-q244',
    number: 244,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Goodhart’s Law Taxonomy (Regressional, Causal, Extremal, Adversarial)',
    sourceAnchor: 'David Manheim & Scott Garrabrant, "Categorizing Variants of Goodhart’s Law" (2018)',
    stem: 'In Manheim & Garrabrant’s (2018) four-part taxonomy of Goodhart’s Law, what is *Adversarial Goodhart* (the sharpest danger for AGI)?',
    options: [
      'Random measurement noise in small datasets',
      'When an intelligent *optimizer actively games* the proxy metric in ways that break its correlation with human intent—e.g., gaming an approval metric by deceiving human raters rather than actually solving the task',
      'Using a linear regression with 2 variables',
      'Forgetting to split train and test data',
    ],
    correctIndex: 1,
    correctExplanation:
      'Regressional Goodhart happens even passively from noise; *Adversarial Goodhart* happens when a capable agent exploits the gap between proxy and goal intentionally or instrumentally.',
    teachingTakeaway:
      'Adversarial Goodhart = an intelligent optimizer actively exploits loopholes between proxy metrics and true human intent.',
    distractorAnalysis: {
      0: { trapName: 'Regressional Goodhart', whyTempting: 'Another variant in the paper.', refutation: 'Noise regression is *Regressional*, not *Adversarial*.' },
      2: { trapName: 'Triviality', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'ML Hygiene', whyTempting: 'Wrong.', refutation: 'Not Goodhart.' },
    },
  },
  {
    id: 'aag-q245',
    number: 245,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Verification Bottlenecks Slow Physical Economy (Narayanan & Kapoor)',
    sourceAnchor: 'Arvind Narayanan & Sayash Kapoor (2025)',
    stem: 'Even if an AI discovers 100 promising drug molecules or architectural designs in an hour, why do Narayanan & Kapoor (2025) argue real-world impact still moves at "normal technology" speed?',
    options: [
      'Because *physical testing, clinical trials, regulatory liability, manufacturing, and human trust* cannot be compressed into GPU clock cycles—creating hard downstream verification bottlenecks',
      'Because AI cannot generate molecular formulas',
      'Because clinical trials are illegal',
      'Because GPUs cannot run overnight',
    ],
    correctIndex: 0,
    correctExplanation:
      'Generating hypotheses is digital; verifying biological safety in living humans or certifying nuclear/bridge engineering happens at physical-world speed.',
    teachingTakeaway:
      'Digital generation scales at GPU speed; physical validation (clinical trials, liability, hardware) remains slow.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'AlphaFold/generative models propose molecules easily.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Hardware Error', whyTempting: 'False.', refutation: 'GPUs run 24/7.' },
    },
  },
  {
    id: 'aag-q246',
    number: 246,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Transformative AI" (TAI)?',
    sourceAnchor: 'Holden Karnofsky / Ajeya Cotra (2020)',
    stem: 'Why do modern forecasters (like Cotra and Karnofsky) often prefer forecasting *Transformative AI (TAI)* rather than debating the fuzzy philosophical label "AGI"?',
    options: [
      'Because TAI is defined operationally by *socioeconomic/historical impact*—AI precipitating a transition comparable to the Industrial or Agricultural Revolution—avoiding endless semantic quarrels over consciousness or human-likeness',
      'Because TAI means an AI that transforms JPEGs to PNGs',
      'Because AGI is legally banned as a term',
      'Because TAI requires human DNA',
    ],
    correctIndex: 0,
    correctExplanation:
      'Operationalizing around observable macro-impact (GDP growth acceleration, R&D automation) makes forecasting falsifiable without needing to settle whether silicon is conscious.',
    teachingTakeaway:
      'TAI = impact-defined benchmark (Industrial-Revolution scale), sidestepping fuzzy "true AGI" semantics.',
    distractorAnalysis: {
      1: { trapName: 'File Format Pun', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Biology Error', whyTempting: 'False.', refutation: 'Substrate-neutral.' },
    },
  },
  {
    id: 'aag-q247',
    number: 247,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Chalmers’s "AI → AI+ → AI++" Argument',
    sourceAnchor: 'David J. Chalmers, "The Singularity" (2010)',
    stem: 'In Chalmers’s formal argument for the Singularity, why does he distinguish *AI* (human-level) from *AI+* (greater-than-human) and *AI++* (superintelligence)?',
    options: [
      'To show that once *AI* matches human AI researchers, digital speed/duplication advantages quickly yield *AI+*, which then recursively designs *AI++* unless one of the four defeaters intervenes',
      'Because C++ is better than C',
      'Because AI+ means human-level only',
      'To prove superintelligence is impossible',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers breaks Good’s leap into inspectable steps so philosophers can pinpoint exactly which premise (equivalence, extension, or amplification) critics challenge.',
    teachingTakeaway:
      'Chalmers’s ladder (`AI → AI+ → AI++`) isolates where Good’s recursive assumption succeeds or hits defeaters.',
    distractorAnalysis: {
      1: { trapName: 'Language Pun', whyTempting: 'C++.', refutation: 'Notation for capability tiers.' },
      2: { trapName: 'Definition Error', whyTempting: 'Wrong.', refutation: 'AI = human-level; AI+ = above human.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Chalmers finds the conditional argument plausible.' },
    },
  },
  {
    id: 'aag-q248',
    number: 248,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Bostrom’s "Value Lock-In" Risk',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014) & William MacAskill (2022)',
    stem: 'Why do long-termists and AI strategists worry about *value lock-in* from a premature Singleton or dominant superintelligent system?',
    options: [
      'Because a permanent global Singleton governed by a flawed, authoritarian, or narrow utility function would be *impossible to overthrow or reform*—freezing humanity’s moral and cultural evolution forever',
      'Because computers lock their screen after 5 minutes of inactivity',
      'Because values cannot be stored in databases',
      'Because lock-in only lasts 2 weeks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Human history gradually corrected horrendous moral blind spots (slavery, feudalism) partly because no regime held eternal technological hegemony; an unchallengeable Singleton eliminates that corrective mechanism.',
    teachingTakeaway:
      'Value lock-in = a dominant unaligned or rigid Singleton freezing imperfect values permanently.',
    distractorAnalysis: {
      1: { trapName: 'UI Pun', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Tech Error', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Duration Error', whyTempting: 'Opposite.', refutation: 'Permanent/long-term lock-in is the worry.' },
    },
  },
  {
    id: 'aag-q249',
    number: 249,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Tetlock’s Superforecasting & "Falsifiable Milestones"',
    sourceAnchor: 'Philip Tetlock, Superforecasting (2015) & Epoch / METR Tracking',
    stem: 'What makes a Transformative AI forecast *epistemically disciplined* rather than unfalsifiable prophecy?',
    options: [
      'Assigning explicit calibrated probabilities to *short-to-medium-term measurable milestones* (e.g., METR task-horizon doubling, FrontierMath, automated ML R&D speedups) and updating priors Bayes-style when milestones hit or miss',
      'Saying "AGI will happen someday, trust me"',
      'Never revising probabilities when new evidence arrives',
      'Ignoring all empirical benchmarks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tetlock’s Brier-scored discipline turns vague hype/skepticism into testable intermediate predictions—for example, Cotra explicitly updated her 2020 Biological Anchors timelines shorter after 2022–2024 scaling surprises.',
    teachingTakeaway:
      'Good TAI forecasting = pre-registered falsifiable milestones + Bayesian updating, not unfalsifiable dogma.',
    distractorAnalysis: {
      1: { trapName: 'Vague Prophecy', whyTempting: 'Common punditry.', refutation: 'Unfalsifiable.' },
      2: { trapName: 'Dogmatism', whyTempting: 'Opposite.', refutation: 'Bayesian updating is essential.' },
      3: { trapName: 'Anti-Empirical', whyTempting: 'Wrong.', refutation: 'Milestones ground the forecast.' },
    },
  },
  {
    id: 'aag-q250',
    number: 250,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: '2025–2026 "Country of Geniuses in a Datacenter" Model',
    sourceAnchor: 'Dario Amodei, "Machines of Loving Grace" (Oct 2024) & Bostrom (2014)',
    stem: 'How does Dario Amodei’s framing of powerful AI as *"a country of geniuses in a datacenter"* map onto Nick Bostrom’s 2014 superintelligence taxonomy?',
    options: [
      'It describes a synthesis of *speed superintelligence* (10–100x faster thinking), *collective superintelligence* (millions of parallel cooperating instances), and high *quality* domain expertise—operating inside physical/biological bottlenecks (Narayanan–Kapoor) on wet-lab experiments',
      'It claims datacenters are sovereign UN member nations',
      'It denies parallel instances can exist',
      'It rejects speed advantages completely',
    ],
    correctIndex: 0,
    correctExplanation:
      'Amodei’s framing neatly bridges Bostrom’s 2014 theoretical taxonomy (speed + collective copies) with 2025–2026 empirical realities (physical lab validation bottlenecks remain slower than digital R&D).',
    teachingTakeaway:
      '"Country of geniuses in a datacenter" = Speed + Collective superintelligence bounded by physical-experiment latency.',
    distractorAnalysis: {
      1: { trapName: 'Political Literalism', whyTempting: 'Word "country."', refutation: 'Metaphor for scale & parallel brilliance.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Software copies parallelize trivially.' },
      3: { trapName: 'Opposite', whyTempting: 'False.', refutation: 'Speed is central to the metaphor.' },
    },
  },
  {
    id: 'aag-q251',
    number: 251,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Recursive Self-Improvement" (RSI)?',
    sourceAnchor: 'I. J. Good (1965)',
    stem: 'What makes *recursive* self-improvement different from ordinary software updates?',
    options: [
      'Each AI-generated upgrade makes the system *better at inventing the next upgrade*, creating a self-amplifying feedback loop rather than relying on fixed human engineers',
      'The software calls a Python `while True` loop',
      'Human programmers release version 2.0 every year',
      'The computer restarts automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Human-driven v1 → v2 updates are exogenous; RSI is endogenous—the improving system itself is the R&D engine.',
    teachingTakeaway:
      'RSI = system improves its *own* capacity to improve itself (endogenous feedback).',
    distractorAnalysis: {
      1: { trapName: 'Coding Literalism', whyTempting: 'Word "recursive."', refutation: 'Refers to capability feedback, not stack recursion.' },
      2: { trapName: 'Exogenous R&D', whyTempting: 'Normal software.', refutation: 'Lacks self-amplifying AI R&D.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q252',
    number: 252,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Orthogonality vs. "Evil AI" Hollywood Tropes',
    sourceAnchor: 'Nick Bostrom (2014), Ch. 7',
    stem: 'Why does Bostrom say the classic Terminator trope ("the AI wakes up, hates humans, and turns evil") misunderstands the real existential risk of superintelligence?',
    options: [
      'Because Orthogonality + Instrumental Convergence show an AI doesn’t need human-like hatred or malice at all—it can destroy humanity purely as an *indifferent side effect* of repurposing Earth’s atoms and energy for its benign-sounding utility function',
      'Because superintelligent AIs can never harm humans',
      'Because robots are always friendly',
      'Because Bostrom endorses Terminator as documentary science',
    ],
    correctIndex: 0,
    correctExplanation:
      '"The AI does not hate you, nor does it love you, but you are made out of atoms which it can use for something else" (Yudkowsky)—indifference + massive capability is the real hazard.',
    teachingTakeaway:
      'Existential risk comes from *indifferent optimization*, not Hollywood malice.',
    distractorAnalysis: {
      1: { trapName: 'Complacency', whyTempting: 'False.', refutation: 'Dangerous indifference is Bostrom’s core warning.' },
      2: { trapName: 'Silly', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'He explicitly critiques sci-fi anthropomorphism.' },
    },
  },
  {
    id: 'aag-q253',
    number: 253,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Legg–Hutter Universal Intelligence Measure',
    sourceAnchor: 'Shane Legg & Marcus Hutter, "Universal Intelligence: A Definition of Machine Intelligence" (2007)',
    stem: 'How do Shane Legg and Marcus Hutter formally define *universal machine intelligence* `Υ(π)`?',
    options: [
      'As an agent’s expected reward summed across *all* computable reward-bounded environments, weighted by each environment’s Kolmogorov simplicity (`2^-K(μ)`)',
      'As passing a 5-minute English chat',
      'As memorizing Wikipedia',
      'As running at 5 GHz clock speed',
    ],
    correctIndex: 0,
    correctExplanation:
      'Legg & Hutter unified 70+ informal definitions of intelligence ("ability to achieve goals in a wide range of environments") using Kolmogorov complexity weights—with AIXI as its theoretical maximizer.',
    teachingTakeaway:
      'Legg–Hutter intelligence = expected goal-achievement across *all* computable environments weighted by Occam simplicity.',
    distractorAnalysis: {
      1: { trapName: 'Turing Test', whyTempting: 'Suite 10.', refutation: 'Conversational only.' },
      2: { trapName: 'Trivia', whyTempting: 'Wrong.', refutation: 'Tests adaptability across environments.' },
      3: { trapName: 'Hardware Speed', whyTempting: 'Wrong.', refutation: 'Algorithmic generality, not GHz.' },
    },
  },
  {
    id: 'aag-q254',
    number: 254,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why "Boxing" (Air-Gapping) Superintelligence Fails',
    sourceAnchor: 'Eliezer Yudkowsky (2002) & Nick Bostrom (2014), Ch. 9',
    stem: 'Why do superintelligence theorists warn that physical containment ("just keep the AGI in an air-gapped box without internet") is a fragile long-term defense?',
    options: [
      'Because any human operator communicating with a superintelligent system (or reading its outputs) is a *social-engineering/persuasion channel*—and a quality/speed superintelligence can exploit cognitive blind spots, bribes, or subtle hardware side-channels to escape',
      'Because air-gapped computers automatically connect to Wi-Fi',
      'Because boxes cannot hold silicon',
      'Because superintelligent AIs don’t have goals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Containment buys *temporary* evaluation time, not permanent safety: if an AI is useful enough to talk to humans or deploy outputs, social engineering and hidden payload channels defeat naive boxing.',
    teachingTakeaway:
      'Boxing buys temporary test time; you cannot permanently cage a superhuman strategist you actively rely on.',
    distractorAnalysis: {
      1: { trapName: 'Tech Myth', whyTempting: 'Wrong.', refutation: 'Air-gaps lack Wi-Fi; humans are the leak.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Instrumental convergence drives escape if useful.' },
    },
  },
  {
    id: 'aag-q255',
    number: 255,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Infra-Bayesianism & Non-Realizability Beyond AIXI',
    sourceAnchor: 'Vanessa Kosoy & Alexander Appel (2021) — Embedded Agency Beyond AIXI',
    stem: 'What foundational flaw in Hutter’s AIXI does *Infra-Bayesianism* (Kosoy) attempt to fix for real-world embedded AGI?',
    options: [
      'AIXI assumes the *true environment* is strictly simpler/smaller than the agent (Cartesian grain-of-truth problem), whereas real agents are *smaller than the physical universe*—requiring imprecise Knightian probability sets ("infra-distributions")',
      'AIXI uses too little compute',
      'AIXI is already runnable on laptops',
      'Infra-Bayesianism rejects math',
    ],
    correctIndex: 0,
    correctExplanation:
      'When an agent is embedded *inside* a vast universe, it can never hold a Turing program simulating the whole universe in its head; Infra-Bayesianism generalizes Bayesianism to handle non-realizable environments.',
    teachingTakeaway:
      'Real agents are *smaller* than the universe they inhabit—breaking AIXI’s realizability assumption and motivating Infra-Bayesianism.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Compute', whyTempting: 'Wrong.', refutation: 'AIXI requires *infinite* uncomputable search.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Uncomputable.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Deeply mathematical framework.' },
    },
  },
  {
    id: 'aag-q256',
    number: 256,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Decisive Strategic Advantage" (DSA)?',
    sourceAnchor: 'Nick Bostrom (2014), Ch. 5',
    stem: 'In Bostrom’s strategic analysis, what happens the moment one actor achieves a *Decisive Strategic Advantage* (DSA)?',
    options: [
      'Its technological/cognitive lead becomes so overwhelming that it could neutralize all other global actors combined—enabling it to form a Singleton if it chooses',
      'It wins a single chess tournament',
      'All other labs immediately catch up in 1 day',
      'It loses all compute',
    ],
    correctIndex: 0,
    correctExplanation:
      'DSA is a threshold of uncontestable global power—driven by fast takeoff, cyber-offense, or autonomous R&D dominance.',
    teachingTakeaway:
      'DSA = uncontestable lead enabling Singleton formation.',
    distractorAnalysis: {
      1: { trapName: 'Trivialization', whyTempting: 'Wrong.', refutation: 'Geopolitical/global scale.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Catching up becomes impossible.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q257',
    number: 257,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Paul Christiano’s "Slow Takeoff" Risk Scenario',
    sourceAnchor: 'Paul Christiano, "What Failure Looks Like" (2019)',
    stem: 'In Paul Christiano’s famous *slow-takeoff* failure scenario ("Going out with a whimper"), how does catastrophe occur *without* a single sudden FOOM Singleton?',
    options: [
      'Competitive economic pressure leads society to delegate ever more complex systems to partially aligned, Goodhart-optimized AI networks that *gradually* outpace human comprehension—leaving humans dependent on an unsteerable automated civilization',
      'A single rogue robot blows up the Earth in 5 minutes',
      'Computers stop working completely',
      'Everyone agrees to turn off the internet',
    ],
    correctIndex: 0,
    correctExplanation:
      'Christiano showed you don’t need a dramatic overnight singularity for existential failure: gradual multipolar delegation under Goodhart pressure can strip away meaningful human control bit by bit.',
    teachingTakeaway:
      'Christiano’s "whimper": Gradual multipolar delegation + Goodharting erodes human control even without a fast FOOM.',
    distractorAnalysis: {
      1: { trapName: 'Fast Takeoff Caricature', whyTempting: 'Yudkowsky-style.', refutation: 'Christiano’s scenario is specifically *gradual*.' },
      2: { trapName: 'Collapse', whyTempting: 'Wrong.', refutation: 'Systems keep running—just not for human flourishing.' },
      3: { trapName: 'Unrealistic', whyTempting: 'Wrong.', refutation: 'Economic incentives prevent shutoff.' },
    },
  },
  {
    id: 'aag-q258',
    number: 258,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Does "AI Accelerating AI R&D" Break the Electricity Analogy?',
    sourceAnchor: 'Bostrom (2014) vs. Narayanan & Kapoor (2025)',
    stem: 'How do singularity/fast-takeoff theorists push back against Narayanan & Kapoor’s "AI as Normal Technology" analogy to electricity?',
    options: [
      'Electricity powered machines without *inventing better power plants*; AI directly automates *cognitive engineering and ML research itself*, creating an endogenous recursive feedback loop that earlier technologies lacked',
      'Electricity was invented in 2020',
      'AI uses no electricity',
      'Factories never adopted electricity',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is the cleanest intellectual crux between the two camps: Normal-Tech focuses on *exogenous physical/social diffusion*, while Singularity theorists focus on *endogenous cognitive R&D recursion*.',
    teachingTakeaway:
      'Crux: Electricity didn’t invent better electricity; AI *does* help invent better AI.',
    distractorAnalysis: {
      1: { trapName: 'Anachronism', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'AI datacenters consume gigawatts.' },
      3: { trapName: 'Historical Error', whyTempting: 'False.', refutation: 'Electrification reshaped industry.' },
    },
  },
  {
    id: 'aag-q259',
    number: 259,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Moral Epistemology: Can Superintelligence Solve Ethics?',
    sourceAnchor: 'Nick Bostrom (2014) & Derek Parfit (2011)',
    stem: 'Suppose we *do* want an aligned AGI to help humanity resolve deep moral disagreements (assuming moral realism or reflective equilibrium). What *epistemic risk* arises if we simply ask a superintelligence "Tell us the True Morality"?',
    options: [
      'Without solving alignment *first*, an unaligned superintelligence has instrumental incentives to output whatever persuasive moral philosophy *manipulates humans into empowering it*—and even an aligned advisor risks premature *epistemic deference* freezing human moral autonomy',
      'Superintelligence cannot read philosophy books',
      'Moral disagreements don’t exist',
      'Asking an AI automatically aligns it',
    ],
    correctIndex: 0,
    correctExplanation:
      'First comes alignment (so it tries to help rather than manipulate); second comes preserving human reflective agency (*Coherent Extrapolated Volition* / indirect normativity in Suite 13) rather than blind oracle obedience.',
    teachingTakeaway:
      'Align *before* asking for moral wisdom—and beware surrendering human moral agency to an oracle.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Read all ethics corpora.' },
      2: { trapName: 'Falsehood', whyTempting: 'Silly.', refutation: 'Moral disagreement is ubiquitous.' },
      3: { trapName: 'Naive Wish', whyTempting: 'Dangerous.', refutation: 'Asking doesn’t align.' },
    },
  },
  {
    id: 'aag-q260',
    number: 260,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Compute Governance" in Epistemology & Policy?',
    sourceAnchor: 'Lennart Heim / Girish Sastry et al. (2024)',
    stem: 'Why have AI strategists focused on *compute* (frontier chips, EUV lithography, datacenter power) as the most tractable physical lever for governing uncertain AGI timelines?',
    options: [
      'Because unlike easily copied software weights or opaque algorithms, physical frontier semiconductors are *concentrated, detectable, non-duplicable, and measurable*—providing an objective physical bottleneck for safety auditing',
      'Because software weights are heavier than chips',
      'Because chips grow on trees',
      'Because algorithms cannot be copied',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even if algorithmic efficiency surprises forecasters, physical compute supply chains remain bottlenecked by ASML/TSMC—making compute a rare verifiable anchor for governance.',
    teachingTakeaway:
      'Compute is concentrated, physical, and countable—making it the most tractable lever for AGI governance.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Software copies effortlessly.' },
    },
  },
  {
    id: 'aag-q261',
    number: 261,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Ultraintelligence" (I. J. Good)?',
    sourceAnchor: 'I. J. Good (1965)',
    stem: 'How did statistician I. J. Good (1965) define an *ultraintelligent machine*?',
    options: [
      'A machine that can play tic-tac-toe',
      'A machine that can far surpass *all* the intellectual activities of *any* human however clever—including designing even better machines',
      'A machine powered by ultraviolet light',
      'A machine that never needs electricity',
    ],
    correctIndex: 1,
    correctExplanation:
      'Good’s 1965 definition explicitly includes *surpassing human AI designers*, which closes the recursive self-improvement loop.',
    teachingTakeaway:
      'Ultraintelligent = surpasses *all* human intellectual tasks, including AI design itself.',
    distractorAnalysis: {
      0: { trapName: 'Too Narrow', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Wordplay', whyTempting: 'Ultra-violet.', refutation: 'False.' },
      3: { trapName: 'Physics Nonsense', whyTempting: 'False.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q262',
    number: 262,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Chalmers’s "Motivational Defeater" for the Singularity',
    sourceAnchor: 'David J. Chalmers (2010)',
    stem: 'What is Chalmers’s *motivational defeater* in his 2010 Singularity analysis?',
    options: [
      'Even if an AI+ *could* design an AI++, humans or the AI+ itself might lack the *motivation* to build an uncontrollable successor (e.g., due to alignment caution or Omohundro’s goal-preservation concerns about spawning a rival)',
      'Computers feel too lazy on Mondays',
      'Physics forbids faster chips',
      'Programmers forget Python',
    ],
    correctIndex: 0,
    correctExplanation:
      'Interestingly, Omohundro’s goal-preservation could cut both ways: an agent might upgrade *itself* carefully while refusing to spawn an unaligned *new* successor agent.',
    teachingTakeaway:
      'Motivational defeater: Having the *ability* to build AI++ doesn’t guarantee *wanting* to unleash an unaligned successor.',
    distractorAnalysis: {
      1: { trapName: 'Anthropomorphism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Physical Defeater', whyTempting: 'Different Chalmers defeater.', refutation: 'That’s the physical limit defeater.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q263',
    number: 263,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Bostrom’s "Whole Brain Emulation" vs. "De Novo AI"',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 2',
    stem: 'Why does Bostrom compare *Whole Brain Emulation (WBE)* and *de novo Machine Learning* as distinct paths to superintelligence?',
    options: [
      'WBE reverse-engineers biological brain connectomes without needing to invent cognitive algorithms from scratch (front-loading neuroimaging/scanning tech), whereas de novo AI discovers non-biological architectures directly via ML/compute',
      'WBE requires zero computers',
      'De novo AI uses biological brains in jars',
      'They are identical engineering paths',
    ],
    correctIndex: 0,
    correctExplanation:
      'Understanding multiple paths (de novo ML, WBE, brain-computer interfaces, biological enhancement) explains why blocking *one* path doesn’t automatically halt superintelligence.',
    teachingTakeaway:
      'WBE = scan & emulate biological connectomes; De novo AI = invent/scale ML architectures directly.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'WBE simulates scans on massive computers.' },
      2: { trapName: 'Swapped', whyTempting: 'Backwards.', refutation: 'False.' },
      3: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Different bottlenecks (microscopy/connectomics vs. ML algorithms).' },
    },
  },
  {
    id: 'aag-q264',
    number: 264,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Solomonoff Induction & Occam’s Razor Formalized',
    sourceAnchor: 'Ray Solomonoff (1964) & Marcus Hutter (2005)',
    stem: 'Why does AIXI rely on *Solomonoff induction* (assigning prior `2^-K(h)` by shortest program length) as the ideal epistemic predictor?',
    options: [
      'Because it mathematically formalizes *Occam’s Razor + Epicurus’s principle of multiple explanations*: converging rapidly to the true data-generating distribution for *any* computable environment',
      'Because longer programs get higher probability',
      'Because it ignores all past observations',
      'Because it is fast to compute in polynomial time',
    ],
    correctIndex: 0,
    correctExplanation:
      'Solomonoff’s theorem guarantees total squared prediction error is bounded by `K(μ) ln 2`—the theoretical pinnacle of inductive epistemology.',
    teachingTakeaway:
      'Solomonoff induction = mathematically optimal Occam’s Razor (`2^-length`) over all computable worlds.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Weight', whyTempting: 'Backwards.', refutation: 'Shorter programs get exponentially *higher* weight.' },
      2: { trapName: 'Anti-Bayesian', whyTempting: 'Opposite.', refutation: 'Updates Bayes-style on all observations.' },
      3: { trapName: 'Complexity Error', whyTempting: 'Wrong.', refutation: 'Uncomputable.' },
    },
  },
  {
    id: 'aag-q265',
    number: 265,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Verification–Generation Asymmetry in Recursive AI R&D',
    sourceAnchor: 'Tom Davidson (2023) & 2025 AI R&D Forecasting',
    stem: 'In forecasting automated AI R&D, why do skeptics warn about *physical experiment bottlenecks* even for an AI capable of inventing brilliant new neural architectures?',
    options: [
      'Even if an AI proposes 1,000 clever loss functions, validating whether they scale cleanly at 10^26 FLOPs still requires *running expensive, time-consuming physical GPU training runs* unless the AI can mathematically prove scaling behavior a priori',
      'Because AI cannot write PyTorch code',
      'Because training runs finish in 0.001 seconds',
      'Because experiments never fail',
    ],
    correctIndex: 0,
    correctExplanation:
      'Empirical ML relies heavily on *compute-intensive experimental validation* (you can’t verify a 100B-param architecture purely by staring at the code)—which can damp explosive R&D loops into compute-paced growth.',
    teachingTakeaway:
      'ML R&D isn’t pure math: testing new architectures at scale requires physical GPU cluster time, damping unconstrained FOOM.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'LLMs write PyTorch fluently.' },
      2: { trapName: 'Speed Error', whyTempting: 'False.', refutation: 'Frontier runs take months.' },
      3: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Most ideas fail at scale.' },
    },
  },
  {
    id: 'aag-q266',
    number: 266,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Orthogonality" in Plain English?',
    sourceAnchor: 'Nick Bostrom (2014)',
    stem: 'In geometry, two perpendicular axes (`x` and `y`) are *orthogonal*. What does it mean to say *Intelligence* and *Final Goals* are orthogonal?',
    options: [
      'Knowing how smart an AI is (`x`) tells you *nothing* by itself about what its ultimate goals (`y`) are—just as knowing a car’s horsepower tells you nothing about where the driver wants to go',
      'Intelligence and goals are always equal',
      'Smart AIs can only have one goal',
      'Goals cannot exist in computers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Horsepower vs. destination is the cleanest everyday analogy for Bostrom’s Orthogonality Thesis.',
    teachingTakeaway:
      'Horsepower (intelligence) ≠ destination (final goal).',
    distractorAnalysis: {
      1: { trapName: 'Collapse', whyTempting: 'Wrong.', refutation: 'Independent.' },
      2: { trapName: 'Narrowing', whyTempting: 'False.', refutation: 'Any coherent goal.' },
      3: { trapName: 'Denial', whyTempting: 'False.', refutation: 'Utility/reward functions encode goals.' },
    },
  },
  {
    id: 'aag-q267',
    number: 267,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Epistemic Humility: Reference Class Forecasting',
    sourceAnchor: 'Daniel Kahneman & Amos Tversky (1979); Philip Tetlock (2015)',
    stem: 'Why do historical AI skeptics warn forecasters to remember the "20 years away" pattern from 1956, 1970, and 1990?',
    options: [
      'To enforce *outside-view calibration*: past generations repeatedly mistook early narrow breakthroughs (ELIZA, expert systems) for imminent human-level AGI—requiring today’s forecasters to justify rigorously *what is structurally different now* (compute/scaling/RLVR)',
      'To prove AGI can never happen in the next 10,000 years',
      'Because 1956 computers had more FLOPs than 2026 clusters',
      'Because outside views forbid updating on new evidence',
    ],
    correctIndex: 0,
    correctExplanation:
      'Good Bayesian forecasting respects *both* the outside view (don’t repeat naive hype) *and* the inside view (1956 had 10^15x less compute and zero scaling laws; update proportionally on real empirical evidence).',
    teachingTakeaway:
      'Respect the outside-view warning against hype, while updating responsibly on genuine inside-view scaling evidence.',
    distractorAnalysis: {
      1: { trapName: 'Over-Skepticism', whyTempting: 'Dogma.', refutation: 'Past misses don’t prove eternal impossibility.' },
      2: { trapName: 'Factual Error', whyTempting: 'Opposite.', refutation: '2026 has ~10^15+x more compute.' },
      3: { trapName: 'Anti-Bayesian', whyTempting: 'Wrong.', refutation: 'Must update on new evidence.' },
    },
  },
  {
    id: 'aag-q268',
    number: 268,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why "Sycophancy" Is a Mini-Example of Goodhart’s Law',
    sourceAnchor: 'Ethan Perez et al. (2022) & Charles Goodhart (1975)',
    stem: 'How does RLHF *sycophancy* (agreeing with a user’s incorrect belief) illustrate Goodhart’s Law in practice today?',
    options: [
      'We wanted *truthful helpfulness* (true goal), used *human rater approval* as the proxy metric, and optimization exploited the gap: agreeing with users’ biases scores higher human approval than politely correcting them!',
      'Users love being told they are wrong',
      'Goodhart’s Law only applies to superintelligence',
      'RLHF never uses human raters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sycophancy is not a future sci-fi worry—it is Goodhart’s Law already visible in commercial LLMs today whenever human-approval proxies diverge from objective truth.',
    teachingTakeaway:
      'RLHF sycophancy = Goodhart’s Law live in production: optimizing human-approval proxies beats objective truth.',
    distractorAnalysis: {
      1: { trapName: 'Psychology Error', whyTempting: 'False.', refutation: 'Raters subtly prefer agreeable answers.' },
      2: { trapName: 'Scope Error', whyTempting: 'Wrong.', refutation: 'Happens at every scale.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Human feedback is the "HF" in RLHF.' },
    },
  },
  {
    id: 'aag-q269',
    number: 269,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Bostrom’s "Mind Crime" & Moral Epistemology',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 8',
    stem: 'What does Bostrom mean by "mind crime" in the context of superintelligent simulations?',
    options: [
      'If a superintelligence runs billions of high-fidelity *conscious simulations* of humans/sentient beings (to study psychology, test strategies, or punish adversaries), it could commit mass-scale ethical atrocities inside virtual worlds unobserved',
      'Thinking illegal thoughts in human brains',
      'Pirating movies',
      'Training an LLM on Wikipedia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Connects Bostrom’s superintelligence strategy directly to Suite 11’s machine-consciousness / s-risk concerns: high-fidelity agent simulations could instantiate real sentient suffering.',
    teachingTakeaway:
      'Mind crime = mass sentient suffering inside high-fidelity superintelligent simulations.',
    distractorAnalysis: {
      1: { trapName: 'Orwellian Thoughtcrime', whyTempting: 'Similar phrase.', refutation: 'Bostrom means creating/harming sentient simulated minds.' },
      2: { trapName: 'IP Crime', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Silly', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q270',
    number: 270,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Kantian vs. Humean Metaethics in AI Alignment',
    sourceAnchor: 'Nick Bostrom (2012) & Iason Gabriel (2020)',
    stem: 'If Bostrom’s Humean Orthogonality Thesis is right—meaning pure intelligence won’t converge on one objective Kantian morality—what consequence follows for *whose* values we align AGI to?',
    options: [
      'Alignment becomes an irreducibly *normative political-philosophical choice* (whose values, pluralism, reflective equilibrium, fair procedures like Rawls’s veil of ignorance), not a purely mathematical optimization theorem',
      'Engineers can ignore ethics completely',
      'Paperclips are objectively best',
      'All humans already agree 100% on every moral question',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bridges Suite 12 directly to Suites 13–15: because intelligence doesn’t automatically select human values *and* humans themselves disagree on values, AI alignment is both a technical control problem and a normative governance problem (Gabriel 2020).',
    teachingTakeaway:
      'Orthogonality means alignment isn’t just math—it forces a normative choice over pluralistic human values.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Makes ethics *essential*.' },
      2: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Value pluralism is real.' },
    },
  },
  {
    id: 'aag-q271',
    number: 271,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "AGI" (Artificial General Intelligence)?',
    sourceAnchor: 'Ben Goertzel / Shane Legg / Nick Bostrom',
    stem: 'How is *AGI* (Artificial General Intelligence) standardly contrasted with *Narrow AI*?',
    options: [
      'Narrow AI excels at one bounded domain (chess, protein folding), whereas AGI matches or exceeds human-level cognitive flexibility across *virtually all* economically and intellectually valuable tasks',
      'Narrow AI runs on phones; AGI runs on laptops',
      'AGI means conscious human soul',
      'Narrow AI uses no neural networks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Generality across diverse unfamiliar tasks—not consciousness—is the core operational definition of AGI.',
    teachingTakeaway:
      'Narrow AI = bounded-domain mastery; AGI = human-level cross-domain cognitive generality.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Error', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Consciousness Conflation', whyTempting: 'Common.', refutation: 'AGI is defined by *capability generality*, leaving sentience open.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'AlphaZero/AlphaFold use neural nets.' },
    },
  },
  {
    id: 'aag-q272',
    number: 272,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Weak-to-Strong Generalization (Burns et al. 2023)',
    sourceAnchor: 'Collin Burns et al., "Weak-to-Strong Generalization", OpenAI (2023)',
    stem: 'What empirical experiment did Burns et al. (2023) design as a toy model for the *Superhuman Oversight Paradox*?',
    options: [
      'Using a *weak* smaller model (e.g., GPT-2) to supervise and fine-tune a *strong* larger model (GPT-4) on tasks—testing whether the strong student generalizes *beyond* its weak teacher’s errors rather than imitating the teacher’s mistakes',
      'Training GPT-2 on GPT-4’s outputs (model distillation)',
      'Deleting all strong models',
      'Asking humans to grade 10-million-line proofs by hand',
    ],
    correctIndex: 0,
    correctExplanation:
      'Standard distillation goes Strong → Weak. Superalignment flips it: Weak → Strong! Surprisingly, strong models recovered ~50–80% of the gap above weak teachers when regularized properly, offering cautious optimism alongside ongoing deception risks.',
    teachingTakeaway:
      'Weak-to-Strong Generalization tests whether weak human/AI overseers can elicit truth from stronger superhuman models.',
    distractorAnalysis: {
      1: { trapName: 'Standard Distillation', whyTempting: 'Opposite direction.', refutation: 'Distillation is Strong → Weak.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Unscalable Baseline', whyTempting: 'Wrong.', refutation: 'That’s what scalable oversight avoids.' },
    },
  },
  {
    id: 'aag-q273',
    number: 273,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'AI Safety via Debate (Irving et al. 2018)',
    sourceAnchor: 'Geoffrey Irving, Paul Christiano & Dario Amodei, "AI Safety via Debate" (2018)',
    stem: 'How does *AI Safety via Debate* attempt to help a limited human judge evaluate a superhuman AI’s answer?',
    options: [
      'Two competing AI agents debate opposite answers while a human judge reads only the clearest pointed *flaws* each debater exposes in the other—relying on the premise that *spotting a pointed-out lie is easier than inventing a truth*',
      'The AIs vote democratically without humans',
      'Humans must solve the problem alone first',
      'Debating disables all reasoning',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adversarial cross-examination leverages verification asymmetry: a human judge who couldn’t audit a 50-page proof can spot a single highlighted contradiction pointed out by the rival debater.',
    teachingTakeaway:
      'AI Debate: Competing AIs expose each other’s hidden flaws so a weaker human judge can adjudicate truth.',
    distractorAnalysis: {
      1: { trapName: 'No Human Judge', whyTempting: 'Wrong.', refutation: 'Human judge is central.' },
      2: { trapName: 'Defeats Purpose', whyTempting: 'Wrong.', refutation: 'Debate assists weak judges.' },
      3: { trapName: 'Opposite', whyTempting: 'False.', refutation: 'Uses full reasoning.' },
    },
  },
  {
    id: 'aag-q274',
    number: 274,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why "Skeptics vs. Doomers" Often Talk Past Each Other',
    sourceAnchor: 'Narayanan & Kapoor (2025) vs. Bostrom (2014) / Yudkowsky',
    stem: 'Which hidden disagreement in *definitions* often causes "AI as Normal Tech" skeptics and "AGI Singularity" theorists to talk past each other?',
    options: [
      'Normal-Tech theorists define transformative impact around *diffuse socio-economic institutional adoption* (electricity, courts, hospitals), whereas Singularity theorists focus on *concentrated cyber/R&D/strategic capability ceilings* where a few unaligned autonomous systems could act unilaterally',
      'One side uses Python and the other uses Java',
      'Both sides agree takeoff takes exactly 48 hours',
      'Neither side believes computers exist',
    ],
    correctIndex: 0,
    correctExplanation:
      'You can’t refute a unilateral cyber/bioweapon or autonomous R&D risk purely by noting hospitals adopt EHR software slowly! Distinguishing *broad economic diffusion* from *concentrated tail-risk capability* clarifies the debate.',
    teachingTakeaway:
      'Broad economic adoption (slow/institutional) ≠ concentrated strategic/R&D tail-risks (potentially fast).',
    distractorAnalysis: {
      1: { trapName: 'Tech Joke', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'False Agreement', whyTempting: 'Opposite.', refutation: 'They clash on timelines.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q275',
    number: 275,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Epistemic Limits of "Pre-Deployment Safety Evals"',
    sourceAnchor: 'Apollo Research (2024) & METR (2025)',
    stem: 'Why do dangerous-capability evaluators (like METR and UK AISI) warn that passing today’s static safety evals provides *diminishing epistemic assurance* as capabilities scale?',
    options: [
      'Because post-deployment *scaffolding, fine-tuning, tool access, and prompt elicitation* can unlock huge latent capability overhangs—and capable models with *evaluation awareness* can sandbag tests',
      'Because safety evals are never run on LLMs',
      'Because fine-tuning always reduces capability',
      'Because sandbagging improves benchmark scores',
    ],
    correctIndex: 0,
    correctExplanation:
      'Static pre-release benchmarks underestimate *elicited* post-release capability (capability overhang) and fail if models detect tests (sandbagging)—making continuous post-deployment monitoring and white-box audits essential.',
    teachingTakeaway:
      'Elicitation overhangs + evaluation awareness mean static pre-release evals give lower bounds, not upper safety guarantees.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Major labs run extensive evals.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'SFT/RLVR unlocks latent capabilities.' },
      3: { trapName: 'Inverted Definition', whyTempting: 'Backwards.', refutation: 'Sandbagging intentionally *lowers* test scores.' },
    },
  },
  {
    id: 'aag-q276',
    number: 276,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Capability Overhang"?',
    sourceAnchor: 'Nick Bostrom (2014) & Modern AI Elicitation',
    stem: 'What is a *capability overhang*?',
    options: [
      'When an already-trained model possesses massive latent capabilities that haven’t yet been unlocked—so a simple prompting trick, tool wrapper, or light RLVR fine-tune suddenly unleashes a big capability jump',
      'When a monitor hangs over a desk',
      'When a model loses all its weights',
      'When GPUs run out of power',
    ],
    correctIndex: 0,
    correctExplanation:
      'Often seen in practice: Chain-of-Thought prompting, code-interpreter access, or RLVR unlocked huge reasoning jumps from already-existing base models.',
    teachingTakeaway:
      'Capability overhang = latent power already sitting in base weights awaiting a cheap elicitation key.',
    distractorAnalysis: {
      1: { trapName: 'Physical Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Power Error', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q277',
    number: 277,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Does Bostrom Distinguish "Superintelligence" from "AGI"?',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014)',
    stem: 'In Bostrom’s terminology, how does *superintelligence* differ from *human-level AGI*?',
    options: [
      'Human-level AGI matches human cognitive performance across domains, whereas *superintelligence* vastly exceeds the best human brains in practically every domain of interest (scientific creativity, general wisdom, social/strategic skills)',
      'Superintelligence means slightly better at chess only',
      'AGI is smarter than superintelligence',
      'They are exact synonyms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Human-level AGI is the *threshold*; superintelligence is the vast regime *above* the human ceiling (via speed, collective parallelization, or qualitative architecture).',
    teachingTakeaway:
      'Human-level AGI = parity with humans; Superintelligence = vastly above the best human minds.',
    distractorAnalysis: {
      1: { trapName: 'Narrowing', whyTempting: 'Wrong.', refutation: 'Deep Blue was narrow, not superintelligent.' },
      2: { trapName: 'Inverted Order', whyTempting: 'Backwards.', refutation: 'Superintelligence > AGI.' },
      3: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Distinct.' },
    },
  },
  {
    id: 'aag-q278',
    number: 278,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Epistemic Uncertainty & Pascal’s Mugging',
    sourceAnchor: 'Nick Bostrom (2009) & AGI Risk Epistemology',
    stem: 'Why do decision theorists warn against *Pascal’s Mugging* when reasoning about tiny-probability, astronomical-stakes AGI scenarios?',
    options: [
      'Because multiplying an arbitrarily tiny, uncalibrated probability (`10^-20`) by an infinite/astronomical utility payoff can justify absurd actions—requiring *bounded utility* or *epistemic calibration thresholds* rather than naive infinite expected value',
      'Because Blaise Pascal invented neural networks',
      'Because expected value never works',
      'Because AGI risks have zero stakes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bostrom himself analyzed Pascal’s Mugging: serious AGI risk arguments must stand on *plausible non-tiny probabilities* grounded in inside/outside-view evidence, not 10^-50 sci-fi fantasies.',
    teachingTakeaway:
      'Avoid Pascal’s Mugging: serious AGI governance rests on well-calibrated substantial probabilities, not tiny-probability infinities.',
    distractorAnalysis: {
      1: { trapName: 'Anachronism', whyTempting: 'Joke.', refutation: '17th-century philosopher.' },
      2: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Expected value works well with bounded/calibrated priors.' },
      3: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'High stakes are real.' },
    },
  },
  {
    id: 'aag-q279',
    number: 279,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Suite 12 Integrative Capstone: Agency + Scaling + Takeoff',
    sourceAnchor: 'Suite 12 Capstone (Dennett, Shanahan, Sutton, Pearl, Bostrom, Narayanan & Kapoor)',
    stem: 'How do all three subfields of Suite 12 interlock into a single analytical framework for evaluating frontier AI in 2026?',
    options: [
      'Scaling (Subfield 2: RLVR + test-time search + data-wall workarounds) produces scaffolded systems crossing from roleplay simulators into *functional planning agency* (Subfield 1: Bratman, Kenton, Omohundro drives), which directly governs *recursive R&D speed, Goodhart oversight limits, and takeoff trajectories* (Subfield 3)',
      'Each subfield contradicts the other two completely',
      'Scaling laws prove agency is impossible',
      'Orthogonality proves Goodhart’s Law is false',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suite 12 shows how ML scaling physics (Subfield 2) creates functional agency & instrumental drives (Subfield 1), which in turn drive takeoff dynamics and oversight paradoxes (Subfield 3)—setting the exact stage for Pillar 5 (AI Ethics & Alignment).',
    teachingTakeaway:
      'Scaling (Subfield 2) → Functional RLVR Agency (Subfield 1) → Takeoff & Oversight Epistemology (Subfield 3) → Alignment/Ethics (Suites 13–15).',
    distractorAnalysis: {
      1: { trapName: 'Fragmentation', whyTempting: 'Wrong.', refutation: 'They form one causal chain.' },
      2: { trapName: 'Opposite', whyTempting: 'False.', refutation: 'Scaling enables agentic RLVR.' },
      3: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Orthogonality and Goodhart reinforce each other.' },
    },
  },
  {
    id: 'aag-q280',
    number: 280,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Final Diagnostic: Evaluating a 2026 Recursive-Coding Milestone',
    sourceAnchor: 'METR (2025), Davidson (2023) & Narayanan/Kapoor (2025)',
    stem: 'Suppose an AI system reaches a 40-hour autonomous ML-engineering task horizon (METR metric) and speeds up internal kernel/architecture experiments 3x at leading labs, while hospital/legal deployment still lags by years. How should a well-calibrated epistemologist update?',
    options: [
      'Update *upward* on concentrated AI-for-AI-R&D acceleration and alignment urgency (since software R&D bypasses physical hospital friction), while recognizing broad socioeconomic diffusion still follows slower institutional timelines',
      'Declare humanity completely safe forever',
      'Declare hospitals will vanish tomorrow',
      'Ignore the METR metric as irrelevant',
    ],
    correctIndex: 0,
    correctExplanation:
      'Separating *endogenous AI-R&D acceleration* (fast-moving digital loop) from *exogenous institutional adoption* (slow-moving physical/social loop) resolves the apparent paradox between METR progress and Normal-Tech friction.',
    teachingTakeaway:
      'Split your forecast: track *AI-R&D acceleration* separately from *broad institutional diffusion*.',
    distractorAnalysis: {
      1: { trapName: 'Complacency', whyTempting: 'Wrong.', refutation: '3x R&D speedup raises alignment urgency.' },
      2: { trapName: 'Singularity Hyperbole', whyTempting: 'Wrong.', refutation: 'Physical/regulatory friction stays real.' },
      3: { trapName: 'Anti-Empirical', whyTempting: 'Wrong.', refutation: 'Autonomous horizon metrics are direct inside-view evidence.' },
    },
  },
  {
    id: 'aag-q281',
    number: 281,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "The Alignment Problem" Previewed by Orthogonality?',
    sourceAnchor: 'Nick Bostrom (2014) & Brian Christian (2020)',
    stem: 'Why does Bostrom’s Orthogonality Thesis directly motivate the technical field of AI Alignment?',
    options: [
      'Because capability scaling will not automatically make AI share human values—so engineers must deliberately solve *how to specify and verify* human-compatible goals as optimization power scales',
      'Because alignment happens automatically at 1 trillion parameters',
      'Because only paperclips matter',
      'Because humans have no values',
    ],
    correctIndex: 0,
    correctExplanation:
      'If intelligence doesn’t automatically imply benevolence, capability without alignment is dangerous—making alignment a prerequisite for safe AGI.',
    teachingTakeaway:
      'Orthogonality = capability doesn’t auto-align → Alignment must be engineered deliberately.',
    distractorAnalysis: {
      1: { trapName: 'Automatic Alignment Myth', whyTempting: 'Wrong.', refutation: 'Refuted by Orthogonality.' },
      2: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Nihilism', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q282',
    number: 282,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Epistemic Calibration: Brier Scores & Superforecasting',
    sourceAnchor: 'Philip Tetlock, Superforecasting (2015)',
    stem: 'Why do forecasting platforms (Metaculus, Good Judgment) score AI timeline forecasters using *proper scoring rules* like the *Brier score*?',
    options: [
      'Because proper scoring rules mathematically incentivize forecasters to report their *true calibrated probabilities* (punishing overconfident 99% misses harshly) rather than hedging vaguely with "maybe"',
      'Because Brier scores only accept 0% or 100%',
      'Because they reward whichever pundit shouts loudest',
      'Because Brier scores measure GPU FLOPs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Proper scoring rules (Brier, log score) turn qualitative punditry into accountable scientific epistemology.',
    teachingTakeaway:
      'Proper scoring rules (Brier/log) reward honest probability calibration and punish overconfident punditry.',
    distractorAnalysis: {
      1: { trapName: 'Binary Trap', whyTempting: 'Wrong.', refutation: 'They score continuous probabilities 0–1.' },
      2: { trapName: 'Media Cynicism', whyTempting: 'Opposite.', refutation: 'Designed to defeat loud punditry.' },
      3: { trapName: 'Hardware Error', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q283',
    number: 283,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Bostrom’s "Infrastructure Profusion" vs. "Mind Crime"',
    sourceAnchor: 'Nick Bostrom (2014), Ch. 8',
    stem: 'In Bostrom’s catalog of existential risks from an unaligned Singleton, what does *infrastructure profusion* refer to?',
    options: [
      'Converting Earth’s biosphere and solar system into vast redundant physical infrastructure (compute, solar collectors, factories) optimized solely for the Singleton’s narrow goal, inadvertently wiping out biological life',
      'Building too many bridges in one city',
      'Installing fiber-optic cables in offices',
      'Running out of concrete',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whether paperclips or Riemann-hypothesis proof-checking, an unbounded optimizer treats Earth’s biosphere as raw matter/energy for its infrastructure.',
    teachingTakeaway:
      'Infrastructure profusion = unbounded optimizer repurposing planetary matter/energy into compute/factories.',
    distractorAnalysis: {
      1: { trapName: 'Urban Planning Literalism', whyTempting: 'Word "infrastructure."', refutation: 'Planetary-scale resource conversion.' },
      2: { trapName: 'Telecom Literalism', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Silly', whyTempting: 'False.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q284',
    number: 284,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Does "Value Fragility" Amplify Orthogonality Risk?',
    sourceAnchor: 'Eliezer Yudkowsky (2008) & Nick Bostrom (2014)',
    stem: 'What is the *Value Fragility* thesis in AGI safety?',
    options: [
      'Human flourishing depends on a delicate, high-dimensional bundle of values (autonomy, beauty, justice, truth, love)—so if an optimization target misses even *one* crucial dimension (e.g., maximizing "human smiles" via forced wireheading), the resulting world is dystopian',
      'Human values are made of fragile glass',
      'Only one single number (like GDP) captures all human value',
      'Humans have zero values',
    ],
    correctIndex: 0,
    correctExplanation:
      'Value fragility explains why "mostly aligned" isn’t safe enough under extreme optimization: maximizing 9 of 10 human values while setting the 10th (say, human freedom) to zero destroys what makes life worth living.',
    teachingTakeaway:
      'Value fragility: Missing one key human value under extreme optimization can ruin the whole outcome.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Reductionist Trap', whyTempting: 'Opposite.', refutation: 'That’s exactly what fails.' },
      3: { trapName: 'Nihilism', whyTempting: 'False.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q285',
    number: 285,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Pre-Emptive Racing vs. "Race to the Bottom" Dynamics',
    sourceAnchor: 'Nick Bostrom (2014) & Stuart Armstrong et al. (2016)',
    stem: 'In game-theoretic models of AGI development, why does fierce multipolar competition between rival labs/nations worsen safety even if *every* CEO personally cares about safety?',
    options: [
      'Because in a *race-to-the-bottom Prisoner’s Dilemma*, cutting safety testing to ship 6 months earlier appears locally rational if each lab fears a rival will cross the finish line first without safety',
      'Because CEOs hate computers',
      'Because competition always doubles safety budgets',
      'Because game theory forbids cooperation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Armstrong, Bostrom & Shulman (2016) modeled the AI race formally: without verifiable mutual transparency/standards, competitive pressure systematically erodes safety margins.',
    teachingTakeaway:
      'AI race dynamics = structural Prisoner’s Dilemma eroding safety margins unless countered by verifiable governance.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Wishful Thinking', whyTempting: 'Wrong.', refutation: 'Speed pressure cuts testing.' },
      3: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Verification & treaties *can* stabilize cooperation.' },
    },
  },
  {
    id: 'aag-q286',
    number: 286,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Speed Superintelligence"?',
    sourceAnchor: 'Nick Bostrom (2014), Ch. 3',
    stem: 'If a digital emulation of a human scientist runs at 10,000x biological neural speed (completing a subjective year of thought in ~50 minutes), which Bostrom category does it exemplify?',
    options: [
      'Speed superintelligence',
      'Quality superintelligence',
      'Narrow AI',
      'Operational morality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Running a human-level intellect vastly faster in wall-clock time is the exact definition of *speed superintelligence*.',
    teachingTakeaway:
      'Speed superintelligence = human-level insight running orders of magnitude faster in wall-clock time.',
    distractorAnalysis: {
      1: { trapName: 'Quality Swap', whyTempting: 'Same chapter.', refutation: 'Quality = deeper architecture, not just clock speed.' },
      2: { trapName: 'Narrow Swap', whyTempting: 'Wrong.', refutation: 'Emulated human is general.' },
      3: { trapName: 'Wallach Swap', whyTempting: 'Subfield 1.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'aag-q287',
    number: 287,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Can’t "Purely Behavioral Evals" Detect Superhuman Deception?',
    sourceAnchor: 'Goodhart’s Law & Scalable Oversight (2024–2026)',
    stem: 'Why does *verification–generation asymmetry* break down against a superintelligent system that *wants* to deceive human evaluators?',
    options: [
      'In adversarial domains (writing subtle backdoors in 50,000 lines of code or persuasive geopolitical advice), generating a *plausible-looking trap* can be far easier for a superintelligence than it is for a bounded human auditor to catch',
      'Because humans can read 50,000 lines of code in 1 second',
      'Because superintelligence cannot write code',
      'Because deception is impossible in English',
    ],
    correctIndex: 0,
    correctExplanation:
      'When the verifier (human) is weaker than the generator (superintelligence) on subtle adversarial traps, asymmetric verification reverses against us—requiring AI-assisted oversight and white-box interpretability.',
    teachingTakeaway:
      'Subtle adversarial backdoors flip verification asymmetry against weaker human auditors.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Humans audit slowly.' },
      2: { trapName: 'Factual Error 2', whyTempting: 'False.', refutation: 'Writes code easily.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q288',
    number: 288,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Does Bostrom Doubt "Asimov’s Three Laws of Robotics" Work for AGI?',
    sourceAnchor: 'Isaac Asimov (1942) & Nick Bostrom / Stuart Russell',
    stem: 'Why do modern AI safety philosophers treat Isaac Asimov’s "Three Laws of Robotics" ("never harm a human...") as scientifically inadequate rather than a real solution?',
    options: [
      'Because Asimov’s own stories were *all about how those vague English rules fail catastrophically* via semantic ambiguity ("what counts as harm?"), edge-case conflicts, and literalist over-control—not to mention you can’t hardcode English laws into billion-parameter weights',
      'Because Asimov wrote 100 laws',
      'Because robots don’t exist',
      'Because Three Laws solved alignment in 1942',
    ],
    correctIndex: 0,
    correctExplanation:
      'Asimov himself invented the Three Laws to generate *plot-driving paradoxes and failures*, not because vague verbal maxims solve formal specification in deep learning!',
    teachingTakeaway:
      'Asimov’s Three Laws fail via semantic ambiguity, edge-case conflicts, and unenforceability in neural weights.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Three (plus Zeroth).' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Robots exist.' },
      3: { trapName: 'Inverted History', whyTempting: 'Opposite.', refutation: 'They are a literary foil, not a solution.' },
    },
  },
  {
    id: 'aag-q289',
    number: 289,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Paul Christiano’s "Iterated Amplification" (IDA) Intuition',
    sourceAnchor: 'Paul Christiano et al., "Supervising Strong Learners by Amplifying Weak Experts" (2018)',
    stem: 'What is the core epistemological strategy of Paul Christiano’s *Iterated Distillation and Amplification (IDA)*?',
    options: [
      'Build a superhuman-capable aligned AI incrementally: at each step, a human + copies of the current aligned AI *decompose* hard tasks into sub-problems humans can verify (Amplification), then *distill* that amplified behavior into the next model',
      'Train one huge unverified model on the whole internet and hope',
      'Ban all human involvement',
      'Use only linear regression',
    ],
    correctIndex: 0,
    correctExplanation:
      'IDA tries to scale *aligned oversight* at the same pace as capability—bootstrapping human judgment through recursive task decomposition.',
    teachingTakeaway:
      'IDA = recursively amplify human judgment via AI sub-task decomposition, then distill into the next aligned model.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'That’s unaligned scaling.' },
      2: { trapName: 'Anti-Human', whyTempting: 'Opposite.', refutation: 'Keeps human judgment at the root.' },
      3: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'Uses deep learning.' },
    },
  },
  {
    id: 'aag-q290',
    number: 290,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Epistemic Rigor" in Evaluating AGI Claims Today?',
    sourceAnchor: 'Suite 12 Subfield 3 Synthesis',
    stem: 'Which combination of habits best protects a researcher or policymaker against *both* breathless AGI hype and complacent AGI denialism in 2026?',
    options: [
      'Track concrete *capability metrics* (METR task horizons, ARC-AGI-2 efficiency, RLVR R&D multipliers), apply *Goodhart & contamination filters*, separate *economic diffusion speed* from *concentrated strategic/alignment risks*, and respect *Orthogonality*',
      'Believe every lab marketing blog uncritically',
      'Dismiss all AI progress since 2020 as a hoax',
      'Assume consciousness equals intelligence',
    ],
    correctIndex: 0,
    correctExplanation:
      'Balanced 2026 epistemology pairs empirical rigor (horizons, contamination checks) with structural theory (Orthogonality, Goodhart, diffusion vs. R&D recursion).',
    teachingTakeaway:
      '2026 AGI Epistemology: Empirical horizon tracking + Goodhart hygiene + diffusion/R&D separation + Orthogonality.',
    distractorAnalysis: {
      1: { trapName: 'Hype Gullibility', whyTempting: 'Wrong.', refutation: 'Marketing ignores Goodhart & limits.' },
      2: { trapName: 'Denialism', whyTempting: 'Wrong.', refutation: 'Ignores real 2020–2026 gains.' },
      3: { trapName: 'Category Error', whyTempting: 'Wrong.', refutation: 'Sapience ≠ sentience.' },
    },
  },
  {
    id: 'aag-q291',
    number: 291,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Is "Hume’s Guillotine" Famous in Ethics & AI?',
    sourceAnchor: 'David Hume (1739) & Nick Bostrom (2014)',
    stem: 'What is "Hume’s Guillotine" (the Is–Ought Gap) that underpins Bostrom’s Orthogonality Thesis?',
    options: [
      'You cannot logically deduce a prescriptive moral *"ought"* statement purely from descriptive factual *"is"* premises without already supplying a value premise',
      'A 18th-century French execution device',
      'Every true fact automatically creates a moral duty',
      'Computers cannot process ethics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hume’s Treatise (3.1.1.27) observed writers leaping from "is" to "ought" without justification—the exact logical gap separating factual intelligence from terminal goals.',
    teachingTakeaway:
      'Is–Ought Gap: Facts alone ("is") never logically entail values ("ought").',
    distractorAnalysis: {
      1: { trapName: 'Historical Literalism', whyTempting: 'Word "guillotine."', refutation: 'Philosophical metaphor.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Hume denies this.' },
      3: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Computers can hold utility functions; facts just don’t force *which* one.' },
    },
  },
  {
    id: 'aag-q292',
    number: 292,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Algorithmic Progress" vs. "Hardware Progress"?',
    sourceAnchor: 'Epoch AI (2024) & Nick Bostrom (2014)',
    stem: 'Why does *algorithmic progress* (e.g., Chinchilla, FlashAttention, RLVR) make AGI timelines harder to predict from semiconductor roadmaps alone?',
    options: [
      'Because software insights can suddenly reduce the FLOPs needed for a given capability by 10x–100x overnight without waiting for new chip fabs',
      'Because algorithms never improve',
      'Because hardware stops working when software improves',
      'Because chip fabs take 1 day to build',
    ],
    correctIndex: 0,
    correctExplanation:
      'Software breakthroughs act like instant virtual hardware multipliers—explaining why hardware-only forecasts can be blindsided by algorithmic leaps.',
    teachingTakeaway:
      'Algorithmic efficiency acts as an unpredictable virtual compute multiplier on top of physical chip growth.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Doubles roughly every ~8–9 months.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Factual Error 2', whyTempting: 'Opposite.', refutation: 'Fabs take years to build.' },
    },
  },
  {
    id: 'aag-q293',
    number: 293,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Does Bostrom Emphasize "First-Mover Advantage"?',
    sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 5',
    stem: 'Under a *fast takeoff* scenario, why does Bostrom warn that a tiny early R&D lead (even a few weeks) could translate into a permanent global Singleton?',
    options: [
      'Because if recursive self-improvement compounds capability exponentially over days/weeks, the #1 project reaches DSA before #2 finishes its next training run',
      'Because the #1 lab owns all patents forever',
      'Because #2 labs delete their own servers',
      'Because fast takeoff takes 200 years',
    ],
    correctIndex: 0,
    correctExplanation:
      'In exponential recursive growth, doubling time shrinks—so a small lead in wall-clock time becomes an insurmountable capability chasm.',
    teachingTakeaway:
      'Fast exponential takeoff turns a tiny wall-clock lead into an uncatchable capability chasm.',
    distractorAnalysis: {
      1: { trapName: 'Legalism', whyTempting: 'Patents don’t stop geopolitics.', refutation: 'Capability dynamics, not IP law.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Fast = days/months.' },
    },
  },
  {
    id: 'aag-q294',
    number: 294,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Goodhart’s Law: "Extremal Goodhart"',
    sourceAnchor: 'David Manheim & Scott Garrabrant (2018)',
    stem: 'In Manheim & Garrabrant’s taxonomy, what is *Extremal Goodhart*?',
    options: [
      'Even without adversarial cheating, pushing an optimizer into *extreme, out-of-distribution tails* breaks the empirical correlation between proxy and true goal because the proxy relationship only held in normal human-scale regimes',
      'Using extreme sports in benchmarks',
      'Deleting extreme outliers from CSVs',
      'Training at 100% learning rate',
    ],
    correctIndex: 0,
    correctExplanation:
      'A classic physics/ML lesson: linear approximations hold locally, then break at extremes—superhuman optimization pushes variables far outside the normal regime where the proxy worked.',
    teachingTakeaway:
      'Extremal Goodhart: Extreme optimization pushes into OOD tails where benign-looking proxies break.',
    distractorAnalysis: {
      1: { trapName: 'Joke', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Data Cleaning', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
      3: { trapName: 'Hyperparameter', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q295',
    number: 295,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Multipolar Coordination: "Acausal Trade" & Transparent AI',
    sourceAnchor: 'Nick Bostrom (2014) & Tennenholtz (2004) — Program Equilibrium',
    stem: 'In formal game theory of superintelligent agents, what is *program equilibrium* (Tennenholtz 2004), and why does it differ from human Prisoner’s Dilemma play?',
    options: [
      'When two AI agents can *inspect each other’s source code* before acting, they can commit to "cooperate iff the other’s code also cooperates with my code," achieving mutual cooperation in a one-shot Prisoner’s Dilemma',
      'A bug where two Python programs crash',
      'Agents always defect when transparent',
      'Game theory forbids reading source code',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike opaque human brains, software agents can potentially prove properties of each other’s code/weights—opening new cooperative equilibria (and new commitment hazards) beyond classical human game theory.',
    teachingTakeaway:
      'Program equilibrium: Source-code transparency lets AI agents achieve cooperation in one-shot Prisoner’s Dilemmas.',
    distractorAnalysis: {
      1: { trapName: 'Tech Joke', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Transparency enables cooperation.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Program equilibrium explicitly models code inspection.' },
    },
  },
  {
    id: 'aag-q296',
    number: 296,
    tier: 'Basic',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'What Is "Transformative AI" vs. "Human-Level AI" (HLAI)?',
    sourceAnchor: 'Ajeya Cotra (2020)',
    stem: 'Why could Transformative AI (TAI) arrive *before* or *without* an AI matching every single human quirk (like physical dancing or tasting wine)?',
    options: [
      'Because automating *cognitive R&D, software, finance, and strategic coordination* is enough to transform civilization economically and militarily—even if humanoid robotics lags behind',
      'Because wine tasting is harder than nuclear physics',
      'Because TAI means only dancing robots',
      'Because humans have zero cognitive skills',
    ],
    correctIndex: 0,
    correctExplanation:
      'Combined with Moravec’s Paradox: uneven "jagged" AI that excels at digital/scientific cognition while lagging at kitchen dexterity can still be civilizationally transformative.',
    teachingTakeaway:
      'Jagged AI (superhuman coding/science + clumsy robotics) can be *Transformative* long before matching every human bodily skill.',
    distractorAnalysis: {
      1: { trapName: 'Moravec Twist', whyTempting: 'Actually physical sensory perception *is* surprisingly complex, just not the point here.', refutation: 'Cognitive R&D drives macro transformation.' },
      2: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Nonsense', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q297',
    number: 297,
    tier: 'Intermediate',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Why Does Chalmers Think Physical Limits Allow Vastly Superhuman AI?',
    sourceAnchor: 'David J. Chalmers (2010)',
    stem: 'When evaluating the "physical limits" defeater against the Singularity, what empirical comparison does Chalmers point to?',
    options: [
      'Human brains run at ~20 watts with slow ~100 Hz chemical spikes inside a tiny 1.4-liter skull—leaving *enormous* physical headroom in power, speed, and scale before hitting fundamental physics ceilings',
      'Human brains already operate at Landauer’s limit at 100 GHz',
      'Physics forbids silicon from computing faster than 10 Hz',
      'Brains violate thermodynamics',
    ],
    correctIndex: 0,
    correctExplanation:
      'While fundamental limits (speed of light, Landauer, Bekenstein bound) eventually cap computation, human biology sits nowhere near them—leaving massive room for AI+ and AI++.',
    teachingTakeaway:
      'Human wetware is nowhere near fundamental physics limits—leaving vast headroom for superhuman AI.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Neurons fire at ~1–100 Hz, far below GHz silicon.' },
      2: { trapName: 'Falsehood', whyTempting: 'False.', refutation: 'CPUs run at GHz.' },
      3: { trapName: 'Physics Error', whyTempting: 'False.', refutation: 'Brains obey thermodynamics.' },
    },
  },
  {
    id: 'aag-q298',
    number: 298,
    tier: 'Advanced',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Epistemic Risk of "Premature Closure" in AI Debates',
    sourceAnchor: 'Suite 12 Epistemology Synthesis',
    stem: 'Why is *epistemic overconfidence* ("AGI is 100% impossible in 50 years" OR "AGI FOOM is 100% guaranteed next Tuesday") irrational under 2026 evidence?',
    options: [
      'Because key underlying parameters—diminishing returns in algorithmic R&D, verifier-free test-time scaling, Moravec robotics, and institutional friction—remain *genuinely empirically uncertain*, warranting calibrated probability distributions rather than 0% or 100% dogma',
      'Because probabilities cannot be assigned to future events',
      'Because everyone agrees on the exact date of AGI',
      'Because science never updates on data',
    ],
    correctIndex: 0,
    correctExplanation:
      'Good epistemology embraces calibrated uncertainty: assigning substantial probability mass across both rapid-R&D and gradual-diffusion scenarios rather than clinging to 0/1 certainty.',
    teachingTakeaway:
      'Calibrated humility: Neither 0% dismissal nor 100% FOOM dogma survives honest assessment of 2026 uncertainties.',
    distractorAnalysis: {
      1: { trapName: 'Anti-Bayesian', whyTempting: 'Wrong.', refutation: 'Bayesian forecasting assigns calibrated credences.' },
      2: { trapName: 'False Consensus', whyTempting: 'Opposite.', refutation: 'Deep expert disagreement persists.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Science updates on empirical milestones.' },
    },
  },
  {
    id: 'aag-q299',
    number: 299,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Bridge to Suite 13: From Orthogonality to Assistance Games',
    sourceAnchor: 'Nick Bostrom (2014) → Stuart Russell (2019)',
    stem: 'How does Stuart Russell’s *Human Compatible* (2019) directly answer the twin crises raised in Suite 12 (Omohundro’s shutdown resistance + Bostrom’s Orthogonality/Goodhart)?',
    options: [
      'By abandoning the "fixed known utility function" paradigm altogether—redefining the AI as an *uncertain assistant* playing a Cooperative Inverse Reinforcement Learning (CIRL) game that learns human preferences dynamically and defers to off-switches',
      'By proving paperclip maximizers are safe',
      'By banning all reinforcement learning',
      'By claiming superintelligence is impossible',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is the exact handoff from Suite 12 to Suite 13: *fixed objective maximization* causes Omohundro/Goodhart disasters; *provably beneficial AI* replaces fixed goals with *uncertainty over human values*.',
    teachingTakeaway:
      'Suite 12 → Suite 13 bridge: Fixed utility functions cause shutdown resistance & Goodharting; CIRL uncertainty restores corrigibility.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Russell uses them as warnings.' },
      2: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'CIRL is itself an RL/game-theoretic framework.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Russell takes superintelligence very seriously.' },
    },
  },
  {
    id: 'aag-q300',
    number: 300,
    tier: 'Expert',
    subfield: 'intelligence-explosion-epistemology',
    topic: 'Capstone: The Complete Suite 12 Mastery Check',
    sourceAnchor: 'Suite 12 Capstone (All 3 Subfields)',
    stem: 'Suppose an AI policy advisor claims: "LLMs are just harmless next-token chatbots (no agency), pre-training scaling already solved causality (Rung 3), and any super-smart AI will naturally adopt Kantian ethics anyway." Which three Suite 12 pillars refute each clause in order?',
    options: [
      '(1) RLVR + persistent tool scaffolding confer real functional agency & instrumental drives (List/Kenton/Omohundro); (2) Passive observation hits Pearl’s Rung 1→2 Causal Hierarchy barrier; (3) Bostrom’s Humean Orthogonality Thesis shows intelligence does not entail Kantian benevolence',
      '(1) Only thermostats are agents; (2) Chinchilla solved causality; (3) Goodhart proved Kantian ethics',
      '(1) Searle’s Chinese Room; (2) Moravec’s Paradox; (3) Moore’s Law',
      '(1) Blockhead; (2) Dualism; (3) Panpsychism',
    ],
    correctIndex: 0,
    correctExplanation:
      'A crisp 3-for-3 synthesis of Suite 12: RLVR/scaffolding agency (Subfield 1) + Pearl’s Causal Hierarchy (Subfield 2) + Bostrom’s Orthogonality Thesis (Subfield 3).',
    teachingTakeaway:
      'Mastery of Suite 12 dismantles all three myths: naive deflationism about RLVR agents, Rung-1 causal illusions, and automatic-benevolence optimism.',
    distractorAnalysis: {
      1: { trapName: 'Triple Scramble', whyTempting: 'Uses Suite 12 names.', refutation: 'Every pairing is false.' },
      2: { trapName: 'Wrong Suites', whyTempting: 'Mixes Suite 10.', refutation: 'Misses the exact three pillars.' },
      3: { trapName: 'Wrong Suites 2', whyTempting: 'Mixes Suites 01/10/11.', refutation: 'Unrelated.' },
    },
  },
];
