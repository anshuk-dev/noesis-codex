import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-operational-ai-benchmarks',
    title: 'From Turing\'s Imitation Game to ARC-AGI & LLM Test Collapse',
    subfield: 'turing-test-intelligence',
    arcSummary:
      'Traces how AI\'s flagship behavioral intelligence test evolved from Turing\'s 1950 conversational benchmark through anti-behaviorist refutations (Blockhead), adversarial commonsense pairs (Winograd), benchmark saturation, and Chollet\'s skill-acquisition efficiency metric.',
    synthesisTakeaway:
      'Operational intelligence testing shifted across 75 years from "Can it mimic human text?" to "Can it synthesize novel rules from minimal priors without pretraining memorization?"',
    linkedConceptIds: [
      'imitation-game',
      'blockhead-lookup-counterexample',
      'winograd-schema-challenge',
      'benchmark-saturation-shortcuts',
      'chollet-measure-of-intelligence',
      'arc-agi-generalization-gap',
      'llm-turing-collapse',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Operational Replacement',
        thinkerOrText: 'Alan Turing (1950), "Computing Machinery and Intelligence"',
        claim:
          'Replace the ambiguous question "Can machines think?" with an empirical three-party text-only Imitation Game.',
        transitionWhy:
          'Prompted philosophers to ask whether passing a bounded conversation test is *sufficient* for real cognition.',
      },
      {
        stepNumber: 2,
        label: 'Lookup-Table Counterexample',
        thinkerOrText: 'Ned Block (1981), "Psychologism and Behaviorism"',
        claim:
          'A brute-force branching lookup tree (Blockhead) could pass any finite N-turn Turing Test with zero intelligence.',
        transitionWhy:
          'Demonstrated that internal causal processing—not mere input-output equivalence—matters for intelligence.',
      },
      {
        stepNumber: 3,
        label: 'Google-Proof Commonsense',
        thinkerOrText: 'Hector Levesque et al. (2012), "The Winograd Schema Challenge"',
        claim:
          'Minimal-pair pronoun flips isolate real-world causal reasoning from surface n-gram mimicry.',
        transitionWhy:
          'Deep transformers quickly saturated crowdsourced Winograd variants (WinoGrande) via dataset shortcuts and scale.',
      },
      {
        stepNumber: 4,
        label: 'Skill vs. Generalization Efficiency',
        thinkerOrText: 'François Chollet (2019), "On the Measure of Intelligence" (ARC-AGI)',
        claim:
          'Intelligence is skill-acquisition efficiency relative to fixed Core Knowledge priors and minimal experience, not static memorized skill.',
        transitionWhy:
          'Reinforced by 2024–2025 empirical Turing Test collapses (Jones & Bergen), proving conversational mimicry no longer discriminates AGI.',
      },
    ],
  },
  {
    id: 'chain-cra-dialectic',
    title: 'The Chinese Room Dialectic: Replies, Internalization & Biological Naturalism',
    subfield: 'chinese-room-intentionality',
    arcSummary:
      'Maps the classic adversarial exchange between Searle\'s 1980 Chinese Room Argument, the Berkeley/Yale replies, Searle\'s memorization and water-pipe counters, and system-level neurophilosophical rejoinders.',
    synthesisTakeaway:
      'The Chinese Room debate pivots on whether semantic intentionality is an emergent virtual-system property (Dennett/Systems) or a causal product of specific physical biochemistry (Searle).',
    linkedConceptIds: [
      'chinese-room-argument',
      'cra-systems-reply',
      'cra-robot-reply',
      'cra-brain-simulator-combination',
      'cra-other-minds-many-mansions',
      'searle-biological-naturalism',
      'churchland-luminous-room',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Syntax Insufficient for Semantics',
        thinkerOrText: 'John Searle (1980), "Minds, Brains, and Programs"',
        claim:
          'A non-Chinese speaker following an English rulebook passes the Chinese Turing Test without understanding Chinese, refuting Strong AI.',
        transitionWhy:
          'Triggered immediate objections locating comprehension either in the whole system or in robotic environmental coupling.',
      },
      {
        stepNumber: 2,
        label: 'Systems & Robot Escapes',
        thinkerOrText: 'Berkeley Systems Reply & Yale Robot Reply (1980)',
        claim:
          'Understanding belongs either to the total room-system or to an embodied robot causally interacting with referents.',
        transitionWhy:
          'Searle countered by internalizing the rulebook in an open field and placing the clerk inside the robot skull.',
      },
      {
        stepNumber: 3,
        label: 'Water-Pipes & Many Mansions',
        thinkerOrText: 'Searle (1980, 1992), Biological Naturalism',
        claim:
          'Even synapse-simulating water pipes lack biochemical causal powers; artificial minds require equivalent physical causal powers, not mere software.',
        transitionWhy:
          'Provoked Churchlands and Dennett to diagnose the CRA as a scale-fallacy intuition pump masking parallel architecture.',
      },
      {
        stepNumber: 4,
        label: 'Scale & Virtual-Mind Rejoinders',
        thinkerOrText: 'Churchland & Churchland (1990); Dennett (1991); Copeland (2002)',
        claim:
          'Slow serial paper-shuffling conceals macro-emergent parallel vector semantics (Luminous Room) and virtual-machine subjects.',
        transitionWhy:
          'Left open the 2024–2026 empirical question of whether deep transformer activation circuits realize genuine functional semantics.',
      },
    ],
  },
  {
    id: 'chain-grounding-to-llm-meaning',
    title: 'From Harnad\'s Symbol Grounding to the LLM Meaning Debate',
    subfield: 'symbol-grounding-physical-computation',
    arcSummary:
      'Connects classical 1990 symbol grounding anxieties over dictionary circularity directly to the 2020–2026 clash over whether unembodied large language models grasp meaning or merely manipulate linguistic form.',
    synthesisTakeaway:
      'Whether LLMs "understand" depends on whether meaning requires direct sensorimotor world anchoring (Harnad, Bender & Koller) or structured conceptual-role isomorphism (Piantadosi & Hill, Pavlick).',
    linkedConceptIds: [
      'symbol-grounding-problem',
      'chinese-dictionary-circularity',
      'iconic-categorical-symbolic-triad',
      'bender-koller-octopus-test',
      'distributional-conceptual-role-semantics',
      'structural-isomorphism-world-models',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Unbreakable Dictionary Circle',
        thinkerOrText: 'Stevan Harnad (1990), "The Symbol Grounding Problem"',
        claim:
          'Purely symbolic definitions circle endlessly from meaningless token to meaningless token like a Chinese-to-Chinese dictionary.',
        transitionWhy:
          'Motivated a bottom-up hybrid architecture anchoring symbols in sensory transducers.',
      },
      {
        stepNumber: 2,
        label: 'Iconic-Categorical Hybrid Solution',
        thinkerOrText: 'Harnad (1990) & Total Turing Test (1989)',
        claim:
          'Analog iconic projections feed learned categorical feature-detectors, grounding atomic symbols prior to compositional combination.',
        transitionWhy:
          'Created an immediate puzzle when 2020s text-only LLMs showed striking semantic fluency without eyes or hands.',
      },
      {
        stepNumber: 3,
        label: 'The Octopus Form-Only Critique',
        thinkerOrText: 'Emily Bender & Alexander Koller (2020), "Climbing towards NLU"',
        claim:
          'Training strictly on textual form (e) cannot recover communicative intent (i) anchored in real-world objects (coconuts, bears).',
        transitionWhy:
          'Challenged by cognitive scientists emphasizing structural conceptual roles and emergent world representations.',
      },
      {
        stepNumber: 4,
        label: 'Conceptual Geometry & Emergent World Models',
        thinkerOrText: 'Piantadosi & Hill (2022); Pavlick (2023); Li et al. (2023)',
        claim:
          'Transformers compress sequential predictions into isomorphic conceptual spaces and causal state maps (e.g., Othello-GPT) capturing genuine structural meaning.',
        transitionWhy:
          'Sets the 2024–2026 frontier: testing whether multimodal/tool-using agents bridge structural isomorphism to robust real-world reference.',
      },
    ],
  },
  {
    id: 'chain-physical-computation-theories',
    title: 'Defeating Pancomputationalism: From Mapping to Mechanisms',
    subfield: 'symbol-grounding-physical-computation',
    arcSummary:
      'Traces how philosophers of computation rescued the statement "The brain/AI implements program P" from triviality ("every rock runs every program").',
    synthesisTakeaway:
      'Non-trivial physical computation requires counterfactual causal structure (Chalmers) plus functional mechanistic organization over medium-independent vehicles (Piccinini).',
    linkedConceptIds: [
      'putnam-searle-pancomputationalism',
      'chalmers-csa-implementation',
      'piccinini-mechanistic-computation',
      'medium-independent-vehicles',
      'shagrir-semantic-individuation',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Triviality Crisis',
        thinkerOrText: 'Hilary Putnam (1988) & John Searle (1992)',
        claim:
          'Simple mapping definitions allow any open physical object (rock, office wall) to realize every finite automaton or WordStar.',
        transitionWhy:
          'Threatened to empty computational theories of mind of all empirical content unless stricter implementation conditions held.',
      },
      {
        stepNumber: 2,
        label: 'Counterfactual Combinatorial Automata',
        thinkerOrText: 'David Chalmers (1996, 2011)',
        claim:
          'Implementation demands structured physical subregions mirroring a CSA and obeying law-like counterfactual causal transitions.',
        transitionWhy:
          'Stopped static rocks from computing, yet critics noted complex non-computational physical systems (weather) still satisfied CSA mappings.',
      },
      {
        stepNumber: 3,
        label: 'Mechanistic Medium-Independence',
        thinkerOrText: 'Gualtiero Piccinini (2015), Physical Computation',
        claim:
          'Genuine computation occurs only in functional mechanisms whose teleological function is manipulating medium-independent vehicles via formal rules.',
        transitionWhy:
          'Excluded hurricanes and stomachs objectively without making computation observer-relative.',
      },
      {
        stepNumber: 4,
        label: 'The Semantic Individuation Challenge',
        thinkerOrText: 'Oron Shagrir (2001, 2022) & Mark Sprevak (2010)',
        claim:
          'Because identical voltage circuits can implement AND or OR under inverted truth assignments, computational identity may still require semantic content.',
        transitionWhy:
          'Frames contemporary debates on whether mechanistic interpretability discovers objective circuits or projects observer semantics.',
      },
    ],
  },
  {
    id: 'chain-anti-behaviorism-arc',
    title: 'Why Behavioral Indistinguishability Fails: Blockhead to Shortcut Learning',
    subfield: 'turing-test-intelligence',
    arcSummary:
      'Shows the deep structural continuity between Ned Block\'s 1981 philosophical lookup-table argument and 2020s empirical machine-learning findings on shortcut learning and corpus memorization.',
    synthesisTakeaway:
      'Both Blockhead and over-parameterized memorization achieve target input-output accuracy via computationally shallow mechanisms that shatter outside the seen distribution.',
    linkedConceptIds: [
      'imitation-game',
      'blockhead-lookup-counterexample',
      'benchmark-saturation-shortcuts',
      'chollet-measure-of-intelligence',
      'llm-turing-collapse',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Behaviorist Sufficiency Thesis',
        thinkerOrText: 'Alan Turing (1950) / Logical Behaviorism',
        claim:
          'Indistinguishable input-output conversational performance provides the operational standard for attributing intelligence.',
        transitionWhy:
          'Left open whether the *way* outputs are produced internally constrains attribution.',
      },
      {
        stepNumber: 2,
        label: 'Philosophical Refutation via Tree Lookup',
        thinkerOrText: 'Ned Block (1981), "Psychologism and Behaviorism"',
        claim:
          'A precomputed tree of bounded conversations exhibits zero cognitive sensitivity despite matching a human\'s exact Turing performance.',
        transitionWhy:
          'Originally dismissed by engineers as physically impossible—until internet-scale memorization resurrected a statistical cousin.',
      },
      {
        stepNumber: 3,
        label: 'Empirical Shortcut & Memorization',
        thinkerOrText: 'Geirhos et al. (2020); Sakaguchi et al. (2019)',
        claim:
          'Deep neural nets solve benchmark inputs via spurious correlations and verbatim training leakage rather than causal rules.',
        transitionWhy:
          'Demonstrated Blockhead\'s core moral practically: high benchmark pass rates underdetermine internal algorithm.',
      },
      {
        stepNumber: 4,
        label: 'Process & Generalization Testing',
        thinkerOrText: 'Chollet (2019); Jones & Bergen (2025)',
        claim:
          'After LLMs pass human conversational Turing tests, evaluation shifts to low-prior rule induction (ARC-AGI) and causal mechanistic probing.',
        transitionWhy:
          'Unites philosophical psychologism directly with modern AI evaluation science.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-blockhead',
    title: 'Ned Block\'s Blockhead Counterexample to Behaviorist AI',
    subfield: 'turing-test-intelligence',
    proponent: 'Ned Block',
    sourceWork: '"Psychologism and Behaviorism", Philosophical Review 90 (1981)',
    premises: [
      'P1: Any finite Turing Test of fixed duration (e.g., one hour at typing speed) admits only a finite number of typographically distinct conversational strings.',
      'P2: One can in principle store a complete branching lookup tree of sensible human responses to every bounded conversation history (the "Blockhead" / Aunt Bertha machine).',
      'P3: Blockhead passes any bounded Turing Test with the exact same behavioral success rate as an intelligent human.',
      'P4: Yet Blockhead performs zero reasoning, semantic inference, or flexible cognitive processing—it merely executes a giant fixed table lookup.',
    ],
    bridgeRule:
      'Sufficiency Falsification: If X satisfies criterion C while clearly lacking property P, then C is not logically or nomologically sufficient for P.',
    conclusion:
      'Passing the Turing Test (or any purely behavioral input-output criterion) is not sufficient for intelligence; intelligence requires psychologism (specific internal causal-computational organization).',
    steelmanVersion:
      'Even if we dismiss combinatorial explosion as physically impossible in our universe, the conceptual modal possibility of Blockhead proves that *intelligence* names an internal causal-structural capacity, not a bare surface input-output mapping.',
    classicObjection:
      'Pragmatic/Dennettian Reply: Constructing a 10^(1000)-node lookup tree is physically impossible across the observable cosmos; any *physically realizable* machine passing an open-ended Turing Test must compress world knowledge into genuine cognitive machinery.',
    counterReply:
      'Block grants physical intractability for astronomical trees, yet replies: (1) conceptually, "what makes an entity intelligent" cannot simply be "behaving nicely + cosmic storage impossibility," and (2) massive pre-trained statistical memorization shows partial real-world approximation to shallow lookup shortcuts.',
    seminarDebateMove:
      'Ask: "If we took a real human brain\'s exact behavior and froze a finite conversation branch into an enormous ROM chip, would the chip be intelligent?" If no, pure behaviorism collapses.',
    teachingAnalogy:
      'A pocket cheat-sheet containing every answer to one specific multiple-choice exam passes the test identically to a genius student—yet reveals zero comprehension.',
  },
  {
    id: 'arg-godel-lucas-penrose',
    title: 'The Lucas–Penrose Gödelian Anti-Mechanist Argument',
    subfield: 'turing-test-intelligence',
    proponent: 'J.R. Lucas & Roger Penrose',
    sourceWork: 'Lucas (1961); Penrose, The Emperor\'s New Mind (1989) & Shadows of the Mind (1994)',
    premises: [
      'P1: Assume for reductio that human mathematical mind M is computationally equivalent to a sound, consistent formal system (Turing machine) F.',
      'P2: By Gödel\'s First Incompleteness Theorem, if F is consistent and sufficiently strong for arithmetic, there exists a true arithmetic sentence G(F) unprovable inside F.',
      'P3: Reflecting on F\'s construction and soundness, a human mathematician M can recognize that G(F) is true.',
      'P4: Therefore M proves/knows a truth that F cannot prove—contradicting M ≡ F.',
    ],
    bridgeRule:
      'Reductio ad Absurdum via Diagonalization: M knows G(F) while F does not, so M cannot be identical to F.',
    conclusion:
      'No consistent formal computational system (Turing machine) can capture human mathematical understanding; cognition involves non-computable processes.',
    steelmanVersion:
      'Penrose (1994) strengthens P3 by focusing on *idealized human mathematical consensus* rather than an individual fallible mind, avoiding Turing\'s quick "humans make mistakes" objection.',
    classicObjection:
      'Putnam (1960), Boolos, & Chalmers (1995) Consistency Dilemma: Step P3 succeeds *only if* M already knows F is consistent (or sound). By Gödel\'s Second Theorem, F cannot prove Con(F), and for any complex brain-equivalent F, humans have no non-circular way to verify F is consistent or even identify which F they are!',
    counterReply:
      'Penrose appeals to unformalizable mathematical insight into soundness; critics note this simply assumes human mathematical certainty transcends formal consistency checks—begging the very question at issue.',
    seminarDebateMove:
      'Write on the board: "F proves: Con(F) → G(F). Wait—F ALREADY proves the conditional! What neither F nor Lucas gets for free is Con(F) itself!"',
    teachingAnalogy:
      'Bragging you can beat any locked safe without realizing you only know the combination *if* you first prove the safe isn\'t jammed—which is the hardest part.',
  },
  {
    id: 'arg-chollet-intelligence',
    title: 'Chollet\'s Skill-Acquisition Efficiency Critique of Static AI Benchmarks',
    subfield: 'turing-test-intelligence',
    proponent: 'François Chollet',
    sourceWork: '"On the Measure of Intelligence", arXiv:1911.01547 (2019)',
    premises: [
      'P1: High static task performance can be bought either via high *generalization efficiency* or via unlimited task-specific *priors* and *training experience* (memorization/overfitting).',
      'P2: Standard AI benchmarks (chess engines, ImageNet, static LLM exams) measure raw output skill S without normalizing for the priors P and experience E expended.',
      'P3: A system whose competence collapses on tiny unseen rule shifts exhibits crystallized task-specific skill rather than general intelligence.',
      'P4: Fair measurement of intelligence must fix priors (human Core Knowledge) and evaluate rate of novel skill acquisition from minimal examples (ARC-AGI).',
    ],
    bridgeRule:
      'Construct Validity Normalization: True Intelligence = Skill-Acquisition Efficiency / (Priors + Experience).',
    conclusion:
      'Current benchmark-saturating systems display massive crystallized skill inflated by internet-scale experience rather than human-like fluid intelligence.',
    steelmanVersion:
      'Chollet does not deny that scaled pretraining yields real economic utility; his claim is strictly conceptual and psychometric—confusing *bought skill* with *general intelligence* breaks scientific progress toward adaptable AGI.',
    classicObjection:
      'Scaling/Bitter Lesson Reply (Sutton / LLM scaling proponents): Separating "pretraining experience" from "test-time intelligence" is artificial; biological evolution itself baked huge priors into the human genome over 500 million years, so pretraining is just computational evolution.',
    counterReply:
      'Chollet explicitly incorporates evolutionary priors as *Core Knowledge*—and notes that even controlling for evolutionary priors, a human child generalizes a brand-new ARC rule in 30 seconds whereas an LLM pretrained on the entire internet often fails without massive test-time search.',
    seminarDebateMove:
      'Ask: "If I hardcode 10 billion chess endgame tables into a toaster, did its *intelligence* go up, or only its *lookup memory*?"',
    teachingAnalogy:
      'Judges rating swimmers shouldn\'t ignore whether one athlete swam upstream without fins while another rode a nuclear submarine.',
  },
  {
    id: 'arg-churchland-luminous-room',
    title: 'Churchlands\' Luminous Room Parity Refutation of the CRA',
    subfield: 'chinese-room-intentionality',
    proponent: 'Paul M. & Patricia Smith Churchland',
    sourceWork: '"Could a Machine Think?", Scientific American 262 (1990)',
    premises: [
      'P1: Maxwell\'s classical theory holds that visible light consists of oscillating electromagnetic waves.',
      'P2: Suppose a skeptic waves a bar magnet up and down inside a dark room, sees zero visible glow, and concludes: "Oscillating EM forces are neither constitutive of nor sufficient for light!"',
      'P3: That "Luminous Room" inference is blatantly fallacious because it ignores frequency scale, threshold emergence, and micro-to-macro physical mismatch.',
      'P4: Searle\'s Chinese Room uses the exact same inferential template: observing no understanding from one man slowly flipping serial paper rules, and concluding computation cannot constitute semantics.',
    ],
    bridgeRule:
      'Parity of Reasoning (Logical Counterexample): An argument form that yields an absurd falsehood in an established physics case cannot be deductively valid in the philosophy of mind case.',
    conclusion:
      'The Chinese Room Argument fails to refute computational semantics; it exploits scale blindness and serial-symbol caricature against massively parallel neural computation.',
    steelmanVersion:
      'Even if biological brains differ from standard silicon laptops, the CRA cannot rule out parallel connectionist vector-space semantics simply by asking whether a human clerk feels enlightened while looking up tokens.',
    classicObjection:
      'Searle\'s Counter (1990): The analogy breaks down on *causal reality*. Waving a magnet really *does* create real physical electromagnetic waves (just at 2 Hz instead of 10^14 Hz), which physically cause light at optical frequency. By contrast, formal syntax is *not* a physical causal force at all—multiplying zero causal semantics by 10^14 still equals zero.',
    counterReply:
      'Churchlands reply that Searle begs the question by defining neural/vector processing as "mere formal syntax" rather than physical state-space transformations causally coupled to the world and body.',
    seminarDebateMove:
      'Put the two rooms side by side: "Chinese Room (slow rulebook) vs. Luminous Room (slow bar magnet). Where exactly does the parallel break—speed, or physical causation?"',
    teachingAnalogy:
      'Concluding that a single violin string oscillating once every five seconds proves music cannot exist.',
  },
  {
    id: 'arg-searle-biological-naturalism-inference',
    title: 'Searle\'s Deductive Case for Biological Naturalism',
    subfield: 'chinese-room-intentionality',
    proponent: 'John R. Searle',
    sourceWork: '"Is the Brain\'s Mind a Computer Program?", Scientific American 262 (1990); Rediscovery of the Mind (1992)',
    premises: [
      'P1 (Axiom 1): Computer programs are purely formal (syntactic), defined entirely in terms of symbol manipulation.',
      'P2 (Axiom 2): Human minds have mental contents (semantics) and subjective consciousness.',
      'P3 (Axiom 3): Syntax by itself is neither constitutive of nor sufficient for semantics (established by the Chinese Room).',
      'P4 (Axiom 4): Brains cause minds via specific neurobiological causal powers, and any other system capable of causing minds must possess equivalent causal powers.',
    ],
    bridgeRule:
      'Elimination + Causal Sufficiency: Computationalism fails via P1–P3; Dualism fails via empirical neurobiology (P4).',
    conclusion:
      'Strong AI is false; minds are natural higher-level biological features caused by and realized in neural hardware (and only hardware with equivalent causal powers, not mere software).',
    steelmanVersion:
      'Searle preserves scientific naturalism (no Cartesian souls!) while defending the commonsense reality of first-person meaning and consciousness against eliminativists and pure functionalists.',
    classicObjection:
      'Chalmers\'s Fading/Dancing Qualia & Kim\'s Exclusion Dilemma: If neuron-by-neuron silicon replacement preserves all input-output behavior while allegedly erasing qualia (per Searle\'s biochemical requirement), the subject\'s experience would fade without them noticing or reporting any change—splitting consciousness from functional cognition absurdly.',
    counterReply:
      'Searle replies that either silicon replicates the relevant causal powers (Many Mansions—so qualia stay!) or fails to replicate synaptic behavior (making the subject paralyzed/zombie-like externally too). Critics respond this leaves "causal powers" frustratingly unspecified.',
    seminarDebateMove:
      'Ask: "Suppose silicon microchips replicate every ion-channel voltage response of your neurons. Under Axiom 4, does Searle say you stay conscious or go dark?" (Wait for them to realize Axiom 4 actually allows silicon *if* causal powers match!)',
    teachingAnalogy:
      'You can write a brilliant Fortran simulation of photosynthesis all day, yet no plant inside your laptop will ever produce a single molecule of sugar—simulation ≠ causal duplication.',
  },
  {
    id: 'arg-putnam-triviality',
    title: 'Putnam\'s Rock Pancomputationalism Proof',
    subfield: 'symbol-grounding-physical-computation',
    proponent: 'Hilary Putnam',
    sourceWork: 'Representation and Reality (1988), Appendix',
    premises: [
      'P1: Under the Simple Mapping Account, physical system P implements finite-state automaton A iff there is a mapping from P\'s physical states at times t0..tn onto A\'s formal states preserving A\'s state transitions.',
      'P2: By basic physics (Principle of Continuity & Non-cyclicality of open thermodynamic systems), any ordinary rock undergoes distinct, non-repeating physical microstates m0..mn over any interval [t0, tn].',
      'P3: For any inputless FSA execution trace s0 → s1 → ... → sn, we can define abstract physical macrostates S_k as arbitrary disjunctive unions of the rock\'s microstates {m_i} occurring when A is in s_k.',
      'P4: Under this disjunctive partition, the rock\'s microstate evolution maps 1-to-1 onto A\'s transitions.',
    ],
    bridgeRule:
      'Set-Theoretic Partition Construction: Any sequence of distinct physical microstates can be arbitrarily grouped to mirror any finite formal sequence.',
    conclusion:
      'Under naive mapping definitions, every ordinary open physical system implements every finite-state automaton—rendering "the mind is a computer" vacuously trivial.',
    steelmanVersion:
      'Putnam used this theorem to recant his own 1960s Machine Functionalism, showing that computational individuation cannot be grounded purely in bare physical phase-space mappings.',
    classicObjection:
      'Chalmers (1996) & Copeland (1996): Real computation isn\'t an inputless single historical trace! Adding *counterfactual causal conditionals* ("had input I* arrived, the system would transition to S*") and *combinatorial state decomposition* immediately blocks gerrymandered rock partitions.',
    counterReply:
      'Even with counterfactuals, Searle (1992) and some skeptics reply that *naturalized* counterfactuals only track physical causation; calling those transitions "computation" or "syntax" still depends on observer interest unless Piccinini\'s functional-mechanism teleology is added.',
    seminarDebateMove:
      'Trace how Putnam turned his own 1967 invention (Machine Functionalism) upside down 21 years later with a 4-page appendix!',
    teachingAnalogy:
      'Any chaotic scatter of stars in the night sky can be connected by imaginary lines into whatever constellation you want—unless the stars are mechanically wired to move together under counterfactual pulls.',
  },
  {
    id: 'arg-bender-koller-octopus',
    title: 'Bender & Koller\'s Octopus Argument Against Form-Only NLU',
    subfield: 'symbol-grounding-physical-computation',
    proponent: 'Emily M. Bender & Alexander Koller',
    sourceWork: '"Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data", ACL (2020)',
    premises: [
      'P1: Meaning M in human language is a relation between linguistic expressions (form E) and speakers\' communicative intents I grounded in shared external world states.',
      'P2: A learner exposed solely to raw linguistic form distributions p(E) (like the undersea octopus tapping a telegraph cable, or an ungrounded text-only LLM) has zero direct access to world states or communicative intents I.',
      'P3: Statistical mastery of form allows fluent mimicry of well-trodden conversational patterns, yet underdetermines novel physical affordance problem-solving (the bear/coconut catapult test).',
      'P4: Because form alone cannot determine external reference or communicative intent, training solely on linguistic form cannot achieve genuine NLU.',
    ],
    bridgeRule:
      'Information-Theoretic Indeterminacy: Mapping from Meaning → Form is many-to-one and context-dependent; inverting Form → Meaning without external grounding data is underdetermined.',
    conclusion:
      'Purely text-trained language models do not possess genuine meaning or understanding; grounding requires linking form to communicative intent and non-linguistic world context.',
    steelmanVersion:
      'The claim is not that LLMs generate gibberish, nor that statistics are useless—it is strictly that *training on form E alone* lacks the extralinguistic signal required to anchor words to real-world truth conditions and intentions.',
    classicObjection:
      'Piantadosi & Hill (2022) & Pavlick (2023): First, meaning isn\'t *only* external reference—conceptual/inferential roles within structured vector spaces (Frege\'s *sense*) are learnable from distributional form. Second, massive textual corpora embed dense descriptions of physical affordances (Othello-GPT builds causal world models from move logs alone).',
    counterReply:
      'Bender & Koller (and Harnad) reply that second-hand world models reconstructed from text remain *parasitic* on human-generated text and suffer unanchored permutation/hallucination failures whenever counterfactual physical agency is tested.',
    seminarDebateMove:
      'Ask the class: "If an octopus trained on 10 trillion words correctly tells the islander how to lash coconuts with palm fronds to scare a bear, *where* did that physical knowledge come from—the octopus\'s understanding, or human authors\' compressed descriptions?"',
    teachingAnalogy:
      'Memorizing every culinary review ever written in French without ever tasting salt, heat, or apples—you can sound like a Michelin critic while remaining clueless if handed raw ingredients in a kitchen.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-benchmark-audit',
    title: 'Evaluating AI Intelligence Claims: Turing vs. Blockhead vs. Chollet Audit',
    subfield: 'turing-test-intelligence',
    purpose:
      'A 4-stage diagnostic protocol to audit any headline claiming an AI system has "passed the Turing Test," "solved reasoning," or "achieved human-level intelligence."',
    steps: [
      {
        phase: 'Stage 1: Protocol & Time-Horizon Check',
        operation:
          'Inspect whether evaluation used short-form casual chat with persona prompts (prone to Jones & Bergen style anthropomorphism) or adversarial multi-turn probing.',
        edgeCaseFailure:
          'Mistaking tone/style mimicry ("makes casual typos, uses slang") for genuine epistemic competence.',
      },
      {
        phase: 'Stage 2: Contamination & Shortcut Stress Test',
        operation:
          'Test minimal-pair counterfactual flips (Winograd-style special-word swaps) and private unseen problem variants.',
        edgeCaseFailure:
          'Benchmark accuracy collapsing from 92% to 51% when two nouns or one negation word are swapped.',
      },
      {
        phase: 'Stage 3: Denominator Normalization (Chollet)',
        operation:
          'Divide achieved task skill by training-data volume (E) and hardcoded domain priors (P). Ask how many examples are needed on a brand-new unseen rule.',
        edgeCaseFailure:
          'Conflating internet-scale memorized skill with sample-efficient fluid generalization (ARC-AGI failure).',
      },
      {
        phase: 'Stage 4: Sensorimotor / Total Turing Check',
        operation:
          'Determine whether competence holds only in teletype text (T2) or transfers to causal physical manipulation and real-time error recovery (T3).',
        edgeCaseFailure:
          'Assuming fluent verbal explanation of physics guarantees physical common sense in embodied settings.',
      },
    ],
    workedCase: {
      scenario:
        'A lab announces its new 70B LLM scored 68% "human" in a 5-minute online Turing chat and 91% on a standard Winograd dataset.',
      diagnosis:
        'Fails Stage 1–3 audit for AGI: 5-minute persona chat falls under Jones & Bergen\'s Turing Test Collapse, and static Winograd scores require minimal-pair counterfactual and private ARC-AGI generalization checks before attributing fluid reasoning.',
    },
    applyInDebateOrTeaching:
      'Teach students the mantra: "Never cite a numerator (test score) without inspecting the denominator (training priors + contamination + counterfactual stability)."',
  },
  {
    id: 'protocol-cra-diagnosis',
    title: 'Dissecting Any "AI Understands X" Claim via Searle vs. Replies Matrix',
    subfield: 'chinese-room-intentionality',
    purpose:
      'A step-by-step philosophical diagnostic to locate precisely *which* premise an author accepts or rejects in the Chinese Room controversy.',
    steps: [
      {
        phase: 'Stage 1: Isolate Strong vs. Weak AI',
        operation:
          'Clarify whether the claim is Weak AI ("models human cognition usefully") or Strong AI ("literally possesses semantic understanding via running a program").',
        edgeCaseFailure:
          'Attacking Weak AI using the CRA—Searle explicitly *endorses* Weak AI as essential science.',
      },
      {
        phase: 'Stage 2: Classify Intentionality Tier',
        operation:
          'Sort the attributed state into Original (intrinsic conscious aboutness), Derived (reader-projected token meaning), or As-If (heuristic metaphor).',
        edgeCaseFailure:
          'Treating "the LLM believes Paris is in France" as Original intentionality without argument.',
      },
      {
        phase: 'Stage 3: Map the Escape Route',
        operation:
          'Identify which classic CRA reply is invoked: Systems (macro virtual agent), Robot (external causal hookup), Brain Simulator (synaptic isomorphism), or Luminous Room (parallel continuous emergence).',
        edgeCaseFailure:
          'Conflating Harnad\'s robotic Symbol Grounding (external reference) with Searle\'s internal subjective semantics.',
      },
      {
        phase: 'Stage 4: Check the Many Mansions Boundary',
        operation:
          'Verify whether the defender relies purely on *abstract program sufficiency* (Strong AI) or claims *substrate causal equivalence* (Many Mansions).',
        edgeCaseFailure:
          'Accusing Searle of carbon chauvinism when he explicitly grants non-carbon systems could think *if* they match brain causal powers.',
      },
    ],
    workedCase: {
      scenario:
        'An AI engineer argues: "Our multimodal robot maps camera frames directly to grasping actions and explains what it sees—so it refutes Searle because it isn\'t trapped inside a text room!"',
      diagnosis:
        'This deploys the *Robot Reply* (Yale) / Harnad\'s *Total Turing Test*. It plausibly addresses *symbol grounding* (external causal reference), yet Searle counters via the *Man-in-the-Robot-Head* move: unless the hardware duplicates neurobiological causal powers rather than mere syntactic tensor transitions, intrinsic semantics remains unestablished.',
    },
    applyInDebateOrTeaching:
      'Keep a 2x2 grid on the board: Axis 1 = Disembodied vs. Embodied; Axis 2 = Syntactic Functionalism vs. Biological Causal Powers. Every position plots cleanly onto one quadrant.',
  },
  {
    id: 'protocol-physical-computation-test',
    title: 'Testing Whether Physical System X Genuinely Computes Program P',
    subfield: 'symbol-grounding-physical-computation',
    purpose:
      'A rigorous four-tier filter distinguishing genuine physical computation (silicon chips, neural circuits, transformers) from Putnam/Searle trivialities (rocks, office walls, weather).',
    steps: [
      {
        phase: 'Stage 1: Eliminate Bare Mapping (Putnam Filter)',
        operation:
          'Verify whether the mapping holds only over a single observed historical timeline via arbitrary disjunctive state groupings.',
        edgeCaseFailure:
          'Declaring a rock or wall computes WordStar based on one actual thermodynamic trajectory.',
      },
      {
        phase: 'Stage 2: Counterfactual & Combinatorial Test (Chalmers Filter)',
        operation:
          'Check whether physical subregions correspond to CSA component states and reliably obey counterfactual input-output transitions across unrealized inputs (e.g., interchange interventions).',
        edgeCaseFailure:
          'Counting an unperturbed trajectory as computation when counterfactual perturbations break the mapping.',
      },
      {
        phase: 'Stage 3: Mechanistic Function & Medium-Independence (Piccinini Filter)',
        operation:
          'Ask whether the system has a mechanistic function to process *medium-independent vehicles* (abstract structural differences) rather than medium-specific physics like heat or storms.',
        edgeCaseFailure:
          'Treating a hurricane or planetary solar system as a literal computer merely because differential equations model it.',
      },
      {
        phase: 'Stage 4: Semantic vs. Non-Semantic Individuation Check (Shagrir Filter)',
        operation:
          'Where physical duality arises (e.g., AND vs. OR under positive vs. negative voltage conventions), check whether internal decoder wiring resolves the function or external semantic reference is needed.',
        edgeCaseFailure:
          'Claiming a single isolated gate uniquely computes AND purely from raw voltage measurements without context.',
      },
    ],
    workedCase: {
      scenario:
        'Interpretability researchers find a linear direction in GPT-2\'s residual stream that correlates 0.96 with French vs. English sentences—did they prove GPT-2 computes a "language-switch variable"?',
      diagnosis:
        'Correlation passes only Stage 1. To pass Stage 2 (Chalmers CSA), researchers must perform *causal interchange interventions* (flipping that direction to switch outputs from English to French). To pass Stage 3–4 (Piccinini/Shagrir), they verify the circuit functionally mediates token routing via medium-independent weight structure, noting semantic labels ("French") remain interpretive unless causally individuated.',
    },
    applyInDebateOrTeaching:
      'Use this exact 4-step ladder to connect pure 1990s analytic philosophy of computation directly to 2024–2026 causal mechanistic interpretability!',
  },
];
