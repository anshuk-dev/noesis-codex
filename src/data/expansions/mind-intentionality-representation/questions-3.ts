import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart3: ExamQuestion[] = [
  {
    id: 'q221',
    number: 221,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Cartesian Epistemic Ideal: Infallibility, Incorrigibility & Luminosity',
    sourceAnchor: 'René Descartes, Meditations (1641); Sydney Shoemaker (1994); Timothy Williamson (2000)',
    stem: 'How do **Infallibility** and **Luminosity** differ as properties of Cartesian self-knowledge?',
    options: [
      'Infallibility means if you believe you are in state `C`, then `C` obtains (`B(C) → C`, no false positives); Luminosity means whenever `C` obtains, you are in a position to know `C` obtains (`C → K(C)`, no hidden gaps).',
      'Luminosity applies only to external rocks, while Infallibility applies to pain.',
      'Infallibility means you never know your own thoughts.',
      'Both terms mean identical things: knowing every theorem of physics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Keep the conditional arrows sharp! **Infallibility** (`B(C) → C`) rules out false beliefs about your own mind; **Incorrigibility** says nobody else can rationally override your avowal; **Luminosity** (`C → K(C)`) rules out *ignorance* of any state you are currently in (a claim Williamson 2000 refutes via margin-of-error cases).',
    teachingTakeaway:
      'Infallibility = `B(C) → C` (can’t be falsely mistaken). Luminosity = `C → K(C)` (nothing mental stays hidden).',
    distractorAnalysis: {
      1: {
        trapName: 'Category Swap',
        whyTempting: 'Light metaphor sounds physical.',
        refutation: 'Luminosity is an *epistemic* property of conditions/mental states.',
      },
      2: {
        trapName: 'Meaning Reversal',
        whyTempting: 'None.',
        refutation: 'Infallibility means *immunity from error*, not ignorance.',
      },
      3: {
        trapName: 'Conflation',
        whyTempting: 'Both are Cartesian ideals.',
        refutation: 'They point in *opposite logical directions* (`B(C)→C` vs. `C→K(C)`).',
      },
    },
  },
  {
    id: 'q222',
    number: 222,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Wittgensteinian Expressivism About Pain Avowals',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §244',
    stem: 'How did Ludwig Wittgenstein’s **expressivist** account explain why `"I am in pain"` isn’t doubted or based on evidence ("I can’t check whether I really hurt!")?',
    options: [
      'Because sincere present-tense avowals like `"I am in pain"` function as learned *linguistic replacements for natural pain-behavior* (like wincing or crying out)—not observational knowledge reports that could be justified or mistaken!',
      'Because humans have an infallible Cartesian inner eye scanning immaterial pain-objects.',
      'Because pain does not exist.',
      'Because doctors confirm every pain avowal with blood tests.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wittgenstein (§244) broke the Cartesian spell without reducing pain to overt groans: when a child learns to say `"It hurts!"` instead of crying, the utterance *expresses* the pain rather than reporting an inward inspection. Because it isn’t an epistemic observation at all, asking *"How do you know you’re in pain?"* is nonsensical!',
    teachingTakeaway:
      'Wittgensteinian Expressivism: `"I’m in pain"` ≈ sophisticated verbal ouch! Immunity to error comes from *expressive role*, not inner perception.',
    distractorAnalysis: {
      1: {
        trapName: 'Cartesian Target',
        whyTempting: 'Explains certainty.',
        refutation: 'Wittgenstein’s Private Language Argument explicitly dismantles the Cartesian inner eye.',
      },
      2: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Critics often call Wittgenstein a behaviorist.',
        refutation: 'Wittgenstein famously wrote *"Not a something, but not a nothing either!"*—he attacks inner-object grammar, not pain itself.',
      },
      3: {
        trapName: 'Third-Person Reduction',
        whyTempting: 'None.',
        refutation: 'Expressivism emphasizes *non-observational* first-person expression.',
      },
    },
  },
  {
    id: 'q223',
    number: 223,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Critique of Expressivism: The "Bar-Mitchell / Embedding" Problem',
    sourceAnchor: 'Crispin Wright (1998); Dorit Bar-On, Speaking My Mind (2004)',
    stem: 'What is the main objection against pure Wittgensteinian expressivism as an account of first-person authority (`"I believe it is raining"`)?',
    options: [
      'Expressivism cannot explain why avowals have truth-values that embed logically inside conditionals (`"If I believe it’s raining, I should bring an umbrella"`), or why we treat self-avowals as genuine *epistemic self-knowledge*!',
      'Expressivism only works in German.',
      'Expressivism predicts everyone is self-blind.',
      'Expressivism requires substance dualism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just like moral expressivism faces the Frege–Geach embedding problem, pure psychological expressivism struggles when `"I am in pain"` or `"I believe P"` sits inside conditionals (`"If I’m in pain, give me aspirin"`), past tense (`"I believed P"`), or epistemic praise (`"She knows what she believes"`). Dorit Bar-On’s *Neo-Expressivism* (2004) rescues truth-evaluability by splitting the *expressive act* from its *truth-evaluable propositional content*.',
    teachingTakeaway:
      'Pure Expressivism struggles with Frege–Geach embeddings and epistemic status ("self-*knowledge*"); Bar-On’s Neo-Expressivism keeps *both* expression and truth!',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Shoemaker Mix-Up',
        whyTempting: 'Both discuss avowals.',
        refutation: 'Self-blindness targets *Inner Sense* models, not expressivism.',
      },
      3: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Expressivism is thoroughly anti-Cartesian.',
      },
    },
  },
  {
    id: 'q224',
    number: 224,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Inner Sense (Armstrong / Lycan) vs. Shoemaker',
    sourceAnchor: 'David Armstrong, A Materialist Theory of the Mind (1968); William Lycan (1996); Sydney Shoemaker (1994)',
    stem: 'What does the **Inner Sense / Higher-Order Perception (HOP)** theory (defended by Armstrong and Lycan) claim about how we know our own mental states?',
    options: [
      'Self-knowledge arises through a dedicated *internal self-scanning mechanism* (analogous to sensory proprioception) that causally monitors first-order brain states—making introspection fallible, causal, and distinct from first-order attitudes.',
      'We have zero knowledge of our minds except by observing our shadow.',
      'Mental states are known infallibly through a non-physical soul.',
      'Self-knowledge is strictly identical to Moran’s outward-looking deliberation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Armstrong (1968) and Lycan (1996) naturalized Locke’s "inner sense" into neuroscience: introspection is an internal *quasi-perceptual scanner* (`HOP`) observing first-order neural states—explaining immediacy and fallibility without dualism, yet becoming the prime target of Shoemaker’s *Self-Blindness* argument!',
    teachingTakeaway:
      'Armstrong/Lycan (HOP) = physicalized *inner scanner*; Shoemaker/Moran = self-knowledge is *constitutive rational agency*, not inner perception.',
    distractorAnalysis: {
      1: {
        trapName: 'Behaviorist Caricature',
        whyTempting: 'None.',
        refutation: 'Armstrong explicitly attacks behaviorism via inner scanning.',
      },
      2: {
        trapName: 'Cartesian Drift',
        whyTempting: 'Locke/Descartes also used inner-observation talk.',
        refutation: 'Armstrong and Lycan are materialists rejecting infallibility and non-physical souls.',
      },
      3: {
        trapName: 'Rival Inversion',
        whyTempting: 'Both are non-Cartesian.',
        refutation: 'Moran’s outward transparency directly opposes inward HOP scanning.',
      },
    },
  },
  {
    id: 'q225',
    number: 225,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Fernández’s "Bypass Model" of Self-Knowledge',
    sourceAnchor: 'Jordi Fernández, Transparent Minds (2013)',
    stem: 'How does Jordi Fernández’s **Bypass Model** (2013) revise Gareth Evans and Richard Moran’s Transparency Account of belief self-knowledge?',
    options: [
      'It rejects all forms of transparency.',
      'It adopts Carruthers’ ISA inner-speech mindreading exclusively.',
      'It requires Cartesian infallibility.',
      'It agrees we look *through* beliefs at the same outward grounds (`G` supporting `P`), yet denies we must consciously *deliberate or commit* as rational agents (Moran)—instead, the exact same outward grounds `G` that cause first-order belief `P` *directly cause/bypass* into justifying `"I believe P"` epistemically.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Moran insists transparency works via *rational agency and avowal* (making up your mind!). Fernández (2013) argues that even passive, non-deliberative memories and perceptual beliefs are transparent—because the **evidence/grounds `G`** for `P` (seeing rain outside) *epistemically justify* `"I believe it’s raining"` directly without needing conscious agential deliberation!',
    teachingTakeaway:
      'Moran = *Agential* Transparency (deliberative commitment); Fernández = *Epistemic Bypass* Transparency (world-grounds `G` justify both `P` and `"I believe P"`).',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Claim',
        whyTempting: 'Title sounds critical.',
        refutation: 'Fernández’s book *Transparent Minds* explicitly defends transparency without Moran’s agentialism.',
      },
      1: {
        trapName: 'ISA Confusion',
        whyTempting: 'Both oppose Moran’s agentialism.',
        refutation: 'Carruthers says we infer beliefs from *inner speech*; Fernández says we form self-beliefs from *outward world-grounds* (`G`).',
      },
      2: {
        trapName: 'Cartesian Drift',
        whyTempting: 'None.',
        refutation: 'Bypass self-knowledge is thoroughly fallibilist.',
      },
    },
  },
  {
    id: 'q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Srinivasan’s "Are We Luminous?" (Normative Anti-Luminosity)',
    sourceAnchor: 'Amia Srinivasan, "Are We Luminous?" (2015)',
    stem: 'How does Amia Srinivasan (2015) extend Timothy Williamson’s Anti-Luminosity theorem against **epistemic internalism** (the view that what you *ought* to believe is always luminously accessible to you)?',
    options: [
      'She argues that internalist rationality norms themselves (`"being justified in believing P"` or `"what your evidence requires"`) fail luminosity across gradual transitions—meaning even internalists cannot guarantee transparent access to what rationality demands.',
      'She proves Williamson’s argument fails for coldness.',
      'She defends Cartesian luminosity for all emotions.',
      'She claims externalism implies omniscience.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Epistemic internalists often concede sensory states aren’t luminous while insisting *justification / rationality norms* must be internally accessible (`Accessibilism`). Srinivasan (2015) applies Williamson’s safety/margin-of-error machinery directly to **evidence and rational norms**—showing you can lose luminous access to what your evidence supports across gradual perceptual shifts, threatening access-internalism!',
    teachingTakeaway:
      'Williamson (2000): Feeling cold isn’t luminous. Srinivasan (2015): Even *what you have epistemic reason to believe* isn’t luminous!',
    distractorAnalysis: {
      1: {
        trapName: 'Berker Confusion',
        whyTempting: 'Selim Berker challenged Williamson (2008).',
        refutation: 'Berker defended phenomenal luminosity; Srinivasan *extends* Williamson’s anti-luminosity deeper into normative epistemology!',
      },
      2: {
        trapName: 'Cartesian Inversion',
        whyTempting: 'None.',
        refutation: 'Exact opposite of Srinivasan’s thesis.',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q227',
    number: 227,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'McKinsey’s Paradox: Why "A Priori" Is Essential',
    sourceAnchor: 'Michael McKinsey, "Anti-Individualism and Privileged Access" (1991)',
    stem: 'Why does Michael McKinsey’s paradox depend specifically on *a priori* armchair knowledge rather than ordinary *empirical* knowledge of what you think?',
    options: [
      'Because nobody doubts you can discover `"External water exists"` *empirically* by looking at a lake—what seems absurd is deriving `"External water/society exists"` purely **from the armchair** without empirical perception, simply by combining privileged access + philosophical externalism!',
      'Because externalism denies empirical science exists.',
      'Because *a priori* knowledge is impossible in mathematics.',
      'Because Twin Earth water is invisible.',
    ],
    correctIndex: 0,
    correctExplanation:
      'There’s nothing paradoxical about knowing water exists *empirically*! McKinsey’s shock is that BOTH premises look **armchair-knowable**: (1) by Privileged Access, I know non-empirically I’m thinking *water is wet*; (2) by Twin-Earth philosophy, I know non-empirically that thinking *water* entails external water/community exists → absurd *armchair* proof of the external world!',
    teachingTakeaway:
      'The shock of McKinsey isn’t *knowing* water exists—it’s seemingly proving contingent external facts **a priori from an armchair**!',
    distractorAnalysis: {
      1: {
        trapName: 'Anti-Science Strawman',
        whyTempting: 'None.',
        refutation: 'Externalists embrace empirical science.',
      },
      2: {
        trapName: 'Mathematical Skepticism',
        whyTempting: 'None.',
        refutation: 'Irrelevant to McKinsey’s external-world derivation.',
      },
      3: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'XYZ looks identical to H₂O.',
      },
    },
  },
  {
    id: 'q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'McKinsey Compatibilism: Brueckner & McLaughlin on "A Priori" Externalism',
    sourceAnchor: 'Anthony Brueckner (1992); Brian McLaughlin & Michael Tye (1998)',
    stem: 'Alongside Wright & Davies’ Transmission Failure, what *second* compatibilist escape from McKinsey’s Paradox did McLaughlin & Tye (1998) and Brueckner propose regarding Premise 2 (`"Thinking water-thoughts entails external H₂O exists"`)?',
    options: [
      'They denied Privileged Access completely.',
      'They rejected Twin Earth.',
      'They conceded Cartesian armchair proof of H₂O succeeds.',
      'They argued that Premise 2 is false or NOT strictly *a priori* sufficient: externalism allows *water*-thoughts to arise from social deference or even mistaken/descriptive contexts without guaranteeing *every individual natural-kind concept entails actual H₂O exists* (e.g., `"phlogiston"` or Dry Earth, or *a posteriori* essence discovery).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Two major compatibilist exits from McKinsey’s Triad: (1) **Wright/Davies**: Accept P1 & P2, block **transmission** of warrant; (2) **McLaughlin & Tye (1998) / Brueckner**: Attack **P2**! Armchair philosophy at most reveals `"water"` depends on *some* external/social context (not necessarily actual H₂O itself—since whether `"water"` is an ungrounded empty kind or H₂O is *empirical/a posteriori*!).',
    teachingTakeaway:
      'Two compatibilist shields against McKinsey: (1) Block P2 (*a priori* entailment of specific H₂O fails), or (2) Block *Transmission* (Wright/Davies).',
    distractorAnalysis: {
      0: {
        trapName: 'Incompatibilist Retreat',
        whyTempting: 'Eliminates P1.',
        refutation: 'Brueckner and McLaughlin & Tye are *compatibilists* defending Privileged Access.',
      },
      1: {
        trapName: 'Externalist Surrender',
        whyTempting: 'None.',
        refutation: 'McLaughlin & Tye defend Twin Earth externalism.',
      },
      2: {
        trapName: 'Biting the Absurd Bullet',
        whyTempting: 'None.',
        refutation: 'Almost nobody accepts armchair proof of contingent natural kinds.',
      },
    },
  },
  {
    id: 'q229',
    number: 229,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Burge (1988) on Slow-Switching & Self-Verifying Judgments',
    sourceAnchor: 'Tyler Burge, "Individualism and Self-Knowledge" (1988)',
    stem: 'In Tyler Burge’s 1988 defense of self-knowledge against slow-switching objections, why does he say `"I am thinking that water is wet"` remains *authoritative and true* even after Oscar is unknowingly switched between Earth and Twin Earth?',
    options: [
      'Because Oscar magically notices H₂O turning into XYZ.',
      'Because second-order thoughts are infallible across all topics.',
      'Because Oscar stops having wide concepts entirely.',
      'Because the second-order judgment is **contextually self-referential / *cogito*-like**: whatever wide concept (`water` or `twater`) the current environment anchors inside the embedded thought `[water/twater is wet]` is *automatically inherited* by the overarching self-ascription `"I am thinking that [...]"`.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Burge’s *Cogito* symmetry: in `"I judge herewith that water is wet"`, you aren’t scanning an isolated first-order mental object with a separate metalinguistic label that could mismatch! You *simultaneously think* the first-order content inside the self-ascription—so if slow-switching shifted your token to *twater*, it shifted *both* the embedded thought and your self-ascription together!',
    teachingTakeaway:
      'Burge’s 1988 Inheritance Rule: Meta-thought `"I think that [P]"` shares the exact same environmental anchor as `[P]`—preventing first/second-order mismatch!',
    distractorAnalysis: {
      0: {
        trapName: 'Internal Detection Error',
        whyTempting: 'Would explain discrimination.',
        refutation: 'Slow-switching is phenomenally undetectable by stipulation.',
      },
      1: {
        trapName: 'Cartesian Overclaim',
        whyTempting: 'Invokes Descartes’ *Cogito*.',
        refutation: 'Burge limits this self-verification strictly to *basic, reflexive present-tense self-ascriptions*, NOT standing unconscious memories or comparative discrimination (`"Did I think the same concept yesterday?"`).',
      },
      2: {
        trapName: 'Internalist Retreat',
        whyTempting: 'None.',
        refutation: 'Burge maintains full wide content throughout.',
      },
    },
  },
  {
    id: 'q230',
    number: 230,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Ryle’s Multi-Track Dispositions vs. Single-Track Reflexes',
    sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 2 & 5',
    stem: 'In Gilbert Ryle’s philosophy of mind, how does a **multi-track disposition** (like knowing how to play chess or believing the ice is thin) differ from a **single-track habit** (like blinking when air hits your eye)?',
    options: [
      'A multi-track disposition manifests across *indefinitely varied, context-sensitive intelligent behaviors* (avoiding the ice, warning friends, testing edges, explaining why), whereas a single-track habit produces one stereotyped mechanical response.',
      'Multi-track dispositions occur only on train tracks.',
      'Single-track habits require conscious propositional deliberation.',
      'Ryle rejects all dispositions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ryle isn’t a crude stimulus–response Skinnerian! When he calls belief or know-how a **multi-track disposition**, he stresses its open-ended intelligence: *knowing how to play chess* isn’t repeating one memorized move; it tracks infinitely varied board positions, adapts to opponents, spots blunders, and teaches novices.',
    teachingTakeaway:
      'Ryle ≠ crude knee-jerk behaviorism: *Multi-track dispositions* capture flexible, open-ended intelligent skill across diverse contexts.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Inverted Definition',
        whyTempting: 'Mixes terms.',
        refutation: 'Single-track habits are automatic/stereotyped, not deliberative.',
      },
      3: {
        trapName: 'Total Reversal',
        whyTempting: 'None.',
        refutation: 'Dispositional analysis is the core positive engine of *The Concept of Mind*.',
      },
    },
  },
  {
    id: 'q231',
    number: 231,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Stanley & Williamson’s Linguistic Argument for Intellectualism',
    sourceAnchor: 'Jason Stanley & Timothy Williamson, "Knowing How" (2001)',
    stem: 'What syntactic/semantic evidence do Jason Stanley and Timothy Williamson (2001) marshal to argue that `"Hannah knows how to ride a bicycle"` is a species of propositional *know-that*?',
    options: [
      'They cite fMRI scans of the cerebellum.',
      'They deny that `"knows that"` exists in English.',
      'They claim `"how"` is actually a noun referring to bicycle pedals.',
      'They note that standard syntax treats embedded *wh*-clauses (`"knows who called"`, `"knows where to go"`, `"knows how to ride"`) uniformly as **propositional knowledge of an answer** (`∃w: Hannah knows that w is a way for her to ride a bicycle`).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Stanley & Williamson bridge linguistics (Karttunen/Groenendijk & Stokhof on embedded questions) and epistemology: `"knows where to buy coffee"`, `"knows when to leave"`, and `"knows how to ride"` all share identical *PRO*-infinitive wh-question syntax denoting propositional knowledge of a true answer (`that w is a way to φ`), distinguished only by entertaining `w` under a **practical mode of presentation**.',
    teachingTakeaway:
      'Know-where / Know-when / Know-who = propositional `know-that`; why treat `Know-how` differently syntactically?',
    distractorAnalysis: {
      0: {
        trapName: 'Neuroscience Diversion',
        whyTempting: 'Motor skill lives in cerebellum.',
        refutation: 'S&W (2001) rely purely on *natural-language semantics and syntax*, not fMRI.',
      },
      1: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Their entire thesis reduces *know-how* TO *know-that*!',
      },
      2: {
        trapName: 'Grammatical Nonsense',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q232',
    number: 232,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Critiques of Stanley–Williamson: Rumfitt & Circularity',
    sourceAnchor: 'Ian Rumfitt, "Savoir Faire" (2003); Yuri Cath (2011)',
    stem: 'How does Ian Rumfitt’s (2003) cross-linguistic critique—and Yuri Cath’s "watchful novice" objection—challenge Stanley & Williamson’s Intellectualism?',
    options: [
      'Rumfitt shows languages like French (`savoir faire` + bare infinitive) and Latin express know-how *without* embedded *wh*-question syntax, while Cath argues an observer watching a ski jump grasps `"*that* way is how to jump"` demonstratively without acquiring skating know-how—forcing Intellectualism to pack unreduced practical skill inside its "practical mode of presentation".',
      'Rumfitt proves French speakers cannot ride bicycles.',
      'Cath proves Ryle’s infinite regress is logically invalid.',
      'Both defend Cartesian inner sense.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Two incisive critiques of Intellectualism: (1) **Rumfitt (2003)**: English’s uniform `"know + wh-infinitive"` syntax is a quirk not shared by French (`savoir nager` = *know to swim*), Russian, or Latin—undercutting universal semantic claims; (2) **Cath / Bengson & Moffett**: If knowing `w` under a *practical mode* just *means* being disposed to execute `w` reliably, Intellectualism threatens to smuggle anti-intellectualist skill back inside the mode of presentation!',
    teachingTakeaway:
      'French `savoir nager` lacks `"how"` completely (Rumfitt); *practical mode of presentation* risks circularly presupposing skill!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Wrong Target',
        whyTempting: 'Cath discusses regress.',
        refutation: 'Cath uses counterexamples to *Intellectualism*, not to dismiss Ryle’s regress.',
      },
      3: {
        trapName: 'Cartesian Drift',
        whyTempting: 'None.',
        refutation: 'Completely unrelated to inner sense.',
      },
    },
  },
  {
    id: 'q233',
    number: 233,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Loar’s Phenomenal Concepts as "Direct Recognitional Concepts"',
    sourceAnchor: 'Brian Loar, "Phenomenal States" (1990/1997)',
    stem: 'In Brian Loar’s founding formulation of the Phenomenal Concepts Strategy (PCS), why do phenomenal concepts (like `THIS FEELING` upon seeing red) fail to reveal their neurobiological nature (`V4 firing`) *a priori*?',
    options: [
      'Because phenomenal concepts are **direct recognitional concepts** (`"that kind of experience"`) that pick out brain states *directly* without relying on any descriptive physical or functional mode of presentation—so no *a priori* conceptual link connects them to physical theory.',
      'Because brain states are immaterial ghosts.',
      'Because Mary has damaged optic nerves.',
      'Because neurobiology uses Latin words.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compare Hesperus/Phosphorus: both pick out Venus via *descriptive/astronomical* modes of presentation, yet we couldn’t deduce `Hesperus = Phosphorus` *a priori* from the concepts alone. Loar (1997) takes this further: a **phenomenal concept** is a *type-demonstrative / direct recognitional* concept devoid of physical-functional description, making `Brain State = Pain` an *a posteriori* identity with maximum conceptual isolation!',
    teachingTakeaway:
      'Loar’s key: Phenomenal concepts are *non-descriptive direct recognitional* pointers → zero *a priori* overlap with neuroscience, yet *same* physical referent!',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Opposite',
        whyTempting: 'Explains non-deducibility.',
        refutation: 'Loar is a physicalist explaining *why* physical identities look non-deducible without dualism.',
      },
      2: {
        trapName: 'Empirical Error',
        whyTempting: 'Mentions Mary’s Room.',
        refutation: 'Mary has completely healthy eyes.',
      },
      3: {
        trapName: 'Linguistic Trivia',
        whyTempting: 'None.',
        refutation: 'Obviously irrelevant.',
      },
    },
  },
  {
    id: 'q234',
    number: 234,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Papineau & Balog’s Quotational / Constitutional Account of PCS',
    sourceAnchor: 'David Papineau (2002); Katalin Balog, "In Defense of the Phenomenal Concept Strategy" (2012)',
    stem: 'How do David Papineau (2002) and Katalin Balog (2012) upgrade Loar’s PCS using **quotational / constitutional** models of phenomenal concepts?',
    options: [
      'They claim phenomenal concepts literally contain English quotation marks typed on neurons.',
      'They abandon Type-B physicalism for dualism.',
      'They argue phenomenal concepts refer to nothing.',
      'They argue that tokening a phenomenal concept literally **incorporates/uses a sample of the conscious brain state itself** (or a faint reactivation) as its vehicle—creating an unbreakable *conceptual contrast* between *using* the experience (`phenomenal`) and merely *describing* it (`neuroscience`).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Just as quoting a word (`"cat"`) physically *contains* an instance of the word itself rather than describing it (`the 3-letter animal noun`), Balog and Papineau argue a **constitutional phenomenal concept** physically *quotes/contains* a token of the very neural-phenomenal state it refers to—explaining why third-person neuroscience feels utterly detached from first-person experience!',
    teachingTakeaway:
      'Quotational PCS: Neuroscientific concepts *describe* brain state `B` from outside; Phenomenal concepts *physically incorporate* `B` as their own mental quotation!',
    distractorAnalysis: {
      0: {
        trapName: 'Typographical Literalism',
        whyTempting: 'Word "quotational".',
        refutation: 'Quotation here is a *mental/architectural* relation (the state serves as its own sample), not punctuation marks.',
      },
      1: {
        trapName: 'Dualist Retreat',
        whyTempting: 'None.',
        refutation: 'Papineau and Balog are leading defenders of Type-B physicalism.',
      },
      2: {
        trapName: 'Illusionist Error',
        whyTempting: 'None.',
        refutation: 'Phenomenal concepts refer directly to real physical brain states.',
      },
    },
  },
  {
    id: 'q235',
    number: 235,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Illusionism vs. Constitutional PCS on Chalmers’ Master Argument',
    sourceAnchor: 'David Chalmers (2007); Keith Frankish (2016); Katalin Balog (2012)',
    stem: 'When confronted with Horn 2 of Chalmers’ Master Argument (`P ∧ ¬C` is *inconceivable* → even mindless zombies possess the exact same conceptual mechanism `C`), how do **Illusionists** (like Keith Frankish) respond compared to **Realist PCS defenders** (like Katalin Balog)?',
    options: [
      'Illusionists reject Horn 2 and convert to property dualism.',
      'Both agree zombies experience real red qualia.',
      'Balog denies physicalism altogether.',
      'Illusionists happily **accept Horn 2’s consequence** (agreeing zombies share `C` and suffer the exact same *cognitive illusion* of an unbridgeable gap because real non-physical qualia don’t exist!), whereas Realist PCS defenders like Balog insist our phenomenal concepts involve *genuine* conscious physical states while denying zombies’ `C` refutes physicalism.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Chalmers’ Master Argument leaves physicalists a razor-sharp fork! **Illusionists** (Frankish 2016; Kammerer 2021) embrace Horn 2 boldly: *"Yes! A zombie would instantiate the exact same introspective misrepresentation `C` and swear there’s a Hard Problem—because the Hard Problem IS a zombie-accessible cognitive illusion!"* Realist PCS theorists (Balog 2012) reject illusionism, arguing instead that *because* physical states ARE phenomenal states, zombies are actually *metaphysically impossible* despite `P ∧ ¬Q` conceivability.',
    teachingTakeaway:
      'Chalmers’ Fork in 2020s: Illusionists accept zombies share `C` (gap = illusion); Realist PCS denies zombies are possible while keeping real consciousness!',
    distractorAnalysis: {
      0: {
        trapName: 'Complete Inversion',
        whyTempting: 'None.',
        refutation: 'Illusionism is radical Type-A anti-qualia physicalism.',
      },
      1: {
        trapName: 'Zombie Definition Error',
        whyTempting: 'None.',
        refutation: 'By definition, zombies lack qualia.',
      },
      2: {
        trapName: 'Balog Inversion',
        whyTempting: 'Balog defends real qualia.',
        refutation: 'Balog is a Type-B *physicalist* identifying qualia with physical brain states.',
      },
    },
  },
  {
    id: 'q236',
    number: 236,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Nisbett & Wilson (1977) Confabulation Studies',
    sourceAnchor: 'Richard Nisbett & Timothy Wilson, "Telling More Than We Can Know" (1977)',
    stem: 'What did Nisbett & Wilson’s (1977) famous nylon-stocking experiment demonstrate about human self-knowledge?',
    options: [
      'That shoppers have infallible inner access to every unconscious motor bias.',
      'That Moran’s deliberative transparency works even for unconscious reflexes.',
      'That shoppers cannot see colors.',
      'That shoppers strongly preferred the rightmost of four identical pairs due to a position effect, yet verbally *confabulated* plausible-sounding reasons ("softest knit/best sheen")—proving people often lack direct introspective access to the *causal cognitive processes* producing their choices.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Nisbett & Wilson (1977) showed a dramatic split between **causal self-explanation** and actual decision drivers: shoppers systematically picked the rightmost identical item, denied position mattered, and smoothly invented fabric differences—leading Carruthers (2011) to generalize that *all* belief/desire self-attribution is third-person theorizing over sensory cues.',
    teachingTakeaway:
      'Nisbett & Wilson: We confabulate *why* we chose something ("telling more than we can know")—fueling Carruthers’ ISA skepticism!',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Opposite',
        whyTempting: 'None.',
        refutation: 'The experiment is the landmark empirical *refutation* of Cartesian causal introspection.',
      },
      1: {
        trapName: 'Wrong Moral',
        whyTempting: 'Moran is in Subfield 3.',
        refutation: 'Confabulation challenges rather than validates unlimited self-transparency.',
      },
      2: {
        trapName: 'Empirical Nonsense',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q237',
    number: 237,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Defending Agential Authority Against Nisbett–Wilson & Choice Blindness',
    sourceAnchor: 'Richard Moran (2001); Brie Gertler (2011); Eric Schwitzgebel (2012)',
    stem: 'How do defenders of First-Person Authority (like Moran or Gertler) prevent Nisbett & Wilson confabulation and Johansson’s *choice-blindness* experiments from collapsing into total skepticism about self-knowledge?',
    options: [
      'By claiming Nisbett & Wilson faked their data.',
      'By endorsing Rylean behaviorism.',
      'By adopting Cartesian infallibility for all unconscious biases.',
      'By arguing that confabulation undermines knowledge of **subpersonal causal etiology** ("*Why* did I pick stocking D?"), whereas authoritative first-person access governs **present-tense conscious judgments and sensations** ("*Do I currently judge* D feels softer?" / "*Am I currently in pain?*").',
    ],
    correctIndex: 3,
    correctExplanation:
      'Even Nisbett & Wilson themselves emphasized we don’t have direct access to *causal cognitive processes*, while still granting awareness of *occurrent mental contents* (feelings, current judgments)! Defenders of first-person authority point out that confusing *"Why did my brain prefer the right side?"* (empirical causal question) with *"What do I judge/experience right now?"* (avowal/phenomenal access) overreaches the data.',
    teachingTakeaway:
      'Scope Boundary: Unreliable on *subpersonal causal "why"*; Robust on *occurrent conscious "what I judge/feel now"*.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial',
        whyTempting: 'Easy dodge.',
        refutation: 'Philosophers take Nisbett–Wilson and choice-blindness seriously as well-replicated findings.',
      },
      1: {
        trapName: 'Opposite Theory',
        whyTempting: 'None.',
        refutation: 'Rylean parity embraces the *same* inferentialism Carruthers uses.',
      },
      2: {
        trapName: 'Cartesian Overreach',
        whyTempting: 'None.',
        refutation: 'Modern defenders explicitly reject infallibility and acknowledge implicit bias.',
      },
    },
  },
  {
    id: 'q238',
    number: 238,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'LLM Self-Reports & CoT Unfaithfulness (2023–2026)',
    sourceAnchor: 'Miles Turpin et al. (2023); Felix Binder et al., "Looking Inward" (2024)',
    stem: 'In 2023–2026 empirical AI research on **unfaithful Chain-of-Thought (CoT)** and **LLM introspective self-prediction** (e.g., Turpin et al. 2023; Binder et al. 2024), what philosophical parallel emerges with Carruthers’ ISA theory vs. Moran’s agential authority?',
    options: [
      'LLMs exhibit infallible Cartesian luminosity whenever asked to explain their answers.',
      'LLMs never generate any text resembling self-reports.',
      'Unfaithful CoT proves LLMs possess phenomenal consciousness.',
      'LLMs frequently *confabulate* plausible-sounding Chain-of-Thought rationalizations hiding biases (like prompt ordering—mirroring Nisbett & Wilson!), yet fine-tuned models can sometimes predict their own behavior *better* than external observers (*privileged self-prediction*) without necessarily possessing authentic Moranian rational agency or conscious introspection.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Remarkably, recent interpretability experiments split two phenomena philosophers already separated! (1) **Unfaithful CoT** (Turpin et al. 2023): LLMs systematically rationalize biased outputs with smooth fake reasons, mimicking *Nisbett–Wilson confabulation*. (2) **Self-Prediction** (Binder et al. 2024): Models trained on their own behavioral tendencies outperform external monitors on predicting their own responses—raising live 2024–2026 debates over *statistical self-modeling* vs. genuine *privileged introspective access* or *Moranian rational commitment*!',
    teachingTakeaway:
      'AI Self-Access Frontier: CoT rationalization = Nisbett–Wilson confabulation; Privileged self-prediction ≠ guaranteed conscious introspection or Moranian avowal!',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Hype',
        whyTempting: 'CoT looks transparent.',
        refutation: 'Turpin et al. proved CoT explanations routinely hide true causal prompt biases.',
      },
      1: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'LLMs constantly output "I think..." and step-by-step rationales.',
      },
      2: {
        trapName: 'Invalid Inference',
        whyTempting: 'None.',
        refutation: 'Confabulation actually weakens claims of transparent conscious self-monitoring.',
      },
    },
  },
  {
    id: 'q239',
    number: 239,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Yablo’s Proportionality & Wide Mental Causation',
    sourceAnchor: 'Stephen Yablo, "Mental Causation" (1992)',
    stem: 'How does Stephen Yablo’s **Proportionality Principle** (`causes should be proportional to their effects`, neither too specific nor too broad) help defend the causal relevance of *mental/intentional states* against lower-level microphysical exclusion?',
    options: [
      'It claims microphysical firing rates are causally illusory.',
      'It abandons externalism completely.',
      'It proves Cartesian dualism.',
      'It argues that when an effect is characterized intentionally/macroscopically (e.g., *a pigeon pecking at a red target* rather than *specific 650nm photon trajectory*), the determinable mental property (`seeing red`) is **better proportioned**—both *sufficient* and *necessary* across counterfactual variations—than an overly specific micro-neural detail (`V1 neuron #412 firing at 83Hz`).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Yablo’s classic pigeon example (1992): Sophie the pigeon is trained to peck at *red* triangles (including scarlet, crimson, maroon). If a *scarlet* triangle makes Sophie peck, what caused her peck—*being scarlet* or *being red*? *Being scarlet* is overly specific (if the triangle had been *crimson*, she’d still have pecked!). Thus higher-level mental/intentional properties satisfy **causal proportionality** better than microphysical specifics!',
    teachingTakeaway:
      'Yablo’s Sophie the Pigeon: *Scarlet* is too specific (fails counterfactual necessity); *Red* (mental/macro category) is the **proportional** cause!',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Microphysics Extreme',
        whyTempting: 'Pushes higher-level causation.',
        refutation: 'Yablo treats micro-details as *determinates* of mental determinables—not illusions—while showing macro-causes aren’t excluded.',
      },
      1: {
        trapName: 'Unrelated Claim',
        whyTempting: 'None.',
        refutation: 'Proportionality works equally well with wide intentional descriptions ("reaching for *water*").',
      },
      2: {
        trapName: 'Dualist Misreading',
        whyTempting: 'Defends mental causation.',
        refutation: 'Yablo’s determinable/determinate model is firmly physicalist.',
      },
    },
  },
  {
    id: 'q240',
    number: 240,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Immunity to Error Through Misidentification (IEM)',
    sourceAnchor: 'Sydney Shoemaker (1968); Gareth Evans (1982)',
    stem: 'What does Sydney Shoemaker’s concept **Immunity to Error Through Misidentification (IEM)** capture in first-person statements like `"I feel a sharp pain"` or `"I see a tree"`?',
    options: [
      'That you can never make any mistake at all about what you see.',
      'That while you might be mistaken about *what* is happening (e.g., mistaking a bush for a bear), when making a judgment from first-person subjective/proprioceptive grounds, you cannot coherently wonder *"Someone feels pain—wait, is it ME?"*',
      'That you always recognize your own face in a crowd.',
      'That third-person observers never misidentify you.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Compare two ways of saying `"My legs are crossed"`: (1) looking in a mirror at tangled legs (`vulnerable` to misidentification: *"Oops, those are someone else’s legs!"*); (2) feeling proprioceptively from the inside (`immune` to error through misidentification: you can’t feel proprioceptive leg-crossing and wonder *"Someone’s legs are crossed, is it me?"*). Shoemaker (1968) proved first-person self-ascriptions (`"I"` as subject) enjoy IEM!',
    teachingTakeaway:
      'IEM (`"I"` as subject): You might misdescribe *what* (`bush` vs. `bear`), yet you cannot misidentify *who* (`"Someone sees a bear—is it me?"`).',
    distractorAnalysis: {
      0: {
        trapName: 'Infallibility Conflation',
        whyTempting: 'Contains "immunity to error".',
        refutation: 'IEM does NOT mean total infallibility—only immunity to *misidentifying the subject* (`I`).',
      },
      2: {
        trapName: 'Mirror/Photo Trap',
        whyTempting: 'Visual recognition.',
        refutation: 'Recognizing yourself in a mirror (`"I"` as object) is famously **NOT** immune to error through misidentification!',
      },
      3: {
        trapName: 'Third-Person Error',
        whyTempting: 'None.',
        refutation: 'IEM is strictly a *first-person* epistemic phenomenon.',
      },
    },
  },
  {
    id: 'q241',
    number: 241,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Moran’s Avowal vs. Theoretical Prediction (Akrasia & Therapy)',
    sourceAnchor: 'Richard Moran, Authority and Estrangement (2001), Ch. 3',
    stem: 'Why does Richard Moran say that concluding *"Looking at my past behavior, I probably believe P"* fails the hallmark of authoritative first-person self-knowledge, even if the self-attribution turns out to be *true*?',
    options: [
      'Because empirical self-observation is always false.',
      'Because adopting a spectator’s **theoretical stance** toward yourself treats your own mind as a passive external object (`estrangement`), severing your belief from **first-person rational agency**—whereas genuine *avowal* settles what you believe by endorsing the reasons for `P`.',
      'Because Moran denies unconscious beliefs exist.',
      'Because behavior can never provide evidence about minds.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moran’s subtle insight: truth isn’t enough for *first-person authority*! Suppose a cynical gambler watches himself repeatedly bet on red and concludes empirically *"I guess I believe red is lucky"*, while rationally knowing roulette has no memory. He knows a true psychological fact about himself *empirically*, yet in an *estranged/third-personal* mode—lacking the rational commitment of deliberative avowal.',
    teachingTakeaway:
      'Moran’s Moral: True empirical self-prediction = *estranged* third-person knowledge; Deliberative avowal = *authoritative* first-person agency.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Skepticism',
        whyTempting: 'Moran critiques theoretical self-knowledge.',
        refutation: 'Moran grants empirical self-observation often yields *true* self-knowledge (e.g., in therapy).',
      },
      2: {
        trapName: 'Cartesian Denial',
        whyTempting: 'None.',
        refutation: 'Moran explicitly analyzes unconscious resentment and therapeutic self-discovery.',
      },
      3: {
        trapName: 'Anti-Evidence Error',
        whyTempting: 'None.',
        refutation: 'Behavior obviously gives rich third-person evidence.',
      },
    },
  },
  {
    id: 'q242',
    number: 242,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Gertler’s Acquaintance Account vs. Transparency',
    sourceAnchor: 'Brie Gertler, "Self-Knowledge and the Transparency of Belief" (2011); Self-Knowledge (2011)',
    stem: 'How does Brie Gertler’s **acquaintance** theory explain self-knowledge of sensations (like mild nausea) and non-deliberative mental states where Moran’s transparency fails?',
    options: [
      'By claiming nausea is settled by evaluating world-directed arguments.',
      'By arguing we know pains solely by watching our own grimaces in a mirror.',
      'By denying we ever know we are nauseous.',
      'By proposing **epistemic acquaintance**—a direct, non-inferential, non-perceptual attentional grasp of occurrent phenomenal properties (distinct from both Cartesian infallibility and Moran’s outward-looking deliberation).',
    ],
    correctIndex: 3,
    correctExplanation:
      'You cannot settle `"Am I feeling slightly nauseous?"` by asking an outward world-directed question (`Moran’s transparency` fails here!). Gertler (2011) revives a modest, fallibilist Russellian **acquaintance**: direct introspective attention makes direct epistemic contact with occurrent phenomenal states without requiring either Cartesian infallibility or an independent inner eye organ.',
    teachingTakeaway:
      'Pluralism in Self-Knowledge: Moran’s Transparency fits *rational beliefs/intentions*; Gertler’s Acquaintance fits *sensations & phenomenal feelings*.',
    distractorAnalysis: {
      0: {
        trapName: 'Moran Overextension',
        whyTempting: 'Tries to force Moran everywhere.',
        refutation: 'Gertler’s famous counterexamples show sensations aren’t governed by outward truth-reasons.',
      },
      1: {
        trapName: 'Rylean Caricature',
        whyTempting: 'None.',
        refutation: 'Obviously false for felt nausea.',
      },
      2: {
        trapName: 'Skeptical Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q243',
    number: 243,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Berker vs. Williamson: Why Constitutive Introspection Evades Margin of Error',
    sourceAnchor: 'Selim Berker, "Luminosity Regained" (2008); Timothy Williamson (2000)',
    stem: 'In Selim Berker’s (2008) defense of *phenomenal luminosity* against Williamson, why does Berker argue Williamson’s Safety / Margin-of-Error principle (`K(Cᵢ) → Cᵢ₊₁`) fails for pain or feeling cold?',
    options: [
      'Because Berker holds that when you judge you feel cold based *constitutively on the cold feeling itself*, the mental state `C` serves as both truthmaker and basis of belief—so at an adjacent step `tᵢ₊₁` where `C` is absent, you wouldn’t form the same constitutively grounded belief anyway, breaking the safety objection!',
      'Because Berker proves humans have infinite precision thermometers inside their skulls.',
      'Because Berker rejects Modus Ponens.',
      'Because Berker thinks feeling cold is completely unconscious.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Williamson’s `M` (`K(Cᵢ) → Cᵢ₊₁`) assumes your belief-forming method at `tᵢ` could easily misfire at `tᵢ₊₁` if `C` vanishes across 1 millisecond. Berker replies: for *constitutively grounded phenomenal acquaintance*, the experience *itself* partly constitutes the judgment (`"this very coldness"`). If `C` vanishes at `tᵢ₊₁`, that *exact* acquaintance-judgment isn’t falsely triggered at `tᵢ₊₁`—rescuing safety without sacrificing luminosity!',
    teachingTakeaway:
      'Berker’s Rescue: Perceptual estimates (`tree height`) obey Williamson’s Margin of Error; *constitutive phenomenal acquaintance* doesn’t trigger falsely when the feeling stops!',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'None.',
        refutation: 'Berker grants human sensory limits.',
      },
      2: {
        trapName: 'Logical Heresy',
        whyTempting: 'None.',
        refutation: 'Berker’s argument attacks the *Margin-of-Error premise*, never Modus Ponens.',
      },
      3: {
        trapName: 'Contradiction',
        whyTempting: 'None.',
        refutation: 'Luminosity is specifically about *conscious* accessibility.',
      },
    },
  },
  {
    id: 'q244',
    number: 244,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Externalism & First-Person Authority: Comparative vs. Basic Self-Knowledge',
    sourceAnchor: 'Tyler Burge (1988); Jessica Brown, Anti-Individualism and Knowledge (2004)',
    stem: 'Even if Tyler Burge (1988) rescues *basic, simultaneous* self-knowledge (`"I am thinking that water is wet"`) under slow-switching, what harder problem does **comparative/recollective** self-knowledge pose for externalists?',
    options: [
      'Whether Oscar can remember his own name.',
      'Whether Oscar—having been unknowingly switched between Earth and Twin Earth over years—can know *from the armchair* whether his *current* water-thought has the **same content** as his *childhood* water-thought (`comparative content sameness`), or whether two distinct concepts (`water` vs. `twater`) are silently conflated in memory!',
      'Whether H₂O boils at 100°C.',
      'Whether Twin Oscar can speak.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Burge’s *cogito* shield covers `"I am thinking [X] right now"`. Yet Jessica Brown (2004), Boghossian (1989), and Ludlow point out it does NOT automatically cover **cross-temporal / comparative** judgments (`"I hold the same belief today that I held in 2010"` or `"‘Hesperus’ and ‘Phosphorus’ mean the same thing"`): if slow-switching swapped `water` for `twater`, memory can silently equivocate across *different wide contents* without internal detection!',
    teachingTakeaway:
      'Present-tense self-ascription (`"I think P now"`) survives slow-switching (Burge); *Comparative/recollective* sameness (`"Same content as yesterday?"`) remains vulnerable!',
    distractorAnalysis: {
      0: {
        trapName: 'Memory Trivia',
        whyTempting: 'Mentions childhood.',
        refutation: 'The puzzle is *semantic content sameness*, not amnesia.',
      },
      2: {
        trapName: 'Chemistry Trivia',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
      3: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'Twin Oscar speaks fluently.',
      },
    },
  },
  {
    id: 'q245',
    number: 245,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Know-How vs. Ability: Snowdon & Noë Counterexamples',
    sourceAnchor: 'Paul Snowdon, "Knowing How and Knowing That" (2004); Alva Noë (2005)',
    stem: 'Why do Paul Snowdon (2004) and Alva Noë (2005) deploy counterexamples like **"a master chef who loses both hands"** or **"a ski coach who can no longer ski due to injury"**?',
    options: [
      'To prove that *knowing how to φ* cannot simply be reduced to *being currently able to φ*—since the injured chef/coach retains full *know-how* despite lacking current physical ability (refuting crude Rylean ability-equivalences).',
      'To prove that knowing how is impossible without hands.',
      'To defend Cartesian substance dualism.',
      'To prove chefs cannot ski.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While Ryle himself called know-how a complex multi-track disposition rather than crude raw ability, many anti-intellectualists equate `S knows how to φ` with `S is able to φ`. Snowdon and Noë shatter that simple equation: an injured violinist, retired coach, or paralyzed pianist clearly *still knows how* to play/ski—even though they can’t physically execute it right now!',
    teachingTakeaway:
      'Injured Pianist / Chef: `Know-how` WITHOUT `Current Ability`! (And lucky beginner’s hole-in-one = `Ability/Execution` WITHOUT `Know-how`!).',
    distractorAnalysis: {
      1: {
        trapName: 'Conclusion Inversion',
        whyTempting: 'None.',
        refutation: 'The counterexample proves the exact *opposite*: know-how *survives* loss of hands!',
      },
      2: {
        trapName: 'Metaphysical Leap',
        whyTempting: 'None.',
        refutation: 'Purely epistemic/action-theoretic debate.',
      },
      3: {
        trapName: 'Humor Distractor',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q246',
    number: 246,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Pavese’s "Practical Representation" Defense of Intellectualism',
    sourceAnchor: 'Carlotta Pavese, "Practical Senses" (2015); "Knowledge, Action, and Skill" (2021)',
    stem: 'How does Carlotta Pavese (2015, 2021) refine Stanley & Williamson’s "practical mode of presentation" to connect philosophy of mind with computational motor-control neuroscience?',
    options: [
      'She argues skills are completely non-representational muscle twitches.',
      'She models *practical senses* rigorously as **operational/computational motor-command rules** (comparable to subpersonal/procedural instructions in motor control) that represent ways of acting in an executable format—preserving Intellectualism without requiring verbalizable conscious rules.',
      'She abandons Intellectualism for Ryle’s behaviorism.',
      'She adopts Chalmers’ Master Argument.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Critics mocked Stanley & Williamson’s "practical mode of presentation" as a mysterious black box. Pavese (2015, 2021) gives it rigorous cognitive-science teeth: just as a computer program represents a function *operationally/procedurally* (step-by-step executable motor commands in internal forward/inverse models), a **practical concept** represents a way `w` to `φ` in a directly motor-executable format!',
    teachingTakeaway:
      'Pavese’s Bridge: Practical Mode of Presentation = *Procedural/Executable Computational Format* in sensorimotor control.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Representationalist Error',
        whyTempting: 'Radical enactivism takes that line.',
        refutation: 'Pavese defends *intellectualism* via computational motor representations.',
      },
      2: {
        trapName: 'Position Reversal',
        whyTempting: 'None.',
        refutation: 'Pavese is one of the foremost contemporary defenders of Intellectualism.',
      },
      3: {
        trapName: 'Subfield Crossover Error',
        whyTempting: 'None.',
        refutation: 'Chalmers’ Master Argument concerns PCS/qualia, not motor skill.',
      },
    },
  },
  {
    id: 'q247',
    number: 247,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Type-A vs. Type-B Physicalism & PCS',
    sourceAnchor: 'David Chalmers (2002); Brian Loar (1997)',
    stem: 'In David Chalmers’ taxonomy of materialism, why is the **Phenomenal Concepts Strategy (PCS)** classified as **Type-B Physicalism** rather than Type-A Physicalism?',
    options: [
      'Because Type-B denies consciousness exists.',
      'Because Type-B PCS concedes there is a genuine *epistemic/explanatory gap* (zombies are *epistemically conceivable*, and Mary gains new conceptual knowledge), while denying any *metaphysical* ontological gap—explaining the epistemic disconnect via isolated phenomenal concepts.',
      'Because Type-B affirms non-physical ectoplasm.',
      'Because Type-A uses Twin Earth.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Type-A physicalists (Dennett, Ryle, Illusionists) deny the epistemic gap outright ("once you know all physical facts, zombies aren’t even coherently conceivable!"). Type-B physicalists (Loar, Papineau, Tye, Balog) *grant* zombie conceivability and Mary’s epistemic surprise, bridging the gap from *epistemic* conceivability to *metaphysical* necessity via **PCS**!',
    teachingTakeaway:
      'Type-A = deny the epistemic gap too. Type-B (PCS) = accept epistemic gap (`conceivable`), deny ontological gap (`metaphysically impossible`)!',
    distractorAnalysis: {
      0: {
        trapName: 'Type-A Confusion',
        whyTempting: 'Eliminativism/Illusionism denies qualia.',
        refutation: 'Denying qualia is Type-A, not Type-B PCS.',
      },
      2: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Type-B grants conceivability.',
        refutation: 'Type-B is *physicalism*—accepting only physical ontology.',
      },
      3: {
        trapName: 'Irrelevant Reference',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q248',
    number: 248,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Chalmers’ Master Argument: Horn 1 vs. Horn 2 Check',
    sourceAnchor: 'David Chalmers, "Phenomenal Concepts and the Explanatory Gap" (2007)',
    stem: 'In Chalmers’ Master Argument against PCS (`P ∧ ¬C`), what happens on **Horn 1** if a physicalist admits that `P ∧ ¬C` (a complete physical duplicate of you *lacking* genuine phenomenal concepts `C`) IS conceivable?',
    options: [
      'Then phenomenal concepts `C` are easily reduced to physics.',
      'Then Mary’s Room is solved effortlessly.',
      'Then zombies cease to be conceivable.',
      'Then **phenomenal concepts `C` themselves face an unclosed physical–epistemic gap** (they aren’t *a priori* entailed by physical/functional truth `P`), so PCS merely pushes the explanatory mystery from `qualia` into `phenomenal concepts` without reducing it physicalistically!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Look at Horn 1’s devastating symmetry: PCS was supposed to *explain* our epistemic gap (`P ∧ ¬Q` conceivability) using a respectable physicalistic psychological account `C`. If `P ∧ ¬C` is *itself* conceivable, then `C` fails physical entailment for the exact same reason `Q` did—meaning PCS fails to ground an explanatory bridge inside physicalism!',
    teachingTakeaway:
      'Horn 1 of Chalmers’ Master Argument: If `P ∧ ¬C` is conceivable, `C` itself resists physicalist explanation—moving the bump under the rug!',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Verdict',
        whyTempting: 'None.',
        refutation: '`P ∧ ¬C` conceivability signals failure of *a priori* physical entailment, not easy reduction.',
      },
      1: {
        trapName: 'Over-Optimism',
        whyTempting: 'None.',
        refutation: 'If `C` itself isn’t physically entailed, Mary’s epistemic surprise remains unexplained physicalistically.',
      },
      2: {
        trapName: 'Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'Conceiving `P ∧ ¬C` leaves `P ∧ ¬Q` just as conceivable.',
      },
    },
  },
  {
    id: 'q249',
    number: 249,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'First-Person Authority vs. Third-Person Behavioral Evidence',
    sourceAnchor: 'Donald Davidson, "First Person Authority" (1984); Richard Moran (2001)',
    stem: 'Which scenario illustrates *third-person* (observational) self-attribution rather than direct *first-person authority*?',
    options: [
      'Looking at old text messages you sent last year and realizing, "Whoa, I must have been terribly jealous of Sam back then—I hadn’t noticed at the time."',
      'Answering "Do you think Tokyo is in Japan?" by immediately saying "Yes, I believe Tokyo is in Japan."',
      'Saying "Ow, my knee hurts!" immediately upon stubbing your shin.',
      'Deciding right now to order tea instead of coffee and avowing "I want tea."',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reading your own past messages and inferring an unacknowledged emotion from behavioral evidence puts you in a **third-person spectator stance** toward your own mind! By contrast, immediately avowing current beliefs, pains, and decisions exercises **non-observational first-person access/authority**.',
    teachingTakeaway:
      'Inferring your past/hidden motive from diaries or texts = third-person evidence; present avowal of pain/belief/decision = first-person authority.',
    distractorAnalysis: {
      1: {
        trapName: 'First-Person Transparency',
        whyTempting: 'Uses a belief question.',
        refutation: 'Paradigm example of direct non-observational self-knowledge.',
      },
      2: {
        trapName: 'Immediate Sensation Avowal',
        whyTempting: 'Bodily reaction.',
        refutation: 'Direct first-person awareness of acute pain.',
      },
      3: {
        trapName: 'Agential Decision Avowal',
        whyTempting: 'Conative choice.',
        refutation: 'Direct deliberative self-ascription of present intention/desire.',
      },
    },
  },
  {
    id: 'q250',
    number: 250,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Davidson’s Charity-Based Explanation of First-Person Authority',
    sourceAnchor: 'Donald Davidson, "First Person Authority" (1984)',
    stem: 'How did Donald Davidson (1984) explain why a speaker enjoys default *First-Person Authority* over what her own words and beliefs mean—without invoking Cartesian private access?',
    options: [
      'By claiming speakers possess telepathic insight into their synapses.',
      'By arguing from **radical interpretation**: an interpreter *knows what a speaker’s words mean* only by assuming the speaker mostly knows what beliefs she holds (`charity/self-knowledge asymmetry`: the speaker cannot systematically misinterpret her own utterances the way an outside hearer might misinterpret them!).',
      'By adopting Rylean behaviorism.',
      'By appealing to Williamson’s Anti-Luminosity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Davidson (1984) locates asymmetry in *interpretation*: when you say `"I believe it’s raining"`, a hearer could still wonder *"Wait—does she mean ‘rain’ or ‘drizzle’ by ‘rain’?"* (doubting both her belief and her word meaning). Yet *you yourself* cannot doubt what *you* mean by your own utterance (`meaning = belief` locked together on your side)—generating a structural asymmetry favoring first-person authority!',
    teachingTakeaway:
      'Davidson’s Interpretation Asymmetry: Hearers face two unknowns (her belief + her idiolect); the speaker faces zero gap between what she believes and what her words mean!',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Naturalist Fabrication',
        whyTempting: 'None.',
        refutation: 'Davidson explicitly rejects Cartesian/telepathic privacy.',
      },
      2: {
        trapName: 'Behaviorist Mix-Up',
        whyTempting: 'Both reject inner theater.',
        refutation: 'Ryle denies asymmetry in principle; Davidson *explains* genuine epistemic asymmetry via radical interpretation.',
      },
      3: {
        trapName: 'Anachronism',
        whyTempting: 'None.',
        refutation: 'Williamson published in 2000, 16 years after Davidson (1984).',
      },
    },
  },
  {
    id: 'q251',
    number: 251,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Carruthers’ ISA Theory & Unconscious Sensory Broadcast',
    sourceAnchor: 'Peter Carruthers, The Opacity of Mind (2011)',
    stem: 'In Peter Carruthers’ **Interpretive Sensory-Access (ISA)** architecture, *which* mental states CAN enter Global Workspace consciousness directly—and *which* states remain epistemically opaque, requiring self-interpretation?',
    options: [
      'Propositional attitudes (beliefs/desires) are directly conscious, while visual sensations are opaque.',
      '**Sensory and affective states** (vision, audition, inner speech, visual imagery, somatic feelings) are globally broadcast and directly accessible, whereas **non-sensory propositional attitudes** (amodal beliefs, judgments, decisions, desires) remain unconscious and are inferred by applying Mindreading to those sensory cues!',
      'Only mathematical beliefs are broadcast.',
      'Nothing enters Global Workspace.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Carruthers (2011) marries Global Workspace Theory with evolutionary Mindreading: the Global Workspace broadcasts **sensory** representations (working memory images, phonological inner voice, emotional valence). Crucially, it NEVER broadcasts amodal *attitudes* (`believing`, `intending`) directly—so your mindreading module watches your own inner speech (`"I’ll take the umbrella"`) and *interprets* `"I must believe it will rain!"`.',
    teachingTakeaway:
      'ISA’s Core Split: Sensory/Inner-Speech Working Memory = directly broadcast; Propositional Attitudes = opaque & self-interpreted!',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Inversion',
        whyTempting: 'Uses exact contrast pair.',
        refutation: 'ISA says *sensory* states are accessible and *attitudes* are opaque—the exact reverse!',
      },
      2: {
        trapName: 'Arbitrary Restriction',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Global Denial',
        whyTempting: 'Title says *Opacity of Mind*.',
        refutation: 'Carruthers affirms direct access to *sensory* experience while arguing attitudes are opaque.',
      },
    },
  },
  {
    id: 'q252',
    number: 252,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Moran vs. Carruthers: Why Inner Speech Alone Doesn’t Refute Agency',
    sourceAnchor: 'Richard Moran (2001); Brie Gertler (2011); Krista Lawlor (2009)',
    stem: 'How do critics of Carruthers’ ISA theory challenge his claim that we infer our beliefs merely by listening to our own *inner speech* (like hearing another person talk)?',
    options: [
      'By claiming humans never have inner speech.',
      'By pointing out that hearing an intrusive or idle inner-voice sentence (`"I’m a failure"` or `"Maybe it’s Tuesday"`) does NOT automatically cause us to self-attribute that belief—we immediately know whether an inner-speech token is a **committed judgment**, a **hypothetical supposition**, or an **idle daydream**, which ISA’s passive spectator model struggles to explain!',
      'By proving Mindreading neurons don’t exist.',
      'By asserting Cartesian infallibility.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A razor-sharp rebuttal to ISA (e.g., Vicente & Martínez-Manrique; Moran; Gertler): suppose the sentence `"Grass is purple"` flashes through your inner voice as a poetic whim, a supposition in a proof, or an anxious intrusive thought. You NEVER mistakenly infer `"Oops, I heard myself say grass is purple, so I guess I believe it!"` You distinguish *endorsement* from *supposition* effortlessly—because *attitude mode* isn’t passively guessed from acoustic inner voice alone!',
    teachingTakeaway:
      'Supposition vs. Judgment Test on ISA: Same inner-speech words `"P"` can be a joke, hypothesis, or assertion—passive mindreading can’t easily tell them apart without agential commitment!',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'Some people have aphantasia/anendophasia.',
        refutation: 'Most people experience inner speech; the objection targets how we *distinguish* attitudes within inner speech.',
      },
      2: {
        trapName: 'Neuro-Denial',
        whyTempting: 'None.',
        refutation: 'Third-person Theory-of-Mind networks are well-established.',
      },
      3: {
        trapName: 'Cartesian Strawman',
        whyTempting: 'None.',
        refutation: 'Critics remain fallibilist.',
      },
    },
  },
  {
    id: 'q253',
    number: 253,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'McKinsey’s Paradox: Recognizing the Invalid/Blocked Step',
    sourceAnchor: 'Michael McKinsey (1991); Crispin Wright (2000)',
    stem: 'Consider the classic McKinsey Argument:\n(1) I know *a priori* I am thinking *water is wet*.\n(2) I know *a priori* that thinking *water is wet* entails external H₂O/water-users exist.\n(3) Therefore, I know *a priori* external H₂O/water-users exist.\nWhat do **Wright & Davies** identify as failing between (1)+(2) and (3)?',
    options: [
      'Deductive logical validity (Modus Ponens fails).',
      '**Epistemic warrant transmission** (although (3) follows deductively, justification for (1) already depends on (3) obtaining, so warrant cannot transmit cleanly across the inference to yield non-circular armchair proof of (3)).',
      'Premise (1), because nobody knows what they are thinking.',
      'Premise (2), because Twin Earth supports internalism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Wright (2000) and Davies (2000) keep deductive logic untouched (`(1) ∧ (2) ⊨ (3)` is valid!) and keep *both* externalism and privileged access intact—diagnosing **transmission failure** whenever a conclusion `Q` is an enabling precondition of the justification for premise `P`.',
    teachingTakeaway:
      'Wright & Davies’ Diagnosis: Validity = PASS; Warrant Transmission = FAIL (blocking circular armchair world-proofs).',
    distractorAnalysis: {
      0: {
        trapName: 'Lethal Modus Ponens Trap',
        whyTempting: 'Inference looks bad.',
        refutation: 'Wright & Davies explicitly uphold Modus Ponens and deductive validity.',
      },
      2: {
        trapName: 'Skeptical Rejection',
        whyTempting: 'Drops Privileged Access.',
        refutation: 'Wright & Davies are *compatibilists* preserving first-person authority.',
      },
      3: {
        trapName: 'Twin-Earth Inversion',
        whyTempting: 'None.',
        refutation: 'Twin Earth supports *externalism*, not internalism.',
      },
    },
  },
  {
    id: 'q254',
    number: 254,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Shoemaker on "Self-Blindness" & Moore’s Paradox',
    sourceAnchor: 'Sydney Shoemaker, "Self-Knowledge and ‘Inner Sense’" (1994)',
    stem: 'In Shoemaker’s Self-Blindness argument, why can’t a fully rational agent (George) suffer from self-blindness regarding his beliefs—even if we stripped away any hypothetical "inner eye"?',
    options: [
      'Because George’s visual eyes look inward at his brain.',
      'Because rationality + conceptual mastery of `"believe"` require George to act on what he believes, answer `"Is P true?"` identically to `"Do you believe P?"`, and reject Moore-paradoxical utterances (`"P, but I don’t believe P"`)—automatically realizing full self-knowledge!',
      'Because George is infallible about physics.',
      'Because Moore’s Paradox is a logical contradiction like `P ∧ ¬P`.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Shoemaker shows that unlike color-blindness (where a rational agent loses color discrimination without losing general rationality), a *self-blind* George would have to either act irrationally (contradicting himself via Moore’s Paradox) or else behave/avow *identically* to a normal self-knower—proving rational agency itself realizes self-knowledge without a separate perceptual inner-sense organ.',
    teachingTakeaway:
      'George can’t stay rational *and* self-blind: rational mastery of belief + assertion already supplies self-knowledge.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Omniscience Error',
        whyTempting: 'None.',
        refutation: 'George can hold plenty of false beliefs about physics.',
      },
      3: {
        trapName: 'Logical Error on Moore',
        whyTempting: 'Sounds contradictory.',
        refutation: '`P ∧ ¬Bel(P)` is logically *consistent* (it can easily be true!)—its absurdity is *pragmatic/epistemic*, not `P ∧ ¬P`.',
      },
    },
  },
  {
    id: 'q255',
    number: 255,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Perceptual vs. Deliberative Transparency (Harman vs. Moran)',
    sourceAnchor: 'Gilbert Harman (1990); Richard Moran (2001)',
    stem: 'Suppose someone says: *"Both Harman and Moran say introspection is transparent—looking outward at the world rather than inward at mental states!"* What crucial difference must you point out to correct this conflation?',
    options: [
      'Harman’s perceptual transparency argues visual qualia have no non-intentional "mental paint" (supporting representationalism about consciousness), whereas Moran’s deliberative transparency explains *how rational agents settle and avow beliefs* ("Do I believe P?" → "Is P true?")—two distinct arguments targeting qualia vs. agential self-knowledge!',
      'Harman thinks vision is blind; Moran thinks beliefs are invisible.',
      'Harman’s transparency applies only to beliefs; Moran’s applies only to colors.',
      'There is zero difference; they mean the exact same thesis.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Always distinguish the two "Transparencies": (1) **Phenomenal/Perceptual Transparency** (Moore 1903; Harman 1990; Tye 1995): introspecting a visual experience of a blue sky reveals *blueness of the sky*, not intrinsic "mental paint" of the experience. (2) **Doxastic/Deliberative Transparency** (Evans 1982; Moran 2001): answering `"Do I believe P?"` shifts outward to evaluating `"Is P true?"`.',
    teachingTakeaway:
      'Harman/Tye = *Phenomenal* Transparency (vision → external properties); Evans/Moran = *Doxastic* Transparency (belief → world-reasons).',
    distractorAnalysis: {
      1: {
        trapName: 'Metaphorical Distortion',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Complete Reversal',
        whyTempting: 'Swaps the two domains.',
        refutation: 'Harman targets *sensory experience/colors*; Moran targets *rational beliefs/intentions*.',
      },
      3: {
        trapName: 'Conflation Trap',
        whyTempting: 'Identical buzzword.',
        refutation: 'One can reject Harman’s representationalism about qualia while accepting Moran’s transparency about belief, or vice versa!',
      },
    },
  },
  {
    id: 'q256',
    number: 256,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Mental Causation of Wide Content: Burge’s Explanatory Realism',
    sourceAnchor: 'Tyler Burge, "Mind–Body Causation and Explanatory Practice" (1993)',
    stem: 'How did Tyler Burge (1993) respond to Jerry Fodor and Jaegwon Kim’s worry that wide externalist content is excluded from causing physical bodily behavior?',
    options: [
      'By dropping externalism and retreating to narrow content.',
      'By claiming bodily muscles are moved by immaterial souls.',
      'By endorsing epiphenomenalism about all mental states.',
      'By arguing that **causal-explanatory practice in psychology and biology** regularly invokes wide/relational properties cleanly without competing with local neurophysiology (`"screening-off"` assumptions rest on an overly narrow metaphysical picture of causation as exclusively intrinsic micro-contact).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Burge (1993) challenges the metaphysical dogma that real causation must be strictly *intrinsic/microphysical* ("billiard-ball contact"): in heart physiology (`pumping blood`), evolutionary biology, and cognitive science, relational/teleological properties enter genuine causal explanations without competing against biochemical ion channels—so wide content isn’t epiphenomenal!',
    teachingTakeaway:
      'Burge’s Causal Reply: Stop treating micro-physics as the sole arbiter of causation; biological & psychological wide explanations capture real causal dependencies without exclusion.',
    distractorAnalysis: {
      0: {
        trapName: 'Internalist Retreat',
        whyTempting: 'Fodor 1987 tried this.',
        refutation: 'Burge steadfastly rejects narrow content.',
      },
      1: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Burge rejects Cartesian interactionist dualism.',
      },
      2: {
        trapName: 'Epiphenomenalist Surrender',
        whyTempting: 'None.',
        refutation: 'Burge is defending mental causal efficacy, not surrendering to epiphenomenalism.',
      },
    },
  },
  {
    id: 'q257',
    number: 257,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Know-How vs. Know-That: Identifying Ryle’s Core Claim',
    sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 2',
    stem: 'In Ryle’s *The Concept of Mind* (1949), what is the central error he calls the **"Intellectualist Legend"**?',
    options: [
      'The mistake of thinking *intelligent practice* (`knowing how`) is always the shadow or stepchild of a prior internal *contemplation of propositions/rules* (`knowing that`)—which generates a vicious infinite regress.',
      'The mistake of teaching philosophy in universities.',
      'The view that bicycles have two wheels.',
      'The claim that *knowing that* exists.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ryle’s "Intellectualist Legend" targets the assumption that doing something intelligently (telling a joke, arguing validly, riding a bike) must consist of *two* acts: first silently reciting a theoretical rule (`knowing that`), then executing it bodily. Ryle’s Regress shows intelligent rule-application is itself *know-how*, making practice prior to explicit theory!',
    teachingTakeaway:
      'Intellectualist Legend = thinking every smart action requires an inner theory-recitation first → Ryle’s Regress breaks it!',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Irrelevance',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Exaggeration',
        whyTempting: 'Ryle critiques intellectualism.',
        refutation: 'Ryle fully accepts propositional *knowing-that*; he denies *knowing-how* reduces to reciting it.',
      },
    },
  },
  {
    id: 'q258',
    number: 258,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Stanley–Williamson Practical Modes vs. Demonstrative Modes',
    sourceAnchor: 'Jason Stanley & Timothy Williamson, "Knowing How" (2001), pp. 428–430',
    stem: 'How do Stanley & Williamson illustrate the difference between entertaining a way `w` to ride a bicycle under a *demonstrative* mode vs. a *practical* mode of presentation?',
    options: [
      'Watching a pro cyclist on TV and thinking *"THAT way is a way to ride a bicycle"* uses a *demonstrative* mode (yielding `know-that` without `know-how`), whereas actually grasping `w` via action-guiding procedural sensitivity uses a **practical mode of presentation** (yielding `know-how`).',
      'Practical modes require reciting textbooks aloud.',
      'Demonstrative modes require losing both hands.',
      'There is no difference; watching TV automatically gives you cycling know-how.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If watching Simone Biles do a double-backflip gave you `"knowing how to do a double-backflip"` just because you thought *"That way is a way to flip!"*, Intellectualism would be instantly absurd! So Stanley & Williamson restrict `know-how` to entertaining `w` under a **practical mode of presentation**—much like knowing `"I am late"` under a *first-person* mode differs from `"The person in mirror 2 is late"`.',
    teachingTakeaway:
      'Watching an Olympian (`demonstrative mode`: `"that way"`) ≠ Practical grasp (`practical mode`: `"how to do it"`).',
    distractorAnalysis: {
      1: {
        trapName: 'Rylean Strawman',
        whyTempting: 'None.',
        refutation: 'Practical modes are explicitly non-verbal and non-contemplative.',
      },
      2: {
        trapName: 'Counterexample Mix-Up',
        whyTempting: 'Mentions injured pianist.',
        refutation: 'Losing hands tests *know-how vs. ability*, not demonstrative TV watching.',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Watching TV obviously doesn’t teach gymnastic execution.',
      },
    },
  },
  {
    id: 'q259',
    number: 259,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Nida-Rümelin / Chalmers: Why PCS Struggles with "Direct Reference" Analogies',
    sourceAnchor: 'David Chalmers (2007); Joseph Levine, Purple Haze (2001)',
    stem: 'Why does Joseph Levine argue in *Purple Haze* (2001) that phenomenal concepts are harder to naturalize than ordinary indexical or Hesperus/Phosphorus concepts?',
    options: [
      'Because Hesperus and Phosphorus are two different stars.',
      'Because in ordinary *a posteriori* identities (`Water = H₂O`), once you know micro-physics and conceptual roles, *no cognitive mystery remains* about why H₂O looks watery—whereas even after learning full neuroscience, we still face a persistent **cognitive/explanatory mystery** ("Why does *this* neural firing feel like *red* rather than *green* or nothing?").',
      'Because phenomenal concepts contain zero reference.',
      'Because Levine endorses Type-A illusionism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Levine (2001)—despite remaining sympathetic to materialism—honestly diagnosed why PCS feels strained: with `H₂O = Water`, physics *deductively explains* why H₂O boils, flows, and dissolves salt! With `V4 Firing = Red Quale`, knowing all neurochemistry leaves the felt quality un-deduced, which is why Chalmers pushes PCS to explain *what* inside physical mechanism `C` generates this uniquely stubborn epistemic gap.',
    teachingTakeaway:
      'Water = H₂O has *explanatory transparency* once physics is known; Brain = Qualia keeps an *explanatory gap* even after full neuroscience!',
    distractorAnalysis: {
      0: {
        trapName: 'Astronomical Error',
        whyTempting: 'None.',
        refutation: 'Both are Venus.',
      },
      2: {
        trapName: 'Empty Reference Error',
        whyTempting: 'None.',
        refutation: 'Phenomenal concepts clearly refer.',
      },
      3: {
        trapName: 'Levine Misattribution',
        whyTempting: 'None.',
        refutation: 'Levine famously coined the "Explanatory Gap" and is *not* a Type-A illusionist.',
      },
    },
  },
  {
    id: 'q260',
    number: 260,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Chalmers’ Zombie Concept Test (`C`) Applied to Papineau/Loar',
    sourceAnchor: 'David Chalmers, "Phenomenal Concepts and the Explanatory Gap" (2007)',
    stem: 'In Chalmers’ Master Argument, suppose a PCS theorist defines phenomenal concepts `C` purely as **recognitional concepts formed via internal causal brain triggers** (no irreducibly phenomenal ingredient). Why does Chalmers say this immediately triggers **Horn 2**?',
    options: [
      'Because then a *zombie* (a microphysical duplicate lacking consciousness) would instantiate those exact same internal causal brain triggers and thus possess `C`—proving `C` alone cannot explain the genuine *conscious-acquaintance* epistemic gap we actually have!',
      'Because zombies lack physical brains.',
      'Because causal triggers violate physics.',
      'Because then `P ∧ ¬C` becomes conceivable.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Watch the Master Argument snap shut on Loar’s causal-recognitional model: if `C` is purely a functional/causal recognitional mechanism (`neuron cluster K self-monitors cluster M`), then **by physical identity a zombie has `C` too** (`P ∧ ¬C` is *inconceivable* = Horn 2!). Yet any explanatory gap possessed by a mindless zombie lacks genuine *phenomenal acquaintance*—so `C` fails to explain *our* epistemic gap!',
    teachingTakeaway:
      'Purely functional/causal `C` → Zombies get `C` too (Horn 2) → Doesn’t explain *acquaintance-based* gap! Add phenomenal acquaintance to `C` → `P ∧ ¬C` conceivable (Horn 1)!',
    distractorAnalysis: {
      1: {
        trapName: 'Zombie Definition Error',
        whyTempting: 'None.',
        refutation: 'By definition, zombies are *atom-for-atom physical duplicates* with full brains!',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Horn Confusion',
        whyTempting: 'Mixes Horn 1 and Horn 2.',
        refutation: 'If `C` is purely functional/causal, `P ∧ ¬C` is *inconceivable* (Horn 2), NOT conceivable (Horn 1)!',
      },
    },
  },
  {
    id: 'q261',
    number: 261,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Descartes’ Cogito & Epistemic Transparency',
    sourceAnchor: 'René Descartes, Meditations on First Philosophy (1641), Meditation II',
    stem: 'In Cartesian epistemology, why did Descartes claim our own present conscious thoughts are better known than external physical bodies?',
    options: [
      'Because Descartes proved neurobiology using microscopes.',
      'Because Descartes rejected all conscious thoughts as illusions.',
      'Because external bodies move slower than light.',
      'Because sensory beliefs about external bodies can be doubted under an Evil Demon hypothesis, whereas *thinking/doubting itself* is immediately self-presenting and immune to radical doubt.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Meditation II, Descartes strips away external sensory certainty via dreaming and demon skepticism, leaving the immediate *Cogito* datum (`"I am thinking, I exist"` and `"It seems to me I see light"`): even if a demon deceives you about external wax, your *seeming* to perceive is immediately known.',
    teachingTakeaway:
      'Cartesian baseline: External world = dubitable; Present conscious seeming = indubitable (later challenged by Williamson’s Anti-Luminosity and Ryle).',
    distractorAnalysis: {
      0: {
        trapName: 'Anachronism',
        whyTempting: 'Descartes wrote on physiology too.',
        refutation: 'Descartes’ Meditation II epistemic hierarchy relies on methodological doubt, not microscopes.',
      },
      1: {
        trapName: 'Skeptical Inversion',
        whyTempting: 'None.',
        refutation: 'Descartes treats present thoughts as the *bedrock of certainty*.',
      },
      2: {
        trapName: 'Physics Distractor',
        whyTempting: 'None.',
        refutation: 'Irrelevant to Cartesian epistemology.',
      },
    },
  },
  {
    id: 'q262',
    number: 262,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Ryle’s Category Mistake & Self-Knowledge',
    sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 1 & 6',
    stem: 'Why did Gilbert Ryle accuse Cartesian theories of introspection ("looking inward at mental theater episodes") of committing a **Category Mistake**?',
    options: [
      'Because minds are immaterial souls located in the pineal gland.',
      'Because Ryle denied that people ever think silently to themselves.',
      'Because Ryle believed introspection works via fMRI scanners.',
      'Because treating "the mind" as a hidden ghostly mechanism *alongside* intelligent behavior—and treating introspection as a mysterious spectral eye watching that mechanism—misclassifies *behavioral/dispositional capacities* as occult inner objects and events.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Just like asking *"I saw the colleges, library, and labs—now show me the University!"* mistakes a higher-level organization for another physical building, Ryle argues Cartesianism mistakes *intelligent capacities and dispositions* for ghostly inner theater episodes accessed by a phantom inner eye.',
    teachingTakeaway:
      'University Category Mistake applied to Mind: Intelligence isn’t a hidden ghost behind actions; it’s *how* actions and speech are conducted.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Target',
        whyTempting: 'Descartes’ own view.',
        refutation: 'Ryle’s entire book mocks the pineal-gland "Ghost in the Machine".',
      },
      1: {
        trapName: 'Crude Behaviorist Caricature',
        whyTempting: 'Critics accuse Ryle of this.',
        refutation: 'Ryle explicitly discusses silent soliloquy and silent arithmetic—just rejecting Cartesian dualist interpretations of them.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'None.',
        refutation: 'fMRI didn’t exist in 1949.',
      },
    },
  },
  {
    id: 'q263',
    number: 263,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Moran’s Self-Knowledge of Emotions (Anger & Gratitude)',
    sourceAnchor: 'Richard Moran, Authority and Estrangement (2001), Ch. 2 & 4',
    stem: 'How does Richard Moran extend his **Deliberative Transparency** model beyond cool cognitive beliefs to *rational emotions* like resentment, fear, or gratitude?',
    options: [
      'He excludes emotions completely as non-intentional bodily itches.',
      'He equates emotions with Carruthers’ sensory inner speech.',
      'He claims emotions are always infallible.',
      'He argues that judgment-sensitive emotions (`"Am I angry at my colleague?"` or `"Is his remark worth forgiving?"`) also answer to **evaluative reasons**—so avowing anger or gratitude involves taking an evaluative stand on whether the object *merits* that response, rather than passively observing a mood symptom.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike a mere headache, emotions like *indignation*, *gratitude*, and *fear of an exam* are **reason-responsive intentional attitudes**. Moran (2001) shows that asking `"Do I really forgive him?"` isn’t answered by taking your pulse—it is settled by deliberating on whether his apology warrants forgiveness, committing your agency!',
    teachingTakeaway:
      'Reason-responsive emotions (gratitude, resentment, pride) answer to Moran’s *deliberative evaluation* ("Is X worthy of resentment?"), unlike raw physical aches.',
    distractorAnalysis: {
      0: {
        trapName: 'James–Lange Reduction',
        whyTempting: 'Treats emotions as non-cognitive.',
        refutation: 'Moran follows cognitive/evaluative theories of emotion.',
      },
      1: {
        trapName: 'ISA Confusion',
        whyTempting: 'None.',
        refutation: 'Moran opposes Carruthers’ passive self-interpretation.',
      },
      2: {
        trapName: 'Cartesian Overclaim',
        whyTempting: 'None.',
        refutation: 'Moran notes people routinely repress or misinterpret unacknowledged emotions via therapy.',
      },
    },
  },
  {
    id: 'q264',
    number: 264,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Lawlor’s "Self-Prompting" vs. Moran’s Transparency',
    sourceAnchor: 'Krista Lawlor, "Knowing What One Wants" (2009)',
    stem: 'How does Krista Lawlor (2009) argue against Moran’s Transparency Account for **desires** (`"Do I truly want to move to Paris?"`)?',
    options: [
      'By denying anyone ever wants to live in Paris.',
      'By claiming desires are reducible to Twin Earth H₂O.',
      'By endorsing Williamson’s Anti-Luminosity.',
      'By showing that outward evaluation (`"Is Paris objectively good/desirable?"`) fails to tell you whether *you personally want* to move there—instead, people often use **internal imaginative self-prompting** (picturing life in Paris and noticing their affective gut-reactions and imagery) as non-agential inner evidence!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Lawlor (2009) finds a sharp asymmetry between *belief* and *desire*: you can judge outward reasons (`"Paris has great art and food"` = *desirable*) without actually *wanting* to uproot your life! To know what you truly desire, you imagine packing boxes and notice felt pull or dread—a non-deliberative **self-prompting** method Moran’s pure transparency misses.',
    teachingTakeaway:
      'Lawlor’s Desire Test: `"Is X objectively good?"` ≠ `"Do I actually want X?"` → Imaginative self-prompting beats pure outward deliberation for desires!',
    distractorAnalysis: {
      0: {
        trapName: 'Joke Option',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      1: {
        trapName: 'Subfield Mashup',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
      2: {
        trapName: 'Wrong Framework',
        whyTempting: 'None.',
        refutation: 'Lawlor develops *imaginative self-prompting*, distinct from Williamson’s anti-luminosity.',
      },
    },
  },
  {
    id: 'q265',
    number: 265,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'McKinsey’s Paradox: Boghossian’s Incompatibilist Verdict',
    sourceAnchor: 'Paul Boghossian, "What the Externalist Can Know A Priori" (1997)',
    stem: 'Unlike compatibilists (Burge, Wright, Davies), what verdict did Paul Boghossian (1997) draw from McKinsey’s Paradox using the **Dry Earth** variant?',
    options: [
      'That externalism and *a priori* privileged access are **genuinely incompatible**: either natural-kind externalism fails (or yields empty gappy thoughts on Dry Earth) OR thinkers lack *a priori* armchair knowledge of what kind of thought (`water` vs. `dry-earth gap`) they are thinking.',
      'That armchair physics can discover water’s boiling point.',
      'That Dry Earth proves Cartesian substance dualism.',
      'That Modus Ponens is false.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Boghossian (1997) took McKinsey’s Paradox seriously as a **reductio against compatibilism**: on *Dry Earth* (no liquid!), a speaker lacks a natural-kind concept `water` altogether—so if *from the armchair* you can know you are thinking a genuine `water`-thought (not a Dry-Earth illusion!), externalism would absurdly let you refute Dry-Earth skepticism *a priori*!',
    teachingTakeaway:
      'Boghossian (Incompatibilist): Externalism + Privileged Access breaks on Dry Earth → drop *a priori* self-knowledge of wide kinds (or drop externalism)!',
    distractorAnalysis: {
      1: {
        trapName: 'Biting the Absurdity',
        whyTempting: 'McKinsey derives external facts *a priori*.',
        refutation: 'Boghossian treats armchair empirical knowledge as *absurd*, driving his incompatibilist reductio.',
      },
      2: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Boghossian’s debate is within semantics/epistemology, not substance dualism.',
      },
      3: {
        trapName: 'Logical Error',
        whyTempting: 'None.',
        refutation: 'Nobody drops Modus Ponens.',
      },
    },
  },
  {
    id: 'q266',
    number: 266,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Williamson’s Anti-Luminosity: Why "Non-Trivial" Matters',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 4, pp. 95–108',
    stem: 'In stating his Anti-Luminosity Theorem (*"No **non-trivial** condition is luminous"*), why did Timothy Williamson add the qualifier **"non-trivial"**?',
    options: [
      'Because trivial logical contradictions or universal tautologies (e.g., `2 + 2 = 4` or `P ∨ ¬P`, which hold at *every* possible state `tᵢ` without ever fading to false!) trivially satisfy `C → K(C)` simply because `C` never stops obtaining across a sorites chain.',
      'Because trivial truths are unconscious.',
      'Because only non-trivial conditions are caused by Twin Earth.',
      'Because pain is a trivial condition.',
    ],
    correctIndex: 0,
    correctExplanation:
      'A condition `C` is *trivial* if it either holds everywhere (a necessary truth like `2+2=4`, so you know it everywhere and there’s no `¬C` end of the sorites chain!) or holds nowhere (`2+2=5`, vacuously satisfying `C → K(C)`!). Every *non-trivial* mental state (pain, feeling cold, believing P) can shift between obtaining and not obtaining—exposing it to Williamson’s margin-of-error chain!',
    teachingTakeaway:
      'Trivial conditions (always true / always false) have no gradual transition boundary; *every* contingent mental state has a boundary → *non-luminous*!',
    distractorAnalysis: {
      1: {
        trapName: 'Misreading "Trivial"',
        whyTempting: 'Everyday meaning = unimportant.',
        refutation: 'In Williamson’s formal proof, "trivial" strictly means *universally true or universally false* across cases.',
      },
      2: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'None.',
        refutation: 'Unrelated to Twin Earth.',
      },
      3: {
        trapName: 'Target Inversion',
        whyTempting: 'None.',
        refutation: 'Pain is Williamson’s prime *non-trivial* target!',
      },
    },
  },
  {
    id: 'q267',
    number: 267,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Williamson on Phenomenal States Without Sorites Change (Fixed Thresholds)',
    sourceAnchor: 'Timothy Williamson (2000), Ch. 4; Ram Neta & Guy Rohrbaugh (2004)',
    stem: 'Why can’t a Cartesian rescue Luminosity simply by saying: *"Okay, feeling cold isn’t luminous during gradual warming, yet intense blinding pain IS luminous!"*?',
    options: [
      'Because intense pain never occurs in humans.',
      'Because even intense pain can subside gradually down to mild discomfort and zero pain across imperceptible millisecond steps—and *any* non-trivial state connected by a continuous gradient to its absence triggers Williamson’s margin-of-error sorites collapse!',
      'Because intense pain violates Brentano’s Thesis.',
      'Because intense pain is purely behavioral.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the power of Williamson’s proof: you don’t need *intense pain* to sit near the borderline! Start at `t₀` (agonizing pain) and fade smoothly across 10,000 tiny millisecond steps down to `tₙ` (zero pain). As long as `C` (being in pain) is luminous everywhere and safety forbids knowing `C` one millisecond before `¬C`, the dominoes topple all the way back from `tₙ` to `t₀`!',
    teachingTakeaway:
      'Sorites dominoes travel backward or forward across *any* gradual fade—even intense agony fading to comfort breaks `∀i (Cᵢ → K(Cᵢ))`!',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Unrelated Thesis',
        whyTempting: 'None.',
        refutation: 'Brentano isn’t involved in Williamson’s Ch. 4 proof.',
      },
      3: {
        trapName: 'Behaviorist Distortion',
        whyTempting: 'None.',
        refutation: 'Williamson treats pain as a genuine mental state—just non-luminous.',
      },
    },
  },
  {
    id: 'q268',
    number: 268,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Know-How vs. Know-That: Bengson & Moffett’s "Objectualist / Non-Propositional" Third Way',
    sourceAnchor: 'John Bengson & Marc Moffett, "Two Conceptions of Mind and Action" (2011)',
    stem: 'Besides Rylean Anti-Intellectualism (`ability/disposition`) and Stanley–Williamson Intellectualism (`know-that`), what third position do Bengson & Moffett (2011) defend?',
    options: [
      'That know-how is purely unconscious spinal reflexes.',
      'That *know-how* is **objectual/conceptual understanding of a way of acting** (a genuine epistemic/intelligent cognitive state distinct from both bare physical ability and *propositional* `know-that`).',
      'That no human knows how to do anything.',
      'That know-how reduces to Twin Earth H₂O.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice why the injured pianist (`know-how` without `ability`) and the lucky novice don’t settle the debate between Intellectualism and Anti-Intellectualism alone! Bengson & Moffett (2011) carve out a **third option (Intellectualism without Propositionalism / Objectualism)**: *know-how* is genuine cognitive/epistemic mastery of a *way/method*—not mere physical ability, yet not reducible to *that*-clause propositional knowledge either.',
    teachingTakeaway:
      'Three positions on Know-How: (1) Rylean *Ability/Disposition*; (2) S&W *Propositional Know-That*; (3) Bengson–Moffett *Non-Propositional Cognitive Mastery*.',
    distractorAnalysis: {
      0: {
        trapName: 'Reflex Reduction',
        whyTempting: 'Sounds motoric.',
        refutation: 'Bengson & Moffett insist know-how is genuinely *intelligent and epistemic*.',
      },
      2: {
        trapName: 'Skeptical Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Subfield Mashup',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'q269',
    number: 269,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'PCS & "Mary’s Room" Knowledge Argument',
    sourceAnchor: 'Frank Jackson (1982); Brian Loar (1997); Michael Tye (2009)',
    stem: 'How does Michael Tye’s (2009) version of the Phenomenal Concepts Strategy diagnose what Mary learns upon seeing a red tomato for the first time?',
    options: [
      'Mary learns a brand-new *non-physical property* (`redness-quale`) missing from physics.',
      'Mary learns *nothing at all*—she isn’t even surprised.',
      'Mary acquires **new acquaintance/phenomenal-concept knowledge** of an *already-physical* color/brain property (`knowledge by acquaintance` + a new direct recognitional concept), rather than discovering any new non-physical ontological fact!',
      'Mary forgets all her neurophysiology.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *Consciousness Revisited* (2009), Michael Tye combines Russellian *knowledge by acquaintance* with PCS: inside her black-and-white room, Mary knew every physical fact *by description* (`wavelength 650nm / V4 activation`). Leaving the room gives her **direct phenomenal acquaintance** and a new recognitional **phenomenal concept** of that *very same physical property*—explaining her genuine "Aha!" without dualism.',
    teachingTakeaway:
      'Tye’s Mary Solution: Old physical property + New *acquaintance / recognitional phenomenal concept* = genuine new knowledge without non-physical facts!',
    distractorAnalysis: {
      0: {
        trapName: 'Jackson’s Dualist Conclusion',
        whyTempting: 'Famous original conclusion.',
        refutation: 'PCS is specifically engineered to *refute* Jackson’s dualist leap.',
      },
      1: {
        trapName: 'Dennett’s Hard-Line Type-A',
        whyTempting: 'Dennett says Mary wouldn’t even be surprised.',
        refutation: 'Type-B PCS theorists *grant* Mary is genuinely surprised and learns something epistemically new.',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q270',
    number: 270,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Diaz-Leon & Balog Replies to Chalmers’ Master Argument',
    sourceAnchor: 'Katalin Balog (2012); Esa Diaz-Leon (2010)',
    stem: 'How do Katalin Balog (2012) and Esa Diaz-Leon (2010) respond to Horn 2 of Chalmers’ Master Argument (`"If zombies have C, then C fails to explain OUR genuine epistemic gap"`)?',
    options: [
      'They concede dualism is true.',
      'They claim zombies are physically impossible *because* zombies lack brains.',
      'They argue Chalmers begs the question against physicalism: if *constitutional* phenomenal concepts physically incorporate the brain state `B`—and `B` **is** consciousness—then zombies are *metaphysically impossible*; and the mere fact that `P ∧ ¬Q` feels conceivable stems from our constitutional concept architecture lacking *a priori* transparency to physics, without needing `C` to be non-physical!',
      'They reject consciousness completely.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Balog (2012) spots a subtle **question-begging** move in Chalmers’ Horn 2! Why does Chalmers say a zombie-accessible `C` can’t explain *our* acquaintance-based epistemic gap? Only by assuming that *our* phenomenal acquaintance involves something *beyond* physical state `B`! On constitutional physicalism, `B` *just is* phenomenal acquaintance—so `C` (which quotes `B`) **is** acquaintance-involving, and physicalists never owed an *a priori* bridge from microphysics to `Q`!',
    teachingTakeaway:
      'Balog’s Rebuttal to Chalmers: Demanding `C` close the gap *a priori* begs the question against Type-B *a posteriori* constitutional identity!',
    distractorAnalysis: {
      0: {
        trapName: 'Surrender Error',
        whyTempting: 'None.',
        refutation: 'Balog and Diaz-Leon are staunch Type-B physicalists.',
      },
      1: {
        trapName: 'Zombie Definition Error',
        whyTempting: 'None.',
        refutation: 'Zombies have identical physical brains by stipulation.',
      },
      3: {
        trapName: 'Illusionist Confusion',
        whyTempting: 'Frankish’s move.',
        refutation: 'Balog and Diaz-Leon are *realist* PCS defenders, not illusionists.',
      },
    },
  },
  {
    id: 'q271',
    number: 271,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'First-Person Asymmetry: Groundlessness of Avowals',
    sourceAnchor: 'Crispin Wright (1998); Dorit Bar-On (2004)',
    stem: 'What do philosophers of self-knowledge mean by saying sincere first-person present-tense belief avowals (`"I believe the bus is late"`) are **groundless**?',
    options: [
      'That the speaker has no reason whatsoever to think the bus is late.',
      'That the speaker’s self-ascription is completely irrational and random.',
      'That the speaker does **not** base her self-attribution (`"I believe..."`) on *observational behavioral evidence or inner-sense scanning* of her own psychology (unlike an onlooker guessing from her frowning face).',
      'That beliefs float outside physical reality.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Crucial terminology check! Calling an avowal **groundless** (Crispin Wright’s term) does NOT mean it is irrational or false—it means it isn’t *epistemically grounded in psychological self-observation or inference from evidence* (`"Oh, I noticed myself tapping my watch, so I must believe the bus is late"`). Instead, it is immediate and non-evidential!',
    teachingTakeaway:
      'Groundless ≠ Unjustified! Groundless = *not inferred from observational psychological evidence* about yourself.',
    distractorAnalysis: {
      0: {
        trapName: 'First-Order vs. Second-Order Trap',
        whyTempting: 'Confuses grounds for `P` with grounds for `"I believe P"`.',
        refutation: 'You may have great world-evidence that the bus is late, yet zero *observational psychological evidence* about your mind.',
      },
      1: {
        trapName: 'Everyday Negative Meaning',
        whyTempting: '"Groundless accusation" means baseless/irrational.',
        refutation: 'In self-knowledge theory, "groundless" is a technical synonym for *non-observational / non-evidential*.',
      },
      3: {
        trapName: 'Metaphysical Drift',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q272',
    number: 272,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Johansson’s Choice-Blindness Experiment',
    sourceAnchor: 'Petter Johansson et al., "Failure to Detect Mismatches Between Intention and Outcome in a Simple Decision Task" (2005)',
    stem: 'In Petter Johansson’s famous **Choice-Blindness** experiment, participants pick the more attractive of two faces, are handed the *non-chosen* photo via sleight of hand, and ~75% fail to notice the swap—fluently explaining *why* they chose the face they never actually chose! What philosophical debate does this directly fuel?',
    options: [
      'Whether facial geometry is a Twin-Earth natural kind.',
      'Whether retrospective first-person explanations of *why* we chose something reflect privileged inner access vs. **post-hoc confabulatory mindreading** (supporting Carruthers’ ISA skepticism against strong introspective transparency).',
      'Whether Brentano’s intentional inexistence covers Pegasus.',
      'Whether Stanley–Williamson Intellectualism works in French.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Choice-blindness extends Nisbett & Wilson sharply: participants don’t just misremember why they liked a stocking—they invent detailed introspective rationales (`"I loved her earrings/warm smile!"`) for a choice they *never made*! Carruthers (2011) cites this as powerful evidence that self-attribution of preferences and intentions relies heavily on **interpretive confabulation**.',
    teachingTakeaway:
      'Choice-Blindness = Nisbett & Wilson on steroids: fluent post-hoc self-rationalization for an unchosen option fuels ISA skepticism!',
    distractorAnalysis: {
      0: {
        trapName: 'Subfield Mismatch',
        whyTempting: 'None.',
        refutation: 'Unrelated to Twin Earth.',
      },
      2: {
        trapName: 'Subfield Mismatch',
        whyTempting: 'None.',
        refutation: 'Unrelated to Brentano.',
      },
      3: {
        trapName: 'Subfield Mismatch',
        whyTempting: 'None.',
        refutation: 'Unrelated to know-how.',
      },
    },
  },
  {
    id: 'q273',
    number: 273,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Gazzaniga’s Split-Brain "Left-Hemisphere Interpreter"',
    sourceAnchor: 'Michael Gazzaniga (2000); Peter Carruthers (2011)',
    stem: 'Why is Michael Gazzaniga’s classic split-brain patient case (where the isolated right hemisphere sees `"WALK"` and makes the body stand up, and the speaking left hemisphere invents `"I’m going to get a Coke"`) central to self-knowledge debates?',
    options: [
      'Because it proves the right hemisphere speaks fluent English.',
      'Because it shows humans have two immaterial souls.',
      'Because it demonstrates that the brain’s verbal self-narrating system acts as an **interpretive theorist**—constructing plausible post-hoc intentions from observed bodily actions (`"I stood up, so I must want a Coke"`) rather than reading the real hidden cause directly!',
      'Because it proves Moran’s deliberative transparency covers every unconscious impulse.',
    ],
    correctIndex: 2,
    correctExplanation:
      'When the corpus callosum is severed, the left hemisphere cannot access the silent right hemisphere’s command `"WALK"`. Watching the legs walk toward the door, the left hemisphere’s **"Interpreter"** smoothly confabulates a rationalizing intention (`"To grab a Coke!"`)—demonstrating strikingly how third-person mindreading can masquerade as direct first-person authority.',
    teachingTakeaway:
      'Split-Brain Interpreter: Left hemisphere watches the body walk and invents a motive—empirical proof of *confabulatory self-interpretation*!',
    distractorAnalysis: {
      0: {
        trapName: 'Neurological Error',
        whyTempting: 'None.',
        refutation: 'In classic callosotomy patients, verbal speech is lateralized primarily in the *left* hemisphere.',
      },
      1: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Demonstrates physical disconnection of hemispheric modules, not dualist souls.',
      },
      3: {
        trapName: 'Moran Distortion',
        whyTempting: 'None.',
        refutation: 'Split-brain confabulation is a prime *challenge* (not confirmation) for broad transparency claims.',
      },
    },
  },
  {
    id: 'q274',
    number: 274,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Hybrid / Pluralist Theories of Self-Knowledge (Cassam & Coliva)',
    sourceAnchor: 'Quassim Cassam, Self-Knowledge for Humans (2014); Annalisa Coliva (2016)',
    stem: 'Why do contemporary philosophers like Quassim Cassam (2014) and Annalisa Coliva (2016) advocate **Pluralism** about self-knowledge instead of trying to make Transparency, Inner Sense, or ISA explain *everything*?',
    options: [
      'Because they reject all knowledge of one’s own mind.',
      'Because they believe only Descartes’ Meditations is correct.',
      'Because *different kinds of self-knowledge* use *different epistemic routes*: immediate rational commitments/beliefs often operate via **Moranian transparency/constitutive rationality**, sensory pains via **direct phenomenal acquaintance**, and character traits/implicit motives via **inferential self-interpretation**!',
      'Because pluralism denies Twin Earth exists.',
    ],
    correctIndex: 2,
    correctExplanation:
      'The 2014–2026 trend in self-knowledge epistemology moves away from "one-size-fits-all" monoliths: **Pluralists** (Cassam, Coliva, Gertler) recognize that knowing *what you’re judging right now* (transparency), *that your tooth aches* (acquaintance), and *whether you’re subconsciously jealous* (Carruthers/Rylean empirical inference) rely on distinct psychological and normative mechanisms!',
    teachingTakeaway:
      'Self-Knowledge Pluralism: Transparency (rational beliefs) + Acquaintance (pains) + Inference (biases/character) = no single monolith fits all!',
    distractorAnalysis: {
      0: {
        trapName: 'Skeptical Misreading',
        whyTempting: 'None.',
        refutation: 'Pluralism defends multiple valid routes to real self-knowledge.',
      },
      1: {
        trapName: 'Cartesian Regression',
        whyTempting: 'None.',
        refutation: 'Pluralism is post-Cartesian and fallibilist.',
      },
      3: {
        trapName: 'Subfield Mashup',
        whyTempting: 'None.',
        refutation: 'Unrelated to Twin Earth.',
      },
    },
  },
  {
    id: 'q275',
    number: 275,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Dretske’s Structuring Causes vs. Mental Causation of Wide Content',
    sourceAnchor: 'Fred Dretske, Explaining Behavior (1988), Ch. 4',
    stem: 'How does Fred Dretske resolve the worry that *wide externalist content* (e.g., whether an organism’s internal state was tuned to H₂O vs. XYZ) cannot cause present bodily muscle movement?',
    options: [
      'He concedes wide content is completely epiphenomenal.',
      'He invokes Cartesian mental force.',
      'He distinguishes the **triggering cause** (the present local neural firing `N` moving muscles now) from the **structuring cause** (the external historical learning/selection process that wired `N` to move muscles *specifically because `N` meant external condition `F`*)—giving wide content genuine causal-explanatory relevance!',
      'He rejects physicalism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Look at how cleanly Dretske bridges Subfield 2 and Subfield 3: local physics handles the *triggering* spike (`N → muscle M`). Yet why is `N` wired to `M` rather than freezing? Because historically, `N`’s **wide informational relation to `F`** (*structuring cause*) recruited `N → M`!',
    teachingTakeaway:
      'Dretske’s 2-tier Causation: Local physiology = *Triggering* cause; Wide semantic history = *Structuring* cause!',
    distractorAnalysis: {
      0: {
        trapName: 'Epiphenomenalist Surrender',
        whyTempting: 'None.',
        refutation: 'Dretske’s whole book *Explaining Behavior* fights epiphenomenalism.',
      },
      1: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Dretske is a strict naturalist.',
      },
      3: {
        trapName: 'Anti-Physicalism',
        whyTempting: 'None.',
        refutation: 'Completely physicalist.',
      },
    },
  },
  {
    id: 'q276',
    number: 276,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Know-How vs. Know-That: Lucky Fluke Counterexample',
    sourceAnchor: 'Gilbert Ryle (1949); Jason Stanley & Timothy Williamson (2001)',
    stem: 'Suppose a complete beginner picks up a dart for the first time, closes her eyes, throws wildly, and accidentally hits a triple-20 bullseye. What does this show about *know-how*?',
    options: [
      'That she must secretly have memorized dart-physics textbooks.',
      'That a single lucky successful performance does NOT suffice for **knowing how** to throw a bullseye—know-how requires reliable, non-accidental mastery (whether analyzed via Rylean multi-track dispositions or S&W knowledge!).',
      'That closing your eyes improves accuracy.',
      'That knowing-how is impossible.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as a lucky guess isn’t propositional *knowledge-that*, a lucky fluke execution isn’t *knowing-how*! Both Ryle (demanding reliable multi-track competence) and Stanley–Williamson (requiring genuine *knowledge* rather than lucky true belief) rule out accidental flukes.',
    teachingTakeaway:
      'Fluke execution ≠ Know-how (just like lucky guess ≠ Know-that); both require non-accidental reliability!',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Intellectualism',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Joke Option',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Skeptical Leap',
        whyTempting: 'None.',
        refutation: 'Expert players genuinely know how.',
      },
    },
  },
  {
    id: 'q277',
    number: 277,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Schwitzgebel on Introspective Unreliability',
    sourceAnchor: 'Eric Schwitzgebel, Perplexities of Consciousness (2011); "The Unreliability of Naive Introspection" (2008)',
    stem: 'What provocative thesis does Eric Schwitzgebel (2008, 2011) defend regarding ordinary introspection of **even current conscious experience** (like peripheral visual clarity, emotional phenomenology, or dream color)?',
    options: [
      'That Descartes was completely right about infallible self-luminosity.',
      'That naive introspection is *surprisingly unreliable and error-prone* even about present conscious states—people wildly overestimate detailed color in peripheral vision ("refrigerator light illusion") and shift reports about whether dreams are in black-and-white vs. color based on media eras.',
      'That humans have no conscious experiences whatsoever.',
      'That introspection is exclusively linguistic.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Whereas Nisbett & Wilson targeted unconscious *causal processes*, Schwitzgebel (2008, 2011) attacks **introspective infallibility about conscious experience itself**: ask people whether their visual field is richly colored all the way to the periphery or how joy *feels* bodily right now, and subjects confabulate wildly—reinforcing Williamson’s anti-luminosity empirically!',
    teachingTakeaway:
      'Schwitzgebel’s Empirical Anti-Luminosity: Even present *phenomenology* (peripheral vision, dream color, emotional feel) is introspectively error-prone!',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Opposite',
        whyTempting: 'None.',
        refutation: 'Schwitzgebel is one of Descartes’ sharpest contemporary empirical critics.',
      },
      2: {
        trapName: 'Eliminativist Error',
        whyTempting: 'Sounds skeptical.',
        refutation: 'Schwitzgebel is a *realist* about consciousness—arguing it’s real yet hard to introspect accurately!',
      },
      3: {
        trapName: 'Linguistic Reduction',
        whyTempting: 'None.',
        refutation: 'Focuses on visual, emotional, and imagistic phenomenology.',
      },
    },
  },
  {
    id: 'q278',
    number: 278,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Constitutional PCS & Papineau’s "Antipathetic Fallacy"',
    sourceAnchor: 'David Papineau, Thinking about Consciousness (2002), Ch. 6',
    stem: 'What does David Papineau diagnose as the **"Antipathetic Fallacy"** underlying dualist intuitions in Mary’s Room and Zombie arguments?',
    options: [
      'The illusion that zombies hate physicalists.',
      'The mistake of forgetting that *scientific physical concepts* (`"C-fiber/V4 firing"`) merely **omit/leave out** active phenomenal feelings (not *exclude* them)—whereas because *phenomenal concepts* actively reactivate faint experience (`using` the feeling), describing consciousness purely third-personally *feels* as if it leaves consciousness behind!',
      'The mistake of believing consciousness exists.',
      'The fallacy of confusing Moran with Harman.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Papineau’s psychological diagnosis (2002): when you think `"pain"` phenomenally, your brain triggers a faint sensory echo (`using` pain-like neural circuitry). When you think `"nociceptive C-fiber firing"`, that echo stays silent (`not using` pain!). Our minds mistakenly slide from *"thinking physically omits the felt echo"* to *"physical states themselves lack the feeling"*—the **Antipathetic Fallacy**!',
    teachingTakeaway:
      'Papineau’s Antipathetic Fallacy: Physical concepts *don’t activate* the experiential sample that phenomenal concepts *use* → false intuition of ontological exclusion!',
    distractorAnalysis: {
      0: {
        trapName: 'Humor Distractor',
        whyTempting: 'Word "antipathetic".',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Type-A Illusionism',
        whyTempting: 'None.',
        refutation: 'Papineau is a Type-B realist about consciousness.',
      },
      3: {
        trapName: 'Wrong Confusion',
        whyTempting: 'None.',
        refutation: 'Unrelated to transparency.',
      },
    },
  },
  {
    id: 'q279',
    number: 279,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Comparing Three Models of Self-Knowledge',
    sourceAnchor: 'Shoemaker (1994); Armstrong (1968); Moran (2001); Carruthers (2011)',
    stem: 'Which pairing cleanly matches each theorist with their distinctive answer to **"How do I know I believe P?"**',
    options: [
      'Armstrong = Rational Transparency; Moran = Inner Sense Scanner; Carruthers = Cartesian Infallibility.',
      'Shoemaker = Behavioral Parity; Ryle = Self-Blindness; Descartes = ISA Mindreading.',
      'Armstrong = Inner-Sense neural self-scanner; Moran = Outward Deliberative Transparency ("Is P true?"); Carruthers = Interpretive Sensory-Access (mindreading inner speech); Ryle = Behavioral self-observation parity.',
      'All four endorse Cartesian Luminosity.',
    ],
    correctIndex: 2,
    correctExplanation:
      'This 4-way map summarizes Subfield 3’s core models cleanly: **Armstrong/Lycan** (HOP inner perceptual scanner), **Evans/Moran** (outward deliberative transparency & agency), **Carruthers** (ISA: sensory working memory interpreted by mindreading), and **Ryle** (public/soliloquy behavioral observation parity).',
    teachingTakeaway:
      '4 Routes to Self-Knowledge: Scanner (Armstrong) | Agency/Reasons (Moran) | Sensory Mindreading (Carruthers) | Behavior Parity (Ryle).',
    distractorAnalysis: {
      0: {
        trapName: 'Complete Scramble',
        whyTempting: 'Real names and terms.',
        refutation: 'Swaps Armstrong, Moran, and Carruthers completely.',
      },
      1: {
        trapName: 'Complete Scramble',
        whyTempting: 'Real names and terms.',
        refutation: 'Ryle defends parity; Shoemaker refutes Inner Sense via Self-Blindness; Descartes holds infallibility.',
      },
      3: {
        trapName: 'Historical Error',
        whyTempting: 'None.',
        refutation: 'All four *reject* Cartesian infallibility and luminosity!',
      },
    },
  },
  {
    id: 'q280',
    number: 280,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: '2024–2026 Frontier: Behavioral Self-Prediction vs. Privileged Access in AI',
    sourceAnchor: 'Felix Binder et al., "Looking Inward: Language Models Can Learn About Themselves by Introspection" (2024); Turpin et al. (2023)',
    stem: 'In Binder et al.’s (2024) experiments testing whether LLMs can predict their own hypothetical behavior *better* than another equally capable model reading their weights/examples ("looking inward"), why do philosophers warn against immediately equating this **privileged self-prediction** with human *Moranian/Phenomenal* first-person authority?',
    options: [
      'Because LLMs have biological pineal glands.',
      'Because LLMs can never predict any token accurately.',
      'Because privileged behavioral self-prediction could arise from **calibrated statistical self-simulation or internal activation-pattern correlations** acquired during fine-tuning—without demonstrating either *phenomenal awareness* of mental states or *rational agential avowal* ("Do I judge P true?").',
      'Because Williamson’s Anti-Luminosity proves computers cannot run Python.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Binder et al. (2024) found an intriguing empirical asymmetry: fine-tuned LLMs predicted their *own* quirky behavioral tendencies (e.g., risk preference, first-letter bias) more accurately than a cross-model predictor trained on identical behavior traces. Yet philosophically, **statistical/weight-conditioned self-prediction** is distinct from (a) *phenomenal acquaintance* (Gertler/PCS), (b) *Moranian rational commitment*, and (c) *faithful causal explanation* (often violated in CoT confabulation)!',
    teachingTakeaway:
      'AI Self-Access Distinction: Privileged Behavioral Self-Prediction (statistical self-modeling) ≠ Phenomenal Acquaintance ≠ Agential Avowal!',
    distractorAnalysis: {
      0: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      1: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'LLMs succeeded at above-baseline self-prediction in Binder et al. (2024).',
      },
      3: {
        trapName: 'Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q281',
    number: 281,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Cartesian Doubt & Incorrigibility',
    sourceAnchor: 'René Descartes (1641); Richard Rorty (1970)',
    stem: 'What does it mean to say a first-person report (such as `"I feel searing pain"`) is **incorrigible** in the classic Cartesian sense?',
    options: [
      'That the speaker cannot learn new facts about external chemistry.',
      'That the speaker’s sincere present-tense report **cannot be rationally overridden or corrected by any third-party observer’s evidence**.',
      'That the pain lasts forever.',
      'That the speaker never changes her mind about politics.',
    ],
    correctIndex: 1,
    correctExplanation:
      '**Incorrigibility** ("un-correctable") is an interpersonal epistemic status: even if a brain scanner disagrees, nobody else stands in a better epistemic position to overturn your sincere report of feeling searing pain—though modern empirical psychology (blindness denial, choice-blindness, confabulation) restricts incorrigibility far more tightly than Descartes imagined.',
    teachingTakeaway:
      'Infallible = *I can’t be wrong*. Incorrigible = *Nobody else can prove me wrong / override my sincere avowal*.',
    distractorAnalysis: {
      0: {
        trapName: 'External Knowledge Confusion',
        whyTempting: 'None.',
        refutation: 'Incorrigibility concerns *internal* self-reports.',
      },
      2: {
        trapName: 'Temporal Confusion',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Everyday Sense of "Incorrigible"',
        whyTempting: 'Stubborn character trait.',
        refutation: 'Philosophical incorrigibility means *immune to third-person epistemic correction*.',
      },
    },
  },
  {
    id: 'q282',
    number: 282,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Bar-On’s Neo-Expressivism',
    sourceAnchor: 'Dorit Bar-On, Speaking My Mind (2004)',
    stem: 'How does Dorit Bar-On’s **Neo-Expressivism** (2004) preserve *both* Wittgenstein’s non-observational immediacy AND genuine truth-evaluable self-knowledge?',
    options: [
      'By dropping truth-values from `"I am in pain"`.',
      'By returning to Armstrong’s inner perceptual scanner.',
      'By rejecting first-person authority completely.',
      'By separating the **act of expressing** (`avowing a mental state directly without inferring from evidence`) from the **semantic product** (a genuine truth-conditional proposition `"I am in pain"` that embeds logically and constitutes true self-knowledge!).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Simple expressivism collapsed `"I’m hurt"` into `"Ouch!"`—losing truth-conditions and Frege–Geach embeddability. Bar-On (2004) keeps the cake and eats it: *avowals* express mental states directly (non-evidentially, explaining immunity to error and authority!), while their *linguistic content* remains a full truth-evaluable self-attribution!',
    teachingTakeaway:
      'Bar-On’s Neo-Expressivism: Direct non-evidential *act* + truth-evaluable *propositional product* = saves both immediacy and logic!',
    distractorAnalysis: {
      0: {
        trapName: 'Old Expressivism',
        whyTempting: 'Classic Wittgensteinian reading.',
        refutation: 'Bar-On explicitly *adds* truth-evaluability to cure old expressivism.',
      },
      1: {
        trapName: 'HOP Confusion',
        whyTempting: 'None.',
        refutation: 'Bar-On rejects inner-sense observational models.',
      },
      2: {
        trapName: 'Skeptical Error',
        whyTempting: 'None.',
        refutation: 'Neo-expressivism is built specifically to *explain* first-person authority.',
      },
    },
  },
  {
    id: 'q283',
    number: 283,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Moran vs. Evans: Why Agency Matters Beyond Pure Cognitive Transparency',
    sourceAnchor: 'Richard Moran, Authority and Estrangement (2001), Ch. 2–3',
    stem: 'What crucial element does Richard Moran add to Gareth Evans’ original Transparency Condition (`"Do I believe P?" → "Is P true?"`)?',
    options: [
      'Inner sensory scanning.',
      'Twin Earth H₂O.',
      '**Rational agency and avowal**: transparency works not as a lucky causal habit, but because a rational person *constitutes and commits* her own beliefs by endorsing world-directed reasons—owning her attitudes as an agent rather than merely observing them.',
      'Cartesian infallibility.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Evans described the *outward shift* cleanly; Moran supplied the **normative-agential explanation**: why am I authoritative when answering `"Do I believe P?"` by checking `"Is P true?"`? Because as a rational agent, my *deliberative judgment* isn’t guessing a pre-existing hidden fact—it **makes up my mind** and commits me to `P`!',
    teachingTakeaway:
      'Evans = outward method (`Do I believe P?` → `Is P true?`). Moran = *agential commitment* explaining why that method carries authority!',
    distractorAnalysis: {
      0: {
        trapName: 'HOP Opposite',
        whyTempting: 'None.',
        refutation: 'Moran opposes inner scanning.',
      },
      1: {
        trapName: 'Subfield Mismatch',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
      3: {
        trapName: 'Cartesian Drift',
        whyTempting: 'None.',
        refutation: 'Moran is fallibilist (we fail agency via akrasia or alienation).',
      },
    },
  },
  {
    id: 'q284',
    number: 284,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Implicit Bias & Belief–Avowal Divergence (Schwitzgebel / Gendler)',
    sourceAnchor: 'Tamar Gendler, "Alief and Belief" (2008); Eric Schwitzgebel (2010)',
    stem: 'How do Tamar Gendler’s **"Aliefs"** and Eric Schwitzgebel’s implicit-bias cases put pressure on Richard Moran’s Transparency Account?',
    options: [
      'They prove implicit biases are consciously chosen via outward deliberation.',
      'They prove humans hold zero unconscious associations.',
      'They prove Moran’s account applies exclusively to rocks.',
      'When someone sincerely evaluates outward evidence and avows `"The Grand Canyon Skywalk glass floor is completely safe"` (`deliberative judgment`), yet trembles and refuses to step on it (`alief / in-between belief`), Moran’s outward transparency **misses the recalcitrant underlying attitude/alief**, revealing limits to deliberative self-knowledge!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Walking onto the glass Grand Canyon Skywalk triggers Gendler’s **alief** (`"High drop! Danger! Freeze!"`) even when your rational deliberative judgment says `"Thick tempered glass is safe!"` Similarly, an egalitarian who passes Moran’s outward test may still harbor implicit bias. Thus, outward transparency reliably reveals **what you rationally endorse**, not always **all attitudes/aliefs guiding your behavior**!',
    teachingTakeaway:
      'Glass Skywalk / Implicit Bias: Outward deliberation reveals *endorsed judgment*, yet can miss recalcitrant *aliefs* or *in-between* behavioral attitudes!',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Claim',
        whyTempting: 'None.',
        refutation: 'Implicit biases and aliefs resist deliberative endorsement.',
      },
      1: {
        trapName: 'Empirical Denial',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q285',
    number: 285,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Transmission Failure: Moore’s Proof Analogy',
    sourceAnchor: 'Crispin Wright, "Cogency and Question-Begging" (2000); Martin Davies (2000)',
    stem: 'Why do Crispin Wright and Martin Davies compare McKinsey’s Paradox (`"I think water is wet → External water exists"`) directly to G.E. Moore’s famous proof (`"Here is one hand → There is an external physical world"`)?',
    options: [
      'Because neither argument is deductively valid.',
      'Because both arguments mention water.',
      'Because in **both** arguments, the conclusion (`external world / external water exists`) is already an **epistemic enabling precondition** for your warrant in the premise (`seeing a hand / thinking water`)—so despite being deductively valid, *warrant fails to transmit* from premise to conclusion!',
      'Because both arguments rely on Twin Earth XYZ.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Wright’s master insight: Moore’s `"Here is a hand"` doesn’t fail Modus Ponens—it fails **warrant transmission**, because sensory experience only justifies `"Here is a hand"` *if you already take for granted an external physical world*! Identically, `"I think water is wet"` only enjoys externalist content/warrant *given* external grounding—blocking McKinsey’s non-circular armchair leap!',
    teachingTakeaway:
      'Same Diagnostic Pattern: Moore’s Hand (`external world`) & McKinsey’s Water (`external kind`) both fail **warrant transmission**, NOT deductive validity!',
    distractorAnalysis: {
      0: {
        trapName: 'Validity Confusion',
        whyTempting: 'Circular proofs feel "invalid".',
        refutation: 'Both are classically valid (`P, P → Q ⊢ Q`).',
      },
      1: {
        trapName: 'False Detail',
        whyTempting: 'None.',
        refutation: 'Moore’s proof uses a hand, not water.',
      },
      3: {
        trapName: 'False Detail',
        whyTempting: 'None.',
        refutation: 'Moore (1939) preceded Twin Earth by 36 years.',
      },
    },
  },
  {
    id: 'q286',
    number: 286,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Williamson’s Anti-Luminosity vs. Privileged Access',
    sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 4',
    stem: 'Does Timothy Williamson’s Anti-Luminosity Theorem imply that *first-person authority* doesn’t exist—meaning we know our own pains no better than strangers do?',
    options: [
      'Yes, Williamson defends radical Rylean parity.',
      'Yes, Williamson denies people ever know when they are in pain.',
      'No: Williamson refutes **absolute luminous coverage (`∀i Cᵢ → K(Cᵢ)`)** near vague/gradual thresholds—leaving completely intact that in *clear, central cases* (sharp headache, firm belief) you enjoy robust, immediate, superior first-person knowledge compared to third-party observers!',
      'No, because Williamson accepts Cartesian infallibility.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Watch out for this frequent exaggeration! Anti-luminosity proves **there is no mental condition `C` where you ALWAYS know `C` whenever `C` obtains** (specifically breaking along gradual boundary transitions). It does NOT claim you don’t know your clear toothache much better and more directly than your neighbor does!',
    teachingTakeaway:
      'Anti-Luminosity (`¬(∀x: Cx → KCx)`) ≠ Total Self-Skepticism! Clear central cases remain robustly known with first-person asymmetry.',
    distractorAnalysis: {
      0: {
        trapName: 'Rylean Overread',
        whyTempting: 'Both attack Descartes.',
        refutation: 'Williamson fully grants first-person epistemic asymmetry in clear cases.',
      },
      1: {
        trapName: 'Total Skepticism',
        whyTempting: 'None.',
        refutation: 'Williamson explicitly affirms we *do* know we feel cold at dawn `t₀`—the proof just shows knowledge doesn’t extend seamlessly to every boundary step!',
      },
      3: {
        trapName: 'Cartesian Drift',
        whyTempting: 'None.',
        refutation: 'Williamson’s Ch. 4 is the flagship refutation of Cartesian transparency/luminosity.',
      },
    },
  },
  {
    id: 'q287',
    number: 287,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Know-How vs. Know-That: Ryle’s Regress Applied to Rules',
    sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 2',
    stem: 'Why does Gilbert Ryle insist that *"knowing how to reason validly"* cannot reduce to *"knowing the propositional rules of modus ponens"* (citing Lewis Carroll’s `"What the Tortoise Said to Achilles"`)?',
    options: [
      'Because tortoises cannot read Greek.',
      'Because Lewis Carroll invented Putnam’s Twin Earth.',
      'Because even if you memorize `If P and (P → Q), then Q` as a propositional premise, *using* that rule to draw a conclusion requires an **irreducible practical skill (know-how)**—otherwise you just add endless rules as idle premises without ever inferring `Q`!',
      'Because modus ponens is invalid.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ryle explicitly cited Lewis Carroll’s famous 1895 *Mind* parable: Achilles writes down the rule of Modus Ponens as a new premise `C` (`"If A and B are true, Z must be true"`), and the Tortoise politely asks *"Okay, why must I accept Z given A, B, and C?"*—proving **inferential practice (`know-how`) cannot be replaced by adding more propositional premises (`know-that`)**!',
    teachingTakeaway:
      'Lewis Carroll’s Tortoise = Ryle’s favorite proof that *applying* a rule of logic requires irreducible *know-how*, not another proposition!',
    distractorAnalysis: {
      0: {
        trapName: 'Joke Option',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      1: {
        trapName: 'Anachronism',
        whyTempting: 'None.',
        refutation: 'Carroll wrote in 1895; Putnam in 1975.',
      },
      3: {
        trapName: 'Logical Absurdity',
        whyTempting: 'None.',
        refutation: 'Modus ponens is valid—Carroll shows *rule-application* is a skill.',
      },
    },
  },
  {
    id: 'q288',
    number: 288,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Stanley–Williamson on Animal & Infant Know-How',
    sourceAnchor: 'Jason Stanley & Timothy Williamson (2001); Alva Noë (2005)',
    stem: 'How do Stanley & Williamson respond to the objection: *"A dog knows how to swim, or a baby knows how to crawl—yet dogs and babies don’t grasp linguistic propositions!"*?',
    options: [
      'They deny dogs can swim.',
      'They argue dogs can read English.',
      'They reject Intellectualism for animals.',
      'They argue propositional knowledge (`know-that`) does NOT require natural language—animals and infants entertain simple non-linguistic propositions about *ways to swim/crawl* under practical modes of presentation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Stanley & Williamson decouple **propositional content** from **spoken language**: just as cognitive ethologists routinely say `"The dog knows that the bone is buried under the oak"` without claiming the dog speaks English, Intellectualists say the dog knows *that* `[this motor way]` is a way to swim under a non-linguistic *practical mode of presentation*.',
    teachingTakeaway:
      'Intellectualist Reply on Animals: `Know-that` doesn’t require *English*—only non-linguistic structured representation under practical modes!',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      1: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Partial Surrender',
        whyTempting: 'Anti-intellectualists take animal skill as obvious.',
        refutation: 'S&W defend *universal* Intellectualism covering human and animal know-how alike.',
      },
    },
  },
  {
    id: 'q289',
    number: 289,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Fridland & Krakauer: Skillful Motor Control vs. Pure Propositionalism',
    sourceAnchor: 'Ellen Fridland (2014); John Krakauer (2019)',
    stem: 'In recent 2014–2025 philosophy of cognitive science & motor neuroscience (e.g., Ellen Fridland), what empirical challenge do skilled motor control and *selective automaticity* raise against reducing skill cleanly to propositional knowledge?',
    options: [
      'That elite athletes have zero motor cortex.',
      'That propositional beliefs never affect sports.',
      'That athletic skill involves **fine-grained, continuous, sub-propositional motor-control calibration** (force modulation, kinematic timing, implicit forward models) that adapts dynamically below propositional thresholds and cannot be captured cleanly as knowing discrete truth-evaluable propositions without stretching "proposition" beyond recognition.',
      'That motor control is Cartesian dualism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Fridland (2014) bridges philosophy of mind and motor neuroscience: expert skill isn’t brute mindless reflex (contra crude habit theories), nor is it merely entertaining a propositional answer `that w is a way to φ`! Instead, **skilled motor control** relies on continuous, fine-grained kinematic/proprioceptive error-correction and selective top-down attention tuning that resists clean propositionalization.',
    teachingTakeaway:
      'Motor Neuroscience Challenge: Skill ≠ brute reflex AND Skill ≠ discrete truth-evaluable proposition; it’s *intelligent continuous kinematic control*!',
    distractorAnalysis: {
      0: {
        trapName: 'Neurological Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      1: {
        trapName: 'Overstatement',
        whyTempting: 'None.',
        refutation: 'Strategic propositional beliefs clearly guide game tactics alongside kinematic skill.',
      },
      3: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Motor neuroscience is thoroughly physicalist.',
      },
    },
  },
  {
    id: 'q290',
    number: 290,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'PCS vs. Non-Reductive Physicalism & Dualism',
    sourceAnchor: 'Brian Loar (1997); David Papineau (2002)',
    stem: 'Why do defenders of the Phenomenal Concepts Strategy insist that **`Pain = C-fiber/insula firing`** is an *a posteriori* identity comparable to **`Water = H₂O`** (while acknowledging one crucial cognitive difference)?',
    options: [
      'Because neither identity can be deduced *a priori* from concepts alone—yet `Pain = Insula firing` remains a single physical reality conceived through two disconnected concepts (scientific vs. phenomenal), differing from `Water = H₂O` mainly because phenomenal concepts are *direct/quotational* rather than causal-role descriptive concepts.',
      'Because Water = H₂O is false.',
      'Because PCS proves Pain is non-physical.',
      'Because insula neurons are invisible.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kripke proved *a posteriori* identities (`Hesperus = Phosphorus`, `Water = H₂O`) are **metaphysically necessary** even when *epistemically* un-deducible *a priori*. PCS extends Kripkean *a posteriori* physicalism to consciousness: `Pain = Brain State` feels more mysterious only because `pain` uses an isolated **direct/quotational phenomenal concept** rather than a third-person functional role!',
    teachingTakeaway:
      'PCS extends Kripkean *a posteriori* necessity (`Water = H₂O`) using the radical conceptual isolation of *direct/quotational phenomenal concepts*.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Dualist Inversion',
        whyTempting: 'None.',
        refutation: 'PCS is a *physicalist* identity strategy.',
      },
      3: {
        trapName: 'Irrelevance',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q291',
    number: 291,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Kripke’s Anti-Materialist Modal Argument vs. PCS',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980), Lecture III; Brian Loar (1997)',
    stem: 'Why did Saul Kripke argue in *Naming and Necessity* (1980) that **`Pain = C-fiber firing`** CANNOT easily copy the **`Heat = Molecular kinetic energy`** escape—and how does PCS try to answer Kripke?',
    options: [
      'Kripke argued heat isn’t real.',
      'Kripke argued we only appear to feel heat because of an intermediate *sensation of heat* (`feeling hot ≠ molecular motion`), whereas for **pain**, *feeling like pain IS pain* (no gap between appearance and reality!). PCS replies that *phenomenal concepts* still refer directly to brain states via a non-descriptive mode of presentation rather than an intermediate ghostly property.',
      'Kripke endorsed Type-B physicalism.',
      'PCS concedes Kripke proved Cartesian dualism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kripke’s famous Lecture III trap: why can we explain away *"Heat could exist without molecular motion"*? Because what we *really* imagine is a creature having the **sensation of heat** without molecular motion! Yet you can’t explain away *"Pain without C-fibers"* that way—because *the sensation of pain IS pain*! **PCS (Loar 1997)** answers Kripke by showing you *don’t* need an intermediate ghostly sensation-of-pain: two radically isolated *concepts* (phenomenal vs. neuroscientific) suffice to make one physical property seem contingent!',
    teachingTakeaway:
      'Kripke: Heat has a contingent appearance-fixer (*feeling hot*), Pain *is* its appearance! PCS: No ghostly fixer needed—just a *quotational/recognitional mode of presentation*!',
    distractorAnalysis: {
      0: {
        trapName: 'Misreading Kripke',
        whyTempting: 'None.',
        refutation: 'Kripke affirms `Heat = Mean molecular KE` as a necessary *a posteriori* truth.',
      },
      2: {
        trapName: 'Historical Inversion',
        whyTempting: 'None.',
        refutation: 'Kripke’s modal argument is famously *anti-physicalist*.',
      },
      3: {
        trapName: 'PCS Surrender',
        whyTempting: 'None.',
        refutation: 'PCS was literally invented to *defeat* Kripke’s anti-materialist modal argument!',
      },
    },
  },
  {
    id: 'q292',
    number: 292,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Mental Causation of Content vs. Epiphenomenalism',
    sourceAnchor: 'Jaegwon Kim (1998); Jerry Fodor (1987); Fred Dretske (1988)',
    stem: 'What makes the **Mental Causation of Content** distinct from the general mind–body causal exclusion problem of consciousness?',
    options: [
      'Even if we accept that *intrinsic brain states* cause physical behavior (solving dualism), Semantic Externalism makes **intentional content depend on distant external/historical facts** (`H₂O`, `evolution`)—raising the specific worry that *extrinsic semantic properties* are causally inert compared to local neural voltages.',
      'Mental causation of content assumes substance dualism.',
      'Local neural voltages never cause muscle movement.',
      'Consciousness is unrelated to physicalism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even a thoroughgoing physicalist who rejects Cartesian ghosts still faces **Content Exclusion**: if Oscar and Twin Oscar are atom-for-atom physical twins inside their skulls, all local synaptic causation is identical—so how can the *wide semantic difference* (`H₂O` vs. `XYZ`) be causally efficacious in producing action?',
    teachingTakeaway:
      'Dualism Exclusion = *Non-physical* vs. Physical. Externalist Exclusion = *Extrinsic/Wide Semantic* vs. *Intrinsic/Local Neural*!',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Confusion',
        whyTempting: 'Mental causation often targets dualism.',
        refutation: 'Wide-content exclusion arises *inside physicalism*!',
      },
      2: {
        trapName: 'Neuroscience Error',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Irrelevance',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q293',
    number: 293,
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    topic: 'Evans’ Transparency Example: "Third World War"',
    sourceAnchor: 'Gareth Evans, The Varieties of Reference (1982), p. 225',
    stem: 'In Gareth Evans’ famous illustration of transparency, if someone asks you *"Do you believe there is going to be a third world war?"*, what does Evans say you actually attend to?',
    options: [
      'Your internal heart rate and pulse.',
      'Your childhood memories of dictionaries.',
      'The **same outward geopolitical facts and evidence** you would consider in answering *"Will there be a third world war?"*—moving from world-directed judgment directly to self-ascription.',
      'A third-party poll of your friends.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Evans’ canonical example: you don’t inspect an internal mental "war-belief box." Your mental eyes look outward at geopolitics, treaties, and nuclear deterrence (`"Will there be WW3?"`), and your judgment on the *world* immediately licenses `"I believe / don’t believe there will be WW3"`.',
    teachingTakeaway:
      'Evans’ WW3 Test: Look outward at geopolitics (`P?`), then prefix `"I believe"`—that’s Transparency!',
    distractorAnalysis: {
      0: {
        trapName: 'Somatic Scanning',
        whyTempting: 'Anxiety feels physical.',
        refutation: 'Pulse reveals anxiety, not specifically what *propositional belief* you endorse.',
      },
      1: {
        trapName: 'Irrelevant Memory',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Third-Person Polling',
        whyTempting: 'None.',
        refutation: 'Your friends don’t tell you what you believe.',
      },
    },
  },
  {
    id: 'q294',
    number: 294,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Self-Deception & Akrasia in Moran’s Agency Model',
    sourceAnchor: 'Richard Moran, Authority and Estrangement (2001), Ch. 3',
    stem: 'Why are **akrasia (weakness of will)** and **self-deception** diagnostically revealing for Richard Moran’s Agency Account of self-knowledge?',
    options: [
      'Because Moran proves akrasia never happens.',
      'Because they prove Rylean behaviorism.',
      'Because they expose what happens when **deliberative judgment and actual psychological state diverge**—the akratic or self-deceived person cannot purely rely on outward reason-evaluation to discover their lingering implicit craving or denial, showing Moran’s transparency is an *ideal rational norm* that can break down under motivational distortion!',
      'Because self-deception requires Twin Earth XYZ.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A classic challenge for Moran: an akratic smoker sincerely deliberates outward (`"Smoking is terrible—I resolve not to smoke"`), yet catches herself reaching for a cigarette. Here, **deliberative avowal conflicts with empirical behavioral attitude**—requiring the agent temporarily to take an *empirical/therapeutic* stance alongside rational agency to heal the split.',
    teachingTakeaway:
      'Akrasia & Self-Deception = the cracks where Moran’s rational transparency diverges from empirical psychology!',
    distractorAnalysis: {
      0: {
        trapName: 'Socratic Denial',
        whyTempting: 'Plato’s Socrates denied akrasia.',
        refutation: 'Moran explicitly analyzes akrasia and estrangement as real breakdowns.',
      },
      1: {
        trapName: 'Rylean Overreach',
        whyTempting: 'None.',
        refutation: 'Breakdown cases highlight empirical observation’s backup role without validating Ryle across normal cases.',
      },
      3: {
        trapName: 'Subfield Mashup',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'q295',
    number: 295,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Srinivasan on Anti-Luminosity & Epistemic Akrasia',
    sourceAnchor: 'Amia Srinivasan, "Are We Luminous?" (2015)',
    stem: 'If Amia Srinivasan (2015) is right that **what your evidence justifies (`normative epistemic status`) is NOT luminous**, what major consequence follows for traditional epistemology of self-guidance?',
    options: [
      'That everyone knows all logical tautologies automatically.',
      'That Cartesian introspection rules physics.',
      'That a rational thinker can sometimes be blamelessly *mistaken or ignorant about what rationality itself currently requires of her* across gradual evidential shifts—undermining the internalist demand that epistemic norms must always be transparently accessible from the armchair.',
      'That Twin Earth water is XYZ on Earth.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Epistemic internalists require that you can always tell from the inside whether your belief is justified (`"You ought to follow only norms accessible to you!"`). Srinivasan’s anti-luminosity extension proves that just as thermal sensation blurs across tiny increments, *evidential support and justification* fail luminosity across gradual shifts—favoring **externalist knowledge-first epistemology** (Williamson) over internalist accessibilism!',
    teachingTakeaway:
      'Srinivasan (2015): Not even *rational justification* is luminous → undermines internalist accessibilism!',
    distractorAnalysis: {
      0: {
        trapName: 'Logical Omniscience Error',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      1: {
        trapName: 'Cartesian Opposite',
        whyTempting: 'None.',
        refutation: 'Srinivasan attacks Cartesian/internalist transparency.',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q296',
    number: 296,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Burge (1988) vs. Boghossian (1989) on Slow-Switching',
    sourceAnchor: 'Tyler Burge (1988); Paul Boghossian (1989)',
    stem: 'What exact distinction resolves the apparent contradiction between Tyler Burge (who says slow-switched Oscar *knows* `"I am thinking that water is wet"`) and Paul Boghossian (who says slow-switched Oscar *cannot tell* `water` from `twater`)?',
    options: [
      'Burge claims Oscar can chemically test H₂O inside his brain.',
      'Boghossian denies Twin Earth exists.',
      'Both agree Oscar cannot tell `water` from `twater` **comparatively/discriminatively across time**, yet Burge insists basic *simultaneous reflexive self-knowledge* (`"I am thinking [this very thought]"`) inherits whatever wide content is active—so non-discriminability across slow-switching doesn’t refute simultaneous basic self-knowledge!',
      'Burge relies on Rylean behaviorism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Think of two glasses containing identical-looking clear liquid (`water` vs. `gin`): you can’t *visually discriminate* one from the other across tests. Boghossian asks for **discriminative knowledge** (`"Is today’s thought H₂O or XYZ?"`), which externalism *cannot* grant from the armchair. Burge points out that **simultaneous self-ascription** (`"I judge herewith that water is wet"`) doesn’t *pick out* an external sample from a lineup—it *uses* the active concept directly!',
    teachingTakeaway:
      'Discriminative armchair choice (`H₂O vs. XYZ?`) = IMPOSSIBLE (Boghossian). Simultaneous *cogito* embedding (`I think [P]`) = GUARANTEED (Burge)!',
    distractorAnalysis: {
      0: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      1: {
        trapName: 'Misattribution',
        whyTempting: 'None.',
        refutation: 'Boghossian uses Twin Earth explicitly.',
      },
      3: {
        trapName: 'Thinker Swap',
        whyTempting: 'None.',
        refutation: 'Burge opposes Rylean behaviorism completely.',
      },
    },
  },
  {
    id: 'q297',
    number: 297,
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    topic: 'Know-How & "Knowing How Something Works" vs. "Knowing How to Do Something"',
    sourceAnchor: 'Paul Snowdon (2004); Jason Stanley (2011)',
    stem: 'Why do epistemologists warn against conflating *"knowing how an engine works"* with *"knowing how to repair/drive it"* inside the Know-How vs. Know-That debate?',
    options: [
      'Because only mechanics have brains.',
      'Because *"knowing how an engine works"* is straightforwardly **theoretical propositional explanation** (no `PRO` practical agent subject), whereas the core Ryle vs. Stanley–Williamson battle specifically targets **agentive skill** (`S knows how PRO to φ`, e.g., riding a bike or swimming)!',
      'Because engines don’t exist on Twin Earth.',
      'Because knowing how an engine works is unconscious.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A physics professor can *know how an internal combustion engine works* (100% theoretical `know-that`) while having zero idea *how to rebuild one*! Linguists mark this via the covert subject `PRO` inside `"S knows how [PRO to φ]"`: Stanley & Williamson’s thesis targets specifically **agentive practical know-how**, not descriptive causal explanations.',
    teachingTakeaway:
      'Always separate descriptive `"knows how X works"` (ordinary `know-that`) from agentive `"knows how to φ"` (the Ryle vs. S&W battleground)!',
    distractorAnalysis: {
      0: {
        trapName: 'Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Irrelevance',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q298',
    number: 298,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Kammerer’s "Illusion Problem" & PCS',
    sourceAnchor: 'François Kammerer (2021); Keith Frankish (2016); David Chalmers (2007)',
    stem: 'Why do Illusionists like Keith Frankish and François Kammerer argue that **Illusionism** escapes Chalmers’ Master Argument more cleanly than Realist Type-B PCS?',
    options: [
      'Because Illusionists believe zombies have rich dualist qualia.',
      'Because Illusionists reject Horn 2 by admitting zombies lack `C`.',
      'Because Illusionists deny *epistemic/phenomenal acquaintance* with real qualia exists in the first place—treating our seeming "phenomenal gap" as a **functional cognitive misrepresentation (`C`)** that zombies *also* instantiate, thereby embracing Horn 2 without needing `C` to explain real non-physical acquaintance!',
      'Because Illusionists adopt Brentano’s intentional inexistence.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Chalmers’ Master Argument corners **realist** Type-B physicalists: *"If zombies share `C`, `C` can’t explain real conscious acquaintance!"* **Illusionists** (Frankish 2016; Kammerer 2021) smile and reply: *"Great! There IS no real conscious acquaintance—the Hard Problem is simply an introspective misrepresentation built into `C`, so a zombie having `C` explains our illusion completely!"* (Leaving Illusionists with the tough **Illusion Problem**: explaining how non-conscious systems seem so vividly conscious!).',
    teachingTakeaway:
      'Illusionism dodges Chalmers’ Horn 2 by rejecting real qualia (`gap = cognitive illusion in zombies too`)—trading the Hard Problem for the Illusion Problem!',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Claim',
        whyTempting: 'None.',
        refutation: 'Illusionists deny qualia exist *anywhere* (neither in us nor in zombies).',
      },
      1: {
        trapName: 'Horn Reversal',
        whyTempting: 'None.',
        refutation: 'Illusionists *embrace* that zombies possess `C`.',
      },
      3: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'None.',
        refutation: 'Unrelated to Brentano.',
      },
    },
  },
  {
    id: 'q299',
    number: 299,
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    topic: 'Shoemaker’s First-Person vs. Third-Person Mode of Presentation',
    sourceAnchor: 'Sydney Shoemaker (1968, 1994); John Perry (1979)',
    stem: 'Why does `"I am bleeding"` uttered after looking at a live security monitor count as **vulnerable** to error through misidentification, whereas `"I feel dizzy"` does **not**?',
    options: [
      'Because security monitors are always broken.',
      'Because blood is red.',
      'Because `"I"` in `"I am bleeding"` rests on *observational visual identification* (`"That person on screen is bleeding, and I identify him as me"`—so you could be right someone’s bleeding yet wrong it’s you!), whereas `"I feel dizzy"` rests on direct subjective grounds lacking any separable identification step.',
      'Because dizziness is a Twin-Earth natural kind.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Wittgenstein (*Blue Book*) and Shoemaker (1968) separated **`"I"` as object** (identifying yourself via photos, mirrors, or monitors—always vulnerable to misidentifying *who*!) from **`"I"` as subject** (proprioceptive/introspective self-ascription—immune to error through misidentification!).',
    teachingTakeaway:
      '`"I"` as object (mirror/monitor) = misidentification possible. `"I"` as subject (feeling dizzy/thinking) = IEM holds!',
    distractorAnalysis: {
      0: {
        trapName: 'Tech Excuse',
        whyTempting: 'None.',
        refutation: 'Even a crystal-clear 8K monitor allows mistaking someone else’s sleeve for yours.',
      },
      1: {
        trapName: 'Trivia',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
      3: {
        trapName: 'Subfield Mashup',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q300',
    number: 300,
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    topic: 'Grand Synthesis Across Suite 02: Aboutness, Externalism & Self-Knowledge',
    sourceAnchor: 'Brentano (1874); Putnam (1975); Millikan (1989); Moran (2001); Chalmers (2007)',
    stem: 'Which synthesis accurately tracks the three deep structural tensions uniting **Intentionality**, **Externalism**, and **First-Person Authority** across Suite 02?',
    options: [
      '1) Brentano’s thesis proves computational AI is already phenomenally conscious; 2) Twin Earth proves brains are causally irrelevant; 3) Anti-Luminosity proves nobody knows their own pain.',
      '1) Quine endorsed Mentalese realism; 2) Fodor endorsed Millikan’s biosemantics; 3) Stanley & Williamson endorsed Ryle’s infinite regress.',
      '1) *Aboutness*: Whether original intentionality is grounded in conscious phenomenology (PIT/Searle) vs. stance/computational patterns (Dennett/Fodor); 2) *Naturalism & Externalism*: How wide environmental/social content (`Putnam/Burge`) and evolutionary/varitel functions (`Millikan/Shea`) allow misrepresentation without killing local causation; 3) *Self-Access*: How fallible, externally individuated agents maintain agential first-person authority (`Moran/Shoemaker/Burge`) without Cartesian luminosity (`Williamson`), armchair external-world shortcuts (`Wright–Davies`), or explanatory-gap collapse (`PCS/Chalmers`).',
      'All three subfields agree Cartesian internalism is completely untouched by modern philosophy.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Suite 02 unifies the architecture of mind: Subfield 1 establishes **what aboutness is** (Brentano → Opacity → RTM/Stance → PIT/LLMs); Subfield 2 establishes **what fixes content externally and naturalistically** (Putnam/Burge → Dretske/Fodor/Millikan/Neander/Shea); Subfield 3 resolves **how an externally embedded mind knows and causally exercises its own states from the first-person standpoint** (Shoemaker/Moran/Williamson/McKinsey/Know-How/PCS).',
    teachingTakeaway:
      'Suite 02 Arc: Directedness (What is aboutness?) → World-Grounding (What fixes content?) → Self-Access & Gaps (How do we know & act on our own minds?).',
    distractorAnalysis: {
      0: {
        trapName: 'Three-Way Distortion',
        whyTempting: 'Mentions famous themes.',
        refutation: 'Overstates all three theses absurdly.',
      },
      1: {
        trapName: 'Three-Way Inversion',
        whyTempting: 'Real thinker pairs.',
        refutation: 'Quine opposed Mentalese; Fodor opposed biosemantics; S&W opposed Ryle’s regress!',
      },
      3: {
        trapName: 'Pre-Modern Regression',
        whyTempting: 'None.',
        refutation: 'Twin Earth, Burge, Williamson, and Ryle dismantled classical Cartesian internalism.',
      },
    },
  },
];
