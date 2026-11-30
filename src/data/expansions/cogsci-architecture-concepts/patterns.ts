import type {
  CrossConnection,
  KeyDistractor,
  OperationalProtocol,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-modularity-diagnostic',
    title: 'Fodorian vs. Massive Modularity Diagnostic Protocol',
    subfield: 'modularity-nativism',
    purpose:
      'Determine whether an alleged cognitive mechanism (e.g., face perception, Wason cheater detection, or LLM Mixture-of-Experts routing) is a strict Fodorian module, a Carruthersian frugal module, or an isotropic central process.',
    steps: [
      {
        phase: 'Step 1: Encapsulation vs. Penetrability Stress-Test',
        operation:
          'Supply explicit conscious counter-evidence ("this illusion is equal in length", "this smiley face is ink on paper") and check whether the mechanism’s output immediately updates or persists stubbornly.',
        edgeCaseFailure:
          'Confusing *domain specificity* (only cares about faces) with *informational encapsulation* (cannot access top-down beliefs while computing).',
      },
      {
        phase: 'Step 2: Mandatory & Fast Automaticity Check',
        operation:
          'Verify whether the process fires automatically whenever trigger inputs arrive (like hearing speech in your native language as words rather than raw noise) vs. requiring deliberative working memory.',
        edgeCaseFailure:
          'Treating overlearned voluntary skills (like chess openings) as innately modular without checking developmental ontogeny and neural localization.',
      },
      {
        phase: 'Step 3: Proper vs. Actual Domain Audit (Sperber)',
        operation:
          'Separate the ancestral selection target (*proper domain*) from modern cultural hijacks (*actual domain*)—checking whether cultural artifacts trigger false positives.',
        edgeCaseFailure:
          'Rejecting evolutionary modularity simply because a module fires on cartoons, written words, or chatbots.',
      },
      {
        phase: 'Step 4: Input-Routing & Isotropy Gate',
        operation:
          'Ask *how* the module receives the right inputs and integrates outputs: does routing rely on low-level perceptual cues/enzymatic triggers or require global relevance assessment (Fodor’s Input Problem)?',
        edgeCaseFailure:
          'Claiming central abduction is "just a module" without explaining how it selects relevant background facts without combinatorial explosion.',
      },
    ],
    workedCase: {
      scenario:
        'A researcher claims human scientific hypothesis generation is a "Fodorian module" because scientists specialize in narrow fields like organic chemistry.',
      diagnosis:
        'Fails Steps 1, 2, and 4! Scientific theorizing is slow, non-mandatory, deeply sensitive to *any* background evidence across physics/math/history (*isotropic* and *Quinean*), and lacks informational encapsulation—social division of labor is NOT Fodorian cognitive modularity.',
    },
    applyInDebateOrTeaching:
      'Whenever someone invokes "a module for X", immediately ask: "Can explicit knowledge override it mid-run, and how does an input know to go to Module X without a central triage boss?"',
  },
  {
    id: 'protocol-concept-theory-discriminator',
    title: 'Concept Architecture Arbitrator (Definitions vs. Prototypes vs. Exemplars vs. Atomism)',
    subfield: 'concepts-cognitive-penetrability',
    purpose:
      'Diagnose which theory of concepts explains a given behavioral, developmental, or AI representation phenomenon—and where each theory breaks.',
    steps: [
      {
        phase: 'Step 1: Typicality & Gradedness Probe',
        operation:
          'Check whether category verification speed and goodness ratings vary smoothly (*robin* > *ostrich* for BIRD). If yes, rule out pure Classical Necessary-and-Sufficient Definitions.',
        edgeCaseFailure:
          'Assuming graded typicality judgments prove *metaphysical* vagueness—people rate *odd number* typicality (3 > 447) even when strict classical definitions exist (Armstrong, Gleitman & Gleitman 1983)!',
      },
      {
        phase: 'Step 2: Bimodal & Feature-Correlation Test',
        operation:
          'Test categories with two distinct clusters (e.g., tiny-and-white vs. huge-and-black) or correlated features. If the category average (medium-gray) is rejected while specific instances pass, Exemplar Theory beats Prototype Theory.',
        edgeCaseFailure:
          'Ignoring that pure exemplars struggle with brand-new abstract or unexperienced categories like *prime integer greater than a billion*.',
      },
      {
        phase: 'Step 3: Keil Transformation & Essence Override',
        operation:
          'Present cosmetic disguises (a raccoon painted like a skunk). If subjects preserve original category membership based on hidden biological causes rather than surface similarity, Theory-Theory wins over pure similarity models.',
        edgeCaseFailure:
          'Overextending biological essentialism to *artifacts* (coffeepot → birdfeeder), where intended function overrides original material structure.',
      },
      {
        phase: 'Step 4: Pet-Fish Compositionality & Eliminativism Audit',
        operation:
          'Test novel combinations (*pet fish*, *non-flying striped tiger*). Failure of features to compose pushes toward Fodorian Atomism (if compositional cores exist) or Machery’s Pluralism/Eliminativism (multiple distinct memory stores).',
        edgeCaseFailure:
          'Conflating Machery’s *Eliminativism about the psychological natural kind* with denying that humans think with prototypes, exemplars, and theories.',
      },
    ],
    workedCase: {
      scenario:
        'A Vision-Language classifier learns "bird" by storing 10,000 labeled image embeddings, easily classifies robins faster than penguins, yet misclassifies a robotic falcon decoy as a living bird.',
      diagnosis:
        'Exhibits *Exemplar/Prototype* surface similarity (Passes Steps 1–2), yet fails *Step 3 (Theory-Theory essence override)* and struggles on novel boolean compositions (*Step 4*), revealing statistical similarity without causal-explanatory world models.',
    },
    applyInDebateOrTeaching:
      'Keep Armstrong–Gleitman–Gleitman’s *odd number* result in your back pocket: typicality effects prove *prototypes exist as identification heuristics*, NOT that *classical definitions or atomistic cores are absent*!',
  },
  {
    id: 'protocol-firestone-scholl-cp-audit',
    title: 'Firestone & Scholl Cognitive Penetrability Audit',
    subfield: 'concepts-cognitive-penetrability',
    purpose:
      'Audit any alleged empirical demonstration of "top-down" cognitive penetration of perception (human or multimodal AI) against Macpherson’s criteria and Firestone & Scholl’s 6 methodological pitfalls.',
    steps: [
      {
        phase: 'Step 1: Stimulus & Low-Level Equivalence Check',
        operation:
          'Verify that physical stimuli across experimental conditions are strictly matched on luminance, contrast, spatial frequency, and viewing geometry (Pitfall 4: Low-Level Differences).',
        edgeCaseFailure:
          'Comparing "angry Black face" vs. "neutral White face" without equating mean luminance/contrast before claiming racial bias altered perceived brightness.',
      },
      {
        phase: 'Step 2: Attention & Eye-Movement Isolation',
        operation:
          'Confirm spatial fixation and feature-based attention are locked identically across conditions (Pitfall 5: Peripheral Attention)—since shifting attention merely selects *which* input enters an encapsulated module.',
        edgeCaseFailure:
          'Treating "knowing where Waldo is makes you see him faster" as cognitive penetrability of early vision.',
      },
      {
        phase: 'Step 3: Perception vs. Judgment & Demand Controls',
        operation:
          'Use forced-choice psychophysics, catch trials, and masked cover stories to rule out post-perceptual guessing, response bias, memory errors, and experimental demand (Pitfalls 1, 2, 3, 6).',
        edgeCaseFailure:
          'Relying on verbal estimates ("How steep does this hill look in degrees?") instead of blind behavioral matching.',
      },
      {
        phase: 'Step 4: El Greco Visual-Matching Coherence Check',
        operation:
          'Provide a live visual comparison tool in the same scene (e.g., adjustable ramp/disk). Check whether any global perceptual distortion would cancel out on the tool—and verify Macpherson’s *synchronicity* (not diachronic learning).',
        edgeCaseFailure:
          'Claiming heavy-backpack hill steepness distortion persists when participants adjust a visible matching board at the same slant.',
      },
    ],
    workedCase: {
      scenario:
        'Participants primed with moral-disgust words rate a room’s ambient gray lighting slightly darker on a 1–7 numerical scale than participants primed with moral-purity words.',
      diagnosis:
        'Fails *Step 3* (verbal numerical rating invites *Perception vs. Judgment* metaphor conflation and *Demand Bias*) and fails *Step 4* if a live grayscale matching wheel shows zero perceptual shift.',
    },
    applyInDebateOrTeaching:
      'Even if a study passes Steps 1–4, check *Siegel’s Epistemic Question*: is the penetrating prior truth-tracking (reliable Bayesian cue) or epistemically hijacked (wishful seeing)?',
  },
  {
    id: 'protocol-animal-metacognition-audit',
    title: 'Comparative Animal & AI Rationality / Metacognition Audit',
    subfield: 'metacognition-rationality-animal',
    purpose:
      'Distinguish genuine metarepresentational metacognition, Proustian procedural epistemic feelings, first-order risk/reward conditioning, and blind anthropomorphism/anthropodenial in non-human animals and AI agents.',
    steps: [
      {
        phase: 'Step 1: First-Order Associative & Stimulus-Conflict Control',
        operation:
          'Check whether "uncertainty opt-out" can be explained purely by stimulus difficulty plus reinforcement history (Carruthers’s Type-1 competing-strength threshold) without internal monitoring.',
        edgeCaseFailure:
          'Interpreting simple trial-by-trial avoidance of hard stimuli as second-order self-awareness of ignorance.',
      },
      {
        phase: 'Step 2: Prospective / Retrospective Transfer & Delay Gate',
        operation:
          'Test whether the agent can wager or seek information *after* the stimulus disappears (memory-strength monitoring, e.g., Hampton’s delayed match-to-sample decline) AND transfer opt-out immediately to novel stimulus dimensions.',
        edgeCaseFailure:
          'Relying solely on concurrent perceptual trials where external stimulus ambiguity drives choice.',
      },
      {
        phase: 'Step 3: Procedural (Proust) vs. Metarepresentational (Carruthers) Split',
        operation:
          'Determine whether internal monitoring runs via non-conceptual *epistemic feelings* (fluency, felt uncertainty regulating epistemic action) vs. explicit propositional *belief-about-belief* representations passing intentional-ascent or Mindreading links.',
        edgeCaseFailure:
          'Assuming "no human language = zero metacognition", ignoring Proust’s non-conceptual procedural metacognition.',
      },
      {
        phase: 'Step 4: Morgan’s Canon vs. Cladistic Parsimony Balance',
        operation:
          'For biological species, weigh phylogenetic homology (Sober 2005) against Morgan’s Canon; for artificial systems (LLMs/agents) with zero shared ancestry, enforce architectural mechanism verification instead of cladistic shortcuts.',
        edgeCaseFailure:
          'Either blindly denying ape social emotions (*anthropodenial*) or applying biological homology intuitions to silicon next-token predictors (*AI anthropomorphism*).',
      },
    ],
    workedCase: {
      scenario:
        'An LLM writes "I’m 90% confident in this answer, though I might be misremembering" when prompted, while its internal token log-probabilities show high entropy and calibration improves under logit-probing.',
      diagnosis:
        'Verbalized uncertainty often reflects *surface mimetic training* (analogous to Povinelli’s behavior-reading / Carruthersian confabulation) rather than genuine internal access—whereas *internal probability calibration* parallels sub-personal Type-1 uncertainty sensitivity unless causally coupled to epistemic control (checking tools/abstaining) as in Proustian procedural monitoring.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step ladder to separate *Type-1 cue conflict*, *Proustian procedural control*, and *full metarepresentational mindreading* in both primate labs and AI benchmarks.',
  },
];

