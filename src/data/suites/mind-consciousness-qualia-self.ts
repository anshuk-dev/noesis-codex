import type { PhilosophySuite } from '../../types/philosophy';

const mindConsciousnessQualiaSelf: PhilosophySuite = {
  id: 'mind-consciousness-qualia-self',
  code: '03',
  title: 'Consciousness, Qualia & Personal Identity',
  subtitle: 'Hard Problem, GNWT vs. IIT 4.0, Illusionism, Parfit & Free Will',
  group: 'Philosophy of Mind',
  guideWords: 'QUALIA — ILLUSIONISM',
  summary:
    'An integrated examination of phenomenal consciousness, empirical and computational theories of awareness, and the metaphysics of personal identity and moral agency—bridging Nagel, Chalmers, Jackson, Dennett, and Frankish with Block, GNWT, HOT/PRM, IIT 4.0, Cogitate adversarial tests, Locke, Parfit, Zahavi, Frankfurt, and Pereboom.',
  primarySources: [
    'Thomas Nagel, "What Is It Like to Be a Bat?" (1974)',
    'Frank Jackson, "Epiphenomenal Qualia" (1982) & "What Mary Didn\'t Know" (1986)',
    'Joseph Levine, "Materialism and Qualia: The Explanatory Gap" (1983)',
    'Daniel Dennett, "Quining Qualia" (1988) & Consciousness Explained (1991)',
    'David Chalmers, The Conscious Mind (1996) & "The Meta-Problem of Consciousness" (2018)',
    'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016)',
    'Ned Block, "On a Confusion about a Function of Consciousness" (1995) & "Perceptual Consciousness Overflows Cognitive Access" (2007)',
    'Stanislas Dehaene & Jean-Pierre Changeux, "Experimental and Theoretical Approaches to Conscious Processing" (2011)',
    'Larissa Albantakis, Giulio Tononi et al., "Integrated Information Theory (IIT) 4.0" (2023)',
    'John Locke, An Essay Concerning Human Understanding, Book II, Ch. 27 (1694)',
    'Derek Parfit, Reasons and Persons, Part III (1984)',
    'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969) & "Freedom of the Will and the Concept of a Person" (1971)',
  ],
  etymologyLexicon: [
    {
      term: 'Qualia',
      transliteration: 'Latin qualis ("of what sort / what kind")',
      tradition: 'Analytic Philosophy of Mind (C.I. Lewis, Nagel, Chalmers)',
      meaning:
        'The intrinsic, qualitative, subjective "what-it-is-like" properties of conscious experiences (such as the felt redness of red or sharpness of pain), considered independently of behavioral or functional roles.',
      source: 'C.I. Lewis, Mind and the World-Order (1929); Daniel Dennett, "Quining Qualia" (1988)',
      contrastTerm: 'Quasi-phenomenal property (Frankish)',
      teachingCue: 'Ask: "Could two creatures share every input-output function while differing in raw felt quality?"',
    },
    {
      term: 'Explanatory Gap',
      transliteration: 'Epistemic asymmetry between mechanism and feel',
      tradition: 'Physicalism / Anti-Reductionist Epistemology',
      meaning:
        'The persistent epistemic chasm between fully specified physical-functional mechanisms (e.g., C-fiber firing or 40 Hz oscillations) and why those mechanisms feel the way they do rather than nothing at all.',
      source: 'Joseph Levine, "Materialism and Qualia: The Explanatory Gap" (1983)',
      contrastTerm: 'Ontological Gap (Chalmers)',
      teachingCue: 'Water = H2O closes the gap once microstructure is known; Pain = C-fiber firing leaves "why this feel?" open.',
    },
    {
      term: 'Phenomenal vs. Access Consciousness',
      transliteration: 'P-consciousness vs. A-consciousness',
      tradition: 'Cognitive Science & Philosophy of Mind',
      meaning:
        'P-consciousness is experiential "what-it-is-likeness"; A-consciousness is a representation\'s informational poise for direct control of reasoning, speech, and deliberate action.',
      source: 'Ned Block, "On a Confusion about a Function of Consciousness" (1995)',
      contrastTerm: 'Global Ignition (GNWT)',
      teachingCue: 'Separate "felt experience" (P) from "available to report and reason with" (A).',
    },
    {
      term: 'Phi (Φ / φ_s)',
      transliteration: 'Greek Φ (Integrated Information)',
      tradition: 'Integrated Information Theory (IIT 3.0 / 4.0)',
      meaning:
        'A formal measure of the irreducible cause-effect power of a system over and above its partitioned parts, quantifying both the quantity and structure of intrinsic existence.',
      source: 'Giulio Tononi (2004); Albantakis et al., "IIT 4.0" (2023)',
      contrastTerm: 'Global Workspace Broadcast',
      teachingCue: 'High Φ requires both differentiation (rich repertoire) and integration (cannot be cut without losing causal power).',
    },
    {
      term: 'Relation R',
      transliteration: 'Psychological Connectedness + Continuity',
      tradition: 'Parfitian Reductionism / Personal Identity',
      meaning:
        'Derek Parfit\'s term for psychological connectedness (direct links of memory, intention, belief, character) and psychological continuity (overlapping chains of strong connectedness), with any kind of cause.',
      source: 'Derek Parfit, Reasons and Persons (1984), §78–§90',
      contrastTerm: 'Numerical Identity (One-to-One)',
      teachingCue: 'Relation R can hold one-to-many (fission); strict identity cannot. Parfit argues Relation R is what matters.',
    },
    {
      term: 'Wanton',
      transliteration: 'Agent lacking second-order volitions',
      tradition: 'Hierarchical Compatibilism / Moral Psychology',
      meaning:
        'A creature that has first-order desires and may deliberate about how to satisfy them, yet has no second-order volitions—no preference about which first-order desire moves it to act.',
      source: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
      contrastTerm: 'Person with Wholehearted Second-Order Volitions',
      teachingCue: 'The unwilling addict fights her craving; the wanton simply follows whichever urge happens to be strongest.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational Intuitions & Classical Distinctions',
      competency:
        'Distinguish subjective "what-it-is-likeness" from behavioral function, P- from A-consciousness, Locke\'s memory criterion from bodily continuity, and first-order from second-order desires.',
      diagnosticCheck:
        'Can explain Mary\'s Room, Nagel\'s bat, Sperling overflow, the Brave Officer objection, and Frankfurt\'s unwilling addict without equivocating.',
    },
    {
      tier: 'Intermediate',
      focus: 'Structural Arguments & Empirical Models',
      competency:
        'Reconstruct Levine\'s explanatory gap, Lewis/Nemirow vs. Conee replies to Mary, GNWT vs. HOT/AST architectures, Williams\' framing asymmetry, and Frankfurt-style cases against PAP.',
      diagnosticCheck:
        'Can isolate the exact bridge premise turning an epistemic gap into an ontological claim and locate where GNWT and HOT diverge on prefrontal cortex.',
    },
    {
      tier: 'Advanced',
      focus: 'Modal Semantics, IIT Formalism & Reductionist Identity',
      competency:
        'Evaluate Chalmers\' 2D zombie argument, Phenomenal Concept Strategy, IIT 4.0 axioms/postulates, Parfit\'s fission/branch-line survival argument, Zahavi vs. Strawson on selfhood, and Strawson\'s Basic Argument.',
      diagnosticCheck:
        'Can compare primary vs. secondary intensions, diagnose transitivity failures in fission, and trace the causa sui regress.',
    },
    {
      tier: 'Expert',
      focus: '2020–2026 Research Frontiers & Meta-Theoretical Critiques',
      competency:
        'Synthesize Frankish\'s illusionism and Kammerer\'s illusion problem, Lau\'s Perceptual Reality Monitoring, Doerig–Schurger\'s Unfolding Argument, Cogitate adversarial results, IIT demarcation debates, and Pereboom\'s Four-Case Manipulation Argument.',
      diagnosticCheck:
        'Can design empirical or philosophical tests that separate illusionism from Type-B physicalism and explain why unfolding threatens causal-structure theories.',
    },
  ],
  coreConcepts: [
    {
      id: 'what-it-is-like',
      name: 'Subjective Character ("What It Is Like")',
      tier: 'Basic',
      subfield: 'hard-problem-qualia',
      plainEnglishIntro:
        'Start Here: Before any technical jargon about neurons or metaphysics, ask a simple question—does a bat experience the world from the inside, and could you ever know what echolocation feels like just by reading bat physics?',
      definition:
        'Thomas Nagel\'s criterion of consciousness: an organism has conscious mental states if and only if there is something that it is like to be that organism—something it is like *for* the organism.',
      intuitiveAnalogy:
        'Reading the complete acoustic blueprint of a violin concerto versus actually hearing the first violin phrase in a dark hall.',
      mechanism:
        'Physical science advances by stripping away point-of-view (moving from subjective warmth to molecular kinetic energy). Phenomenal consciousness, however, is essentially tied to a single subjective point of view; stripping away perspective eliminates the very phenomenon under study.',
      nuanceAndEdgeCases:
        'Nagel does NOT claim consciousness is immaterial or non-physical; rather, he argues we currently lack the conceptual framework to understand how an objective physical theory could accommodate subjective points of view.',
      argueAndTeachPlaybook:
        'When someone reduces consciousness to behavior, ask: "We can map every sonar echo computation in the bat\'s auditory cortex—does that map tell us what perceiving spatial distance via sound feels like from inside?"',
      researchFrontierGap:
        'Debates over artificial systems (e.g., LLMs, embodied agents) and non-human animals (invertebrates, cephalopods) hinge on whether "what-it-is-like" admits of sharp boundaries or multidimensional grading (Birch et al., 2020; Butlin, Long, Bengio et al., 2023).',
      linkedConceptIds: ['easy-vs-hard-problem', 'explanatory-gap', 'qualia'],
      linkedSuiteIds: ['mind-metaphysics-dualism', 'neuro-consciousness-agency', 'ai-foundation-interpretability'],
      primarySource: 'Thomas Nagel, "What Is It Like to Be a Bat?", Philosophical Review 83 (1974)',
      recallAnchor: 'Objective physics moves away from perspective; "what it is like" IS perspective.',
    },
    {
      id: 'marys-room-knowledge-argument',
      name: 'Mary\'s Room & the Knowledge Argument',
      tier: 'Intermediate',
      subfield: 'hard-problem-qualia',
      plainEnglishIntro:
        'Start Here: Imagine a brilliant neuroscientist raised in a black-and-white room who memorizes every physical fact about color vision. When she steps outside and sees a ripe red tomato for the first time, does she learn something new?',
      definition:
        'Frank Jackson\'s anti-physicalist thought experiment inferring from Mary\'s post-release epistemic gain ("what it is like to see red") to the existence of non-physical phenomenal facts.',
      intuitiveAnalogy:
        'Knowing every sheet-music mark, frequency ratio, and acoustics equation for middle C—then hearing a cello play it for the first time.',
      mechanism:
        '1. Before leaving, Mary knows all physical facts about human color vision. 2. Upon seeing red, she learns a new fact (what seeing red is like). 3. Therefore, not all facts are physical facts, falsifying physicalism.',
      nuanceAndEdgeCases:
        'Three major physicalist replies split on Premise 2: (a) Ability Hypothesis (Lewis/Nemirow): she gains know-how (recognizing, imagining), not propositional knowledge; (b) Acquaintance Hypothesis (Conee): she gains non-propositional direct acquaintance with a physical brain state; (c) Phenomenal Concept Strategy (Loar/Papineau): she gains a new phenomenal concept of an already-known physical property. Remarkably, Jackson himself later recanted epiphenomenalism in favor of representationalist physicalism.',
      argueAndTeachPlaybook:
        'Force physicalist opponents to choose their reply: if they pick Lewis\'s Ability Hypothesis, raise Conee\'s counterexample of Mary recognizing a shade she still knows *what it is like* to see even if her imaginative ability fails.',
      researchFrontierGap:
        'Contemporary work (Nida-Rümelin, Goff, Frankish) tests whether Mary\'s post-release surprise reflects newly acquired representational content, non-conceptual phenomenal concepts, or introspective misattribution of quasi-phenomenal states.',
      linkedConceptIds: ['phenomenal-concept-strategy', 'explanatory-gap', 'philosophical-zombies-2d'],
      linkedSuiteIds: ['mind-metaphysics-dualism', 'mind-intentionality-representation'],
      primarySource: 'Frank Jackson, "Epiphenomenal Qualia" (1982); "What Mary Didn\'t Know" (1986); "Postscript on Qualia" (1998)',
      recallAnchor: 'All physical facts known, yet "what red looks like" feels new → Ability vs. Acquaintance vs. New Concept.',
    },
    {
      id: 'p-vs-a-consciousness',
      name: 'Phenomenal (P-) vs. Access (A-) Consciousness',
      tier: 'Basic',
      subfield: 'theories-of-consciousness',
      plainEnglishIntro:
        'Start Here: When people argue about whether a brain process or an AI is "conscious," they often talk past each other—one means "does it feel anything?" while the other means "can it report and use that information?"',
      definition:
        'Ned Block\'s conceptual bifurcation between Phenomenal consciousness (experiential what-it-is-likeness) and Access consciousness (a state\'s poise for direct use in reasoning, verbal report, and rational control of action).',
      intuitiveAnalogy:
        'The vivid visual panorama flashing past your periphery while driving (richly experienced, perhaps P without A) versus a blindsight patient guessing a shape accurately when forced (functional access without felt P, or partial A without P).',
      mechanism:
        'Block argues P and A are conceptually distinct and potentially doubly dissociable: P-without-A occurs if phenomenal richness overflows working-memory bottlenecks; A-without-P would occur in hypothetical super-blindsight where perceptual info guides report and reasoning with zero felt quality.',
      nuanceAndEdgeCases:
        'Critics (Dennett, Cohen & Dennett, Kouider, Dehaene) reject P-without-A as empirically untestable in principle: how could science confirm unaccessed phenomenology without circularly relying on report or cognitive access?',
      argueAndTeachPlaybook:
        'Use Block\'s distinction as a diagnostic scalpel in any debate: ask whether a theory (like GNWT) explains A-consciousness, P-consciousness, or assumes A-consciousness exhausts P-consciousness.',
      researchFrontierGap:
        'No-report paradigms (pupil dilation, optokinetic nystagmus, eye-tracking) aim to isolate P-consciousness without task-related A-consciousness confounds in humans and non-human primates (Tsuchiya et al., 2015; Cogitate 2023/2025).',
      linkedConceptIds: ['phenomenal-overflow-sperling', 'global-neuronal-workspace', 'cogitate-adversarial-collaboration'],
      linkedSuiteIds: ['neuro-consciousness-agency', 'ai-foundation-interpretability'],
      primarySource: 'Ned Block, "On a Confusion about a Function of Consciousness", Behavioral and Brain Sciences 18 (1995)',
      recallAnchor: 'P = feel ("what it is like"); A = poise ("broadcast for report & action").',
    },
    {
      id: 'iit-axioms-postulates',
      name: 'Integrated Information Theory (IIT 4.0)',
      tier: 'Advanced',
      subfield: 'theories-of-consciousness',
      plainEnglishIntro:
        'Start Here: Most theories start with brain scans and try to find consciousness. IIT flips the order: start with the undeniable features of your own experience right now, and deduce what kind of physical system could possibly generate them.',
      definition:
        'Giulio Tononi\'s theory deriving five physical postulates from five phenomenological axioms (Intrinsicality, Composition, Information, Integration, Exclusion), identifying consciousness with a system\'s maximally irreducible cause-effect structure (Φ-structure).',
      intuitiveAnalogy:
        'A choir singing in tight harmonic interdependence versus 100 people humming random notes in separate soundproof booths: the choir has irreducible joint causal power that vanishes if you partition it.',
      mechanism:
        'From the 0th axiom (Experience exists), IIT derives 5 axioms of every experience: Intrinsicality (for itself), Composition (structured), Information (specific), Integration (unitary), and Exclusion (definite borders/grain). It translates these into transition-probability matrices (TPMs) and computes system integrated information (φ_s) and the Φ-structure specifying exact qualitative content.',
      nuanceAndEdgeCases:
        'Because IIT ties consciousness strictly to intrinsic cause-effect structure rather than input-output behavior, two functionally identical systems—one recurrent, one purely feedforward—can differ dramatically in Φ (the feedforward zombie). This implies consciousness cannot be detected solely by Turing tests.',
      argueAndTeachPlaybook:
        'Explain IIT\'s "inside-out" methodology clearly: axioms are claims about phenomenology, postulates are claims about physical substrates, and the posterior cortical hot zone (high grid-like connectivity) is predicted to outperform prefrontal cortex.',
      researchFrontierGap:
        'IIT 4.0 (Albantakis et al., 2023) updated the mathematical measure to φ_s and Φ-structures, yet computing exact Φ for realistic brains remains intractable, and critics challenge both its unfolding vulnerability and panpsychist implications.',
      linkedConceptIds: ['unfolding-argument', 'cogitate-adversarial-collaboration', 'iit-pseudoscience-debate'],
      linkedSuiteIds: ['neuro-consciousness-agency', 'ai-foundation-interpretability'],
      primarySource: 'Giulio Tononi, "An Information Integration Theory of Consciousness" (2004); Albantakis et al., PLoS Computational Biology (2023)',
      recallAnchor: '5 Axioms (I-C-I-I-E) → Physical Postulates → Maximally irreducible Φ-structure.',
    },
    {
      id: 'parfit-reductionism-relation-r',
      name: 'Parfit\'s Reductionism & Relation R',
      tier: 'Advanced',
      subfield: 'self-personal-identity-agency',
      plainEnglishIntro:
        'Start Here: Suppose your brain is split and each half is placed into a different body. Both wake up remembering your childhood and loving your friends. Neither can be the one-and-only numerical "you"—so did you die, or did something just as good happen?',
      definition:
        'Derek Parfit\'s reductionist thesis that personal identity over time consists in nothing over and above physical and psychological continuity (a "further fact" does not exist), and that what matters in survival is Relation R (psychological connectedness and continuity), not strict one-to-one numerical identity.',
      intuitiveAnalogy:
        'A nation or a club over centuries: there is no ghostly "national soul" hiding behind the overlapping citizens, laws, and institutions—and if a club splits into two vibrant branches, nothing precious was destroyed just because neither branch is uniquely identical to the original.',
      mechanism:
        'Lockean identity requires strict one-to-one transitivity, which breaks under fission or branching teletransportation. Parfit decomposes survival into: (1) Relation R (connectedness + continuity), which can hold one-to-many, and (2) a non-branching clause required only for the label "numerical identity." Because the absence of a rival branch adds zero intrinsic value to the surviving stream, identity is not what matters.',
      nuanceAndEdgeCases:
        'Parfit distinguishes *psychological connectedness* (direct memory/intention links, which admit of degrees and fade over decades) from *psychological continuity* (overlapping chains of strong connectedness, which is all-or-nothing unless branching occurs).',
      argueAndTeachPlaybook:
        'Use the "extra survivor" paradox: if having one surviving hemisphere counts as survival, how could *also* saving your second hemisphere turn success into double death?',
      researchFrontierGap:
        'Contemporary bioethics and AI mind-uploading debates apply Parfit\'s Branch-Line Teletransporter directly to whole-brain emulation, digital cloning, and LLM persona persistence (Schneider, Schwitzgebel, Dung).',
      linkedConceptIds: ['fission-and-teletransportation', 'lockean-memory-criterion', 'williams-bodily-continuity'],
      linkedSuiteIds: ['neuro-self-psychiatry', 'ai-ethics-responsibility-welfare'],
      primarySource: 'Derek Parfit, Reasons and Persons (1984), Part III, Chs. 10–13',
      recallAnchor: 'No deep further fact; survival = Relation R (connectedness + continuity), even when branched.',
    },
    {
      id: 'frankfurt-cases-pap',
      name: 'Frankfurt-Style Cases & Rejection of PAP',
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      plainEnglishIntro:
        'Start Here: We normally think you are only blameworthy if "you could have done otherwise." Harry Frankfurt invented a clever scenario where you had zero alternatives—yet you still look 100% morally responsible.',
      definition:
        'Harry Frankfurt\'s counterexamples refuting the Principle of Alternative Possibilities (PAP: a person is morally responsible for an action only if she could have done otherwise), showing that an agent can be responsible even when a hidden counterfactual intervener guarantees the outcome.',
      intuitiveAnalogy:
        'Driving down a road and freely turning left into a driveway, never noticing that the right lane had an invisible magnetic barrier that would have forced you left had you even thought about turning right.',
      mechanism:
        'Neuroscientist Black implants a device in Jones\'s brain to monitor his deliberation about shooting Smith. If Jones shows any neural sign of hesitating, Black will trigger the shoot-circuit. As it happens, Jones decides entirely on his own to shoot Smith, and Black\'s device remains dormant. Jones could not have done otherwise, yet Black played zero causal role in the actual sequence—so Jones is morally responsible.',
      nuanceAndEdgeCases:
        'Libertarians raise the "Widerker–Ginet Dilemma": either the prior sign deterministically precedes Jones\'s choice (begging the question against libertarianism because Jones wasn\'t free even without Black) or it is indeterministic (leaving a tiny window where Jones could at least try to do otherwise). Defenders reply with "buffer zone" or blockage FSCs (Pereboom\'s Tax Evasion case).',
      argueAndTeachPlaybook:
        'Always separate *actual-sequence* control (what actually moved the agent) from *leeway* control (alternative possibilities): Frankfurt separates responsibility from leeway.',
      researchFrontierGap:
        'Neuroscientific studies of subconscious readiness potentials and closed-loop brain-computer interfaces revive Frankfurt-style actual-sequence vs. leeway questions in neuroethics.',
      linkedConceptIds: ['frankfurt-hierarchical-mesh', 'pereboom-manipulation-hard-incompatibilism', 'strawson-basic-argument'],
      linkedSuiteIds: ['neuro-consciousness-agency', 'ai-ethics-responsibility-welfare'],
      primarySource: 'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility", Journal of Philosophy 66 (1969)',
      recallAnchor: 'Dormant intervener removes alternatives without causing the act → Actual sequence governs responsibility.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-gap-to-illusionism',
      title: 'From Subjective Qualia to the Meta-Problem & Illusionism',
      subfield: 'hard-problem-qualia',
      arcSummary:
        'Traces how the anti-physicalist intuition of an irreducible qualitative feel escalates from epistemic gap to modal dualism, then flips into an empirical puzzle about why brains insist qualia exist.',
      synthesisTakeaway:
        'Every major position on consciousness is defined by which link in this chain it accepts or breaks.',
      linkedConceptIds: [
        'what-it-is-like',
        'explanatory-gap',
        'marys-room-knowledge-argument',
        'philosophical-zombies-2d',
        'phenomenal-concept-strategy',
        'illusionism-quasi-phenomenal',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Subjective Character',
          thinkerOrText: 'Thomas Nagel (1974)',
          claim: 'Conscious states essentially involve a subjective point of view ("what it is like") that objective third-person abstraction omits.',
          transitionWhy: 'Raises the challenge of how objective neural facts could ever explain subjective quality.',
        },
        {
          stepNumber: 2,
          label: 'Explanatory Gap',
          thinkerOrText: 'Joseph Levine (1983)',
          claim: 'Even complete neurophysiological identities leave an intelligible gap: why does C-fiber firing feel painful rather than ticklish or neutral?',
          transitionWhy: 'Prompts the move from epistemic inconceivability to anti-physicalist arguments.',
        },
        {
          stepNumber: 3,
          label: 'Hard Problem & 2D Zombies',
          thinkerOrText: 'David Chalmers (1996)',
          claim: 'Because phenomenal concepts have coinciding primary and secondary intensions, ideal zombie conceivability entails metaphysical possibility, refuting Type-A and Type-B physicalism.',
          transitionWhy: 'Provokes physicalists to explain the epistemic gap without dualism.',
        },
        {
          stepNumber: 4,
          label: 'Phenomenal Concept Strategy (Type-B)',
          thinkerOrText: 'Loar, Papineau, Balog',
          claim: 'The gap reflects the unique, isolated, quotational architecture of phenomenal concepts—not non-physical properties in the world.',
          transitionWhy: 'Raises a deeper puzzle: why do phenomenal concepts make experience seem non-physical?',
        },
        {
          stepNumber: 5,
          label: 'Illusionism & Meta-Problem',
          thinkerOrText: 'Keith Frankish (2016); David Chalmers (2018)',
          claim: 'Introspection constructs a simplified user-illusion of intrinsic "qualia" (representing quasi-phenomenal physical reactions as non-physical feels); explaining why we believe there is a Hard Problem is the Meta-Problem.',
          transitionWhy: 'Shifts the debate from metaphysics of qualia to cognitive science of introspective misrepresentation.',
        },
      ],
    },
    {
      id: 'chain-locke-to-narrative-minimal-self',
      title: 'From Lockean Memory to Parfitian Relation R and Minimal Self',
      subfield: 'self-personal-identity-agency',
      arcSummary:
        'Follows the disassembly of Cartesian soul-substance into psychological continuity, the crisis of fission, and modern phenomenology\'s return to pre-reflective minimal selfhood.',
      synthesisTakeaway:
        'Replacing substance with psychological or bodily continuity forces a choice: accept strict identity fails in branching, or anchor selfhood in minimal lived subjectivity.',
      linkedConceptIds: [
        'lockean-memory-criterion',
        'reid-butler-objections',
        'williams-bodily-continuity',
        'parfit-reductionism-relation-r',
        'minimal-vs-narrative-self',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Forensic Consciousness Criterion',
          thinkerOrText: 'John Locke, Essay II.xxvii (1694)',
          claim: 'Personal identity tracks sameness of consciousness (extending backward via memory), independent of immaterial soul-substance or biological animal continuity.',
          transitionWhy: 'Vulnerable to logical transitivity and circularity failures.',
        },
        {
          stepNumber: 2,
          label: 'Transitivity & Circularity Critiques',
          thinkerOrText: 'Thomas Reid (1785); Joseph Butler (1736)',
          claim: 'Reid\'s Brave Officer shows direct memory is non-transitive while identity is transitive; Butler argues genuine memory presupposes the very identity it tries to define.',
          transitionWhy: 'Neo-Lockeans repair Locke using overlapping chains of continuity and non-presupposing "quasi-memory."',
        },
        {
          stepNumber: 3,
          label: 'Fission & Relation R',
          thinkerOrText: 'Derek Parfit, Reasons and Persons (1984)',
          claim: 'Even repaired continuity fails under 1-to-2 fission; thus numerical identity is not what matters—non-branching Relation R (connectedness + continuity) is.',
          transitionWhy: 'Leaves open whether "diachronic identity" captures the everyday felt sense of being a subject right now.',
        },
        {
          stepNumber: 4,
          label: 'Minimal vs. Narrative Self',
          thinkerOrText: 'Dan Zahavi; Marya Schechtman; Galen Strawson',
          claim: 'Phenomenologists distinguish narrative autobiographical construction (Schechtman; rejected as universal by Episodic Strawson) from pre-reflective "for-me-ness" (Zahavi\'s minimal self).',
          transitionWhy: 'Connects analytic survival puzzles to clinical disorders of ipseity (schizophrenia, depersonalization).',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-knowledge-mary',
      title: 'The Knowledge Argument (Mary\'s Room)',
      subfield: 'hard-problem-qualia',
      proponent: 'Frank Jackson',
      sourceWork: '"Epiphenomenal Qualia" (1982) & "What Mary Didn\'t Know" (1986)',
      premises: [
        'P1 (Completeness of Pre-Release Physical Knowledge): Before leaving her black-and-white room, Mary knows every physical fact about human color vision and neurophysiology.',
        'P2 (Post-Release Epistemic Gain): Upon seeing a ripe red tomato for the first time, Mary learns a new fact—namely, what it is like for humans to see red.',
        'P3 (Closure of Physicalism): If physicalism is true, knowing every physical fact (plus ideal reasoning) leaves no new propositional facts about color vision to be learned.',
      ],
      bridgeRule: 'Epistemic incompleteness under exhaustive physical knowledge entails ontological incompleteness (the existence of non-physical phenomenal facts).',
      conclusion: 'Physicalism is false; there exist non-physical phenomenal facts (which Jackson initially held to be epiphenomenal).',
      steelmanVersion:
        'Even if Mary grasps every relational, functional, and neurochemical proposition expressible in objective science, she still cannot deduce how red *looks* from inside—meaning an intrinsic qualitative fact escaped the physical inventory.',
      classicObjection:
        'Ability Hypothesis (David Lewis / Laurence Nemirow): Mary gains no new *fact* (knowledge-that), only new practical *abilities* (knowledge-how to recognize, imagine, and remember red). Alternatively, Conee\'s Acquaintance Hypothesis: she gains direct non-propositional acquaintance with a physical property.',
      counterReply:
        'Knowledge-that can survive total loss of imaginative ability (Conee / Jackson): Mary could know *that* this experience has a distinctive felt quality even if she loses the ability to visualize red afterward, and she learns facts about *other people\'s* experiences ("so *this* is what others experience!").',
      seminarDebateMove:
        'Concede P2 as a new *conceptual mode of presentation* (Phenomenal Concept Strategy) rather than denying Mary learns anything: she learns an old physical fact under a new indexical/quotational concept.',
      teachingAnalogy:
        'Knowing that "Mark Twain = Samuel Clemens" teaches you something epistemically new without adding a second human being to the universe.',
    },
    {
      id: 'arg-unfolding-doerig',
      title: 'The Unfolding Argument Against Causal-Structure Theories (IIT)',
      subfield: 'theories-of-consciousness',
      proponent: 'Adrien Doerig, Aaron Schurger & Michael Herzog',
      sourceWork: '"Hard Criteria for Empirical Theories of Consciousness" (Cognitive Neuropsychology, 2019)',
      premises: [
        'P1 (Universal Function Approximation): Any finite-state recurrent neural network (including high-Φ brains) computes an input-output mapping over finite time that can be arbitrarily closely approximated by a purely feedforward network ("unfolding" recurrence in time).',
        'P2 (IIT Feedforward Zero-Φ): Under IIT, purely feedforward networks have zero integrated information (Φ = 0) and therefore zero consciousness.',
        'P3 (Empirical Equivalence): The recurrent system and its unfolded feedforward twin produce identical behavioral and verbal reports across every finite test.',
      ],
      bridgeRule: 'If a theory assigns consciousness to one system and zero consciousness to a behaviorally identical twin, empirical observation cannot distinguish the theory from rival predictions without either trusting subjective reports differently or accepting untestability.',
      conclusion: 'Causal-structure theories like IIT are either falsified (if we rely on identical subjective reports) or empirically unfalsifiable (if we deny the feedforward twin\'s reports reflect consciousness).',
      steelmanVersion:
        'Every time you measure consciousness in science—even in no-report paradigms—you calibrate your neural markers against subjective report in awake humans; if an unfolded feedforward system outputs identical reports while IIT says Φ = 0, IIT breaks the calibration bridge of consciousness science.',
      classicObjection:
        'IIT defenders (Tononi, Albantakis, Kleiner & Hoel) argue that consciousness is not an input-output function and science routinely tests structural theories inside biological brains (e.g., TMS-EEG Perturbational Complexity Index in sleep/anesthesia) without needing to grant equal credence to arbitrary unfolded lookup tables.',
      counterReply:
        'Doerig et al. respond that if you accept behavioral/report parity in biological experiments (awake vs. anesthetized) yet reject it for an unfolded circuit performing the exact same I/O mapping, you owe a non-circular criterion for when subjective report counts as evidence.',
      seminarDebateMove:
        'Frame it as a *trilemma*: (1) accept functionalism (abandon IIT), (2) reject behavioral/report evidence as valid across architectures (risk unfalsifiability), or (3) restrict IIT to biological hardware constraints (abandon substrate-neutral axioms).',
      teachingAnalogy:
        'Two calculators give the exact same answers on every button press—one runs an iterative loop, the other uses an enormous precomputed lookup table. Doerig asks: how could any external test prove one feels math while the other is a zombie?',
    },
    {
      id: 'arg-parfit-fission',
      title: 'The Fission Argument ("Identity Is Not What Matters")',
      subfield: 'self-personal-identity-agency',
      proponent: 'Derek Parfit',
      sourceWork: 'Reasons and Persons (1984), Ch. 12',
      premises: [
        'P1 (Single-Hemisphere Survival): If your brain is divided and one hemisphere is destroyed while the other is successfully transplanted into a brainless clone body (Lefty), you survive as Lefty because Relation R (psychological continuity and connectedness) holds.',
        'P2 (Double-Hemisphere Fission): Now suppose *both* hemispheres are successfully transplanted into two identical bodies (Lefty and Righty), both fully continuous with your pre-operative psychology.',
        'P3 (Logic of Numerical Identity): Numerical identity is one-to-one and transitive; Lefty ≠ Righty, so you cannot be numerically identical to both, and by symmetry you are identical to neither.',
        'P4 (Non-Diminishment of Intrinsic Value): Double success cannot be worse for survival-value than single success—saving the right hemisphere cannot destroy the survival value present in saving the left.',
      ],
      bridgeRule: 'What matters prudentially and morally in survival cannot depend on an extrinsic, non-branching fact ("whether the other hemisphere happened to survive").',
      conclusion: 'Numerical personal identity is not what matters in survival; Relation R (psychological connectedness and continuity, with any cause) is what matters.',
      steelmanVersion:
        'How absurd would it be to beg the surgeon: "Please crush my right hemisphere on the floor—because if both survive, I\'ll cease to exist!" That intuition proves we care about psychological continuation (Relation R), not unique numerical identity.',
      classicObjection:
        'Multiple-Occupancy / Four-Dimensionalism (David Lewis): Both Lefty and Righty were already two distinct spacetime worms overlapping prior to the operation, so numerical identity *is* preserved for each person-worm.',
      counterReply:
        'Parfit replies that ordinary prudential concern ("Will I survive tomorrow?") clearly doesn\'t operate by counting overlapping four-dimensional worms before an accident; moreover, in branching teletransportation, the original simply stops and two replicas begin without pre-operation spatial overlap.',
      seminarDebateMove:
        'Ask any anti-reductionist: "Could a purely extrinsic fact—whether someone in the next operating room accidentally drops the second hemisphere—determine whether *you* live or die?"',
      teachingAnalogy:
        'An amoeba splits into two healthy daughter amoebas: neither is uniquely identical to the mother, yet calling fission "death" confuses bookkeeping with biological loss.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-consciousness-theory-classifier',
    title: 'Diagnostic Classifier for Theories of Consciousness',
    subfield: 'theories-of-consciousness',
    purpose:
      'Classify any philosophical or neuroscientific theory of consciousness along four axes: Metaphysical Stance, Necessary/Sufficient Neural Mechanism, Prefrontal vs. Posterior Locus, and Vulnerability to Zombie/Unfolding Objections.',
    steps: [
      {
        phase: 'Step 1: Phenomenal vs. Access Check',
        operation:
          'Determine whether the theory identifies consciousness with global cognitive availability (A-consciousness) or treats phenomenology (P-consciousness) as distinct from cognitive report.',
        edgeCaseFailure:
          'Equivocating between P and A makes GNWT look like it ignores experience or makes Block look anti-scientific.',
      },
      {
        phase: 'Step 2: First-Order vs. Higher-Order vs. Intrinsic Structure',
        operation:
          'Check what turns an unconscious sensory signal conscious: intrinsic representational poise (First-Order), an appended meta-representation (HOT/HOP/PRM), global broadcast (GNWT), or intrinsic causal integration (IIT).',
        edgeCaseFailure:
          'Confusing Graziano\'s Attention Schema Theory (a first-order/schematic control model of *attention*) with Rosenthal\'s HOT (a mental-state representation about a *first-order perception*).',
      },
      {
        phase: 'Step 3: Cortical Locus & Temporal Signature (Cogitate Test)',
        operation:
          'Predict what happens during sustained conscious perception without task report: early/sustained posterior hot-zone synchronization (IIT) vs. phasic fronto-parietal ignition at onset/offset (GNWT).',
        edgeCaseFailure:
          'Reading prefrontal activity during *reporting* tasks as proof of prefrontal consciousness rather than motor/decision planning.',
      },
      {
        phase: 'Step 4: Stress-Test Against Unfolding & Illusionism',
        operation:
          'Ask: does a functionally equivalent feedforward lookup table possess consciousness (yes for pure functionalists/GNWT-functional, no for IIT), and does the theory explain why we think qualia are intrinsic?',
        edgeCaseFailure:
          'Treating "unfalsifiable for lookup tables" as equivalent to "untestable in human neurophysiology."',
      },
    ],
    workedCase: {
      scenario:
        'A patient exhibits sustained neural synchronization in posterior sensory cortex to a visible grating without pressing any button, shows no P3b wave or prefrontal ignition, and later fails to report the grating when distracted.',
      diagnosis:
        'Under Block\'s Overflow and IIT 4.0, this supports P-consciousness without A-consciousness (posterior hot-zone sufficiency). Under Dehaene\'s GNWT and Rosenthal\'s HOT, absent prefrontal ignition/higher-order indexing implies the grating remained preconscious/subliminal.',
    },
    applyInDebateOrTeaching:
      'Draw a 2x2 grid on the board: Rows = Prefrontal vs. Posterior; Columns = Functional/Access vs. Intrinsic/Causal Structure. Every major 2020s theory snaps cleanly into a quadrant.',
  },
  wisdomOutline: [
    'Nagel\'s bat problem is not about missing bat biology—it is about the structural clash between objective third-person abstraction and irreducibly first-person perspective.',
    'Levine\'s Explanatory Gap is epistemic ("why does C-fiber firing feel like *this*?"); Chalmers\' Zombie Argument converts epistemic conceivability into ontological anti-physicalism via 2D semantics.',
    'The Phenomenal Concept Strategy (Type-B physicalism) is physicalism\'s strongest shield: one world of physical properties, accessed through two radically isolated conceptual modes.',
    'Illusionism (Frankish) does not say we are unconscious zombies; it says we undergo real physical *quasi-phenomenal* states that introspection systematically misrepresents as simple, intrinsic qualia.',
    'Block\'s P- vs. A-consciousness prevents talking past each other: GNWT models cognitive availability (A), whereas overflow and IIT target phenomenology (P).',
    'Cogitate (2023/2025) delivered a mixed verdict rather than a knockout: sustained posterior content synchronization favored IIT, while transient prefrontal ignition at onset/offset partially challenged pure GNWT (especially missing offset ignition in some predictions).',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Epistemic-to-Ontological Leap',
        subfield: 'hard-problem-qualia',
        mechanics:
          'Starts with an undeniable epistemic gap (Mary cannot deduce red; zombies are conceivable) and adds a modal or semantic bridge premise to infer dualism—then faces Type-B replies blocking the bridge.',
        canonicalExamples: ['Jackson\'s Mary\'s Room', 'Chalmers\' 2D Zombie Argument', 'Levine\'s Explanatory Gap (stops short of ontology)'],
        recognitionCue: 'Watch for the step moving from "we cannot conceive/deduce X from Y" to "X is metaphysically distinct from Y."',
        teachingHook: 'Ask: "Did we prove water isn\'t H2O before chemistry, or only that our concepts were distinct?"',
        linkedConceptIds: ['explanatory-gap', 'philosophical-zombies-2d', 'phenomenal-concept-strategy'],
      },
      {
        name: 'Report Confound vs. Unobservability Dilemma',
        subfield: 'theories-of-consciousness',
        mechanics:
          'When consciousness theories drop behavioral report to avoid task confounds, critics ask how they verify experience without report; when they rely on report, critics charge they only measure access.',
        canonicalExamples: ['Block vs. Cohen/Dennett on Overflow', 'Doerig–Schurger Unfolding Argument', 'No-report Cogitate paradigms'],
        recognitionCue: 'Any empirical debate over "prefrontal cortex: conscious experience vs. motor report."',
        teachingHook: 'The experimenter\'s catch-22: require report and contaminate P with A; drop report and risk losing your calibration anchor.',
        linkedConceptIds: ['p-vs-a-consciousness', 'phenomenal-overflow-sperling', 'unfolding-argument'],
      },
      {
        name: 'Extrinsic-Rival / Branching Collapse',
        subfield: 'self-personal-identity-agency',
        mechanics:
          'Constructs a case where an intrinsic relation holds equally in two branches, forcing strict one-to-one identity to fail because of an extrinsic factor—proving the intrinsic relation (not identity) carries value.',
        canonicalExamples: ['Parfit\'s Hemispheric Fission', 'Branch-Line Teletransporter', 'Frankfurt\'s Dormant Intervener (parallel actual-sequence isolation)'],
        recognitionCue: 'Look for "only one survivor = success; two identical survivors = contradiction for identity."',
        teachingHook: 'Ask: "How can saving *more* of your brain make your survival *worse*?"',
        linkedConceptIds: ['parfit-reductionism-relation-r', 'fission-and-teletransportation'],
      },
      {
        name: 'Regress & Self-Creation Trap in Agency',
        subfield: 'self-personal-identity-agency',
        mechanics:
          'Demands that to be truly responsible for an action, an agent must first be responsible for the character/desires behind it—triggering an infinite regress of *causa sui* self-origination.',
        canonicalExamples: ['Galen Strawson\'s Basic Argument', 'Pereboom\'s Four-Case Manipulation Squeeze', 'Libertarian Agent-Causation replies'],
        recognitionCue: 'Whenever "you do what you do because of the way you are" is pushed back one step to "did you choose the way you are?"',
        teachingHook: 'Can you pull yourself up by your own genetic and environmental bootstraps?',
        linkedConceptIds: ['strawson-basic-argument', 'pereboom-manipulation-hard-incompatibilism'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'mind-metaphysics-dualism',
        targetSuiteTitle: 'Dualism, Physicalism & Mental Causation',
        bridgeConcept: 'Epiphenomenalism & Causal Closure',
        structuralParallel:
          'Chalmers\' zombie argument and Jackson\'s early epiphenomenalism directly collide with Kim\'s causal exclusion problem: if qualia are non-physical, how can Mary say "Whoa, red!"?',
        keyContrast:
          'Suite 01 focuses on mental causation and supervenience generically; Suite 03 focuses specifically on phenomenal subjectivity and 2D modal arguments.',
        teachingBridge:
          'Show how Illusionism dissolves Kim\'s exclusion problem for qualia by denying non-physical qualia exist at all.',
      },
      {
        targetSuiteId: 'neuro-consciousness-agency',
        targetSuiteTitle: 'NCC, Split-Brain, Memory & Neural Agency',
        bridgeConcept: 'Cogitate NCC & Split-Brain Fission',
        structuralParallel:
          'Theoretical rivalries (GNWT vs. IIT 4.0; Parfitian fission; Frankfurt cases) map directly onto empirical NCC protocols, split-brain duality, and Libet readiness-potential debates.',
        keyContrast:
          'Suite 03 develops the conceptual axioms and philosophical stakes; Suite 08 examines experimental EEG/MEG/fMRI paradigms and stochastic accumulator models.',
        teachingBridge:
          'Pair Sperry\'s split-brain patients directly with Parfit\'s fission thought experiment.',
      },
      {
        targetSuiteId: 'ai-foundation-interpretability',
        targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
        bridgeConcept: 'AI Sentience Indicators & Functional Zombies',
        structuralParallel:
          'The Butlin–Long–Bengio (2023) indicator framework draws directly on GNWT, HOT/PRM, AST, and IIT—the very theories benchmarked in Suite 03.',
        keyContrast:
          'GNWT and AST allow silicon implementations if global workspace / attention schemas are present, whereas IIT denies consciousness to feedforward transformer layers lacking recurrent integration.',
        teachingBridge:
          'Ask students whether a transformer with zero recurrence between layers has Φ = 0 under IIT despite passing conversational tests.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-nagel-anti-physicalist',
      trapName: 'Nagel as Substance Dualist',
      subfield: 'hard-problem-qualia',
      severity: 'Classic',
      confusedPair: 'Conceptual Inadequacy vs. Immaterial Soul Dualism',
      whySmartLearnersFallForIt:
        'Because Nagel argues objective physicalism cannot currently explain bat consciousness, readers assume he endorses Cartesian dualism.',
      exactDistinction:
        'Nagel argues physicalism may be *true* in some yet-unimagined sense (analogous to pre-relativistic thinkers hearing "matter is energy") even though current physical concepts cannot bridge the subjective-objective divide.',
      primarySourceDisproof: 'Nagel (1974), Section IV: "It would be a mistake to conclude that physicalism must be false."',
      quickDiagnosticTest: 'Ask: Does Nagel deny physicalism is true, or deny we presently understand *how* it could be true?',
      argueToExposeIt: 'Cite Nagel\'s analogy to a pre-Socratic trying to understand Einstein\'s E = mc2 without the concept of spacetime.',
    },
    {
      id: 'dist-illusionism-eliminates-everything',
      trapName: 'Illusionism = Zombies / Denying Experience Happens',
      subfield: 'hard-problem-qualia',
      severity: 'Lethal',
      confusedPair: 'Denying Phenomenal Realism vs. Denying Real Reactive Brain States',
      whySmartLearnersFallForIt:
        'Hearing "qualia are an illusion" sounds like claiming pain doesn\'t hurt or we have no inner mental life at all.',
      exactDistinction:
        'Frankish denies *phenomenal properties* (intrinsic, non-functional "raw feels" creating the Hard Problem) while affirming real physical *quasi-phenomenal properties* that trigger genuine distress, avoidance, and introspective reports.',
      primarySourceDisproof: 'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016), §§2–3.',
      quickDiagnosticTest: 'Check whether the view retains "quasi-phenomenal" physical triggers for our introspective beliefs.',
      argueToExposeIt: 'Explain the desktop-folder analogy: denying tiny manila paper inside your MacBook doesn\'t deny real electronic files exist.',
    },
    {
      id: 'dist-p-vs-a-same-as-subliminal',
      trapName: 'Phenomenal Without Access = Unconscious Subliminal Processing',
      subfield: 'theories-of-consciousness',
      severity: 'Subtle',
      confusedPair: 'Unaccessed Phenomenology (P without A) vs. Completely Unconscious Processing (neither P nor A)',
      whySmartLearnersFallForIt:
        'If a stimulus isn\'t verbally reportable, many assume it must be completely unconscious like masked priming.',
      exactDistinction:
        'Block\'s P-without-A (e.g., Sperling\'s un-cued array items) posits *vivid felt experience* that fails to enter narrow working-memory report buffers, whereas subliminal masking lacks *both* P and A.',
      primarySourceDisproof: 'Ned Block, "Perceptual Consciousness Overflows Cognitive Access" (BBS, 2007).',
      quickDiagnosticTest: 'Ask: Did the subject *feel* seeing all 12 letters briefly before cueing, or feel nothing at all?',
      argueToExposeIt: 'Contrast Sperling subjects ("I saw all the letters clearly, they just faded!") with masked priming ("I saw only a blank flash").',
    },
    {
      id: 'dist-ast-equals-hot',
      trapName: 'Attention Schema Theory = Higher-Order Thought Theory',
      subfield: 'theories-of-consciousness',
      severity: 'Subtle',
      confusedPair: 'Graziano\'s AST (Schema of Attention) vs. Rosenthal\'s HOT (Thought about a Mental State)',
      whySmartLearnersFallForIt:
        'Both involve a second-level representation or model inside the brain, making AST look like a variant of HOT.',
      exactDistinction:
        'In HOT, the higher-order state represents *a first-order mental state* ("I am seeing red"). In AST, the attention schema is a simplified predictive control model of *the process of attention itself*—an illusionist-friendly engineering model analogous to the body schema.',
      primarySourceDisproof: 'Michael Graziano, Rethinking Consciousness (2019); Graziano & Webb (2015).',
      quickDiagnosticTest: 'Ask: Is the model representing a *sensory state* (HOT) or representing the brain\'s *attention controller* (AST)?',
      argueToExposeIt: 'Point out that AST aligns naturally with Frankish\'s illusionism: the schema\'s caricature of attention explains why awareness feels non-physical.',
    },
    {
      id: 'dist-parfit-connectedness-vs-continuity',
      trapName: 'Psychological Connectedness = Psychological Continuity',
      subfield: 'self-personal-identity-agency',
      severity: 'Subtle',
      confusedPair: 'Direct Links (Connectedness) vs. Overlapping Chains (Continuity)',
      whySmartLearnersFallForIt:
        'Both belong to Parfit\'s Relation R and sound nearly synonymous in casual summaries.',
      exactDistinction:
        'Connectedness is the holding of *direct* psychological ties (e.g., remembering yesterday\'s breakfast) and admits of degrees; Continuity is the holding of *overlapping chains* of strong connectedness (so an 80-year-old is continuous with a 5-year-old despite almost zero direct memories).',
      primarySourceDisproof: 'Derek Parfit, Reasons and Persons (1984), §78, p. 206.',
      quickDiagnosticTest: 'Check transitivity: Continuity is transitive (like links of a chain); Connectedness is non-transitive (like Reid\'s Brave Officer).',
      argueToExposeIt: 'Cite the Brave Officer: the General is *continuous* with the Boy via the Officer, even if not directly *connected* to the Boy.',
    },
    {
      id: 'dist-frankfurt-desire-vs-volition',
      trapName: 'Second-Order Desire = Second-Order Volition',
      subfield: 'self-personal-identity-agency',
      severity: 'Classic',
      confusedPair: 'Wanting to Experience a Desire vs. Wanting a Desire to Be One\'s Effective Will',
      whySmartLearnersFallForIt:
        'Both are second-order attitudes directed at first-order desires.',
      exactDistinction:
        'A psychotherapist might have a second-order *desire* to feel a craving for heroin just to understand addicts—without wanting that craving to move her to inject. A second-order *volition* specifically wants a certain first-order desire to be one\'s *will* (one\'s effective action-guiding desire).',
      primarySourceDisproof: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971), pp. 8–10.',
      quickDiagnosticTest: 'Ask: Does the agent want the desire merely *to exist*, or *to win and move her to act*?',
      argueToExposeIt: 'Use Frankfurt\'s own narcotics-counselor example: wanting to *feel* a craving ≠ wanting the craving to *govern your hand*.',
    },
  ],
  questions: [
    // ======================== SUBFIELD 1: HARD PROBLEM & QUALIA (1..20) ========================
    {
      id: 'mcq-03-001',
      number: 1,
      tier: 'Basic',
      subfield: 'hard-problem-qualia',
      topic: 'Subjective Character of Experience',
      sourceAnchor: 'Thomas Nagel, "What Is It Like to Be a Bat?" (1974)',
      stem: 'According to Thomas Nagel, why can an exhaustive neurophysiological account of bat echolocation still fail to tell us what it is like to be a bat?',
      options: [
        'Because human auditory equipment cannot detect ultrasonic frequencies above 20 kHz',
        'Because objective physical explanation abstracts away from particular points of view, whereas phenomenal consciousness essentially consists in a subjective point of view',
        'Because linguistic reports from non-human animals cannot be translated into English syntax',
        'Because bats possess an immaterial Cartesian soul that lies outside physical spacetime',
      ],
      correctIndex: 1,
      correctExplanation:
        'Nagel argues that physical objectivity advances by abandoning point-of-view-dependent appearances, whereas "what it is like" is irreducibly tied to a single subjective point of view.',
      teachingTakeaway: 'Objectivity drops perspective; consciousness IS perspective.',
      distractorAnalysis: {
        0: {
          trapName: 'Sensory-Limitation Confusion',
          whyTempting: 'Echoes biological limits on human hearing.',
          refutation: 'Even if we built ultrasound transducers or simulated echolocation, we would still know only what it is like for *us* to behave like a bat, not for a bat.',
        },
        2: {
          trapName: 'Translation / Behaviorism Trap',
          whyTempting: 'Conflates communicative translation with phenomenal perspective.',
          refutation: 'Nagel\'s problem persists even if we had perfect behavioral and neural decoding.',
        },
        3: {
          trapName: 'Nagel as Substance Dualist',
          whyTempting: 'Anti-reductionism is often misread as Cartesianism.',
          refutation: 'Nagel explicitly warns against concluding physicalism is false; he argues we lack the conceptual bridge.',
        },
      },
    },
    {
      id: 'mcq-03-002',
      number: 2,
      tier: 'Basic',
      subfield: 'hard-problem-qualia',
      topic: 'Easy Problems vs. Hard Problem',
      sourceAnchor: 'David Chalmers, "Facing Up to the Problem of Consciousness" (1995)',
      stem: 'Which of the following is classified by David Chalmers as an "Easy Problem" of consciousness rather than the Hard Problem?',
      options: [
        'Why C-fiber nociception has the qualitative feel of sharp pain instead of a pleasant warmth',
        'Why neural integration of color and shape feels like anything from the inside at all',
        'Why global availability of visual information is accompanied by subjective experience rather than occurring "in the dark"',
        'How the brain discriminates stimuli, integrates information across sensory modalities, and reports internal states verbally',
      ],
      correctIndex: 3,
      correctExplanation:
        'Discrimination, integration, attention control, and verbal reportability are functional capacities explainable in principle by specifying cognitive and neural mechanisms—hence "easy" in Chalmers\' technical sense.',
      teachingTakeaway: '"Easy" means explainable in principle by functional mechanism, not trivially simple in the lab.',
      distractorAnalysis: {
        0: {
          trapName: 'Qualitative Character Gap',
          whyTempting: 'Cites C-fibers as if biological.',
          refutation: 'Explaining why a mechanism yields *pain feel* rather than another quality is Levine/Chalmers\' Hard Problem.',
        },
        1: {
          trapName: 'Core Hard Problem',
          whyTempting: 'Mentions neural integration, which sounds mechanistic.',
          refutation: 'Asking *why it feels like anything* is the exact formulation of the Hard Problem.',
        },
        2: {
          trapName: 'Accompaniment Mystery',
          whyTempting: 'Uses functional vocabulary ("global availability").',
          refutation: 'Asking why global availability isn\'t performed "in the dark" IS the Hard Problem.',
        },
      },
    },
    {
      id: 'mcq-03-003',
      number: 3,
      tier: 'Intermediate',
      subfield: 'hard-problem-qualia',
      topic: 'Explanatory Gap vs. Ontological Dualism',
      sourceAnchor: 'Joseph Levine, "Materialism and Qualia: The Explanatory Gap" (1983)',
      stem: 'How does Joseph Levine\'s original 1983 "Explanatory Gap" differ from David Chalmers\' later Zombie Argument?',
      options: [
        'Levine holds the gap is an epistemological limit of physical explanation without thereby proving metaphysical dualism, whereas Chalmers bridges conceivability to metaphysical possibility',
        'Levine defends Cartesian interactionist dualism, whereas Chalmers defends Type-A functionalism',
        'Levine restricts the gap to non-human animals, whereas Chalmers applies it only to language users',
        'Levine denies that water = H2O is fully intelligible, whereas Chalmers accepts only mental-to-physical reductions',
      ],
      correctIndex: 0,
      correctExplanation:
        'Levine carefully frames the explanatory gap as an epistemic puzzle: unlike "heat = mean molecular kinetic energy," psycho-physical identities leave an intuitive "why this feel?" gap—yet Levine stops short of claiming this proves non-physical ontology.',
      teachingTakeaway: 'Levine = epistemic gap; Chalmers = epistemic gap + 2D modal bridge → ontological dualism.',
      distractorAnalysis: {
        1: {
          trapName: 'Inverted Positions',
          whyTempting: 'Swaps their views.',
          refutation: 'Chalmers defends property/panpsychist anti-physicalism; Levine remains sympathetic to materialism while highlighting its explanatory puzzle.',
        },
        2: {
          trapName: 'Species Restriction Error',
          whyTempting: 'Confuses Levine with Nagel\'s bat example.',
          refutation: 'Levine\'s primary example is human pain and C-fiber firing.',
        },
        3: {
          trapName: 'Analogy Reversal',
          whyTempting: 'Both discuss water/heat analogies.',
          refutation: 'Levine explicitly contrasts psycho-physical identities *with* water = H2O and heat = molecular kinetic energy, which *are* fully intelligible.',
        },
      },
    },
    {
      id: 'mcq-03-004',
      number: 4,
      tier: 'Intermediate',
      subfield: 'hard-problem-qualia',
      topic: 'Mary\'s Room: Ability Hypothesis',
      sourceAnchor: 'David Lewis, "What Experience Teaches" (1988); Laurence Nemirow (1990)',
      stem: 'How do David Lewis and Laurence Nemirow defuse Frank Jackson\'s Knowledge Argument without denying that Mary gains something when she leaves the black-and-white room?',
      options: [
        'They deny Mary had complete physical knowledge inside the room because she lacked a functioning retina',
        'They argue Mary undergoes an immediate illusion that color exists at all',
        'They argue Mary gains practical abilities—to recognize, imagine, and remember red—rather than new propositional knowledge-that',
        'They claim Mary learns a non-physical phenomenal fact that happens to be causally inert',
      ],
      correctIndex: 2,
      correctExplanation:
        'Under the Ability Hypothesis, knowing what an experience is like is knowing *how* (abilities of recognition, imagination, and memory), not knowing a new propositional fact—so physicalism\'s factual completeness remains intact.',
      teachingTakeaway: 'Ability Hypothesis turns Mary\'s gain from "new fact" (knowledge-that) into "new skill" (knowledge-how).',
      distractorAnalysis: {
        0: {
          trapName: 'Retina Defect Misreading',
          whyTempting: 'People often wonder if Mary\'s eyes atrophied.',
          refutation: 'In Jackson\'s thought experiment, Mary has normal color vision kept in an achromatic environment.',
        },
        1: {
          trapName: 'Illusionist Conflation',
          whyTempting: 'Conflates Ability Hypothesis with Frankish\'s illusionism.',
          refutation: 'Lewis/Nemirow accept color vision is real; they analyze "knowing what it\'s like" as abilities.',
        },
        3: {
          trapName: 'Conceding Epiphenomenalism',
          whyTempting: 'Describes Jackson\'s own 1982 view.',
          refutation: 'Lewis and Nemirow are physicalists rejecting non-physical phenomenal facts.',
        },
      },
    },
    {
      id: 'mcq-03-005',
      number: 5,
      tier: 'Advanced',
      subfield: 'hard-problem-qualia',
      topic: 'Mary\'s Room: Acquaintance vs. Ability',
      sourceAnchor: 'Earl Conee, "Phenomenal Knowledge" (1994)',
      stem: 'What counterexample does Earl Conee raise against the Lewis–Nemirow Ability Hypothesis on Mary\'s Room?',
      options: [
        'Chalmers\' zombies possess identical imaginative abilities without phenomenal states',
        'A person with no working motor cortex cannot learn to ride a bicycle inside a library',
        'Martha, a color-expert able to visualize and recognize every shade except Cherry Red, knows what Cherry Red is like while staring directly at a Cherry Red patch even if her imaginative ability vanishes the moment she looks away',
        'Mary could deduce the taste of pineapple purely from neurochemical equations',
      ],
      correctIndex: 2,
      correctExplanation:
        'Conee\'s "Martha" case shows that during direct perception of a shade, Martha knows what it is like even if she lacks prior or subsequent abilities to imagine or recognize it—supporting knowledge by *acquaintance* over mere abilities.',
      teachingTakeaway: 'Conee: direct perceptual acquaintance gives "what-it-is-like" knowledge even without enduring imaginative skills.',
      distractorAnalysis: {
        0: {
          trapName: 'Zombie Crossover',
          whyTempting: 'Zombies appear in anti-physicalist critiques.',
          refutation: 'Conee\'s specific counterexample to Lewis/Nemirow is direct acquaintance without enduring ability.',
        },
        1: {
          trapName: 'Irrelevant Motor Analogy',
          whyTempting: 'Knowledge-how often uses bicycle examples.',
          refutation: 'Conee targets whether *phenomenal* knowledge reduces to imaginative/recognitional abilities.',
        },
        3: {
          trapName: 'Type-A Deduction Claim',
          whyTempting: 'Sounds like a physicalist challenge.',
          refutation: 'Conee agrees Mary learns something new—he analyzes it as non-propositional acquaintance, not deduction.',
        },
      },
    },
    {
      id: 'mcq-03-006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'hard-problem-qualia',
      topic: 'Jackson\'s Recantation',
      sourceAnchor: 'Frank Jackson, "Mind and Illusion" (2003); "Postscript on Qualia" (1998)',
      stem: 'Why did Frank Jackson himself eventually reject his own Knowledge Argument and convert to physicalism?',
      options: [
        'He adopted representationalism and argued that sensory experience represents physical properties without needing non-physical qualia; Mary only gains a new representational state/skill',
        'He decided empirical fMRI scans proved prefrontal cortex equals qualia',
        'He concluded that Mary actually knew nothing about physics inside the black-and-white room',
        'He converted to Cartesian substance dualism instead of epiphenomenalism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Jackson realized epiphenomenalism makes our talk about qualia causally inexplicable, and he shifted to physicalist representationalism: experience is fully representational, and Mary\'s surprise reflects gaining new non-conceptual sensory representations/abilities.',
      teachingTakeaway: 'Jackson recanted because epiphenomenalism severed qualia from the very causal chain explaining Mary\'s exclamation.',
      distractorAnalysis: {
        1: {
          trapName: 'Scientistic Shortcut',
          whyTempting: 'Neuroimaging often drives textbook narratives.',
          refutation: 'Jackson\'s change of mind was philosophical (representationalism + causal worries about epiphenomenalism).',
        },
        2: {
          trapName: 'Premise 1 Denial Error',
          whyTempting: 'Seems like an easy way out.',
          refutation: 'Jackson did not deny P1; he reinterpreted what happens at release.',
        },
        3: {
          trapName: 'Wrong Direction of Shift',
          whyTempting: 'Reverses his trajectory.',
          refutation: 'Jackson moved *toward* physicalism, not toward stronger dualism.',
        },
      },
    },
    {
      id: 'mcq-03-007',
      number: 7,
      tier: 'Advanced',
      subfield: 'hard-problem-qualia',
      topic: 'Two-Dimensional Semantics & Zombies',
      sourceAnchor: 'David Chalmers, The Conscious Mind (1996); "The Two-Dimensional Argument" (2010)',
      stem: 'In Chalmers\' Two-Dimensional Zombie Argument, why does "Water ≠ H2O" NOT show that conceivability entails metaphysical possibility, whereas "Consciousness ≠ Physical" allegedly does?',
      options: [
        'Because water is a social construct whereas pain is a biological kind',
        'Because zombies are empirically observed in patients with blindsight',
        'Because chemistry lacks rigid designators while neuroscience uses them',
        'Because "water" has different primary and secondary intensions (the watery stuff vs. H2O), whereas for "consciousness" its primary intension (phenomenal feel) coincides with its secondary intension',
      ],
      correctIndex: 3,
      correctExplanation:
        'In 2D semantics, "water is not H2O" is 1-conceivable (we can imagine watery XYZ) only because "water"\'s primary intension (watery look/role) differs from its secondary intension (H2O). For phenomenal concepts, feeling like pain IS being pain—primary and secondary intensions coincide, blocking the Kripkean a posteriori escape.',
      teachingTakeaway: 'Kripkean escape fails if appearance = essence: for pain, "feeling painful" IS pain.',
      distractorAnalysis: {
        0: {
          trapName: 'Social Construct Error',
          whyTempting: 'Sounds philosophical.',
          refutation: 'Water is a natural kind (H2O), not a social construct.',
        },
        1: {
          trapName: 'Empirical Zombie Confusion',
          whyTempting: 'Blindsight is often compared to partial zombies.',
          refutation: 'Philosophical zombies are complete microphysical duplicates without any consciousness, not lesion patients.',
        },
        2: {
          trapName: 'Rigidity Reversal',
          whyTempting: 'Kripke\'s rigid designators are central to 2D semantics.',
          refutation: 'Both "water" and "pain" are rigid designators; the difference lies in whether primary and secondary intensions coincide.',
        },
      },
    },
    {
      id: 'mcq-03-008',
      number: 8,
      tier: 'Advanced',
      subfield: 'hard-problem-qualia',
      topic: 'Phenomenal Concept Strategy (Type-B Physicalism)',
      sourceAnchor: 'Brian Loar (1990); David Papineau (2002); Katalin Balog (2012)',
      stem: 'What is the central thesis of the Phenomenal Concept Strategy (Type-B physicalism)?',
      options: [
        'Phenomenal concepts fail to refer to anything real, making consciousness a pure cognitive error',
        'Phenomenal concepts are conceptually isolated, quotational/recognitional modes of presentation that refer to physical brain properties without revealing their physical nature—explaining the gap without dualism',
        'There is no epistemic gap at all; zombies are strictly inconceivable once neuroscience is complete',
        'Qualia are non-physical properties grounded in fundamental microphysical panpsychism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Type-B physicalists grant the epistemic gap (zombies are conceivable, Mary has an epistemic surprise) but locate the gap in the *architectural isolation* of phenomenal concepts (e.g., quotational concepts embedding a sample of the physical state itself) rather than in non-physical ontology.',
      teachingTakeaway: 'Type-B = one physical reality, two conceptually isolated ways of grasping it (scientific vs. phenomenal).',
      distractorAnalysis: {
        0: {
          trapName: 'Illusionist Conflation',
          whyTempting: 'Both address phenomenal concepts.',
          refutation: 'PCS holds phenomenal concepts *genuinely refer* to real physical phenomenal states; Illusionism holds they *misrepresent* states as phenomenal.',
        },
        2: {
          trapName: 'Type-A Confusion',
          whyTempting: 'Both are physicalist views.',
          refutation: 'Denying the epistemic gap altogether is Type-A physicalism (e.g., Dennett/analytic functionalism), not Type-B.',
        },
        3: {
          trapName: 'Type-F Monism Trap',
          whyTempting: 'Often listed alongside Type-B in Chalmers\' taxonomy.',
          refutation: 'Grounding qualia in fundamental microphysics is Russellian/Type-F monism, not Type-B physicalism.',
        },
      },
    },
    {
      id: 'mcq-03-009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'hard-problem-qualia',
      topic: 'Fading & Dancing Qualia',
      sourceAnchor: 'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995)',
      stem: 'Why does Chalmers introduce the "Dancing Qualia" thought experiment (switching rapidly between biological neurons and functionally isomorphic silicon chips)?',
      options: [
        'To prove that silicon hardware can never support consciousness under any circumstances',
        'To demonstrate that consciousness flickers on and off during rapid eye movements',
        'To support John Searle\'s Biological Naturalism against functionalism',
        'To argue for Organizational Invariance: if biological and silicon systems have identical fine-grained functional organization, they must have identical qualia—otherwise qualia would "dance" unnoticed by the agent',
      ],
      correctIndex: 3,
      correctExplanation:
        'If functional duplicates could have inverted qualia, flipping a switch between biological and silicon modules would make the agent\'s red/blue qualia dance wildly while the agent\'s behavioral reports and judgments remain totally calm ("Looks steadily red!"). Chalmers treats such radical dissociation of experience from introspective judgment as implausible, supporting organizational invariance.',
      teachingTakeaway: 'Chalmers is an anti-physicalist yet a *functionalist about correlation*: same fine-grained functional organization → same qualia.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Chauvinism Reversal',
          whyTempting: 'People assume anti-physicalists hate silicon.',
          refutation: 'Chalmers actually argues *against* biological chauvinism: silicon functional duplicates must share our qualia.',
        },
        1: {
          trapName: 'Saccadic Suppression Confusion',
          whyTempting: 'Sounds like a vision science phenomenon.',
          refutation: 'Dancing qualia is a philosophical argument about substrate independence and functional isomorphism.',
        },
        2: {
          trapName: 'Searle Contrast Error',
          whyTempting: 'Searle rejects silicon minds.',
          refutation: 'Dancing Qualia is a direct *rebuttal* to Searle\'s biological-substrate requirement.',
        },
      },
    },
    {
      id: 'mcq-03-010',
      number: 10,
      tier: 'Advanced',
      subfield: 'hard-problem-qualia',
      topic: 'Quining Qualia & Intuition Pumps',
      sourceAnchor: 'Daniel Dennett, "Quining Qualia" (1988)',
      stem: 'What is the moral of Dennett\'s "Chase and Sanborn" coffee-tasters thought experiment in "Quining Qualia"?',
      options: [
        'That gustatory consciousness is located exclusively in the tongue\'s taste buds',
        'That there is no objective fact of the matter separating "constant qualia + shifted reactive judgment" from "shifted qualia + compensated judgment," undermining qualia as intrinsic, directly knowable properties',
        'That phenomenal properties are verified only by gas chromatography of Maxwell House coffee',
        'That introspective memory is infallible about whether raw coffee qualia changed or taste preferences changed',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chase says "the coffee tastes the same, I just stopped liking it"; Sanborn says "my standards haven\'t changed, the coffee\'s taste changed." Dennett argues neither introspection nor third-person science can separate shifted intrinsic qualia from shifted judgmental dispositions—exposing the incoherent myth of intrinsic, private, directly apprehensible qualia.',
      teachingTakeaway: 'Chase & Sanborn show that once you strip away reactive dispositions, "intrinsic qualia" becomes empirically and introspectively vacuous.',
      distractorAnalysis: {
        0: {
          trapName: 'Peripheralism Error',
          whyTempting: 'Mentions taste.',
          refutation: 'Dennett\'s point is conceptual/epistemic, not peripheral anatomy.',
        },
        2: {
          trapName: 'Chemical Reductivism Misreading',
          whyTempting: 'Physicalists care about physical causes.',
          refutation: 'The chemical composition of the coffee is held fixed in the scenario.',
        },
        3: {
          trapName: 'Infallibility Reversal',
          whyTempting: 'Chase and Sanborn *claim* introspective certainty.',
          refutation: 'Dennett uses their impasse to *demolish* introspective infallibility about intrinsic qualia.',
        },
      },
    },
    {
      id: 'mcq-03-011',
      number: 11,
      tier: 'Advanced',
      subfield: 'hard-problem-qualia',
      topic: 'Heterophenomenology',
      sourceAnchor: 'Daniel Dennett, Consciousness Explained (1991); "Who\'s on First?" (2003)',
      stem: 'How does Dennett\'s "heterophenomenology" treat a subject\'s sincere first-person reports (e.g., "I experienced a vivid purple afterimage")?',
      options: [
        'It replaces human subjects entirely with rodent optogenetics',
        'It dismisses all verbal reports as worthless lies because introspection is impossible',
        'It adopts methodological neutrality, cataloguing the subject\'s sincere *beliefs* about their experience as a "heterophenomenological text" to be explained by subpersonal brain mechanisms',
        'It treats reports as authoritative, infallible data about intrinsic non-physical qualia',
      ],
      correctIndex: 2,
      correctExplanation:
        'Heterophenomenology grants subjects absolute authority over *what it seems to them* they experience (their heterophenomenological world, like a fictional text), while remaining strictly neutral on whether intrinsic qualia actually exist behind those beliefs.',
      teachingTakeaway: 'Take first-person reports seriously as data about *what subjects believe seems to happen*, not as infallible metaphysics.',
      distractorAnalysis: {
        0: {
          trapName: 'Species Replacement Error',
          whyTempting: 'Rodent studies avoid verbal report.',
          refutation: 'Heterophenomenology specifically centers human verbal and behavioral self-reports.',
        },
        1: {
          trapName: 'Crude Behaviorist Caricature',
          whyTempting: 'Critics accuse Dennett of ignoring phenomenology.',
          refutation: 'Dennett explicitly uses verbal reports, insisting heterophenomenology captures every reportable datum.',
        },
        3: {
          trapName: 'Cartesian Infallibility',
          whyTempting: 'Sounds respectful of first-person data.',
          refutation: 'Heterophenomenology treats subjects as authoritative on *how it seems*, not on the metaphysical nature of what causes the seeming.',
        },
      },
    },
    {
      id: 'mcq-03-012',
      number: 12,
      tier: 'Expert',
      subfield: 'hard-problem-qualia',
      topic: 'Illusionism & Quasi-Phenomenal Properties',
      sourceAnchor: 'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016)',
      stem: 'In Keith Frankish\'s Illusionism, what is a "quasi-phenomenal property"?',
      options: [
        'A real, non-phenomenal physical/functional property of perceptual states that reliably triggers introspection to misrepresent the experience as having intrinsic phenomenal qualia',
        'A genuinely non-physical quale that lasts less than 50 milliseconds',
        'An intentional object inside a lucid dream that violates conservation of energy',
        'A quantum superposition inside microtubules that collapses before awareness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Frankish introduces *quasi-phenomenal properties*—real physical/dispositional features of sensory states (e.g., neural responses causing affective, attentional, and discriminative effects)—that introspection monitors only at a coarse level, creating the illusion of simple, intrinsic phenomenal qualia.',
      teachingTakeaway: 'Quasi-phenomenal = the real physical trigger behind the illusory impression of "raw feels."',
      distractorAnalysis: {
        1: {
          trapName: 'Mini-Dualism Error',
          whyTempting: '"Quasi" sounds like "almost phenomenal."',
          refutation: 'Quasi-phenomenal properties are wholly physical and non-phenomenal.',
        },
        2: {
          trapName: 'Dream-Ontology Confusion',
          whyTempting: 'Illusions are often compared to dreams.',
          refutation: 'Frankish\'s target is ordinary waking introspection, not violation of physical laws.',
        },
        3: {
          trapName: 'Orch-OR Crossover',
          whyTempting: 'Penrose-Hameroff is another consciousness theory.',
          refutation: 'Frankish is a thoroughgoing functionalist/illusionist, completely opposed to quantum microtubule theories.',
        },
      },
    },
    {
      id: 'mcq-03-013',
      number: 13,
      tier: 'Expert',
      subfield: 'hard-problem-qualia',
      topic: 'The Illusion Problem (Kammerer) & Meta-Problem',
      sourceAnchor: 'François Kammerer (2021); David Chalmers, "The Meta-Problem of Consciousness" (2018)',
      stem: 'What is the core challenge posed by François Kammerer\'s "Illusion Problem" to Frankish\'s Illusionism?',
      options: [
        'Even an illusion typically requires *phenomenal* seeming—so how can an illusionist explain why we *seem* to have phenomenal experiences without smuggling phenomenal consciousness back into "seeming"?',
        'Illusionism entails that rocks and thermostats also experience introspective illusions',
        'Illusionism predicts that Mary learns nothing even about abilities when leaving her room',
        'Illusionists cannot explain optical illusions like the Müller-Lyer arrows using neuroscience',
      ],
      correctIndex: 0,
      correctExplanation:
        'In standard illusions (e.g., bent stick in water), you have a *phenomenal experience* of a bent stick. If phenomenal consciousness itself is an illusion, illusionists owe a non-phenomenal account of *what it is for qualia to "seem" to exist*—called the Illusion Problem (closely linked to Chalmers\' Meta-Problem).',
      teachingTakeaway: 'Saying "X is an illusion" works cleanly for rainbows because seeing is real; saying "experience is an illusion" requires explaining *seeming* without phenomenology.',
      distractorAnalysis: {
        1: {
          trapName: 'Panpsychist Confusion',
          whyTempting: 'Panpsychism is a rival view.',
          refutation: 'Illusionism restricts introspective user-illusions to complex cognitive systems with self-monitoring.',
        },
        2: {
          trapName: 'Ability Denial Error',
          whyTempting: 'Illusionists do respond to Mary.',
          refutation: 'Illusionists readily grant Mary gains new discriminative and introspective dispositions/illusions.',
        },
        3: {
          trapName: 'Perceptual Illusion Literalism',
          whyTempting: 'Takes "illusion" to mean visual optical tricks.',
          refutation: 'Kammerer\'s Illusion Problem is specifically about *introspective* illusions of consciousness itself.',
        },
      },
    },
    {
      id: 'mcq-03-014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'hard-problem-qualia',
      topic: 'Dennett\'s Four Marks of Qualia',
      sourceAnchor: 'Daniel Dennett, "Quining Qualia" (1988)',
      stem: 'Which quartet of properties does Dennett argue traditional qualia theorists ascribe to qualia before attempting to dismantle them?',
      options: [
        'Unconscious, modular, encapsulated, and subpersonal',
        'Public, physical, computational, and fallible',
        'Ineffable, intrinsic, private, and directly or immediately apprehensible in consciousness',
        'Spatially extended, causally closed, evolutionary, and linguistic',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dennett defines the target notion of qualia as properties of experience that are (1) ineffable, (2) intrinsic, (3) private, and (4) directly/immediately apprehensible in consciousness—and argues nothing satisfies all four.',
      teachingTakeaway: 'Remember I-I-P-D: Ineffable, Intrinsic, Private, Directly apprehensible.',
      distractorAnalysis: {
        0: {
          trapName: 'Fodorian Module Traits',
          whyTempting: 'Borrowed from cognitive architecture (Suite 06).',
          refutation: 'Encapsulation and subpersonality belong to cognitive modules, not qualia.',
        },
        1: {
          trapName: 'Opposite Properties',
          whyTempting: 'Describes scientific observables.',
          refutation: 'These are the exact opposites of traditional qualia.',
        },
        3: {
          trapName: 'Physicalist Descriptors',
          whyTempting: 'Sounds plausibly naturalistic.',
          refutation: 'Traditional qualia are explicitly non-relational (intrinsic), not extended or linguistic.',
        },
      },
    },
    {
      id: 'mcq-03-015',
      number: 15,
      tier: 'Basic',
      subfield: 'hard-problem-qualia',
      topic: 'Inverted Spectrum',
      sourceAnchor: 'John Locke, Essay (1690); Sydney Shoemaker (1982)',
      stem: 'What does an "Inverted Spectrum" scenario aim to show if functionally identical people experience swapped red and green qualia?',
      options: [
        'That language learning is impossible without shared color words',
        'That phenomenal color character is not wholly captured by external behavior and functional discrimination roles',
        'That green wavelengths physically become red wavelengths inside the optic nerve',
        'That color-blind individuals are philosophical zombies',
      ],
      correctIndex: 1,
      correctExplanation:
        'If two individuals behave, discriminate, and sort ripe tomatoes and grass identically while experiencing inverted inner color qualities, then functional/behavioral roles underdetermine phenomenal character.',
      teachingTakeaway: 'Same behavioral sorting + swapped inner feel = functionalism leaves out qualia.',
      distractorAnalysis: {
        0: {
          trapName: 'Language Acquisition Error',
          whyTempting: 'Both learn to call tomatoes "red."',
          refutation: 'The scenario *depends* on both successfully learning identical public color vocabulary.',
        },
        2: {
          trapName: 'Physics Confusion',
          whyTempting: 'Confuses phenomenal swap with optical wavelength change.',
          refutation: 'The external wavelengths and retinal responses are stipulated to match.',
        },
        3: {
          trapName: 'Color-Blindness Conflation',
          whyTempting: 'Color blindness alters vision.',
          refutation: 'Color-blindness alters behavioral discrimination; spectrum inversion preserves full behavioral symmetry.',
        },
      },
    },
    {
      id: 'mcq-03-016',
      number: 16,
      tier: 'Expert',
      subfield: 'hard-problem-qualia',
      topic: 'Chalmers\' Meta-Problem of Consciousness',
      sourceAnchor: 'David Chalmers, "The Meta-Problem of Consciousness" (2018)',
      stem: 'Why does David Chalmers call explaining *why we find consciousness puzzling and assert there is a Hard Problem* the "Meta-Problem"—and classify it as an Easy Problem?',
      options: [
        'Because only metaphysicians with PhDs experience the Hard Problem',
        'Because the Meta-Problem concerns how AI models calculate gradient descent',
        'Because solving the Meta-Problem automatically proves substance dualism is false',
        'Because verbal judgments, intuitions, and philosophical articles about consciousness are behavioral/cognitive phenomena explainable in principle by computational-neural mechanisms',
      ],
      correctIndex: 3,
      correctExplanation:
        'The Meta-Problem asks why humans *report* and *believe* consciousness is non-physical and puzzling. Because reports and intuitions are functional/cognitive outputs, explaining them is technically an "easy problem"—yet Chalmers argues any physicalist solution that doesn\'t depend on actual qualia threatens to "debunk" realist intuitions.',
      teachingTakeaway: 'Hard Problem = why qualia exist; Meta-Problem = why brains *claim* qualia are mysterious.',
      distractorAnalysis: {
        0: {
          trapName: 'Elitist Misreading',
          whyTempting: 'Joking about philosophers.',
          refutation: 'Chalmers argues pre-theoretical "problem intuitions" appear broadly across ordinary human cognition.',
        },
        1: {
          trapName: 'ML Narrowing Error',
          whyTempting: 'Connects to modern AI.',
          refutation: 'While relevant to AI consciousness reports, the Meta-Problem originates in human psychology of consciousness.',
        },
        2: {
          trapName: 'Automatic Debunking Trap',
          whyTempting: 'Illusionists use the Meta-Problem to debunk realism.',
          refutation: 'Chalmers explicitly notes the Meta-Problem is topic-neutral: realists can argue actual phenomenal acquaintance partially causes our intuition reports.',
        },
      },
    },
    {
      id: 'mcq-03-017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'hard-problem-qualia',
      topic: 'Russellian / Type-F Monism',
      sourceAnchor: 'David Chalmers, "Consciousness and Its Place in Nature" (2003); Philip Goff (2017)',
      stem: 'How does Type-F (Russellian) Monism attempt to dissolve the Hard Problem without Cartesian dualism or denying qualia?',
      options: [
        'It denies the causal closure of the physical universe at the macroscopic level',
        'It eliminates conscious experience as an introspective illusion',
        'It argues physics characterizes only extrinsic/relational dispositions (mass, charge), leaving intrinsic categorical natures open—and identifies phenomenal/protophenomenal properties as those intrinsic grounds',
        'It holds that consciousness emerges strictly from prefrontal executive working memory',
      ],
      correctIndex: 2,
      correctExplanation:
        'Drawing on Bertrand Russell\'s structuralism, Type-F monists observe that physics describes only how entities *behave/interact*, never what they *are intrinsically*. Placing phenomenal or protophenomenal qualities in that intrinsic categorical slot integrates consciousness into nature\'s causal fabric.',
      teachingTakeaway: 'Physics gives the relational structure; Russellian monism puts (proto)phenomenality inside the categorical base.',
      distractorAnalysis: {
        0: {
          trapName: 'Interactionist Dualism Confusion',
          whyTempting: 'Dualism violates causal closure.',
          refutation: 'Type-F monism *preserves* physical causal closure because phenomenal properties *are* the intrinsic grounds of physical dispositions.',
        },
        1: {
          trapName: 'Illusionism Swap',
          whyTempting: 'Both try to dissolve the Hard Problem.',
          refutation: 'Illusionism is Type-A anti-realism about qualia; Type-F is hyper-realist about fundamental phenomenality.',
        },
        3: {
          trapName: 'Cognitive Architecture Trap',
          whyTempting: 'Sounds like GNWT.',
          refutation: 'Russellian monism is a fundamental metaphysical thesis, not a cortical-workspace model.',
        },
      },
    },
    {
      id: 'mcq-03-018',
      number: 18,
      tier: 'Advanced',
      subfield: 'hard-problem-qualia',
      topic: 'Combination Problem for Panpsychism',
      sourceAnchor: 'William James, Principles of Psychology (1890); David Chalmers (2016)',
      stem: 'What is the "Subject-Summing" aspect of the Combination Problem facing constitutive panpsychism?',
      options: [
        'How two physical particles can share the same spatial coordinates in quantum mechanics',
        'Why human subjects cannot add large integers rapidly without working memory',
        'Why neuroscientists struggle to sum EEG amplitudes across electrodes',
        'How billions of micro-subjects (e.g., conscious quarks or electrons) could ever combine to form a single unified macro-subject like you, given that subjects seem metaphysically closed to merging',
      ],
      correctIndex: 3,
      correctExplanation:
        'Even if electrons had tiny experiences, William James noted that 100 minds huddled together do not automatically make a 101st mind; explaining how micro-subjects compose one unified macro-subject ("Subject-Summing") is constitutive panpsychism\'s hardest puzzle.',
      teachingTakeaway: 'Panpsychism trades the "emergence from non-conscious matter" gap for the "combination of micro-subjects" gap.',
      distractorAnalysis: {
        0: {
          trapName: 'Quantum Physics Confusion',
          whyTempting: 'Touches microphysics.',
          refutation: 'The combination problem is about phenomenal subjects, not Pauli exclusion.',
        },
        1: {
          trapName: 'Literal Arithmetic Error',
          whyTempting: 'Contains the word "summing."',
          refutation: 'Subject-summing refers to ontological composition of conscious minds.',
        },
        2: {
          trapName: 'EEG Signal Processing Trap',
          whyTempting: 'Sounds neuroscientific.',
          refutation: 'Purely methodological measurement issues are unrelated to James\'s metaphysical puzzle.',
        },
      },
    },
    {
      id: 'mcq-03-019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'hard-problem-qualia',
      topic: 'Block\'s Inverted Earth',
      sourceAnchor: 'Ned Block, "Inverted Earth" (1990)',
      stem: 'What was Ned Block\'s "Inverted Earth" thought experiment designed to prove against externalist representationalism?',
      options: [
        'That gravity inversion reverses sensory modalities',
        'That someone wearing inverting lenses and relocated to a world with inverted colors and inverted color words would eventually change their intentional content ("red" means green) while their qualia stayed the same—dissociating qualia from representational content',
        'That representational content is identical to retinal photopigment ratios',
        'That Twin Earth water (XYZ) proves qualia are outside the head',
      ],
      correctIndex: 1,
      correctExplanation:
        'On Inverted Earth, the sky is yellow and grass is red, and people call yellow "blue." A visitor fitted with color-inverting lenses initially notices no difference; over decades, externalist causal/teleological content shifts to match Inverted Earth ("blue" now represents yellow!), while internal brain activity and qualia remain unchanged—separating qualia from external representational content.',
      teachingTakeaway: 'Inverted Spectrum: same content/function, different qualia; Inverted Earth: same qualia, shifted external content.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Physics Trap',
          whyTempting: 'Takes "Inverted Earth" literally.',
          refutation: 'Only colors and color names are inverted, not physical forces.',
        },
        2: {
          trapName: 'Peripheral Identity Trap',
          whyTempting: 'Mentions retina.',
          refutation: 'The lenses invert light *before* the retina; the central nervous system stays unchanged.',
        },
        3: {
          trapName: 'Putnam Twin Earth Confusion',
          whyTempting: 'Both use "Earth" variations.',
          refutation: 'Putnam\'s Twin Earth argues *content* isn\'t in the head; Block uses Inverted Earth to show *qualia* stay in the head even when externalist content shifts.',
        },
      },
    },
    {
      id: 'mcq-03-020',
      number: 20,
      tier: 'Expert',
      subfield: 'hard-problem-qualia',
      topic: 'Illusionism vs. Type-B Physicalism',
      sourceAnchor: 'Keith Frankish (2016); Katalin Balog (2016)',
      stem: 'Which precise disagreement separates Illusionism (Frankish) from Type-B Phenomenal Concept Strategy (Balog/Papineau)?',
      options: [
        'Type-B physicalists hold that phenomenal concepts *successfully refer* to real physical phenomenal properties, whereas Illusionists hold phenomenal concepts *misrepresent* states as having illusory phenomenal properties',
        'Type-B physicalists deny Mary learns anything new, whereas Illusionists accept Jackson\'s epiphenomenalism',
        'Type-B physicalists are substance dualists, whereas Illusionists are Russellian monists',
        'Illusionists deny functionalism, whereas Type-B physicalists endorse behaviorism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Both are physicalist views acknowledging why consciousness *seems* mysterious. Yet Type-B theorists are *phenomenal realists* (phenomenal concepts refer cleanly to real physical properties), whereas Illusionists are *anti-realists* about phenomenal properties (introspection falsifies/caricatures quasi-phenomenal properties as non-physical qualia).',
      teachingTakeaway: 'PCS = faithful reference via isolated concept; Illusionism = systematic introspective misrepresentation.',
      distractorAnalysis: {
        1: {
          trapName: 'Mary Reversal',
          whyTempting: 'Both address Mary.',
          refutation: 'Type-B grants Mary learns a new phenomenal concept; Illusionism denies epiphenomenalism.',
        },
        2: {
          trapName: 'Taxonomy Mismatch',
          whyTempting: 'Mixes Chalmers\' Type-A/B/F categories.',
          refutation: 'Both Type-B and Illusionism are physicalist positions.',
        },
        3: {
          trapName: 'Doctrine Inversion',
          whyTempting: 'Switches labels.',
          refutation: 'Frankish explicitly builds Illusionism on functionalism; neither endorses crude behaviorism.',
        },
      },
    },

    // ======================== SUBFIELD 2: THEORIES OF CONSCIOUSNESS (21..40) ========================
    {
      id: 'mcq-03-021',
      number: 21,
      tier: 'Basic',
      subfield: 'theories-of-consciousness',
      topic: 'P-Consciousness vs. A-Consciousness',
      sourceAnchor: 'Ned Block, "On a Confusion about a Function of Consciousness" (1995)',
      stem: 'In Ned Block\'s terminology, what would "super-blindsight" illustrate if a patient could spontaneously use visual information from a blind field for reasoning and verbal report while insisting there is zero visual feel?',
      options: [
        'Access consciousness without Phenomenal consciousness (A without P)',
        'Phenomenal consciousness without Access consciousness (P without A)',
        'Complete loss of both P- and A-consciousness',
        'Global neuronal workspace ignition coupled with high Φ',
      ],
      correctIndex: 0,
      correctExplanation:
        'Super-blindsight is Block\'s conceptual example of A-without-P: representations are poised for reasoning, speech, and deliberate action (Access), yet completely lack experiential "what-it-is-likeness" (Phenomenal).',
      teachingTakeaway: 'Real blindsight has neither P nor spontaneous A; hypothetical *super*-blindsight = spontaneous A without P.',
      distractorAnalysis: {
        1: {
          trapName: 'P/A Reversal',
          whyTempting: 'Sperling is P without A.',
          refutation: 'The stem specifies spontaneous reasoning/report *without* feel—that is A without P.',
        },
        2: {
          trapName: 'Standard Blindsight Conflation',
          whyTempting: 'Standard blindsight requires forced-choice guessing.',
          refutation: 'Block invented *super*-blindsight precisely to grant full spontaneous A without P.',
        },
        3: {
          trapName: 'Theory Mashup Error',
          whyTempting: 'Mixes GNWT and IIT.',
          refutation: 'Neither GNWT nor IIT predicts spontaneous blindsight reports without consciousness.',
        },
      },
    },
    {
      id: 'mcq-03-022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'theories-of-consciousness',
      topic: 'Sperling Paradigm & Phenomenal Overflow',
      sourceAnchor: 'Ned Block (2007); George Sperling (1960)',
      stem: 'How does Ned Block use the Sperling partial-report experiment (briefly flashing a 3x4 grid of 12 letters followed by a tone cueing one row) to argue that phenomenal consciousness overflows cognitive access?',
      options: [
        'Subjects hallucinate letters that were never presented on the screen',
        'Because subjects can accurately report *any* randomly cued row (~3–4 letters) even when the cue arrives *after* the grid vanishes—and report seeing all 12 clearly—all 12 must have been phenomenally experienced before working-memory capacity (~4 items) gated access',
        'The auditory tone travels faster than visual signals in the thalamus',
        'Subjects can read aloud all 12 letters from working memory without any tone cue',
      ],
      correctIndex: 1,
      correctExplanation:
        'Even though whole-report is capped at ~4 letters (working-memory / access limit), a *post-stimulus* tone allows ~3–4 letters from *whichever* row is cued to be reported, matching subjects\' impression that they phenomenally saw the whole grid.',
      teachingTakeaway: 'Whole-report cap (~4) = A-limit; post-cue flexibility across all 12 = P-overflow!',
      distractorAnalysis: {
        0: {
          trapName: 'Confabulation Alternative',
          whyTempting: 'Sounds like Kouider\'s partial-awareness critique.',
          refutation: 'Block\'s *positive* argument relies on high accuracy for any cued row, not hallucination.',
        },
        2: {
          trapName: 'Neuroanatomy Red Herring',
          whyTempting: 'Sounds technical.',
          refutation: 'Thalamic transmission speed is irrelevant to the memory-access bottleneck.',
        },
        3: {
          trapName: 'Capacity Misstatement',
          whyTempting: 'Misremembers Sperling results.',
          refutation: 'Subjects can report only ~4 letters total in whole-report.',
        },
      },
    },
    {
      id: 'mcq-03-023',
      number: 23,
      tier: 'Advanced',
      subfield: 'theories-of-consciousness',
      topic: 'Critiques of Overflow (Phillips / Kouider)',
      sourceAnchor: 'Ian Phillips (2011); Sid Kouider et al. (2010)',
      stem: 'What deflationary reply do Ian Phillips and Sid Kouider offer against Block\'s Sperling overflow argument?',
      options: [
        'They endorse IIT\'s posterior hot zone as proof of 12-item overflow',
        'They claim subjects actually report 12 letters accurately in whole-report',
        'They reject all working-memory limits in human cognition',
        'They argue that prior to the post-cue, subjects have only *generic/fragmentary* phenomenology ("some letter-like shapes") or unconscious iconic memory that gets *postdictively* stabilized into specific letter identity only for the cued row',
      ],
      correctIndex: 3,
      correctExplanation:
        'Phillips and Kouider argue Block conflates seeing generic high-contrast features (all 12 items look like letters) with seeing *specific* letter identities everywhere simultaneously; alternatively, post-cue attention selects from unconscious/fragmentary iconic traces without unaccessed specific phenomenology.',
      teachingTakeaway: 'Richness intuition = seeing "a grid of indistinct letter-shapes" + accessed specific letters, not 12 fully formed P-identities.',
      distractorAnalysis: {
        0: {
          trapName: 'Ally/Critic Swap',
          whyTempting: 'Mentions IIT.',
          refutation: 'Phillips and Kouider argue *against* Block\'s overflow thesis.',
        },
        1: {
          trapName: 'Empirical Falsehood',
          whyTempting: 'Contradicts Sperling\'s classic data.',
          refutation: 'Nobody disputes the ~4-item whole-report bottleneck.',
        },
        2: {
          trapName: 'Capacity Denial Error',
          whyTempting: 'Overstates the critique.',
          refutation: 'Phillips and Kouider rely *on* working-memory/attention limits to explain the illusion of richness.',
        },
      },
    },
    {
      id: 'mcq-03-024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'theories-of-consciousness',
      topic: 'Global Neuronal Workspace Theory (GNWT)',
      sourceAnchor: 'Stanislas Dehaene & Jean-Pierre Changeux (2011); Bernard Baars (1988)',
      stem: 'According to Dehaene and Changeux\'s Global Neuronal Workspace Theory (GNWT), what neural event marks the transition from subliminal/preconscious processing to conscious awareness?',
      options: [
        'Strictly local, feedforward firing restricted to primary visual cortex (V1) within 50 ms',
        'Complete deactivation of prefrontal cortex during dreamless deep sleep',
        'A nonlinear, all-or-nothing "global ignition" around 250–300 ms engaging long-range fronto-parietal pyramidal neurons and broadcasting content brain-wide',
        'Quantum coherence inside cerebellar Purkinje dendrites',
      ],
      correctIndex: 2,
      correctExplanation:
        'GNWT posits that sensory signals stay subliminal unless attentional amplification crosses a threshold, triggering late (~250–300 ms, often indexed by P3b) nonlinear recurrent *ignition* across a fronto-parietal network of long-axon layer II/III pyramidal neurons.',
      teachingTakeaway: 'GNWT = threshold-crossing → fronto-parietal nonlinear "ignition" → global broadcast.',
      distractorAnalysis: {
        0: {
          trapName: 'Feedforward Sweep Trap',
          whyTempting: 'Early V1 firing happens in all vision.',
          refutation: 'In GNWT, early feedforward sweep (<150 ms) is strictly unconscious.',
        },
        1: {
          trapName: 'Sleep State Confusion',
          whyTempting: 'Frontal changes occur in sleep.',
          refutation: 'Deep sleep lacks ignition; it doesn\'t define the transition to awareness.',
        },
        3: {
          trapName: 'Cerebellum & Quantum Trap',
          whyTempting: 'Uses impressive neuro-jargon.',
          refutation: 'GNWT emphasizes cortex (especially prefrontal-parietal), not cerebellum or quantum effects.',
        },
      },
    },
    {
      id: 'mcq-03-025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'theories-of-consciousness',
      topic: 'Higher-Order Thought (HOT) Theory',
      sourceAnchor: 'David Rosenthal, Consciousness and Mind (2005)',
      stem: 'In David Rosenthal\'s Higher-Order Thought (HOT) theory, what makes a first-order visual state (e.g., registering a blue mug) conscious?',
      options: [
        'Being broadcast to motor cortex to initiate reaching',
        'Having high integrated information Φ inside V4 alone',
        'Its intrinsic qualitative glow independent of any other mental state',
        'Being the target of a non-inferential, assertoric higher-order thought to the effect that *I am in that visual state*',
      ],
      correctIndex: 3,
      correctExplanation:
        'Rosenthal\'s Transitivity Principle holds that a conscious state is a state one is *aware of being in*. This awareness is constituted by an unconscious, non-inferential higher-order thought representing oneself as currently in that first-order state.',
      teachingTakeaway: 'HOT: conscious state = first-order state + (usually unconscious) non-inferential thought "I am having that state."',
      distractorAnalysis: {
        0: {
          trapName: 'GNWT / Motor Access Confusion',
          whyTempting: 'Both involve higher-level brain areas.',
          refutation: 'Broadcasting for motor action describes GNWT/A-consciousness, not Rosenthal\'s meta-representational HOT.',
        },
        1: {
          trapName: 'IIT Localization Trap',
          whyTempting: 'V4 processes color.',
          refutation: 'HOT requires higher-order representation (commonly linked to PFC), not isolated V4 Φ.',
        },
        2: {
          trapName: 'Intrinsic Qualia View',
          whyTempting: 'Common intuition.',
          refutation: 'HOT explicitly rejects intrinsic consciousness; consciousness is a relational/extrinsic property conferred by a HOT.',
        },
      },
    },
    {
      id: 'mcq-03-026',
      number: 26,
      tier: 'Advanced',
      subfield: 'theories-of-consciousness',
      topic: 'HOT vs. HOP & Empty/Misrepresenting HOT',
      sourceAnchor: 'David Rosenthal (2005); Ned Block (2011); William Lycan (1996)',
      stem: 'What is the "Empty HOT" (or Targetless HOT) dilemma raised by Ned Block and Karen Neander against Rosenthal\'s Higher-Order Thought theory?',
      options: [
        'HOP theories forbid any inner monitoring of bodily pain',
        'HOT theories cannot explain why humans blink every four seconds',
        'If a HOT occurs *without* any corresponding first-order state (e.g., an empty thought "I am seeing red"), HOT theorists must either implausibly say there is no conscious experience (violating subjective appearance) or say the HOT alone creates consciousness (making the first-order state irrelevant)',
        'Higher-order thoughts require conscious perception of themselves, causing an immediate two-step stop',
      ],
      correctIndex: 2,
      correctExplanation:
        'If consciousness consists in being represented by a HOT, what happens if a HOT misfires when no first-order state exists? Saying "it feels like seeing red" makes first-order states unnecessary (first-order irrelevance); saying "no consciousness occurs" clashes with the premise that a HOT makes it *seem* to you that you see red.',
      teachingTakeaway: 'Empty HOT dilemma: either HOT alone suffices (first-order is idle) or HOT fails to fix how it seems to the subject.',
      distractorAnalysis: {
        0: {
          trapName: 'HOP Mischaracterization',
          whyTempting: 'Mentions Lycan\'s HOP.',
          refutation: 'Lycan\'s Higher-Order Perception explicitly models inner sense monitoring internal states including pain.',
        },
        1: {
          trapName: 'Trivial Physiology Red Herring',
          whyTempting: 'Completely unrelated.',
          refutation: 'Blinking has nothing to do with meta-representation.',
        },
        3: {
          trapName: 'Regress Misdiagnosis',
          whyTempting: 'People often ask "must the HOT itself be conscious?"',
          refutation: 'Rosenthal avoids infinite regress by stipulating the HOT itself is typically *unconscious* unless targeted by a third-order thought.',
        },
      },
    },
    {
      id: 'mcq-03-027',
      number: 27,
      tier: 'Expert',
      subfield: 'theories-of-consciousness',
      topic: 'Perceptual Reality Monitoring (PRM)',
      sourceAnchor: 'Hakwan Lau (2019, 2022 In Consciousness We Trust)',
      stem: 'How does Hakwan Lau\'s Perceptual Reality Monitoring (PRM) refine traditional Higher-Order theories of consciousness?',
      options: [
        'It proposes that prefrontal metacognitive circuits evaluate whether first-order sensory representations reflect genuine external reality (versus internal noise or imagination) and index them as currently real—explaining blindsight and subjective confidence inflation',
        'It abandons prefrontal cortex completely in favor of brainstem reticular arousal',
        'It defines consciousness as Φ-structures in primary visual cortex V1',
        'It claims verbal introspection directly perceives Cartesian mental substance',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lau\'s PRM models consciousness as a higher-order *signal-detection / reality-monitoring* mechanism (drawing on Bayesian confidence/metacognition in PFC): first-order sensory activity becomes conscious only when higher-order circuits tag it as a reliable reflection of current world-state rather than baseline neural noise.',
      teachingTakeaway: 'PRM = Higher-Order Bayesian Reality-Tagging: "Is this sensory signal world-driven or mere internal noise?"',
      distractorAnalysis: {
        1: {
          trapName: 'Arousal-Content Confound',
          whyTempting: 'Brainstem governs wakefulness.',
          refutation: 'Lau strongly champions *prefrontal* mechanisms for conscious experience.',
        },
        2: {
          trapName: 'IIT / V1 Misattribution',
          whyTempting: 'Mixes theories.',
          refutation: 'Lau is a sharp *critic* of IIT and one of the lead authors of the 2023 IIT pseudoscience letter.',
        },
        3: {
          trapName: 'Cartesian Error',
          whyTempting: 'Contradicts naturalism.',
          refutation: 'PRM is a purely computational neuroscience framework.',
        },
      },
    },
    {
      id: 'mcq-03-028',
      number: 28,
      tier: 'Intermediate',
      subfield: 'theories-of-consciousness',
      topic: 'Attention Schema Theory (AST)',
      sourceAnchor: 'Michael Graziano, Consciousness and the Social Brain (2013); Rethinking Consciousness (2019)',
      stem: 'Why does Michael Graziano\'s Attention Schema Theory (AST) compare consciousness to the brain\'s "body schema"?',
      options: [
        'Because only athletes with trained proprioception possess full phenomenal consciousness',
        'Just as the brain builds a simplified, useful control model of the arm\'s position (body schema) that omits messy muscle details, it builds a simplified model of *attention* (attention schema) that omits neurons—causing the brain to report an ethereal "awareness"',
        'Because AST is a version of IIT applied to motor neurons',
        'Because consciousness is literally located in the somatosensory strip of the postcentral gyrus',
      ],
      correctIndex: 1,
      correctExplanation:
        'Graziano argues the brain needs a real-time predictive model of its own attentional focus (in temporoparietal junction / STS networks) to regulate attention and read others\' minds. Because that schema abstracts away synaptic details, it depicts "subjective awareness" as an immaterial fluid/light inside the head.',
      teachingTakeaway: 'AST: Body Schema models the arm; Attention Schema models attention—and that simplified model IS what we call consciousness.',
      distractorAnalysis: {
        0: {
          trapName: 'Proprioceptive Elitism',
          whyTempting: 'Mentions body awareness.',
          refutation: 'All neurotypical humans possess both body schemas and attention schemas.',
        },
        2: {
          trapName: 'IIT Merger Error',
          whyTempting: 'Both are contemporary neuro-theories.',
          refutation: 'AST aligns with illusionism and functionalism, contrasting sharply with IIT.',
        },
        3: {
          trapName: 'Anatomical Literalism',
          whyTempting: 'Body schema involves parietal/somatosensory cortex.',
          refutation: 'The comparison is *functional/analogical*: simplified internal control modeling.',
        },
      },
    },
    {
      id: 'mcq-03-029',
      number: 29,
      tier: 'Advanced',
      subfield: 'theories-of-consciousness',
      topic: 'IIT 4.0 Axioms & Exclusion Postulate',
      sourceAnchor: 'Albantakis, Tononi et al., "Integrated Information Theory (IIT) 4.0" (2023)',
      stem: 'What role does the **Exclusion** axiom and postulate play in IIT 4.0?',
      options: [
        'It proves that mental states cannot cause physical brain events (Kim\'s exclusion)',
        'It ensures that every experience has definite borders (one specific spatiotemporal grain and boundary), meaning overlapping sub-systems or super-systems cannot be simultaneously conscious; only the substrate with maximal φ_s wins',
        'It excludes all non-mammalian species from having positive Φ',
        'It excludes prefrontal cortex from participating in human language comprehension',
      ],
      correctIndex: 1,
      correctExplanation:
        'Phenomenologically, an experience is definite (it has just these contents at just this spatial/temporal grain, not a blurry superposition of neuronal and cellular experiences). Physically, Exclusion dictates that only the complex with *maximal* integrated information (φ_s) forms the conscious substrate, excluding overlapping subsets and supersets.',
      teachingTakeaway: 'IIT Exclusion = "winner-take-all" boundary rule: only the local maximum of φ_s exists as one unified experience.',
      distractorAnalysis: {
        0: {
          trapName: 'Jaegwon Kim Crossover',
          whyTempting: 'Shares the word "Exclusion."',
          refutation: 'Kim\'s causal exclusion (Suite 01) concerns physical vs. mental causation, not IIT\'s definite borders of substrates.',
        },
        2: {
          trapName: 'Mammalian Chauvinism Error',
          whyTempting: 'Sounds like a species cut-off.',
          refutation: 'IIT is substrate-neutral and famously allows simple integrated systems (even photodiodes, minimally) to have non-zero Φ.',
        },
        3: {
          trapName: 'Posterior Hot-Zone Confusion',
          whyTempting: 'IIT thinks PFC has lower integration for sensory experience.',
          refutation: 'Language comprehension in PFC isn\'t what the *Exclusion axiom* defines; Exclusion is a universal mathematical boundary rule.',
        },
      },
    },
    {
      id: 'mcq-03-030',
      number: 30,
      tier: 'Expert',
      subfield: 'theories-of-consciousness',
      topic: 'Cogitate Adversarial Collaboration (GNWT vs. IIT)',
      sourceAnchor: 'Cogitate Consortium (Melloni, Mudrik, Pitts et al., 2023/2025)',
      stem: 'In the pre-registered Cogitate adversarial collaboration pitting GNWT against IIT across fMRI, MEG, and iEEG, what mixed empirical pattern emerged?',
      options: [
        'Sustained stimulus-specific information and connectivity in posterior cortex matched IIT\'s temporal duration prediction (challenging GNWT\'s missing offset-ignition), whereas both theories failed key connectivity/synchronization predictions in full',
        'GNWT passed every prediction cleanly while IIT scored zero on all tests',
        'IIT passed every prediction cleanly while prefrontal cortex showed zero stimulus activity',
        'Both teams abandoned empirical neuroimaging and endorsed Cartesian dualism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Cogitate found sustained content decoding and partial posterior connectivity matching duration predictions (fitting IIT better than GNWT\'s predicted offset ignition, which was largely absent in PFC), yet IIT\'s predicted sustained gamma/cross-regional synchronization in posterior hot zone was weak or absent and GNWT showed onset prefrontal decoding—challenging both theories.',
      teachingTakeaway: 'Cogitate (2023/2025) neither crowned a sole winner nor left theories unscathed: posterior sustained content favored IIT; absent PFC offset hit GNWT; weak posterior synchrony hit IIT.',
      distractorAnalysis: {
        1: {
          trapName: 'One-Sided Victory Myth',
          whyTempting: 'Critics sometimes exaggerate results.',
          refutation: 'GNWT failed its crucial stimulus-offset ignition prediction in PFC.',
        },
        2: {
          trapName: 'Reversed One-Sided Myth',
          whyTempting: 'IIT defenders highlighted posterior decoding.',
          refutation: 'IIT failed key sustained posterior synchronization predictions, and PFC did show onset category decoding.',
        },
        3: {
          trapName: 'Dualist Retreat Caricature',
          whyTempting: 'Humorous exaggeration.',
          refutation: 'Adversarial collaborations tighten empirical priors rather than abandoning neuroscience.',
        },
      },
    },
    {
      id: 'mcq-03-031',
      number: 31,
      tier: 'Advanced',
      subfield: 'theories-of-consciousness',
      topic: 'The 2023 IIT "Pseudoscience" Open Letter',
      sourceAnchor: 'Fleming, Frith, Goodale, Lau et al. (Sept 2023 PsyArXiv Letter); Tononi et al. replies',
      stem: 'What was the central methodological accusation made by 124 neuroscientists and philosophers in the September 2023 open letter criticizing IIT as "pseudoscience"?',
      options: [
        'That posterior cortex contains zero neurons capable of firing action potentials',
        'That integrated information cannot be defined mathematically for Markov chains',
        'That IIT\'s core claims (such as attributing consciousness to inactive grid-like logic gates or panpsychism) are empirically untestable in principle and yet presented by media/Cogitate coverage as established science',
        'That Giulio Tononi forged Cogitate fMRI scans',
      ],
      correctIndex: 2,
      correctExplanation:
        'The letter (led by Fleming, Lau, etc.) argued that because IIT predicts high Φ in unperturbed/inactive grid-like hardware and faces the Unfolding Argument, its core claims are untestable in principle (especially its panpsychist extensions)—and criticized media portrayal of Cogitate as validating IIT.',
      teachingTakeaway: 'The 2023 dispute turned on *demarcation*: can a theory whose core substrate claims outrun behavioral testing qualify as testable science?',
      distractorAnalysis: {
        0: {
          trapName: 'Neurobiological Absurdity',
          whyTempting: 'Obviously false.',
          refutation: 'Nobody denies posterior cortex fires action potentials.',
        },
        1: {
          trapName: 'Math Denial Error',
          whyTempting: 'IIT math is notoriously hard to compute for large systems.',
          refutation: 'Intractability of computing exact Φ for 86 billion neurons is distinct from lacking mathematical definitions on small Markov systems.',
        },
        3: {
          trapName: 'Fraud Fabrication Error',
          whyTempting: 'Mistakes methodological critique for misconduct.',
          refutation: 'The letter never alleged data fabrication; Cogitate was praised as a pre-registered collaboration.',
        },
      },
    },
    {
      id: 'mcq-03-032',
      number: 32,
      tier: 'Intermediate',
      subfield: 'theories-of-consciousness',
      topic: 'First-Order Representationalism (PANIC)',
      sourceAnchor: 'Michael Tye, Ten Problems of Consciousness (1995); Fred Dretske (1995)',
      stem: 'In Michael Tye\'s PANIC theory of phenomenal consciousness, what does the acronym PANIC stand for?',
      options: [
        'Predictive, Active, Neuromodulatory, Iconic, Cognitive',
        'Prefrontal, Associative, Neural, Integrated, Cortical',
        'Phenomenal, Access, Narrative, Introspective, Causal',
        'Poised, Abstract, Nonconceptual, Intentional Content',
      ],
      correctIndex: 3,
      correctExplanation:
        'Tye identifies phenomenal character with **P**oised (ready to affect belief/desire formation), **A**bstract (independent of particular objects—so Twin/veridical hallucinations can share feel), **N**onconceptual (finer-grained than concepts), **I**ntentional **C**ontent.',
      teachingTakeaway: 'Tye\'s PANIC = Poised, Abstract, Nonconceptual, Intentional Content (a first-order externalist alternative to HOT and intrinsic qualia).',
      distractorAnalysis: {
        0: {
          trapName: 'Predictive Processing Crossover',
          whyTempting: 'Uses modern CogSci terms (Suite 05).',
          refutation: 'PANIC predates predictive processing\'s dominance in philosophy of mind.',
        },
        1: {
          trapName: 'Brain-Region Guess',
          whyTempting: 'Sounds like a neuro-theory.',
          refutation: 'Tye\'s PANIC is a philosophical representationalist theory.',
        },
        2: {
          trapName: 'Mixed Terms Distractor',
          whyTempting: 'Uses real consciousness words.',
          refutation: 'Does not match Tye\'s canonical 1995 definition.',
        },
      },
    },
    {
      id: 'mcq-03-033',
      number: 33,
      tier: 'Basic',
      subfield: 'theories-of-consciousness',
      topic: 'Transparency of Experience',
      sourceAnchor: 'Gilbert Harman (1990); Michael Tye (1995)',
      stem: 'What does the "Transparency of Experience" claim in first-order representationalism?',
      options: [
        'That neurosurgeons can see through the skull using fMRI',
        'When you introspect your visual experience of a blue ocean, you seem to see only the properties of the ocean (blueness, motion)—never intrinsic mental paint or qualia floating in your mind',
        'That subjects always know the exact neural firing rate of their V1 neurons',
        'That phenomenal states are completely invisible to third-person science',
      ],
      correctIndex: 1,
      correctExplanation:
        'G.E. Moore and Gilbert Harman noted that trying to focus on the "qualities of your experience" passes straight through to the represented properties of external objects (e.g., the blueness of the sea)—supporting representationalism over intrinsic mental paint.',
      teachingTakeaway: 'Try to look at your visual experience *itself*; you end up looking right through it at the tomato\'s redness.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Transparency Error',
          whyTempting: 'Takes "transparent" physically.',
          refutation: 'Transparency is a *phenomenological/introspective* thesis.',
        },
        2: {
          trapName: 'Neural Omniscience Error',
          whyTempting: 'Inverts Metzinger\'s phenomenal transparency.',
          refutation: 'Transparency actually hides the brain\'s representational machinery from introspection.',
        },
        3: {
          trapName: 'Privacy Confusion',
          whyTempting: 'Conflates transparency with opacity/privacy.',
          refutation: 'Transparency concerns what introspection reveals—world-properties rather than mental vehicles.',
        },
      },
    },
    {
      id: 'mcq-03-034',
      number: 34,
      tier: 'Advanced',
      subfield: 'theories-of-consciousness',
      topic: 'Same-Order vs. Higher-Order Theories',
      sourceAnchor: 'Uriah Kriegel, Subjective Consciousness (2009); Franz Brentano (1874)',
      stem: 'How does Uriah Kriegel\'s Self-Representationalism (same-order theory) avoid the "Targetless HOT" problem of Rosenthal\'s Higher-Order Thought theory?',
      options: [
        'By eliminating first-order sensory states altogether',
        'By identifying consciousness with subcortical arousal in the locus coeruleus',
        'By claiming unconscious rocks have higher-order thoughts',
        'By proposing that a conscious state represents both the world *and itself* as part of a single complex mental state—so the representation and its target cannot come apart',
      ],
      correctIndex: 3,
      correctExplanation:
        'Inspired by Brentano\'s "secondary consciousness," Kriegel holds that a conscious state is self-intimating: its primary content targets the world (e.g., blue sky) while its built-in secondary self-representation targets *that very state*, making targetless higher-order misrepresentation structurally impossible.',
      teachingTakeaway: 'HOT = two separate states (prone to mismatch); Self-Representationalism = one state representing world + itself.',
      distractorAnalysis: {
        0: {
          trapName: 'Eliminativist Error',
          whyTempting: 'Eliminates external world states?',
          refutation: 'Self-representationalism preserves world-directed sensory content.',
        },
        1: {
          trapName: 'Arousal Substitution',
          whyTempting: 'Locus coeruleus regulates noradrenaline/arousal.',
          refutation: 'Arousal modulates wakefulness, not intentional self-representation.',
        },
        2: {
          trapName: 'Panpsychist Red Herring',
          whyTempting: 'None.',
          refutation: 'Kriegel is not defending rock-HOTs.',
        },
      },
    },
    {
      id: 'mcq-03-035',
      number: 35,
      tier: 'Expert',
      subfield: 'theories-of-consciousness',
      topic: 'Perturbational Complexity Index (PCI)',
      sourceAnchor: 'Marcello Massimini, Giulio Tononi, Adenauer Casali et al. (2013)',
      stem: 'How does the clinical Perturbational Complexity Index (PCI)—inspired by IIT—measure consciousness level without relying on behavioral command-following?',
      options: [
        'By delivering a direct TMS pulse to cortex and compressing (Lempel-Ziv) the spatiotemporal EEG echo: high complexity requires both spread (integration) and diverse non-stereotyped patterns (information)',
        'By counting the number of synapses in a post-mortem biopsy',
        'By measuring baseline resting-state EEG alpha power while subjects solve math puzzles',
        'By asking vegetative-state patients to squeeze a hand dynamometer',
      ],
      correctIndex: 0,
      correctExplanation:
        'In deep sleep or propofol anesthesia, a TMS pulse triggers either a local blip (low integration) or a massive stereotyped slow wave (low differentiation/information), yielding low PCI (<0.31). In wakefulness, REM dreaming, and locked-in syndrome, the echo is both widespread and complex, yielding high PCI.',
      teachingTakeaway: 'TMS-EEG PCI = "knock on the brain and measure how rich and integrated the echo is," bypassing motor paralysis.',
      distractorAnalysis: {
        1: {
          trapName: 'Structural-Only Trap',
          whyTempting: 'Synapses enable integration.',
          refutation: 'Static synapse counts cannot distinguish wakefulness from anesthesia in the same brain.',
        },
        2: {
          trapName: 'Passive Resting EEG Trap',
          whyTempting: 'Resting EEG is common in clinics.',
          refutation: 'PCI critically relies on *perturbing* the cortex with TMS to probe effective causal connectivity.',
        },
        3: {
          trapName: 'Behavioral Reliance Error',
          whyTempting: 'Standard bedside exams use motor commands.',
          refutation: 'PCI was specifically engineered to detect covert consciousness in paralyzed/non-responsive patients.',
        },
      },
    },
    {
      id: 'mcq-03-036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'theories-of-consciousness',
      topic: 'No-Report Paradigms & P3b Debate',
      sourceAnchor: 'Naotsugu Tsuchiya et al. (2015); Michael Pitts et al. (2014)',
      stem: 'Why did no-report paradigms (such as tracking optokinetic nystagmus during binocular rivalry instead of button presses) prove pivotal against early GNWT signatures?',
      options: [
        'They showed that primary visual cortex V1 shuts down completely when subjects stop pressing buttons',
        'They proved that unconscious patients have stronger P3b waves than awake subjects',
        'They revealed that the P3b ERP wave and massive prefrontal fMRI activation largely track *post-perceptual task reporting and decision-making* rather than conscious perception itself',
        'They showed binocular rivalry only occurs in rodents',
      ],
      correctIndex: 2,
      correctExplanation:
        'When Michael Pitts and Naotsugu Tsuchiya stripped away explicit button-pressing or counting tasks while keeping conscious perception intact, the classic P3b and much of the frontal burst vanished—suggesting GNWT\'s textbook signature confounded awareness with task-report execution.',
      teachingTakeaway: 'Remove the button-press task, and P3b largely disappears—separating conscious sight from reporting effort.',
      distractorAnalysis: {
        0: {
          trapName: 'V1 Shutdown Absurdity',
          whyTempting: 'Contradicts visual neuroscience.',
          refutation: 'Sensory cortex stays active during conscious viewing regardless of button-pressing.',
        },
        1: {
          trapName: 'P3b Reversal Error',
          whyTempting: 'Coma/oddball studies exist.',
          refutation: 'Unconscious patients generally lack classic voluntary P3b task responses.',
        },
        3: {
          trapName: 'Species Error',
          whyTempting: 'Rivalry is tested in monkeys too.',
          refutation: 'No-report rivalry paradigms were pioneered primarily in humans and macaques.',
        },
      },
    },
    {
      id: 'mcq-03-037',
      number: 37,
      tier: 'Basic',
      subfield: 'theories-of-consciousness',
      topic: 'Higher-Order Perception (Inner Sense) vs. HOT',
      sourceAnchor: 'William Lycan, Consciousness and Experience (1996); David Armstrong (1968)',
      stem: 'How does Higher-Order Perception (HOP / "inner sense") differ from Rosenthal\'s Higher-Order Thought (HOT) theory?',
      options: [
        'HOP locates consciousness in the stomach rather than the brain',
        'HOP is identical to Chalmers\' substance dualism',
        'HOP claims conscious states are monitored by a quasi-perceptual internal scanning mechanism (analogous to vision or proprioception) rather than purely conceptual thoughts',
        'HOP denies the existence of first-order sensory states',
      ],
      correctIndex: 2,
      correctExplanation:
        'Armstrong and Lycan\'s HOP ("inner sense") models higher-order monitoring as a non-conceptual, perception-like internal scanner detecting first-order mental states, whereas Rosenthal\'s HOT requires conceptual higher-order assertoric thoughts.',
      teachingTakeaway: 'HOT = conceptual thought ("I judge I see red"); HOP = quasi-perceptual internal scanner (no dedicated sense organ needed, though critics ask where the scanner is).',
      distractorAnalysis: {
        0: {
          trapName: 'Enteric Nervous System Joke',
          whyTempting: 'Obviously false.',
          refutation: 'HOP is a brain-based cognitive-functional theory.',
        },
        1: {
          trapName: 'Dualism Error',
          whyTempting: 'Inner sense sounds Cartesian.',
          refutation: 'Armstrong and Lycan are committed materialists/functionalists.',
        },
        3: {
          trapName: 'First-Order Elimination',
          whyTempting: 'Both are higher-order views.',
          refutation: 'Scanning presupposes first-order states to scan.',
        },
      },
    },
    {
      id: 'mcq-03-038',
      number: 38,
      tier: 'Expert',
      subfield: 'theories-of-consciousness',
      topic: 'Prefrontal Lesion Challenge to HOT & GNWT',
      sourceAnchor: 'M. Boly, C. Koch et al. (2017); B. Odegaard, R. Knight, H. Lau (2017)',
      stem: 'How do defenders of prefrontal theories (HOT/PRM/GNWT) respond to the clinical observation that patients with large bilateral prefrontal lesions often retain vivid conscious perception?',
      options: [
        'They distinguish *complete* bilateral inactivation of all PFC (which rarely leaves patients lucid and is often fatal/akinetic) from partial lesions where intact lateral/inferior frontal tissue still suffices for minimal higher-order metacognition or workspace broadcast',
        'They adopt IIT\'s Φ formula for prefrontal lesions',
        'They argue those patients are actually completely unconscious philosophical zombies',
        'They concede that consciousness resides purely in the spinal cord',
      ],
      correctIndex: 0,
      correctExplanation:
        'Odegaard, Knight & Lau (2017) point out that classic "large frontal lesion" cases (like Penfield\'s patients) retained substantial intact prefrontal regions (e.g., orbitofrontal or contralateral PFC) and still exhibited measurable metacognitive/conscious deficits (elevated perceptual thresholds, neglect, or hallucinations) when tested sensitively.',
      teachingTakeaway: 'Posterior-camp: "Frontal lobotomy leaves sight intact!" Frontal-camp: "Incomplete lesions leave enough PFC intact, and psychophysics *does* drop!"',
      distractorAnalysis: {
        1: {
          trapName: 'Capitulation Error',
          whyTempting: 'IIT uses posterior hot zone.',
          refutation: 'Lau/Odegaard explicitly defend prefrontal involvement against Boly/Koch.',
        },
        2: {
          trapName: 'Zombie Attribution Error',
          whyTempting: 'Oversimplifies the debate.',
          refutation: 'Frontal theorists grant lesion patients conscious perception and dispute whether *all* PFC was eliminated.',
        },
        3: {
          trapName: 'Spinal Cord Absurdity',
          whyTempting: 'Obviously false.',
          refutation: 'Nobody attributes perceptual consciousness to the spinal cord.',
        },
      },
    },
    {
      id: 'mcq-03-039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'theories-of-consciousness',
      topic: 'Subliminal vs. Preconscious vs. Conscious (Dehaene Taxonomy)',
      sourceAnchor: 'Stanislas Dehaene, Jean-Pierre Changeux, Lionel Naccache et al. (2006)',
      stem: 'In Dehaene et al.\'s tripartite taxonomy, what distinguishes a **preconscious** stimulus from a **subliminal** stimulus?',
      options: [
        'Subliminal stimuli enter the global workspace permanently, whereas preconscious stimuli bypass the eyes',
        'Preconscious stimuli require Cartesian souls, whereas subliminal stimuli are neural',
        'There is no difference; both terms mean below the absolute retinal threshold',
        'Preconscious stimuli are strong enough in sensory cortex to enter global workspace if attended, whereas subliminal stimuli are too weak/masked to ignite even when attended',
      ],
      correctIndex: 3,
      correctExplanation:
        'Dehaene et al. (2006) divide non-conscious states into *subliminal* (bottom-up signal too weak/masked—never crosses threshold even with attention) and *preconscious* (strong bottom-up sensory activation held back only because top-down attention is elsewhere, as in the attentional blink).',
      teachingTakeaway: 'Subliminal = starved of bottom-up strength; Preconscious = strong enough, just lacking top-down attention.',
      distractorAnalysis: {
        0: {
          trapName: 'Workspace Reversal',
          whyTempting: 'Flips conscious and subliminal.',
          refutation: 'Entering the global workspace makes a stimulus *conscious*, not subliminal.',
        },
        1: {
          trapName: 'Dualist Injection',
          whyTempting: 'Out of place in Dehaene.',
          refutation: 'Dehaene\'s framework is purely neurocomputational.',
        },
        2: {
          trapName: 'Binary Collapse Trap',
          whyTempting: 'Older psychology collapsed them.',
          refutation: 'The 2006 paper explicitly splits non-conscious processing into two distinct regimes.',
        },
      },
    },
    {
      id: 'mcq-03-040',
      number: 40,
      tier: 'Advanced',
      subfield: 'theories-of-consciousness',
      topic: 'AI Consciousness & Theory-Derived Indicators',
      sourceAnchor: 'Patrick Butlin, Robert Long, Yoshua Bengio et al., "Consciousness in Artificial Intelligence" (2023)',
      stem: 'How does the Butlin–Long–Bengio (2023) report assess whether current or near-future AI architectures might be conscious?',
      options: [
        'By rejecting all empirical theories of consciousness in favor of Locke\'s memory test',
        'By deriving architectural "indicator properties" from leading neuroscientific theories (GNWT, HOT/PRM, AST, Recurrent Processing, Agency/Embodiment) and checking whether an AI implements those computational mechanisms',
        'By asserting that only biological carbon molecules can support Φ > 0',
        'By declaring that passing the Turing Test proves phenomenal consciousness with certainty',
      ],
      correctIndex: 1,
      correctExplanation:
        'Using "theory-heavy" computational functionalism, Butlin, Long, Bengio et al. extract specific architectural indicators from RPT, GNWT, HOT/PRM, AST, and predictive/embodied agency (e.g., selective attention, global workspace bottleneck, higher-order state monitoring) to evaluate AI systems without relying on easily mimicked verbal chat.',
      teachingTakeaway: 'Don\'t ask a chatbot "Are you conscious?" (mimicry trap); audit its *architecture* against theory-derived indicators.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Subfield Import',
          whyTempting: 'Locke appears in Suite 03.',
          refutation: 'Locke\'s memory criterion concerns *personal identity*, not AI sentience indicators.',
        },
        2: {
          trapName: 'Carbon Chauvinism Error',
          whyTempting: 'Biological naturalists say this.',
          refutation: 'The report assumes computational functionalism as a working hypothesis, explicitly rejecting carbon chauvinism.',
        },
        3: {
          trapName: 'Turing Behavioral Fallacy',
          whyTempting: 'LLMs sound conscious.',
          refutation: 'The report warns explicitly that superficial linguistic fluency is unreliable for consciousness assessment.',
        },
      },
    },

    // ======================== SUBFIELD 3: SELF, IDENTITY & AGENCY (41..60) ========================
    {
      id: 'mcq-03-041',
      number: 41,
      tier: 'Basic',
      subfield: 'self-personal-identity-agency',
      topic: 'Locke\'s Criterion of Personal Identity',
      sourceAnchor: 'John Locke, An Essay Concerning Human Understanding, II.xxvii (1694)',
      stem: 'Why does John Locke distinguish the identity of a **person** from the identity of a **man** (human animal) and an **immaterial substance** (soul)?',
      options: [
        'Because he rejects all moral accountability for past actions',
        'Because he thinks only kings and magistrates count as "persons"',
        'Because he holds that bodies cannot survive more than seven years without soul replacement',
        'Because "person" is a *forensic* term tied to sameness of consciousness (memory/accountability)—so if the Prince\'s consciousness entered the Cobbler\'s body, the person would be the Prince even though the biological "man" would be the Cobbler',
      ],
      correctIndex: 3,
      correctExplanation:
        'Locke defines "person" as a thinking, intelligent being capable of self-reflection across time; in the Prince and Cobbler puzzle, moral praise and blame track sameness of consciousness rather than biological organism ("man") or hidden soul-substance.',
      teachingTakeaway: 'Locke splits Soul (substance), Man (living organism), and Person (forensic continuity of consciousness).',
      distractorAnalysis: {
        0: {
          trapName: 'Moral Skepticism Reversal',
          whyTempting: 'Flips Locke\'s purpose.',
          refutation: 'Locke anchors identity in consciousness *precisely* to ground Last Judgment moral accountability.',
        },
        1: {
          trapName: 'Literal Legalism Trap',
          whyTempting: '"Forensic" sounds exclusively courtroom-bound.',
          refutation: '"Forensic" means tied to moral and legal accountability for any rational agent.',
        },
        2: {
          trapName: 'Cell-Turnover Myth',
          whyTempting: 'Pop-science claim about 7 years.',
          refutation: 'Locke actually explains organismic ("man"/oak tree) identity via continuous shared life across changing matter.',
        },
      },
    },
    {
      id: 'mcq-03-042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Reid\'s Brave Officer Objection',
      sourceAnchor: 'Thomas Reid, Essays on the Intellectual Powers of Man (1785)',
      stem: 'What formal logical defect does Thomas Reid\'s "Brave Officer" story expose in a simple Lockean memory criterion of personal identity?',
      options: [
        'Symmetry failure: the Boy remembers being the General before growing up',
        'Non-transitivity: the General remembers being the Officer, and the Officer remembers being the Boy, yet the General has forgotten being the Boy—making Lockean identity non-transitive while true numerical identity must be transitive',
        'Dualist overdetermination: two souls inhabit the General simultaneously',
        'Circularity: memory relies on future intentions',
      ],
      correctIndex: 1,
      correctExplanation:
        'Numerical identity is transitive (if A = B and B = C, then A = C). Reid\'s General (C) remembers the Officer (B), who remembers the Boy (A), so C = B and B = A—yet because C forgot A, a direct-memory criterion yields C ≠ A, a logical contradiction.',
      teachingTakeaway: 'Reid\'s Brave Officer = direct memory fails transitivity; Neo-Lockeans fix it using overlapping *chains* of continuity.',
      distractorAnalysis: {
        0: {
          trapName: 'Temporal Reversal',
          whyTempting: 'Mixes symmetry and transitivity.',
          refutation: 'The Boy obviously doesn\'t remember the future General.',
        },
        2: {
          trapName: 'Soul Multiplication Error',
          whyTempting: 'Reid mentions souls elsewhere.',
          refutation: 'The Brave Officer is a strictly logical counterexample to direct memory links.',
        },
        3: {
          trapName: 'Butler Conflation',
          whyTempting: 'Butler and Reid are always paired.',
          refutation: 'Circularity is *Joseph Butler\'s* objection, not Reid\'s Brave Officer objection.',
        },
      },
    },
    {
      id: 'mcq-03-043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Butler\'s Circularity Objection & Quasi-Memory',
      sourceAnchor: 'Joseph Butler (1736); Sydney Shoemaker (1970); Derek Parfit (1984)',
      stem: 'How do Neo-Lockeans (Sydney Shoemaker and Derek Parfit) answer Bishop Joseph Butler\'s charge that defining personal identity via memory is circular?',
      options: [
        'By claiming all memories are innate Platonic recollections',
        'By arguing that only present-tense sensations matter for identity',
        'By introducing "quasi-memory" (q-memory): an apparent memory causally inherited from *someone\'s* past experience without building in the requirement that the past experiencer was *you*',
        'By abandoning psychological continuity completely in favor of pure DNA matching',
      ],
      correctIndex: 2,
      correctExplanation:
        'Butler pointed out that genuine *memory* ("I remember stealing apples") presupposes that *I* am identical to the apple-stealer—so memory cannot non-circularly *define* identity. Shoemaker and Parfit replace "memory" with *quasi-memory*: an accurate, appropriately caused impression of a past experience from the inside, leaving open whether it was yours or a donor\'s (e.g., after fission).',
      teachingTakeaway: 'Butler: "Memory presupposes identity!" Parfit/Shoemaker: "Quasi-memory only presupposes *some* appropriate causal link!"',
      distractorAnalysis: {
        0: {
          trapName: 'Platonic Confusion',
          whyTempting: 'Recollection appears in Plato.',
          refutation: 'Q-memory is empirical/causal, not Platonic anamnesis.',
        },
        1: {
          trapName: 'Radical Presentism Error',
          whyTempting: 'Eliminates past entirely.',
          refutation: 'Neo-Lockeanism is fundamentally a diachronic continuity view.',
        },
        3: {
          trapName: 'Biological Retreat Error',
          whyTempting: 'Animalism avoids Butler\'s circle.',
          refutation: 'Shoemaker and Parfit are *psychological* continuity theorists, not DNA/animalists.',
        },
      },
    },
    {
      id: 'mcq-03-044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Bernard Williams\' Framing Asymmetry',
      sourceAnchor: 'Bernard Williams, "The Self and the Future" (1970)',
      stem: 'What unsettling phenomenon does Bernard Williams reveal in "The Self and the Future" by presenting the *same* neural-information-transfer procedure under two different descriptions?',
      options: [
        'Described as "swapping bodies with B before A-body is tortured," we fear A-body\'s torture is B\'s problem; described as "your memories being erased and overwritten before *your* body is tortured," we still fear *that* torture as happening to *us*—exposing deep instability between psychological and bodily intuitions',
        'Teletransportation instantaneously increases moral virtue',
        'People unanimously favor psychological continuity regardless of how the story is told',
        'Pain neurons exist only in the liver, making torture painless after brain surgery',
      ],
      correctIndex: 0,
      correctExplanation:
        'Williams brilliantly demonstrates that the exact same physical event—transferring A\'s psychological data to B-body and B\'s to A-body, followed by torturing A-body—switches our egoistic fear depending on whether it\'s framed as a "body swap" (psychological intuition wins) or "brainwashing + torture" (bodily intuition wins).',
      teachingTakeaway: 'Williams shows bodily continuity refuses to die: framed as "amnesia + brainwashing before torture," you still dread the torture!',
      distractorAnalysis: {
        1: {
          trapName: 'Teleporter Red Herring',
          whyTempting: 'Parfit uses teletransporters.',
          refutation: 'Williams uses an in-situ brain-information-transfer machine.',
        },
        2: {
          trapName: 'Unanimity Myth',
          whyTempting: 'Lockean stories often feel one-sided.',
          refutation: 'Williams\' entire point is that the second framing flips the intuition back toward bodily identity.',
        },
        3: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'Obviously false.',
          refutation: 'Unrelated to Williams\' argument.',
        },
      },
    },
    {
      id: 'mcq-03-045',
      number: 45,
      tier: 'Advanced',
      subfield: 'self-personal-identity-agency',
      topic: 'Branch-Line Teletransportation',
      sourceAnchor: 'Derek Parfit, Reasons and Persons (1984), §75',
      stem: 'In Parfit\'s "Branch-Line" Teletransporter (where the Earth scanner damages your heart so you will die in a few days, while your exact replica is already walking around on Mars), what philosophical lesson does Parfit draw?',
      options: [
        'That dying while a psychologically continuous replica survives on Mars is "about as good as ordinary survival" because Relation R holds—even though you and the Mars replica are clearly not numerically identical',
        'That talking to your healthy replica on Mars proves you have an immortal soul',
        'That teletransportation proves physicalism is impossible',
        'That Mars replicas are always philosophical zombies',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because you and the Mars replica coexist briefly and can talk over intercom, you are plainly *not* numerically identical to the replica. Yet Parfit argues that having a fully continuous continuation of your projects, memories, and loved ones on Mars provides nearly everything that matters in ordinary survival (Relation R).',
      teachingTakeaway: 'Branch-Line breaks identity (two coexisting bodies!) while preserving Relation R—testing whether you care about survival-by-R or strict identity.',
      distractorAnalysis: {
        1: {
          trapName: 'Cartesian Misreading',
          whyTempting: 'Immortal soul is a standard contrast.',
          refutation: 'Parfit is a strict reductionist rejecting Cartesian souls.',
        },
        2: {
          trapName: 'Anti-Physicalist Leap',
          whyTempting: 'Confuses Parfit with Chalmers.',
          refutation: 'Parfit\'s thought experiments presuppose physicalism/reductionism.',
        },
        3: {
          trapName: 'Zombie Crossover',
          whyTempting: 'Swaps suites/subfields.',
          refutation: 'The Mars replica is stipulated to be fully conscious and psychologically identical.',
        },
      },
    },
    {
      id: 'mcq-03-046',
      number: 46,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Animalism (Olson)',
      sourceAnchor: 'Eric Olson, The Human Animal (1997)',
      stem: 'What is the core thesis of Eric Olson\'s "Animalism" in the metaphysics of personal identity?',
      options: [
        'Animals possess higher moral status than humans because they lack narrative biases',
        'Personal identity reduces completely to social-media memory logs',
        'We are essentially biological organisms (human animals); "person" is merely a temporary phase sortal (like "child" or "student"), so we survived as mindless fetuses and could persist in a persistent vegetative state',
        'Human persons are essentially immaterial minds temporarily piloting primate bodies',
      ],
      correctIndex: 2,
      correctExplanation:
        'Olson\'s Animalism holds that *we* are human animals whose persistence conditions are biological (continuing metabolic life), not psychological; if your cerebrum is transplanted, *you* stay behind as a cerebrumless organism rather than moving with your memories.',
      teachingTakeaway: 'Animalism: "You were once a fetus with zero psychology—so you cannot essentially be a psychological stream!"',
      distractorAnalysis: {
        0: {
          trapName: 'Animal Ethics Confusion',
          whyTempting: 'Misreads the label "Animalism."',
          refutation: 'Animalism is a metaphysical thesis about *what kind of entity we are*, not an animal-rights ethic.',
        },
        1: {
          trapName: 'Extended Memory Error',
          whyTempting: 'Sounds like Otto\'s notebook.',
          refutation: 'Animalism anchors identity inside biological organismic continuity.',
        },
        3: {
          trapName: 'Dualism Error',
          whyTempting: 'Contrasts sharply with animalism.',
          refutation: 'Olson rejects Cartesianism as strongly as he rejects Neo-Lockeanism.',
        },
      },
    },
    {
      id: 'mcq-03-047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Minimal Self (For-Me-Ness)',
      sourceAnchor: 'Dan Zahavi, Subjectivity and Selfhood (2005); Self and Other (2014)',
      stem: 'What does phenomenologist Dan Zahavi mean by the "minimal self" (or pre-reflective *for-me-ness*)?',
      options: [
        'An explicit second-order linguistic sentence "I am currently experiencing X"',
        'The ubiquitous, pre-reflective first-personal givenness built into every conscious experience—the fact that my pain is given to me from inside in a way no one else\'s pain is—prior to introspection or narrative',
        'A detailed autobiographical story beginning in childhood and projecting into retirement',
        'A state of total ego-dissolution achieved only under high-dose psychedelics',
      ],
      correctIndex: 1,
      correctExplanation:
        'Zahavi argues that even before telling stories about oneself or forming reflective self-thoughts, every phenomenal experience carries an intrinsic first-personal aspect ("for-me-ness" / ipseity): experiencing red is always *my* experiencing red.',
      teachingTakeaway: 'Minimal self = pre-reflective "for-me-ness" inside experience; Narrative self = reflective life story built on top.',
      distractorAnalysis: {
        0: {
          trapName: 'Reflective / HOT Confusion',
          whyTempting: 'Sounds like self-awareness.',
          refutation: 'Zahavi stresses *pre-reflective* self-awareness, explicitly contrasting it with higher-order reflection.',
        },
        2: {
          trapName: 'Narrative Self Swap',
          whyTempting: 'Describes the rival/companion concept.',
          refutation: 'Autobiographical storytelling defines the *narrative* self (Schechtman), not the *minimal* self.',
        },
        3: {
          trapName: 'Ego-Dissolution Trap',
          whyTempting: 'Psychedelics challenge for-me-ness.',
          refutation: 'For-me-ness is the baseline structure of ordinary consciousness (though extreme meditation/psychedelics are a live edge test).',
        },
      },
    },
    {
      id: 'mcq-03-048',
      number: 48,
      tier: 'Advanced',
      subfield: 'self-personal-identity-agency',
      topic: 'Galen Strawson: Episodic Self & Against Narrativity',
      sourceAnchor: 'Galen Strawson, "Against Narrativity" (Ratio, 2004)',
      stem: 'Why does Galen Strawson attack the "Psychological and Ethical Narrativity Theses" (e.g., Marya Schechtman, Charles Taylor, Paul Ricoeur)?',
      options: [
        'Because he believes humans never remember anything longer than ten seconds',
        'Because he thinks only novelists have genuine personal identity',
        'Because he agrees with Dennett that the self is merely a fictional center of narrative gravity',
        'Because many healthy, deeply moral human beings are *Episodics*—they experience no deep sense that the self who existed ten years ago or will exist ten years from now is "I"—proving narrative self-storytelling is neither universal nor required for a good life',
      ],
      correctIndex: 3,
      correctExplanation:
        'Strawson distinguishes *Diachronics* (who naturally experience themselves as persisting across life stories) from *Episodics* (like Strawson himself, who feel no deep self-identification with their distant past or future). Requiring narrativity for personhood or ethics wrongly pathologizes Episodics.',
      teachingTakeaway: 'Episodic ≠ amnesiac or shallow; an Episodic remembers facts about past-me without feeling *I* am that past-person.',
      distractorAnalysis: {
        0: {
          trapName: 'Amnesia Caricature',
          whyTempting: 'Confuses episodic *self-experience* with episodic memory loss.',
          refutation: 'Strawson explicitly notes Episodics remember facts and events well; they simply don\'t experience the past subject as *themselves*.',
        },
        1: {
          trapName: 'Literal Storytelling Trap',
          whyTempting: 'Play on "narrative."',
          refutation: 'Strawson attacks the requirement of *psychological* life-storytelling.',
        },
        2: {
          trapName: 'Dennett Conflation',
          whyTempting: 'Both discuss narrative.',
          refutation: 'Dennett thinks the self *is* a narrative fiction; Strawson thinks minimal real subjects (SESMETs) exist in short episodes without narrative.',
        },
      },
    },
    {
      id: 'mcq-03-049',
      number: 49,
      tier: 'Basic',
      subfield: 'self-personal-identity-agency',
      topic: 'Frankfurt\'s Hierarchical Mesh & Addicts',
      sourceAnchor: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
      stem: 'In Harry Frankfurt\'s comparison of the **unwilling addict**, the **willing addict**, and the **wanton addict**, why does only the wanton fail to count as a "person" with free will?',
      options: [
        'Because the wanton possesses libertarian agent-causal indeterminism',
        'Because the unwilling addict always physically succeeds in quitting',
        'Because the wanton lacks any second-order volitions—having no preference about which of his conflicting first-order desires wins—whereas the unwilling addict endorses resisting and the willing addict endorses taking the drug',
        'Because the wanton uses a stronger chemical substance than the other two',
      ],
      correctIndex: 2,
      correctExplanation:
        'Persons care which desires move them to act (second-order volitions). The unwilling addict wants to resist (free *action* may fail, lacking free will); the willing addict whole-heartedly identifies with his addiction (Frankfurt argues he acts freely despite overdetermination); the wanton doesn\'t care at all.',
      teachingTakeaway: 'Unwilling = alienated from desire; Willing = endorses desire; Wanton = indifferent to which desire wins.',
      distractorAnalysis: {
        0: {
          trapName: 'Libertarian Misattribution',
          whyTempting: 'Free will debates involve libertarianism.',
          refutation: 'Frankfurt is a hierarchical *compatibilist*, not a libertarian.',
        },
        1: {
          trapName: 'Success Confusion',
          whyTempting: 'Conflates wanting to resist with winning.',
          refutation: 'The unwilling addict is *defeated* by his craving—that\'s why his will isn\'t free.',
        },
        3: {
          trapName: 'Pharmacology Distractor',
          whyTempting: 'Irrelevant detail.',
          refutation: 'All three can share identical physiological addiction.',
        },
      },
    },
    {
      id: 'mcq-03-050',
      number: 50,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Second-Order Desires vs. Second-Order Volitions',
      sourceAnchor: 'Harry Frankfurt (1971), pp. 8–10',
      stem: 'Which example illustrates a **second-order desire** that is NOT a **second-order volition**?',
      options: [
        'A smoker successfully quitting cold turkey',
        'An athlete wanting her desire to train hard to overcome her desire to sleep in',
        'A toddler crying for ice cream without reflecting on his craving',
        'A drug counselor wanting to experience a brief desire for narcotics solely to understand her patients—while emphatically NOT wanting that desire to move her to take the drug',
      ],
      correctIndex: 3,
      correctExplanation:
        'Frankfurt\'s own counselor example distinguishes desiring *to have* a first-order desire (second-order desire) from desiring that a first-order desire *be one\'s effective will* (second-order volition).',
      teachingTakeaway: 'Wanting to *feel* an urge ≠ wanting that urge to *drive your behavior*.',
      distractorAnalysis: {
        0: {
          trapName: 'Behavioral Outcome Trap',
          whyTempting: 'Implies willpower.',
          refutation: 'Behavioral success does not highlight the desire-vs.-volition contrast.',
        },
        1: {
          trapName: 'Classic Second-Order Volition',
          whyTempting: 'Clearly second-order.',
          refutation: 'Wanting training to win IS wanting it to be one\'s effective will—a second-order volition.',
        },
        2: {
          trapName: 'First-Order Only',
          whyTempting: 'Involves desire.',
          refutation: 'Unreflective toddler craving is strictly first-order (wanton-like).',
        },
      },
    },
    {
      id: 'mcq-03-051',
      number: 51,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Frankfurt Cases & PAP',
      sourceAnchor: 'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969)',
      stem: 'Why does Jones remain morally responsible for shooting Smith in Frankfurt\'s famous counterexample despite having no alternative possibility?',
      options: [
        'Because Black\'s implanted neuro-device secretly forced Jones\'s trigger finger to twitch',
        'Because Black\'s device remained completely inactive; Jones acted entirely on his own reasons and desires in the actual sequence, showing that inability to do otherwise does not excuse when it played no role in producing the act',
        'Because Jones was actually dreaming and never shot Smith',
        'Because Frankfurt endorses hard determinism and excuses everyone',
      ],
      correctIndex: 1,
      correctExplanation:
        'Black only intervenes *counterfactually* if Jones shows a prior sign of wavering. Because Jones chooses to shoot on his own, Black does nothing. Jones could not have done otherwise, yet the absence of alternatives played zero explanatory role in what he actually did.',
      teachingTakeaway: 'Counterfactual intervener removes leeway *without* causing the act → actual-sequence ownership grounds blame.',
      distractorAnalysis: {
        0: {
          trapName: 'Active Manipulation Confusion',
          whyTempting: 'Devices often trigger actions in sci-fi.',
          refutation: 'If Black actively forced Jones\'s finger, Jones would be excused!',
        },
        2: {
          trapName: 'Fictional Escape Trap',
          whyTempting: 'None.',
          refutation: 'Jones genuinely shoots Smith.',
        },
        3: {
          trapName: 'Hard Determinist Reversal',
          whyTempting: 'Denying alternatives sounds deterministic.',
          refutation: 'Frankfurt defends *moral responsibility* even without alternative possibilities.',
        },
      },
    },
    {
      id: 'mcq-03-052',
      number: 52,
      tier: 'Advanced',
      subfield: 'self-personal-identity-agency',
      topic: 'Widerker–Ginet Dilemma for Frankfurt Cases',
      sourceAnchor: 'David Widerker (1995); Carl Ginet (1996)',
      stem: 'How do libertarians David Widerker and Carl Ginet challenge Frankfurt-style cases?',
      options: [
        'They pose a dilemma about the prior sign (e.g., Jones blushes before deciding): if the sign deterministically guarantees Jones\'s decision, the case begs the question against libertarians; if the link is indeterministic, Jones still retained the alternative ability to avoid blushing or choose otherwise',
        'They argue that moral responsibility requires being a bodily animal rather than a psychological stream',
        'They agree with Frankfurt that PAP is false but deny anyone is ever morally responsible',
        'They claim neuroscientists cannot implant chips in human brains',
      ],
      correctIndex: 0,
      correctExplanation:
        'The Widerker–Ginet Dilemma traps the Frankfurt case on the link between the "prior sign" and the choice: deterministic prior sign → libertarians already deny responsibility before Black is introduced (question-begging); indeterministic prior sign → Jones *could* have done otherwise before Black reacted.',
      teachingTakeaway: 'Deterministic sign begs the question against libertarians; indeterministic sign restores a flicker of freedom!',
      distractorAnalysis: {
        1: {
          trapName: 'Animalism Swap',
          whyTempting: 'Borrows from Olson.',
          refutation: 'Widerker and Ginet focus on indeterministic leeway, not animalism.',
        },
        2: {
          trapName: 'Hard Incompatibilist Swap',
          whyTempting: 'Describes Pereboom, not Widerker/Ginet.',
          refutation: 'Widerker and Ginet are *libertarians* defending PAP and genuine responsibility.',
        },
        3: {
          trapName: 'Tech-Feasibility Quibble',
          whyTempting: 'Misses philosophical conventions.',
          refutation: 'Thought experiments grant idealized neuroscience.',
        },
      },
    },
    {
      id: 'mcq-03-053',
      number: 53,
      tier: 'Advanced',
      subfield: 'self-personal-identity-agency',
      topic: 'Galen Strawson\'s Basic Argument',
      sourceAnchor: 'Galen Strawson, "The Impossibility of Moral Responsibility" (1994)',
      stem: 'What is the logical engine of Galen Strawson\'s "Basic Argument" that ultimate moral responsibility ("heaven-and-hell" desert) is impossible regardless of whether determinism is true or false?',
      options: [
        'You do what you do because of the way you are; to be *ultimately* responsible for what you do, you would have to be ultimately responsible for the way you are—requiring an infinite regress of impossible self-creation (*causa sui*)',
        'Brain scans prove consciousness occurs 300 ms after muscle movement',
        'Quantum mechanics makes all human brains purely random',
        'Second-order volitions are always caused by childhood trauma',
      ],
      correctIndex: 0,
      correctExplanation:
        'Strawson\'s Basic Argument: (1) Nothing can be *causa sui* (cause of itself). (2) To be truly morally responsible for an intentional action, you must be truly responsible for the mental state/character ("the way you are") from which it flows. (3) That requires having chosen your prior character, and so on ad infinitum—impossible whether determinism or indeterminism holds.',
      teachingTakeaway: 'Basic Argument: responsibility for action → responsibility for character → infinite *causa sui* regress (impossible!).',
      distractorAnalysis: {
        1: {
          trapName: 'Libet Crossover',
          whyTempting: 'Libet timing challenges free will in Suite 08.',
          refutation: 'Strawson\'s 1994 argument makes zero appeal to Libet EEG timing.',
        },
        2: {
          trapName: 'Indeterminism-Only Trap',
          whyTempting: 'Randomness is the standard objection to *libertarianism*.',
          refutation: 'The Basic Argument targets *both* determinism and indeterminism symmetrically via the *causa sui* regress.',
        },
        3: {
          trapName: 'Empirical Psychology Narrowing',
          whyTempting: 'Trauma shapes character.',
          refutation: 'Strawson\'s argument is purely metaphysical/logical, applying even to a being born without trauma.',
        },
      },
    },
    {
      id: 'mcq-03-054',
      number: 54,
      tier: 'Expert',
      subfield: 'self-personal-identity-agency',
      topic: 'Pereboom\'s Four-Case Manipulation Argument',
      sourceAnchor: 'Derk Pereboom, Living Without Free Will (2001); Free Will, Agency, and Meaning in Life (2014)',
      stem: 'How does Derk Pereboom\'s Four-Case Manipulation Argument (featuring Professor Plum murdering White) challenge soft compatibilism (such as Frankfurt\'s mesh or Fischer & Ravizza\'s reasons-responsiveness)?',
      options: [
        'It argues that neuroscientists never manipulate human behavior in real life',
        'It shows that Case 1 (neuroscientists directly micromanaging Plum moment-by-moment while preserving compatibilist criteria like reasons-responsiveness and second-order endorsement) elicits non-responsibility, and no principled moral difference separates Case 1 from Case 4 (ordinary determinism)',
        'It proves that libertarian agent-causation is empirically observed in prefrontal cortex',
        'It claims Professor Plum was a wanton lacking all second-order volitions',
      ],
      correctIndex: 1,
      correctExplanation:
        'Pereboom constructs four progressively "normal" cases where Plum satisfies *every* compatibilist condition (second-order endorsement, reasons-responsiveness, absence of irresistibility): Case 1 (moment-by-moment neuro-programming), Case 2 (early-life programming), Case 3 (rigorous cultural/parental training), Case 4 (ordinary determinism). Since Plum isn\'t blameworthy in Case 1 and no relevant barrier appears along the gradient, he isn\'t blameworthy in Case 4.',
      teachingTakeaway: 'Manipulation squeeze: build a compatibilist-perfect puppet (Case 1) → slide seamlessly to ordinary determinism (Case 4).',
      distractorAnalysis: {
        0: {
          trapName: 'Realism Quibble',
          whyTempting: 'Misses modal thought-experiment rules.',
          refutation: 'Compatibilists propose *sufficient conditions* for responsibility that must hold across possible worlds.',
        },
        2: {
          trapName: 'Libertarian Mistake',
          whyTempting: 'Incompatibilists are often libertarians.',
          refutation: 'Pereboom is a *hard incompatibilist* (free-will skeptic), rejecting libertarian agent-causation as empirically implausible.',
        },
        3: {
          trapName: 'Wanton Misreading',
          whyTempting: 'Puppets sound mindless.',
          refutation: 'Pereboom *stipulates* Plum satisfies Frankfurt\'s second-order volitions and Fischer-Ravizza\'s reasons-responsiveness!',
        },
      },
    },
    {
      id: 'mcq-03-055',
      number: 55,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Fischer & Ravizza\'s Guidance Control',
      sourceAnchor: 'John Martin Fischer & Mark Ravizza, Responsibility and Control (1998)',
      stem: 'How do John Martin Fischer and Mark Ravizza distinguish **Guidance Control** from **Regulative Control** in their semi-compatibilist theory?',
      options: [
        'Guidance control applies only to self-driving cars, never to human agents',
        'Regulative control is purely unconscious, whereas Guidance control is identical to second-order desires',
        'Guidance control requires libertarian quantum indeterminism, whereas Regulative control holds under determinism',
        'Regulative control requires alternative possibilities (power to do otherwise), whereas Guidance control requires only that the agent\'s *actual-sequence* mechanism be moderately reasons-responsive and her "own"',
      ],
      correctIndex: 3,
      correctExplanation:
        'Accepting Frankfurt cases, Fischer and Ravizza grant that determinism may rule out *Regulative* control (leeway to act otherwise), yet argue moral responsibility requires only *Guidance* control: acting from a moderately reasons-responsive mechanism that the agent has taken responsibility for (ownership).',
      teachingTakeaway: 'Semi-compatibilism: determinism might kill Regulative control (leeway), yet leaves Guidance control (reasons-responsive ownership) intact!',
      distractorAnalysis: {
        0: {
          trapName: 'AI Literalism Trap',
          whyTempting: '"Guidance" sounds like missile/car guidance.',
          refutation: 'The term describes human steering of action in the actual sequence.',
        },
        1: {
          trapName: 'Frankfurt Reduction Error',
          whyTempting: 'Both are compatibilist.',
          refutation: 'Guidance control emphasizes *reasons-responsiveness* and historic ownership, moving beyond Frankfurt\'s static hierarchical mesh.',
        },
        2: {
          trapName: 'Term Swap Error',
          whyTempting: 'Switches the two labels.',
          refutation: 'Regulative control = two-way leeway; Guidance control = actual-sequence reasons-responsiveness.',
        },
      },
    },
    {
      id: 'mcq-03-056',
      number: 56,
      tier: 'Basic',
      subfield: 'self-personal-identity-agency',
      topic: 'P.F. Strawson\'s Reactive Attitudes',
      sourceAnchor: 'P.F. Strawson, "Freedom and Resentment" (1962)',
      stem: 'What central shift did P.F. Strawson introduce in "Freedom and Resentment" to defend moral responsibility against determinism?',
      options: [
        'He identified personal identity with hippocampal neurogenesis',
        'He proved that human brains violate the conservation of energy during moral choices',
        'He argued that resentment, gratitude, and forgiveness ("reactive attitudes") are constitutive features of interpersonal human relationships rather than theoretical hypotheses awaiting metaphysical proof of indeterminism',
        'He argued we should adopt an "objective attitude" toward every human being permanently',
      ],
      correctIndex: 2,
      correctExplanation:
        'P.F. Strawson (Galen\'s father!) argued that participant reactive attitudes (resentment, indignation, gratitude) are woven into interpersonal life; we suspend them only for local incapacity ("objective attitude" toward young children or severe psychosis), not because of a global metaphysical thesis like determinism.',
      teachingTakeaway: 'P.F. Strawson: responsibility is grounded inside lived interpersonal *reactive attitudes*, not external metaphysical absolution.',
      distractorAnalysis: {
        0: {
          trapName: 'Neuroscience Anachronism',
          whyTempting: '1962 vs. modern neuro.',
          refutation: 'Strawson\'s essay is pure ordinary-language / moral psychology.',
        },
        1: {
          trapName: 'Physics Violation Myth',
          whyTempting: 'Interactionist libertarianism faces energy worries.',
          refutation: 'Strawson makes zero appeals to physics.',
        },
        3: {
          trapName: 'Objective Attitude Reversal',
          whyTempting: 'Uses Strawson\'s exact phrase.',
          refutation: 'Strawson argues adopting a universal *objective attitude* is psychologically impossible and undesirable for human community.',
        },
      },
    },
    {
      id: 'mcq-03-057',
      number: 57,
      tier: 'Expert',
      subfield: 'self-personal-identity-agency',
      topic: 'Pereboom\'s Quarantine Model & Non-Desert Accountability',
      sourceAnchor: 'Derk Pereboom, Free Will, Agency, and Meaning in Life (2014)',
      stem: 'If Derk Pereboom\'s Hard Incompatibilism denies *basic desert* moral responsibility, how does his theory justify incapacitating dangerous violent offenders?',
      options: [
        'By appealing to retributive "eye-for-an-eye" cosmic justice',
        'By denying that violent crimes cause real harm',
        'By asserting that judges possess libertarian free will while criminals do not',
        'By analogy to *public-health quarantine*: just as we may restrict the liberty of a contagious Ebola carrier who is not morally blameworthy for catching the virus, society has a right of self-defense to detain dangerous offenders humanely while seeking rehabilitation',
      ],
      correctIndex: 3,
      correctExplanation:
        'Rejecting retributive basic desert, Pereboom adopts a forward-looking *quarantine / public-health model* of criminal justice: dangerous agents may be humanely incapacitated for self-protection and prevention, without vindictive punishment or moral blameworthiness.',
      teachingTakeaway: 'No basic desert ≠ no safety: treat dangerous offenders like infectious-disease carriers (humane quarantine + cure, never vengeance).',
      distractorAnalysis: {
        0: {
          trapName: 'Retributivist Contradiction',
          whyTempting: 'Standard criminal law relies on desert.',
          refutation: 'Basic-desert retribution is the exact thing hard incompatibilism rejects.',
        },
        1: {
          trapName: 'Harm Denial Absurdity',
          whyTempting: 'None.',
          refutation: 'Harm prevention is the explicit rationale for quarantine.',
        },
        2: {
          trapName: 'Asymmetric Free Will Error',
          whyTempting: 'Humorous contrast.',
          refutation: 'Hard incompatibilism denies basic desert equally for all humans.',
        },
      },
    },
    {
      id: 'mcq-03-058',
      number: 58,
      tier: 'Advanced',
      subfield: 'self-personal-identity-agency',
      topic: 'Compatibilist Replies to Manipulation (Hard-Line vs. Soft-Line)',
      sourceAnchor: 'Michael McKenna (2008); Alfred Mele (2006)',
      stem: 'In Michael McKenna\'s taxonomy, what distinguishes a **Hard-Line Reply** from a **Soft-Line Reply** to Pereboom\'s Four-Case Manipulation Argument?',
      options: [
        'A Soft-Line reply focuses on animalism, whereas a Hard-Line reply focuses on Locke',
        'Both replies deny that determinism is compatible with moral responsibility',
        'A Soft-Line reply claims Case 1 misses a subtle compatibilist condition (e.g., historicity/non-bypassing) that distinguishes Case 1 from Case 4; a Hard-Line reply bites the bullet and insists that *if* Case 1 truly satisfies all compatibilist agency criteria, Plum *is* responsible even in Case 1',
        'A Hard-Line reply endorses Pereboom\'s skepticism, whereas a Soft-Line reply endorses Cartesian dualism',
      ],
      correctIndex: 2,
      correctExplanation:
        'Compatibilists face two paths against manipulation cases: *Soft-Line* (Mele/Fischer-Ravizza: argue Case 1 secretly lacks historic ownership or non-bypassed value-acquisition present in Case 4) vs. *Hard-Line* (McKenna/Frankfurt: argue that once Plum genuinely deliberates from reasons and owns his values, *how* he was created doesn\'t erase responsibility in Case 1 either).',
      teachingTakeaway: 'Soft-Line = "Case 1 isn\'t like Case 4!"; Hard-Line = "If Case 1 really matches Case 4\'s agency, Plum IS responsible in Case 1 too!"',
      distractorAnalysis: {
        0: {
          trapName: 'Personal Identity Import',
          whyTempting: 'Appears in same subfield.',
          refutation: 'McKenna\'s distinction concerns manipulation arguments in free will, not animalism vs. Locke.',
        },
        1: {
          trapName: 'Incompatibilist Inversion',
          whyTempting: 'Flips camp.',
          refutation: 'Both replies defend *compatibilism*.',
        },
        3: {
          trapName: 'Skepticism Concession Error',
          whyTempting: 'Misreads "hard."',
          refutation: 'Both are *compatibilist* defenses against Pereboom.',
        },
      },
    },
    {
      id: 'mcq-03-059',
      number: 59,
      tier: 'Intermediate',
      subfield: 'self-personal-identity-agency',
      topic: 'Narrative Self-Constitution',
      sourceAnchor: 'Marya Schechtman, The Constitution of Selves (1996)',
      stem: 'How does Marya Schechtman\'s *Narrative Self-Constitution View* avoid the fission/transitivity traps of traditional neo-Lockean "reidentification" theories?',
      options: [
        'By switching from the *reidentification question* ("Is object X at t1 identical to Y at t2?") to the *characterization question* ("What actions, values, and experiences belong to a person\'s life story?")',
        'By proving that every human owns an unbreakable immaterial soul',
        'By claiming that numerical identity is determined strictly by fingerprint ridges',
        'By defending Galen Strawson\'s Episodic non-narrativity',
      ],
      correctIndex: 0,
      correctExplanation:
        'Schechtman argues the practical concerns we care about (moral responsibility, survival, self-interest, compensation) stem from *characterization*—integrating experiences into an intelligible, reality-constrained autobiographical narrative—rather than strict logical reidentification puzzles.',
      teachingTakeaway: 'Reidentification = strict "same entity?" puzzle; Characterization = "which experiences belong to *my* intelligible life story?"',
      distractorAnalysis: {
        1: {
          trapName: 'Soul Substance Error',
          whyTempting: 'Souls also preserve identity.',
          refutation: 'Schechtman rejects soul-substance theories.',
        },
        2: {
          trapName: 'Forensic Physicalism',
          whyTempting: 'Fingerprints identify bodies.',
          refutation: 'Schechtman emphasizes psychological narrative articulation, not dermatoglyphics.',
        },
        3: {
          trapName: 'Opponent Swap',
          whyTempting: 'Strawson and Schechtman debate directly.',
          refutation: 'Schechtman is Strawson\'s *chief target* in "Against Narrativity."',
        },
      },
    },
    {
      id: 'mcq-03-060',
      number: 60,
      tier: 'Expert',
      subfield: 'self-personal-identity-agency',
      topic: 'Watson\'s Platonic Critique of Frankfurt',
      sourceAnchor: 'Gary Watson, "Free Agency" (1975)',
      stem: 'What decisive objection did Gary Watson raise against Harry Frankfurt\'s appeal to higher-order volitions to define a person\'s "true self"?',
      options: [
        'Second-order desires require at least three hemispheres of cortex',
        'Why should a *second-order* desire carry special authority over a first-order desire—isn\'t a second-order desire just another desire unless grounded in the agent\'s *valuational system* (what the agent judges good)?',
        'Humans are incapable of having desires about their own desires',
        'Frankfurt\'s account forbids moral responsibility under indeterminism',
      ],
      correctIndex: 1,
      correctExplanation:
        'Watson pointed out the *authority problem*: simply moving up one rung on the desire ladder doesn\'t explain why second-order desires speak for the *agent* (you could have a perverse or compulsive second-order desire, triggering an infinite third-order regress). Watson instead separates the *valuational system* (reason-guided judgments of the good) from the *motivational system*.',
      teachingTakeaway: 'Watson\'s objection: going from 1st-order urge to 2nd-order urge doesn\'t confer authority unless anchored in *evaluative judgment*.',
      distractorAnalysis: {
        0: {
          trapName: 'Neuro-Absurdity',
          whyTempting: 'None.',
          refutation: 'Purely nonsensical.',
        },
        2: {
          trapName: 'Empirical Denial Error',
          whyTempting: 'Would undercut Frankfurt instantly.',
          refutation: 'Humans obviously reflect on their desires; Watson disputes their *normative authority*.',
        },
        3: {
          trapName: 'Indeterminism Error',
          whyTempting: 'Mixes incompatibilist complaints.',
          refutation: 'Watson targets internal *hierarchical structure*, not determinism vs. indeterminism.',
        },
      },
    },
  ],
};

export default mindConsciousnessQualiaSelf;
