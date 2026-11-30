import type {
  CrossConnection,
  KeyDistractor,
  OperationalProtocol,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-descartes-interaction-audit',
    title: 'Dualist Modal & Interaction Stress-Test Protocol',
    subfield: 'dualism-interaction',
    purpose:
      'Diagnose whether an anti-physicalist argument succeeds on modal metaphysics AND survives Elisabeth’s interaction / Kim’s pairing / self-stultification constraints.',
    steps: [
      {
        phase: 'Step 1: Conceivability Basis Audit',
        operation:
          'Check whether the argument rests on mere *epistemic doubt* (invalid Masked Man Fallacy) or *complete-essence / informative-designator conceivability* (Meditation VI, Swinburne, Chalmers).',
        edgeCaseFailure:
          'Conflating "I can imagine mind without body" with "I know all essential properties of consciousness" without answering Arnauld or the Phenomenal Concept Strategy.',
      },
      {
        phase: 'Step 2: Substance vs. Property Separation',
        operation:
          'Verify whether the conclusion establishes a separable *immaterial bearer* (Substance Dualism) or merely an *irreducible property* anchored to a brain (Property Dualism).',
        edgeCaseFailure:
          'Jumping from "qualia aren’t neural properties" straight to "therefore an immortal soul leaves the body at death".',
      },
      {
        phase: 'Step 3: Causal Interface & Pairing Gate',
        operation:
          'Ask how the immaterial/non-physical factor affects matter without violating vector momentum conservation, quantum Born-rule closure, or Kim’s spatial Pairing requirement.',
        edgeCaseFailure:
          'Hand-waving "quantum indeterminacy lets the soul steer synapses" while ignoring thermal decoherence timescales (Tegmark) and probabilistic Born-rule violation.',
      },
      {
        phase: 'Step 4: Epiphenomenalist Self-Stultification Check',
        operation:
          'If the theorist retreats to epiphenomenalism to preserve physical Closure, test whether their theory leaves room to explain how we *know* or *report* our own qualia.',
        edgeCaseFailure:
          'Claiming "pain causes me to cry out" while simultaneously endorsing epiphenomenalism.',
      },
    ],
    workedCase: {
      scenario:
        'A Neo-Cartesian proposes that human subjects are non-spatial souls formed by brain complexity, yet never alters physical energy because it biases quantum synaptic probabilities.',
      diagnosis:
        'Passes Step 2 (if emergent soul) and partially dodges *initial* pairing if tied to one brain’s origin, yet fails Step 3: biasing quantum probabilities breaks statistical Born-rule Closure and encounters severe thermal decoherence in wet warm cortical synapses.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step gauntlet whenever anyone defends substance or interactionist property dualism in seminar.',
  },
  {
    id: 'protocol-kim-exclusion-arbitrator',
    title: 'Mental Causation & Exclusion Escape Arbitrator',
    subfield: 'physicalism-supervenience',
    purpose:
      'Pinpoint which exact premise of Kim’s Exclusion Argument a non-reductive physicalist rejects, and expose the hidden metaphysical price of each escape route.',
    steps: [
      {
        phase: 'Step 1: Verify Supervenience / Grounding Modality',
        operation:
          'Check whether M supervenes on P *metaphysically* (required for Physicalism + Bennett’s vacuity reply) or merely *nomologically* (Property Dualism!).',
        edgeCaseFailure:
          'Claiming to be a physicalist while allowing metaphysical zombies (which collapses into Property Dualism).',
      },
      {
        phase: 'Step 2: Test Causal Closure (CDP) vs. Strong Emergence',
        operation:
          'Check whether M adds *new* fundamental causal powers outside P (Strong Emergence, violating CDP) or stays strictly within P’s causal powers (Weak Emergence / Subset Physicalism).',
        edgeCaseFailure:
          'Claiming "emergent mental forces push neurons around differently than physics alone predicts" while still calling oneself a physicalist.',
      },
      {
        phase: 'Step 3: Select the Anti-Exclusion Mechanism',
        operation:
          'Identify the exact anti-exclusion move: (a) Reduction (M = P), (b) Yablo’s Proportionality, (c) Shoemaker–Wilson Subset Inclusion, or (d) Interventionist Realization-Insensitivity.',
        edgeCaseFailure:
          'Appealing to Davidson’s Token Identity alone without answering how *mental properties* (not merely bare event tokens) make a causal difference.',
      },
      {
        phase: 'Step 4: Apply Block’s Causal Drainage Check',
        operation:
          'Check whether the physicalist’s exclusion rule would accidentally drain causation away from biology, chemistry, and geology into bottomless microphysics.',
        edgeCaseFailure:
          'Accepting Kim’s "only fundamental micro-states really cause anything" without noticing it destroys every special science!',
      },
    ],
    workedCase: {
      scenario:
        'A philosopher says: "Intentions aren’t identical to specific neural firing vectors, yet they cause arm movements because any physical realizer in the intention-equivalence class triggers the motor cortex equally well."',
      diagnosis:
        'Cleanly executes Step 3(b)/(d) via *Proportionality* (Yablo) and *Realization-Insensitivity* (List & Menzies / Woodward), respecting CDP while resisting over-specific micro-exclusion—though Kim’s "explanatory relevance vs. ontic generation" follow-up still awaits engagement.',
    },
    applyInDebateOrTeaching:
      'Print Kim’s 4-cornered diamond diagram alongside these 4 diagnostic checks to map any mental-causation paper in 90 seconds.',
  },
  {
    id: 'protocol-mr-and-ai-substrate-audit',
    title: 'Multiple Realizability & Substrate-Independence Audit',
    subfield: 'functionalism-multiple-realizability',
    purpose:
      'Audit whether an alleged biological, cross-species, or AI mental equivalence genuinely satisfies Polger–Shapiro’s Official Recipe and survives Block’s Absent Qualia / Blockhead tests.',
    steps: [
      {
        phase: 'Step 1: Grain-Size Matching (Official Recipe i–ii)',
        operation:
          'Specify the mental function M and the physical mechanisms P1, P2 at *matched levels of explanatory precision* to check whether they really execute the *same* function.',
        edgeCaseFailure:
          'Comparing vague folk function ("seeing" or "opening bottles") against hyper-detailed physical structures (compound eyes vs. human eyes).',
      },
      {
        phase: 'Step 2: Causal Relevance & Intraspecific Variation (iii–iv)',
        operation:
          'Verify the lower-level hardware differences actually matter *for* realizing M and exceed normal variation within a single species/class.',
        edgeCaseFailure:
          'Counting superficial color, casing, or trivial neuron-count noise as "Multiple Realization".',
      },
      {
        phase: 'Step 3: Blockhead Internal-Algorithmic Test',
        operation:
          'Rule out shallow behaviorism/memorized lookup trees by verifying compositional, counterfactual, and mechanistic internal processing (psychologism).',
        edgeCaseFailure:
          'Treating passing a short behavioral/Turing test as sufficient for genuine cognitive understanding.',
      },
      {
        phase: 'Step 4: China-Brain / Russellian Intrinsic Grounding Check',
        operation:
          'Even after functional isomorphism passes, ask whether *functional topology alone* suffices for phenomenal qualia or requires biological/intrinsic quiddity constraints.',
        edgeCaseFailure:
          'Assuming "silicon executes the same matrix math" automatically settles conscious *feeling* without engaging Block (1978) or Chalmers/Goff.',
      },
    ],
    workedCase: {
      scenario:
        'An engineer argues: "Octopus brains and human brains lack shared cortical lamination yet both solve complex maze navigation, proving navigation is multiply realized; therefore an LLM solving maze prompts has identical spatial cognition and pain qualia."',
      diagnosis:
        'Fails Step 1 (octopus navigation vs. LLM text-maze token prediction may not execute the same *spatial-egocentric navigation* function at matched grain!), fails Step 3 unless internal spatial representations are verified beyond training-corpus memorization, and leaps over Step 4 (functional competence ≠ China-Brain phenomenal qualia!).',
    },
    applyInDebateOrTeaching:
      'Essential bridge between classical 1967–2016 MR philosophy and 2023–2026 AI consciousness evaluation.',
  },
];

