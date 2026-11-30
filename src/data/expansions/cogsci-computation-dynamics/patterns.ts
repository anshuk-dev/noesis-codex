import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy';

export const addedWisdom: string[] = [
  'Never confuse *computability* (any function a Turing machine can compute in principle) with *classical cognitive architecture* (the empirical thesis that human minds compute via discrete Mentalese rules).',
  'Systematicity ("John loves Mary" ↔ "Mary loves John") is dialectically sharper than Productivity: even finite vocabularies demand combinatorial structure rather than phrasebook memorization.',
  'Haugeland and Fodor\'s "syntactic engine driving a semantic engine" succeeds because physical neurons respond only to *local* causal shapes while logic ensures semantic truth tracks along.',
  'Pylyshyn\'s Cognitive Penetrability splits fixed hardwired architecture (impenetrable) from malleable represented beliefs (penetrable)—turning even Kosslyn\'s mental scanning into a tacit-knowledge test.',
  'Marr\'s three levels warn against level-mixing: Computational (what & why), Algorithmic (data format & steps), and Implementational (wetware/silicon) constrain but underdetermine each other.',
  'Separate the three Frame crises: McCarthy–Hayes (logical persistence axioms), Dennett (real-time relevance screening without checking everything), and Fodor (isotropic/Quinean global abduction).',
  'Fodor (1983, 2000) is both CTM\'s greatest champion and fiercest internal critic: local syntax explains encapsulated modules while stalling on isotropic central common sense.',
  'Fodor & Pylyshyn (1988) never claim neural networks are weak calculators; they trap connectionists in a fork—either implement classical symbol trees or abandon systematic human thought.',
  'Smolensky\'s Tensor Product Representations (Role ⊗ Filler) break vector-addition symmetry without concatenative substrings, answering Fodor & Pylyshyn via linear algebra.',
  'Van Gelder and Chalmers separate *functional compositionality* (reliable compose/transform/decompose maps, e.g., RAAM) from *concatenative* physical token containment.',
  'Hadley\'s Strong Systematicity exposes the "Weak Systematicity" illusion: generalizing a word to a novel partner in an old slot isn\'t the same as handling a brand-new grammatical role.',
  'Modern Transformer MLPs rediscover PDP superposition (packing sparse features in near-orthogonal directions), while Query–Key attention performs soft dynamic variable binding.',
  'Van Gelder\'s Watt Governor argument attacks computationalism via *time and coupling*: coupled differential state variables regulate continuously without discrete steps or internal representations.',
  'Thelen & Smith\'s wrist-weight and standing-up manipulations break the Piagetian "missing object concept" story: changing bodily posture shifts the infant A-not-B motor attractor immediately.',
  'Clark & Toribio\'s "representation-hungry" problems mark where radical anti-representationalism hits its limit: counterfactuals, distal targets, and abstract rules demand internal stand-ins.',
  'Kaplan & Bechtel\'s 3M constraint bridges the dynamics–mechanism war: differential equations *describe* until anchored to real parts and interventions (Dynamic Mechanistic Explanation).',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-lot-syntactic-engine',
    topic: 'Mentalese & "Syntactic Engine Driving a Semantic Engine"',
    subfield: 'classical-lot-cognition',
    noviceExplanation:
      'Think of a blindfolded chess assistant moving wooden pieces strictly by engraved notches on their bases—never knowing what "King" or "Checkmate" means—yet following rules so well-designed that every move makes brilliant strategic sense. Fodor says your brain runs an inner symbol language ("Mentalese") the exact same way!',
    expertDefense:
      'Fodor (1975, 1987) grounds intentional realism (RTM) and CTM in two pillars: concept-learning requires an antecedent hypothesis-testing medium (Mentalese), and Haugeland\'s syntactic-engine principle resolves how physical neural causation tracks non-local semantic truth without a homunculus—because formal syntactic structure locally mirrors semantic validity. Productivity, Systematicity, and Inferential Coherence empirically corroborate combinatorial Mentalese syntax.',
    socraticSequence: [
      'Could a 1-year-old infant think "Mama isn\'t here" before speaking English—and if so, what medium carries that structured thought?',
      'A brain neuron can\'t physically touch the Eiffel Tower when you think about Paris—so what *local* property inside your head lets brain rules respect truth about Paris?',
      'If syntax is strictly local and blind to outside context, what happens when your detective brain needs an unexpected botany fact to solve a murder mystery (Fodor\'s isotropy)?',
    ],
    memorableAnalogy:
      'Formal logic proof-checking: matching shapes like P and P → Q mechanically without reading English definitions, while soundness guarantees truth rides along.',
    commonAudienceTrap:
      'Assuming "Language of Thought" means thinking silently in English words, or forgetting that Fodor himself later argued CTM fails for central abductive reasoning.',
  },
  {
    id: 'script-frame-isotropy-paradox',
    topic: 'McCarthy–Hayes Frame Problem & Fodorian Isotropy',
    subfield: 'classical-lot-cognition',
    noviceExplanation:
      'Suppose a robot sees a ticking bomb on a wagon with its spare battery. Smart robot R1 pulls the wagon—and blows up because the bomb was *on* the wagon! Smarter robot R2 tries to think through every consequence first, and freezes proving "moving the wagon won\'t change the ceiling color" until boom! Knowing what *matters right now* without checking everything you know is the deepest puzzle of classical AI.',
    expertDefense:
      'While McCarthy & Hayes (1969) formulated the logical frame problem of specifying non-change persistence axioms (partially tamed via STRIPS/situation calculus in closed worlds), Dennett (1984) isolated the epistemological relevance crisis. Fodor (1983, 2000) generalized this into the Isotropy and Quineanism of central belief fixation: because any belief can confirm any hypothesis and simplicity is global over the web of belief, strictly local syntactic rules cannot bound abduction.',
    socraticSequence: [
      'Why didn\'t simply adding a rule "IGNORE IRRELEVANT CONSEQUENCES" save Dennett\'s robot R2D1?',
      'In a closed chess game (STRIPS world), why is tracking non-changes easy compared to walking into a cluttered kitchen?',
      'If Fodor is right that perceptual modules are encapsulated while central reasoning is isotropic, why does Massive Modularity face an "input-switchboard regress"?',
    ],
    memorableAnalogy:
      'A meticulous accountant auditing every paperclip receipt in the building while the office catches fire—unless an instinctive relevance filter skips 99.9% of files.',
    commonAudienceTrap:
      'Equating the solved closed-world STRIPS persistence trick with solving Dennett and Fodor\'s open-world relevance and confirmation holism.',
  },
  {
    id: 'script-fp-dilemma-smolensky',
    topic: 'Fodor & Pylyshyn (1988) vs. Smolensky, Chalmers & Hadley',
    subfield: 'connectionism-neural-nets',
    noviceExplanation:
      'In 1988, Fodor & Pylyshyn cornered neural network fans with a brutal fork: "Anyone who understands *John loves Mary* automatically understands *Mary loves John*. Your messy neural clouds either smuggle classic symbol-boxes inside (so you\'re just building our computer slowly!) or fail to explain human thought!" Connectionists fought back with clever math—multiplying role-vectors by word-vectors (Smolensky) and checking if networks truly generalize to brand-new word slots (Hadley).',
    expertDefense:
      'Fodor & Pylyshyn (1988) concede Turing-universality to neural networks while posing an architectural dilemma: Implementational Connectionism merely realizes classical LOT syntax at Marr\'s hardware level, whereas Eliminative Connectionism lacks combinatorial constituent structure needed for Systematicity and Inferential Coherence. Van Gelder (1990) and Chalmers (1990) decouple functional from concatenative compositionality via RAAM vector transformations; Smolensky (1990) engineers algebraic Role ⊗ Filler tensor binding; and Hadley (1994) sharpens the empirical bar from Weak to Strong Systematicity—prefiguring SCAN/COGS OOD tests.',
    socraticSequence: [
      'If you represent "John loves Mary" simply by adding vector(John) + vector(loves) + vector(Mary), what happens when you compare it to "Mary loves John"?',
      'Does a neural vector *have* to contain literal spatial copies of "John" and "Mary" inside it to count as compositional—or can Gödel-style algebraic encoding suffice?',
      'If a network saw "cat" as a Subject in other sentences, does generalizing "cat chases dog" prove Strong Systematicity?',
    ],
    memorableAnalogy:
      'Smoothie vs. Bento Box vs. Frequency-Multiplexed Radio: vector addition smears ingredients together (smoothie), classical syntax uses separate plastic compartments (bento box), and Smolensky\'s Tensor Products encode separate streams on orthogonal carrier frequencies.',
    commonAudienceTrap:
      'Thinking Fodor & Pylyshyn claimed neural nets *cannot compute* functions, when their actual argument is an *explanatory dilemma* about architectural systematicity.',
  },
  {
    id: 'script-superposition-churchland-transformers',
    topic: 'Churchland\'s State-Space Semantics & Modern Transformer Superposition',
    subfield: 'connectionism-neural-nets',
    noviceExplanation:
      'Instead of storing definitions like a dictionary, neural nets learn geometry: "dog" and "wolf" sit next to each other in a vast multi-dimensional landscape, and thinking is sliding smoothly through that space. Modern AI models pack *more* concepts than they have neurons by tilting concepts at near-perpendicular angles—which makes them shockingly powerful, yet hard to read inside!',
    expertDefense:
      'Paul Churchland (1989, 2012) replaces propositional RTM with continuous synaptic activation manifolds and prototype partitions—exposing himself to Fodor & Lepore\'s (1992) semantic holism critique that weight-space differences destabilize shared meaning. Contemporary mechanistic interpretability (Elhage et al., 2022) formalizes this geometry inside Transformer MLPs as polysemantic *superposition* (embedding m > d sparse features via Johnson–Lindenstrauss near-orthogonality), pairing Query–Key dynamic attention binding with Sparse Autoencoder feature disentanglement.',
    socraticSequence: [
      'How can a neural network with only 1,000 hidden dimensions store 50,000 distinct concepts without collapsing them into mush?',
      'If meaning is determined by the full geometry of your synaptic weight matrix (Churchland), how can two people with different brains mean the exact same thing by "goldfish"?',
      'How do Transformer Query–Key heads fix the classic PDP variable-binding flaw that plagued simple feedforward vector sums?',
    ],
    memorableAnalogy:
      'Packing 1,000 near-perpendicular compass needles into a 3D room—mostly separable as long as only a few point brightly at once (sparsity), yet messy when too many fire together (interference).',
    commonAudienceTrap:
      'Confusing *distributed* encoding (many units per feature) with *completely unstructured* representations, or ignoring how attention heads reintroduce soft slot-binding.',
  },
  {
    id: 'script-watt-governor-a-not-b',
    topic: 'Watt\'s Governor, Kelso HKB & Thelen–Smith\'s A-not-B Dynamics',
    subfield: 'dynamical-systems-cognition',
    noviceExplanation:
      'Imagine engineers building a robotic steam regulator with sensors, binary numbers, and an "IF speed > 60 THEN close valve" program—while James Watt solved it in 1788 with two spinning brass balls linked directly to the throttle! Van Gelder says real minds often work like Watt\'s spinning governor: continuously locked with body and world in smooth physics, not running step-by-step computer code.',
    expertDefense:
      'Tim van Gelder (1995) uses Watt\'s centrifugal governor to showcase non-computational, non-representational continuous reciprocal causation (CRC), shifting explanation from discrete symbolic algorithms to phase-space attractors and bifurcations. Empirical anchors include Kelso\'s HKB bimanual phase-transition potential (V(φ), critical fluctuations, hysteresis) and Thelen & Smith\'s (2001) dynamic field model of Piaget\'s A-not-B error—where motor-memory traces, posture, and wrist-weight perturbations dissolve classical "object concept deficit" stories.',
    socraticSequence: [
      'Why couldn\'t you assign a clean "representation of engine speed" to the angle of Watt\'s governor arms without trivializing the word "representation"?',
      'When you speed up wagging your two index fingers until they snap into symmetric clapping, did a motor program command "SWITCH"—or did the anti-phase valley flatten out?',
      'If adding small wrist weights or standing a baby up erases the classic A-not-B reaching error, what does that prove about Piaget\'s "immature object concept"?',
    ],
    memorableAnalogy:
      'Two coupled dance partners adjusting balance every millisecond through touch (CRC + attractors) versus exchanging typed email instructions between moves (classical sense–think–act).',
    commonAudienceTrap:
      'Claiming dynamicists deny the brain matters, or thinking "nonlinear dynamics" automatically means "no representations can ever exist anywhere."',
  },
  {
    id: 'script-representation-hungry-dme',
    topic: 'Chemero\'s RECS, Representation-Hungry Domains & Bechtel\'s DME',
    subfield: 'dynamical-systems-cognition',
    noviceExplanation:
      'Radical dynamicists like Chemero say we can explain walking or catching a ball with zero inner mental pictures—just body-world physics. Fair enough for catching a ball right in front of you! But Andy Clark asks: how do you plan a trip to Mars, think about dinosaurs, or imagine something *not here right now*? And William Bechtel adds: equations alone only *describe* patterns until you tie them back to real brain parts!',
    expertDefense:
      'Chemero\'s Radical Embodied Cognitive Science (2009) fuses Gibsonian relational affordances with Beer-style CTRNN dynamical models to eliminate internal representations. Two decisive counter-pressures shape the frontier: (1) Clark & Toribio (1994) identify *representation-hungry* domains (absent, distal, counterfactual, abstract targets) where continuous sensorimotor coupling breaks down; (2) Eliasmith (1996) and Kaplan & Bechtel (2011) enforce the 3M constraint, culminating in Bechtel & Abrahamsen\'s Dynamic Mechanistic Explanation (2010) and modern continuous-time AI (Neural ODEs, Liquid Nets, Mamba SSMs).',
    socraticSequence: [
      'When an outfielder catches a fly ball by matching optical acceleration, no inner parachute equation is needed—now what happens when she sits in a dark room planning *next Tuesday\'s* game?',
      'If Kelso\'s HKB equation predicts finger phase flips accurately without mentioning a single neuron or muscle fiber, is it an *explanation* or a *covering-law curve fit*?',
      'How do Bechtel\'s Dynamic Mechanistic Explanation and modern Liquid/Mamba networks unite structural parts with continuous differential time?',
    ],
    memorableAnalogy:
      'Kepler\'s orbital ellipses (pure descriptive dynamics) + Newton\'s gravitational bodies (mechanistic decomposition) → full causal understanding.',
    commonAudienceTrap:
      'Setting up a false cage match where "Dynamics" and "Mechanism" must destroy each other, missing Bechtel\'s DME synthesis and Clark\'s representation-hungry boundary.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Locality vs. Globality Scissors',
    subfield: 'classical-lot-cognition',
    mechanics:
      'Mechanical computability requires operations to depend strictly on local formal properties—yet holistic cognitive tasks (relevance, simplicity, confirmation) depend on global context across all beliefs.',
    canonicalExamples: ['Dennett\'s Cognitive Wheels (R1D1/R2D1)', 'Fodor\'s Isotropy & Quineanism', 'LLM long-context needle/distractor sensitivity'],
    recognitionCue: 'Any argument showing an architecture solves toy microworlds cleanly yet stalls when arbitrary background knowledge becomes relevant.',
    teachingHook: 'Make rules strictly local so hardware runs without a homunculus—and immediately lose the ability to check global common sense cheaply.',
    linkedConceptIds: ['syntactic-vs-semantic-engine', 'frame-problem-mccarthy-hayes', 'isotropy-quinean-holism'],
  },
  {
    name: 'Architectural vs. Content Attribution (Pylyshyn\'s Razor)',
    subfield: 'classical-lot-cognition',
    mechanics:
      'Separates effects caused by fixed computational primitives (cognitively impenetrable) from effects caused by represented tacit knowledge and beliefs (cognitively penetrable).',
    canonicalExamples: ['Kosslyn vs. Pylyshyn Mental Scanning Debate', 'Müller-Lyer persistence', 'Firestone & Scholl vs. Lupyan on perception'],
    recognitionCue: 'Whenever an experimenter assumes a behavioral curve (like reaction time proportional to imagined distance) reflects hardware geometry rather than simulated belief.',
    teachingHook: 'Change what the subject believes about the task; if the curve flips rationally, you\'re looking at software beliefs, not silicon!',
    linkedConceptIds: ['pylyshyn-cognitive-architecture', 'marr-three-levels'],
  },
  {
    name: 'Level-Conflation Trap (Marr\'s Three Tiers)',
    subfield: 'classical-lot-cognition',
    mechanics:
      'Mistaking claims at one Marrian level (e.g., Computational optimality or Implementational neural hardware) for direct refutation or proof of an Algorithmic/Representational hypothesis.',
    canonicalExamples: ['Confusing Turing-completeness with LOT syntax', 'Equating neural backpropagation with Computational Bayesianism'],
    recognitionCue: 'Look for "Neurons aren\'t binary gates, therefore CTM is false" or "Optimal Bayes fits behavior, therefore the brain computes Bayes\' rule explicitly."',
    teachingHook: 'Ask: "Are we fighting over the *math problem* (L1), the *recipe & data format* (L2), or the *wetware* (L3)?"',
    linkedConceptIds: ['marr-three-levels', 'fodor-pylyshyn-systematicity-dilemma'],
  },
  {
    name: 'The Implementationalist–Eliminativist Fork',
    subfield: 'connectionism-neural-nets',
    mechanics:
      'Challenges any non-classical architecture: if you match classical structural behavior by mimicking symbol trees, you\'re merely hardware implementation; if you reject structural trees, you fail systematicity.',
    canonicalExamples: ['Fodor & Pylyshyn (1988) vs. PDP', 'Fodor & McLaughlin (1990) vs. Smolensky TPR', 'Marcus (2001) vs. SRNs'],
    recognitionCue: 'A two-pronged dilemma conceding computational equivalence while contesting *explanatory novelty*.',
    teachingHook: 'The classic fork: "Either you\'re an expensive way to build our LISP machine, or your mind can\'t tell *John loves Mary* from *Mary loves John*."',
    linkedConceptIds: ['fodor-pylyshyn-systematicity-dilemma', 'tensor-product-variable-binding', 'smolensky-subsymbolic-paradigm'],
  },
  {
    name: 'Superposition vs. Crosstalk Tradeoff',
    subfield: 'connectionism-neural-nets',
    mechanics:
      'Encoding multiple items across overlapping shared units delivers huge storage capacity, prototype similarity, and damage tolerance—at the constant cost of interference, catastrophic forgetting, and role-filler smearing.',
    canonicalExamples: ['PDP distributed overlap', 'Catastrophic forgetting (McCloskey & Cohen)', 'Anthropic Toy Models of Superposition (Elhage et al.)'],
    recognitionCue: 'Whenever shared weights produce effortless generalization *and* sudden overwriting or polysemantic confusion.',
    teachingHook: 'Sharing piano keys lets small boards play symphonies—until two chords stomp on the same keys simultaneously.',
    linkedConceptIds: ['localist-vs-distributed-representation', 'pdp-parallel-distributed-processing', 'transformer-attention-superposition'],
  },
  {
    name: 'Concatenative vs. Functional Escape',
    subfield: 'connectionism-neural-nets',
    mechanics:
      'Breaks a classical necessity claim by showing a mathematical property (compositional structure-sensitivity) can be realized *functionally* via invertible algebraic maps rather than *spatially* via literal juxtaposed sub-tokens.',
    canonicalExamples: ['van Gelder (1990) Functional Compositionality', 'Chalmers (1990) RAAM Active→Passive', 'Smolensky (1990) Tensor Products'],
    recognitionCue: 'Whenever a critic assumes "constituent parts" must mean "literal physical sub-strings stored side-by-side."',
    teachingHook: 'Prime-factorized Gödel numbers carry exact constituents without tiny digits sitting inside them.',
    linkedConceptIds: ['functional-vs-concatenative-compositionality', 'classical-binding-concatenative-syntax', 'tensor-product-variable-binding'],
  },
  {
    name: 'Training-Distribution Laundering (Weak vs. Strong OOD)',
    subfield: 'connectionism-neural-nets',
    mechanics:
      'Mistaking statistical recombination of components already observed in identical syntactic slots (Weak Systematicity) for genuine abstract variable generalization to withheld roles (Strong Systematicity).',
    canonicalExamples: ['Hadley (1994) critique of early SRNs', 'Lake & Baroni SCAN (2018)', 'Kim & Linzen COGS (2020)'],
    recognitionCue: 'Check the train/test split: did the test word ever appear in that exact grammatical role during training?',
    teachingHook: 'Don\'t brag that a student mastered algebra until you swap in an unseen letter *z* in a brand-new slot!',
    linkedConceptIds: ['hadley-degrees-of-systematicity', 'elmans-srn-syntactic-structure', 'tracts-neuro-symbolic-ood'],
  },
  {
    name: 'Algebraic vs. Temporal Binding Duality',
    subfield: 'connectionism-neural-nets',
    mechanics:
      'Neural networks solve variable binding along two dual axes: multiplying role × filler in extra *vector/spatial dimensions* (Smolensky TPR) or synchronizing role + filler in *oscillatory time slots* (Hummel–Holyoak LISA).',
    canonicalExamples: ['Smolensky TPR outer products', 'Hummel & Holyoak LISA phase-locking', 'Transformer Q-K positional/attention binding'],
    recognitionCue: 'Any neural solution to "Who did what to whom?" without hard-coded localist pointers.',
    teachingHook: 'Either expand into tensor space (more axes) or multiplex in time (flash Agent+John on beat 1, Patient+Mary on beat 2).',
    linkedConceptIds: ['tensor-product-variable-binding', 'hummel-holyoak-dynamic-binding', 'transformer-attention-superposition'],
  },
  {
    name: 'Anti-Representational Coupling Shift',
    subfield: 'dynamical-systems-cognition',
    mechanics:
      'Dissolves apparent internal symbolic modules by showing continuous closed-loop physical/bodily dynamics exploit real-time environmental structure directly.',
    canonicalExamples: ['van Gelder\'s Watt Governor', 'Thelen & Smith\'s A-not-B wrist-weight flip', 'Beer\'s active-scanning CTRNN agent'],
    recognitionCue: 'When changing posture, limb weight, or continuous movement speed immediately alters a supposedly "purely conceptual" mistake.',
    teachingHook: 'Before inventing a mental calculator inside the skull, check whether body + world motion already solves the problem on the fly!',
    linkedConceptIds: ['watt-governor-anti-computationalism', 'continuous-reciprocal-causation', 'thelen-smith-a-not-b-dynamics'],
  },
  {
    name: 'Continuous Bifurcation vs. Discrete Rule Switch',
    subfield: 'dynamical-systems-cognition',
    mechanics:
      'Smooth, non-specific quantitative drift in a control parameter triggers an abrupt qualitative reorganization (attractor creation/annihilation) accompanied by variance spikes and hysteresis.',
    canonicalExamples: ['Kelso\'s HKB finger phase flip', 'Horse trot-to-gallop transition', 'Developmental motor milestones (Thelen & Smith)'],
    recognitionCue: 'Look for *critical fluctuations* + *hysteresis* (path-dependent reverse transition) instead of symmetric threshold switching.',
    teachingHook: 'Why doesn\'t slowing your fingers back down snap them back to anti-phase at the exact same speed? Hysteresis proves attractor geometry!',
    linkedConceptIds: ['phase-space-attractors-bifurcations', 'kelso-hkb-coordination-dynamics', 'thelen-smith-a-not-b-dynamics'],
  },
  {
    name: 'Decoupling Escalation (Representation-Hungry Boundary)',
    subfield: 'dynamical-systems-cognition',
    mechanics:
      'As target phenomena move from immediate coupled perception-action toward absent, distal, counterfactual, or abstract states, purely external coupling starves and internal stand-ins become indispensable.',
    canonicalExamples: ['Clark & Toribio (1994) counterfactual planning', 'Spivey continuous attractor competition vs. offline arithmetic', 'Neural State Space Models needing attention retrieval'],
    recognitionCue: 'Ask: "Is the cognitive target physically present and driving sensor inputs *right now*?"',
    teachingHook: 'Watt governors work only while bolted to a spinning engine; planning next year\'s vacation needs inner stand-ins.',
    linkedConceptIds: ['representation-hungry-problems', 'chemero-radical-embodied-cognition', 'continuous-reciprocal-causation'],
  },
  {
    name: 'Kepler-vs-Newton Explanatory Ascent (3M Bridge)',
    subfield: 'dynamical-systems-cognition',
    mechanics:
      'Macroscopic dynamical laws predict trajectories cleanly (Kepler) yet remain phenomenologically descriptive until variables map onto real causal components and feedback loops (Newton / DME).',
    canonicalExamples: ['Kaplan & Bechtel 3M Critique of pure HKB', 'Bechtel & Abrahamsen circadian PER/TIM DME', 'Eliasmith\'s critique of van Gelder'],
    recognitionCue: 'Distinguish predicting a curve from predicting what happens when you lesion or pharmacologically perturb Part X.',
    teachingHook: 'Curve-fits tell you *what* trajectory happens; 3M + DME tell you *what breaks* when you cut a wire.',
    linkedConceptIds: ['explanatory-vs-descriptive-dynamics-critique', 'bechtel-dynamic-mechanistic-explanation', 'kelso-hkb-coordination-dynamics'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'mind-metaphysics-dualism',
    targetSuiteTitle: 'Dualism, Physicalism & Mental Causation',
    bridgeConcept: 'Multiple Realizability & Functional Architecture',
    structuralParallel:
      'Marr\'s Level 1/2 autonomy and Turing multiple realizability directly operationalize Putnam/Fodor\'s functionalist anti-reductionism—while Bechtel\'s 3M mechanistic constraints echo Kim\'s causal-grounding pressure.',
    keyContrast:
      'Suite 01 focuses on metaphysical supervenience and causal exclusion; Suite 04 examines concrete computational vs. connectionist vs. dynamical cognitive architectures.',
    teachingBridge:
      'Ask: "If a Watt governor and a digital microcontroller regulate the exact same steam speed, do they share the same *cognitive* kind?"',
  },
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Content & Externalism',
    bridgeConcept: 'RTM Mental Content vs. Anti-Representationalism',
    structuralParallel:
      'Fodor\'s Representational Theory of Mind requires naturalized semantics (asymmetric causal dependency / teleosemantics) for Mentalese symbols, while Chemero\'s RECS attempts to bypass mental content altogether.',
    keyContrast:
      'Suite 02 investigates *how* symbols get their semantic meaning (Twin Earth, Dretske, Millikan); Suite 04 investigates *what syntactic/vector/dynamical vehicles* carry and transform them.',
    teachingBridge:
      'Connect Fodor\'s "syntactic engine driving semantic engine" directly to Suite 02\'s question: what anchors the semantic side to the world?',
  },
  {
    targetSuiteId: 'cogsci-4e-predictive',
    targetSuiteTitle: '4E Cognition & Predictive Processing',
    bridgeConcept: 'Radical Embodiment, Active Inference & Representation-Hungry Limits',
    structuralParallel:
      'Van Gelder\'s CRC, Thelen–Smith\'s embodied dynamics, and Chemero\'s RECS form the dynamical backbone of 4E Enactivism—while Clark\'s representation-hungry challenge leads straight into Predictive Processing generative models.',
    keyContrast:
      'Suite 04 focuses on the foundational 3-way architecture war (Classical LOT vs. Connectionism vs. Dynamics); Suite 05 expands into Extended Mind (Otto\'s Notebook), Enactivism, and Free Energy minimization.',
    teachingBridge:
      'Trace the arc from Clark & Toribio (1994) → Clark (1997) *Being There* → Clark (2016) *Surfing Uncertainty*.',
  },
  {
    targetSuiteId: 'cogsci-architecture-concepts',
    targetSuiteTitle: 'Modularity, Concepts & Metacognition',
    bridgeConcept: 'Encapsulated Modules vs. Isotropic Central Thought & Concept Atomism',
    structuralParallel:
      'Fodor\'s Modularity thesis (encapsulated input systems vs. isotropic/Quinean central cognition) and Pylyshyn\'s cognitive penetrability directly shape concept structure and perceptual modularity debates.',
    keyContrast:
      'Suite 04 traces why isotropy threatens Classical CTM computationally; Suite 06 explores Massive Modularity, prototype vs. theory-theory concepts, and animal metacognition.',
    teachingBridge:
      'Show how Fodor\'s "pet fish" compositionality challenge links Mentalese syntax directly to theories of conceptual prototypes.',
  },
  {
    targetSuiteId: 'neuro-reduction-mechanisms',
    targetSuiteTitle: 'Neuroreductionism, Mechanisms & Fallacies',
    bridgeConcept: 'Eliminative Materialism, State-Space Semantics & 3M Mechanisms',
    structuralParallel:
      'Paul Churchland\'s vector state-space semantics powers his Eliminative Materialism against folk psychology, while Craver and Bechtel\'s New Mechanism / DME supplies the 3M standard auditing dynamical models.',
    keyContrast:
      'Suite 07 focuses on Craver\'s mutual manipulability and Bennett–Hacker\'s mereological fallacy; Suite 04 highlights how connectionist vectors and differential dynamics compete with symbolic LOT.',
    teachingBridge:
      'Pair Churchland\'s *A Neurocomputational Perspective* (Suite 04) with his attack on folk-psychological propositional attitudes (Suite 07).',
  },
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
    bridgeConcept: 'Superposition, Attention Binding & OOD Systematicity',
    structuralParallel:
      'Anthropic\'s Toy Models of Superposition and SAE dictionary learning literally rediscover PDP distributed superposition, while SCAN/COGS/MLC test Fodor & Pylyshyn\'s 1988 systematicity challenge on Transformers.',
    keyContrast:
      'Suite 04 establishes the classical, connectionist, and dynamical foundations (Smolensky TPR, Elman SRN, Hadley, Beer CTRNN); Suite 11 examines scaling laws, circuit interpretability, and LLM world models.',
    teachingBridge:
      'Show students that mechanistic interpretability is *connectionist philosophy of mind with linear algebra probes*.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-mentalese-equals-english',
    trapName: 'Mentalese = Inner Natural Language (English in the Head)',
    subfield: 'classical-lot-cognition',
    severity: 'Classic',
    confusedPair: 'Innate Non-Natural Mentalese vs. Silent Inner Speech',
    whySmartLearnersFallForIt:
      'Humans often experience conscious inner monologue in English or their native tongue, making "Language of Thought" sound like subvocalized natural language.',
    exactDistinction:
      'Fodor\'s Mentalese is an *innate, non-natural* computational representational code shared (in partial/domain forms) by pre-linguistic human infants and non-human animals—precisely because learning a first natural language *presupposes* Mentalese.',
    primarySourceDisproof: 'Jerry Fodor, The Language of Thought (1975), Ch. 2: learning English requires formulating truth-condition hypotheses in a preexisting inner code.',
    quickDiagnosticTest: 'Ask: "According to Fodor, can a 6-month-old infant or chimpanzee have thoughts in LOT before speaking English?" (Yes!)',
    argueToExposeIt: 'Point out that natural languages are *ambiguous* ("visiting relatives can be boring"), whereas Mentalese tokens are unambiguous formal symbols.',
  },
  {
    id: 'dist-isotropy-equals-encapsulation',
    trapName: 'Fodor Says Central Cognition Is Modular',
    subfield: 'classical-lot-cognition',
    severity: 'Lethal',
    confusedPair: 'Encapsulated Perceptual Input Systems vs. Isotropic/Quinean Central Systems',
    whySmartLearnersFallForIt:
      'Fodor is famous for *The Modularity of Mind*, so learners mistakenly assume he endorses "Massive Modularity" across the whole brain.',
    exactDistinction:
      'Fodor argues *only* peripheral perceptual and linguistic *input systems* are domain-specific and informationally encapsulated; *central cognition* (abduction, belief fixation) is non-modular, isotropic, and Quinean—and Fodor fiercely attacked Massive Modularity (Pinker, Carruthers) in 2000!',
    primarySourceDisproof: 'Jerry Fodor, The Modularity of Mind (1983), Part IV; The Mind Doesn\'t Work That Way (2000).',
    quickDiagnosticTest: 'Check: Did Fodor defend modularity of *everything* (Pinker/Carruthers) or *only input modules* against holistic central cognition?',
    argueToExposeIt: 'Quote Fodor\'s First Law of the Nonexistence of Cognitive Science: global central processes defeat modular computational analysis.',
  },
  {
    id: 'dist-logical-frame-equals-epistemic',
    trapName: 'STRIPS Solved Dennett\'s Frame Problem Completely',
    subfield: 'classical-lot-cognition',
    severity: 'Subtle',
    confusedPair: 'Closed-World Logical Persistence Axioms vs. Open-World Epistemological Relevance',
    whySmartLearnersFallForIt:
      'AI textbooks often note that STRIPS or successor-state axioms "solved the frame problem," leading students to think Dennett and Fodor were simply out of date.',
    exactDistinction:
      'Successor-state axioms solve the *narrow technical/logical* problem of encoding non-changes inside a pre-defined finite set of fluents; they do *not* solve Dennett\'s epistemological problem of determining in real time which novel features of an open world belong in the relevant frame at all.',
    primarySourceDisproof: 'Daniel Dennett, "Cognitive Wheels" (1984); Murray Shanahan, Solving the Frame Problem (1997).',
    quickDiagnosticTest: 'Ask: "Who selected the bounded list of relevant predicates before the planner ran?"',
    argueToExposeIt: 'Point to Dennett\'s R2D1 robot: even tagging facts "irrelevant" still leaves an open-world relevance bottleneck.',
  },
  {
    id: 'dist-turing-computability-equals-ctm',
    trapName: 'Church–Turing Thesis Proves the Brain Is a Classical Turing Computer',
    subfield: 'classical-lot-cognition',
    severity: 'Subtle',
    confusedPair: 'Mathematical Computability Equivalence vs. Empirical Cognitive Architecture',
    whySmartLearnersFallForIt:
      'Because any continuous dynamical differential equation can be *approximated/simulated* on a digital computer, students infer the brain *is* a digital symbol manipulator.',
    exactDistinction:
      'Simulating a physical system (like a hurricane or Watt governor) on a Turing machine does NOT make the hurricane or governor *a symbolic computer*—CTM is an empirical claim about *how* cognition actually operates causally via Mentalese syntax, not merely whether its I/O is simulable.',
    primarySourceDisproof: 'Tim van Gelder (1995); Gualtiero Piccinini, Physical Computation (2015).',
    quickDiagnosticTest: 'Ask: "Does simulating a thunderstorm in Python prove clouds manipulate discrete symbolic strings?"',
    argueToExposeIt: 'Separate *computational modeling of* a phenomenon (weather simulation) from *computational explanation by* symbol manipulation.',
  },
  {
    id: 'dist-fp-claims-nets-noncomputational',
    trapName: 'Fodor & Pylyshyn (1988) Claim Neural Nets Cannot Compute Complex Functions',
    subfield: 'connectionism-neural-nets',
    severity: 'Lethal',
    confusedPair: 'Computational Power (Universal Approximation) vs. Architectural Explanation of Systematicity',
    whySmartLearnersFallForIt:
      'Knowing Minsky & Papert (1969) proved single-layer perceptrons couldn\'t compute XOR, learners confuse 1969 Perceptron limits with Fodor & Pylyshyn\'s 1988 critique.',
    exactDistinction:
      'Fodor & Pylyshyn explicitly *grant* that connectionist networks can simulate Turing machines and approximate arbitrary functions; their attack is an *architectural explanatory dilemma*: either networks merely *implement* classical LOT structure (yielding no new cognitive theory) or they omit constituent structure and fail to explain why human thought is nomically systematic.',
    primarySourceDisproof: 'Fodor & Pylyshyn, Cognition 28 (1988), §4 ("Implementational Connectionism").',
    quickDiagnosticTest: 'Check: Does F&P\'s argument depend on XOR/computability limits, or on a *forced fork* between Implementation and Failure?',
    argueToExposeIt: 'Point out that F&P *expect* neural networks to implement classical cognition in biological wetware—they only deny *eliminative* subsymbolic architectures can replace LOT.',
  },
  {
    id: 'dist-distributed-equals-unstructured',
    trapName: 'Distributed Vectors Cannot Represent Constituent Structure',
    subfield: 'connectionism-neural-nets',
    severity: 'Subtle',
    confusedPair: 'Unstructured Vector Addition (Bag-of-Features) vs. Tensor Products & Functional Compositionality',
    whySmartLearnersFallForIt:
      'Adding plain feature vectors commutes (a + b = b + a), making "John loves Mary" indistinguishable from "Mary loves John"—so students think *all* distributed vectors fail binding.',
    exactDistinction:
      'Smolensky (1990) uses non-commutative outer-product tensors (Role ⊗ Filler) to bind structure inside superposed vectors, and Chalmers (1990) / van Gelder (1990) demonstrate *functional compositionality* on holistic RAAM vectors without literal concatenated substrings.',
    primarySourceDisproof: 'Paul Smolensky (1990); Tim van Gelder (1990); David Chalmers (1990).',
    quickDiagnosticTest: 'Ask: "Does compositionality require *concatenative* spatial parts, or algebraic/functional recoverability?"',
    argueToExposeIt: 'Write (Agent ⊗ John + Patient ⊗ Mary) vs. (Agent ⊗ Mary + Patient ⊗ John) on the board to show instant non-commutativity.',
  },
  {
    id: 'dist-weak-equals-strong-systematicity',
    trapName: 'Generalizing a Word to a New Partner Proves Strong Systematicity',
    subfield: 'connectionism-neural-nets',
    severity: 'Subtle',
    confusedPair: 'Weak Systematicity (New Combination, Old Slot) vs. Strong Systematicity (Unseen Grammatical Slot)',
    whySmartLearnersFallForIt:
      'Seeing a neural network handle a novel test sentence ("cat chases dog") feels impressive enough to declare Fodor refuted.',
    exactDistinction:
      'Hadley (1994) showed that if "cat" appeared as Subject in other training sentences and "dog" appeared as Object elsewhere, generalizing "cat chases dog" tests only *Weak Systematicity*. *Strong Systematicity* demands processing a word in a syntactic slot (e.g., embedded subject) where that word *never* appeared during training.',
    primarySourceDisproof: 'Robert F. Hadley, Mind & Language 9 (1994).',
    quickDiagnosticTest: 'Inspect training data: "Was the target word withheld from *all* instances of that grammatical role during training?"',
    argueToExposeIt: 'Connect Hadley (1994) directly to COGS (2020) "prim_to_obj_proper" OOD generalization splits.',
  },
  {
    id: 'dist-localist-means-classical-lot',
    trapName: 'Every Neural Network with Discrete Nodes Is Classical LOT',
    subfield: 'connectionism-neural-nets',
    severity: 'Classic',
    confusedPair: 'Localist Connectionism (1 Node : 1 Concept) vs. Combinatorial Syntactic LOT',
    whySmartLearnersFallForIt:
      'Both have named nodes ("DOG", "CHASE"), unlike murky hidden PDP vectors.',
    exactDistinction:
      'A localist spreading-activation network assigns one node per concept without recursive syntactic composition rules, dynamic variable binding, or proposition-level concatenative constituent trees—so Fodor & Pylyshyn critique localist *associative* graphs right alongside distributed nets!',
    primarySourceDisproof: 'Fodor & Pylyshyn (1988), §2: classical architecture requires combinatorial *syntactic* relations, not just labeled nodes connected by associative weights.',
    quickDiagnosticTest: 'Ask: "Can an associative graph between labeled nodes distinguish *John loves Mary* from *Mary loves John* without role-binding syntax?"',
    argueToExposeIt: 'Remind learners that Fodor & Pylyshyn explicitly reject simple labeled semantic graphs (like early Collins & Quillian) when they lack combinatorial syntax.',
  },
  {
    id: 'dist-dynamics-means-neural-net',
    trapName: 'Dynamical Systems Theory Is Just Another Name for Connectionism',
    subfield: 'dynamical-systems-cognition',
    severity: 'Classic',
    confusedPair: 'Discrete-Layer Feedforward Connectionism vs. Continuous Coupled Brain–Body–World Dynamics',
    whySmartLearnersFallForIt:
      'Both reject classical symbol manipulation, and recurrent neural networks *are* dynamical systems mathematically.',
    exactDistinction:
      'Classic PDP networks typically process static input vectors through discrete feedforward layers into static output vectors, retaining internal *representations* (Churchland state spaces). Radical dynamicists (van Gelder, Thelen & Smith, Chemero) emphasize *real-time continuous coupling* across brain, body, and world governed by differential equations—often rejecting internal representations altogether.',
    primarySourceDisproof: 'Tim van Gelder, Journal of Philosophy 92 (1995), contrasting connectionist static input-output mapping with the Watt governor.',
    quickDiagnosticTest: 'Check two criteria: (1) Is *real continuous time* essential to the state equations? (2) Does it couple directly across body and environment?',
    argueToExposeIt: 'Cite van Gelder (1995): classic PDP nets still obey the "input vector → internal transform → output vector" paradigm, whereas a Watt governor operates continuously.',
  },
  {
    id: 'dist-hkb-threshold-switch',
    trapName: 'HKB Finger Phase Flips Work Like a Symmetric Thermostat Switch',
    subfield: 'dynamical-systems-cognition',
    severity: 'Subtle',
    confusedPair: 'Stateless Threshold Lookup vs. Attractor Bifurcation with Critical Fluctuations & Hysteresis',
    whySmartLearnersFallForIt:
      'Seeing fingers switch from anti-phase to in-phase at a critical speed looks superficially like a simple threshold trigger ("IF freq > 2.5 Hz → switch").',
    exactDistinction:
      'Unlike a stateless threshold switch, Kelso\'s HKB transition exhibits *critical fluctuations* (variance spikes before flipping), *critical slowing down* (longer recovery from perturbations), and *hysteresis* (slowing back down does NOT flip fingers back to anti-phase at the same frequency).',
    primarySourceDisproof: 'Haken, Kelso & Bunz (1985); Kelso, Dynamic Patterns (1995).',
    quickDiagnosticTest: 'Test reverse sweep: "When frequency drops back below the transition speed, do fingers immediately snap back to anti-phase?" (No—hysteresis!)',
    argueToExposeIt: 'Show the asymmetric potential landscape V(φ): once the marble falls into the deep φ = 0 valley, lowering speed restores the anti-phase valley without kicking the marble back out.',
  },
  {
    id: 'dist-thelen-smith-anti-brain',
    trapName: 'Thelen & Smith Claim Babies Have No Memory or Brains',
    subfield: 'dynamical-systems-cognition',
    severity: 'Classic',
    confusedPair: 'Anti-Modular/Embodied Field Integration vs. Denying Neural Plasticity or Memory',
    whySmartLearnersFallForIt:
      'Because Thelen & Smith reject Piaget\'s abstract "object concept" and use wrist weights to shift A-not-B errors, readers think they reduce infants to mindless physics.',
    exactDistinction:
      'Thelen, Schöner, Scheier & Smith\'s (2001) dynamic field model explicitly models *cortical motor-planning memory traces* (presynaptic facilitation accumulating across A-trials) integrated dynamically with visual cue inputs and bodily proprioception—rejecting *disembodied*, static conceptual modules rather than neural memory.',
    primarySourceDisproof: 'Thelen, Schöner, Scheier & Smith, BBS 24 (2001): "u_mem" encodes accumulated neural memory traces across trials.',
    quickDiagnosticTest: 'Ask: "How does their field model remember which well the baby reached to on Trials 1–4?" (Via the dynamic motor-memory trace field!)',
    argueToExposeIt: 'Point out that *delay duration* between hiding at B and releasing hands is a crucial parameter in their model because visual cue activation decays below the neural memory trace.',
  },
  {
    id: 'dist-bechtel-anti-dynamics',
    trapName: 'Kaplan & Bechtel Reject Differential Equations in Cognitive Science',
    subfield: 'dynamical-systems-cognition',
    severity: 'Subtle',
    confusedPair: 'Rejecting Unanchored Covering-Law Equations vs. Dynamic Mechanistic Explanation (DME)',
    whySmartLearnersFallForIt:
      'Reading Kaplan & Bechtel\'s 3M critique of Kelso\'s HKB makes it sound like mechanists oppose mathematical dynamics.',
    exactDistinction:
      'Bechtel & Abrahamsen (2010) explicitly champion *Dynamic Mechanistic Explanation (DME)*: differential equations are *indispensable* for explaining nonlinear cyclic systems (like circadian rhythms or neural oscillators)—provided the equation\'s variables satisfy 3M by mapping onto identifiable mechanistic parts and causal interactions.',
    primarySourceDisproof: 'William Bechtel & Adele Abrahamsen (2010); David Kaplan & William Bechtel (2011).',
    quickDiagnosticTest: 'Check: Does Bechtel ban differential equations, or demand that ODE variables map onto real mechanistic components (3M)?',
    argueToExposeIt: 'Cite Bechtel\'s own flagship exemplar: circadian molecular oscillators require *both* PER/TIM protein feedback mechanisms *and* coupled differential equations.',
  },
];
