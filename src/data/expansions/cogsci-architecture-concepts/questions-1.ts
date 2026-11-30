import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'cac-q061',
    number: 61,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Mandatory Operation of Fodorian Input Modules',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 52–55',
    stem: 'What does it mean to say Fodorian input systems operate **mandatorily**?',
    options: [
      'You can voluntarily switch off speech comprehension in your native language and hear spoken sentences solely as unparsed acoustic noise.',
      'Whenever appropriate sensory input arrives, the module fires automatically and unavoidably—you cannot choose not to hear spoken English as words or not to see a 3D layout.',
      'A law of ethics commands all humans to use visual modules only during daylight.',
      'Central belief-fixation systems run mandatorily in under 5 milliseconds.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Mandatory operation (reflexive automaticity) means input modules are *not* under voluntary executive control: hearing someone shout in a language you know forces syntactic/phonemic parsing whether you want to listen or not (like the Stroop color-word reading interference!).',
    teachingTakeaway:
      'Mandatory = you cannot willfully hear your native language as mere meaningless soundwaves.',
    distractorAnalysis: {
      0: {
        trapName: 'Voluntary Control Myth',
        whyTempting: 'Feels like we "tune out" chatter at parties.',
        refutation: 'Even at cocktail parties, unattended names break through automatically—you can’t turn off the parser itself.',
      },
      2: {
        trapName: 'Wordplay Confusion',
        whyTempting: 'Takes "mandatory" normatively.',
        refutation: '"Mandatory" is computational *automaticity*, not moral obligation.',
      },
      3: {
        trapName: 'System Swap',
        whyTempting: 'Attributes module speed to central reasoning.',
        refutation: 'Central belief fixation is slow, deliberate, and non-mandatory.',
      },
    },
  },
  {
    id: 'cac-q062',
    number: 62,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Fodor’s Nine-Property Syndrome: Speed & Efficiency',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 61–64',
    stem: 'Why, according to Fodor (1983), are input modules vastly **faster** than central belief-fixation systems?',
    options: [
      'Because modules consult all encyclopedic memories before recognizing an edge.',
      'Because informational encapsulation limits the hypotheses a module considers to a tiny proprietary database—buying blinding speed at the cost of occasional stubborness (illusions).',
      'Because modules bypass physical neurons and operate via Cartesian immaterial intuition.',
      'Because modules never perform any computations at all.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Encapsulation is the secret behind modular speed: by *ignoring* 99.9% of what you know about history, physics, and probability, an input module avoids the search explosion of central systems and delivers a "fast, shallow, usually right" verdict within ~100–200 milliseconds.',
    teachingTakeaway:
      'Speed is the evolutionary *payoff* of informational encapsulation: fewer memories checked = faster reaction to predators!',
    distractorAnalysis: {
      0: {
        trapName: 'Central Slowdown',
        whyTempting: 'Sounds thorough.',
        refutation: 'Consulting all memory is *isotropic* central cognition, which causes computational slowdown.',
      },
      2: {
        trapName: 'Dualist Fiction',
        whyTempting: 'Nonsense.',
        refutation: 'Fodor links modules to *fixed neural architecture* (Property 7).',
      },
      3: {
        trapName: 'Transducer Conflation',
        whyTempting: 'Transducers are non-inferential energy converters.',
        refutation: 'Modules perform genuine *computational inference* (e.g., recovering 3D depth from 2D disparity), unlike raw transducers.',
      },
    },
  },
  {
    id: 'cac-q063',
    number: 63,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Transducers vs. Input Modules',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), Part II',
    stem: 'How does Fodor distinguish a **sensory transducer** (like retinal rods/cones) from an **input module** (like early stereopsis or syntactic parsing)?',
    options: [
      'Transducers are computationally *non-inferential* energy converters that preserve physical stimulus geometry/intensity covariations without interpreting distal objects, whereas modules perform encapsulated *computational inferences* over transducer outputs to recover distal layouts or linguistic trees.',
      'Transducers are located in the prefrontal cortex while modules are located solely in the fingertips.',
      'Transducers are isotropic and Quinean, whereas modules are non-physical.',
      'There is no difference; Fodor treats retinal cones and English syntax parsing as identical transducers.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Transducers map physical energy (light wavelengths, air vibrations) into neural impulses *without* solving inverse problems or inferring external objects. Modules take those raw transduced arrays and run domain-specific computational algorithms (like solving depth from binocular disparity or parsing phrase structure) to produce *shallow conceptual/perceptual outputs*.',
    teachingTakeaway:
      'Transducer = physics-to-neural converter (no inference); Module = domain-specific inference engine (3D shape, syntax).',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Inversion',
        whyTempting: 'Scrambles locations.',
        refutation: 'Transducers sit at peripheral sensory organs (retina, cochlea), not prefrontal cortex.',
      },
      2: {
        trapName: 'Property Swap',
        whyTempting: 'Imports central-system terms.',
        refutation: 'Isotropy and Quineanism belong strictly to *central* belief fixation.',
      },
      3: {
        trapName: 'Boundary Collapse',
        whyTempting: 'Simplifies Fodor’s 3-layer stack into 2.',
        refutation: 'Fodor devotes Part II explicitly to separating non-computational transducers from computational input systems.',
      },
    },
  },
  {
    id: 'cac-q064',
    number: 64,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Fixed Neural Architecture & Specific Breakdown Patterns',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 98–101',
    stem: 'How do neuropsychological syndromes like **prosopagnosia** (selective face blindness after fusiform injury) or **Broca’s/Wernicke’s aphasias** support Properties 7 and 8 of Fodor’s modularity thesis?',
    options: [
      'They prove general intelligence drops uniformly whenever any millimeter of cortex is damaged.',
      'They show double dissociations rooted in *fixed neural architecture* (Property 7) and *characteristic, domain-specific breakdown patterns* (Property 8)—sparing general reasoning while selectively impairing faces or syntax.',
      'They prove that early vision is wholly controlled by conscious beliefs.',
      'They demonstrate human brains possess zero functional localization.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike central reasoning—which degrades gracefully or globally without clean "one-topic lesion" breaks—input modules correlate with dedicated neural hardwiring (*fixed neural architecture*) producing clean *specific breakdown patterns* (e.g., losing face recognition while reading text and solving math intact).',
    teachingTakeaway:
      'Prosopagnosia & specific aphasias = textbook evidence for *fixed neural architecture* + *characteristic modular breakdown*.',
    distractorAnalysis: {
      0: {
        trapName: 'Lashley Equipotentiality',
        whyTempting: 'Karl Lashley’s older mass-action view.',
        refutation: 'Selective focal deficits like prosopagnosia directly *refute* uniform mass-action loss for input systems.',
      },
      2: {
        trapName: 'Opposite Conclusion',
        whyTempting: 'Unrelated.',
        refutation: 'Conscious beliefs cannot restore prosopagnosic face perception even when the patient knows it’s their spouse’s voice!',
      },
      3: {
        trapName: 'Flat Denial',
        whyTempting: 'Contradicts cognitive neuropsychology.',
        refutation: 'Focal dissociations are the primary empirical signature of modular localization.',
      },
    },
  },
  {
    id: 'cac-q065',
    number: 65,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Degree of Modularity vs. All-or-Nothing Checklist',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), p. 37',
    stem: 'What common misreading of *The Modularity of Mind* (1983) does Jerry Fodor explicitly warn against regarding his nine diagnostic properties?',
    options: [
      'Assuming modularity is an *all-or-nothing* binary definition where missing one property disqualifies a system—when Fodor actually treats modularity as a *graded cluster concept* ("to some interesting extent").',
      'Assuming vision has anything to do with perception.',
      'Assuming central systems are slower than input systems.',
      'Assuming informational encapsulation exists in human perception.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor explicitly writes that his nine features form a **cluster / family of properties** that tend to co-occur in input systems—modularity is a matter of *degree* ("If a system exhibits most of these properties to an interesting extent, it’s modular"), NOT a rigid all-or-nothing classical definition!',
    teachingTakeaway:
      'Fodorian modularity is *graded* ("to some interesting extent"), with *informational encapsulation* as the decisive core.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurdity',
        whyTempting: 'Nonsense.',
        refutation: 'Vision is Fodor’s primary exemplar.',
      },
      2: {
        trapName: 'True Claim Listed as Trap',
        whyTempting: 'Notice the stem asks for a *misreading*!',
        refutation: 'Central systems really *are* slower than input systems in Fodor.',
      },
      3: {
        trapName: 'True Claim Listed as Trap',
        whyTempting: 'Read the stem carefully.',
        refutation: 'Encapsulation really *does* characterize input systems in Fodor.',
      },
    },
  },
  {
    id: 'cac-q066',
    number: 66,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'McGurk Effect as Modular Encapsulation Evidence',
    sourceAnchor: 'Harry McGurk & John MacDonald (1976); Fodor (1983)',
    stem: 'Why is the **McGurk Effect** (hearing `/da/` when audio `/ba/` is paired with video lips pronouncing `/ga/`—even when you *know* the audio track is `/ba/`) often cited alongside the Müller-Lyer illusion?',
    options: [
      'Because it proves speech perception is unencapsulated and obedient to explicit beliefs.',
      'Because audiovisual phoneme integration is *fast, mandatory, and encapsulated from conscious belief*—yet simultaneously shows *cross-modal* binding between sight and sound *inside* the speech-input system!',
      'Because it proves humans cannot hear sounds unless looking at lips.',
      'Because it demonstrates central Quinean simplicity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'The McGurk effect illustrates two subtle points about Fodorian modularity: (1) Even when you *know* the video is dubbed `/ba/`, you still irresistibly hear `/da/` (encapsulation from *central beliefs*!); (2) A single speech module can integrate *proprietary visual-lip + auditory-phoneme* cues without being open to arbitrary general beliefs!',
    teachingTakeaway:
      'McGurk = encapsulated against *central belief* ("it’s dubbed!"), while integrating *proprietary audiovisual cues* automatically!',
    distractorAnalysis: {
      0: {
        trapName: 'Belief-Access Illusion',
        whyTempting: 'Sees *visual* influence on *audition* and cries "unencapsulated!"',
        refutation: 'Encapsulation blocks *central beliefs*, not proprietary multi-sensory cues inside a speech-perception module.',
      },
      2: {
        trapName: 'Overstatement',
        whyTempting: 'Exaggerates.',
        refutation: 'Closing your eyes immediately restores clean `/ba/` hearing!',
      },
      3: {
        trapName: 'Wrong Level',
        whyTempting: 'Jargon.',
        refutation: 'McGurk is automatic early perceptual binding, not central holistic confirmation.',
      },
    },
  },
  {
    id: 'cac-q067',
    number: 67,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Why Fodor Rejects Scientific Theory-Building as Modular',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), Part IV',
    stem: 'In Part IV of *The Modularity of Mind*, why does Fodor compare central belief fixation to **scientific confirmation** (e.g., Copernican astronomy or detective work)?',
    options: [
      'To argue that scientific hypothesis testing is an encapsulated sensory module located in V1.',
      'To show that just as any discovery in optics, chemistry, or history can confirm/disconfirm an astronomical theory (*isotropy*) based on total explanatory coherence (*Quineanism*), everyday human common-sense reasoning is fundamentally global and non-modular.',
      'To prove scientists never revise their theories once formed.',
      'To endorse Cosmides & Tooby’s evolutionary psychology.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fodor famously uses *scientific confirmation* as his idealized model of central belief fixation: unlike a parser restricted to grammar rules, a scientist (or juror/detective) has no pre-fixed fence around what counts as relevant evidence (*isotropy*) and weighs hypotheses by whole-system elegance (*Quineanism*).',
    teachingTakeaway:
      'Common sense = miniature scientific confirmation → unbounded relevance (*isotropy*) + whole-web coherence (*Quineanism*).',
    distractorAnalysis: {
      0: {
        trapName: 'Total Inversion',
        whyTempting: 'Mixes Fodor’s parts.',
        refutation: 'Science is Fodor’s prime counterexample *against* central modularity.',
      },
      2: {
        trapName: 'Dogmatic Error',
        whyTempting: 'Opposite of Quinean revision.',
        refutation: 'Whole point of Quinean webs is continual rational revision.',
      },
      3: {
        trapName: 'Anachronism & Side Swap',
        whyTempting: 'Cosmides & Tooby appeared later.',
        refutation: 'Fodor (1983, 2000) fiercely opposes Massive Modularity.',
      },
    },
  },
  {
    id: 'cac-q068',
    number: 68,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Frame Problem: GOFAI vs. Fodor’s Broadened Cognitive Version',
    sourceAnchor: 'John McCarthy & Patrick Hayes (1969); Daniel Dennett (1984); Jerry Fodor (1983, 2000)',
    stem: 'How does Jerry Fodor’s **cognitive Frame Problem** expand upon the original McCarthy–Hayes AI *Frame Problem*?',
    options: [
      'McCarthy & Hayes asked how a logic robot represents what *remains unchanged* after an action without infinite "frame axioms"; Fodor broadened it to the general computational puzzle of determining which subset of an agent’s entire belief store is *relevant* to updating beliefs in any novel context without exhaustive search.',
      'McCarthy & Hayes worried about wooden picture frames in art museums; Fodor worried about eyeglasses.',
      'Both versions prove only small toy blocks-worlds need computation.',
      'Fodor solved the Frame Problem completely in 1983 using Prolog.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In symbolic AI (1969), the technical Frame Problem was avoiding writing millions of axioms stating "painting the wall doesn’t change the president’s age." Dennett (1984) and Fodor (1983, 2000) generalized this to *relevance determination* under isotropy: how does a finite mind know which background beliefs to inspect and which to ignore *without inspecting them first*?',
    teachingTakeaway:
      'Original AI Frame Problem = *non-change axioms*; Fodor’s Cognitive Frame Problem = *how do you know what’s relevant without checking everything?*',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Pun',
        whyTempting: 'Joke option.',
        refutation: 'Unrelated to picture frames or glasses.',
      },
      2: {
        trapName: 'Scope Reversal',
        whyTempting: 'Toy worlds hid the problem.',
        refutation: 'Blocks-worlds *masked* the Frame Problem precisely because they had tiny closed vocabularies!',
      },
      3: {
        trapName: 'False Victory',
        whyTempting: 'Wishful thinking.',
        refutation: 'Fodor declared the Frame Problem an unsolved crisis motivating *Fodor’s First Law*!',
      },
    },
  },
  {
    id: 'cac-q069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Max Coltheart on Modularity & Cognitive Neuropsychology',
    sourceAnchor: 'Max Coltheart, "Modularity and Cognition" (Trends in Cognitive Sciences, 1999)',
    stem: 'In cognitive neuropsychology, how did Max Coltheart (1999) revise Fodor’s modularity definition to study clinical dissociations like acquired dyslexia?',
    options: [
      'Coltheart identified **domain specificity** (not necessarily full informational encapsulation) as the essential criterion of cognitive modules, allowing higher-level cognitive subsystems (reading, face memory, calculation) to count as modular.',
      'Coltheart insisted that unless a patient fails the Müller-Lyer illusion, dyslexia cannot exist.',
      'Coltheart replaced all cognitive modules with a single undifferentiated neural mass.',
      'Coltheart defined modularity strictly by philosophical introspection rather than clinical lesions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Coltheart (1999) noted that clinical neuropsychology routinely discovers sharp double dissociations in non-peripheral domains (surface vs. phonological dyslexia, specific mathematical/lexical stores) that are clearly *domain-specific* and anatomically dissociable even if not strictly encapsulated in Fodor’s rigid sensory sense.',
    teachingTakeaway:
      'Fodor (1983) = *Encapsulation* is king; Coltheart (1999) = *Domain specificity* is enough for cognitive neuropsychology!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Clinical Rule',
        whyTempting: 'Ties dyslexia to Müller-Lyer.',
        refutation: 'Dyslexia double dissociations involve orthographic vs. phonological routes, not visual arrow illusions.',
      },
      2: {
        trapName: 'Holism Flip',
        whyTempting: 'Opposite of neuropsychology.',
        refutation: 'Coltheart is a giant of *modular* cognitive neuropsychology.',
      },
      3: {
        trapName: 'Methodological Swap',
        whyTempting: 'Inverts Coltheart’s empirical method.',
        refutation: 'Coltheart relies on rigorous lesion/behavioral double dissociations, not armchair introspection.',
      },
    },
  },
  {
    id: 'cac-q070',
    number: 70,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Narrow-Scope vs. Wide-Scope Encapsulation (Carruthers)',
    sourceAnchor: 'Peter Carruthers, The Architecture of the Mind (2006), Ch. 1',
    stem: 'How does Peter Carruthers distinguish **narrow-scope** vs. **wide-scope (processing)** encapsulation to argue central modules exist?',
    options: [
      '*Narrow-scope* encapsulation means a module cannot access *any* outside beliefs at all (Fodorian input walls); *wide-scope* encapsulation means a central module *can* query relevant databases outside itself, yet cannot access *most* of the mind’s stored beliefs while executing its frugal algorithm.',
      '*Narrow-scope* modules look through binoculars; *wide-scope* modules use wide-angle camera lenses.',
      '*Wide-scope* encapsulation means every module simultaneously reads 100% of all human knowledge.',
      'Carruthers argues central modules exhibit *narrow-scope* encapsulation while visual modules exhibit zero encapsulation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Carruthers concedes Fodor’s strict *narrow-scope* encapsulation (zero access to background beliefs) only fits peripheral input analyzers. Central adaptive modules (mindreading, cheater detection, folk biology) use *wide-scope (processing) encapsulation*: they selectively query a small, domain-relevant subset of memory while staying blind to the rest of the database—preserving tractability without Fodorian sensory walls.',
    teachingTakeaway:
      'Narrow-scope = *zero* outside memory (Fodorian eye); Wide-scope = *frugal* selective database queries (Carruthersian central module)!',
    distractorAnalysis: {
      1: {
        trapName: 'Optics Joke',
        whyTempting: 'Wordplay on "scope."',
        refutation: 'These are computational memory-access architectures, not optical lenses.',
      },
      2: {
        trapName: 'Isotropic Collapse',
        whyTempting: 'Misreads "wide."',
        refutation: 'Reading 100% of memory is *non-encapsulated isotropy*, which Carruthers rejects as computationally intractable.',
      },
      3: {
        trapName: 'Layer Swap',
        whyTempting: 'Inverts peripheral vs. central.',
        refutation: 'Vision has narrow-scope walls; central modules use wide-scope frugality.',
      },
    },
  },
  {
    id: 'cac-q071',
    number: 71,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Barrett’s Enzymatic Computation Reply to Fodor’s Routing Problem',
    sourceAnchor: 'H. Clark Barrett, "Enzymatic Computation and Cognitive Modularity" (Mind & Language, 2005)',
    stem: 'How does H. Clark Barrett’s **enzymatic computation** model respond to Jerry Fodor’s (2000) input-routing objection against Massive Modularity?',
    options: [
      'By proposing that cognitive modules passively monitor a shared representational workspace (like enzymes floating in cytoplasm), firing automatically only when inputs display structural *lock-and-key* trigger signatures—eliminating any need for a smart central triage router.',
      'By proving human brains digest protein molecules instead of computing representations.',
      'By installing one super-intelligent central homunculus at the top of the module hierarchy.',
      'By conceding Fodor is right and shrinking the brain to a single general-purpose processor.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Barrett (2005) draws an analogy from cellular biochemistry: enzymes don’t wait for a smart boss to inspect every molecule and dispatch them; enzymes diffuse through a shared pool and bind *automatically* whenever matching substrate shapes appear. Similarly, parallel modules inspect a shared blackboard/pool and fire on structural trigger patterns without an intelligent triage nurse.',
    teachingTakeaway:
      'Enzymatic modularity = passive parallel substrate-matching on a shared pool (no central triage boss needed!).',
    distractorAnalysis: {
      1: {
        trapName: 'Metaphor Literalism',
        whyTempting: 'Takes "enzyme" literally.',
        refutation: '"Enzymatic computation" is an architectural analogy for parallel pattern-triggered activation over representations.',
      },
      2: {
        trapName: 'Homunculus Admission',
        whyTempting: 'Describes the very trap Barrett avoids.',
        refutation: 'Installing a smart triage homunculus is *precisely* what Fodor accuses Massive Modularists of needing!',
      },
      3: {
        trapName: 'Surrender Error',
        whyTempting: 'Opposite side.',
        refutation: 'Barrett is defending Massive Modularity *against* Fodor.',
      },
    },
  },
  {
    id: 'cac-q072',
    number: 72,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Fodor’s Reply to Barrett / Relevance of High-Level Social Triggers',
    sourceAnchor: 'Jerry Fodor (2000, 2006); David Buller, Adapting Minds (2005)',
    stem: 'Why do critics like Jerry Fodor and David Buller argue that *enzymatic lock-and-key* triggering fails to rescue high-level evolutionary modules like *cheater detection*?',
    options: [
      'Because biological enzymes only bind to simple geometric/chemical shapes, whereas recognizing *"cheating on a social exchange"* has no fixed low-level physical/perceptual signature—determining whether taking X without giving Y counts as cheating depends on context-sensitive social beliefs!',
      'Because humans never cheat in social contracts.',
      'Because chemical enzymes do not exist inside human cells.',
      'Because Cosmides & Tooby proved cheater detection works solely by smelling pheromone molecules.',
    ],
    correctIndex: 0,
    correctExplanation:
      'An edge detector or enzyme matches fixed physical templates. But what physical features unite every act of *social cheating* (failing to file taxes, eating a friend’s snack, breaking an unspoken favor)? Zero uniform pixel or sound signature! Deciding *who counts as cheating* already demands open-ended conceptual/contextual inference—reopening Fodor’s input problem.',
    teachingTakeaway:
      'Low-level locks fit edges & phonemes; *social cheating* has no uniform physical key without contextual inference!',
    distractorAnalysis: {
      1: {
        trapName: 'Sociological Nonsense',
        whyTempting: 'Obviously false.',
        refutation: 'Social cheating is ubiquitous; the issue is how a module *recognizes* it.',
      },
      2: {
        trapName: 'Biology Falsehood',
        whyTempting: 'Absurd.',
        refutation: 'Biochemical enzymes are obviously real.',
      },
      3: {
        trapName: 'Fabricated Mechanism',
        whyTempting: 'Invented claim.',
        refutation: 'Wason studies used written text scenarios, not pheromones.',
      },
    },
  },
  {
    id: 'cac-q073',
    number: 73,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Alternative Explanations of Wason Cheater Detection (Deontic Logic)',
    sourceAnchor: 'Dan Sperber, Francesco Cara & Vittorio Girotto (1995); Patricia Cheng & Keith Holyoak (1985)',
    stem: 'What rival explanation did Sperber, Cara & Girotto (1995) and Cheng & Holyoak (1985) offer for high accuracy on Cosmides & Tooby’s social-contract Wason tasks?',
    options: [
      '*Pragmatic / Deontic Relevance*: any scenario involving *permission/obligation rules* ("If you want to do X, you must satisfy precondition Y") makes counterexamples pragmatically salient—even in *non-cheating* safety rules like "If you clean up spilled blood, you must wear rubber gloves"!',
      'Participants cheated by peeking at the answer sheet on social-contract trials.',
      'Abstract Wason tasks actually score 98% accuracy when printed in blue ink.',
      'Evolutionary modules exist only for cleaning spilled blood.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cheng & Holyoak’s *Pragmatic Reasoning Schemas* and Sperber et al.’s *Relevance Theory* showed subjects also excel (~70%+) on *precaution/permission* rules with zero evolutionary social-contract cheating (e.g., wearing gloves when handling blood, or checking underage drinkers)—suggesting general deontic obligation/relevance heuristics rather than a dedicated Pleistocene cheater-exchange module!',
    teachingTakeaway:
      'Non-cheating *precaution rules* ("wear gloves with blood") match Wason accuracy → maybe *deontic relevance*, not a cheater module!',
    distractorAnalysis: {
      1: {
        trapName: 'Methodological Cynicism',
        whyTempting: 'Joke answer.',
        refutation: 'Supervised lab tests prevented peeking.',
      },
      2: {
        trapName: 'Trivial Artifact',
        whyTempting: 'Invented.',
        refutation: 'Ink color does not solve abstract Wason conditional logic.',
      },
      3: {
        trapName: 'Absurd Over-Specificity',
        whyTempting: 'Misreads the counterexample.',
        refutation: 'The blood-gloves precaution rule was designed specifically to *disprove* evolutionary ancestral specificity!',
      },
    },
  },
  {
    id: 'cac-q074',
    number: 74,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Spelke’s Core Object Principles: Cohesion, Continuity, Contact',
    sourceAnchor: 'Elizabeth S. Spelke (1990, 2007)',
    stem: 'In Spelke’s *Core Object Knowledge* system, which three foundational principles govern infant expectations about inanimate physical bodies?',
    options: [
      '**Cohesion** (objects move as connected bounded wholes), **Continuity** (objects trace connected paths without teleporting through gaps), and **Contact** (inanimate objects act on each other only upon physical contact, not at a distance).',
      '**Color**, **Price**, and **Sentimental Value**.',
      '**Gravity inversion**, **Quantum entanglement**, and **Telekinesis**.',
      '**Syntax**, **Semantics**, and **Pragmatics**.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Spelke (1990, 2007) identified three core physical principles governing early infant object tracking: *cohesion* (connected surfaces move together), *continuity* (objects persist along unbroken spatio-temporal trajectories and don’t pass through solid barriers), and *contact* (inanimate motion requires direct physical contact—whereas *agents* can self-propel!).',
    teachingTakeaway:
      'Three Core Physics C’s: *Cohesion* (stick together), *Continuity* (no teleport/ghosting), *Contact* (no magic push at distance).',
    distractorAnalysis: {
      1: {
        trapName: 'Cultural Artifact Confusion',
        whyTempting: 'Random properties.',
        refutation: 'Color is surprisingly secondary to spatio-temporal continuity in very young infants’ object individuation!',
      },
      2: {
        trapName: 'Physics Jargon',
        whyTempting: 'Sounds scientific.',
        refutation: 'Core Knowledge explicitly *rules out* action-at-a-distance for inanimate objects.',
      },
      3: {
        trapName: 'Linguistics Crossover',
        whyTempting: 'Standard trio from language.',
        refutation: 'Those belong to linguistics, not Spelke’s object physics.',
      },
    },
  },
  {
    id: 'cac-q075',
    number: 75,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Core Number: Parallel Individuation vs. Approximate Number System (ANS)',
    sourceAnchor: 'Lisa Feigenson, Stanislas Dehaene & Elizabeth Spelke, "Core Systems of Number" (Trends in Cognitive Sciences, 2004)',
    stem: 'What are the two distinct innate Core Knowledge systems of number identified by Feigenson, Dehaene & Spelke (2004), and what are their respective **signature limits**?',
    options: [
      '(1) **Approximate Number System (ANS)** representing large magnitudes noisily subject to *Weber’s law* ratio limits (fails at 8 vs. 9 in infants); (2) **Parallel Individuation (Object-File System)** tracking *exact* small sets up to **3 items**—collapsing completely when comparing 4 vs. 1 or 4 vs. 2!',
      '(1) Exact mental abacus up to 1,000; (2) Calculus differentiation module.',
      '(1) Verbal English counting up to 10; (2) Roman numeral recognition.',
      'Both systems represent exact cardinalities up to 50 with zero ratio limits.',
    ],
    correctIndex: 0,
    correctExplanation:
      'A classic developmental discovery! Infants crawling toward cracker buckets reliably pick 3 crackers over 2 crackers, and 2 over 1—yet choose *at random* between **4 crackers and 1 cracker**! Why? Parallel Individuation holds at most ~3 discrete object files; putting 4 in a bucket overflows the 3-slot object-file buffer, while the ANS only discriminates ~1:2 or 2:3 *ratios* in young infants (failing 2:3 or close small-set comparisons when tracking individuals)!',
    teachingTakeaway:
      'ANS = large noisy *ratios* (Weber’s law); Parallel Individuation = exact 1–3 object slots (breaks at 4 vs. 1 crackers!).',
    distractorAnalysis: {
      1: {
        trapName: 'Exaggerated Genius Baby',
        whyTempting: 'Overstates nativism.',
        refutation: 'Exact arithmetic above 3 requires Carey-style linguistic bootstrapping.',
      },
      2: {
        trapName: 'Cultural Symbol Error',
        whyTempting: 'Confuses Core Knowledge with acquired symbols.',
        refutation: 'Both ANS and Parallel Individuation operate in pre-verbal human infants, macaques, and chicks.',
      },
      3: {
        trapName: 'Limit Denial',
        whyTempting: 'Ignores the signature limits proving two separate systems exist.',
        refutation: 'The 3-item ceiling and Weber-fraction ratio limit are the *exact signatures* separating the two core systems.',
      },
    },
  },
  {
    id: 'cac-q076',
    number: 76,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Core Agency System vs. Core Object Physics',
    sourceAnchor: 'György Gergely, Zoltán Nádasdy, Gergely Csibra & Szilvia Bíró (1995); Spelke (2007)',
    stem: 'How do infants distinguish a **goal-directed Agent** from an **inanimate Object** in Core Knowledge (e.g., Gergely & Csibra’s jumping-circle paradigm)?',
    options: [
      'Only agents require faces and fur; geometric circles can never trigger core agency.',
      'Core Agency responds to *self-propelled motion*, *action-at-a-distance contingency*, and *teleological efficiency* (expecting an agent to take the shortest straight path once an obstacle is removed rather than leaping needlessly)—even when the agent is a simple 2D animated circle!',
      'Infants assume all inanimate blocks have conscious goals until age five.',
      'Core Agency applies only when parents verbally explain intentions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Gergely & Csibra’s classic study, 9–12-month-olds watch a small circle hop over a barrier to reach a large circle. When the barrier is removed, infants look *longer* (surprised!) if the small circle keeps making the pointless hopping arc instead of taking the newly opened *efficient straight path*—proving abstract *rational-efficiency goal attribution* independent of human faces!',
    teachingTakeaway:
      'Agents self-propel and optimize path efficiency (hop over wall → straight line when wall vanishes), even as plain circles!',
    distractorAnalysis: {
      0: {
        trapName: 'Surface Feature Trap',
        whyTempting: 'Assumes faces/eyes are mandatory.',
        refutation: 'Even featureless geometric shapes trigger rational goal expectation via *contingent self-propelled motion* + *efficiency*.',
      },
      2: {
        trapName: 'Piagetian Animism',
        whyTempting: 'Piaget claimed young kids are animistic.',
        refutation: 'Core Object and Core Agency systems dissociate cleanly in infancy: inanimate balls obey Contact; agents self-propel.',
      },
      3: {
        trapName: 'Language Dependence',
        whyTempting: 'Denies pre-verbal core agency.',
        refutation: '6–12-month-old pre-verbal infants pass Woodward and Gergely–Csibra agency tasks.',
      },
    },
  },
  {
    id: 'cac-q077',
    number: 77,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Anumeric Cultures (Pirahã / Mundurukú) & Carey’s Bootstrapping',
    sourceAnchor: 'Peter Gordon (2004); Michael Frank et al. (2008); Susan Carey (2009)',
    stem: 'What crucial evidence do studies of anumeric populations (such as the Pirahã or adult Nicaraguan homesigners lacking exact count words above 2–3) provide for **Carey’s Quinian Bootstrapping**?',
    options: [
      'They show humans possess fully formed innate exact concepts like SEVEN and SEVENTEEN even without any count words or fingers.',
      'They show adults with intact human brains and normal ANS ratio estimation *still fail exact cardinality matching* on sets above 3–4 (matching 7 spools accurately only approximately, not +1 exact!)—confirming cultural *count-list placeholders* are necessary to bootstrap exact large integers.',
      'They prove anumeric adults lack Spelke’s Approximate Number System.',
      'They show language makes people *worse* at counting exact sets.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If exact integers (SEVEN, ELEVEN) were innate Fodorian Mentalese concepts merely waiting to be triggered by seeing seven rocks, Pirahã adults and deaf homesigners without number words would trivially perform exact 1-to-1 matching for 7 or 9 objects. Instead, Frank et al. (2008) and Spaepen et al. (2011) found they perform with *Weber-law approximation*, proving linguistic placeholder scaffolding creates the exact-integer breakthrough!',
    teachingTakeaway:
      'Intact ANS + missing count words → approximate matching above 3 → proves exact integers require *linguistic bootstrapping*!',
    distractorAnalysis: {
      0: {
        trapName: 'Fodorian Prediction Failure',
        whyTempting: 'What radical nativism predicted!',
        refutation: 'Exact matching failures above 3–4 in healthy adults directly *falsify* innate exact large integers.',
      },
      2: {
        trapName: 'False Deficit',
        whyTempting: 'Misinterprets exact-match failures.',
        refutation: 'Their ANS works completely normally—matching the Core Knowledge prediction!',
      },
      3: {
        trapName: 'Inverse Conclusion',
        whyTempting: 'Nonsense.',
        refutation: 'Count-list language is *what unlocks* exact unbounded cardinality.',
      },
    },
  },
  {
    id: 'cac-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Carey’s Subset-Knowers ("Give-a-Number" Task)',
    sourceAnchor: 'Karen Wynn (1990); Susan Carey, The Origin of Concepts (2009), Ch. 8',
    stem: 'In the *Give-a-Number* task, a 3-year-old child fluently recites *"one, two, three, four, five, six"* when pointing at toys, reliably hands you exactly 1 or 2 marbles when asked, yet grabs a random handful of 5 or 7 marbles when asked for *"four."* What stage is this child in?',
    options: [
      'A **2-knower (Subset-Knower)**: she has anchored "one" and "two" to Core Parallel Individuation yet treats "three, four, five, six" as *uninterpreted placeholders* prior to inducing the Cardinal Principle.',
      'A **Cardinal-Principle Knower** who simply dislikes the number four.',
      'A complete **Pre-Knower** who cannot even distinguish 1 marble from 2 marbles.',
      'A Fodorian Adult Atomist suffering from prosopagnosia.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wynn (1990) and Carey (2009) discovered children crawl sequentially through *1-knower → 2-knower → 3-knower* stages over roughly a year—memorizing the verbal count sequence *before* knowing what numbers above 2–3 denote—before suddenly grasping the **Cardinal Principle** (jumping overnight to *4, 5, 6, 7...* all at once)!',
    teachingTakeaway:
      'Subset-knowers crawl 1 → 2 → 3 slowly, then jump instantaneously to *all* counts upon cracking the Cardinal Principle!',
    distractorAnalysis: {
      1: {
        trapName: 'Stage Misclassification',
        whyTempting: 'Sees fluent counting recitation ("1,2,3,4,5,6") and assumes mastery.',
        refutation: 'Reciting the count list precedes grasping the *Cardinal Principle* by months!',
      },
      2: {
        trapName: 'Pre-Knower Confusion',
        whyTempting: 'Confuses 2-knower with 0-knower.',
        refutation: 'She *reliably gives 1 and 2*—showing she is a 2-knower, not a pre-knower.',
      },
      3: {
        trapName: 'Irrelevant Syndrome',
        whyTempting: 'Random jargon.',
        refutation: 'Prosopagnosia is face blindness.',
      },
    },
  },
  {
    id: 'cac-q079',
    number: 79,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Barsalou’s Perceptual Symbol Systems vs. Classic Humean Images',
    sourceAnchor: 'Lawrence W. Barsalou, "Perceptual Symbol Systems" (BBS, 1999); Jesse Prinz (2002)',
    stem: 'How do Lawrence Barsalou (1999) and Jesse Prinz (2002) defend Neo-Empiricism against Bishop Berkeley’s classic objection to John Locke’s "abstract triangle image" (*an image must be either scalene or equilateral, so it can’t represent ALL triangles*)?',
    options: [
      'By abandoning sensory representations completely in favor of amodal Mentalese strings.',
      'By arguing perceptual symbols/proxytypes are **schematic, componential, selective neural activations** extracted via attention (representing *3-sidedness* without fixing exact angles) plus dynamic context-sensitive *simulators* rather than static holistic snapshots.',
      'By claiming human brains can literally draw a triangle that is simultaneously equilateral and scalene.',
      'By agreeing with Berkeley that triangles do not exist.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hume and Locke were vulnerable to Berkeley’s objection if concepts were static, fully determinate mental paintings. Barsalou’s *Perceptual Symbol Systems* and Prinz’s *Proxytypes* respond that perceptual attention selects *schematic, partial, multimodal feature maps* (omitting irrelevant angle details) and binds them dynamically into generative *simulators* rather than literal Polaroid pictures!',
    teachingTakeaway:
      'Neo-Empiricist proxytypes ≠ static mental Polaroids; they are *schematic, attention-filtered neural simulators*!',
    distractorAnalysis: {
      0: {
        trapName: 'Rationalist Capitulation',
        whyTempting: 'That’s Fodor’s move.',
        refutation: 'Barsalou & Prinz specifically defend *modal perceptual* cognition against amodal Mentalese.',
      },
      2: {
        trapName: 'Logical Contradiction',
        whyTempting: 'Literal misreading of Locke.',
        refutation: 'Selective *omission* of angle features is how schematic abstraction avoids contradiction.',
      },
      3: {
        trapName: 'Anti-Realism Slip',
        whyTempting: 'Berkeley was an idealist.',
        refutation: 'Prinz & Barsalou are realists about categories and perceptual features.',
      },
    },
  },
  {
    id: 'cac-q080',
    number: 80,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Mahon & Caramazza’s Grounding-by-Interaction Critique of Neo-Empiricism',
    sourceAnchor: 'Bradford Z. Mahon & Alfonso Caramazza, "A Critical Look at the Embodied Cognition Hypothesis" (2008)',
    stem: 'When fMRI shows motor cortex ("kick" leg areas) activating while subjects read action verbs, how do Bradford Mahon & Alfonso Caramazza (2008) challenge Prinz/Barsalou *Concept Empiricism*?',
    options: [
      'They argue motor/sensory activation can be **downstream spreading activation** (*grounding-by-interaction*) *from* an **amodal conceptual core**—so neuroimaging correlation alone cannot prove concepts are *constituted* by sensory-motor proxytypes (supported by apraxia patients who can’t pantomime hammering yet still understand the concept HAMMER!).',
      'They deny fMRI scanners detect blood-oxygen signals in motor cortex.',
      'They argue leg muscles literally kick whenever anyone hears a verb.',
      'They conclude all concepts are identical to muscle twitches.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mahon & Caramazza’s *Grounding-by-Interaction* critique is the classic methodological check on embodied/neo-empiricist neuroimaging: observing motor cortex light up when reading *"kick"* doesn’t prove the concept IS motor imagery—an amodal concept might simply activate associated motor imagery downstream! And clinical *dissociations* (apraxics losing motor execution while retaining conceptual comprehension) favor distinct amodal cores interacting with modal systems.',
    teachingTakeaway:
      'Sensory/motor fMRI activation ≠ constitution: could be *downstream spreading activation* from an amodal concept! (Double-check with apraxia lesions.)',
    distractorAnalysis: {
      1: {
        trapName: 'Tech Denial',
        whyTempting: 'Absurd.',
        refutation: 'Mahon & Caramazza accept the fMRI data—they contest its *causal/constitutive interpretation*!',
      },
      2: {
        trapName: 'Exaggeration',
        whyTempting: 'Literalism.',
        refutation: 'Sub-threshold cortical activation doesn’t cause overt kicking.',
      },
      3: {
        trapName: 'Behaviorist Collapse',
        whyTempting: 'Opposite of Mahon & Caramazza.',
        refutation: 'They defend *amodal symbolic* conceptual representation!',
      },
    },
  },
  {
    id: 'cac-q081',
    number: 81,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Characteristic Ontogeny of Fodorian Modules',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 100–101',
    stem: 'What does Property 9 of Fodorian modules—**characteristic ontogenetic pace and sequencing**—mean?',
    options: [
      'Modular capacities (like early phonemic tuning or stereoscopic vision) develop on a regular, endogenously guided biological timetable largely uniform across normal cultures, rather than depending on arbitrary idiosyncratic schooling.',
      'Modules appear instantaneously at age 25 after completing college.',
      'Children can only learn vision after reading Fodor’s 1983 book.',
      'Every module develops in a completely random order depending on favorite foods.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Property 9 notes that modular input systems unfold along predictable, maturationally constrained developmental schedules (e.g., binocular disparity onset around ~4 months, native-phoneme narrowing in the first year), contrasting with highly variable cultural acquisition of chess or calculus.',
    teachingTakeaway:
      'Characteristic ontogeny = uniform biological developmental schedule across environments (vision/speech vs. calculus/chess).',
    distractorAnalysis: {
      1: {
        trapName: 'Timeline Inversion',
        whyTempting: 'Prefrontal executive control matures in the mid-20s.',
        refutation: 'Input modules mature very early in infancy/childhood, unlike late prefrontal control.',
      },
      2: {
        trapName: 'Joke Option',
        whyTempting: 'Comical.',
        refutation: 'Ontogeny is biological maturation.',
      },
      3: {
        trapName: 'Randomness Error',
        whyTempting: 'Opposite of "characteristic pace and sequencing."',
        refutation: 'The phrase explicitly emphasizes *predictable, species-typical regularity*.',
      },
    },
  },
  {
    id: 'cac-q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Chomsky’s Poverty of the Stimulus vs. Pullum & Scholz Critique',
    sourceAnchor: 'Geoffrey Pullum & Barbara Scholz (2002); Robert Berwick, Paul Pietroski, Beracah Yankama & Noam Chomsky (2011)',
    stem: 'How did Geoffrey Pullum and Barbara Scholz (2002) challenge Chomsky’s *Poverty of the Stimulus* argument, and how did Berwick et al. (2011) respond?',
    options: [
      'Pullum & Scholz showed corpus data (Wall Street Journal, child-directed speech) actually contains *more* complex auxiliary-fronting examples than nativists claimed; Berwick et al. replied that *mere occurrence* in rare corpora still leaves vast *negative-evidence / cross-clause generalization gaps* requiring innate structure-dependent biases.',
      'Pullum & Scholz proved infants never hear any verbs before age five.',
      'Berwick et al. conceded human language has zero hierarchical tree structure.',
      'Pullum & Scholz discovered children learn English grammar exclusively from genetic DNA base pairs with zero audio input.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pullum & Scholz (2002) contested Chomsky’s empirical premise by finding real auxiliary-inversion specimens in corpora. Berwick, Pietroski, Yankama & Chomsky (2011) rejoined that spotting 0.01% positive examples doesn’t explain *why* toddlers generalize *structure-dependently* across rare constructions without receiving systematic negative correction on ungrammatical linear strings.',
    teachingTakeaway:
      'Corpus examples exist (Pullum & Scholz) — yet *negative evidence* and *uniform structure-dependent leaps* still fuel the nativist debate (Berwick et al.)!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Data Claim',
        whyTempting: 'Exaggeration.',
        refutation: 'Children hear thousands of verbs daily; the issue is *structural rareness*.',
      },
      2: {
        trapName: 'Position Reversal',
        whyTempting: 'Swaps Chomsky’s core thesis.',
        refutation: 'Chomsky & Berwick fiercely *defend* hierarchical syntactic structure.',
      },
      3: {
        trapName: 'Genetic Determinism Caricature',
        whyTempting: 'Mistakes Pullum & Scholz for ultra-nativists.',
        refutation: 'Pullum & Scholz are *empiricist critics* of Poverty of the Stimulus!',
      },
    },
  },
  {
    id: 'cac-q083',
    number: 83,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Carruthers’s Cognitive Conception of Language vs. Communicative Conception',
    sourceAnchor: 'Peter Carruthers (2002, 2006), "The Cognitive Functions of Language" (BBS)',
    stem: 'What distinguishes Carruthers’s **Cognitive Conception of Language** from the standard **Communicative Conception of Language**?',
    options: [
      'The Communicative view holds language evolved solely as an output channel to transmit already-formed Mentalese thoughts to other people; Carruthers’s *Cognitive Conception* holds natural-language Logical Form (inner speech) is *constitutively recruited inside the brain* as the shared representational medium integrating outputs across domain-specific modules.',
      'The Cognitive Conception claims humans cannot speak aloud to other people.',
      'The Communicative view claims only bees use language.',
      'Carruthers argues inner speech prevents cross-modular thinking.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under Fodor’s *Communicative* picture, thought happens purely in Mentalese and English is merely an encoder/decoder for talking. Carruthers (2002, 2006) argues that in a massively modular brain lacking a domain-general central processor, the *Language Faculty* (receiving inputs from vision, ToM, folk physics, and spatial modules) creates the single multi-domain representational arena (*inner speech*) enabling uniquely human flexible abduction!',
    teachingTakeaway:
      'Communicative = external telegraph for Mentalese; Carruthers’s Cognitive = internal *cross-modular integration bus*!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Exclusion',
        whyTempting: 'Overstates "cognitive."',
        refutation: 'Obviously language *also* serves communication—Carruthers argues it serves *both*!',
      },
      2: {
        trapName: 'Zoological Joke',
        whyTempting: 'Bees have waggle dances.',
        refutation: 'Standard cognitive science focuses on human communication.',
      },
      3: {
        trapName: 'Exact Inversion',
        whyTempting: 'Reverses Carruthers’s central claim.',
        refutation: 'Inner speech is *what makes* cross-modular thought possible for Carruthers!',
      },
    },
  },
  {
    id: 'cac-q084',
    number: 84,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: '2023–2026 Frontier: Chain-of-Thought Scratchpads vs. Carruthers’s Inner Speech',
    sourceAnchor: 'Carruthers (2006); Contemporary LLM Chain-of-Thought & Neuro-Symbolic Architectures (2023–2026)',
    stem: 'Why do AI researchers sometimes compare **Chain-of-Thought (CoT) natural-language scratchpads** in LLMs to Peter Carruthers’s *Cognitive Conception of Language*?',
    options: [
      'Because serializing intermediate natural-language tokens back into the context window lets an otherwise bounded forward-pass architecture integrate multiple specialized capabilities step by step—turning externalized language into a *constitutive workspace for complex reasoning* rather than just an output report.',
      'Because Chain-of-Thought forces LLMs to pass Baillargeon’s drawbridge looking-time test with physical eyeballs.',
      'Because CoT eliminates all tokens and runs purely in analog retinal photoreceptors.',
      'Because Carruthers proved only biological carbon can generate intermediate sentences.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Without CoT, a single transformer forward pass has fixed bounded depth (like fast encapsulated inference). Writing intermediate *natural-language tokens* into context gives the model a persistent shared workspace where disparate learned heuristics (math, world knowledge, logic) compose sequentially—strikingly paralleling Carruthers’s claim that natural-language inner speech integrates modular outputs!',
    teachingTakeaway:
      'CoT scratchpad = silicon analogue of Carruthers’s *inner speech* overcoming single-pass modular depth limits!',
    distractorAnalysis: {
      1: {
        trapName: 'Modality Confusion',
        whyTempting: 'Mixes infant physics with text CoT.',
        refutation: 'Text CoT operates on linguistic tokens, not infant physical eyeballs.',
      },
      2: {
        trapName: 'Technical Falsehood',
        whyTempting: 'Nonsense.',
        refutation: 'CoT explicitly *adds* generated language tokens.',
      },
      3: {
        trapName: 'Biological Chauvinism',
        whyTempting: 'Misattributes Searle-like claims to Carruthers.',
        refutation: 'Carruthers is a computational functionalist about cognitive architectures.',
      },
    },
  },
  {
    id: 'cac-q085',
    number: 85,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Sperber’s Metarepresentational Module',
    sourceAnchor: 'Dan Sperber, "Metarepresentations in an Evolutionary Perspective" (2000)',
    stem: 'In Dan Sperber’s Massively Modular architecture, what crucial problem does the **metarepresentational module** solve?',
    options: [
      'It enables humans to represent *representations themselves* (e.g., *"Alice believes that..."*, *"The sign says that..."*, ironic or metaphorical claims)—allowing cultural transmission, epistemic vigilance, and cross-domain reflection despite modular specialization.',
      'It controls involuntary knee-jerk spinal reflexes.',
      'It prevents humans from ever believing false rumors.',
      'It reduces human language exclusively to single-word grunts.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sperber argues humans possess a specialized *metarepresentational module* (co-evolving with communication and Theory of Mind) whose proper domain is *representations* (beliefs, utterances, reasons). By embedding another module’s output inside *"It seems likely that P"* or *"Bob claimed P"*, metarepresentation supports critical skepticism (*epistemic vigilance*) and cultural spread of abstract ideas!',
    teachingTakeaway:
      'Metarepresentational module = representing thoughts/claims *as representations* → enables skepticism, irony, and cultural science.',
    distractorAnalysis: {
      1: {
        trapName: 'Spinal Reflex Error',
        whyTempting: 'Lower-level.',
        refutation: 'Metarepresentation is the *highest* reflective social/epistemic module.',
      },
      2: {
        trapName: 'Infallibility Myth',
        whyTempting: 'Overstates epistemic vigilance.',
        refutation: 'Epistemic vigilance filters misinformation imperfectly—humans still fall for rumors.',
      },
      3: {
        trapName: 'Absurd Reduction',
        whyTempting: 'Nonsense.',
        refutation: 'Metarepresentation powers complex recursive syntax and pragmatics.',
      },
    },
  },
  {
    id: 'cac-q086',
    number: 86,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Carey vs. Spelke: Continuity vs. Conceptual Discontinuity',
    sourceAnchor: 'Susan Carey (2009); Elizabeth Spelke (2007, 2022)',
    stem: 'Where do developmental allies **Elizabeth Spelke** and **Susan Carey** subtly diverge on the relationship between Core Knowledge and adult scientific/mathematical concepts?',
    options: [
      'Spelke often emphasizes *developmental continuity* (higher concepts assemble by combining innate Core Knowledge systems via language), whereas Carey insists *Quinian Bootstrapping* creates genuine **conceptual discontinuity / incommensurability** with strictly *new expressive power* unattainable from Core Knowledge combinations alone.',
      'Spelke is a strict behaviorist who denies infants have innate object knowledge; Carey says infants know quantum mechanics.',
      'Carey denies Core Knowledge exists at all.',
      'Spelke rejects language completely while Carey says babies speak fluently at birth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Though close collaborators (and co-authors on early Core Knowledge papers!), Spelke leans slightly toward *combinatorial continuity* (language links Core Object + Core Number + Core Geometry), whereas Carey stresses *Kuhnian conceptual revolution*: adult *integer* or *weight vs. density* concepts are *incommensurable* with Core Knowledge primitives and require qualitative bootstrapping leaps!',
    teachingTakeaway:
      'Spelke = *combinatorial continuity* linking core kernels; Carey = *Kuhnian discontinuity* via placeholder bootstrapping!',
    distractorAnalysis: {
      1: {
        trapName: 'Extreme Caricature',
        whyTempting: 'Inverts Spelke completely!',
        refutation: 'Spelke is the founder of *Core Knowledge* nativism!',
      },
      2: {
        trapName: 'Alliance Denial',
        whyTempting: 'Overstates their debate.',
        refutation: 'Carey *builds directly upon* Spelke’s Core Knowledge (Ch. 2–4 of *Origin of Concepts*).',
      },
      3: {
        trapName: 'Absurd Exaggeration',
        whyTempting: 'Joke option.',
        refutation: 'Spelke *highlights* natural language as the combinatorial glue linking core systems!',
      },
    },
  },
  {
    id: 'cac-q087',
    number: 87,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Carey on Weight vs. Density Conceptual Change',
    sourceAnchor: 'Susan Carey, The Origin of Concepts (2009), Ch. 10 (Smith, Carey & Wiser 1985)',
    stem: 'Why does Susan Carey cite children’s confusion between **weight** and **density** (e.g., claiming a tiny piece of Styrofoam weighs "nothing" or that heavy objects always sink) as evidence for *incommensurable conceptual change* rather than simple fact-accumulation?',
    options: [
      'Because young children operate with a *single undifferentiated concept* (`heavy-for-size / felt-weight`) that cannot even formulate the distinction between *extensive* weight and *intensive* density—requiring holistic theory restructuring before the two concepts separate.',
      'Because schools deliberately lie to 5-year-olds about Styrofoam.',
      'Because Styrofoam violates Spelke’s Core Continuity principle.',
      'Because weight and density are identical physical properties in Newtonian physics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Smith, Carey & Wiser (1985) showed pre-restructuring children don’t simply hold false beliefs *about* density—they possess an *undifferentiated* proto-concept merging heaviness, size, and material density! Just like *heat vs. temperature* in the history of physics, differentiating *weight* (extensive) from *density* (intensive) requires Kuhnian local incommensurability and conceptual restructuring.',
    teachingTakeaway:
      'Weight/density (like heat/temperature) shows *undifferentiated proto-concepts* splitting via Kuhnian conceptual change!',
    distractorAnalysis: {
      1: {
        trapName: 'Cynical Nonsense',
        whyTempting: 'Joke.',
        refutation: 'The confusion arises spontaneously from naive tactile intuition.',
      },
      2: {
        trapName: 'Principle Mismatch',
        whyTempting: 'Mixes Spelke’s physics.',
        refutation: 'Styrofoam moves continuously and coherently—it obeys Core Continuity.',
      },
      3: {
        trapName: 'Physics Error',
        whyTempting: 'False.',
        refutation: 'Weight (force/mass) is extensive; density (mass/volume) is intensive.',
      },
    },
  },
  {
    id: 'cac-q088',
    number: 88,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Rey & Fodorian Skepticism Toward Carey’s Bootstrapping',
    sourceAnchor: 'Georges Rey (2014); Jerry Fodor, LOT 2 (2008)',
    stem: 'How do Fodorian radical nativists (e.g., Georges Rey; Fodor in *LOT 2*) push back against Susan Carey’s *Quinian Bootstrapping*?',
    options: [
      'They argue that executing *analogical mapping*, *one-to-one correspondence*, and *inductive generalization* over the count list already presupposes innate logical/relational machinery with equivalent expressive power—so bootstrapping only *assembles* pre-existing innate primitives rather than creating new ones ex nihilo.',
      'They claim children never learn to count past three in their entire lives.',
      'They insist Pirahã adults secretly solve calculus silently.',
      'They abandon Mentalese for Skinnerian operant conditioning.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *LOT 2* (2008) and Rey (2014), nativists press a sharp conceptual reply: if the child’s bootstrapping engine can induce *"every +1 word step maps to adding one individual,"* then the logical primitives (`ONE`, `PLUS`, `NEXT`, `SET-SIZE`) were *already* available in the child’s Mentalese hypothesis space! Carey counters that *combining* sub-conceptual Core Knowledge + language symbols *is* how genuinely novel lexical concepts come into existence.',
    teachingTakeaway:
      'Nativist counterpunch: If you can induce "+1 successor," didn’t your Mentalese already contain `PLUS-ONE`?!',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'Obviously false.',
        refutation: 'Everyone agrees 4-year-olds learn to count past three.',
      },
      2: {
        trapName: 'False Ethnography',
        whyTempting: 'Unfounded.',
        refutation: 'Exact large-set matching tasks specifically tested Pirahã participants non-verbally.',
      },
      3: {
        trapName: 'Tradition Flip',
        whyTempting: 'Total opposite of Fodor/Rey.',
        refutation: 'Fodor and Rey are ultra-rationalist Mentalese defenders.',
      },
    },
  },
  {
    id: 'cac-q089',
    number: 89,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Wynn’s 1992 Infant Addition/Subtraction Looking-Time Study',
    sourceAnchor: 'Karen Wynn, "Addition and Subtraction by Human Infants" (Nature, 1992)',
    stem: 'In Karen Wynn’s (1992) classic *Nature* experiment, 5-month-olds watch one Mickey Mouse doll placed behind a screen, watch a second doll placed behind the screen (`1 + 1`), and then see the screen drop to reveal either *2 dolls* (expected) or *1 doll* (impossible). What did longer looking at *1 doll* demonstrate—and what alternative did critics propose?',
    options: [
      'Wynn argued infants compute exact `1 + 1 = 2` expectations via Core small-object tracking; critics (Simon 1997; Cohen & Marks) cautioned infants might merely track *individual object files* or *continuous surface area/contour* rather than genuine abstract arithmetic.',
      'It proved 5-month-olds can solve quadratic equations.',
      'Infants looked longer at 2 dolls because they hated Mickey Mouse.',
      'It proved infants lack object permanence completely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wynn (1992) showed 5-month-olds notice `1 + 1 = 1` and `2 - 1 = 2` violations. Subsequent controls (Feigenson, Carey & Spelke 2002) revealed that when *continuous area* vs. *discrete count* conflict for 1 vs. 2 objects, infants sometimes track continuous *stuff/surface area* rather than pure abstract number—refining Wynn’s claim into *Core Object-File* tracking rather than symbolic arithmetic!',
    teachingTakeaway:
      'Wynn (1992): `1 + 1 ≠ 1` in 5-month-olds—yet later controls showed *object-files & area* compete with pure abstract number!',
    distractorAnalysis: {
      1: {
        trapName: 'Hyperbole',
        whyTempting: 'Exaggerates.',
        refutation: 'Infants fail `4 - 1` immediately because of the 3-object-file limit.',
      },
      2: {
        trapName: 'Result Inversion',
        whyTempting: 'Wrong condition.',
        refutation: 'Infants looked longer at the *mathematically unexpected* outcome (`1` after `1+1`, `2` after `2-1`).',
      },
      3: {
        trapName: 'Total Reversal',
        whyTempting: 'Opposite.',
        refutation: 'Tracking dolls hidden behind a screen *presupposes* object permanence.',
      },
    },
  },
  {
    id: 'cac-q090',
    number: 90,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Nativism vs. Empiricism: What Does "Innate" Mean?',
    sourceAnchor: 'Richard Samuels, "Nativism in Cognitive Science" (Mind & Language, 2002)',
    stem: 'Why does philosopher Richard Samuels (2002) propose defining **innateness** in cognitive science as **psychological primitiveness** (not acquired by any psychological/learning process, even though environmental triggers and biology are required)?',
    options: [
      'Because defining "innate" as *"100% genetically determined without any environment"* or *"present at birth"* fails—genes always interact with environment, and late-maturing traits (puberty, stereoscopic depth at 4 months) can still be psychologically innate!',
      'Because "innate" means learned through university lectures.',
      'Because psychological primitiveness means neurons do not exist.',
      'Because Samuels denies biological DNA influences cognition.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Samuels (2002) cuts through muddled nature/nurture debates: *nothing* biological is "purely genetic without environment" (nutrition, oxygen, light matter!), nor must innate traits appear at birth (teeth and bipedal gait mature later). A cognitive structure is **innate** iff no *psychological learning/inference process* explains how the organism got it (*psychological primitiveness*).',
    teachingTakeaway:
      'Samuels’s clean definition: Innate = *Psychologically Primitive* (acquired via biological maturation/triggering, NOT psychological learning).',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Opposite',
        whyTempting: 'Defines "learned."',
        refutation: 'University lectures are the epitome of psychological learning.',
      },
      2: {
        trapName: 'Anti-Neuroscience',
        whyTempting: 'Misreads "psychological."',
        refutation: 'Psychological primitiveness means *non-psychological (biological/developmental)* etiology explains its origin!',
      },
      3: {
        trapName: 'Biology Denial',
        whyTempting: 'Opposite.',
        refutation: 'Samuels’s account specifically links psychological primitives to biological/genetic development.',
      },
    },
  },
  {
    id: 'cac-q091',
    number: 91,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Domain-General vs. Domain-Specific Learning (Elman et al. Rethinking Innateness)',
    sourceAnchor: 'Jeffrey Elman, Elizabeth Bates, Mark Johnson et al., Rethinking Innateness (MIT Press, 1996)',
    stem: 'How do Connectionist Neuroconstructivists (Elman, Bates, Karmiloff-Smith in *Rethinking Innateness*, 1996) reinterpret adult modular brain specialization without positing innate domain-specific representational modules?',
    options: [
      'Through **emergent modularization**: starting from small domain-general *architectural and timing constraints* (e.g., differential cortical connectivity, small initial working-memory windows), interaction with structured environmental input gradually *modularizes* specialized cortical circuits over development.',
      'By asserting newborn babies arrive with 500 fully wired Fodorian modules carved in stone.',
      'By denying adult brains ever exhibit specialized areas like the Fusiform Face Area.',
      'By proving infants are Cartesian immaterial minds.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Annette Karmiloff-Smith and Elman et al. (1996) distinguish *innate modularity* (pre-wired domain representations) from **gradual modularization** (*neuroconstructivism*): tiny non-domain-specific differences in cortical timing, wiring density, and sensory projections lead neural networks to self-partition into specialized adult modules (like the Visual Word Form Area—clearly not genetically innate for reading!) via experience.',
    teachingTakeaway:
      'Neuroconstructivism: Adult modules are *developmental outcomes* (*modularization*), not necessarily innate starting boxes!',
    distractorAnalysis: {
      1: {
        trapName: 'Hard Nativism Swap',
        whyTempting: 'Swaps Elman for Cosmides–Tooby.',
        refutation: 'Elman et al. explicitly argue *against* innate pre-specified representational modules.',
      },
      2: {
        trapName: 'Adult Specialization Denial',
        whyTempting: 'Confuses developmental origin with adult outcome.',
        refutation: 'Neuroconstructivists fully accept adult specialized cortical regions (FFA, VWFA)—as *emergent* outcomes!',
      },
      3: {
        trapName: 'Dualism Error',
        whyTempting: 'Nonsense.',
        refutation: '*Rethinking Innateness* is deeply grounded in developmental neuroscience and PDP networks.',
      },
    },
  },
  {
    id: 'cac-q092',
    number: 92,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Dehaene’s Neuronal Recycling Hypothesis & Cultural Modularity',
    sourceAnchor: 'Stanislas Dehaene & Laurent Cohen, "Cultural Recycling of Cortical Maps" (Neuron, 2007)',
    stem: 'Why does the existence of the **Visual Word Form Area (VWFA)**—a remarkably consistent left ventral occipitotemporal region specialized for reading written letters—pose a puzzle for strict evolutionary nativism, and how does Stanislas Dehaene solve it?',
    options: [
      'Writing was invented only ~5,400 years ago (far too recently for dedicated biological reading genes), yet reading *recycles* an evolutionarily older cortical map wired for T-junctions and object contours (**Neuronal Recycling**)—repurposing its *actual domain* without waiting for new natural selection.',
      'Homo sapiens evolved reading genes 6 million years ago before speech existed.',
      'The VWFA proves reading is entirely unlocalized across the cerebellum.',
      'Dehaene claims illiterate adults have zero neurons in ventral occipitotemporal cortex.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dehaene’s *Neuronal Recycling* cleanly marries neuroscience with Sperber’s *proper vs. actual domain*: reading is culturally brand-new, yet letter shapes culturally evolved to match the exact vertex/junction tuning curves of primate ventral object recognition—allowing literacy to hijack and refine a predictable cortical patch!',
    teachingTakeaway:
      '5,400-year-old reading can’t be biologically evolved—so it *recycles* primate object-junction cortex (Sperber’s *actual domain*!).',
    distractorAnalysis: {
      1: {
        trapName: 'Impossible Timeline',
        whyTempting: 'Invents Pleistocene reading.',
        refutation: 'Sumerian cuneiform emerged ~3400 BCE.',
      },
      2: {
        trapName: 'Localization Denial',
        whyTempting: 'False.',
        refutation: 'The VWFA shows striking anatomical consistency across scripts (Latin, Chinese, Arabic).',
      },
      3: {
        trapName: 'Absurd Neurobiology',
        whyTempting: 'Nonsense.',
        refutation: 'In illiterate adults, that exact cortex processes *faces, houses, and objects*—which reading partially displaces/shares.',
      },
    },
  },
  {
    id: 'cac-q093',
    number: 93,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Fodor’s "Modularity of Mind" vs. Computational Tractability',
    sourceAnchor: 'Jerry Fodor (1983), Part III & IV',
    stem: 'Why does Fodor argue that *encapsulation* must be sacrificed in central systems despite making central cognition computationally mysterious?',
    options: [
      'Because central belief fixation aims at **truth across the whole environment** rather than fast local guesses—so central cognition cannot afford to blind itself to unexpectedly relevant background facts from arbitrary domains.',
      'Because Fodor ran out of space in his 1983 manuscript to describe central modules.',
      'Because central systems only process black-and-white visual lines.',
      'Because encapsulated central systems would violate thermodynamics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'A module trades *epistemic openness* for *speed and reliability* within a narrow trigger band—if an arrow illusion tricks it 1% of the time, no problem! Central belief fixation, however, seeks *all-things-considered truth*: ignoring a clue from medicine, history, or physics just to stay fast would make rational judgment hopelessly blind.',
    teachingTakeaway:
      'Modules optimize *speed via blindness*; Central reasoning pursues *truth via isotropic openness*!',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Joke',
        whyTempting: 'Silly.',
        refutation: 'Fodor wrote an entire book (*The Mind Doesn’t Work That Way*, 2000) expanding this principled architectural point.',
      },
      2: {
        trapName: 'Layer Inversion',
        whyTempting: 'Describes V1 early vision.',
        refutation: 'Early vision is the encapsulated module, not central systems.',
      },
      3: {
        trapName: 'Physics Detour',
        whyTempting: 'Distractor.',
        refutation: 'Encapsulated central systems would fail *epistemically/abductively*, not thermodynamically.',
      },
    },
  },
  {
    id: 'cac-q094',
    number: 94,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Samuels’s Critique of Massive Modularity: Computational vs. Chomsky Modules',
    sourceAnchor: 'Richard Samuels, "Evolutionary Psychology and the Massive Modularity Hypothesis" (British Journal for the Philosophy of Science, 1998)',
    stem: 'What critical distinction does Richard Samuels (1998) draw between **Chomskyan (Knowledge/Representational) modules** and **Fodorian (Computational/Mechanism) modules** to evaluate Massive Modularity?',
    options: [
      'Possessing innate domain-specific *knowledge* (bodies of innate propositions about folk physics or social rules = Chomskyan modules) does NOT prove the *reasoning processors* operating on them are separate domain-specific *computational mechanisms* (Fodorian modules)—one general engine querying innate domain databases explains evolutionary data just as well!',
      'Chomskyan modules exist only in birds while Fodorian modules exist only in fish.',
      'Computational modules contain zero algorithms, whereas Chomskyan modules run on GPUs.',
      'Samuels argues both kinds of modules must be completely unencapsulated and non-domain-specific.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Samuels’s (1998) famous *Library-vs.-Librarian* distinction: imagine a single domain-general librarian reading specialized books (folk physics, social exchange, folk biology). Having specialized *domain-specific books* (Chomskyan innate knowledge) doesn’t require having 500 separate *librarians* (Fodorian computational mechanisms)—so evolutionary domain-specificity data underdetermines Massive Modularity!',
    teachingTakeaway:
      'Samuels (1998): Domain-specific *databases/books* (Chomskyan) ≠ domain-specific *processors/librarians* (Fodorian)!',
    distractorAnalysis: {
      1: {
        trapName: 'Zoological Nonsense',
        whyTempting: 'Joke.',
        refutation: 'Both are models of human cognition.',
      },
      2: {
        trapName: 'Definition Flip',
        whyTempting: 'Backwards.',
        refutation: 'Computational modules *are* algorithmic processors; Chomskyan modules are *knowledge/principles* databases.',
      },
      3: {
        trapName: 'Self-Contradiction',
        whyTempting: 'Negates both.',
        refutation: 'Both are inherently *domain-specific*.',
      },
    },
  },
  {
    id: 'cac-q095',
    number: 95,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: '2023–2026 Frontier: Lake & Baroni Compositional Generalization in Neural Nets',
    sourceAnchor: 'Brenden M. Lake & Marco Baroni, "Human-like Systematic Generalization through a Meta-Learning Neural Network" (Nature, 2023)',
    stem: 'How does Lake & Baroni’s (2023) *Nature* finding on *meta-learning for compositionality* bear on Fodor & Pylyshyn’s classic Systematicity challenge to non-symbolic architectures?',
    options: [
      'It shows neural networks trained via *compositional meta-learning* across varied few-shot tasks can achieve human-like systematic recombination on unseen primitives—challenging Fodor’s claim that only hardwired classical symbol-trees can generalize systematically, while still leaving open *how* innate vs. meta-learned priors compare to human infant sample efficiency.',
      'It proves neural networks never generalize to any new word unless hardcoded in Lisp.',
      'It proves Fodorian modules are located inside transformer weight decay terms.',
      'It shows human children require 10 trillion words of meta-training before combining adjectives and nouns.',
    ],
    correctIndex: 0,
    correctExplanation:
      'For decades, standard connectionists failed systematicity tests (*SCAN* benchmark: knowing "jump" and "walk twice" didn’t generalize to "jump twice"). Lake & Baroni (2023) showed *meta-learning for compositionality* (MLC) enables transformers to match human systematic recombination without explicit symbolic syntax—reigniting debate over whether meta-learned inductive biases replicate Carey/Fodor-style systematicity.',
    teachingTakeaway:
      'Lake & Baroni (2023): Meta-learning unlocks human-like systematic recombination in neural nets—yet raises the *meta-training data* vs. *innate bias* question!',
    distractorAnalysis: {
      1: {
        trapName: 'Classic 1988 Result Frozen',
        whyTempting: 'True of naive MLPs in 1988.',
        refutation: 'Lake & Baroni (2023) explicitly overcame that classic failure via meta-learning.',
      },
      2: {
        trapName: 'Category Error',
        whyTempting: 'Mixes regularization with modularity.',
        refutation: 'Weight decay is an L2 penalty, not a Fodorian module.',
      },
      3: {
        trapName: 'Data-Scale Inversion',
        whyTempting: 'Swaps AI and child scales.',
        refutation: 'Children need orders of magnitude *less* data than standard LLMs.',
      },
    },
  },
  {
    id: 'cac-q096',
    number: 96,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Core Knowledge: Geometric Layout Navigation',
    sourceAnchor: 'Ken Cheng (1986); Linda Hermer & Elizabeth Spelke (1994, 1996)',
    stem: 'In Hermer & Spelke’s classic *disoriented-room* experiment, when toddlers (and rats) are spun until dizzy in a rectangular room with *one blue wall* and a hidden toy in a corner, how do they search—and what changes around age 6 or with spatial language?',
    options: [
      'Disoriented toddlers and rats ignore the salient *blue wall landmark* and search strictly by **rectangular room geometry** (splitting guesses 50/50 between the geometrically equivalent diagonal corners)—until human children acquire spatial *left/right* relational language integrating landmark + geometry.',
      'Toddlers immediately use the blue wall at 12 months while rats solve trigonometric equations.',
      'Toddlers refuse to move until given an Apple Watch compass.',
      'Both toddlers and adults are permanently unable to use wall colors to disambiguate corners.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hermer & Spelke (1994, 1996) famously replicated Cheng’s (1986) rat finding in human toddlers: even when looking straight at a bright blue wall next to the hidden toy, disoriented toddlers search equally at the *correct corner* and the *rotationally symmetric opposite corner* ("short wall on right of long wall")! Only when children master *left/right + blue* language (or when adults aren’t verbally shadowed!) do they fuse Core Geometry with non-geometric landmarks.',
    teachingTakeaway:
      'Encapsulated *Core Geometry* sees room shape and ignores "blue wall" until spatial language (`left of blue`) bridges modules!',
    distractorAnalysis: {
      1: {
        trapName: 'Result Reversal',
        whyTempting: 'Common-sense guess says bright blue wall is obvious!',
        refutation: 'The whole shock of Hermer–Spelke is that toddlers *ignore* the bright blue wall when reorienting!',
      },
      2: {
        trapName: 'Anachronism Joke',
        whyTempting: 'Silly.',
        refutation: 'Standard playroom experiment.',
      },
      3: {
        trapName: 'Adult Over-Restriction',
        whyTempting: 'Forgets adults succeed *unless* verbally shadowed.',
        refutation: 'Healthy adults use the blue wall easily—and *revert* to 50/50 geometric errors under *verbal shadowing* (repeating speech aloud), supporting Carruthers/Spelke’s language-integration thesis!',
      },
    },
  },
  {
    id: 'cac-q097',
    number: 97,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Verbal Shadowing & Cross-Modular Integration',
    sourceAnchor: 'Linda Hermer-Vazquez, Elizabeth Spelke & Asa Katsnelson (1999); Carruthers (2006)',
    stem: 'What remarkable finding occurred when Hermer-Vazquez, Spelke & Katsnelson (1999) asked human *adults* in the blue-wall rectangular room to perform **verbal shadowing** (continuously repeating spoken speech) while locating the hidden object?',
    options: [
      'Adults’ geometric integration collapsed—they reverted to the toddler/rat pattern, searching 50/50 at both symmetric corners and failing to combine *"left of the blue wall,"* whereas **rhythm-tapping** shadowing caused zero disruption!',
      'Adults performed *better* at integrating the blue wall while verbally shadowing.',
      'Verbal shadowing made adults forget what color blue looked like.',
      'Rhythm-tapping destroyed language comprehension while verbal shadowing improved math.',
    ],
    correctIndex: 0,
    correctExplanation:
      'By pitting *verbal shadowing* (occupying the language faculty) against *non-verbal rhythm shadowing* (matched for working-memory effort), Hermer-Vazquez et al. showed adults depend selectively on *language* to bind Core Geometry + Landmark Color—a centerpiece piece of empirical evidence for Carruthers’s *Cognitive Conception of Language*!',
    teachingTakeaway:
      'Tie up adults’ language via verbal shadowing → adults regress to toddler/rat pure geometric reorientation!',
    distractorAnalysis: {
      1: {
        trapName: 'Effect Reversal',
        whyTempting: 'Misses the point of dual-task interference.',
        refutation: 'Verbal shadowing *selectively impaired* landmark-geometry binding.',
      },
      2: {
        trapName: 'Color Blindness Myth',
        whyTempting: 'Exaggerates.',
        refutation: 'Adults still saw the blue wall; they failed to *bind* "blue" with "left/right geometry" in spatial reorientation.',
      },
      3: {
        trapName: 'Task Swap',
        whyTempting: 'Swaps control and target conditions.',
        refutation: 'Non-verbal rhythm shadowing left geometric+color binding intact.',
      },
    },
  },
  {
    id: 'cac-q098',
    number: 98,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Fodor on Massive Modularity vs. Abductive Simplicity',
    sourceAnchor: 'Jerry Fodor, The Mind Doesn’t Work That Way (2000), Ch. 2–3',
    stem: 'Why does Jerry Fodor (2000) reject Steven Pinker’s computational optimism (*How the Mind Works*, 1997) that combining local heuristics with massive modularity solves abductive reasoning?',
    options: [
      'Because central abduction (inference to the best explanation) is sensitive to *global properties of whole theories* (simplicity, conservatism, coherence across all beliefs), which cannot be decomposed into local syntactic properties of isolated heuristic rules.',
      'Because Pinker claimed computers run on steam engines.',
      'Because Fodor denied that Turing machines can add integers.',
      'Because Fodor believed central abduction works strictly inside the retina.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *The Mind Doesn’t Work That Way* (a direct rejoinder to Pinker’s *How the Mind Works*), Fodor argues the *"New Synthesis"* (computationalism + evolutionary massive modularity) misunderstands Turing’s insight: Turing machines only see *local syntax* of symbols, whereas abductive plausibility (*how simple is my overall theory if I accept H?*) is a *non-local global* relation across the whole belief set.',
    teachingTakeaway:
      'Pinker (*How the Mind Works*): Computationalism + Massive Modularity explains mind. Fodor (*Mind Doesn’t Work That Way*): Local syntax can’t compute *global abductive simplicity*!',
    distractorAnalysis: {
      1: {
        trapName: 'Joke Option',
        whyTempting: 'Silly.',
        refutation: 'Pinker champions digital neural computation.',
      },
      2: {
        trapName: 'Math Nonsense',
        whyTempting: 'Absurd.',
        refutation: 'Fodor loves Turing machines for local syntax and input modules.',
      },
      3: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'Nonsense.',
        refutation: 'Abduction is central cognition, far downstream of the retina.',
      },
    },
  },
  {
    id: 'cac-q099',
    number: 99,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Hamlin, Wynn & Bloom on Pre-Verbal Core Social Evaluation',
    sourceAnchor: 'J. Kiley Hamlin, Karen Wynn & Paul Bloom, "Social Evaluation by Preverbal Infants" (Nature, 2007)',
    stem: 'In Hamlin, Wynn & Bloom’s (2007) *Helper/Hinderer* experiment, 6- and 10-month-old infants watch a red circle struggle up a hill, helped up by a yellow triangle and pushed down by a blue square. What do infants reliably do afterward, and how does Spelke’s Core Knowledge interpret it?',
    options: [
      'Infants overwhelmingly *reach for the Helper* over the Hinderer—suggesting early **Core Social / Agency Evaluation** linking goal attribution with positive/negative social preference prior to spoken moral rules.',
      'Infants prefer the Hinderer because square shapes have four sharp corners.',
      'Infants show zero reaching preference until taught Kant’s Categorical Imperative at age 8.',
      'Infants reach for the hill itself rather than either shape.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hamlin, Wynn & Bloom (2007) showed that even 6-month-olds (and 3-month-olds via looking preference) distinguish *helping* vs. *hindering* an agent’s goal and strongly prefer the Helper—though critically, inanimate-control trials (pushing a non-agent block without eyes/self-motion) abolished the preference, confirming it relies on *Core Agency* attribution!',
    teachingTakeaway:
      '6-month-olds prefer the *Helper* over the *Hinderer*—only when the climber is seen as a goal-directed *Agent*!',
    distractorAnalysis: {
      1: {
        trapName: 'Color/Shape Artifact Check',
        whyTempting: 'Good thing Hamlin et al. counterbalanced colors/shapes!',
        refutation: 'Shape/color roles were counterbalanced across infants, ruling out geometry preference.',
      },
      2: {
        trapName: 'Extreme Rationalism',
        whyTempting: 'Over-intellectualizes social evaluation.',
        refutation: 'Pre-verbal preference doesn’t require explicit Kantian axioms.',
      },
      3: {
        trapName: 'Absurd Behavioral Claim',
        whyTempting: 'Joke.',
        refutation: 'Infants chose specifically between the Helper and Hinderer puppets.',
      },
    },
  },
  {
    id: 'cac-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: '2023–2026 Frontier: Quinian Bootstrapping vs. In-Context Learning in LLMs',
    sourceAnchor: 'Susan Carey (2009); Contemporary LLM In-Context Learning & Grokking Literature (2023–2026)',
    stem: 'Why is comparing human **Quinian Bootstrapping** against LLM **In-Context Learning (ICL)** a pivotal 2023–2026 research question?',
    options: [
      'Both involve manipulating *symbolic placeholders* before full semantic grounding—yet researchers ask whether transformer ICL merely retrieves pre-trained statistical patterns from trillions of tokens, whereas Carey’s child *constructs genuinely novel expressive power* (e.g., exact integers) from minimal data plus embodied Core Knowledge.',
      'Because LLMs literally contain 3.5-month-old human visual cortex neurons.',
      'Because Carey proved human children require 10 trillion training tokens before grasping the number 2.',
      'Because In-Context Learning updates transformer gradient weights permanently like human neurogenesis.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like a subset-knower reciting "one, two, three, four..." as placeholders, an LLM can manipulate novel symbols in-context—yet Carey’s bootstrapping solves an *expressive-power increase* from a handful of Core Knowledge anchors on small sample budgets, whereas LLMs rely on vast pretraining priors and often break on genuine out-of-distribution recursive induction.',
    teachingTakeaway:
      'Human bootstrapping = *novel expressive power* from tiny Core Knowledge + placeholders; LLM ICL = *activation steering* backed by massive pretraining.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Error',
        whyTempting: 'Nonsense.',
        refutation: 'LLMs are silicon weight matrices.',
      },
      2: {
        trapName: 'Data-Scale Inversion',
        whyTempting: 'Swaps child and LLM.',
        refutation: 'Human children hear ~10–50 million words by age 5, not 10 trillion tokens.',
      },
      3: {
        trapName: 'Technical ML Error',
        whyTempting: 'Confuses ICL with fine-tuning.',
        refutation: 'Standard In-Context Learning leaves model *weights frozen* during inference.',
      },
    },
  },
  {
    id: 'cac-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Fodorian Modularity: Visual Illusions vs. Cognitive Illusions',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 66–68',
    stem: 'Why does the persistence of the **Ponzo** or **Müller-Lyer** visual illusion even after measuring the lines with a ruler support Fodorian modularity?',
    options: [
      'It shows early visual depth-scaling computation is *informationally encapsulated*—unable to read your conscious central belief that the lines are physically equal.',
      'It proves human rulers change length depending on your emotional mood.',
      'It shows central belief fixation is completely encapsulated from visual perception.',
      'It demonstrates visual modules lack mandatory operation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If visual size-constancy circuits could consult central memory ("I just measured both lines with a metal ruler—they are identical!"), the illusion would vanish on sight. Its stubborn persistence proves a top-down informational barrier (*encapsulation*) shielding early vision from central belief.',
    teachingTakeaway:
      'Ruler knowledge sits in central belief; Müller-Lyer persists in vision → wall between them = *Encapsulation*!',
    distractorAnalysis: {
      1: {
        trapName: 'Physical Absurdity',
        whyTempting: 'Joke.',
        refutation: 'Rulers stay constant; perception mis-scales.',
      },
      2: {
        trapName: 'Direction Inversion',
        whyTempting: 'Reverses information flow!',
        refutation: 'Central beliefs *read* modular outputs (except they reject the illusion epistemically!)—modules are what can’t read central beliefs.',
      },
      3: {
        trapName: 'Property Swap',
        whyTempting: 'Contradicts the example.',
        refutation: 'The illusion’s involuntary persistence *confirms* mandatory operation too!',
      },
    },
  },
  {
    id: 'cac-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Fodor vs. Churchland: Theory-Ladenness of Observation',
    sourceAnchor: 'Jerry Fodor, "Observation Reconsidered" (Philosophy of Science, 1984); Paul Churchland (1988)',
    stem: 'How did Jerry Fodor (1984, *"Observation Reconsidered"*) deploy **informational encapsulation** to defend scientific objectivity against Paul Churchland and Thomas Kuhn’s *theory-ladenness of observation*?',
    options: [
      'Fodor argued that because early perceptual modules are *encapsulated* from theoretical beliefs, rival scientists (say, Ptolemaic vs. Copernican observers, or Müller-Lyer skeptics) share a *theory-neutral perceptual consensus*—even when their central scientific interpretations diverge!',
      'Fodor argued every scientist hallucinates only what their favorite textbook predicts.',
      'Fodor claimed Copernican astronomy was itself a biological module in the retina.',
      'Fodor abandoned informational encapsulation in 1984 to agree with Kuhn.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a brilliant bridge between Philosophy of Mind and Philosophy of Science, Fodor (1984) countered Kuhn/Hanson/Churchland: if early perception were *penetrable* by theoretical paradigms, two rival scientists couldn’t even agree on raw observations! *Informational encapsulation* preserves a theory-neutral perceptual adjudicator—sparking Paul Churchland’s (1988) *"Perceptual Plasticity and Theoretical Neutrality"* rebuttal!',
    teachingTakeaway:
      'Fodor (1984): Encapsulated vision rescues *theory-neutral scientific observation* from Kuhnian relativism!',
    distractorAnalysis: {
      1: {
        trapName: 'Side Swap',
        whyTempting: 'Describes radical theory-ladenness (Fodor’s opponent).',
        refutation: 'Fodor wrote *Observation Reconsidered* precisely to *refute* radical theory-ladenness.',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'Nonsense.',
        refutation: 'Astronomy is central science, not a retinal module.',
      },
      3: {
        trapName: 'Historical Error',
        whyTempting: 'False.',
        refutation: 'Fodor doubled down on encapsulation in 1984 and 1988 against Churchland.',
      },
    },
  },
  {
    id: 'cac-q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Paul Churchland’s 1988 Rejoinder to Fodor on Perceptual Plasticity',
    sourceAnchor: 'Paul M. Churchland, "Perceptual Plasticity and Theoretical Neutrality" (Philosophy of Science, 1988)',
    stem: 'How did Paul Churchland (1988) try to undermine Fodor’s claim that the persistence of visual illusions proves perception is theory-neutral and impenetrable?',
    options: [
      'Churchland pointed to **invertible ambiguous figures** (Duck-Rabbit, Necker Cube, old/young woman) where *deliberate conceptual/attentional framing* flips perceptual Gestalt on command, AND argued that long-term *diachronic training* (musical pitch, wine tasting, astronomical spectra) proves theoretical learning reshapes perceptual experience—to which Fodor replied neither breaks *synchronic* encapsulation!',
      'Churchland denied the Müller-Lyer illusion exists for neuroscientists.',
      'Churchland argued humans have no retinal cones.',
      'Churchland adopted Fodor’s Radical Concept Nativism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Churchland (1988) cited voluntary Necker-cube/Duck-Rabbit flips and expert perceptual retraining (astronomy, sonography) to champion *perceptual plasticity*. Fodor (1988, *"A Reply to Churchland’s ‘Perceptual Plasticity’"*) fired back cleanly: ambiguous flips work via *attentional fixation points* (Pylyshyn’s input selection!), and slow expertise is *diachronic perceptual learning*—leaving *synchronic encapsulation* unscathed!',
    teachingTakeaway:
      'Churchland (1988): Duck-Rabbit flips + expert training! Fodor’s reply: Fixation-point attention + diachronic tuning ≠ synchronic penetration!',
    distractorAnalysis: {
      1: {
        trapName: 'Data Denial',
        whyTempting: 'Churchland is an illusion critic.',
        refutation: 'Churchland accepts Müller-Lyer persistence—he argues *other* perceptual cases show plasticity (and notes even Müller-Lyer may shrink slightly with practice).',
      },
      2: {
        trapName: 'Absurd Biology',
        whyTempting: 'Nonsense.',
        refutation: 'Churchland is a neurophilosopher.',
      },
      3: {
        trapName: 'Total Flip',
        whyTempting: 'Swaps opponents.',
        refutation: 'Churchland is a radical neuro-connectionist empiricist, diametrically opposed to Fodor’s nativism.',
      },
    },
  },
  {
    id: 'cac-q104',
    number: 104,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Piaget’s Sensorimotor Stage vs. Nativist Competence',
    sourceAnchor: 'Jean Piaget, The Construction of Reality in the Child (1954); Spelke (2007)',
    stem: 'According to Jean Piaget’s classical constructivist theory, how do infants come to represent **object permanence**?',
    options: [
      'It is pre-wired as an innate Core Knowledge module at birth.',
      'Infants begin without innate object concepts and gradually *construct* object permanence over the first 18 months by actively reaching, grasping, and coordinating sensorimotor action schemas.',
      'Infants acquire object permanence overnight solely by listening to adults read physics textbooks.',
      'Piaget held humans never acquire object permanence in their lives.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Piaget’s *sensorimotor constructivism* viewed knowledge as built from action: before ~8 months, infants behave as if occluded objects cease to exist (failing manual retrieval); through active manipulation, means-ends reaching, and accommodating A-not-B errors, infants construct enduring object concepts.',
    teachingTakeaway:
      'Piaget = *action builds representation* slowly over 0–18 months; Spelke/Baillargeon = *Core Knowledge* starts at 3–5 months!',
    distractorAnalysis: {
      0: {
        trapName: 'Nativist Swap',
        whyTempting: 'Describes Spelke/Baillargeon.',
        refutation: 'Piaget was a *constructivist*, opposing innate object representations.',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'Joke.',
        refutation: 'Infants cannot read.',
      },
      3: {
        trapName: 'Overstatement',
        whyTempting: 'Nonsense.',
        refutation: 'Piaget traced the *achievement* of object permanence across 6 sensorimotor substages.',
      },
    },
  },
  {
    id: 'cac-q105',
    number: 105,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Bogartz, Shinskey & Speaker’s Empiricist Critique of VoE Looking-Time',
    sourceAnchor: 'Richard Bogartz, Jeanne Shinskey & Thomas Speaker (1997); Marshall Haith (1998)',
    stem: 'How do developmental empiricists like Marshall Haith (1998) and Richard Bogartz et al. (1997) challenge nativist conclusions drawn from infant *Violation-of-Expectation (VoE)* studies?',
    options: [
      'They argue longer looking times in infants can reflect **low-level perceptual familiarity, habituation recovery, or visual novelty/motion tracking** rather than genuine high-level conceptual *"surprise at violated physical laws"*—warning against "rich" cognitive over-interpretation.',
      'They argue infants keep their eyes tightly shut throughout every VoE experiment.',
      'They claim 4-month-old infants possess full adult Newtonian calculus.',
      'They prove looking-time experiments actually measure auditory pitch discrimination.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Haith (1998, *"Who Put the Cog in Infant Cognition?"*) and Bogartz et al. pressed a vital methodological caution: *"looking longer"* is an ambiguous behavioral metric! Unless experiments strictly equate surface perceptual familiarity, contrast, and motion salience between possible and impossible events, longer looking could reflect simple *perceptual novelty* rather than Core Knowledge physics reasoning.',
    teachingTakeaway:
      'Haith’s caution: Longer looking ≠ automatic "conceptual surprise"—always check *perceptual familiarity/novelty* controls!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurdity',
        whyTempting: 'Joke.',
        refutation: 'Looking-time data obviously comes from open-eyed gaze tracking.',
      },
      2: {
        trapName: 'Side Swap',
        whyTempting: 'Overstates nativism.',
        refutation: 'Haith and Bogartz are *empiricist critics* arguing *against* rich infant physics.',
      },
      3: {
        trapName: 'Modality Error',
        whyTempting: 'Nonsense.',
        refutation: 'VoE measures *visual* fixation duration.',
      },
    },
  },
  {
    id: 'cac-q106',
    number: 106,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Universal Grammar vs. Usage-Based Construction Grammar (Tomasello)',
    sourceAnchor: 'Michael Tomasello, Constructing a Language (Harvard UP, 2003); Noam Chomsky (1965)',
    stem: 'How does Michael Tomasello’s *usage-based / socio-pragmatic* account challenge Chomskyan Universal Grammar?',
    options: [
      'Tomasello argues children learn grammar *without* an innate syntactic Universal Grammar by combining *intention-reading* (joint attention, Theory of Mind) with *pattern-finding* statistical abstraction over concrete item-based constructions ("Where’s the X?", "I wanna Y").',
      'Tomasello argues children learn language only after reading Chomsky’s *Syntactic Structures*.',
      'Tomasello claims chimpanzees speak fluent recursive English naturally.',
      'Tomasello holds toddlers have zero joint attention or social awareness.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tomasello (*Constructing a Language*, 2003) counters Chomskyan innate syntax with two domain-general / social pillars: *cultural intention-reading* (understanding communicative goals in shared attention) and *distributional pattern-finding* (gradually generalizing from concrete memorized verb islands to abstract grammatical schemas).',
    teachingTakeaway:
      'Tomasello vs. Chomsky: *Intention-reading + statistical construction learning* vs. *innate hierarchical Universal Grammar*!',
    distractorAnalysis: {
      1: {
        trapName: 'Joke',
        whyTempting: 'Comical.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Species Error',
        whyTempting: 'Tomasello studies chimp communication too.',
        refutation: 'Tomasello emphasizes *uniquely human* shared intentionality explaining why apes *don’t* acquire human grammar!',
      },
      3: {
        trapName: 'Total Inversion',
        whyTempting: 'Reverses Tomasello’s signature idea.',
        refutation: 'Joint attention and intention-reading are the *bedrock* of Tomasello’s theory.',
      },
    },
  },
  {
    id: 'cac-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: '2023–2026 Frontier: Do LLMs Refute Poverty of the Stimulus?',
    sourceAnchor: 'Chomsky, Roberts & Watumull (2023); Steven Piantadosi (2023); Wilcox et al. (2024)',
    stem: 'What is the core fault line in the 2023–2026 debate between **Noam Chomsky** (and formal linguists) vs. **LLM researchers** (e.g., Piantadosi) over whether Transformer LLMs refute *Poverty of the Stimulus*?',
    options: [
      'LLM defenders note Transformers learn hierarchical English syntax and island constraints *without* hardcoded Universal Grammar; Chomskyans counter that LLMs train on **trillions of words** (orders of magnitude richer than a human toddler’s ~10–50 million words!) and predict impossible languages just as easily as human ones, failing to explain *human biological constraints and sample efficiency*.',
      'Both sides agree GPT-4 was genetically programmed with Chomsky’s 1965 book inside its GPU silicon.',
      'LLM defenders claim Transformers never pass any grammaticality judgments.',
      'Chomskyans claim human toddlers read 50 trillion words before age three.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Piantadosi (2023) argued Transformer grammar mastery undermines Chomsky’s claim that hierarchical syntax can’t emerge from distributional learning. Chomsky, Roberts & Watumull (2023) and Wilcox et al. counter on two fronts: (1) *Wealth of the Stimulus*—LLMs see 10,000x more data than infants; (2) *Impossible Languages*—Transformers learn non-human linear/anti-hierarchical rules effortlessly (Kallini et al. 2024), whereas human babies are biologically constrained!',
    teachingTakeaway:
      'LLM grammar ≠ human infant *Poverty* of Stimulus: Transformers enjoy *Wealth of Stimulus* (trillions of tokens) & lack human impossible-language constraints!',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Nonsense',
        whyTempting: 'Joke.',
        refutation: 'Transformers have generic attention/MLP inductive biases, not hardcoded UG rules.',
      },
      2: {
        trapName: 'Empirical Error',
        whyTempting: 'Outdated.',
        refutation: 'Modern LLMs ace complex syntactic minimal-pair benchmarks (BLiMP).',
      },
      3: {
        trapName: 'Scale Inversion',
        whyTempting: 'Swaps LLM and child data sizes.',
        refutation: 'Human children hear ~10–50 million words by age 5; frontier LLMs train on 10–15+ trillion tokens.',
      },
    },
  },
  {
    id: 'cac-q108',
    number: 108,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Fodor’s Language of Thought: Productivity',
    sourceAnchor: 'Jerry Fodor, The Language of Thought (1975); Fodor & Pylyshyn (1988)',
    stem: 'What is **Productivity** in Fodor’s *Language of Thought* hypothesis?',
    options: [
      'The capacity to build infinitely many (or arbitrarily many) novel complex thoughts by recursively combining a *finite* stock of primitive concepts and syntactic rules.',
      'How many widgets a factory worker builds per shift.',
      'Memorizing an infinite list of unanalyzable atomic propositions without any syntax.',
      'The speed at which retinal cones fire in sunlight.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because the human brain has finite storage yet can entertain unboundedly many novel thoughts (*"The cousin of the astronaut who adopted two purple goats..."*), thought cannot be a finite lookup table of unanalyzed states—it must use a *finite primitive vocabulary + recursive combinatorial syntax* (*Productivity*).',
    teachingTakeaway:
      'Finite primitives + recursive syntax → infinite novel thoughts = *Productivity*.',
    distractorAnalysis: {
      1: {
        trapName: 'Economics Pun',
        whyTempting: 'Everyday meaning of "productivity."',
        refutation: 'In philosophy of cognitive science, productivity means *combinatorial expressive infinity*.',
      },
      2: {
        trapName: 'Impossible Memory',
        whyTempting: 'Contradicts finite brain capacity.',
        refutation: 'A finite brain cannot store infinitely many unanalyzable atomic states.',
      },
      3: {
        trapName: 'Transducer Confusion',
        whyTempting: 'Unrelated.',
        refutation: 'Productivity is a syntactic property of conceptual thought.',
      },
    },
  },
  {
    id: 'cac-q109',
    number: 109,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Carey on Bootstrapping via Structural Analogy (Not Mere Association)',
    sourceAnchor: 'Susan Carey, The Origin of Concepts (2009), Ch. 11',
    stem: 'Why does Susan Carey emphasize *structure-mapping analogy* (à la Dedre Gentner) inside Quinian Bootstrapping rather than simple Pavlovian word-object association?',
    options: [
      'Because simple association can only link *"two"* to two apples; cracking the **Cardinal Principle** requires aligning the *relational order* of the count list (`next word in sequence`) with the *relational order* of set-size (`+1 individual added`), a structural correspondence across two distinct representational systems!',
      'Because children hate associative memory and refuse to hear words twice.',
      'Because Dedre Gentner invented the Müller-Lyer illusion.',
      'Because Pavlovian conditioning explains infinite successor integers effortlessly.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Word-to-set pairing alone leaves a child stuck at 1-, 2-, or 3-knower! What triggers the leap to exact large integers is *structural alignment*: noticing that advancing one position in the memorized verbal sequence ("one → two → three → four...") maps systematically onto *adding one individual* to the set (`n → n + 1`), an analogical *relational* correspondence!',
    teachingTakeaway:
      'Associating word-to-object gets you 1, 2, 3; *relational structural analogy* (`next word ↔ +1 item`) unlocks infinite integers!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurdity',
        whyTempting: 'Nonsense.',
        refutation: 'Children use associative memory *to memorize the initial placeholder count list*!',
      },
      2: {
        trapName: 'Attribution Error',
        whyTempting: 'False.',
        refutation: 'Franz Müller-Lyer (1889) discovered the arrow illusion; Dedre Gentner pioneered *Structure-Mapping Theory of Analogy*.',
      },
      3: {
        trapName: 'Empiricist Overreach',
        whyTempting: 'Misses Carey’s entire contribution.',
        refutation: 'Pure associative conditioning has never accounted for successor-rule integer induction.',
      },
    },
  },
  {
    id: 'cac-q110',
    number: 110,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Fodor’s Radical Concept Nativism: Why Hypothesis Testing Fails for Primitives',
    sourceAnchor: 'Jerry Fodor, The Language of Thought (1975) & "The Present Status of the Innateness Controversy" (1981)',
    stem: 'Reconstruct Fodor’s notorious 1975/1981 argument for **Radical Concept Nativism** (*"even CARBURETOR must be innate"*): what premise forces that seemingly absurd conclusion?',
    options: [
      'If *learning* a concept C requires formulating and testing an inductive hypothesis ("X is C iff X satisfies F") in an existing mental language, then you cannot learn a *primitive/unstructured* concept C—because you can’t express C’s extension out of simpler concepts, and using C itself in the hypothesis is circular!',
      'Because carburetors existed during the Pleistocene hunting era.',
      'Because infants build automobile engines inside the womb.',
      'Because Fodor believed concepts are rosier prototypes acquired through visual imitation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor’s 1975/1981 syllogism is logically razor-sharp given his premises: (1) *All concept learning is hypothesis-formation and confirmation*; (2) *Expressing a hypothesis about C requires either decomposing C into simpler primitives or already possessing C*; (3) *Most lexical concepts resist decomposition into simpler definitions* (shown by failure of Classical Theory!). Conclusion: Primitive concepts aren’t learned—they’re innate! (Escaping this forces rejecting either (1) [Carey’s bootstrapping / Fodor’s 1998 brute locking] or (3) [decomposition].)',
    teachingTakeaway:
      'Learning = Hypothesis Testing + No Definitions → *Mad-Dog Nativism*! Escape requires rejecting "all acquisition = hypothesis testing" (Carey)!',
    distractorAnalysis: {
      1: {
        trapName: 'Evolutionary Parody',
        whyTempting: 'Mocks Fodor.',
        refutation: 'Fodor’s argument was *logical/computational*, not evolutionary-adaptive!',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'Joke.',
        refutation: 'Nonsense.',
      },
      3: {
        trapName: 'Theory Swap',
        whyTempting: 'Mixes Rosch.',
        refutation: 'Fodor fiercely attacked prototype theories of concepts.',
      },
    },
  },
  // Adding q111..q140 (30 more crisp questions in modularity-nativism)
  {
    id: 'cac-q111',
    number: 111,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Domain Specificity of Fodorian Input Modules',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 47–52',
    stem: 'Which example best illustrates **domain specificity** in Fodor’s 1983 modular framework?',
    options: [
      'A phonetic/speech module that responds automatically to human speech acoustics yet does not process visual face recognition or chess strategy.',
      'A general-purpose working-memory notebook used equally for algebra, poetry, and cooking.',
      'An isotropic belief-fixation mechanism weighing evidence from botany and astronomy.',
      'A conscious decision to pay attention to traffic lights.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Domain specificity means a computational system is *stimulus-restricted*—activated exclusively by a narrow proprietary class of inputs (such as phonetic speech formants, human faces, or stereo retinal disparity) rather than arbitrary domains.',
    teachingTakeaway:
      'Domain specificity = narrow specialized input menu (speech ≠ faces ≠ chess).',
    distractorAnalysis: {
      1: {
        trapName: 'Domain-General Workspace',
        whyTempting: 'Real cognitive component.',
        refutation: 'General working memory is explicitly *domain-general*, not domain-specific.',
      },
      2: {
        trapName: 'Central Isotropy',
        whyTempting: 'Fodorian term.',
        refutation: 'Isotropy is the opposite of domain specificity.',
      },
      3: {
        trapName: 'Voluntary Attention',
        whyTempting: 'Executive process.',
        refutation: 'Conscious attention is central/executive, not a domain-specific input module.',
      },
    },
  },
  {
    id: 'cac-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Margolis & Laurence on Overcoming Fodor’s Concept-Acquisition Paradox',
    sourceAnchor: 'Eric Margolis, "How to Acquire a Concept" (1998); Laurence & Margolis (2002)',
    stem: 'How does Eric Margolis (1998) propose natural-kind concepts like GOLD or TIGER can be *acquired*—rather than innate—without falling into Fodor’s hypothesis-testing circularity?',
    options: [
      'By using a **sustaining mechanism** (combining perceptual prototypes/syndromes + an innate *kind-essence placeholder* template) that causally bridges encounters with typical tigers to nomic locking onto the biological natural kind TIGER—*without* ever testing an explicit hypothesis framed in TIGER!',
      'By proving infants already understand modern nuclear-proton chemistry at birth.',
      'By claiming TIGER is defined strictly as "any striped orange cloth."',
      'By eliminating concepts completely in favor of behaviorism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Margolis (1998) & Laurence–Margolis (2002) solve Fodor’s 1998 *Doorknob/DOORKNOB* gap: a learner doesn’t test a hypothesis using TIGER beforehand, nor does locking happen by magic! A perceptual *syndrome* (stripes, roar, cat-shape) plus an innate *natural-kind essentialist schema* serves as a causal **sustaining mechanism** that locks the new atomic symbol onto *Panthera tigris*.',
    teachingTakeaway:
      'Margolis’s fix for Fodor: *Perceptual syndrome + Kind-placeholder* acts as the non-circular causal *sustaining mechanism* for locking!',
    distractorAnalysis: {
      1: {
        trapName: 'Exaggerated Nativism',
        whyTempting: 'Assumes essence = modern chemistry.',
        refutation: 'Children hold an *empty essence placeholder* ("something inside makes it a tiger"), NOT atomic chemistry.',
      },
      2: {
        trapName: 'Superficial Classical Definition',
        whyTempting: 'Misses natural-kind externalism.',
        refutation: 'Striped orange cloth isn’t a tiger.',
      },
      3: {
        trapName: 'Behaviorist Slip',
        whyTempting: 'Nonsense.',
        refutation: 'Margolis is a representationalist cognitive philosopher.',
      },
    },
  },
  {
    id: 'cac-q113',
    number: 113,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Sperber & Cosmides–Tooby on Domain-General Intelligence & Combinatorial Explosion',
    sourceAnchor: 'Leda Cosmides & John Tooby (1992, 1994); Dan Sperber (2002)',
    stem: 'What is the evolutionary psychologists’ **Combinatorial Explosion Argument** against the plausibility of an unmodular, purely *domain-general* human mind?',
    options: [
      'An all-purpose learner with zero domain-specific inductive biases faces exponentially explosive possible action/hypothesis combinations in real-time survival (choosing mates, food, predators), failing to converge before dying—whereas specialized evolved modules restrict search spaces immediately.',
      'Domain-general minds physically overheat and explode above 38°C.',
      'Natural selection prefers slower, less accurate organisms over fast ones.',
      'Evolution can only produce exactly one cognitive organ per species.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cosmides & Tooby (1994, *"Origins of Domain Specificity"*) turn Fodor’s own *Frame Problem* into an argument *for* Massive Modularity: an unbiased general-purpose reasoner cannot decide in real time what counts as nutritious food, safe shelter, or kin without exploding combinatorially—just like a computer without domain priors!',
    teachingTakeaway:
      'Massive Modularists weaponize Fodor’s Frame Problem *against* general intelligence: zero domain priors = lethal search explosion!',
    distractorAnalysis: {
      1: {
        trapName: 'Thermal Joke',
        whyTempting: 'Pun on "explosion."',
        refutation: 'Combinatorial explosion is algorithmic search-space scaling, not literal heat.',
      },
      2: {
        trapName: 'Evolutionary Inversion',
        whyTempting: 'False.',
        refutation: 'Selection rewards speed and adaptive reliability.',
      },
      3: {
        trapName: 'Absurd Constraint',
        whyTempting: 'False.',
        refutation: 'Bodies have dozens of specialized physiological organs (heart, liver, kidney)—evolutionary psychologists apply the same logic to the brain.',
      },
    },
  },
  {
    id: 'cac-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Piaget’s "Stage" Theory vs. Core Knowledge Domain Specificity',
    sourceAnchor: 'Jean Piaget (1954); Elizabeth Spelke (2007); Rochel Gelman',
    stem: 'How does Spelke’s Core Knowledge architecture fundamentally revise Piaget’s classic **stage-general** picture of cognitive development?',
    options: [
      'Instead of domain-general logical stages (sensorimotor → preoperational → concrete operational) advancing uniformly across all topics, Core Knowledge shows *asynchronous, domain-specific competence*—with infants showing rich physical/agency knowledge early while struggling later on unrelated tasks.',
      'Core Knowledge argues children advance backwards from formal operational logic to sensorimotor reflexes.',
      'Spelke claims every cognitive domain develops at the exact same birthday to the minute.',
      'Piaget argued infants are born with innate modules while Spelke denied infants perceive objects.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Piaget posited sweeping global restructurings across the whole mind at once. Core Knowledge developmentalists demonstrated striking *domain-specific dissociations*: a 5-month-old tracks solid occluded objects accurately yet fails manual A-not-B, and a 3-year-old understands basic biological inheritance while failing conservation of liquid volume!',
    teachingTakeaway:
      'Piaget = global unified stages across all topics; Core Knowledge = *asynchronous, domain-specific* modular trajectories!',
    distractorAnalysis: {
      1: {
        trapName: 'Chronology Inversion',
        whyTempting: 'Nonsense.',
        refutation: 'Development obviously progresses forward.',
      },
      2: {
        trapName: 'Synchrony Myth',
        whyTempting: 'Describes extreme stage uniformity.',
        refutation: 'Core Knowledge emphasizes *asynchrony* across domains.',
      },
      3: {
        trapName: 'Position Swap',
        whyTempting: 'Reverses Piaget and Spelke.',
        refutation: 'Spelke is the Core Knowledge nativist; Piaget is the domain-general constructivist.',
      },
    },
  },
  {
    id: 'cac-q115',
    number: 115,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Fodor on "Weak" vs. "Strong" Modularity (The Trivialization Objection)',
    sourceAnchor: 'Jerry Fodor (2000); Jesse Prinz, "Is the Mind Really Modular?" (2006)',
    stem: 'What is Jesse Prinz’s (2006) **"Modularity Trivialization"** critique against broadened Massive Modularity (like Barrett & Kurzban or Carruthers’s frugal modules)?',
    options: [
      'If you strip away informational encapsulation, shallow outputs, mandatory operation, and fixed localization—keeping only "different tasks use somewhat specialized algorithms or databases"—then *massive modularity* becomes so weak that even classic connectionists and domain-general empiricists agree, draining the thesis of bold architectural content!',
      'Prinz argues that Fodorian modules are too easy to draw on whiteboards.',
      'Prinz proves every single human neuron is a separate evolutionary module.',
      'Prinz claims encapsulation is trivial because humans have zero conscious beliefs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jesse Prinz (*"Is the Mind Really Modular?"*, 2006) exposes a classic philosophical dilemma for Massive Modularists: keep Fodor’s strict *encapsulation*, and central cognition falsifies modularity (*Fodor 2000*); water down "module" into *"any functionally specialized subroutine,"* and nobody—not even anti-modularists!—disagrees, making Massive Modularity vacuous.',
    teachingTakeaway:
      'Prinz’s dilemma for Massive Modularity: *Strict* Fodorian walls = false centrally; *Weak* "task specialization" = trivially true!',
    distractorAnalysis: {
      1: {
        trapName: 'Joke',
        whyTempting: 'Silly.',
        refutation: 'Unrelated.',
      },
      2: {
        trapName: 'Hyper-Granularity Error',
        whyTempting: 'Nonsense.',
        refutation: 'Prinz argues *against* massive modularity.',
      },
      3: {
        trapName: 'Absurd Elimination',
        whyTempting: 'False.',
        refutation: 'Prinz defends perceptual proxytype concepts and beliefs.',
      },
    },
  },
  {
    id: 'cac-q116',
    number: 116,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Simon Baron-Cohen’s Mindreading Module & Autism Dissociations',
    sourceAnchor: 'Simon Baron-Cohen, Mindblindness (1995); Leslie (1994)',
    stem: 'How did Simon Baron-Cohen (1995) and Alan Leslie (1994) use developmental **double dissociations** between autism and Williams syndrome to argue for a specialized **Theory of Mind Module (ToMM)**?',
    options: [
      'Children with autism can show intact or superior IQ, spatial puzzles, and folk physics while exhibiting selective delays in false-belief attribution, whereas individuals with Williams syndrome can show severe visuospatial/math deficits alongside remarkably fluent social-emotional engagement—supporting modular *social/ToM* specialization.',
      'Autism and Williams syndrome prove language and spatial navigation are the exact same neuron.',
      'They showed children with Williams syndrome are completely blind to human faces.',
      'They proved Theory of Mind develops only after age 30.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Baron-Cohen & Leslie highlighted classic *double-dissociation* profiles: intact non-social reasoning + impaired mentalizing (autism) vs. impaired visuospatial/numerical cognition + preserved hypersociality (Williams syndrome)—arguing against a single unified "general intelligence" factor driving social cognition (though Karmiloff-Smith later stressed developmental trajectories over static innate modules!).',
    teachingTakeaway:
      'Autism (intact physics, ToM delay) vs. Williams syndrome (impaired spatial, fluent social) = classic modular dissociation evidence (debated by Neuroconstructivists!).',
    distractorAnalysis: {
      1: {
        trapName: 'Monism Error',
        whyTempting: 'Opposite of dissociation.',
        refutation: 'Double dissociations prove *separable*, not identical, mechanisms.',
      },
      2: {
        trapName: 'Syndrome Swap',
        whyTempting: 'Reverses Williams syndrome profile.',
        refutation: 'Individuals with Williams syndrome typically show *intense fascination* with faces and social empathy.',
      },
      3: {
        trapName: 'Timeline Error',
        whyTempting: 'Absurd.',
        refutation: 'False-belief mentalizing emerges around ages 1.5–4.',
      },
    },
  },
  {
    id: 'cac-q117',
    number: 117,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Fodor’s "Language of Thought" & Pre-Verbal Thought',
    sourceAnchor: 'Jerry Fodor, The Language of Thought (1975), Ch. 1–2',
    stem: 'Why does Jerry Fodor insist in *The Language of Thought* (1975) that thinking cannot simply be silent speaking in English, Hindi, or Mandarin?',
    options: [
      'Because pre-verbal infants and non-human animals think, perceive, and learn *before* acquiring any public natural language—and learning a natural language itself requires *already* representing hypotheses in an internal **Mentalese** code!',
      'Because English lacks verbs for describing colors.',
      'Because Mentalese is spoken aloud only by dolphins.',
      'Because public languages contain zero syntax.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor’s classic 1975 regress argument: if learning English words ("red", "dog") requires forming hypotheses ("‘dog’ refers to dogs"), *what language* are those pre-English hypotheses written in? They must be written in an unlearned internal *Language of Thought (Mentalese)* shared with pre-verbal minds!',
    teachingTakeaway:
      'Can’t learn public English without an internal hypothesis medium → *Mentalese* precedes spoken language!',
    distractorAnalysis: {
      1: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Nonsense.',
        refutation: 'English obviously has color words.',
      },
      2: {
        trapName: 'Joke',
        whyTempting: 'Silly.',
        refutation: 'Mentalese is an internal neural-computational code, not audible dolphin speech.',
      },
      3: {
        trapName: 'Linguistic Error',
        whyTempting: 'False.',
        refutation: 'Public languages are richly syntactic.',
      },
    },
  },
  {
    id: 'cac-q118',
    number: 118,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Prinz’s Proxytype Theory vs. Fodor’s Compositionality',
    sourceAnchor: 'Jesse Prinz, Furnishing the Mind (2002), Ch. 10–11',
    stem: 'How does Jesse Prinz attempt to preserve **compositionality** within *Proxytype Concept Empiricism* despite Fodor & Lepore’s anti-prototype critique?',
    options: [
      'By separating **proxytypes** (context-sensitive perceptual identification packets) from **conceptual combination rules** that combine perceptual simulators spatiotemporally and draw on stored causal/world models—plus grounding primitive reference in *nomological covariation* rather than resemblance alone.',
      'By abandoning perceptual representations completely and adopting Fodor’s innate atomism.',
      'By denying humans can understand compound phrases like *brown cow*.',
      'By proving *pet fish* actually looks like a furry barking trout.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Prinz (2002) concedes pure statistical feature averaging fails *pet fish*, so he turns to Barsalou’s *spatial/perceptual simulators* (fitting *fish* into a *pet-bowl* affordance scene) while pairing modal proxytypes with *Fodorian causal-informational covariation* for truth-conditional reference—trying to get the best of empiricism and externalism.',
    teachingTakeaway:
      'Prinz combines *spatial perceptual simulation* (compositional scene-fitting) + *causal covariation* to defend Neo-Empiricism!',
    distractorAnalysis: {
      1: {
        trapName: 'Capitulation Error',
        whyTempting: 'Misses Prinz’s whole book.',
        refutation: 'Prinz’s central thesis is *against* amodal Fodorian atomism.',
      },
      2: {
        trapName: 'Absurd Denial',
        whyTempting: 'Nonsense.',
        refutation: 'Prinz takes *brown cow* compositionality as a core constraint to explain.',
      },
      3: {
        trapName: 'Comical Nonsense',
        whyTempting: 'Playful.',
        refutation: 'Guppies obviously aren’t furry!',
      },
    },
  },
  {
    id: 'cac-q119',
    number: 119,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Carruthers vs. Spelke on Language as Cross-Modular Glue',
    sourceAnchor: 'Peter Carruthers (2006); Elizabeth Spelke (2003, 2022)',
    stem: 'Both Elizabeth Spelke and Peter Carruthers argue natural language combines outputs from isolated domain-specific modules (e.g., *Core Geometry + Blue Wall*). What deeper architectural disagreement separates them?',
    options: [
      'Carruthers fits language-integration inside a **Massive Modularity** framework with *no domain-general central processor* (frugal central modules + inner speech), whereas Spelke treats language as a combinatorial interface connecting a *small set* of innate Core Knowledge systems with broader domain-general cultural learning.',
      'Spelke holds language is a visual organ inside the retina; Carruthers thinks language is purely nonverbal.',
      'Carruthers denies language has any cognitive role beyond social gossip.',
      'Spelke rejects the existence of Core Geometry completely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both draw heavily on Hermer-Vazquez’s verbal-shadowing experiments! Yet Spelke posits only 4–5 innate Core Knowledge systems plus general associative/cultural learning, whereas Carruthers uses inner speech as the centerpiece to defend full *Massive Modularity* across central cognition.',
    teachingTakeaway:
      'Shared evidence (verbal shadowing!), different architectures: Spelke = *4–5 Core systems + general learning*; Carruthers = *Massive Frugal Modularity*!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Anatomy',
        whyTempting: 'Nonsense.',
        refutation: 'Both view language as an internal/cortical system.',
      },
      2: {
        trapName: 'Position Inversion',
        whyTempting: 'That’s the *Communicative* view Carruthers rejects!',
        refutation: 'Carruthers champions the *Cognitive Conception of Language*.',
      },
      3: {
        trapName: 'Self-Contradiction',
        whyTempting: 'Inverts Spelke.',
        refutation: 'Spelke co-discovered Core Geometry in toddlers!',
      },
    },
  },
  {
    id: 'cac-q120',
    number: 120,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Evolutionary Psychology’s Environment of Evolutionary Adaptedness (EEA)',
    sourceAnchor: 'Cosmides & Tooby (1992); John Bowlby (1969); David Buller (2005)',
    stem: 'What does **Environment of Evolutionary Adaptedness (EEA)** mean in Massive Modularity, and why do critics like David Buller (2005) warn against misusing it?',
    options: [
      'The EEA is the composite statistical set of ancestral selection pressures that shaped a cognitive adaptation; Buller warns evolutionary psychologists often *speculate* wildly about "Pleistocene savanna life" without fossil behavioral records, inventing "just-so" modular stories.',
      'The EEA refers exclusively to modern 21st-century smartphone social media.',
      'The EEA proves humans stopped evolving biologically 50 million years ago.',
      'Buller argues natural selection favors modules that ignore ancestral survival completely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cosmides & Tooby define the EEA not as one single time/place, but as the *statistical composite of ancestral selection pressures* shaping an adaptation. Critics like Buller (*Adapting Minds*, 2005) and Gould–Lewontin object that without direct archaeological records of Pleistocene social rules, positing custom-built modules risks *adaptationist storytelling* rather than rigorous phylogenetic testing.',
    teachingTakeaway:
      'EEA = statistical ancestral selection pressures; Buller’s warning = beware unverified Pleistocene "just-so" module stories!',
    distractorAnalysis: {
      1: {
        trapName: 'Modern Mismatch Confusion',
        whyTempting: 'Modern environments create mismatch.',
        refutation: 'Modern cities are the *mismatch* environment, not the EEA.',
      },
      2: {
        trapName: 'Chronology Error',
        whyTempting: 'False.',
        refutation: 'Human hominins evolved over the past ~6 million years (and genetic/cultural evolution continued in the Holocene).',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'Contradicts natural selection.',
        refutation: 'Buller is an evolutionary theorist—he critiques *naive massive modularity*, not Darwinism.',
      },
    },
  },
  {
    id: 'cac-q121',
    number: 121,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Quineanism vs. Local Deductive Logic',
    sourceAnchor: 'W. V. O. Quine, "Two Dogmas of Empiricism" (1951); Jerry Fodor (1983)',
    stem: 'Why does **Quineanism** make central belief-revision radically harder to automate computationally than standard deductive logic?',
    options: [
      'Because in formal deduction, whether `Q` follows from `P` depends *solely on the local syntax* of `P` and `Q`; in Quinean confirmation, accepting `H` depends on how cleanly `H` preserves *global simplicity and coherence across the entire web of belief*.',
      'Because Quineanism forbids using the letter `Q` in computer code.',
      'Because deductive logic requires consulting every historical fact in the universe.',
      'Because Quineanism works strictly inside retinal photoreceptors.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Deduction is *local*: Modus Ponens checks two local lines without caring about your beliefs regarding penguins or Jupiter. Quinean belief revision (*Duhem–Quine holism*) evaluates *global* web properties (minimal disruption, total explanatory simplicity)—forcing a computer to evaluate whole-network trade-offs!',
    teachingTakeaway:
      'Deduction = checks local lines; Quineanism = balances the *entire web of belief*!',
    distractorAnalysis: {
      1: {
        trapName: 'Joke',
        whyTempting: 'Silly.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Inversion',
        whyTempting: 'Swaps deduction and Quineanism.',
        refutation: 'Global web consultation characterizes *Quineanism/Isotropy*, NOT local deductive logic.',
      },
      3: {
        trapName: 'Layer Error',
        whyTempting: 'False.',
        refutation: 'Retinal photoreceptors are peripheral transducers.',
      },
    },
  },
  {
    id: 'cac-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Spelke vs. Prinz on Innate vs. Learned Perceptual Primitives',
    sourceAnchor: 'Elizabeth Spelke (2007); Jesse Prinz (2002)',
    stem: 'How would Elizabeth Spelke’s *Core Knowledge* and Jesse Prinz’s *Concept Empiricism* disagree over a 4-month-old infant’s representation of **object cohesion and continuity**?',
    options: [
      'Spelke holds object cohesion/continuity principles are *innate, domain-specific Core Knowledge constraints* independent of sensory modality, whereas Prinz seeks to explain infant expectations via *rapidly extracted multimodal perceptual proxytypes* built from early visual/tactile statistical learning.',
      'Spelke denies 4-month-olds perceive solid objects; Prinz says newborns already understand quantum field theory.',
      'Both agree 4-month-olds possess zero sensory or cognitive expectations.',
      'Prinz argues object cohesion is an innate Fodorian amodal Mentalese atom.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Spelke interprets early VoE physics as *domain-specific innate architectural constraints* (neither purely sensory nor gradually induced from scratch). Prinz (2002) counters that 3–4 months of rich visual/tactile motion gives an empiricist perceptual learner ample data to extract *perceptual proxytypes* for coherent moving surfaces!',
    teachingTakeaway:
      '4-month VoE physics: Spelke = *innate Core Knowledge*; Prinz = *3 months of rapid modal perceptual extraction*!',
    distractorAnalysis: {
      1: {
        trapName: 'Double Inversion',
        whyTempting: 'Swaps both scholars.',
        refutation: 'Spelke *champions* early infant object physics; Prinz *opposes* radical nativism.',
      },
      2: {
        trapName: 'Total Denial',
        whyTempting: 'False.',
        refutation: 'Both accept robust infant expectations—they debate *innate vs. rapid perceptual* origin.',
      },
      3: {
        trapName: 'Theory Swap',
        whyTempting: 'Gives Prinz Fodor’s view.',
        refutation: 'Prinz *rejects* amodal Mentalese atoms.',
      },
    },
  },
  {
    id: 'cac-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: '2023–2026 Frontier: Robotic Embodied Core Physics vs. Passive Video',
    sourceAnchor: 'Piaget (1954); Spelke (2022); Contemporary Embodied Foundation Models (2023–2026)',
    stem: 'How do 2023–2026 robotics and embodied AI experiments synthesize **Piagetian active interaction** with **Spelkean Core Knowledge**?',
    options: [
      'They show agents equipped with *object-centric architectural priors* (Spelke) that actively poke, push, and occlude objects (Piaget) achieve dramatically higher physical reasoning generalization and sample efficiency than passive internet-video transformers alone.',
      'They show passive internet-video models achieve 100% causal physics understanding with zero embodiment or object priors.',
      'They prove physical robots cannot perceive solid objects unless programmed with Latin grammar.',
      'They eliminate all need for both interaction and inductive priors.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Modern embodied AI converges on a middle path remarkably close to developmental science: *object-centric / relational inductive biases* (echoing Core Knowledge) paired with *active sensorimotor manipulation* (echoing Piagetian intervention) solve causal physical generalization far better than passive pixel-next-frame prediction.',
    teachingTakeaway:
      'Object-centric priors (Spelke) + active causal poking (Piaget) > passive internet video prediction!',
    distractorAnalysis: {
      1: {
        trapName: 'Passive AI Myth',
        whyTempting: 'Overstates current video models.',
        refutation: 'Passive video models notoriously hallucinate physically impossible collisions and object disappearances.',
      },
      2: {
        trapName: 'Joke',
        whyTempting: 'Silly.',
        refutation: 'Latin is irrelevant.',
      },
      3: {
        trapName: 'No-Free-Lunch Violation',
        whyTempting: 'Impossible.',
        refutation: 'Without inductive priors or active intervention, generalization remains severely underdetermined.',
      },
    },
  },
  {
    id: 'cac-q124',
    number: 124,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Fodor on Why Central Systems Have No Fixed Neural Architecture',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 117–119',
    stem: 'Why did Jerry Fodor predict in 1983 that **central belief fixation** would *not* map onto neat, localized cortical regions ("fixed neural architecture") the way visual or language input modules do?',
    options: [
      'Because isotropic, Quinean communication requires *equipotential / widely distributed cross-talk* across every memory and modality—unlike encapsulated input processors that benefit from dedicated hardwired local pipelines.',
      'Because Fodor believed central reasoning happens inside the stomach rather than the brain.',
      'Because human prefrontal cortex contains zero axons or synapses.',
      'Because central systems do not exist in adult humans.',
    ],
    correctIndex: 0,
    correctExplanation:
      'A module does one fixed local job over proprietary data, so evolution can wire a dedicated local hub (like V1/MT or fusiform face cortex). Central abduction, by contrast, must flexibly connect *anything* you know to *anything* else—requiring diffuse, dynamic, global network routing rather than an isolated box!',
    teachingTakeaway:
      'Local encapsulated job → neat cortical hub; Global isotropic cross-talk → diffuse distributed routing!',
    distractorAnalysis: {
      1: {
        trapName: 'Anatomical Joke',
        whyTempting: 'Silly.',
        refutation: 'Obviously central cognition is cerebral.',
      },
      2: {
        trapName: 'Neuroscience Error',
        whyTempting: 'False.',
        refutation: 'Prefrontal cortex is famously rich in long-range white-matter association tracts (*enabling* global cross-talk!).',
      },
      3: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'Misreads Fodor’s First Law.',
        refutation: 'Central systems obviously exist—they are simply hard to model computationally!',
      },
    },
  },
  {
    id: 'cac-q125',
    number: 125,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Baillargeon’s Tall vs. Short Carrot Occlusion Study',
    sourceAnchor: 'Renée Baillargeon & Julie DeVos (1991)',
    stem: 'In Baillargeon & DeVos’s (1991) *tall vs. short carrot* experiment, 3.5-month-olds watch a tall carrot pass behind a screen with a *cutout window* near the top—yet fail to appear in the window! What does longer looking at the impossible tall-carrot event show?',
    options: [
      'Even 3.5-month-olds track not only that an occluded object *continues to exist*, but also its **relative height/spatial properties** while hidden.',
      'Infants prefer eating tall carrots over short carrots.',
      '3.5-month-olds cannot perceive orange colors.',
      'Piaget was right that infants under 8 months have zero memory of hidden objects.',
    ],
    correctIndex: 0,
    correctExplanation:
      'The tall carrot was taller than the bottom solid lip of the screen, so its top *had* to show inside the upper cutout window as it slid behind! Looking longer when the tall carrot skipped the window (unlike the short carrot) proved 3.5-month-olds represent *hidden object height and continuous trajectory*.',
    teachingTakeaway:
      'Tall carrot missing the upper window surprises 3.5-month-olds → early infants track *existence + height + continuous path*!',
    distractorAnalysis: {
      1: {
        trapName: 'Dietary Joke',
        whyTempting: 'Playful.',
        refutation: '3.5-month-olds don’t eat raw carrots; they only watch the display.',
      },
      2: {
        trapName: 'Color Blindness Error',
        whyTempting: 'False.',
        refutation: 'Controls confirmed infants saw both carrots clearly.',
      },
      3: {
        trapName: 'Conclusion Inversion',
        whyTempting: 'Opposite of Baillargeon.',
        refutation: 'This study is a flagship refutation of Piaget’s late timeline.',
      },
    },
  },
  {
    id: 'cac-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Carey on Approximate Number System (ANS) vs. Natural Numbers',
    sourceAnchor: 'Susan Carey, The Origin of Concepts (2009), Ch. 4 & 8',
    stem: 'Why cannot Spelke’s innate **Approximate Number System (ANS)** by itself express exact natural-number concepts like *SEVEN* or *EIGHT*?',
    options: [
      'Because the ANS represents magnitudes as noisy continuous analog distributions obeying *Weber’s Law* (so 7 and 8 blur together reliably as ratios approach 1), lacking any discrete **+1 successor function** distinguishing exact `n` from `n + 1`.',
      'Because the ANS only works for numbers larger than one million.',
      'Because the ANS is strictly conscious spoken English counting.',
      'Because the ANS can only represent prime numbers.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Analog ANS representations encode *approximate* cardinality ("roughly sevenish"), where discriminability depends on ratio (8 vs. 16 is easy; 47 vs. 48 is impossible!). Exact integers demand *exact unit equality* and the *+1 successor principle*—precisely what Carey argues only Quinian Bootstrapping constructs!',
    teachingTakeaway:
      'ANS = fuzzy analog magnitude (`47 ≈ 48`); Exact integers = discrete `+1` successor step!',
    distractorAnalysis: {
      1: {
        trapName: 'Scale Error',
        whyTempting: 'Nonsense.',
        refutation: 'ANS handles sets of 4, 8, 16, 32, etc., across scales.',
      },
      2: {
        trapName: 'Linguistic Confusion',
        whyTempting: 'False.',
        refutation: 'ANS operates pre-verbally in infants, pigeons, and monkeys.',
      },
      3: {
        trapName: 'Absurd Constraint',
        whyTempting: 'Joke.',
        refutation: 'ANS represents approximate total numerosity regardless of primality.',
      },
    },
  },
  {
    id: 'cac-q127',
    number: 127,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Fodor on Massive Modularity & "Modules All the Way Down"',
    sourceAnchor: 'Jerry Fodor, The Mind Doesn’t Work That Way (2000), Ch. 4',
    stem: 'When Massive Modularists reply to Fodor’s Input Problem by saying *"the router that selects Module M is itself just another module,"* why does Fodor claim this generates a fatal dilemma?',
    options: [
      'Either the routing module is *broadly domain-general* (so Massive Modularity fails right at the first step!), OR the routing module is *domain-specific*—meaning yet another upstream meta-router is needed to decide whether to feed the input to *that* router, launching an infinite regress!',
      'Because routers require fiber-optic Ethernet cables inside the skull.',
      'Because modules cannot send electrical outputs to other modules.',
      'Because Fodor insists only one module exists in the entire human body.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor’s regress trap is airtight against *strictly domain-specific* routers: if Router R1 only triggers on Domain D1, *what decides* whether an arbitrary novel stimulus goes to R1 vs. R2? Positing Meta-Router M1 pushes the question back one step unless you admit a non-domain-specific broadcast/generalist or drop strict input modularity!',
    teachingTakeaway:
      'Domain-specific router → needs meta-router → infinite regress! Domain-general router → goodbye Massive Modularity!',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Joke',
        whyTempting: 'Silly.',
        refutation: 'Purely logical/computational regress.',
      },
      2: {
        trapName: 'Connectivity Error',
        whyTempting: 'False.',
        refutation: 'Even Fodorian modules feed outputs upward to central systems.',
      },
      3: {
        trapName: 'Count Error',
        whyTempting: 'False.',
        refutation: 'Fodor (1983) posits multiple perceptual/linguistic modules (vision, audition, language, etc.).',
      },
    },
  },
  {
    id: 'cac-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Domain-General Attention vs. Domain-Specific Cheater Detection',
    sourceAnchor: 'Cosmides & Tooby (1992); Jonathan Evans (1995); Mike Oaksford & Nick Chater (1994)',
    stem: 'How did Mike Oaksford and Nick Chater (1994) offer a *Bayesian Information-Gain* alternative to Cosmides & Tooby’s modular interpretation of the Wason Selection Task?',
    options: [
      'They argued human Wason choices reflect **domain-general Bayesian expected information gain** under real-world *rarity assumptions* (e.g., rare violations vs. common compliant cases)—so differing background base-rates explain why abstract vs. deontic versions elicit different card choices without needing a specialized Pleistocene cheater module!',
      'They proved Bayesian probability prohibits testing `P` and `not-Q` cards.',
      'They argued subjects turn over all four cards purely at random.',
      'They discovered Cosmides & Tooby’s subjects were all computer programs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Oaksford & Chater’s famous rational-analysis paper showed that under realistic *rarity* priors in ordinary conditionals ("if raven, then black"), checking `P` and `Q` maximizes expected Shannon information gain, whereas explicit *deontic/social* rules reverse utilities so `P` and `not-Q` maximize expected utility—explaining Wason asymmetries via *domain-general Bayesian decision theory*!',
    teachingTakeaway:
      'Oaksford & Chater (1994): Optimal Bayesian info-gain + realistic *rarity priors* mimics Wason shifts without an innate cheater module!',
    distractorAnalysis: {
      1: {
        trapName: 'Logic Error',
        whyTempting: 'Misreads Oaksford–Chater.',
        refutation: 'In *social-contract* utilities, `P` and `not-Q` maximize expected value cleanly.',
      },
      2: {
        trapName: 'Randomness Myth',
        whyTempting: 'False.',
        refutation: 'Subject choices follow crisp systematic patterns (`P` and `Q` in abstract, `P` and `not-Q` in deontic).',
      },
      3: {
        trapName: 'Fabrication',
        whyTempting: 'Joke.',
        refutation: 'Human undergraduates.',
      },
    },
  },
  {
    id: 'cac-q129',
    number: 129,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Poverty of the Stimulus: Negative Evidence Scarcity',
    sourceAnchor: 'Noam Chomsky (1965); Martin Braine (1971); Gary Marcus (1993)',
    stem: 'In language acquisition debates, what does the **"No Negative Evidence"** problem highlight?',
    options: [
      'Parents rarely give toddlers systematic explicit grammatical correction ("That sentence violated Subjacency!"), yet children reliably *abandon* overgeneralized grammatical errors—suggesting internal constraints or statistical indirect negative cues rather than explicit error-correction training.',
      'Parents never say the word "No!" to toddlers.',
      'Children never hear any grammatical sentences from their parents.',
      'Infants refuse to listen to sentences containing negative words like *not*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brown & Hanlon (1970) and Marcus (1993) showed parents correct *factual untruths* ("That’s a dog, not a horse") far more than *ungrammatical syntax* ("Her holded the bunny"—parents often respond "Yes, she did!"). Without explicit syntactic rejection, how children converge on exact adult constraints fuels both nativism and implicit Bayesian/distributional models.',
    teachingTakeaway:
      'Parents correct *truth*, rarely *syntax* → "No explicit negative evidence" constrains pure supervised-correction models!',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Pun',
        whyTempting: 'Play on "negative."',
        refutation: '"Negative evidence" means corrective feedback flagging ungrammatical strings as *illegal*.',
      },
      2: {
        trapName: 'Input Inversion',
        whyTempting: 'Absurd.',
        refutation: 'Toddlers hear abundant *positive* grammatical input; they lack systematic *negative* syntax feedback.',
      },
      3: {
        trapName: 'Semantic Joke',
        whyTempting: 'Play on "negative."',
        refutation: 'Unrelated to negation words.',
      },
    },
  },
  {
    id: 'cac-q130',
    number: 130,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Goldin-Meadow’s Homesign Systems & Innate Linguistic Biases',
    sourceAnchor: 'Susan Goldin-Meadow, The Resilience of Language (2003)',
    stem: 'How do Susan Goldin-Meadow’s longitudinal studies of deaf **homesigners** (children born to hearing parents who never expose them to a conventional sign language) bear on the Nativism vs. Empiricism debate?',
    options: [
      'Homesigners spontaneously invent *structured gesture systems* exhibiting consistent word order, recursion-like predicate frames, and noun-verb morphology absent from their parents’ co-speech gestures—revealing resilient internal structural biases for language.',
      'Homesigners remain completely unable to communicate any wants or actions.',
      'Homesigners spontaneously speak fluent spoken Mandarin without hearing sound.',
      'Homesigners invent exact base-10 arithmetic integers without any count words.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Goldin-Meadow (2003) found deaf children raised without conventional sign input still construct systematic *homesign* grammars with ergative-like ordering and morphological segments—demonstrating strong *language-making biases* (while note: Spaepen et al. 2011 showed adult Nicaraguan homesigners *still* lack exact large integer cardinality without a conventional count-list, confirming Carey’s bootstrapping!).',
    teachingTakeaway:
      'Homesigners invent *structured grammar* effortlessly (supporting linguistic biases), yet *fail exact large numbers* (confirming Carey’s bootstrapping)!',
    distractorAnalysis: {
      1: {
        trapName: 'Deficit Myth',
        whyTempting: 'False.',
        refutation: 'Homesigners communicate richly with systematic gesture sentences.',
      },
      2: {
        trapName: 'Absurd Claim',
        whyTempting: 'Impossible.',
        refutation: 'They use manual visual *gesture*, not unheard spoken Mandarin.',
      },
      3: {
        trapName: 'Spaepen Counter-Finding',
        whyTempting: 'Directly tests whether you know Spaepen et al. (2011)!',
        refutation: 'Adult homesigners *lack* exact large integer matching above 3–4 without a count list!',
      },
    },
  },
  {
    id: 'cac-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Prinz vs. Fodor on Innate Concepts vs. Innate Perceptual Tuning',
    sourceAnchor: 'Jesse Prinz, Furnishing the Mind (2002), Ch. 8–9',
    stem: 'Does Jesse Prinz’s *Concept Neo-Empiricism* claim the newborn brain has *zero* innate structure whatsoever?',
    options: [
      'No: Prinz accepts innate *sensory-perceptual transducers, similarity metrics, basic attention/memory machinery, and domain-general learning mechanisms*—what he denies is Fodor’s claim that **amodal conceptual primitives** (or innate domain-specific propositional theories) are pre-built before sensory experience.',
      'Yes: Prinz insists babies are born without eyes, ears, or neurons.',
      'No: Prinz holds CARBURETOR and DEMOCRACY are genetically encoded in DNA.',
      'Yes: Prinz believes newborns only acquire sensory organs at age ten.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Modern *Neo-Empiricists* (Prinz, Barsalou, Jesse Prinz’s *Furnishing the Mind*) never defend an absurd zero-hardware blank slate! As Prinz emphasizes, empiricists allow rich innate *perceptual apparatus* and *learning algorithms*; the debate is whether *concepts/domain principles* themselves are innate (Nativism) vs. constructed from perceptual primitives (Empiricism).',
    teachingTakeaway:
      'Neo-Empiricism ≠ zero innate hardware! Innate *sensory/learning mechanisms* are fine; innate *amodal concepts/theories* are denied.',
    distractorAnalysis: {
      1: {
        trapName: 'Strawman Blank Slate',
        whyTempting: 'Caricatures empiricism.',
        refutation: 'Even John Locke granted innate sensory faculties and reflection.',
      },
      2: {
        trapName: 'Fodorian Inversion',
        whyTempting: 'Gives Prinz Fodor’s view.',
        refutation: 'Prinz explicitly rejects innate CARBURETOR.',
      },
      3: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Joke.',
        refutation: 'Nonsense.',
      },
    },
  },
  {
    id: 'cac-q132',
    number: 132,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: '2023–2026 Frontier: Do Multimodal Foundation Models Possess Prinz-Style Proxytypes?',
    sourceAnchor: 'Jesse Prinz (2002); Stevan Harnad (1990); Multimodal VLM & Embodied AI Debates (2023–2026)',
    stem: 'In 2023–2026 debates over AI **Symbol Grounding**, why do some philosophers argue Vision-Language-Action (VLA) models come closer to Prinz’s *Concept Empiricism* than text-only LLMs?',
    options: [
      'Because text-only LLMs map words solely to other words (purely intramodal text statistics, lacking sensory proxytypes), whereas VLA models align linguistic symbols with visual, spatial, and motor-control embeddings—analogous to Prinz’s multimodal perceptual grounding.',
      'Because text-only LLMs are strictly biological human toddlers.',
      'Because VLA models run exclusively on Fodor’s 1975 Lisp Mentalese.',
      'Because Prinz argued words alone without any perception suffice for grounding.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Prinz (2002) argued genuine concepts require *modal perceptual grounding* plus *causal mind–world covariation*—critiquing purely symbolic text-to-text dictionaries (the Chinese Room / Symbol Grounding trap). Multimodal VLA robots couple tokens directly to camera pixels and joint torques, approximating perceptual *proxytypes* (though whether passive/static datasets match active biological causal covariation remains contested!).',
    teachingTakeaway:
      'Text-only LLM = intramodal dictionary (no sensory proxytypes); VLA robot = multimodal pixel-motor grounding closer to Prinz!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurdity',
        whyTempting: 'Joke.',
        refutation: 'LLMs are software.',
      },
      2: {
        trapName: 'Tradition Swap',
        whyTempting: 'Conflates VLA with GOFAI.',
        refutation: 'VLAs use dense continuous neural embeddings, not Lisp.',
      },
      3: {
        trapName: 'Position Reversal',
        whyTempting: 'Inverts Prinz.',
        refutation: 'Prinz *insists* concepts must be grounded in sensory/motor representations.',
      },
    },
  },
  {
    id: 'cac-q133',
    number: 133,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Fodor’s Asymmetric Architecture: Why Modularity Stops Above Perception',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 101–129',
    stem: 'Which summary cleanly captures the **architectural asymmetry** at the core of Jerry Fodor’s *The Modularity of Mind* (1983)?',
    options: [
      'Peripheral input systems (vision, audition, syntactic parsing) are **modular, encapsulated, and computationally tractable**, whereas central cognition (belief fixation, analogy, abduction) is **non-modular, isotropic, Quinean, and computationally intractable**.',
      'Peripheral input systems are isotropic and uncomputable, whereas central belief fixation is fast, dumb, and encapsulated.',
      'Both peripheral and central systems are 100% encapsulated Fodorian modules.',
      'Neither peripheral nor central systems perform any computations.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor’s 1983 book has a famous dramatic arc: Parts I–III celebrate the triumph of modular cognitive science in perception and parsing; Part IV drops the hammer—precisely because *central thought* lacks encapsulation, it falls under *Fodor’s First Law*!',
    teachingTakeaway:
      '1983 Thesis: *Yes* to modular perception/parsing; *No* to modular central thought!',
    distractorAnalysis: {
      1: {
        trapName: 'Total Swap',
        whyTempting: 'Inverts Parts III and IV.',
        refutation: 'Modules are peripheral; central systems are isotropic.',
      },
      2: {
        trapName: 'Massive Modularity Projection',
        whyTempting: 'Projects Cosmides–Tooby/Carruthers back onto Fodor.',
        refutation: 'Fodor explicitly rejects central modularity.',
      },
      3: {
        trapName: 'Anti-Computationalism',
        whyTempting: 'Overstates Fodor’s skepticism.',
        refutation: 'Fodor insists input modules *are* computational successes.',
      },
    },
  },
  {
    id: 'cac-q134',
    number: 134,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: 'Sperber’s "Modularity of Thought" vs. Fodor’s "Modularity of Input"',
    sourceAnchor: 'Dan Sperber, "In Defense of Massive Modularity" (2002)',
    stem: 'In *"In Defense of Massive Modularity"* (2002), how does Dan Sperber reply to Fodor’s claim that genuine **conceptual inference** cannot be modular?',
    options: [
      'Sperber argues that conceptual modules don’t need Fodor’s rigid sensory encapsulation—instead, evolution trades *exhaustive global optimality* for **relevance-guided heuristic modules** whose outputs feed into each other via shared *conceptual formats*, avoiding Fodor’s Frame Problem.',
      'Sperber claims conceptual modules run inside the liver.',
      'Sperber agrees central conceptual thinking is impossible for humans.',
      'Sperber abandons evolutionary psychology for Cartesian dualism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sperber (2002) argues Fodor demands *perfection* (checking all global Quinean evidence before updating any belief), which naturally looks impossible! Biological selection doesn’t build omniscient truth-optimizers—it builds *relevance-seeking conceptual modules* that exploit local ecological regularities.',
    teachingTakeaway:
      'Sperber (2002): Drop Fodor’s demand for *exhaustive Quinean perfection*; trade it for *relevance-guided conceptual modules*!',
    distractorAnalysis: {
      1: {
        trapName: 'Joke',
        whyTempting: 'Silly.',
        refutation: 'Obviously cerebral.',
      },
      2: {
        trapName: 'Absurd Denial',
        whyTempting: 'False.',
        refutation: 'Sperber explains *how* conceptual inference succeeds.',
      },
      3: {
        trapName: 'Tradition Flip',
        whyTempting: 'Nonsense.',
        refutation: 'Sperber is a naturalistic cognitive anthropologist.',
      },
    },
  },
  {
    id: 'cac-q135',
    number: 135,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Spelke on Natural Language as Combinatorial Interface Across Core Systems',
    sourceAnchor: 'Elizabeth Spelke, "What Makes Us Smart?" (2003) & What Babies Know (2022)',
    stem: 'How does Elizabeth Spelke explain uniquely human mathematical and spatial flexibility—such as finding a hidden toy *"left of the blue wall"* or inventing *exact fractions*—given that non-human primates share almost identical Core Knowledge systems?',
    options: [
      'Natural language supplies an arbitrary, recombinable **domain-general representational medium** that links representations across otherwise isolated, encapsulated Core Knowledge systems—creating human concepts like *"7"* or *"left of blue"* impossible for Core systems alone.',
      'Humans lack Core Knowledge completely and rely exclusively on language.',
      'Non-human primates actually lack vision and audition.',
      'Spelke claims natural language is an encapsulated visual reflex with zero combinatorial power.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In *What Babies Know* (2022) and *"What Makes Us Smart?"* (2003), Spelke argues chimpanzees and babies share remarkably similar Core Object, Number, Agent, and Geometry kernels. What gives humans explosive conceptual power is *natural language* acting as a cross-system combinatorial bridge!',
    teachingTakeaway:
      'Shared Core Knowledge + uniquely human *combinatorial natural language* = uniquely human math, maps, and science (Spelke)!',
    distractorAnalysis: {
      1: {
        trapName: 'Nativism Erasure',
        whyTempting: 'Denies Spelke’s life work.',
        refutation: 'Spelke is the founder of *Core Knowledge*!',
      },
      2: {
        trapName: 'Biological Absurdity',
        whyTempting: 'False.',
        refutation: 'Primate vision and audition are superb.',
      },
      3: {
        trapName: 'Property Inversion',
        whyTempting: 'Backwards.',
        refutation: 'Combinatorial productivity across domains is the *exact power* language contributes.',
      },
    },
  },
  {
    id: 'cac-q136',
    number: 136,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Fodor on Why Input Modules Produce Only Basic-Level Categories',
    sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 94–97',
    stem: 'Why does Fodor connect *Roschian basic-level categories* (*dog*, *chair*, *tree*) to the **shallow outputs** of visual input modules?',
    options: [
      'Because basic-level categories correlate tightly with *phenotypic visual silhouettes* computable directly from perceptual cues without consulting encyclopedic background beliefs (unlike *proton*, *widow*, or *endangered species*).',
      'Because Rosch proved basic-level words are strictly Latin scientific terms.',
      'Because visual modules understand particle physics better than dogs.',
      'Because basic-level categories are invisible to human eyes.',
    ],
    correctIndex: 0,
    correctExplanation:
      'An encapsulated visual module cannot know whether a man in a black coat is a *bachelor*, *uncle*, or *violinist* (those depend on social/historical central beliefs!). It *can* rapidly classify visual shapes at the *basic level* (*person*, *chair*, *dog*) because Rosch’s basic level aligns with rich shared visual contours.',
    teachingTakeaway:
      'Encapsulated vision outputs *chair/dog* (visual shape) → Central memory infers *18th-century heirloom / stray*!',
    distractorAnalysis: {
      1: {
        trapName: 'Taxonomic Error',
        whyTempting: 'Confuses basic level with scientific nomenclature.',
        refutation: 'Scientific Latin binomials are *subordinate/technical*, not basic-level.',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'Joke.',
        refutation: 'Protons are unobservable theoretical entities.',
      },
      3: {
        trapName: 'Exact Reversal',
        whyTempting: 'Backwards.',
        refutation: 'Basic-level categories are the *most* visually salient and silhouette-rich level!',
      },
    },
  },
  {
    id: 'cac-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    topic: '2024–2026 Frontier: Developmental AI ("Child’s-Eye-View" SAYCam) vs. Nativism',
    sourceAnchor: 'Wai Keen Vong, Emin Orhan & Brenden Lake (Science, 2024)',
    stem: 'In the landmark *Science* (2024) study training a multimodal model solely on ~61 hours of head-mounted egocentric video from **one infant’s real eyes** (*SAYCam*), what did Vong et al. demonstrate—and what nativist caveat remains?',
    options: [
      'Self-supervised contrastive learning from a single child’s sparse natural visual-linguistic stream successfully acquired dozens of basic object-word mappings *without internet-scale trillions of tokens*—supporting strong empiricist visual-statistical learning, while still leaving open whether abstract *Core Agency, grammar, and causal bootstrapping* require richer innate priors.',
      'It proved infants see 10 trillion web pages before age two.',
      'It proved neural networks cannot learn a single noun from real infant camera footage.',
      'It proved Fodorian informational encapsulation only occurs in digital cameras.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vong, Orhan & Lake (2024, *Science*) directly addressed the *Wealth-of-the-Stimulus* critique by feeding a neural net *only* 61 hours of one baby’s headcam video + caregiver speech! The model learned grounded word-object mappings (`ball, crib, car`) from realistic infant data—showing empiricist mechanisms capture early concrete vocabulary, while abstract *syntax, exact number bootstrapping, and Core Agency* remain live battlegrounds.',
    teachingTakeaway:
      'SAYCam (2024): 61 hours of 1 baby’s headcam → real concrete word-object grounding! (Yet syntax & Core Agency gaps remain open.)',
    distractorAnalysis: {
      1: {
        trapName: 'Scale Inversion',
        whyTempting: 'Confuses SAYCam with GPT pretraining.',
        refutation: 'SAYCam specifically shrunk training data down to *1 single infant’s* 61 hours!',
      },
      2: {
        trapName: 'Result Reversal',
        whyTempting: 'Denies the *Science* 2024 finding.',
        refutation: 'The model *did* acquire robust zero-shot object-word associations!',
      },
      3: {
        trapName: 'Nonsense',
        whyTempting: 'Random.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'cac-q138',
    number: 138,
    tier: 'Basic',
    subfield: 'modularity-nativism',
    topic: 'Fodorian Modules: Fixed Neural Architecture vs. Distributed Plasticity',
    sourceAnchor: 'Jerry Fodor (1983), pp. 98–99',
    stem: 'Which empirical clinical profile best aligns with Fodor’s Property 7 (**fixed neural architecture**) and Property 8 (**characteristic breakdown**)?',
    options: [
      'A stroke patient with localized left-hemisphere damage loses syntactic parsing (*Broca’s/agrammatic aphasia*) while preserving spatial navigation, facial recognition, and mathematical reasoning.',
      'A healthy adult improves vocabulary slightly by reading ten novels.',
      'Everyone feels slightly groggier after staying awake for 48 hours.',
      'An infant learns to tie shoelaces faster after practicing fifty times.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Global fatigue impairs everything broadly; learning new skills shows general plasticity. A *selective focal lesion* knocking out syntax while leaving faces and math intact demonstrates fixed dedicated neural circuitry and a characteristic modular breakdown pattern!',
    teachingTakeaway:
      'Selective focal lesion knockout (e.g., syntax lost, faces/math spared) = Fixed Neural Architecture + Specific Breakdown!',
    distractorAnalysis: {
      1: {
        trapName: 'General Learning',
        whyTempting: 'Normal literacy.',
        refutation: 'Does not illustrate modular architecture or lesion breakdown.',
      },
      2: {
        trapName: 'Global Degradation',
        whyTempting: 'Fatigue affects the brain globally.',
        refutation: 'Non-specific global slowdown is the *contrast* to characteristic focal modular breakdown.',
      },
      3: {
        trapName: 'Motor Practice',
        whyTempting: 'Procedural motor learning.',
        refutation: 'Not a focal modular breakdown.',
      },
    },
  },
  {
    id: 'cac-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    topic: 'Carey on Bootstrapping vs. Fodorian Translation',
    sourceAnchor: 'Susan Carey, The Origin of Concepts (2009), Ch. 11',
    stem: 'Why does Susan Carey compare conceptual transitions in childhood (e.g., *subset-knower → integer*, *weight/density differentiation*) to **Thomas Kuhn’s scientific revolutions**?',
    options: [
      'Because just as Newtonian *mass* cannot be simply translated into Aristotelian *heaviness* without holistic conceptual restructuring, later developmental concepts exhibit **local incommensurability** and greater expressive power than earlier Core Knowledge primitives.',
      'Because toddlers publish peer-reviewed physics journals at age four.',
      'Because Kuhn proved children never revise their early concepts.',
      'Because both Carey and Kuhn endorse strict Classical Definitions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Carey explicitly draws on Kuhn’s *local incommensurability*: you cannot write an exact definition of *rational number* or *momentum* inside a 2-year-old’s Core Object/Individuation system! Acquiring the adult concept requires building new representational structures with genuinely *new expressive power*.',
    teachingTakeaway:
      'Kuhn + Carey: Later concepts can’t be defined inside earlier ones (*local incommensurability*) → requires bootstrapping restructuring!',
    distractorAnalysis: {
      1: {
        trapName: 'Joke',
        whyTempting: 'Comical.',
        refutation: 'Analogy is cognitive-structural, not institutional.',
      },
      2: {
        trapName: 'Exact Inversion',
        whyTempting: 'Opposite of Kuhn and Carey.',
        refutation: 'Both study *paradigm/conceptual revolutions*!',
      },
      3: {
        trapName: 'Tradition Blunder',
        whyTempting: 'False.',
        refutation: 'Kuhn and Carey are famous *critics* of neat definitional reduction.',
      },
    },
  },
  {
    id: 'cac-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'modularity-nativism',
    topic: 'Fodor vs. Carruthers on Abduction & Frugality',
    sourceAnchor: 'Jerry Fodor (2000) vs. Peter Carruthers (2006)',
    stem: 'What core philosophical vulnerability do critics press against Peter Carruthers’s claim that **frugal, wide-scope modules** escape Fodor’s Frame Problem?',
    options: [
      'If a frugal module can query *any* "task-relevant" database entry outside itself, *who determines relevance* before scanning all beliefs?—unless environmental heuristics rigidly bound the query space, risking brittle errors when an unexpected cross-domain clue actually matters!',
      'Carruthers’s modules can only operate on Wednesdays.',
      'Fodor proved human brains lack inner speech completely.',
      'Frugal modules violate Evans’s Generality Constraint in visual rods.',
    ],
    correctIndex: 0,
    correctExplanation:
      'This captures the deepest ongoing stalemate of cognitive architecture: *Rigid frugal search* avoids combinatorial explosion yet misses unexpected "Eureka!" connections (*lack of true isotropy*); *Flexible relevance-sensitive search* recaptures isotropy only by re-exposing itself to Fodor’s Frame Problem!',
    teachingTakeaway:
      'Architecture’s eternal trade-off: *Frugal fixed search* (tractable, misses surprise links) vs. *Open relevance search* (Eureka abduction, Frame Problem)!',
    distractorAnalysis: {
      1: {
        trapName: 'Joke',
        whyTempting: 'Silly.',
        refutation: 'Nonsense.',
      },
      2: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'False.',
        refutation: 'Nobody denies humans experience inner speech.',
      },
      3: {
        trapName: 'Jargon Salad',
        whyTempting: 'Mixes Evans and retinal rods.',
        refutation: 'Unrelated.',
      },
    },
  },
];
