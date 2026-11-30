import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const subfields: SubfieldOverview[] = [
  {
    id: 'turing-test-intelligence',
    name: 'Turing Test, Operational Benchmarks & Intelligence',
    summary:
      'Traces the arc from Alan Turing\'s 1950 operational replacement of "Can machines think?" via the three-player Imitation Game and his nine anticipated objections through Ned Block\'s Blockhead lookup-table counterexample, Hector Levesque\'s Winograd Schema Challenge, François Chollet\'s skill-acquisition definition of intelligence (ARC-AGI), and the empirical collapse of conversational Turing tests in the 2023–2026 LLM era.',
    coreTension:
      'Behavioral sufficiency vs. internal causal competence: whether indistinguishable conversational output suffices for intelligence, or whether benchmark saturation and brute memorization expose a structural chasm between apparent competence and fluid generalization.',
    whyOftenOverlooked:
      'Textbooks reduce Turing\'s 1950 paper to a simplistic human-vs-chatbot guessing game, ignoring his explicit three-party gender-imitation baseline, his careful rebuttal of Gödelian and Lovelace objections, and why modern LLMs pass conversational tests while failing low-prior abstract reasoning.',
    researchFrontierAndGaps:
      'Live 2024–2026 debates center on randomized Turing evaluations (Jones & Bergen 2024/2025 showing GPT-4/4.5 surpassing human baselines via persona prompting), benchmark contamination vs. genuine out-of-distribution generalization on ARC-AGI-2, and designing process-based rather than purely output-based intelligence metrics.',
  },
  {
    id: 'chinese-room-intentionality',
    name: 'The Chinese Room, Intentionality & Strong vs. Weak AI',
    summary:
      'Examines John Searle\'s 1980 Chinese Room Argument (CRA), the distinction between Weak AI and Strong AI, his formal axiom that syntax is neither constitutive of nor sufficient for semantics, the six canonical replies (Systems, Robot, Brain Simulator, Combination, Other Minds, Many Mansions) with Searle\'s rejoinders, Biological Naturalism, and major counter-arguments from Dennett, Boden, Churchland (Luminous Room), and Hauser.',
    coreTension:
      'Can formal symbol manipulation arranged into the right functional or computational architecture ever generate genuine semantic understanding ("aboutness"), or does intentionality require specific physical-biological causal powers beyond abstract program instantiation?',
    whyOftenOverlooked:
      'Readers frequently misread the CRA as claiming "machines cannot think" (Searle explicitly grants brains are machines that think) or confuse the Systems Reply with a claim about consciousness rather than about where semantic understanding is located in the total architecture.',
    researchFrontierAndGaps:
      'Contemporary 2023–2026 work revisits the CRA in light of deep transformers: mechanistic interpretability probes ask whether internal activation geometries constitute non-trivial causal semantics rather than mere lookup-rule syntax, while debate persists over whether RLHF-coupled multimodal agents satisfy the Robot Reply or remain trapped in derived, as-if intentionality.',
  },
  {
    id: 'symbol-grounding-physical-computation',
    name: 'Symbol Grounding, Physical Computation & LLM Meaning',
    summary:
      'Unites Stevan Harnad\'s 1990 Symbol Grounding Problem (escaping Chinese-dictionary circularity via iconic and categorical representations) with rigorous philosophy of physical computation (Putnam and Searle\'s pancomputationalist triviality theorems, Chalmers\'s Combinatorial-State Automaton mapping, Piccinini\'s mechanistic medium-independent vehicle account, Shagrir\'s semantic individuation) and the 2020–2026 LLM Meaning Debate (Bender & Koller\'s Octopus Test vs. Piantadosi, Hill & Pavlick).',
    coreTension:
      'How do arbitrary internal tokens acquire intrinsic reference to the world—and how do physical substrates objectively implement computations—without collapsing either into observer-relative triviality ("walls compute WordStar") or ungrounded statistical form?',
    whyOftenOverlooked:
      'AI researchers often conflate "vector embeddings" with "grounded symbols" while overlooking that both symbolic tokens and static embeddings can fail Harnad\'s causality requirement unless tied via invariant sensorimotor transduction or causally faithful world-models—and without a non-trivial physical implementation theory, "running a mind program" is vacuous.',
    researchFrontierAndGaps:
      'Open 2024–2026 tensions pit Bender & Koller\'s form-only skepticism against empirical findings of linear spatial/causal world models (e.g., Othello-GPT, spatial/temporal probes) and Pavlick\'s distributional-grounding defense, testing whether cross-modal transformers and embodied VLAs close Harnad\'s grounding loop or merely expand structural isomorphism.',
  },
];

