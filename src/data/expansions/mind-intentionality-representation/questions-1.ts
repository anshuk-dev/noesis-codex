import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'q061',
    number: 61,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Brentano’s Mark of the Mental',
    sourceAnchor: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1',
    stem: 'Which pairing accurately states the two claims combined in "Brentano’s Thesis" regarding intentionality?',
    options: [
      'Intentionality is an arbitrary linguistic convention that applies solely to written propositions.',
      'Only voluntary motor actions exhibit intentionality, whereas passive perceptions are purely physical.',
      'All and only mental phenomena exhibit intentionality (directedness toward an object), making it the exclusive Mark of the Mental.',
      'Mental phenomena exist only when their external physical targets exist simultaneously.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Brentano’s Thesis makes both a necessity and sufficiency claim: every mental phenomenon is characterized by intentional inexistence (directedness toward an object), and no physical phenomenon possesses this property.',
    teachingTakeaway:
      'Brentano’s Thesis = Intentionality is both necessary and sufficient for mentality.',
    distractorAnalysis: {
      0: {
        trapName: 'Conventionalist Misattribution',
        whyTempting: 'Applies to derived symbols.',
        refutation: 'Brentano takes intentionality to be an intrinsic mark of mental acts, not a linguistic convention.',
      },
      1: {
        trapName: 'Voluntary Action Equivocation',
        whyTempting: 'In ordinary English, "intentional" means done deliberately.',
        refutation: 'Brentano explicitly includes involuntary sensations, desires, and judgments under mental phenomena.',
      },
      3: {
        trapName: 'Relational Existence Trap',
        whyTempting: 'Ordinary physical relations require both relata to exist.',
        refutation: 'Brentano introduces intentional inexistence precisely because thoughts can target non-existent objects.',
      },
    },
  },
  {
    id: 'q062',
    number: 62,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Chisholm’s Criterion: Existential Generalization',
    sourceAnchor: 'Roderick Chisholm, Perceiving (1957), Ch. 11',
    stem: 'Why does the sentence "Diogenes looked for an honest man" violate the extensional rule of *existential generalization*?',
    options: [
      'Because "Diogenes" is a fictional name with no historical referent.',
      'Because "honest" is a vague predicate that lacks truth-conditions.',
      'Because the sentence can be true even if no honest man exists anywhere in the world (`∃x(Honest(x))` does not follow).',
      'Because one cannot look for something without already holding it physically.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In extensional logic, `"Diogenes kicked a dog"` entails `"∃x (Dog(x) ∧ Diogenes kicked x)"`. By contrast, intentional verbs like `"looked for"`, `"fears"`, or `"worships"` can be true even when no corresponding object exists—blocking existential generalization.',
    teachingTakeaway:
      'Extensional `"kicked an F"` → `∃x Fx`; Intentional `"sought an F"` does NOT entail `∃x Fx`.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Error',
        whyTempting: 'Focuses on the subject rather than the embedded object.',
        refutation: 'Diogenes of Sinope was a real philosopher; the failure occurs at the object position ("an honest man").',
      },
      1: {
        trapName: 'Vagueness Diversion',
        whyTempting: 'Ethical terms are often contested.',
        refutation: 'Even with a razor-sharp concept ("a prime number divisible by 4"), `"S sought a prime divisible by 4"` blocks existential generalization.',
      },
      3: {
        trapName: 'Physical Relation Model',
        whyTempting: 'Assumes searching works like grasping.',
        refutation: 'Precisely why searching is *intentional* rather than purely physical is that its target need not exist.',
      },
    },
  },
  {
    id: 'q063',
    number: 63,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Chisholm’s Second Criterion: Non-Truth-Functionality',
    sourceAnchor: 'Roderick Chisholm, Perceiving (1957), Ch. 11',
    stem: 'Which logical behavior illustrates Chisholm’s *non-truth-functionality* criterion for intentional compound sentences?',
    options: [
      'The truth value of `"P and Q"` is completely fixed once you know the truth values of `P` and `Q`.',
      'Knowing whether `P` is true guarantees that `"Not-P"` has the exact same truth value.',
      'Replacing `"Paris"` with `"the capital of France"` preserves truth in `"Paris is in Europe"`.',
      'Knowing that `"It is raining"` is true does not determine whether `"Maya believes that it is raining"` is true or false.',
    ],
    correctIndex: 3,
    correctExplanation:
      'For truth-functional connectives (`∧, ∨, ¬`), the truth value of the embedded clause(s) determines the truth value of the compound sentence. For intentional attitude prefixes (`"Maya believes that P"`), `P`’s truth or falsity leaves the attitude report’s truth value completely open.',
    teachingTakeaway:
      'Attitude verbs are non-truth-functional: you can believe true things, believe false things, or be ignorant of true things.',
    distractorAnalysis: {
      0: {
        trapName: 'Truth-Functional Contrast',
        whyTempting: 'Describes conjunction accurately.',
        refutation: 'Conjunction is the textbook *extensional/truth-functional* connective, not an intentional exception.',
      },
      1: {
        trapName: 'Negation Distortion',
        whyTempting: 'Mentions truth value preservation.',
        refutation: 'Negation *reverses* truth value deterministically, making it truth-functional.',
      },
      2: {
        trapName: 'Extensional Substitution',
        whyTempting: 'Mentions co-referential replacement.',
        refutation: 'Preserving truth under substitution marks an *extensional* context, not non-truth-functionality.',
      },
    },
  },
  {
    id: 'q064',
    number: 64,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Twardowski’s Content vs. Object Distinction',
    sourceAnchor: 'Kazimierz Twardowski, On the Content and Object of Presentations (1894)',
    stem: 'How did Brentano’s student Kazimierz Twardowski refine Brentano’s account of "intentional inexistence" to clarify thinking about non-existent things like a golden mountain?',
    options: [
      'By claiming that golden mountains exist physically in an alternate universe.',
      'By reducing all mental acts to brain electrochemistry without representational content.',
      'By distinguishing the *immanent content* of a mental act (which always exists inside the mind) from the *object* toward which the act is directed (which may fail to exist externally).',
      'By banning singular terms for fictional entities from natural language.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Brentano’s phrase "intentional inexistence" risked blurring the mental *content* with the *object* represented. Twardowski (1894) split them cleanly: every mental act has an existing *immanent content*, through which it targets an *object* (existent like Mount Everest, or non-existent like a golden mountain).',
    teachingTakeaway:
      'Act → Immanent Content (always exists mentally) → Object (may or may not exist externally).',
    distractorAnalysis: {
      0: {
        trapName: 'Modal Realism Confusion',
        whyTempting: 'David Lewis’s modal realism posits concrete possible worlds.',
        refutation: 'Twardowski did not posit physically real golden mountains in alternate universes.',
      },
      1: {
        trapName: 'Physicalist Anachronism',
        whyTempting: 'Sounds modern.',
        refutation: 'Twardowski wrote within descriptive phenomenological psychology in 1894.',
      },
      3: {
        trapName: 'Russellian Prescription',
        whyTempting: 'Russell’s Theory of Descriptions paraphrases fictional names away.',
        refutation: 'Eliminating fictional names via quantifiers is Russell’s (1905) move, not Twardowski’s act–content–object distinction.',
      },
    },
  },
  {
    id: 'q065',
    number: 65,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Kaplan’s "Quantifying In" & Vivid Names',
    sourceAnchor: 'David Kaplan, "Quantifying In" (1969)',
    stem: 'What condition did David Kaplan propose so that a *de re* belief attribution (`∃x Believes(Ralph, Spy(x))`) succeeds legitimately rather than collapsing into triviality?',
    options: [
      'Ralph must have personally shaken hands with every individual in the city.',
      'The mental representation inside Ralph must be purely qualitative with zero causal link to the world.',
      'Ralph must stand in an appropriate causal-epistemic *en rapport* relation to `x` via a *vivid name* (a richly connected mental dossier anchored causally to `x`), not merely satisfy an accidental definite description like "the shortest spy".',
      'Ralph must consciously utter the person’s legal surname aloud.',
    ],
    correctIndex: 2,
    correctExplanation:
      'If Ralph merely believes *"the shortest spy is a spy"*, that shouldn’t count as believing *of Ortcutt* (who happens to be shortest) that he’s a spy! Kaplan solved this by requiring *de re* attitudes to run through a **vivid name**—a causally anchored representational dossier linking Ralph *en rapport* to the specific individual.',
    teachingTakeaway:
      'Descriptive triviality ("the shortest spy") ≠ genuine *de re* belief; Kaplan requires causal acquaintance (*vivid name*).',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Strict Acquaintance',
        whyTempting: 'Emphasizes direct contact.',
        refutation: 'Seeing someone across the beach or knowing them via photographs/testimony can suffice for *en rapport* without shaking hands.',
      },
      1: {
        trapName: 'Pure Descriptivism',
        whyTempting: 'Describes *de dicto* purely qualitative content.',
        refutation: 'Purely qualitative descriptions without causal anchoring are precisely what *fail* to ground *de re* belief.',
      },
      3: {
        trapName: 'Legalistic Name Fallacy',
        whyTempting: 'Misreads "vivid name" literally as a legal proper name.',
        refutation: 'Kaplan’s "vivid name" is an internal cognitive/mental dossier (like "that shady guy in the brown hat"), not a birth-certificate surname.',
      },
    },
  },
  {
    id: 'q066',
    number: 66,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Systematicity & Productivity in LOT',
    sourceAnchor: 'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture" (1988)',
    stem: 'What does Jerry Fodor’s *Systematicity* argument claim about human propositional attitudes?',
    options: [
      'The ability to entertain one thought (`John loves Mary`) is intrinsically tied to the ability to entertain structurally permuted thoughts (`Mary loves John`), explaining why thought requires compositional syntactic structure.',
      'Human beliefs are always organized neatly into alphabetical spreadsheets.',
      'Every human believes every logical consequence of all their beliefs.',
      'Propositional attitudes cannot be combined into longer compound thoughts.',
    ],
    correctIndex: 0,
    correctExplanation:
      'You never meet a human who can think *John loves Mary* yet is constitutionally incapable of thinking *Mary loves John*. Fodor argues this *systematicity* (alongside *productivity*—infinitely many novel thoughts) is best explained by a compositional Language of Thought combining reusable syntactic atoms.',
    teachingTakeaway:
      'Systematicity: `Can think (A loves B)` ↔ `Can think (B loves A)` → evidence for compositional Mentalese syntax.',
    distractorAnalysis: {
      1: {
        trapName: 'Metaphorical Pun',
        whyTempting: 'Plays on "systematic".',
        refutation: 'Systematicity is a *combinatorial cognitive capacity* across semantic permutations, not tidiness.',
      },
      2: {
        trapName: 'Logical Omniscience Trap',
        whyTempting: 'Confuses systematic *entertaining* of thoughts with *deductive closure* of beliefs.',
        refutation: 'Systematicity concerns what propositions a mind can *grasp/entertain*, not believing every logical entailment.',
      },
      3: {
        trapName: 'Opposite of Productivity',
        whyTempting: 'Mentions composition.',
        refutation: 'Fodor argues attitudes *can* combine recursively (*productivity*), refuting unstructured atomism.',
      },
    },
  },
  {
    id: 'q067',
    number: 67,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Dennett’s Design vs. Physical Stance',
    sourceAnchor: 'Daniel Dennett, The Intentional Stance (1987), Ch. 2',
    stem: 'When you predict that pressing your laptop’s power button will boot the operating system—without attributing any beliefs or desires to the laptop—which Dennettian stance are you taking?',
    options: [
      'The Physical Stance',
      'The Intentional Stance',
      'The Design Stance',
      'The Phenomenal Stance',
    ],
    correctIndex: 2,
    correctExplanation:
      'You aren’t solving Maxwell’s equations on silicon transistors (Physical Stance), nor treating the laptop as a rational goal-seeking agent (Intentional Stance); you are predicting its behavior from its *engineered functional architecture*—the **Design Stance**.',
    teachingTakeaway:
      'Predicting from functional design/blueprints = Design Stance; only when design fails or is too complex do we climb to the Intentional Stance (or drop to Physical when hardware breaks!).',
    distractorAnalysis: {
      0: {
        trapName: 'Too Low-Level',
        whyTempting: 'Laptops are physical electronics.',
        refutation: 'The Physical Stance predicts purely from material composition and physical laws (used when a laptop melts or drops off a table).',
      },
      1: {
        trapName: 'Too High-Level',
        whyTempting: 'Computers are often treated as agents.',
        refutation: 'The prompt explicitly specifies *without* attributing beliefs or desires.',
      },
      3: {
        trapName: 'Non-Dennettian Stance',
        whyTempting: 'Jack & Robbins later proposed a "Phenomenal Stance".',
        refutation: 'Not one of Dennett’s three stances, and inapplicable to booting hardware.',
      },
    },
  },
  {
    id: 'q068',
    number: 68,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Dennett’s Rationality Assumption & Irrationality Objection',
    sourceAnchor: 'Daniel Dennett, "True Believers" (1981); Stephen Stich (1981)',
    stem: 'Why does Stephen Stich argue that Dennett’s Intentional Stance struggles with human cognitive biases (like the gambler’s fallacy or framing effects)?',
    options: [
      'Because Dennett denies that humans ever make mathematical calculations.',
      'Because the Intentional Stance forbids attributing beliefs to humans altogether.',
      'Because cognitive biases prove Cartesian substance dualism.',
      'Because Dennett’s Intentional Stance attributes the beliefs an agent *ought* to have given ideal rationality—yet systematically irrational humans hold contradictory or un-updated beliefs that diverge from ideal rational norms.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dennett builds a normative **rationality assumption** into belief attribution ("attribute the beliefs and desires the agent *ought* to have"). Stich (1981) counters that empirical humans exhibit systematic deductive, probabilistic, and framing irrationalities that are better predicted by *sub-rational psychological mechanisms* than ideal rationality.',
    teachingTakeaway:
      'Dennett: "Rationality is the price of admission to the Intentional Stance." Stich: "Actual humans are systematically irrational—so ideal rationality predicts wrongly!"',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Attribution',
        whyTempting: 'Mentions math errors.',
        refutation: 'Dennett obviously recognizes human calculation.',
      },
      1: {
        trapName: 'Opposite Claim',
        whyTempting: 'Stich attacks Dennett’s application.',
        refutation: 'The Intentional Stance is primarily designed *for* humans and complex agents.',
      },
      2: {
        trapName: 'Dualist Non-Sequitur',
        whyTempting: 'Stich was a physicalist/syntacticist.',
        refutation: 'Stich used cognitive biases to defend a *syntactic* (RTM-style) cognitive psychology, not dualism.',
      },
    },
  },
  {
    id: 'q069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle’s Prior Intention vs. Intention-in-Action',
    sourceAnchor: 'John Searle, Intentionality (1983), Ch. 3',
    stem: 'In John Searle’s theory of action, how does a *prior intention* differ from an *intention-in-action*?',
    options: [
      'Prior intentions have mind-to-world direction of fit, while intentions-in-action have null direction of fit.',
      'Only prior intentions possess conditions of satisfaction.',
      'A prior intention is formed before acting and represents the whole planned action (`causes the intention-in-action → bodily movement`), whereas an intention-in-action is the immediate, often unpremeditated intentional component *concurrent with* the bodily movement itself.',
      'Intentions-in-action occur exclusively in non-human animals.',
    ],
    correctIndex: 2,
    correctExplanation:
      'You may decide yesterday to raise your arm tomorrow (*prior intention*), or spontaneously swat a fly without any prior plan (*intention-in-action* alone!). Both have world-to-mind direction of fit and causal self-referentiality, yet only the intention-in-action is strictly necessary for every intentional bodily act.',
    teachingTakeaway:
      'Spontaneous swatting = intention-in-action *without* prior intention; planned raising = prior intention → causes intention-in-action → causes arm rise.',
    distractorAnalysis: {
      0: {
        trapName: 'Direction-of-Fit Mix-Up',
        whyTempting: 'Both terms belong to Searle.',
        refutation: 'Both prior intentions and intentions-in-action have *world-to-mind* direction of fit.',
      },
      1: {
        trapName: 'Half-Truth Trap',
        whyTempting: 'Prior intentions have explicit plans.',
        refutation: 'Intentions-in-action equally have conditions of satisfaction (namely, that *this very intention-in-action* causes the movement).',
      },
      3: {
        trapName: 'Taxonomic Error',
        whyTempting: 'Spontaneous acts feel animal-like.',
        refutation: 'Humans constantly act via spontaneous intentions-in-action (pacing while thinking, catching a falling mug).',
      },
    },
  },
  {
    id: 'q070',
    number: 70,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle’s Network vs. Background',
    sourceAnchor: 'John Searle, Intentionality (1983), Ch. 5',
    stem: 'In Searle’s architecture of intentionality, what distinguishes **the Network** from **the Background**?',
    options: [
      'The Network is made of unconscious spinal reflexes, while the Background is conscious logic.',
      'The Network consists of neural synapses in V1, while the Background is external linguistic society.',
      'Both are entirely linguistic dictionaries stored in Broca’s area.',
      'The Network is the holistic web of *other intentional beliefs and desires* supporting a given attitude, whereas the Background is the underlying set of *non-intentional, pre-representational* capacities and habits.',
    ],
    correctIndex: 3,
    correctExplanation:
      'To intend to run for President, you must believe elections exist, ballots are counted, etc. (*the Network* of further intentional states). Yet that Network itself rests on *the Background*—non-intentional biological capacities (gravity expectations, bodily solidity) that keep intentional interpretation from regressing forever.',
    teachingTakeaway:
      'Network = holistic intentional web (still representational). Background = non-intentional bedrock capacities (stops regress).',
    distractorAnalysis: {
      0: {
        trapName: 'Complete Inversion',
        whyTempting: 'Both terms appear in Searle Ch. 5.',
        refutation: 'It is the *Background* that consists of non-intentional capacities, not the Network.',
      },
      1: {
        trapName: 'Externalist Confusion',
        whyTempting: 'Background includes social practices.',
        refutation: 'For Searle, both Network and Background are internal/biological features of the individual mind-brain.',
      },
      2: {
        trapName: 'Linguistic Reduction',
        whyTempting: 'Network involves propositions.',
        refutation: 'Neither Network nor Background is confined to spoken language rules.',
      },
    },
  },
  {
    id: 'q071',
    number: 71,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Millikan’s Pushmi-Pullyu Representations',
    sourceAnchor: 'Ruth Garrett Millikan, "Pushmi-Pullyu Representations" (1995)',
    stem: 'How do Ruth Millikan’s "Pushmi-Pullyu Representations" (PPRs) challenge Searle’s strict division between mind-to-world (descriptive) and world-to-mind (directive) direction of fit?',
    options: [
      'PPRs—such as a honeybee’s waggle dance or a hen’s food-call—simultaneously possess *both* directions of fit in one undifferentiated representation, describing how the world is while directing consumer action.',
      'PPRs prove that human beliefs have no truth-conditions.',
      'PPRs lack any connection to consumer behavior.',
      'PPRs exist solely inside formal deductive logic.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Anscombe/Searle’s taxonomy, descriptive assertions (mind-to-world) and imperatives (world-to-mind) are cleanly separated. Millikan (1995) shows evolutionary signals like bee dances and vervet monkey alarm calls are *Pushmi-Pullyus*: simultaneously stating *"nectar is at location L"* (descriptive) and commanding *"fly to location L!"* (directive).',
    teachingTakeaway:
      'Pushmi-Pullyu = primordial unified representation fusing *fact* (mind-to-world) + *command* (world-to-mind) before human language splits them.',
    distractorAnalysis: {
      1: {
        trapName: 'Overgeneralization',
        whyTempting: 'Challenges Searle’s dichotomy.',
        refutation: 'Millikan recognizes purely descriptive human beliefs exist—she argues *primitive* and certain social signals fuse both fits.',
      },
      2: {
        trapName: 'Consumer Denial',
        whyTempting: 'Sounds abstract.',
        refutation: 'Consumer action is essential to the *Pullyu* (directive) half of PPRs!',
      },
      3: {
        trapName: 'Formalist Misreading',
        whyTempting: 'PPR sounds like a logical acronym.',
        refutation: 'Named after Dr. Dolittle’s two-headed creature, PPRs come from ethology and biosemantics.',
      },
    },
  },
  {
    id: 'q072',
    number: 72,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mendelovici’s Aspectualism vs. Matching (PIT)',
    sourceAnchor: 'Angela Mendelovici, The Phenomenal Basis of Intentionality (2018)',
    stem: 'Why does Angela Mendelovici reject standard causal-tracking theories of intentionality in favor of *Phenomenal Intentionality* ("Aspectualism")?',
    options: [
      'Because causal tracking never occurs anywhere in the nervous system.',
      'Because Mendelovici defends Dennett’s Intentional Stance.',
      'Because tracking theories fail to capture *phenomenal mismatch* cases—such as experiences representing uninstantiated Edenic colors or indeterminate aspects—and fail to explain fine-grained *aspectual shape*.',
      'Because she argues only Twin Earth XYZ can be perceived consciously.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In *The Phenomenal Basis of Intentionality* (2018), Mendelovici develops the *Aspectual View* and *Mismatch Arguments*: visual color experiences represent vivid phenomenal redness that physical surface-reflectance tracking never quite matches, and tracking cannot ground determinate *aspectual shape* (representing Superman rather than Clark Kent) without phenomenal character.',
    teachingTakeaway:
      'Mendelovici’s Mismatch Argument: What we phenomenally represent (Edenic colors, exact felt aspects) diverges from what external causal tracking covaries with.',
    distractorAnalysis: {
      0: {
        trapName: 'Neuro-Causal Denial',
        whyTempting: 'Attacks tracking theories.',
        refutation: 'Mendelovici grants causal covariation occurs in brains; she denies it constitutes *original intentionality*.',
      },
      1: {
        trapName: 'Rival Attribution',
        whyTempting: 'Both reject Fodorian tracking.',
        refutation: 'Dennett rejects intrinsic phenomenal realism, whereas Mendelovici grounds *all* intentionality in phenomenal consciousness.',
      },
      3: {
        trapName: 'Twin-Earth Mix-Up',
        whyTempting: 'Refers to perception.',
        refutation: 'PIT treats phenomenal content as narrow and internal, independent of Twin Earth chemistry.',
      },
    },
  },
  {
    id: 'q073',
    number: 73,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Kriegel’s Neo-Interpretivism for Unconscious States',
    sourceAnchor: 'Uriah Kriegel, The Sources of Intentionality (2011)',
    stem: 'How does Uriah Kriegel’s *Moderate Phenomenal Intentionality Theory* account for standing unconscious beliefs (e.g., believing Paris is in France while sound asleep) without abandoning phenomenal grounding?',
    options: [
      'By claiming sleeping brains maintain continuous conscious imagery of Paris all night.',
      'By adopting Millikan’s Darwinian teleosemantics for sleeping beliefs.',
      'By denying that sleeping humans hold any standing beliefs whatsoever.',
      'By treating unconscious states as possessing *derived/interpretive* intentionality in virtue of their dispositional or interpretive relation to genuinely conscious phenomenal intentional states.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike Strong PIT’s harder eliminativism/aspectualism, Kriegel (2011) defends *Phenomenal Intentionality as the sole source of original/underived content*, while allowing unconscious subpersonal and standing beliefs to count as *derivatively* intentional via dispositions to cause conscious judgments or via an ideal interpreter grounding them in phenomenal states.',
    teachingTakeaway:
      'Kriegel’s compromise: Original intentionality = phenomenal only; Unconscious intentionality = derived from phenomenal dispositions/interpretation.',
    distractorAnalysis: {
      0: {
        trapName: 'Sleep Consciousness Fabrication',
        whyTempting: 'Would trivially satisfy consciousness.',
        refutation: 'Dreamless NREM sleep lacks occurrent conscious thoughts about Paris.',
      },
      1: {
        trapName: 'Tracking Compromise Misattribution',
        whyTempting: 'Hybrid theories exist.',
        refutation: 'Kriegel explicitly rejects externalist tracking as an independent source of original intentionality.',
      },
      2: {
        trapName: 'Strong-PIT Extreme',
        whyTempting: 'Some Strong-PIT theorists flirt with eliminativism about non-conscious content.',
        refutation: 'Kriegel specifically crafts Moderate PIT to *preserve* commonsense standing beliefs.',
      },
    },
  },
  {
    id: 'q074',
    number: 74,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Fregean Sense vs. Russellian Propositions',
    sourceAnchor: 'Gottlob Frege (1892); Bertrand Russell (1905, 1918)',
    stem: 'Why does a *coarse-grained Russellian* view of propositional content struggle with Frege’s puzzle ("Hammurabi believed Hesperus is visible in the evening, yet doubted Phosphorus is visible in the evening")?',
    options: [
      'Because Russellian propositions exclude all physical planets.',
      'Because Russell refused to distinguish beliefs from desires.',
      'Because Frege denied that Hesperus and Phosphorus are the same planet.',
      'Because Russellian propositions contain the *referent itself* (the planet Venus) rather than a mode of presentation, making `<Venus, evening-visibility>` the exact same proposition in both attitude clauses!',
    ],
    correctIndex: 3,
    correctExplanation:
      'Under naive Russellianism (singular propositions built directly out of objects and properties), `that Hesperus is F` and `that Phosphorus is F` are the *identical* proposition `<Venus, F>`—forcing Hammurabi to simultaneously believe and disbelieve one and the same proposition unless supplemented with *propositional guises* (Salmon 1986) or Fregean senses.',
    teachingTakeaway:
      'Russellian proposition = `<Object, Property>` (coarse-grained); Fregean thought = `<Sense, Sense>` (fine-grained, handles opacity natively).',
    distractorAnalysis: {
      0: {
        trapName: 'Platonic Confusion',
        whyTempting: 'Abstract propositions sound non-physical.',
        refutation: 'Russellian singular propositions literally include concrete individuals like Venus as constituents!',
      },
      1: {
        trapName: 'Attitude Blurring',
        whyTempting: 'Mentions Russell’s attitude analysis.',
        refutation: 'Russell clearly separated attitude modes (believing vs. doubting) from propositional content.',
      },
      2: {
        trapName: 'Astronomical Error',
        whyTempting: 'Frege contrasts the two names.',
        refutation: 'Frege’s whole puzzle *depends* on `Hesperus = Phosphorus` being astronomically true.',
      },
    },
  },
  {
    id: 'q075',
    number: 75,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Crane’s Intentionalism & Objectual Attitudes',
    sourceAnchor: 'Tim Crane, The Objects of Thought (2013)',
    stem: 'What central claim does Tim Crane defend in *The Objects of Thought* (2013) against orthodox Russellian and Searlean views of intentionality?',
    options: [
      'That every thought about a fictional character entails that fictional characters exist in a Meinongian realm.',
      'That all intentional states reduce cleanly to *that*-clause propositional attitudes.',
      'That non-existent intentional objects (like Pegasus or Sherlock Holmes) need NOT exist in any ontological realm—we can think directly about what does not exist via objectual representations without inflating Meinongian ontology.',
      'That physical brain states cannot represent anything unless accompanied by English sentences.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Crane revives a clean neo-Brentanian view: (1) Intentionality includes irreducible *objectual* attitudes ("imagining Pegasus", "admiring Anna Karenina") alongside propositional ones; (2) Thinking of a non-existent object is NOT a genuine two-place relation to a shadowy "Meinongian subsistent entity"—it is simply a representational act whose target fails to exist.',
    teachingTakeaway:
      'Crane’s formula: Accept non-existent *intentional objects* as targets of thought, while *rejecting* Meinongian ontological subsistence!',
    distractorAnalysis: {
      0: {
        trapName: 'Meinongian Inflation Trap',
        whyTempting: 'Crane defends thinking about non-existent objects.',
        refutation: 'Crane explicitly rejects Meinong’s "jungle" of subsistent non-existent beings—there are no Pegasus-entities anywhere.',
      },
      1: {
        trapName: 'Propositionalism (Opponent)',
        whyTempting: 'Standard analytic dogma.',
        refutation: 'Crane argues against *propositionalism*, insisting love, fear, and picturing are genuinely object-directed.',
      },
      3: {
        trapName: 'Linguistic Chauvinism',
        whyTempting: 'Relates thought to English.',
        refutation: 'Crane explicitly extends intentional representation to non-linguistic perception and animals.',
      },
    },
  },
  {
    id: 'q076',
    number: 76,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Bender & Koller’s Octopus Test (Form vs. Meaning)',
    sourceAnchor: 'Emily Bender & Alexander Koller, "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data" (2020)',
    stem: 'What philosophical thesis about intentionality and meaning does Bender & Koller’s "Octopus Test" (an intelligent deep-sea octopus intercepting telegraph cables between two islanders) illustrate?',
    options: [
      'Training solely on linguistic *form* (statistical co-occurrence of symbols) without access to communicative intent or extra-linguistic world referents cannot yield grounded *meaning* or understanding—mirroring Searle’s original vs. derived divide.',
      'Octopuses possess richer phenomenal consciousness than humans.',
      'Increasing parameter count automatically creates original Brentanian intentionality.',
      'Telegraph cables carry natural Dretskean information about underwater biology.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bender & Koller’s Octopus learns statistical patterns of islanders’ Morse code (`form`) yet crashes when asked how to build a coconut catapult to fend off a bear—because it never connected word-forms to physical coconuts, bears, or communicative intents (`meaning`). Pure form-only training lacks grounded semantics.',
    teachingTakeaway:
      'Octopus Test = updated Chinese Room for statistical LMs: `Form` (token correlations) alone ≠ `Meaning` (mapping forms to external communicative intents).',
    distractorAnalysis: {
      1: {
        trapName: 'Animal Sentience Diversion',
        whyTempting: 'Octopuses are genuinely smart animals.',
        refutation: 'The octopus is simply an intelligent pattern-matcher playing the role of an ungrounded language model.',
      },
      2: {
        trapName: 'Scaling-Hypothesis Opposite',
        whyTempting: 'A major rival AI hypothesis.',
        refutation: 'Bender & Koller explicitly argue *against* inferring understanding from pure scale over text form.',
      },
      3: {
        trapName: 'Dretskean Non-Sequitur',
        whyTempting: 'Mentions cables and signals.',
        refutation: 'The puzzle concerns how ungrounded symbol manipulation lacks *semantic grounding*, not marine biology.',
      },
    },
  },
  {
    id: 'q077',
    number: 77,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Shanahan’s "Role-Play" & Dennettian LLM Attribution',
    sourceAnchor: 'Murray Shanahan, "Talking About Large Language Models" (2024)',
    stem: 'How does Murray Shanahan (2024) characterize what an LLM is doing from the Intentional Stance when it asserts beliefs in first-person dialogue?',
    options: [
      'As *role-play* (a simulator enacting a distribution over plausible human-like personas), warning that applying folk-psychological intentionality ("the model genuinely believes X") mistakes simulated character coherence for an enduring unified believer.',
      'As proof that transformers possess Cartesian original intentionality.',
      'As strictly random noise lacking any predictive structure.',
      'As biological autopoiesis.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shanahan bridges Dennett and AI architecture: because base LLMs are trained to predict continuations across millions of authors, they act as *chameleon simulators* playing transient character roles rather than holding stable, truth-tracking beliefs of their own—meaning naive Intentional Stance attribution misleads unless framed around *simulation/role-play*.',
    teachingTakeaway:
      'Base LLMs don’t have *a* belief system; they simulate *personas* conditioned on context ("role-play all the way down").',
    distractorAnalysis: {
      1: {
        trapName: 'Anthropomorphic Overclaim',
        whyTempting: 'LLMs output "I think..." fluently.',
        refutation: 'Shanahan explicitly warns *against* literal anthropomorphic belief attribution.',
      },
      2: {
        trapName: 'Noise Denial',
        whyTempting: 'Skeptical dismissal.',
        refutation: 'LLMs exhibit striking structured coherence—which is precisely *why* simulator role-play looks so convincing.',
      },
      3: {
        trapName: 'Enactivist Term',
        whyTempting: 'Autopoiesis is from Maturana/Varela (Suite 05).',
        refutation: 'Silicon weights do not self-produce biological membranes.',
      },
    },
  },
  {
    id: 'q078',
    number: 78,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle’s As-If Intentionality',
    sourceAnchor: 'John Searle, The Rediscovery of the Mind (1992), Ch. 3',
    stem: 'Which sentence exemplifies John Searle’s category of *as-if* intentionality (rather than *original* or *derived* intentionality)?',
    options: [
      '"Elena hopes that the train arrives on time."',
      '"The French road sign ‘DANGER’ means there is a sharp curve ahead."',
      '"The Spanish phrase ‘Tengo hambre’ means I am hungry."',
      '"My lawn is really thirsty and wants me to turn on the sprinkler."',
    ],
    correctIndex: 3,
    correctExplanation:
      'Grass has neither conscious desires (*original* intentionality) nor conventional linguistic meaning assigned by minds (*derived* intentionality like a road sign). Saying the lawn "wants" water is purely metaphorical *as-if* intentionality.',
    teachingTakeaway:
      'Original = Elena’s hope; Derived = road signs/phrases; As-If = metaphorical attribution to grass, rivers, or thermostats.',
    distractorAnalysis: {
      0: {
        trapName: 'Original Intentionality',
        whyTempting: 'It’s an attitude sentence.',
        refutation: 'Elena’s conscious hope is Searle’s paradigm of *original* intentionality.',
      },
      1: {
        trapName: 'Derived Intentionality',
        whyTempting: 'The metal sign itself isn’t conscious.',
        refutation: 'Because humans conventionally assign "DANGER" meaning, it has *derived* intentionality, whereas the lawn has *as-if* intentionality.',
      },
      2: {
        trapName: 'Derived Intentionality (Language)',
        whyTempting: 'Words aren’t alive.',
        refutation: 'Natural-language expressions carry *derived* intentionality conferred by speakers.',
      },
    },
  },
  {
    id: 'q079',
    number: 79,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Gricean Non-Natural Meaning & Speaker Intent',
    sourceAnchor: 'H.P. Grice, "Meaning" (1957)',
    stem: 'How does Paul Grice’s theory of *non-natural meaning* (`meaning_NN`) explain how linguistic signs get their derived intentionality?',
    options: [
      'By equating sentence meaning with natural smoke-means-fire covariation.',
      'By denying that intentions play any role in language.',
      'By claiming written words possess intrinsic Brentanian consciousness.',
      'By reducing speaker meaning to the speaker’s reflexive *communicative intention*: uttering `x` intending to produce a belief/response in an audience *by means of the audience’s recognition of that very intention*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Grice (1957) anchors conventional linguistic meaning in **original mental intentionality** (speaker intentions): `"Those three rings on the bell mean the bus is full"` (`meaning_NN`) holds because the conductor intends passengers to believe the bus is full *via recognizing her intention*. Compare `"Those spots mean measles"` (`meaning_N`, natural indication).',
    teachingTakeaway:
      'Gricean Ladder: Mental Intentions (`meaning_NN`) → Conventional Word Meaning (Derived Intentionality).',
    distractorAnalysis: {
      0: {
        trapName: 'Natural vs. Non-Natural Collapse',
        whyTempting: 'Grice’s paper introduces *both* notions.',
        refutation: 'Grice explicitly contrasts *natural* meaning (smoke/measles) with *non-natural* communicative meaning.',
      },
      1: {
        trapName: 'Anti-Gricean Claim',
        whyTempting: 'Some externalists downplay speaker intent.',
        refutation: 'Grice’s entire program *is* intention-based semantics.',
      },
      2: {
        trapName: 'Category Mistake',
        whyTempting: 'Asserts words are conscious.',
        refutation: 'Words inherit derived meaning *from* speakers’ mental intentions.',
      },
    },
  },
  {
    id: 'q080',
    number: 80,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mental Maps vs. Mentalese Sentences',
    sourceAnchor: 'Elisabeth Camp, "Thinking With Maps" (2007)',
    stem: 'Why does Elisabeth Camp (2007) argue that cartographic *maps* and diagrams demonstrate a genuine form of non-sentential intentional representation?',
    options: [
      'Because maps cannot misrepresent spatial layouts.',
      'Because maps lack any compositional structure.',
      'Because maps represent *isomorphically/holistically*—every spatial point on the map simultaneously fixes spatial relations to all others under a projection rule, showing Fodor’s discrete sentence-like Mentalese isn’t the only compositional format for thought.',
      'Because maps only exhibit *as-if* intentionality.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Camp challenges Fodorian lingualism by showing that maps possess systematic, truth-evaluable, compositional representational power—yet rely on **spatial isomorphism** rather than discrete subject–predicate syntax (`F(a)`), lacking explicit negation or disjunction operators.',
    teachingTakeaway:
      'Not all structured thought is sentence-shaped: maps are *analog/iconic*, holistic, truth-evaluable, yet non-propositional in linguistic syntax.',
    distractorAnalysis: {
      0: {
        trapName: 'Infallibility Error',
        whyTempting: 'Maps look direct.',
        refutation: 'An inaccurate map clearly *misrepresents* terrain—that’s why it is genuinely truth-evaluable!',
      },
      1: {
        trapName: 'Unstructured Claim',
        whyTempting: 'Contrasts with Mentalese syntax.',
        refutation: 'Camp insists maps *are* compositional and systematic—just *isomorphically* rather than *sententially*.',
      },
      3: {
        trapName: 'Metaphor Reduction',
        whyTempting: 'Maps are artifacts.',
        refutation: 'Camp models *mental* maps in animals and humans as genuine cognitive representations.',
      },
    },
  },
  {
    id: 'q081',
    number: 81,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Brentano vs. Physical Relations',
    sourceAnchor: 'Franz Brentano (1874), Book II, Ch. 1',
    stem: 'Why can "Sam kicked a unicorn" NEVER be true in reality, whereas "Sam imagined a unicorn" CAN easily be true?',
    options: [
      'Because kicking is an extensional physical relation requiring an existing physical relatum, whereas imagining is an *intentional* act whose immanent target need not exist physically.',
      'Because imagining happens faster than kicking.',
      'Because unicorns exist only in the past tense.',
      'Because physical verbs cannot take nouns as grammatical objects.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ordinary physical relations (`kicking`, `sitting on`, `weighing more than`) entail the existence of both relata. Intentional mental verbs (`imagining`, `fearing`, `hunting`) exhibit intentional inexistence—allowing true relations of directedness even when the target object fails to exist.',
    teachingTakeaway:
      'Physical relation = existence-entailing; Intentional directedness = non-existence tolerant.',
    distractorAnalysis: {
      1: {
        trapName: 'Speed Irrelevance',
        whyTempting: 'Mental acts seem instantaneous.',
        refutation: 'Temporal speed has nothing to do with ontological commitment to relata.',
      },
      2: {
        trapName: 'Historical Error',
        whyTempting: 'Mythical beasts sound ancient.',
        refutation: 'Unicorns never existed at any time.',
      },
      3: {
        trapName: 'Grammatical Absurdity',
        whyTempting: 'Mentions syntax.',
        refutation: '"Sam kicked a ball" takes a noun object effortlessly.',
      },
    },
  },
  {
    id: 'q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Quine’s Opacity & Quotation Analogy',
    sourceAnchor: 'W.V.O. Quine, Word and Object (1960), §30–31',
    stem: 'How did Quine compare referential opacity in belief reports to direct *quotation* contexts like `"\'Cicero\' has six letters"`?',
    options: [
      'Both allow replacing `"Cicero"` with `"Tully"` without changing truth value.',
      'Both contexts prove that mental representations are conscious qualia.',
      'In both quotation and *de dicto* belief contexts, substituting a co-referring name (`"Tully"` for `"Cicero"`) fails to preserve truth because the expression isn’t functioning in a purely referential position.',
      'Quotation is transparent whereas belief is opaque.',
    ],
    correctIndex: 2,
    correctExplanation:
      '`"Cicero" has six letters` is true while `"Tully" has six letters` is false—showing quotation blocks *salva veritate* substitution. Quine used quotation as the clearest syntactic model for why *opaque* attitude contexts fail standard extensional quantification.',
    teachingTakeaway:
      'Quine’s opacity diagnostic: Purely referential positions permit substitution; opaque positions (quotation, *de dicto* belief) lock the wording/guise.',
    distractorAnalysis: {
      0: {
        trapName: 'Truth Reversal',
        whyTempting: 'Cicero = Tully.',
        refutation: '`"Tully"` has five letters, not six—so substitution clearly fails!',
      },
      1: {
        trapName: 'Qualia Non-Sequitur',
        whyTempting: 'Consciousness appears elsewhere in the suite.',
        refutation: 'Quine is a staunch anti-mentalist logician, not a qualia theorist.',
      },
      3: {
        trapName: 'Opacity Swap',
        whyTempting: 'Pairs the two correctly as contrasting.',
        refutation: 'Direct quotation is *paradigmatically opaque*, not transparent!',
      },
    },
  },
  {
    id: 'q083',
    number: 83,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Kripke’s Puzzle About Belief (Pierre)',
    sourceAnchor: 'Saul Kripke, "A Puzzle About Belief" (1979)',
    stem: 'In Saul Kripke’s puzzle of Pierre (who grows up in France reading `"Londres est jolie"` and learns English in an ugly London slum thinking `"London is not pretty"`), what does Kripke conclude?',
    options: [
      'Pierre is obviously irrational and forgot French.',
      'Pierre holds no beliefs about any city at all.',
      'Translation between French and English is logically impossible.',
      'Disquotational principles of belief attribution clash even *without* invoking substitution of different names ("London"/"Londres" translated faithfully), exposing deep limits on ordinary belief-ascription consistency.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Notice Kripke blocks the standard Fregean escape: Pierre isn’t confusing two different names like *Hesperus/Phosphorus* (even using a single English name *"Paderewski"* works!). By *disquotation* and *translation*, Pierre both believes London is pretty and believes London is not pretty—without any logical defect in Pierre himself!',
    teachingTakeaway:
      'Kripke’s Pierre & Paderewski show that even *single-name* belief reports break naive consistency rules—pointing to sub-linguistic mental guises.',
    distractorAnalysis: {
      0: {
        trapName: 'Irrationality Blame',
        whyTempting: 'Pierre holds conflicting beliefs about one city.',
        refutation: 'Kripke insists Pierre is an impeccable logician who simply lacks the empirical knowledge that *Londres = London*.',
      },
      1: {
        trapName: 'Belief Denial',
        whyTempting: 'Escape hatch.',
        refutation: 'By all normal linguistic standards, Pierre sincerely believes *Londres est jolie* and *London is not pretty*.',
      },
      2: {
        trapName: 'Quinean Extremism',
        whyTempting: 'Echoes Quine’s indeterminacy.',
        refutation: 'Kripke explicitly relies on uncontroversial standard translation (`Londres` ↔ `London`).',
      },
    },
  },
  {
    id: 'q084',
    number: 84,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Horgan & Tienson’s Narrow Phenomenal Truth-Conditions',
    sourceAnchor: 'Terence Horgan & John Tienson, "The Intentionality of Phenomenology and the Phenomenology of Intentionality" (2002)',
    stem: 'According to Horgan & Tienson (2002), what kind of intentional content does an envatted brain share with its normally embodied twin via Phenomenal Intentionality?',
    options: [
      'Identical external reference to the exact same physical apple in New York.',
      'No intentional content whatsoever—only meaningless sensory flashes.',
      'Identical Darwinian evolutionary history.',
      'Identical *narrow* phenomenal truth-conditions (experientially presenting a world of physical objects and kinds satisfying certain phenomenal-causal roles), even though wide external referents may differ or fail to exist.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Horgan & Tienson argue phenomenology is inherently world-directed: your envatted duplicate doesn’t merely experience raw colored blobs; it experiences *an apparent apple on a table*, fixing **narrow phenomenal truth-conditions** ("being such-and-such a kind of worldly object appearing thus") prior to external Twin-Earth reference.',
    teachingTakeaway:
      'PIT grants BIVs full narrow intentional truth-conditions ("how the world would have to be to match my experience"), even when deceived.',
    distractorAnalysis: {
      0: {
        trapName: 'Wide Reference Confusion',
        whyTempting: 'Apples look the same.',
        refutation: 'An envatted brain has no causal contact with a specific New York apple, so *wide* singular reference fails.',
      },
      1: {
        trapName: 'Sense-Datum Reduction',
        whyTempting: 'Classical empiricism treated qualia as raw non-intentional patches.',
        refutation: 'Horgan & Tienson’s whole point is that phenomenology is *intrinsically intentional*, never raw non-intentional paint.',
      },
      2: {
        trapName: 'Historical Error',
        whyTempting: 'Both twins are identical.',
        refutation: 'A vat-grown brain need not share evolutionary history.',
      },
    },
  },
  {
    id: 'q085',
    number: 85,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Baker’s Critique of Dennett & Eliminativism',
    sourceAnchor: 'Lynne Rudder Baker, Saving Belief (1987)',
    stem: 'What is Lynne Rudder Baker’s "Cognitive Suicide" objection against positions (like pure eliminativism or hyper-instrumentalism) that deny intentional beliefs are genuinely real?',
    options: [
      'That arguing *against* the reality of beliefs presupposes that the theorist *believes* her premises, intends to persuade readers, and treats arguments as *about* something—making anti-realism about intentionality self-refuting.',
      'That eliminating belief talk causes immediate cardiac arrest.',
      'That Dennett’s Intentional Stance requires reading minds telepathically.',
      'That Fodorian Mentalese is written in ancient Greek.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Baker (1987) argues that rationality, assertion, evidence, and truth-directed argument are all essentially *intentional* notions: if someone sincerely asserts "There are no beliefs or intentional contents," the very act of asserting and defending that thesis presupposes the intentionality it denies.',
    teachingTakeaway:
      'Denying intentionality while expecting others to *understand* and *believe* your argument commits pragmatic self-refutation ("cognitive suicide").',
    distractorAnalysis: {
      1: {
        trapName: 'Literalism Error',
        whyTempting: 'Misreads "suicide".',
        refutation: 'It is *epistemic/pragmatic* self-refutation, not biological.',
      },
      2: {
        trapName: 'Telepathy Fabrication',
        whyTempting: 'Mentions mindreading.',
        refutation: 'Dennett’s stance relies entirely on public behavior and rationality.',
      },
      3: {
        trapName: 'Mentalese Caricature',
        whyTempting: 'Jokes about Language of Thought.',
        refutation: 'Mentalese is an abstract internal computational code, not a natural human language.',
      },
    },
  },
  {
    id: 'q086',
    number: 86,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Anscombe’s Detective vs. Shopper Analogy',
    sourceAnchor: 'G.E.M. Anscombe, Intention (1957), §32',
    stem: 'In Anscombe’s famous grocery store parable, both a shopper and a tracking detective carry identical lists (`butter, eggs, apples`). What reveals their opposite Directions of Fit?',
    options: [
      'The shopper puts apples in the cart when the list says "apples".',
      'The detective refuses to pay for groceries.',
      'If the cart contains margarine instead of butter, the *shopper* blames the cart and swaps the item (world-to-list fit), whereas the *detective* blames his list and erases "butter" to write "margarine" (list-to-world fit).',
      'Both the shopper and the detective revise their lists when a mismatch occurs.',
    ],
    correctIndex: 2,
    correctExplanation:
      'When reality and representation diverge, *who gets corrected*? The detective’s list is an *assertion/belief* (fix the list to fit the cart = mind-to-world); the shopper’s list is an *intention/desire* (fix the cart to fit the list = world-to-mind).',
    teachingTakeaway:
      'Correction test for Direction of Fit: Fix the *word/mind* (detective/belief) vs. Fix the *cart/world* (shopper/desire).',
    distractorAnalysis: {
      0: {
        trapName: 'Success Case Ambiguity',
        whyTempting: 'Shows matching.',
        refutation: 'When list and cart *already match*, both look identical—only a **mismatch** exposes Direction of Fit!',
      },
      1: {
        trapName: 'Irrelevant Detail',
        whyTempting: 'Detective isn’t buying.',
        refutation: 'Payment doesn’t explain the semantic mismatch rule.',
      },
      3: {
        trapName: 'Symmetric Collapse',
        whyTempting: 'Simplifies both roles.',
        refutation: 'If the shopper changed his list every time he grabbed the wrong item, the list wouldn’t guide his shopping!',
      },
    },
  },
  {
    id: 'q087',
    number: 87,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle’s Causal Self-Referentiality: Veridical Hallucination',
    sourceAnchor: 'John Searle, Intentionality (1983), Ch. 2',
    stem: 'Suppose Maya has a brain-stimulated hallucination of a red sports car in front of her—and purely by coincidence, a red sports car is parked right there in front of her closed eyes. How does Searle explain why her visual experience is NOT veridical perception?',
    options: [
      'Because hallucinations never have phenomenal colors.',
      'Because Maya lacks the word "car" in English.',
      'Because visual experiences have world-to-mind direction of fit.',
      'Because the condition of satisfaction of a visual experience requires *that the red sports car itself causes this very visual experience* (causal self-referentiality), which fails in a coincidental brain stimulation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Searle builds causal self-referentiality directly into perceptual content: visual experience doesn’t merely represent `There is a red car`; it represents `There is a red car causing THIS visual experience`. When an electrode rather than the parked car causes the experience, the conditions of satisfaction fail!',
    teachingTakeaway:
      'Veridical perception ≠ mere match between image and world; the external object must *cause this very experience*.',
    distractorAnalysis: {
      0: {
        trapName: 'Phenomenal Denial',
        whyTempting: 'Hallucinations are unreal.',
        refutation: 'Hallucinations can be phenotypically vivid and indistinguishable from real vision.',
      },
      1: {
        trapName: 'Linguistic Requirement Error',
        whyTempting: 'Links vision to language.',
        refutation: 'Pre-linguistic infants and animals perceive visually without English vocabulary.',
      },
      2: {
        trapName: 'Direction-of-Fit Error',
        whyTempting: 'Confuses perception with intention.',
        refutation: 'Perception has *mind-to-world* direction of fit (with *world-to-mind causal direction*!).',
      },
    },
  },
  {
    id: 'q088',
    number: 88,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle’s Direction of Fit vs. Direction of Causation',
    sourceAnchor: 'John Searle, Intentionality (1983), Ch. 2–3',
    stem: 'In Searle’s framework, how do *Direction of Fit* and *Direction of Causation* relate in **visual perception** versus **intention-in-action**?',
    options: [
      'In both perception and intention, Direction of Fit and Direction of Causation point in the *same* direction.',
      'Intention has mind-to-world Fit and world-to-mind Causation.',
      'Perception has zero causation.',
      'They run in *opposite* directions: perception has mind-to-world Direction of Fit (`mind conforms to world`) via world-to-mind Causation (`world causes experience`), whereas intention has world-to-mind Fit via mind-to-world Causation (`intention causes movement`).',
    ],
    correctIndex: 3,
    correctExplanation:
      'A classic Searlean symmetry! In **perception**, the *world* causes the *experience* (`world → mind` causation) so that the *experience* matches the *world* (`mind → world` fit). In **intention**, the *intention* causes the *action* (`mind → world` causation) so that the *world* comes to match the *intention* (`world → mind` fit).',
    teachingTakeaway:
      'Fit and Causation are ALWAYS arrows pointing in *opposite* directions between Mind and World!',
    distractorAnalysis: {
      0: {
        trapName: 'Arrow Alignment Trap',
        whyTempting: 'Sounds neat and symmetric.',
        refutation: 'In perception, the world *causes* the mind to update so the mind *fits* the world—arrows are opposite!',
      },
      1: {
        trapName: 'Complete Inversion',
        whyTempting: 'Swaps intention with perception.',
        refutation: 'That accurately describes perception, not intention.',
      },
      2: {
        trapName: 'Acausal Perception',
        whyTempting: 'Beliefs don’t require causation by their object.',
        refutation: 'Unlike general beliefs, perception requires causal impact by its object.',
      },
    },
  },
  {
    id: 'q089',
    number: 89,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Strawson’s French-Understanding Thought Experiment',
    sourceAnchor: 'Galen Strawson, Mental Reality (1994), pp. 5–6',
    stem: 'Why does Galen Strawson compare Jacques (a fluent French speaker) and Jack (an English speaker who knows no French) listening to the exact same spoken French radio broadcast?',
    options: [
      'To argue that because Jacques’s conscious experience differs dramatically from Jack’s despite identical acoustic inputs, *understanding* has a real phenomenal character (cognitive/understanding phenomenology).',
      'To prove that French speakers have different auditory hair cells in their cochlea.',
      'To show that spoken language carries zero meaning.',
      'To defend Rylean behaviorism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both Jacques and Jack hear the identical physical soundwaves, yet there is an undeniable difference in *what it is like* for Jacques (who hears meaningful sentences) versus Jack (who hears rhythmic noise). Strawson (1994) uses this to argue for *understanding-experience* (cognitive phenomenology).',
    teachingTakeaway:
      'Identical acoustics, starkly different conscious experience = understanding phenomenology.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Fabrication',
        whyTempting: 'Mentions hearing.',
        refutation: 'Both have identical healthy human ears.',
      },
      2: {
        trapName: 'Nihilist Misreading',
        whyTempting: 'Jack hears noise.',
        refutation: 'Strawson’s point is that *meaningful understanding* is phenomenally real for Jacques!',
      },
      3: {
        trapName: 'Behaviorist Opposite',
        whyTempting: 'Both might sit silently.',
        refutation: 'While sitting silently with identical overt behavior, their *inner phenomenology* differs—directly opposing behaviorism.',
      },
    },
  },
  {
    id: 'q090',
    number: 90,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Sensory-Conservative Replies to Cognitive Phenomenology',
    sourceAnchor: 'Jesse Prinz (2011); Michael Tye & Briggs Wright (2011)',
    stem: 'How do phenomenal conservatives (like Jesse Prinz and Michael Tye) resist Strawson and Pitt’s arguments for irreducible cognitive phenomenology?',
    options: [
      'They deny that conscious perception exists.',
      'They concede non-sensory cognitive qualia exist, yet call them dualist.',
      'They argue that every felt difference between Jacques and Jack—or between ambiguous readings—consists entirely of *associated sensory imagery*, phonological stress contours, bodily/affective feelings, and attentional chunking rather than proprietary non-sensory thought qualia.',
      'They claim nobody can distinguish their own thoughts consciously.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Prinz and Tye defend *Sensory Conservatism*: when you grasp `"Flying planes can be dangerous"` one way vs. another, your inner speech places prosodic stress differently and flashes distinct visual/motor imagery or emotional tension. Once you strip away sensory and affective phenomenology, conservatives argue zero non-sensory thought-feel remains.',
    teachingTakeaway:
      'Conservative Counter-Move: Acoustic chunking + inner imagery + affective valence explain the "click of understanding" without non-sensory qualia.',
    distractorAnalysis: {
      0: {
        trapName: 'Illusionist Overreach',
        whyTempting: 'Denies consciousness.',
        refutation: 'Prinz and Tye are realists about *sensory* phenomenology.',
      },
      1: {
        trapName: 'Concession Trap',
        whyTempting: 'Dualists could agree.',
        refutation: 'Sensory conservatives *deny* non-sensory cognitive qualia exist at all.',
      },
      3: {
        trapName: 'Self-Knowledge Denial',
        whyTempting: 'Targets Pitt’s epistemic premise.',
        refutation: 'They accept we know our thoughts, arguing that knowledge is subpersonally mediated or imagery-cued rather than via non-sensory qualia.',
      },
    },
  },
  {
    id: 'q091',
    number: 91,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle’s Connection Principle vs. Chomsky’s Competence',
    sourceAnchor: 'John Searle, The Rediscovery of the Mind (1992), Ch. 7',
    stem: 'Why does Searle’s Connection Principle directly clash with Noam Chomsky’s claim that speakers possess unconscious intentional knowledge of deep Universal Grammar principles?',
    options: [
      'Because Chomsky claims speakers can consciously recite Universal Grammar rules at birth.',
      'Because Searle denies humans speak grammatical sentences.',
      'Because Chomsky adopts Dennett’s Intentional Stance.',
      'Because Searle insists genuinely intentional mental rules must be *in principle accessible to consciousness* (possessing aspectual shape), whereas Universal Grammar rules are *in principle inaccessible* to first-person introspection—making them, on Searle’s view, mere non-intentional brain hardware.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Cognitive science routinely posits *subpersonal, permanently inaccessible* intentional rules (Chomsky’s UG, Marr’s zero-crossings). Searle’s Connection Principle asserts that whatever is *in principle* inaccessible to consciousness lacks aspectual shape and therefore operates strictly as *non-intentional neurophysiological causation* ("as-if" rule-following).',
    teachingTakeaway:
      'Chomsky/Marr: Subpersonal rules are genuinely representational without consciousness. Searle: No potential consciousness → no aspectual shape → pure hardware!',
    distractorAnalysis: {
      0: {
        trapName: 'Chomsky Inversion',
        whyTempting: 'Chomsky defends innate grammar.',
        refutation: 'Chomsky explicitly characterizes UG as *tacit and inaccessible* to conscious reflection.',
      },
      1: {
        trapName: 'Absurd Denial',
        whyTempting: 'Searle critiques Chomsky.',
        refutation: 'Searle agrees humans speak grammatically—he disputes calling the subpersonal syntax mechanism *intentional mental representation*.',
      },
      2: {
        trapName: 'Framework Mismatch',
        whyTempting: 'Pairs two anti-Searlean thinkers.',
        refutation: 'Chomsky is an internalist mental realist, not a Dennettian stance-instrumentalist.',
      },
    },
  },
  {
    id: 'q092',
    number: 92,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Relational vs. Adverbial / Content Theories of Thinking',
    sourceAnchor: 'Roderick Chisholm (1957); Tim Crane (2013)',
    stem: 'Why does thinking about a golden mountain create an ontological puzzle if we assume "S thinks about X" works like a standard two-place relation `R(S, X)`?',
    options: [
      'Because a standard two-place relation can only hold if *both* relata exist—which would bizarrely force a non-existent golden mountain to exist in order for anyone to think about it!',
      'Because mountains cannot be gold chemically.',
      'Because relations can never hold between minds and inanimate objects.',
      'Because "S thinks about X" has three grammatical subjects.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every genuine extensional relation (`A is taller than B`, `A touches B`) implies both `A` and `B` exist. Treating `"Sam thinks about Pegasus"` as a genuine relation to Pegasus either forces Meinongian existence on Pegasus or renders the sentence false—prompting Brentano’s immanent inexistence, Twardowski’s content/object split, or adverbial/representationalist theories.',
    teachingTakeaway:
      'If `ThinksOf(S, Pegasus)` were an ordinary relation, Pegasus would have to exist! Intentionality breaks standard relational logic.',
    distractorAnalysis: {
      1: {
        trapName: 'Geological Literalism',
        whyTempting: 'Golden mountains are geologically implausible.',
        refutation: 'The logical puzzle applies identically to *wooden* unicorns or *square* circles.',
      },
      2: {
        trapName: 'Animism Fabrication',
        whyTempting: 'Focuses on minds vs. matter.',
        refutation: 'You stand in countless physical relations to inanimate rocks (weighing more than, standing on).',
      },
      3: {
        trapName: 'Syntactic Error',
        whyTempting: 'Uses logic terms.',
        refutation: '"S thinks about X" is grammatically two-place (subject + object).',
      },
    },
  },
  {
    id: 'q093',
    number: 93,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Functional Roles of Attitude Boxes in RTM',
    sourceAnchor: 'Jerry Fodor, Psychosemantics (1987); Stephen Stich (1983)',
    stem: 'In Fodor’s "boxology" model of the Representational Theory of Mind, what differentiates *believing that there is ice cream in the freezer* from *desiring that there is ice cream in the freezer*?',
    options: [
      'The internal Mentalese sentence inside each state is spelled completely differently.',
      'Only the desire state has semantic truth/satisfaction conditions.',
      'The *same* Mentalese sentence `[ICE-CREAM IN FREEZER]` stands in different *computational/functional relations*—sitting in the Belief Box (updated by perception, driving inference) vs. the Desire Box (motivating motor plans to make it true).',
      'Beliefs reside in the left hemisphere while desires reside strictly in the cerebellum.',
    ],
    correctIndex: 2,
    correctExplanation:
      'RTM cleanly factors attitudes into **Content** (the Mentalese representation `[P]`) and **Attitude Mode** (which functional subsystem—"Belief Box" vs. "Desire Box"—holds `[P]`). The exact same mental sentence can sit in your Belief Box, Desire Box, or Fear Box, producing distinct causal roles.',
    teachingTakeaway:
      'Same Mentalese token `[P]`, different functional Box → explains how you can fear, hope, or believe the exact same proposition.',
    distractorAnalysis: {
      0: {
        trapName: 'Content Confusion',
        whyTempting: 'They feel very different.',
        refutation: 'By hypothesis, the propositional content (`that P`) is identical across believing P, fearing P, and hoping P.',
      },
      1: {
        trapName: 'Asymmetric Semantics',
        whyTempting: 'Desires aren’t "true" or "false".',
        refutation: 'Desires still have *satisfaction/fulfillment* conditions determined by the same semantic content `[P]`.',
      },
      3: {
        trapName: 'Crude Phrenology',
        whyTempting: 'Neuro-localization trap.',
        refutation: 'RTM is a *functional-computational* architecture, not a cerebellar localization thesis.',
      },
    },
  },
  {
    id: 'q094',
    number: 94,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mendelovici’s Eliminativism About Non-Phenomenal Content',
    sourceAnchor: 'Angela Mendelovici, The Phenomenal Basis of Intentionality (2018), Ch. 7–8',
    stem: 'How does Angela Mendelovici’s *Strong* Phenomenal Intentionality Theory handle alleged subpersonal or permanently unconscious mental representations (like edge-detection algorithms in early visual cortex)?',
    options: [
      'By declaring that early visual neurons possess rich conscious feelings of edges.',
      'By merging Strong PIT with Fodor’s Asymmetric Causal Dependence.',
      'By embracing behaviorism.',
      'By adopting *anti-realism / eliminativism* (or mere derived/instrumental usefulness) regarding genuinely unconscious original intentionality—holding that subpersonal brain states only carry *derived* or heuristic representational labels, not genuine intrinsic intentionality.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Mendelovici bites a bold bullet for Strong PIT: because tracking theories fail to fix determinate aspectual content, genuinely unconscious states (standing beliefs, early V1 edge filters) lack *intrinsic/original* intentionality—at most functioning as dispositions to trigger conscious phenomenal thoughts or helpful *derived/fictional* scientific posits.',
    teachingTakeaway:
      'Strong PIT’s bold trade-off: Save intrinsic aspectual intentionality inside consciousness by demoting subpersonal/unconscious "representations" to dispositions or useful fictions.',
    distractorAnalysis: {
      0: {
        trapName: 'Pan-Phenomenal V1 Trap',
        whyTempting: 'Matches Strong PIT’s "only consciousness is intentional" rule in reverse.',
        refutation: 'Mendelovici accepts empirical cognitive science that early V1 edge-filters are unconscious.',
      },
      1: {
        trapName: 'Incompatible Pairing',
        whyTempting: 'Both are big names in intentionality.',
        refutation: 'Mendelovici explicitly argues *against* Fodorian tracking/causal-dependence theories.',
      },
      2: {
        trapName: 'Radical Behaviorism',
        whyTempting: 'Both eliminate inner unconscious representations.',
        refutation: 'Behaviorists eliminate conscious experience too, whereas Mendelovici centers everything on phenomenal consciousness.',
      },
    },
  },
  {
    id: 'q095',
    number: 95,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Dennett’s "Robots Made of Robots" Critique of Searle',
    sourceAnchor: 'Daniel Dennett, "Evolution, Error, and Intentionality" (1987); Darwin’s Dangerous Idea (1995)',
    stem: 'How does Daniel Dennett attack John Searle’s sharp dichotomy between *original* (human brain) intentionality and *derived* (artifact/computer) intentionality?',
    options: [
      'By claiming human brains are literally built out of silicon chips.',
      'By adopting Phenomenal Intentionality Theory.',
      'By proving Brentano’s Thesis using modal logic.',
      'By arguing via the "Robots Made of Robots" thought experiment that human minds are themselves products of blind Darwinian natural selection—making our intentionality just as *derived* from Mother Nature’s evolutionary design as a robot’s is from human engineers.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Searle treats human neurons as magically possessing intrinsic original intentionality while dismissing engineered artifacts as merely derived. Dennett responds that every neuron is itself a mindless biochemical "robot" organized by blind selection—so if artifacts inherit derived intentionality from their designers, humans inherit theirs from evolution, dissolving any absolute original/derived metaphysical wall.',
    teachingTakeaway:
      'Dennett’s inversion: Either *nothing* has Searlean ungrounded "original" intentionality, or *derived* intentionality goes all the way up from Mother Nature!',
    distractorAnalysis: {
      0: {
        trapName: 'Material Fabrication',
        whyTempting: 'Talks about robots.',
        refutation: 'Dennett’s "robots" are metaphorical for mindless biological macromolecules and neurons.',
      },
      1: {
        trapName: 'Opposite Theory',
        whyTempting: 'PIT opposes Dennett.',
        refutation: 'Dennett is a fierce critic of phenomenal/intrinsic intentionality.',
      },
      2: {
        trapName: 'Wrong Proponent',
        whyTempting: 'Modal logic is intensional.',
        refutation: 'Dennett never defends Brentanian irreducibility via modal logic.',
      },
    },
  },
  {
    id: 'q096',
    number: 96,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Dennett’s Conway’s Game of Life Analogy',
    sourceAnchor: 'Daniel Dennett, "Real Patterns" (1991)',
    stem: 'In "Real Patterns" (1991), what does the *glider* pattern in Conway’s Game of Life illustrate about human beliefs and desires?',
    options: [
      'That gliders have phenomenal consciousness.',
      'That physical laws break down when macro-patterns appear.',
      'That a macro-level pattern can be objectively real and indispensable for efficient prediction ("moving southeast") even though at the lowest micro-level there are only pixels flipping black and white—just like beliefs at the Intentional Stance.',
      'That beliefs must be localized in a single neuron.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Conway’s Life has zero built-in physics of "gliders" or "eaters"—only local cell-flipping rules. Yet an observer who tracks *gliders* compresses future prediction dramatically over bit-maps, proving macro-patterns are **real, objective data-compressions** without needing dedicated micro-tokens.',
    teachingTakeaway:
      'Glider = Dennett’s visual proof of *mild realism*: higher-level patterns are real because they compress prediction over micro-noise.',
    distractorAnalysis: {
      0: {
        trapName: 'Panpsychist Misreading',
        whyTempting: 'Mentions consciousness.',
        refutation: 'Gliders are purely mathematical cellular automata, not conscious.',
      },
      1: {
        trapName: 'Emergent Law-Breaking',
        whyTempting: 'Strong emergence views claim macro-laws override micro-laws.',
        refutation: 'Glider motion supervenes 100% deterministically on pixel rules without breaking anything.',
      },
      3: {
        trapName: 'Grandmother-Neuron Literalism',
        whyTempting: 'Contrasts with Fodor.',
        refutation: 'Gliders show the exact *opposite*: macro-patterns span changing sets of micro-cells dynamically!',
      },
    },
  },
  {
    id: 'q097',
    number: 97,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Othello-GPT & World-Models in Intentionality Debates',
    sourceAnchor: 'Kenneth Li et al. (2023); Raphaël Millière & Cameron Buckner (2024)',
    stem: 'Why have mechanistic interpretability findings like *Othello-GPT* (a transformer trained solely on move-transcript tokens yet developing linear internal representations of the 8×8 board state) energized philosophy of intentionality?',
    options: [
      'Because they prove transformers feel emotional disappointment when losing Othello.',
      'Because they prove Quine’s flight from intension is mathematically impossible.',
      'Because Othello-GPT was programmed by hand with Searlean original intentionality.',
      'Because they show that even next-token prediction over pure symbol sequences can induce *causally active internal structural representations* (countering naive claims that autoregressive LMs are strictly lookup tables), while leaving open whether those representations achieve *distal world-grounding* without external feedback.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Probing and activation-interventions on Othello-GPT revealed linear internal representations of board squares ("mine vs. yours") that causally control legal move generation—refuting simple "stochastic parrot lookup" caricatures while sharpening the exact philosophical question: does an internal *structural model* of move transcripts suffice for *semantic world-grounding* (Millière & Buckner 2024)?',
    teachingTakeaway:
      'Othello-GPT proves next-token models can learn *causal world-models* internally; whether that counts as *world-grounded intentionality* remains the live frontier!',
    distractorAnalysis: {
      0: {
        trapName: 'Sentience Leap',
        whyTempting: 'Conflates world-modeling with emotion.',
        refutation: 'Board-state probes test structural representation, not phenomenal emotion.',
      },
      1: {
        trapName: 'Quine Non-Sequitur',
        whyTempting: 'Uses logic jargon.',
        refutation: 'Othello-GPT does not refute Quine’s extensionalism.',
      },
      2: {
        trapName: 'Hard-Coded Misconception',
        whyTempting: 'Classical AI hard-coded board rules.',
        refutation: 'Othello-GPT was trained purely on text move histories without hard-coded board rules.',
      },
    },
  },
  {
    id: 'q098',
    number: 98,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Brentano vs. Searle on Physical Intentionality',
    sourceAnchor: 'Brentano (1874); Searle (1983)',
    stem: 'Which of the following is a paradigm example of *derived* intentionality according to John Searle?',
    options: [
      'A feeling of sharp hunger before lunch.',
      'A river carving a canyon downhill.',
      'A conscious belief that it is snowing outside.',
      'A printed highway sign reading `"EXIT 42 — 1 MILE"` whose meaning depends on English conventions.',
    ],
    correctIndex: 3,
    correctExplanation:
      'A highway sign’s paint has no intrinsic mental directedness; it represents an upcoming exit solely because human minds assign linguistic conventions to it (*derived intentionality*). Hunger and snow-beliefs are *original*; the river is non-intentional (or *as-if* if metaphorized).',
    teachingTakeaway:
      'Signs, maps, books, and unmodified code = *derived*; Conscious attitudes = *original*; Rivers/thermostat metaphors = *as-if*.',
    distractorAnalysis: {
      0: {
        trapName: 'Bodily Sensation Confusion',
        whyTempting: 'Hunger isn’t a propositional sentence.',
        refutation: 'For Searle, conscious thirst and hunger involve intrinsic biological intentionality (desire to eat/drink).',
      },
      1: {
        trapName: 'As-If / Non-Intentional',
        whyTempting: 'Natural physical process.',
        refutation: 'A river lacks even derived intentionality.',
      },
      2: {
        trapName: 'Original Intentionality',
        whyTempting: 'Explicit attitude.',
        refutation: 'Conscious beliefs possess *original* intentionality.',
      },
    },
  },
  {
    id: 'q099',
    number: 99,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Indeterminacy of Translation & Intentionality (Quine)',
    sourceAnchor: 'W.V.O. Quine, Word and Object (1960), Ch. 2 ("Gavagai")',
    stem: 'How does Quine’s famous "Gavagai" indeterminacy-of-translation argument reinforce his skepticism toward determinate mental propositions and intentional realism?',
    options: [
      'Because all behavioral and stimulus evidence leaves translation permanently underdetermined between *"rabbit"*, *"undetached rabbit-part"*, and *"rabbit-stage"*, Quine concludes there is no objective "fact of the matter" about determinate mental meanings inside the head either.',
      'It proves every alien tribe speaks secret Latin.',
      'It establishes Putnam’s Twin Earth externalism.',
      'It proves Brentano’s Thesis is analytically true.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *Word and Object* (§15), Quine’s radical translator observes a native shout `"Gavagai!"` when a rabbit runs past. Since *rabbit*, *undetached rabbit part*, and *temporal rabbit-stage* share identical behavioral stimulus conditions, Quine argues determinate meaning and mental propositions are illusory ("inscrutability of reference").',
    teachingTakeaway:
      'Quine’s *Gavagai*: Behavioral parity between *rabbit* and *undetached rabbit-part* → no objective, determinate "meaning" behind speech.',
    distractorAnalysis: {
      1: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Externalist Mix-Up',
        whyTempting: 'Both involve rabbits/water in external scenes.',
        refutation: 'Putnam assumes there *is* a determinate referent (H₂O vs. XYZ); Quine challenges determinate reference itself!',
      },
      3: {
        trapName: 'Brentano Inversion',
        whyTempting: 'Both discuss intentionality.',
        refutation: 'Quine uses *Gavagai* to undermine mentalistic intentionality, not validate Brentano.',
      },
    },
  },
  {
    id: 'q100',
    number: 100,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'De Se Intentionality (Perry & Lewis)',
    sourceAnchor: 'John Perry, "The Problem of the Essential Indexical" (1979); David Lewis (1979)',
    stem: 'Why does John Perry’s "messy shopper" scenario (discovering *"I am making a mess"* after realizing the trail of sugar comes from his own torn bag) show that *de se* first-person attitudes cannot reduce to impersonal third-person propositions?',
    options: [
      'Because supermarkets lack mirrors.',
      'Because beliefs about sugar have world-to-mind direction of fit.',
      'Because "I" is always a rigid proper name referring to everyone in the store.',
      'Because Perry could know every third-person fact (`John Perry’s bag is torn`, `The tall man in mirror A is spilling sugar`) and still not reorganize his cart until he forms the irreducibly *indexical/de se* belief `"I am making a mess"`.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Even if an amnesiac shopper knows every objective third-person fact (`"John Perry is spilling sugar"`), he won’t stop pushing his cart until he grasps `"I am John Perry"` / `"I am spilling sugar"`. Perry (1979) proved *essential indexicality* (`I`, `now`, `here`) is indispensable for action explanation—motivating Lewis’s *self-ascription of properties* and Kaplan’s *character/mode of presentation*.',
    teachingTakeaway:
      'Essential Indexical (`De Se`): Knowing `"N.N. is in danger"` doesn’t move you to duck until you think `"I am in danger right now!"`',
    distractorAnalysis: {
      0: {
        trapName: 'Prop Detail Error',
        whyTempting: 'Perry literally uses a convex supermarket mirror in the story!',
        refutation: 'The shopper *sees* himself in the mirror—he just doesn’t realize the reflected shopper is *himself* at first.',
      },
      1: {
        trapName: 'Direction-of-Fit Error',
        whyTempting: 'Refers to action.',
        refutation: 'Believing you are spilling sugar is still a *mind-to-world* belief (which motivates a *desire* to stop).',
      },
      2: {
        trapName: 'Indexical Failure',
        whyTempting: '"I" is an indexical.',
        refutation: '"I" picks out the current speaker/thinker uniquely, never everyone in the store.',
      },
    },
  },
  {
    id: 'q101',
    number: 101,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Brentano vs. Searle on Pain & Bodily Sensations',
    sourceAnchor: 'Franz Brentano (1874); Tim Crane (1998); Michael Tye (1995)',
    stem: 'How do *intentionalist* (representationalist) theories of pain defend Brentano’s Thesis against the claim that a throbbing headache is non-intentional?',
    options: [
      'By claiming headaches have no conscious phenomenal quality.',
      'By declaring that pains exist externally inside aspirin bottles.',
      'By reducing headaches exclusively to spoken complaints.',
      'By arguing that a pain experience represents a bodily location as undergoing tissue damage or disturbance—making pain a *directed*, representational state rather than raw undirected feeling.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Representationalists (Tye, Harman, Crane) defend Brentano’s Thesis for sensations by pointing out that pains are *localized*: a toothache isn’t an abstract unlocated ache—it represents *that your tooth is damaged/disturbed* (which explains phantom-limb pain as sensory misrepresentation!).',
    teachingTakeaway:
      'Phantom-limb pain = key evidence that pain has *intentional content* (representing damage in a missing limb = misrepresentation).',
    distractorAnalysis: {
      0: {
        trapName: 'Illusionist Denial',
        whyTempting: 'Eliminates pain.',
        refutation: 'Intentionalists fully affirm pain feels awful—they argue its feeling *just is* its representational content.',
      },
      1: {
        trapName: 'Absurd Externalism',
        whyTempting: 'Play on external objects.',
        refutation: 'Pain represents *the subject’s own body*, not external medicine.',
      },
      2: {
        trapName: 'Behaviorist Reduction',
        whyTempting: 'Wittgenstein/Ryle emphasize pain-behavior.',
        refutation: 'Intentionalism explains inner pain phenomenology via bodily representation, not merely vocal complaints.',
      },
    },
  },
  {
    id: 'q102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Chisholm’s Sentences vs. Brentano’s Psychological Thesis',
    sourceAnchor: 'Roderick Chisholm (1957), Ch. 11; John Searle (1983)',
    stem: 'Why does John Searle caution against defining mental intentionality strictly through Chisholm’s *linguistic* tests (like referential opacity)?',
    options: [
      'Because Chisholm forgot to include belief sentences.',
      'Because *salva veritate* substitution never fails anywhere in English.',
      'Because natural languages lack attitude verbs.',
      'Because *de dicto* opacity is a feature of *reports about* intentional states rather than the intentional states themselves—and some genuine mental states (e.g., *de re* visual contact) can be reported transparently.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Searle distinguishes *intensionality-with-an-s* (a logical property of linguistic *reports* about states) from *intentionality-with-a-t* (a real feature of mental states themselves). Even an extensional report like `"John sees the man in front of him"` describes a genuine intentional visual experience!',
    teachingTakeaway:
      'Opacity tracks *how we report* an attitude (*de dicto* vs. *de re*), whereas intentionality is the *mental state’s own directedness*.',
    distractorAnalysis: {
      0: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'Chisholm built his criteria squarely around belief and desire reports.',
      },
      1: {
        trapName: 'Extensionalist Falsehood',
        whyTempting: 'Math is extensional.',
        refutation: 'Substitution fails routinely in belief, modal, and quotation contexts.',
      },
      2: {
        trapName: 'Linguistic Absurdity',
        whyTempting: 'None.',
        refutation: 'English is packed with attitude verbs.',
      },
    },
  },
  {
    id: 'q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Quine’s Ontological Desert & Eliminativism',
    sourceAnchor: 'W.V.O. Quine, Word and Object (1960), §45',
    stem: 'What did Quine mean by calling intentional belief attribution an "essentially dramatic idiom" rather than part of canonical scientific notation?',
    options: [
      'That beliefs only occur inside stage plays.',
      'That attributing beliefs involves projecting ourselves empathetically into another speaker’s standpoint—practically indispensable in daily life, yet unsuited for extensional physical science ("the double standard").',
      'That dramatic actors possess more propositional attitudes than scientists.',
      'That propositional attitudes are strictly identical to particle physics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Word and Object*, Quine acknowledged that we cannot practically abandon intentional belief-desire talk in daily affairs, yet argued that because it relies on empathetic projection ("putting oneself in the speaker’s shoes") without sharp extensional identity conditions, serious scientific ontology should maintain a "double standard" and exclude it.',
    teachingTakeaway:
      'Quine’s "Double Standard": Keep intentional talk for practical drama/daily life; purge it from austere scientific ontology.',
    distractorAnalysis: {
      0: {
        trapName: 'Literalism Error',
        whyTempting: 'Misreads "dramatic".',
        refutation: 'Quine uses "dramatic" metaphorically for empathetic perspective-taking.',
      },
      2: {
        trapName: 'Quantitative Absurdity',
        whyTempting: 'Play on "dramatic".',
        refutation: 'Irrelevant to Quine’s ontological thesis.',
      },
      3: {
        trapName: 'Type-Identity Confusion',
        whyTempting: 'Quine is a physicalist.',
        refutation: 'Quine’s whole point is that intentional idioms *cannot* be cleanly reduced to physics.',
      },
    },
  },
  {
    id: 'q104',
    number: 104,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Propositional Attitude Taxonomy (Cognitive vs. Conative)',
    sourceAnchor: 'John Searle (1983); Jerry Fodor (1987)',
    stem: 'Which group contains ONLY mental states with *mind-to-world* direction of fit?',
    options: [
      'Desire, intention, and vow.',
      'Command, wish, and promise.',
      'Belief, visual perception, and episodic memory.',
      'Gratitude, regret, and apology.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Beliefs, perceptions, and memories aim to accurately represent how the world *is* (or was): if they mismatch reality, the *mind* is mistaken (mind-to-world fit). Desires, intentions, commands, and promises aim to get the world to match them (world-to-mind fit); gratitude and regret presuppose truth (null fit).',
    teachingTakeaway:
      'Belief/Perception/Memory = mind-to-world; Desire/Intention/Promise = world-to-mind; Regret/Gladness = null.',
    distractorAnalysis: {
      0: {
        trapName: 'Conative Set',
        whyTempting: 'All are major intentional states.',
        refutation: 'Desires, intentions, and vows all have *world-to-mind* direction of fit.',
      },
      1: {
        trapName: 'Directive/Commissive Set',
        whyTempting: 'Speech-act categories.',
        refutation: 'Commands, wishes, and promises all aim for the *world* to change.',
      },
      3: {
        trapName: 'Null Direction Set',
        whyTempting: 'Expressives presuppose facts.',
        refutation: 'Searle assigns expressive states like gratitude and regret the *null* direction of fit.',
      },
    },
  },
  {
    id: 'q105',
    number: 105,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Fodor’s Syntactic Theory of Mind vs. RTM',
    sourceAnchor: 'Stephen Stich, From Folk Psychology to Cognitive Science (1983); Jerry Fodor (1987)',
    stem: 'How does Stephen Stich’s *Syntactic Theory of Mind (STM)* differ from Jerry Fodor’s *Representational Theory of Mind (RTM)* regarding propositional attitudes?',
    options: [
      'Stich denies mental states have any physical syntactic form.',
      'Fodor rejects Mentalese syntax.',
      'Stich proposes cognitive science should classify mental states *purely by syntactic form and causal-inferential transitions*, stripping away semantic truth-conditions and folk-psychological content, whereas Fodor insists semantic content must remain real.',
      'Both theorists hold that syntax automatically generates phenomenal consciousness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Stich (1983) pushed Fodor’s *Methodological Solipsism* to its radical limit: since computers and brains only compute *syntax*, scientific cognitive psychology should drop vague folk-semantic notions ("belief that water is wet") completely—a semi-eliminativism Fodor rejected in *Psychosemantics* (1987) because intentional laws require real semantic content!',
    teachingTakeaway:
      'Stich’s STM = Mentalese *without* semantics (syntax only); Fodor’s RTM = Mentalese *with* naturalized semantics.',
    distractorAnalysis: {
      0: {
        trapName: 'Complete Reversal',
        whyTempting: 'Pairs Stich with syntax.',
        refutation: 'Stich’s theory is literally named the *Syntactic* Theory of Mind!',
      },
      1: {
        trapName: 'Fodor Inversion',
        whyTempting: 'Fodor also cares about semantics.',
        refutation: 'Fodor championed Mentalese syntax in *The Language of Thought* (1975).',
      },
      3: {
        trapName: 'Chinese Room Opposite',
        whyTempting: 'Links syntax and consciousness.',
        refutation: 'Neither Fodor nor Stich claims pure syntax automatically produces qualia.',
      },
    },
  },
  {
    id: 'q106',
    number: 106,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Block’s Functional Role Semantics vs. Fodor’s Atomism',
    sourceAnchor: 'Ned Block, "Advertisement for a Semantics for Psychology" (1986); Jerry Fodor & Ernest Lepore, Holism (1992)',
    stem: 'Why did Jerry Fodor fiercely oppose *Conceptual/Inferential Role Semantics* (the view that a concept’s meaning is fixed by its inferential connections to other beliefs)?',
    options: [
      'Because Fodor argued inferential role leads to **semantic holism**: if two people share slightly different collateral beliefs about "cats", holism implies they never share the same concept `CAT`—ruining psychological generalization and communication.',
      'Because Fodor believed humans never make logical inferences.',
      'Because inferential role semantics is too externalist.',
      'Because conceptual role semantics requires Cartesian dualism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor & Lepore (*Holism*, 1992) argued there is no principled *analytic/synthetic* boundary separating meaning-constituting inferences from mere factual beliefs. Hence tying meaning to inferential role implies *every* disagreement changes every concept’s meaning—motivating Fodor’s *Informational Atomism* (nomic mind–world locking without internal inferential definitions).',
    teachingTakeaway:
      'Fodor’s anti-holist dilemma: No analytic/synthetic line → inferential role collapses into total holism → meaning depends on *world-locking*, not inner belief webs.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Attribution',
        whyTempting: 'Fodor attacks *inferential role semantics*.',
        refutation: 'Fodor’s LOT relies heavily on formal computational inference; he just denies inference *constitutes semantic meaning*.',
      },
      2: {
        trapName: 'Internal/External Flip',
        whyTempting: 'Block’s "two-factor" theory adds external reference.',
        refutation: 'Inferential role itself is the *internal/narrow* factor, whereas Fodor’s atomism is actually *wide/externalist*!',
      },
      3: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Conceptual role semantics is a thoroughly naturalistic computational theory.',
      },
    },
  },
  {
    id: 'q107',
    number: 107,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Block’s Two-Factor Semantics',
    sourceAnchor: 'Ned Block, "Advertisement for a Semantics for Psychology" (1986)',
    stem: 'What are the two factors combined in Ned Block’s "Two-Factor Theory" of mental content?',
    options: [
      'Factor 1: Conscious visual qualia; Factor 2: Spinal motor reflexes.',
      'Factor 1: Syntactic spelling in English; Factor 2: Evolutionary selection.',
      'Factor 1: *Narrow conceptual/functional role* inside the head (explaining cognitive psychology and Twins’ shared behavior); Factor 2: *External truth-conditional reference* (explaining Twin-Earth semantic divergence).',
      'Factor 1: Dennett’s Physical Stance; Factor 2: Searle’s Background.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Block (1986) sought peace between internalist psychology and externalist semantics by splitting content into two independent components: internal **inferential/computational role** (identical in Oscar and Twin Oscar) plus external **referential/causal anchoring** (H₂O vs. XYZ).',
    teachingTakeaway:
      'Block’s Two Factors = Narrow Conceptual Role (head) + External Reference (world).',
    distractorAnalysis: {
      0: {
        trapName: 'Qualia/Reflex Mix',
        whyTempting: 'Two mental ingredients.',
        refutation: 'Block’s narrow factor is *functional/computational role*, not raw qualia or reflexes.',
      },
      1: {
        trapName: 'English/Darwin Hybrid',
        whyTempting: 'Sounds plausible.',
        refutation: 'Conceptual role is sub-linguistic Mentalese/functional computation, not English spelling.',
      },
      3: {
        trapName: 'Name-Drop Salad',
        whyTempting: 'Mixes theorists from the suite.',
        refutation: 'Neither Dennett’s Physical Stance nor Searle’s Background forms Block’s two semantic factors.',
      },
    },
  },
  {
    id: 'q108',
    number: 108,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Dennett’s Intentional Stance on Thermostats & Plants',
    sourceAnchor: 'Daniel Dennett, The Intentional Stance (1987), Ch. 2',
    stem: 'How does Dennett respond to the objection: "Your Intentional Stance allows us to attribute beliefs to simple thermostats or plants, which is obviously absurd"?',
    options: [
      'He denies that the Intentional Stance can ever be applied to a thermostat.',
      'He claims thermostats experience conscious feelings of warmth and cold.',
      'He amends his theory to restrict beliefs strictly to primates.',
      'He bites the bullet with graded *mild realism*: thermostats are genuinely (if ultra-minimally) intentional systems because treating them as believing "it’s too cold" compresses prediction cleanly, differing from humans in complexity and richness rather than a sharp metaphysical wall.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dennett refuses to draw an arbitrary "magic line" between genuine believers and simple cybernetic systems: a thermostat has only one or two thin, rigid intentional states ("room too cold → turn furnace on"), making the Design Stance cheaper in practice—yet its difference from a human is a continuum of behavioral richness and reflective flexibility, not a Cartesian boundary.',
    teachingTakeaway:
      'Dennett’s continuity: No sharp metaphysical cliff between thermostat and human—only thin, rigid patterns vs. rich, self-reflective patterns.',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Defensive Denial',
        whyTempting: 'Sounds like common sense.',
        refutation: 'Dennett explicitly uses the thermostat as his canonical simple example of an intentional system.',
      },
      1: {
        trapName: 'Panpsychist Distortion',
        whyTempting: 'Conflates intentionality with qualia.',
        refutation: 'Dennett strictly separates intentional attribution from phenomenal consciousness.',
      },
      2: {
        trapName: 'Searlean Retreat',
        whyTempting: 'Biological restriction.',
        refutation: 'Restricting intentionality to biological brains is Searle’s view, not Dennett’s.',
      },
    },
  },
  {
    id: 'q109',
    number: 109,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Intentionalism / Representationalism About Perceptual Qualia',
    sourceAnchor: 'Gilbert Harman (1990); Michael Tye (1995); Alex Byrne (2001)',
    stem: 'How does **Strong Representationalism (Intentionalism)** about perceptual experience invert Brentano’s relationship between consciousness and intentionality?',
    options: [
      'Instead of consciousness grounding intentionality (as in PIT), Representationalism claims that *phenomenal character ("what it is like") reduces to or supervenes on representational/intentional content* (plus functional poise, as in Tye’s PANIC theory).',
      'It claims neither consciousness nor intentionality exists.',
      'It asserts that all perceptual qualia are non-intentional inner paint.',
      'It restricts intentionality exclusively to mathematical logic.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Notice the grand tug-of-war inside Philosophy of Mind! **Representationalists** (Harman, Tye, Dretske) explain *qualia* in terms of *naturalized intentional representation* (`PANIC`: Poised, Abstract, Nonconceptual, Intentional Content). **PIT** (Horgan–Tienson, Kriegel, Mendelovici) runs the exact opposite arrow: explaining *intentionality* in terms of *phenomenal character*!',
    teachingTakeaway:
      'Harman/Tye Representationalism: Intentionality → Phenomenology. Horgan–Tienson/Mendelovici PIT: Phenomenology → Intentionality.',
    distractorAnalysis: {
      1: {
        trapName: 'Eliminativist Error',
        whyTempting: 'Reductive physicalism sounds eliminative.',
        refutation: 'Tye and Harman are realists about phenomenal experience—they identify it with intentional content.',
      },
      2: {
        trapName: 'Block’s Rival View',
        whyTempting: 'Ned Block defends "mental paint" (non-intentional qualia).',
        refutation: '"Mental paint" is the anti-representationalist rival that Harman and Tye reject via perceptual transparency.',
      },
      3: {
        trapName: 'Logic Restriction',
        whyTempting: 'Irrelevant.',
        refutation: 'Tye specifically emphasizes *nonconceptual* sensory representation.',
      },
    },
  },
  {
    id: 'q110',
    number: 110,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Block’s Inverted Earth vs. Phenomenal Intentionality',
    sourceAnchor: 'Ned Block, "Inverted Earth" (1990); Terence Horgan & John Tienson (2002)',
    stem: 'What does Ned Block’s "Inverted Earth" thought experiment (wearing color-inverting lenses on a world where bananas are physically blue and sky is physically yellow) attempt to refute?',
    options: [
      'Putnam’s Twin Earth argument about water.',
      'Externalist Representationalism about qualia—by constructing a case where after adaptation, your internal *phenomenology* matches Earth’s yellow banana, while external teleological/causal *representation* shifts to Inverted Earth’s blue banana, pulling qualia and wide content apart.',
      'Brentano’s Thesis about mental directedness.',
      'Kripke’s rigid designation of proper names.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Block’s Inverted Earth (1990), you get color-inverting lenses and move to a planet where everything’s physical colors are inverted. Once socially adapted, your wide representational content tracks *blue* (Inverted Earth bananas), yet your conscious *what-it-is-likeness* stays *yellowish*—undermining wide tracking representationalism while lending ammunition to narrow *Phenomenal Intentionality Theory*!',
    teachingTakeaway:
      'Inverted Earth splits *what it’s like* (narrow, unchanged) from *what external color you track* (wide, inverted).',
    distractorAnalysis: {
      0: {
        trapName: 'Twin Earth Misattribution',
        whyTempting: 'Uses a twin-planet structure.',
        refutation: 'Block accepts Putnam’s externalism for *wide semantic content*; he uses Inverted Earth to block *wide representationalism about qualia*!',
      },
      2: {
        trapName: 'Brentano Diversion',
        whyTempting: 'Both involve intentionality.',
        refutation: 'Block targets physicalist tracking representationalism (Tye/Dretske), not Brentano.',
      },
      3: {
        trapName: 'Naming Diversion',
        whyTempting: 'Discusses color terms.',
        refutation: 'The argument turns on experiential qualia vs. wide perceptual representation, not proper-name rigidity.',
      },
    },
  },
  {
    id: 'q111',
    number: 111,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mental Representation vs. Mere Causal Reaction',
    sourceAnchor: 'Fred Dretske (1988); John Searle (1983)',
    stem: 'Why does a rock warming up in the sun NOT count as *representing* the sun’s temperature, even though its temperature rises in strict physical proportion to sunlight?',
    options: [
      'Because rocks are solid rather than liquid.',
      'Because the rock cannot feel warm.',
      'Because pure physical causation lacks *normativity/conditions of satisfaction*—the rock cannot *misrepresent* or get the sun wrong, nor does it have a consumer or conscious directedness.',
      'Because rocks violate physical laws.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Every physical object interacts causally with its environment (sun warms rock, rain wets pavement). What elevates a mental or biological state into *intentional representation* is **normative aboutness**: it has truth or satisfaction conditions and can *get things wrong* (misrepresentation).',
    teachingTakeaway:
      'Correlation/Causation is symmetric and error-free; Representation is normative and error-capable.',
    distractorAnalysis: {
      0: {
        trapName: 'Phase-of-Matter Error',
        whyTempting: 'Irrelevant physical property.',
        refutation: 'Liquid water warming in a pond doesn’t represent sunlight either.',
      },
      1: {
        trapName: 'Half-Truth (PIT-Only)',
        whyTempting: 'Feeling warm is missing.',
        refutation: 'Even non-phenomenal biological theorists (Millikan, Dretske) explain the rock’s lack of representation via absence of *normative function/misrepresentation* rather than merely missing qualia.',
      },
      3: {
        trapName: 'Physics Denial',
        whyTempting: 'None.',
        refutation: 'Warming obeys thermodynamics cleanly.',
      },
    },
  },
  {
    id: 'q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Meinong’s Jungle vs. Russell’s Theory of Descriptions',
    sourceAnchor: 'Alexius Meinong (1904); Bertrand Russell, "On Denoting" (1905)',
    stem: 'How did Bertrand Russell’s Theory of Descriptions ("The present King of France is bald") try to dissolve Brentano and Meinong’s puzzle about thoughts targeting non-existent objects?',
    options: [
      'By expanding ontology to include non-existent "subsistent" golden mountains and square circles.',
      'By banning all definite descriptions from science.',
      'By claiming `"The F is G"` is not a referring singular term pointing to a ghostly object, but an *existentially quantified proposition* (`∃x (Fx ∧ ∀y(Fy → y=x) ∧ Gx)`)—letting us analyze false or fictional thoughts without positing non-existent entities.',
      'By adopting Searle’s Background.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Meinong accepted that if `"The golden mountain is golden"` is true, the golden mountain must have *Aussersein* (some kind of non-existent being). Russell (1905) cleared away "Meinong’s Jungle" via quantificational paraphrase: `"The F"` disappears under logical analysis, turning assertions about non-existent objects into ordinary quantified claims.',
    teachingTakeaway:
      'Russell’s razor: Don’t multiply shadowy Meinongian objects—paraphrase `"The F"` into quantifiers `∃x`!',
    distractorAnalysis: {
      0: {
        trapName: 'Meinong Attribution',
        whyTempting: 'Meinong is named in the stem.',
        refutation: 'Expanding ontology to subsistent objects is *Meinong’s* move, which Russell famously mocked and dismantled.',
      },
      1: {
        trapName: 'Absurd Ban',
        whyTempting: 'Russell critiques definite descriptions.',
        refutation: 'Russell *analyzed* definite descriptions rigorously rather than banning them.',
      },
      3: {
        trapName: 'Anachronism',
        whyTempting: 'Both discuss semantics.',
        refutation: 'Searle wrote 78 years after Russell’s "On Denoting".',
      },
    },
  },
  {
    id: 'q113',
    number: 113,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mental Files Theory (Recanati)',
    sourceAnchor: 'François Recanati, Mental Files (2012)',
    stem: 'How does François Recanati’s "Mental Files" framework reconcile *de re* singular thoughts with Fregean cognitive guises (like Lois Lane’s `Superman` vs. `Clark Kent` puzzle)?',
    options: [
      'By claiming humans store only one file per physical object automatically.',
      'By modeling singular concepts as *epistemically rewarding causal-information dossiers* ("mental files"): Lois opens two distinct mental files (`SUPERMAN-file` via sky rescues, `CLARK-file` via Daily Planet desk), both anchored to the same person yet functioning as distinct internal modes of presentation until merged.',
      'By eliminating *de re* attitudes in favor of pure qualitative descriptions.',
      'By rejecting any causal relation to external objects.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Recanati’s Mental Files (2012) synthesizes Kaplan/Perry with Frege: a mental file isn’t a qualitative description—its *reference* is fixed relationally by an *epistemically rewarding acquaintance relation* (seeing, reading, talking), while its *cognitive role* is individuated by the file itself. Two unlinked files pointing to one man cleanly explain Frege’s Puzzle!',
    teachingTakeaway:
      'Mental Files = non-descriptive cognitive folders (`CLARK` vs. `SUPERMAN`) whose *referent* is external/relational and whose *sense* is file-identity.',
    distractorAnalysis: {
      0: {
        trapName: 'Omniscient Merging',
        whyTempting: 'One man = one file.',
        refutation: 'The entire point of mental files is that a thinker can maintain *multiple unmerged files* for the same person without irrationality.',
      },
      2: {
        trapName: 'Descriptivist Collapse',
        whyTempting: 'Sounds like Frege.',
        refutation: 'Recanati treats mental files as *non-descriptive* indexical/acquaintance vehicles, opposing classical descriptivism.',
      },
      3: {
        trapName: 'Internalist Isolation',
        whyTempting: 'Files are "in the head".',
        refutation: 'Mental files require real-world *epistemically rewarding causal relations* to anchor singular reference.',
      },
    },
  },
  {
    id: 'q114',
    number: 114,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Graded vs. Binary Intentionality & Phenomenology in AI',
    sourceAnchor: 'Butlin, Long, Bengio et al. (2023); Uriah Kriegel (2013)',
    stem: 'In contemporary (2023–2026) debates over AI consciousness and intentionality, why does adopting *Phenomenal Intentionality Theory* (PIT) yield a sharply more restrictive verdict on current LLM agency than Dennett’s *Intentional Stance*?',
    options: [
      'Because PIT relies strictly on token-per-second throughput.',
      'Because under Dennett’s Intentional Stance, coherent goal-directed behavioral patterns suffice for real intentional attribution, whereas under PIT (or Searle’s Connection Principle), *original* intentionality requires *phenomenal consciousness*—meaning a non-conscious transformer possesses at most *derived/simulated* aboutness regardless of behavioral fluency.',
      'Because Dennett requires silicon brains to have human DNA.',
      'Because PIT grants original intentionality to pocket calculators.',
    ],
    correctIndex: 1,
    correctExplanation:
      'This divergence governs current AI policy and cognitive-science interpretation: **Dennettian interpretivists** ask *"Does attributing beliefs/goals yield compact behavioral prediction?"* (often yes for frontier agents); **PIT/Searlean theorists** ask *"Does the system possess phenomenal consciousness / Global Workspace / biological causal powers?"*—withholding original intentionality until consciousness indicators are met.',
    teachingTakeaway:
      'Dennett asks: *Does intentional attribution predict cleanly?* PIT asks: *Is there phenomenal consciousness grounding aspectual aboutness?*',
    distractorAnalysis: {
      0: {
        trapName: 'Engineering Metric Confusion',
        whyTempting: 'Sounds technical.',
        refutation: 'Compute speed has zero philosophical bearing on PIT.',
      },
      2: {
        trapName: 'Searle/Dennett Swap',
        whyTempting: 'Biological requirement.',
        refutation: 'Dennett explicitly rejects carbon/DNA chauvinism; biological causal power is Searle’s emphasis.',
      },
      3: {
        trapName: 'PIT Absurdity',
        whyTempting: 'None.',
        refutation: 'Calculators lack phenomenal consciousness, so PIT denies them original intentionality.',
      },
    },
  },
  {
    id: 'q115',
    number: 115,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mental Representations: Vehicle vs. Content Distinction',
    sourceAnchor: 'Daniel Dennett, Consciousness Explained (1991); Tim Crane (2003)',
    stem: 'What is the "Vehicle–Content Confusion" in Philosophy of Mind and Cognitive Science?',
    options: [
      'Mistaking a property of the *physical medium/carrier* of a representation (e.g., neural firing rate, gray matter, 100-millisecond delay) for a property of *what is represented* (e.g., a fast, bright, red apple), or vice versa.',
      'Forgetting where you parked your car.',
      'Using *de re* syntax instead of *de dicto* syntax.',
      'Confusing Fodor with Putnam.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as the word `"RED"` printed in *black* ink represents the color *red* (black ink = vehicle; red color = content), a slow neural assembly can represent a *fast* sprinter, and a distributed pattern across cortex can represent a *single* unified apple. Confusing properties of the neural **vehicle** with properties of the intentional **content** is Dennett’s classic Vehicle–Content Fallacy.',
    teachingTakeaway:
      'The word `"TINY"` written in huge 10-foot letters illustrates Vehicle (huge) ≠ Content (tiny).',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Pun',
        whyTempting: 'Word "vehicle".',
        refutation: 'Philosophy of mind uses "vehicle" for the physical representational substrate.',
      },
      2: {
        trapName: 'Scope Confusion',
        whyTempting: 'Another real distinction in the subfield.',
        refutation: '*De re/de dicto* concerns logical scope, not substrate vs. represented object.',
      },
      3: {
        trapName: 'Author Mix-Up',
        whyTempting: 'Irrelevant.',
        refutation: 'Not the Vehicle–Content Fallacy.',
      },
    },
  },
  {
    id: 'q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Chisholm’s Third Criterion: Referential Opacity',
    sourceAnchor: 'Roderick Chisholm (1957); W.V.O. Quine (1960)',
    stem: 'Which inference is **INVALID** due to referential opacity in intentional attitude reports?',
    options: [
      'John Lennon wrote "Imagine"; John Lennon = the husband of Yoko Ono; therefore the husband of Yoko Ono wrote "Imagine".',
      'Chicago has 2.7 million residents; Chicago = the Windy City; therefore the Windy City has 2.7 million residents.',
      'Sam believes that Mark Twain wrote *Huckleberry Finn*; Mark Twain = Samuel Clemens; therefore Sam believes that Samuel Clemens wrote *Huckleberry Finn*.',
      'Water boils at 100°C at sea level; water = H₂O; therefore H₂O boils at 100°C at sea level.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Physical, demographic, and historical sentences (`wrote`, `has residents`, `boils`) are **extensional/transparent**, so substituting co-referring names preserves truth. By contrast, `"Sam believes that..."` is **intensional/opaque**: Sam might have no idea that Mark Twain and Samuel Clemens are the same author!',
    teachingTakeaway:
      'Always check if an attitude verb (`believes`, `fears`, `knows`) wraps the substitution site—if yes, *salva veritate* substitution fails!',
    distractorAnalysis: {
      0: {
        trapName: 'Valid Extensional Inference',
        whyTempting: 'Famous person identity.',
        refutation: '`"wrote"` is an ordinary extensional verb, so substitution is completely valid.',
      },
      1: {
        trapName: 'Valid Extensional Inference',
        whyTempting: 'Nicknames can confuse.',
        refutation: 'Population size is an extensional physical property of the city itself.',
      },
      3: {
        trapName: 'Valid Extensional Inference',
        whyTempting: 'Uses H₂O from Twin Earth!',
        refutation: 'Boiling point is an extensional physical fact independent of anyone’s beliefs.',
      },
    },
  },
  {
    id: 'q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle’s Chinese Room & Derived Syntax',
    sourceAnchor: 'John Searle, "Minds, Brains, and Programs" (1980); Intentionality (1983)',
    stem: 'How does Searle’s 1983 account of *Original vs. Derived Intentionality* underwrite his famous 1980 Chinese Room Argument against Strong AI?',
    options: [
      'By claiming that Chinese characters lack any meaning even for native Chinese speakers.',
      'By arguing that an uncomprehending operator shuffling formal symbols follows pure *syntax*—and any apparent "aboutness" in the room’s inputs and outputs is *derived* from external human Chinese speakers, never *intrinsic/original* intentionality inside the computer program.',
      'By conceding that the Systems Reply succeeds in creating conscious understanding.',
      'By adopting Dennett’s Intentional Stance toward lookup tables.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Searle’s Chinese Room rests directly on two pillars from his theory of intentionality: (1) syntax is not intrinsic to physics—computation itself is observer-relative; and (2) formal symbol manipulation alone confers zero *intrinsic/original* semantics, only *derived* meaning projected by human observers.',
    teachingTakeaway:
      'Chinese Room = Syntax ≠ Semantics + Derived intentionality ≠ Original intentionality.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Cultural Claim',
        whyTempting: 'None.',
        refutation: 'Native Chinese speakers possess full original intentionality.',
      },
      2: {
        trapName: 'Reply Endorsement Error',
        whyTempting: 'Systems Reply is the classic counterargument.',
        refutation: 'Searle famously rejected the Systems Reply ("let the man memorize the whole room!").',
      },
      3: {
        trapName: 'Dennettian Alignment Error',
        whyTempting: 'Dennett argues against Searle.',
        refutation: 'Searle treats Dennett’s Intentional Stance as failing to distinguish real understanding from *as-if* simulation.',
      },
    },
  },
  {
    id: 'q118',
    number: 118,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Non-Conceptual Content (Evans & Peacocke)',
    sourceAnchor: 'Gareth Evans (1982); Christopher Peacocke (1992); Michael Tye (1995)',
    stem: 'Why do many philosophers of perception argue that perceptual experiences possess *non-conceptual* intentional content?',
    options: [
      'Because human vision has infinite color resolution that outstrips our stock of mastered conceptual predicates ("fineness of grain") and because pre-linguistic infants and animals perceive objects accurately without possessing concepts like `octahedron` or `magenta-42`.',
      'Because perception represents nothing about the external world.',
      'Because perceptual experiences are purely linguistic propositions.',
      'Because concepts cannot exist in human cognition.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Evans (1982) and Peacocke (1992) cite two powerful arguments for **non-conceptual content**: (1) **Fineness of grain**—you can perceptually discriminate millions of color shades without having concepts for each shade; (2) **Continuity across creatures**—pre-linguistic babies and dogs share rich perceptual intentionality without mastering discursive concepts.',
    teachingTakeaway:
      'Perceptual representation can be genuinely *intentional* (truth/accuracy-evaluable) without requiring *conceptual* mastery.',
    distractorAnalysis: {
      1: {
        trapName: 'Sense-Datum Return',
        whyTempting: 'Non-conceptual sounds non-intentional.',
        refutation: 'Non-conceptual *content* is still genuinely representational and accuracy-evaluable!',
      },
      2: {
        trapName: 'Hyper-Conceptualism',
        whyTempting: 'John McDowell defends conceptualism about perception.',
        refutation: 'McDowell’s conceptualism is the direct *target* of fineness-of-grain objections.',
      },
      3: {
        trapName: 'Concept Nihilism',
        whyTempting: 'Overstates non-conceptualism.',
        refutation: 'Theorists happily accept *conceptual* content in belief while positing *non-conceptual* content in perception.',
      },
    },
  },
  {
    id: 'q119',
    number: 119,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Fodor’s Mentalese vs. Natural Language',
    sourceAnchor: 'Jerry Fodor, The Language of Thought (1975), Ch. 2',
    stem: 'Why did Jerry Fodor argue that the Language of Thought (Mentalese) CANNOT simply be English, Mandarin, or another spoken natural language?',
    options: [
      'Because learning a first natural language (like English) already requires forming and testing hypotheses about word meanings—which presupposes an innate, pre-linguistic representational medium (Mentalese) in which those learning computations run.',
      'Because natural languages lack grammar.',
      'Because bilingual speakers cannot think.',
      'Because Mentalese is spoken aloud during sleep.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor’s classic regress-stopper (1975): if thinking *only* happened in English, how could a pre-linguistic infant ever learn what `"dog"` means by testing hypotheses? Learning any natural language presupposes an already-working internal computational medium—Mentalese—shared even by pre-verbal babies and non-human animals.',
    teachingTakeaway:
      'You can’t learn English in English before you know English → Thought requires an innate, pre-linguistic Language of Thought.',
    distractorAnalysis: {
      1: {
        trapName: 'Grammatical Error',
        whyTempting: 'None.',
        refutation: 'Natural languages obviously have rich generative grammar.',
      },
      2: {
        trapName: 'Bilingual Absurdity',
        whyTempting: 'None.',
        refutation: 'Bilinguals actually illustrate that thought translates smoothly across distinct spoken languages via shared Mentalese!',
      },
      3: {
        trapName: 'Literal Voice Trap',
        whyTempting: 'Confuses Mentalese with inner speech.',
        refutation: 'Mentalese is an abstract neural/computational code, not audible speech.',
      },
    },
  },
  {
    id: 'q120',
    number: 120,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Accuracy vs. Truth Conditions in Perception',
    sourceAnchor: 'Tyler Burge, Origins of Objectivity (2010); Susanna Siegel (2010)',
    stem: 'Why do contemporary philosophers of perception prefer saying perceptual states have *accuracy conditions* rather than *truth conditions*?',
    options: [
      'Because perceptions are always false.',
      'Because perceptual experiences represent scenes iconically/non-propositionally (e.g., spatial orientation, edge depth, color), which are *accurate or illusory* rather than literal declarative sentences or *that*-clauses.',
      'Because accuracy cannot vary continuously.',
      'Because Searle proved perceptions have world-to-mind direction of fit.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Declarative beliefs are true or false; maps, diagrams, and non-propositional visual experiences are *accurate or inaccurate* (often in graded degrees). Using *accuracy conditions* (Burge 2010; Siegel 2010) captures genuine mind-to-world perceptual representation without forcing images into sentence-shaped propositions.',
    teachingTakeaway:
      'Sentences/Beliefs → *Truth-conditions*. Perceptions/Maps → *Accuracy-conditions* (veridical vs. illusory).',
    distractorAnalysis: {
      0: {
        trapName: 'Skeptical Falsehood',
        whyTempting: 'Illusions exist.',
        refutation: 'Most everyday perception is accurate/veridical.',
      },
      2: {
        trapName: 'Binary Confusion',
        whyTempting: 'Truth is binary.',
        refutation: 'Accuracy is *precisely* useful because maps and perceptions can be more or less accurate!',
      },
      3: {
        trapName: 'Direction-of-Fit Error',
        whyTempting: 'Mentions Searle.',
        refutation: 'Searle explicitly assigns perception *mind-to-world* direction of fit.',
      },
    },
  },
  {
    id: 'q121',
    number: 121,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Intentional Objects vs. Causes of Belief',
    sourceAnchor: 'Fred Dretske (1988); John Searle (1983)',
    stem: 'Why is the *intentional object* of a belief NOT identical to its immediate physical cause?',
    options: [
      'Because beliefs are never caused by anything.',
      'Because light photons hitting your retina cause your belief—yet your belief is *about* the distant mountain (or even a future eclipse that hasn’t occurred yet and cannot cause anything backward in time!).',
      'Because distant mountains teleport directly into visual cortex.',
      'Because intentional objects must exist at the exact moment of thought.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of believing *"The next total solar eclipse will happen in 2045"*: the future event in 2045 hasn’t happened yet so it can’t be an efficient cause of your current brain state, and your proximal retinal photons aren’t what your belief is *about*. Causal theories must therefore pick out distal or structured targets carefully!',
    teachingTakeaway:
      'Proximal cause (photons/telescope) ≠ Intentional object (distant star or future eclipse).',
    distractorAnalysis: {
      0: {
        trapName: 'Acausal Fallacy',
        whyTempting: 'Separates content from cause.',
        refutation: 'Beliefs normally have rich causal histories (reading astronomy predictions, seeing light).',
      },
      2: {
        trapName: 'Naive Realism Caricature',
        whyTempting: 'Jokes about direct realism.',
        refutation: 'Mountains obviously stay outside the skull.',
      },
      3: {
        trapName: 'Presentist Trap',
        whyTempting: 'Physical contact requires simultaneity.',
        refutation: 'We routinely hold beliefs about past dinosaurs and future eclipses.',
      },
    },
  },
  {
    id: 'q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mental Causation of Syntactic Vehicles in RTM',
    sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 1',
    stem: 'How does Fodor’s Representational Theory of Mind explain how *rational inferences* (e.g., from `If P then Q` and `P` to `Q`) can be executed physically by a non-semantic brain?',
    options: [
      'By claiming neurons consciously read English dictionaries.',
      'By relying on *syntactic isomorphism* (like a Turing machine): physical brain circuits respond strictly to the *formal/syntactic shape* of Mentalese tokens in a way that tracks truth-preserving logical rules, paralleling semantic relations.',
      'By invoking non-physical soul interaction.',
      'By abandoning intentional realism altogether.',
    ],
    correctIndex: 1,
    correctExplanation:
      'RTM’s great triumph (borrowed from Turing and proof theory) is explaining how dumb physical hardware can be *truth-preserving* and rational: syntactic rules operate solely on physical symbol shapes (`[P → Q]` + `[P]` → `[Q]`), mirroring semantic entailment without requiring tiny conscious homunculi inside the synapses!',
    teachingTakeaway:
      'Fodor’s Turing insight: Syntax is local & causal; Semantics is global & truth-preserving; Computation bridges the two.',
    distractorAnalysis: {
      0: {
        trapName: 'Homunculus Fallacy',
        whyTempting: 'Sounds intuitive.',
        refutation: 'Positing little English-reading homunculi inside neurons triggers an infinite regress—which syntactic Turing computation specifically eliminates.',
      },
      2: {
        trapName: 'Dualist Retreat',
        whyTempting: 'Rationality seems non-physical.',
        refutation: 'Fodor uses syntactic computation precisely to *physicalize* rationality.',
      },
      3: {
        trapName: 'Eliminativist Surrender',
        whyTempting: 'Stich’s STM drops semantics.',
        refutation: 'Fodor insists computation preserves *real semantic truth-conditions*.',
      },
    },
  },
  {
    id: 'q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Kriegel’s Adverbialism About Intentional Objects',
    sourceAnchor: 'Uriah Kriegel, The Sources of Intentionality (2011), Ch. 3',
    stem: 'How does an *adverbial* theory of intentionality (such as Kriegel’s) analyze `"Sam is thinking of a unicorn"` without committing to Meinongian non-existent objects?',
    options: [
      'By positing invisible ghostly unicorns floating in Platonic space.',
      'By treating `"of a unicorn"` not as a relational object-pointer, but as an *adverbial modification* of Sam’s mental state ("Sam is thinking *unicorn-wise*"), grounded in intrinsic phenomenal character.',
      'By denying Sam is thinking anything at all.',
      'By requiring every thought to be spoken aloud with adverbs.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as Roderick Chisholm proposed `"sensing redly"` instead of positing mysterious red mental sense-data, Kriegel (2011) proposes analyzing intentionality adverbially (`thinking unicorn-wise` / `thinking-of-a-unicorn-ly`)—eliminating any need for a real external relatum when thinking of fictional things.',
    teachingTakeaway:
      'Adverbialism dissolves relational puzzles: `"Thinking of X"` = modifying *how* the mind thinks (`X-wise`), not pointing to a ghostly object.',
    distractorAnalysis: {
      0: {
        trapName: 'Meinongian Opponent',
        whyTempting: 'Solves the same puzzle.',
        refutation: 'Adverbialism is designed specifically to *avoid* Meinongian ontological inflation.',
      },
      2: {
        trapName: 'Nihilist Rejection',
        whyTempting: 'Eliminates the object.',
        refutation: 'Adverbialism affirms Sam is genuinely thinking—just as a monadic experiential property rather than a two-place relation.',
      },
      3: {
        trapName: 'Grammatical Literalism',
        whyTempting: 'Uses the word "adverb".',
        refutation: 'Adverbial modification characterizes the *metaphysical structure* of the mental state, not spoken grammar.',
      },
    },
  },
  {
    id: 'q124',
    number: 124,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Jackson–Chalmers–Mendelovici on Phenomenal Indeterminacy',
    sourceAnchor: 'Angela Mendelovici (2018); Galen Strawson (2008)',
    stem: 'What happens under Phenomenal Intentionality Theory when a visual experience presents a peripheral object vaguely (e.g., seeing a speckled hen without counting the exact number of speckles)?',
    options: [
      'PIT holds that consciousness *actually represents a determinate exact count* (e.g., 47 speckles) unconsciously.',
      'PIT accepts *genuine representational indeterminacy* at the phenomenal level: the experience represents *"having many speckles"* without representing an exact integer, matching lived conscious appearance.',
      'PIT denies speckled hens exist.',
      'PIT switches to externalist causal dependence to count the speckles.',
    ],
    correctIndex: 1,
    correctExplanation:
      'The classic **Problem of the Speckled Hen** (Chisholm/Ayer): when you glance at a 48-speckle hen, your visual experience doesn’t look like it has *exactly 48* speckles rather than 47. PIT embraces *phenomenally indeterminate content* ("speckled with roughly many dots") rather than forcing sharp numerical precision.',
    teachingTakeaway:
      'Speckled Hen: Visual intentionality can be genuinely *indeterminate* ("many speckles")—reflecting aspectual phenomenology rather than photographic pixel precision.',
    distractorAnalysis: {
      0: {
        trapName: 'Sense-Datum Exactness Trap',
        whyTempting: 'Sense-datum theorists claimed inner images must be fully determinate.',
        refutation: 'Modern intentionalism and PIT specifically reject the requirement that experiences represent every detail determinately.',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Externalist Swap',
        whyTempting: 'The real hen has 48 speckles.',
        refutation: 'PIT characterizes *phenomenal content* from the inside, which remains coarse-grained regardless of the physical bird.',
      },
    },
  },
  {
    id: 'q125',
    number: 125,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Schwitzgebel’s Dispositionalism & In-Between Believing',
    sourceAnchor: 'Eric Schwitzgebel, "A Phenomenal, Dispositional Account of Belief" (2002); "In-Between Believing" (2010)',
    stem: 'What phenomenon does Eric Schwitzgebel’s "in-between believing" highlight against rigid Fodorian "Belief Box" realism?',
    options: [
      'Cases like an explicit egalitarian who sincerely affirms racial equality yet displays implicit behavioral avoidance—showing belief is a fuzzy cluster of phenomenal and behavioral *dispositions* that can be only partially satisfied rather than a binary token inside a box.',
      'That beliefs literally travel halfway down the spinal cord.',
      'That people only believe things on Tuesdays and Thursdays.',
      'That propositional attitudes are strictly Cartesian.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If believing P is simply having `[P]` inside a binary Fodorian Belief Box, you either believe P or you don’t. Schwitzgebel (2002, 2010) shows that in implicit bias, partial forgetting, and self-deception, our cognitive, phenomenal, and motor *dispositions* diverge—leaving us genuinely *in between* believing and not believing P.',
    teachingTakeaway:
      'In-Between Believing: Real minds show fragmented dispositional profiles (avowing `P` while reacting as if `¬P`), challenging binary Belief-Box storage.',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Literalism',
        whyTempting: 'Word "in-between".',
        refutation: 'Refers to conceptual/dispositional *gradations*, not physical location.',
      },
      2: {
        trapName: 'Arbitrary Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Cartesian Opposite',
        whyTempting: 'Schwitzgebel mentions phenomenology.',
        refutation: 'Cartesianism assumes crisp, transparent inner awareness; Schwitzgebel emphasizes *opacity and fuzziness*.',
      },
    },
  },
  {
    id: 'q126',
    number: 126,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Dennett’s Three Stances: Breakdown Descent',
    sourceAnchor: 'Daniel Dennett, The Intentional Stance (1987), Ch. 2',
    stem: 'Suppose your chess-playing AI suddenly freezes and prints random corrupted ASCII characters on the screen. Which shift in Dennett’s explanatory stances is appropriate?',
    options: [
      'Climb higher into the Intentional Stance and conclude the AI is feeling poetic.',
      'Drop down from the Intentional Stance to the **Design Stance** (buggy software routine) or **Physical Stance** (overheated/shorted silicon chip).',
      'Adopt Brentano’s intentional inexistence toward the screen.',
      'Conclude the AI never followed physical laws.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dennett notes a classic diagnostic rule: the Intentional and Design Stances assume proper functioning/rationality. When a system malfunctions or breaks down, we *descend* to lower-level stances—Design Stance (faulty logic bug) or Physical Stance (melted capacitor, power outage)—to explain the failure.',
    teachingTakeaway:
      'Optimal performance → Intentional Stance; Breakdown/malfunction → descend to Design or Physical Stance.',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Anthropomorphism',
        whyTempting: 'Intentional Stance tries to rationalize behavior.',
        refutation: 'When rational prediction fails catastrophically due to hardware/code error, persisting in the Intentional Stance breaks predictive efficiency.',
      },
      2: {
        trapName: 'Wrong Framework',
        whyTempting: 'Random suite term.',
        refutation: 'Irrelevant to diagnostic stance selection.',
      },
      3: {
        trapName: 'Anti-Physicalist Error',
        whyTempting: 'Malfunction feels chaotic.',
        refutation: 'A shorted chip obeys physics 100% faithfully.',
      },
    },
  },
  {
    id: 'q127',
    number: 127,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mental Fictionalism vs. Mild Realism (Toon / Demeter)',
    sourceAnchor: 'Adam Toon, Mind as Metaphor (2023); Tamás Demeter (2013)',
    stem: 'How does contemporary **Mental Fictionalism** (e.g., Adam Toon 2023) differ from both Fodorian Realism and Churchland’s Eliminative Materialism regarding propositional attitudes?',
    options: [
      'Mental Fictionalism claims folk beliefs are literal Cartesian ghosts.',
      'Mental Fictionalism treats talk of "inner representations/beliefs" as a *useful make-believe metaphor* (like metaphors of center of gravity or fictional models) that we should *keep using practically* while denying literal inner Mentalese representations exist—unlike eliminativists who urge abandoning folk psychology.',
      'Mental Fictionalism endorses Strong PIT.',
      'Mental Fictionalism argues AI models have stronger consciousness than humans.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Compare three anti-Fodorian options: (1) **Churchland Eliminativism**: Folk beliefs don’t exist → replace them with neuroscience; (2) **Dennett Mild Realism**: Real macro-patterns exist objectively; (3) **Mental Fictionalism (Toon 2023)**: Folk belief-talk is literally false/fictional (no literal inner representations!), yet remains an indispensable *pragmatic metaphor* we should preserve.',
    teachingTakeaway:
      'Fodor = literal inner tokens; Dennett = real macro-patterns; Eliminativism = ditch folk talk; Mental Fictionalism = keep folk talk *as useful fiction*!',
    distractorAnalysis: {
      0: {
        trapName: 'Dualist Misreading',
        whyTempting: 'Calls beliefs non-physical.',
        refutation: 'Mental fictionalists are physicalists who regard beliefs as *metaphors*, not immaterial substances.',
      },
      2: {
        trapName: 'PIT Opposite',
        whyTempting: 'Both discuss mental reality.',
        refutation: 'Strong PIT is staunchly *realist* about conscious intentionality.',
      },
      3: {
        trapName: 'AI Hype Fabrication',
        whyTempting: 'None.',
        refutation: 'Mental fictionalism applies equally to human folk psychology.',
      },
    },
  },
  {
    id: 'q128',
    number: 128,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle on Language vs. Pre-Linguistic Intentionality',
    sourceAnchor: 'John Searle, Intentionality (1983), Ch. 6',
    stem: 'According to John Searle, which comes first in the order of explanation: *linguistic meaning* or *mental intentionality*?',
    options: [
      'Mental intentionality comes first: language derives its intentionality from the biological mind’s prior, non-linguistic intentional states (which even infants and animals possess).',
      'Linguistic grammar comes first; pre-linguistic infants have zero intentional states.',
      'Both appear simultaneously only after learning formal logic.',
      'Neither exists; only extensional physics exists.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle (1983) insists *Philosophy of Language is a branch of Philosophy of Mind*: sounds and ink acquire semantic conditions of satisfaction *only* because minds with prior biological intentionality impose conditions of satisfaction onto utterances (e.g., speech acts inherit Direction of Fit from beliefs and desires).',
    teachingTakeaway:
      'Searle’s Order: Biological Mind (original intentionality) → Language (derived intentionality).',
    distractorAnalysis: {
      1: {
        trapName: 'Davidson/Sellars Reversal',
        whyTempting: 'Donald Davidson famously argued you cannot have beliefs without language ("Thought and Talk", 1975).',
        refutation: 'That linguistic-priority view belongs to *Davidson* (and Brandom), whereas *Searle* explicitly prioritizes pre-linguistic mental intentionality!',
      },
      2: {
        trapName: 'Over-Intellectualization',
        whyTempting: 'Logic is formal.',
        refutation: 'Dogs and human toddlers clearly exhibit desires and perceptions before formal logic.',
      },
      3: {
        trapName: 'Quinean Eliminativism',
        whyTempting: 'Quine’s view.',
        refutation: 'Searle rejects eliminativism outright.',
      },
    },
  },
  {
    id: 'q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Davidson’s Triangulation & Language Requirement for Belief',
    sourceAnchor: 'Donald Davidson, "Rational Animals" (1982); "Thought and Talk" (1975)',
    stem: 'Why did Donald Davidson famously argue that a non-linguistic dog cannot strictly possess *propositional beliefs* (even though the dog reacts intelligently to cats and trees)?',
    options: [
      'Because dogs have no sensory organs.',
      'Because having a belief requires possessing the *concept of belief*—specifically grasping the contrast between **objective truth and subjective error**, which Davidson argued arises only through linguistic **triangulation** with another communicator.',
      'Because dogs lack Darwinian evolutionary ancestors.',
      'Because Davidson endorsed Searle’s Connection Principle.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike Searle and Millikan, Davidson (1982) set a famously high bar for genuine belief: to *believe* `the cat ran up the oak tree`, you must be capable of *surprise*—grasping that your belief could be *false*. Davidson argued that objective truth–error contrast only emerges via **triangulation** (two creatures communicating linguistically about a shared world object).',
    teachingTakeaway:
      'Davidson’s High Bar: Belief requires the *truth/error concept*, which requires *linguistic triangulation* (opposed by Burge, Millikan, and Searle!).',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'None.',
        refutation: 'Davidson explicitly affirms animals perceive and react selectively.',
      },
      2: {
        trapName: 'Biological Absurdity',
        whyTempting: 'None.',
        refutation: 'Dogs clearly evolved via natural selection.',
      },
      3: {
        trapName: 'Thinker Swap',
        whyTempting: 'Both talk about belief conditions.',
        refutation: 'Searle *rejects* Davidson’s language requirement and grants dogs full original intentionality.',
      },
    },
  },
  {
    id: 'q130',
    number: 130,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Brandom’s Inferentialism & "Game of Giving and Asking for Reasons"',
    sourceAnchor: 'Robert Brandom, Making It Explicit (1994); Articulating Reasons (2000)',
    stem: 'How does Robert Brandom’s *normative inferentialism* invert standard representational theories of intentionality (like Fodor’s and Millikan’s)?',
    options: [
      'By claiming words refer strictly through mental pictures.',
      'By explaining intentionality and conceptual content **not** via causal world-tracking or inner Mentalese, but via social *normative scorekeeping*—the inferential commitments and entitlements speakers undertake in the social "game of giving and asking for reasons".',
      'By adopting Strong Phenomenal Intentionality.',
      'By reducing intentionality to brain thermodynamics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following Sellars and Davidson, Brandom (*Making It Explicit*, 1994) reverses the representational order: instead of explaining inference out of word–world representation, he treats **sapience** (discursive conceptual intentionality) as grounded in *normative social practices* of asserting, justifying, and tracking inferential commitments (`deontic scorekeeping`).',
    teachingTakeaway:
      'Representationalism (Fodor/Millikan): Reference → Inference. Brandom’s Inferentialism: Social Normative Inference → Representational talk.',
    distractorAnalysis: {
      0: {
        trapName: 'Lockean Imagism',
        whyTempting: 'Classical empiricism.',
        refutation: 'Brandom explicitly repudiates imagistic/representationalist primacy ("myth of the given").',
      },
      2: {
        trapName: 'PIT Swap',
        whyTempting: 'Another 21st-century rival.',
        refutation: 'Brandom focuses on *sapience* (linguistic-normative reason-giving), explicitly contrasting it with bare *sentience* (phenomenal consciousness).',
      },
      3: {
        trapName: 'Crude Physicalism',
        whyTempting: 'Sounds naturalistic.',
        refutation: 'Brandom insists normative *oughts* of commitment cannot reduce directly to non-normative physics.',
      },
    },
  },
  {
    id: 'q131',
    number: 131,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Mental Content vs. Attitude Force',
    sourceAnchor: 'Gottlob Frege, "Thought" (1918); John Searle (1983)',
    stem: 'In philosophical analysis, why can "Do you think the door is locked?", "Please lock the door!", and "I believe the door is locked" all share the same *propositional content* while differing in *force/mode*?',
    options: [
      'Because all three states/acts concern the identical state of affairs (`the door being locked`), differing in whether they assert it, question it, or direct someone to bring it about.',
      'Because questions and commands lack any meaning.',
      'Because locking doors is a universal instinct.',
      'Because "door" is a rigid designator for every room.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Frege and Searle factor utterances and mental attitudes into `F(P)`: the **Propositional Content** `P` (*that the door is locked*) and the **Illocutionary Force / Psychological Mode** `F` (asserting/believing, questioning/doubting, commanding/desiring).',
    teachingTakeaway:
      '`F(P)` Factorization: Same core proposition `P`, varied mode `F` (Belief vs. Desire vs. Fear vs. Question).',
    distractorAnalysis: {
      1: {
        trapName: 'Assertoric Bias',
        whyTempting: 'Only assertions are true/false.',
        refutation: 'Questions and imperatives still carry determinate semantic content telling you *what* would answer or obey them.',
      },
      2: {
        trapName: 'Irrelevant Psychology',
        whyTempting: 'None.',
        refutation: 'Obviously unrelated to `F(P)` structure.',
      },
      3: {
        trapName: 'Misused Term',
        whyTempting: 'Imports Kripke’s jargon.',
        refutation: '"Door" is an artifact kind noun, not a rigid designator for rooms.',
      },
    },
  },
  {
    id: 'q132',
    number: 132,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Opacity of Perception vs. Epistemic Seeing',
    sourceAnchor: 'Fred Dretske, Seeing and Knowing (1969)',
    stem: 'How does Fred Dretske distinguish *non-epistemic (simple) seeing* from *epistemic seeing* (`seeing that P`)?',
    options: [
      'Non-epistemic seeing (`S sees x`, e.g., a toddler sees an oscilloscope without knowing what it is) is *referentially transparent*, whereas epistemic seeing (`S sees that it is an oscilloscope`) is *belief-involving and referentially opaque*.',
      'Non-epistemic seeing occurs only with closed eyes.',
      'Epistemic seeing requires zero light photons.',
      'Both are equally immune to *salva veritate* failure.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a baby sees a copper-topped oscilloscope on the table, it follows transparently that the baby saw *a scientific instrument* (`non-epistemic seeing`), even if the baby has no concept of an oscilloscope. Yet the baby does **not** *see that* there is a scientific instrument on the table (`epistemic seeing` is opaque because it requires conceptual belief!).',
    teachingTakeaway:
      'Simple `sees X` = transparent sensory contact (no concept needed). Epistemic `sees that P` = opaque cognitive uptake (concept required).',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Physical Error',
        whyTempting: 'Emphasizes belief.',
        refutation: 'Visual *seeing that P* still relies on visual light perception.',
      },
      3: {
        trapName: 'Opacity Confusion',
        whyTempting: 'Both involve seeing.',
        refutation: '`Sees that P` behaves like `believes that P` (opaque to conceptual substitution), unlike simple `sees O`.',
      },
    },
  },
  {
    id: 'q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Chalmers on LLM Intentionality & Structural Representation',
    sourceAnchor: 'David Chalmers, "Could a Large Language Model Be Conscious?" (2023); Millière & Buckner (2024)',
    stem: 'In recent philosophical analyses of LLMs (e.g., Chalmers 2023; Millière & Buckner 2024), why do many philosophers argue that *pure next-token prediction* could still induce genuine internal world-representations—while others warn of an ungrounded "Chinese Room" deficit?',
    options: [
      'Because transformers literally grow biological neurons during fine-tuning.',
      'Because predicting the next token across vast human text *optimizes* compression by inferring latent causal world-models (like board states or spatial grids) inside hidden activations—yet skeptics question whether structural isomorphism to text suffices for *phenomenal* or *distally grounded* intentionality without sensory/agential loops.',
      'Because next-token predictors always operate using hand-written Prolog rules.',
      'Because Searle endorsed LLMs as conscious agents.',
    ],
    correctIndex: 1,
    correctExplanation:
      'The 2023–2026 philosophical consensus rejects simplistic binaries: deep transformers aren’t mere Markov n-gram lookup tables—gradient descent discovers compact **latent world-models** (`Othello-GPT`, spatial/temporal circuits) because modeling reality compresses text best. Yet structural compression inside text still falls short of *phenomenal consciousness* (PIT) and arguably needs embodied/RL feedback for full *world-groundedness*.',
    teachingTakeaway:
      'Not mere lookup tables (real internal structural models), yet contested on *phenomenal awareness* and *direct distal world-grounding*.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Fabrication',
        whyTempting: 'Neural networks.',
        refutation: 'Artificial neural nets run on silicon matrix math, not biological tissue.',
      },
      2: {
        trapName: 'GOFAI Confusion',
        whyTempting: 'Prolog is symbolic AI.',
        refutation: 'LLMs learn distributed weights via gradient descent, not hand-coded Prolog rules.',
      },
      3: {
        trapName: 'Searle Inversion',
        whyTempting: 'Searle is famous on AI.',
        refutation: 'Searle’s Chinese Room directly opposes attributing original understanding to computational LLMs.',
      },
    },
  },
  {
    id: 'q134',
    number: 134,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Intentionality of Fiction & Pretense (Walton / Searle)',
    sourceAnchor: 'Kendall Walton, Mimesis as Make-Believe (1990); John Searle (1975)',
    stem: 'How does Kendall Walton’s *make-believe/pretense* theory handle truths in fiction (e.g., `"Sherlock Holmes lived on Baker Street"` vs. `"Holmes visited Mars"`) without appealing to Meinongian non-existent objects?',
    options: [
      'It claims Conan Doyle actually met Sherlock Holmes on Baker Street.',
      'It treats fictional statements as true *inside a game of make-believe* prescribed by the text ("prop"), so asserting `"Holmes lived on Baker Street"` evaluates what readers are authorized to *imagine/pretend* rather than referring to a ghostly non-existent entity.',
      'It asserts that all fictional sentences are literally meaningless gibberish.',
      'It locates Sherlock Holmes on Twin Earth.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Walton (1990) solves Brentano’s fictional-reference problem without Meinong’s jungle: texts act as *props* prescribing shared games of make-believe. Within Doyle’s prop-governed game, pretending `"Holmes lived on Baker Street"` is authorized (*fictional truth*), whereas `"Holmes visited Mars"` is unauthorized—requiring zero non-existent metaphysical Holmes-entities!',
    teachingTakeaway:
      'Walton’s Make-Believe: Fiction ≠ reference to shadowy objects; Fiction = authorized *imaginative pretense* anchored to textual props.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Error',
        whyTempting: 'Baker Street is a real London street.',
        refutation: 'Sherlock Holmes is fictional.',
      },
      2: {
        trapName: 'Positivist Error',
        whyTempting: 'Early verificationists dismissed non-empirical claims.',
        refutation: 'Walton explains *precisely why* fictional statements have clear, objective correctness conditions within the game.',
      },
      3: {
        trapName: 'Subfield Crossover',
        whyTempting: 'Twin Earth is another possible world.',
        refutation: 'Putnam’s Twin Earth concerns natural kinds (H₂O/XYZ), not fictional make-believe.',
      },
    },
  },
  {
    id: 'q135',
    number: 135,
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Propositional vs. Subpersonal Intentional Attribution',
    sourceAnchor: 'Daniel Dennett (1969); Tyler Burge (2010)',
    stem: 'What is the **Personal vs. Subpersonal** distinction (introduced by Daniel Dennett in 1969) in philosophy of mind and cognitive science?',
    options: [
      'Separating whole-agent psychological attributions ("*Maria* remembers her wedding" or "*Maria* believes it’s raining") from mechanistic attributions to internal neural/computational subsystems ("the *visual cortex* computes disparity").',
      'Separating private diaries from published books.',
      'Separating human minds from dog minds.',
      'Separating *de re* from *de dicto* syntax.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dennett (*Content and Consciousness*, 1969) warned against attributing whole-person experiences or rational beliefs directly to parts of the brain (what Bennett & Hacker later called the *Mereological Fallacy*). *Personal* states belong to the entire organism/person; *subpersonal* states describe functional information-processing in neural modules.',
    teachingTakeaway:
      'People believe, see, and feel pain (*personal* level); neural circuits compute edge gradients or signal prediction error (*subpersonal* level).',
    distractorAnalysis: {
      1: {
        trapName: 'Everyday Literalism',
        whyTempting: 'Word "personal".',
        refutation: 'Technical architectural distinction in cognitive philosophy.',
      },
      2: {
        trapName: 'Species Line',
        whyTempting: '"Person" often means human.',
        refutation: 'Even an animal has whole-organism (*personal/animal*) states vs. subpersonal retinal processing.',
      },
      3: {
        trapName: 'Logical Scope Swap',
        whyTempting: 'Another pair in Subfield 1.',
        refutation: 'Scope ambiguity is logical, not architectural level-of-explanation.',
      },
    },
  },
  {
    id: 'q136',
    number: 136,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Searle’s Critique of the "Background" as Tacit Rules',
    sourceAnchor: 'John Searle, Intentionality (1983), Ch. 5',
    stem: 'Why does Searle insist that the **Background** enabling us to interpret `"Sam cut the cake"` differently from `"Sam cut the grass"` CANNOT consist of further hidden propositional rules?',
    options: [
      'Because cakes and grass are natural kinds on Twin Earth.',
      'Because any explicit propositional rule (`"To cut cake, use a knife"`) would itself require *another* rule specifying how to interpret *that* rule (e.g., not slicing vertically through the plate), triggering a vicious infinite regress unless grounded in non-intentional capacities.',
      'Because humans have no memory capacity for rules.',
      'Because grass cannot be cut.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing Wittgenstein’s rule-following considerations, Searle argues that adding more representations never closes the gap between symbol and application—each semantic rule can still be misapplied bizarrely without non-representational bodily habits (*the Background*) fixing how we practically navigate reality.',
    teachingTakeaway:
      'Rules cannot apply themselves → non-intentional *Background* capacities halt the regress of interpretation.',
    distractorAnalysis: {
      0: {
        trapName: 'Twin-Earth Diversion',
        whyTempting: 'Both involve semantics.',
        refutation: 'Searle’s cake/grass example tests literal-meaning underdetermination, not H₂O/XYZ.',
      },
      2: {
        trapName: 'Memory Constraint Error',
        whyTempting: 'Sounds cognitive.',
        refutation: 'Even with infinite RAM, rules still cannot self-apply without infinite regress!',
      },
      3: {
        trapName: 'Factual Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Fodor’s "Language of Thought" vs. Connectionist Subsymbols',
    sourceAnchor: 'Jerry Fodor & Zenon Pylyshyn (1988); Paul Smolensky (1988)',
    stem: 'In the classic debate over propositional attitude architecture, what did Fodor & Pylyshyn (1988) demand from connectionist neural networks if they hoped to replace Mentalese?',
    options: [
      'They demanded neural networks be built out of biological proteins.',
      'They argued any viable model of thought must explain *systematicity and compositionality*—either by implementing classical symbolic Mentalese at a higher level (merely an *implementation* of RTM, not a rival) or failing completely.',
      'They demanded connectionists abandon matrix multiplication.',
      'They conceded that associative weights easily explain systematicity without structure.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fodor & Pylyshyn posed **Fodor’s Dilemma** to connectionism: (1) If a neural network lacks compositional constituent structure, it fails to explain human *systematicity/productivity*; (2) If it builds structured vector-symbolic representations (like Smolensky’s Tensor Products), it merely *implements* a classical Language of Thought in parallel hardware!',
    teachingTakeaway:
      'Fodor’s Fork on Neural Nets: Unstructured → fails systematicity; Structured → merely implements RTM!',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Chauvinism',
        whyTempting: 'Confuses Fodor with Searle.',
        refutation: 'Fodor is a computational functionalist completely open to silicon hardware.',
      },
      2: {
        trapName: 'Hardware Dictation',
        whyTempting: 'Connectionism uses matrices.',
        refutation: 'Fodor expressly allows connectionist matrix hardware *if* it implements classical symbolic structure.',
      },
      3: {
        trapName: 'Opposite Verdict',
        whyTempting: 'Connectionists claim emergent structure.',
        refutation: 'Fodor & Pylyshyn famously argued unstructured associative nets *fail* systematicity.',
      },
    },
  },
  {
    id: 'q138',
    number: 138,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Phenomenal Intentionality & "Matching" vs. "Aspectual" Views',
    sourceAnchor: 'Angela Mendelovici, The Phenomenal Basis of Intentionality (2018), Ch. 4–6',
    stem: 'According to Angela Mendelovici, why do *externalist tracking* theories fail to determine the exact *aspectual shape* ("representing water *as water* vs. *as H₂O*") of a conscious thought?',
    options: [
      'Because any physical object like water simultaneously covaries with *H₂O*, *clear liquid*, *hydrogen-oxygen compound*, and *proton-cluster*—leaving causal tracking wildly indeterminate among co-extensive properties, whereas phenomenal character directly determines *which* aspect is presented.',
      'Because water never enters causal interactions with human eyes.',
      'Because H₂O and XYZ are chemically identical.',
      'Because tracking theories deny that rocks exist.',
    ],
    correctIndex: 0,
    correctExplanation:
      'This is Mendelovici’s sharp *Indeterminacy / Aspectual Argument*: whenever your brain tracks `water`, it equally tracks `H₂O` and `undissociated H₂O molecules` and `stuff with refractive index 1.33` (all nomically co-extensive!). Only **phenomenal intentionality** fixes whether you are thinking of it *as watery stuff* vs. *as H₂O*!',
    teachingTakeaway:
      'Co-extensive properties (`water` ↔ `H₂O`) cause identical tracking → tracking cannot fix *aspectual shape* (`guise`); consciousness can!',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Water obviously interacts causally with eyes and hands.',
      },
      2: {
        trapName: 'Twin-Earth Chemistry Error',
        whyTempting: 'Superficially identical.',
        refutation: 'H₂O and XYZ are chemically distinct by stipulation.',
      },
      3: {
        trapName: 'Absurd Attribution',
        whyTempting: 'None.',
        refutation: 'Tracking theorists are physical realists.',
      },
    },
  },
  {
    id: 'q139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Belief Attribution vs. Epistemic Evaluability',
    sourceAnchor: 'G.E.M. Anscombe (1957); Bernard Williams (1970)',
    stem: 'Why did Bernard Williams ("Deciding to Believe", 1970) argue that you cannot simply *choose* to believe a proposition `P` at will purely for a cash reward, regardless of the evidence?',
    options: [
      'Because beliefs are genetically locked at birth.',
      'Because *belief aims at truth* (mind-to-world direction of fit): consciously recognizing that you adopted `"P"` solely for a cash bribe rather than truth-tracking reasons undermines treating your own state as a genuine *belief* rather than mere make-believe.',
      'Because cash rewards are illegal in epistemology.',
      'Because desires also aim at truth.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Williams (1970) grounded anti-doxastic voluntarism directly in belief’s **mind-to-world direction of fit**: to count as a *belief* (and to avow it in full awareness), a state must aim at truth and be regulated by truth-relevant evidence. Knowing you "chose" `P` independently of truth destroys its coherence *as a belief*.',
    teachingTakeaway:
      'Belief aims at truth (mind-to-world fit) → you can’t straightforwardly *decide* to believe `2+2=5` for a million dollars!',
    distractorAnalysis: {
      0: {
        trapName: 'Nativism Confusion',
        whyTempting: 'Explains uncontrollability.',
        refutation: 'Beliefs update constantly on new evidence; they just aren’t subject to *arbitrary non-evidential willpower*.',
      },
      2: {
        trapName: 'Legal Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Direction-of-Fit Error',
        whyTempting: 'Pairs belief and desire.',
        refutation: 'Desires have *world-to-mind* fit and do not aim at representing current truth.',
      },
    },
  },
  {
    id: 'q140',
    number: 140,
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    topic: 'Quine–Chisholm–Dennett Triangle on Intentionality',
    sourceAnchor: 'Daniel Dennett, The Intentional Stance (1987), Ch. 8 ("Three Kinds of Intentional Psychology")',
    stem: 'How does Daniel Dennett position his *Intentional Stance* as a middle way between Jerry Fodor’s *Industrial-Strength Realism* and W.V.O. Quine’s *Eliminative Flight from Intension*?',
    options: [
      'He rejects physicalism entirely and revives Cartesian dualism.',
      'He accepts Quine’s critique that intentionality lacks sharp extensional reduction into Mentalese brain boxes, yet rejects Quine’s eliminativism—arguing intentional attribution still captures objective, predictively indispensable *real patterns* at the whole-agent level.',
      'He argues Fodorian Mentalese exists only inside thermostats.',
      'He claims Quine and Fodor actually hold the exact same view.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *The Intentional Stance* (Ch. 8), Dennett brilliantly triangulates the field: he agrees with Quine (against Fodor) that belief-talk involves normative/interpretive indeterminacy and doesn’t map neatly onto discrete Mentalese tokens, yet sides with Fodor (against Quine’s austerity) that intentional patterns are scientifically indispensable and objectively real.',
    teachingTakeaway:
      'Fodor = inner Mentalese realism; Quine = extensional eliminativism; Dennett = middle-way mild realism via behavioral pattern compression.',
    distractorAnalysis: {
      0: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Rejects physical reduction.',
        refutation: 'Dennett is a lifelong materialist physicalist.',
      },
      2: {
        trapName: 'Thermostat Mix-Up',
        whyTempting: 'Dennett famously discusses thermostats.',
        refutation: 'Dennett denies Mentalese *anywhere*, including humans and thermostats.',
      },
      3: {
        trapName: 'Conflation of Opposites',
        whyTempting: 'Both are analytic giants.',
        refutation: 'Fodor and Quine represent diametrically opposed stances on folk-psychological realism.',
      },
    },
  },
];
