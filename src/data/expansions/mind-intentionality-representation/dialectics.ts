import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-opacity-to-llm-aboutness',
    title: 'From Searle’s Original Intentionality to LLM Grounding Debates',
    subfield: 'intentionality-propositional-attitudes',
    arcSummary:
      'Traces how Searle’s boundary between intrinsic biological minds and derived artifacts evolved into 2020–2026 debates over whether foundation models possess mere linguistic echoes or emergent world-models.',
    synthesisTakeaway:
      'Whether LLMs have intentionality depends on which anchor you require: conscious phenomenology (Searle/PIT → No), predictive behavioral compression (Dennett → Graded Yes), or teleological feedback (Shea/Millière → Partial via RLHF/embodiment).',
    linkedConceptIds: [
      'original-vs-derived-intentionality',
      'intentional-stance-patterns',
      'phenomenal-intentionality-theory',
      'llm-derived-vs-original-aboutness',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Intrinsic vs. Derived Boundary',
        thinkerOrText: 'John Searle (1980, 1983)',
        claim: 'Syntax lacks semantics; ink marks and computer programs carry only observer-relative derived intentionality.',
        transitionWhy: 'Dennett challenges whether human intentionality itself is any less "derived" from Darwinian selection.',
      },
      {
        stepNumber: 2,
        label: 'Mild Realism of Patterns',
        thinkerOrText: 'Daniel Dennett (1987, 1991)',
        claim: 'Any system whose behavior compresses predictably under rational belief–desire attribution possesses real intentional patterns.',
        transitionWhy: 'Phenomenal Intentionality theorists object that pattern-compression ignores first-person conscious directedness.',
      },
      {
        stepNumber: 3,
        label: 'Phenomenal Anchor',
        thinkerOrText: 'Horgan & Tienson (2002); Mendelovici (2018)',
        claim: 'Only conscious experience grounds original, aspectual aboutness; unconscious mechanisms at most track or derive content.',
        transitionWhy: 'Raises a sharp test when transformer models exhibit internal world-models without obvious sentience.',
      },
      {
        stepNumber: 4,
        label: 'Vector Grounding & RLHF',
        thinkerOrText: 'Coelho Mollo & Millière (2023); Shanahan (2024)',
        claim: 'Pure next-token pretraining risks intralinguistic ungroundedness, whereas RLHF, multimodal feedback, and world-model circuits introduce graded causal-functional grounding.',
        transitionWhy: 'Separates *world-grounded structural representation* from *conscious phenomenal intentionality*.',
      },
    ],
  },
  {
    id: 'chain-putnam-to-varitel',
    title: 'Social Externalism, Narrow Content & Varitel Generalization',
    subfield: 'semantic-externalism-naturalism',
    arcSummary:
      'Shows how Putnam’s natural-kind externalism expanded into Burge’s social anti-individualism, triggered Fodor/Chalmers’ 2D narrow-content rescues, and matured into Shea’s multi-process Varitel Semantics.',
    synthesisTakeaway:
      'Even if we model an internal epistemic dimension (2D primary intension), scientific psychology and AI representation still rely on external stabilizing relations.',
    linkedConceptIds: [
      'putnam-twin-earth-externalism',
      'division-of-linguistic-labor',
      'burge-social-externalism',
      'narrow-vs-wide-content',
      'varitel-deep-learning-grounding',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Physical Environment Fixes Reference',
        thinkerOrText: 'Hilary Putnam (1975)',
        claim: 'H₂O vs. XYZ plus the Division of Linguistic Labor show reference outstrips individual psychology.',
        transitionWhy: 'Burge generalizes externalism from rare chemical essences to everyday social concepts.',
      },
      {
        stepNumber: 2,
        label: 'Social & Perceptual Anti-Individualism',
        thinkerOrText: 'Tyler Burge (1979, 2010)',
        claim: 'Medical deference ("arthritis") and perceptual constancies individuate mental states externally.',
        transitionWhy: 'Fodor and Chalmers seek an internal psychological residue explaining identical twin behavior.',
      },
      {
        stepNumber: 3,
        label: 'Kaplanian Functions & 2D Semantics',
        thinkerOrText: 'Jerry Fodor (1987); David Chalmers (2002)',
        claim: 'Primary intensions / context-functions capture narrow cognitive significance shared across twins.',
        transitionWhy: 'Subpersonal cognitive science still needs a naturalistic account of how representations get wide truth-conditions.',
      },
      {
        stepNumber: 4,
        label: 'Varitel Semantics',
        thinkerOrText: 'Nicholas Shea (2018)',
        claim: 'Exploitable world-vehicle relations stabilized by evolution, learning, or persistence ground subpersonal content across brains and AI.',
        transitionWhy: 'Bridges biological biosemantics with modern computational reinforcement learning.',
      },
    ],
  },
  {
    id: 'chain-cartesian-to-moran-isa',
    title: 'The Architecture of Self-Knowledge: Descartes to Moran & ISA',
    subfield: 'mental-causation-first-person',
    arcSummary:
      'Charts the three-century transformation of first-person authority from Cartesian inner theater to Rylean parity, Shoemaker’s rationality constraint, Moran’s deliberative agency, and Carruthers’ sensory-interpretive challenge.',
    synthesisTakeaway:
      'Rejection of Descartes need not collapse into crude behaviorism: agential transparency preserves first-person authority for rational commitments while ISA explains empirical confabulation.',
    linkedConceptIds: [
      'first-person-authority-asymmetry',
      'rylean-anti-cartesianism-behavior',
      'shoemaker-self-blindness-argument',
      'moran-deliberative-transparency',
      'isa-confabulation-vs-agential-avowal',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Infallible Inner Theater',
        thinkerOrText: 'René Descartes (1641)',
        claim: 'The mind knows its own present thoughts transparently and infallibly via direct inner acquaintance.',
        transitionWhy: 'Ryle attacks this as the "Ghost in the Machine" relying on an incoherent inner-observer regress.',
      },
      {
        stepNumber: 2,
        label: 'Behavioral Observation Parity',
        thinkerOrText: 'Gilbert Ryle (1949)',
        claim: 'We know our own minds by observing our public and silent verbal behavior just as we know others.',
        transitionWhy: 'Shoemaker exposes parity’s flaw: rational agents cannot be self-blind to their own beliefs.',
      },
      {
        stepNumber: 3,
        label: 'Deliberative Agency & Transparency',
        thinkerOrText: 'Gareth Evans (1982); Shoemaker (1994); Richard Moran (2001)',
        claim: 'We settle "Do I believe P?" by evaluating world-directed reasons ("Is P true?") and avowing rational commitment.',
        transitionWhy: 'Empirical psychology documents widespread confabulation and hidden bias.',
      },
      {
        stepNumber: 4,
        label: 'Interpretive Sensory-Access Clash',
        thinkerOrText: 'Peter Carruthers (2011); Schwitzgebel (2012)',
        claim: 'Attitudes remain unconscious; we self-interpret sensory inner speech via third-person mindreading, sparking hybrid models.',
        transitionWhy: 'Forces modern theories to separate deliberative commitments from explanatory confabulations.',
      },
    ],
  },
  {
    id: 'chain-externalism-mckinsey-causation',
    title: 'Externalism’s Two Fallout Puzzles: McKinsey & Mental Causation',
    subfield: 'mental-causation-first-person',
    arcSummary:
      'Connects the two downstream paradoxes created by Putnam–Burge semantic externalism: armchair knowledge of the external world (McKinsey) and local causal efficacy (Fodor/Dretske).',
    synthesisTakeaway:
      'Both paradoxes dissolve once we abandon Cartesian hyper-internalism: warrant transmission fails when preconditions are presupposed, and wide causation operates at the structuring/explanatory level.',
    linkedConceptIds: [
      'putnam-twin-earth-externalism',
      'mckinsey-paradox-compatibilism',
      'mental-causation-of-wide-content',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Wide Content Revolution',
        thinkerOrText: 'Putnam (1975) & Burge (1979)',
        claim: 'Content depends on external H₂O and social communities.',
        transitionWhy: 'Threatens both *armchair self-knowledge* and *local neural causation*.',
      },
      {
        stepNumber: 2,
        label: 'McKinsey’s Armchair Paradox',
        thinkerOrText: 'Michael McKinsey (1991)',
        claim: 'Privileged access + Externalism seems to entail *a priori* proof that external water exists.',
        transitionWhy: 'Wright & Davies diagnose epistemic transmission failure; Burge invokes *cogito*-embedding.',
      },
      {
        stepNumber: 3,
        label: 'Local Trigger vs. Wide Structure',
        thinkerOrText: 'Dretske (1988); Fodor (1994); Yablo (1992)',
        claim: 'Local neurobiology triggers motor movement, while wide relations explain structuring wiring and intentional action descriptions.',
        transitionWhy: 'Reconciles externalist semantics with physical causal locality.',
      },
    ],
  },
  {
    id: 'chain-pcs-to-chalmers-dilemma',
    title: 'Epistemic Gaps to Conceptual Dualism: PCS & Chalmers’ Dilemma',
    subfield: 'mental-causation-first-person',
    arcSummary:
      'Follows Type-B physicalism’s flagship defense—explaining qualia gaps via special first-person concepts—up to Chalmers’ Master Argument that turns the strategy back against physicalism.',
    synthesisTakeaway:
      'PCS succeeds only if phenomenal concepts generate a physical–phenomenal explanatory gap purely via cognitive architecture without sneaking in non-physical acquaintance.',
    linkedConceptIds: [
      'phenomenal-concepts-strategy',
      'chalmers-master-argument-pcs',
      'williamson-anti-luminosity',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Knowledge & Zombie Gaps',
        thinkerOrText: 'Frank Jackson (1982); David Chalmers (1996)',
        claim: 'Mary learns something new; zombies are conceivable—threatening physicalism.',
        transitionWhy: 'Type-B physicalists concede the *epistemic* gap while denying any *ontological* gap.',
      },
      {
        stepNumber: 2,
        label: 'Phenomenal Concepts Strategy',
        thinkerOrText: 'Brian Loar (1997); David Papineau (2002); Katalin Balog (2012)',
        claim: 'First-person recognitional/quotational concepts co-refer to physical brain states without sharing descriptive overlap.',
        transitionWhy: 'Chalmers demands a physicalistic explanation of how those concepts themselves work.',
      },
      {
        stepNumber: 3,
        label: 'Chalmers’ Master Argument',
        thinkerOrText: 'David Chalmers (2007)',
        claim: 'Any physicalist account `C` of phenomenal concepts either fails physical entailment (`P ∧ ¬C` conceivable) or holds in zombies too, failing to explain *our* epistemic gap.',
        transitionWhy: 'Drives contemporary defenders toward either constitutional quotationalism or illusionism.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-dennett-intentional-stance',
    title: 'Dennett’s Real Patterns Defense of Belief Attribution',
    subfield: 'intentionality-propositional-attitudes',
    proponent: 'Daniel C. Dennett',
    sourceWork: '"True Believers" (1981); "Real Patterns" (1991)',
    premises: [
      'P1: A pattern in behavioral/physical data is objectively real if there exists a higher-level description (such as Conway’s Game of Life gliders or belief–desire attribution) that compresses and predicts future states dramatically more efficiently than brute microphysical calculation.',
      'P2: Treating complex biological and artificial agents as rational systems with beliefs and desires (the Intentional Stance) achieves massive, non-redundant predictive compression unavailable at the physical or design stances.',
      'P3: Demanding discrete, localized "Mentalese sentences in a Belief Box" confuses one specific engineering implementation with the ontological reality of the pattern itself.',
    ],
    bridgeRule: 'Objective Predictive Compression (Real Pattern) → Mild Realism Without Inner Mentalese.',
    conclusion:
      'Therefore, propositional attitudes are objectively real patterns of behavior–environment organization rather than either mere fictions or discrete inner symbolic tokens.',
    steelmanVersion:
      'Even if two creatures achieve identical adaptive rational trajectories using completely different internal hardware (symbolic Mentalese vs. distributed neural attractors), both genuinely possess the same belief pattern.',
    classicObjection:
      'Fodor and Baker object that without internal causal representations, Dennett makes beliefs *epiphenomenal summaries* of behavior rather than genuine *inner causes* explaining why the behavior occurred.',
    counterReply:
      'Dennett replies that higher-level patterns (like a center of gravity or a chess strategy) figure in genuine counterfactual macro-causation without needing to be localized hardware parts.',
    seminarDebateMove:
      'Test Dennett on *systematic human irrationality* (cognitive biases, framing effects): if beliefs are defined by *ideal rationality*, how does the Intentional Stance handle people holding contradictory beliefs?',
    teachingAnalogy:
      'You don’t need a tiny physical arrow inside the Earth labeled "Center of Gravity" for center-of-gravity predictions to track a real physical pattern.',
  },
  {
    id: 'arg-pitt-cognitive-phenomenology',
    title: 'Pitt’s Epistemic Argument for Cognitive Phenomenology',
    subfield: 'intentionality-propositional-attitudes',
    proponent: 'David Pitt',
    sourceWork: '"The Phenomenology of Cognition, Or, What Is It Like to Think That P?" (2004)',
    premises: [
      'P1: Normally, a conscious thinker can know immediately, non-inferentially, and distinctly *what* she is consciously thinking (individuation from the inside).',
      'P2: One can know immediately and non-inferentially what a conscious state is *only* via its conscious phenomenal character (how it feels/appears in experience).',
      'P3: Purely sensory imagery and inner speech are insufficient to distinguish distinct thoughts—for example, two readings of an ambiguous sentence ("Visiting relatives can be boring") share identical acoustic inner speech.',
    ],
    bridgeRule: 'Immediate Non-Inferential Individuation (P1–P2) + Insufficiency of Sensory Imagery (P3) → Proprietary Cognitive Phenomenology.',
    conclusion:
      'Therefore, conscious thought possesses a distinctive, non-sensory *cognitive phenomenology* that individuates intentional content.',
    steelmanVersion:
      'Even setting aside edge cases of unconscious reasoning, the *conscious* grasp of a proposition exhibits an irreducible experiential difference ("click of comprehension") when meaning shifts while sensory sounds stay frozen.',
    classicObjection:
      'Prinz and Carruthers object to P2 and P3: first, subtle *associated* sensory/motor imagery, emotional valence, and syntactic parsing rhythms differ between the two readings; second, immediate knowledge of what we are thinking could rely on non-phenomenal subpersonal self-monitoring rather than cognitive qualia.',
    counterReply:
      'Pitt and Mendelovici reply that associated feelings ("tension" or imagery) cannot *individuate* precise abstract propositions (like `Prime numbers are infinite` vs. `Even numbers are divisible by two`) immediately from the first-person perspective.',
    seminarDebateMove:
      'Hold up two meanings of `"Time flies like an arrow; fruit flies like a banana"` and ask: did the phenomenal shift occur *only* in visual pictures, or in the felt grasp of syntax/meaning itself?',
    teachingAnalogy:
      'Looking at a Necker cube flips depth perceptually while retinal pixels stay fixed; grasping an ambiguous pun flips *cognitive phenomenology* while inner-voice audio stays fixed.',
  },
  {
    id: 'arg-burge-social-externalism',
    title: 'Burge’s Arthritis Argument for Social Anti-Individualism',
    subfield: 'semantic-externalism-naturalism',
    proponent: 'Tyler Burge',
    sourceWork: '"Individualism and the Mental" (1979)',
    premises: [
      'P1: In the actual world, Alf thinks he has *arthritis* in his thigh; since medical experts define arthritis strictly as joint inflammation, Alf holds a *false* belief involving the concept `arthritis`.',
      'P2: Imagine a counterfactual world where Alf’s internal physiology, non-intentional phenomenal states, and personal behavioral history up to his doctor’s visit are *identical*, except medical experts apply the word "arthritis" to rheumatoid ailments in both joints *and* thighs.',
      'P3: In the counterfactual world, Alf’s sincere utterance expresses a *true* belief involving a distinct concept (`tharthritis`), because he defers to his community’s linguistic norms despite partial understanding.',
    ],
    bridgeRule: 'Internal Physical/Phenomenal Identity (P2) + Distinct Truth-Conditions & Concepts (P1, P3) → Social Individuation of Thought.',
    conclusion:
      'Therefore, intentional mental contents do not supervene solely on an individual’s intrinsic physical or experiential states; they depend constitutively on the social linguistic community.',
    steelmanVersion:
      'Social externalism holds even for *ordinary artifact/medical concepts* lacking deep microphysical essences like H₂O—showing externalism reaches far deeper than Twin-Earth chemistry.',
    classicObjection:
      'Individualists (Loar, Searle, Segal) object that actual Alf simply *misunderstands* the English word "arthritis" and really holds a coherent *individualistic* concept (`joint-or-thigh-rheumatism`) in both worlds—so only his *metalinguistic* social conformity differs, not his underlying belief.',
    counterReply:
      'Burge replies that when the actual doctor corrects Alf ("Arthritis cannot occur in the thigh"), Alf accepts the correction as revising a *false medical belief* rather than learning a brand-new dictionary definition—showing Alf genuinely shared the communal concept all along.',
    seminarDebateMove:
      'Ask the individualist: "Wait—when Alf says *‘Oh, I thought arthritis could be in the thigh, I was wrong!’*, is he revising a factual error about his leg or admitting he spoke a private language?"',
    teachingAnalogy:
      'Like misremembering whether a chess bishop can jump: your partial confusion doesn’t invent a private game called "schmess"—you still have a false belief *about chess*, defined by the shared rules.',
  },
  {
    id: 'arg-millikan-consumer-teleosemantics',
    title: 'Millikan’s Consumer-Function Argument Against the Disjunction Problem',
    subfield: 'semantic-externalism-naturalism',
    proponent: 'Ruth Garrett Millikan',
    sourceWork: '"Biosemantics" (1989); Language, Thought, and Other Biological Categories (1984)',
    premises: [
      'P1: Bare causal covariation cannot distinguish veridical triggers (flies) from error triggers (BB pellets) without collapsing content into a disjunction (`FLY ∨ BB-PELLET`).',
      'P2: Biological representations exist in a producer–consumer pair, where the *consumer* system (e.g., frog tongue-snap & digestion; worker bee flight to nectar) possesses an evolutionary *proper function* that succeeds *only under Normal ecological conditions*.',
      'P3: Those Normal conditions requiring correspondence between representation `R` and world state `W` (presence of a nutritious fly / nectar at angle θ) define `R`’s truth-condition, regardless of how frequently non-Normal triggers fool the producer.',
    ],
    bridgeRule: 'Consumer Reproductive Payoff Under Normal Conditions → Objective Truth-Condition + Possibility of Error.',
    conclusion:
      'Therefore, consumer-side etiological proper functions naturalize representational content and solve the Disjunction Problem without circular mentalism.',
    steelmanVersion:
      'Even if 99% of frog snaps in a tricked lab hit BB pellets, the frog’s optic state still represents *fly/food*—because zero ancestral frogs survived by digesting lead BBs.',
    classicObjection:
      'Karen Neander (2017) and Fodor (1990) object: (1) Consumer focus leaves content *indeterminate* between *fly*, *nutritious protein*, and *digestible morsel*; (2) Davidson’s Swampman lacks evolutionary history altogether yet seems intuitively capable of thought.',
    counterReply:
      'Millikan replies that (1) consumer needs legitimately fix coarser biological categories (*frog food*) rather than human taxonomic labels (*Drosophila*), and (2) scientific theoretical kinds like *representation* or *sunburn* legitimately require historical etiology, biting the Swampman bullet.',
    seminarDebateMove:
      'Test a rival causal theorist immediately with Millikan’s *sperm cell / bee dance* test: "Why doesn’t a tricked bee dance mean *nectar OR experimenter’s sugar dish*?"',
    teachingAnalogy:
      'A padlock’s keyway defines what key it is *made for* based on why the factory built the lock—even if thieves keep jamming paperclips into it.',
  },
  {
    id: 'arg-shoemaker-self-blindness',
    title: 'Shoemaker’s Self-Blindness Reductio Against Inner Sense',
    subfield: 'mental-causation-first-person',
    proponent: 'Sydney Shoemaker',
    sourceWork: '"Self-Knowledge and ‘Inner Sense’" (1994)',
    premises: [
      'P1: If self-knowledge of beliefs operated via a quasi-perceptual "Inner Sense" faculty, then—just as a rational person can lose vision (blindness) while retaining full rationality—a conceptually competent, fully rational person could suffer *self-blindness* (holding beliefs without knowing them).',
      'P2: Yet any fully rational agent who possesses the concept of belief and believes `P` will assent to `P`, act on `P`, answer "Is P true?" affirmatively, and recognize the absurdity of Moore’s Paradox ("P, but I don’t believe P").',
      'P3: Therefore, such a rational agent would already manifest the exact epistemic and behavioral mastery of self-attribution without needing any inner perceptual organ.',
    ],
    bridgeRule: 'Perceptual Faculties Allow Rational Deficit (P1) + Rationality Precludes Self-Blindness (P2–P3) → Self-Knowledge ≠ Inner Perception.',
    conclusion:
      'Therefore, the Inner Sense (perceptual) model of self-knowledge is false; first-person authority is constitutively tied to rational agency.',
    steelmanVersion:
      'Even if empirical humans exhibit localized irrational blind spots (repression, bias), the *conceptual impossibility* of total rational self-blindness proves ordinary self-knowledge is not perceptual scanning.',
    classicObjection:
      'Perceptual theorists (Armstrong, Lycan) and ISA theorists (Carruthers) object to P2: an agent might pass *third-person* behavioral tests via outward inference ("I said P, so I must believe P!") while genuinely lacking *direct* first-person inner acquaintance—or might have to rely on sensory inner speech as evidence.',
    counterReply:
      'Shoemaker replies that if George answers `"Do I believe P?"` immediately by considering whether `P` is true (Transparency), he isn’t inferring from his own behavior at all—his rational competence directly realizes non-observational first-person knowledge.',
    seminarDebateMove:
      'Ask an Inner Sense defender: "Can you describe a coherent rational person who honestly asserts *‘I’m going outside because it’s raining, though I have no idea whether I believe it’s raining’*?"',
    teachingAnalogy:
      'You can’t be a master chess grandmaster who doesn’t know what moves you’re choosing—because knowing your commitments is part of playing rationally, not an extra camera watching your hand.',
  },
  {
    id: 'arg-mckinsey-transmission-failure',
    title: 'McKinsey’s Paradox & Wright–Davies’ Transmission Failure Defense',
    subfield: 'mental-causation-first-person',
    proponent: 'Michael McKinsey (Paradox); Crispin Wright & Martin Davies (Compatibilist Reply)',
    sourceWork: 'McKinsey (1991); Wright (2000); Davies (2000)',
    premises: [
      'P1 (Privileged Access): I know *a priori* from the armchair that `I am thinking that water is wet`.',
      'P2 (Philosophical Externalism): I know *a priori* (via Twin Earth reflection) that `If I am thinking that water is wet, then an external natural/social environment (with water or water-users) exists`.',
      'P3 (Closure Threat): If epistemic warrant always transmits across valid deductive consequences, I would know *a priori* that an external environment exists—which looks absurd.',
    ],
    bridgeRule: 'Apparent Transmission Across P1 + P2 → Absurd Armchair World-Knowledge (Blocked by Transmission Failure).',
    conclusion:
      'Compatibilists conclude that although P1 and P2 are both true and `Q` follows deductively, epistemic warrant **fails to transmit** across `P1, P1 → Q ⊢ Q` because `Q` is an enabling precondition for entertaining/being warranted in `P1` in the first place.',
    steelmanVersion:
      'Comparing McKinsey’s inference to Moore’s `"Here is a hand → There is an external world"` exposes a general structural law of epistemology: valid arguments cannot bootstrap empirical preconditions from the armchair.',
    classicObjection:
      'Incompatibilists (McKinsey, Boghossian) object that if `P1` already presupposes `Q`, then you *don’t* actually know `P1` purely *a priori* after all—or else you must concede *slow-switching* breaks introspective content discrimination.',
    counterReply:
      'Wright, Davies, and Burge distinguish *knowing `P1` without empirical investigation* (default entitlement / *cogito* self-verification) from *gaining non-circular armchair proof of `Q`*: privileged access stands intact without turning philosophy into armchair physics.',
    seminarDebateMove:
      'Keep the two words separate in debate: **Logical Validity** (holds!) vs. **Warrant Transmission** (fails!). Never let an opponent accuse Wright/Davies of rejecting Modus Ponens.',
    teachingAnalogy:
      'Reading `"This passport is issued by France"` gives you valid grounds to deduce France exists—yet you cannot *prove* France exists to a skeptic solely by trusting the passport, because trusting the passport already presupposes France exists.',
  },
  {
    id: 'arg-chalmers-master-argument',
    title: 'Chalmers’ Master Argument Against the Phenomenal Concepts Strategy',
    subfield: 'mental-causation-first-person',
    proponent: 'David J. Chalmers',
    sourceWork: '"Phenomenal Concepts and the Explanatory Gap" (2007)',
    premises: [
      'P1: To explain why physicalism faces no ontological gap despite the Explanatory Gap, PCS appeals to a psychological/semantic thesis `C` specifying how physicalists form direct/quotational *phenomenal concepts*.',
      'P2 (Dilemma Horn 1): If `P ∧ ¬C` is *conceivable* (a physical duplicate without phenomenal concepts `C`), then `C` itself is not physically/functionally explicable—leaving physicalism refuted at the conceptual level.',
      'P3 (Dilemma Horn 2): If `P ∧ ¬C` is *inconceivable* (every physical duplicate/zombie automatically possesses `C`), then zombies share the exact same conceptual isolation `C`—so `C` fails to explain the genuine *acquaintance-based* epistemic gap unique to conscious beings.',
    ],
    bridgeRule: 'Exhaustive Conceivability Fork (`P ∧ ¬C` Conceivable vs. Inconceivable) → Failure of PCS to Close the Epistemic Gap Physicalistically.',
    conclusion:
      'Therefore, no purely physicalistically acceptable account `C` of phenomenal concepts can explain away our epistemic gap toward consciousness.',
    steelmanVersion:
      'Even granting Loar and Papineau that phenomenal concepts are quotational or recognitional, either *physical quotation* suffices (so zombies have it too, missing real acquaintance!) or *phenomenal acquaintance* is essential (which zombies lack!).',
    classicObjection:
      'Katalin Balog (2012) and Illusionists (Frankish 2016) push back on Horn 2: Balog argues `P ∧ ¬C` is *inconceivable* (zombies share physical-quotational mechanisms), yet precisely *because* we are physical systems running that quotational architecture, our cognitive gap feels real without requiring non-physical qualia; Illusionists bite the bullet outright that zombies *would* harbor the same illusory intuition of an unbridgeable gap.',
    counterReply:
      'Chalmers replies that if a zombie’s "phenomenal concept" lacks genuine conscious acquaintance, its cognitive gap is merely a *structural glitch* rather than our epistemic insight into *what it is like* to see red—so PCS collapses into anti-realist illusionism unless it embraces non-physical acquaintance.',
    seminarDebateMove:
      'Ask a PCS defender straightaway: "On your theory `C`, does a microphysical zombie instantiate `C`?" Watch them get pinned between *anti-physicalism* (if No) and *illusionism* (if Yes)!',
    teachingAnalogy:
      'Trying to explain why a painting looks glowing by pointing only to the canvas weave: either the weave requires glow (circular!) or a glow-free blank photocopy has the same weave (fails to explain the glow!).',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-opacity-de-re-triage',
    title: 'Diagnostic Protocol: Analyzing Intensionality, De Re/De Dicto Scope & Direction of Fit',
    subfield: 'intentionality-propositional-attitudes',
    purpose:
      'Systematically disambiguates attitude reports ("Lois believes Superman flies") and tests whether a candidate representation exhibits genuine intentionality vs. mere modal opacity.',
    steps: [
      {
        phase: '1. Mental vs. Non-Mental Opacity Check',
        operation:
          'Test for substitution *salva veritate* and existential generalization; verify whether opacity stems from a psychological verb ("believes/fears") vs. a logical/modal operator ("necessarily/possibly").',
        edgeCaseFailure:
          'Treating "Necessarily 9 > 7" as mental intentionality just because it fails substitution.',
      },
      {
        phase: '2. Quantifier Scope Separation (*De Dicto* vs. *De Re*)',
        operation:
          'Check whether the quantifier sits inside (`Believes(S, ∃x Fx)`) or outside (`∃x Believes(S, Fx)`) the attitude operator; test whether Kaplanian acquaintance (*en rapport*) justifies *de re* attribution.',
        edgeCaseFailure:
          'Diagnosing Ralph as logically contradictory ("Ortcutt is and isn’t a spy") by ignoring distinct *de dicto* guises.',
      },
      {
        phase: '3. Direction of Fit & Self-Referentiality Test',
        operation:
          'Determine whether a mismatch blames the mental state (mind-to-world: belief/perception) or the world (world-to-mind: desire/intention), and check causal self-referentiality.',
        edgeCaseFailure:
          'Classifying veridical-looking hallucination as successful perception by omitting causal self-referentiality.',
      },
    ],
    workedCase: {
      scenario:
        'An LLM outputs: "Lois Lane knows Clark Kent wears glasses, but believes Superman does not wear glasses." Does the prompt require preserving *de dicto* opacity?',
      diagnosis:
        'Yes: under *de dicto* scoping, both clauses are true simultaneously because Lois represents one individual under two non-merged guises. An interpretability probe checking whether the model merges `Clark Kent = Superman` across Lois’s belief context tests true *intensional tracking* vs. naive entity aliasing.',
    },
    applyInDebateOrTeaching:
      'Use this 3-step check whenever analyzing Theory-of-Mind false-belief tests in children, non-human animals, or foundation models.',
  },
  {
    id: 'protocol-naturalizing-content-triage',
    title: 'Diagnostic Protocol: Testing Naturalistic Theories Against Twin Earth, Error & Swampman',
    subfield: 'semantic-externalism-naturalism',
    purpose:
      'Evaluates any proposed naturalistic theory of representation (brain maps, bee dances, RL agents) against the three canonical stress-tests: Externalism, Disjunction, and Etiology.',
    steps: [
      {
        phase: '1. Twin-Earth & Social Deference Audit',
        operation:
          'Hold internal physics constant and vary distant chemistry (H₂O/XYZ) or social norms (arthritis/tharthritis). Identify whether content shifts (*wide*) or holds invariant (*narrow*).',
        edgeCaseFailure:
          'Claiming narrow functional role already gives truth-conditions without context evaluation.',
      },
      {
        phase: '2. Disjunction Stress-Test (Error Immunity Check)',
        operation:
          'Introduce a deceptive lookalike (BB pellet for fly; horse-in-fog for cow). Ask what breaks the symmetry between veridical and misleading triggers.',
        edgeCaseFailure:
          'Allowing bare covariation to turn the error into a true disjunctive representation (`FLY ∨ BB`).',
      },
      {
        phase: '3. Producer–Consumer & Swampman Triage',
        operation:
          'Check whether content is anchored in consumer payoff (Millikan), producer response function (Neander), synchronic asymmetric dependence (Fodor), or multi-process varitel learning (Shea)—and record the verdict on an un-evolved duplicate (Swampman).',
        edgeCaseFailure:
          'Appealing to Millikan’s proper function while simultaneously insisting an instantaneous Swampman has full content at `t₀`.',
      },
    ],
    workedCase: {
      scenario:
        'An RL agent trained in a maze learns an internal latent vector `V` that fires both when a red key is ahead (reward +1) and when a red-painted wall decal appears (reward 0).',
      diagnosis:
        'Under **bare indicator semantics**, `V` means `RED-KEY ∨ WALL-DECAL` (Disjunction Problem). Under **Varitel / Consumer Teleosemantics**, because reward-stabilized consumer policies succeeded *only when* red keys were present, `V` represents *red key / unlockable key*, and firing on the painted decal is genuine **AI misrepresentation**.',
    },
    applyInDebateOrTeaching:
      'Keep this 3-test scorecard handy to compare Dretske, Fodor, Millikan, Neander, and Shea in a single seminar matrix.',
  },
  {
    id: 'protocol-self-knowledge-triage',
    title: 'Diagnostic Protocol: Classifying Self-Knowledge Claims (Avowal vs. Observation vs. Luminosity)',
    subfield: 'mental-causation-first-person',
    purpose:
      'Distinguishes genuine first-person deliberative avowal from third-person empirical self-discovery, confabulation, and Cartesian luminosity.',
    steps: [
      {
        phase: '1. Method Check (Transparency vs. Self-Evidence)',
        operation:
          'Ask how the subject settles "Do I M?": by looking outward at reasons for P (Moran’s Transparency), looking inward at phenomenal feeling, or inferring from behavior/inner speech (Ryle / Carruthers ISA).',
        edgeCaseFailure:
          'Treating therapy-based discovery of unconscious resentment as an exercise of deliberative authority.',
      },
      {
        phase: '2. Luminosity vs. Authority Separation',
        operation:
          'Verify that claiming non-observational authority (`Avowal`) does NOT assert `C → K(C)` across gradual borderline thresholds (Williamson’s Anti-Luminosity).',
        edgeCaseFailure:
          'Dismissing Moran’s transparency because Williamson disproved Cartesian luminosity.',
      },
      {
        phase: '3. Externalist Closure / Transmission Check',
        operation:
          'If the self-attributed thought uses wide externalist concepts ("water"), ensure warrant isn’t illegitimately transmitted to prove external reality *a priori* (McKinsey Paradox / Wright–Davies).',
        edgeCaseFailure:
          'Thinking McKinsey’s paradox shows externalists must run lab chemistry tests before knowing what they think.',
      },
    ],
    workedCase: {
      scenario:
        'A participant in a choice-blindness experiment is shown a photo she did *not* choose, yet smoothly explains *why* she preferred that face.',
      diagnosis:
        '1. **Not Moran’s deliberative avowal**: She isn’t settling a current world-directed belief via reasons; she is fabricating a retrospective causal explanation.\n2. **Supports ISA / Confabulation limits**: Confirms Carruthers’ and Nisbett–Wilson’s point that retrospective causal self-attribution is inferential and confabulatory—without refuting Moran’s present-tense rational avowal.',
    },
    applyInDebateOrTeaching:
      'Always separate *present-tense rational commitment* ("Do I judge P true?") from *retrospective causal self-explanation* ("Why did I pick A?")—that single distinction resolves half of the empirical vs. philosophical self-knowledge literature.',
  },
];

