import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy';

export const addedWisdom: string[] = [
  'Turing never asked "Are machines conscious?"—he replaced the vague verb "think" with an operational three-party Imitation Game.',
  'Lady Lovelace\'s "computers can\'t originate" confuses causal determinism with epistemic predictability; deduced surprises and Child-Machine learning defeat it.',
  'The Lucas–Penrose Gödel argument hides a free lunch: you only know G(F) is true *conditional on* knowing formal system F is consistent—which Gödel II forbids F from proving.',
  'Ned Block\'s Blockhead refutes behaviorism as a *sufficient* condition for intelligence: two systems with identical finite I/O trees can differ utterly in internal cognitive reality.',
  'Levesque\'s Winograd Schema Challenge sought Google-proof commonsense via single-word pronoun flips, yet dataset skew and scale let neural nets exploit shortcuts.',
  'Chollet\'s Law: Static benchmark skill without normalizing for priors and experience measures *memorized wealth*, not *fluid intelligence*.',
  'When GPT-4.5 fools 73% of human judges in 5-minute Turing chats (Jones & Bergen 2025), it proves the *short-form Turing Test collapsed*—not that LLMs achieved grounded AGI.',
  'Searle\'s Chinese Room targets *Strong AI* (program alone = mind), while warmly endorsing *Weak AI* (computers as essential simulation tools for science).',
  'Searle\'s Axiom Schema: (1) Programs = Syntax; (2) Minds = Semantics; (3) Syntax ⇏ Semantics; (4) Brains cause minds via specific physical causal powers.',
  'The Systems Reply says "the whole room understands"; Searle replies "memorize the rulebook in a field"; Copeland rejoins "memorizing builds two virtual minds inside one skull."',
  'Searle does *not* reject silicon in principle: on the Many Mansions Reply, he explicitly grants non-biological machines can think *if* they duplicate brain causal powers—just not via syntax alone.',
  'Paul & Patricia Churchland\'s Luminous Room exposes scale bias: waving a bar magnet produces zero visible glow, yet light still *is* oscillating electromagnetism.',
  'Harnad\'s Chinese-Chinese Dictionary shows symbolic tokens without Iconic (sensory) and Categorical (invariant) anchors trap meaning inside an endless ungrounded circle.',
  'Putnam\'s Rock and Searle\'s WordStar Wall prove that *naive state-mapping* makes every object compute everything—requiring Chalmers\'s counterfactual CSAs and Piccinini\'s medium-independent mechanisms to save computation.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'teach-turing-to-chollet',
    topic: 'Why Passing the Turing Test Is Neither Sufficient Nor Dead in History',
    subfield: 'turing-test-intelligence',
    noviceExplanation:
      'Imagine judging whether someone understands math purely by texting with them for five minutes. A clever parrot or a giant cheat-sheet (Blockhead) could fool you for five minutes without knowing a single theorem. That\'s why modern AI scientists moved from "Can it fool a human judge?" to François Chollet\'s rule: "Give it three brand-new grid puzzles it has never seen before and watch how fast it discovers the rule."',
    expertDefense:
      'Turing (1950) offered the Imitation Game as an operational *sufficient condition* under realistic engineering assumptions, not a behaviorist definition of mental states; yet Block (1981) proved finite I/O mimicry fails conceptual sufficiency, and Jones & Bergen (2025) proved 5-minute persona-prompted LLMs break the empirical test via sociolinguistic heuristics rather than general intelligence. Chollet (2019) formalizes the corrective using Algorithmic Information Theory: intelligence is skill-acquisition efficiency over Core Knowledge priors, operationally probed by ARC-AGI.',
    socraticSequence: [
      'If I hand a non-chess-player a book listing every legal response for the first 10 moves of chess, are they intelligent at chess during those 10 moves?',
      'Suppose an LLM memorizes a billion web pages and scores 95% on a college exam—did its *generalization efficiency* increase, or only its *lookup volume*?',
      'Why does swapping a single adjective ("big" to "small") in a Winograd sentence expose shortcut learners faster than asking for a 500-word essay?',
    ],
    memorableAnalogy:
      'Passing a 5-minute chat Turing Test is like passing a driving test in a simulator that only tests straight highways—it fails the moment an unexpected icy intersection appears (ARC-AGI).',
    commonAudienceTrap:
      'Thinking Turing claimed "Thinking literally *means* passing a text game," or thinking GPT-4 passing Jones & Bergen\'s Turing Test proves GPT-4 has human-level reasoning.',
  },
  {
    id: 'teach-block-vs-lucas',
    topic: 'Blockhead vs. Gödel–Penrose: Two Opposite Critiques of Machine Intelligence',
    subfield: 'turing-test-intelligence',
    noviceExplanation:
      'Two famous thinkers attacked early AI tests from totally opposite directions. Ned Block said: "The Turing Test is *too easy*—a dumb lookup machine could pass it!" Roger Penrose said: "Turing machines themselves are *too weak*—Gödel\'s math puzzle proves human brains must do non-computable quantum physics!" Notice Block still accepts brains are computational; Penrose thinks nothing algorithmic can ever be a mind.',
    expertDefense:
      'Block (1981) defends *psychologism* within a broadly computational-functionalist framework: the Turing Test fails not because minds transcend computation, but because *pure behaviorism* ignores internal computational structure. By contrast, Lucas (1961) and Penrose (1989, 1994) attack *computationalism itself* via Gödel\'s First Incompleteness Theorem—yet fail Chalmers\'s (1995) and Putnam\'s (1960) consistency dilemma: humans cannot reliably establish Con(F) for a formal system equivalent to their own cognition.',
    socraticSequence: [
      'Does Ned Block\'s Blockhead argument conclude that computers *cannot* think, or only that *passing a behavioral test* doesn\'t prove they do?',
      'If human mathematicians allegedly "see" the Gödel sentence G(F) is true, what prior fact about F must they *already* be certain of?',
      'Could an AI system ever prove its own consistency if it is consistent? What does Gödel\'s Second Theorem say?',
    ],
    memorableAnalogy:
      'Block checks under the hood of a car (rejecting fake cardboard engines); Lucas-Penrose claims no engine made of pistons can ever drive on the math highway—without realizing they assumed their own car never stalls.',
    commonAudienceTrap:
      'Conflating Ned Block (anti-behaviorist *pro-psychologism*) with Roger Penrose (anti-computationalist *quantum dualism/Orch-OR*).',
  },
  {
    id: 'teach-chinese-room-core',
    topic: 'The Chinese Room Argument & The Six Classic Replies',
    subfield: 'chinese-room-intentionality',
    noviceExplanation:
      'Lock a non-Chinese speaker in a room with an English instruction book for matching squiggles. From outside, he passes a Chinese conversation perfectly—yet inside, he has zero idea what any squiggle means. Searle\'s moral: following formal symbol rules (syntax) never automatically creates genuine understanding (semantics).',
    expertDefense:
      'Searle (1980) targets *Strong AI*—the thesis that instantiating an appropriate formal program suffices for intrinsic intentionality—without disputing *Weak AI* or biological machine thinking. The six canonical replies attempt to rescue computational sufficiency by relocating understanding to the whole room (Systems), adding world sensors (Robot), copying neural firings (Brain Simulator), combining all three, citing epistemological parity (Other Minds), or appealing to future hardware (Many Mansions). Searle concedes Many Mansions only for *physical causal powers*, preserving his rejection of purely formal syntax.',
    socraticSequence: [
      'Wait: does Searle claim *machines* cannot think? (Check what he says about human brains!)',
      'When Searle memorizes the rulebook and stands in an open field, why do Copeland and Dennett say he STILL misses the real "Chinese understander"?',
      'Why does Searle accept the *Many Mansions* reply in principle yet claim it refutes Strong AI rather than saving it?',
    ],
    memorableAnalogy:
      'A flight simulator simulates every aerodynamic equation of a storm—yet nobody brings an umbrella inside the server room. Simulation is not physical causal duplication.',
    commonAudienceTrap:
      'Claiming "Searle proved computers can\'t think because they aren\'t made of carbon"—ignoring his explicit Many Mansions concession that *any* substrate duplicating brain causal powers can think.',
  },
  {
    id: 'teach-luminous-room-and-dennett',
    topic: 'Biological Naturalism vs. Churchlands\' Luminous Room & Dennett\'s Stance',
    subfield: 'chinese-room-intentionality',
    noviceExplanation:
      'If Searle\'s room seems airtight, how do critics fight back? The Churchlands mock it with the "Luminous Room": wave a bar magnet in the dark and no light shines—does that disprove Maxwell\'s theory of light? Of course not; your hand is too slow and misses macro-scale physics! Meanwhile, Dennett says the whole room tricks your brain by hiding how vast a real thinking machine would actually be.',
    expertDefense:
      'Searle\'s Biological Naturalism treats intentionality and consciousness as macro-biological features causally produced by neurochemistry—rejecting both dualism and software functionalism. Churchland & Churchland (1990) charge the CRA with an architectural fallacy (caricaturing parallel vector-space neurocomputation as serial rule-lookup) and a scale fallacy (Luminous Room). Dennett (1980, 1991) diagnoses the CRA as a misleading *intuition pump* and defends the *Intentional Stance*, denying Searle\'s mystique of "original intentionality" altogether.',
    socraticSequence: [
      'Do individual neurons in your visual cortex "understand" what a coffee mug is? If not, why does Searle insist the clerk in the room must understand Chinese?',
      'How does Searle try to rescue his Chinese Room from the Churchlands\' Luminous Room parody?',
      'Under Dennett\'s Intentional Stance, is there a sharp metaphysical line between "original" human beliefs and "derived" AI representations?',
    ],
    memorableAnalogy:
      'Asking "Where does the clerk understand Chinese?" is like examining one H₂O molecule under a microscope and demanding to see where the "wetness" is hiding.',
    commonAudienceTrap:
      'Treating the Luminous Room as proving Searle *wrong* without noticing Searle\'s sharp counter-move ("EM waves have real physical causal power; syntax is observer-relative").',
  },
  {
    id: 'teach-symbol-grounding-llm',
    topic: 'From Harnad\'s Dictionary Circularity to Bender & Koller vs. Piantadosi & Hill',
    subfield: 'symbol-grounding-physical-computation',
    noviceExplanation:
      'Try learning Chinese using *only* a Chinese-to-Chinese dictionary—you just bounce between meaningless symbols forever! Stevan Harnad said symbols must touch reality through raw sensory snapshots (icons) and learned feature categories. Today, Emily Bender and Alexander Koller say text-only LLMs are like a clever octopus tapping an undersea cable: great at small talk, lost on coconuts and bears. Piantadosi and Hill reply: hold on—conceptual maps of relationships carry real meaning even without eyes!',
    expertDefense:
      'Harnad (1990) resolves Fodor\'s compositional symbol problem without ungrounded circularity by hybridizing connectionist *iconic/categorical* bottom-up grounding with *symbolic* top-down compositionality, operationalized via the Total Turing Test. Bender & Koller (2020) formalize this divide for LLMs as *form (e) vs. communicative intent (i)* via the Octopus Test. Piantadosi & Hill (2022) and Pavlick (2023) counter via *conceptual-role semantics* and *emergent world models* (Othello-GPT), demonstrating that predictive compression over relational text constructs causally active isomorphic state representations.',
    socraticSequence: [
      'Why does a Chinese-English dictionary work for an English speaker while a Chinese-Chinese dictionary fails for a beginner?',
      'Once "horse" and "stripes" are sensorily grounded, why doesn\'t "zebra" need direct observation according to Harnad?',
      'Does Othello-GPT\'s internal 8×8 board map refute Bender & Koller completely, or only part of their claim?',
    ],
    memorableAnalogy:
      'A blind geometer who hears every distance between London Tube stations builds an exact relational map without ever seeing red trains—that\'s the tension between conceptual geometry and sensory reference.',
    commonAudienceTrap:
      'Equating vector embeddings automatically with "grounded symbols," or assuming Othello-GPT proved LLMs have conscious physical understanding.',
  },
  {
    id: 'teach-physical-computation-putnam-piccinini',
    topic: 'Why Your Office Wall Doesn\'t Run WordStar: Putnam, Chalmers & Piccinini',
    subfield: 'symbol-grounding-physical-computation',
    noviceExplanation:
      'Wait—before asking if AI computes a mind, what even makes *anything* a computer? Putnam and Searle showed that under a sloppy definition ("just match physical states to program steps"), every rock and wall runs WordStar! David Chalmers stopped rocks by demanding real "what-if" counterfactual causality, and Gualtiero Piccinini tightened it further: true computers are purposeful mechanisms built to push *medium-independent vehicles*.',
    expertDefense:
      'Putnam\'s (1988) Appendix and Searle\'s (1992) WordStar wall show the *Simple Mapping Account* collapses into pancomputationalist triviality. Chalmers (1996, 2011) restores non-semantic objectivity by requiring physical subregions to implement a *Combinatorial-State Automaton (CSA)* backed by causal counterfactuals. Piccinini (2015) adds teleological *mechanistic functions* manipulating *medium-independent vehicles*, separating computers from hurricanes and stomachs—though Shagrir (2001, 2022) challenges whether AND/OR gate duality forces semantic individuation back in.',
    socraticSequence: [
      'If I label every odd-numbered microstate of a warm rock "State 0" and even-numbered microstate "State 1," why isn\'t the rock computing?',
      'What exact ingredient does Chalmers\'s CSA add that a bouncing rock lacks, without mentioning human observers?',
      'Why does Piccinini say a stomach is NOT a computer even though a stomach is a complex biological mechanism?',
    ],
    memorableAnalogy:
      'Finding WordStar in a brick wall is like finding Elvis\'s face in burnt toast: you drew the mapping afterward. A real CPU forces counterfactual switches to flip reliably every time you hit a key.',
    commonAudienceTrap:
      'Confusing Searle\'s *Chinese Room* ("syntax doesn\'t make semantics") with Searle\'s *Wall/WordStar* argument ("syntax itself isn\'t even intrinsic to physics!").',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Behaviorist Sufficiency Trap (Output ≠ Internal Process)',
    subfield: 'turing-test-intelligence',
    mechanics:
      'Identical finite input-output traces can be produced by radically different internal mechanisms—deep causal models vs. shallow lookup tables or statistical shortcuts.',
    canonicalExamples: [
      'Block\'s Blockhead finite conversation tree passing Turing\'s test',
      'Geirhos et al. shortcut learning & WinoGrande annotation bias',
      'Jones & Bergen 2025 persona-prompted GPT-4.5 beating human baselines',
    ],
    recognitionCue:
      'Whenever someone infers cognitive architecture *solely* from high pass rates on fixed I/O benchmarks.',
    teachingHook: 'Ask: "How does it behave one step outside the memorized distribution?"',
    linkedConceptIds: ['blockhead-lookup-counterexample', 'benchmark-saturation-shortcuts', 'llm-turing-collapse'],
  },
  {
    name: 'Denominator Erasure (Skill vs. Generalization Efficiency)',
    subfield: 'turing-test-intelligence',
    mechanics:
      'Conflating absolute task mastery (numerator) with intelligence while ignoring priors and training experience consumed (denominator).',
    canonicalExamples: [
      'Chollet (2019) criticizing static game/NLP leaderboards',
      'ARC-AGI vs. internet-scale LLM exam memorization',
    ],
    recognitionCue:
      'Headlines claiming "AI surpasses PhDs" without reporting data contamination, priors, or few-shot adaptation.',
    teachingHook: 'Intelligence is the *slope* of learning on unseen rules, not the *height* of memorized facts.',
    linkedConceptIds: ['chollet-measure-of-intelligence', 'arc-agi-generalization-gap'],
  },
  {
    name: 'Diagonalization / Self-Reference Impossibility Template',
    subfield: 'turing-test-intelligence',
    mechanics:
      'Constructing a self-referential sentence G(F) inside a formal system F to claim human insight escapes algorithmic bounds—vulnerable whenever soundness/consistency verification is hidden.',
    canonicalExamples: [
      'Turing\'s Mathematical Objection (1950)',
      'Lucas (1961) & Penrose (1994) vs. Putnam/Chalmers Consistency Dilemma',
    ],
    recognitionCue:
      'Claims that Gödel or the Halting Problem proves human minds are non-computable.',
    teachingHook: 'Spot the hidden conditional: "True *only if* F is consistent—now prove F is consistent!"',
    linkedConceptIds: ['lucas-penrose-godel-argument', 'turing-nine-objections'],
  },
  {
    name: 'Syntax–Semantics Non-Sufficiency Schema',
    subfield: 'chinese-room-intentionality',
    mechanics:
      'Demonstrating that formal/syntactic rules underdetermine semantic interpretation by keeping rule-following fixed while varying or zeroing out conscious comprehension.',
    canonicalExamples: [
      'Searle\'s Chinese Room (1980)',
      'Harnad\'s Chinese-Chinese Dictionary (1990)',
      'Bender & Koller\'s Octopus Test (2020)',
    ],
    recognitionCue:
      'Any thought experiment isolating pure token-to-token rules from world reference or subjective grasp.',
    teachingHook: 'All three famous AI thought experiments—Room, Dictionary, Octopus—are variations on this single structural pattern!',
    linkedConceptIds: ['chinese-room-argument', 'syntax-semantics-divide', 'chinese-dictionary-circularity', 'bender-koller-octopus-test'],
  },
  {
    name: 'Homunculus / Level-Confusion Illusion (Parts vs. Whole)',
    subfield: 'chinese-room-intentionality',
    mechanics:
      'Looking at a low-level mechanical part (the clerk, a single neuron, a slow magnet) and inferring that the macro-system composed of millions of coordinated parts lacks an emergent property.',
    canonicalExamples: [
      'Systems Reply critique of Searle ("neurons don\'t speak English either")',
      'Dennett\'s Intuition Pump diagnosis (virtual machine vs. CPU)',
      'Churchlands\' Luminous Room ("shaking a magnet makes no light")',
    ],
    recognitionCue:
      'Arguments inferring *system-level* impossibility directly from *component-level* ignorance or slow speed.',
    teachingHook: 'Ask: "Could the *virtual person* simulated by the rulebook understand even while the *clerk-CPU* does not?"',
    linkedConceptIds: ['cra-systems-reply', 'dennett-intuition-pump-intentional-stance', 'churchland-luminous-room'],
  },
  {
    name: 'Simulation vs. Causal Duplication Divide',
    subfield: 'chinese-room-intentionality',
    mechanics:
      'Distinguishing mathematical/computational modeling of a causal process (Weak AI) from instantiating the actual physical causal powers producing that phenomenon.',
    canonicalExamples: [
      'Searle\'s digestive stomach / hurricane / rainstorm simulations',
      'Brain Simulator water-pipes reply (1980)',
      'Biological Naturalism vs. Computational Functionalism',
    ],
    recognitionCue:
      'Arguments contrasting "simulating X cleanly" with "actually producing X."',
    teachingHook: 'A simulation of fire doesn\'t burn the server rack; critics ask whether *information* itself *is* what mind does (unlike fire).',
    linkedConceptIds: ['strong-vs-weak-ai', 'cra-brain-simulator-combination', 'searle-biological-naturalism'],
  },
  {
    name: 'The Epistemic-Ontological Split (Other Minds Trap)',
    subfield: 'chinese-room-intentionality',
    mechanics:
      'Confusing how we *tell from the outside* whether a system has minds (epistemology) with what *makes* a system have a mind (ontology).',
    canonicalExamples: [
      'Turing\'s Consciousness Objection / Solipsism parity',
      'Searle\'s reply to the Other Minds Objection (1980)',
      'Block\'s critique of Dennett\'s Intentional Stance as verificationist',
    ],
    recognitionCue:
      'Moves sliding from "We judge humans by behavior" to "Therefore behavior IS understanding."',
    teachingHook: 'A thermometer test tells you *epistemically* that you have a fever—it isn\'t *ontologically* what infection is.',
    linkedConceptIds: ['cra-other-minds-many-mansions', 'dennett-intuition-pump-intentional-stance', 'imitation-game'],
  },
  {
    name: 'Circular Reference Escape via Hybrid Grounding',
    subfield: 'symbol-grounding-physical-computation',
    mechanics:
      'Breaking self-referential token loops by anchoring primitive atoms in non-symbolic analog/invariant transducers, while keeping higher concepts compositional.',
    canonicalExamples: [
      'Harnad\'s Iconic → Categorical → Symbolic triad (1990)',
      'Multimodal CLIP / Vision-Language-Action architectures (2021–2026)',
    ],
    recognitionCue:
      'Architectures combining continuous neural feature perception with discrete compositional symbolic rules.',
    teachingHook: 'Honest toil at the bottom (sensors), compositional inheritance at the top ("zebra = horse + stripes").',
    linkedConceptIds: ['symbol-grounding-problem', 'iconic-categorical-symbolic-triad', 'total-turing-test-t3'],
  },
  {
    name: 'Pancomputationalist Triviality & Counterfactual Rescue',
    subfield: 'symbol-grounding-physical-computation',
    mechanics:
      'Any purely extensional mapping between physical trajectories and formal automata trivializes implementation; rescue requires modal counterfactual structure and mechanistic function.',
    canonicalExamples: [
      'Putnam (1988) Rock & Searle (1992) WordStar Wall',
      'Chalmers (1996) Combinatorial-State Automaton counterfactuals',
      'Piccinini (2015) functional mechanistic vehicles',
    ],
    recognitionCue:
      'Claims that physical object X implements computation P without checking counterfactual perturbations or mechanistic organization.',
    teachingHook: 'No counterfactual reliability = no real computation—only post-hoc constellation drawing.',
    linkedConceptIds: ['putnam-searle-pancomputationalism', 'chalmers-csa-implementation', 'piccinini-mechanistic-computation'],
  },
  {
    name: 'Sense-vs-Reference Split in Distributional Meaning',
    subfield: 'symbol-grounding-physical-computation',
    mechanics:
      'Separating internal relational/inferential structure (Fregean sense / vector geometry) from external causal anchoring (reference / sensory transducers) to assess unembodied models.',
    canonicalExamples: [
      'Bender & Koller (2020) Octopus Test (Reference/Intent focus)',
      'Piantadosi & Hill (2022) Conceptual-Role semantics (Sense/Geometry focus)',
    ],
    recognitionCue:
      'Debates where one camp cites missing physical experience and the other cites structured vector-space analogy.',
    teachingHook: 'Ask: "Which half of Frege\'s semantic triangle does this system possess—internal Sense, external Reference, or both?"',
    linkedConceptIds: ['bender-koller-octopus-test', 'distributional-conceptual-role-semantics'],
  },
  {
    name: 'Predictive Compression → Emergent World-State Recovery',
    subfield: 'symbol-grounding-physical-computation',
    mechanics:
      'Under tight parameter/loss constraints, predicting sequences of pure symbolic surface observations forces a network to reconstruct latent causal state variables isomorphic to the generative world.',
    canonicalExamples: [
      'Othello-GPT linear board representation (Li et al. 2023; Nanda et al. 2023)',
      'Space/time linear probes in Llama-2 (Gurnee & Tegmark 2023)',
      'Contrast: Vafa et al. (2024) brittle detour heuristics',
    ],
    recognitionCue:
      'Mechanistic interpretability causal-intervention proofs showing hidden representations encode generative state beyond n-grams.',
    teachingHook: 'Tracking the hidden board is cheaper than memorizing every move tree—so compression invents an internal model.',
    linkedConceptIds: ['structural-isomorphism-world-models', 'chalmers-csa-implementation', 'shagrir-semantic-individuation'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Content & Externalism',
    bridgeConcept: 'Original vs. Derived Intentionality & Externalist Grounding',
    structuralParallel:
      'Searle\'s CRA and Harnad\'s Symbol Grounding mirror Putnam\'s Twin Earth and Millikan\'s Teleosemantics: meaning cannot reside solely in unanchored internal formal shapes.',
    keyContrast:
      'Searle locates original intentionality strictly *inside* biological neurochemistry (internalist causal powers), whereas externalist psychosemantics (Fodor/Dretske/Millikan) and Harnad locate reference in *causal-historical relations* to the environment.',
    teachingBridge:
      'Show how the *Robot Reply* to Searle is literally *Causal/Teleological Externalism* dressed up as an AI architecture!',
  },
  {
    targetSuiteId: 'cogsci-computation-dynamics',
    targetSuiteTitle: 'Computation, LOT, Connectionism & Dynamics',
    bridgeConcept: 'Syntactic Engines vs. Symbol Grounding & Vector Semantics',
    structuralParallel:
      'Fodor\'s Language of Thought ("if you take care of syntax, semantics takes care of itself") is the exact *Classical Computationalist target* that Searle\'s CRA and Harnad\'s Symbol Grounding attack.',
    keyContrast:
      'Fodor & Pylyshyn demand discrete syntax for systematicity; Churchland\'s Luminous Room and Harnad\'s categorical tier argue continuous neural vector spaces escape serial GOFAI rulebooks.',
    teachingBridge:
      'Use Harnad (1990) as the exact diplomatic peace treaty between Fodor\'s LOT symbols and Rumelhart\'s PDP neural nets.',
  },
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Mechanistic Interpretability & Representations',
    bridgeConcept: 'CSA Counterfactuals, World Models & Shagrir\'s Individuation',
    structuralParallel:
      'Chalmers\'s CSA counterfactual condition directly formalizes modern *Causal Abstraction / Interchange Intervention* methods used to verify Othello-GPT and transformer circuits.',
    keyContrast:
      'Putnam/Searle warn against post-hoc projection of patterns; mechanistic interpretability must prove *causal counterfactual mediation* rather than linear correlation alone.',
    teachingBridge:
      'Show students that Chalmers (1996) wrote the philosophical blueprint for 2024 activation patching 28 years early!',
  },
  {
    targetSuiteId: 'ai-agency-agi-limits',
    targetSuiteTitle: 'AGI, Agency & Gödelian/Computational Limits',
    bridgeConcept: 'Chollet\'s ARC-AGI & Lucas–Penrose Mathematical Bounds',
    structuralParallel:
      'Both subfields ask what separates narrow high-skill engineering systems from open-ended general intelligence—whether via Gödelian diagonalization or Algorithmic Information Theory.',
    keyContrast:
      'Lucas–Penrose claim *absolute* computational impossibility (requiring non-computable physics), whereas Chollet claims *architectural* failure in current static memorization solvable via programmatic search and Core Knowledge.',
    teachingBridge:
      'Separate *impossible for any Turing Machine* (Lucas–Penrose) from *unsolved by pure corpus-scaling* (Chollet).',
  },
  {
    targetSuiteId: 'mind-consciousness-qualia-self',
    targetSuiteTitle: 'Consciousness, Qualia & Personal Identity',
    bridgeConcept: 'Turing\'s Consciousness Objection, Qualia & Biological Naturalism',
    structuralParallel:
      'Searle\'s Chinese Room and Nagel/Chalmers\'s Hard Problem both argue that third-person functional/syntactic structure underdetermines first-person conscious grasp.',
    keyContrast:
      'Chalmers embraces *organizational invariance* (identical functional CSAs share identical qualia, allowing silicon consciousness), whereas Searle rejects computational sufficiency in favor of *biological causal powers*.',
    teachingBridge:
      'Contrast Searle\'s Brain Simulator ("water pipes lack qualia") directly with Chalmers\'s Fading Qualia ("gradual silicon replacement preserves qualia").',
  },
  {
    targetSuiteId: 'ai-ethics-responsibility-welfare',
    targetSuiteTitle: 'Responsibility Gaps, LAWS & Digital Minds',
    bridgeConcept: 'Turing Test Collapse & AI Moral Status / As-If Intentionality',
    structuralParallel:
      'When LLMs pass randomized Turing tests (Jones & Bergen 2025), humans instinctively attribute beliefs, pain, and moral personhood—precisely the mistake Searle labels *as-if intentionality*.',
    keyContrast:
      'Bender & Koller warn against anthropomorphic over-attribution (moral deception), whereas Dennettian/Chalmersian criteria ask whether rich internal world-models and self-monitoring cross thresholds for genuine digital welfare.',
    teachingBridge:
      'Frame AI welfare debates directly via the CRA: Is a system with fluent distress text an *understander* (moral patient) or an ungrounded *Chinese Room*?',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-turing-gender-game-omission',
    trapName: 'Two-Player vs. Three-Player Imitation Game Confusion',
    subfield: 'turing-test-intelligence',
    severity: 'Classic',
    confusedPair: 'Direct human-vs-machine guess vs. Turing\'s three-party man/woman baseline',
    whySmartLearnersFallForIt:
      'Popular summaries simplify Turing\'s test into "chat with a bot and guess if it\'s human," erasing Section 1\'s gender-imitation setup.',
    exactDistinction:
      'In Section 1 of Turing (1950), the Imitation Game initially has a man (A), a woman (B), and an interrogator (C) trying to tell who is the woman; Turing then asks what happens when a machine replaces A—comparing machine deception rates against a human baseline!',
    primarySourceDisproof: 'Alan Turing, "Computing Machinery and Intelligence", Mind 59 (1950), Section 1–2.',
    quickDiagnosticTest: 'Ask: "Who are A, B, and C in Section 1 of Turing 1950?"',
    argueToExposeIt: 'Point out that Turing used human gender deception as a calibrated empirical error baseline rather than requiring 100% perfection.',
  },
  {
    id: 'dist-lovelace-determinism-confusion',
    trapName: 'Conflating Causal Determinism with No-Surprise Epistemology',
    subfield: 'turing-test-intelligence',
    severity: 'Subtle',
    confusedPair: '"Machines follow programmer rules" vs. "Machines cannot surprise programmers"',
    whySmartLearnersFallForIt:
      'Because software execution is deterministic (given seed and inputs), people assume the programmer must already know every outcome.',
    exactDistinction:
      'Turing replies that humans cannot instantaneously deduce all deductive consequences of complex rules ("machines take me by surprise frequently"), and learning machines actively reshape their own future behavior from experience.',
    primarySourceDisproof: 'Alan Turing (1950), Section 6.6 (Lady Lovelace\'s Objection) & Section 7.',
    quickDiagnosticTest: 'Does knowing the 6 rules of chess make every grandmaster game predictable to you?',
    argueToExposeIt: 'Separate *ontological rule-governance* from *epistemic foreseeability* in one sentence.',
  },
  {
    id: 'dist-godel-free-consistency',
    trapName: 'The Free Consistency Fallacy (Lucas–Penrose Trap)',
    subfield: 'turing-test-intelligence',
    severity: 'Lethal',
    confusedPair: 'Recognizing G(F) unconditionally vs. knowing G(F) conditional on Con(F)',
    whySmartLearnersFallForIt:
      'Gödel\'s First Theorem is famously stated as "G(F) is true but unprovable in F," hiding the crucial hypothesis "*if* F is consistent."',
    exactDistinction:
      'Even F itself can prove Con(F) → G(F)! What neither F nor the Lucas–Penrose human gets without circularity is proof that an ultra-complex brain-system F is actually consistent (by Gödel II) and sound.',
    primarySourceDisproof: 'Hilary Putnam (1960); David Chalmers, "Minds, Machines, and Mathematics", Psyche 2 (1995).',
    quickDiagnosticTest: 'Check: Did the argument quietly assume the human already proved Con(F)?',
    argueToExposeIt: 'Write "F ⊢ (Con(F) → G(F))"—the whole mystery collapses onto proving Con(F).',
  },
  {
    id: 'dist-blockhead-possibility',
    trapName: 'Dismissing Blockhead via Physical Intractability Only',
    subfield: 'turing-test-intelligence',
    severity: 'Subtle',
    confusedPair: 'Empirical engineering impossibility vs. conceptual refutation of behaviorism',
    whySmartLearnersFallForIt:
      'Students quickly object "A 10^1000 lookup table can\'t fit in the universe!" and think Block is refuted.',
    exactDistinction:
      'Block explicitly acknowledges combinatorial explosion! His target is the *philosophical thesis* that intelligence *consists in* behavioral dispositions—if a physically impossible lookup tree passes the Turing Test without intelligence, behaviorism fails as an analysis of intelligence.',
    primarySourceDisproof: 'Ned Block, "Psychologism and Behaviorism", Philosophical Review 90 (1981).',
    quickDiagnosticTest: 'Ask: "Does physics forbid a conceptual counterexample to a *necessary/sufficient conceptual analysis*?"',
    argueToExposeIt: 'Explain that conceptual sufficiency claims ("X is all there is to intelligence") must survive *nomologically/conceptually possible* counterexamples, not merely cheap engineering.',
  },
  {
    id: 'dist-chollet-zero-priors',
    trapName: 'Thinking Chollet Demands a "Blank Slate" (Zero Priors)',
    subfield: 'turing-test-intelligence',
    severity: 'Subtle',
    confusedPair: 'Fixed Core Knowledge priors vs. blank-slate tabula rasa',
    whySmartLearnersFallForIt:
      'Because Chollet criticizes excessive task-specific priors, learners assume optimal intelligence means zero priors.',
    exactDistinction:
      'Due to No Free Lunch constraints, zero-prior general learners are impossible; Chollet explicitly anchors ARC-AGI on innate *human Core Knowledge priors* (objectness, topology, goal-directedness) and measures generalization beyond those fixed priors.',
    primarySourceDisproof: 'François Chollet, "On the Measure of Intelligence" (2019), Section 3.',
    quickDiagnosticTest: 'Name the two halves of ARC-AGI\'s foundation: Core Knowledge priors + unseen task rule.',
    argueToExposeIt: 'Cite Elizabeth Spelke\'s developmental Core Knowledge—Chollet holds priors *constant* to isolate generalization, rather than zeroing them out.',
  },
  {
    id: 'dist-searle-no-machines-think',
    trapName: 'Claiming Searle Says "Machines Cannot Think"',
    subfield: 'chinese-room-intentionality',
    severity: 'Lethal',
    confusedPair: 'Rejecting Strong AI (syntax sufficiency) vs. rejecting all machine thought',
    whySmartLearnersFallForIt:
      'The Chinese Room is routinely caricatured in popular media as "humans have souls/biology, machines can\'t think."',
    exactDistinction:
      'Searle explicitly states: "Could a machine think? My own view is that *only* a machine could think, and indeed only very special kinds of machines, namely brains and machines with internal causal powers equivalent to brains." He rejects *purely formal program sufficiency* (Strong AI), not machines!',
    primarySourceDisproof: 'John Searle, "Minds, Brains, and Programs", BBS 3 (1980), Reply 6 & Conclusion.',
    quickDiagnosticTest: 'Ask: "Are human brains machines in Searle\'s ontology?" (Yes—biological machines!)',
    argueToExposeIt: 'Quote Searle\'s own conclusion directly to shatter the carbon-mysticism caricature.',
  },
  {
    id: 'dist-searle-weak-ai-attack',
    trapName: 'Confusing Weak AI with Strong AI as the CRA\'s Target',
    subfield: 'chinese-room-intentionality',
    severity: 'Classic',
    confusedPair: 'Computers as scientific simulation tools (Weak AI) vs. programs literally being minds (Strong AI)',
    whySmartLearnersFallForIt:
      'Critics think Searle is attacking computational cognitive modeling or AI engineering utility.',
    exactDistinction:
      'Searle warmly endorses Weak AI ("the computer is an extraordinarily useful tool in studying the mind"); his Chinese Room attacks exclusively Strong AI\'s metaphysical claim that running the right formal program *constitutes* having a mind.',
    primarySourceDisproof: 'John Searle, "Minds, Brains, and Programs", BBS 3 (1980), Opening paragraphs.',
    quickDiagnosticTest: 'Does Searle object to simulating hurricanes or neural networks on laptops? Never—only claiming the simulation *literally thinks*.',
    argueToExposeIt: 'Remind the audience of page 1 of Searle (1980): Weak AI is praised, Strong AI is targeted.',
  },
  {
    id: 'dist-systems-vs-consciousness-confusion',
    trapName: 'Reducing the Systems Reply to a Crude "Consciousness" Demand',
    subfield: 'chinese-room-intentionality',
    severity: 'Subtle',
    confusedPair: 'Level of intentional attribution (part vs. whole system) vs. mere phenomenological qualia',
    whySmartLearnersFallForIt:
      'Readers mix up subpersonal cognitive architecture with whether the paper feels pain.',
    exactDistinction:
      'The Systems Reply makes a precise *part-whole / virtual-machine* point: blaming the CPU operator for not understanding Chinese is a category error like blaming one neuron for not understanding English; intentionality belongs to the *entire organized computational system*.',
    primarySourceDisproof: 'John Searle (1980), Reply 1; Jack Copeland, "The Chinese Room", Views into the Chinese Room (2002).',
    quickDiagnosticTest: 'Ask: "Does any single neuron in your brain understand this sentence?"',
    argueToExposeIt: 'Frame it as a *fallacy of division* before introducing Searle\'s memorization rebuttal.',
  },
  {
    id: 'dist-robot-reply-searle-vs-harnad',
    trapName: 'Equating Harnad\'s Symbol Grounding with Defeating Searle\'s CRA',
    subfield: 'symbol-grounding-physical-computation',
    severity: 'Lethal',
    confusedPair: 'External causal anchoring (Symbol Grounding) vs. intrinsic neurobiological semantics (CRA)',
    whySmartLearnersFallForIt:
      'Because both Searle and Harnad use Chinese symbols to critique GOFAI, students assume solving Harnad\'s grounding problem automatically refutes Searle.',
    exactDistinction:
      'Harnad *accepts* a version of the Robot Reply (the Total Turing Test): causal robotic transduction grounds symbols to physical referents. Searle *rejects* the Robot Reply via the man-in-the-robot-head argument, insisting even causally coupled formal syntax lacks intrinsic original intentionality without brain-equivalent physical causal powers.',
    primarySourceDisproof: 'Stevan Harnad, "Minds, Machines and Searle" (1989) & Physica D (1990); Searle (1980), Reply 2.',
    quickDiagnosticTest: 'Ask: "Does a Total Turing Test robot refute Searle, or only satisfy Harnad?"',
    argueToExposeIt: 'Draw the boundary cleanly: Harnad seeks *causal semantic reference*; Searle demands *intrinsic physical-biological causal powers*.',
  },
  {
    id: 'dist-searle-cra-vs-wall',
    trapName: 'Conflating Searle\'s 1980 Chinese Room with Searle\'s 1992 WordStar Wall',
    subfield: 'symbol-grounding-physical-computation',
    severity: 'Lethal',
    confusedPair: '"Syntax is not sufficient for semantics" (1980) vs. "Syntax itself is not intrinsic to physics" (1992)',
    whySmartLearnersFallForIt:
      'Both are famous Searle anti-computationalist arguments, so learners blur them into one slogan.',
    exactDistinction:
      'In 1980 (CRA), Searle temporarily *grants* that computers intrinsically run formal syntax and argues syntax alone cannot produce semantics. In 1992 (WordStar Wall), Searle escalates even deeper: *syntax/computation itself is observer-relative*, not an objective physical property of brains or silicon!',
    primarySourceDisproof: 'John Searle, BBS 3 (1980) vs. The Rediscovery of the Mind (1992), Ch. 9.',
    quickDiagnosticTest: '1980 target: Strong AI (syntax ⇏ semantics). 1992 target: Cognitivism itself (physics has no intrinsic syntax).',
    argueToExposeIt: 'Present 1992 as Searle\'s *second, deeper wave* attacking even Weak Computational Cognitive Science.',
  },
  {
    id: 'dist-medium-independent-vs-abstract',
    trapName: 'Confusing "Medium-Independent" with "Immaterial / Non-Physical"',
    subfield: 'symbol-grounding-physical-computation',
    severity: 'Subtle',
    confusedPair: 'Substrate neutrality across physical realizations vs. abstract Platonic non-physicality',
    whySmartLearnersFallForIt:
      'Saying a vehicle doesn\'t depend on silicon or neurons sounds like saying it isn\'t physical.',
    exactDistinction:
      'Piccinini emphasizes that every medium-independent vehicle is *always physically realized* (via concrete voltages, neural spikes, or gears); it is "medium-independent" solely because its computational identity depends only on *abstract structural differences across physical degrees of freedom*, not on specific chemical composition.',
    primarySourceDisproof: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (2015), Ch. 7.',
    quickDiagnosticTest: 'Can a medium-independent vehicle exist with *zero* physical medium? No!',
    argueToExposeIt: 'Contrast *medium-independent* (requires *some* medium, indifferent to *which*) with *abstract* (non-spatiotemporal).',
  },
  {
    id: 'dist-othello-gpt-consciousness',
    trapName: 'Overclaiming Othello-GPT as Proof of Phenomenal Understanding',
    subfield: 'symbol-grounding-physical-computation',
    severity: 'Classic',
    confusedPair: 'Causally active internal world-state geometry vs. conscious human-like intentionality',
    whySmartLearnersFallForIt:
      'Seeing a transformer recover an 8×8 board purely from move text tempts hype claiming "LLMs truly understand reality just like humans."',
    exactDistinction:
      'Othello-GPT refutes the claim that next-token predictors *only* memorize flat surface n-grams—proving they construct compact *linearly decodable causal state maps* (satisfying Chalmers\'s CSA structure). Yet it does not settle whether unembodied text models have *referential grounding* in open physics or conscious phenomenology.',
    primarySourceDisproof: 'Kenneth Li et al. (2023); Ellie Pavlick, Phil. Trans. R. Soc. A 381 (2023).',
    quickDiagnosticTest: 'Separate two claims: (1) Internal causal world model? Yes! (2) Embodied/phenomenal understanding? Still contested!',
    argueToExposeIt: 'Praise Othello-GPT for killing "mere bigram parrot" caricatures while holding the line against anthropomorphic hype.',
  },
];