export const addedWisdom: string[] = [
  'Domain specificity is NOT informational encapsulation: a system can care only about faces yet still be shaped by beliefs; strict Fodorian modularity requires *encapsulation* ("knowing it’s an illusion doesn’t turn it off").',
  'Fodor’s 1983 paradox: the parts of the mind we understand best computationally are dumb peripheral reflexes (modules), while intelligent common sense is *isotropic* and *Quinean*—and therefore resists classical local computation (*Fodor’s First Law*).',
  'Massive Modularity faces Fodor’s 2000 *Input Problem*: if modules are truly walled off, who classifies messy reality to route inputs to the right module without sneaking in a smart central homunculus?',
  'Carruthers saves Massive Modularity by redefining modules around *frugal database search* rather than strict input walls, using *inner speech* (natural language) as the cross-modular integration bus.',
  'Carey’s *Quinian Bootstrapping* resolves the nativism-empiricism stalemate: infants start with modest *Core Knowledge* (objects, agents, 1–3 tracking, ANS) and build genuinely new expressive power (exact integers) via uninterpreted placeholders + analogy.',
  'Baillargeon’s Violation-of-Expectation didn’t merely move Piaget’s age curves earlier—it exposed the *competence vs. motor-performance bottleneck* hiding early object representation behind immature manual search.',
  'Typicality ratings (*robin > penguin*) prove people store heuristic *prototypes*, NOT that concepts *are* prototypes—recall Armstrong, Gleitman & Gleitman’s discovery that subjects rate *3* a more typical odd number than *447*!',
  'Fodor & Lepore’s *Pet Fish* argument is lethal to compositional Prototype Theory: the prototype of *pet fish* (guppy) cannot be built from the prototypes of *pet* (dog) and *fish* (trout).',
  'Fodor’s 1998 *Informational Atomism* avoids compositionality failures by stripping all internal structure from lexical concepts—only to inherit the *Doorknob/DOORKNOB* mystery of brute causal locking.',
  'Machery’s *Doing Without Concepts* (2009) does not deny thoughts exist; it argues *concept* is like *jade*—lumping prototypes, exemplars, and theories into one fake natural kind.',
  'Distinguish three easily confused phenomena in perception: *Diachronic Perceptual Learning* (slow training rewiring modules), *High-Level Content* (seeing *pine tree* Gestalts), and *Synchronic Cognitive Penetrability* (beliefs directly changing visual experience right now).',
  'Siegel’s *Epistemic Downgrade*: when bias or wishful belief penetrates perception, the resulting experience suffers circularity and loses its power to justify that belief.',
  'Firestone & Scholl’s *El Greco Fallacy*: if heavy backpacks genuinely warped visual perception of hill slant globally, they would warp your visual comparison board by the exact same factor and cancel out!',
  'Modern Dual-Process Theory (Evans & Stanovich) defines Type 1 vs. Type 2 by *autonomy vs. working-memory decoupling*, NOT "Type 1 = stupid/biased, Type 2 = rational".',
  'Gigerenzer’s *Ecological Rationality* reframes heuristics via the *Bias–Variance Tradeoff*: ignoring low-validity cues reduces overfitting variance and beats complex optimization out-of-sample (*Less-is-More*).',
  'In comparative psychology, *State Non-Conceptualism* (perceiving without owning concepts) + *Proustian Procedural Epistemic Feelings* + *Sober’s Cladistic Parsimony* let us recognize genuine animal intelligence without naive anthropomorphism or blind anthropodenial.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-fodor-modularity-frame',
    topic: 'Fodorian Modularity, Encapsulation & the Frame Problem',
    subfield: 'modularity-nativism',
    noviceExplanation:
      'Think of your mind as an office building with locked mailroom scanners downstairs (vision, hearing) and a chaotic open-plan detective bullpen upstairs (beliefs and reasoning). The mailroom scanners are *modules*: lightning fast, automatic, and *informationally encapsulated*—even if you *know* the Müller-Lyer arrows are equal, your eye module ignores the memo and still sees one as longer. Upstairs, however, *anything* you believe can suddenly become relevant (*isotropy*), which makes building a computer program for common sense extraordinarily hard (*Fodor’s First Law*).',
    expertDefense:
      'While Fodor’s 9-property syndrome clusters empirically for peripheral input analyzers, informational encapsulation stands as the diagnostic core separating transducer/input architectures from Quinean abductive confirmation. Massive modularists (Cosmides–Tooby, Sperber, Carruthers) attempt to dissolve Fodor’s central pessimism by replacing global Quinean updating with frugal evolutionary heuristics, yet Fodor’s 2000 *input/routing problem* presses whether domain-relevant database selection quietly smuggles global semantic sensitivity back into the gating layer.',
    socraticSequence: [
      'Hold up the Müller-Lyer illusion after measuring both lines with a ruler: "You *know* with 100% certainty they’re equal—so why didn’t your eyes update?"',
      'Now ask: "Could you invent a single rule for a detective saying *ignore everything except fingerprints*?" (Wait for them to realize *any* clue—a receipt, a botany fact—might break an alibi = *Isotropy*!)',
      'Push the punchline: "If vision ignores beliefs, why can computers do vision far better than common-sense detective work?"',
    ],
    memorableAnalogy:
      'A spellchecker vs. a comedy writer: the spellchecker checks bounded local dictionary rules effortlessly (modular); knowing whether a joke lands depends on everything you know about politics, history, and tone (isotropic!).',
    commonAudienceTrap:
      'Conflating *domain specificity* ("only processes faces") with *informational encapsulation* ("cannot consult your beliefs while processing faces")—and wrongly assuming Fodor claims central systems are non-physical.',
  },
  {
    id: 'script-core-knowledge-bootstrapping',
    topic: 'Core Knowledge, Quinian Bootstrapping & Concept Neo-Empiricism',
    subfield: 'modularity-nativism',
    noviceExplanation:
      'Are babies blank slates or born knowing everything? Neither! Elizabeth Spelke showed babies arrive with 4–5 built-in "starter apps" (*Core Knowledge*: solid objects don’t teleport, agents chase goals, small counts 1–3). Yet babies can’t innately grasp "seven" or "fractions." Susan Carey showed how kids level up: they memorize "one, two, three, four, five..." as an empty verbal song first, link 1–3 to their starter apps, and suddenly crack the "+1" pattern—bootstrapping brand-new mathematical concepts!',
    expertDefense:
      'Carey’s *Quinian Bootstrapping* resolves Fodor’s notorious *Mad-Dog Nativism* dilemma without collapsing into Jesse Prinz’s pure perceptual-proxytype empiricism. Because Fodor modeled concept acquisition exclusively as *hypothesis formation and confirmation* over Mentalese primitives, expressive-power increases appeared logically impossible. Carey demonstrates empirically via subset-knowers and anumeric populations that external symbolic placeholder systems paired with analogical structure-mapping and inductive leaps construct genuinely novel conceptual primitives.',
    socraticSequence: [
      'Ask: "If a 2.5-year-old can recite ‘one, two, three, four, five, six’ perfectly, do they know what ‘five’ means?" (Introduce the Give-a-Number task where 2-knowers hand a random handful for 4 or 6!)',
      'Ask: "How could memorizing *meaningless* words help you *learn* a meaning you didn’t already have in your brain?"',
      'Lead them to the bridge: "Once 1, 2, 3 match Core Knowledge object files, noticing that moving right in the word-song always adds *one object* builds the integer concept from placeholders!"',
    ],
    memorableAnalogy:
      'Wooden scaffolding holding up a stone arch: the empty count-list words are temporary wooden poles with zero intrinsic weight-bearing meaning until the keystone (the +1 Cardinal Principle) locks the arch into place.',
    commonAudienceTrap:
      'Thinking Spelke’s Core Knowledge means babies possess adult propositional physics/math concepts—or thinking Prinz’s *proxytypes* are crude static Humean mental snapshots rather than dynamic multimodal perceptual symbols.',
  },
  {
    id: 'script-concepts-pet-fish-machery',
    topic: 'Definitions, Prototypes, Pet Fish & Machery’s Concept Eliminativism',
    subfield: 'concepts-cognitive-penetrability',
    noviceExplanation:
      'What’s in your head when you know the word *bird*? Not a strict dictionary definition ("feathered egg-laying biped")—otherwise *robin* wouldn’t feel more "birdy" than *ostrich*. So psychologists proposed statistical *Prototypes* or stored *Exemplars*, or mini causal *Theories*. Then Fodor dropped the *Pet Fish* bomb: a guppy is a textbook *pet fish*, even though it’s a terrible *pet* and a terrible *fish*! And Edouard Machery concluded: prototypes, exemplars, and theories are three totally different filing cabinets—drop the word *concept* in science!',
    expertDefense:
      'The post-classical concept literature pivots on two orthogonal axes: *epistemic categorization accuracy* (where Exemplars preserve correlated bimodal features and Theory-Theory captures Keil-style kind essences) versus *semantic compositionality* (where Fodor & Lepore 1996 demonstrate prototypes/exemplars fail systematic combination, motivating Informational Atomism). Machery’s (2009) *Heterogeneity Hypothesis* turns the empirical plurality of stored knowledge structures into a natural-kind eliminativist argument, which Weiskopf and Piccinini–Scott resist by separating shared functional/semantic roles from heterogeneous storage implementations.',
    socraticSequence: [
      'Ask everyone to picture a typical *pet* (dog/cat) and a typical *fish* (trout/salmon), then ask for a typical *pet fish* (goldfish/guppy): "Where did bright-orange tiny-in-a-bowl come from?!"',
      'Ask: "Can you have a *prototype* for ‘uncles who live on Jupiter’? Yet do you understand the concept completely?"',
      'Pivot to Machery: "If your brain uses *averages* in one task, *specific memories* in another, and *causal biology* in a third, is ‘concept’ one thing—or a messy umbrella like *jade*?"',
    ],
    memorableAnalogy:
      'Mineralogists discovered *jade* actually names two unrelated minerals (jadeite and nephrite)—so Machery treats *concept* as cognitive science’s *jade*, splitting it into Prototypes, Exemplars, and Causal Theories.',
    commonAudienceTrap:
      'Thinking Machery denies that humans have thoughts or categories, or thinking Armstrong–Gleitman’s typicality scores for *odd numbers* refute classical definitions (they show typicality ratings coexist with strict definitions!).',
  },
  {
    id: 'script-cognitive-penetrability-el-greco',
    topic: 'Cognitive Penetrability, Epistemic Downgrade & Firestone–Scholl’s Six Pitfalls',
    subfield: 'concepts-cognitive-penetrability',
    noviceExplanation:
      'Does fearing someone literally make their neutral face *look* angrier to your eyes, or do you just *judge* them angry afterward? Fiona Macpherson pinned down the exact test: *cognitive penetrability* means a belief changes what you *see right now* even with the exact same light, eye direction, and attention. Susanna Siegel warns that if fear *does* hijack vision, "I saw it with my own eyes!" loses its rational weight. Yet Firestone & Scholl (2016) argue almost every famous lab demonstration fails six sneaky experimental traps—especially the *El Greco Fallacy*!',
    expertDefense:
      'Evaluating top-down effects on perception demands separating *synchronic cognitive penetrability* (Macpherson 2012) from *diachronic perceptual learning* (Pylyshyn 1999) and *peripheral attention shifts*. Epistemically, Siegel (2017) demonstrates that ill-founded cognitive penetration yields *epistemic downgrade* via circular Bayesian wishful seeing—challenging flat Phenomenal Conservatism. Empirically, Firestone & Scholl’s (2016) six-pitfall framework and El Greco visual-matching control force defenders (Lupyan, Clark, Macpherson) to isolate object-specific, attention-matched, demand-free psychophysical signatures rather than post-perceptual response bias.',
    socraticSequence: [
      'Tell the El Greco myth: "Suppose the painter had eye astigmatism that stretched every person 20% taller vertically. Why would his paintings STILL look stretched to *us*?" (Wait for the lightbulb: his canvas stretched 20% too, so it would cancel out!)',
      'Apply it to psychology: "If a heavy backpack makes a hill *look* 10 degrees steeper, what happens if I hand you a visual tilting board right next to the hill?"',
      'Ask the epistemic punchline: "Suppose fear really *did* make a phone look like a weapon—should that visual appearance count as fresh evidence confirming your fear?"',
    ],
    memorableAnalogy:
      'Wearing vertically stretching glasses while tracing a portrait onto an easel inside the same room: both subject and easel stretch identically, so any stretched painting comes from your *hand/judgment*, never your *eyes*!',
    commonAudienceTrap:
      'Treating *looking at a different spot* (spatial attention) or *months of medical training* (diachronic perceptual learning) as proof of *synchronic cognitive penetrability*, or assuming Firestone & Scholl deny high-level perceptual organization altogether.',
  },
  {
    id: 'script-rationality-kahneman-gigerenzer',
    topic: 'Bounded Rationality, Dual-Process Biases & Ecological Less-is-More',
    subfield: 'metacognition-rationality-animal',
    noviceExplanation:
      'Are human minds full of dumb glitches (*Kahneman & Tversky*), or brilliantly adapted shortcuts (*Gigerenzer*)? Herbert Simon started both sides with *Satisficing*: real minds lack infinite time, so we stop once an option is good enough. Kahneman showed our fast *System 1* falls for traps like the Linda Conjunction Fallacy unless slow *System 2* checks the math. Gigerenzer hit back: in messy real life with small data, simple *fast-and-frugal* rules that ignore extra variables actually beat giant statistical formulas by avoiding overfitting!',
    expertDefense:
      'The Great Rationality Debate resolves sharply once framed via Stanovich’s (2011) *Tripartite Architecture* and Gigerenzer & Brighton’s (2009) *Bias–Variance Decomposition*. Stanovich isolates *algorithmic horsepower* (IQ) from *reflective override initiation* and learned *mindware*, explaining dysrationalia without demonizing Type 1 processing. Simultaneously, Gigerenzer’s ecological rationality demonstrates mathematically that in non-compensatory, high-uncertainty regimes, zero-free-parameter heuristics (*Take-the-Best*, *1/N*) slash estimation variance enough to outperform asymptotic Bayesian/regression optimization out-of-sample.',
    socraticSequence: [
      'Run the *German Cities Recognition* prompt: "Which city is bigger—San Diego or San Antonio? Why do non-experts who recognize *one* often beat experts who know stats about both?"',
      'Run the *Linda* prompt: "Why does ‘feminist bank teller’ feel more probable than ‘bank teller’—and what changes when I rephrase it as *100 women like Linda*?"',
      'Ask: "When does throwing away 90% of the data beat a regression equation—and when does it blow up in your face?" (Bias–variance tradeoff vs. deceptive ecology!)',
    ],
    memorableAnalogy:
      'A high-tech regression model is a Formula-1 racecar tuned to one smooth track (low bias, massive crash risk off-road = high variance); a fast-and-frugal heuristic is a rugged Jeep that skips fine tuning and crosses rocky terrain reliably.',
    commonAudienceTrap:
      'Assuming Dual-Process Theory means "System 1 = always wrong, System 2 = always right" (Stanovich shows high-IQ System 2 excels at *rationalizing* bias!), or thinking Gigerenzer claims heuristics work regardless of environmental structure.',
  },
  {
    id: 'script-nonconceptual-animal-metacognition',
    topic: 'Non-Conceptual Content, Proto-Logic & Animal Metacognition',
    subfield: 'metacognition-rationality-animal',
    noviceExplanation:
      'If a chimpanzee or honeybee can’t speak English, can it still *see* subtle shades, reason logically, or know when it’s unsure? Philosophers distinguish *non-conceptual content* (fine-grained perceptual maps richer than our word-concepts) from *intentional ascent* (thinking about thoughts, which Bermúdez says needs language). In animal labs, when monkeys press an "opt-out" key on hard tests, Peter Carruthers says that’s just a gut conflict reflex—while Joëlle Proust argues non-conceptual *epistemic feelings* count as genuine *procedural metacognition*!',
    expertDefense:
      'Cross-pollinating the non-conceptual content literature (Evans, Peacocke, Heck’s State vs. Content distinction, Kelly’s re-identification critique of McDowell) with comparative psychology dismantles the false dichotomy between propositional language-users and blind Skinnerian automata. Bermúdez’s *proto-logic* and Andrews’s *pluralistic folk animal psychology* explain non-linguistic inference and trait/norm tracking, while Sober’s *cladistic parsimony* neutralizes dogmatic Morgan’s-Canon skepticism. The live frontier remains Carruthers’s *Opacity/Mindreading-is-Prior* skepticism versus Proust’s *epistemic-feeling* procedural metacognition.',
    socraticSequence: [
      'Hold up two nearly identical scarlet paint chips: "Can you *see* the difference? Good. Five seconds after I hide them, can you name *which* one is red-41? That’s Kelly’s arrow through McDowell’s *that shade*!"',
      'Present the macaque opt-out key: "If a monkey skips hard trials for a guaranteed small peanut, does it think *I don’t know the answer*, OR does it just feel *weak visual cue → avoid risky gamble*?"',
      'Ask Proust’s rejoinder: "Wait—when you feel a word is on the *tip of your tongue*, are you doing a philosophical syllogism about beliefs, or steering memory with a *felt epistemic signal*?"',
    ],
    memorableAnalogy:
      'Feeling the steering wheel vibrate on ice: you don’t recite a physics thesis *about your belief’s reliability*—yet that sub-propositional feedback signal genuinely monitors control feasibility and tells you to slow down (*procedural metacognition*).',
    commonAudienceTrap:
      'Conflating *Content Non-Conceptualism* with *State Non-Conceptualism* (Heck/Speaks), misreading Morgan’s Canon as an absolute prohibition against animal minds regardless of cladistic homology, or assuming Carruthers says sensory states (pain/redness) are opaque.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Encapsulation vs. Relevance Explosion (The Architectural Seesaw)',
    subfield: 'modularity-nativism',
    mechanics:
      'Making a cognitive system computationally tractable demands restricting what information it can consult (*encapsulation / frugality*), yet restricting information blinds it to unexpected cross-domain clues (*isotropy*). Every cognitive and AI architecture trades off fast bounded safety against open-ended abductive relevance.',
    canonicalExamples: [
      'Fodor (1983): Encapsulated Input Modules vs. Intractable Isotropic Central Systems',
      'Carruthers (2006) vs. Fodor (2000): Frugal Module Databases vs. Input-Routing Regress',
      'Sparse Mixture-of-Experts (MoE) routers vs. dense full-context Transformer attention',
    ],
    recognitionCue: 'Look for a tension between *fast tractability* and *knowing which background facts suddenly matter*.',
    teachingHook: 'Draw a seesaw: Left side = Wall off info (fast, brittle illusions); Right side = Open all doors (smart abduction, Frame Problem freeze!).',
    linkedConceptIds: ['informational-encapsulation', 'isotropy-quineanism-frame', 'fodor-input-routing-problem'],
  },
  {
    name: 'The Competence vs. Performance Bottleneck Pattern',
    subfield: 'modularity-nativism',
    mechanics:
      'A subject fails a task not because the target representation or competence is absent, but because an auxiliary motor, inhibitory, attentional, or linguistic output system bottlenecks performance. Stripping away the bottleneck dramatically shifts developmental and comparative timelines.',
    canonicalExamples: [
      'Baillargeon’s VoE looking-time (3.5 mo) vs. Piaget’s manual-search A-not-B (8–9 mo)',
      'Gigerenzer’s natural-frequency presentation dissolving Bayesian base-rate neglect',
      'Krupenye’s anticipatory eye-tracking vs. verbal Sally-Anne tests in apes & toddlers',
    ],
    recognitionCue: 'Notice two tasks probing the *same* knowledge with wildly different ages/scores when motor or verbal demands change.',
    teachingHook: 'Before concluding "zero concept!", ask: "Did the organism fail the *concept*, or fail the *gloves and grammar* wrapped around the test?"',
    linkedConceptIds: ['piagetian-constructivism-voe', 'core-knowledge-spelke', 'andrews-folk-animal-psychology'],
  },
  {
    name: 'Proper Domain Hijacking (Evolutionary Mismatch / Cultural Recycling)',
    subfield: 'modularity-nativism',
    mechanics:
      'Mechanisms selected for narrow ancestral functions (*proper domain*) use cheap surface triggers that allow novel cultural artifacts (*actual domain*) to activate and repurpose them—explaining both illusions/parasocial traps and rapid cultural invention.',
    canonicalExamples: [
      'Sperber’s faces vs. emojis/masks/car fronts',
      'Dehaene’s Neuronal Recycling (reading hijacking object-contour visual cortex)',
      'Chatbots triggering human Theory-of-Mind and attachment modules',
    ],
    recognitionCue: 'Spot an evolutionary mechanism firing reliably on modern technology or symbols that did not exist in the Pleistocene.',
    teachingHook: 'Evolution builds cheap smoke detectors, not omniscient chemists—so burnt toast triggers the fire alarm (*actual domain* > *proper domain*).',
    linkedConceptIds: ['sperber-proper-actual-domains', 'massive-modularity'],
  },
  {
    name: 'Expressive-Power Paradox & Placeholder Bootstrapping',
    subfield: 'modularity-nativism',
    mechanics:
      'When hypothesis-testing over existing primitives cannot generate genuinely stronger conceptual tools (Fodor’s paradox), learners bypass circularity by internalizing an *uninterpreted external symbol sequence* first, anchoring parts to core intuitions, and leaping via structural analogy.',
    canonicalExamples: [
      'Carey’s Quinian Bootstrapping of natural numbers from count-list placeholders + Core Knowledge 1–3',
      'Children learning fractions/density via algebraic placeholders before full physical understanding',
      'In-context symbol scaffolding / Chain-of-Thought scratchpads extending base model reasoning',
    ],
    recognitionCue: 'Look for learners mastering *empty symbolic syntax* before grasping the target semantics, followed by a sudden qualitative stage leap.',
    teachingHook: 'Learn the syntax song first, anchor the edges, then pull yourself up by your own bootstraps!',
    linkedConceptIds: ['quinian-bootstrapping-carey', 'core-knowledge-spelke', 'conceptual-atomism-mad-dog'],
  },
  {
    name: 'Identification Heuristic vs. Semantic Core Split',
    subfield: 'concepts-cognitive-penetrability',
    mechanics:
      'Repeatedly in philosophy of mind, psychologists measure rapid *identification cues* (prototypes, typicality gradients, stereotypic recognition) and claim they constitute the concept—until compositionality (*pet fish*) or essentialist transformations (*painted raccoon*) expose a deeper semantic or causal core.',
    canonicalExamples: [
      'Armstrong, Gleitman & Gleitman (1983): Odd numbers have graded typicality yet strict classical definitions',
      'Fodor & Lepore (1996): Pet Fish refutes identifying concepts with prototypes',
      'Keil (1989): Biological essence overrides skunk-painted raccoon similarity',
    ],
    recognitionCue: 'Whenever reaction-time typicality is cited against definitions or atomism, check if it only tracks *identification heuristics*!',
    teachingHook: 'How you *spot* gold (shiny yellow—fool’s gold fools you!) is NOT what *gold* means (atomic number 79).',
    linkedConceptIds: ['classical-vs-prototype-concepts', 'pet-fish-compositionality', 'theory-theory-concepts'],
  },
  {
    name: 'Natural-Kind Dissolution (The "Jade" Split)',
    subfield: 'concepts-cognitive-penetrability',
    mechanics:
      'An entrenched folk or scientific umbrella term turns out to group together causally disparate mechanisms obeying different laws, prompting debate between *eliminativists* (split and abolish the umbrella term) and *pluralists* (keep the umbrella for higher-level functional unity).',
    canonicalExamples: [
      'Machery (2009): Eliminating *concept* into Prototypes + Exemplars + Theories vs. Weiskopf’s Pluralism',
      'Evans & Stanovich (2013): Splitting monolithic "System 2" into Algorithmic vs. Reflective Minds',
      'Proust (2013): Splitting monolithic "metacognition" into Procedural vs. Metarepresentational kinds',
    ],
    recognitionCue: 'Spot three incompatible theories all succeeding on *different subsets* of experiments under one broad label.',
    teachingHook: 'Whenever three rival labs each have airtight data for incompatible models, ask: "Are they studying three different mechanisms wearing one name tag?"',
    linkedConceptIds: ['machery-concept-eliminativism', 'exemplar-theory', 'theory-theory-concepts'],
  },
  {
    name: 'Synchronic Penetration vs. Diachronic Tuning / Input Selection',
    subfield: 'concepts-cognitive-penetrability',
    mechanics:
      'Apparent "top-down" cognitive effects on perception systematically fracture into three distinct pathways: (a) shifting gaze/attention *before* perception (*input selection*), (b) slowly rewiring detectors over practice (*diachronic perceptual learning*), or (c) online cognitive states altering perceptual computation itself (*synchronic CP*).',
    canonicalExamples: [
      'Pylyshyn (1999) & Macpherson (2012): Attention selection vs. direct/two-step CP',
      'Radiologist expertise vs. Siegel’s fear-hijacked face perception',
      'Fine-tuning / LoRA weight updates vs. online VLM text-prompt conditioning',
    ],
    recognitionCue: 'Test with two questions: "Did training take weeks, or happen instantaneously from a belief?" and "Can fixed spatial/feature attention explain it away?"',
    teachingHook: 'Pointing your telescope at Mars because you believe astronomers (attention) ≠ your belief bending the glass inside the telescope (penetrability)!',
    linkedConceptIds: ['cognitive-penetrability-macpherson', 'perceptual-learning-vs-cp', 'firestone-scholl-six-pitfalls'],
  },
  {
    name: 'Self-Cancellation Symmetry Trap (El Greco Invariance)',
    subfield: 'concepts-cognitive-penetrability',
    mechanics:
      'Any purported global perceptual distortion across a visual modality must apply symmetrically to *both* the target stimulus and a concurrently viewed visual comparison gauge; if an experimenter’s effect appears on a matching tool, it cancels out if perceptual, exposing post-perceptual judgment bias.',
    canonicalExamples: [
      'Firestone & Scholl (2014, 2016): Heavy backpack / hill slant vs. visual comparison ramp',
      'Stefanucci & Proffitt height/fear matching controls',
      'Diagnostic sanity-check for VLM spatial distortion vs. text-head bias',
    ],
    recognitionCue: 'Any experiment claiming a global motivational state warps size, slant, or distance using verbal estimates or blind matching.',
    teachingHook: 'Ask: "Wait—if the world stretched vertically, wouldn’t the ruler sitting right next to it stretch too?!"',
    linkedConceptIds: ['firestone-scholl-six-pitfalls', 'cognitive-penetrability-macpherson'],
  },
  {
    name: 'Circular Epistemic Laundering (Hijacked Evidence)',
    subfield: 'concepts-cognitive-penetrability',
    mechanics:
      'When an antecedent mental state (fear, prejudice, wishful belief, prompt prior) covertly manufactures or biases the very perceptual appearance or self-report later cited as "independent observational proof," epistemic justification is downgraded via covert circularity.',
    canonicalExamples: [
      'Siegel (2012, 2017): Jack’s fear making Jill’s neutral face look angry → Epistemic Downgrade',
      'Nisbett & Wilson / Carruthers (2011): Confabulated inner-speech rationales masquerading as direct introspection',
      'VLM multimodal prompt-induced visual hallucinations confirming biased user queries',
    ],
    recognitionCue: 'Look for an apparent perceptual or introspective "given" whose hidden causal ancestor is the very hypothesis it claims to confirm.',
    teachingHook: 'Don’t let a prior belief forge its own eyewitness testimony and then plead "I saw it with my own eyes!"',
    linkedConceptIds: ['siegel-epistemic-downgrade', 'mindreading-is-prior-opacity'],
  },
  {
    name: 'Bias–Variance Inversion Under Uncertainty',
    subfield: 'metacognition-rationality-animal',
    mechanics:
      'While complex cue-integrating optimizers dominate in large-sample, stationary, noiseless worlds, *ignoring* cues via simple zero-parameter heuristics slashes estimation variance—reversing dominance rankings in noisy, small-sample, real-world ecologies.',
    canonicalExamples: [
      'Gigerenzer’s Take-the-Best & Recognition Heuristic outperforming multiple regression',
      'DeMiguel et al.’s 1/N equal portfolio beating complex Markowitz optimization out-of-sample',
      'ML regularization / dropout / sparse pruning preventing overfitting',
    ],
    recognitionCue: 'Spot a simple rule beating a sophisticated weighted model specifically on *out-of-sample / small-N* generalization.',
    teachingHook: 'Complex models memorize yesterday’s noise; frugal heuristics survive tomorrow’s surprise.',
    linkedConceptIds: ['ecological-rationality-gigerenzer', 'bounded-rationality-satisficing', 'heuristics-biases-dual-process'],
  },
  {
    name: 'The Lower-vs-Higher Parsimony Deadlock (Morgan vs. Cladistics)',
    subfield: 'metacognition-rationality-animal',
    mechanics:
      'Traditional comparative skepticism treats "simpler associative mechanism" as automatically more parsimonious than "higher cognitive faculty"—yet phylogenetic cladistics reverses parsimony when denying a shared ancestral trait forces positing independent convergent mechanisms.',
    canonicalExamples: [
      'Morgan’s Canon (1894) vs. Sober’s Cladistic Parsimony (2005)',
      'Povinelli & Vonk’s "behavior-reading" control vs. Andrews’s Folk Animal Psychology',
      'Carruthers’s Type-1 uncertainty sensitivity vs. Proust’s procedural metacognition',
    ],
    recognitionCue: 'Watch whether "parsimony" is counting *computational steps inside one brain* vs. *evolutionary character changes on a phylogenetic tree*!',
    teachingHook: 'Two sisters smiling = 1 shared trait, NOT 1 real smile + 1 weird accidental jaw-twitch algorithm!',
    linkedConceptIds: ['morgans-canon-cladistic-parsimony', 'andrews-folk-animal-psychology', 'animal-metacognition-carruthers-proust'],
  },
  {
    name: 'World-Directed Proto-Logic vs. Thought-Directed Ascent',
    subfield: 'metacognition-rationality-animal',
    mechanics:
      'A recurring architectural boundary separates *first-order adaptive sensitivity and inference* about environmental affordances (possible non-conceptually via analog perception, contraries, and procedural epistemic feelings) from *second-order metarepresentation* of thoughts as truth-evaluable states.',
    canonicalExamples: [
      'Bermúdez (2003): First-order proto-logic without speech vs. language-dependent Intentional Ascent',
      'Proust (2013) vs. Carruthers (2008): Procedural epistemic feelings vs. conceptual metarepresentation',
      'Heck (2000) & Speaks (2005): State Non-Conceptualism vs. Content Non-Conceptualism',
    ],
    recognitionCue: 'Ask: "Is the agent tracking *the risky/absent object in the world*, or tracking *its own belief as possibly false*?"',
    teachingHook: 'Navigating the world without words is effortless; putting quotation marks around *your own beliefs* is the hard leap.',
    linkedConceptIds: ['bermudez-thinking-without-words', 'state-vs-content-nonconceptualism', 'animal-metacognition-carruthers-proust'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'cogsci-computation-dynamics',
    targetSuiteTitle: 'Computation, Connectionism & Dynamical Systems',
    bridgeConcept: 'Language of Thought, Systematicity & Fodor’s Frame Problem',
    structuralParallel:
      'Suite 04 asks whether connectionist networks can capture Fodor–Pylyshyn Systematicity without classical symbol syntax; Suite 06 extends that exact divide to *isotropy/Quineanism* (Fodor’s First Law), *Pet Fish compositionality*, and *Quinian bootstrapping* of discrete symbolic rules.',
    keyContrast:
      'Suite 04 focuses on computational *formalism* (Turing vs. PDP vs. dynamical attractors), whereas Suite 06 probes *architectural partitioning* (modules vs. central systems) and *conceptual structure* (prototypes vs. atomism).',
    teachingBridge: 'Show how Fodor’s LoT connects both suites: Systematicity motivates LoT (04), while Pet Fish + Mad-Dog Nativism show the price LoT pays (06)!',
  },
  {
    targetSuiteId: 'cogsci-4e-predictive',
    targetSuiteTitle: '4E Cognition, Enactivism & Predictive Processing',
    bridgeConcept: 'Predictive Coding Top-Down Priors vs. Encapsulation & Cognitive Penetrability',
    structuralParallel:
      'Predictive Processing posits continuous bidirectional top-down generative predictions reaching all the way to V1—putting it on a direct collision course with Fodorian Informational Encapsulation and Firestone & Scholl’s defense of impenetrable early vision.',
    keyContrast:
      'Predictive Processing often treats *all* top-down hierarchical priors as one unified Bayesian cascade, whereas Macpherson and Firestone–Scholl insist on strictly distinguishing *cognitive* belief penetration from *intra-visual* priors and *peripheral attention*.',
    teachingBridge: 'Stage a seminar clash between Andy Clark’s porous predictive brain and Firestone & Scholl’s encapsulated visual module!',
  },
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Mental Representation & Content',
    bridgeConcept: 'Informational Atomism, Non-Conceptual Content & Causal Locking',
    structuralParallel:
      'Fodor’s Informational Atomism (*Concepts*, 1998) directly relies on his asymmetric causal-dependence theory of intentionality from Suite 02, while Evans/Peacocke/Heck’s Non-Conceptual Content debate determines whether perception shares the propositional vehicles of belief.',
    keyContrast:
      'Suite 02 asks *what fixes semantic reference in general* (Millikan teleosemantics vs. Fodor asymmetric dependence); Suite 06 asks *how concepts decompose, develop, and interact with perception*.',
    teachingBridge: 'Trace the Doorknob/DOORKNOB problem: Suite 02’s asymmetric dependence explains *content* once locked, while Suite 06 exposes the *acquisition* gap of how locking forms in the first place!',
  },
  {
    targetSuiteId: 'mind-consciousness-qualia-self',
    targetSuiteTitle: 'Consciousness, Qualia, Attention & the Self',
    bridgeConcept: 'Phenomenal Contrast, Fineness of Grain & Sensory Transparency',
    structuralParallel:
      'Siegel’s Phenomenal Contrast Method asks whether high-level kind properties enter *phenomenal consciousness* itself, while Peacocke vs. McDowell’s Fineness-of-Grain clash tests whether phenomenal color experience outstrips conceptual repertoire.',
    keyContrast:
      'Suite 03 investigates *the metaphysics of qualia and first-person awareness* (zombie/Mary/HOT); Suite 06 tests *cognitive architecture boundaries* (thin vs. thick perceptual content and concept-possession conditions).',
    teachingBridge: 'Pair Carruthers’s *Opacity of Mind* (propositional attitudes opaque, sensory states globally broadcast) with Suite 03’s Higher-Order Thought vs. First-Order qualia debates!',
  },
  {
    targetSuiteId: 'neuro-self-psychiatry',
    targetSuiteTitle: 'Neurophilosophy of Self, Agency & Psychiatry',
    bridgeConcept: 'Confabulation, Delusional Belief Formation & Epistemic Hijacking',
    structuralParallel:
      'Carruthers’s *Opacity of Mind* draws heavily on split-brain confabulation and Nisbett–Wilson attribution errors, while Siegel’s *Epistemic Downgrade* models how hyper-salient aberrant priors hijack perception in clinical delusions and paranoia.',
    keyContrast:
      'Suite 09 models clinical neuropathology (Capgras, schizophrenia, addiction); Suite 06 maps the normal architectural baseline of self-knowledge, perception, and cognitive penetration.',
    teachingBridge: 'Explain Capgras or paranoid perception as an extreme clinical limit case of Siegel’s *Bayesian Wishful/Fearful Seeing*!',
  },
  {
    targetSuiteId: 'ai-foundations-semantics',
    targetSuiteTitle: 'Foundations of AI, Syntax, Semantics & Grounding',
    bridgeConcept: 'Poverty of the Stimulus, Proxytypes & Compositional Generalization',
    structuralParallel:
      'Chomsky’s Poverty of the Stimulus, Prinz’s perceptual Proxytypes, and Carey’s Quinian Bootstrapping directly frame 2023–2026 debates over whether text-only LLMs acquire grounded concepts without sensory proxytypes or achieve human-like sample-efficient compositional generalization (Lake & Baroni 2023).',
    keyContrast:
      'Classic CogSci contrasted innate symbolic grammars with small-scale connectionism; contemporary AI confronts trillion-token statistical architectures that mimic syntactic productivity while diverging from infant Core Knowledge.',
    teachingBridge: 'Use Prinz’s *Proxytype* vs. Fodor’s *Atomism* to test students on whether Multimodal VLMs solve Harnad’s Symbol Grounding Problem!',
  },
  {
    targetSuiteId: 'ai-agency-agi-limits',
    targetSuiteTitle: 'AI Agency, World Models, AGI & Computational Limits',
    bridgeConcept: 'Frame Problem, Dual-Process Reasoning & Comparative Theory-of-Mind Benchmarks',
    structuralParallel:
      'Fodor’s cognitive Frame Problem (isotropy/Quineanism), Kahneman vs. Gigerenzer’s System 1/2 vs. ecological sparsity, and Andrews’s critique of surface "behavior-reading" in Theory-of-Mind tests directly shape modern AGI reasoning and benchmark design.',
    keyContrast:
      'Philosophers diagnose *structural bottlenecks* in biological minds; AGI alignment and benchmark researchers evaluate whether test-time compute (Chain-of-Thought) overcomes System-1 errors or mimics Theory-of-Mind via textual pattern-matching.',
    teachingBridge: 'Ask: "When an LLM solves Sally-Anne yet fails if the box is transparent, is it exhibiting Povinelli-style *behavior-reading* instead of mental-state modeling?"',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-domain-specificity-vs-encapsulation',
    trapName: 'Domain Specificity = Encapsulation Conflation',
    subfield: 'modularity-nativism',
    severity: 'Lethal',
    confusedPair: 'Domain Specificity vs. Informational Encapsulation',
    whySmartLearnersFallForIt:
      'Both sound like "keeping things separate," and Fodor treats both as typical module properties.',
    exactDistinction:
      '*Domain specificity* restricts *what inputs* trigger a system (input-topic narrowness); *informational encapsulation* restricts *what stored beliefs/knowledge* the system can consult while computing its output (walling out top-down beliefs).',
    primarySourceDisproof:
      'Jerry Fodor, The Modularity of Mind (1983), pp. 64–71; Coltheart (1999) distinguishes domain-specific yet non-encapsulated cognitive systems.',
    quickDiagnosticTest:
      'Ask: "Does the system only care about topic X (domain specific), OR does it ignore explicit counter-beliefs while running (encapsulated)?"',
    argueToExposeIt:
      'A chess grandmaster’s endgame knowledge is highly domain-specific, yet NOT encapsulated—it freely integrates explicit strategic plans and opponent psychology!',
  },
  {
    id: 'dist-isotropy-vs-quineanism',
    trapName: 'Isotropy vs. Quineanism Swap',
    subfield: 'modularity-nativism',
    severity: 'Subtle',
    confusedPair: 'Isotropy vs. Quineanism',
    whySmartLearnersFallForIt:
      'Both appear together in Part IV of Fodor (1983) as reasons central belief fixation beats computation.',
    exactDistinction:
      '*Isotropy* means *any* fact from *any* domain in the belief store is potentially evidentially relevant to confirming any hypothesis; *Quineanism* means confirmation depends on *global holistic properties* of the whole system (overall simplicity, conservatism, coherence).',
    primarySourceDisproof:
      'Jerry Fodor, The Modularity of Mind (1983), pp. 105–108.',
    quickDiagnosticTest:
      'Relevance *source* ("could botany overturn an alibi?") = Isotropy; Acceptance *norm* ("is the total web simpler?") = Quineanism.',
    argueToExposeIt:
      'You could theoretically have a local non-Quinean rule that still checks facts from everywhere (isotropic), or a holistic simplicity metric restricted to one domain (Quinean without full isotropy)—Fodor argues central cognition has *both*.',
  },
  {
    id: 'dist-core-knowledge-vs-mad-dog',
    trapName: 'Core Knowledge = Radical Concept Nativism Trap',
    subfield: 'modularity-nativism',
    severity: 'Classic',
    confusedPair: 'Spelke’s Core Knowledge vs. Fodor’s Radical Concept Nativism',
    whySmartLearnersFallForIt:
      'Both are labeled "Nativism" in cognitive science textbooks.',
    exactDistinction:
      'Fodor (1975/1981) claimed *virtually all lexical concepts* (even CARBURETOR and BACHELOR) are unlearned innate atoms; Spelke (2007/2022) posits only 4–5 ancient *pre-linguistic Core Knowledge systems* (objects, agents, 1–3 tracking, ANS, geometry), explicitly agreeing higher cultural concepts are constructed later.',
    primarySourceDisproof:
      'Spelke & Kinzler (2007); Susan Carey, The Origin of Concepts (2009), Ch. 3 & 8.',
    quickDiagnosticTest:
      'Does the view say *SEVEN* and *CARBURETOR* are innate (Fodor), or only *object continuity + approximate magnitude* (Spelke)?',
    argueToExposeIt:
      'Carey uses Spelke’s Core Knowledge *as the launching pad* to refute Fodor’s Radical Nativism via Quinian Bootstrapping!',
  },
  {
    id: 'dist-fodor-1998-innate-vs-locked',
    trapName: 'Fodor 1981 vs. Fodor 1998 Retreat Oversight',
    subfield: 'modularity-nativism',
    severity: 'Lethal',
    confusedPair: 'Fodor’s 1981 Mad-Dog Nativism vs. 1998 Causal Locking',
    whySmartLearnersFallForIt:
      'Textbooks repeat "Fodor thinks CARBURETOR is innate" without noting Fodor’s explicit 1998 revision.',
    exactDistinction:
      'In 1975/1981, Fodor concluded primitive lexical concepts must be *innate*; in *Concepts* (1998), Fodor explicitly *rejects* Mad-Dog Nativism, arguing CARBURETOR is *not* innate—it is *acquired non-rationally* via brute mind–world *nomological locking* triggered by stereotypical experiences (not hypothesis testing!).',
    primarySourceDisproof:
      'Jerry Fodor, Concepts: Where Cognitive Science Went Wrong (1998), Ch. 6 ("Mad Dog Nativism Revisited").',
    quickDiagnosticTest:
      'Check the year/argument: Hypothesis-testing impossibility → 1975/81 Nativism; Brute stereotypical locking → 1998 Atomism.',
    argueToExposeIt:
      'Still, Laurence & Margolis (2002) show Fodor’s 1998 retreat replaces "innate carburetor" with the equally mysterious *Doorknob/DOORKNOB locking gap*!',
  },
  {
    id: 'dist-proper-vs-actual-domain',
    trapName: 'Proper vs. Actual Domain Inversion',
    subfield: 'modularity-nativism',
    severity: 'Subtle',
    confusedPair: 'Sperber’s Proper Domain vs. Actual Domain',
    whySmartLearnersFallForIt:
      '"Actual" sounds like the *real/correct* biological target, while "proper" sounds abstract.',
    exactDistinction:
      'For Sperber (1994), the *proper domain* is the evolutionary class of inputs the module was naturally selected to handle (real human faces); the *actual domain* is whatever stimuli *actually* trigger it in the current environment (emojis, masks, toast patterns).',
    primarySourceDisproof:
      'Dan Sperber, "Modularity and Relevance" (1994), pp. 51–53.',
    quickDiagnosticTest:
      '*Proper* = evolutionary *purpose*; *Actual* = *all* things currently firing the trigger.',
    argueToExposeIt:
      'An emoji is in the face-module’s *actual* domain today precisely because it mimics cues from its ancestral *proper* domain!',
  },
  {
    id: 'dist-typicality-refutes-definitions',
    trapName: 'Typicality Effects Refute Classical Definitions Fallacy',
    subfield: 'concepts-cognitive-penetrability',
    severity: 'Lethal',
    confusedPair: 'Categorization Typicality Gradients vs. Absence of Definitional Cores',
    whySmartLearnersFallForIt:
      'Rosch’s typicality data is universally taught as the death blow to the Classical Theory.',
    exactDistinction:
      'Armstrong, Gleitman & Gleitman (1983) proved people give strong typicality ratings even for strictly defined concepts like *ODD NUMBER* (3 > 447) and *FEMALE* (mother > waitress). Thus typicality effects only show *identification procedures* are graded—they do NOT prove concepts lack classical or atomistic semantic cores!',
    primarySourceDisproof:
      'Armstrong, Gleitman & Gleitman, "What Some Concepts Might Not Be" (Cognition, 1983); Fodor (1998).',
    quickDiagnosticTest:
      'Ask: "Does *3* feeling like a better odd number than *447* mean oddness lacks a strict definition (`2n + 1`)?"',
    argueToExposeIt:
      'Separate *categorization heuristics* (fast graded guessing) from *metaphysical/semantic concept identity* (exact extension conditions).',
  },
  {
    id: 'dist-machery-denies-thoughts',
    trapName: 'Machery Denies Prototypes & Theories Exist',
    subfield: 'concepts-cognitive-penetrability',
    severity: 'Classic',
    confusedPair: 'Concept Eliminativism vs. Denying Prototypes/Exemplars/Theories',
    whySmartLearnersFallForIt:
      '"Eliminativism" reminds students of Churchland denying folk-psychological beliefs exist at all.',
    exactDistinction:
      'Machery (2009) enthusiastically affirms that prototypes, exemplars, and causal theories *all exist* in human memory! He eliminates only the umbrella term *concept* because those three structures do not form one unified scientific natural kind.',
    primarySourceDisproof:
      'Edouard Machery, Doing Without Concepts (2009), Ch. 1 & 8.',
    quickDiagnosticTest:
      'Compare *jade*: splitting jade into jadeite + nephrite doesn’t deny those green stones exist!',
    argueToExposeIt:
      'Machery’s target is *scientific taxonomy* ("concept" isn’t a single natural kind), not the reality of human semantic memory.',
  },
  {
    id: 'dist-high-level-content-vs-cp',
    trapName: 'High-Level Perceptual Content = Cognitive Penetrability',
    subfield: 'concepts-cognitive-penetrability',
    severity: 'Lethal',
    confusedPair: 'Thick/High-Level Perceptual Content (Siegel) vs. Synchronic Cognitive Penetrability',
    whySmartLearnersFallForIt:
      'Susanna Siegel champions both high-level perceptual content (pine trees) and epistemic critiques of cognitive penetration!',
    exactDistinction:
      'Whether visual experience represents high-level kind properties (*pine tree*, *causation*) is logically distinct from whether *current beliefs/desires* synchronically alter perception: a trained radiologist’s module can represent high-level *tumor* properties via *diachronic perceptual learning* while remaining 100% *synchronically encapsulated*!',
    primarySourceDisproof:
      'Susanna Siegel (2010, 2012); Fiona Macpherson (2012); Zenon Pylyshyn (1999).',
    quickDiagnosticTest:
      'Check if the expert’s perception flips back when told "that’s a fake X-ray." If it *doesn’t* flip back, high-level content ≠ synchronic CP!',
    argueToExposeIt:
      'High-level content asks *what* perception represents; cognitive penetrability asks *whether central beliefs causally steer it online*.',
  },
  {
    id: 'dist-attention-as-cp',
    trapName: 'Spatial/Feature Attention Confused with Cognitive Penetrability',
    subfield: 'concepts-cognitive-penetrability',
    severity: 'Classic',
    confusedPair: 'Attentional Input Selection vs. Direct Cognitive Penetrability',
    whySmartLearnersFallForIt:
      'Beliefs clearly direct where you look and what features you attend to, which genuinely changes what you end up seeing!',
    exactDistinction:
      'On Macpherson’s (2012) and Pylyshyn’s (1999) definitions, shifting spatial or feature-based attention merely changes *which inputs* reach early vision (like turning your head or wearing colored filters)—genuine CP requires cognitive states altering perceptual processing *given fixed input and fixed attention*.',
    primarySourceDisproof:
      'Fiona Macpherson (2012); Firestone & Scholl (2016), Pitfall 5 ("Peripheral Attention").',
    quickDiagnosticTest:
      'Apply the *flashlight test*: pointing a flashlight at a red apple changes what you see without altering how your visual module processes light!',
    argueToExposeIt:
      'If turning your head or shifting attention counted as CP, Fodorian encapsulation would be trivially false whenever you decide to open your eyes!',
  },
  {
    id: 'dist-all-cp-epistemically-bad',
    trapName: 'All Top-Down Penetration Causes Epistemic Downgrade',
    subfield: 'concepts-cognitive-penetrability',
    severity: 'Subtle',
    confusedPair: 'Reliable Bayesian Priors vs. Hijacked/Wishful Penetration',
    whySmartLearnersFallForIt:
      'Siegel’s famous Jack-and-Jill example shows cognitive penetration ruining perceptual justification.',
    exactDistinction:
      'Siegel (2017) explicitly distinguishes *ill-founded / biased* penetration (fear/wishful seeing hijacking vision → *epistemic downgrade*) from *well-founded / truth-tracking* cognitive priors or expertise (which can *preserve or upgrade* epistemic justification when not double-counting evidence).',
    primarySourceDisproof:
      'Susanna Siegel, The Rationality of Perception (2017), Ch. 2 & 5.',
    quickDiagnosticTest:
      'Ask: "Is the penetrating prior epistemically warranted & independent, or circular/wishful?"',
    argueToExposeIt:
      'If every top-down prior downgraded knowledge, Bayesian perception and expert medical diagnosis would automatically collapse into irrationality!',
  },
  {
    id: 'dist-system1-bad-system2-good',
    trapName: 'System 1 = Irrational, System 2 = Rational Caricature',
    subfield: 'metacognition-rationality-animal',
    severity: 'Classic',
    confusedPair: 'Type 1 vs. Type 2 Processing vs. Normative Irrationality vs. Rationality',
    whySmartLearnersFallForIt:
      'Pop-psychology summaries of *Thinking, Fast and Slow* routinely villainize System 1 and sanctify System 2.',
    exactDistinction:
      'Evans & Stanovich (2013) prove Type 1 vs. Type 2 is defined by *autonomy and working-memory load*, NOT normative accuracy: Type 1 generates accurate expert intuitions and ecologically rational shortcuts, while Type 2 often executes *biased motivated reasoning* when lacking statistical *mindware*.',
    primarySourceDisproof:
      'Jonathan St. B. T. Evans & Keith E. Stanovich, "Dual-Process Theories of Higher Cognition" (Perspectives on Psychological Science, 2013).',
    quickDiagnosticTest:
      'Remember Stanovich’s finding: high-IQ Type 2 thinkers show *just as much* myside bias as low-IQ thinkers—they just invent cleverer rationalizations!',
    argueToExposeIt:
      'Never equate *architectural speed/autonomy* (Type 1 vs. 2) with *epistemic correctness* (biased vs. rational).',
  },
  {
    id: 'dist-iq-equals-rationality',
    trapName: 'Algorithmic IQ = Reflective Rationality Conflation',
    subfield: 'metacognition-rationality-animal',
    severity: 'Subtle',
    confusedPair: 'Stanovich’s Algorithmic Mind vs. Reflective Mind',
    whySmartLearnersFallForIt:
      'Both belong inside classic "System 2" and feel like "being smart."',
    exactDistinction:
      'The *Algorithmic Mind* (measured by standard IQ tests) captures raw computational/working-memory capacity *when explicitly instructed to solve a problem*; the *Reflective Mind* governs *epistemic dispositions* (spontaneously noticing cognitive traps, questioning intuition, actively open-minded thinking).',
    primarySourceDisproof:
      'Keith E. Stanovich, Rationality and the Reflective Mind (2011), Ch. 2–3.',
    quickDiagnosticTest:
      'Why do high-IQ minds fail *dysrationalia* tests? High Algorithmic horsepower + lazy/miserly Reflective Mind (or missing Mindware)!',
    argueToExposeIt:
      'IQ tests tell you how fast the car’s engine runs, NOT whether the driver bothers to check the brakes before hitting a curve.',
  },
  {
    id: 'dist-state-vs-content-ncc',
    trapName: 'State vs. Content Non-Conceptualism Conflation',
    subfield: 'metacognition-rationality-animal',
    severity: 'Lethal',
    confusedPair: 'State Non-Conceptualism vs. Content Non-Conceptualism',
    whySmartLearnersFallForIt:
      'Both are called "Non-Conceptualism" and both appeal to animal perception and fine-grained shades.',
    exactDistinction:
      '*Content Non-Conceptualism* claims perceptual experiences carry a *non-propositional, non-conceptual kind of content* (e.g., analog scenario maps); *State Non-Conceptualism* (Heck 2000; Speaks 2005) claims a subject can *enter* a perceptual state without *possessing* the concepts that specify its correctness conditions—even if the content itself is Russellian/propositional!',
    primarySourceDisproof:
      'Richard G. Heck (2000), "Nonconceptual Content and the ‘Space of Reasons’"; Jeff Speaks (2005).',
    quickDiagnosticTest:
      'Ask: "Does Fineness of Grain prove perception uses *non-conceptual stuff* (Content), or merely that perceivers lack *word concepts* for it (State)?"',
    argueToExposeIt:
      'Fineness of grain and infant perception prove *State* Non-Conceptualism easily; proving *Content* Non-Conceptualism requires an independent argument about analog/iconic structure!',
  },
  {
    id: 'dist-morgans-canon-absolute',
    trapName: 'Blind Morgan’s-Canon Conservatism vs. Cladistic Parsimony',
    subfield: 'metacognition-rationality-animal',
    severity: 'Classic',
    confusedPair: 'Morgan’s Canon as Asymmetric Behaviorism vs. Sober’s Cladistic Parsimony',
    whySmartLearnersFallForIt:
      'Textbook Morgan’s Canon sounds like timeless scientific rigor ("always prefer the lowest explanation").',
    exactDistinction:
      'Elliott Sober (2005) proved that in closely related species (humans and chimpanzees), assuming *one* shared ancestral cognitive mechanism is evolutionarily *more parsimonious* (1 evolutionary event) than denying it in chimps and inventing a complex ad-hoc lower proxy (2 events)—and Morgan himself warned against ignoring evidence for higher faculties!',
    primarySourceDisproof:
      'Elliott Sober (2005), "Comparative Psychology Meets Evolutionary Biology"; C. Lloyd Morgan (1894), Ch. 3 caveat.',
    quickDiagnosticTest:
      'Check *homology vs. analogy*: shared primate ancestor → cladistic parsimony can favor *higher* shared cognition; distant octopus → don’t shortcut via human homology!',
    argueToExposeIt:
      'Blindly treating lower-level mechanisms as "simpler" mistakes *cognitive hierarchy* for *evolutionary parsimony*.',
  },
  {
    id: 'dist-opacity-all-states',
    trapName: 'Carruthers’s Opacity Applied to Pain & Sensory Experience',
    subfield: 'metacognition-rationality-animal',
    severity: 'Lethal',
    confusedPair: 'Opacity of Propositional Attitudes vs. Transparency of Sensory/Affective States',
    whySmartLearnersFallForIt:
      'The book title *The Opacity of Mind* sounds like Carruthers thinks *nothing* inside your mind is directly accessible.',
    exactDistinction:
      'Under Carruthers’s *Interpretive Sensory-Access (ISA)* theory, *sensory and affective states* (visual experiences, pain, emotional arousal, inner speech) ARE directly accessible via global workspace broadcasting; ONLY *non-sensory propositional attitudes* (beliefs, desires, decisions, judgments) are opaque and known via inward Mindreading!',
    primarySourceDisproof:
      'Peter Carruthers, The Opacity of Mind (2011), Ch. 1–2 ("The Interpretive Sensory-Access Account").',
    quickDiagnosticTest:
      'Ask: "Does Carruthers say you infer you’re *in pain* by watching yourself wince?" NO—pain is sensory/affective! You infer your *beliefs/motives* by interpreting behavior + inner speech.',
    argueToExposeIt:
      'ISA literally stands for *Interpretive SENSORY-Access*—sensory states are the transparent input *used* to interpret opaque attitudes!',
  },
];