export const addedWisdom: string[] = [
  'Chisholm’s linguistic tests track *intensionality-with-an-s*, which also includes non-mental modal sentences like "Necessarily 9 > 7".',
  'Searle’s *Direction of Fit* divides cognitive mind-to-world beliefs (blame the belief on mismatch) from conative world-to-mind desires (change the world on mismatch).',
  'Searle’s *Background* is explicitly *non-intentional* know-how—otherwise you trigger an infinite regress of beliefs needed to apply beliefs.',
  'Strong PIT (Mendelovici) grounds *all* genuine intentionality in consciousness, leaving dreamlessly asleep beliefs as its deepest explanatory hurdle.',
  'In *de re* reports (`∃x B(S, Fx)`), we quantify *into* the attitude from outside; in *de dicto* reports (`B(S, ∃x Fx)`), the quantifier stays sealed inside the agent’s guise.',
  'Putnam’s *Division of Linguistic Labor* explains how non-experts refer cleanly to *elms* and *gold* via community experts; Burge extends deference to *non-natural social concepts* like *arthritis*.',
  'Burge’s *Origins of Objectivity* pushes anti-individualism below language into perceptual constancies—meaning even fish and infants have wide perceptual content.',
  'Fodor’s *Methodological Solipsism* is a thesis about *computational psychology*, not metaphysics: brains only compute local syntax even if meanings are wide.',
  'Fodor’s *Asymmetric Causal Dependence* avoids Darwinian history to save Swampman—at the cost of struggling with co-extensive frog dots and uninstantiated unicorns.',
  'Millikan (Consumer) and Neander (Producer) agree on Darwin yet diverge on content: *nutritious fly* (consumer payoff) vs. *small dark moving thing* (producer information).',
  'Davidson’s *Swampman* exposes the cost of historical teleosemantics: a lightning-created duplicate has zero proper functions—and hence zero content—at `t₀`.',
  'Shoemaker’s *Self-Blindness* refutes Inner Sense by showing any fully rational agent who grasps belief already avoids Moore’s Paradox and satisfies self-knowledge without an inner eyeball.',
  'Stanley & Williamson’s *practical mode of presentation* rescues *know-how = know-that* from Ryle’s infinite regress, yet risks circularity if practical modes presuppose motor know-how.',
  'Chalmers’ Master Argument traps PCS in `P ∧ ¬C`: if conceivable, physicalism misses phenomenal concepts; if inconceivable, zombies have them too, leaving our conscious gap unexplained.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'teach-brentano-opacity',
    topic: 'Brentano’s Inexistence, Opacity & Searle’s Original vs. Derived Intentionality',
    subfield: 'intentionality-propositional-attitudes',
    noviceExplanation:
      'Think of your mind as an arrow that always points at something—even imaginary things like Pegasus. Words on a page only point because *you* read them (*derived* intentionality), whereas your conscious thoughts point on their own (*original* intentionality).',
    expertDefense:
      'While Chisholm formalized Brentano’s Thesis through intensional opacity (`¬` substitutivity *salva veritate*, `¬` existential generalization), modal logic shows intensionality-with-an-s is broader than mentality. Thus, modern realism debates center on whether original aboutness rests on Mentalese causal-syntactic tokens (Fodor), mild behavioral compression patterns (Dennett), or primitive phenomenal character (Horgan–Tienson, Mendelovici).',
    socraticSequence: [
      'If I fear a burglar who isn’t actually in my closet, what physical object am I standing in relation to?',
      'Why does "Lois loves Superman" stay true when "Lois loves Clark Kent" is false, even though Superman = Clark Kent?',
      'If a chatbot outputs "I fear the dark", is that sentence’s aboutness like your fear, or like the printed word "FIRE" on an exit sign?',
    ],
    memorableAnalogy:
      'The Sun (original mental intentionality) vs. the Moon (derived linguistic/AI marks reflecting human sunlight).',
    commonAudienceTrap:
      'Reading Brentano’s *intentional inexistence* as "the object does not exist", instead of Scholastic "the object exists *inside* the mental act".',
  },
  {
    id: 'teach-pit-vs-dennett',
    topic: 'Dennett’s Intentional Stance vs. Phenomenal Intentionality Theory (PIT)',
    subfield: 'intentionality-propositional-attitudes',
    noviceExplanation:
      'To predict a chess computer or an LLM, it’s way easier to pretend it "wants to win" than to track billions of voltage flips—Dennett says being predictable that way *is* all belief really is. PIT strongly disagrees: real aboutness only begins inside *conscious experience*—feeling what it’s like to understand something.',
    expertDefense:
      'Dennett’s *Real Patterns* (1991) replaces inner Mentalese vehicles with objective data compression under the rationality assumption, dissolving Searle’s original/derived boundary into graded Darwinian design. PIT (Kriegel 2011; Mendelovici 2018) counters with Brain-in-a-Vat phenomenal parity and cognitive phenomenology: external patterns or tracking fail to capture determinate *aspectual shape* without conscious acquaintance.',
    socraticSequence: [
      'Does a simple thermostat literally *believe* the room is too cold, or is that just a handy shorthand?',
      'Imagine a Brain-in-a-Vat experiencing an identical red apple hallucination to your perception—does its thought still point to a red round object?',
      'If consciousness alone grounds original aboutness, what happens to all your beliefs during dreamless sleep?',
    ],
    memorableAnalogy:
      'Conway’s Game of Life gliders (Dennett’s real macro-patterns) vs. listening to French before and after comprehension clicks (Strawson/Pitt’s cognitive phenomenology).',
    commonAudienceTrap:
      'Dismissing Dennett as a pure fictionalist who denies beliefs exist—he defends *mild realism* about objective patterns!',
  },
  {
    id: 'teach-twin-earth-burge',
    topic: 'Putnam’s Twin Earth & Burge’s Social Externalism',
    subfield: 'semantic-externalism-naturalism',
    noviceExplanation:
      'Suppose Twin Earth looks identical to Earth, except its rivers are filled with chemical XYZ instead of H₂O. In 1750, before anyone knew chemistry, you and your identical twin there have the exact same atoms in your heads—yet your word "water" means H₂O and theirs means XYZ! Even your own community’s medical dictionary (like "arthritis" only meaning joints) helps determine what your thoughts mean.',
    expertDefense:
      'Putnam (1975) breaks internalist Fregean semantics by pairing indexicality/rigid designation of natural kinds with the Division of Linguistic Labor, proving narrow psychology fails to fix extension. Burge (1979) radicalizes anti-individualism from natural-kind microstructures to social expert norms (*arthritis/tharthritis*) even under incomplete grasp—and later (2010) to pre-linguistic perceptual constancies.',
    socraticSequence: [
      'Why would Putnam’s thought experiment fail if it took place in 2026 instead of 1750?',
      'Can you personally tell an elm tree from a beech tree—and if not, how can your word "elm" still refer only to elms?',
      'If counterfactual doctors called thigh pain "arthritis", why does Burge say the patient holds a *true* belief with a different concept rather than misusing an English word?',
    ],
    memorableAnalogy:
      'Two identical house keys cut in different cities: identical internal shape, completely different locks and doors unlocked.',
    commonAudienceTrap:
      'Assuming Oscar in 1750 secretly thinks "water = H₂O", or thinking externalism denies physicalism (wide content still supervenes globally on brain + world!).',
  },
  {
    id: 'teach-disjunction-teleosemantics',
    topic: 'The Disjunction Problem, Fodor’s Asymmetry & Millikan’s Teleosemantics',
    subfield: 'semantic-externalism-naturalism',
    noviceExplanation:
      'If a frog’s brain fires at both real flies and black BB pellets, how can we say the frog *made a mistake* instead of saying its brain simply means "fly-OR-BB"? Ruth Millikan solves this using evolution: ancestral frogs only survived when those brain signals led to *nutritious flies*, never BBs. So the consumer (the frog’s stomach) defines what the signal is *for*!',
    expertDefense:
      'Bare covariation (`P(F|R)=1`) collapses false positives into disjunctive truths. Dretske (1988) introduces recruitment during learning periods; Fodor (1987, 1990) insists on synchronic *asymmetric causal dependence* to protect Swampman from historical exclusion; Millikan (1989) anchors truth-conditions in *consumer proper functions* under Normal evolutionary conditions, whereas Neander (2017) prioritizes producer response functions and Shea (2018) generalizes to *Varitel* learning in AI.',
    socraticSequence: [
      'If "smoke means fire" also fires on theatrical fog machines, why doesn’t a smoke detector mean "fire OR fog machine"?',
      'Why does Millikan insist a defective heart or a failing sperm cell still keeps its *proper function*?',
      'If lightning accidentally zaps swamp mud into an exact copy of you (*Swampman*), does that instant twin have beliefs at second zero?',
    ],
    memorableAnalogy:
      'Counterfeit dollars depend asymmetrically on real dollars (Fodor) vs. a padlock’s keyway being defined by the factory’s consumer design even when picked with paperclips (Millikan).',
    commonAudienceTrap:
      'Equating Millikan’s *Normal conditions* with statistically average behavior—actually 99.9% of tokens can fail while Normal conditions stay fixed by ancestral success!',
  },
  {
    id: 'teach-moran-williamson-mckinsey',
    topic: 'Self-Knowledge: Moran’s Transparency, Anti-Luminosity & McKinsey’s Paradox',
    subfield: 'mental-causation-first-person',
    noviceExplanation:
      'To know if you believe climate change is real, you don’t close your eyes and scan your brain—you look outward at climate evidence! Richard Moran calls this *deliberative transparency*. That gives you first-person authority without claiming Descartes’ impossible perfection (*luminosity*), which Timothy Williamson proved fails whenever sensations fade gradually.',
    expertDefense:
      'Combining Shoemaker’s *Self-Blindness* refutation of Inner Sense with Evans–Moran *Transparency*, authoritative self-knowledge rests on rational commitment rather than passive inner perception. Crucially, Moran’s deliberative transparency is untouched by Williamson’s Anti-Luminosity (`C → K(C)` refuted via Safety across sorites gradients) and coexists with Semantic Externalism because Wright–Davies *transmission failure* blocks McKinsey’s armchair derivation of external existence.',
    socraticSequence: [
      'Why is saying "It’s raining, and I don’t believe it’s raining" absurd even though both halves could literally be true?',
      'As water slowly warms from freezing to lukewarm over 10,000 tiny steps, why can’t you safely know the exact last millisecond you still "feel cold"?',
      'If thinking "water is wet" requires an external world, why can’t you prove the external world exists from your armchair using Modus Ponens?',
    ],
    memorableAnalogy:
      'A judge declaring a verdict from evidence (Moran’s avowal) vs. a thermometer missing a 0.01° threshold (Williamson) vs. a passport trying to prove its own issuing country exists (McKinsey transmission failure).',
    commonAudienceTrap:
      'Conflating Moran’s *deliberative transparency* ("Do I believe P?" → "Is P true?") with Cartesian *epistemic luminosity* ("If I feel cold, I always know I feel cold").',
  },
  {
    id: 'teach-knowhow-pcs',
    topic: 'Know-How vs. Know-That & The Phenomenal Concepts Strategy',
    subfield: 'mental-causation-first-person',
    noviceExplanation:
      'Can riding a bike be boiled down to knowing a fact? Ryle said NO (you’d need a rule to apply the rule forever!), while Stanley & Williamson say YES—if you hold that fact in a *practical way*. Similarly, physicalists use the *Phenomenal Concepts Strategy* to explain Mary’s Room: Mary doesn’t meet a ghostly non-physical color—she just gains a brand-new *first-person concept* of an ordinary physical brain state.',
    expertDefense:
      'Stanley & Williamson (2001) analyze `knows how to φ` via embedded wh-question semantics (`∃w`, practical mode of presentation), triggering counterexamples around disabled pianists (Noë) and watchful novices (Cath). Parallel conceptual-isolation strategies drive Type-B physicalism’s PCS (Loar, Papineau, Balog), which Chalmers’ Master Argument (2007) pins on `P ∧ ¬C`: either phenomenal concepts aren’t physically entailed or zombies share them too, leaving conscious acquaintance unexplained.',
    socraticSequence: [
      'If a concert pianist loses her hands in an accident, does she lose her *ability* to play, her *know-how*, or both?',
      'How can Mary learn something completely new upon seeing red if every object and neuron in the world is 100% physical?',
      'Chalmers’ Trap: If your physicalist story `C` explains phenomenal concepts completely, wouldn’t a conscious-free zombie have `C` too?',
    ],
    memorableAnalogy:
      'PCS is like discovering Mark Twain = Samuel Clemens from the inside; Chalmers’ Master Argument asks why a photocopy without ink-glow would feel any mystery about the glow.',
    commonAudienceTrap:
      'Assuming Ryle thinks know-how = raw physical ability (disabled pianists refute that!) or thinking PCS denies Mary learns anything new (Type-B PCS grants new *conceptual* knowledge!).',
  },
];
