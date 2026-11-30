import type { PhilosophySuite } from '../../types/philosophy';

const cogsciComputationDynamics: PhilosophySuite = {
  id: 'cogsci-computation-dynamics',
  code: '04',
  title: 'Computation, LOT, Connectionism & Dynamics',
  subtitle: 'Physical Symbols, Fodorian Systematicity, Neural Vectors & Dynamicists',
  group: 'Philosophy of Cognitive Science',
  guideWords: 'LOT — ATTRACTOR',
  summary:
    'A systematic reconstruction of the three foundational architectural paradigms of cognitive science: Classical Computationalism (Turing, Newell & Simon, Marr, Pylyshyn, Fodor\'s Language of Thought, the Frame Problem, and Isotropy/Quinean holism), Connectionism (McCulloch–Pitts, Rumelhart–McClelland PDP, Fodor & Pylyshyn\'s Systematicity Dilemma, Smolensky\'s Tensor Products, Chalmers/van Gelder functional compositionality, Churchland\'s vector semantics, Elman, Hadley, Hummel–Holyoak, and Transformer superposition), and Dynamical Systems Cognition (van Gelder\'s Watt Governor, attractors, Thelen & Smith\'s A-not-B dynamics, Kelso\'s HKB, Beer\'s CTRNNs, Chemero\'s RECS, Clark\'s representation-hungry boundary, Bechtel\'s Dynamic Mechanistic Explanation, and modern Neural ODEs/SSMs).',
  primarySources: [
    'Alan Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem" (1936)',
    'Warren McCulloch & Walter Pitts, "A Logical Calculus of the Ideas Immanent in Nervous Activity" (1943)',
    'Allen Newell & Herbert Simon, "Computer Science as Empirical Inquiry: Symbols and Search" (1976)',
    'Jerry Fodor, The Language of Thought (1975) & The Modularity of Mind (1983)',
    'John Haugeland, "Semantic Engines: An Introduction to Mind Design" (1981)',
    'David Marr, Vision: A Computational Investigation (1982)',
    'Zenon Pylyshyn, Computation and Cognition (1984)',
    'David Rumelhart, James McClelland & the PDP Research Group, Parallel Distributed Processing, Vols. 1–2 (1986)',
    'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture: A Critical Analysis", Cognition 28 (1988)',
    'Paul Churchland, A Neurocomputational Perspective (1989) & Plato\'s Camera (2012)',
    'Tim van Gelder, "What Might Cognition Be, If Not Computation?", Journal of Philosophy 92 (1995)',
    'Andy Clark & Josefa Toribio, "Doing Without Representing?", Synthese 101 (1994) & Anthony Chemero, Radical Embodied Cognitive Science (2009)',
  ],
  etymologyLexicon: [
    {
      term: 'Physical Symbol System (PSS)',
      transliteration: 'Materially realized discrete symbol-manipulation engine',
      tradition: 'Classical AI & Cognitive Science (Newell & Simon 1976)',
      meaning:
        'A physical system consisting of a set of discrete patterns (symbols) combinable into structured expressions (symbol structures) and processes that create, copy, modify, and destroy those structures via heuristic search.',
      source: 'Allen Newell & Herbert Simon, Communications of the ACM 19 (1976)',
      contrastTerm: 'Subsymbolic PDP weight matrix',
      teachingCue: 'Necessary and sufficient for general intelligence—according to the 1976 Turing lecture.',
    },
    {
      term: 'Computational Theory of Mind (CTM)',
      transliteration: 'Syntactic mental computation',
      tradition: 'Classical Philosophy of Cognitive Science (Putnam, Fodor, Pylyshyn)',
      meaning:
        'The empirical thesis that thinking consists in rule-governed causal transitions among internal mental representations sensitive solely to their formal syntactic properties.',
      source: 'Jerry Fodor, Psychosemantics (1987); The Mind Doesn\'t Work That Way (2000)',
      contrastTerm: 'Radical Dynamical Anti-Computationalism (van Gelder)',
      teachingCue: 'Mind : Brain :: Software : Hardware—powered by syntax-sensitive rules.',
    },
    {
      term: 'Syntactic Engine',
      transliteration: 'Formal shape-driven causal processor',
      tradition: 'Classical Philosophy of AI (Haugeland 1981; Fodor 1987)',
      meaning:
        'A physical mechanism whose causal operations respond exclusively to local structural/syntactic properties of representations while systematically preserving their distal semantic relations (truth, entailment).',
      source: 'John Haugeland, Mind Design (1981)',
      contrastTerm: 'Semantic homunculus',
      teachingCue: 'If you take care of the syntax, the semantics takes care of itself.',
    },
    {
      term: 'Parallel Distributed Processing (PDP)',
      transliteration: 'Subsymbolic neural network computing',
      tradition: 'Connectionism (Rumelhart & McClelland 1986)',
      meaning:
        'A computational paradigm modeling cognition via massively parallel networks of simple neuron-like units interacting through continuous weighted connections, storing knowledge across distributed weights rather than explicit symbolic rules.',
      source: 'Rumelhart, McClelland & PDP Group, Parallel Distributed Processing (1986)',
      contrastTerm: 'Serial discrete symbolic processing',
      teachingCue: 'Knowledge lives *in the weights*, not in an explicit list of IF-THEN sentences.',
    },
    {
      term: 'Implementational vs. Eliminative Connectionism',
      transliteration: 'Hardware substrate vs. rival cognitive architecture',
      tradition: 'Architecture Debate (Fodor & Pylyshyn 1988)',
      meaning:
        'Implementational connectionism treats neural networks merely as biological hardware realizing classical symbolic LOT structures; Eliminative connectionism rejects LOT symbols altogether, claiming subsymbolic associations alone explain cognition.',
      source: 'Fodor & Pylyshyn, Cognition 28 (1988)',
      contrastTerm: 'Smolensky\'s Subsymbolic Emergence',
      teachingCue: 'F&P\'s fork: Be a classical substrate (unoriginal) or reject syntax (fail systematicity).',
    },
    {
      term: 'State-Space Semantics',
      transliteration: 'Neurocomputational vector-manifold meaning',
      tradition: 'Neurophilosophy & Connectionism (Paul Churchland 1989)',
      meaning:
        'A semantic framework identifying concepts with prototype regions or trajectories in high-dimensional neuronal activation space, where conceptual similarity equals geometric proximity.',
      source: 'Paul Churchland, A Neurocomputational Perspective (1989)',
      contrastTerm: 'Propositional Mentalese semantics',
      teachingCue: 'Meaning is geometry in activation space, not dictionary definitions in Mentalese.',
    },
    {
      term: 'Watt Centrifugal Governor',
      transliteration: 'Continuous coupled mechanical feedback regulator',
      tradition: 'Dynamical Systems Cognitive Science (van Gelder 1995)',
      meaning:
        'James Watt\'s 1788 rotating flyball spindle coupled directly to a steam engine\'s throttle valve, used by Tim van Gelder as an existence proof of intelligent-looking adaptive control without discrete steps, algorithms, or representations.',
      source: 'Tim van Gelder, Journal of Philosophy 92 (1995)',
      contrastTerm: 'Digital Turing-style computational governor',
      teachingCue: 'Arms angle and engine speed co-evolve continuously—zero symbols, zero clock ticks.',
    },
    {
      term: 'Representation-Hungry Problem',
      transliteration: 'Cognitively decoupled domain requiring inner stand-ins',
      tradition: 'Philosophy of Embodied Cognition (Clark & Toribio 1994)',
      meaning:
        'Any cognitive task involving absent, distal, counterfactual, hypothetical, or highly abstract relational states where immediate continuous sensorimotor coupling with the target is unavailable.',
      source: 'Andy Clark & Josefa Toribio, Synthese 101 (1994)',
      contrastTerm: 'Online sensorimotor coupling (Watt governor / outfielder)',
      teachingCue: 'Planning next summer\'s vacation cannot ride on immediate physical coupling—it hungers for inner stand-ins.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational Paradigms: Turing, PSSH, PDP & the Watt Governor',
      competency:
        'Distinguish classical symbol manipulation (Turing, Newell & Simon, Marr\'s 3 levels), McCulloch–Pitts and PDP distributed networks, and dynamical phase-space portraits (attractors, Watt governor).',
      diagnosticCheck:
        'Can explain in plain English why Mentalese isn\'t English, why distributed weights degrade gracefully, and why Watt\'s governor lacks discrete algorithmic steps.',
    },
    {
      tier: 'Intermediate',
      focus: 'Core Mechanisms: Systematicity, Syntactic Engines, State Spaces & A-not-B',
      competency:
        'Analyze Fodor\'s LOT hypothesis-testing argument, Haugeland\'s syntactic-engine principle, Churchland\'s vector state-space semantics, Elman\'s SRN trajectories, and Thelen & Smith\'s dynamical field explanation of infant A-not-B errors.',
      diagnosticCheck:
        'Can diagnose why changing infant posture breaks A-not-B perseveration and why "John loves Mary" ↔ "Mary loves John" pressures unstructured vector addition.',
    },
    {
      tier: 'Advanced',
      focus: 'Architectural Deadlocks: F&P Dilemma, Functional Compositionality & RECS',
      competency:
        'Evaluate Fodor & Pylyshyn\'s (1988) Implementational vs. Eliminative fork, Pylyshyn\'s cognitive penetrability test, van Gelder/Chalmers\' functional compositionality, Hadley\'s Strong Systematicity, Dennett\'s Cognitive Wheels, Beer\'s CTRNNs, Kelso\'s HKB, and Chemero\'s RECS vs. Clark\'s representation-hungry problems.',
      diagnosticCheck:
        'Can separate Weak from Strong Systematicity in train/test splits and distinguish logical STRIPS persistence from open-world epistemological relevance.',
    },
    {
      tier: 'Expert',
      focus: 'Formal Solutions & 2020–2026 Frontier Syntheses',
      competency:
        'Master Smolensky\'s Tensor Product variable binding, Hummel & Holyoak\'s LISA phase-synchrony, Fodor\'s isotropy/Quinean holism wall, Kaplan & Bechtel\'s 3M Dynamic Mechanistic Explanation (DME), Transformer superposition/OOD systematicity (SCAN, Dziri, MLC 2023), and Neural ODEs/Mamba SSMs.',
      diagnosticCheck:
        'Can prove how Role ⊗ Filler outer products defeat vector-addition symmetry, apply the 3M constraint to HKB equations, and map 1988 systematicity onto 2020s Transformer OOD benchmarks.',
    },
  ],
  coreConcepts: [
    {
      id: 'physical-symbol-system-hypothesis',
      name: 'Physical Symbol System Hypothesis (PSSH)',
      tier: 'Basic',
      subfield: 'classical-lot-cognition',
      plainEnglishIntro:
        'Start Here: In 1976, AI pioneers Allen Newell and Herbert Simon made one of the boldest bets in science: you don\'t need magical soul-stuff or even biological meat to think—any physical machine that stores and reshuffles discrete symbols via search has everything required for general intelligence.',
      definition:
        'Allen Newell and Herbert Simon\'s (1976) foundational empirical hypothesis of Classical AI and Cognitive Science: "A physical symbol system has the necessary and sufficient means for general intelligent action."',
      intuitiveAnalogy:
        'A master chess player exploring branching future board trees by recombining discrete piece-and-square tokens under heuristic pruning rules.',
      mechanism:
        'A PSS comprises (1) physical patterns serving as symbols, (2) symbol structures built from tokens via formal relations, and (3) processes operating on structures to create, copy, modify, and destroy them. General intelligence arises via *heuristic search*—generating candidate symbol expressions and testing/pruning paths through problem spaces.',
      nuanceAndEdgeCases:
        'Note the double claim: *Sufficiency* says an engineered digital symbol system (like a silicon computer) can achieve general intelligence; *Necessity* says biological human minds themselves *must* be physical symbol systems (a far stronger empirical bet fiercely contested by eliminative connectionists and radical dynamicists).',
      argueAndTeachPlaybook:
        'Split the PSSH into two separate exam targets: a connectionist or dynamicist might reject *Necessity* ("humans don\'t use discrete symbols") while remaining agnostic on *Sufficiency*, or reject *Sufficiency* via Searle\'s Chinese Room / Dreyfus\'s embodied know-how.',
      researchFrontierGap:
        'Modern debates around neuro-symbolic AI and test-time search (e.g., AlphaProof, o1/o3 reasoning-token tree search) revisit whether pure neural predictors need PSSH-style explicit symbolic search and verification to achieve reliable general reasoning.',
      linkedConceptIds: [
        'turing-machine-effective-computability',
        'language-of-thought-mentalese',
        'frame-problem-mccarthy-hayes',
      ],
      linkedSuiteIds: ['ai-foundations-semantics', 'ai-agency-agi-limits'],
      primarySource: 'Allen Newell & Herbert A. Simon, "Computer Science as Empirical Inquiry: Symbols and Search", Communications of the ACM 19 (1976)',
      recallAnchor: 'Symbols + Combinatorial Structures + Heuristic Search = Necessary AND Sufficient for intelligence.',
    },
    {
      id: 'language-of-thought-mentalese',
      name: 'Fodor\'s Language of Thought (Mentalese)',
      tier: 'Intermediate',
      subfield: 'classical-lot-cognition',
      plainEnglishIntro:
        'Start Here: Babies and dogs clearly think and learn before they speak English. Jerry Fodor\'s big idea is that inside the brain sits an innate, silent symbolic code—"Mentalese"—with nouns, verbs, and grammar rules that let thoughts build on each other.',
      definition:
        'Jerry Fodor\'s (1975) hypothesis that cognitive processes consist of causal, rule-governed computations over an innate, non-natural, syntactically structured internal representational system ("Mentalese") possessing combinatorial syntax and semantics.',
      intuitiveAnalogy:
        'The hidden machine-code instruction language running beneath Python and English: you never hear it spoken aloud, yet every translation and inference compiles down to it.',
      mechanism:
        '1. Propositional attitudes (believing/desiring P) are computational relations to Mentalese tokens. 2. Mentalese expressions have discrete atomic constituents combined recursively into complex structures. 3. Causal rules in the brain track syntactic structure, explaining Productivity, Systematicity, Inferential Coherence, and first-language learning via hypothesis testing.',
      nuanceAndEdgeCases:
        'Fodor distinguishes LOT from natural language carefully: Mentalese is *unambiguous* (unlike "flying planes can be dangerous"), *innate* at its primitive conceptual base (leading to Fodor\'s radical concept nativism), and shared in structural form across pre-linguistic infants and animals.',
      argueAndTeachPlaybook:
        'Always clarify what happens if someone objects "I think in English!": reply that ambiguous English sentences map onto distinct Mentalese logical forms, and learning English itself presupposes an antecedent medium in which to frame hypotheses about word meanings.',
      researchFrontierGap:
        'In *LOT 2* (2008) and modern 2020s cognitive science (Quilty-Dunn, Porot & Mandelbaum, *BBS* 2023, "The Best Game in Town"), defenders argue empirical findings on infant logic, working-memory slots, and systematicity still favor LOT-like compositional representations over purely associative architectures.',
      linkedConceptIds: [
        'productivity-systematicity-coherence',
        'syntactic-vs-semantic-engine',
        'propositional-attitudes-computational-realism',
      ],
      linkedSuiteIds: ['mind-intentionality-representation', 'cogsci-architecture-concepts'],
      primarySource: 'Jerry A. Fodor, The Language of Thought (1975) & LOT 2: The Language of Thought Revisited (2008)',
      recallAnchor: 'Innate, unambiguous inner syntax explaining learning, Productivity, and Systematicity.',
    },
    {
      id: 'pdp-parallel-distributed-processing',
      name: 'Rumelhart & McClelland\'s PDP (Connectionism)',
      tier: 'Basic',
      subfield: 'connectionism-neural-nets',
      plainEnglishIntro:
        'Start Here: Instead of one super-fast CPU following a step-by-step recipe book, imagine millions of simple interconnected neuron-units whispering numbers to each other all at once—learning patterns smoothly by nudging connection strengths after every mistake.',
      definition:
        'The Parallel Distributed Processing (PDP) framework (Rumelhart, McClelland et al., 1986) modeling cognition as simultaneous activation spreading across simple processing units connected by adjustable continuous weights, where knowledge is encoded *in the weights* rather than stored symbolic rules.',
      intuitiveAnalogy:
        'A city-wide choir adjusting vocal volumes collaboratively until harmony emerges, rather than one soloist reading a strict computer script line by line.',
      mechanism:
        'Inputs activate an input layer; signals propagate in parallel across weighted synapses to hidden and output layers via nonlinear activation functions. Learning (e.g., backpropagation of error or Hebbian plasticity) iteratively adjusts weights w_ij to minimize output error, yielding automatic generalization, soft constraint satisfaction, content-addressable memory, and graceful degradation.',
      nuanceAndEdgeCases:
        'Crucially, Rumelhart & McClelland\'s famous English past-tense model (1986) sparked fierce controversy (Pinker & Prince, 1988): PDP claimed a single associative network could reproduce the U-shaped overregularization curve ("went → goed → went") *without* separate symbolic rules—yet critics showed it depended on skewed vocabulary schedules and struggled with zero-frequency phonological generalizations.',
      argueAndTeachPlaybook:
        'Contrast PDP\'s four signature gifts—parallel speed, pattern completion, graceful degradation, statistical learning—directly with its two Achilles\' heels: catastrophic forgetting and variable-binding crosstalk.',
      researchFrontierGap:
        'Deep learning (LeCun, Bengio, Hinton) scaled PDP\'s exact backpropagation-and-distributed-weights engine to trillion-parameter Transformers—reviving the 1986 Pinker–Prince vs. Rumelhart–McClelland debate over implicit statistical rules versus explicit symbolic modules.',
      linkedConceptIds: [
        'localist-vs-distributed-representation',
        'mcculloch-pitts-logical-neuron',
        'smolensky-subsymbolic-paradigm',
      ],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'ai-foundation-interpretability'],
      primarySource: 'David E. Rumelhart, James L. McClelland & the PDP Research Group, Parallel Distributed Processing, Vols. 1–2 (1986)',
      recallAnchor: 'Massively parallel units + knowledge *in continuous weights* → similarity & graceful degradation.',
    },
    {
      id: 'fodor-pylyshyn-systematicity-dilemma',
      name: 'Fodor & Pylyshyn (1988): The Systematicity Dilemma',
      tier: 'Advanced',
      subfield: 'connectionism-neural-nets',
      plainEnglishIntro:
        'Start Here: Fodor and Pylyshyn didn\'t argue neural networks were bad at math—they laid a trap: "Either your neural network secretly wires up classical symbol trees (so you\'re just building our computer in neurons), or it throws away symbol structure and can\'t explain why anyone who thinks *John loves Mary* can also think *Mary loves John*!"',
      definition:
        'Fodor and Pylyshyn\'s (1988) landmark architectural dilemma forcing connectionists to choose between *Implementational Connectionism* (neural networks merely serve as hardware realizing classical combinatorial syntax, adding no rival cognitive architecture) and *Eliminative Connectionism* (rejecting classical constituent structure, which allegedly leaves Productivity, Systematicity, and Inferential Coherence unexplained).',
      intuitiveAnalogy:
        'Telling an architect: "Either your brick house follows the exact same floorplan as our steel frame (so you haven\'t invented a new floorplan!), or you pile bricks randomly without load-bearing walls and the roof collapses."',
      mechanism:
        '1. Concede neural nets are Turing-equivalent and powerful pattern matchers. 2. Show cognitive capacities exhibit *nomic* Systematicity and Inferential Coherence. 3. Argue only representations with *combinatorial syntactic and semantic constituent structure* explain why those capacities covary lawfully rather than accidentally. 4. Conclude connectionism must either implement LOT (confirming classicism at Marr Level 2) or fail as a cognitive theory.',
      nuanceAndEdgeCases:
        'Notice what F&P do *not* say: they do not deny neural nets *could* be trained by hand to store both "John loves Mary" and "Mary loves John." Their point is *explanatory*: in a non-combinatorial associative net, storing both is an *accidental* coincidence of training data, whereas in LOT it follows *necessarily* from shared structural operations.',
      argueAndTeachPlaybook:
        'Trace the three historical escape routes connectionists built after 1988: (1) Smolensky\'s Tensor Products (algebraic constituency), (2) van Gelder/Chalmers\' functional compositionality (RAAM), and (3) Hadley/Lake & Baroni testing whether Strong Systematicity emerges empirically.',
      researchFrontierGap:
        'Lives on today in debates over whether Transformer LLMs learn true compositional abstractions (Lake & Baroni, Nature 2023) or rely on "approximated shortcut graphs" that shatter under multi-step OOD stress (Dziri et al., 2023).',
      linkedConceptIds: [
        'productivity-systematicity-coherence',
        'tensor-product-variable-binding',
        'functional-vs-concatenative-compositionality',
        'hadley-degrees-of-systematicity',
      ],
      linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
      primarySource: 'Jerry A. Fodor & Zenon W. Pylyshyn, "Connectionism and Cognitive Architecture: A Critical Analysis", Cognition 28 (1988)',
      recallAnchor: 'Implement LOT (merely hardware) OR Eliminate LOT (fail Systematicity) — Smolensky, Chalmers & Hadley push back.',
    },
    {
      id: 'watt-governor-anti-computationalism',
      name: 'Tim van Gelder\'s Watt Centrifugal Governor Argument',
      tier: 'Basic',
      subfield: 'dynamical-systems-cognition',
      plainEnglishIntro:
        'Start Here: Imagine programming a robot computer with sensors and IF-THEN code to keep a steam engine at constant speed—then watch James Watt\'s 1788 spinning brass balls do the exact same job effortlessly using pure physics, with zero symbols, zero algorithms, and zero clock ticks!',
      definition:
        'Tim van Gelder\'s (1995) foundational intuition pump ("What Might Cognition Be, If Not Computation?") contrasting a discrete, algorithmic computational governor with James Watt\'s centrifugal steam governor to argue that sophisticated adaptive control can be fundamentally *dynamical, continuous, and non-representational*.',
      intuitiveAnalogy:
        'Balancing a broomstick upright on your palm by feeling gravity and moving continuously in real time, rather than pausing to take snapshots, solve Newtonian equations, and send motor scripts.',
      mechanism:
        'As steam engine speed increases, centrifugal force swings the linked flyball arms outward, smoothly narrowing the throttle valve; slowing down drops the arms and widens the valve. Arm angle θ and engine speed ω are governed by coupled differential equations unfolding continuously in time: no discrete step-by-step sequence, no stored symbolic representation of target speed, and no separable "sense → compute → act" modules.',
      nuanceAndEdgeCases:
        'Critics (Bechtel 1998; Clark 1997; Eliasmith 1996) quickly pushed back on two fronts: (1) some argue the governor\'s arm angle *does* carry information / represent engine speed (weak representationism); (2) even if the Watt governor is non-computational, real human cognition solves *representation-hungry* offline tasks far beyond steam-valve regulation.',
      argueAndTeachPlaybook:
        'Explain why van Gelder doesn\'t stop at "no symbols": his deeper positive thesis is *temporal coupling*—in a Watt governor, *when* variables change is woven inseparably into *how* the system works, whereas Turing machines only care about discrete *order* of steps.',
      researchFrontierGap:
        'Informs active-inference control, neuromorphic robotics, and Liquid Time-Constant controllers where physical morphology and continuous differential time-constants replace discrete algorithmic loops.',
      linkedConceptIds: [
        'phase-space-attractors-bifurcations',
        'continuous-reciprocal-causation',
        'representation-hungry-problems',
      ],
      linkedSuiteIds: ['cogsci-4e-predictive', 'ai-agency-agi-limits'],
      primarySource: 'Tim van Gelder, "What Might Cognition Be, If Not Computation?", Journal of Philosophy 92 (1995)',
      recallAnchor: 'Coupled flyball angle + engine speed in continuous time = adaptive control without algorithms or symbols.',
    },
    {
      id: 'representation-hungry-problems',
      name: 'Clark & Toribio\'s "Representation-Hungry Problems"',
      tier: 'Intermediate',
      subfield: 'dynamical-systems-cognition',
      plainEnglishIntro:
        'Start Here: Maybe you don\'t need mental pictures inside your head just to walk across a room or catch a ball right in front of you. But Andy Clark asks: how could pure body-world physics explain thinking about a unicorn, planning next year\'s wedding, or noticing "all dogs are mammals"?',
      definition:
        'Andy Clark and Josefa Toribio\'s (1994) principled boundary condition against radical anti-representationalism, defining cognitive domains that require internal decoupled representations (*stand-ins*) because the target state of affairs is absent, distal, counterfactual, non-existent, or highly abstract/disjunctive.',
      intuitiveAnalogy:
        'Navigating a room by touching the furniture directly (coupled dynamics, zero map needed) versus planning a subway transfer across London tomorrow morning while sitting at your desk in New York (representation-hungry!).',
      mechanism:
        'Clark & Toribio identify two hallmark criteria for representation hunger: (1) the system must coordinate behavior with *absent, non-existent, or counterfactual* features (where environmental energy isn\'t driving sensors right now); (2) the system must respond selectively to *highly abstract or physically disparate* properties (e.g., "items worth more than $50" or "valid syllogisms") lacking any simple continuous physical invariant for direct ecological coupling.',
      nuanceAndEdgeCases:
        'Clark is NOT retreating all the way back to Fodor\'s rigid Mentalese: he defends *action-oriented* and *minimal* internal models (later evolving into Predictive Processing generative models) as a middle path between Classical GOFAI and Chemero\'s Radical Embodied Cognition.',
      argueAndTeachPlaybook:
        'Use Representation Hunger as the ultimate "stress test" whenever an enactivist or dynamicist says "representations are dead": congratulate them on catching fly balls, then ask about counterfactual regrets or prime numbers!',
      researchFrontierGap:
        'Central to 2020–2026 debates over whether world-model predictive processing (Clark, Friston) rescues genuine internal representations or collapses into dynamicist instrumentalism, and whether LLM internal world-models encode counterfactual physical states.',
      linkedConceptIds: [
        'chemero-radical-embodied-cognition',
        'watt-governor-anti-computationalism',
        'continuous-reciprocal-causation',
      ],
      linkedSuiteIds: ['cogsci-4e-predictive', 'mind-intentionality-representation'],
      primarySource: 'Andy Clark & Josefa Toribio, "Doing Without Representing?", Synthese 101 (1994); Andy Clark, Being There (1997)',
      recallAnchor: 'Absent, counterfactual, or abstract targets break immediate coupling → internal stand-ins required.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-three-architectures-arc',
      title: 'The Three-Way Architectural Arc: Symbols → Vectors → Coupled Dynamics',
      subfield: 'classical-lot-cognition',
      arcSummary:
        'Maps the macro-dialectic of Philosophy of Cognitive Science from Classical Turing-style Mentalese to Connectionist vector spaces and Dynamical continuous coupling.',
      synthesisTakeaway:
        'Modern frontier AI and neuroscience increasingly synthesize all three: compositional routing (Classical), distributed superposition (Connectionist), and continuous state-space trajectories (Dynamical).',
      linkedConceptIds: [
        'physical-symbol-system-hypothesis',
        'language-of-thought-mentalese',
        'pdp-parallel-distributed-processing',
        'fodor-pylyshyn-systematicity-dilemma',
        'watt-governor-anti-computationalism',
        'representation-hungry-problems',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Classical Symbolic Revolution',
          thinkerOrText: 'Newell & Simon (1976); Fodor (1975)',
          claim: 'Intelligence operates over discrete, syntactically structured Mentalese symbols via rule-governed heuristic search.',
          transitionWhy: 'Explains systematic reasoning cleanly, yet suffers brittleness, slow serial search, and holistic Frame/Isotropy crises.',
        },
        {
          stepNumber: 2,
          label: 'Connectionist Subsymbolic Turn',
          thinkerOrText: 'Rumelhart & McClelland (1986); Churchland (1989)',
          claim: 'Knowledge resides in continuous distributed weights and activation vectors, delivering statistical learning, soft constraint satisfaction, and graceful degradation.',
          transitionWhy: 'Faces Fodor & Pylyshyn\'s Systematicity Dilemma—pushing Smolensky and Chalmers to invent vector variable binding.',
        },
        {
          stepNumber: 3,
          label: 'Dynamical & Embodied Rebellion',
          thinkerOrText: 'van Gelder (1995); Thelen & Smith (1994); Chemero (2009)',
          claim: 'Cognition is continuous, time-coupled evolution across brain, body, and world governed by attractor dynamics rather than internal computation.',
          transitionWhy: 'Hits Clark\'s representation-hungry boundary and Kaplan & Bechtel\'s 3M mechanistic explanation requirement.',
        },
        {
          stepNumber: 4,
          label: 'Contemporary Mechanistic & Neuro-Symbolic Synthesis',
          thinkerOrText: 'Bechtel (2010 DME); Lake & Baroni (2023); Gu & Dao (2023)',
          claim: 'Real cognitive and AI systems unify mechanistic component decomposition, continuous dynamical state evolution, and learned compositional binding.',
          transitionWhy: 'Replaces sterile paradigm tribalism with testable architectural hybrids.',
        },
      ],
    },
    {
      id: 'chain-connectionist-binding-evolution',
      title: 'How Connectionism Answered the Variable-Binding Crisis',
      subfield: 'connectionism-neural-nets',
      arcSummary:
        'Traces how distributed neural networks evolved from naive feature-addition vectors that smeared sentence roles into structured algebraic and temporal binding architectures.',
      synthesisTakeaway:
        'Superposition gives generalization power; explicit role-filler binding (tensors, synchrony, attention) prevents structural collapse.',
      linkedConceptIds: [
        'pdp-parallel-distributed-processing',
        'fodor-pylyshyn-systematicity-dilemma',
        'tensor-product-variable-binding',
        'functional-vs-concatenative-compositionality',
        'transformer-attention-superposition',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'The Crosstalk Crisis in Flat PDP',
          thinkerOrText: 'Fodor & Pylyshyn (1988)',
          claim: 'Simply activating unordered features ("JOHN", "MARY", "LOVES") fails to distinguish "John loves Mary" from "Mary loves John."',
          transitionWhy: 'Forces connectionists to show how vectors can carry asymmetric relational roles.',
        },
        {
          stepNumber: 2,
          label: 'Functional Compositionality & RAAM',
          thinkerOrText: 'Tim van Gelder (1990); David Chalmers (1990)',
          claim: 'Holistic vectors encode structured trees functionally without spatial substrings, supporting direct vector-to-vector grammatical shifts.',
          transitionWhy: 'Demonstrates possibility in principle, yet needs clean algebraic role-unbinding and Strong Systematicity.',
        },
        {
          stepNumber: 3,
          label: 'Tensor Products & Phase Synchrony',
          thinkerOrText: 'Smolensky (1990 TPR); Hummel & Holyoak (1997 LISA)',
          claim: 'Outer products (Role ⊗ Filler) and temporal firing synchrony bind arbitrary roles to fillers cleanly without duplicating discrete symbol boxes.',
          transitionWhy: 'Scales mathematically into modern attention-head routing and neuro-symbolic hybrids.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-fp-systematicity-dilemma',
      title: 'Fodor & Pylyshyn\'s Systematicity Argument for LOT',
      subfield: 'connectionism-neural-nets',
      proponent: 'Jerry Fodor & Zenon Pylyshyn',
      sourceWork: '"Connectionism and Cognitive Architecture: A Critical Analysis", Cognition 28 (1988)',
      premises: [
        'P1 (Empirical Systematicity): Cognitive capacities in natural language and thought are nomically systematic—the capacity to entertain R(a, b) intrinsically covaries with the capacity to entertain R(b, a).',
        'P2 (Explanatory Requirement of Constituent Structure): A cognitive architecture explains systematicity as a *lawlike necessity* (not an accidental training artifact) only if complex mental representations possess combinatorial syntactic and semantic constituent structure.',
        'P3 (The Connectionist Fork): Either a connectionist network encodes genuine combinatorial constituent structure (making it merely an *Implementational* realization of Classical LOT), or it relies purely on unstructured associative weights (making it *Eliminative* and unable to explain systematicity).',
      ],
      bridgeRule: 'An architecture that merely *permits* a systematic pattern when exhaustively trained on all pairs fails to *explain* why human thought is inherently systematic.',
      conclusion: 'Connectionism cannot provide a viable non-classical cognitive architecture: either it is a biological implementation of LOT, or it is empirically false.',
      steelmanVersion:
        'Grant neural nets universal function approximation and brain-like parallel speed: you still haven\'t explained why *no human mind* can grasp "The cat chased the mouse" while being structurally incapable of grasping "The mouse chased the cat."',
      classicObjection:
        'Smolensky (1990) & van Gelder (1990): F&P conflate *combinatorial constituent structure* with *concatenative spatial syntax*. Tensor Product Representations and functional compositionality provide genuine, mathematically recoverable constituent structure inside distributed vectors without implementing classical symbol trees.',
      counterReply:
        'Fodor & McLaughlin (1990) & Hadley (1994): Either Tensor/RAAM unbinding operations merely translate classical constituent structure into linear algebra (falling back onto the Implementational horn) or distributed models trained without role-complete datasets fail Strong Systematicity on withheld grammatical roles.',
      seminarDebateMove:
        'Ask: "Show me a model that *generalizes zero-shot* to a novel noun in an unseen syntactic slot—and explain whether its hidden mechanism uses soft variable-binding circuits or classical imitation."',
      teachingAnalogy:
        'Anyone who knows how to read "2 + 5" automatically knows how to read "5 + 2"—not because they memorized every pair in a flashcard deck, but because arithmetic syntax separates operator from operands.',
    },
    {
      id: 'arg-van-gelder-watt-governor',
      title: 'Van Gelder\'s Watt Governor Argument Against Computationalism',
      subfield: 'dynamical-systems-cognition',
      proponent: 'Tim van Gelder',
      sourceWork: '"What Might Cognition Be, If Not Computation?", Journal of Philosophy 92 (1995)',
      premises: [
        'P1 (Adaptive Parity): Watt\'s centrifugal governor achieves smooth, robust real-time speed regulation comparable to a discrete computational steam controller.',
        'P2 (Absence of Computation & Representation): The Watt governor lacks discrete symbol tokens, sequential rule-execution steps, algorithmic state transitions, and decomposable inner representations ("arm angle" is continuously coupled with engine velocity rather than serving as a decoupled stand-in).',
        'P3 (Temporal & Coupling Primacy): Explaining the governor requires continuous coupled differential equations over phase space, where real physical time—not mere ordinal step order—drives behavior.',
      ],
      bridgeRule: 'If sophisticated adaptive control can be explained wholly by non-computational, non-representational coupled differential dynamics, computationalism is not the only conceivable architecture for cognitive science.',
      conclusion: 'Cognitive systems may be fundamentally continuous dynamical systems rather than digital symbol manipulators or static PDP mappers.',
      steelmanVersion:
        'Van Gelder isn\'t proving humans *have* brass flyballs in their heads; he breaks the monopoly of the "Cognition = Computation" dogma by exhibiting a real, non-trivial intelligent regulator that no computational flowchart captures faithfully.',
      classicObjection:
        'William Bechtel (1998) & Andy Clark (1997): (1) The governor\'s flyball arm angle arguably *does* carry a functional representation of engine speed for the throttle valve; (2) real human cognition solves offline, *representation-hungry* problems (e.g., counterfactual planning) where continuous sensory coupling fails.',
      counterReply:
        'Van Gelder & Chemero (2009) reply that stretching "representation" to cover a brass spindle angle trivializes intentionality into mere physical causation—and dynamical attractors scale further than critics assume via active sensorimotor loops (Beer\'s CTRNNs, Thelen & Smith).',
      seminarDebateMove:
        'Split the argument cleanly: concede that Watt\'s governor refutes *universal computationalism for sensorimotor control*, then press Clark & Toribio\'s representation-hungry test on *offline reasoning*.',
      teachingAnalogy:
        'Compare a thermostat\'s continuous bimetallic strip bending with a Raspberry Pi polling a thermometer every second and running an IF-THEN script.',
    },
    {
      id: 'arg-syntactic-engine-semantic-engine',
      title: 'Haugeland & Fodor\'s "Syntactic Engine Drives Semantic Engine" Proof',
      subfield: 'classical-lot-cognition',
      proponent: 'John Haugeland & Jerry Fodor',
      sourceWork: 'Haugeland, "Semantic Engines" (1981); Fodor, Psychosemantics (1987)',
      premises: [
        'P1 (Locality of Physical Causation): Brain neurons and silicon transistors can respond causally *only* to local intrinsic physical properties—never directly to distal meanings (e.g., whether "snow is white" holds outside the skull).',
        'P2 (Soundness of Formal Syntax): Formal syntactic structures (like predicate logic proofs) can be engineered or evolved so that purely local shape-matching rules systematically preserve semantic truth and rational coherence.',
        'P3 (Homunculus Avoidance): Because local syntactic rules operate blindly on physical symbol shapes, no inner "little reader" is required to understand meaning during processing.',
      ],
      bridgeRule: 'Pairing physically realized syntactic shape with truth-preserving transition rules solves how mindless physical matter executes rational, truth-tracking thought.',
      conclusion: 'Mindful semantic rationality emerges mechanically when a physical system is wired as a syntactic engine driving a semantic engine.',
      steelmanVersion:
        'This is arguably the single deepest insight of 20th-century philosophy of mind: it explains how *physical causation* (blind to distal truth) and *logical rationality* (sensitive to truth) can coincide inside one material skull.',
      classicObjection:
        'John Searle (1980 Chinese Room) & Jerry Fodor (1983, 2000): Searle objects that purely formal syntax never generates intrinsic intentional semantics (*original meaning*); meanwhile Fodor himself objects that non-demonstrative *central abduction* (isotropy/Quineanism) depends on global relevance that escapes local syntactic shape.',
      counterReply:
        'CTM defenders answer Searle via causal/teleosemantic grounding ("Systems Reply + World-Anchor" in Suite 02 & 10) and confront Fodor\'s globality wall by exploring hybrid probabilistic/vector relevance heuristics.',
      seminarDebateMove:
        'Distinguish the *causal-rationality problem* ("How can brain cells respect modus ponens?")—which syntactic engines brilliantly solve—from the *semantic-grounding* (Searle) and *abductive-relevance* (Fodor 2000) problems.',
      teachingAnalogy:
        'A mechanical adding machine aligning gear teeth purely by physical geometry yet always landing on true arithmetic sums.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-cognitive-architecture-classifier',
    title: 'Three-Way Cognitive Architecture Classifier (LOT vs. PDP vs. DST)',
    subfield: 'classical-lot-cognition',
    purpose:
      'Diagnose any cognitive model, neural experiment, or AI system along five crisp architectural axes: Vehicle Format, Time & Update Mode, Binding Mechanism, Generalization Profile, and Explanatory Vulnerability.',
    steps: [
      {
        phase: 'Step 1: Identify Representational Vehicles',
        operation:
          'Determine whether system states are discrete combinatorial symbol trees (Classical LOT), continuous superpositional activation vectors (Connectionism/PDP), or coupled continuous state-space variables lacking stand-ins (Radical DST).',
        edgeCaseFailure:
          'Misclassifying a localist associative network as Classical LOT solely because its nodes carry English labels.',
      },
      {
        phase: 'Step 2: Check Temporal & Coupling Mode',
        operation:
          'Ask whether real continuous physical time and simultaneous brain–body–world feedback (CRC) are constitutive of the transitions, or only discrete ordinal steps / feedforward passes.',
        edgeCaseFailure:
          'Calling a static feedforward MLP "dynamical" merely because it uses continuous real numbers.',
      },
      {
        phase: 'Step 3: Audit Variable Binding & Compositionality',
        operation:
          'Inspect how "R(a, b)" differs from "R(b, a)": concatenative pointer/slot tokens (LOT), Role ⊗ Filler tensors or phase synchrony or Q-K attention (Structured Connectionism), or absent/embodied trajectory separation (DST).',
        edgeCaseFailure:
          'Assuming flat vector addition preserves role assignments.',
      },
      {
        phase: 'Step 4: Stress-Test Against Signature Failures',
        operation:
          'Run the trio of fatal bottlenecks: Frame/Isotropy test (Classical), Strong Systematicity OOD & Catastrophic Forgetting test (Connectionist), and Representation-Hungry + 3M Mechanism test (Dynamical).',
        edgeCaseFailure:
          'Evaluating a model only on its home turf (e.g., testing LOT on deductive proofs or DST on simple reflexes) while ignoring its weakest flank.',
      },
    ],
    workedCase: {
      scenario:
        'A robotic arm smoothly catches tossed balls via continuous optic-flow acceleration coupling, while an onboard Transformer planner decides which room to visit next using natural-language instructions and fails when two novel room names swap roles.',
      diagnosis:
        'Hybrid architecture: the catching loop exemplifies continuous reciprocal causation / non-representational dynamics (DST); the room planner operates in a representation-hungry domain using distributed vector representations (Connectionist) that pass Weak but stumble on Strong Systematicity without tighter variable binding.',
    },
    applyInDebateOrTeaching:
      'Draw a 3-column table (Classical LOT | Connectionist PDP | Dynamical DST) and audit every new AI paper (Transformers, Mamba, Active Inference) across all 4 steps.',
  },
  wisdomOutline: [
    'PSSH stakes two distinct claims: *Sufficiency* (engineered discrete symbol machines can achieve general intelligence) and *Necessity* (human intelligence *must* be symbolic).',
    'Fodor\'s Mentalese is not inner English: it is an innate, unambiguous computational code needed to explain concept learning, Productivity, Systematicity, and Inferential Coherence.',
    'Haugeland\'s "syntactic engine driving a semantic engine" explains how neurons sensitive only to local physical shape can nonetheless preserve distal semantic truth.',
    'PDP connectionism wins content-addressability, soft constraint satisfaction, and graceful degradation via distributed weights—at the price of superposition crosstalk and catastrophic forgetting.',
    'Tim van Gelder\'s Watt Governor shifts the battleground from "symbols vs. weights" to *continuous coupled time* vs. *discrete algorithmic steps*.',
    'Clark & Toribio\'s representation-hungry boundary and Bechtel\'s Dynamic Mechanistic Explanation (DME) prevent dynamical extremism by anchoring differential models to real parts and offline stand-ins.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Tri-Paradigm Tradeoff (Precision vs. Fluidity vs. Coupling)',
        subfield: 'classical-lot-cognition',
        mechanics:
          'Classical LOT secures exact variable binding and systematicity yet stalls on holistic relevance and brittleness; PDP delivers fluid statistical generalization yet blurs role-filler structure; DST masters continuous real-time body-world coupling yet starves on counterfactual abstraction.',
        canonicalExamples: ['Fodor LOT vs. Rumelhart PDP', 'Fodor & Pylyshyn (1988) vs. Smolensky (1990)', 'van Gelder (1995) vs. Clark & Toribio (1994)'],
        recognitionCue: 'Any architectural debate where solving one paradigm\'s weakness immediately triggers another paradigm\'s classic bottleneck.',
        teachingHook: 'Three corners of the cognitive triangle: Syntax Precision (LOT), Statistical Fluidity (PDP), Real-Time Coupling (DST).',
        linkedConceptIds: [
          'language-of-thought-mentalese',
          'pdp-parallel-distributed-processing',
          'watt-governor-anti-computationalism',
        ],
      },
      {
        name: 'Necessity-vs-Sufficiency Split',
        subfield: 'classical-lot-cognition',
        mechanics:
          'Separates whether a mechanism *can* in principle generate intelligence/systematicity (Sufficiency) from whether biological minds *must* use that exact mechanism (Necessity).',
        canonicalExamples: ['Newell & Simon PSSH (both)', 'Turing universal simulation vs. biological mechanism', 'F&P systematicity necessity claim'],
        recognitionCue: 'Watch for critics disproving *Necessity* by building an alternative model, mistakenly claiming they refuted *Sufficiency*.',
        teachingHook: 'Showing birds fly without propellers disproves propeller *Necessity*, not propeller *Sufficiency*!',
        linkedConceptIds: ['physical-symbol-system-hypothesis', 'turing-machine-effective-computability'],
      },
      {
        name: 'Binding-Induced Interference vs. Dimensionality Cost',
        subfield: 'connectionism-neural-nets',
        mechanics:
          'Whenever distributed networks try to represent relational compositions, packing everything into one flat vector smears roles (crosstalk), whereas adding outer-product tensor dimensions or phase-slots restores binding at computational/capacity cost.',
        canonicalExamples: ['Flat PDP bag-of-features smearing', 'Smolensky TPR rank explosion', 'Hummel–Holyoak LISA 4-role working memory limit'],
        recognitionCue: 'Look for how an architecture separates "A above B" from "B above A" without corrupting either item.',
        teachingHook: 'Free superposition blurs roles; clean binding costs either extra vector axes (space) or oscillating cycles (time).',
        linkedConceptIds: [
          'fodor-pylyshyn-systematicity-dilemma',
          'tensor-product-variable-binding',
          'hummel-holyoak-dynamic-binding',
        ],
      },
      {
        name: 'Simulation-vs-Instantiation Fallacy',
        subfield: 'dynamical-systems-cognition',
        mechanics:
          'Confusing the fact that a digital Turing machine can *numerically simulate* a continuous dynamical equation (like a Watt governor or hurricane) with proving the physical system itself *is* a symbolic computational engine.',
        canonicalExamples: ['van Gelder (1995) vs. computationalists', 'Digital ODE solvers simulating Beer\'s CTRNNs', 'Simulating kidneys vs. being a kidney'],
        recognitionCue: 'Whenever someone says "We ran the dynamical model on a MacBook, so dynamics is just classical computation!"',
        teachingHook: 'Simulating rain on a supercomputer doesn\'t make the supercomputer wet—nor do clouds run Python.',
        linkedConceptIds: ['watt-governor-anti-computationalism', 'beer-ctrnn-minimal-cognition'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'ai-foundations-semantics',
        targetSuiteTitle: 'Turing Test, Chinese Room & Symbol Grounding',
        bridgeConcept: 'Syntactic Engines vs. Symbol Grounding',
        structuralParallel:
          'Fodor & Haugeland\'s syntactic-engine thesis sets up the exact target Searle attacks in the Chinese Room ("syntax ≠ semantics") and Harnad repairs via Symbol Grounding.',
        keyContrast:
          'Suite 04 focuses on *how syntactic, vector, and dynamical vehicles explain cognitive architecture*; Suite 10 asks whether *any formal computation can possess genuine semantic understanding*.',
        teachingBridge:
          'Pair Haugeland\'s "take care of the syntax and semantics takes care of itself" directly with Searle\'s Chinese Room counterattack.',
      },
      {
        targetSuiteId: 'ai-agency-agi-limits',
        targetSuiteTitle: 'AI Agency, World Models & AGI Limits',
        bridgeConcept: 'Frame Problem, Isotropy & OOD Generalization',
        structuralParallel:
          'McCarthy–Hayes\'s Frame Problem, Fodor\'s central isotropy, and Hadley/Lake–Baroni\'s OOD systematicity directly define modern bottlenecks for autonomous LLM agents and AGI.',
        keyContrast:
          'Suite 04 develops the philosophical and mathematical roots (1969–2023); Suite 12 assesses scaling, tool-use, planning horizons, and AGI impossibility arguments.',
        teachingBridge:
          'Show how an LLM agent failing a long-horizon Minecraft goal due to irrelevant inventory distractions is Dennett\'s R2D1 robot reborn.',
      },
      {
        targetSuiteId: 'neuro-consciousness-agency',
        targetSuiteTitle: 'NCC, Split-Brain, Memory & Neural Agency',
        bridgeConcept: 'Phase Synchrony, Attractor Landscapes & Neural Manifolds',
        structuralParallel:
          'Hummel & Holyoak\'s gamma phase-binding and Kelso/Bechtel\'s coupled oscillatory dynamics directly bridge theoretical connectionism/DST with empirical EEG/neural-manifold neuroscience.',
        keyContrast:
          'Suite 04 tracks the architectural theory of computation vs. dynamics; Suite 08 examines empirical neural correlates of consciousness, memory engrams, and motor readiness potentials.',
        teachingBridge:
          'Connect Kelso\'s HKB coordination dynamics directly to Schurger\'s stochastic-accumulator dynamical re-interpretation of Libet\'s readiness potential.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-pssh-sufficiency-only',
      trapName: 'PSSH Claims Only Artificial Sufficiency, Not Biological Necessity',
      subfield: 'classical-lot-cognition',
      severity: 'Classic',
      confusedPair: 'Weak AI / Engineering Sufficiency vs. Newell & Simon\'s Double Claim (Necessary AND Sufficient)',
      whySmartLearnersFallForIt:
        'Because Newell & Simon built AI programs like Logic Theorist and GPS, students recall only the engineering claim that computers can be intelligent.',
      exactDistinction:
        'The 1976 Physical Symbol System Hypothesis explicitly asserts *both* sufficiency (a PSS can display general intelligence) *and* necessity (any system capable of general intelligence—including humans—must be a PSS).',
      primarySourceDisproof: 'Newell & Simon (1976): "A physical symbol system has the *necessary and sufficient* means for general intelligent action."',
      quickDiagnosticTest: 'Look for the twin modal words: *necessary* (all intelligent minds are PSSs) AND *sufficient* (a PSS suffices for intelligence).',
      argueToExposeIt: 'Point out that connectionists and dynamicists attack *necessity* even before arguing about *sufficiency*.',
    },
    {
      id: 'dist-marr-levels-independent',
      trapName: 'Marr\'s Three Levels Are Completely Independent (Hardware Never Matters)',
      subfield: 'classical-lot-cognition',
      severity: 'Subtle',
      confusedPair: 'Relative Explanatory Autonomy vs. Total Implementational Irrelevance',
      whySmartLearnersFallForIt:
        'Marr is famously paired with Putnam\'s multiple realizability, making it sound as if neuroscience has zero relevance to cognitive algorithms.',
      exactDistinction:
        'Marr argued the Computational level is primary and each level admits multiple realizations below, *not* that hardware constraints are irrelevant: some algorithms (like massively parallel constraint satisfaction) are natural on slow wet neurons while failing real-time budgets on serial silicon.',
      primarySourceDisproof: 'David Marr, Vision (1982), Ch. 1; Patricia Churchland & Terrence Sejnowski, The Computational Brain (1992).',
      quickDiagnosticTest: 'Ask: "Does Marr forbid biological latency/wiring constraints from favoring one algorithm over another?" (No—only strict reductionism.)',
      argueToExposeIt: 'Note that neurons fire in ~milliseconds (the 100-step rule, Feldman & Ballard 1982), immediately ruling out algorithms requiring millions of serial steps for fast perception.',
    },
    {
      id: 'dist-backprop-brain-exact',
      trapName: 'Rumelhart & McClelland Claimed Biological Pyramidal Cells Implement Exact Backprop',
      subfield: 'connectionism-neural-nets',
      severity: 'Classic',
      confusedPair: 'Brain-Inspired PDP Framework vs. Literal Biological Weight-Transport Backpropagation',
      whySmartLearnersFallForIt:
        'PDP is billed as "brain-style" computing and popularized backpropagation in 1986, leading learners to assume Rumelhart et al. thought neurons pass exact transposed weight matrices backward.',
      exactDistinction:
        'Crick (1989) famously highlighted that standard backpropagation requires symmetric backward weight transport implausible in biological synapses; Rumelhart, Hinton & Williams (1986) viewed backprop primarily as a powerful credit-assignment learning algorithm for PDP models, while neuroscientists explored local approximations (predictive coding, equilibrium propagation).',
      primarySourceDisproof: 'Rumelhart, Hinton & Williams, Nature (1986); Francis Crick, "The Recent Excitement about Neural Networks", Nature 337 (1989).',
      quickDiagnosticTest: 'Check: Did Crick critique biological plausibility of weight transport while PDP defended distributed parallel representation broadly?',
      argueToExposeIt: 'Cite Lillicrap et al. (2016 feedback alignment / 2020) as modern attempts to bridge the biological credit-assignment gap Crick flagged.',
    },
    {
      id: 'dist-churchland-keeps-propositions',
      trapName: 'Churchland\'s State-Space Semantics Preserves Folk Beliefs as Exact Sentences',
      subfield: 'connectionism-neural-nets',
      severity: 'Subtle',
      confusedPair: 'Eliminative Neurocomputational Semantics vs. Fodorian Intentional Realism (RTM)',
      whySmartLearnersFallForIt:
        'Both talk about "meaning" and "representation," tempting students to merge Churchland\'s vector spaces with Fodor\'s Mentalese.',
      exactDistinction:
        'Churchland\'s state-space semantics is explicitly *anti-propositional* and *eliminativist*: fundamental cognition consists in continuous activation vectors and prototype manifolds, NOT language-like Mentalese sentences inside a Belief Box.',
      primarySourceDisproof: 'Paul Churchland, A Neurocomputational Perspective (1989), Chs. 1 & 9.',
      quickDiagnosticTest: 'Ask: "Does Churchland think beliefs are literal syntactic sentences stored in working memory?" (No—he argues folk psychology is false/obsolete.)',
      argueToExposeIt: 'Contrast Fodor ("Save folk psychology via Mentalese!") directly with Churchland ("Replace folk psychology with vector manifolds!").',
    },
    {
      id: 'dist-dynamicists-anti-brain',
      trapName: 'Dynamical Systems Cognitive Science Ignores the Brain Entirely',
      subfield: 'dynamical-systems-cognition',
      severity: 'Classic',
      confusedPair: 'Brain–Body–World Coupled Systems vs. "Brain-Free Behaviorism"',
      whySmartLearnersFallForIt:
        'Because van Gelder\'s Watt Governor lacks neurons and Chemero attacks internal representations, critics caricature dynamicists as neo-behaviorists ignoring neurobiology.',
      exactDistinction:
        'Dynamical cognitive scientists (Kelso, Beer, Thelen & Smith, Spivey, Bechtel) model neural populations (e.g., CTRNNs, dynamic cortical fields, oscillatory phase coupling) *as* continuous dynamical subsystems coupled to bodily sensors, muscles, and environmental affordances—rejecting *disembodied symbolic isolation*, not the brain.',
      primarySourceDisproof: 'Beer (1995/2003 CTRNNs); Thelen et al. (2001 neural motor-planning field); Kelso (1995 brain-behavior coordination).',
      quickDiagnosticTest: 'Check Beer\'s CTRNNs: those continuous differential equations literally model *coupled neurons*!',
      argueToExposeIt: 'Point out that neurodynamicists (Freeman, Kelso, Deco) apply dynamical systems directly to EEG/fMRI brain manifolds.',
    },
    {
      id: 'dist-clark-equals-chemero',
      trapName: 'Andy Clark Is a Radical Anti-Representationalist Like Anthony Chemero',
      subfield: 'dynamical-systems-cognition',
      severity: 'Lethal',
      confusedPair: 'Moderate Embodied / Action-Oriented Representationism (Clark) vs. Radical Anti-Representationalism (Chemero)',
      whySmartLearnersFallForIt:
        'Both Clark (*Being There*) and Chemero (*RECS*) champion embodied cognition, Gibsonian coupling, and dynamical systems.',
      exactDistinction:
        'While Clark celebrates embodied shortcuts and continuous reciprocal causation, Clark & Toribio (1994) and Clark (1997) explicitly *defend* internal representations (especially for *representation-hungry* offline/counterfactual tasks and later Predictive Processing generative models), whereas Chemero (2009) urges eliminating mental representations as explanatory posits.',
      primarySourceDisproof: 'Andy Clark & Josefa Toribio (1994); Andy Clark (1997), Ch. 8; Anthony Chemero (2009), Ch. 2–3.',
      quickDiagnosticTest: 'Ask: "Who coined *representation-hungry problems* to *limit* radical anti-representationalism?" (Andy Clark & Josefa Toribio!)',
      argueToExposeIt: 'Quote Chemero (2009) explicitly framing his *Radical* Embodied Cognitive Science in contrast to Clark\'s representation-friendly embodiment.',
    },
  ],
  questions: [
    // =========================================================================
    // SUBFIELD 1: classical-lot-cognition (Questions 1..20)
    // =========================================================================
    {
      id: 'mcq-04-001',
      number: 1,
      tier: 'Basic',
      subfield: 'classical-lot-cognition',
      topic: 'Physical Symbol System Hypothesis (PSSH)',
      sourceAnchor: 'Newell & Simon, "Computer Science as Empirical Inquiry" (1976)',
      stem: 'What exact dual claim does Newell and Simon\'s Physical Symbol System Hypothesis (PSSH) make regarding general intelligent action?',
      options: [
        'A physical symbol system has both the necessary and sufficient means for general intelligent action',
        'A physical symbol system is sufficient for artificial intelligence, though biological brains do not use symbols',
        'A physical symbol system is necessary for language, though insufficient without continuous differential equations',
        'A physical symbol system can only solve deductive logic puzzles unless connected to a biological body',
      ],
      correctIndex: 0,
      correctExplanation:
        'In their 1976 Turing Award lecture, Newell and Simon explicitly formulated the PSSH as a *necessary and sufficient* empirical law: engineered PSSs suffice for general intelligence (AI), and all intelligent biological systems must also instantiate a PSS (cognitive science).',
      teachingTakeaway: 'Remember both modal claims of PSSH: Necessary (biological minds too) AND Sufficient (silicon computers can think).',
      distractorAnalysis: {
        1: {
          trapName: 'Sufficiency-Only Truncation',
          whyTempting: 'Many modern engineers accept AI symbol-sufficiency while staying agnostic on biology.',
          refutation: 'Newell & Simon explicitly committed cognitive science to *necessity* as well.',
        },
        2: {
          trapName: 'Dynamicist Compromise',
          whyTempting: 'Sounds balanced between symbols and dynamics.',
          refutation: 'PSSH predates van Gelder\'s dynamical turn and insists symbols are *sufficient* on their own.',
        },
        3: {
          trapName: 'Embodied Rejection',
          whyTempting: 'Reflects Dreyfus\'s or Chemero\'s critique of PSSH.',
          refutation: 'That is the anti-PSSH objection, not Newell & Simon\'s thesis.',
        },
      },
    },
    {
      id: 'mcq-04-002',
      number: 2,
      tier: 'Basic',
      subfield: 'classical-lot-cognition',
      topic: 'Language of Thought (Mentalese) vs. Natural Language',
      sourceAnchor: 'Jerry Fodor, The Language of Thought (1975), Ch. 2',
      stem: 'Why does Jerry Fodor argue that the Language of Thought (Mentalese) CANNOT simply be the spoken natural language (e.g., English) learned in childhood?',
      options: [
        'Because natural languages lack recursive grammar rules',
        'Because learning a first natural language requires formulating and testing truth-condition hypotheses in an already existing representational medium',
        'Because natural language words have zero semantic content until translated into neural firing frequencies',
        'Because only adult humans possess spoken language, whereas non-human animals lack all mental representations',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor\'s 1975 language-learning argument holds that learning what a word like "chair" or "rabbit" means is a process of hypothesis formation and confirmation—which already presupposes an internal representational language rich enough to express those hypotheses prior to acquiring English.',
      teachingTakeaway: 'You cannot learn your *very first* language by guessing hypotheses unless you already think in an unlearned inner code (Mentalese).',
      distractorAnalysis: {
        0: {
          trapName: 'Chomsky Reversal',
          whyTempting: 'Mentions recursive grammar.',
          refutation: 'Natural languages famously *do* have recursive grammar.',
        },
        2: {
          trapName: 'Anti-Semantic Neural Reduction',
          whyTempting: 'Mixes neurophilosophy jargon with Fodor.',
          refutation: 'Fodor is an intentional realist who rejects reducing Mentalese semantics away.',
        },
        3: {
          trapName: 'Animal Mentality Reversal',
          whyTempting: 'Starts with a true premise about adult speech.',
          refutation: 'Fodor argues pre-verbal infants and animals *do* possess Mentalese representations.',
        },
      },
    },
    {
      id: 'mcq-04-003',
      number: 3,
      tier: 'Basic',
      subfield: 'classical-lot-cognition',
      topic: 'Turing Machines & Effective Computability',
      sourceAnchor: 'Alan Turing, "On Computable Numbers" (1936)',
      stem: 'What architectural feature makes a Universal Turing Machine (UTM) pivotal to the conceptual foundations of Classical Cognitive Science?',
      options: [
        'It eliminates the need for discrete symbols by computing directly over continuous analog voltages',
        'It treats transition rules as encodable data on the same tape, enabling one fixed physical machine to simulate any computable symbolic procedure',
        'It proves mathematically that the human cerebral cortex operates with an infinite supply of biological memory',
        'It resolves the Frame Problem by automatically discarding irrelevant tape cells during heuristic search',
      ],
      correctIndex: 1,
      correctExplanation:
        'A Universal Turing Machine stores the description of any target Turing machine\'s transition table right alongside inputs on the tape—proving that one general-purpose physical architecture can execute arbitrary stored symbolic algorithms (the stored-program foundation of functionalist CTM).',
      teachingTakeaway: 'UTM = stored rules + data on one discrete tape → one fixed hardware can run any cognitive algorithm.',
      distractorAnalysis: {
        0: {
          trapName: 'Analog Confusion',
          whyTempting: 'Some later physicists studied analog machines.',
          refutation: 'Turing machines are strictly discrete symbol-and-step automata.',
        },
        2: {
          trapName: 'Literal Infinite-Tape Fallacy',
          whyTempting: 'Turing machines assume unbounded tape mathematically.',
          refutation: 'Mathematical idealization of tape length does not prove biological brains are physically infinite.',
        },
        3: {
          trapName: 'Frame Problem Anachronism',
          whyTempting: 'Links Turing to later AI problems.',
          refutation: 'Turing (1936) addresses mathematical decidability, not McCarthy–Hayes\'s 1969 Frame Problem.',
        },
      },
    },
    {
      id: 'mcq-04-004',
      number: 4,
      tier: 'Basic',
      subfield: 'classical-lot-cognition',
      topic: 'Marr\'s Three Levels of Analysis',
      sourceAnchor: 'David Marr, Vision (1982), Ch. 1',
      stem: 'According to David Marr, asking "What specific data structures (e.g., Arabic numerals vs. binary) and step-by-step transformations does this visual module use?" targets which level of analysis?',
      options: [
        'The Computational level',
        'The Implementational (hardware) level',
        'The Representational and Algorithmic level',
        'The Ecological affordance level',
      ],
      correctIndex: 2,
      correctExplanation:
        'Marr\'s Level 2 (Representation & Algorithm) specifies *how* a Level 1 Computational goal (what function is computed and why) is executed—choosing concrete representational formats (Arabic vs. Roman numerals) and step-by-step transformation procedures prior to Level 3 physical hardware.',
      teachingTakeaway: 'L1 = What problem & Why; L2 = Format & Recipe (Algorithm); L3 = Neurons/Silicon.',
      distractorAnalysis: {
        0: {
          trapName: 'Level 1 vs. Level 2 Blur',
          whyTempting: '"Computational" sounds like code and algorithms in everyday English.',
          refutation: 'In Marr\'s strict taxonomy, Level 1 ("Computational Theory") specifies the *goal/mapping and ecological constraints*, while Level 2 specifies representations and algorithms.',
        },
        1: {
          trapName: 'Hardware Collapse',
          whyTempting: 'Binary representations run on silicon.',
          refutation: 'Binary vs. Arabic notation is an algorithmic representation choice independent of whether vacuum tubes, silicon, or neurons realize it.',
        },
        3: {
          trapName: 'Gibsonian Substitution',
          whyTempting: 'Marr admired Gibson\'s focus on environmental invariants.',
          refutation: 'Gibson\'s ecological invariants influenced Marr\'s Level 1 constraints, not his Level 2 representation terminology.',
        },
      },
    },
    {
      id: 'mcq-04-005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'classical-lot-cognition',
      topic: 'Syntactic Engine Driving a Semantic Engine',
      sourceAnchor: 'John Haugeland, "Semantic Engines" (1981); Fodor, Psychosemantics (1987)',
      stem: 'How does Classical Computationalism explain the puzzle of how mindless physical neural transitions can respect logical truth and semantic meaning without invoking an inner homunculus?',
      options: [
        'Brain circuits directly sense Platonic truth-values at a distance via quantum entanglement',
        'Causal transitions respond exclusively to local syntactic shapes of symbols, while formal rules are structured so semantic truth is preserved along those transitions',
        'Every neuron stores a miniature conscious interpreter that reads the English definitions of Mentalese words',
        'Semantic meaning is eliminated entirely so thoughts have neither truth-conditions nor aboutness',
      ],
      correctIndex: 1,
      correctExplanation:
        'Haugeland and Fodor resolve how physics tracks meaning: causal mechanics need only detect *local syntactic form* (just as logic proof-checkers match symbol shapes), while soundness/design guarantees that formal syntactic derivations mirror semantic entailment ("a syntactic engine driving a semantic engine").',
      teachingTakeaway: 'Causation sees only local shape; formal design makes truth ride reliably on shape.',
      distractorAnalysis: {
        0: {
          trapName: 'Non-Local Magic Trap',
          whyTempting: 'Highlights that meaning is distal.',
          refutation: 'CTM is built specifically to avoid spooky non-local causal sensitivity to meanings.',
        },
        2: {
          trapName: 'Homunculus Regress',
          whyTempting: 'Mentions "understanding definitions."',
          refutation: 'CTM\'s entire point is to *discharge* the homunculus via blind syntactic operations.',
        },
        3: {
          trapName: 'Eliminativist Confusion',
          whyTempting: 'Confuses syntactic formality with anti-semantics.',
          refutation: 'Fodor is a staunch Intentional Realist: Mentalese symbols genuinely *have* truth-conditions and semantic content.',
        },
      },
    },
    {
      id: 'mcq-04-006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'classical-lot-cognition',
      topic: 'Systematicity vs. Productivity',
      sourceAnchor: 'Fodor & Pylyshyn, Cognition 28 (1988)',
      stem: 'Why do Fodor and Pylyshyn regard *Systematicity* as dialectically even more damaging to anti-combinatorial models than *Productivity*?',
      options: [
        'Because Productivity only applies to mathematics, whereas Systematicity applies to visual perception only',
        'Because critics can dismiss infinite Productivity as a competence idealization undermined by finite memory, whereas Systematicity holds robustly across simple finite sentences like "John loves Mary" ↔ "Mary loves John"',
        'Because Systematicity proves that humans cannot learn new words after age five',
        'Because Productivity requires connectionist weights, whereas Systematicity requires Turing tapes',
      ],
      correctIndex: 1,
      correctExplanation:
        'A connectionist or behaviorist might wave away unbounded Productivity by noting finite brains have finite memory limits. Systematicity, however, appears immediately in tiny 3-word relational symmetries—making it inexplicable without combinatorial constituent structure even for finite thinkers.',
      teachingTakeaway: 'You can dodge infinity via memory caps, but you can\'t dodge "John loves Mary" ↔ "Mary loves John."',
      distractorAnalysis: {
        0: {
          trapName: 'Domain Restriction Error',
          whyTempting: 'Links systematicity to vision.',
          refutation: 'Both Productivity and Systematicity centrally target propositional thought and natural language.',
        },
        2: {
          trapName: 'Critical Period Confabulation',
          whyTempting: 'Confuses Fodor with Lenneberg.',
          refutation: 'Systematicity is about combinatorial structure at any age, not critical-period vocabulary limits.',
        },
        3: {
          trapName: 'Inverted Architecture Claim',
          whyTempting: 'Scrambles technical terms.',
          refutation: 'Both Productivity and Systematicity are offered by F&P as arguments *against* unstructured connectionism and *for* classical combinatorial syntax.',
        },
      },
    },
    {
      id: 'mcq-04-007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'classical-lot-cognition',
      topic: 'Inferential Coherence',
      sourceAnchor: 'Fodor & Pylyshyn, Cognition 28 (1988)',
      stem: 'Which cognitive phenomenon illustrates Fodor and Pylyshyn\'s concept of *Inferential Coherence*?',
      options: [
        'A speaker immediately pronouncing an irregular past-tense verb like "went" faster than "walked"',
        'A thinker disposed to infer P from "P ∧ Q" being equally disposed to infer P from "P ∧ Q ∧ R" regardless of what novel propositions P, Q, and R express',
        'A bilingual speaker switching effortlessly between Spanish and French mid-sentence',
        'An infant reaching repeatedly toward a toy\'s previous hiding spot after a 3-second delay',
      ],
      correctIndex: 1,
      correctExplanation:
        'Inferential Coherence captures the fact that logical inference patterns (such as conjunction elimination) generalize uniformly across arbitrary novel contents sharing the same syntactic skeleton—demonstrating that reasoning rules operate over syntactic structure.',
      teachingTakeaway: 'Inferential Coherence = logical rules apply uniformly across arbitrary vocabulary whenever syntactic form matches.',
      distractorAnalysis: {
        0: {
          trapName: 'PDP Past-Tense Crossover',
          whyTempting: 'Irregular verb retrieval is a famous connectionist debate topic.',
          refutation: 'Lexical frequency speed does not test structure-sensitive logical inference.',
        },
        2: {
          trapName: 'Code-Switching Distractor',
          whyTempting: 'Touches language mixing.',
          refutation: 'Bilingual switching does not isolate formal logical inference rules.',
        },
        3: {
          trapName: 'Dynamical A-not-B Crossover',
          whyTempting: 'Another famous developmental finding in this suite.',
          refutation: 'A-not-B perseveration is a sensorimotor dynamics phenomenon (Thelen & Smith).',
        },
      },
    },
    {
      id: 'mcq-04-008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'classical-lot-cognition',
      topic: 'Representational Theory of Mind (RTM) & Propositional Attitudes',
      sourceAnchor: 'Jerry Fodor, Psychosemantics (1987)',
      stem: 'In Fodor\'s Representational Theory of Mind (RTM), how does believing "It will snow" differ from desiring "It will snow"?',
      options: [
        'They involve completely unrelated neural structures with zero shared Mentalese expression',
        'Both attitudes stand in distinct computational/functional relations ("Belief Box" vs. "Desire Box") to tokens of the *same* Mentalese sentence meaning *it will snow*',
        'Believing is an internal physical sentence, whereas desiring is an immaterial Cartesian sensation',
        'Believing uses Classical LOT, whereas desiring uses non-representational dynamical attractors',
      ],
      correctIndex: 1,
      correctExplanation:
        'RTM cleanly accounts for shared semantic content across different psychological attitudes by factoring an attitude into two components: the *Mentalese representation* (carrying semantic content P) and the *computational/functional relation* to it (belief-role vs. desire-role).',
      teachingTakeaway: 'Same Mentalese sentence P, different computational Boxes (Belief vs. Desire).',
      distractorAnalysis: {
        0: {
          trapName: 'Content-Sharing Erasure',
          whyTempting: 'Beliefs and desires clearly cause different behaviors.',
          refutation: 'Separating them completely makes it mysterious why believing *P* satisfies a desire for *P*.',
        },
        2: {
          trapName: 'Dualist Split',
          whyTempting: 'Desires feel visceral.',
          refutation: 'Fodor is a physicalist functionalist about computational relations, not a Cartesian dualist.',
        },
        3: {
          trapName: 'Hybrid Anachronism',
          whyTempting: 'Sounds like a modern compromise.',
          refutation: 'Fodor\'s RTM models *all* propositional attitudes uniformly via Mentalese relations.',
        },
      },
    },
    {
      id: 'mcq-04-009',
      number: 9,
      tier: 'Advanced',
      subfield: 'classical-lot-cognition',
      topic: 'Pylyshyn\'s Cognitive Penetrability Criterion',
      sourceAnchor: 'Zenon Pylyshyn, Computation and Cognition (1984); BBS (1999)',
      stem: 'How did Zenon Pylyshyn deploy *cognitive penetrability* to distinguish fixed cognitive architecture from represented knowledge in the Imagery Debate?',
      options: [
        'He showed that if varying a subject\'s beliefs or expectations rationally alters a response curve (like mental map-scanning times), the process reflects tacit knowledge rather than fixed pictorial architecture',
        'He proved that visual illusions vanish instantly once you tell subjects the lines are equal in length',
        'He argued that every cortical synapse is directly penetrable by conscious verbal commands',
        'He claimed that fixed architecture can only be identified using single-cell recordings in macaque V1',
      ],
      correctIndex: 0,
      correctExplanation:
        'Pylyshyn argued that genuine architectural primitives (like early visual edge detection or the Müller-Lyer mechanism) are *cognitively impenetrable* to background beliefs. Conversely, if mental scanning times shift when subjects believe imagined weights or rules differ, that rational sensitivity diagnoses tacit knowledge/algorithm, not fixed spatial-array hardware.',
      teachingTakeaway: 'Rational sensitivity to changed beliefs = Content/Algorithm (penetrable); stubborn invariance = Fixed Architecture.',
      distractorAnalysis: {
        1: {
          trapName: 'Illusion Reversal',
          whyTempting: 'Mentions famous optical illusions.',
          refutation: 'Optical illusions famously *persist* despite knowing the truth—proving early vision\'s *impenetrability*!',
        },
        2: {
          trapName: 'Universal Penetrability Error',
          whyTempting: 'Sounds like extreme top-down cognitive penetration.',
          refutation: 'Pylyshyn is famous for *defending* architectural impenetrability of early vision.',
        },
        3: {
          trapName: 'Neuro-Reductionist Restriction',
          whyTempting: 'Links architecture to neurophysiology.',
          refutation: 'Cognitive penetrability is specifically a *behavioral-functional* diagnostic test at the cognitive level.',
        },
      },
    },
    {
      id: 'mcq-04-010',
      number: 10,
      tier: 'Advanced',
      subfield: 'classical-lot-cognition',
      topic: 'McCarthy–Hayes Logical Frame Problem vs. Dennett\'s R2D1',
      sourceAnchor: 'McCarthy & Hayes (1969); Dennett, "Cognitive Wheels" (1984)',
      stem: 'In Daniel Dennett\'s "Cognitive Wheels" allegory, why did adding an explicit meta-rule "ignore all irrelevant side-effects" fail to rescue robot R2D1 from the ticking bomb?',
      options: [
        'Because R2D1 lacked motorized wheels capable of pulling the wagon quickly',
        'Because to decide *which* consequences to ignore, R2D1 still had to derive and inspect every candidate consequence in its database to verify irrelevance',
        'Because R2D1 was built as a connectionist network that suffered catastrophic forgetting midway through the room',
        'Because McCarthy & Hayes proved no physical computer can execute conditional IF-THEN statements',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dennett\'s R2D1 illustrates why tagging facts "irrelevant" inside a deductive database fails: a system that must examine every derived proposition to check whether it falls under the "ignore" rule still expends time proportional to its entire sprawling knowledge base while the bomb ticks down.',
      teachingTakeaway: 'Checking everything in order to ignore 99.9% of it still loses the race against real time.',
      distractorAnalysis: {
        0: {
          trapName: 'Mechanical Literalism',
          whyTempting: 'The essay is literally titled "Cognitive Wheels."',
          refutation: '"Cognitive wheels" is Dennett\'s metaphor for biological plausibility vs. reinventing computational heuristics.',
        },
        2: {
          trapName: 'Architecture Swap',
          whyTempting: 'Catastrophic forgetting is a real flaw in this suite.',
          refutation: 'R1, R1D1, and R2D1 are explicitly classical logicist/deductive robots.',
        },
        3: {
          trapName: 'Absurd Impossibility Claim',
          whyTempting: 'Exaggerates the formal result.',
          refutation: 'McCarthy & Hayes (1969) formulated the *frame axiom* problem in situation calculus, not an impossibility theorem for IF-THEN code.',
        },
      },
    },
    {
      id: 'mcq-04-011',
      number: 11,
      tier: 'Advanced',
      subfield: 'classical-lot-cognition',
      topic: 'Logical Persistence vs. Epistemological Relevance',
      sourceAnchor: 'McCarthy & Hayes (1969); Shanahan (1997); Dennett (1984)',
      stem: 'Why do philosophers of cognitive science insist that solving the *technical* Frame Problem with STRIPS or successor-state axioms in closed worlds does NOT solve Dennett\'s broader epistemological Frame Problem?',
      options: [
        'Because STRIPS planners cannot update more than three blocks at a time',
        'Because successor-state axioms presuppose a designer has already bounded the relevant domain predicates, whereas open-ended agents must determine in real time *which* novel facts matter at all',
        'Because predicate logic cannot represent spatial positions on a grid',
        'Because STRIPS relies on continuous differential equations rather than discrete symbols',
      ],
      correctIndex: 1,
      correctExplanation:
        'In closed toy microworlds (e.g., Blocks World), pre-listing relevant fluents lets successor-state axioms specify non-change compactly. Yet in open natural environments, deciding *which* background knowledge suddenly bears on an unexpected situation remains the unsolved epistemological relevance bottleneck.',
      teachingTakeaway: 'Closed-world persistence axioms ≠ open-world relevance screening.',
      distractorAnalysis: {
        0: {
          trapName: 'Arbitrary Size Cap Myth',
          whyTempting: 'Blocks World demos often use 3–5 blocks.',
          refutation: 'STRIPS handles far more than three blocks; its limit is open-world relevance, not block count.',
        },
        2: {
          trapName: 'Expressive Deficit Error',
          whyTempting: 'Some spatial nuances are continuous.',
          refutation: 'First-order predicate logic easily expresses discrete grid coordinates.',
        },
        3: {
          trapName: 'Paradigm Mismatch',
          whyTempting: 'Mixes dynamics into STRIPS.',
          refutation: 'STRIPS is a canonical *classical symbolic* planner.',
        },
      },
    },
    {
      id: 'mcq-04-012',
      number: 12,
      tier: 'Expert',
      subfield: 'classical-lot-cognition',
      topic: 'Fodor\'s Isotropy & Quinean Holism',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), Part IV',
      stem: 'In Jerry Fodor\'s diagnosis of central belief fixation, what is the crucial difference between *isotropy* and *Quineanism*?',
      options: [
        'Isotropy describes sensory modules, whereas Quineanism describes spinal reflexes',
        'Isotropy means *any* belief anywhere in memory can become evidentially relevant to confirming a hypothesis; Quineanism means epistemic properties like simplicity and conservatism depend globally on the *entire* belief system',
        'Isotropy refers to neural firing symmetry, whereas Quineanism refers to innate Mentalese grammar',
        'Isotropy applies only to deductive proofs, whereas Quineanism applies only to visual illusions',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor distinguishes two twin faces of central abductive holism: *isotropy* (confirmation flows freely across arbitrary domain boundaries—botany can bear on astrophysics or law) and *Quineanism* (the degree of confirmation/simplicity of a hypothesis is a global function of the entire web of belief). Both defeat strictly *local* syntactic rules.',
      teachingTakeaway: 'Isotropy = unrestricted cross-domain relevance; Quineanism = whole-system confirmation holism.',
      distractorAnalysis: {
        0: {
          trapName: 'Module Reversal',
          whyTempting: 'Fodor wrote extensively on modules in Parts I–III.',
          refutation: 'In Part IV, Fodor defines central systems *against* encapsulated modules precisely via isotropy and Quineanism.',
        },
        2: {
          trapName: 'Etymological Guess',
          whyTempting: '"Iso-" sounds like symmetry.',
          refutation: 'Fodor\'s technical epistemic usage derives from confirmation theory, not geometric firing symmetry.',
        },
        3: {
          trapName: 'Deductive Misplacement',
          whyTempting: 'Both appear in philosophy of logic.',
          refutation: 'Fodor explicitly restricts isotropy and Quineanism to *non-demonstrative* (abductive/inductive) central inference.',
        },
      },
    },
    {
      id: 'mcq-04-013',
      number: 13,
      tier: 'Expert',
      subfield: 'classical-lot-cognition',
      topic: 'Fodor vs. Massive Modularity',
      sourceAnchor: 'Jerry Fodor, The Mind Doesn\'t Work That Way (2000)',
      stem: 'Why did Jerry Fodor—the author of *The Modularity of Mind* (1983)—fiercely attack evolutionary psychologists\' "Massive Modularity" thesis in 2000?',
      options: [
        'Because he abandoned Classical Computationalism entirely in favor of Chemero\'s Radical Embodied Cognition',
        'Because if cognition consisted solely of hundreds of encapsulated domain-specific modules, selecting *which* module applies to a novel cross-domain input would reintroduce an unencapsulated global switchboard',
        'Because Fodor argued that even early color vision and syntax parsing are completely unencapsulated',
        'Because evolutionary selection cannot produce innate mental structures',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *The Mind Doesn\'t Work That Way* (2000), Fodor argued that Massive Modularity (Pinker, Sperber, Carruthers) hides an "input-routing regress": deciding which domain-specific module should process an ambiguous real-world scene cannot itself be done inside a single narrow module without risking global context blindness.',
      teachingTakeaway: 'Fodor loves *peripheral* modularity precisely because *central* non-modular relevance is too isotropic for modules.',
      distractorAnalysis: {
        0: {
          trapName: 'Dynamicist Conversion Myth',
          whyTempting: 'Fodor is pessimistic about CTM\'s completeness in 2000.',
          refutation: 'Fodor never endorsed Chemero or anti-representational dynamics; he defended LOT while admitting central abduction remains mysterious.',
        },
        2: {
          trapName: '1983 Self-Contradiction Error',
          whyTempting: 'Sounds like a sweeping retraction.',
          refutation: 'Fodor *maintained* that peripheral perceptual and linguistic input systems are modular.',
        },
        3: {
          trapName: 'Anti-Nativist Caricature',
          whyTempting: 'Evolutionary psychology emphasizes nativism.',
          refutation: 'Fodor is himself one of cognitive science\'s fiercest *nativists* (about Mentalese concepts)!',
        },
      },
    },
    {
      id: 'mcq-04-014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'classical-lot-cognition',
      topic: 'Fodor\'s Concept Compositionality ("Pet Fish")',
      sourceAnchor: 'Jerry Fodor, Concepts (1998) & LOT 2 (2008)',
      stem: 'How does Fodor use the phrase "pet fish" to argue that concepts must compose via classical Mentalese structure rather than prototype similarity?',
      options: [
        'Because humans have no mental prototype for "pet" or "fish"',
        'Because a prototypical "pet fish" (a guppy) is neither a prototypical pet (dog/cat) nor a prototypical fish (trout/salmon), proving conceptual composition tracks truth-conditional intersection rather than prototype blending',
        'Because "pet fish" is an ungrammatical phrase in natural English',
        'Because connectionist networks cannot output the word "guppy" under any training schedule',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor and Lepore argue that prototypes do *not* compose: the prototype of "pet" (furry, cuddly dog) and the prototype of "fish" (silver, edible trout) do not average into a guppy in a bowl—whereas classical semantic composition ("x is a pet AND x is a fish") gets "pet fish" right immediately.',
      teachingTakeaway: 'Prototypes don\'t compose cleanly ("pet" + "fish" ≠ guppy); truth-conditional Mentalese predicates do.',
      distractorAnalysis: {
        0: {
          trapName: 'Prototype Denial',
          whyTempting: 'Fodor attacks Prototype Theory.',
          refutation: 'Fodor grants people *have* prototypes as heuristic recognition aids; he denies prototypes *are* concepts.',
        },
        2: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'Uses syntactic phrasing.',
          refutation: '"Pet fish" is a completely standard compound noun phrase.',
        },
        3: {
          trapName: 'Toy Impossibility Claim',
          whyTempting: 'Conflates conceptual compositionality with lookup ability.',
          refutation: 'Any trained network can output "guppy" if taught; the puzzle is systematic *unseen* composition.',
        },
      },
    },
    {
      id: 'mcq-04-015',
      number: 15,
      tier: 'Advanced',
      subfield: 'classical-lot-cognition',
      topic: 'Concatenative Syntax & Constituent Structure',
      sourceAnchor: 'Fodor & Pylyshyn (1988); Tim van Gelder, Cognitive Science 14 (1990)',
      stem: 'What strictly distinguishes *concatenative* compositionality in Classical LOT from broader notions of compositionality?',
      options: [
        'Concatenative expressions contain literal, spatially or structurally preserved tokens of their constituent parts inside the compound expression',
        'Concatenative expressions require continuous real-valued differential equations to bind nouns to verbs',
        'Concatenative expressions only operate on spoken audio waveforms rather than written text or neural patterns',
        'Concatenative expressions cannot embed clauses inside larger sentences',
      ],
      correctIndex: 0,
      correctExplanation:
        'As Tim van Gelder (1990) clarified, classical concatenative compositionality preserves recognizable, intact physical tokens of constituent expressions (e.g., "JOHN" and "MARY" sitting in distinct tree addresses inside "[JOHN [LOVES MARY]]"), whereas functional compositionality can compress constituents holistically into continuous vectors.',
      teachingTakeaway: 'Concatenative = literal constituent tokens sit intact inside the compound structure.',
      distractorAnalysis: {
        1: {
          trapName: 'Dynamical Swap',
          whyTempting: 'Differential equations appear in DST.',
          refutation: 'Differential equations characterize non-concatenative dynamical models, not classical syntax.',
        },
        2: {
          trapName: 'Speech Modality Error',
          whyTempting: '"Concatenation" sounds like chaining spoken phonemes.',
          refutation: 'In philosophy of cognitive science, concatenation refers to formal symbolic adjacency/pointer containment.',
        },
        3: {
          trapName: 'Recursion Reversal',
          whyTempting: 'Tests whether learners know recursion.',
          refutation: 'Concatenative phrase-structure syntax is the canonical vehicle *for* recursive clause embedding.',
        },
      },
    },
    {
      id: 'mcq-04-016',
      number: 16,
      tier: 'Basic',
      subfield: 'classical-lot-cognition',
      topic: 'Church–Turing Thesis vs. Empirical CTM',
      sourceAnchor: 'Alan Turing (1936); Tim van Gelder (1995); Gualtiero Piccinini (2015)',
      stem: 'Why does the fact that a Turing machine can accurately *simulate* any continuous brain model fail to prove that the brain *is* a Classical symbolic computer?',
      options: [
        'Because Turing machines cannot simulate nonlinear differential equations to arbitrary precision',
        'Because computational *simulability* of a physical system\'s input-output curve does not entail that the physical system causally operates by manipulating discrete syntactic symbols',
        'Because the Church–Turing thesis applies only to quantum computers built after 1990',
        'Because biological neurons operate faster than the speed of light',
      ],
      correctIndex: 1,
      correctExplanation:
        'Simulating a thunderstorm or Watt governor numerically on a digital computer does not turn clouds or flyballs into symbol-manipulating Turing engines. Classical CTM is a strong empirical claim about *how physical brain states causally compute*, not merely whether their behavior can be approximated in Python.',
      teachingTakeaway: 'Computational *simulation of* X ≠ X *being* a symbolic computation.',
      distractorAnalysis: {
        0: {
          trapName: 'Approximation Error',
          whyTempting: 'Continuous equations use real numbers.',
          refutation: 'Digital machines routinely approximate continuous ODEs to arbitrary finite precision.',
        },
        2: {
          trapName: 'Quantum Anachronism',
          whyTempting: 'Quantum computing is often mentioned near Church–Turing.',
          refutation: 'Church–Turing (1936) deals with classical effective computability, long predating quantum computing.',
        },
        3: {
          trapName: 'Relativity Violation',
          whyTempting: 'Clearly false physics distraction.',
          refutation: 'Axonal conduction is ~1–120 m/s, vastly slower than light.',
        },
      },
    },
    {
      id: 'mcq-04-017',
      number: 17,
      tier: 'Expert',
      subfield: 'classical-lot-cognition',
      topic: 'SCAN Benchmark & Out-of-Distribution (OOD) Systematicity',
      sourceAnchor: 'Brenden Lake & Marco Baroni, ICML (2018) & Nature (2023)',
      stem: 'What did Lake and Baroni\'s (2018) SCAN benchmark reveal when evaluating standard recurrent/seq2seq neural networks against Fodor and Pylyshyn\'s systematicity criteria?',
      options: [
        'Standard seq2seq neural nets achieved 100% accuracy on unseen compositional combinations like "jump twice" after seeing "jump" and "walk twice"',
        'While excelling on random in-distribution splits, standard neural nets suffered severe collapses on systematic OOD recombination splits (e.g., training "jump" alone while withholding "jump twice" or "jump around right")',
        'Seq2seq models passed Strong Systematicity immediately but failed basic word memorization',
        'SCAN proved that Transformers have zero ability to learn natural-language syntax even in-distribution',
      ],
      correctIndex: 1,
      correctExplanation:
        'SCAN demonstrated a sharp dissociation: standard seq2seq architectures hit ~99% accuracy when test commands shared random training structure, yet collapsed below 2–20% when forced to systematically recombine a trained primitive ("jump") with compositional modifiers ("twice", "around right") withheld during training.',
      teachingTakeaway: 'High in-distribution accuracy masks compositional fragility on withheld OOD recombination splits.',
      distractorAnalysis: {
        0: {
          trapName: 'Success Inversion',
          whyTempting: 'Modern LLMs often get simple "jump twice" prompts right via pretraining.',
          refutation: 'In Lake & Baroni\'s controlled 2018 SCAN splits, vanilla seq2seq models famously failed "add_prim(jump)" systematically.',
        },
        2: {
          trapName: 'Memorization Reversal',
          whyTempting: 'Flips the pattern.',
          refutation: 'Neural nets excelled at memorization/in-distribution and failed Strong OOD recombination.',
        },
        3: {
          trapName: 'Over-Broad Negation',
          whyTempting: 'Exaggerates SCAN\'s scope.',
          refutation: 'SCAN (2018) tested RNN/seq2seq baselines and specifically isolated *OOD compositional splits*, not in-distribution grammar.',
        },
      },
    },
    {
      id: 'mcq-04-018',
      number: 18,
      tier: 'Expert',
      subfield: 'classical-lot-cognition',
      topic: 'Meta-Learning for Compositionality (MLC) vs. Innate LOT',
      sourceAnchor: 'Brenden Lake & Marco Baroni, "Human-like Systematic Generalization Through a Meta-learning Neural Network", Nature (2023)',
      stem: 'How does Lake and Baroni\'s (Nature, 2023) Meta-Learning for Compositionality (MLC) reshape the classic 1988 Fodor–Connectionism debate?',
      options: [
        'It proves Transformers can *never* achieve human-like systematicity without hard-coded LISP trees',
        'It shows a standard Transformer *without* hard-coded symbolic rules can acquire human-like OOD systematicity—provided it is meta-trained across structured compositional tasks rather than static next-token prediction',
        'It abandons backpropagation entirely in favor of Watt\'s centrifugal governor',
        'It shows humans fail systematicity tests whenever tested on novel nonsense words',
      ],
      correctIndex: 1,
      correctExplanation:
        'MLC demonstrated that meta-learning across a stream of dynamic algebraic episodes induces genuine systematic OOD generalization inside a generic Transformer—challenging Fodor & Pylyshyn\'s claim that systematicity requires hardwired classical symbol architecture, while conceding that plain statistical training alone doesn\'t suffice.',
      teachingTakeaway: 'MLC (2023): Systematicity doesn\'t require hardwired LISP syntax, but it DOES require compositional meta-learning pressure.',
      distractorAnalysis: {
        0: {
          trapName: 'Static Dogma Trap',
          whyTempting: 'Reflects Gary Marcus\'s skeptical stance rather than Lake & Baroni (2023).',
          refutation: 'Lake & Baroni (2023) explicitly achieved human-level systematicity in a neural Transformer via MLC.',
        },
        2: {
          trapName: 'Paradigm Mix-Up',
          whyTempting: 'Connects to Subfield 3.',
          refutation: 'MLC uses standard deep-learning Transformer sequence optimization.',
        },
        3: {
          trapName: 'Empirical Reversal',
          whyTempting: 'Human controls were tested in the 2023 paper.',
          refutation: 'Human participants showed strong systematic generalization—and even shared human-like error biases with MLC!',
        },
      },
    },
    {
      id: 'mcq-04-019',
      number: 19,
      tier: 'Expert',
      subfield: 'classical-lot-cognition',
      topic: 'Multi-Step Compositional Depth in Transformers',
      sourceAnchor: 'Nouha Dziri et al., "Faith and Fate: Limits of Transformers on Compositionality", NeurIPS (2023)',
      stem: 'In Dziri et al.\'s (2023) "Faith and Fate" study of multi-step compositional tasks (e.g., multi-digit multiplication, dynamic programming), why do autoregressive Transformers degrade sharply as compositional tree depth increases?',
      options: [
        'Because Transformers lack floating-point weights capable of representing numbers above 100',
        'Because Transformers tend to rely on linearized subgraph pattern matching rather than learning true generalizable recursive algorithms, causing errors to compound exponentially with step depth',
        'Because Transformer attention heads are hard-coded to execute McCarthy\'s STRIPS axioms',
        'Because next-token prediction forces models to delete earlier tokens from context after every layer',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dziri et al. (2023) found that autoregressive Transformers excel on shallow/in-distribution paths via linearized subgraph shortcuts, yet collapse on unseen deeper compositional graphs because fixed per-token compute and shortcut learning fail to implement true general recursive state-tracking.',
      teachingTakeaway: 'Shortcut pattern-matching scales in-distribution, then collapses exponentially under deeper compositional recursion.',
      distractorAnalysis: {
        0: {
          trapName: 'Numeric Precision Myth',
          whyTempting: 'Multiplication uses numbers.',
          refutation: 'Transformers represent arbitrary tokens/digits fine; the bottleneck is recursive *compositional computation*.',
        },
        2: {
          trapName: 'GOFAI Anachronism',
          whyTempting: 'STRIPS is a classical planner.',
          refutation: 'Transformers have zero hard-coded STRIPS axioms.',
        },
        3: {
          trapName: 'Attention Mechanism Error',
          whyTempting: 'Mentions context limits.',
          refutation: 'Self-attention specifically *retains* access to all earlier tokens across layers inside the context window.',
        },
      },
    },
    {
      id: 'mcq-04-020',
      number: 20,
      tier: 'Advanced',
      subfield: 'classical-lot-cognition',
      topic: 'Quilty-Dunn, Porot & Mandelbaum (2023) LOT Revival',
      sourceAnchor: 'Jake Quilty-Dunn, Nicolas Porot & Eric Mandelbaum, "The Best Game in Town: The Re-Emergence of the Language-of-Thought Hypothesis Across the Cognitive Sciences", BBS (2023)',
      stem: 'According to Quilty-Dunn, Porot, and Mandelbaum (2023), why is the Language of Thought Hypothesis re-emerging as "the best game in town" across perception, infant cognition, and reasoning?',
      options: [
        'Because neuroscientists discovered microscopic English ASCII characters engraved in prefrontal synapses',
        'Because empirical evidence across visual object files, infant logical disjunction/elimination, and working-memory role-binding reveals discrete, predicate-argument-like compositional formats even outside explicit language',
        'Because Rumelhart & McClelland retracted PDP in 2022',
        'Because Dynamic Mechanistic Explanation forbids differential equations in neuroscience',
      ],
      correctIndex: 1,
      correctExplanation:
        'Quilty-Dunn et al. (2023) synthesize six architectural signatures of LoT—discrete constituents, predicate-argument structure, logical operators, role-filler independence, abstractness, and inferential promiscuity—showing empirical markers of LoT-like formatting in pre-linguistic infants, non-human animals, and visual object tracking.',
      teachingTakeaway: 'Modern "neo-LOT" isn\'t armchair dogma—it tests 6 structural signatures (object files, infant disjunction, role-filler independence).',
      distractorAnalysis: {
        0: {
          trapName: 'Crude Hardware Caricature',
          whyTempting: 'Mocks classical symbols.',
          refutation: 'LOT specifies *functional representational format*, never literal ASCII engravings.',
        },
        2: {
          trapName: 'Fabricated History Trap',
          whyTempting: 'Sounds plausible as dramatic gossip.',
          refutation: 'No such retraction occurred (and Rumelhart passed away in 2011).',
        },
        3: {
          trapName: 'DME Inversion',
          whyTempting: 'Mixes Bechtel\'s terminology.',
          refutation: 'DME explicitly *champions* differential equations alongside mechanisms.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 2: connectionism-neural-nets (Questions 21..40)
    // =========================================================================
    {
      id: 'mcq-04-021',
      number: 21,
      tier: 'Basic',
      subfield: 'connectionism-neural-nets',
      topic: 'McCulloch–Pitts Logical Neurons',
      sourceAnchor: 'McCulloch & Pitts, "A Logical Calculus of the Ideas Immanent in Nervous Activity" (1943)',
      stem: 'What landmark theoretical bridge did Warren McCulloch and Walter Pitts (1943) establish using idealized all-or-nothing threshold neurons?',
      options: [
        'They proved that continuous backpropagation converges globally in deep networks',
        'They proved that networks of binary excitatory and inhibitory threshold units can implement Boolean propositional logic and finite-state automata',
        'They demonstrated that single-layer perceptrons cannot compute XOR',
        'They refuted Alan Turing by showing brains compute hyper-computable non-Turing functions',
      ],
      correctIndex: 1,
      correctExplanation:
        'McCulloch & Pitts (1943) modeled neurons as binary threshold gates with absolute inhibition, proving that neural circuits can realize any Boolean logical expression (and with feedback loops, finite automata)—inspiring both von Neumann\'s digital computer architecture and connectionist neural networks.',
      teachingTakeaway: '1943 McCulloch–Pitts = binary threshold neurons compute propositional logic (ancestor of BOTH computers and neural nets).',
      distractorAnalysis: {
        0: {
          trapName: '1986 Backprop Anachronism',
          whyTempting: 'Both are cornerstone neural net milestones.',
          refutation: 'Backpropagation learning in multilayer PDP nets arrived in the 1980s (Rumelhart, Hinton & Williams 1986).',
        },
        2: {
          trapName: '1969 Minsky–Papert Confusion',
          whyTempting: 'XOR is famous in early neural net history.',
          refutation: 'Minsky & Papert (1969) proved single-layer Rosenblatt *perceptrons* cannot compute XOR; multilayer McCulloch–Pitts nets *can*!',
        },
        3: {
          trapName: 'Hypercomputation Myth',
          whyTempting: 'Links brains to exotic physics.',
          refutation: 'McCulloch & Pitts showed neural nets align *with* Turing-equivalent finite computation, not against it.',
        },
      },
    },
    {
      id: 'mcq-04-022',
      number: 22,
      tier: 'Basic',
      subfield: 'connectionism-neural-nets',
      topic: 'Localist vs. Distributed Representations',
      sourceAnchor: 'Hinton, McClelland & Rumelhart, PDP Vol. 1 (1986), Ch. 3',
      stem: 'Why do distributed representations in PDP networks exhibit *graceful degradation* under random unit or synapse damage, whereas localist or classical pointer memories often fail abruptly?',
      options: [
        'Because distributed networks automatically regrow severed physical axons within milliseconds',
        'Because each concept is encoded across an overlapping pattern of many units, so losing a fraction of units leaves the remaining pattern statistically close enough for accurate reconstruction',
        'Because distributed networks keep 100 identical redundant backup copies of every localist grandmother cell',
        'Because PDP networks use symbolic checksums that halt computation cleanly on missing pointers',
      ],
      correctIndex: 1,
      correctExplanation:
        'In distributed encoding, information is spread holographically across many weighted connections. Ablating 10–20% of units slightly perturbs the output vector—degrading accuracy smoothly rather than erasing an entire concept as happens if you delete a dedicated localist node.',
      teachingTakeaway: 'Many units per concept + shared weights → partial damage blurs accuracy smoothly instead of crashing.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Magic Claim',
          whyTempting: 'Uses neuroscience language.',
          refutation: 'Graceful degradation is a mathematical property of static damaged PDP matrices, requiring zero physical regrowth.',
        },
        2: {
          trapName: 'Localist Redundancy Confusion',
          whyTempting: 'Redundant localist backups also resist damage.',
          refutation: 'Distributed superposition stores concepts across *shared overlapping* weights rather than isolated cloned grandmother cells.',
        },
        3: {
          trapName: 'Symbolic Error-Checking Error',
          whyTempting: 'Halting cleanly sounds like "graceful."',
          refutation: 'Halting on missing pointers is brittle symbolic crash, the opposite of continuous partial recall.',
        },
      },
    },
    {
      id: 'mcq-04-023',
      number: 23,
      tier: 'Basic',
      subfield: 'connectionism-neural-nets',
      topic: 'Catastrophic Forgetting in PDP',
      sourceAnchor: 'McCloskey & Cohen (1989); Rumelhart & McClelland (1986)',
      stem: 'What architectural feature of distributed neural networks is the root cause of *catastrophic forgetting* during sequential learning?',
      options: [
        'Distributed networks have no adjustable synaptic weights',
        'Because multiple tasks and concepts share the *exact same* superimposed weight matrix, gradient updates for Task B overwrite weights needed for Task A',
        'Because distributed networks run out of hard-drive addresses after 1,000 examples',
        'Because backpropagation only updates weights in the output layer while freezing hidden layers',
      ],
      correctIndex: 1,
      correctExplanation:
        'The same weight-sharing superposition that enables rapid similarity generalization also creates interference: if you train on Task B exclusively without interleaving Task A (or without synaptic consolidation/elastic weight penalties), adjusting shared weights destroys Task A\'s stored mapping.',
      teachingTakeaway: 'Superposition\'s dark twin: shared weights give instant generalization AND overwrite old tasks sequentially.',
      distractorAnalysis: {
        0: {
          trapName: 'Static Weight Error',
          whyTempting: 'Hopfield inference freezes weights after training.',
          refutation: 'Catastrophic forgetting specifically occurs *during* sequential gradient-weight updates.',
        },
        2: {
          trapName: 'Symbolic Memory Exhaustion',
          whyTempting: 'Sounds like a computer running out of RAM.',
          refutation: 'Overwriting happens even when capacity remains if Task A isn\'t replayed.',
        },
        3: {
          trapName: 'Frozen Hidden-Layer Error',
          whyTempting: 'Random-feature nets freeze hidden layers.',
          refutation: 'Standard deep/PDP backpropagation updates *all* hidden layers—which is precisely why old representations warp.',
        },
      },
    },
    {
      id: 'mcq-04-024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'connectionism-neural-nets',
      topic: 'Fodor & Pylyshyn (1988) Connectionist Dilemma',
      sourceAnchor: 'Fodor & Pylyshyn, Cognition 28 (1988)',
      stem: 'What are the two horns of Fodor and Pylyshyn\'s (1988) dilemma for Connectionism?',
      options: [
        'Either neural nets cannot run on silicon chips, or they violate thermodynamics',
        'Either connectionist nets merely *implement* classical combinatorial symbol structures (offering no rival cognitive architecture), or they omit constituent structure and fail to explain Systematicity',
        'Either neural nets must use localist nodes, or they collapse into Watt centrifugal governors',
        'Either connectionists endorse Cartesian dualism, or they accept Churchland\'s Eliminative Materialism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor & Pylyshyn grant neural networks computational power and biological realism, trapping them instead in an explanatory fork: *Implementational* connectionism leaves Classical LOT intact at Marr Level 2, while *Eliminative* connectionism loses the combinatorial constituent structure required to explain human systematicity and inferential coherence.',
      teachingTakeaway: 'Horn 1: Merely implement LOT (not a rival theory). Horn 2: Reject LOT (fail Systematicity).',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Nonsense Trap',
          whyTempting: 'Technical jargon.',
          refutation: 'F&P\'s argument is purely cognitive-architectural, not thermodynamic.',
        },
        2: {
          trapName: 'Tri-Paradigm Conflation',
          whyTempting: 'Mentions localist nodes and Watt governors.',
          refutation: 'F&P (1988) criticize *both* localist associative graphs and distributed PDP nets; Watt governors enter via van Gelder in 1995.',
        },
        3: {
          trapName: 'Metaphysical Misframing',
          whyTempting: 'Philosophy of mind terms.',
          refutation: 'Fodor himself rejects both Cartesianism and Churchland\'s eliminativism.',
        },
      },
    },
    {
      id: 'mcq-04-025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'connectionism-neural-nets',
      topic: 'Smolensky\'s Subsymbolic Paradigm & Harmony',
      sourceAnchor: 'Paul Smolensky, "On the Proper Treatment of Connectionism", BBS 11 (1988)',
      stem: 'In Paul Smolensky\'s "Proper Treatment of Connectionism" (PTC), how do classical symbolic rules relate to subsymbolic connectionist computation?',
      options: [
        'Classical symbolic rules are fundamental hardware primitives implemented directly inside single synapses',
        'Classical symbolic rules are *emergent macro-level approximations* arising from micro-level subconceptual soft constraint satisfaction (maximizing Harmony)',
        'Classical symbolic rules completely dictate subsymbolic weights from the top down without exceptions',
        'Classical rules and subsymbolic activations occupy completely incompatible universes with zero shared behavior',
      ],
      correctIndex: 1,
      correctExplanation:
        'Smolensky places genuine cognitive explanation at the *subconceptual* level of continuous activation vectors satisfying soft constraints (Harmony maximization). Hard symbolic rules capture clean macro-regularities approximately, just as Newtonian billiard-ball optics or thermodynamics approximate micro-physics—accounting naturally for soft exceptions and graded intuition.',
      teachingTakeaway: 'Smolensky\'s middle way: Subsymbolic soft constraints below → approximate symbolic rules emerging above.',
      distractorAnalysis: {
        0: {
          trapName: 'Fodorian Implementationalism',
          whyTempting: 'Uses "implemented."',
          refutation: 'Smolensky explicitly rejects mere implementationalism, insisting subsymbolic dynamics add novel explanatory laws.',
        },
        2: {
          trapName: 'Top-Down Dictation Error',
          whyTempting: 'Reverses emergence.',
          refutation: 'In PTC, causal dynamics live in subconceptual interactions, not top-down rigid symbolic scripts.',
        },
        3: {
          trapName: 'Extreme Eliminativism Error',
          whyTempting: 'Confuses Smolensky with radical Churchland.',
          refutation: 'Smolensky bridges subsymbolic mechanics and emergent symbolic approximations rather than dismissing symbolic structure.',
        },
      },
    },
    {
      id: 'mcq-04-026',
      number: 26,
      tier: 'Intermediate',
      subfield: 'connectionism-neural-nets',
      topic: 'Paul Churchland\'s State-Space Vector Semantics',
      sourceAnchor: 'Paul Churchland, A Neurocomputational Perspective (1989); Plato\'s Camera (2012)',
      stem: 'In Paul Churchland\'s state-space semantics, what determines semantic similarity between two concepts (e.g., *wolf* and *coyote*)?',
      options: [
        'The number of shared truth-conditional Mentalese axioms stored in a Belief Box',
        'Geometric proximity of their activation vectors inside a synaptic weight-sculpted neuronal state space',
        'Whether their English spellings share common phonetic consonants',
        'The degree of synchronous gamma phase-locking between Broca\'s and Wernicke\'s areas',
      ],
      correctIndex: 1,
      correctExplanation:
        'Churchland replaces linguistic/propositional definitions with continuous high-dimensional geometry: learning warps synaptic weight matrices to partition hidden activation space into prototype manifolds, so concepts with similar functional/perceptual profiles cluster as nearby regions in vector space.',
      teachingTakeaway: 'Semantic similarity = geometric proximity in high-dimensional activation space.',
      distractorAnalysis: {
        0: {
          trapName: 'Fodorian Inversion',
          whyTempting: 'Sound classic cognitive science.',
          refutation: 'Churchland is Fodor\'s arch-rival, explicitly eliminating Mentalese sentences and Belief Boxes.',
        },
        2: {
          trapName: 'Orthographic Fallacy',
          whyTempting: 'Superficial word property.',
          refutation: '"Wolf" and "dog" differ orthographically yet cluster closely in semantic activation space.',
        },
        3: {
          trapName: 'Hummel–Holyoak Crossover',
          whyTempting: 'Phase-locking is another connectionist concept here.',
          refutation: 'Temporal synchrony belongs to Hummel & Holyoak\'s binding model, whereas Churchland focuses on spatial activation manifolds.',
        },
      },
    },
    {
      id: 'mcq-04-027',
      number: 27,
      tier: 'Intermediate',
      subfield: 'connectionism-neural-nets',
      topic: 'Elman\'s Simple Recurrent Networks (SRNs)',
      sourceAnchor: 'Jeffrey Elman, "Finding Structure in Time", Cognitive Science 14 (1990)',
      stem: 'How did Jeffrey Elman\'s Simple Recurrent Network (SRN) discover grammatical categories (nouns vs. verbs, singular vs. plural) and long-distance clause structure without explicit syntactic labels?',
      options: [
        'By consulting an innate Chomsky Universal Grammar lookup table hardwired in its output layer',
        'By feeding a delayed copy of hidden activations (context units) back as input while predicting the *next word*, forcing hidden-space trajectories to separate syntactic roles geometrically',
        'By executing Smolensky\'s rank-4 tensor outer products on every word boundary',
        'By halting gradient updates whenever an embedded relative clause appeared',
      ],
      correctIndex: 1,
      correctExplanation:
        'Elman (1990, 1991) trained a simple recurrent network solely on self-supervised *next-word prediction* over temporal sequences. Because hidden states recycled via context units, minimizing prediction error forced PCA-visible clusters and trajectory displacements encoding lexical categories and subject-verb agreement across embedded clauses.',
      teachingTakeaway: 'Context-unit recurrence + next-word prediction → geometric hidden trajectories encoding syntax.',
      distractorAnalysis: {
        0: {
          trapName: 'Nativist Transplant',
          whyTempting: 'Grammar learning is famously linked to Chomsky.',
          refutation: 'Elman\'s entire point was demonstrating *emergent* grammatical structure without innate symbolic grammar.',
        },
        2: {
          trapName: 'Smolensky Mix-Up',
          whyTempting: 'Both are 1990–1991 landmark connectionist papers.',
          refutation: 'SRNs use standard hidden-to-context concatenation vectors, not explicit tensor outer products.',
        },
        3: {
          trapName: 'Training Freeze Fiction',
          whyTempting: 'Recall Elman\'s "starting small" curriculum observation.',
          refutation: 'Starting small staged *sentence complexity* early on; it never froze gradients on embedded clauses forever.',
        },
      },
    },
    {
      id: 'mcq-04-028',
      number: 28,
      tier: 'Advanced',
      subfield: 'connectionism-neural-nets',
      topic: 'Fodor & Lepore\'s Holism Objection to Churchland',
      sourceAnchor: 'Jerry Fodor & Ernest Lepore, Holism: A Shopper\'s Guide (1992)',
      stem: 'What lethal semantic problem do Fodor and Lepore (1992) raise against Paul Churchland\'s state-space vector semantics?',
      options: [
        'Activation vectors can only encode three color dimensions and fail on grayscale images',
        'Because vector positions depend on the *entire* network\'s synaptic weight matrix, any minor difference in learning history between two people implies they can never share the exact same concept or meaning',
        'State-space vectors violate McCulloch–Pitts binary threshold laws',
        'Churchland\'s state-space model presupposes Cartesian substance dualism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor & Lepore argue that state-space semantics collapses into radical *meaning holism*: since the exact geometry of "cat" inside your hidden layer depends on every weight shaped by every concept you\'ve ever learned, no two brains share identical vector spaces—making shared concepts, disagreement, and translation impossible unless stabilized by an atomistic core.',
      teachingTakeaway: 'Weight-holism trap: if *every* weight defines every vector\'s geometry, no two people share identical concept coordinates.',
      distractorAnalysis: {
        0: {
          trapName: '3D Color Cube Literalism',
          whyTempting: 'Churchland uses the 3D RGB cube as an analogy.',
          refutation: 'Cortical state spaces have millions of dimensions, not three.',
        },
        2: {
          trapName: '1943 Rule Misapplication',
          whyTempting: 'Mentions McCulloch–Pitts.',
          refutation: 'Continuous PDP vectors intentionally generalize beyond 1943 binary thresholds.',
        },
        3: {
          trapName: 'Metaphysical Inversion',
          whyTempting: 'Pure shock distractor.',
          refutation: 'Churchland is an ultra-materialist eliminativist.',
        },
      },
    },
    {
      id: 'mcq-04-029',
      number: 29,
      tier: 'Expert',
      subfield: 'connectionism-neural-nets',
      topic: 'Smolensky\'s Tensor Product Variable Binding (TPR)',
      sourceAnchor: 'Paul Smolensky, "Tensor Product Variable Binding", Artificial Intelligence 46 (1990)',
      stem: 'Why does Smolensky\'s Tensor Product Representation Ψ = (John ⊗ Agent) + (Mary ⊗ Patient) defeat the classic variable-binding failure of flat vector addition (John + Mary)?',
      options: [
        'Because tensor outer products turn continuous floating-point numbers into discrete English strings',
        'Because the outer product (⊗) is non-commutative and maps each filler into a subspace indexed by its structural role, allowing linear unbinding to recover *who* played *which* role cleanly',
        'Because summing outer products erases all semantic similarity between "John" and "Mary"',
        'Because tensor products restrict networks to storing only a single word at a time',
      ],
      correctIndex: 1,
      correctExplanation:
        'Vector addition commutes (v_John + v_Mary = v_Mary + v_John), destroying role assignments. Taking the outer product of role vector and filler vector before summing preserves role-filler asymmetry mathematically: if role vectors are linearly independent, multiplying Ψ by an unbinding vector recovers the exact filler for Agent vs. Patient.',
      teachingTakeaway: 'Addition commutes and smears roles; outer products (Role ⊗ Filler) preserve asymmetric binding inside one vector/tensor.',
      distractorAnalysis: {
        0: {
          trapName: 'Symbolic Regression Myth',
          whyTempting: 'TPR encodes symbolic structure.',
          refutation: 'TPRs remain purely continuous linear-algebraic tensors, never literal English strings.',
        },
        2: {
          trapName: 'Similarity Loss Error',
          whyTempting: 'Linear independence separates roles.',
          refutation: 'Similarity between fillers (e.g., "John" and "Bill") is preserved inside the filler vector space!',
        },
        3: {
          trapName: 'Superposition Denial',
          whyTempting: 'Forgets the summation step.',
          refutation: 'The entire point of Σ (f_i ⊗ r_i) is *superposing* multiple bound pairs in one distributed tensor.',
        },
      },
    },
    {
      id: 'mcq-04-030',
      number: 30,
      tier: 'Expert',
      subfield: 'connectionism-neural-nets',
      topic: 'Fodor & McLaughlin\'s Objection to Tensor Products',
      sourceAnchor: 'Jerry Fodor & Brian McLaughlin, "Connectionism and the Problem of Systematicity: Why Smolensky\'s Solution Doesn\'t Work", Cognition 35 (1990)',
      stem: 'What is Fodor and McLaughlin\'s (1990) central counter-objection to Smolensky\'s Tensor Product Representation reply?',
      options: [
        'They showed outer products violate matrix multiplication associativity',
        'They argued that either tensor constituent vectors are causally inert during subsymbolic transitions, or explicitly unbinding and recombining them simply re-implements classical constituent structure in linear algebra',
        'They proved that Tensor Products only work for visual edges and cannot encode grammatical roles',
        'They demonstrated that Smolensky\'s tensors require infinite time to compute a single dot product',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor & McLaughlin (1990) press the 1988 dilemma onto TPRs: in Classical LOT, *actual tokens* of constituents causally drive transitions. In TPRs, either the superposed tensor moves by holistic dynamics ignoring internal constituents (so constituent structure isn\'t causally explanatory) OR the system explicitly unbinds and manipulates constituents (re-implementing LOT).',
      teachingTakeaway: 'Fodor & McLaughlin (1990): Are TPR constituents *causally active* (implementing LOT) or *causally idle*?',
      distractorAnalysis: {
        0: {
          trapName: 'Fake Algebra Error',
          whyTempting: 'Sounds mathematically technical.',
          refutation: 'Tensor algebra is mathematically rock-solid; the critique is *causal-explanatory*, not algebraic.',
        },
        2: {
          trapName: 'Domain Restriction Myth',
          whyTempting: 'Images also use tensors in deep learning.',
          refutation: 'Smolensky (1990) designed TPRs specifically for grammatical and symbolic structures.',
        },
        3: {
          trapName: 'Infinite-Time Hyperbole',
          whyTempting: 'Confuses dimensional growth with infinite runtime.',
          refutation: 'Recursive TPRs face *dimensionality* explosion for deep trees unless compressed, not infinite time per dot product.',
        },
      },
    },
    {
      id: 'mcq-04-031',
      number: 31,
      tier: 'Advanced',
      subfield: 'connectionism-neural-nets',
      topic: 'Functional vs. Concatenative Compositionality (Chalmers & van Gelder)',
      sourceAnchor: 'Tim van Gelder (1990); David Chalmers, "Syntactic Transformations on Distributed Representations" (1990)',
      stem: 'What did David Chalmers (1990) establish by training a feedforward network directly on Pollack\'s RAAM distributed vectors to convert active sentences into passive sentences?',
      options: [
        'That distributed vectors cannot encode passive voice without first decoding back into classical parse trees',
        'That structure-sensitive grammatical transformations can operate *holistically on non-concatenative distributed vectors* without ever unpacking them into classical symbol tokens',
        'That RAAM networks solve Hadley\'s Strong Systematicity on infinitely deep center-embedded sentences',
        'That Fodor\'s Mentalese is identical to Pollack\'s RAAM weights',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chalmers (1990) answered Fodor & Pylyshyn\'s claim that structure-sensitive operations require classical concatenative trees: after RAAM compressed parse trees into fixed-width holistic vectors, an MLP transformed active vectors directly into passive vectors on unseen test combinations—demonstrating *functional compositionality* in action.',
      teachingTakeaway: 'Chalmers (1990): Holistic distributed vector → holistic distributed transformation → no intermediate tree unpacking needed.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Inversion Trap',
          whyTempting: 'Sounds like a cautious summary.',
          refutation: 'Chalmers proved the *exact opposite*: transformation succeeded *without* intermediate tree decoding.',
        },
        2: {
          trapName: 'Overclaiming Scope',
          whyTempting: 'Sounds triumphant for connectionism.',
          refutation: 'Chalmers\' test used fixed simple templates with words seen in training roles—so Hadley (1994) rightly noted it hadn\'t yet passed Strong Systematicity.',
        },
        3: {
          trapName: 'Absurd Equivocation',
          whyTempting: 'Both involve structure.',
          refutation: 'RAAM uses non-concatenative compression, whereas Fodor\'s Mentalese is explicitly concatenative.',
        },
      },
    },
    {
      id: 'mcq-04-032',
      number: 32,
      tier: 'Advanced',
      subfield: 'connectionism-neural-nets',
      topic: 'Hadley\'s Weak vs. Strong Systematicity',
      sourceAnchor: 'Robert F. Hadley, "Systematicity in Connectionist Language Learning", Mind & Language 9 (1994)',
      stem: 'Suppose a neural network is trained on "dog chases cat" and "boy chases girl," and also sees "cat" as Subject in "cat eats mouse." When it successfully parses the novel sentence "cat chases dog," which standard of systematicity has it satisfied?',
      options: [
        'Strong Systematicity, because "cat chases dog" never appeared verbatim in training',
        'Weak Systematicity only, because "cat" already appeared in Subject position and "dog" already appeared in Object position elsewhere in the training corpus',
        'Semantic Systematicity, because it proves the network understands biological predation',
        'Concatenative Systematicity, because it stores parse trees in LISP RAM',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hadley (1994) exposed why naive train/test holdouts prove only *Weak Systematicity*: if every noun already appeared in every syntactic role across *some* training sentence, slot-wise statistical smoothing explains generalization. *Strong Systematicity* requires generalizing a word into a syntactic position (especially embedded positions) it *never* occupied during training.',
      teachingTakeaway: 'Novel word-pair in an already-trained slot = Weak Systematicity. Brand-new unseen slot = Strong Systematicity.',
      distractorAnalysis: {
        0: {
          trapName: 'Novel-Sentence Illusion',
          whyTempting: 'The full sentence wasn\'t memorized verbatim.',
          refutation: 'Hadley specifically coined "Weak Systematicity" to warn against mistaking novel *pairings* in *familiar slots* for true role-generalization.',
        },
        2: {
          trapName: 'Semantic Overreach',
          whyTempting: 'Uses Hadley\'s third category name.',
          refutation: 'Semantic Systematicity concerns assigning truth-conditional meanings across strong syntactic generalization, not biological facts.',
        },
        3: {
          trapName: 'Classical Label Mismatch',
          whyTempting: 'Mixes van Gelder\'s terminology.',
          refutation: 'Standard neural networks are non-concatenative.',
        },
      },
    },
    {
      id: 'mcq-04-033',
      number: 33,
      tier: 'Expert',
      subfield: 'connectionism-neural-nets',
      topic: 'Hummel & Holyoak\'s LISA Dynamic Binding',
      sourceAnchor: 'John Hummel & Keith Holyoak, Psychological Review 104 (1997) & 110 (2003)',
      stem: 'How does Hummel and Holyoak\'s LISA architecture solve dynamic role-filler variable binding without allocating an ever-growing matrix of permanent tensor outer products?',
      options: [
        'By translating propositions into static ASCII strings written to hippocampal memory blocks',
        'By multiplexing bindings in *time*: firing distributed filler units and distributed role units in temporal synchrony (phase-locking) while keeping rival role-filler pairs out of phase',
        'By restricting cognition exclusively to one-place unary predicates without relations',
        'By delegating all variable binding to external Watt centrifugal governors',
      ],
      correctIndex: 1,
      correctExplanation:
        'Inspired by von der Malsburg and Shastri & Ajjanagadde (SHRUTI), Hummel & Holyoak\'s LISA binds "John" to "Lover" by synchronizing their neuronal oscillations in phase, while "Mary + Loved" oscillate out of phase—naturally explaining human working-memory binding limits (~4–7 items before phase crosstalk occurs).',
      teachingTakeaway: 'LISA binds in *time* (oscillatory phase synchrony) and gets human working-memory capacity limits as a bonus prediction.',
      distractorAnalysis: {
        0: {
          trapName: 'Digital Computer Metaphor',
          whyTempting: 'Mentions hippocampus.',
          refutation: 'LISA is a symbolic-connectionist neural model using firing synchrony, not ASCII strings.',
        },
        2: {
          trapName: 'Unary Retreat',
          whyTempting: 'Unary predicates need no cross-role binding.',
          refutation: 'LISA specifically models *relational* analogy and multi-place predicates!',
        },
        3: {
          trapName: 'Subfield 3 Crossover',
          whyTempting: 'Cute distractor.',
          refutation: 'Watt governors belong to van Gelder\'s dynamical anti-representationalism.',
        },
      },
    },
    {
      id: 'mcq-04-034',
      number: 34,
      tier: 'Expert',
      subfield: 'connectionism-neural-nets',
      topic: 'Toy Models of Superposition & Polysemanticity',
      sourceAnchor: 'Nelson Elhage et al., "Toy Models of Superposition" (Anthropic, 2022)',
      stem: 'Under what mathematical condition can a neural network layer with d dimensions reliably represent *more* than d distinct interpretable features via superposition without catastrophic interference?',
      options: [
        'When all features are densely active (firing simultaneously on 100% of inputs)',
        'When features are *sparse* (only a small subset active on any given input) and encoded along near-orthogonal directions in activation space',
        'Only when the network uses strictly binary McCulloch–Pitts activation functions with zero bias terms',
        'Only when every neuron is restricted to representing a single localist "grandmother" concept',
      ],
      correctIndex: 1,
      correctExplanation:
        'Elhage et al. (2022) proved via Johnson–Lindenstrauss geometry that when features are sparse, a d-dimensional space can pack exponentially many nearly orthogonal feature directions—creating *polysemantic* individual neurons while trading mild background noise (removable by nonlinear ReLU thresholds) for huge capacity.',
      teachingTakeaway: 'Sparsity + near-orthogonality = pack more features than neurons (superposition) at the cost of polysemanticity.',
      distractorAnalysis: {
        0: {
          trapName: 'Dense Activation Collapse',
          whyTempting: 'Opposite of sparsity.',
          refutation: 'If all m > d features fire simultaneously, linear interference overwhelms the layer and collapses into a d-dimensional bottleneck.',
        },
        2: {
          trapName: 'Binary Gate Myth',
          whyTempting: 'ReLU is nonlinear.',
          refutation: 'Superposition relies on continuous linear space + nonlinear thresholding (like ReLU), not 1943 binary gates.',
        },
        3: {
          trapName: 'Monosemantic Localism',
          whyTempting: 'Localist neurons have zero interference.',
          refutation: '1-to-1 monosemanticity caps features strictly at d, the exact opposite of superposition (m > d).',
        },
      },
    },
    {
      id: 'mcq-04-035',
      number: 35,
      tier: 'Advanced',
      subfield: 'connectionism-neural-nets',
      topic: 'Transformer Attention vs. Classic PDP Binding',
      sourceAnchor: 'Vaswani et al. (2017); Olsson et al. "In-Context Learning and Induction Heads" (2022)',
      stem: 'How do Self-Attention heads (Query–Key–Value routing) address the classical variable-binding limitation that plagued feedforward PDP models?',
      options: [
        'By dynamically computing context-dependent routing weights across token positions—allowing induction heads and lookup circuits to copy and bind arbitrary novel tokens in-context without altering weights',
        'By converting every sentence into a 1969 McCarthy situation-calculus tree at layer 1',
        'By ensuring all neurons remain strictly localist and monosemantic across training',
        'By replacing matrix multiplication with continuous physical springs',
      ],
      correctIndex: 0,
      correctExplanation:
        'Unlike fixed feedforward MLPs where inputs fuse blindly, multi-head Query–Key attention computes dynamic soft pointers across sequence positions—enabling specialized circuits (like *induction heads*) to match pattern prefixes and copy arbitrary novel fillers in-context without weight updates.',
      teachingTakeaway: 'Query–Key attention gives Transformers dynamic, content-addressable soft pointers in-context.',
      distractorAnalysis: {
        1: {
          trapName: 'GOFAI Transplant',
          whyTempting: 'Induction heads act somewhat symbolically.',
          refutation: 'Transformers learn soft attention routing via gradient descent, not hard-coded McCarthy situation calculus.',
        },
        2: {
          trapName: 'Monosemanticity Myth',
          whyTempting: 'Attention looks clean.',
          refutation: 'Transformer MLPs remain heavily polysemantic via superposition.',
        },
        3: {
          trapName: 'Analog Physics Error',
          whyTempting: 'Recalls Watt governor.',
          refutation: 'Transformers run standard discrete tensor/matrix algebra.',
        },
      },
    },
    {
      id: 'mcq-04-036',
      number: 36,
      tier: 'Basic',
      subfield: 'connectionism-neural-nets',
      topic: 'Rumelhart & McClelland\'s Past-Tense Debate',
      sourceAnchor: 'Rumelhart & McClelland (1986); Steven Pinker & Alan Prince (1988)',
      stem: 'What was the central philosophical significance of Rumelhart and McClelland\'s (1986) English past-tense neural network simulation?',
      options: [
        'It proved human children memorize every past-tense verb solely through explicit grammatical instruction in school',
        'It claimed to reproduce children\'s U-shaped overregularization curve ("went → goed → went") using a single associative pattern-associator *without* separate symbolic rule-plus-exception modules',
        'It demonstrated that neural networks cannot learn irregular verbs like "went" or "ran"',
        'It showed that English verbs obey no statistical regularities whatsoever',
      ],
      correctIndex: 1,
      correctExplanation:
        'Classical dual-route theorists (later Pinker & Prince, 1988; Pinker, 1991) held that regular inflection ("walk → walked") uses a symbolic default rule while irregulars ("go → went") live in associative memory. Rumelhart & McClelland challenged dualism with a single PDP network reproducing U-shaped transitions purely from statistical input shifts.',
      teachingTakeaway: 'One unified PDP associator vs. Pinker\'s Words-and-Rules dual-route (symbolic rule + associative lexicon).',
      distractorAnalysis: {
        0: {
          trapName: 'Schooling Myth',
          whyTempting: 'Grammar is taught in school.',
          refutation: 'Both sides study spontaneous toddler language acquisition before formal schooling.',
        },
        2: {
          trapName: 'Performance Reversal',
          whyTempting: 'Pinker & Prince did criticize the model\'s failures on rare/novel forms.',
          refutation: 'The 1986 model *did* learn irregular training verbs like "went"—Pinker & Prince criticized *how* it relied on skewed training blocks and struggled on novel phonological defaults.',
        },
        3: {
          trapName: 'Anti-Pattern Absurdity',
          whyTempting: 'Exaggeration.',
          refutation: 'English verbs exhibit strong statistical and phonological regularities.',
        },
      },
    },
    {
      id: 'mcq-04-037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'connectionism-neural-nets',
      topic: 'Minsky & Papert (1969) vs. Multilayer PDP',
      sourceAnchor: 'Marvin Minsky & Seymour Papert, Perceptrons (1969); Rumelhart, Hinton & Williams (1986)',
      stem: 'What mathematical limitation proved by Minsky and Papert (1969) stalled connectionism for over a decade—and what architectural breakthrough overcame it in 1986?',
      options: [
        'Single-layer perceptrons could not represent non-linearly separable functions like XOR; multilayer networks with nonlinear hidden units trained via backpropagation overcame it',
        'Multilayer perceptrons could not represent linear addition; Hopfield fixed it using quantum annealing',
        'Perceptrons required infinite memory tapes; Turing fixed it in 1986',
        'Single-layer perceptrons solved XOR easily, but failed linear AND gates',
      ],
      correctIndex: 0,
      correctExplanation:
        'Minsky & Papert proved that a single-layer perceptron draws only one linear hyperplane, failing non-linearly separable predicates like XOR and connectedness. Adding hidden layers with smooth nonlinear activations plus the backpropagation credit-assignment rule (Rumelhart, Hinton & Williams, 1986) unlocked universal function approximation.',
      teachingTakeaway: '1969 XOR barrier (1 linear boundary) → 1986 Multilayer Backprop (warped hidden-layer geometry).',
      distractorAnalysis: {
        1: {
          trapName: 'Quantum Anachronism',
          whyTempting: 'Hopfield nets use energy functions.',
          refutation: 'Hopfield nets (1982) are classical spin-glass energy attractors, not quantum annealers, and XOR was solved by multilayer backprop.',
        },
        2: {
          trapName: 'Timeline Inversion',
          whyTempting: 'Mentions Turing.',
          refutation: 'Turing\'s famous paper was 1936, fifty years *before* 1986.',
        },
        3: {
          trapName: 'Gate Reversal',
          whyTempting: 'Tests basic logic familiarity.',
          refutation: 'AND and OR are linearly separable (easy for single-layer perceptrons); XOR is non-linearly separable.',
        },
      },
    },
    {
      id: 'mcq-04-038',
      number: 38,
      tier: 'Advanced',
      subfield: 'connectionism-neural-nets',
      topic: 'Localist Semantic Networks vs. Classical LOT',
      sourceAnchor: 'Fodor & Pylyshyn (1988), §2',
      stem: 'Why do Fodor and Pylyshyn (1988) argue that *localist* spreading-activation semantic networks (one labeled node per word connected by weighted links) STILL fall short of Classical LOT?',
      options: [
        'Because localist networks cannot be drawn on a chalkboard',
        'Because merely linking labeled concept nodes by associative weights lacks combinatorial *syntactic constituent relations* capable of distinguishing asymmetric role-bindings ("John loves Mary" vs. "Mary loves John") cleanly',
        'Because localist networks necessarily suffer catastrophic forgetting in a single epoch',
        'Because localist networks require differential equations from fluid dynamics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Students often think "labeled nodes = LOT." Fodor & Pylyshyn show that associative graphs linking "JOHN", "LOVES", and "MARY" by excitement weights lack true predicate-argument *constituent syntax*—active nodes don\'t specify who is Agent vs. Patient without adopting classical structured syntax.',
      teachingTakeaway: 'Labeled nodes connected by excitation weights ≠ combinatorial syntax!',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Nonsense',
          whyTempting: 'Filler.',
          refutation: 'Localist networks are famously easy to draw as node-and-arrow diagrams.',
        },
        2: {
          trapName: 'Distributed-Trait Misattribution',
          whyTempting: 'Catastrophic forgetting is prominent in connectionism.',
          refutation: 'Catastrophic forgetting plagues *distributed superpositional* weights; purely localist nodes isolate concepts more cleanly.',
        },
        3: {
          trapName: 'Dynamical Crossover',
          whyTempting: 'Mixes Subfield 3.',
          refutation: 'Simple spreading-activation semantic nets don\'t require fluid dynamics.',
        },
      },
    },
    {
      id: 'mcq-04-039',
      number: 39,
      tier: 'Expert',
      subfield: 'connectionism-neural-nets',
      topic: 'Holographic Reduced Representations & Fixed-Width Compression',
      sourceAnchor: 'Tony Plate (1995); Paul Smolensky (1990)',
      stem: 'What engineering bottleneck in Smolensky\'s raw Tensor Product Representations prompted Tony Plate\'s (1995) Holographic Reduced Representations (HRRs) and modern compressed binding?',
      options: [
        'Raw outer products lose all mathematical invertibility at rank 2',
        'Recursive nesting of role-filler tensor products causes vector dimensionality to grow *exponentially* with tree depth unless compressed back into fixed-width vectors (e.g., via circular convolution)',
        'Raw tensor products only allow storing English nouns and fail on verbs',
        'Outer products force neural networks to run strictly on single-core CPUs',
      ],
      correctIndex: 1,
      correctExplanation:
        'Taking the outer product of two d-dimensional vectors produces a d² matrix; nesting a 4-level recursive clause produces a d⁴ or d⁸ tensor! Plate\'s HRRs solved dimensionality explosion via circular convolution, keeping bound structures inside a fixed d-dimensional vector at the cost of small approximate unbinding noise.',
      teachingTakeaway: 'Raw TPR: exact unbinding, exponential dimension growth. HRR (circular convolution): fixed dimension, noisy unbinding.',
      distractorAnalysis: {
        0: {
          trapName: 'Algebraic Falsehood',
          whyTempting: 'Sounds technical.',
          refutation: 'Outer products with linearly independent roles remain cleanly invertible at any rank—that\'s why dimensionality blows up!',
        },
        2: {
          trapName: 'Parts-of-Speech Myth',
          whyTempting: 'Grammar distractors.',
          refutation: 'Vector binding works identically for verbs, prepositions, and abstract predicates.',
        },
        3: {
          trapName: 'Hardware Nonsense',
          whyTempting: 'Hardware contrast.',
          refutation: 'Tensor operations are maximally parallelizable on GPUs/TPUs.',
        },
      },
    },
    {
      id: 'mcq-04-040',
      number: 40,
      tier: 'Expert',
      subfield: 'connectionism-neural-nets',
      topic: 'Sparse Autoencoders (SAEs) & Disentangling Superposition',
      sourceAnchor: 'Bricken et al. (Anthropic, 2023); Cunningham et al. (2023)',
      stem: 'In contemporary mechanistic interpretability, how do Sparse Autoencoders (SAEs) address the classic connectionist problem of polysemantic superposition in LLM MLP layers?',
      options: [
        'By deleting the MLP layers completely and replacing them with Prolog rules',
        'By projecting dense, lower-dimensional superimposed activations up into an overcomplete, sparsity-penalized dictionary space to isolate monosemantic interpretable feature directions',
        'By proving that LLM neurons already follow strict 1-neuron-to-1-concept localist coding',
        'By forcing the LLM to output only binary McCulloch–Pitts vectors',
      ],
      correctIndex: 1,
      correctExplanation:
        'To un-mix m > d superimposed features packed inside cramped MLP residual/neuron spaces, SAEs train an overcomplete sparse dictionary (width >> d) with an L1 sparsity penalty—recovering clean, monosemantic directions (e.g., "Golden Gate Bridge," "DNA syntax," "deception") from tangled distributed activations.',
      teachingTakeaway: 'Superposition squeezes m > d sparse features in; SAEs expand back up with sparsity to disentangle monosemantic features.',
      distractorAnalysis: {
        0: {
          trapName: 'GOFAI Replacement Myth',
          whyTempting: 'Neuro-symbolic approaches exist.',
          refutation: 'SAEs *interpret* existing trained MLP weights via dictionary learning rather than replacing MLPs with Prolog.',
        },
        2: {
          trapName: 'Localist Reversal',
          whyTempting: 'SAEs aim for monosemanticity.',
          refutation: 'SAEs are needed *precisely because* raw LLM neurons are heavily *polysemantic*, not localist!',
        },
        3: {
          trapName: 'Binary Output Error',
          whyTempting: 'Links back to 1943.',
          refutation: 'SAEs analyze continuous internal activations without binarizing model tokens.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 3: dynamical-systems-cognition (Questions 41..60)
    // =========================================================================
    {
      id: 'mcq-04-041',
      number: 41,
      tier: 'Basic',
      subfield: 'dynamical-systems-cognition',
      topic: 'Watt Centrifugal Governor Argument',
      sourceAnchor: 'Tim van Gelder, "What Might Cognition Be, If Not Computation?", J. Phil. (1995)',
      stem: 'Why does Tim van Gelder argue that James Watt\'s centrifugal steam governor is NOT a computational system?',
      options: [
        'Because steam engines generate too much heat for silicon microchips',
        'Because it regulates speed via continuous, simultaneous physical coupling of spindle angle and throttle opening—lacking discrete symbol representations, algorithmic steps, and sequential state-update ticks',
        'Because the Watt governor fails to maintain steady engine speed under varying loads',
        'Because it uses a hidden connectionist backpropagation algorithm inside its flywheel',
      ],
      correctIndex: 1,
      correctExplanation:
        'Van Gelder contrasts a digital computational governor (measure speed → encode symbol → run IF-THEN algorithm → step actuator) with Watt\'s direct mechanical coupling. The governor operates continuously in real physical time without representations, discrete operations, or homuncular decomposition.',
      teachingTakeaway: 'Watt Governor = continuous coupled differential geometry, zero discrete steps, zero symbolic stand-ins.',
      distractorAnalysis: {
        0: {
          trapName: 'Material Heat Distractor',
          whyTempting: 'True about real steam boilers.',
          refutation: 'Van Gelder\'s argument is about *architectural form* (dynamics vs. computation), not thermal engineering.',
        },
        2: {
          trapName: 'Performance Denial',
          whyTempting: 'Perhaps primitive tech worked poorly.',
          refutation: 'Watt\'s governor worked remarkably well and helped power the Industrial Revolution—that\'s why it serves as an existence proof.',
        },
        3: {
          trapName: 'Connectionist Transplant',
          whyTempting: 'Both are non-classical.',
          refutation: 'A mechanical flywheel has no neural weights or backpropagation.',
        },
      },
    },
    {
      id: 'mcq-04-042',
      number: 42,
      tier: 'Basic',
      subfield: 'dynamical-systems-cognition',
      topic: 'Phase Space, Attractors & Basins',
      sourceAnchor: 'Port & van Gelder, Mind as Motion (1995), Ch. 1',
      stem: 'In Dynamical Systems Theory, what is a *basin of attraction*?',
      options: [
        'A discrete symbolic lookup table storing past motor rewards',
        'The complete set of initial states in phase space whose trajectories flow asymptotically toward a given attractor',
        'The maximum velocity a neural spike can reach along an axon',
        'An error function minimized solely by gradient descent on discrete language tokens',
      ],
      correctIndex: 1,
      correctExplanation:
        'In a phase portrait, an *attractor* is an invariant subset (fixed point, limit cycle, or strange attractor) toward which nearby states converge; its *basin of attraction* is the entire region of initial conditions that drain into that attractor—like a watershed valley feeding one lake.',
      teachingTakeaway: 'Attractor = the bottom of the valley; Basin = the entire watershed whose marbles roll into that valley.',
      distractorAnalysis: {
        0: {
          trapName: 'Symbolic Lookup Error',
          whyTempting: 'Both support memory recall.',
          refutation: 'Attractors are continuous geometric invariants in differential state space, not discrete tables.',
        },
        2: {
          trapName: 'Axonal Speed Distractor',
          whyTempting: 'Biological jargon.',
          refutation: 'Phase space is an abstract mathematical state geometry applicable to any dynamical variables.',
        },
        3: {
          trapName: 'Transformer Loss Confusion',
          whyTempting: 'Loss landscapes also have valleys.',
          refutation: 'While training loss landscapes share geometric metaphors, "basin of attraction" is the general DST concept for *state trajectory* convergence.',
        },
      },
    },
    {
      id: 'mcq-04-043',
      number: 43,
      tier: 'Basic',
      subfield: 'dynamical-systems-cognition',
      topic: 'Continuous Reciprocal Causation (CRC)',
      sourceAnchor: 'Andy Clark, Being There (1997), Ch. 8; van Gelder (1995)',
      stem: 'What mathematical relationship defines *Continuous Reciprocal Causation* (CRC) between an agent x and its environment y?',
      options: [
        'x reads a static snapshot of y once, halts perception, computes an optimal plan, and then modifies y',
        'The instantaneous rate of change of x depends continuously on y (dx/dt = f(x, y)) while the rate of change of y simultaneously depends on x (dy/dt = g(x, y))',
        'Environment y completely determines x unilaterally with zero feedback from agent behavior',
        'Agent x and environment y never interact except through symbolic natural-language speech acts',
      ],
      correctIndex: 1,
      correctExplanation:
        'Under CRC, agent and world form a single coupled dynamical system: neither side pauses as passive input or output because each continuously co-determines the other\'s derivative at every instant in time.',
      teachingTakeaway: 'CRC = mutually coupled derivatives dx/dt = f(x, y) and dy/dt = g(x, y)—no pause for "sense-then-compute."',
      distractorAnalysis: {
        0: {
          trapName: 'Classical Sense–Plan–Act Pipeline',
          whyTempting: 'Standard robotics textbook diagram.',
          refutation: 'Sense–plan–act sequentialism is the *exact model* that CRC challenges and replaces.',
        },
        2: {
          trapName: 'One-Way Behaviorism',
          whyTempting: 'Stimulus-response psychology.',
          refutation: 'CRC is strictly *reciprocal*—action actively reshapes sensory input continuously.',
        },
        3: {
          trapName: 'Linguistic Restriction',
          whyTempting: 'Social interaction is also reciprocal.',
          refutation: 'CRC operates across physical sensorimotor physics (balance, steering, eye-hand loops), well below speech.',
        },
      },
    },
    {
      id: 'mcq-04-044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'dynamical-systems-cognition',
      topic: 'Thelen & Smith\'s A-not-B Perseverative Reaching Model',
      sourceAnchor: 'Thelen, Schöner, Scheier & Smith, "The Dynamics of Embodiment", BBS 24 (2001)',
      stem: 'Why does changing an infant\'s posture (sitting during A-trials, standing during the B-trial) or strapping light weights to the infant\'s wrists alter the classic Piagetian A-not-B reaching error?',
      options: [
        'Because wrist weights physically damage the infant\'s cortical concept of object permanence',
        'Because reaching decisions emerge from a continuous coupled motor-planning field integrating transient visual cue, accumulated motor-memory trace, and bodily proprioceptive/postural dynamics',
        'Because Piaget\'s original infants were actually color-blind between containers A and B',
        'Because standing up activates an innate Mentalese predicate "LOOK_AT_B"',
      ],
      correctIndex: 1,
      correctExplanation:
        'Thelen & Smith (2001) proved that A-not-B perseveration isn\'t a disembodied conceptual flaw: shifting posture or wrist inertia alters the proprioceptive/motor coupling feeding the reaching field, disrupting the habituated A-attractor trace immediately.',
      teachingTakeaway: 'Wrist weights and posture changes cannot rewrite an abstract concept—they shift a *coupled motor-planning field*.',
      distractorAnalysis: {
        0: {
          trapName: 'Neurological Damage Absurdity',
          whyTempting: 'Links body to brain.',
          refutation: 'Light wrist weights obviously cause zero cortical damage—and *reduce* the error by breaking motor habit!',
        },
        2: {
          trapName: 'Perceptual Deficit Myth',
          whyTempting: 'Simplistic alternative.',
          refutation: 'Infants visually track the toy into B cleanly (often looking at B while reaching to A!).',
        },
        3: {
          trapName: 'LOT Parody Trap',
          whyTempting: 'Uses Mentalese wording.',
          refutation: 'Postural shifts directly undermine disembodied symbolic explanations.',
        },
      },
    },
    {
      id: 'mcq-04-045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'dynamical-systems-cognition',
      topic: 'Representation-Hungry Problems (Clark & Toribio)',
      sourceAnchor: 'Andy Clark & Josefa Toribio, "Doing Without Representing?", Synthese 101 (1994)',
      stem: 'Which of the following cognitive tasks is the clearest exemplar of what Clark and Toribio (1994) call a *representation-hungry* problem?',
      options: [
        'A mechanical Watt governor throttling steam flow as flywheel speed climbs',
        'Planning a multi-city itinerary for next month\'s vacation in a distant country while sitting in a quiet dark room',
        'An outfielder running so a fly ball stays at a constant rate of optical acceleration',
        'Two index fingers spontaneously snapping from anti-phase into in-phase oscillation as tempo rises',
      ],
      correctIndex: 1,
      correctExplanation:
        'Clark & Toribio define representation-hungry domains as tasks tracking *absent, distal, counterfactual, or abstract* states where direct environmental energy cannot continuously guide action. Planning a future trip in a dark room demands decoupled inner stand-ins.',
      teachingTakeaway: 'Absent, distal, future, counterfactual, or abstract = representation-hungry (coupling alone starves).',
      distractorAnalysis: {
        0: {
          trapName: 'Watt Governor Trap',
          whyTempting: 'Flagship DST example.',
          refutation: 'The Watt governor is *directly coupled* to immediate engine speed—not representation-hungry.',
        },
        2: {
          trapName: 'Outfielder OAC Trap',
          whyTempting: 'Complex physics trajectory.',
          refutation: 'Outfielders stay continuously coupled to the visible ball via optical acceleration cancellation—Chemero\'s classic non-representational exemplar.',
        },
        3: {
          trapName: 'HKB Motor Coupling Trap',
          whyTempting: 'Involves human cognition/motor control.',
          refutation: 'Bimanual phase transitions reflect immediate sensorimotor attractor stability, not decoupled absent targets.',
        },
      },
    },
    {
      id: 'mcq-04-046',
      number: 46,
      tier: 'Intermediate',
      subfield: 'dynamical-systems-cognition',
      topic: 'Spivey\'s Continuous Mind & Mouse-Tracking',
      sourceAnchor: 'Michael Spivey, The Continuity of Mind (2007)',
      stem: 'When participants move a computer mouse to classify "WHALE" as "Mammal" vs. "Fish," what does the smooth spatial curvature of their cursor toward "Fish" before curving up to "Mammal" demonstrate according to Michael Spivey?',
      options: [
        'Serial discrete stages: first a symbolic lookup strictly outputs "Fish," halts, and then a second module overwrites it with "Mammal"',
        'Continuous graded competition among overlapping semantic attractors simultaneously pulling motor output in real time before settling onto "Mammal"',
        'Pure motor tremor unrelated to semantic category overlap',
        'That whales are biologically classified as fish in connectionist state spaces',
      ],
      correctIndex: 1,
      correctExplanation:
        'Spivey (2007) uses continuous mouse- and eye-tracking trajectories to argue against discrete serial cognitive stages: atypical category members (whale, bat) produce smoothly curved trajectories pulled mid-flight by the competing "Fish" attractor—showing partial activation leaking continuously into action.',
      teachingTakeaway: 'Curved cursor trajectories expose simultaneous continuous attractor pull—not isolated serial stage handoffs.',
      distractorAnalysis: {
        0: {
          trapName: 'Serial Stage Misreading',
          whyTempting: 'Explains why the cursor leans toward Fish first.',
          refutation: 'If discrete stages finished before initiating movement, trajectories would go straight up to Mammal (or make sharp 90-degree corners after false starts), not smooth graded curves modulated by typicality.',
        },
        2: {
          trapName: 'Motor Noise Dismissal',
          whyTempting: 'Easy skeptic reply.',
          refutation: 'Control trials with typical mammals (e.g., "dog") show straight cursor paths, proving semantic competition drives the curvature.',
        },
        3: {
          trapName: 'Taxonomy Confusion',
          whyTempting: 'Play on "whale."',
          refutation: 'Participants accurately click "Mammal"; it is *feature similarity* ("lives in ocean, fins") that exerts temporary attractor pull.',
        },
      },
    },
    {
      id: 'mcq-04-047',
      number: 47,
      tier: 'Advanced',
      subfield: 'dynamical-systems-cognition',
      topic: 'Kelso\'s HKB Coordination Dynamics & Bifurcations',
      sourceAnchor: 'Haken, Kelso & Bunz (1985); J.A.S. Kelso, Dynamic Patterns (1995)',
      stem: 'In Kelso\'s HKB bimanual finger-wagging experiment, what empirical signature proves the sudden jump from anti-phase to in-phase is a dynamical *attractor bifurcation* rather than a symmetric thermostat-like threshold switch?',
      options: [
        'Subjects consciously pause and recite "Switch to symmetric clapping!" before changing phase',
        'Before the jump, phase variance spikes (*critical fluctuations*) and recovery slows; after jumping, slowing frequency back down displays *hysteresis* (remaining trapped in in-phase below the transition speed)',
        'Fingers oscillate identically at every speed from 0.1 Hz to 10 Hz',
        'Anti-phase coordination remains permanently more stable than in-phase at high frequencies',
      ],
      correctIndex: 1,
      correctExplanation:
        'A simple threshold rule ("IF f > f_c THEN in-phase; ELSE anti-phase") switches symmetrically in both directions. HKB predicts and observes *critical fluctuations*, *critical slowing down*, and *hysteresis*: once the anti-phase valley disappears and fingers fall into the deep in-phase attractor, lowering speed restores the empty anti-phase valley without pushing fingers back out.',
      teachingTakeaway: 'Critical fluctuations + critical slowing + hysteresis = unmistakable fingerprint of attractor bifurcation.',
      distractorAnalysis: {
        0: {
          trapName: 'Conscious Command Myth',
          whyTempting: 'Humans feel in control of their fingers.',
          refutation: 'The phase transition occurs involuntarily even when subjects try to maintain anti-phase.',
        },
        2: {
          trapName: 'No-Transition Error',
          whyTempting: 'Denies the phenomenon.',
          refutation: 'Anti-phase reliably collapses into in-phase above ~2–3 Hz.',
        },
        3: {
          trapName: 'Stability Reversal',
          whyTempting: 'Flips the two valleys.',
          refutation: 'In-phase (φ = 0) is the uniquely stable mono-stable attractor at high frequencies.',
        },
      },
    },
    {
      id: 'mcq-04-048',
      number: 48,
      tier: 'Advanced',
      subfield: 'dynamical-systems-cognition',
      topic: 'Randall Beer\'s Evolved CTRNN Categorization',
      sourceAnchor: 'Randall Beer, "The Dynamics of Active Categorical Perception in an Evolved Model Agent", Adaptive Behavior 11 (2003)',
      stem: 'How does Randall Beer\'s 14-neuron evolved CTRNN agent successfully catch falling circles while avoiding falling diamonds without a dedicated symbolic "shape classifier" module?',
      options: [
        'It freezes in place until the object hits its ray sensors, computes a Fourier transform in Mentalese, and steps left or right',
        'It actively scans side-to-side under the falling shape, using continuous sensorimotor movement to steer its coupled neural-environmental trajectory across distinct separatrices in phase space',
        'It relies on a 10,000-layer Transformer pretrained on ImageNet circles and diamonds',
        'It uses hardwired IF-THEN rules written manually by Beer to measure diameter ratios',
      ],
      correctIndex: 1,
      correctExplanation:
        'Beer (2003) analyzed the evolved agent\'s 14-neuron CTRNN coupled to its simulated body and falling objects: the agent *moves actively* to generate temporal optic-ray patterns that drive the coupled brain-world state into opposite sides of a phase-space separatrix—achieving *active categorical perception* without static representational snapshots.',
      teachingTakeaway: 'Active movement + coupled CTRNN phase-space separatrices = categorization without static symbolic classifiers.',
      distractorAnalysis: {
        0: {
          trapName: 'Static Snapshot Fallacy',
          whyTempting: 'Standard vision models classify static images.',
          refutation: 'Beer showed freezing the agent\'s motion destroys its categorization accuracy!',
        },
        2: {
          trapName: 'Modern Scale Anachronism',
          whyTempting: 'ImageNet models classify shapes.',
          refutation: 'Beer\'s 2003 model used just 14 continuous-time ODE neurons evolved via genetic algorithms.',
        },
        3: {
          trapName: 'Hand-Coded Rule Error',
          whyTempting: 'Sounds easy to code by hand.',
          refutation: 'The CTRNN weights were evolved artificially and analyzed post-hoc via phase portraits.',
        },
      },
    },
    {
      id: 'mcq-04-049',
      number: 49,
      tier: 'Advanced',
      subfield: 'dynamical-systems-cognition',
      topic: 'Chemero\'s Radical Embodied Cognitive Science (RECS)',
      sourceAnchor: 'Anthony Chemero, Radical Embodied Cognitive Science (2009)',
      stem: 'Which two theoretical pillars combine to define Anthony Chemero\'s *Radical Embodied Cognitive Science* (RECS)?',
      options: [
        'Fodorian Mentalese syntax plus Smolensky\'s Tensor Product variable binding',
        'Anti-representationalist Ecological Psychology (direct perception of relational affordances) plus Dynamical Systems Theory modeling of coupled animal–environment systems',
        'Cartesian dualism plus Marr\'s Level 2 Algorithmic autonomy',
        'McCulloch–Pitts binary neurons plus Classical STRIPS planning',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chemero (2009) explicitly builds RECS by fusing J.J. Gibson\'s ecological psychology (redefining *affordances* as real relations between animal abilities and environmental features) with van Gelder/Beer-style dynamical modeling—issuing a methodological bet to explain cognition *without* mental representations.',
      teachingTakeaway: 'RECS = Zero internal representations + Relational Gibsonian Affordances + Coupled Dynamical Equations.',
      distractorAnalysis: {
        0: {
          trapName: 'Representation-Heavy Hybrid',
          whyTempting: 'Both are major Suite 04 theories.',
          refutation: 'Mentalese and TPR are intensely representational; RECS is explicitly anti-representational.',
        },
        2: {
          trapName: 'Dualist & Algorithmic Mismatch',
          whyTempting: 'Philosophy jargon.',
          refutation: 'Chemero rejects both dualism and disembodied algorithmic representationalism.',
        },
        3: {
          trapName: 'GOFAI Mix-Up',
          whyTempting: 'Logical models.',
          refutation: 'STRIPS planning is classic GOFAI, the polar opposite of RECS.',
        },
      },
    },
    {
      id: 'mcq-04-050',
      number: 50,
      tier: 'Advanced',
      subfield: 'dynamical-systems-cognition',
      topic: 'Clark vs. Chemero on Embodied Cognition',
      sourceAnchor: 'Andy Clark (1997); Anthony Chemero (2009)',
      stem: 'What marks the clearest theoretical divide between Andy Clark\'s embodied cognition and Anthony Chemero\'s *Radical* Embodied Cognitive Science?',
      options: [
        'Clark believes the body never affects thinking, whereas Chemero believes only muscles think',
        'Clark retains internal action-oriented representations (especially for representation-hungry offline tasks), whereas Chemero seeks to eliminate internal representational posits entirely',
        'Clark rejects dynamic systems theory mathematically, whereas Chemero endorses Mentalese',
        'Clark defends Cartesian dualism, whereas Chemero defends eliminative materialism about physical matter',
      ],
      correctIndex: 1,
      correctExplanation:
        'Students often lump all "embodied" thinkers together. In reality, Clark\'s *Being There* (and later *Surfing Uncertainty*) argues the brain uses minimal, action-oriented internal representations and world-model shortcuts—especially for representation-hungry problems—whereas Chemero\'s *Radical* ECS takes an anti-representational stance.',
      teachingTakeaway: 'Clark = moderate/representation-friendly embodiment; Chemero = radical anti-representational embodiment.',
      distractorAnalysis: {
        0: {
          trapName: 'Caricature of Both Camps',
          whyTempting: 'Exaggerates the split.',
          refutation: 'Clark is famous for *Extended/Embodied* cognition; Chemero is a serious dynamical neuro-ecologist.',
        },
        2: {
          trapName: 'Complete Position Swap',
          whyTempting: 'Reverses labels.',
          refutation: 'Clark celebrates DST for coupled loops (Ch. 8) while Chemero rejects Mentalese.',
        },
        3: {
          trapName: 'Dualist Fiction',
          whyTempting: 'Distractor filler.',
          refutation: 'Neither Clark nor Chemero holds either absurd metaphysical position.',
        },
      },
    },
    {
      id: 'mcq-04-051',
      number: 51,
      tier: 'Expert',
      subfield: 'dynamical-systems-cognition',
      topic: 'Eliasmith & Kaplan–Bechtel Covering-Law Critique',
      sourceAnchor: 'Chris Eliasmith (1996); David Kaplan & William Bechtel, Topics in Cognitive Science 3 (2011)',
      stem: 'Why do Chris Eliasmith (1996) and Kaplan & Bechtel (2011) argue that pure macroscopic dynamical models (like the raw HKB potential equation) fail to provide *causal-mechanistic explanation*?',
      options: [
        'Because differential equations are mathematically incapable of fitting experimental curves accurately',
        'Because unless equation variables and parameters map onto identifiable physical parts and causal interactions (the 3M constraint), they function as predictive *covering-law descriptions* that cannot predict component-lesion interventions',
        'Because cognitive science requires explanations written exclusively in natural English prose without math',
        'Because dynamical systems violate Church–Turing computability',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kaplan & Bechtel (2011) distinguish predicting a trajectory (like Kepler\'s elliptical fits or Kelso\'s HKB equation) from *explaining* how a mechanism produces it. Under the Model-to-Mechanism-Mapping (3M) constraint, variables must correspond to real causal components/operations so the model supports interventionist counterfactuals.',
      teachingTakeaway: 'No 3M component mapping = Kepler-style curve description, not causal-mechanistic explanation.',
      distractorAnalysis: {
        0: {
          trapName: 'Predictive Failure Myth',
          whyTempting: 'Assumes critique targets fit quality.',
          refutation: 'Kaplan & Bechtel explicitly grant HKB fits behavioral trajectories *brilliantly*—their target is explanatory depth, not predictive accuracy.',
        },
        2: {
          trapName: 'Anti-Math Caricature',
          whyTempting: 'Misreads mechanists as qualitative-only.',
          refutation: 'Bechtel actively champions *mathematical* differential modeling inside DME!',
        },
        3: {
          trapName: 'Computability Crossover',
          whyTempting: 'Mixes Subfield 1.',
          refutation: 'The 3M critique concerns *scientific explanation* and interventionism, not Turing decidability.',
        },
      },
    },
    {
      id: 'mcq-04-052',
      number: 52,
      tier: 'Expert',
      subfield: 'dynamical-systems-cognition',
      topic: 'Bechtel & Abrahamsen\'s Dynamic Mechanistic Explanation (DME)',
      sourceAnchor: 'William Bechtel & Adele Abrahamsen, "Dynamic Mechanistic Explanation", SHPS 41 (2010)',
      stem: 'How does Bechtel and Abrahamsen\'s *Dynamic Mechanistic Explanation* (DME) resolve the historical deadlock between New Mechanists and Dynamical Systems theorists?',
      options: [
        'By declaring that biological systems have no decomposable parts and only follow global thermodynamics',
        'By integrating structural/functional *mechanistic decomposition* (parts, feedback loops, organization) with *differential-equation simulation* to explain how nonlinear interactions unfold continuously in time',
        'By replacing all neural ODEs with static Mentalese syllogisms',
        'By claiming that mechanisms only apply to non-living clockwork while dynamics only apply to human consciousness',
      ],
      correctIndex: 1,
      correctExplanation:
        'DME recognizes that static box-and-arrow diagrams fail when feedback loops interact nonlinearly over time (like circadian PER/TIM rhythms or neural oscillators), while pure ODEs fail without part-anchoring. DME unites both: anchor differential variables to real mechanistic components (3M), then simulate their continuous coupled dynamics.',
      teachingTakeaway: 'DME = Mechanistic Parts + Feedback Organization + Differential Equations in Time.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Decomposition Error',
          whyTempting: 'Sounds like Stepp & Chemero.',
          refutation: 'Bechtel insists mechanistic *decomposition* remains half of the explanatory engine.',
        },
        2: {
          trapName: 'Classicist Swap',
          whyTempting: 'Mentions Mentalese.',
          refutation: 'DME embraces continuous nonlinear differential equations.',
        },
        3: {
          trapName: 'Vitalist Split',
          whyTempting: 'Arbitrary boundary.',
          refutation: 'Bechtel\'s flagship DME exemplar is literally *biochemical* circadian clocks inside cells.',
        },
      },
    },
    {
      id: 'mcq-04-053',
      number: 53,
      tier: 'Intermediate',
      subfield: 'dynamical-systems-cognition',
      topic: 'Order Parameters vs. Control Parameters',
      sourceAnchor: 'Haken, Kelso & Bunz (1985); Thelen & Smith (1994)',
      stem: 'In synergetic and dynamical cognitive modeling (such as HKB or infant walking), what distinguishes an *order parameter* from a *control parameter*?',
      options: [
        'An order parameter is an executive command sent from prefrontal cortex; a control parameter is a spinal reflex',
        'An order parameter is the low-dimensional collective variable describing the emergent coordinated pattern (e.g., relative phase φ), whereas a control parameter is a non-specific tuning variable (e.g., speed) that drives the system across stability regimes',
        'An order parameter is always discrete binary; a control parameter is always symbolic',
        'They are identical names for the initial conditions inside a fixed-point basin',
      ],
      correctIndex: 1,
      correctExplanation:
        'In synergetics (Haken, Kelso), an *order parameter* compresses high-dimensional degrees of freedom (muscles, joints) into one macroscopic collective variable (relative phase φ), while a *control parameter* (oscillation frequency) tunes the landscape without encoding the resulting pattern itself.',
      teachingTakeaway: 'Control parameter turns the dial (speed); Order parameter captures the self-organized pattern (relative phase).',
      distractorAnalysis: {
        0: {
          trapName: 'Homunculus Projection',
          whyTempting: '"Order" sounds like giving orders from the top.',
          refutation: 'Synergetic "order" means *spontaneous self-organized order*, explicitly rejecting top-down homuncular commands!',
        },
        2: {
          trapName: 'Discrete/Symbolic Mistake',
          whyTempting: 'Confuses with classical computation.',
          refutation: 'Both parameters in HKB are continuous real-valued quantities.',
        },
        3: {
          trapName: 'Terminology Collapse',
          whyTempting: 'Both are parameters in dynamical models.',
          refutation: 'They play opposite formal roles: control drives bifurcations; order measures the resulting coordination.',
        },
      },
    },
    {
      id: 'mcq-04-054',
      number: 54,
      tier: 'Advanced',
      subfield: 'dynamical-systems-cognition',
      topic: 'William Bechtel\'s Weak Representation Reply to Watt Governor',
      sourceAnchor: 'William Bechtel, "Representations and Cognitive Explanations" (1998)',
      stem: 'How did William Bechtel (1998) challenge Tim van Gelder\'s claim that the Watt centrifugal governor is completely *non-representational*?',
      options: [
        'By discovering tiny engraved numbers on Watt\'s original 1788 brass flyballs',
        'By arguing that the flyball arm angle carries information *about* engine speed specifically *for* the throttle valve—functioning as an internal non-symbolic analog representation inside a feedback mechanism',
        'By proving that Watt\'s governor actually computes fast Fourier transforms in discrete time',
        'By rejecting all notions of physical representation across cognitive science',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bechtel (1998) argued that van Gelder implicitly equated "representation" with *classical discrete symbols*. Under a broader functional/teleological notion of representation (standing in for one variable to guide a downstream component), the flyball arm angle *does* carry speed information for the valve—making the governor analog-representational rather than non-representational.',
      teachingTakeaway: 'Bechtel (1998): Non-symbolic ≠ non-representational; arm angle stands in for engine speed *for* the throttle.',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Fabrication',
          whyTempting: 'Clearly fake.',
          refutation: 'Pure fiction.',
        },
        2: {
          trapName: 'Digital Absurdity',
          whyTempting: 'Technical jargon.',
          refutation: 'Bechtel fully agrees the governor is continuous and non-digital; he contests *anti-representationalism*, not continuity.',
        },
        3: {
          trapName: 'Chemero Reversal',
          whyTempting: 'Sounds like radical dynamics.',
          refutation: 'Bechtel *defends* representations in dynamical mechanisms against Chemero and van Gelder.',
        },
      },
    },
    {
      id: 'mcq-04-055',
      number: 55,
      tier: 'Expert',
      subfield: 'dynamical-systems-cognition',
      topic: 'Neural ODEs & Liquid Time-Constant Networks',
      sourceAnchor: 'Ricky T.Q. Chen et al., NeurIPS (2018); Ramin Hasani et al., AAAI (2021)',
      stem: 'What philosophical boundary do *Neural ODEs* (Chen et al., 2018) and *Liquid Time-Constant (LTC) Networks* (Hasani et al., 2021) collapse in contemporary AI?',
      options: [
        'They prove backpropagation only works on discrete symbolic rule tables',
        'They unify gradient-trained deep neural networks with continuous-time dynamical systems (directly extending Beer\'s CTRNN ODEs with input-adaptive time constants)',
        'They eliminate all continuous weights in favor of fixed McCulloch–Pitts Boolean logic',
        'They confirm that deep learning cannot operate on irregular continuous time-series data',
      ],
      correctIndex: 1,
      correctExplanation:
        'Historically, "connectionism" meant discrete feedforward layers while "dynamical systems" meant hand-crafted differential equations. Neural ODEs parameterize dh/dt directly via neural networks, and Liquid Time-Constant nets explicitly build on Beer-style CTRNN equations with input-dependent decay rates—producing learned, adaptive continuous dynamical intelligences.',
      teachingTakeaway: 'Neural ODEs & Liquid Nets (CTRNN heirs) = deep gradient learning fused directly with continuous differential dynamics.',
      distractorAnalysis: {
        0: {
          trapName: 'Rule-Table Reversal',
          whyTempting: 'Mentions backprop.',
          refutation: 'Neural ODEs use adjoint sensitivity gradients over *continuous* differential trajectories.',
        },
        2: {
          trapName: '1943 Regression',
          whyTempting: 'Uses McCulloch–Pitts.',
          refutation: 'LTCs are continuous-time differential models, the exact opposite of static binary gates.',
        },
        3: {
          trapName: 'Capability Inversion',
          whyTempting: 'Opposite of real strength.',
          refutation: 'Irregular continuous-time data is precisely where Neural ODEs and LTCs outperform discrete-step RNNs.',
        },
      },
    },
    {
      id: 'mcq-04-056',
      number: 56,
      tier: 'Expert',
      subfield: 'dynamical-systems-cognition',
      topic: 'Selective State Space Models (Mamba) vs. Attention',
      sourceAnchor: 'Albert Gu & Tri Dao, "Mamba: Linear-Time Sequence Modeling with Selective State Spaces" (2023)',
      stem: 'Philosophically and architecturally, how do Selective State Space Models like Mamba (Gu & Dao, 2023) reintroduce dynamical systems theory into modern large-scale AI?',
      options: [
        'By replacing continuous hidden state vectors with an external hard-coded SQL database',
        'By discretizing continuous-time linear ODE state-space systems (dx/dt = Ax + Bu) with input-selective gating, achieving linear-time sequence processing via a compact evolving dynamical state',
        'By eliminating all hidden states so outputs depend only on the single current token',
        'By requiring every neuron to fire synchronously at 40 Hz using biological ion channels',
      ],
      correctIndex: 1,
      correctExplanation:
        'SSMs like S4 and Mamba literally originate in continuous control theory state-space differential equations. By making state transition parameters input-selective, Mamba combines dynamical fixed-width state evolution (linear O(N) sequence scaling) with selective information retention—though hybrid attention layers often assist precise long-range copy/binding.',
      teachingTakeaway: 'Mamba SSMs bring classical continuous control-theory ODEs (dx/dt = Ax + Bu) directly to frontier sequence AI.',
      distractorAnalysis: {
        0: {
          trapName: 'Database Retrieval Confabulation',
          whyTempting: 'RAG systems use databases.',
          refutation: 'Mamba compresses history inside an evolving continuous state matrix, not an SQL table.',
        },
        2: {
          trapName: 'Markov-0 Absurdity',
          whyTempting: 'Contrasts with KV caches.',
          refutation: 'Mamba maintains a rich multi-channel continuous hidden state across thousands of tokens.',
        },
        3: {
          trapName: 'Wetware Literalism',
          whyTempting: 'Biological neuro-crossover.',
          refutation: 'Mamba runs standard GPU parallel scans, not biological ion channels.',
        },
      },
    },
    {
      id: 'mcq-04-057',
      number: 57,
      tier: 'Intermediate',
      subfield: 'dynamical-systems-cognition',
      topic: 'Optical Acceleration Cancellation (OAC) in Catching Fly Balls',
      sourceAnchor: 'McBeath, Shaffer & Kaiser (1995); Anthony Chemero (2009)',
      stem: 'Why is an outfielder catching a fly ball via Optical Acceleration Cancellation (OAC) such a celebrated example for Radical Embodied Cognitive Science?',
      options: [
        'Because it proves outfielders run a fast symbolic physics engine solving parabolic drag equations in Mentalese',
        'Because by simply moving forward or backward to keep the ball\'s projected optical rise velocity constant (zero optical acceleration), the outfielder intercepts the ball via direct coupled perception–action without computing an internal trajectory representation',
        'Because baseball players ignore visual input entirely until the ball lands',
        'Because OAC demonstrates that mental representations are strictly required for all ball sports',
      ],
      correctIndex: 1,
      correctExplanation:
        'Rather than taking an initial snapshot, calculating gravity + wind parabola, and running to a predicted landing coordinate, real outfielders exploit a dynamical invariant: running to cancel the ball\'s optical acceleration guarantees interception at the exact landing place and time without internal physics simulation.',
      teachingTakeaway: 'Move so optical acceleration = 0 → body + eye coupling solves interception without inner parabolic calculation.',
      distractorAnalysis: {
        0: {
          trapName: 'Classical Physics-Engine Assumption',
          whyTempting: 'Intuitively we imagine "calculating where the ball will land."',
          refutation: 'Empirical studies show outfielders don\'t run straight to the landing spot via early calculation; they curve along OAC paths.',
        },
        2: {
          trapName: 'Blind Motion Absurdity',
          whyTempting: 'Filler.',
          refutation: 'OAC depends critically on continuous *visual* coupling throughout the run.',
        },
        3: {
          trapName: 'Conclusion Reversal',
          whyTempting: 'Sounds scholarly.',
          refutation: 'OAC is deployed specifically as an *anti-representational* showcase.',
        },
      },
    },
    {
      id: 'mcq-04-058',
      number: 58,
      tier: 'Expert',
      subfield: 'dynamical-systems-cognition',
      topic: 'Stepp, Chemero & Turvey on Topological/Dynamical Explanations',
      sourceAnchor: 'Nigel Stepp, Anthony Chemero & Michael Turvey (2011)',
      stem: 'How do Chemero and Turvey defend pure dynamical explanations against Kaplan and Bechtel\'s (2011) demand for 3M mechanistic decomposition?',
      options: [
        'They concede that dynamical models have zero explanatory value and serve only as noisy graphics',
        'They argue that physics and biology legitimately employ *non-mechanistic topological/dynamical explanations* (e.g., universality classes and macroscopic attractor geometry) that explain substrate-independent constraints invisible at the part-by-part level',
        'They claim that 3M stands for "Mentalese, Modularity, and Marr"',
        'They insist that every differential equation must be rewritten as a discrete Prolog program',
      ],
      correctIndex: 1,
      correctExplanation:
        'Stepp, Chemero & Turvey (2011) push back on mechanistic imperialism: just as thermodynamic universality explains phase transitions identically across completely different molecular substrates, macroscopic dynamical/topological constraints explain *why* diverse neural/bodily systems converge on HKB-style bifurcations regardless of micro-parts.',
      teachingTakeaway: 'Defense against 3M: Macro-dynamical universality explains substrate-general constraints that micro-parts obscure.',
      distractorAnalysis: {
        0: {
          trapName: 'Total Surrender Myth',
          whyTempting: 'Kaplan & Bechtel\'s critique is forceful.',
          refutation: 'Chemero & Turvey vigorously defend dynamical explanations as autonomous scientific explanations.',
        },
        2: {
          trapName: 'Acronym Hallucination',
          whyTempting: 'Cute alliteration.',
          refutation: '3M strictly stands for *Model-to-Mechanism-Mapping*.',
        },
        3: {
          trapName: 'GOFAI Reversal',
          whyTempting: 'Inverts Chemero.',
          refutation: 'Chemero opposes symbolic programming.',
        },
      },
    },
    {
      id: 'mcq-04-059',
      number: 59,
      tier: 'Advanced',
      subfield: 'dynamical-systems-cognition',
      topic: 'Neural Manifolds & Dynamical Neuroscience',
      sourceAnchor: 'Saurabh Vyas, Krishna Shenoy et al., Annual Review of Neuroscience (2020); Barack & Krakauer (2021)',
      stem: 'In modern motor-cortex neuroscience ("computation through dynamics"), why has the dynamical-systems perspective shifted analysis away from single-neuron cosine tuning toward low-dimensional *neural manifolds*?',
      options: [
        'Because single neurons in motor cortex carry zero electrical action potentials during movement',
        'Because population activity evolves along smooth low-dimensional rotational/attractor trajectories driven by recurrent network dynamics rather than representing static muscle angles neuron-by-neuron',
        'Because single-electrode recordings proved the motor cortex uses binary Mentalese trees',
        'Because dynamical systems theory forbids measuring multi-neuron spike trains',
      ],
      correctIndex: 1,
      correctExplanation:
        'Churchland, Shenoy, and Vyas (2012, 2020) showed that individual motor-cortex firing patterns appear bafflingly complex until projected into low-dimensional *neural population state space*, where clean rotational trajectories act as a dynamical engine generating muscle commands over time.',
      teachingTakeaway: 'Motor cortex works via population trajectories on low-dimensional dynamical manifolds, not isolated single-neuron labels.',
      distractorAnalysis: {
        0: {
          trapName: 'Physiology Nonsense',
          whyTempting: 'Overstates single-neuron irrelevance.',
          refutation: 'Individual motor neurons obviously spike vigorously; it is their *explanatory interpretation* that shifts to population dynamics.',
        },
        2: {
          trapName: 'Classical Transplant',
          whyTempting: 'Uses Suite 04 buzzword.',
          refutation: 'Rotational manifold dynamics are continuous population flows, not Mentalese trees.',
        },
        3: {
          trapName: 'Data-Ban Fiction',
          whyTempting: 'Confuses theory with method.',
          refutation: 'Neural manifold discovery *depends* on high-density multi-electrode spike recordings.',
        },
      },
    },
    {
      id: 'mcq-04-060',
      number: 60,
      tier: 'Intermediate',
      subfield: 'dynamical-systems-cognition',
      topic: 'Delay Duration in Thelen–Smith\'s A-not-B Model',
      sourceAnchor: 'Thelen, Schöner, Scheier & Smith, BBS (2001)',
      stem: 'Why do 9-month-old infants typically succeed on the B-trial when allowed to reach *immediately* (0-second delay) after seeing the toy hidden at B, yet revert to perseverating back to A after a 3–5 second delay?',
      options: [
        'Because a 3-second delay causes total retrograde amnesia erasing both A and B from reality',
        'Because the transient visual input activation at B decays over the delay until it drops *below* the lingering motor-memory trace peak accumulated at A during earlier trials',
        'Because infants lose all muscle tone in their arms after 3 seconds of sitting',
        'Because Piaget\'s object-permanence module shuts off automatically on a 3-second hardware timer',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Thelen et al.\'s (2001) Dynamic Field equation, reaching to B happens immediately when the fresh visual hiding cue keeps B\'s peak dominant; during a 3–5s delay without visual anchoring, the transient B-cue decays while the slower-decaying motor-memory trace from repeated A-reaches dominates—pulling the decision attractor back to A!',
      teachingTakeaway: '0s delay → fresh B-cue wins; 3–5s delay → B-cue decays below lingering A motor-memory trace!',
      distractorAnalysis: {
        0: {
          trapName: 'Total Amnesia Overreach',
          whyTempting: 'Delay causes forgetting.',
          refutation: 'If both A and B were erased, infants would reach randomly or nowhere—not systematically back to A!',
        },
        2: {
          trapName: 'Physical Exhaustion Myth',
          whyTempting: 'Mentions motor physics.',
          refutation: 'Infants reach vigorously after the delay—just toward the *wrong* well A.',
        },
        3: {
          trapName: 'Hardware Timer Parody',
          whyTempting: 'Sounds computational.',
          refutation: 'Smooth continuous exponential decay of field activation drives the shift, not a binary timer.',
        },
      },
    },
  ],
};

export default cogsciComputationDynamics;
