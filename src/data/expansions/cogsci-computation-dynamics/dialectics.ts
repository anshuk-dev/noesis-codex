import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-turing-to-frame-crisis',
    title: 'From Turing Tape to Mentalese & Fodor\'s Central Systems Wall',
    subfield: 'classical-lot-cognition',
    arcSummary:
      'Traces Classical Computationalism from mathematical computability and physical symbols through Fodor\'s triumphant Language of Thought—right into its own internal crisis over the Frame Problem and isotropic abduction.',
    synthesisTakeaway:
      'The exact property that makes syntactic engines mechanically possible (strict locality of rules) is what stalls them when common-sense relevance goes global.',
    linkedConceptIds: [
      'turing-machine-effective-computability',
      'physical-symbol-system-hypothesis',
      'language-of-thought-mentalese',
      'syntactic-vs-semantic-engine',
      'frame-problem-mccarthy-hayes',
      'isotropy-quinean-holism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Discrete Formal Computation',
        thinkerOrText: 'Alan Turing (1936)',
        claim: 'Any effective formal procedure decomposes into finite local transitions over discrete symbols on a tape.',
        transitionWhy: 'Provides a homunculus-free mechanical blueprint for mind once symbols represent world states.',
      },
      {
        stepNumber: 2,
        label: 'Physical Symbol Systems',
        thinkerOrText: 'Allen Newell & Herbert Simon (1976)',
        claim: 'A physical symbol system has the necessary and sufficient means for general intelligent action via heuristic search.',
        transitionWhy: 'Raises the empirical question: what internal symbol system does biological thought actually run?',
      },
      {
        stepNumber: 3,
        label: 'Mentalese & Syntactic Engines',
        thinkerOrText: 'Jerry Fodor (1975); John Haugeland (1981)',
        claim: 'Thinking uses an innate Language of Thought whose causal transitions track solely local syntax while preserving semantic truth.',
        transitionWhy: 'Explains deductive logic and modular perception—but hits a wall when applied to open-ended world updating.',
      },
      {
        stepNumber: 4,
        label: 'The Frame Problem',
        thinkerOrText: 'McCarthy & Hayes (1969); Daniel Dennett (1984)',
        claim: 'Representing non-changes and filtering relevant consequences out of vast background knowledge triggers combinatorial paralysis.',
        transitionWhy: 'Deepens from a logic-programming nuisance into a fundamental architectural puzzle about global relevance.',
      },
      {
        stepNumber: 5,
        label: 'Isotropic & Quinean Holism',
        thinkerOrText: 'Jerry Fodor (1983, 2000)',
        claim: 'Central belief fixation is isotropic and Quinean, so local syntactic processors cannot bound relevance—leaving CTM stalled outside modules.',
        transitionWhy: 'Opens the door for subsymbolic pattern completion, vector semantics, and modern scale-driven architectures.',
      },
    ],
  },
  {
    id: 'chain-ood-systematicity-1988-to-2026',
    title: 'From Fodor & Pylyshyn (1988) to Modern Transformer OOD Systematicity',
    subfield: 'classical-lot-cognition',
    arcSummary:
      'Follows the 38-year empirical test of systematicity from classical Mentalese proofs through SCAN/COGS neural failures to Meta-Learning for Compositionality and neuro-symbolic hybrids.',
    synthesisTakeaway:
      'The 1988 debate was never settled in armchairs—it moved directly into out-of-distribution generalization splits for deep neural networks.',
    linkedConceptIds: [
      'productivity-systematicity-coherence',
      'fodor-pylyshyn-systematicity-dilemma',
      'hadley-degrees-of-systematicity',
      'tracts-neuro-symbolic-ood',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Systematicity Axiom',
        thinkerOrText: 'Fodor & Pylyshyn (1988)',
        claim: 'Thought and language exhibit non-accidental structural symmetry ("aRb ↔ bRa"), demanding combinatorial constituent structure.',
        transitionWhy: 'Challenges neural networks to match human-level systematic recombination.',
      },
      {
        stepNumber: 2,
        label: 'Role-Withholding Benchmark Standard',
        thinkerOrText: 'Robert Hadley (1994)',
        claim: 'True systematicity requires generalizing words to novel grammatical slots never seen in training (Strong Systematicity), not mere word-swapping.',
        transitionWhy: 'Sets the exact OOD split blueprint adopted by modern NLP benchmarks.',
      },
      {
        stepNumber: 3,
        label: 'Deep Seq2Seq & Transformer OOD Failures',
        thinkerOrText: 'Lake & Baroni SCAN (2018); Kim & Linzen COGS (2020); Dziri et al. (2023)',
        claim: 'Standard neural sequence models excel in-distribution yet collapse on systematic structural recombinations and multi-step compositional depth.',
        transitionWhy: 'Suggests raw scale and next-token prediction do not automatically guarantee Fodorian systematicity.',
      },
      {
        stepNumber: 4,
        label: 'Meta-Learning & Neuro-Symbolic Counter-Move',
        thinkerOrText: 'Lake & Baroni (Nature, 2023); Marcus (2020)',
        claim: 'Training Transformers across structured meta-learning episodes induces human-like OOD systematicity without hand-coded rules—while neuro-symbolic hybrids embed explicit verifiers.',
        transitionWhy: 'Reframes the Fodor–Connectionism divide as "innate symbolic wiring vs. meta-learned inductive bias."',
      },
    ],
  },
  {
    id: 'chain-pdp-to-tensor-and-transformers',
    title: 'From McCulloch–Pitts & PDP Superposition to Tensor Binding & Attention',
    subfield: 'connectionism-neural-nets',
    arcSummary:
      'Traces how neural architectures repeatedly confront and innovate around the variable-binding problem—from binary logic nets to distributed vectors, tensors, phase synchrony, and Transformer attention.',
    synthesisTakeaway:
      'Every major leap in neural network architecture has been a fresh engineering answer to how distributed vectors can bind structural roles without crosstalk.',
    linkedConceptIds: [
      'mcculloch-pitts-logical-neuron',
      'pdp-parallel-distributed-processing',
      'localist-vs-distributed-representation',
      'tensor-product-variable-binding',
      'hummel-holyoak-dynamic-binding',
      'transformer-attention-superposition',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Binary Neural Logic',
        thinkerOrText: 'McCulloch & Pitts (1943)',
        claim: 'All-or-nothing threshold neurons implement Boolean connectives and finite-state transitions.',
        transitionWhy: 'Inspires both digital logic gates and brain-style networks, though lacking continuous graded learning.',
      },
      {
        stepNumber: 2,
        label: 'Subsymbolic PDP & Microfeatures',
        thinkerOrText: 'Rumelhart, McClelland & Hinton (1986)',
        claim: 'Knowledge lives in continuous synaptic weights encoding distributed superpositional patterns, delivering prototype similarity and graceful degradation.',
        transitionWhy: 'Immediately triggers Fodor & Pylyshyn\'s binding critique: adding unstructured feature vectors blurs "who did what to whom."',
      },
      {
        stepNumber: 3,
        label: 'Algebraic & Temporal Binding Fixes',
        thinkerOrText: 'Smolensky (1990 TPR); Hummel & Holyoak (1997 LISA)',
        claim: 'Role-filler structure is preserved either algebraically via outer-product tensors (Role ⊗ Filler) or temporally via oscillatory phase synchrony.',
        transitionWhy: 'Proves distributed systems can encode structural hierarchy without literal classical symbol trees.',
      },
      {
        stepNumber: 4,
        label: 'Self-Attention & Superposition',
        thinkerOrText: 'Vaswani et al. (2017); Elhage et al. (2022)',
        claim: 'Transformers dynamically bind contextual roles via Query–Key attention heads while MLPs still compress sparse features in geometric superposition.',
        transitionWhy: 'Revives classic PDP interpretability challenges inside modern frontier AI.',
      },
    ],
  },
  {
    id: 'chain-watt-governor-to-chemero-recs',
    title: 'From Watt\'s Governor to Infant Fields & Radical Embodied Cognition',
    subfield: 'dynamical-systems-cognition',
    arcSummary:
      'Follows the radical dynamicist rebellion against mental computation and representation—from an 18th-century steam regulator to infant reaching, evolved minimal agents, and Gibsonian RECS.',
    synthesisTakeaway:
      'Once time and continuous sensorimotor feedback enter the core explanation, static internal symbol buffers shrink—until counterfactual planning pushes back.',
    linkedConceptIds: [
      'watt-governor-anti-computationalism',
      'phase-space-attractors-bifurcations',
      'continuous-reciprocal-causation',
      'thelen-smith-a-not-b-dynamics',
      'beer-ctrnn-minimal-cognition',
      'chemero-radical-embodied-cognition',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Watt Governor Intuition Pump',
        thinkerOrText: 'Tim van Gelder (1995)',
        claim: 'A physical centrifugal governor smoothly regulates steam engine speed via coupled dynamics, proving complex regulation needs no discrete symbols or representations.',
        transitionWhy: 'Challenges cognitive scientists to find real psychological phenomena governed by coupled attractors.',
      },
      {
        stepNumber: 2,
        label: 'Dynamic Field Development & Synergetics',
        thinkerOrText: 'Kelso (1995); Thelen & Smith (1994, 2001)',
        claim: 'Motor transitions (HKB finger phase flips) and infant cognitive errors (A-not-B reaching) follow continuous bifurcation and field-memory laws rather than symbolic rule shifts.',
        transitionWhy: 'Raises the question whether *perception and categorization* themselves can operate without internal representations.',
      },
      {
        stepNumber: 3,
        label: 'Minimal Embodied Categorization',
        thinkerOrText: 'Randall Beer (2003)',
        claim: 'A 14-neuron CTRNN agent categorizes shapes via active body-motion steering trajectories across phase-space separatrices.',
        transitionWhy: 'Supplies concrete mathematical existence proofs for Chemero\'s anti-representational manifesto.',
      },
      {
        stepNumber: 4,
        label: 'Radical Embodied Cognitive Science',
        thinkerOrText: 'Anthony Chemero (2009)',
        claim: 'Replace representational theories entirely with relational Gibsonian affordances and non-linear dynamical coupling across organism and world.',
        transitionWhy: 'Triggers Clark & Toribio\'s counter-challenge over offline, counterfactual, and abstract cognition.',
      },
    ],
  },
  {
    id: 'chain-dynamics-mechanism-modern-ai',
    title: 'The Grand Synthesis: From Covering-Law Dynamics to DME & Neural ODEs',
    subfield: 'dynamical-systems-cognition',
    arcSummary:
      'Resolves the standoff between pure dynamicists and mechanists via Kaplan & Bechtel\'s 3M constraint and Dynamic Mechanistic Explanation, showing how continuous dynamics now powers modern AI architectures.',
    synthesisTakeaway:
      'Dynamics and mechanism are complementary faces of biological and artificial intelligence—structural parts define the variables whose coupled differential equations unfold in time.',
    linkedConceptIds: [
      'explanatory-vs-descriptive-dynamics-critique',
      'bechtel-dynamic-mechanistic-explanation',
      'representation-hungry-problems',
      'continuous-time-ai-neural-odes',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Descriptive Covering-Law Critique',
        thinkerOrText: 'Chris Eliasmith (1996); Kaplan & Bechtel (2011)',
        claim: 'Macroscopic equations like HKB describe *what* trajectories occur without specifying *how* neural/bodily parts produce them—violating the 3M constraint.',
        transitionWhy: 'Demands a bridge connecting differential equations back to physical component decomposition.',
      },
      {
        stepNumber: 2,
        label: 'Dynamic Mechanistic Explanation (DME)',
        thinkerOrText: 'William Bechtel & Adele Abrahamsen (2010)',
        claim: 'Genuine explanation maps variables onto real mechanistic parts/feedback loops and simulates their continuous differential interactions over time.',
        transitionWhy: 'Reconciles empirical neurobiology with dynamical mathematics.',
      },
      {
        stepNumber: 3,
        label: 'Representation-Hungry Boundary Conditions',
        thinkerOrText: 'Andy Clark & Josefa Toribio (1994); Clark (1997)',
        claim: 'Coupled dynamics suffice for immediate sensorimotor loops, but decoupled, distal, and counterfactual tasks still demand internal stand-in states.',
        transitionWhy: 'Motivates hybrid architectures combining continuous dynamical states with learned structured memory.',
      },
      {
        stepNumber: 4,
        label: 'Continuous-Time Deep Learning (Neural ODEs & SSMs)',
        thinkerOrText: 'Chen et al. (2018); Hasani et al. (2021); Gu & Dao (2023)',
        claim: 'Neural ODEs, Liquid Time-Constant nets, and Mamba State Space Models learn high-dimensional dynamical systems directly from data for long-horizon sequence reasoning.',
        transitionWhy: 'Demonstrates that continuous dynamics and expressive computation are mathematical allies, not enemies.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-fodor-mentalese-learning',
    title: 'Fodor\'s Language of Thought Argument from Concept Learning',
    subfield: 'classical-lot-cognition',
    proponent: 'Jerry Fodor',
    sourceWork: 'The Language of Thought (1975), Ch. 1–2',
    premises: [
      'P1 (Hypothesis Formation & Confirmation): Learning a first natural language (or a new conceptual predicate) requires formulating and testing hypotheses about what words/concepts mean (e.g., "gavagai" refers to rabbits).',
      'P2 (Expressive Requirement): Formulating and testing a hypothesis about the truth-conditions of a predicate P requires an already available representational medium capable of expressing P\'s extension.',
      'P3 (No Circular Regress): One cannot use English to learn one\'s *very first* language, nor can pre-linguistic infants/animals think without an inner medium.',
    ],
    bridgeRule: 'Any cognitive system capable of rational hypothesis testing, decision-making, or first-language acquisition must already possess an unlearned internal representational language as rich as the concepts it learns.',
    conclusion: 'Cognition operates in an innate, non-natural Language of Thought (Mentalese)—entailing Fodor\'s controversial Concept Nativism for primitive concepts.',
    steelmanVersion:
      'Even if you only learn what "chair" means by noticing shared features ("object made for sitting"), you already needed inner symbols for "object," "made for," and "sitting"—pushing primitive vocabulary back to an innate Mentalese bedrock.',
    classicObjection:
      'Connectionist / Empiricist Reply (Churchland, Elman, Prinz): Concepts aren\'t learned by explicit deductive hypothesis-testing over discrete predicates; neural networks gradually sculpt continuous prototype clusters in synaptic weight space via error-driven statistical learning without preexisting symbolic hypotheses.',
    counterReply:
      'Fodor (1998, 2008) responds that statistical feature-clustering still fails to explain *logical compositionality* ("pet fish" isn\'t an average prototype of "pet" + "fish") and that any "learning" of genuine concepts via induction still covertly relies on structural hypothesis space.',
    seminarDebateMove:
      'Press empiricists on *non-stereotypical composition*: "A pet fish is neither a typical pet (dog) nor a typical fish (trout)—how do weighted prototypes get the guppy right without Mentalese composition?"',
    teachingAnalogy:
      'You cannot compile Python source code on a blank silicon chip unless the chip already has built-in machine instructions (Mentalese) that never needed compiling.',
  },
  {
    id: 'arg-fodor-isotropy-anti-ctm',
    title: 'Fodor\'s Globality Argument Against Classical Central Cognition',
    subfield: 'classical-lot-cognition',
    proponent: 'Jerry Fodor',
    sourceWork: 'The Modularity of Mind (1983), Part IV; The Mind Doesn\'t Work That Way (2000)',
    premises: [
      'P1 (Locality of Turing Computation): Classical syntactic computation determines transitions solely by local intrinsic syntactic properties of the currently active symbol structures.',
      'P2 (Isotropy of Central Belief Fixation): In abductive/common-sense reasoning, *any* belief anywhere in memory can become relevant to evaluating a target hypothesis.',
      'P3 (Quinean Context-Sensitivity): Evaluating a hypothesis\'s simplicity or conservatism depends on *global* properties of the entire belief system, not local properties of individual Mentalese sentences.',
    ],
    bridgeRule: 'Global relevance and global simplicity cannot be computed reliably by strictly local syntactic rules without triggering a tractable-search collapse.',
    conclusion: 'While Classical CTM explains encapsulated perceptual/linguistic modules, it fails as a complete theory of central non-demonstrative cognition.',
    steelmanVersion:
      'Fodor is NOT saying non-modular thought is supernatural or non-physical; he is saying *Turing-style syntax sensitivity* is the wrong architectural principle for global abduction, because syntactic machines are blind to context-wide relevance.',
    classicObjection:
      'Massive Modularity & Heuristic Bounded Rationality (Pinker, Carruthers, Gigerenzer): Central cognition isn\'t an unconstrained global Quinean optimizer—evolution built hundreds of domain-specific heuristics and fast-and-frugal cues that approximate relevance locally.',
    counterReply:
      'Fodor (2000) fires back with the "Input-Module Regress": if you have 500 domain-specific modules, *which central switchboard decides* which module applies to a weird novel situation? That switchboard itself has to check global context!',
    seminarDebateMove:
      'Ask Massive Modularists: "Which specific evolutionary module handles deciding whether a weird noise in your kitchen is a leaking pipe, a raccoon, or a hallucination?"',
    teachingAnalogy:
      'A strict court clerk who can only verify whether two stamps match on the current page (local syntax) trying to judge which of 10 million library books suddenly undermines an alibi (isotropy).',
  },
  {
    id: 'arg-dennett-frame-problem',
    title: 'Dennett\'s "Cognitive Wheels" Epistemological Frame Argument',
    subfield: 'classical-lot-cognition',
    proponent: 'Daniel Dennett',
    sourceWork: '"Cognitive Wheels: The Frame Problem of AI" (1984)',
    premises: [
      'P1 (Open-Ended Action Consequences): Any physical action in the real world has infinitely many true deductive consequences (both changes and non-changes).',
      'P2 (The R1 / R1D1 / R2D1 Trap): A purely deductive robot (R1) dies computing irrelevant consequences; adding explicit "ignore irrelevancies" tags (R2D1) still forces it to evaluate every consequence *first* to prove it is irrelevant!',
      'P3 (Real-Time Bounded Agency): Embodied agents act swiftly before danger hits without scanning their entire knowledge base.',
    ],
    bridgeRule: 'Deductive logic cannot cheaply generate *relevance* from inside a flat list of axioms without an independent non-deductive relevance filter.',
    conclusion: 'Classical logicist AI faces a deep epistemological crisis (the Frame Problem) requiring non-logicist architectures—such as relevance-biased attention, spreading activation, or embodied couplings.',
    steelmanVersion:
      'Even if you label 99% of your memory "IRRELEVANT TO MOVING A WAGON," a robot that inspects each item to read the label still wastes time proportional to its entire encyclopedia!',
    classicObjection:
      'Formal Planning & Heuristic Relevance (McCarthy, Shanahan, Reiter): Situation calculus with successor-state axioms and bounded STRIPS operators solves the *logical* frame problem cleanly without checking every non-fluent fact at runtime.',
    counterReply:
      'Dennett and Dreyfus reply that STRIPS works only in pre-sanitized toy "microworlds" where designers already chose the relevant fluents; in open real-world contexts, deciding *which* fluents belong in the STRIPS frame *is* the epistemological frame problem.',
    seminarDebateMove:
      'Separate the *technical STRIPS trick* (closed toy world) from *open-world relevance*: "Who wrote the clean list of predicates before the robot walked into a messy room?"',
    teachingAnalogy:
      'Robot R2D1 standing over a ticking bomb thoughtfully proving "Theorem 4,812: pulling the wagon will not change the price of tea in China"—right as the fuse runs out.',
  },
  {
    id: 'arg-smolensky-tensor-unbinding',
    title: 'Smolensky\'s Tensor Product Answer to Fodor & Pylyshyn',
    subfield: 'connectionism-neural-nets',
    proponent: 'Paul Smolensky',
    sourceWork: '"Tensor Product Variable Binding" (AI, 1990) & "The Constituent Structure of Connectionist Mental States" (1987)',
    premises: [
      'P1 (The Binding Demand): Fodor & Pylyshyn demand combinatorial constituent structure so "John loves Mary" differs systematically from "Mary loves John."',
      'P2 (Algebraic Outer Product): In a vector space, binding filler vector f_i to role vector r_i via tensor product (f_i ⊗ r_i) and summing Ψ = Σ (f_i ⊗ r_i) preserves asymmetric role-filler identity inside a single distributed activation pattern.',
      'P3 (Linear Unbinding): If role vectors are linearly independent, multiplying Ψ by dual unbinding vector u_i mathematically recovers exact filler f_i, and linear operators can swap roles holistically.',
    ],
    bridgeRule: 'Superpositional vector spaces equipped with tensor-product binding realize genuine, algebraically recoverable constituent structure *without* discrete concatenative symbol tokens.',
    conclusion: 'Connectionism avoids Fodor & Pylyshyn\'s Dilemma: it explains systematicity subsymbolically rather than failing or merely mimicking a classical Turing machine.',
    steelmanVersion:
      'Smolensky gives connectionists exact mathematical coordinates for constituency: constituent parts aren\'t spatially lined up side-by-side, they sit as *orthogonal tensor subspaces* superposed in one vector.',
    classicObjection:
      'Fodor & McLaughlin (1990): Either tensor-product constituents are causally inert (meaning vector transitions aren\'t truly driven by constituent structure) OR unbinding/tensor transformations just re-implement classical syntax in linear algebra—plus recursive depth causes dimensional explosion.',
    counterReply:
      'Smolensky replies that (1) tensor operations drive holistic soft-constraint dynamics directly without step-by-step classical symbol parsing, and (2) fixed-rank approximations/compression (later realized in Holographic Reduced Representations by Tony Plate and modern attention) bound dimensionality cleanly.',
    seminarDebateMove:
      'Ask Fodor & McLaughlin: "Why does matrix multiplication count as \'cheating classical implementation,\' whereas pointer-chasing in LISP counts as \'real cognition\'?"',
    teachingAnalogy:
      'Mixing three radio stations onto one antenna wire using distinct orthogonal carrier frequencies: all three broadcasts overlap smoothly in one signal yet stay cleanly separable at the receiver.',
  },
  {
    id: 'arg-chalmers-raam-functional-comp',
    title: 'Chalmers\' Direct Vector Transformation Argument (RAAM)',
    subfield: 'connectionism-neural-nets',
    proponent: 'David Chalmers',
    sourceWork: '"Syntactic Transformations on Distributed Representations", Connection Science 2 (1990)',
    premises: [
      'P1 (Classical Assumption): Fodor & Pylyshyn assume structure-sensitive operations require unpacking representations into concatenative constituent parts.',
      'P2 (RAAM Holistic Encoding): Pollack\'s Recursive Auto-Associative Memory compresses structured trees ("[John [loves Mary]]") into fixed-dimensional distributed vectors with no literal substrings inside.',
      'P3 (Holistic Structure-Sensitive Map): Chalmers trained a simple feedforward MLP to transform active-voice RAAM vectors directly into passive-voice RAAM vectors ("Mary is loved by John")—generalizing to *unseen* test sentences without ever decoding them back into trees.',
    ],
    bridgeRule: 'If structure-sensitive grammatical transformations can operate *directly* on holistic distributed vectors, concatenative token trees are unnecessary for structural sensitivity.',
    conclusion: 'Functional compositionality (van Gelder 1990) enables genuinely connectionist structure-sensitive processing without classical implementation.',
    steelmanVersion:
      'Chalmers caught Fodor & Pylyshyn making an engineering leap: jumping from "representations must have structural information" to "structural information must be stored as spatially concatenated symbol tokens."',
    classicObjection:
      'Robert Hadley (1994) & Gary Marcus (1998): Chalmers\' RAAM test used words already encountered in training roles (Weak Systematicity) and fixed tiny grammatical templates—failing Strong Systematicity on completely novel vocabulary or arbitrary recursion depth.',
    counterReply:
      'Chalmers and van Gelder concede RAAM\'s training limits while maintaining the *conceptual proof of principle*: distributed representation does *not* logically preclude holistic structure-sensitive operations, shifting the question from armchair impossibility to empirical architecture design.',
    seminarDebateMove:
      'Separate the *logical* point from the *empirical scaling* point: Chalmers refutes Fodor\'s *in-principle* claim in 1990, even though scaling to Hadley\'s Strong Systematicity waited for meta-learning and attention.',
    teachingAnalogy:
      'Multiplying two Roman numbers after converting them to binary: you transform the structure *directly inside the compressed representation* without translating back into strings first.',
  },
  {
    id: 'arg-hadley-strong-systematicity',
    title: 'Hadley\'s Strong Systematicity Challenge to PDP Language Nets',
    subfield: 'connectionism-neural-nets',
    proponent: 'Robert F. Hadley',
    sourceWork: '"Systematicity in Connectionist Language Learning", Mind & Language 9 (1994)',
    premises: [
      'P1 (Weak Systematicity Trap): If a network sees word W in *both* subject and object positions across different training sentences, generalizing W to a new sentence ("cat chases dog") proves only slot-wise statistical recombination.',
      'P2 (Human OOD Generalization): A human who learns a brand-new noun ("dax") solely in object position ("John saw the dax") immediately uses "dax" correctly in subject position and embedded clauses ("The dax chased John").',
      'P3 (Empirical Test): Standard PDP/SRN models trained under strict role-withholding splits fail Strong Systematicity unless given structured architectural biases.',
    ],
    bridgeRule: 'Only *Strong Systematicity* (and *Semantic Systematicity* across withheld syntactic roles) rules out shallow distributional memorization.',
    conclusion: 'Most early connectionist "refutations" of Fodor & Pylyshyn achieved only Weak Systematicity, leaving Strong Systematicity as the true empirical benchmark.',
    steelmanVersion:
      'Hadley turned a vague philosophical slogan ("connectionism is systematic!") into a razor-sharp falsifiable train/test split criterion.',
    classicObjection:
      'Christiansen & Chater (1994): Real human infants rarely learn a noun in *strictly* one grammatical slot across zero distributional cues; demanding total role-isolation tests an unnatural corner case.',
    counterReply:
      'Hadley (1994) & Marcus (2001) counter that adults effortlessly generalize *one-shot* novel words ("to blick" heard once as intransitive or transitive) into novel grammatical frames—and modern COGS/SCAN benchmarks prove the test exposes real architectural gaps.',
    seminarDebateMove:
      'Use Hadley\'s taxonomy as a three-rung ladder: Weak (familiar word-in-slot) → Quasi (embedded variation) → Strong (zero-shot novel slot) → Semantic (truth-conditional meaning preserved).',
    teachingAnalogy:
      'Testing whether a chef actually understands a recipe rule by giving them a brand-new vegetable they have never seen used as a main course before.',
  },
  {
    id: 'arg-kaplan-bechtel-3m',
    title: 'Kaplan & Bechtel\'s 3M Constraint Against Pure Dynamical Explanation',
    subfield: 'dynamical-systems-cognition',
    proponent: 'David Michael Kaplan & William Bechtel',
    sourceWork: '"Dynamical Models: An Alternative or Complement to Mechanistic Explanations?", Topics in Cognitive Science 3 (2011)',
    premises: [
      'P1 (Covering-Law Deficit): Merely fitting an observed trajectory to a differential equation (e.g., Kelso\'s HKB potential V(φ)) predicts *what* occurs without identifying the physical parts and causal interactions producing it.',
      'P2 (Intervention Criterion): Genuine causal explanation in cognitive neuroscience must support counterfactual predictions about what happens when specific components are lesioned, stimulated, or altered.',
      'P3 (The 3M Constraint): A mathematical/dynamical model explains a phenomenon only insofar as (a) variables correspond to identifiable mechanistic components/activities and (b) dependencies correspond to causal interactions among them.',
    ],
    bridgeRule: 'Dynamical equations lacking Model-to-Mechanism-Mapping (3M) provide phenomenological description/prediction rather than causal explanation.',
    conclusion: 'Dynamical modeling is not a rival replacement for mechanistic decomposition—it becomes explanatory only when integrated into Dynamic Mechanistic Explanation (DME).',
    steelmanVersion:
      'Kaplan & Bechtel love differential equations! They simply deny that writing down an abstract curve-fit equation frees cognitive science from finding the neural/bodily parts doing the work.',
    classicObjection:
      'Chemero & Silberstein (2008) / Stepp, Chemero & Turvey (2011): Physics uses legitimate non-mechanistic *dynamical/topological* explanations (e.g., renormalization group universality classes) where macro-constraints explain *regardless* of micro-details.',
    counterReply:
      'Kaplan & Bechtel reply that even if universality explains why *some* macroscopic pattern is shared across substrates, explaining *how this specific brain or limb* fails under lesion, pathology, or pharmacology demands 3M mechanistic anchoring.',
    seminarDebateMove:
      'Concede that topological/dynamical models capture *substrate-neutral constraints*, then ask: "Can HKB alone tell a neurologist which motor cortex circuit or spinal interneuron broke in Parkinson\'s disease?"',
    teachingAnalogy:
      'Kepler\'s laws fit planetary ellipses cleanly (pure dynamics), yet Newton\'s forces and masses (mechanism + dynamics) explain *why* orbits wobble when Jupiter passes by.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-systematicity-stress-test',
    title: 'Four-Step Systematicity & Variable-Binding Stress Test',
    subfield: 'connectionism-neural-nets',
    purpose:
      'Evaluate whether any classical, connectionist, or modern LLM architecture genuinely implements compositional variable binding or relies on shallow distributional heuristics.',
    steps: [
      {
        phase: 'Step 1: Concatenative vs. Functional Check',
        operation:
          'Inspect whether constituent parts are stored as discrete token/pointer trees (Classical LOT) or compressed in continuous vectors (TPR, RAAM, Transformer residual stream).',
        edgeCaseFailure:
          'Assuming "no literal token strings in hidden layers = no compositionality" (missing van Gelder & Chalmers\' functional compositionality).',
      },
      {
        phase: 'Step 2: Weak vs. Strong Systematicity Split (Hadley)',
        operation:
          'Withhold target primitives from specific grammatical or relational roles during training (e.g., train "dax" only as Patient, test "dax" as Agent).',
        edgeCaseFailure:
          'Celebrating high test accuracy when every test word already appeared in that exact role in other training examples (Weak Systematicity illusion).',
      },
      {
        phase: 'Step 3: Out-of-Distribution Depth & Role-Swap Probe',
        operation:
          'Test deeper recursion than seen in training (e.g., 3-clause nesting, SCAN length splits, or reversed asymmetric relations like "A above B" → "B below A").',
        edgeCaseFailure:
          'Evaluating only in-distribution perplexity where memorized shortcuts mimic compositional reasoning.',
      },
      {
        phase: 'Step 4: Causal Binding Intervention',
        operation:
          'Perform activation patching, tensor unbinding, or synchrony perturbation to verify whether an internal variable-binding circuit causally drives the output.',
        edgeCaseFailure:
          'Equating a linear probe\'s correlation with causal execution of a binding rule.',
      },
    ],
    workedCase: {
      scenario:
        'A language model accurately translates "The dog chased the cat" and "The girl hugged the boy" into logical form, yet outputs "chased(girl, dog)" when asked to parse "The dog that the cat scared chased the girl" after never seeing center-embedded "that"-clauses with those nouns.',
      diagnosis:
        'Passes Weak Systematicity on simple transitives but fails Strong/Recursive Systematicity OOD—exposing reliance on shallow linear subject-verb adjacency heuristics rather than true structural variable binding.',
    },
    applyInDebateOrTeaching:
      'Never ask "Can this neural net do language?" Ask "Which rung of Hadley\'s ladder does it pass under role-withholding OOD splits?"',
  },
  {
    id: 'protocol-frame-vs-isotropy-diagnosis',
    title: 'Diagnostic Matrix for Classical AI Bottlenecks (Frame vs. Isotropy)',
    subfield: 'classical-lot-cognition',
    purpose:
      'Disentangle three frequently conflated failures of symbolic reasoning: the logical frame problem, the epistemological frame/relevance problem, and Fodorian isotropy/Quinean holism.',
    steps: [
      {
        phase: 'Step 1: Isolate Fluent Persistence (Logical Frame)',
        operation:
          'Check whether the bug stems from failing to specify which world properties stay invariant after an action operator (e.g., moving blocks doesn\'t change block colors).',
        edgeCaseFailure:
          'Claiming the logical frame problem is "unsolvable" when successor-state axioms solve closed-world persistence cleanly.',
      },
      {
        phase: 'Step 2: Isolate Runtime Relevance Filtering (Dennett\'s Epistemic Frame)',
        operation:
          'Check whether the system possesses the needed axioms yet freezes or drifts because it cannot cheaply distinguish relevant side-effects from trivial truths under time pressure.',
        edgeCaseFailure:
          'Adding explicit "ignore X" rules that still must be checked across the whole database (R2D1 trap).',
      },
      {
        phase: 'Step 3: Isolate Global Abductive Sensitivity (Fodor\'s Isotropy / Quineanism)',
        operation:
          'Check whether confirming a hypothesis depends on cross-domain background knowledge or global coherence/simplicity across the entire belief web.',
        edgeCaseFailure:
          'Treating modular perceptual heuristics (like edge detection) as proof that central common-sense reasoning is equally encapsulated.',
      },
      {
        phase: 'Step 4: Select Architectural Remedy',
        operation:
          'Match logical persistence → structured world-state axioms; real-time relevance → attentional salience / spreading activation; global abduction → contextual embeddings / neuro-symbolic search.',
        edgeCaseFailure:
          'Expecting pure deductive theorem-provers to perform real-time open-world abduction.',
      },
    ],
    workedCase: {
      scenario:
        'An autonomous household planner accurately models that picking up a mug leaves the table stationary (solved STRIPS persistence), yet when told "the kitchen smells like burnt plastic," it checks 400 irrelevant pantry expiration dates instead of inspecting the toaster.',
      diagnosis:
        'The *logical* frame problem is solved, but the agent still suffers from the *epistemological* frame / Fodorian isotropy bottleneck: lacking rapid cross-domain relevance weighting.',
    },
    applyInDebateOrTeaching:
      'Keep McCarthy–Hayes (1969), Dennett (1984), and Fodor (1983/2000) in three sharp lanes: Persistence Axioms → Real-Time Relevance → Global Confirmation Holism.',
  },
  {
    id: 'protocol-dynamical-vs-mechanistic-audit',
    title: 'Dynamical vs. Representational vs. DME Explanatory Audit',
    subfield: 'dynamical-systems-cognition',
    purpose:
      'Determine whether a cognitive phenomenon is best explained by pure coupled dynamics (van Gelder/Chemero), internal representations (Clark/Fodor), or Dynamic Mechanistic Explanation (Bechtel).',
    steps: [
      {
        phase: 'Step 1: Continuous Coupling Check (CRC)',
        operation:
          'Test whether the target system exchanges continuous sensorimotor feedback with the environment so action and perception co-evolve without pause (e.g., catching a fly ball, Watt governor, infant A-not-B).',
        edgeCaseFailure:
          'Forcing a sequential sense–represent–plan–act pipeline onto an intrinsically continuous control loop.',
      },
      {
        phase: 'Step 2: Representation-Hungry Stress Test (Clark & Toribio)',
        operation:
          'Test whether the behavior targets *absent, distal, counterfactual, or abstract* states where immediate sensory coupling is zero (e.g., planning tomorrow\'s chess move).',
        edgeCaseFailure:
          'Over-extending anti-representational RECS from simple obstacle avoidance to counterfactual arithmetic.',
      },
      {
        phase: 'Step 3: 3M Mechanistic Mapping Check (Kaplan & Bechtel)',
        operation:
          'Verify whether variables and parameters in the dynamical model map onto real causal components and interventions (e.g., muscle stiffness, neural populations, synaptic weights).',
        edgeCaseFailure:
          'Mistaking a predictive macroscopic curve-fit (like unanchored HKB equations) for a complete causal explanation.',
      },
      {
        phase: 'Step 4: Synthesize via DME',
        operation:
          'If both component feedback loops and continuous nonlinear time-evolution drive the phenomenon, build a Dynamic Mechanistic Explanation linking parts to differential equations.',
        edgeCaseFailure:
          'Treating "mechanism" as static boxes-and-arrows and "dynamics" as disembodied math.',
      },
    ],
    workedCase: {
      scenario:
        'A researcher fits a clean 2-variable limit-cycle ODE to sleep-wake circadian oscillation curves across mice, accurately predicting phase shifts—then a pharmacologist knocks out the PER2 gene and asks the model what happens.',
      diagnosis:
        'A pure covering-law dynamical fit fails the 3M intervention test; upgrading to Bechtel & Abrahamsen\'s Dynamic Mechanistic Explanation (linking ODE variables directly to PER/TIM transcription-translation feedback concentrations) turns curve-fitting into causal explanation.',
    },
    applyInDebateOrTeaching:
      'Use a two-question audit on any cognitive paper: (1) "Is the target *coupled right now* or *representation-hungry*?" (2) "Do the ODE variables pass 3M?"',
  },
];
