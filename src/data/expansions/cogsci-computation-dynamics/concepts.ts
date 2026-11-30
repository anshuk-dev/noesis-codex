import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'John McCarthy & Patrick Hayes, "Some Philosophical Problems from the Standpoint of Artificial Intelligence" (1969)',
  'Daniel Dennett, "Cognitive Wheels: The Frame Problem of AI" (1984)',
  'Paul Smolensky, "On the Proper Treatment of Connectionism", Behavioral and Brain Sciences 11 (1988) & "Tensor Product Variable Binding" (1990)',
  'Tim van Gelder, "Compositionality: A Connectionist Variation on a Classical Theme", Cognitive Science 14 (1990)',
  'Jeffrey Elman, "Finding Structure in Time", Cognitive Science 14 (1990) & "Distributed Representations, SRNs, and Grammatical Structure" (1991)',
  'Esther Thelen, Gregor Schöner, Christian Scheier & Linda Smith, "The Dynamics of Embodiment: A Field Theory of Infant Perseverative Reaching", BBS 24 (2001)',
  'William Bechtel & Adele Abrahamsen, "Dynamic Mechanistic Explanation", Studies in History and Philosophy of Science 41 (2010)',
  'Brenden Lake & Marco Baroni, "Generalization Without Systematicity" (SCAN, 2018) & "Human-like Systematic Generalization Through a Meta-learning Neural Network", Nature (2023)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'classical-lot-cognition',
    name: 'Classical Computationalism, LOT & the Frame Problem',
    summary:
      'Explores the foundational paradigm of cognitive science: cognition as rule-governed manipulation of discrete, syntactically structured mental symbols inside a Physical Symbol System (Newell & Simon) and a Language of Thought (Fodor). Examines Turing computability, Marr\'s three levels, Pylyshyn\'s cognitive architecture, the systematicity/productivity arguments for Mentalese, and the twin crises of the Frame Problem and Fodor\'s own isotropy/Quinean holism.',
    coreTension:
      'Local Syntactic Formality vs. Global Relevance: Mental representations must operate purely on local formal syntax to be mechanically computable without a homunculus—yet central belief fixation (relevance, common sense, abduction) appears isotropic and Quinean, resisting local syntactic encapsulation.',
    whyOftenOverlooked:
      'Learners often treat Fodor\'s Language of Thought as an outdated "GOFAI" artifact or confuse Mentalese with natural English, missing both the power of syntactic engines driving semantic engines and Fodor\'s own devastating internal critique of classical AI in The Modularity of Mind (1983) and The Mind Doesn\'t Work That Way (2000).',
    researchFrontierAndGaps:
      '2020–2026 debates revisit Fodorian systematicity in large foundation models: benchmarks like SCAN (Lake & Baroni, 2018), COGS, and Dziri et al. (2023) test whether Transformers achieve out-of-distribution (OOD) compositional generalization via genuine variable-binding rules or shortcut pattern matching, motivating neuro-symbolic hybrids and meta-learning for systematicity (Lake & Baroni, Nature 2023).',
  },
  {
    id: 'connectionism-neural-nets',
    name: 'Connectionism, Distributed Vectors & Variable Binding',
    summary:
      'Examines brain-inspired neural computation from McCulloch–Pitts threshold logic to Rumelhart & McClelland\'s Parallel Distributed Processing (PDP), superpositional distributed representations, and Paul Churchland\'s vector state-space semantics. Focuses on Fodor & Pylyshyn\'s (1988) Systematicity Dilemma and the connectionist counter-offensive: Smolensky\'s Tensor Product Representations, van Gelder\'s functional compositionality, Elman\'s SRNs, Hadley\'s systematicity criteria, and Hummel & Holyoak\'s synchrony-based dynamic binding.',
    coreTension:
      'Subsymbolic Superposition vs. Role-Filler Binding: Distributed vector spaces naturally deliver content-addressable memory, prototype interpolation, and graceful degradation—yet superimposing representations blurs which filler fills which structural role unless explicit binding machinery (tensors, phase synchrony, or attention) is engineered.',
    whyOftenOverlooked:
      'Students routinely reduce Fodor & Pylyshyn (1988) to "neural networks can\'t learn," missing that F&P freely grant neural networks Turing-completeness and instead pose a *forced choice*: either merely implement classical symbol trees (implementationalism) or fail to explain human systematicity (eliminativism).',
    researchFrontierAndGaps:
      'Contemporary mechanistic interpretability (Elhage et al., 2022) rediscovered connectionist superposition inside Transformer MLPs, revealing how neural networks pack more features than dimensions via near-orthogonal vectors—while sparse autoencoders (SAEs) and Tensor-Product attention heads test whether modern deep nets solve Smolensky\'s binding problem or remain vulnerable to OOD structural collapse.',
  },
  {
    id: 'dynamical-systems-cognition',
    name: 'Dynamical Systems Theory, Radical Embodiment & Mechanistic Synthesis',
    summary:
      'Traces the anti-computationalist and non-representational turn sparked by Tim van Gelder\'s Watt Centrifugal Governor argument, dynamical state spaces, attractors, and bifurcations. Covers Thelen & Smith\'s dynamical field theory of infant A-not-B errors, Kelso\'s HKB coordination dynamics, Beer\'s evolved CTRNNs, and Chemero\'s Radical Embodied Cognitive Science—before examining Clark & Toribio\'s "representation-hungry" challenge and Bechtel & Abrahamsen\'s Dynamic Mechanistic Explanation (DME) synthesis.',
    coreTension:
      'Time-Coupled Lawful Description vs. Decomposable Explanatory Mechanism: Pure dynamicists argue coupled differential equations dissolve the need for internal symbols and representations, whereas critics (Clark, Eliasmith, Kaplan & Bechtel) argue that without decomposing causal components or accounting for counterfactual/absent targets, dynamical equations describe behavior without explaining cognitive architecture.',
    whyOftenOverlooked:
      'Many confuse "dynamical system" with "neural network" or assume dynamicists deny brains exist; in truth, dynamical cognitive science is defined by continuous state-space coupling across brain, body, and environment—making time and reciprocal causation primary over discrete computational steps.',
    researchFrontierAndGaps:
      '2021–2026 AI and computational neuroscience bridge classical-dynamical divides through Neural ODEs (Chen et al., 2018), Liquid Time-Constant networks (Hasani et al., 2021), and selective State Space Models like Mamba (Gu & Dao, 2023), raising fresh philosophical questions about whether continuous dynamical trajectories implement hidden representations or dissolve the computation/dynamics boundary altogether.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Turing Machine',
    transliteration: 'Abstract discrete-state tape automaton',
    tradition: 'Mathematical Logic & Theoretical Computer Science (Turing 1936)',
    meaning:
      'An idealized computing device consisting of an infinite tape divided into cells, a read/write head, a finite set of internal states, and a deterministic transition table mapping (state, symbol) pairs to actions.',
    source: 'Alan Turing, "On Computable Numbers" (1936)',
    contrastTerm: 'Watt Centrifugal Governor (van Gelder)',
    teachingCue: 'Digital, discrete steps, explicit symbol tape—the ancestor of classical CTM.',
  },
  {
    term: 'Mentalese',
    transliteration: 'Language of Thought (LOT)',
    tradition: 'Classical Cognitive Science (Fodor 1975)',
    meaning:
      'The hypothesized innate, non-natural, syntactically structured inner representational medium in which human and non-human thinking, concept learning, and inference occur.',
    source: 'Jerry Fodor, The Language of Thought (1975)',
    contrastTerm: 'Natural language (English, Mandarin)',
    teachingCue: 'Pre-verbal infants and animals think in Mentalese without speaking English.',
  },
  {
    term: 'Productivity',
    transliteration: 'Unbounded generative capacity from finite means',
    tradition: 'Generative Linguistics & CTM (Chomsky, Fodor & Pylyshyn 1988)',
    meaning:
      'The capacity of a finite cognitive system to generate and understand an unboundedly large (in principle infinite) number of distinct thoughts through recursive combinatorial rules.',
    source: 'Fodor & Pylyshyn, "Connectionism and Cognitive Architecture" (1988)',
    contrastTerm: 'Finite lookup table',
    teachingCue: 'Finite atoms + recursive syntax = unbounded thoughts.',
  },
  {
    term: 'Systematicity',
    transliteration: 'Nomic covariance of representational capacities',
    tradition: 'Classical Computationalism (Fodor & Pylyshyn 1988)',
    meaning:
      'The empirical generalization that the ability to entertain or understand certain thoughts (e.g., "John loves Mary") is intrinsically linked to the ability to entertain structurally related recombinations ("Mary loves John").',
    source: 'Fodor & Pylyshyn, Cognition 28 (1988)',
    contrastTerm: 'Phrasebook / associative memorization',
    teachingCue: 'No native speaker understands "John loves Mary" while being cognitively blind to "Mary loves John."',
  },
  {
    term: 'Inferential Coherence',
    transliteration: 'Structure-sensitive deductive generalization',
    tradition: 'Classical Cognitive Architecture (Fodor & Pylyshyn 1988)',
    meaning:
      'The systematic disposition to draw logically parallel inferences across arbitrary contents sharing the same syntactic form (e.g., inferring P from P ∧ Q ∧ R just as readily as from P ∧ Q).',
    source: 'Fodor & Pylyshyn, Cognition 28 (1988)',
    contrastTerm: 'Content-specific associative habit',
    teachingCue: 'Conjunction elimination tracks syntactic shape, not vocabulary familiarity.',
  },
  {
    term: 'Cognitive Penetrability',
    transliteration: 'Sensitivity of processing to beliefs, goals, and utilities',
    tradition: 'Cognitive Architecture (Pylyshyn 1984)',
    meaning:
      'A process is cognitively penetrable if its behavior can be altered in semantically coherent ways by changing the agent\'s beliefs, goals, or background knowledge; architectural primitives are cognitively impenetrable.',
    source: 'Zenon Pylyshyn, Computation and Cognition (1984)',
    contrastTerm: 'Functional Architecture (hardwired primitive)',
    teachingCue: 'Optical illusions persist even when you know they are illusions → early vision is impenetrable.',
  },
  {
    term: 'Isotropy',
    transliteration: 'Greek isos ("equal") + tropos ("turning/direction")',
    tradition: 'Holistic Epistemology & AI (Fodor 1983)',
    meaning:
      'The property of non-demonstrative belief fixation whereby any belief anywhere in an agent\'s total web of belief can, in principle, become evidentially relevant to confirming any hypothesis.',
    source: 'Jerry Fodor, The Modularity of Mind (1983), Part IV',
    contrastTerm: 'Informational Encapsulation (domain-specific module)',
    teachingCue: 'Botany can become relevant to criminal law; no fixed boundary fences off central relevance.',
  },
  {
    term: 'Quineanism',
    transliteration: 'Confirmation holism across the web of belief',
    tradition: 'Quinean Epistemology / Cognitive Science (Fodor 1983)',
    meaning:
      'The property that the epistemic plausibility, simplicity, or coherence of a hypothesis depends on global properties of the entire belief system rather than isolated local axioms.',
    source: 'Jerry Fodor, The Modularity of Mind (1983); W.V.O. Quine (1951)',
    contrastTerm: 'Local syntactic computation',
    teachingCue: 'Simplicity and conservatism are properties of the *whole* belief web, not single sentences.',
  },
  {
    term: 'Graceful Degradation',
    transliteration: 'Soft performance decay under damage or noise',
    tradition: 'Connectionism / PDP (Rumelhart & McClelland 1986)',
    meaning:
      'The robustness of distributed neural networks to partial unit ablation, weight noise, or degraded input, losing accuracy smoothly rather than crashing catastrophically like brittle symbolic code.',
    source: 'Rumelhart, McClelland & PDP Group, PDP Vol. 1 (1986)',
    contrastTerm: 'Catastrophic failure / brittle symbolic crash',
    teachingCue: 'Delete 10% of synapses and a PDP net blurs slightly; delete one pointer in LISP and it halts.',
  },
  {
    term: 'Superposition (Connectionist)',
    transliteration: 'Multiple representations sharing the same set of units/weights',
    tradition: 'PDP & Mechanistic Interpretability (Hinton 1986; Elhage 2022)',
    meaning:
      'The encoding of multiple distinct concepts or features simultaneously across overlapping populations of neurons or non-orthogonal directions in a shared vector space, enabling high capacity at the cost of interference.',
    source: 'Hinton, McClelland & Rumelhart (1986); Elhage et al. (2022)',
    contrastTerm: 'Localist ("grandmother cell") encoding',
    teachingCue: 'One neuron pool participates in thousands of memories—power plus crosstalk risk.',
  },
  {
    term: 'Catastrophic Forgetting',
    transliteration: 'Retroactive interference erasing old weights',
    tradition: 'Neural Network Learning Theory (McCloskey & Cohen 1989)',
    meaning:
      'The tendency of standard gradient-trained connectionist networks to abruptly overwrite previously learned tasks or mappings when sequentially trained on new data.',
    source: 'McCloskey & Cohen, Psychology of Learning and Motivation (1989)',
    contrastTerm: 'Modular symbolic memory addition',
    teachingCue: 'Because memories share the same weight matrix, updating weights for Task B scrambles Task A.',
  },
  {
    term: 'Tensor Product Representation (TPR)',
    transliteration: 'Outer-product vector binding (Role ⊗ Filler)',
    tradition: 'Integrative Connectionism (Smolensky 1990)',
    meaning:
      'A continuous vector representation of structured symbols formed by summing outer (tensor) products of role vectors and filler vectors, allowing exact or approximate unbinding without concatenative symbol tokens.',
    source: 'Paul Smolensky, Artificial Intelligence 46 (1990)',
    contrastTerm: 'Unstructured bag-of-features vector sum',
    teachingCue: 'Add (Agent ⊗ John) + (Patient ⊗ Mary) so "John loves Mary" ≠ "Mary loves John."',
  },
  {
    term: 'Concatenative Compositionality',
    transliteration: 'Physical/spatial containment of unchanged token constituents',
    tradition: 'Classical Syntax vs. Connectionist Compositionality (van Gelder 1990)',
    meaning:
      'A mode of combining representations where tokens of the constituent parts are literally preserved and juxtaposed inside the token of the compound expression (like strings or tree nodes).',
    source: 'Tim van Gelder, Cognitive Science 14 (1990)',
    contrastTerm: 'Functional (non-concatenative) compositionality',
    teachingCue: 'Classical tree nodes contain intact copies of "John"; RAAM/TPR vectors encode "John" holistically without literal substrings.',
  },
  {
    term: 'Phase Space (State Space)',
    transliteration: 'Geometric space of all possible system states',
    tradition: 'Dynamical Systems Theory (Port & van Gelder 1995)',
    meaning:
      'An n-dimensional coordinate space where each axis represents a quantitative state variable of a system and each point specifies the system\'s complete instantaneous state.',
    source: 'Tim van Gelder & Robert Port, Mind as Motion (1995)',
    contrastTerm: 'Discrete symbolic derivation tree',
    teachingCue: 'Think of cognition not as steps on a tape, but as a point gliding through a landscape.',
  },
  {
    term: 'Attractor & Basin of Attraction',
    transliteration: 'Stable invariant subset toward which trajectories converge',
    tradition: 'Dynamical Systems Theory (Thelen & Smith 1994; Kelso 1995)',
    meaning:
      'A state or trajectory (fixed point, limit cycle, or strange attractor) toward which nearby states evolve over time; its basin of attraction is the set of initial conditions that flow into it.',
    source: 'Thelen & Smith (1994); Kelso, Dynamic Patterns (1995)',
    contrastTerm: 'Static stored memory register',
    teachingCue: 'Valleys in a sculpted landscape: drop a marble anywhere in the valley and it rolls to the bottom.',
  },
  {
    term: 'Bifurcation',
    transliteration: 'Qualitative reorganization of attractor topology under parameter shift',
    tradition: 'Dynamical Systems & Coordination Dynamics (Kelso 1995)',
    meaning:
      'A sudden qualitative change in the number or stability of a dynamical system\'s attractors (e.g., an attractor disappearing or splitting) triggered by a smooth quantitative change in a control parameter.',
    source: 'J.A.S. Kelso, Dynamic Patterns (1995); Thelen & Smith (1994)',
    contrastTerm: 'Explicit IF-THEN mode-switching rule',
    teachingCue: 'Speed up finger wagging smoothly and anti-phase suddenly collapses into in-phase without any executive command.',
  },
  {
    term: 'Order Parameter vs. Control Parameter',
    transliteration: 'Collective macroscopic variable vs. external tuning variable',
    tradition: 'Synergetics & Coordination Dynamics (Haken, Kelso & Bunz 1985)',
    meaning:
      'An order parameter is the low-dimensional collective variable capturing coordinated system behavior (e.g., relative phase φ), while a control parameter is a non-specific variable (e.g., oscillation frequency) that moves the system across stability regimes.',
    source: 'Haken, Kelso & Bunz, Biological Cybernetics 51 (1985)',
    contrastTerm: 'Central motor program / homunculus',
    teachingCue: 'Control parameter turns the dial (speed); order parameter reveals the emergent pattern (relative phase).',
  },
  {
    term: 'Dynamic Mechanistic Explanation (DME)',
    transliteration: 'Synthesis of structural decomposition and dynamical modeling',
    tradition: 'New Mechanistic Philosophy of Science (Bechtel & Abrahamsen 2010)',
    meaning:
      'An explanatory strategy combining mechanistic decomposition (identifying component parts, operations, and organization) with quantitative differential-equation models to show how continuous temporal interactions generate phenomena.',
    source: 'William Bechtel & Adele Abrahamsen, Studies in History and Philosophy of Science 41 (2010)',
    contrastTerm: 'Pure covering-law dynamical anti-mechanism',
    teachingCue: 'Mechanics supplies the *gears and feedback loops*; dynamics supplies the *clockwork equations in time*.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: classical-lot-cognition (10 added + 2 base = 12)
  {
    id: 'turing-machine-effective-computability',
    name: 'Turing Machines & Effective Computability',
    tier: 'Basic',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: Before computers existed, Alan Turing asked what a human clerk actually does when following mechanical arithmetic rules with pencil and paper—and boiled it down to a bare-bones tape machine.',
    definition:
      'Alan Turing\'s formal model of mechanical computation: a finite-state control head reading, writing, and shifting left/right along a discrete symbol tape, grounding the Church–Turing thesis that any effectively computable function is Turing-computable.',
    intuitiveAnalogy:
      'A hyper-disciplined clerk with a one-square magnifying glass moving step-by-step along an endless strip of graph paper, obeying a tiny printed lookup table.',
    mechanism:
      'At each discrete tick t, the machine observes its current internal state q and the symbol s under the head, executes a deterministic rule (write s\', move L/R, transition to q\'), and repeats until halting. Because transition tables themselves can be encoded on the tape, a Universal Turing Machine (UTM) simulates any other machine.',
    nuanceAndEdgeCases:
      'The Church–Turing thesis equates effective *mathematical* computability with Turing machines—it does NOT automatically prove the brain is a digital Turing machine (that requires the stronger *Physical* Church–Turing / computational theory of mind hypothesis, challenged by analog dynamicists and Piccinini\'s non-computational physical dynamics).',
    argueAndTeachPlaybook:
      'Distinguish mathematical computability (what functions can be computed) from *computationalism in cognitive science* (the empirical claim that human cognition actually operates by discrete symbol manipulation).',
    researchFrontierGap:
      'Debates over whether Transformer architectures with finite context windows and bounded precision are sub-Turing (bounded finite-state automata vs. TC0 circuit complexity, Merrill & Sabharwal 2023) versus Turing-complete when granted external scratchpads/chain-of-thought.',
    linkedConceptIds: [
      'physical-symbol-system-hypothesis',
      'syntactic-vs-semantic-engine',
      'marr-three-levels',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-agency-agi-limits'],
    primarySource: 'Alan Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem" (1936)',
    recallAnchor: 'Discrete tape + finite rule table + Universal simulation = foundation of Classical CTM.',
  },
  {
    id: 'productivity-systematicity-coherence',
    name: 'Productivity, Systematicity & Inferential Coherence',
    tier: 'Intermediate',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: Why can you immediately understand "The purple giraffe chased the skateboarder" even though you have never heard it before, and why does knowing "John loves Mary" guarantee you can think "Mary loves John"?',
    definition:
      'Fodor and Pylyshyn\'s three empirical hallmarks of human thought—Productivity (unbounded novel thoughts from finite means), Systematicity (intrinsic covariance of structurally related thoughts), and Inferential Coherence (shared logical rules across arbitrary contents)—used to argue cognition requires combinatorial syntactic structure.',
    intuitiveAnalogy:
      'Lego bricks vs. molded plastic statues: statues are fixed one-off blocks, whereas finite Lego bricks snap together systematically into infinitely many reversible structures.',
    mechanism:
      'If thoughts are built from atomic symbols (JOHN, LOVES, MARY) combined via recursive syntactic rules, then the exact same mental machinery enabling R(a, b) automatically enables R(b, a) (Systematicity), unlimited embedding (Productivity), and uniform operations over structural templates like (P ∧ Q) → P (Inferential Coherence).',
    nuanceAndEdgeCases:
      'Systematicity is actually *stronger* dialectically than Productivity: critics can object that finite brains aren\'t truly infinitely productive due to memory limits, whereas Systematicity holds robustly even in modest finite vocabularies (even pigeons or toddlers show limited or rich structural symmetries—or do they?).',
    argueAndTeachPlaybook:
      'Show that an unsystematic mind—a phrasebook agent who understands "John loves Mary" while being neurologically incapable of entertaining "Mary loves John"—is biologically unattested in natural language users.',
    researchFrontierGap:
      'Modern sequence-to-sequence models and LLMs display striking *in-distribution* fluency while occasionally failing classic systematicity tests on out-of-distribution structural recombinations (Lake & Baroni, 2018; Kim & Linzen COGS, 2020; Dziri et al., 2023).',
    linkedConceptIds: [
      'language-of-thought-mentalese',
      'fodor-pylyshyn-systematicity-dilemma',
      'tracts-neuro-symbolic-ood',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-architecture-concepts'],
    primarySource: 'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture", Cognition 28 (1988)',
    recallAnchor: 'Finite parts + combinatorial syntax explain unbounded Productivity, symmetric Systematicity, and uniform Inference.',
  },
  {
    id: 'syntactic-vs-semantic-engine',
    name: 'Syntactic Engine Driving a Semantic Engine',
    tier: 'Intermediate',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: A mechanical calculator doesn\'t know what "money" or "apples" mean—it only pushes shapes and electrical states around according to formal rules, yet its answers come out mathematically true. Fodor says your brain does the exact same trick for thoughts.',
    definition:
      'John Haugeland and Jerry Fodor\'s core mechanism of the Computational Theory of Mind (CTM): physical brain processes track *solely* local formal/syntactic properties of mental symbols while systematically preserving truth and semantic coherence.',
    intuitiveAnalogy:
      'Proof theory in formal logic: you check whether a deduction is valid purely by matching the shape of symbols (P, P → Q ⊢ Q) without knowing what P and Q refer to—yet soundness guarantees truth is preserved.',
    mechanism:
      '1. Mental symbols possess both semantic content (what they are about) and physical/syntactic shape (how they causally interact). 2. Causal transitions in neural hardware respond *only* to syntactic shape (avoiding circular appeals to an inner interpreter who "understands" meaning). 3. Because syntactic rules mirror logical/semantic relations, syntax tracks semantics reliably.',
    nuanceAndEdgeCases:
      'Searle\'s Chinese Room directly targets this equivalence ("syntax is never sufficient for semantics"), while Fodor himself emphasizes that syntactic engines succeed *only* for locally checkable deductive inferences—failing miserably on holistic abduction (Isotropy/Quineanism).',
    argueAndTeachPlaybook:
      'Ask: "Why must a physical computer be blind to meaning?" Answer: Because meanings (like Paris or electrons) are distal and non-local—only local physical shape can turn causal gears without magic.',
    researchFrontierGap:
      'Mechanistic interpretability asks whether LLM residual-stream circuits implement crisp syntactic rule-engines (e.g., induction heads copying arbitrary tokens) or dense semantic geometry lacking discrete syntactic modularity.',
    linkedConceptIds: [
      'language-of-thought-mentalese',
      'isotropy-quinean-holism',
      'propositional-attitudes-computational-realism',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
    primarySource: 'John Haugeland, "Semantic Engines" (1981); Jerry Fodor, Psychosemantics (1987)',
    recallAnchor: 'Causation sees only local syntactic shape; logic/design ensures semantic truth rides along.',
  },
  {
    id: 'pylyshyn-cognitive-architecture',
    name: 'Pylyshyn on Cognitive Architecture & Penetrability',
    tier: 'Advanced',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: When a computer runs a spreadsheet, you can change the numbers in the cells anytime—but you cannot rewrite the silicon CPU instructions from inside Excel. Pylyshyn draws the exact same boundary inside the mind.',
    definition:
      'Zenon Pylyshyn\'s tri-level distinction separating biological substrate, the fixed *functional cognitive architecture* (basic operations, memory registers, data structures), and *cognitively penetrable* knowledge/goals that drive flexible behavior.',
    intuitiveAnalogy:
      'Hardware registers and assembly instructions (fixed architecture) versus software beliefs and spreadsheets (cognitively penetrable representations).',
    mechanism:
      'To test whether a mental phenomenon reflects *fixed architecture* or *represented beliefs*, vary the subject\'s beliefs, expectations, or utilities. If the phenomenon shifts rationally in response to new beliefs (e.g., reading a map slower when told the scale changed), it is cognitively penetrable and algorithm/content-driven; if it remains invariant (e.g., Müller-Lyer illusion), it belongs to encapsulated functional architecture.',
    nuanceAndEdgeCases:
      'Pylyshyn famously deployed this criterion in the Imagery Debate against Stephen Kosslyn: apparent "mental scanning" across mental images (taking longer for farther cities on an imagined map) isn\'t proof of pictorial spatial architecture if subjects unconsciously simulate real-world physics using tacit knowledge (cognitively penetrable!).',
    argueAndTeachPlaybook:
      'Use Cognitive Penetrability as a surgical test: before claiming a neural effect is a "hardwired architectural constraint," check if telling the participant a new fact alters the effect.',
    researchFrontierGap:
      'Links directly to Predictive Processing debates over whether early perception is cognitively impenetrable (Firestone & Scholl, 2016) or continuously modulated top-down by prior beliefs (Lupyan, Clark).',
    linkedConceptIds: [
      'marr-three-levels',
      'propositional-attitudes-computational-realism',
      'language-of-thought-mentalese',
    ],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'cogsci-4e-predictive'],
    primarySource: 'Zenon Pylyshyn, Computation and Cognition (1984); Behavioral and Brain Sciences 22 (1999)',
    recallAnchor: 'If changing beliefs alters the behavior rationally → Representation/Algorithm; if fixed → Functional Architecture.',
  },
  {
    id: 'marr-three-levels',
    name: 'Marr\'s Three Levels of Analysis',
    tier: 'Basic',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: To understand a cash register, you have to ask three separate questions: What math problem does it solve? What step-by-step code and numbers does it use? And how are its silicon chips wired?',
    definition:
      'David Marr\'s methodological framework partitioning information-processing explanations into three autonomous yet constrained levels: Computational (what function is computed and why), Algorithmic/Representational (what representations and procedures carry it out), and Implementational (how physical hardware realizes those algorithms).',
    intuitiveAnalogy:
      'Cash register: (1) Arithmetic addition laws (Computational), (2) Base-10 vs. binary carrying digits (Algorithmic), (3) Brass gears vs. silicon transistors (Implementational).',
    mechanism:
      '1. Computational Theory specifies the input-output mapping, ecological constraints, and optimality goal. 2. Representation & Algorithm selects the data format (Arabic vs. Roman numerals) and step-by-step transformation. 3. Hardware Implementation maps data structures and operations onto neurons or silicon. Higher levels underdetermine lower levels (multiple realizability).',
    nuanceAndEdgeCases:
      'Marr himself stressed that the Computational level is often *more* illuminating for understanding vision than staring blindly at single-neuron spikes—yet critics (Churchland & Sejnowski, 1992; Dynamicists) warn against strict top-down autonomy when neural wiring constrains which algorithms are fast or biologically plausible.',
    argueAndTeachPlaybook:
      'Diagnose sterile interdisciplinary fights by checking if two labs are stuck at different Marrian levels—e.g., Bayesian optimality models (Computational) talking past single-unit electrophysiology (Implementational).',
    researchFrontierGap:
      'AI interpretability faces a "reverse-Marr" crisis: we know the Implementation (weights/GPUs) and the Computational task (next-token prediction), yet the learned *Algorithmic* circuits remain opaque (Olah, Anthropic; Poggio & Tomaso).',
    linkedConceptIds: [
      'pylyshyn-cognitive-architecture',
      'turing-machine-effective-computability',
      'bechtel-dynamic-mechanistic-explanation',
    ],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'neuro-reduction-mechanisms', 'ai-foundation-interpretability'],
    primarySource: 'David Marr, Vision: A Computational Investigation (1982), Ch. 1',
    recallAnchor: 'Why/What (Computational) → How/Format (Algorithmic) → What Stuff (Implementational).',
  },
  {
    id: 'frame-problem-mccarthy-hayes',
    name: 'The Frame Problem (McCarthy–Hayes & Dennett)',
    tier: 'Advanced',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: Imagine programming a robot to make coffee. After it picks up a cup, how does it quickly know that the ceiling didn\'t turn purple, the floor didn\'t vanish, and gravity still works—without wasting eternity checking millions of "non-changes"?',
    definition:
      'Originally a formal logic problem (McCarthy & Hayes, 1969) of representing what stays unchanged after an action without writing an explosion of "frame axioms," broadened by philosophers (Dennett, Fodor) into the general epistemological problem of rapidly identifying which facts in a vast knowledge base are relevant to an action or inference.',
    intuitiveAnalogy:
      'Dennett\'s Robot R1D1 trying to rescue its battery from a ticking bomb: R1 computes all implications of pulling the wagon ("wheels turn!"), while R2D2 freezes analyzing thousands of irrelevant side-effects ("wall color stays white!") until the bomb explodes.',
    mechanism:
      'In classical predicate logic, an action operator updates only explicitly listed effects; without explicit frame axioms ("for every fluent f not touched by action a, f remains true"), the system loses track of the world—yet writing axioms for every (action, irrelevant-fact) pair yields combinatorial explosion (n actions × m facts). Moreover, deciding *which* consequences matter epistemically resists rigid deductive encapsulation.',
    nuanceAndEdgeCases:
      'Strictly distinguish the *technical/logical* frame problem (largely addressed in planning via STRIPS assumptions, circumscription, or situation calculus successor-state axioms) from the *philosophical/epistemological* Frame Problem (Dennett 1984; Fodor 1987): knowing *what information is relevant right now* without scanning everything you know.',
    argueAndTeachPlaybook:
      'Tell Dennett\'s "Cognitive Wheels" bomb-and-wagon story (R1, R1D1, R2D1) to distinguish deductive closure from real-time relevance screening.',
    researchFrontierGap:
      'LLM agents in open-ended embodied environments still hit modern versions of the Frame Problem ("context bloat" and irrelevant-distractor brittleness) when updating world-state beliefs across long horizons without structured world models.',
    linkedConceptIds: [
      'isotropy-quinean-holism',
      'syntactic-vs-semantic-engine',
      'representation-hungry-problems',
    ],
    linkedSuiteIds: ['ai-agency-agi-limits', 'cogsci-4e-predictive'],
    primarySource: 'McCarthy & Hayes (1969); Daniel Dennett, "Cognitive Wheels: The Frame Problem of AI" (1984)',
    recallAnchor: 'Logical frame = tracking non-changes; Philosophical frame = zeroing in on relevance before the bomb explodes.',
  },
  {
    id: 'isotropy-quinean-holism',
    name: 'Isotropy & Quinean Holism (Fodor\'s Central Systems Pessimism)',
    tier: 'Expert',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: Ironically, the biggest defender of classical computer-style thinking—Jerry Fodor—argued that *precisely* because human common-sense reasoning can connect any fact to any other fact, we have zero clue how classical computers could ever pull it off.',
    definition:
      'Fodor\'s diagnosis of non-demonstrative central belief fixation ("abduction"): Central cognition is *isotropic* (any belief anywhere can bear on confirming any hypothesis) and *Quinean* (epistemic simplicity and confirmation belong globally to the whole belief network), making it radically resistant to local syntactic computation.',
    intuitiveAnalogy:
      'Solving a murder mystery: a fact about 19th-century postage stamps, botany, or thermodynamics might suddenly crack the alibi—so you cannot lock detectives inside a narrow "murder-only" encyclopedia.',
    mechanism:
      'Encapsulated perceptual modules succeed computationally because they restrict their database ("only edge-luminance cues"). Central systems (common sense, scientific inference) cannot restrict relevance a priori (Isotropy) and evaluate hypotheses by global simplicity/conservatism (Quineanism). Since computational Turing operations depend strictly on *local* syntactic shapes, global Quinean properties are invisible to standard CTM circuits.',
    nuanceAndEdgeCases:
      'Fodor\'s First Law of the Nonexistence of Cognitive Science states: "The more global a cognitive process is, the less anybody understands it." Note that Fodor does *not* abandon LOT—he argues CTM explains *modular* input systems and deductive syntax, while leaving global central abduction deeply mysterious.',
    argueAndTeachPlaybook:
      'Highlight the dramatic irony: Fodor (1983, 2000) wrote both the Bible of Classical Cognitive Science (*LOT*) and its fiercest internal critique against "Massive Modularity" and "New Synthesis" AI.',
    researchFrontierGap:
      'Does internet-scale pretraining in LLMs approximate isotropic/Quinean relevance through dense contextual attention over compressed world statistics, or do LLMs still fail genuine causal-abductive synthesis out of distribution?',
    linkedConceptIds: [
      'frame-problem-mccarthy-hayes',
      'syntactic-vs-semantic-engine',
      'language-of-thought-mentalese',
    ],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'ai-agency-agi-limits'],
    primarySource: 'Jerry Fodor, The Modularity of Mind (1983), Part IV; The Mind Doesn\'t Work That Way (2000)',
    recallAnchor: 'Modules = encapsulated & tractable; Central Abduction = Isotropic + Quinean → CTM\'s hardest wall.',
  },
  {
    id: 'classical-binding-concatenative-syntax',
    name: 'Concatenative Syntax & Classical Variable Binding',
    tier: 'Advanced',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: In algebra, writing "f(x, y)" keeps x and y cleanly separated in separate slots so x never bleeds into y. Classical cognitive architectures copy that exact trick inside memory registers.',
    definition:
      'The classical mechanism for compositional representation in which complex expressions physically/spatially preserve identifiable tokens of their constituents in distinct syntactic slots, and variables bind fillers cleanly via pointer or register separation.',
    intuitiveAnalogy:
      'Addressable mail slots: placing "JOHN" in Slot-Subject and "MARY" in Slot-Object guarantees they never smear into an ambiguous "John-Mary soup."',
    mechanism:
      'Because complex expressions are built by concatenating or pointer-linking discrete constituent tokens (e.g., tree node [S [NP John] [VP loves [NP Mary]]]), extracting a constituent requires only following structural pointers, and applying a rule like "swap NP1 and NP2" works identically for *any* arbitrary filler—even brand-new nonsense words.',
    nuanceAndEdgeCases:
      'Tim van Gelder (1990) demonstrated that *concatenative* syntax is merely one *species* of compositionality: neural architectures can achieve *functional* compositionality (reliable compose/decompose maps) without keeping literal physical sub-tokens tucked inside the compound vector.',
    argueAndTeachPlaybook:
      'Use concatenative vs. functional compositionality to move students beyond a false binary: "structure" does not automatically mean "discrete ASCII symbols stored in RAM."',
    researchFrontierGap:
      'Investigating whether slot-based memory modules (Neural Turing Machines, Slot Attention, Tensor-Product Transformers) outperform standard dense transformers on algorithmic variable binding and multi-step reasoning.',
    linkedConceptIds: [
      'functional-vs-concatenative-compositionality',
      'tensor-product-variable-binding',
      'productivity-systematicity-coherence',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'Fodor & Pylyshyn (1988); Tim van Gelder, Cognitive Science 14 (1990)',
    recallAnchor: 'Concatenative = literal parts physically inside whole; Variable binding = clean slot separation.',
  },
  {
    id: 'propositional-attitudes-computational-realism',
    name: 'Intentional Realism & Representational Theory of Mind (RTM)',
    tier: 'Intermediate',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: When you say "Maya believes it will rain," is "belief" just a handy storytelling label, or is there literally a mental sentence sitting in Maya\'s "Belief Box"? Fodor bets on the literal box.',
    definition:
      'Fodor\'s Representational Theory of Mind (RTM): having a propositional attitude (believing that P, desiring that P) consists in standing in a distinct computational/functional relation to a tokened internal mental representation (in Mentalese) whose semantic content is P.',
    intuitiveAnalogy:
      'Two folders on a computer desktop: placing the file "IT_WILL_RAIN" in the "Belief" folder moves you to carry an umbrella, whereas placing the exact same file in the "Desire" folder makes you dance for clouds.',
    mechanism:
      'RTM unites folk psychology with CTM in two steps: (1) Mental states are *relations* to Mentalese sentences (explaining opacity and shared content across attitudes like believing vs. hoping P); (2) Causal laws of psychology operate over the syntactic forms of those Mentalese tokens inside functional roles (Belief Box, Desire Box).',
    nuanceAndEdgeCases:
      'RTM stands directly opposed to Daniel Dennett\'s *Intentional Stance* instrumentalism (no literal inner sentences needed) and Paul Churchland\'s *Eliminative Materialism* (folk-psychological propositional attitudes are a false theory destined to be replaced by neural activation vectors).',
    argueAndTeachPlaybook:
      'Contrast the three attitudes toward "Maya believes P": Fodor (real computational relation to inner sentence P), Dennett (useful predictive pattern), Churchland (pre-scientific myth to eliminate).',
    researchFrontierGap:
      'Modern interpretability debates ask whether LLMs possess internal "world models / belief-like states" functionally akin to RTM representations (Li et al., 2023 Othello-GPT) or merely shallow statistical heuristics.',
    linkedConceptIds: [
      'language-of-thought-mentalese',
      'churchland-state-space-semantics',
      'syntactic-vs-semantic-engine',
    ],
    linkedSuiteIds: ['mind-intentionality-representation', 'neuro-reduction-mechanisms'],
    primarySource: 'Jerry Fodor, Representations (1981) & Psychosemantics (1987)',
    recallAnchor: 'Belief that P = functional relation ("Belief Box") to Mentalese token meaning P.',
  },
  {
    id: 'tracts-neuro-symbolic-ood',
    name: 'Compositional Generalization (OOD) & Neuro-Symbolic Hybrids',
    tier: 'Expert',
    subfield: 'classical-lot-cognition',
    plainEnglishIntro:
      'Start Here: Today\'s giant AI models write brilliant essays—yet if you teach a neural net "jump" and "walk twice," it often stumbles on "jump twice" when that exact combo wasn\'t in training. Fodor\'s 1988 ghost is still haunting Silicon Valley.',
    definition:
      'The contemporary empirical and architectural frontier testing whether modern neural networks achieve systematic out-of-distribution (OOD) compositional generalization (e.g., SCAN, COGS, multi-digit multiplication) or require explicit neuro-symbolic variable binding, meta-learning, or external symbolic scratchpads.',
    intuitiveAnalogy:
      'A student who memorizes 10,000 solved algebra flashcards versus one who learns the algebraic substitution rule and solves any unseen equation on the first try.',
    mechanism:
      'Benchmarks like Lake & Baroni\'s SCAN (2018) and Dziri et al.\'s "Faith and Fate" (2023) isolate *compositional* OOD splits where all primitive words/digits appear in training, yet novel structural combinations or deeper recursion fail—suggesting vanilla Transformers rely heavily on linearized subgraph matching unless augmented with meta-learned compositional priors (Lake & Baroni, Nature 2023) or neuro-symbolic verifiers.',
    nuanceAndEdgeCases:
      'Crucially, Lake & Baroni (Nature 2023) showed that meta-learning over structured episodes *can* induce human-like systematicity in a standard Transformer *without* hardwired symbolic rules—reopening Fodor & Pylyshyn\'s debate over whether systematicity requires innate classical architecture or can emerge from meta-training dynamics.',
    argueAndTeachPlaybook:
      'Bridge 1988 to 2026 directly: Fodor & Pylyshyn predicted neural nets would fail OOD recombination; SCAN proved vanilla seq2seq nets often do; Meta-Learning for Compositionality (MLC, 2023) tests the strongest modern connectionist counter-move.',
    researchFrontierGap:
      'Open 2024–2026 problem: Distinguishing genuine abstract variable-binding circuits inside trained Transformers (causal scrubbing / activation patching) from high-capacity memorized heuristics and brittle chain-of-thought imitation.',
    linkedConceptIds: [
      'productivity-systematicity-coherence',
      'fodor-pylyshyn-systematicity-dilemma',
      'transformer-attention-superposition',
    ],
    linkedSuiteIds: ['ai-foundation-interpretability', 'ai-agency-agi-limits'],
    primarySource: 'Brenden Lake & Marco Baroni (2018, Nature 2023); Nouha Dziri et al., NeurIPS (2023)',
    recallAnchor: 'In-distribution fluency ≠ OOD systematicity; 1988 Fodor–Pylyshyn reborn in SCAN & MLC.',
  },

  // Subfield 2: connectionism-neural-nets (10 added + 2 base = 12)
  {
    id: 'mcculloch-pitts-logical-neuron',
    name: 'McCulloch–Pitts Logical Neuron',
    tier: 'Basic',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: In 1943, a neuroscientist and a teenage logician asked: If a brain cell simply fires "1" when enough excitatory signals arrive and stays silent "0" when inhibited, can networks of neurons compute pure logic?',
    definition:
      'Warren McCulloch and Walter Pitts\'s idealized binary threshold neuron model (1943), proving that networks of all-or-nothing excitatory/inhibitory units can implement Boolean propositional logic (AND, OR, NOT) and finite-state automata.',
    intuitiveAnalogy:
      'A tiny courtroom judge who slams the gavel ("1") only if the sum of "Yes" votes meets a strict threshold and zero "Veto" signals arrive.',
    mechanism:
      'Each unit computes a weighted sum of binary inputs; if any absolute inhibitory input is active, the unit stays 0; otherwise, if the excitatory sum reaches threshold θ, it outputs 1. Connecting units without cycles yields combinational Boolean functions; adding recurrent loops yields memory and finite automata.',
    nuanceAndEdgeCases:
      'Historically ironic: McCulloch & Pitts inspired *both* classical digital computer architecture (via von Neumann\'s EDVAC report) *and* connectionist neural networks—yet real biological neurons fire continuously with graded timing, plasticity, and analog dendrite dynamics rather than synchronous binary logic gates.',
    argueAndTeachPlaybook:
      'Remind students that neural networks and classical logic did NOT start as enemies: McCulloch & Pitts literally tried to build propositional logic *out of* idealized neurons.',
    researchFrontierGap:
      'Spiking Neural Networks (SNNs) and neuromorphic chips revisit temporal spike-coding beyond static McCulloch–Pitts binary thresholds.',
    linkedConceptIds: [
      'pdp-parallel-distributed-processing',
      'turing-machine-effective-computability',
      'localist-vs-distributed-representation',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'ai-foundations-semantics'],
    primarySource: 'Warren McCulloch & Walter Pitts, "A Logical Calculus of the Ideas Immanent in Nervous Activity", Bulletin of Mathematical Biophysics 5 (1943)',
    recallAnchor: '1943 binary threshold neurons = common ancestor of BOTH digital computers and neural networks.',
  },
  {
    id: 'localist-vs-distributed-representation',
    name: 'Localist vs. Distributed Representation',
    tier: 'Basic',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: Imagine storing the concept "grandmother" either on one dedicated sticky-note neuron ("localist") or as a chord struck simultaneously across 10,000 shared piano keys ("distributed").',
    definition:
      'The fundamental architectural contrast in neural networks between *localist* representations (one unit/node per interpretable concept) and *distributed* representations (each concept is a pattern of activation across many units, and each unit participates in representing many concepts).',
    intuitiveAnalogy:
      'One dedicated lightbulb per word on a marquee sign (localist) versus an LED pixel grid displaying thousands of letters across shared pixels (distributed).',
    mechanism:
      'In distributed representations (Hinton, McClelland & Rumelhart, 1986), concepts are vectors of microfeatures. Because similar concepts share overlapping active units, similarity is encoded geometrically, damage to a subset of units degrades performance gracefully rather than deleting a whole concept, and generalization happens automatically across unseen vectors.',
    nuanceAndEdgeCases:
      'Distributed does NOT simply mean "scattered randomly": a distributed representation must participate in systematic superposition across units to gain generalization and fault tolerance. Conversely, localist networks (like Collins & Loftus spreading-activation semantic nets) are still "connectionist" graphs without subsymbolic microfeatures.',
    argueAndTeachPlaybook:
      'Explain why PDP\'s superpower (superpositional overlap → instant similarity & graceful degradation) is *also* its greatest curse (cross-talk interference & catastrophic forgetting).',
    researchFrontierGap:
      'Anthropic\'s mechanistic interpretability (Elhage et al., 2022; Bricken et al., 2023) demonstrates that real LLMs live in a *polysemantic superposition* regime—individual neurons fire for unrelated concepts, while sparse dictionary learning decomposes them back into interpretable monosemantic features.',
    linkedConceptIds: [
      'pdp-parallel-distributed-processing',
      'churchland-state-space-semantics',
      'transformer-attention-superposition',
    ],
    linkedSuiteIds: ['ai-foundation-interpretability', 'neuro-reduction-mechanisms'],
    primarySource: 'Hinton, McClelland & Rumelhart, "Distributed Representations", PDP Vol. 1 (1986), Ch. 3',
    recallAnchor: 'Localist = 1 unit : 1 concept; Distributed = many-to-many vector patterns yielding overlap & degradation tolerance.',
  },
  {
    id: 'smolensky-subsymbolic-paradigm',
    name: 'Smolensky\'s Subsymbolic Paradigm & Harmony Theory',
    tier: 'Intermediate',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: How does a classical rulebook compare to intuition? Paul Smolensky argues that conscious symbolic rules are only coarse approximations sitting *above* a faster, fluid subsymbolic ocean of soft numerical constraints.',
    definition:
      'Paul Smolensky\'s "Proper Treatment of Connectionism" (PTC) framework locating cognitive explanation at a *subconceptual* level of continuous activation vectors and soft constraint satisfaction (maximizing Harmony H), where classical rules emerge only as macro-level approximations.',
    intuitiveAnalogy:
      'Fluid dynamics vs. billiard-ball mechanics: water obeys exact micro-level differential equations that *approximate* neat macro-level wave rules, though real splashes break strict macro-rules.',
    mechanism:
      'Rather than hard symbolic IF-THEN rules, subsymbolic units encode fine-grained micro-inferences weighted by continuous connection strengths. The network settles toward states maximizing global Harmony (a Lyapunov-like goodness-of-fit measure). Hard logical rules describe high-level regularities *approximately*, while exceptions and context-sensitivity flow naturally from soft constraint interaction.',
    nuanceAndEdgeCases:
      'Smolensky explicitly rejects BOTH extremes: he denies Fodor & Pylyshyn\'s claim that connectionism is "merely implementation" (because subsymbolic laws add new explanatory principles like Harmony and soft-constraint emergence), AND he rejects radical eliminativism that dismisses symbolic structure.',
    argueAndTeachPlaybook:
      'Position Smolensky as the "bridge-builder" between Fodor and Churchland: subsymbolic physics below, emergent quasi-symbolic patterns above.',
    researchFrontierGap:
      'Smolensky\'s later work (Neurocompositional Computing, 2022) embeds Tensor-Product soft-constraints directly inside deep neural architectures to capture both intuitive fluidity and compositional precision.',
    linkedConceptIds: [
      'tensor-product-variable-binding',
      'fodor-pylyshyn-systematicity-dilemma',
      'pdp-parallel-distributed-processing',
    ],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'ai-foundations-semantics'],
    primarySource: 'Paul Smolensky, "On the Proper Treatment of Connectionism", Behavioral and Brain Sciences 11 (1988)',
    recallAnchor: 'Subconceptual soft constraints (Harmony) generate emergent, approximate macro-rules.',
  },
  {
    id: 'tensor-product-variable-binding',
    name: 'Smolensky\'s Tensor Product Variable Binding (TPR)',
    tier: 'Expert',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: If you add the vector for "John" and the vector for "Mary" together, you get the exact same sum as "Mary" + "John"—so how can a neural network know who kissed whom without using classical boxes? Multiply role vectors by filler vectors!',
    definition:
      'Paul Smolensky\'s (1990) algebraic solution to the connectionist variable-binding problem: encoding a structured symbol by taking the tensor (outer) product of a role vector (r_i) and a filler vector (f_i), then summing the bound pairs: Ψ = Σ (f_i ⊗ r_i).',
    intuitiveAnalogy:
      'Instead of dumping "John" and "Mary" into one mixed smoothie (vector addition), tag each ingredient with an orthogonal coordinate axis (John × Agent-Axis + Mary × Patient-Axis) so both stay recoverable.',
    mechanism:
      '1. Assign vector representations to structural roles (e.g., Agent, Patient, Action) and fillers (John, Mary, Loves). 2. Bind each filler to its role via the outer product (a matrix or higher-order tensor). 3. Superimpose bound pairs by vector addition. 4. If role vectors are linearly independent (ideally orthonormal), multiplying by the dual/unbinding role vector cleanly recovers the exact filler vector—even for recursive trees.',
    nuanceAndEdgeCases:
      'Fodor & McLaughlin (1990) objected that TPRs only smuggle in classical *constituent structure* under vector algebra—or else face dimensionality explosion when representing arbitrary-depth trees (a rank-k tensor grows exponentially in dimension unless compressed, trading off exact unbinding for fixed-width approximation).',
    argueAndTeachPlaybook:
      'Show the simple math intuition on a 2D whiteboard: vector addition commutes (a + b = b + a), losing word order; tensor outer product breaks symmetry (Agent⊗John + Patient⊗Mary ≠ Agent⊗Mary + Patient⊗John).',
    researchFrontierGap:
      'TPRs have resurged in AI research (Schlag et al., 2019; Smolensky et al., 2022; Tensor Product Attention 2024) as mathematically principled alternatives to standard key-value dot-product attention for systematic algorithmic reasoning.',
    linkedConceptIds: [
      'classical-binding-concatenative-syntax',
      'fodor-pylyshyn-systematicity-dilemma',
      'functional-vs-concatenative-compositionality',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'Paul Smolensky, "Tensor Product Variable Binding and the Representation of Symbolic Structures in Connectionist Systems", Artificial Intelligence 46 (1990)',
    recallAnchor: 'Sum of Role ⊗ Filler outer products binds structure algebraically without discrete token concatenation.',
  },
  {
    id: 'functional-vs-concatenative-compositionality',
    name: 'Functional Compositionality without Concatenative Syntax',
    tier: 'Advanced',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: Fodor assumed that for a complex thought to have parts, tiny physical copies of the parts must sit intact inside the big thought. Van Gelder and Chalmers showed you can build a reliable algebraic recipe that packs and unpacks parts inside holistic vectors!',
    definition:
      'Tim van Gelder (1990) and David Chalmers\' (1990) distinction proving that *functional compositionality*—reliable, structure-sensitive algorithms for composing and transforming representations—does not require *concatenative* preservation of literal spatial constituent tokens.',
    intuitiveAnalogy:
      'Gödel numbering or compressed hash encryption: the integer 2^3 × 3^5 × 5^2 doesn\'t physically contain little "3" or "5" shapes side-by-side, yet prime factorization deterministically extracts every constituent and its position!',
    mechanism:
      'Using Pollack\'s Recursive Auto-Associative Memory (RAAM), Chalmers (1990) trained a feedforward network to compress syntactic trees like "[John [loves Mary]]" into fixed-width distributed vectors—and then trained a second network to convert active-voice distributed vectors directly into passive-voice distributed vectors ("Mary is loved by John") *holistically*, without ever unpacking them back into classical trees.',
    nuanceAndEdgeCases:
      'Chalmers\' demonstration silences the objection that distributed vectors *cannot* support structure-sensitive operations—yet critics (Fodor & McLaughlin, 1990; Hadley, 1994) ask whether RAAM generalizes robustly to *completely novel words in novel grammatical positions* (strong systematicity) without failing.',
    argueAndTeachPlaybook:
      'Present Chalmers (1990) as the sharpest philosophical counter-punch to Fodor & Pylyshyn: structure-sensitive computation *directly on distributed vectors* without passing through a classical symbol parser.',
    researchFrontierGap:
      'Directly mirrors modern "mechanistic vector arithmetic" in LLMs (e.g., steering vectors, task vectors, linear representation hypothesis) where semantic and syntactic edits happen directly by vector transformations in residual stream space.',
    linkedConceptIds: [
      'classical-binding-concatenative-syntax',
      'tensor-product-variable-binding',
      'hadley-degrees-of-systematicity',
    ],
    linkedSuiteIds: ['ai-foundation-interpretability', 'ai-foundations-semantics'],
    primarySource: 'Tim van Gelder, Cognitive Science 14 (1990); David Chalmers, Connection Science 2 (1990)',
    recallAnchor: 'Compositionality = reliable compose/transform/decompose maps, NOT necessarily literal physical substrings.',
  },
  {
    id: 'churchland-state-space-semantics',
    name: 'Paul Churchland\'s State-Space Vector Semantics',
    tier: 'Intermediate',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: Instead of storing dictionary definitions in your head, Paul Churchland says your brain learns by sculpting an internal multi-dimensional map—where "dog" and "wolf" sit as nearby points in activation space.',
    definition:
      'Paul Churchland\'s neurocomputational semantics (1989, 2012) identifying mental representations with points and trajectories in high-dimensional neuronal activation state spaces, where semantic similarity corresponds to geometric distance/partitioning by learned synaptic weights.',
    intuitiveAnalogy:
      'The 3-dimensional RGB color cube or human opponent-process cone space: every possible hue lives at an exact coordinate, and "orange" sits geometrically between "red" and "yellow" without needing a sentence saying so.',
    mechanism:
      'Input stimuli pass through synaptic weight matrices into hidden-layer activation spaces. Backpropagation or Hebbian learning warps this activation space, carving out prototype regions (e.g., rock vs. mine in Gorman & Sejnowski\'s sonar net, or faces in Cottrell\'s net). Cognitive understanding is vector-to-vector matrix transformation rather than propositional deduction.',
    nuanceAndEdgeCases:
      'Churchland pairs vector semantics with Eliminative Materialism: folk-psychological "beliefs and desires" are crude propositional myths that misdescribe continuous vector manifolds. Critics (Fodor & Lepore, 1992) object that if meaning depends on the *entire* synaptic weight matrix, two people with slightly different weights can never share the same concept (semantic holism instability).',
    argueAndTeachPlaybook:
      'Use Churchland\'s color-space or sonar-net examples to make "prototype manifolds" intuitive—and immediately test it with Fodor & Lepore\'s holism objection: how do you and I both mean "cat" if our synaptic weight matrices differ?',
    researchFrontierGap:
      'Modern word embeddings (Word2Vec), CLIP multimodal spaces, and LLM activation manifolds are literally high-dimensional realizations of Churchlandian state-space semantics—reigniting the exact Fodor–Churchland debate over conceptual alignment across models ("Platonic Representation Hypothesis", Huh et al., 2024).',
    linkedConceptIds: [
      'localist-vs-distributed-representation',
      'propositional-attitudes-computational-realism',
      'pdp-parallel-distributed-processing',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-intentionality-representation'],
    primarySource: 'Paul M. Churchland, A Neurocomputational Perspective (1989) & Plato\'s Camera (2012)',
    recallAnchor: 'Concepts = regions/prototypes in synaptic activation space; thinking = matrix-guided vector navigation.',
  },
  {
    id: 'elmans-srn-syntactic-structure',
    name: 'Elman\'s Simple Recurrent Networks (SRNs) & Structure in Time',
    tier: 'Intermediate',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: How does a network remember whether the sentence started with "The boys who chased the dog..." (plural!) or "The boy who chased the dogs..." (singular!) without drawing a grammar tree? By looping its hidden layer back to itself one beat later!',
    definition:
      'Jeffrey Elman\'s (1990, 1991) Simple Recurrent Network architecture adding "context units" that copy the previous hidden-layer activation back into the next timestep, enabling a connectionist network trained purely on next-word prediction to internalize hierarchical grammatical categories and long-distance dependencies.',
    intuitiveAnalogy:
      'Reading a novel word-by-word where your current mood and working summary gently color how you interpret the very next word—leaving a dynamic trail through story-space.',
    mechanism:
      'At time t, hidden state h(t) receives both current input x(t) and a copy of h(t−1) (context units). Trained via next-word prediction on embedded sentences ("boys who chase dogs bark"), PCA analysis of hidden activation space revealed distinct clustered trajectories separating singular vs. plural subjects and tracking center-embedded relative clauses—without explicit phrase-structure rules.',
    nuanceAndEdgeCases:
      'Elman\'s "Starting Small" observation (1993) famously suggested that limiting early memory span (or starting with simpler sentences) helped SRNs master complex center-embedding—though later studies (Rohde & Plaut, 1999) questioned whether "starting small" was strictly necessary, and Marcus (1998) noted SRNs still struggled to extrapolate identity relations to novel out-of-distribution symbols.',
    argueAndTeachPlaybook:
      'Position Elman (1990/1991) as the direct ancestor of modern autoregressive language modeling: *predicting the next word* forces hidden trajectories to discover implicit syntactic structure!',
    researchFrontierGap:
      'Modern mechanistic analyses of Transformer attention heads and RNN/SSM hidden states (Hewitt & Manning structural probes, 2019; State Space Models 2023–2025) extend Elman\'s PCA trajectory geometry to billion-parameter sequence models.',
    linkedConceptIds: [
      'pdp-parallel-distributed-processing',
      'hadley-degrees-of-systematicity',
      'continuous-time-ai-neural-odes',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'Jeffrey L. Elman, "Finding Structure in Time", Cognitive Science 14 (1990) & Machine Learning 7 (1991)',
    recallAnchor: 'Next-word prediction + hidden-to-context recurrence → geometric trajectories encoding grammatical hierarchy.',
  },
  {
    id: 'hadley-degrees-of-systematicity',
    name: 'Hadley\'s Degrees of Systematicity (Weak vs. Strong vs. Semantic)',
    tier: 'Advanced',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: Suppose a student learns "dog chases cat" and "boy chases girl," and then correctly handles "cat chases dog." Impressive? Wait—did they see "cat" in subject position somewhere else during training, or is it a *genuinely brand-new* grammatical role?',
    definition:
      'Robert Hadley\'s (1994) rigorous taxonomy distinguishing *Weak Systematicity* (generalizing to novel combinations where every word already appeared in that same syntactic role during training), *Quasi-Systematicity*, and *Strong Systematicity* (correctly processing a word in a syntactic position it *never* occupied in training, including embedded clauses).',
    intuitiveAnalogy:
      'An actor who played "Villain" in 50 movies smoothly playing "Villain" opposite a new hero (Weak) versus an actor who *only ever* played "Butler" suddenly stepping flawlessly into "Lead Hero" on opening night (Strong).',
    mechanism:
      'Classic PDP and SRN demonstrations (like Elman\'s) often claimed systematicity while testing only *Weak* systematicity—since every noun had appeared as both subject and object in other training sentences. Hadley challenged connectionists to pass Strong Systematicity (withheld role-position splits) and *Semantic* Systematicity (assigning the right truth-conditional meaning to those novel combinations).',
    nuanceAndEdgeCases:
      'Christiansen & Chater (1994) and Phillips (1998) debated how strict Strong Systematicity should be—noting even human learners leverage distributional clues—yet Hadley\'s role-withholding test became the exact blueprint for modern OOD compositional benchmarks like COGS ("prim_to_obj_proper" splits).',
    argueAndTeachPlaybook:
      'Always ask when someone boasts a neural network is "systematic": "Did that token ever appear in that grammatical slot during training? If yes, you only proved *Weak* systematicity!"',
    researchFrontierGap:
      'Benchmark suites like COGS (Kim & Linzen, 2020) and GenBench directly operationalize Hadley\'s Strong Systematicity, showing that standard pretraining often masks weak generalization behind massive corpus coverage.',
    linkedConceptIds: [
      'fodor-pylyshyn-systematicity-dilemma',
      'elmans-srn-syntactic-structure',
      'tracts-neuro-symbolic-ood',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-architecture-concepts'],
    primarySource: 'Robert F. Hadley, "Systematicity in Connectionist Language Learning", Mind & Language 9 (1994)',
    recallAnchor: 'Weak = familiar word-in-slot, new partner; Strong = word in a *never-trained* syntactic slot.',
  },
  {
    id: 'hummel-holyoak-dynamic-binding',
    name: 'Hummel & Holyoak\'s Synchrony-Based Dynamic Binding (LISA)',
    tier: 'Expert',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: How might a real biological brain tie "John" to "Lover" and "Mary" to "Loved" temporarily without growing millions of permanent new wires? Make the "John" neurons and "Lover" neurons pulse in rapid rhythmic sync—just out of phase with "Mary" + "Loved"!',
    definition:
      'John Hummel and Keith Holyoak\'s symbolic-connectionist architecture (LISA, 1997, 2003) solving dynamic role-filler variable binding in neural networks via *temporal synchrony of firing* (phase-locking), inspired by von der Malsburg and Shastri & Ajjanagadde (SHRUTI).',
    intuitiveAnalogy:
      'A traffic light intersection or radio frequency division: "John + Agent" flash together on beat 1, "Mary + Patient" flash together on beat 2—sharing the same cortical highways without ever colliding.',
    mechanism:
      'Instead of allocating fixed permanent tensor matrices for every possible sentence length, distributed semantic units for a filler ("John") oscillate in phase with distributed role units ("Agent-of-love") during one phase cycle, while "Mary" oscillates in phase with "Patient-of-love" in an anti-phase cycle. This creates dynamic, capacity-limited working-memory predicates that naturally explain human relational reasoning limits (~4–7 bound roles).',
    nuanceAndEdgeCases:
      'Unlike purely subsymbolic PDP nets, LISA is an explicitly *hybrid* symbolic-connectionist model incorporating structured predicate-argument roles—and neuroscientists continue debating whether 40 Hz gamma synchrony actually carries fine-grained syntactic variable binding in cortex or merely reflects attentional arousal.',
    argueAndTeachPlaybook:
      'Compare the two major neural binding strategies: Spatial/Algebraic (Smolensky\'s Tensor Products) vs. Temporal (Hummel–Holyoak / SHRUTI oscillatory phase-locking). Notice how temporal binding *explains* working-memory capacity limits for free!',
    researchFrontierGap:
      'Recent neuro-AI hybrids (Complex-Valued / Oscillatory Neural Networks, Löwe et al. 2022 Rotating Features) revive Hummel & Holyoak\'s temporal phase-binding inside deep learning vision and reasoning models.',
    linkedConceptIds: [
      'tensor-product-variable-binding',
      'fodor-pylyshyn-systematicity-dilemma',
      'localist-vs-distributed-representation',
    ],
    linkedSuiteIds: ['neuro-consciousness-agency', 'cogsci-architecture-concepts'],
    primarySource: 'John E. Hummel & Keith J. Holyoak, Psychological Review 104 (1997) & 110 (2003)',
    recallAnchor: 'Bind roles to fillers in *time* (oscillatory phase synchrony) rather than duplicating hardware.',
  },
  {
    id: 'transformer-attention-superposition',
    name: 'Transformers, Attention Binding & Toy Models of Superposition',
    tier: 'Expert',
    subfield: 'connectionism-neural-nets',
    plainEnglishIntro:
      'Start Here: Modern LLMs combine old-school connectionist vector clouds with a clever routing trick called Self-Attention—letting tokens dynamically look up roles like soft variables, while hiding thousands of overlapping ideas inside cramped MLP neurons.',
    definition:
      'The computational tension inside modern Transformer architectures (Vaswani et al., 2017): Multi-head Query–Key–Value attention performs dynamic soft variable-binding across token positions, whereas MLP layers pack exponentially many sparse features into fewer dimensions via geometric *superposition* (Elhage et al., 2022).',
    intuitiveAnalogy:
      'Attention heads act like agile switchboard operators matching question-tags to answer-tags across a page; MLP superposition acts like packing 1,000 near-orthogonal umbrellas into a 100-slot coat rack.',
    mechanism:
      '1. Attention computes soft routing weights softmax(QK^T/√d)V, enabling *induction heads* and symbolic copy/bind circuits across context. 2. In MLP layers, when features are sparse, networks arrange more feature vectors than neurons in near-orthogonal polytopes (superposition), trading minimal interference for representational capacity. 3. Sparse Autoencoders (SAEs) attempt to un-mix these superimposed distributed directions into interpretable features.',
    nuanceAndEdgeCases:
      'While attention gives Transformers far stronger *in-context* binding than classic feedforward MLPs or plain SRNs, Transformers lack native recurrent state across depth (bounded depth per token), leading to failures on deep multi-step compositions unless externalized as step-by-step Chain-of-Thought tokens.',
    argueAndTeachPlaybook:
      'Show how Transformers literally live at the crossroads of Suite 04: distributed superposition (Churchland/Hinton) + dynamic soft attention binding (Smolensky/Hummel) + external scratchpad tape (Turing/Fodor!).',
    researchFrontierGap:
      '2023–2026 mechanistic interpretability investigates whether Sparse Autoencoders recover true causal computational primitives or distort continuous dynamical manifolds, and whether Chain-of-Thought turns a fixed-depth Transformer into an effective Turing machine.',
    linkedConceptIds: [
      'localist-vs-distributed-representation',
      'tensor-product-variable-binding',
      'tracts-neuro-symbolic-ood',
    ],
    linkedSuiteIds: ['ai-foundation-interpretability', 'ai-foundations-semantics'],
    primarySource: 'Vaswani et al. (2017); Nelson Elhage et al., "Toy Models of Superposition" (Anthropic, 2022)',
    recallAnchor: 'Attention = soft dynamic binding; MLP Superposition = near-orthogonal vector packing; CoT = external tape.',
  },

  // Subfield 3: dynamical-systems-cognition (10 added + 2 base = 12)
  {
    id: 'phase-space-attractors-bifurcations',
    name: 'Phase-Space Portraits, Attractors & Bifurcations',
    tier: 'Basic',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Instead of drawing boxes and arrows like a computer flowchart, dynamical scientists draw a hilly terrain: wherever you drop a rolling marble, gravity pulls it along curved paths into deep valleys (attractors)—and tilting the hill slightly can make a valley vanish overnight (bifurcation).',
    definition:
      'The mathematical geometry of Dynamical Systems Theory: plotting all state variables in a multi-dimensional *phase space*, tracing deterministic evolution trajectories governed by differential equations dx/dt = f(x, p), and classifying invariant limit sets (*attractors* and their *basins*) plus qualitative topological reorganizations (*bifurcations*).',
    intuitiveAnalogy:
      'A marble rolling across an elastic rubber sheet: stable memories or habits are deep dimples (fixed-point attractors), rhythmic walking is a circular racetrack (limit cycle), and stretching the sheet flips two shallow dimples into one deep pit (bifurcation).',
    mechanism:
      '1. Define continuous state variables x(t) and control parameters p. 2. Vector field f(x, p) assigns an instantaneous velocity to every point in phase space. 3. Trajectories flow into fixed-point, periodic (limit cycle), or chaotic (strange) attractors. 4. Smoothly varying control parameter p past a critical threshold triggers a bifurcation, spontaneously creating or destroying behavioral modes without symbolic IF-THEN commands.',
    nuanceAndEdgeCases:
      'Attractor models are NOT limited to anti-representationalists: Hopfield networks and predictive-coding neural networks also have attractors! What defines radical dynamicists (van Gelder, Chemero) is claiming that real-time brain–body–world *coupled* attractors explain cognition *without* internal symbolic representations.',
    argueAndTeachPlaybook:
      'Contrast *digital stage transitions* (step 1 → step 2 via rule dispatch) with *bifurcation* (smooth parameter drift causes sudden qualitative phase jump).',
    researchFrontierGap:
      'Neuroscience applies dynamical-systems geometry ("neural manifolds" and attractor landscapes in motor/prefrontal cortex; Shenoy, Vyas et al., 2020) while debating whether neural trajectories compute via representations or pure dynamical coupling.',
    linkedConceptIds: [
      'watt-governor-anti-computationalism',
      'continuous-reciprocal-causation',
      'kelso-hkb-coordination-dynamics',
    ],
    linkedSuiteIds: ['neuro-consciousness-agency', 'cogsci-4e-predictive'],
    primarySource: 'Robert Port & Tim van Gelder, Mind as Motion (1995), Ch. 1',
    recallAnchor: 'State vector + differential flow → Attractors (stable habits) + Bifurcations (emergent phase shifts).',
  },
  {
    id: 'continuous-reciprocal-causation',
    name: 'Continuous Reciprocal Causation (CRC)',
    tier: 'Intermediate',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Two jazz musicians improvising don\'t take turns reading each other\'s full sheet music—each musician\'s notes reshape the other\'s playing *at the exact same moment* in a continuous feedback loop.',
    definition:
      'Andy Clark\'s (1997) and Tim van Gelder\'s (1995) characterization of non-linear coupling in which two or more subsystems (e.g., neural system x and body/environment y) simultaneously and continuously determine each other\'s rate of change: dx/dt = f(x, y) and dy/dt = g(x, y).',
    intuitiveAnalogy:
      'Two coupled pendulums hanging on a flexible wooden beam, or the Watt governor\'s flyball arms and steam engine throttle constantly co-regulating each other.',
    mechanism:
      'In classical sense–think–act pipelines, perception halts into a discrete representation, central cognition computes an output, and action executes sequentially. Under CRC, no clean temporal or causal boundary separates "internal processing" from "external input": every millisecond of brain evolution depends on environment state while simultaneously altering that environment state.',
    nuanceAndEdgeCases:
      'CRC explains why *non-linearly coupled* brain-body-world systems often resist clean component-by-component functional decomposition—yet Andy Clark warns that CRC alone doesn\'t banish representations when organisms decouple from immediate sensory feedback (representation-hungry problems).',
    argueAndTeachPlaybook:
      'Use the "Coupled Differential Equations" test: if x\'s derivative depends on y AND y\'s derivative depends on x simultaneously, sense-plan-act flowcharts break down.',
    researchFrontierGap:
      'Closed-loop brain–computer interfaces (BCIs) and embodied active-inference robotics directly engineer CRC loops where environment physics and policy updates co-evolve continuously.',
    linkedConceptIds: [
      'watt-governor-anti-computationalism',
      'chemero-radical-embodied-cognition',
      'representation-hungry-problems',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-reduction-mechanisms'],
    primarySource: 'Andy Clark, Being There (1997), Ch. 8; Tim van Gelder (1995)',
    recallAnchor: 'dx/dt = f(x,y) and dy/dt = g(x,y): Simultaneous mutual sculpting dissolves strict sense-think-act stages.',
  },
  {
    id: 'thelen-smith-a-not-b-dynamics',
    name: 'Thelen & Smith\'s Dynamical Field Theory of the A-not-B Error',
    tier: 'Intermediate',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Watch a 9-month-old baby reach for a toy hidden at spot A five times, then watch them stare right at you hiding it at spot B—yet reach straight back to A! Classic Piaget blamed an "immature object concept," while Thelen & Smith blamed the real-time physics of posture, memory decay, and reaching habits.',
    definition:
      'Esther Thelen, Gregor Schöner, Christian Scheier, and Linda Smith\'s (1994, 2001) dynamic field model of Piaget\'s A-not-B perseverative reaching error, explaining infant behavior without innate object-permanence modules via continuous motor-planning activation fields integrating specific task input, transient cue input, and accumulated motor-memory traces.',
    intuitiveAnalogy:
      'Carving a deep sled groove down snowy lane A: even when someone waves a bright flag over lane B, if the flag\'s signal fades in 3 seconds, your sled slides right back into the well-worn groove at A.',
    mechanism:
      'A continuous 1D motor-planning field u(x, t) integrates three inputs: (1) stable layout of locations A and B (task input), (2) transient hiding cue at B (specific input), and (3) lingering motor-memory trace from prior reaches to A (presynaptic/habit trace). With short delay or upright posture change (putting weights on wrists or standing the baby up!), the balance shifts and the A-not-B error *appears or vanishes immediately*—proving it isn\'t a fixed mental concept deficit.',
    nuanceAndEdgeCases:
      'The decisive empirical blow against pure Piagetian/nativist "absent object concept" explanations: simply changing the infant\'s posture (sitting during A trials → standing during B trial) or adding wrist weights alters proprioceptive input enough to break the perseverative attractor!',
    argueAndTeachPlaybook:
      'Use the "wrist weights & standing-up" experiment as the ultimate knockout example: how could ankle/wrist weights alter a baby\'s *metaphysical concept* of object permanence? They can\'t—they alter coupled motor dynamics!',
    researchFrontierGap:
      'Dynamic Neural Field (DNF) architectures (Schöner et al., 2016) extend Thelen & Smith\'s field equations into developmental robotics and neural population dynamics.',
    linkedConceptIds: [
      'phase-space-attractors-bifurcations',
      'kelso-hkb-coordination-dynamics',
      'chemero-radical-embodied-cognition',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'cogsci-architecture-concepts'],
    primarySource: 'Esther Thelen & Linda B. Smith (1994); Thelen, Schöner, Scheier & Smith, Behavioral and Brain Sciences 24 (2001)',
    recallAnchor: 'A-not-B error = transient cue decays below prior-reach motor memory groove; wrist weights & posture shift the attractor!',
  },
  {
    id: 'beer-ctrnn-minimal-cognition',
    name: 'Randall Beer\'s CTRNNs & Minimal Embodied Cognition',
    tier: 'Advanced',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Can a tiny virtual creature with just 14 continuous neurons—and zero symbolic memory or camera-pixel classifier—catch falling circles while dodging falling diamonds? Randall Beer evolved one and proved how!',
    definition:
      'Randall Beer\'s (1995, 2003) dynamical research program evolving Continuous-Time Recurrent Neural Networks (CTRNNs) coupled to simulated bodies and environments to perform "minimally cognitive behaviors" (such as categorical perception of circles vs. diamonds), analyzed entirely via phase-space dynamics rather than representational decomposition.',
    intuitiveAnalogy:
      'A blindfolded person sweeping a cane side-to-side over a falling shape to feel its width trajectory over time, turning temporal sensor motion directly into steering.',
    mechanism:
      'Beer evolves continuous differential equations τ_i dy_i/dt = −y_i + Σ w_ji σ(y_j + θ_j) + I_i inside an embodied agent equipped with ray sensors and motors. When a circle vs. diamond falls, the agent actively scans back and forth, using sensorimotor motion to steer internal neural trajectories across distinct separatrices in phase space—achieving accurate categorization *without* a dedicated "shape detector" module.',
    nuanceAndEdgeCases:
      'Beer himself is careful and nuanced: his CTRNN work shows *minimally cognitive* categorization doesn\'t require classical symbolic representations, while acknowledging that scaling from simple sensorimotor loops to counterfactual planning ("representation-hungry" tasks) remains an open empirical question.',
    argueAndTeachPlaybook:
      'Highlight *active* perception in Beer\'s agent: the agent doesn\'t take a snapshot and classify it; it *moves its body* to generate a temporal signature that separates circles from diamonds in coupled dynamics.',
    researchFrontierGap:
      'Connects directly to modern Liquid Time-Constant (LTC) networks (Hasani et al., 2021) and Neural ODEs, which deploy CTRNN-style continuous-time ODE neurons in autonomous drone and robot control.',
    linkedConceptIds: [
      'continuous-reciprocal-causation',
      'continuous-time-ai-neural-odes',
      'chemero-radical-embodied-cognition',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'ai-agency-agi-limits'],
    primarySource: 'Randall D. Beer, Artificial Intelligence 72 (1995) & Adaptive Behavior 11 (2003)',
    recallAnchor: '14-neuron CTRNN + active body scanning separates circles/diamonds via phase-space separatrices, not static classifiers.',
  },
  {
    id: 'kelso-hkb-coordination-dynamics',
    name: 'Kelso\'s HKB Coordination Dynamics & Phase Transitions',
    tier: 'Advanced',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Point both index fingers out and wag them together like windshield wipers (anti-phase). Now gradually speed up! Without your brain issuing any conscious order, your fingers suddenly snap into symmetric in-phase clapping!',
    definition:
      'The Haken–Kelso–Bunz (HKB, 1985) dynamical model of bimanual motor coordination, demonstrating how smooth increases in a non-specific *control parameter* (oscillation frequency) trigger spontaneous, self-organized phase transitions (bifurcations) in a collective *order parameter* (relative phase φ), complete with critical fluctuations and hysteresis.',
    intuitiveAnalogy:
      'A horse smoothly trotting faster until a critical speed forces an abrupt self-organized gait switch into a gallop—driven by stability physics rather than a "switch-to-gallop" central command.',
    mechanism:
      'The potential landscape V(φ) = −a cos(φ) − b cos(2φ) has two stable valleys at low speed: in-phase (φ = 0) and anti-phase (φ = π). As frequency rises, the ratio b/a drops until the anti-phase valley flattens and vanishes (a pitchfork/saddle-node bifurcation), forcing the fingers into the remaining in-phase attractor. Right before switching, variance spikes (*critical fluctuations*) and recovery slows (*critical slowing down*)—textbook dynamical signatures.',
    nuanceAndEdgeCases:
      'The HKB model exhibits *hysteresis*: once fingers snap into in-phase at high speed, slowing back down does *not* automatically snap them back to anti-phase! That history-dependence proves the transition comes from continuous potential-well geometry, not a simple threshold lookup table.',
    argueAndTeachPlaybook:
      'Have students literally try the two-finger wagging demo in class! When their fingers betray them and snap to symmetric in-phase, point out that no homunculus ordered the switch—the anti-phase attractor simply died.',
    researchFrontierGap:
      'Kelso\'s metastability extension explains how brains balance transient functional synchronization and flexible disengagement without rigid phase-locking—informing contemporary resting-state fMRI dynamics and social coordination.',
    linkedConceptIds: [
      'phase-space-attractors-bifurcations',
      'thelen-smith-a-not-b-dynamics',
      'watt-governor-anti-computationalism',
    ],
    linkedSuiteIds: ['neuro-consciousness-agency', 'cogsci-4e-predictive'],
    primarySource: 'H. Haken, J.A.S. Kelso & H. Bunz, Biological Cybernetics 51 (1985); J.A.S. Kelso, Dynamic Patterns (1995)',
    recallAnchor: 'Speed ↑ (control parameter) → Anti-phase valley vanishes → Critical fluctuations + hysteresis → Snap to In-phase (order parameter).',
  },
  {
    id: 'chemero-radical-embodied-cognition',
    name: 'Chemero\'s Radical Embodied Cognitive Science (RECS)',
    tier: 'Advanced',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Moderate embodied thinkers say "the body helps the brain compute representations." Anthony Chemero goes all the way: throw out mental representations altogether and explain cognition using Gibsonian affordances plus dynamical equations!',
    definition:
      'Anthony Chemero\'s (2009) anti-representationalist research program defining cognitive science as the study of non-linearly coupled animal–environment systems modeled with Dynamical Systems Theory and J.J. Gibson\'s ecological psychology (direct perception of affordances).',
    intuitiveAnalogy:
      'An outfielder catching a fly ball doesn\'t compute parabolic calculus on inner mental snapshots—they just move so the ball appears to rise at a constant optical acceleration (Optical Acceleration Cancellation).',
    mechanism:
      'Chemero combines two pillars: (1) *Ecological ontology*: animals directly perceive *affordances*—defined not as properties of objects alone, but as *relations* between an animal\'s bodily abilities and features of the environment; (2) *Dynamical modeling*: differential equations track the coupled organism–environment manifold without positing inner representational mediators, using *dynamical stances* instead of representational stances.',
    nuanceAndEdgeCases:
      'Chemero avoids claiming representations *cannot* exist anywhere; instead, he issues an *anti-representationalist methodological bet*: dynamical/ecological explanations are more parsimonious and empirically fruitful without representational posits—though critics (Clark, Rupert, Adams & Aizawa) press hard on counterfactual, absent, and abstract reasoning.',
    argueAndTeachPlaybook:
      'Always distinguish *Simple/Moderate Embodied Cognition* (body scaffolds or formats inner representations—e.g., Clark) from *Radical Embodied Cognition* (Chemero, Hutto & Myin: ditch inner representations altogether for basic cognition).',
    researchFrontierGap:
      'Contemporary debates pit Chemero and Hutto–Myin\'s Radical Enactivism against Active Inference / Predictive Processing: can Karl Friston\'s generative models be read "non-representationally" as mere coupled attractor dynamics, or do they sneak inner representations back in?',
    linkedConceptIds: [
      'continuous-reciprocal-causation',
      'representation-hungry-problems',
      'explanatory-vs-descriptive-dynamics-critique',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'mind-intentionality-representation'],
    primarySource: 'Anthony Chemero, Radical Embodied Cognitive Science (MIT Press, 2009)',
    recallAnchor: 'RECS = Anti-representationalism + Relational Affordances (Gibson) + Coupled Dynamical Equations.',
  },
  {
    id: 'explanatory-vs-descriptive-dynamics-critique',
    name: 'Eliasmith & Kaplan–Bechtel Critique: Description vs. Explanation',
    tier: 'Expert',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Kepler\'s equations brilliantly predict *where* Mars will be next Tuesday—but they don\'t tell you *what physical forces or parts* push Mars around. Critics say pure dynamical equations in cognitive science commit the exact same mistake!',
    definition:
      'The methodological critique by Chris Eliasmith (1996, 1997) and David Kaplan & William Bechtel (2011) arguing that pure macroscopic dynamical models (like HKB or van Gelder\'s pure dynamics) function as phenomenologically *descriptive covering laws*—failing to provide *causal-mechanistic explanation* unless mapped onto underlying component parts, operations, and interventions (3M: Model-to-Mechanism-Mapping).',
    intuitiveAnalogy:
      'Writing an accurate curve-fit formula for fever spikes versus discovering the virus, immune cytokines, and hypothalamic thermostat driving the fever.',
    mechanism:
      'In Hempel-style covering-law models, deriving behavior from an equation looks explanatory. Kaplan & Bechtel (2011) show that in cognitive and neural science, an abstract dynamical equation *only explains* to the degree its variables and parameters satisfy the **3M constraint** (Model-to-Mechanism-Mapping): variables must correspond to identifiable parts/activities of the mechanism, and mathematical dependencies must mirror real causal interactions.',
    nuanceAndEdgeCases:
      'Chemero (2009) and Stepp, Chemero & Turvey (2011) reply that *dynamical* explanations are legitimate non-mechanistic covering-law or topological explanations (like thermodynamics or universality classes) that capture multiply-realizable macro-constraints invisible at the neuron level.',
    argueAndTeachPlaybook:
      'Deploy the "3M Constraint" in debates: ask a dynamicist, "If I drug or lesion brain region X, which exact term in your potential function V(φ) breaks—and why?"',
    researchFrontierGap:
      '2020s computational neuroscience debates (Chirimuuta, Ross, Barack & Krakauer 2021) test whether Hopfield-style "neural population manifolds" provide genuine *topological/dynamical* explanations distinct from circuit-level mechanisms.',
    linkedConceptIds: [
      'bechtel-dynamic-mechanistic-explanation',
      'kelso-hkb-coordination-dynamics',
      'chemero-radical-embodied-cognition',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-4e-predictive'],
    primarySource: 'Chris Eliasmith, Philosophical Psychology 9 (1996); David Kaplan & William Bechtel, Topics in Cognitive Science 3 (2011)',
    recallAnchor: 'Equations without 3M part-mapping = accurate *description* (Kepler), not causal *mechanism* (Newton/Craver).',
  },
  {
    id: 'bechtel-dynamic-mechanistic-explanation',
    name: 'Bechtel & Abrahamsen\'s Dynamic Mechanistic Explanation (DME)',
    tier: 'Expert',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Do we really have to choose between dissecting a machine\'s parts and writing smooth time-equations? William Bechtel says no: to explain biological clocks or brains, you need *both*—parts + continuous differential equations!',
    definition:
      'William Bechtel and Adele Abrahamsen\'s (2010) integrative philosophy-of-science framework uniting *mechanistic decomposition* (identifying component parts, operations, and spatial/causal organization) with *dynamical systems modeling* (differential equations capturing non-linear, cyclic temporal behavior across those components).',
    intuitiveAnalogy:
      'Understanding a mechanical watch: listing the spring, escapement, and gears (structural mechanism) isn\'t enough to see why it ticks steadily—you also need the coupled oscillation equations linking their motions over time (dynamics).',
    mechanism:
      '1. Decompose the system into physical parts and biochemical/neural operations (e.g., PER/TIM clock proteins or cortical microcircuits). 2. Discover non-linear feedback loops (negative/positive feedback). 3. Formulate differential equations whose variables explicitly map to concentrations/firing rates of those parts (satisfying 3M). 4. Simulate the equations to explain emergent temporal phenomena (limit-cycle oscillations, entrainment) impossible to grasp from static box-and-arrow diagrams alone.',
    nuanceAndEdgeCases:
      'DME cleanly refutes *both* extreme camps: against pure static mechanism, it shows static box-and-arrow diagrams fail when feedback loops run nonlinearly in time; against anti-mechanistic dynamicism, it insists dynamical variables earn explanatory force by anchoring to real mechanistic parts.',
    argueAndTeachPlaybook:
      'Present DME as the grand synthesis of Suite 04: neither anti-physicalist abstract software (Marr alone) nor part-blind macro-equations (radical dynamics), but *mechanistically grounded dynamics*.',
    researchFrontierGap:
      'Applied directly in 2020–2026 connectomics and biophysical neural modeling (e.g., C. elegans and Drosophila whole-brain models) where structural wiring diagrams must be animated by differential-equation dynamics to predict behavior.',
    linkedConceptIds: [
      'explanatory-vs-descriptive-dynamics-critique',
      'marr-three-levels',
      'phase-space-attractors-bifurcations',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-4e-predictive'],
    primarySource: 'William Bechtel & Adele Abrahamsen, "Dynamic Mechanistic Explanation", Studies in History and Philosophy of Science 41 (2010)',
    recallAnchor: 'Parts + feedback organization (Mechanism) animated by differential equations (Dynamics) = DME.',
  },
  {
    id: 'spivey-continuous-mind',
    name: 'Spivey\'s Continuous Mind & Mouse-Tracking Dynamics',
    tier: 'Intermediate',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: If you ask someone "Is a whale a mammal?" and track their computer mouse movement millisecond-by-millisecond, the cursor visibly curves toward "Fish" before swerving up to "Mammal"—showing thoughts overlap smoothly rather than snapping through discrete stages!',
    definition:
      'Michael Spivey\'s (2007) dynamical continuity hypothesis arguing that mental states—even in high-level language comprehension and categorization—are continuous, probabilistic trajectories across high-dimensional attractor spaces rather than discrete symbolic tokens flipping cleanly one at a time.',
    intuitiveAnalogy:
      'A glider curving smoothly between two mountain passes under competing winds, rather than a train switching abruptly between rigid tracks.',
    mechanism:
      'Using eye-tracking and continuous computer mouse-tracking (e.g., clicking "whale = mammal vs. fish" or hearing "candy" vs. "candle" cohorts), Spivey et al. observe smooth spatial curvature toward competing alternatives in real time. Rather than discrete stage 1 ("lexical lookup") handing a clean symbol to stage 2 ("decision"), competing semantic attractors exert continuous graded pull simultaneously.',
    nuanceAndEdgeCases:
      'Critics (Fodor, Marcus) note that continuous *motor execution* or probabilistic *activation over discrete symbolic candidates* could also generate curved mouse paths—so curved trajectories refute *serial isolated stages* more decisively than they refute *probabilistic symbolic representations* underneath.',
    argueAndTeachPlaybook:
      'Cite Spivey\'s "whale → fish/mammal" mouse-tracking curve as an easy, memorable empirical wedge showing continuous partial activation during supposedly "all-or-nothing" conceptual judgments.',
    researchFrontierGap:
      'Connects behavioral mouse-tracking to token-by-token probability distributions and logit-lens trajectories across Transformer layers, where rival interpretations smoothly compete across middle layers before collapsing at output.',
    linkedConceptIds: [
      'phase-space-attractors-bifurcations',
      'churchland-state-space-semantics',
      'thelen-smith-a-not-b-dynamics',
    ],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'cogsci-4e-predictive'],
    primarySource: 'Michael J. Spivey, The Continuity of Mind (Oxford University Press, 2007)',
    recallAnchor: 'Curved mouse trajectories toward "Fish" before hitting "Mammal" expose continuous competing attractors.',
  },
  {
    id: 'continuous-time-ai-neural-odes',
    name: 'Neural ODEs, Liquid Networks & Selective State Space Models',
    tier: 'Expert',
    subfield: 'dynamical-systems-cognition',
    plainEnglishIntro:
      'Start Here: Classical deep learning stacks discrete layers like stairs (layer 1, layer 2, layer 3). A new wave of AI architectures turns neural networks back into smooth continuous dynamical systems governed by differential equations!',
    definition:
      'Modern continuous-time and dynamical-system AI architectures—including Neural Ordinary Differential Equations (Chen et al., 2018), Liquid Time-Constant Networks (Hasani et al., 2021), and Selective State Space Models like Mamba (Gu & Dao, 2023)—modeling hidden state evolution as parameterized continuous differential or recurrence equations.',
    intuitiveAnalogy:
      'Replacing a flip-book of 100 discrete still drawings (standard ResNet layers) with a single smooth differential flow equation (Neural ODE) whose time constants adapt live to incoming events (Liquid / Mamba).',
    mechanism:
      'Neural ODEs parameterize the derivative dh(t)/dt = f(h(t), t, θ) directly with a neural network and solve trajectories with adaptive ODE integrators. Liquid Time-Constant (LTC) networks—explicitly descended from Beer\'s CTRNNs—let each neuron\'s decay time constant adapt dynamically to inputs. State Space Models (SSMs / Mamba) discretize continuous-time linear ODE systems dx/dt = Ax + Bu with input-selective gating, uniting continuous dynamical efficiency with long-sequence modeling.',
    nuanceAndEdgeCases:
      'Philosophically, these architectures collapse the historical dogma that "connectionism = static discrete layers" and "dynamics = hand-crafted 3-variable physics": modern SSMs and LTCs are *learned, high-dimensional dynamical systems* trained with gradient descent—yet their representational vs. non-representational status remains hotly contested.',
    argueAndTeachPlaybook:
      'Show the direct intellectual pedigree: Beer\'s CTRNN (1995) → Hasani\'s Liquid Time-Constant Networks (2021); Kalman/continuous control theory → Gu & Dao\'s Mamba SSM (2023). The dynamical turn came full circle into frontier AI!',
    researchFrontierGap:
      '2024–2026 research benchmarks Hybrid Attention + SSM architectures (e.g., Jamba, Samba) to test whether continuous state-space dynamics match explicit attention on multi-hop retrieval and systematic variable binding.',
    linkedConceptIds: [
      'beer-ctrnn-minimal-cognition',
      'phase-space-attractors-bifurcations',
      'transformer-attention-superposition',
    ],
    linkedSuiteIds: ['ai-foundation-interpretability', 'ai-agency-agi-limits'],
    primarySource: 'Ricky T.Q. Chen et al., NeurIPS (2018); Ramin Hasani et al., AAAI (2021); Albert Gu & Tri Dao (2023)',
    recallAnchor: 'Neural ODEs, Liquid Nets (CTRNN heirs), and Mamba SSMs fuse deep learning with continuous differential dynamics.',
  },
];