export const addedPrimarySources: string[] = [
  'Ned Block, "Psychologism and Behaviorism", Philosophical Review 90 (1981)',
  'Hector Levesque, Ernest Davis & Leora Morgenstern, "The Winograd Schema Challenge", KR (2012)',
  'François Chollet, "On the Measure of Intelligence", arXiv:1911.01547 (2019)',
  'Cameron Jones & Benjamin Bergen, "Large Language Models Pass the Turing Test", arXiv:2503.23674 (2025)',
  'Paul M. Churchland & Patricia Smith Churchland, "Could a Machine Think?", Scientific American 262 (1990)',
  'Margaret Boden, "Escaping from the Chinese Room", in Computer Models of Mind (1988)',
  'David Chalmers, "Does a Rock Implement Every Finite-State Automaton?", Synthese 108 (1996)',
  'Ellie Pavlick, "Symbols and Grounding in Large Language Models", Philosophical Transactions of the Royal Society A 381 (2023)',
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Imitation Game',
    transliteration: 'Operational indistinguishability test',
    tradition: 'Foundations of AI (Alan Turing 1950)',
    meaning:
      'A three-party text-only interrogation protocol—originally framed with a man (A), a woman (B), and an interrogator (C)—adapted to test whether a digital computer taking A\'s role can deceive C as often as a human does.',
    source: 'Alan Turing, "Computing Machinery and Intelligence", Mind 59 (1950)',
    contrastTerm: 'Blockhead lookup-table mimicry',
    teachingCue: 'Turing asks not "Do machines think?" (too vague) but "Can they win the imitation game?"',
  },
  {
    term: 'Lady Lovelace\'s Objection',
    transliteration: 'No-origination / novelty critique',
    tradition: 'History & Philosophy of Computing (Ada Lovelace 1843; Turing 1950)',
    meaning:
      'The claim that the Analytical Engine has no pretensions to originate anything and can only do whatever we know how to order it to perform.',
    source: 'Ada Lovelace, Notes on Menabrea (1843); discussed in Turing (1950)',
    contrastTerm: 'Learning Machine (Turing\'s Child-Machine proposal)',
    teachingCue: 'Turing replies: machines surprise us constantly because deductive consequences outrun human foresight, and learning machines modify their own rules.',
  },
  {
    term: 'Blockhead',
    transliteration: 'Finite-tree lookup machine',
    tradition: 'Anti-Behaviorist Philosophy of Mind (Ned Block 1981)',
    meaning:
      'A hypothetical machine storing an astronomical pre-computed tree of every sensible conversation of bounded length N; it passes any N-turn Turing Test purely by table lookup despite lacking intelligence.',
    source: 'Ned Block, "Psychologism and Behaviorism", Philosophical Review 90 (1981)',
    contrastTerm: 'Psychologism (causal-structural requirement for intelligence)',
    teachingCue: 'Same input-output profile, zero cognitive processing—refutes behaviorism as a sufficient condition.',
  },
  {
    term: 'Winograd Schema',
    transliteration: 'Commonsense coreference disambiguation pair',
    tradition: 'Knowledge Representation & NLP (Terry Winograd 1972; Hector Levesque 2012)',
    meaning:
      'A pair of sentences differing by one "special word" whose pronoun resolution flips completely and requires world knowledge rather than statistical word co-occurrence ("The trophy doesn\'t fit in the suitcase because it is too big/small").',
    source: 'Hector Levesque, "On Our Best Behaviour", IJCAI (2011) & KR (2012)',
    contrastTerm: 'Associative n-gram / shortcut correlation',
    teachingCue: 'Change one adjective ("big" → "small") and the pronoun jumps nouns—designed to be Google-proof.',
  },
  {
    term: 'Skill-Acquisition Efficiency',
    transliteration: 'Chollet\'s generalization-over-priors metric',
    tradition: 'Formal AI Evaluation (François Chollet 2019)',
    meaning:
      'The core definition of intelligence as the efficiency with which an agent converts prior knowledge and limited experience into skill across broad, unfamiliar tasks, rather than static skill achieved through unlimited training data.',
    source: 'François Chollet, "On the Measure of Intelligence" (2019)',
    contrastTerm: 'Crystallized task-specific skill / brute memorization',
    teachingCue: 'High skill with infinite training data ≠ high intelligence; intelligence is the slope of learning under low priors.',
  },
  {
    term: 'Strong AI vs. Weak AI',
    transliteration: 'Constitutive mind-instantiation vs. heuristic simulation',
    tradition: 'Philosophy of AI (John Searle 1980)',
    meaning:
      'Weak AI holds that computers are invaluable tools for formulating and testing hypotheses about minds; Strong AI holds that an appropriately programmed computer literally IS a mind with understanding and cognitive states.',
    source: 'John Searle, "Minds, Brains, and Programs", BBS 3 (1980)',
    contrastTerm: 'Biological Naturalism',
    teachingCue: 'Simulate a hurricane (Weak) vs. claim the simulation gets you wet (Strong).',
  },
  {
    term: 'Syntax vs. Semantics',
    transliteration: 'Formal rule-governed shape vs. representational meaning',
    tradition: 'Logic, Linguistics & Philosophy of Mind (Tarski, Morris, Searle 1980)',
    meaning:
      'Syntax comprises purely formal rules governing symbol shapes and transformations without reference to interpretation; semantics concerns reference, truth-conditions, and what symbols are about.',
    source: 'John Searle, "Minds, Brains, and Programs" (1980); "Is the Brain\'s Mind a Computer Program?" (1990)',
    contrastTerm: 'Semantic Engine (Haugeland)',
    teachingCue: 'Searle\'s Axiom 1 & 3: Programs are purely syntactic; syntax by itself never yields semantics.',
  },
  {
    term: 'Original vs. Derived vs. As-If Intentionality',
    transliteration: 'Intrinsic aboutness vs. observer-conferred meaning',
    tradition: 'Philosophy of Mind (Searle 1983; Dennett 1987)',
    meaning:
      'Original intentionality belongs intrinsically to mental states (beliefs, desires); derived intentionality is conferred by conscious users onto marks/words; as-if intentionality is merely metaphorical attribution to non-mental systems (e.g., thermostats).',
    source: 'John Searle, Intentionality (1983) & The Rediscovery of the Mind (1992)',
    contrastTerm: 'Dennett\'s thesis that all intentionality is derived from evolutionary design',
    teachingCue: 'Words on a page mean things only because we mean things by them—derived, never original.',
  },
  {
    term: 'Biological Naturalism',
    transliteration: 'Neurobiological causal-power theory of mind',
    tradition: 'Philosophy of Mind (John Searle 1980, 1992)',
    meaning:
      'The thesis that mental states (consciousness and intentionality) are higher-level biological phenomena caused by lower-level neurobiological processes in brains and realized in brain structures, just as digestion is caused by stomach biochemistry.',
    source: 'John Searle, The Rediscovery of the Mind (1992)',
    contrastTerm: 'Computational Functionalism (substrate neutrality)',
    teachingCue: 'Brains are machines, yes—but they cause minds via biochemical causal powers, not via running an abstract program.',
  },
  {
    term: 'Luminous Room',
    transliteration: 'Churchlands\' parity counterexample to the CRA',
    tradition: 'Neurophilosophy (Paul & Patricia Churchland 1990)',
    meaning:
      'A parody of Searle\'s Chinese Room: a person waves a bar magnet in a dark room; seeing no glow, they conclude Maxwell\'s electromagnetic theory cannot explain light—exposing the fallacy of expecting micro-manipulations to exhibit macro-emergent properties.',
    source: 'Paul & Patricia Churchland, "Could a Machine Think?", Scientific American (1990)',
    contrastTerm: 'Searle\'s Chinese Room intuition pump',
    teachingCue: 'Waving a magnet slowly fails to produce visible light, just as slow paper-shuffling obscures real-time neural semantics.',
  },
  {
    term: 'Intuition Pump',
    transliteration: 'Perspective-biasing thought experiment',
    tradition: 'Philosophy of Mind (Daniel Dennett 1980, 2013)',
    meaning:
      'A vivid thought experiment designed to focus attention on intuitive features while covertly smuggling in misleading assumptions—Dennett\'s diagnosis of how the Chinese Room distracts from system-level complexity.',
    source: 'Daniel Dennett, Commentary on Searle (BBS 1980); Intuition Pumps (2013)',
    contrastTerm: 'Formal deductive proof',
    teachingCue: 'Ask what the intuition pump leaves out: scale, speed, parallel architecture, and causal history.',
  },
  {
    term: 'Iconic vs. Categorical vs. Symbolic Representations',
    transliteration: 'Harnad\'s three-tier grounding hierarchy',
    tradition: 'Cognitive Science & AI (Stevan Harnad 1990)',
    meaning:
      'Iconic representations are analog sensory projections; categorical representations are learned invariant feature-detectors partitioning inputs into categories; symbolic representations are arbitrary discrete tokens composed into propositions grounded via the lower two tiers.',
    source: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
    contrastTerm: 'Purely ungrounded symbolic dictionary',
    teachingCue: 'Icons preserve analog shape; categories strip noise into invariants; symbols combine those categories compositionally.',
  },
  {
    term: 'Total Turing Test (TTT)',
    transliteration: 'Robotic sensorimotor + linguistic indistinguishability',
    tradition: 'Philosophy of Cognitive Science (Stevan Harnad 1989, 1990)',
    meaning:
      'An extension of Turing\'s test requiring a system to exhibit not only human-indistinguishable linguistic behavior but also full robotic sensorimotor capacities to discriminate, manipulate, and categorize real-world objects.',
    source: 'Stevan Harnad, "Minds, Machines and Searle", JETAI 1 (1989)',
    contrastTerm: 'Standard teletype Turing Test (TT)',
    teachingCue: 'Harnad\'s bet: pass TTT and your symbols are causally anchored, breaking dictionary circularity.',
  },
  {
    term: 'Pancomputationalism (Triviality Theorem)',
    transliteration: 'Universal physical implementation claim',
    tradition: 'Philosophy of Computation (Putnam 1988; Searle 1992)',
    meaning:
      'The claim (or reductio) that under naive mapping definitions of implementation, every sufficiently complex ordinary physical object (a rock, a wall) implements every abstract finite-state automaton or program.',
    source: 'Hilary Putnam, Representation and Reality (1988); John Searle, Rediscovery of the Mind (1992)',
    contrastTerm: 'Mechanistic / Counterfactual Implementation Theory',
    teachingCue: 'If a wall implements WordStar, then "the brain is a computer" says almost nothing.',
  },
  {
    term: 'Combinatorial-State Automaton (CSA)',
    transliteration: 'Counterfactually structured multi-component implementation',
    tradition: 'Philosophy of Computation (David Chalmers 1996, 2011)',
    meaning:
      'An abstract computational formalism whose states are vectors of component substates governed by state-transition rules; physical implementation requires an isomorphism where physical subregions obey counterfactual causal conditionals matching the CSA.',
    source: 'David Chalmers, "Does a Rock Implement Every Finite-State Automaton?", Synthese 108 (1996)',
    contrastTerm: 'Simple state-mapping account (vulnerable to Putnam)',
    teachingCue: 'Counterfactuals kill Putnam\'s rock: a rock has no reliable causal transitions across unrealized input states.',
  },
  {
    term: 'Medium-Independent Vehicle',
    transliteration: 'Substrate-neutral structural difference carrier',
    tradition: 'Mechanistic Philosophy of Computation (Gualtiero Piccinini 2015)',
    meaning:
      'A physical state or variable whose computationally relevant properties depend solely on relations among degrees of freedom (e.g., high vs. low state) rather than the specific physical stuff (voltage, hydraulics, action potentials) realizing them.',
    source: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (2015)',
    contrastTerm: 'Medium-dependent physical process (e.g., digestion, combustion)',
    teachingCue: 'Logic gates care about two distinguishable voltage bands, not whether electrons or photons carry them.',
  },
  {
    term: 'Octopus Test',
    transliteration: 'Form-only distributional correlation thought experiment',
    tradition: 'NLP & Philosophy of Language (Emily Bender & Alexander Koller 2020)',
    meaning:
      'A thought experiment in which a clever deep-sea octopus taps an undersea telegraph cable between two islanders, learns statistical regularities of English form without ever perceiving island objects, and fails when asked to invent novel grounded solutions (e.g., build a coconut catapult against a bear).',
    source: 'Emily M. Bender & Alexander Koller, "Climbing towards NLU", ACL (2020)',
    contrastTerm: 'Distributional / Conceptual-Role Grounding (Piantadosi & Hill)',
    teachingCue: 'Statistical mastery of form (E) alone cannot recover communicative intent (I) grounded in shared world reference.',
  },
  {
    term: 'Conceptual-Role Semantics (Inferentialism)',
    transliteration: 'Meaning via internal inferential & structural relations',
    tradition: 'Philosophy of Language & AI (Sellars, Block, Piantadosi & Hill 2022)',
    meaning:
      'The view that the meaning of a representation consists—at least partly—in its systematic inferential, conceptual, and geometric relations to other representations within a representational space, even prior to direct sensory transduction.',
    source: 'Steven Piantadosi & Felix Hill, "Meaning without reference in large language models" (2022)',
    contrastTerm: 'Purely referential / sensory-transducer grounding',
    teachingCue: 'Even blind humans understand color relations structurally; conceptual geometry carries real semantic structure.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ================= SUBFIELD 1: turing-test-intelligence (9 added + 2 base = 11) =================
  {
    id: 'turing-nine-objections',
    name: 'Turing\'s Nine Anticipated Objections',
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'Before defending machine thinking in 1950, Alan Turing wrote down the nine smartest criticisms people would throw at him—from religion and consciousness to math and "computers only obey orders"—and answered each one in advance.',
    definition:
      'The systematic taxonomy of nine objections addressed in Section 6 of Turing\'s "Computing Machinery and Intelligence" (1950): Theological, Heads-in-the-Sand, Mathematical (Gödelian), Consciousness, Various Disabilities, Lady Lovelace\'s, Continuity in the Nervous System, Informality of Behavior, and Extrasensory Perception (ESP).',
    intuitiveAnalogy:
      'Like a chess grandmaster publishing the nine sharpest counter-gambits to his own opening alongside his prepared refutations before the tournament even starts.',
    mechanism:
      'Turing groups objections into metaphysical/a priori (Theological, Consciousness, Mathematical), engineering/capacity limits (Disabilities, Lovelace, Continuity vs. Discrete states, Informality of rules vs. laws of behavior), and empirical anomalies (ESP). Against each, he deploys either parity arguments (Other Minds), mathematical scope limits (humans also make mistakes), or his Child-Machine learning architecture.',
    nuanceAndEdgeCases:
      'Many readers forget that Turing took the ESP objection seriously enough to concede that if telepathy were real, an isolated test room might require a "telepathy-proof room"—showing his rigorous commitment to empirical testability over dogma. He also carefully distinguishes *rules of conduct* (explicit recipes) from *laws of behavior* (underlying deterministic or probabilistic dynamics).',
    argueAndTeachPlaybook:
      'When someone asserts a "brand-new" objection to AI thinking ("computers can\'t feel," "they can\'t break rules," "they lack a soul"), map it directly to Turing\'s 1950 numbered list—chances are Turing already answered it 75 years ago.',
    researchFrontierGap:
      'In 2024–2026 debates, Turing\'s "Informality of Behavior" and "Various Disabilities" objections resurface in arguments over whether finite-context transformers can handle unbounded open-world edge cases without explicit rule enumeration.',
    linkedConceptIds: ['imitation-game', 'lady-lovelace-objection', 'lucas-penrose-godel-argument'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-agency-agi-limits'],
    primarySource: 'Alan Turing, "Computing Machinery and Intelligence", Mind 59 (1950), Section 6',
    recallAnchor: 'Nine 1950 shields: God, Ostrich, Gödel, Qualia, Can\'t-Do-X, Lovelace, Continuous Brain, No-Rules, and ESP.',
  },
  {
    id: 'lady-lovelace-objection',
    name: 'Lady Lovelace\'s Objection & Machine Surprise',
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'Ada Lovelace famously said computers have no power to "originate" anything—they only do whatever we tell them to do. Turing replied: yes, we write the rules, yet machines surprise us all the time—and a learning machine rewrites its own habits.',
    definition:
      'The objection derived from Ada Lovelace\'s 1843 Notes on Babbage\'s Analytical Engine—that a machine can never originate anything or surprise us because it only executes instructions supplied by its programmer—together with Turing\'s twofold reply via deductive unpredictability and self-modifying learning.',
    intuitiveAnalogy:
      'Setting up the three simple rules of Conway\'s Game of Life does not mean you know in advance that gliders and universal computers will emerge—writing the axioms does not mean you psychologically possess all their consequences.',
    mechanism:
      'Turing distinguishes two senses of "nothing new": (1) causal derivation from initial instructions + data, and (2) epistemic predictability by the designer. Because tracing consequences of complex rule interactions exceeds human working memory, machines regularly "take me by surprise." Moreover, in Section 7 ("Learning Machines"), Turing proposes training a simpler "child-machine" with rewards and punishments so its adult behavior is shaped by experience rather than hand-coded.',
    nuanceAndEdgeCases:
      'Modern LLMs intensify this nuance: programmers specify gradient descent and Transformer architecture, not the emergent in-context learning algorithms or Mesa-optimizers arising in the weights. Yet critics (e.g., Boden on P-creativity vs. H-creativity) ask whether stochastic recombination constitutes genuine *agency-driven* origination.',
    argueAndTeachPlaybook:
      'Separate *causal determinism* ("it follows physical/algorithmic laws") from *epistemic triviality* ("we already know everything it will do"). If following deterministic rules precluded origination, human brains under physicalism could never originate anything either.',
    researchFrontierGap:
      'Connects directly to AI alignment\'s "emergent capabilities" and "mesa-optimization" debates (2023–2026): if a trained model develops unprogrammed internal search objectives, Lovelace\'s thesis fails even more sharply—and creates safety risks.',
    linkedConceptIds: ['turing-nine-objections', 'imitation-game', 'llm-turing-collapse'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-ethics-alignment-control'],
    primarySource: 'Ada Lovelace (1843), Notes on Menabrea; Alan Turing, Mind 59 (1950), Sections 6.6 & 7',
    recallAnchor: 'Lovelace: "Only does what we order." Turing: "Machines take me by surprise—and Child-Machines learn."',
  },
  {
    id: 'lucas-penrose-godel-argument',
    name: 'Gödelian Mathematical Objection (Lucas–Penrose)',
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'Can a mathematical puzzle prove human minds beat every possible computer? J.R. Lucas and Roger Penrose argued that Gödel\'s Incompleteness Theorem lets humans "see" a true math sentence that any consistent computer program cannot prove—though logicians found subtle loopholes in their claim.',
    definition:
      'The anti-mechanist argument—anticipated by Turing\'s Mathematical Objection and championed by J.R. Lucas (1961) and Roger Penrose (1989, 1994)—that because Gödel\'s First Incompleteness Theorem implies every consistent, sufficiently strong formal system F has an unprovable Gödel sentence G(F) whose truth a human mathematician can allegedly recognize, human understanding transcends any Turing machine.',
    intuitiveAnalogy:
      'Claiming you can always out-jump any fixed-height robot—forgetting that to know *which* height the robot is stuck at, you first have to prove the robot itself is consistent, which may be harder than the jump.',
    mechanism:
      'Step 1: Suppose human mathematical reasoning is identical to a consistent formal system F (a Turing machine enumerating theorems). Step 2: By Gödel\'s Theorem, if F is consistent, F cannot prove its own Gödel sentence G(F) (which encodes "G(F) is not provable in F"). Step 3: Yet reflecting on F\'s soundness, we allegedly "see" G(F) is true—contradicting Step 1. Turing\'s preemptive reply: Gödel\'s theorem applies only without error; human mathematicians are fallible and need not be sound/consistent in a clean single formalization. Logicians (Putnam 1960, Boolos, Feferman, Chalmers 1995) add the fatal *consistency dilemma*: we only know G(F) is true *if* we know F is consistent—and by Gödel\'s Second Theorem, a system cannot prove its own consistency.',
    nuanceAndEdgeCases:
      'Penrose (1994, *Shadows of the Mind*) tried to refine the argument using halting-problem variations and *soundness* rather than mere consistency, invoking non-computable quantum gravity (Orch-OR) in microtubules. Yet David Chalmers (1995) showed Penrose\'s revised proof still smuggles in the assumption that humans know their own soundness without circularity, or else conflates an idealized mathematician with an arbitrary Turing machine.',
    argueAndTeachPlaybook:
      'Use the two-line logician\'s knockout: "You only know G(F) is true *conditional on* knowing F is consistent. Show me how you reliably recognize which ultra-complex formal system F represents your brain—and prove F is consistent—without begging the question!"',
    researchFrontierGap:
      'Contemporary formal epistemology and AI verification (2023–2026) revisit Gödelian bounds not to prove human mysticism, but to characterize fundamental limits on self-verifying AI alignment and formal theorem-proving agents.',
    linkedConceptIds: ['turing-nine-objections', 'imitation-game', 'strong-vs-weak-ai'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-agency-agi-limits'],
    primarySource: 'J.R. Lucas, "Minds, Machines and Gödel", Philosophy 36 (1961); Roger Penrose, Shadows of the Mind (1994)',
    recallAnchor: 'G(F) is true IF F is consistent—and you cannot verify F\'s consistency for free.',
  },
  {
    id: 'winograd-schema-challenge',
    name: 'Winograd Schema Challenge (WSC)',
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'In "The trophy wouldn\'t fit in the suitcase because it was too big," we effortlessly know "it" means the trophy; flip "big" to "small," and "it" means the suitcase. Hector Levesque designed pairs like this to catch chatbots faking intelligence through word statistics.',
    definition:
      'A commonsense reasoning benchmark proposed by Hector Levesque (2011; Levesque, Davis & Morgenstern 2012) consisting of paired disambiguation sentences differing by a single "special word" whose substitution flips the correct referent of an ambiguous pronoun, requiring physical, social, or causal world knowledge rather than surface co-occurrence.',
    intuitiveAnalogy:
      'A linguistic litmus test with a precision counterweight: swap one word and the grammatical balance tips cleanly from one object to the other, exposing anyone who only guessed by surface word associations.',
    mechanism:
      'Each Winograd schema meets four strict design criteria: (1) two parties mentioned in the sentence, (2) a pronoun/possessive referring to one of them, (3) a single "special word" switch that reverses the antecedent without breaking syntax, and (4) resistance to simple selectional restrictions or Google-search n-gram statistics. WSC was proposed explicitly as a sharper, less gameable alternative to the free-form Turing Test.',
    nuanceAndEdgeCases:
      'When large crowdsourced variants like WinoGrande (Sakaguchi et al. 2019) scaled to 44k items, researchers discovered subtle annotation artifacts and statistical biases that transformers exploited without genuine causal models, driving neural networks above 90% on WSC while still failing adversarial counterfactual rewrites.',
    argueAndTeachPlaybook:
      'Never cite high WSC accuracy by itself as proof of commonsense understanding—always ask whether the model solved *minimal-pair counterfactual flips* or exploited dataset skew and pretraining contamination.',
    researchFrontierGap:
      'Post-2023 reasoning benchmarks replace static Winograd sentences with dynamic, programmatic counterfactual worlds (e.g., spatial physics, multi-step causal interventions) that resist memorization.',
    linkedConceptIds: ['benchmark-saturation-shortcuts', 'chollet-measure-of-intelligence', 'imitation-game'],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-architecture-concepts'],
    primarySource: 'Hector Levesque, Ernest Davis & Leora Morgenstern, "The Winograd Schema Challenge", KR (2012)',
    recallAnchor: 'One special word flips the pronoun: trophy/big vs. suitcase/small—designed to break pure n-grams.',
  },
  {
    id: 'benchmark-saturation-shortcuts',
    name: 'Benchmark Saturation & Shortcut Learning',
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'Just as students can ace a multiple-choice exam by spotting patterns in how questions are written without understanding the subject, AI models routinely hit 95%+ on tough benchmarks by exploiting hidden statistical shortcuts and training leaks.',
    definition:
      'The empirical phenomenon whereby AI systems rapidly reach or exceed human-level scores on static NLP/reasoning benchmarks (GLUE, SuperGLUE, WSC, MMLU) by exploiting spurious dataset artifacts, training-corpus contamination, or surface heuristics rather than acquiring the underlying causal competence the benchmark was meant to measure.',
    intuitiveAnalogy:
      'Clever Hans, the early-20th-century horse who appeared to do arithmetic—until blinds blocked him from reading his trainer\'s subtle facial cues and his math ability vanished.',
    mechanism:
      'Static benchmarks invite two distinct failure modes of validity: (1) *Goodhart\'s Law / Shortcut Learning* (Geirhos et al. 2020)—models latch onto predictive non-causal correlates (e.g., negation words signaling contradiction in NLI datasets); and (2) *Data Contamination*—internet-scale pretraining absorbs benchmark items and near-paraphrases verbatim. Consequently, benchmark saturation decouples test score from out-of-distribution robustness.',
    nuanceAndEdgeCases:
      'Crucially, shortcut learning is not "cheating" in optimization terms—gradient descent is designed to minimize empirical loss via the lowest-complexity predictive features available. The fault lies in conflating *construct validity* (measuring generalizable reasoning) with *task accuracy* on i.i.d. test splits.',
    argueAndTeachPlaybook:
      'Whenever an AI headline claims "Model X beats PhDs on Benchmark Y," ask three diagnostic questions: (1) Was there train/test contamination? (2) Does accuracy survive minor adversarial or counterfactual perturbations? (3) Does it transfer zero-shot to novel rules?',
    researchFrontierGap:
      'Modern 2024–2026 evaluation science pursues live, private, dynamically generated benchmarks (LiveBench, SEAL, ARC-AGI-2 private evaluation sets) and mechanistic circuit verification to separate genuine algorithmic generalization from memorized heuristics.',
    linkedConceptIds: ['winograd-schema-challenge', 'chollet-measure-of-intelligence', 'arc-agi-generalization-gap'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'Robert Geirhos et al., "Shortcut Learning in Deep Neural Networks", Nature Machine Intelligence 2 (2020)',
    recallAnchor: 'Clever Hans in Silicon: 95% benchmark score via spurious cues collapses under counterfactual test.',
  },
  {
    id: 'chollet-measure-of-intelligence',
    name: 'Chollet\'s "On the Measure of Intelligence"',
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'François Chollet argued that memorizing a million chess games or trillions of words to look smart is like buying an encyclopedia, not having high intelligence. True intelligence is how efficiently you learn a brand-new skill from very few examples using minimal built-in hints.',
    definition:
      'François Chollet\'s (2019) formal algorithmic-information-theoretic definition of intelligence as a system\'s *skill-acquisition efficiency* across a broad scope of tasks, explicitly normalized by the system\'s *priors* (built-in knowledge) and *experience* (training data), rather than raw performance on known tasks.',
    intuitiveAnalogy:
      'Two students both score 90% on a calculus test: Student A practiced 10,000 identical problems; Student B saw three examples yesterday and derived the rest on the spot. Equal skill, radically unequal intelligence.',
    mechanism:
      'Chollet formalizes intelligence I of a system S over task space T using Algorithmic Information Theory (Kolmogorov complexity): comparing the information content of the program S acquires to solve unseen tasks against the priors P and experience E consumed during acquisition. Pure task skill (e.g., AlphaZero at Go or an LLM memorizing benchmark answers) can be arbitrarily inflated by scaling P (hardcoded rules) or E (internet-scale compute/data), yielding high *crystallized skill* with low *fluid generalization efficiency*.',
    nuanceAndEdgeCases:
      'Chollet explicitly distinguishes *anthropocentric* priors (e.g., Core Knowledge priors like objectness, elementary geometry, and goal-directedness from developmental psychology—Spelke) from arbitrary task-specific priors. He does not ask for zero priors ("blank slate"), because no general learner works without inductive biases (No Free Lunch); rather, he holds priors fixed to human developmental Core Knowledge to benchmark pure fluid generalization.',
    argueAndTeachPlaybook:
      'Use Chollet\'s formulaic intuition in any AGI debate: "Don\'t show me the final test score without showing me the training denominator (data + priors). Intelligence is generalization per unit of experience."',
    researchFrontierGap:
      'Recent 2024–2026 debates examine whether test-time compute scaling (e.g., o1/o3-style search + program synthesis over transformer priors) bridges Chollet\'s gap or still relies on massive pretraining priors that break down on truly novel compositional rules.',
    linkedConceptIds: ['arc-agi-generalization-gap', 'benchmark-saturation-shortcuts', 'blockhead-lookup-counterexample'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-agency-agi-limits'],
    primarySource: 'François Chollet, "On the Measure of Intelligence", arXiv:1911.01547 (2019)',
    recallAnchor: 'Skill ≠ Intelligence: Intelligence = Skill-Acquisition Efficiency relative to Priors + Experience.',
  },
  {
    id: 'arc-agi-generalization-gap',
    name: 'ARC-AGI & the Abstraction-Generalization Gap',
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'To test Chollet\'s idea of intelligence, ARC-AGI gives AIs tiny colored grid puzzles with only 2 or 3 examples per puzzle—no internet memorization allowed. Humans solve them effortlessly using everyday intuitions about objects and symmetry, while deep neural nets struggled for years until test-time search arrived.',
    definition:
      'The Abstraction and Reasoning Corpus (ARC-AGI), introduced by Chollet (2019), a benchmark of novel few-shot visual-grid synthesis tasks grounded exclusively in human developmental Core Knowledge priors (object permanence, goal-directedness, basic topology/counting) designed to resist pretraining memorization and expose the gap between statistical interpolation and discrete programmatic abstraction.',
    intuitiveAnalogy:
      'Instead of testing whether you memorized a dictionary of jokes, ARC hands you three brand-new cartoon panels and asks you to infer the unseen rule and draw the fourth panel.',
    mechanism:
      'Each ARC task provides 2–4 input-output colored grid demonstrations (up to 30×30) and demands exact pixel-level output on held-out test grids. Because every task invokes a unique unseen transformation rule (flood-fill, occlusion, symmetry completion, object counting), pure feed-forward pattern matching from pretraining fails. Progress in 2024–2025 came not from larger static LLMs alone, but from *test-time adaptation / program synthesis / search* (e.g., o3-style reasoning traces or TTT-guided search)—prompting ARC-AGI-2 (2025) to raise compositional symbolic-execution demands where brute search remains bottlenecked.',
    nuanceAndEdgeCases:
      'Critics note a paradox: while ARC-AGI isolates Core Knowledge visual-symbolic abstraction cleanly, human general intelligence also involves linguistic, social, and embodied sensorimotor adaptation. Conversely, passing ARC-AGI-1 via high-cost test-time compute (thousands of dollars per task) still diverges sharply from human energy/sample efficiency.',
    argueAndTeachPlaybook:
      'Use ARC-AGI to separate *interpolation* (blending seen training distributions) from *extrapolative program induction* (synthesizing a novel exact rule from three examples).',
    researchFrontierGap:
      'In 2025–2026, ARC-AGI-2 demonstrates that even frontier reasoning models consuming massive test-time search struggle on multi-rule compositional synthesis and context-dependent symbol interpretation that human novices solve in seconds.',
    linkedConceptIds: ['chollet-measure-of-intelligence', 'benchmark-saturation-shortcuts', 'llm-turing-collapse'],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-computation-dynamics'],
    primarySource: 'François Chollet, "On the Measure of Intelligence" (2019); Chollet et al., ARC Prize & ARC-AGI-2 (2024–2025)',
    recallAnchor: 'Three grid examples, zero memorization: tests Core Knowledge program synthesis, not corpus recall.',
  },
  {
    id: 'llm-turing-collapse',
    name: 'Turing Test Collapse in the LLM Era (2023–2026)',
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'For 70 years, passing the Turing Test was treated as a distant milestone for true thinking machines. Then in 2024–2025, prompted LLMs actually fooled human judges more than half the time—proving not that LLMs understand everything, but that the classic conversational Turing Test wasn\'t strong enough.',
    definition:
      'The empirical breakdown of the standard short-form conversational Turing Test as a discriminative test of general intelligence during 2023–2026, demonstrated by randomized human-judge studies (e.g., Jones & Bergen 2024/2025) where persona-prompted frontier LLMs (GPT-4, GPT-4.5) were judged human at rates matching or exceeding real human baselines.',
    intuitiveAnalogy:
      'Discovering that a high-precision voice synthesizer fools a phone operator does not prove the speaker has lungs or lived memories—it proves telephone audio bandwidth was never a sufficient test of personhood.',
    mechanism:
      'In Jones & Bergen\'s pre-registered randomized three-party/two-party Turing experiments (2024, 2025), human interrogators conversed for 5 minutes with either an actual human witness or an LLM prompted with a casual human persona (e.g., an introverted young adult using lowercase slang and mild typos). GPT-4.5 with persona prompting was identified as the human in up to 73% of games—significantly exceeding real human witnesses—because judges rely heavily on tone, sociolinguistic cues, and conversational style rather than deep epistemological probing.',
    nuanceAndEdgeCases:
      'Two opposing philosophical morals are drawn: (1) *Pragmatic/Turing-faithful defense*: Turing predicted ~30% pass rates by 2000 for 5-minute tests, so exceeding 50% validates his engineering foresight while leaving open whether longer, adversarial, multi-day tests (or Total Turing Tests) would still expose LLMs. (2) *Blockhead vindication*: passing a 5-minute chat via RLHF persona tuning confirms Ned Block\'s warning that behavioral indistinguishability under bounded protocols underdetermines internal cognitive architecture.',
    argueAndTeachPlaybook:
      'Point out the irony: LLMs finally passed Turing\'s 5-minute benchmark just as cognitive scientists and AI philosophers concluded that conversational fluency measures *sociolinguistic mimicry*, not grounded understanding.',
    researchFrontierGap:
      'Post-Turing evaluation (2025–2026) shifts from "Can it chat like a human?" to adversarial long-horizon agency, calibration under uncertainty, causal intervention reliability, and Harnad\'s Total Turing Test.',
    linkedConceptIds: ['imitation-game', 'blockhead-lookup-counterexample', 'total-turing-test-t3'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-ethics-fairness-opacity'],
    primarySource: 'Cameron R. Jones & Benjamin K. Bergen, "People Cannot Distinguish GPT-4 from a Human in a Turing Test" (2024) & "Large Language Models Pass the Turing Test" (2025)',
    recallAnchor: 'GPT-4.5 fooled judges 73% with casual persona prompts—exposing Turing Test fragility, not AGI arrival.',
  },
  {
    id: 'total-turing-test-t3',
    name: 'Total Turing Test (TTT / T3)',
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    plainEnglishIntro:
      'Chatting convincingly through a keyboard is one thing; walking into a messy kitchen, picking up an egg without crushing it, and cooking breakfast while talking about it is another. The Total Turing Test demands full embodied sensorimotor skill, not just text.',
    definition:
      'Stevan Harnad\'s (1989, 1990) strengthened behavioral criterion requiring a candidate system to be indistinguishable from a human across the entirety of robotic sensorimotor interactions with the physical world—perception, object manipulation, and linguistic behavior combined—rather than mere teletype text exchange.',
    intuitiveAnalogy:
      'Upgrading from a pen-pal correspondence test to an on-site apprenticeship where the candidate must actually handle tools, navigate rooms, and match words to physical objects in real time.',
    mechanism:
      'Harnad argues the standard teletype Turing Test (T2) leaves linguistic symbols causally unanchored from their referents, enabling pure syntactic mimicry. T3 forces the system to solve the *symbol grounding problem* operationally: its internal categories must systematically track real distal physical invariants across sensory transducers and motor effectors.',
    nuanceAndEdgeCases:
      'Even T3 faces two distinct philosophical challenges: (1) Searle\'s biological naturalism replies that even a T3-passing robot could run purely syntactic mappings between camera pixels and motor commands without inner phenomenology or biological causal powers; (2) Block\'s lookup-table objection could in principle be scaled to bounded finite sensorimotor trajectories—though physically implausible.',
    argueAndTeachPlaybook:
      'Use T3 as the exact bridge between Subfield 1 (Turing\'s operational benchmark) and Subfield 3 (Harnad\'s symbol grounding): T2 tests *verbal fluency*, whereas T3 tests *world-anchored sensorimotor-linguistic coupling*.',
    researchFrontierGap:
      'Modern Vision-Language-Action (VLA) models and humanoid robotics (2024–2026) represent the first serious engineering approach toward T3, revealing Moravec\'s paradox in reverse: models write poetry effortlessly yet struggle with dexterous physical common sense.',
    linkedConceptIds: ['imitation-game', 'symbol-grounding-problem', 'cra-robot-reply'],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-4e-predictive'],
    primarySource: 'Stevan Harnad, "Minds, Machines and Searle", Journal of Experimental & Theoretical Artificial Intelligence 1 (1989)',
    recallAnchor: 'Standard TT = teletype text; Total TT = embodied robotics + speech + causal object manipulation.',
  },

  // ================= SUBFIELD 2: chinese-room-intentionality (9 added + 2 base = 11) =================
  {
    id: 'syntax-semantics-divide',
    name: 'Searle\'s Syntax–Semantics Axiom Schema',
    tier: 'Intermediate',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'Searle\'s whole argument boils down to four crisp building blocks: computer programs only shuffle symbols by shape (syntax); human minds grasp what symbols mean (semantics); shuffling shapes alone never creates meaning; therefore running a program alone never creates a mind.',
    definition:
      'The four-proposition deductive backbone articulated by Searle (1984 *Minds, Brains and Science*; 1990 *Scientific American*): (A1) Programs are formal (syntactic); (A2) Human minds have mental contents (semantics); (A3) Syntax by itself is neither constitutive of nor sufficient for semantics; (A4) Brains cause minds via specific causal powers.',
    intuitiveAnalogy:
      'Knowing every rule for moving wooden chess pieces on a board without ever knowing whether the game represents medieval warfare, corporate strategy, or pure geometry—shape rules underdetermine meaning.',
    mechanism:
      'Searle uses the Chinese Room thought experiment to validate A3 ("syntax ≠ semantics"), while treating A1 as a mathematical truth about Turing computability (programs specify formal symbol manipulations) and A2 as an obvious phenomenological fact. Together A1 + A2 + A3 entail the negation of Strong AI ("Programs are not minds"). Adding A4 yields Biological Naturalism and explains why computers *simulate* cognition without *duplicating* it.',
    nuanceAndEdgeCases:
      'Subtlety check: Searle does *not* claim syntax is *incompatible* with semantics (human speech has both syntax and semantics!), nor does he claim computers cannot *simulate* brains. His target is strictly *sufficiency*: running a formal program *alone* does not suffice for semantic content.',
    argueAndTeachPlaybook:
      'Force opponents of the CRA to identify *which exact axiom* they deny: Do they deny A1 (saying programs aren\'t purely syntactic—like Boden)? Deny A2 (eliminativism/illusionism)? Or deny A3 (claiming the right causal/systemic organization *makes* syntax semantic—like Systems Reply / Chalmers)?',
    researchFrontierGap:
      'With modern vector-space Transformers, defenders argue deep hidden states are *continuous geometric transformations* rather than discrete rulebook symbol syntax; Searleans reply that floating-point matrix multiplications on GPUs are still formally syntactic implementations of arithmetic rules.',
    linkedConceptIds: ['chinese-room-argument', 'strong-vs-weak-ai', 'searle-biological-naturalism'],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
    primarySource: 'John Searle, "Is the Brain\'s Mind a Computer Program?", Scientific American 262 (1990)',
    recallAnchor: 'A1: Programs = Syntax. A2: Minds = Semantics. A3: Syntax ⇏ Semantics. Conclusion: Strong AI falls.',
  },
  {
    id: 'cra-systems-reply',
    name: 'The Systems Reply (Berkeley) & Memorization Rebuttal',
    tier: 'Intermediate',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'Critics told Searle: "Of course the guy inside the room doesn\'t understand Chinese—he\'s just one cog! It\'s the *whole room* (guy + rulebook + scratchpad) that understands." Searle\'s killer reply: "Fine—let the guy memorize the entire rulebook and work in an open field. Now HE is the whole system, and he STILL doesn\'t understand a word of Chinese!"',
    definition:
      'The most influential objection to the Chinese Room Argument—originated at UC Berkeley—holding that while the human operator inside the room is merely a CPU lacking Chinese comprehension, the *entire system* (person, ledger/program, scratchpad, input-output slots) does understand Chinese; countered by Searle\'s internalization ("memorize the rulebook") move.',
    intuitiveAnalogy:
      'Saying "No single neuron in your auditory cortex speaks English—therefore your brain doesn\'t speak English!" commits the fallacy of division; the Systems Reply flips this back on Searle, arguing he mistook the CPU for the whole cognitive system.',
    mechanism:
      'Systems defenders (including Dennett, Block in certain moods, Hofstadter, Rey) locate semantic understanding at the *virtual machine* or *macro-functional* level, distinct from the subpersonal operator. Searle counters by collapsing the room into the person: let the operator memorize every rule and database table, step outside into a field, and recite replies to Chinese queries. Since the operator *is* now the entire physical system—yet internally experiences zero semantic grasp of Chinese—internalization leaves Strong AI just as empty.',
    nuanceAndEdgeCases:
      'Advanced rejoinder to Searle\'s memorization rebuttal (Ned Block 1980/2002; Copeland 2002): When the person memorizes the rulebook, there are *two* mental systems co-located in one brain—the English-speaking conscious person acting as hardware/interpreter, and the *virtual Chinese-understanding subsystem* realized by their memorized data structures. Searle\'s introspection only accesses the English interpreter, not the simulated Chinese system! Searle rejects "unconscious virtual minds" as unmotivated begging of the question.',
    argueAndTeachPlaybook:
      'Trace the full three-move chess exchange in seminar: (1) Systems Reply ("Whole room understands"), (2) Searle\'s Internalization ("Memorize the book in a field"), (3) Copeland/Dennett\'s Virtual-Mind Rejoinder ("Your English consciousness is only the hardware simulator—you wouldn\'t feel the Chinese virtual person\'s understanding").',
    researchFrontierGap:
      'Mirrors modern debates on whether an LLM\'s "assistant persona" (RLHF-tuned character) is a distinct virtual agent simulated inside the base model\'s next-token predictor—raising questions of sub-systemic vs. whole-system intentionality.',
    linkedConceptIds: ['chinese-room-argument', 'dennett-intuition-pump-intentional-stance', 'cra-robot-reply'],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-consciousness-qualia-self'],
    primarySource: 'John Searle, "Minds, Brains, and Programs", BBS 3 (1980), Reply 1; Jack Copeland (2002)',
    recallAnchor: 'Berkeley: "Whole room understands." Searle: "Memorize the book!" Copeland: "Two virtual minds in one skull."',
  },
  {
    id: 'cra-robot-reply',
    name: 'The Robot Reply (Yale) & Causal Transduction Rebuttal',
    tier: 'Intermediate',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'Maybe the Chinese Room failed only because it was locked inside with no eyes or hands! The Robot Reply puts a computer inside a robot body that sees apples and picks them up. Searle\'s retort: put the man inside the robot\'s head—camera signals still arrive as meaningless numbers, so he\'s still trapped in pure syntax.',
    definition:
      'The objection associated with Yale AI researchers (Roger Schank, Robert Abelson) proposing that embedding the formal symbol-manipulating computer inside a robot equipped with perceptual sensors and motor effectors establishes genuine causal grounding and intentionality; countered by Searle\'s "man-in-the-robot-head" thought experiment.',
    intuitiveAnalogy:
      'Attaching a blindfolded clerk inside a submarine to sonar cables and rudder levers does not magically teach him what water or whales look like—his gauges are still just dials moving left and right.',
    mechanism:
      'The Robot Reply accepts that disembodied text lookup lacks semantic reference, attempting to restore intentionality via *external causal relations* (teleosemantics / causal-informational coupling) between internal symbols and distal objects. Searle responds by shrinking the Chinese Room into the robot\'s skull: the person inside now receives binary/numeric streams from cameras and outputs motor codes without ever knowing they come from eyes or go to arms. Nothing in causal hookup *by itself* alters the purely formal operations inside the skull.',
    nuanceAndEdgeCases:
      'Notice the subtle divergence between *Searle* and *Harnad*: Harnad agrees that disembodied symbols are ungrounded, so he endorses a version of the Robot Reply (the Total Turing Test) to solve the *Symbol Grounding Problem* (external causal/categorical anchoring). Searle insists even *robotically grounded* syntax lacks *intrinsic* first-person intentionality unless the physical brain-stuff has biological causal powers.',
    argueAndTeachPlaybook:
      'Contrast Harnad vs. Searle sharply: Harnad says "Put the system in a robot and you solve *symbol grounding*"; Searle says "Put me in the robot\'s skull and I still have *no intrinsic understanding* of what the camera feeds represent."',
    researchFrontierGap:
      'Directly governs 2024–2026 debates on embodied Vision-Language-Action (VLA) models and multimodal AI: does wiring a transformer to camera pixels and robotic grippers give it semantic reference, or is it Searle\'s clerk reading pixel tensors?',
    linkedConceptIds: ['chinese-room-argument', 'total-turing-test-t3', 'symbol-grounding-problem'],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
    primarySource: 'John Searle, "Minds, Brains, and Programs", BBS 3 (1980), Reply 2',
    recallAnchor: 'Yale: "Give it eyes and hands!" Searle: "Put the clerk inside the robot skull—cameras are just more unreadable digits."',
  },
  {
    id: 'cra-brain-simulator-combination',
    name: 'Brain Simulator & Combination Replies (Water-Pipes Rebuttal)',
    tier: 'Advanced',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'Critics tried two more escapes: "What if the program simulates every actual Chinese neuron firing?" (Brain Simulator) or "What if we combine Robot + Systems + Brain Simulator?" Searle answered with a crazy image: a guy opening water-pipes and valves instead of neurons—same firing pattern, zero Chinese understanding.',
    definition:
      'Two classic replies to the CRA: (3) the *Brain Simulator Reply* (Berkeley/Minsky), modeling the exact sequence of neural firings at Chinese-speaker synapses rather than symbolic rules; and (4) the *Combination Reply*, uniting Systems + Robot + Brain Simulator; refuted by Searle via the *Water-Pipes* causal-powers counterexample.',
    intuitiveAnalogy:
      'Building a hydraulic machine of water pipes and valves that mimics every electrical spike of a stomach digesting pizza simulates the *math* of digestion—it still won\'t digest a single slice of pepperoni.',
    mechanism:
      'In the Brain Simulator Reply, the operator in the room pulls levers controlling an enormous network of water pipes arranged identically to a Chinese speaker\'s brain synapses. Searle argues: (a) the operator still understands zero Chinese, and (b) the water pipes lack the *actual neurobiological causal powers* of neurons (ion channels, neurotransmitters) needed to produce consciousness and intentionality—just simulating formal causal relations of synapses is as empty as simulating rainstorms. Against the Combination Reply, Searle concedes that *epistemologically* we might attribute intentionality to a combined robot-brain simulator only as long as we are ignorant of its inner non-biological mechanism; once we peek inside and see water pipes or silicon symbol-shufflers, genuine intrinsic intentionality vanishes.',
    nuanceAndEdgeCases:
      'Here Searle\'s position grows maximally vulnerable to *Chalmers\'s Dancing/Fading Qualia* (1995) and *Silicon Replacement* thought experiments: if you gradually replace each biological neuron with an identically input-output silicon microchip while the speaker stays awake, how could consciousness vanish without the speaker noticing? Searle bites the bullet or insists silicon either lacks the right electrochemical causal powers (causing zombie behavior or sudden cutoff) OR *has* equivalent causal powers—which moves us into the Many Mansions Reply.',
    argueAndTeachPlaybook:
      'Use the Brain Simulator Reply to expose Searle\'s deepest commitment: he isn\'t merely rejecting *GOFAI symbolic rules*; he is rejecting *connectionism and computational neuroscience* as constitutive of mind whenever they treat computation alone as sufficient.',
    researchFrontierGap:
      'Connects directly to whole-brain emulation / connectome simulation (2024–2026 Drosophila connectome simulations): does an exact biophysical connectome simulation *possess* cognition, or is it Searle\'s water-pipes?',
    linkedConceptIds: ['searle-biological-naturalism', 'cra-other-minds-many-mansions', 'churchland-luminous-room'],
    linkedSuiteIds: ['ai-foundations-semantics', 'neuro-reduction-mechanisms'],
    primarySource: 'John Searle, "Minds, Brains, and Programs", BBS 3 (1980), Replies 3 & 4; "Is the Brain\'s Mind a Computer Program?" (1990)',
    recallAnchor: 'Water-pipes mirroring synapses still lack biochemical causal powers—simulating digestion digests nothing.',
  },
  {
    id: 'cra-other-minds-many-mansions',
    name: 'Other Minds & Many Mansions Replies',
    tier: 'Advanced',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'The final two replies push Searle into a corner: "How do you even know *other humans* understand anything except by watching their behavior?" (Other Minds) and "Even if silicon programs don\'t think now, maybe future non-biological tech will!" (Many Mansions). Searle actually says YES to Many Mansions—as long as it\'s physics, not just software.',
    definition:
      'Replies 5 and 6 in Searle (1980): the *Other Minds Reply* charges Searle with inconsistency for trusting human behavioral attribution while denying machine attribution; the *Many Mansions Reply* urges that non-biological materials could in principle instantiate minds. Searle counters Other Minds via causal-mechanism inference and *accepts* Many Mansions—turning it into a defense against Strong AI.',
    intuitiveAnalogy:
      'We do not infer your friend has a beating heart purely from watching them walk; we infer it because they are made of the same flesh-and-blood biology we are. And acknowledging that artificial hearts can pump blood using titanium does not mean a *computer simulation* of a heart pumps blood.',
    mechanism:
      'Against the *Other Minds Reply*, Searle distinguishes *epistemology* (how we come to know) from *ontology* (what exists): cognitive science isn\'t behaviorism—we attribute minds to humans not by behavior alone, but because they share our neurobiological hardware. Against the *Many Mansions Reply*, Searle makes a decisive concession: "Could a machine think? Yes, precisely because *we* are machines (biological machines). Could a *man-made* non-biological machine think? Yes—provided it duplicates the *relevant physical causal powers* of brains, rather than merely instantiating an abstract formal computer program."',
    nuanceAndEdgeCases:
      'Many textbooks miss Searle\'s explicit concession on Many Mansions! Searle is *not* carbon chauvinist *in principle*—he allows Martian silicon or future non-carbon artifacts *could* think if their physical-chemical causal powers equal those of neurons. What he strictly denies is *computational sufficiency* (Strong AI): that *any* arbitrary physical substrate implementing the right formal program thereby thinks.',
    argueAndTeachPlaybook:
      'Surprise seminar audiences with Searle\'s actual words: "Could a machine think? My own view is that *only* a machine could think, and indeed only very special kinds of machines, namely brains and machines with equivalent causal powers."',
    researchFrontierGap:
      'Shapes 2024–2026 debates on AI moral status and consciousness indicators (Butlin, Long, Bengio et al. 2023): whether silicon neuromorphic or transformer substrates lack Searlean causal powers, or achieve functional equivalence.',
    linkedConceptIds: ['searle-biological-naturalism', 'strong-vs-weak-ai', 'syntax-semantics-divide'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-ethics-responsibility-welfare'],
    primarySource: 'John Searle, "Minds, Brains, and Programs", BBS 3 (1980), Replies 5 & 6',
    recallAnchor: 'Other Minds = epistemology vs. ontology; Many Mansions = silicon CAN think if physical causal powers match—NOT via software alone.',
  },
  {
    id: 'searle-biological-naturalism',
    name: 'Searle\'s Biological Naturalism',
    tier: 'Advanced',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'If Searle thinks dualists ("souls are magic") AND AI functionalists ("minds are just software") are both wrong, what is his own theory? He calls it Biological Naturalism: brains cause consciousness and meaning naturally through biochemistry, just like stomachs cause digestion.',
    definition:
      'John Searle\'s positive philosophy of mind (1980, 1983, 1992) holding that consciousness and intrinsic intentionality are real, irreducible, first-person ontological features of the biological world that are *causally produced by* lower-level neurobiological processes and *realized in* the brain as higher-level system features.',
    intuitiveAnalogy:
      'Liquidity of water isn\'t a ghostly substance added to H₂O molecules, nor is it an abstract computer program—it is a real higher-level physical property caused by hydrogen-bonding interactions among molecules.',
    mechanism:
      'Biological naturalism rejects both Cartesian substance dualism (denying minds are non-physical) and computational functionalism/eliminative materialism (denying minds reduce to third-person syntax or vanish). Searle characterizes the brain-mind relation as simultaneously *bottom-up causal* (micro-level synaptic/biochemical events cause macro-level mental states) and *constitutive realization* (mental states are higher-level features of the brain system itself). Because causation depends on *specific physical-chemical properties*, simulating those properties in abstract symbols no more produces consciousness than simulating stomach enzymes digests food.',
    nuanceAndEdgeCases:
      'Philosophers (Kim, Chalmers, Churchland) press a major tension in Searle\'s position: how can a higher-level property be *both* "causally produced by" neurons (suggesting temporal/distinct-event causation) *and* "realized in" the brain (suggesting synchronic constitution), while also avoiding epiphenomenalism under Kim\'s causal exclusion? Moreover, Searle never specifies *which* exact biochemical causal powers (glutamate? microtubules? EM fields?) separate brains from silicon.',
    argueAndTeachPlaybook:
      'Summarize Searle\'s enemy list clearly: (1) Dualism ("too spooky"), (2) Behaviorism/Eliminativism ("denies obvious conscious experience"), (3) Strong AI Functionalism ("confuses simulation with causal duplication").',
    researchFrontierGap:
      'In 2024–2026 consciousness science, biological naturalism aligns loosely with substrate-sensitive neurobiological theories (e.g., metabolic/biophysical theories, Aru/Koch/Tononi debates on biological vs. silicon IIT/GNWT) while remaining challenged by substrate-neutral computationalists.',
    linkedConceptIds: ['strong-vs-weak-ai', 'cra-other-minds-many-mansions', 'churchland-luminous-room'],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-metaphysics-dualism'],
    primarySource: 'John Searle, The Rediscovery of the Mind (1992), Chapters 1 & 9',
    recallAnchor: 'Brains cause minds like stomachs digest food: reject both dualist ghosts and software functionalism.',
  },
  {
    id: 'original-vs-derived-intentionality',
    name: 'Original, Derived & As-If Intentionality',
    tier: 'Intermediate',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'The ink squiggles "STOP" on a street sign only mean stop because human drivers attach that meaning to them (derived meaning). A thermometer "knows" it\'s cold only as a metaphor (as-if meaning). Only a conscious mind, says Searle, has original meaning built right in.',
    definition:
      'Searle\'s (1983, 1992) tripartite distinction among: *original (intrinsic) intentionality* (mind-independent aboutness possessed intrinsically by mental states like beliefs/desires), *derived intentionality* (meaning conferred upon conventional symbols, maps, or texts by minds), and *as-if intentionality* (purely metaphorical attribution of purpose or belief to non-mental mechanisms like thermostats or plants).',
    intuitiveAnalogy:
      'Moonlight vs. sunlight: the Sun radiates original light; the Moon only reflects derived light borrowed from the Sun; and saying "the metal wants to expand" is merely as-if poetry.',
    mechanism:
      'Searle uses this taxonomy to disarm claims that thermostats, calculators, or LLMs "understand" or "represent": printed English tokens, computer bitstrings, and neural-network outputs possess *at best* derived intentionality—they mean something *to us*, the human interpreters—and *as-if* intentionality when engineers talk anthropomorphically about "models believing or hallucinating." Without original intentionality grounded in conscious biological minds, computers harbor zero intrinsic semantics.',
    nuanceAndEdgeCases:
      'Daniel Dennett (*The Intentional Stance* 1987) mounts a radical inversion: *there is no magical "original intentionality"* at all! Even human mental intentionality is "derived" from mindless natural selection ("Mother Nature\'s design"), meaning the gap between human minds and well-engineered AI is a matter of degree and complexity, not a metaphysical gulf.',
    argueAndTeachPlaybook:
      'Always test any claim like "GPT knows Paris is in France" against this threefold split: Does it hold *original* belief, *derived* human-readable text, or *as-if* conversational appearance? Then contrast Searle\'s hierarchy with Dennett\'s evolutionary flattening.',
    researchFrontierGap:
      'Central to 2024–2026 debates on AI "hallucinations," "belief probing," and "AI welfare": if LLMs only ever have derived intentionality, can they literally "lie" or "deceive" (which seems to require genuine intentional states), or only emit misleading token distributions?',
    linkedConceptIds: ['searle-biological-naturalism', 'dennett-intuition-pump-intentional-stance', 'bender-koller-octopus-test'],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
    primarySource: 'John Searle, Intentionality (1983); The Rediscovery of the Mind (1992)',
    recallAnchor: 'Original = intrinsic mind; Derived = words/signs borrowed from minds; As-If = thermostat metaphor.',
  },
  {
    id: 'churchland-luminous-room',
    name: 'Churchlands\' Luminous Room Parity Argument',
    tier: 'Expert',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'To mock Searle\'s Chinese Room, Paul and Patricia Churchland invented the "Luminous Room": wave a bar magnet in a pitch-black room and you see zero light! Does that disprove Maxwell\'s theory that light is oscillating electromagnetism? No—your hand is just too slow to cross the scale threshold. Same mistake in Searle\'s room!',
    definition:
      'Paul and Patricia Churchland\'s (1990) analogical counterargument to the Chinese Room Argument, demonstrating that Searle\'s inference from "a person shuffling symbols doesn\'t produce understanding" to "computation cannot constitute understanding" has the exact same invalid logical form as arguing from "a person shaking a magnet in a dark room produces no light" to "electromagnetism cannot constitute light."',
    intuitiveAnalogy:
      'Looking at one tiny pixel on a monitor and concluding the screen cannot display a human face, or waving a magnet at 2 Hz and concluding electromagnetic waves cannot glow at 500 trillion Hz.',
    mechanism:
      'In their 1990 *Scientific American* response ("Could a Machine Think?"), the Churchlands isolate two flaws in Searle: (1) *Scale/Emergence Fallacy*—macro-level physical phenomena (luminosity at optical frequencies, or parallel semantic competence across billions of weighted synaptic activations) need not manifest to naive intuition in slow, low-bandwidth human-scale analogies; (2) *Architectural Mismatch*—Searle imagines *serial GOFAI rule-lookup* (one symbol at a time), ignoring massively parallel vector transformations across high-dimensional neural activation manifolds (vector-to-vector semantics) that resemble actual brain processing far more closely.',
    nuanceAndEdgeCases:
      'Searle\'s reply (1990, same *Scientific American* issue): The Luminous Room *disanalogy* fails because Maxwell\'s theory specifies *causal physical forces* (oscillating E and B fields) whose physical properties really *do* constitute light once frequency scales up—whereas formal syntax has *no* causal semantic force at any speed or parallelism! Speeding up zero semantics by a billion times still equals zero semantics.',
    argueAndTeachPlaybook:
      'Teach *both* sides of the 1990 *Scientific American* clash cleanly: Churchlands expose the *scale/serial-intuition bias* of the CRA; Searle fires back that *EM fields are physical causes while formal syntax is observer-relative abstraction*.',
    researchFrontierGap:
      'Directly anticipates modern LLM interpretability debates: do trillion-parameter parallel activation geometries cross a qualitative causal/representational threshold unavailable to serial rulebooks, or are they still syntactically implemented vector arithmetic?',
    linkedConceptIds: ['chinese-room-argument', 'cra-brain-simulator-combination', 'distributional-conceptual-role-semantics'],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-computation-dynamics'],
    primarySource: 'Paul M. & Patricia Smith Churchland, "Could a Machine Think?", Scientific American 262 (1990)',
    recallAnchor: 'Luminous Room: waving a magnet stays dark—yet light IS EM waves; slow symbol-shuffling hides parallel emergence.',
  },
  {
    id: 'dennett-intuition-pump-intentional-stance',
    name: 'Dennett\'s Intuition Pump Critique & Intentional Stance',
    tier: 'Advanced',
    subfield: 'chinese-room-intentionality',
    plainEnglishIntro:
      'Daniel Dennett says the Chinese Room isn\'t a real logical proof—it\'s an "intuition pump" that tricks your imagination by keeping the system cartoonishly simple while hiding the vast, layered control architecture that real understanding would require.',
    definition:
      'Daniel Dennett\'s critique (1980, 1991, 2013) diagnosing the Chinese Room as a misleading *intuition pump* that suppresses scale and architectural complexity, paired with his *Intentional Stance*—the thesis that genuine understanding is nothing over and above systematic behavioral predictability as a rational belief-desire agent.',
    intuitiveAnalogy:
      'Imagine saying "I put one drop of water in a thimble and no ocean tides appeared—therefore water cannot cause tides!" Focusing on a slow clerk obscures the massive parallel hierarchy required for real-time conversation.',
    mechanism:
      'Dennett raises three interlocking objections: (1) *Complexity Blindness*—if you genuinely imagine a rulebook capable of holding a real-time, creative, world-sensitive conversation in Chinese, it cannot be a passive lookup manual; it must instantiate an intricate hierarchy of self-monitoring subsystems, memory, and predictive models, in which *you* (the English clerk) are merely the CPU clock, not the understander; (2) *Rejection of "Intrinsic/Original" Mystique*—Dennett denies Searle\'s premise that human neurons possess a mysterious non-functional "causal power" of intrinsic intentionality; (3) *Boden\'s Procedural Semantics*—Margaret Boden (1988) adds that programs inside a computer aren\'t inert ink; they are *causally efficacious procedures* executing structured transformations linked to perception and action.',
    nuanceAndEdgeCases:
      'Criticized by Searle (and Ned Block) as *verificationism / neo-behaviorism*: the Intentional Stance makes understanding depend on *whether an external observer profitably predicts the system using belief/desire talk*, allowing Blockhead lookup tables or clever LLMs to count as intentional agents if treated instrumentally—a bullet Dennett largely bites with "real patterns" (1991).',
    argueAndTeachPlaybook:
      'Pair Dennett\'s critique with Boden\'s: "The clerk doesn\'t understand Chinese, *and no neuron in your Broca\'s area understands English either*—yet the organized computational system does."',
    researchFrontierGap:
      'Resurfaces sharply in 2024–2026 LLM discourse: cognitive scientists debate whether applying Dennett\'s Intentional Stance to ChatGPT/Claude ("it wants to be helpful," "it believes X") tracks real internal world-model patterns or is a dangerous anthropomorphic illusion.',
    linkedConceptIds: ['cra-systems-reply', 'original-vs-derived-intentionality', 'churchland-luminous-room'],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
    primarySource: 'Daniel Dennett, Commentary on Searle (BBS 1980); The Intentional Stance (1987); Intuition Pumps (2013)',
    recallAnchor: 'CRA is a misleading intuition pump: real-time intelligence demands vast virtual hierarchy, not a magic biological juice.',
  },

  // ================= SUBFIELD 3: symbol-grounding-physical-computation (9 added + 2 base = 11) =================
  {
    id: 'chinese-dictionary-circularity',
    name: 'Chinese-Chinese Dictionary Circularity',
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'Suppose you land in Beijing knowing zero Chinese, armed only with a Chinese-to-Chinese dictionary. You look up one squiggle and get five more squiggles you don\'t understand, which point to five more—forever! That endless merry-go-round is Stevan Harnad\'s Symbol Grounding Problem.',
    definition:
      'Stevan Harnad\'s (1990) foundational illustration of why purely symbolic systems lack intrinsic meaning: attempting to learn a first language exclusively from a monolingual dictionary of an unknown language yields an unbreakable definitional circle where symbols refer only to other meaningless symbols.',
    intuitiveAnalogy:
      'Trying to figure out what currency is worth by trading Monopoly bills exclusively for other Monopoly bills without ever touching real goods or services.',
    mechanism:
      'Formal symbol systems define tokens purely by syntactic rules and internal symbol-to-symbol mappings. Even if a dictionary captures 100% of relational connections among words (much like static word co-occurrence), any consistent permutation/relabeling leaves internal definitions intact—showing relational form underdetermines external reference. Grounding requires breaking out of the dictionary circle into *non-symbolic* sensorimotor contact with the physical world.',
    nuanceAndEdgeCases:
      'Notice the subtle contrast with *second-language* dictionaries: a Chinese-English dictionary works *only* because English symbols are already grounded in your prior sensory/bodily experience. Pure symbolic AI—and, critics argue, text-only LLMs—only ever possess an internal "dictionary" of tokens pointing to other tokens.',
    argueAndTeachPlaybook:
      'Use this 15-second thought experiment as the clearest entry point into *both* Symbol Grounding and the LLM Meaning Debate: "Ask yourself: Can you ever learn what \'zebra\' means solely from a dictionary written in an alien script?"',
    researchFrontierGap:
      'Modern semanticists (Piantadosi & Hill 2022) challenge Harnad\'s dictionary intuition by arguing that a giant relational graph of *real-world textual descriptions* has unique asymmetric structure (unlike a flat dictionary) that pins down conceptual roles—reigniting the circularity vs. structural-uniqueness debate.',
    linkedConceptIds: ['symbol-grounding-problem', 'iconic-categorical-symbolic-triad', 'bender-koller-octopus-test'],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
    primarySource: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
    recallAnchor: 'Chinese-to-Chinese dictionary = endless merry-go-round of symbols pointing only to symbols.',
  },
  {
    id: 'iconic-categorical-symbolic-triad',
    name: 'Harnad\'s Iconic, Categorical & Symbolic Triad',
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'How do we break out of the endless dictionary? Harnad says build three layers from the bottom up: first, raw sensory snapshots ("icons"); second, neural feature-detectors that sort snapshots into categories ("horse" vs. "zebra"); third, composable symbols anchored directly to those categories.',
    definition:
      'Stevan Harnad\'s (1990) hybrid connectionist-symbolic architecture solving the Symbol Grounding Problem via three representational tiers: (1) *Iconic* (analog, non-arbitrary sensory projections preserving physical contours), (2) *Categorical* (connectionist invariant detectors extracting category boundaries from icons), and (3) *Symbolic* (arbitrary combinatorial names grounded in categorical detectors).',
    intuitiveAnalogy:
      'First a camera captures raw light patches of stripes and hooves (Iconic); then a neural network learns to separate "horse" from "stripes" across lighting angles (Categorical); finally, language glues those two grounded categories into the symbolic rule "Zebra = Horse + Stripes" (Symbolic).',
    mechanism:
      'Pure symbolic systems fail grounding because their primitive atoms are arbitrary. Pure subsymbolic/connectionist networks handle messy sensory invariance well (iconic -> categorical) but struggle with systematic, recursive propositional compositionality (Fodor & Pylyshyn). Harnad unites both: connectionism grounds the *atomic vocabulary* from the bottom up via sensory invariants, and classical symbol manipulation composes those grounded atoms into higher-order propositions (e.g., "zebra") whose meaning is inherited without needing direct first-hand perception of every composite object!',
    nuanceAndEdgeCases:
      'Crucially, "grounded" does *not* require seeing every single named thing directly! Once "horse" and "stripes" are iconically/categorically grounded, you can learn "zebra = striped horse" purely symbolically—this is Harnad\'s *theft vs. honest toil* boundary: higher symbols can be inherited symbolically *only* if the base primitives are causally grounded.',
    argueAndTeachPlaybook:
      'Show how Harnad solves Fodor vs. Rumelhart AND symbol grounding in one hybrid stroke: "Connectionism builds the grounded bricks (icons + categories); Symbolic systems build the compositional cathedral."',
    researchFrontierGap:
      'Directly anticipates modern Vision-Language Models (CLIP, multimodal transformers) where continuous visual encoders (categorical/iconic) align with discrete token spaces (symbolic)—though critics ask whether passive image-caption alignment without active motor agency fully satisfies Harnad\'s causal loop.',
    linkedConceptIds: ['symbol-grounding-problem', 'chinese-dictionary-circularity', 'total-turing-test-t3'],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-computation-dynamics'],
    primarySource: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
    recallAnchor: 'Icons (analog sensory) → Categories (neural invariants) → Symbols (compositional rules) = Grounded hybrid.',
  },
  {
    id: 'putnam-searle-pancomputationalism',
    name: 'Putnam & Searle\'s Pancomputationalist Triviality Arguments',
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'Wait—what even makes a hunk of silicon a "computer" in the first place? Hilary Putnam and John Searle dropped a philosophical bomb: under naive definitions of computation, every open physical object—even a rock or the wall behind your desk—can be mapped to run *any* program, including WordStar!',
    definition:
      'Two famous triviality arguments—Hilary Putnam (1988 *Representation and Reality*, Appendix) and John Searle (1992 *The Rediscovery of the Mind*)—showing that if physical implementation requires merely a mapping between physical time-slices and abstract formal state transitions, then virtually every ordinary physical object implements every finite-state automaton (Putnam) or arbitrary computer program (Searle), rendering computationalism vacuous.',
    intuitiveAnalogy:
      'If you are allowed to draw arbitrary ink dots on any chaotic cloud and group them into "0" and "1" however you like after the fact, you can find the text of *Hamlet*—or Microsoft Word—inside every cloud.',
    mechanism:
      'Putnam proves mathematically that for any ordinary open physical system (like a rock) over a time interval [t0, tn] experiencing non-repeating microstates (thermal fluctuations, ambient EM radiation), we can partition its physical phase space into disjunctive equivalence classes labeled S1, S2, ... that map 1-to-1 onto *any* finite-state automaton\'s execution trace! Searle pushes the ontological punchline further: "The wall behind my back is right now implementing the WordStar program," because syntax/computation is *not an intrinsic physical property* of nature like mass or charge—it is strictly *observer-relative*, assigned by human interpreters.',
    nuanceAndEdgeCases:
      'Putnam\'s proof specifically targets *inputless* Finite-State Automata (FSAs) over a single actual historical run without counterfactual constraints! Once we require *input-output sensitivity* and *counterfactual reliability* (what the system *would* have done under unrealized inputs), the rock/wall construction breaks down—exactly the loophole exploited by Chalmers, Copeland, and Piccinini.',
    argueAndTeachPlaybook:
      'Never let anyone claim "everything is a computer" casually—use Putnam & Searle\'s triviality theorem as the *challenge* that any serious theory of physical computation (Chalmers, Piccinini) MUST defeat.',
    researchFrontierGap:
      'Re-emerges in 2023–2026 mechanistic interpretability debates ("circuit discovery" in LLMs): how do we distinguish *real causal computational circuits* in transformer weights from post-hoc Putnam-style projections onto arbitrary linear directions?',
    linkedConceptIds: ['chalmers-csa-implementation', 'piccinini-mechanistic-computation', 'syntax-semantics-divide'],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-computation-dynamics'],
    primarySource: 'Hilary Putnam, Representation and Reality (1988), Appendix; John Searle, Rediscovery of the Mind (1992), Ch. 9',
    recallAnchor: 'Naive state-mapping → Rock runs every FSA / Wall runs WordStar → Computation is trivial unless constrained.',
  },
  {
    id: 'chalmers-csa-implementation',
    name: 'Chalmers\'s CSA & Counterfactual Implementation Theory',
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'How do you stop rocks and walls from counting as computers? David Chalmers added two strict rules: first, don\'t just look at what the rock actually did—require reliable "what-if" counterfactuals across unrealized inputs; second, require internal sub-parts (like memory registers) to interact causally in lockstep with a Combinatorial-State Automaton.',
    definition:
      'David Chalmers\'s (1996, 2011) non-semantic, causal-counterfactual theory of physical implementation: a physical system implements a *Combinatorial-State Automaton (CSA)* iff there is a reliable mapping between internal physical subregions and formal component state vectors such that every abstract state-transition rule is backed by objective, law-like *counterfactual causal conditionals*.',
    intuitiveAnalogy:
      'A rock happens to bounce off a cliff along a path that matches one line of chess notation today—a real chess computer would respond reliably to *every possible move* you could have fed into its keyboard, thanks to structured physical switches.',
    mechanism:
      'Chalmers defeats Putnam and Searle in two steps: (1) *Counterfactual/Causal Constraint*—Putnam\'s disjunctive rock states only match the *actual* trajectory; they fail counterfactual reliability ("if input I2 had occurred, physical state S would reliably have transitioned to S\'"); (2) *Combinatorial Decomposition (CSA)*—real computers and brains aren\'t monolithic 1-variable FSAs; their states decompose into interacting sub-vectors (registers, neural assemblies). Requiring each physical subregion to causally mediate its corresponding formal component transition eliminates trivial gerrymandering while preserving *substrate neutrality* (silicon and brains can both implement the same CSA without appeal to observer semantics).',
    nuanceAndEdgeCases:
      'Chalmers (2011) argues that *CSA implementation* solves both the triviality problem and the foundation for cognitive science: mental properties supervene on *organizational invariance* (implementing the right fine-grained CSA). Critics like Piccinini (2015) object that Chalmers\'s account still risks being *too permissive* (e.g., complex weather systems or planetary orbits satisfy counterfactual CSA mappings without genuinely *computing*) because it omits *mechanistic teleology/function* and *medium-independence*.',
    argueAndTeachPlaybook:
      'Teach the exact progression cleanly: Putnam breaks *Simple Mapping* -> Chalmers rescues computation with *Counterfactuals + Combinatorial Structure (CSA)* -> Piccinini tightens further with *Functional Mechanism + Medium-Independence*.',
    researchFrontierGap:
      'Directly underpins 2024–2026 causal abstraction / interchange intervention theory (Geiger, Potts, Icard) in AI interpretability, which tests whether a neural network implements a high-level symbolic algorithm via *counterfactual causal interventions* on internal activations.',
    linkedConceptIds: ['putnam-searle-pancomputationalism', 'piccinini-mechanistic-computation', 'shagrir-semantic-individuation'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'David Chalmers, "Does a Rock Implement Every Finite-State Automaton?", Synthese 108 (1996); "A Computational Foundation for the Study of Cognition" (2011)',
    recallAnchor: 'Counterfactuals + Combinatorial Substates (CSA) kill Putnam\'s rock without needing human semantics.',
  },
  {
    id: 'medium-independent-vehicles',
    name: 'Medium-Independent Vehicles (Piccinini)',
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'A stomach cares deeply about physical stuff—hydrochloric acid and enzymes—whereas a logic gate only cares that Signal A is cleanly distinguishable from Signal B, whether carried by voltage, light pulses, or water pressure. Piccinini calls those carriers "medium-independent vehicles."',
    definition:
      'Gualtiero Piccinini\'s (2015) key criterion distinguishing physical computation from non-computational physical processes: computational vehicles are physical variables manipulated strictly according to *structural differences among degrees of freedom* (e.g., discrete digits or continuous signals) independently of the specific physical medium realizing them.',
    intuitiveAnalogy:
      'Morse code dots and dashes work identically whether tapped on a telegraph key, flashed with a mirror, or blinked with eyelids—only the *timing contrast* matters, not the physical medium.',
    mechanism:
      'Every physical mechanism manipulates concrete vehicles, yet *non-computational* mechanisms (combustion engines, kidneys, hurricanes) depend essentially on medium-specific physico-chemical properties (octane enthalpy, osmotic gradients, latent heat). By contrast, a *computational mechanism* is functionally organized to process *medium-independent vehicles* according to general rules sensitive purely to vehicle concatenation, state transitions, and structural differences. Crucially, medium-independence explains *multiple realizability* (same algorithm on vacuum tubes, CMOS silicon, or neural spike trains) without making computation observer-relative.',
    nuanceAndEdgeCases:
      'Careful! "Medium-independent" does *not* mean "immaterial" or "non-causal"—vehicles must always be realized in *some* physical medium (unlike abstract math). Nor does it require *digital* discreteness: Piccinini accommodates *analog* and *neural* computation so long as vehicles are manipulated according to abstract structural relations across degrees of freedom.',
    argueAndTeachPlaybook:
      'Use this contrast to solve two puzzles at once: Why is a brain/laptop a computer while a stomach/hurricane isn\'t? Because stomachs/hurricanes manipulate *medium-dependent* chemistry/thermodynamics, whereas computers manipulate *medium-independent vehicles*.',
    researchFrontierGap:
      'Crucial for 2024–2026 neuromorphic computing, biological computing, and optical/quantum AI: as hardware blurs analog physics (memristors, thermodynamic sampling) with digital matrix math, philosophers debate where medium-independence ends and medium-dependent physical simulation begins.',
    linkedConceptIds: ['piccinini-mechanistic-computation', 'chalmers-csa-implementation', 'putnam-searle-pancomputationalism'],
    linkedSuiteIds: ['ai-foundations-semantics', 'neuro-reduction-mechanisms'],
    primarySource: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (2015), Chapter 7',
    recallAnchor: 'Stomachs need acid (medium-dependent); Computers need distinguishable states (medium-independent vehicles).',
  },
  {
    id: 'shagrir-semantic-individuation',
    name: 'Shagrir\'s Semantic View of Physical Computation',
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'Can you really tell what a circuit is computing without knowing what its signals mean? Oron Shagrir points out that the exact same physical logic gate can be an AND gate or an OR gate depending solely on whether 5V stands for "True" or "False." Thus, computational identity sneaks semantics back in.',
    definition:
      'Oron Shagrir\'s (2001, 2022) and Mark Sprevak\'s (2010) semantic theory of physical computation, arguing against pure non-semantic mechanists (Piccinini, Chalmers) that individuating *which* mathematical function a physical system computes often requires *semantic interpretation* (content/representational mapping) rather than purely structural/mechanistic facts.',
    intuitiveAnalogy:
      'A single physical coin-flipping rule table behaves identically whether you read Heads=True/Tails=False (making it an AND gate) or Heads=False/Tails=True (making it an OR gate)—physics alone can\'t break the tie without semantics.',
    mechanism:
      'Consider a tri-state physical gate outputting High (10V) only if both inputs are High (10V), and Low (0V or 5V) otherwise—or a symmetric voltage gate mapping (5V,5V)→5V, (5V,0V)→0V, (0V,5V)→0V, (0V,0V)→0V. Under positive logic (5V=1/True, 0V=0/False) it computes **AND**; under negative logic (5V=0/False, 0V=1/True) the exact same silicon device computes **OR** (by De Morgan duality)! Shagrir\'s master case (the *simultaneity/tri-stable gate*): even mechanistic functional role cannot distinguish two equally useful abstract functions unless external *representational content* ("what the signals represent in the organism\'s environment") settles which computation the system is performing.',
    nuanceAndEdgeCases:
      'Piccinini (2015) replies vigorously that physical gates have *wide/narrow functional roles* determined by how they interface with internal decoders, displays, or downstream effectors (internal functional semantics/digits), so we only need *internal mechanistic context*—not external world-representing semantics! The debate remains razor-sharp because both agree rocks don\'t compute, yet disagree whether cognitive computation requires external intentionality ("no computation without representation"—Fodor) or purely mechanistic individuation.',
    argueAndTeachPlaybook:
      'Present the AND/OR voltage-duality puzzle in 30 seconds: "One physical chip, zero hardware changes—flip 5V=True to 5V=False and it flips from AND to OR. Now defend either Piccinini (internal circuit wiring fixes it) or Shagrir (representational mapping fixes it)."',
    researchFrontierGap:
      'Directly impacts AI mechanistic interpretability (2024–2026): when researchers interpret a transformer neuron as a "French-syntax detector" or "truth-direction," are they discovering Piccinini\'s intrinsic mechanistic computation or applying Shagrir-style semantic individuation relative to the training task?',
    linkedConceptIds: ['piccinini-mechanistic-computation', 'chalmers-csa-implementation', 'putnam-searle-pancomputationalism'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'Oron Shagrir, "Content, Computation and Externalism", Mind 110 (2001) & The Nature of Physical Computation (2022)',
    recallAnchor: 'AND vs. OR duality on one silicon gate: does physics + wiring fix computation (Piccinini) or semantics (Shagrir)?',
  },
  {
    id: 'bender-koller-octopus-test',
    name: 'Bender & Koller\'s Octopus Test (Form vs. Meaning)',
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'Two stranded islanders talk by undersea telegraph cable. A super-smart deep-sea octopus taps the cable, learns every statistical pattern of how humans reply, cuts one islander off, and imitates them flawlessly—until the surviving islander gets chased by a bear and asks how to build a catapult out of coconuts. The octopus has never seen a bear, rope, or coconut, so it fails.',
    definition:
      'Emily Bender and Alexander Koller\'s (2020) formal distinction between *linguistic form* (observables: strings, tokens, distributions) and *communicative meaning* (the relation between form and real-world communicative intent grounded in shared physical/social context), dramatized via the *Octopus Test* thought experiment targeting text-only Language Models.',
    intuitiveAnalogy:
      'An ultra-observant telegraph clerk memorizing which Morse-code sequences usually follow other Morse-code sequences without ever stepping outside to see the trains, storms, or emergencies the messages refer to.',
    mechanism:
      'Bender & Koller formalize meaning as a function mapping *(expression e, speaker communicative intent i) → understanding* within a shared world model. An LLM trained exclusively on text observes *only form e* (distributions p(w_t | w_<t)). Because communicative intent *i* lives outside pure text in shared physical/social situations, a purely distributional learner (like the octopus O) cannot in principle recover reference from form alone. While O easily simulates small-talk ("How was your day?"), once a novel grounded physical problem arises (building a bear-repelling catapult from sticks and coconuts), O\'s statistical form-matching breaks down because it lacks physical affordance knowledge.',
    nuanceAndEdgeCases:
      'Careful! Bender & Koller\'s claim is an *in-principle* claim about *training exclusively on form* (e.g., pure next-token prediction on ungrounded text). Critics immediately note two nuances: (1) real LLMs aren\'t pure octopuses once paired with RLHF human feedback, tool-use APIs, code execution, and multimodal image/video encoders; (2) text itself encodes vast second-hand causal descriptions ("coconuts are hard and heavy") that often *do* suffice to answer the bear-catapult prompt in practice—forcing defenders of Bender & Koller to distinguish *statistical regurgitation of human descriptions* from *first-person grounded understanding*.',
    argueAndTeachPlaybook:
      'Connect the Octopus Test seamlessly backward to Searle and Harnad: Bender & Koller modernize Searle\'s Chinese Room (text-only syntax) and Harnad\'s dictionary (form-only circularity) directly for the Transformer era.',
    researchFrontierGap:
      'At the heart of 2023–2026 NLP philosophy: multimodal Vision-Language Models and embodied robots are explicitly designed to break out of the "undersea cable," yet probes show models still rely heavily on textual priors over visual reality.',
    linkedConceptIds: ['chinese-dictionary-circularity', 'distributional-conceptual-role-semantics', 'symbol-grounding-problem'],
    linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
    primarySource: 'Emily M. Bender & Alexander Koller, "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data", ACL (2020)',
    recallAnchor: 'Form (e) ≠ Meaning (e ↔ communicative intent in world); the Octopus masters chitchat but lacks coconuts and bears.',
  },
  {
    id: 'distributional-conceptual-role-semantics',
    name: 'Distributional & Conceptual-Role Grounding (Piantadosi & Hill)',
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'Must you *see* red or *touch* a coconut to grasp real meaning? Steven Piantadosi, Felix Hill, and Ellie Pavlick push back against Bender & Koller: much of human meaning actually lives in the *geometry of relationships* between concepts (just like blind people richly understand color-wheel relationships)—and LLMs build remarkably accurate conceptual maps from text alone.',
    definition:
      'The theoretical rejoinder to form-only skepticism (Piantadosi & Hill 2022; Pavlick 2022, 2023; Sahlgren; Wittgensteinian/Sellarsian inferentialists) arguing that *conceptual-role semantics*—where meaning is constituted by systematic inferential, relational, and geometric structure within a vector space—captures substantive semantic content even without direct sensory transducers.',
    intuitiveAnalogy:
      'Giving someone a silent, unlabeled subway map of London and letting them trace every transfer, distance, and hub centrality: they still don\'t know what brick stations look like, yet their internal geometry encodes real relational facts about London\'s geography.',
    mechanism:
      'Drawing on Frege\'s *Sinn* (sense/mode of presentation) vs. *Bedeutung* (reference), Quine/Sellars holism, and vector-space embeddings, Piantadosi & Hill argue that Bender & Koller wrongly equate *all* meaning with *external sensory reference*. A model mapping concepts into continuous vector manifolds acquires *isomorphic relational structure* (e.g., cardinal directions, color-wheel topology, kinship trees, logical entailments). Blind humans lack visual transducers for "crimson" vs. "scarlet," yet grasp rich conceptual meaning via linguistic inferential roles; similarly, LLMs acquire genuine *structural/conceptual-role semantics* even if lacking sensory reference.',
    nuanceAndEdgeCases:
      'Philosophers point out a crucial asymmetry: blind humans *do* possess rich embodied sensory experience in touch, agency, emotion, and survival that anchors their linguistic network to the physical world (partial grounding), whereas a disembodied text LLM lacks *any* non-linguistic anchor—raising the question whether an *unanchored* conceptual map suffers from a "map-rotation / permutation" indeterminacy until linked to external world feedback.',
    argueAndTeachPlaybook:
      'Stage the live debate cleanly: Bender & Koller stand for *Reference/Embodied Pragmatics* ("Form alone is empty"); Piantadosi & Hill stand for *Conceptual-Role / Structural Geometry* ("Meaning IS structured relational role, and LLMs already compute real conceptual structure").',
    researchFrontierGap:
      'Empirical 2023–2026 studies (Abdou et al., Patel & Pavlick 2022, Li et al. 2023) demonstrate surprising alignment between LLM internal vector geometries and human perceptual color/spatial spaces, fueling debate over how much world structure leaks into pure text statistics.',
    linkedConceptIds: ['bender-koller-octopus-test', 'structural-isomorphism-world-models', 'symbol-grounding-problem'],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-architecture-concepts'],
    primarySource: 'Steven T. Piantadosi & Felix Hill, "Meaning without reference in large language models", NeurIPS Workshop / arXiv:2208.02957 (2022)',
    recallAnchor: 'Sense/Inferential-role vs. Reference: relational vector geometry captures real conceptual structure without eyes.',
  },
  {
    id: 'structural-isomorphism-world-models',
    name: 'World-Model Emergence & Structural Isomorphism (Othello-GPT & Pavlick)',
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    plainEnglishIntro:
      'Critics once said LLMs were just "stochastic parrots" memorizing next words with zero mental picture of reality. Then researchers trained a transformer only on lists of Othello game moves—no board pictures!—and probed inside its brain to find it had spontaneously built an explicit internal 8×8 board map.',
    definition:
      'Empirical and philosophical research (Li et al. 2023 *Othello-GPT*; Nanda et al. 2023; Gurnee & Tegmark 2023; Pavlick 2023) showing that next-token predictors trained solely on sequential symbolic logs spontaneously construct *linearly decodable, causally efficacious internal state representations* ("world models") isomorphic to underlying spatial, temporal, or game-state reality.',
    intuitiveAnalogy:
      'Listening to someone read chess move transcripts ("e4, e5, Nf3...") over the radio for thousands of games until your brain automatically builds a mental 8×8 board to track where every piece stands—because tracking the hidden board is the simplest way to predict legal next moves.',
    mechanism:
      'In Li et al. (2023) and Nanda et al. (2023), a small GPT trained *only* on legal Othello move sequences (like "C4 D3...") with zero board diagrams learned to predict legal moves with >99% accuracy. Using linear probes and *causal activation interventions* (flipping a single hidden vector dimension corresponding to "square D4 is white vs. black"), researchers caused the model to update its subsequent move predictions consistently with the altered board state—proving the internal world model wasn\'t merely correlated, but *causally used* in computation (satisfying Chalmers\'s CSA criteria). Similar linear space/time maps were found in Llama-2 (Gurnee & Tegmark 2023).',
    nuanceAndEdgeCases:
      'Does a causal internal Othello board refute Searle and Bender & Koller? Carefully separate two claims: (1) *Against "mere surface n-gram parrot"*: Yes! Next-token prediction under capacity constraints discovers compact *causal world-state abstractions* rather than memorizing flat surface strings. (2) *Against Strong AI / Intrinsic Intentionality*: Searleans reply that a causal internal 8×8 linear map is still *derived/functional representation*, not conscious phenomenology; and Pavlick (2023) cautions that LLM world models remain brittle, context-fragile, and ungrounded in physical sensorimotor intervention unless paired with embodied/agentic loops.',
    argueAndTeachPlaybook:
      'Use Othello-GPT to destroy the lazy slogan "next-token prediction can *only* memorize surface statistics": compressing predictive sequences forces transformers to reconstruct the *hidden generative world state*—though how far this scales to messy open-world physics remains live.',
    researchFrontierGap:
      'A premier 2024–2026 frontier: scaling causal probing (sparse autoencoders, linear representation hypothesis) to test whether frontier models maintain unified world models or fragmented "bags of heuristics" (Vafa et al. 2024 on taxi/navigation models failing minor detours despite high probe accuracy).',
    linkedConceptIds: ['distributional-conceptual-role-semantics', 'bender-koller-octopus-test', 'chalmers-csa-implementation'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'Ellie Pavlick, "Symbols and grounding in large language models", Phil. Trans. R. Soc. A 381 (2023); Kenneth Li et al., "Emergent World Representations" (ICLR 2023)',
    recallAnchor: 'Trained only on move text, Othello-GPT built a causally active 8×8 board—compressing form recovers hidden state.',
  },
];
