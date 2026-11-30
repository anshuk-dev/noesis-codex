import type { ArgumentReconstruction, ConceptualChain } from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-modularity-to-massive',
    title: 'From Fodorian Input Modules to Frugal Massive Modularity & Inner Speech',
    subfield: 'modularity-nativism',
    arcSummary:
      'Traces how Jerry Fodor’s sharp partition between encapsulated input modules and uncomputable isotropic central systems provoked evolutionary psychologists and Peter Carruthers to remodel modularity around frugality and natural-language integration.',
    synthesisTakeaway:
      'Saving modular cognitive science from Fodor’s First Law required dropping strict sensory encapsulation in favor of *frugal domain-relevant search* stitched together by *inner speech*.',
    linkedConceptIds: [
      'fodorian-modularity',
      'isotropy-quineanism-frame',
      'massive-modularity',
      'fodor-input-routing-problem',
      'carruthers-frugal-modules',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Fodor’s Asymmetric Architecture',
        thinkerOrText: 'Jerry Fodor, The Modularity of Mind (1983)',
        claim: 'Input systems (vision, parsing) are 9-property encapsulated modules, while central belief fixation is isotropic, Quinean, and computationally intractable (Fodor’s First Law).',
        transitionWhy: 'Evolutionary psychologists refused to leave central human intelligence as an unanalyzable black box.',
      },
      {
        stepNumber: 2,
        label: 'Evolutionary Massive Modularity',
        thinkerOrText: 'Cosmides & Tooby (1992); Dan Sperber (1994)',
        claim: 'Natural selection cannot build an all-purpose "general intelligence"; human problem-solving consists of hundreds of domain-specific evolved adaptations (e.g., cheater detection).',
        transitionWhy: 'Fodor (2000) counterattacked: if modules are strictly encapsulated, who routes inputs to the right module?',
      },
      {
        stepNumber: 3,
        label: 'Frugal Modules & Cognitive Language',
        thinkerOrText: 'Peter Carruthers, The Architecture of the Mind (2006)',
        claim: 'Redefines central modules as *frugal, wide-scope, processing-encapsulated* algorithms rather than input-blind boxes, using natural language sentences to combine outputs across domains.',
        transitionWhy: 'Raises the contemporary frontier question: do Mixture-of-Experts routers and Chain-of-Thought scratchpads in AI replay Carruthers vs. Fodor?',
      },
    ],
  },
  {
    id: 'chain-nativism-bootstrapping',
    title: 'From Piagetian Sensorimotor Blank Slates to Core Knowledge & Quinian Bootstrapping',
    subfield: 'modularity-nativism',
    arcSummary:
      'Follows developmental cognitive science from Piaget’s motor-bound constructivism through Spelke/Baillargeon’s Core Knowledge discoveries to Carey’s solution for how genuinely new concepts emerge.',
    synthesisTakeaway:
      'Neither pure empiricism nor Fodorian radical nativism wins: infants start with modest *Core Knowledge* kernels and construct higher math/science via *Quinian Bootstrapping*.',
    linkedConceptIds: [
      'piagetian-constructivism-voe',
      'core-knowledge-spelke',
      'quinian-bootstrapping-carey',
      'concept-empiricism-prinz',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Piaget’s Constructivist Baseline',
        thinkerOrText: 'Jean Piaget (1954)',
        claim: 'Infants lack innate object permanence and number concepts, gradually building them through months of manual exploration and sensorimotor schemas.',
        transitionWhy: 'Baillargeon’s looking-time method stripped away immature manual-search demands.',
      },
      {
        stepNumber: 2,
        label: 'Core Knowledge Nativism',
        thinkerOrText: 'Baillargeon (1985); Spelke & Kinzler (2007)',
        claim: '3.5-month-olds possess innate, encapsulated Core Knowledge systems for solid objects, goal-directed agents, small sets (1–3), and approximate magnitude.',
        transitionWhy: 'Core systems top out at 3 exact objects and cannot express integers like 7 or fractions.',
      },
      {
        stepNumber: 3,
        label: 'Quinian Bootstrapping vs. Radical Nativism',
        thinkerOrText: 'Susan Carey, The Origin of Concepts (2009)',
        claim: 'Children memorize an uninterpreted count-list placeholder structure and use analogical induction to build the Cardinal Principle—achieving greater expressive power than Core Knowledge.',
        transitionWhy: 'Demonstrates genuine concept learning without presupposing the target concept beforehand, refuting Fodor’s Mad-Dog Nativism.',
      },
    ],
  },
  {
    id: 'chain-concepts-dissolution',
    title: 'The 50-Year Concept Crisis: From Definitions to Atomism & Eliminativism',
    subfield: 'concepts-cognitive-penetrability',
    arcSummary:
      'Maps how successive failures of Classical Definitions, Prototypes, Exemplars, and Theory-Theory drove Jerry Fodor to Informational Atomism and Edouard Machery to Concept Eliminativism.',
    synthesisTakeaway:
      'Once concepts stopped fitting neat dictionary checklists, the field split between stripping all internal structure (Fodor) and splitting "concept" into three unrelated mechanisms (Machery).',
    linkedConceptIds: [
      'classical-vs-prototype-concepts',
      'exemplar-theory',
      'theory-theory-concepts',
      'pet-fish-compositionality',
      'conceptual-atomism-mad-dog',
      'machery-concept-eliminativism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Collapse of Necessary & Sufficient Definitions',
        thinkerOrText: 'Wittgenstein (1953) → Rosch (1973, 1978)',
        claim: 'Natural concepts resist strict definitions and exhibit graded typicality; Rosch models concepts as statistical Prototypes (and Medin–Schaffer as stored Exemplars).',
        transitionWhy: 'Murphy–Medin & Keil showed bare feature frequencies miss causal essence, while Fodor & Lepore proved prototypes fail Compositionality.',
      },
      {
        stepNumber: 2,
        label: 'Theory-Theory & Atomist Counter-Revolutions',
        thinkerOrText: 'Gopnik–Meltzoff (1997) vs. Fodor (1998)',
        claim: 'Theory-theorists embed concepts inside causal domain theories; Fodor rejects all internal structure for *Informational Atomism* (content via mind–world locking).',
        transitionWhy: 'Both face sharp crises: Theory-Theory invites semantic holism; Atomism leaves the *Doorknob* locking mystery unexplained.',
      },
      {
        stepNumber: 3,
        label: 'Heterogeneity & Eliminativism vs. Pluralism',
        thinkerOrText: 'Edouard Machery (2009) vs. Weiskopf (2009)',
        claim: 'Machery concludes prototypes, exemplars, and theories are three distinct non-unifiable bodies of knowledge and proposes eliminating *concept* from science; Pluralists defend functional unity.',
        transitionWhy: 'Echoes today in AI interpretability debates over whether neural representations form clean atomic features or heterogeneous superposed circuits.',
      },
    ],
  },
  {
    id: 'chain-penetrability-epistemic-critique',
    title: 'Cognitive Penetrability: Criteria, Epistemic Hijacking & Firestone–Scholl Skepticism',
    subfield: 'concepts-cognitive-penetrability',
    arcSummary:
      'Traces the philosophical and experimental battle over whether beliefs and emotions alter perceptual experience itself—and what happens to perceptual knowledge if they do.',
    synthesisTakeaway:
      'Establishing genuine cognitive penetrability requires clearing Macpherson’s synchronic criteria AND surviving Firestone & Scholl’s 6-pitfall methodological gauntlet.',
    linkedConceptIds: [
      'cognitive-penetrability-macpherson',
      'two-step-imagery-penetration',
      'perceptual-learning-vs-cp',
      'siegel-epistemic-downgrade',
      'firestone-scholl-six-pitfalls',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Strict Demarcation of Cognitive Penetrability',
        thinkerOrText: 'Pylyshyn (1999) → Fiona Macpherson (2012)',
        claim: 'CP requires a synchronic, non-inferential, semantically intelligible causal link from cognition to perception while holding fixed stimulus, gaze, and spatial/featural attention.',
        transitionWhy: 'Clarifies why diachronic perceptual learning or looking somewhere else does not count as CP.',
      },
      {
        stepNumber: 2,
        label: 'Normative Epistemic Stakes',
        thinkerOrText: 'Susanna Siegel (2012, 2017)',
        claim: 'If bias or wishful belief penetrates perception, the resulting "hijacked experience" suffers Epistemic Downgrade and cannot non-circularly justify that very belief.',
        transitionWhy: 'Makes the empirical question urgent—does top-down CP actually occur in human vision?',
      },
      {
        stepNumber: 3,
        label: 'The Six-Pitfall Methodological Audit',
        thinkerOrText: 'Chaz Firestone & Brian J. Scholl (2016)',
        claim: 'Audits dozens of celebrated "top-down" studies and argues all fail due to confirmation bias, judgment vs. perception, demand bias, low-level differences, peripheral attention, memory, or the El Greco fallacy.',
        transitionWhy: 'Sets the razor-sharp experimental standard now applied to predictive coding and multimodal Vision-Language Models.',
      },
    ],
  },
  {
    id: 'chain-rationality-bounded-ecological',
    title: 'From Unbounded Optimization to Biased System 1 & Ecological Rationality',
    subfield: 'metacognition-rationality-animal',
    arcSummary:
      'Charts three paradigms of human rationality: Simon’s resource-bounded satisficing, Kahneman–Tversky’s heuristics-and-biases dual-process critique, and Gigerenzer’s ecological defense of fast-and-frugal rules.',
    synthesisTakeaway:
      'The rationality wars pivot on whether human heuristics are flawed shortcuts relative to formal probability (Kahneman) or bias–variance winners tuned to real environments (Gigerenzer).',
    linkedConceptIds: [
      'bounded-rationality-satisficing',
      'heuristics-biases-dual-process',
      'ecological-rationality-gigerenzer',
      'stanovich-tripartite-mindware',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Bounded Rationality & Satisficing',
        thinkerOrText: 'Herbert Simon (1955, 1990)',
        claim: 'Real minds lack infinite compute; rationality is the two-blade scissors of cognitive limits and environmental structure, stopping search once an aspiration level is met.',
        transitionWhy: 'Opened two rival research programs on what those fast cognitive blades look like.',
      },
      {
        stepNumber: 2,
        label: 'Heuristics & Biases + Tripartite Override',
        thinkerOrText: 'Kahneman & Tversky (1974) → Stanovich (2011)',
        claim: 'Autonomous Type 1 heuristics produce systematic conjunction and base-rate fallacies unless Reflective disposition and statistical Mindware trigger Algorithmic Type 2 override.',
        transitionWhy: 'Gigerenzer objected that laboratory word problems distort how heuristics work in natural frequency ecologies.',
      },
      {
        stepNumber: 3,
        label: 'Ecological Rationality & Less-is-More',
        thinkerOrText: 'Gigerenzer & Todd (1999); Gigerenzer & Gaissmaier (2011)',
        claim: 'Frugal single-cue stopping heuristics reduce variance and outpredict complex regression out-of-sample, while natural-frequency formats dissolve classic cognitive illusions.',
        transitionWhy: 'Reframes rationality from *internal logical consistency* to *adaptive environmental fit*.',
      },
    ],
  },
  {
    id: 'chain-nonconceptual-to-animal-metacognition',
    title: 'Non-Conceptual Content, Proto-Logic & the Animal Metacognition Debate',
    subfield: 'metacognition-rationality-animal',
    arcSummary:
      'Connects debates over fine-grained non-conceptual perception and language-free reasoning to comparative disputes about whether animals mindread, follow norms, or monitor their own uncertainty.',
    synthesisTakeaway:
      'Recognizing *non-conceptual content* and *procedural epistemic feelings* breaks the false binary between human propositional self-reflection and blind stimulus-response.',
    linkedConceptIds: [
      'non-conceptual-content',
      'fineness-of-grain-mcdowell-kelly',
      'state-vs-content-nonconceptualism',
      'bermudez-thinking-without-words',
      'morgans-canon-cladistic-parsimony',
      'andrews-folk-animal-psychology',
      'animal-metacognition-carruthers-proust',
      'mindreading-is-prior-opacity',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Non-Conceptual Perception & Fineness of Grain',
        thinkerOrText: 'Evans (1982) → Peacocke (1992) → Kelly (2001)',
        claim: 'Perception encodes fine-grained spatial/chromatic detail that fails McDowell’s demonstrative concept rescue because transient shades fail the re-identification test.',
        transitionWhy: 'If non-conceptual content is real, what kinds of reasoning and social cognition can run on it without words?',
      },
      {
        stepNumber: 2,
        label: 'Proto-Logic & Folk Animal Psychology',
        thinkerOrText: 'Bermúdez (2003); Sober (2005); Andrews (2012)',
        claim: 'Non-linguistic animals perform world-directed proto-logic and read traits, emotions, and norms without needing propositional belief syllogisms—and cladistic parsimony challenges blind Morgan’s-Canon denial.',
        transitionWhy: 'Leaves the sharpest frontier question: can animals monitor *their own* minds (metacognition) without language or mindreading?',
      },
      {
        stepNumber: 3,
        label: 'Type-1 Sensitivity vs. Procedural Metacognition',
        thinkerOrText: 'Carruthers (2008, 2011) vs. Proust (2013)',
        claim: 'Carruthers reduces macaque opt-out behavior to first-order uncertainty/risk sensitivity (holding *Mindreading is Prior* for true metacognition); Proust defends *non-conceptual procedural metacognition* via epistemic feelings.',
        transitionWhy: 'Provides the exact theoretical toolkit needed to audit uncertainty calibration and "self-reflection" in modern AI systems.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  // SUBFIELD 1
  {
    id: 'arg-fodor-first-law-isotropy',
    title: 'Fodor’s Central-System Pessimism (Isotropy, Quineanism & Frame Problem)',
    subfield: 'modularity-nativism',
    proponent: 'Jerry Fodor',
    sourceWork: 'The Modularity of Mind (1983), Part IV',
    premises: [
      'P1 (Computational Constraint): Classical cognitive science models mental processes as local syntactic operations over bounded, context-insensitive symbolic representations.',
      'P2 (Isotropy): In central belief fixation (scientific confirmation, common-sense abduction), any belief anywhere in the agent’s total belief store can be relevant to confirming or disconfirming a target hypothesis.',
      'P3 (Quineanism): Whether to accept a hypothesis depends on global properties of the entire belief network (simplicity, conservatism, coherence), not local features of individual statements.',
      'P4 (Frame Problem): Assessing global relevance and whole-network fit without heuristics requires scanning the entire memory space—an intractable combinatorial explosion.',
    ],
    bridgeRule: 'Syntactic Locality vs. Global Relevance Gap',
    conclusion:
      'Therefore, central non-modular cognition resists classical computational modeling (*Fodor’s First Law of the Nonexistence of Cognitive Science*).',
    steelmanVersion:
      'Fodor is not arguing central cognition is immaterial or magical; he argues that our *only* rigorous computational theory of mind (local syntactic symbol manipulation) presupposes bounded context, whereas abductive rationality is fundamentally unbounded.',
    classicObjection:
      'Bounded rationality, Gigerenzerian fast-and-frugal heuristics, and modern deep-learning/Bayesian attention architectures show minds do NOT compute exact global Quinean confirmation—they use tractable, approximate local heuristics and distributed similarity weights.',
    counterReply:
      'Fodor (2000) replies that choosing *which* local heuristic or relevance window applies in a novel context quietly presupposes the very global relevance sensitivity it tries to replace.',
    seminarDebateMove:
      'Ask opponents: "Fine, your system uses heuristics—how does the mind figure out *which* background fact became unexpectedly relevant *before* running the heuristic?"',
    teachingAnalogy:
      'A spellchecker checks local word strings cleanly (modular); judging whether a sentence is *funny* or *ironic* depends on everything you know about culture and history (isotropic!).',
  },
  {
    id: 'arg-fodor-massive-modularity-input',
    title: 'Fodor’s Input/Routing Dilemma Against Massive Modularity',
    subfield: 'modularity-nativism',
    proponent: 'Jerry Fodor',
    sourceWork: 'The Mind Doesn’t Work That Way (2000), Ch. 4',
    premises: [
      'P1: Massive Modularity holds that the entire mind (or nearly all of it) consists of domain-specific, evolutionarily specialized modules with no domain-general central processor.',
      'P2: For a domain-specific module M to process only inputs from its proper domain D, an upstream input analyzer must determine whether an incoming stimulus belongs to D.',
      'P3: Horn A — If that upstream analyzer is itself domain-general (capable of recognizing any domain D1, D2, ... Dn), then Massive Modularity is false (a central generalist exists).',
      'P4: Horn B — If that upstream analyzer is itself a domain-specific module, it needs its own meta-router to decide whether to pass the input to it, generating an infinite regress or requiring every module to run on every input.',
    ],
    bridgeRule: 'Exhaustive Dilemma / Anti-Regress',
    conclusion:
      'Therefore, Massive Modularity is incoherent unless it quietly reintroduces a domain-general central processor or drops strict domain-specific encapsulation.',
    steelmanVersion:
      'You cannot get domain-specific efficiency for free: sorting messy real-world inputs into neat domain buckets is *already* a domain-general intelligent classification problem.',
    classicObjection:
      'H. Clark Barrett (2005) & Dan Sperber (2002): Biological modularity works like *enzymatic lock-and-key binding* on a shared blackboard—every module passively inspects low-level features in parallel and fires automatically only when its structural key clicks, requiring zero intelligent central router.',
    counterReply:
      'Fodor rejoins that complex social/conceptual domains (like *cheater in a social contract* or *relevant medical symptom*) lack uniform low-level physical signatures—identifying them requires semantic, context-sensitive inference, not mere enzyme shape-matching.',
    seminarDebateMove:
      'Concede low-level lock-and-key triggering for *acoustic phonemes* or *edges*, then demand to see the "low-level lock-and-key signature" for *breach of promise* or *irony*!',
    teachingAnalogy:
      'A hospital with zero triage desk: either someone smart sorts patients at the door (generalist!) or every surgeon examines every patient in the waiting room (no efficiency gain!).',
  },
  {
    id: 'arg-carey-bootstrapping-over-fodor',
    title: 'Carey’s Quinian Bootstrapping Refutation of Radical Concept Nativism',
    subfield: 'modularity-nativism',
    proponent: 'Susan Carey',
    sourceWork: 'The Origin of Concepts (2009), Ch. 8 & 11',
    premises: [
      'P1 (Fodor’s Challenge): If concept learning consisted solely of testing explicit hypotheses framed in an existing representational repertoire, no learner could acquire a concept with *greater expressive power* than her innate primitives.',
      'P2 (Developmental Fact): Pre-verbal Core Knowledge tracks exact sets only up to 3 (Parallel Individuation) and approximate ratios (ANS)—lacking exact natural-number concepts like SEVEN or the successor function (+1).',
      'P3 (Empirical Mechanism): Children memorize an initially uninterpreted linguistic placeholder list ("one, two, three, four..."), anchor 1–3 to Core Parallel Individuation, and via analogical/inductive leaps construct the *Cardinal Principle*—generating genuinely new expressive power.',
    ],
    bridgeRule: 'Constructive Existential Proof (Actual → Possible)',
    conclusion:
      'Therefore, genuinely *new* conceptual primitives exceeding innate expressive power can be acquired developmentally, refuting Fodor’s Radical Concept Nativism.',
    steelmanVersion:
      'Fodor was right that pure *definitional assembly* or *hypothesis testing* can’t create expressive-power leaps—which is why Carey’s discovery of *non-hypothesis-testing placeholder bootstrapping* is a genuine breakthrough.',
    classicObjection:
      'Radical nativists (Rey; Fodorian defenders) ask whether the child’s *analogical induction engine* and concept of *one-to-one correspondence / successor* are themselves innate—meaning expressive power was implicitly present all along.',
    counterReply:
      'Carey responds that general analogical alignment + Core Knowledge 1-to-1 tracking are *sub-conceptual components*—neither contains the *integer concept* SEVEN or the *ratio concept* DENSITY prior to cultural symbol-scaffolding (proved by Pirahã/Mundurukú anumeric adults lacking exact large-number concepts).',
    seminarDebateMove:
      'Cite anumeric cultures (Pirahã / homesigners): if exact integers were innate Mentalese atoms simply "triggered," adults without a count-list wouldn’t struggle to match exact sets of 6 or 7!',
    teachingAnalogy:
      'Learning algebra by manipulating `x` and `y` on paper before fully grasping variables: the external symbol scaffolding holds placeholders steady until analogy snaps the rules together.',
  },
  // SUBFIELD 2
  {
    id: 'arg-fodor-lepore-pet-fish',
    title: 'The "Pet Fish" Compositionality Objection to Prototype Theory',
    subfield: 'concepts-cognitive-penetrability',
    proponent: 'Jerry Fodor & Ernest Lepore',
    sourceWork: '"The Red Herring and the Pet Fish" (Cognition, 1996)',
    premises: [
      'P1 (Compositionality Requirement): Human conceptual thought is productive and systematic; therefore, the content and identity of complex concepts (AB) must be determined compositionally by the contents of A and B plus their syntactic combination.',
      'P2 (Empirical Failure of Prototypes): The prototype of PET (furry, affectionate, medium-sized, e.g., golden retriever) and the prototype of FISH (large, silver, scaly, eaten for dinner, e.g., trout) do NOT combine to yield the prototype of PET FISH (tiny, bright orange, living in a glass bowl, e.g., guppy/goldfish).',
      'P3 (Empty Prototypes): Furthermore, many fully intelligible complex concepts (e.g., *uncles who live on Mars*, *not a cat*) have NO prototype whatsoever, yet their meaning composes effortlessly.',
    ],
    bridgeRule: 'Modus Tollens on Prototype Identification',
    conclusion:
      'Therefore, concepts cannot be identified with prototypes (or exemplars); prototypes are merely contingent heuristic identification beliefs attached to compositional conceptual cores.',
    steelmanVersion:
      'Fodor & Lepore aren’t denying people have mental prototypes or typicality ratings—they prove prototypes can’t be *what concepts are*, because prototypes systematically violate compositionality.',
    classicObjection:
      'James Hampton (1997) & Jesse Prinz (2002): Prototype combination uses *constraint-based world-knowledge weighting* ("can’t breathe air if fish" + "fits inside house if pet"), not mechanical feature averaging.',
    counterReply:
      'Fodor & Lepore reply that relying on open-ended *background world knowledge* to compute *pet fish* concedes the point: world knowledge is non-compositional, and you first had to understand *pet fish* compositionally to know *which* world knowledge about fish tanks to retrieve!',
    seminarDebateMove:
      'Drop the boolean bomb: ask a prototype theorist to construct the prototype for *NOT A GIRAFFE* or *GRANDMOTHERS WHO NEVER ATE CARROTS*!',
    teachingAnalogy:
      'Trying to get the average face of a "president-astronaut" by blurring George Washington and Neil Armstrong won’t work—you understand the phrase *logically* first, then look up real-world facts.',
  },
  {
    id: 'arg-siegel-epistemic-downgrade',
    title: 'Siegel’s Hijacked-Experience Argument for Epistemic Downgrade',
    subfield: 'concepts-cognitive-penetrability',
    proponent: 'Susanna Siegel',
    sourceWork: '"Cognitive Penetrability and Perceptual Justification" (2012); The Rationality of Perception (2017)',
    premises: [
      'P1 (Phenomenal Conservatism Target): Naive perceptual epistemology holds that if it visually seems to S that p (and S has no defeaters), S gains immediate prima facie justification for believing p.',
      'P2 (Hijacked Etiology Case): Suppose Jack antecedently believes (on irrational bias/fear) that Jill is angry at him, and this belief cognitively penetrates his visual processing so that Jill’s neutral face *visually looks angry* to Jack.',
      'P3 (Circularity Parity): Relying on an experience manufactured by an ill-founded belief B to justify B is epistemically equivalent to circular reasoning or epistemic bootstrapping—providing zero net rational gain.',
    ],
    bridgeRule: 'Etiological Sensitivity of Justification',
    conclusion:
      'Therefore, perceptual experiences are rationally evaluable in light of their etiology, and cognitively hijacked experiences suffer *Epistemic Downgrade*.',
    steelmanVersion:
      'Even if Jack has zero introspective clue that his bias reshaped his visual experience, the *internalist* illusion of "seeing it with my own eyes" cannot launder an irrational prior into legitimate evidence.',
    classicObjection:
      'Internalist Phenomenal Conservatives (Michael Huemer; Markie): Justification supervenes strictly on present non-inferential *seemings* accessible from the inside; blaming Jack’s sub-personal visual etiology confuses *doxastic justification* or *reliability* with internal *propositional justification*.',
    counterReply:
      'Siegel replies that even internalist intuition balks at *wishful seeing*—if wanting gold to be in a pan makes mud *seem* shiny gold, nobody thinks the wisher thereby acquires rational justification to believe there’s gold!',
    seminarDebateMove:
      'Contrast *Bayesian Good Priors* (light-from-above shading prior → upgrades/preserves justification) with *Ill-Founded Hijacking Priors* (irrational fear/stereotype → downgrades justification).',
    teachingAnalogy:
      'Forging your own alibi witness: even if the witness looks completely convincing on the stand, the fact that *you* fabricated the testimony voids its justificatory power.',
  },
  {
    id: 'arg-firestone-scholl-el-greco',
    title: 'Firestone & Scholl’s El Greco & Six-Pitfall Critique of Top-Down Perception',
    subfield: 'concepts-cognitive-penetrability',
    proponent: 'Chaz Firestone & Brian J. Scholl',
    sourceWork: '"Cognition Does Not Affect Perception" (Behavioral and Brain Sciences, 2016); Firestone (2013)',
    premises: [
      'P1 (El Greco Coherence Test): If a cognitive state (e.g., wearing a heavy backpack or fear of heights) genuinely distorted *visual perception* of spatial slant or size across the visual field, that same distortion would apply equally to any *visual matching tool* (adjustable board/ruler) seen alongside the target—canceling out the distortion in visual-matching tasks!',
      'P2 (Methodological Audit): Across celebrated top-down claims (heavy backpacks/hills, moral-purity brightness, race-lightness, gun-tool bias, desired-object size), empirical studies consistently violate one or more of 6 experimental traps: (1) overly confirmatory research strategy, (2) perception vs. post-perceptual judgment, (3) demand/response bias, (4) uncontrolled low-level stimulus differences, (5) peripheral spatial/featural attention, and (6) memory/recognition artifacts.',
      'P3 (Parsimony): Once those 6 pitfalls are controlled—and El Greco matching controls are run—claimed cognitive penetrability effects reliably vanish.',
    ],
    bridgeRule: 'Exhaustive Confound Elimination',
    conclusion:
      'Therefore, existing experimental evidence fails to establish that cognition penetrates visual perception; Fodorian encapsulation of early vision remains intact.',
    steelmanVersion:
      'Firestone & Scholl do not prove CP is *metaphysically impossible*; they demonstrate that practically *every empirical pillar* cited by New Look / Embodied / CP theorists collapses under rigorous psychophysical controls.',
    classicObjection:
      'Gary Lupyan, Andy Clark & Fiona Macpherson: (1) Requiring *visual field uniformity* misses *category-selective* top-down priors (a banana prior alters yellow for banana silhouettes, NOT for an adjacent neutral background disk, bypassing El Greco cancellation!); (2) Shifting *feature-based attention* or *predictive-coding expectations* during early visual processing just *is* top-down influence in cortical feedback.',
    counterReply:
      'Firestone & Scholl reply that (a) Lupyan-style *feature attention* acts like putting on yellow-selective sunglasses *before* visual feature computation (so it’s *input selection*, not altering perception’s internal rules given fixed attention), and (b) category-specific banana-color effects still fail replication under strict memory-free, demand-free psychophysics.',
    seminarDebateMove:
      'Draw the El Greco test on the board: "If El Greco’s eyes stretched vertical figures 20%, why did the painted figures look stretched to *us*?! His canvas would have stretched 20% too, cancelling out!" Then ask when *object-specific* priors escape El Greco.',
    teachingAnalogy:
      'Looking through vertically magnifying lenses while painting a portrait: both the model AND your canvas stretch identically, so your finished painting has normal proportions—any distortion on the canvas must come from artistic style (*judgment*), not warped optics (*perception*)!',
  },
  // SUBFIELD 3
  {
    id: 'arg-gigerenzer-bias-variance',
    title: 'Gigerenzer’s Bias–Variance ("Less-Is-More") Argument for Ecological Rationality',
    subfield: 'metacognition-rationality-animal',
    proponent: 'Gerd Gigerenzer & Henry Brighton',
    sourceWork: '"Homo Heuristicus: Why Biased Minds Make Better Inferences" (Topics in Cognitive Science, 2009)',
    premises: [
      'P1 (Error Decomposition): Prediction error of any inference algorithm on unseen out-of-sample data equals Bias-squared + Variance + Irreducible Noise.',
      'P2 (Overfitting Penalty): Complex, cue-exhaustive optimization models (multiple regression, full Bayesian networks with many free parameters) achieve low *bias* on training data yet suffer high *variance* when samples are small, noisy, or non-stationary.',
      'P3 (Frugal Advantage): Fast-and-frugal heuristics (*Take-the-Best*, *1/N* portfolio allocation) deliberately ignore low-validity cues and avoid free-parameter estimation—accepting modest *bias* while slashing *variance* dramatically.',
    ],
    bridgeRule: 'Out-of-Sample Generalization Criterion',
    conclusion:
      'Therefore, ignoring information and violating unbounded cue-weighting norms can strictly *outperform* full optimization in real-world uncertain environments (*Less-is-More*).',
    steelmanVersion:
      'Gigerenzer turns Kahneman & Tversky’s critique on its head using mathematical statistics: in a world of Knightian uncertainty (not closed casino lotteries), "irrational" bias can be the price you pay to prevent disastrous overfitting variance.',
    classicObjection:
      'Samuels, Stich & Bishop (2002): When samples are large and cue relationships are compensatory and stable, weighted linear or Bayesian integration beats Take-the-Best—and selecting *when* to use Take-the-Best vs. 1/N still requires a meta-cognitive selector.',
    counterReply:
      'Gigerenzer agrees rationality is *ecological*: no single heuristic wins everywhere; *knowing the environmental signature* (non-compensatory cue structure, small N) predicts cleanly when frugal rules win.',
    seminarDebateMove:
      'Cite DeMiguel, Garlappi & Uppal (2009): equal-weight `1/N` portfolio allocation beat 14 complex Markowitz mean-variance optimization models out-of-sample across empirical stock datasets!',
    teachingAnalogy:
      'A high-degree polynomial curve fits every wiggle of past weather data perfectly (low bias) and explodes wildly tomorrow (high variance); a simple straight trendline ignores noise and predicts tomorrow better.',
  },
  {
    id: 'arg-kelly-vs-mcdowell-demonstrative',
    title: 'Kelly’s Re-Identification Refutation of McDowell’s Demonstrative Conceptualism',
    subfield: 'metacognition-rationality-animal',
    proponent: 'Sean Dorrance Kelly',
    sourceWork: '"Demonstrative Concepts and Experience" (Philosophical Review, 2001)',
    premises: [
      'P1 (Fineness of Grain): Perceptual experience discriminates vastly finer shades, shapes, and orientations (e.g., red-41 vs. red-42) than a subject has standing general concepts for.',
      'P2 (McDowell’s Rescue): John McDowell claims perception remains wholly conceptual because the perceiver can frame an experience-dependent demonstrative concept *"that shade"* while viewing the sample.',
      'P3 (Re-Identification Condition): A genuine *concept* must satisfy a minimal stability/re-identification requirement (the ability to recognize *that same shade* again across brief intervals or shifting contexts, per Evans’s Generality Constraint).',
      'P4 (Empirical Failure & Context-Dependence): Psychophysical memory tests show subjects cannot reliably re-identify exact fine-grained shades even seconds after removal, and perceived shade varies holistically with surrounding illumination/background.',
    ],
    bridgeRule: 'Modus Tollens on Concept Possession',
    conclusion:
      'Therefore, McDowell’s *"that shade"* fails the minimum conditions for genuine conceptuality, vindicating Non-Conceptual Content.',
    steelmanVersion:
      'Calling a transient perceptual impression "that shade" doesn’t turn a raw sensory discrimination into a reusable cognitive building block unless it survives outside the current gaze.',
    classicObjection:
      'Conceptualists (McDowell 2009; Brewer) reply by weakening the re-identification duration: a demonstrative concept need only persist *while attention remains locked* (or across minimal short-term retention) to enter the space of reasons.',
    counterReply:
      'Kelly & Peacocke respond that if a "concept" evaporates the instant you blink and cannot combine across distinct times/contexts, it violates Evans’s Generality Constraint and stretches the word *concept* beyond recognition.',
    seminarDebateMove:
      'Ask a McDowell defender: "If I flash red-41 for 1 second, wait 5 seconds, and show red-41 vs. red-42, you guess at chance—so what *conceptual* grasp did you supposedly possess at t1?"',
    teachingAnalogy:
      'Writing a phone number in wet sand as a wave washes over it: pointing and saying "that number!" doesn’t mean you’ve stored a usable contact in your address book.',
  },
  {
    id: 'arg-carruthers-vs-proust-metacognition',
    title: 'Carruthers vs. Proust on Animal Metacognition & Type-1 Sensitivity',
    subfield: 'metacognition-rationality-animal',
    proponent: 'Peter Carruthers vs. Joëlle Proust',
    sourceWork: 'Carruthers (2008, 2011) vs. Proust, The Philosophy of Metacognition (2013)',
    premises: [
      'P1 (Empirical Phenomenon): Rhesus macaques and dolphins selectively press an "uncertain / opt-out" key on difficult perceptual trials where error risks losing a reward, choosing instead a guaranteed small reward.',
      'P2 (Carruthers’s Skeptical Challenge): Opt-out behavior can be fully explained by *first-order uncertainty/risk sensitivity*—a weak perceptual signal generates competing approach/avoidance strengths (*do I categorize Left or Right?*), triggering a third world-directed action (*take safe small reward*) WITHOUT any second-order thought about one’s own belief or ignorance.',
      'P3 (Carruthers’s Mindreading-Is-Prior Thesis): True *metarepresentational metacognition* ("I am uncertain about p") requires second-order mental-state concepts derived from a Mindreading faculty—which macaques largely lack.',
      'P4 (Proust’s Procedural Rejoinder): Between blind behavioral reflexes and conceptual second-order metarepresentation lies *procedural metacognition*—non-conceptual *epistemic feelings* (felt uncertainty, fluency, effort) generated by internal predictive-control monitoring that evaluate one’s own cognitive feasibility without requiring Mindreading concepts.',
    ],
    bridgeRule: 'Tripartite Architectural Resolution',
    conclusion:
      'While Carruthers defeats naive *metarepresentational* readings of monkey opt-out tasks, Proust shows animals can possess genuine *procedural, non-conceptual metacognition* via epistemic feelings.',
    steelmanVersion:
      'Both philosophers agree monkeys aren’t thinking propositional sentences like "My belief has low subjective probability"; their clash is whether *sub-propositional epistemic feelings* count as genuine *meta*-cognition (Proust) or merely *first-order world-uncertainty* (Carruthers).',
    classicObjection:
      'Carruthers replies to Proust: a feeling of uncertainty or anxiety *is still first-order* (representing "this target is risky / unclear" out in the world) unless the system represents *the mental state itself* as uncertain!',
    counterReply:
      'Proust counters that epistemic feelings track *internal processing dynamics* (memory retrieval fluency, cue diagnosticity, sensory signal-to-noise)—they functionally regulate *cognitive actions* ("search memory harder" vs. "skip trial"), making them genuinely *epistemic/metacognitive* even without propositional self-concepts.',
    seminarDebateMove:
      'Test students with *Retrospective Confidence Wagering* (betting high or low *after* the stimulus disappears and *before* feedback, e.g., Hampton’s memory-decline paradigm): this rules out simple *stimulus-triggered* conflict and isolates *internal memory-strength monitoring*!',
    teachingAnalogy:
      'Having the "tip-of-the-tongue" feeling that you almost know an actor’s name: you don’t need a formal philosophy class on *beliefs* to feel your own memory signal is weak and decide to check Google.',
  },
];