export const addedWisdom: string[] = [
  'Kim’s Pairing Problem hits non-spatial dualism even harder than Elisabeth’s contact objection: without spatial coordinates, nothing connects Soul A to Body A rather than identical Body B.',
  'Epiphenomenalism buys harmony with physical Causal Closure at the unbearable price of self-stultification: if pain doesn’t cause your speech, you’d cry "Ouch!" identically as a zombie.',
  'Malebranche’s Occasionalism and Leibniz’s Pre-Established Harmony prove a timeless methodological lesson: perfect empirical brain-mind correlation NEVER by itself distinguishes interaction from parallelism.',
  'Property Dualism ≠ Non-Reductive Physicalism: Property Dualists allow metaphysical zombies (only nomological psychophysical laws), whereas Physicalists require metaphysical necessity/grounding.',
  'Post-Kripke, Identity Theorists cannot hide behind "contingent identity": rigid designators make "pain = C-fibers" *necessary if true*—creating the modal zombie battleground.',
  'Jaworski’s Neo-Aristotelian Hylomorphism replaces ghost-substances with irreducible biological/cognitive *structure*—but must still explain whether structure alters microphysics (Strong Emergence) or obeys CDP.',
  'Davidson’s Anomalous Monism reconciles causal interaction with no mental laws via Token Identity—yet leaves mental *properties* dangling like decorative paint on a brick (Kim’s property-epiphenomenalism critique).',
  'Weak Supervenience allows a physically identical zombie world next door; Strong Supervenience locks duplicates across worlds; Global Supervenience accommodates Twin-Earth externalism.',
  'Escape Hempel’s Dilemma ("current physics = false, ideal physics = empty") via the *Via Negativa*: physical = fundamental reality contains zero basic experiential or intentional primitives.',
  'In Yablo’s Proportionality, macro-mental intentions can actually *beat* hyper-specific neural micro-states whenever behavior tracks the coarse mental state across realizer variations.',
  'Shoemaker & Wilson’s Subset Realization (`Powers(M) ⊂ Powers(P)`) cleanly separates physicalist Weak Emergence (subset inclusion) from anti-physicalist Strong Emergence (new fundamental powers).',
  'Block’s Causal Drainage turns Kim’s Exclusion razor into a boomerang: if lower levels always exclude higher levels, bottomless physics drains away *every* special-science cause in nature.',
  'Distinguish Putnam’s *Role* Functionalism (pain = abstract role, anti-identity) from Lewis–Armstrong’s *Realizer* Functionalism (pain = physical occupant of role, pro-identity!).',
  'Memorize Ned Block’s 1-2 punch: **1978 China Brain** attacks Functionalism (ignores qualia -> too liberal); **1981 Blockhead** attacks Behaviorism (ignores inner computation -> psychologism wins).',
  'Constitutive Panpsychism dodges Descartes’ Interaction Problem and Kim’s Exclusion Problem by seating experience inside physical quiddities—only to collide straight into James’s Combination Problem.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-dualism-descartes-elisabeth',
    topic: 'Descartes’ Real Distinction vs. Elisabeth’s Interaction Objection & Kim’s Pairing',
    subfield: 'dualism-interaction',
    noviceExplanation:
      'Descartes argued mind and body must be two totally separate things because you can clearly conceive pure unextended thought existing without any spatial body. Princess Elisabeth immediately spotted the catch: if the mind has zero size, shape, or physical position, how on earth can it push physical particles inside the brain—or, as Jaegwon Kim later asked, how does *my* non-spatial soul even find *my* body rather than my identical twin’s body?',
    expertDefense:
      'In Fourth Replies, Descartes guards against Arnauld’s ignorance objection by asserting we grasp complete substance-essences of thought and extension; contemporary Neo-Cartesians (Swinburne, Nida-Rümelin) drop spatial pineal push and ground dualism on informative designators and non-descriptive subject-identity, while grappling with conservation, quantum decoherence, and Kim’s Pairing Problem.',
    socraticSequence: [
      'Why does "I can doubt my body exists" fail as a dualism proof—what happens if you apply that to "I can doubt Clark Kent is Superman"?',
      'Okay, Descartes upgrades to complete clear essences in Meditation VI; if mind has *zero* spatial location, how can Mind A steer Brain A instead of identical twin Brain B?',
      'If we make consciousness an *inert passenger* (epiphenomenalism) to avoid pushing neurons, what happens to your claim to *know* you are in pain when you say "Ouch!"?',
    ],
    memorableAnalogy:
      'Descartes’ mind-body interaction is like trying to push a physical bowling ball using the number 7—and Kim’s Pairing Problem asks how the number 7 even knows *which* bowling ball in the alley is yours.',
    commonAudienceTrap:
      'Treating Descartes’ Meditation II Cogito ("I can doubt my body") as his final argument for dualism instead of Meditation VI’s Real Distinction.',
  },
  {
    id: 'script-dualism-epiphenom-hylomorphism',
    topic: 'Epiphenomenalism vs. Neo-Aristotelian Hylomorphism',
    subfield: 'dualism-interaction',
    noviceExplanation:
      'Once science showed brains run on electricity and chemistry, some dualists retreated to Epiphenomenalism: the brain creates feelings like a steam whistle puffs steam, without feelings ever steering the train. Others took Aristotle’s ancient idea—Hylomorphism—saying the mind isn’t a ghost *or* a helpless puff of steam: it’s the active living *organization* of the physical body, like the tune played by a violin.',
    expertDefense:
      'Epiphenomenalism honors physical Causal Closure at the cost of epistemic self-stultification and evolutionary oddity unless rescued by non-causal phenomenal acquaintance; Jaworski’s Neo-Aristotelian Hylomorphism elevates organizational structure to a fundamental ontological principle that dissolves ghostly interactionism while facing a sharp dilemma over whether structured organismic powers violate microphysical Closure.',
    socraticSequence: [
      'If your conscious feeling of stubbing your toe has *zero* causal power over your muscles or mouth, what actually caused you to yell "Ouch!"?',
      'Would an unconscious atom-for-atom zombie scream "Ouch!" and even write essays about qualia for the exact same neural reasons?',
      'Does calling mind "biological form/structure" (hylomorphism) dodge both ghost-stuff and micro-reduction, or must structure eventually tell us whether it obeys Standard Model closure?',
    ],
    memorableAnalogy:
      'Steam rising off a locomotive whistle (epiphenomenalism) vs. the living organization destroyed when you put a frog in a blender without losing a single chemical atom (hylomorphism).',
    commonAudienceTrap:
      'Thinking Epiphenomenalists deny consciousness exists (that’s Eliminativism!), or thinking Aristotelian "forms" are floating Platonic ghosts.',
  },
  {
    id: 'script-phys-identity-davidson',
    topic: 'Smart’s Identity Theory vs. Davidson’s Anomalous Monism',
    subfield: 'physicalism-supervenience',
    noviceExplanation:
      'Early physicalists like Smart said pain literally IS a brain process—just like lightning IS electricity—using neutral wording so dualism doesn’t sneak in. Davidson worried you can’t line up human beliefs with rigid physics equations, so he proposed Anomalous Monism: *each individual mental event* IS a physical event (no ghosts!), even though *mental categories* like "believing" obey rules of rationality rather than strict physics laws.',
    expertDefense:
      'Smart clears semantic obstacles via topic-neutral paraphrases and deploys Occam’s Razor against nomological danglers; Davidson exploits the extensionality of event-causation versus the intensionality of strict nomic descriptions to derive Token Identity from Interaction, Nomological Causality, and Mental Anomalism—only to expose mental properties to Kim’s property-epiphenomenalism objection.',
    socraticSequence: [
      'Why doesn’t "Something is going on in me like when I see an orange" turn Smart into a behaviorist?',
      'If Davidson says every *event-token* is physical yet there are *no strict mental laws*, how can mental events still interact causally?',
      'Wait: if the event breaks the window strictly because it obeys a *physical* law, did the event’s *mental* property do any work—or is it just decorative paint on the brick?',
    ],
    memorableAnalogy:
      'Smart = Clark Kent IS Superman (type identity kills danglers); Davidson = a heavy painted brick breaking a window strictly by its mass, regardless of the poem painted on top.',
    commonAudienceTrap:
      'Confusing Davidson’s *Token* Identity ("every particular mental event = a physical event") with Smart’s *Type* Identity ("every mental kind = a brain kind").',
  },
  {
    id: 'script-phys-exclusion-escapes',
    topic: 'Kim’s Causal Exclusion Argument vs. Yablo & Shoemaker–Wilson',
    subfield: 'physicalism-supervenience',
    noviceExplanation:
      'If your decision to drink water depends completely on your brain firing, and that brain firing is ALREADY enough by itself to move your arm, what job is left for your "decision" unless it’s literally the brain firing? Yablo answers with a red-trained pigeon: sometimes "being red" fits the pigeon’s pecking *better* than hyper-specific "crimson"! Shoemaker and Wilson add that the mind’s causal powers are just a *subset* inside the brain’s powers—not an extra rival push.',
    expertDefense:
      'Kim weaponizes Mind-Body Supervenience, Causal Closure, and Anti-Overdetermination to squeeze Non-Reductive Physicalism into Reduction or Epiphenomenalism. Yablo (1992) deploys determinable-determinate non-competition and Difference-Making Proportionality; Shoemaker (2007) and Wilson (2011, 2021) formalize `Powers(M) ⊂ Powers(P)` so M adds no non-physical forces and avoids overdetermination while keeping distinctness from P.',
    socraticSequence: [
      'Draw Kim’s diamond: if P already guarantees P′, why can’t M and P both cause P′ like two friends lifting one heavy couch?',
      'Suppose a pigeon pecks at ANY red target, and we show her crimson. Which cause is *proportional*—crimson or red?',
      'If `Powers(M)` is a proper subset of `Powers(P)`, can M violate Causal Closure? Wait—what happens if physics has *no bottom level* (Block’s Causal Drainage)?',
    ],
    memorableAnalogy:
      'Weighing ≥5 lbs vs. weighing 10 lbs on a 5-lb buzzer scale: "≥5 lbs" is a *subset* of "10 lbs"—they don’t double-press the buzzer like two firing-squad assassins!',
    commonAudienceTrap:
      'Treating Supervenience as enough to define Physicalism without Grounding, or confusing Subset Physicalism (Weak Emergence) with Strong Emergence.',
  },
  {
    id: 'script-func-mr-block',
    topic: 'Putnam’s Machine Functionalism, Polger–Shapiro’s MR Audit & Block’s Double Attack',
    subfield: 'functionalism-multiple-realizability',
    noviceExplanation:
      'Functionalism says mind is like software—it doesn’t matter whether it runs on wet human neurons or alien silicon, so long as the input-output wiring matches. Then Ned Block hit back from *both* sides: first (Blockhead), pure outward behavior isn’t enough if a machine just cheats with a giant lookup table; second (China Brain), even copying a brain’s wiring with a billion people on radios wouldn’t obviously *feel* like pain! Meanwhile, Polger and Shapiro audited biology and showed "multiply realized" minds are actually way rarer than textbooks claim.',
    expertDefense:
      'Putnam (1967) and Fodor (1974) toppled Type Identity via Multiple Realizability, while Lewis–Armstrong’s realizer-functionalism cleverly recaptured contingent species-identity via Ramsey sentences. Polger & Shapiro (2016) impose a strict 4-clause Official Recipe showing sloppy grain-matching inflates apparent MR; Block (1978, 1981) separates behavioral Turing success from internal *psychologism* and separates computational organization from phenomenal qualia.',
    socraticSequence: [
      'Why does a giant lookup table (Blockhead) crush pure Behaviorism, even if it passes a 1-hour Turing Test?',
      'Wait—if internal computation matters, why doesn’t a billion radio-linked citizens running a brain’s exact computation (China Brain) obviously feel a toothache?',
      'Before claiming "eyes or brains are multiply realized", what happens when Polger & Shapiro check whether camera eyes and compound eyes perform the *exact same function*?',
    ],
    memorableAnalogy:
      'Aunt Bertha’s laminated cheat-sheet (Blockhead) vs. a billion stadium fans holding index cards mimicking neurons (China Brain) vs. calling both a bicycle and a jet "multiply realized travel" (grain mismatch).',
    commonAudienceTrap:
      'Lumping Block 1978 (anti-functionalist China Brain) and Block 1981 (pro-computationalist Blockhead) together as attacking the same target.',
  },
  {
    id: 'script-func-russellian-combination',
    topic: 'Russellian Monism, Constitutive Panpsychism & The Combination Problem',
    subfield: 'functionalism-multiple-realizability',
    noviceExplanation:
      'Physics tells us what particles *do* (push, pull, spin), never what they *are on the inside*. Russellian Monists suggest the secret inner nature of matter is made of tiny, ultra-simple sparks of feeling—so consciousness isn’t magic added outside physics, it’s built right into the inside of physics! The catch? Nobody knows how billions of separate tiny sparks combine into ONE unified "you" without magically creating a brand-new mind out of thin air.',
    expertDefense:
      'Russellian Monism (Chalmers, Strawson, Goff) resolves physicalist explanatory gaps and dualist exclusion simultaneously by identifying phenomenal or proto-phenomenal properties with the categorical *quiddities* grounding physical dispositions. Yet Constitutive Panpsychism confronts Chalmers’ tripartite Combination Problem (Subject-Summing, Palette, Structural Grain)—prompting escapes into Panqualityism (Coleman) or top-down Priority Cosmopsychism (Goff, Nagasawa & Wager), which swaps Combination for Decombination.',
    socraticSequence: [
      'If physics defines mass and charge purely by how they push other particles around, what is left *doing* the pushing?',
      'If electrons had faint micro-experience, why doesn’t putting 100 mildly itchy people in an elevator create a 101st mega-itchy super-mind?',
      'Does flipping the arrow upside down (Cosmopsychism: one cosmic consciousness splitting into us) solve Subject-Summing—or just create the mirror-image *Decombination* puzzle?',
    ],
    memorableAnalogy:
      'Physics gives the *rules of chess* (structural moves); Russellian Monism asks what the *chess pieces themselves are carved out of*—then hits a wall explaining how 100 tiny minds fuse into one.',
    commonAudienceTrap:
      'Caricaturing panpsychists as claiming quarks have human thoughts, beliefs, or existential anxiety.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'The Spatial-Interface Bottleneck (Elisabeth → Kim)',
    subfield: 'dualism-interaction',
    mechanics:
      'Defining mind as strictly non-spatial cleanly separates it from physical corruption—yet immediately destroys any non-arbitrary contact point, conservation balance, or asymmetric pairing link to a specific body.',
    canonicalExamples: ['Elisabeth’s 1643 letters', 'Leibniz’s momentum-vector critique', 'Kim’s 2005 Pairing Problem'],
    recognitionCue: 'Watch any theory asserting "non-spatial mind interacts locally with Brain A".',
    teachingHook: 'No spatial coordinates = no causal address label.',
    linkedConceptIds: ['elisabeth-interaction-problem', 'kims-pairing-problem'],
  },
  {
    name: 'The Conceivability-to-Essence Bridge',
    subfield: 'dualism-interaction',
    mechanics:
      'Moving from "I can coherently conceive X without Y" to "X can exist without Y" succeeds *only* if our concept of X reveals X’s complete essence (no hidden Kripkean a posteriori nature).',
    canonicalExamples: ['Descartes Med VI vs. Arnauld', 'Swinburne’s Informative Designators', 'Chalmers’ 2D Zombie Argument'],
    recognitionCue: 'Check whether the proponent guards against the "Water without H2O" objection by claiming *phenomenal transparency*.',
    teachingHook: 'Fool’s gold ≠ gold; fool’s water ≠ water; is there such a thing as "fool’s pain"?',
    linkedConceptIds: ['cartesian-real-distinction', 'swinburne-modal-soul', 'conceivability-vs-metaphysical-possibility'],
  },
  {
    name: 'The Self-Stultification Boomerang',
    subfield: 'dualism-interaction',
    mechanics:
      'Saving an irreducible phenomenon (like qualia) by stripping it of all causal influence on physical brains backfires epistemically: it renders our own verbal reports and beliefs about that phenomenon causally unexplained.',
    canonicalExamples: ['Jackson’s Epiphenomenalism critique', 'Howell’s Quiddity-Swap objection to Russellian Monism'],
    recognitionCue: 'Ask: "Would we still write the exact same book claiming X exists if X vanished while physics stayed fixed?"',
    teachingHook: 'Make qualia causally silent, and your own speech about qualia comes from zombie wiring!',
    linkedConceptIds: ['epiphenomenalism', 'russellian-monism'],
  },
  {
    name: 'Extensional Token vs. Intensional Description Split',
    subfield: 'physicalism-supervenience',
    mechanics:
      'Defusing apparent conflict between monism and mental autonomy by tying causation to concrete particulars (events/tokens) while confining laws and rationality norms to predicates/descriptions—yet risking property irrelevance.',
    canonicalExamples: ['Davidson’s Anomalous Monism', 'Kim’s Property-Epiphenomenalism reply'],
    recognitionCue: 'Spot phrases like "caused *under* a physical description" vs. "caused *qua* mental property".',
    teachingHook: 'Token identity rescues *event* causation, not *mental-property* causal relevance.',
    linkedConceptIds: ['anomalous-monism', 'kims-causal-exclusion'],
  },
  {
    name: 'Modal Shadow vs. Explanatory Arrow',
    subfield: 'physicalism-supervenience',
    mechanics:
      'Purely modal covariance (Supervenience) captures *necessary co-variation* but stays blind to asymmetric *explanation* (Socrates ↔ {Socrates}; brute emergentism)—forcing the shift to Grounding or Subset Realization.',
    canonicalExamples: ['Kim’s Supervenience varieties', 'Fine’s {Socrates} puzzle', 'Dasgupta’s Grounding Physicalism'],
    recognitionCue: 'Whenever two things covary necessarily, ask: "Which obtains *in virtue of* which?"',
    teachingHook: 'Shadow tracks person, person doesn’t cause shadow—modal co-variation alone can’t spot which is which!',
    linkedConceptIds: ['supervenience-varieties', 'grounding-vs-supervenience'],
  },
  {
    name: 'The Part-Whole Non-Competition Move',
    subfield: 'physicalism-supervenience',
    mechanics:
      'Resolving Causal Exclusion not by making macro-causes rival physical pushes, but by making macro-powers a *determinable* or *proper subset* of micro-powers (part and whole never double-count).',
    canonicalExamples: ['Yablo’s Determinable Proportionality', 'Shoemaker–Wilson Subset Realization'],
    recognitionCue: 'Look for Venn-diagram containment (`Powers(M) ⊂ Powers(P)`) or determinable/determinate pairs.',
    teachingHook: 'Your right to vote in your city doesn’t compete with your national citizenship—it’s included inside it.',
    linkedConceptIds: ['yablo-proportionality', 'subset-realization'],
  },
  {
    name: 'The Universal Drainage Reductio',
    subfield: 'physicalism-supervenience',
    mechanics:
      'Testing an exclusionary principle designed to kill mental causation by applying it iteratively downward through biology, chemistry, and bottomless microphysics—exposing whether it destroys *all* macroscopic causation.',
    canonicalExamples: ['Ned Block’s Causal Drainage (2003)', 'Fodor’s Special Sciences autonomy'],
    recognitionCue: 'Replace "mental vs. neural" with "neural vs. molecular vs. quark"—does the argument wipe out biology too?',
    teachingHook: 'If exclusion kills psychology, it kills cardiology and economics on the exact same principle!',
    linkedConceptIds: ['kims-causal-exclusion', 'yablo-proportionality'],
  },
  {
    name: 'Role vs. Realizer Bifurcation',
    subfield: 'functionalism-multiple-realizability',
    mechanics:
      'The exact same functionalist framework either *refutes* Identity Theory (if mental terms name the second-order *role*) or *proves* Identity Theory (if mental terms name the first-order physical *role-occupant*).',
    canonicalExamples: ['Putnam’s Role Functionalism vs. Lewis–Armstrong’s Realizer Functionalism', 'Lewis’s Mad Pain / Martian Pain'],
    recognitionCue: 'Ask: "Does \'poison\' mean the abstract property *being toxic*, or the actual chemical *arsenic* filling that role?"',
    teachingHook: 'Same Ramsey sentence, two opposite conclusions depending on whether you point at the *job description* or the *employee*!',
    linkedConceptIds: ['machine-functionalism', 'causal-role-analytic-functionalism', 'mind-brain-identity-theory'],
  },
  {
    name: 'Behavioral vs. Architectural Indistinguishability',
    subfield: 'functionalism-multiple-realizability',
    mechanics:
      'Constructing a system (Blockhead, lookup table, stochastic memorizer) that matches outward input-output competence over bounded interactions while lacking compositional internal computation.',
    canonicalExamples: ['Blockhead (1981)', 'Putnam’s Super-Spartans (inverse: inner state, zero output)', 'LLM memorization vs. world-model debates'],
    recognitionCue: 'Look for identical stimulus-response traces paired with radically shallow internal mechanisms.',
    teachingHook: 'Passing an exam by memorizing an encrypted answer key ≠ understanding the subject.',
    linkedConceptIds: ['blockhead-psychologism-behaviorism', 'psychofunctionalism-vs-analytic'],
  },
  {
    name: 'The Explanatory-Gap Relocation Loop',
    subfield: 'functionalism-multiple-realizability',
    mechanics:
      'Solving the physical-to-phenomenal gap by altering fundamental ontology (into micro-experiences or cosmic consciousness) merely recreates an analogous structural gap inside the new ontology (Subject-Summing or Decombination).',
    canonicalExamples: ['James’s Combination Problem', 'Goff/Papineau gap symmetry', 'Cosmopsychist Decombination'],
    recognitionCue: 'Test whether conceivability/zombie-style arguments work *just as cleanly* against the proposed alternative!',
    teachingHook: 'Never celebrate closing a gap until you verify you didn’t just sweep it under a panpsychist rug.',
    linkedConceptIds: ['combination-problem', 'cosmopsychism-and-emergence', 'constitutive-panpsychism'],
  },
  {
    name: 'The Disjunctive-Kind Dilemma',
    subfield: 'functionalism-multiple-realizability',
    mechanics:
      'Trying to rescue Type Identity against Multiple Realizability by taking the big logical "OR" (P1 ∨ P2 ∨ ...) produces a non-projectible gerrymander—yet Kim flips it to ask how M itself stays unified if P1 and P2 share no causal core.',
    canonicalExamples: ['Fodor (1974) Special Sciences', 'Kim (1992) Local/Species Reduction', 'Polger–Shapiro (2016) Empirical Homology'],
    recognitionCue: 'Watch both halves: Fodor uses "wild disjunction" to save special sciences; Kim uses it to splinter them locally!',
    teachingHook: 'A laundry list of P1 OR P2 OR P3 isn’t a physical natural kind—so either psychology splits locally or P1/P2 share a deeper real homology.',
    linkedConceptIds: ['multiple-realizability', 'polger-shapiro-mr-critique'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Content & Externalism',
    bridgeConcept: 'Wide Content vs. Local vs. Global Supervenience',
    structuralParallel:
      'Putnam’s Twin Earth externalism directly breaks *Local* (brain-only) Supervenience while leaving *Global* Physical Supervenience intact—and drives Putnam’s 1988 abandonment of narrow Machine Functionalism.',
    keyContrast:
      'Suite 01 examines supervenience and causal exclusion of mental states generally; Suite 02 examines how environmental/social history fixes semantic *aboutness*.',
    teachingBridge: 'Show how Twin Earth literally forced Kim to split Local vs. Global Supervenience.',
  },
  {
    targetSuiteId: 'cogsci-computation-dynamics',
    targetSuiteTitle: 'Computation, LOT, Connectionism & Dynamics',
    bridgeConcept: 'Machine Functionalism, Triviality & Psychofunctional Architecture',
    structuralParallel:
      'Putnam’s Machine Functionalism and Block’s Psychologism ("how internal computation works matters!") provide the metaphysical foundation for Classical Computationalism, LOT, and connectionist debates.',
    keyContrast:
      'Suite 01 asks whether computational roles suffice for *metaphysical identity and consciousness*; Suite 04 asks *which* computational architecture (symbolic vs. vector/dynamical) actually explains cognition.',
    teachingBridge: 'Trace Putnam (1967) → Block (1981) → Fodor’s Language of Thought & Chalmers’ counterfactual computation criterion.',
  },
  {
    targetSuiteId: 'neuro-consciousness-agency',
    targetSuiteTitle: 'NCC, Split-Brain, Memory & Neural Agency',
    bridgeConcept: 'Split-Brain Unity vs. Divisibility & Epiphenomenalism vs. Libet Readiness',
    structuralParallel:
      'Descartes’ Divisibility Argument collides with split-brain dissociation data, while Kim’s Exclusion Argument and Epiphenomenalism echo directly in Libet-style neuro-agency debates ("did my conscious intention move my finger or did prior neural readiness potential?").',
    keyContrast:
      'Suite 01 tackles the metaphysical closure/exclusion framework; Suite 08 examines specific EEG/fMRI/split-brain empirical paradigms.',
    teachingBridge: 'Pair Descartes’ Med VI indivisibility premise with split-brain dual-stream experiments.',
  },
  {
    targetSuiteId: 'ai-foundations-semantics',
    targetSuiteTitle: 'AI Semantics, Symbol Grounding & Searle',
    bridgeConcept: 'Blockhead (1981) vs. Chinese Room (1980)',
    structuralParallel:
      'Both Ned Block’s Aunt Bertha lookup tree and John Searle’s Chinese Room test whether passing an external Turing Test suffices for understanding or cognition.',
    keyContrast:
      'Blockhead *defends* internal computationalism (psychologism) against pure behaviorism, whereas Searle’s Chinese Room attacks *strong AI computationalism itself* for lacking intentionality.',
    teachingBridge: 'Contrast Block (pro-computation, anti-behaviorism) vs. Searle (anti-pure-syntax computation) side-by-side.',
  },
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Mechanistic Interpretability, Representations & World Models',
    bridgeConcept: 'Polger–Shapiro Grain-Matching & Psychofunctionalism in LLMs',
    structuralParallel:
      'Mechanistic interpretability tests whether AI circuits realize genuine compositional world-models (refuting "stochastic Blockhead" charges) and whether Transformer circuits multiply realize biological cortical mechanisms.',
    keyContrast:
      'Suite 01 provides the Official Recipe for Multiple Realization and causal proportionality; Suite 11 applies sparse autoencoders and causal scrubbing to neural weights.',
    teachingBridge: 'Ask: "Does causal scrubbing in mechanistic interpretability operationally implement Woodward/Yablo’s Proportionality test?"',
  },
  {
    targetSuiteId: 'ai-ethics-responsibility-welfare',
    targetSuiteTitle: 'Moral Agency, Responsibility Gaps & Digital Welfare',
    bridgeConcept: 'Moral Status Under Functionalism vs. Biological/Panpsychist Theories',
    structuralParallel:
      'Whether artificial agents can genuinely *suffer* (digital welfare) depends squarely on Suite 01’s debate among computational functionalism (Butlin–Long–Bengio), Block’s Absent Qualia skepticism, and substrate constraints.',
    keyContrast:
      'Suite 01 adjudicates *metaphysical truth* about substrate and consciousness; Suite 15 derives *precautionary moral obligations* under metaphysical uncertainty.',
    teachingBridge: 'Show how getting the metaphysics of China Brain vs. Functionalism wrong leads directly to moral atrocities (ignoring real AI pain) or misallocated welfare.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-kripke-necessary-apriori',
    trapName: 'Conflating Kripke’s "Necessary A Posteriori" with "A Priori"',
    subfield: 'dualism-interaction',
    severity: 'Lethal',
    confusedPair: 'Metaphysical necessity ("true in every possible world") vs. Epistemic a priority ("knowable purely from armchair reflection")',
    whySmartLearnersFallForIt:
      'Pre-1970 philosophy treated necessity and a priority as interchangeable.',
    exactDistinction:
      'Kripke (1980) separated *metaphysics* from *epistemology*: "Water = H2O" is *empirically discovered* (a posteriori) yet *metaphysically necessary* across all possible worlds—which is why physicalists can no longer retreat to "contingent identity" for pain = C-fibers!',
    primarySourceDisproof: 'Saul Kripke, Naming and Necessity (1980), Lectures I & III.',
    quickDiagnosticTest: 'Ask: "Is \'necessary\' about *how we know it*, or *whether it holds in all possible worlds*?"',
    argueToExposeIt: 'Use Hesperus = Phosphorus: empirical discovery, yet impossible for Hesperus to exist without being Phosphorus.',
  },
  {
    id: 'dist-property-dualism-vs-nrp',
    trapName: 'Equating Property Dualism with Non-Reductive Physicalism',
    subfield: 'dualism-interaction',
    severity: 'Lethal',
    confusedPair: 'Irreducible non-physical phenomenal properties (Property Dualism) vs. Irreducible higher-level physical/functional properties (NRP)',
    whySmartLearnersFallForIt:
      'Both reject Mind-Brain Type Identity Theory and both agree there is only one kind of concrete object (brains/organisms).',
    exactDistinction:
      'Non-Reductive Physicalists hold that fixing all physical micro-facts *metaphysically necessitates/grounds* all mental facts (zombies are metaphysically impossible!). Property Dualists hold that physical micro-facts alone do NOT necessitate qualia without extra fundamental *psychophysical laws* (zombies are metaphysically possible!).',
    primarySourceDisproof: 'David Chalmers, The Conscious Mind (1996); Jessica Wilson (2005).',
    quickDiagnosticTest: 'Run the Zombie Check: if a physical duplicate without consciousness is metaphysically possible, it is *Property Dualism*, NOT Non-Reductive Physicalism!',
    argueToExposeIt: 'Point out that Chalmers is a Property Dualist, whereas Fodor, Yablo, and Shoemaker are Non-Reductive Physicalists.',
  },
  {
    id: 'dist-descartes-pilot-ship',
    trapName: 'Assuming Descartes Endorsed the "Pilot in a Ship" Model',
    subfield: 'dualism-interaction',
    severity: 'Classic',
    confusedPair: 'Detached intellectual pilot observing bodily damage vs. Intimate substantial mind-body union',
    whySmartLearnersFallForIt:
      'Gilbert Ryle coined the famous polemical slogan "the Ghost in the Machine", leading everyone to imagine Descartes’ soul sits passively inside the skull like a submarine captain.',
    exactDistinction:
      'In Meditation VI (AT VII 81), Descartes *explicitly rejects* the pilot-in-a-ship metaphor! Pain, hunger, and thirst prove an intimate "intermingling" (*substantial union*) whereby mind feels bodily harm directly rather than observing it from afar.',
    primarySourceDisproof: 'Descartes, Meditations VI (AT VII 81).',
    quickDiagnosticTest: 'Check the exact text: does Descartes accept or reject the sailor-in-a-ship comparison? He *rejects* it!',
    argueToExposeIt: 'Quote Med VI: "I am not merely present in my body as a sailor is present in a ship."',
  },
  {
    id: 'dist-elisabeth-contact-only',
    trapName: 'Thinking Modern Field Physics Completely Dissolved Elisabeth’s Problem',
    subfield: 'dualism-interaction',
    severity: 'Subtle',
    confusedPair: '17th-century literal surface-contact mechanics vs. Generalized spatial/causal pairing & conservation',
    whySmartLearnersFallForIt:
      'Since gravity and electromagnetism act across empty space without billiard-ball contact, learners assume Elisabeth’s objection is obsolete.',
    exactDistinction:
      'While modern physics dropped *surface contact*, Elisabeth’s core structural challenge survives in two undefeated modern forms: (1) vector momentum/energy/Born-rule closure, and (2) Jaegwon Kim’s *Pairing Problem* (fields still require spatial coordinates and field gradients, which unextended souls lack!).',
    primarySourceDisproof: 'Jaegwon Kim, Physicalism, or Something Near Enough (2005), Ch. 3.',
    quickDiagnosticTest: 'Ask: "Do electromagnetic fields lack spatial coordinates?" No! They live in spacetime—Cartesian souls don’t!',
    argueToExposeIt: 'Connect 1643 Elisabeth directly to 2005 Kim: drop contact, keep non-spatiality, and pairing still breaks.',
  },
  {
    id: 'dist-epiphenomenalism-vs-eliminativism',
    trapName: 'Confusing Epiphenomenalism with Eliminative Materialism',
    subfield: 'dualism-interaction',
    severity: 'Classic',
    confusedPair: 'Qualia are real non-physical yet causally inert by-products vs. Folk-mental states/qualia do not exist at all',
    whySmartLearnersFallForIt:
      'Both deny that conscious pain (as folkly understood) causally pushes neurons.',
    exactDistinction:
      'Epiphenomenalists (Jackson 1982, Campbell 1970) are staunch **realists** about irreducible non-physical qualia—they just deny qualia cause bodily effects. Eliminativists (Churchlands) are **materialist anti-realists** denying folk-psychological constructs exist.',
    primarySourceDisproof: 'Frank Jackson, "Epiphenomenal Qualia" (1982) vs. Paul Churchland (1981).',
    quickDiagnosticTest: 'Ask: "Does the view affirm real non-physical experiences?" Yes = Epiphenomenalism; No = Eliminativism.',
    argueToExposeIt: 'Remind them Jackson invented Mary’s Room *specifically* to prove physicalism leaves real qualia out!',
  },
  {
    id: 'dist-hylomorphism-vitalism',
    trapName: 'Confusing Jaworski’s Hylomorphism with Cartesian Ghost-Vitalism',
    subfield: 'dualism-interaction',
    severity: 'Subtle',
    confusedPair: 'Organizational structure/form configuring matter vs. An extra immaterial substance or vital fluid',
    whySmartLearnersFallForIt:
      'Both resist microphysical reductionism and invoke "Aristotelian" terminology.',
    exactDistinction:
      'Vitalism/Cartesianism adds a distinct stuff/fluid/soul inside matter; Jaworski’s Hylomorphism holds there is zero extra ghostly stuff—only physical materials configured by real, active *structure* (analogous to dynamic biological organization).',
    primarySourceDisproof: 'William Jaworski, Structure and the Metaphysics of Mind (2016), Ch. 1 & 5.',
    quickDiagnosticTest: 'Ask: "Can the form exist floating in empty space after you burn the body?" On Jaworski’s view, no—it is structural configuration of matter!',
    argueToExposeIt: 'Contrast "extra ingredient" (dualism/vitalism) with "arrangement/structure of ingredients" (hylomorphism).',
  },
  {
    id: 'dist-weak-vs-strong-supervenience',
    trapName: 'Assuming Weak Supervenience Rules Out Zombie Worlds',
    subfield: 'physicalism-supervenience',
    severity: 'Lethal',
    confusedPair: 'Intraworld physical-mental covariance (Weak) vs. Cross-world physical-mental covariance (Strong)',
    whySmartLearnersFallForIt:
      'The word "supervenience" sounds strict enough by itself to block physical twins from differing mentally anywhere.',
    exactDistinction:
      'Weak Supervenience quantifies individuals *within* one world at a time: it allows World W2 to be atom-for-atom physically identical to Earth while *everyone* in W2 has zero consciousness (universal zombies)! Only *Strong* (or *Global*) Supervenience with metaphysical modality blocks cross-world zombie variation.',
    primarySourceDisproof: 'Jaegwon Kim, "Concepts of Supervenience" (1984).',
    quickDiagnosticTest: 'Check the modal operator: one outer `□` (Weak) or an inner `□` tying cross-world twins (Strong)?',
    argueToExposeIt: 'Construct W2 where *all* humans lack qualia: every pair of physical twins inside W2 agrees mentally (both blank!) so Weak Supervenience passes!',
  },
  {
    id: 'dist-local-vs-global-externalism',
    trapName: 'Thinking Twin Earth Refutes Global Physical Supervenience',
    subfield: 'physicalism-supervenience',
    severity: 'Subtle',
    confusedPair: 'Local (skin-in brain) supervenience vs. Global (entire world) supervenience',
    whySmartLearnersFallForIt:
      'Twin Earth has two molecule-for-molecule identical brains thinking different thoughts ("water" vs. "twater").',
    exactDistinction:
      'Twin Earth refutes *Local* Supervenience of wide intentional content on internal brain microphysics—NOT *Global* Physical Supervenience! Because Earth has H2O and Twin Earth has XYZ, the two worlds are NOT globally physically identical.',
    primarySourceDisproof: 'Jaegwon Kim (1987); Hilary Putnam (1975).',
    quickDiagnosticTest: 'Did the two worlds differ physically *outside the skin*? Yes (H2O vs. XYZ) → Global Supervenience survives!',
    argueToExposeIt: 'Remind them that physicalism’s supervenience base is the *whole physical universe*, not merely the inside of your skull.',
  },
  {
    id: 'dist-identity-vs-causation',
    trapName: 'Saying "Brain State B Causes Sensation M" While Defending Identity Theory',
    subfield: 'physicalism-supervenience',
    severity: 'Classic',
    confusedPair: 'Causal production between distinct events (B → M) vs. Strict ontological identity (B = M)',
    whySmartLearnersFallForIt:
      'Everyday English loosely says "neuronal activity creates pain".',
    exactDistinction:
      'Causation is irreflexive (nothing causes itself). Saying brain firing *causes* pain implies pain and brain firing are *two distinct things* (leading to epiphenomenalism or interactionism!). Identity Theorists insist brain firing *IS* pain (like lightning *IS* electrical discharge).',
    primarySourceDisproof: 'U. T. Place (1956); J. J. C. Smart (1959).',
    quickDiagnosticTest: 'Substitute "Clark Kent" and "Superman": does Clark Kent *cause* Superman? No—they are identical!',
    argueToExposeIt: 'Catch the word "causes/produces" in physicalist prose and replace with "is" (identity) or "synchronically realizes/grounds".',
  },
  {
    id: 'dist-subset-vs-strong-emergence',
    trapName: 'Confusing Subset Realization (Weak Emergence) with Strong Emergence',
    subfield: 'physicalism-supervenience',
    severity: 'Subtle',
    confusedPair: 'Powers(M) ⊂ Powers(P) (Weak/Physicalist) vs. M confers fundamental causal powers outside P (Strong/Anti-Physicalist)',
    whySmartLearnersFallForIt:
      'Both speak of "emergent" higher-level mental causation resisting reductive identity.',
    exactDistinction:
      'Jessica Wilson’s sharp line: *Subset Realization* guarantees every token power of M is already inside P’s power set (respecting Physical Closure = *Weak Emergence*). *Strong Emergence* posits brand-new fundamental non-microphysical causal powers violating Closure.',
    primarySourceDisproof: 'Jessica Wilson, Metaphysical Emergence (2021).',
    quickDiagnosticTest: 'Ask: "Does M introduce any causal power not already contained in P?" No = Subset/Weak; Yes = Strong Emergence.',
    argueToExposeIt: 'Draw the subset Venn diagram (`Powers(M) ⊂ Powers(P)`) vs. overlapping protruding circle (Strong Emergence).',
  },
  {
    id: 'dist-role-vs-realizer-functionalism',
    trapName: 'Assuming All Functionalists Reject Mind-Brain Identity Theory',
    subfield: 'functionalism-multiple-realizability',
    severity: 'Lethal',
    confusedPair: 'Role Functionalism (Putnam: M = abstract functional role) vs. Realizer Functionalism (Lewis/Armstrong: M = brain state filling role)',
    whySmartLearnersFallForIt:
      'Putnam used Machine Functionalism to refute Type Identity Theory in 1967.',
    exactDistinction:
      'David Lewis (1966, 1972) and D. M. Armstrong (1968) explicitly deployed *Causal-Role (Analytic) Functionalism* as the **major premise** in an argument *FOR* Identity Theory! If "pain" means "the state playing role R", and C-fibers play role R in humans, then Pain-in-humans = C-fibers!',
    primarySourceDisproof: 'David Lewis, "An Argument for the Identity Theory" (Journal of Philosophy, 1966).',
    quickDiagnosticTest: 'Ask: "Does \'pain\' name the *job description* (Role) or the *biological worker hired for the job* (Realizer)?"',
    argueToExposeIt: 'Quote the actual title of Lewis’s 1966 paper: "An Argument *for* the Identity Theory"!',
  },
  {
    id: 'dist-mr-vs-intraspecific-variation',
    trapName: 'Treating Mere Intraspecific Variation or Grain Mismatch as Multiple Realizability',
    subfield: 'functionalism-multiple-realizability',
    severity: 'Subtle',
    confusedPair: 'Genuine different mechanisms executing the exact same function vs. Minor variation or mismatched functional descriptions',
    whySmartLearnersFallForIt:
      'Every human brain has slightly different synaptic weights, so students assume every two humans "multiply realize" beliefs.',
    exactDistinction:
      'Under Polger & Shapiro’s Official Recipe (2016), minor variation within a single mechanism-kind (like two differently colored steel corkscrews or slightly different human V1 sizes) is *not* MR, nor is comparing coarse-grained function ("seeing") against different mechanisms (compound vs. camera eyes actually perform different optical functions!).',
    primarySourceDisproof: 'Polger & Shapiro, The Multiple Realization Book (2016), Ch. 2–4.',
    quickDiagnosticTest: 'Check all 4 clauses of the Official Recipe: Same function? Different lower-level kinds? Relevantly different? Exceeds within-kind noise?',
    argueToExposeIt: 'Two slightly differently sized steel hammers don’t "multiply realize" hammering!',
  },
  {
    id: 'dist-china-brain-vs-blockhead',
    trapName: 'Conflating Block’s China Brain (1978) with Blockhead (1981)',
    subfield: 'functionalism-multiple-realizability',
    severity: 'Lethal',
    confusedPair: 'Absent Qualia against *Functionalism* (China Brain) vs. Absent Intelligence against *Behaviorism* (Blockhead)',
    whySmartLearnersFallForIt:
      'Both are famous anti-reductionist thought experiments authored by Ned Block within three years.',
    exactDistinction:
      'In 1978 (*China Brain*), the system is *functionally isomorphic* to a brain (targeting Functionalism’s failure on **phenomenal qualia**). In 1981 (*Blockhead*), the lookup tree is *NOT* functionally isomorphic to a brain—it’s only *behaviorally* equivalent (targeting Behaviorism’s failure on **cognitive intelligence**, thereby *defending* internal functional/computational psychologism!).',
    primarySourceDisproof: 'Ned Block (1978, "Troubles with Functionalism") vs. Block (1981, "Psychologism and Behaviorism").',
    quickDiagnosticTest: 'Does the machine have *brain-isomorphic internal wiring* (China Brain → targets Functionalism) or a *canned lookup tree* (Blockhead → targets Behaviorism)?',
    argueToExposeIt: 'Remember Block’s golden duality: 1978 attacks *Functionalism* (missing qualia); 1981 attacks *Behaviorism* (missing inner computation)!',
  },
  {
    id: 'dist-panpsychism-vs-cosmopsychism',
    trapName: 'Thinking Cosmopsychism Eliminates Combination Problems Effortlessly',
    subfield: 'functionalism-multiple-realizability',
    severity: 'Subtle',
    confusedPair: 'Bottom-up Combination Problem (Micro-panpsychism) vs. Top-down Decombination/Individuation Problem (Cosmopsychism)',
    whySmartLearnersFallForIt:
      'Cosmopsychism dodges "how do 10^27 quarks glue together into one me?"',
    exactDistinction:
      'Flipping the metaphysical direction via Priority Monism trades bottom-up *Combination* for top-down *Decombination*: why doesn’t cosmic consciousness stay one blended whole, and how can one cosmic subject simultaneously experience my joy and your isolated ignorance of my joy without fracturing into distinct subjects?',
    primarySourceDisproof: 'David Chalmers, "The Combination Problem for Panpsychism" (2016); Miri Albahari (2019).',
    quickDiagnosticTest: 'Ask: "If we are facets of one cosmic consciousness, why am I completely ignorant of your thoughts right now?"',
    argueToExposeIt: 'Show that top-down *individuation* of private perspectives is the exact mirror twin of bottom-up *subject-summing*.',
  },
];
