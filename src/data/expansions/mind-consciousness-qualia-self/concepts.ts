import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'David Chalmers, "The Character of Consciousness" (2010) & Reality+ (2022)',
  'David Rosenthal, Consciousness and Mind (2005)',
  'Hakwan Lau, In Consciousness We Trust: The Cognitive Neuroscience of Subjective Experience (2022)',
  'Michael Graziano, Rethinking Consciousness: A Scientific Theory of Subjective Experience (2019)',
  'Adrien Doerig, Aaron Schurger & Michael Herzog, "Hard Criteria for Empirical Theories of Consciousness" (2019)',
  'Cogitate Consortium (Lucia Melloni, Liad Mudrik, Michael Pitts et al.), "Adversarial Testing of Global Neuronal Workspace and Integrated Information Theories of Consciousness" (2023/2025)',
  'Bernard Williams, "The Self and the Future" (1970)',
  'Galen Strawson, "The Impossibility of Moral Responsibility" (1994) & "Against Narrativity" (2004)',
  'Derk Pereboom, Living Without Free Will (2001) & Free Will, Agency, and Meaning in Life (2014)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'hard-problem-qualia',
    name: 'Phenomenal Consciousness, Qualia & Illusionism',
    summary:
      'Investigates why physical brain processing is accompanied by subjective "what-it-is-likeness" (Nagel), the epistemic Explanatory Gap (Levine), Chalmers\' Hard Problem and 2D Zombie Argument, Jackson\'s Knowledge Argument (Mary\'s Room) and its physicalist replies, Spectrum Inversion, Dennett\'s Quining Qualia and Heterophenomenology, and Keith Frankish\'s Illusionism.',
    coreTension:
      'Epistemic Gaps vs. Ontological Conclusions: Does our inability to deduce felt redness from neurobiology prove that non-physical qualia exist (Chalmers), reflect conceptually isolated physical concepts (Type-B), or expose an introspective user-illusion (Frankish)?',
    whyOftenOverlooked:
      'Students routinely confuse Levine\'s epistemic Explanatory Gap with Chalmers\' ontological Hard Problem, misread Nagel as a Cartesian dualist, or caricature Dennett and Frankish as claiming humans lack pain or inner mental life.',
    researchFrontierAndGaps:
      '2020–2026 debates center on Chalmers\' Meta-Problem of Consciousness, François Kammerer\'s "Illusion Problem" (explaining introspective *seeming* without presupposing phenomenology), predictive-processing accounts of quasi-phenomenal misrepresentation (Clark, Dołęga, Dewhurst), and experimental philosophy probing cross-cultural "problem intuitions."',
  },
  {
    id: 'theories-of-consciousness',
    name: 'Empirical & Philosophical Theories of Consciousness',
    summary:
      'Maps the architectural battleground among Ned Block\'s P- vs. A-consciousness and Overflow debate, Baars/Dehaene\'s Global Neuronal Workspace Theory (GNWT), Rosenthal/Lycan/Lau\'s Higher-Order and Perceptual Reality Monitoring theories, Graziano\'s Attention Schema Theory, and Tononi\'s Integrated Information Theory (IIT 4.0)—culminating in Doerig–Schurger\'s Unfolding Argument, the 2023 IIT open letter, and Cogitate adversarial tests.',
    coreTension:
      'Access/Prefrontal Functionalism vs. Intrinsic/Posterior Causal Structure: Is consciousness constituted by global cognitive broadcast or prefrontal reality-monitoring (GNWT, HOT/PRM, AST), or by maximally irreducible intrinsic cause-effect integration in posterior sensory cortex (IIT 4.0, Block)?',
    whyOftenOverlooked:
      'Competing theories often measure completely different constructs—cognitive reportability (A-consciousness) versus unaccessed sensory richness (P-consciousness)—causing empirical groups to talk past one another without pre-registered adversarial collaborations.',
    researchFrontierAndGaps:
      'Following Cogitate (2023/2025) showing sustained posterior content decoding without expected PFC offset ignition yet weak posterior synchrony, live 2024–2026 research tackles no-report paradigms, IIT 4.0 vs. GNWT 2.0 revisions, the Butlin–Long–Bengio AI consciousness indicators, and whether non-biological feedforward AI can ever be conscious.',
  },
  {
    id: 'self-personal-identity-agency',
    name: 'Personal Identity, the Self & Moral Agency',
    summary:
      'Examines what makes a person persist over time and act as a morally responsible agent: Locke\'s forensic consciousness criterion, Reid\'s and Butler\'s objections, Williams\' bodily/psychological framing puzzle, Parfit\'s Reductionism, Fission, and Relation R, Minimal Self (Zahavi) vs. Narrative/Episodic Self (Schechtman, Galen Strawson), Frankfurt\'s hierarchical mesh and FSCs, Strawson\'s Basic Argument, and Pereboom\'s Manipulation Argument.',
    coreTension:
      'Strict Identity & Deep Desert vs. Reductionist Continuity & Actual-Sequence Agency: Can numerical identity and ultimate *causa sui* moral desert survive scientific naturalism, or must we replace strict identity with graded Relation R and replace retributive desert with forward-looking quarantine/guidance control?',
    whyOftenOverlooked:
      'Learners routinely conflate psychological *connectedness* with *continuity*, mistake Episodic selfhood for amnesia, or think Frankfurt cases excuse agents rather than preserving moral responsibility without alternative possibilities.',
    researchFrontierAndGaps:
      '2020–2026 frontiers apply Parfitian fission and Branch-Line puzzles to brain-computer interfaces, whole-brain emulation, and persistent AI companions; test Zahavi\'s minimal *for-me-ness* against psychedelic ego-dissolution and meditation; and deploy manipulation arguments against algorithmic nudging and neuro-interventions.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Epiphenomenalism',
    transliteration: 'Greek epi ("upon") + phainomenon ("appearance")',
    tradition: 'Dualist Philosophy of Mind (T.H. Huxley, early F. Jackson)',
    meaning:
      'The thesis that physical brain events cause conscious qualia, while qualia themselves have zero downward causal efficacy on physical brain states or bodily behavior.',
    source: 'Frank Jackson, "Epiphenomenal Qualia" (1982)',
    contrastTerm: 'Interactionist Dualism',
    teachingCue: 'Like steam rising off a locomotive—produced by the engine, never turning the wheels.',
  },
  {
    term: 'Type-A / Type-B / Type-C / Type-F Taxonomy',
    transliteration: 'Chalmers\' Classification of Mind-Body Responses',
    tradition: 'Analytic Consciousness Studies',
    meaning:
      'Type-A denies an epistemic gap (analytic functionalism/illusionism); Type-B grants the epistemic gap while denying an ontological gap (PCS); Type-C hopes future physics closes the gap; Type-F places phenomenality at physics\' intrinsic base (Russellian monism).',
    source: 'David Chalmers, "Consciousness and Its Place in Nature" (2003)',
    contrastTerm: 'Type-D (Interactionist) & Type-E (Epiphenomenal) Dualism',
    teachingCue: 'Types A–C are materialist-friendly; Types D–E are dualist; Type-F is Russellian monism.',
  },
  {
    term: 'Primary vs. Secondary Intension',
    transliteration: '2D Modal Semantics (Epistemic vs. Metaphysical Evaluation)',
    tradition: 'Chalmers / Jackson Two-Dimensionalism',
    meaning:
      'Primary intension evaluates reference across worlds considered *as actual* (Water = watery liquid); Secondary intension evaluates reference across worlds considered *as counterfactual* given actual-world essence (Water = H2O).',
    source: 'David Chalmers, The Conscious Mind (1996)',
    contrastTerm: 'Rigid vs. Non-Rigid Designator',
    teachingCue: 'For H2O, primary ("watery stuff") ≠ secondary (H2O). For Pain, Chalmers claims both = felt hurt.',
  },
  {
    term: 'Heterophenomenology',
    transliteration: 'Greek heteros ("other") + phenomenology',
    tradition: 'Dennettian Cognitive Science',
    meaning:
      'A neutral third-person scientific method that converts a subject\'s sincere introspective reports into a "text" representing how things *seem* to the subject, without committing to intrinsic qualia.',
    source: 'Daniel Dennett, Consciousness Explained (1991)',
    contrastTerm: 'Autophenomenology / First-Person Realism',
    teachingCue: 'Respects the believer\'s report as true *about their beliefs*, remaining agnostic on inner mental paint.',
  },
  {
    term: 'Quasi-Phenomenal Property',
    transliteration: 'Physical trigger of phenomenal illusion',
    tradition: 'Illusionism (Keith Frankish)',
    meaning:
      'A real, non-phenomenal physical/functional disposition of sensory states (e.g., pain-avoidance neural profiles) that introspection misrepresents as a simple, intrinsic phenomenal quale.',
    source: 'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016)',
    contrastTerm: 'Intrinsic Quale',
    teachingCue: 'Explains why stubbing your toe really hurts *without* non-physical qualia.',
  },
  {
    term: 'Meta-Problem of Consciousness',
    transliteration: 'Why we think consciousness is hard',
    tradition: 'Chalmers / Experimental & Theoretical Philosophy',
    meaning:
      'The empirical-cognitive problem of explaining why intelligent physical systems form "problem intuitions" and insist phenomenal consciousness resists physical explanation.',
    source: 'David Chalmers, "The Meta-Problem of Consciousness" (2018)',
    contrastTerm: 'The Hard Problem',
    teachingCue: 'The Hard Problem asks why qualia exist; the Meta-Problem asks why our mouths say they\'re mysterious.',
  },
  {
    term: 'Global Ignition',
    transliteration: 'Nonlinear threshold-crossing broadcast',
    tradition: 'Global Neuronal Workspace Theory (GNWT)',
    meaning:
      'An all-or-nothing recurrent amplification ~250–300 ms post-stimulus across long-range fronto-parietal pyramidal axons, making sensory content globally available to executive systems.',
    source: 'Stanislas Dehaene & Jean-Pierre Changeux (2011)',
    contrastTerm: 'Local Feedforward Sweep',
    teachingCue: 'Below threshold = rapid subliminal decay; above threshold = sudden brain-wide avalanche.',
  },
  {
    term: 'Overflow (Iconic Memory)',
    transliteration: 'P-Richness > A-Capacity',
    tradition: 'Block vs. Phillips/Kouider Debate',
    meaning:
      'The hypothesis that phenomenal visual experience briefly represents more specific items (e.g., all 12 Sperling letters) than working memory and executive access (~4 items) can simultaneously report.',
    source: 'Ned Block, Behavioral and Brain Sciences 30 (2007)',
    contrastTerm: 'Generic/Fragmentary Phenomenology (Phillips)',
    teachingCue: 'Sperling\'s post-cue picks any row cleanly, suggesting all rows were seen before the cue narrowed access.',
  },
  {
    term: 'Transitivity Principle (HOT)',
    transliteration: 'Conscious state = state one is aware of',
    tradition: 'Higher-Order Thought Theory',
    meaning:
      'David Rosenthal\'s axiom that a mental state is conscious only if its subject is non-inferentially aware of being in that state via a higher-order representation.',
    source: 'David Rosenthal, Consciousness and Mind (2005)',
    contrastTerm: 'First-Order Representationalism (Dretske/Tye)',
    teachingCue: 'A mental state you are totally unaware of having is, by definition, unconscious.',
  },
  {
    term: 'Attention Schema',
    transliteration: 'Internal control model of attention',
    tradition: 'Attention Schema Theory (Graziano)',
    meaning:
      'A simplified, predictive neural representation of the brain\'s own attentional state, built to regulate focus and attribute awareness to self and others—experienced introspectively as ethereal consciousness.',
    source: 'Michael Graziano, Rethinking Consciousness (2019)',
    contrastTerm: 'Body Schema (analogous arm model)',
    teachingCue: 'Just as the body schema models the arm, the attention schema models attention.',
  },
  {
    term: 'Posterior Hot Zone',
    transliteration: 'Temporo-parieto-occipital sensory cortex',
    tradition: 'IIT & Posterior NCC Research',
    meaning:
      'A grid-like posterior cortical region (parietal, occipital, posterior temporal) hypothesized by IIT and Koch/Boly to harbor the primary neural substrate of phenomenal content.',
    source: 'Boly, Massimini, Tononi, Koch et al. (2017); Cogitate (2023)',
    contrastTerm: 'Prefrontal-Parietal Workspace (GNWT)',
    teachingCue: 'IIT bets on posterior grid-like connectivity; GNWT/HOT bet on prefrontal broadcast/monitoring.',
  },
  {
    term: 'Unfolding (Feedforward Twin)',
    transliteration: 'Recurrent-to-Feedforward Equivalence',
    tradition: 'Doerig–Schurger–Herzog (2019)',
    meaning:
      'Replacing a recurrent neural network over T time steps with an unrolled T-layer feedforward network computing the identical input-output function while having Φ = 0 under IIT.',
    source: 'Doerig, Schurger & Herzog, Cognitive Neuropsychology (2019)',
    contrastTerm: 'Substrate-Dependent Causal Structure',
    teachingCue: 'Same I/O behavior, zero recurrence → forces IIT into falsification or untestability.',
  },
  {
    term: 'Perturbational Complexity Index (PCI)',
    transliteration: 'TMS-EEG Lempel-Ziv complexity',
    tradition: 'Clinical Consciousness Neuroscience',
    meaning:
      'An objective bedside index quantifying the algorithmic complexity of cortical EEG echoes following a direct magnetic (TMS) pulse, distinguishing conscious from unconscious brains independent of motor response.',
    source: 'Casali, Massimini, Tononi et al., Science Translational Medicine (2013)',
    contrastTerm: 'Behavioral Glasgow Coma Scale',
    teachingCue: 'High PCI = widespread + differentiated echo (awake, REM, locked-in); low PCI = local or flat echo (NREM, propofol).',
  },
  {
    term: 'Quasi-Memory (q-memory)',
    transliteration: 'Non-identity-presupposing memory impression',
    tradition: 'Neo-Lockean Personal Identity (Shoemaker/Parfit)',
    meaning:
      'An accurate, first-person-like seeming memory causally inherited from *some* past experience without stipulating that the past experiencer is numerically identical to the current rememberer.',
    source: 'Sydney Shoemaker (1970); Derek Parfit (1984)',
    contrastTerm: 'Strict Veridical Memory',
    teachingCue: 'Breaks Butler\'s circularity objection and lets fissioned branches "q-remember" the shared trunk.',
  },
  {
    term: 'Animalism',
    transliteration: 'Biological Organism Persistence Criterion',
    tradition: 'Metaphysics of Personal Identity (Eric Olson)',
    meaning:
      'The view that human persons are essentially biological animals whose persistence depends on metabolic organismic continuity rather than psychological continuity; "person" is a temporary phase.',
    source: 'Eric Olson, The Human Animal (1997)',
    contrastTerm: 'Neo-Lockean Psychological Continuity',
    teachingCue: 'If your cerebrum moves to a new vat, Animalism says *you* stayed behind in the vegetative skull.',
  },
  {
    term: 'For-Me-Ness (Ipseity)',
    transliteration: 'Pre-reflective mineness of experience',
    tradition: 'Phenomenological Minimal Self (Zahavi, Parnas)',
    meaning:
      'The pre-reflective, built-in first-personal mode of presentation characterizing every conscious episode as *mine*, prior to introspective reflection or autobiographical storytelling.',
    source: 'Dan Zahavi, Subjectivity and Selfhood (2005)',
    contrastTerm: 'Narrative Self (Schechtman)',
    teachingCue: 'You don\'t need to think "I am in pain" to feel pain *as yours* from the inside.',
  },
  {
    term: 'Episodic vs. Diachronic Self',
    transliteration: 'Short-span vs. Extended-span self-experience',
    tradition: 'Galen Strawson\'s Moral Psychology',
    meaning:
      'Diachronics naturally experience themselves as persisting across a long past and future; Episodics remember facts about their past and plan ahead without feeling that *I* (the inner self) am that past or future person.',
    source: 'Galen Strawson, "Against Narrativity" (2004)',
    contrastTerm: 'Narrative Self-Constitution (Schechtman)',
    teachingCue: 'Episodics aren\'t amnesiacs—they recall their biographies without feeling existential identification with past-self.',
  },
  {
    term: 'Principle of Alternative Possibilities (PAP)',
    transliteration: 'Responsibility requires ability to do otherwise',
    tradition: 'Free Will & Moral Responsibility',
    meaning:
      'The classical principle stating that a person is morally responsible for what she has done only if she could have done otherwise—targeted directly by Frankfurt-style counterexamples.',
    source: 'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969)',
    contrastTerm: 'Actual-Sequence Ownership / Guidance Control',
    teachingCue: 'Frankfurt separates "could have done otherwise" (leeway) from "caused it on one\'s own" (actual sequence).',
  },
  {
    term: 'Basic Desert vs. Forward-Looking Responsibility',
    transliteration: 'Backward-looking praise/blame vs. consequential reform',
    tradition: 'Hard Incompatibilism (Derk Pereboom)',
    meaning:
      'Basic desert is the claim that an agent deserves blame or praise *solely* because she knowingly acted rightly or wrongly, independent of consequential benefits like deterrence or moral education.',
    source: 'Derk Pereboom, Free Will, Agency, and Meaning in Life (2014)',
    contrastTerm: 'Quarantine / Deterrence Justification',
    teachingCue: 'Pereboom rejects *basic desert* while keeping forward-looking moral protest and humane quarantine.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // -------- SUBFIELD 1: HARD PROBLEM & QUALIA (9 added + 2 base = 11) --------
  {
    id: 'qualia',
    name: 'Qualia (Intrinsic Phenomenal Properties)',
    tier: 'Basic',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: Close your eyes and recall the sharp tang of biting a fresh lemon versus the dull ache of a bruised shin. That raw, unmistakable "feel" inside your awareness is what philosophers call qualia.',
    definition:
      'The intrinsic, qualitative, subjective properties of conscious mental states ("raw feels")—characterized by traditional proponents (and targeted by Dennett) as ineffable, intrinsic, private, and directly apprehensible.',
    intuitiveAnalogy:
      'The taste of cinnamon itself—impossible to convey fully in chemical formulas to someone who has never tasted any spice.',
    mechanism:
      'Qualia theorists treat qualitative character as distinct from causal/functional role (e.g., pain\'s felt hurtfulness vs. its disposition to make you wince or say "ouch"), generating puzzles about inverted or absent qualia.',
    nuanceAndEdgeCases:
      'Use the term carefully: broad usage means simply "phenomenal character" (which even physicalists like Tye or Papineau may accept); narrow "Dennett-target" usage means *non-relational, infallible mental paint*, which representationalists and illusionists reject.',
    argueAndTeachPlaybook:
      'Always clarify whether you mean *weak qualia* (experience has subjective feel) or *strong qualia* (intrinsic, non-representational, private properties). Most contemporary battles target strong qualia.',
    researchFrontierGap:
      'Structuralist approaches (e.g., quality-space geometry by Austen Clark, Rosenthal, and 2020s structural-phenomenology mathematical models) ask whether all qualia can be individuated purely relationally within similarity spaces.',
    linkedConceptIds: ['what-it-is-like', 'quining-qualia-heterophenomenology', 'inverted-and-absent-qualia'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'mind-intentionality-representation'],
    primarySource: 'C.I. Lewis, Mind and the World-Order (1929); Daniel Dennett, "Quining Qualia" (1988)',
    recallAnchor: 'Strong qualia = I-I-P-D (Ineffable, Intrinsic, Private, Directly known).',
  },
  {
    id: 'easy-vs-hard-problem',
    name: 'Easy Problems vs. the Hard Problem',
    tier: 'Basic',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: Explaining how a brain tracks a moving ball, stores it in memory, and moves your hand to catch it is mechanically tough, yet we know what an answer looks like. Explaining why *all that wiring feels like seeing a red ball from inside* is a totally different kind of mystery.',
    definition:
      'David Chalmers\' distinction between "Easy Problems" (explaining cognitive functions like discrimination, reportability, and attention control via neural/computational mechanisms) and the "Hard Problem" (explaining why physical processing gives rise to subjective experience at all).',
    intuitiveAnalogy:
      'Mapping every gear, spring, and escapement in a Swiss watch explains how it keeps time ("easy"), yet doesn\'t explain why the watch would suddenly start *experiencing* the passage of Tuesday.',
    mechanism:
      'Functional explanation works by decomposing a capacity into causal roles performed by physical parts. Because Chalmers argues phenomenal experience is not exhausted by functional roles, even a complete functional-mechanistic blueprint leaves the question "why is all this accompanied by experience?" untouched.',
    nuanceAndEdgeCases:
      '"Easy" does not mean trivial in neuroscience—mapping global workspace dynamics may take decades! Rather, it means conceptually *tractable* via standard structural-functional methods. Type-A physicalists (Dennett, Frankish) deny any leftover Hard Problem once all Easy Problems (including the Meta-Problem) are solved.',
    argueAndTeachPlaybook:
      'If someone replies "Look, we found V4 neurons for color!", answer: "That solves an Easy Problem of color discrimination; the Hard Problem asks why V4 + PFC firing feels like *this* rather than happening in the dark."',
    researchFrontierGap:
      'Adversarial collaborations (Cogitate) test neural correlates (Easy/Real-Problem mechanisms), leaving philosophers divided over whether solving Anil Seth\'s "Real Problem" dissolves or merely frames the Hard Problem.',
    linkedConceptIds: ['what-it-is-like', 'explanatory-gap', 'illusion-problem-meta-problem'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'ai-foundation-interpretability'],
    primarySource: 'David Chalmers, "Facing Up to the Problem of Consciousness", JCS 2 (1995)',
    recallAnchor: 'Easy = structural/functional mechanisms; Hard = why mechanisms aren\'t experienced "in the dark."',
  },
  {
    id: 'explanatory-gap',
    name: 'Levine\'s Explanatory Gap',
    tier: 'Intermediate',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: Once chemists tell you water is H2O and explain hydrogen bonding, it makes total sense why water boils at 100°C and wets things. When neuroscientists tell you pain is C-fiber firing, it still feels arbitrary why *that* neural firing hurts instead of tickling.',
    definition:
      'Joseph Levine\'s observation that psycho-physical identity statements ("pain = C-fiber firing") fail to deliver the deductive, constitutive intelligibility characteristic of standard scientific reductions like "heat = mean molecular kinetic energy."',
    intuitiveAnalogy:
      'Knowing every electrical schematic of an amplifier yet still feeling puzzled why a specific voltage waveform produces the *warmth* of a cello note rather than a visual flash.',
    mechanism:
      'In standard reductions, once we fix the functional causal role (what makes water boil/freeze), microphysics explains *how* H2O performs that role with zero remainder. Because pain\'s essence includes its felt quality—not merely tissue-damage avoidance—microphysics explains the avoidance reflex without making the hurtfulness intelligible.',
    nuanceAndEdgeCases:
      'Crucially, Levine himself distinguishes an *epistemic* explanatory gap from an *ontological* metaphysical gap: brute identities might still hold in nature even if human concepts leave them opaque.',
    argueAndTeachPlaybook:
      'Use the Water = H2O vs. Pain = C-fibers side-by-side table: in water, macro-behavior flows transparently from micro-structure; in pain, behavioral avoidance flows from C-fibers, but *felt hurt* seems left dangling.',
    researchFrontierGap:
      'Recent work connects the Explanatory Gap to *cognitive opacity* of phenomenal concepts (Balog, Diaz) and tests whether neuro-computational models (predictive coding) narrow or merely relocate the gap.',
    linkedConceptIds: ['easy-vs-hard-problem', 'phenomenal-concept-strategy', 'philosophical-zombies-2d'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'neuro-reduction-mechanisms'],
    primarySource: 'Joseph Levine, "Materialism and Qualia: The Explanatory Gap", Pacific Philosophical Quarterly 64 (1983)',
    recallAnchor: 'H2O transparently explains boiling; C-fibers leave "why this feel?" opaque.',
  },
  {
    id: 'phenomenal-concept-strategy',
    name: 'Phenomenal Concept Strategy (Type-B Physicalism)',
    tier: 'Advanced',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: How can two different words pick out the exact same thing yet feel completely disconnected? You can think about H2O in chemistry class and "this wet stuff in my glass" at dinner without noticing they\'re identical—Type-B physicalists say phenomenal concepts work even more privately.',
    definition:
      'The Type-B physicalist defense (Loar, Papineau, Balog) explaining why zombies are conceivable and Mary learns something new without positing non-physical properties: phenomenal concepts refer to ordinary physical brain states via a special, conceptually isolated, quotational/recognitional architecture.',
    intuitiveAnalogy:
      'A camera storing an internal JPEG sample of a sunset vs. a physics textbook printing the photon wavelength spectrum: both represent the same light, yet neither file format translates directly into the other\'s syntax.',
    mechanism:
      'Scientific concepts describe properties *relationally* via causal roles; phenomenal concepts operate *quotationally* or *indexically* (embedding a token of the experience itself as its own mode of presentation). Because phenomenal concepts share no a priori inferential bridges with neuroscientific concepts, a zombie remains conceivable even though consciousness is metaphysically identical to brain activity.',
    nuanceAndEdgeCases:
      'Chalmers\' "Master Argument" against Type-B physicalism challenges PCS: either the psychological mechanism explaining *why we possess* phenomenal concepts is itself physically explainable (making it conceivable in a zombie—which contradicts the claim that genuine phenomenal concepts require real qualia!) or it isn\'t physically explainable (conceding anti-physicalism!).',
    argueAndTeachPlaybook:
      'Present PCS as the sharpest physicalist reply to Zombies and Mary, then drop Chalmers\' Master Argument horn: "If a zombie shares your brain\'s conceptual wiring, doesn\'t the zombie also deploy phenomenal concepts—breaking your explanation?"',
    researchFrontierGap:
      'Balog (2012, 2020) and Goff/Chalmers continue debating whether constitutional/quotational phenomenal concepts escape Chalmers\' Master Argument by building actual physical phenomenal states *inside* the concept token itself.',
    linkedConceptIds: ['marys-room-knowledge-argument', 'philosophical-zombies-2d', 'illusionism-quasi-phenomenal'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'mind-intentionality-representation'],
    primarySource: 'Brian Loar (1990); David Papineau (2002); Katalin Balog (2012); David Chalmers (2007)',
    recallAnchor: 'One physical property, two conceptually isolated modes (quotational phenomenal vs. structural scientific).',
  },
  {
    id: 'philosophical-zombies-2d',
    name: 'Two-Dimensional Zombie Conceivability Argument',
    tier: 'Advanced',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: Can you coherently imagine an atom-for-atom twin of yourself who walks, talks, and says "ouch," yet has complete inner darkness? Chalmers uses two-dimensional logic to argue that if such a "zombie" is ideally conceivable, it is metaphysically possible—and physicalism is false.',
    definition:
      'David Chalmers\' modal anti-physicalist argument combining ideal positive conceivability of microphysical duplicates lacking consciousness (P ∧ ¬Q) with 2D semantic evaluation to conclude physicalism fails to necessitate consciousness.',
    intuitiveAnalogy:
      'If a blueprint of a bridge contains every steel beam and bolt, yet you can coherently conceive the exact blueprint existing without a mysterious ghostly chime, then either the chime isn\'t necessitated by the steel—or your blueprint wasn\'t enough.',
    mechanism:
      '1. P ∧ ¬Q (complete physical truth + no consciousness) is ideally conceivable. 2. By 2D semantics, ideal 1-conceivability entails 1-possibility (a world considered as actual verifies P ∧ ¬Q). 3. Because physical terms and phenomenal terms have coinciding primary/secondary intensions (or physical primary intensions capture physical structural essence and pain\'s feel IS pain\'s essence), 1-possibility entails 2-possibility (metaphysical possibility)—refuting physicalism.',
    nuanceAndEdgeCases:
      'Chalmers stresses *ideal* conceivability (surviving ideal rational reflection, unlike false mathematical claims like Goldbach\'s conjecture being false) and rejects Kripkean "water ≠ H2O" analogies because "watery stuff" can come apart from H2O in XYZ worlds, whereas "what feels like pain" cannot come apart from pain.',
    argueAndTeachPlaybook:
      'Show why physicalists have only three exits: (A) deny zombies are ideally conceivable (Type-A/Dennett), (B) deny conceivability entails possibility even with coinciding intensions (Type-B/brute necessity), or (F) argue P omits intrinsic categorical natures (Russellian monism).',
    researchFrontierGap:
      'Recent modal epistemology (Yablo, Kung, Berto) disputes whether positive imagination reliably tracks metaphysical possibility when phenomenal concepts lack structural transparency.',
    linkedConceptIds: ['explanatory-gap', 'phenomenal-concept-strategy', 'marys-room-knowledge-argument'],
    linkedSuiteIds: ['mind-metaphysics-dualism'],
    primarySource: 'David Chalmers, The Conscious Mind (1996); "The Two-Dimensional Argument Against Materialism" (2010)',
    recallAnchor: 'Ideal conceivability of P ∧ ¬Q + 2D coincidence of pain\'s intensions → metaphysical possibility → physicalism false.',
  },
  {
    id: 'inverted-and-absent-qualia',
    name: 'Inverted Spectrum, Inverted Earth & Fading/Dancing Qualia',
    tier: 'Intermediate',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: How do you know that what you see when looking at a strawberry isn\'t what your friend sees when looking at grass—even though you both call strawberries "red"? And what happens if you replace neurons one by one with identical silicon chips?',
    definition:
      'A family of thought experiments testing whether phenomenal character supervenes strictly on functional organization (Organizational Invariance) or can vary/vanish independently of behavior and external content.',
    intuitiveAnalogy:
      'Swapping the red and green paint cartridges inside a factory printer while keeping every wiring diagram and barcode label identical.',
    mechanism:
      'Locke and Shoemaker use *Inverted Spectrum* to challenge behavioral/functional identity; Block uses *Inverted Earth* (inverting lenses + color-inverted world) to dissociate unchanging internal qualia from externalist representational content; Chalmers uses *Fading/Dancing Qualia* (gradual or rapid silicon replacement) to argue *for* functional invariance by showing qualia inversion without report change would force absurd experiential incoherence.',
    nuanceAndEdgeCases:
      'Empirical color science (C.L. Hardin) notes asymmetric human color space (e.g., more discriminable hues between red-blue than yellow-green, and unique hues) makes simple red-green spectrum inversion neurobiologically detectable via asymmetry—though subtle structural symmetries could survive.',
    argueAndTeachPlaybook:
      'Keep the three puzzles cleanly separated: Inverted Spectrum targets *functionalism*; Inverted Earth targets *externalist representationalism*; Fading/Dancing Qualia *defends* organizational invariance.',
    researchFrontierGap:
      'Computational color-space geometry and representational similarity analysis (RSA) in fMRI test whether inter-individual neural manifolds preserve relational color geometry (Kawakita, Tsuchiya et al., 2023–2025).',
    linkedConceptIds: ['qualia', 'philosophical-zombies-2d', 'first-order-representationalism'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundation-interpretability'],
    primarySource: 'Sydney Shoemaker (1982); Ned Block (1990); David Chalmers (1995)',
    recallAnchor: 'Spectrum = anti-functionalist; Inverted Earth = anti-externalist; Dancing Qualia = pro-organizational-invariance.',
  },
  {
    id: 'quining-qualia-heterophenomenology',
    name: 'Quining Qualia & Heterophenomenology',
    tier: 'Advanced',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: When people insist they have private inner "qualia" beyond all brain mechanisms, Daniel Dennett says those intuitions collapse when tested—and proposes studying consciousness just like an anthropologist recording a tribe\'s beliefs about their gods, without taking those gods literally.',
    definition:
      'Daniel Dennett\'s two-part deflationary program: (1) dismantling intrinsic, ineffable, private, directly knowable qualia ("quining") via intuition pumps like Chase & Sanborn, and (2) replacing first-person infallibility with third-person *heterophenomenology*.',
    intuitiveAnalogy:
      'Reading Sherlock Holmes stories to catalogue everything true *in the fictional world* of Baker Street, then explaining why Conan Doyle wrote those words—without assuming Sherlock actually lived in London.',
    mechanism:
      'Chase and Sanborn disagree about whether their coffee taste qualia stayed fixed while preferences changed or vice versa; Dennett shows neither introspection nor neural science can settle a difference beyond reactive dispositions. Heterophenomenology then grants subjects authority over *how things seem to them* (their heterophenomenological text) and explains why their cognitive systems produce those reports.',
    nuanceAndEdgeCases:
      'Critics (Chalmers, Block) charge that heterophenomenology only explains *reports and beliefs*, subtly begging the question against real phenomenology ("You explained the text, not the experience!"). Dennett counters that claiming an unreportable remainder beyond all behavioral/cognitive dispositions is unscientific dogma.',
    argueAndTeachPlaybook:
      'Explain clearly that Dennett does NOT tell subjects "you aren\'t having an experience"—he asks: "Once we explain every discrimination, memory, pain-behavior, and sincere belief that it feels awful, what *extra* non-functional jelly are you demanding?"',
    researchFrontierGap:
      'Heterophenomenology strongly informs 2020s neurophenomenology and LLM self-report skepticism, raising debate over how much authority AI or clinical self-reports deserve without architectural verification.',
    linkedConceptIds: ['qualia', 'illusionism-quasi-phenomenal', 'illusion-problem-meta-problem'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'ai-foundations-semantics'],
    primarySource: 'Daniel Dennett, "Quining Qualia" (1988); Consciousness Explained (1991)',
    recallAnchor: 'Chase & Sanborn expose vacuous qualia; heterophenomenology treats reports as sincere beliefs to explain.',
  },
  {
    id: 'illusionism-quasi-phenomenal',
    name: 'Illusionism & Quasi-Phenomenal Properties',
    tier: 'Expert',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: Think of icons on your laptop screen. Dragging a blue folder to the trash feels simple and real—yet there is no tiny paper folder inside the silicon. Keith Frankish argues "qualia" are your brain\'s user-friendly desktop icons for messy neural processes.',
    definition:
      'Keith Frankish\'s radical physicalist theory (building on Dennett, Humphrey, and Graziano) holding that phenomenal consciousness (strong intrinsic qualia) does not exist; instead, introspection constructs a biologically useful illusion by misrepresenting physical *quasi-phenomenal* properties.',
    intuitiveAnalogy:
      'A magician\'s seamless sawing-a-person-in-half illusion or a computer GUI desktop: real physical machinery operates underneath, producing a simplified, misleading surface representation.',
    mechanism:
      'Sensory states have complex, non-phenomenal physical dispositions (*quasi-phenomenal properties*—triggering urgency, valence, discrimination, and attentional capture). An internal introspective monitoring system (like Graziano\'s attention schema) tracks these reactions coarsely and labels them as simple, intrinsic, non-physical "feels"—generating the Hard Problem intuition.',
    nuanceAndEdgeCases:
      'Frankish distinguishes *strong illusionism* (no phenomenal properties exist at all) from *weak illusionism* (phenomenal properties exist, though introspection misrepresents *some* features like simplicity or non-physicality). Weak illusionism collapses toward Type-B physicalism; Frankish defends strong illusionism.',
    argueAndTeachPlaybook:
      'When someone says "Pain can\'t be an illusion—if it *seems* to hurt, it hurts!", distinguish: (a) *quasi-phenomenal distress* (real physical harm-avoidance + affective disruption) from (b) *intrinsic non-physical pain-qualia* (the illusory reification).',
    researchFrontierGap:
      'Active 2020–2026 debates (Frankish, Kammerer, Goff, Schwitzgebel, Graziano, Dołęga) investigate exactly which predictive-processing or metacognitive architectures produce the illusion of simplicity and ineffability.',
    linkedConceptIds: ['quining-qualia-heterophenomenology', 'illusion-problem-meta-problem', 'attention-schema-theory'],
    linkedSuiteIds: ['neuro-self-psychiatry', 'ai-foundation-interpretability'],
    primarySource: 'Keith Frankish, "Illusionism as a Theory of Consciousness", JCS 23 (2016)',
    recallAnchor: 'No intrinsic qualia; introspection caricatures real physical quasi-phenomenal states as "raw feels."',
  },
  {
    id: 'illusion-problem-meta-problem',
    name: 'The Illusion Problem & Meta-Problem of Consciousness',
    tier: 'Expert',
    subfield: 'hard-problem-qualia',
    plainEnglishIntro:
      'Start Here: Calling consciousness an "illusion" solves one puzzle and creates another: normally, an optical illusion happens *inside* conscious experience. If consciousness itself is the illusion, what does "seeming conscious" even mean?',
    definition:
      'Two interlocking frontier challenges: Chalmers\' *Meta-Problem* (explaining functionally why physical systems form Hard-Problem beliefs) and François Kammerer\'s *Illusion Problem* (explaining how introspective states can *seem* phenomenally rich without smuggling phenomenal consciousness back in).',
    intuitiveAnalogy:
      'Explaining why a movie screen shows a phantom ghost using projector optics works because there is a real viewer seeing the screen; explaining how the *viewer\'s seeing itself* is a ghost requires explaining "seeming" without a viewer.',
    mechanism:
      'Kammerer argues human intuitive psychology enforces a "phenomenal concept" rule: if it *seems* you are in phenomenal pain, you *are* in phenomenal pain. Therefore, illusionists must explain not merely *false beliefs* ("I have qualia"), but the fierce, undeniable *appearance* of qualia—using cognitive/theoretical-epistemic illusions (like "theoretical-cognitive illusions" rather than perceptual ones).',
    nuanceAndEdgeCases:
      'Chalmers uses the Meta-Problem as a neutrality check: if a purely functional mechanism completely explains why we say "consciousness is non-physical" *without mentioning real qualia*, it provides a debunking genealogy—unless realists show phenomenal acquaintance itself enters the causal chain of report.',
    argueAndTeachPlaybook:
      'Pair Chalmers (2018) with Kammerer (2021): Chalmers sets up the Meta-Problem trap for realists (debunking challenge); Kammerer sets up the Illusion Problem trap for illusionists (explain *seeming* non-phenomenally).',
    researchFrontierGap:
      '2022–2026 papers by Kammerer, Frankish, Niikawa, and Schwitzgebel explore cognitive-architecture models of "non-phenomenal seeming" and experimental tests of whether training in illusionism diminishes problem intuitions.',
    linkedConceptIds: ['illusionism-quasi-phenomenal', 'easy-vs-hard-problem', 'phenomenal-concept-strategy'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'cogsci-architecture-concepts'],
    primarySource: 'David Chalmers, "The Meta-Problem of Consciousness" (2018); François Kammerer, "The Illusion Problem" (2021)',
    recallAnchor: 'Meta-Problem = why we *claim* qualia are mysterious; Illusion Problem = how qualia *seem* real if they aren\'t.',
  },

  // -------- SUBFIELD 2: THEORIES OF CONSCIOUSNESS (9 added + 2 base = 11) --------
  {
    id: 'phenomenal-overflow-sperling',
    name: 'Phenomenal Overflow Debate (Sperling Paradigm)',
    tier: 'Intermediate',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: Glance at a grid of 12 letters for a split second. You feel like you saw all 12 letters clearly, yet when asked, you can only name 4. Did you genuinely experience all 12 before your memory choked (Overflow), or did you only vaguely see "letter-like shapes"?',
    definition:
      'Ned Block\'s thesis that phenomenal consciousness (P) has higher informational capacity than cognitive access / working memory (A), supported by Sperling partial-report arrays—contested by Phillips, Kouider, and Cohen & Dennett.',
    intuitiveAnalogy:
      'A high-resolution camera sensor capturing an entire page for a millisecond while a narrow USB cable can only upload four words to the hard drive before the sensor buffer fades.',
    mechanism:
      'In Sperling (1960), a 3x4 letter matrix flashes for 50 ms. In whole-report, subjects recall ~4 items; when an *after-the-fact* auditory tone cues one row, subjects recall ~3–4 items from *whichever* row is cued. Block infers all 12 specific letter identities resided in high-capacity P-consciousness prior to selective A-bottlenecking.',
    nuanceAndEdgeCases:
      'Ian Phillips (2011) and Sid Kouider (2010) respond that pre-cue phenomenology is *generic/determinable* ("black letter-like characters on white") rather than specific ("Q, R, M"), or that iconic memory is unconscious until attention amplifies the cued row; Cohen & Dennett (2011) argue unaccessed phenomenology is empirically unverifiable in principle.',
    argueAndTeachPlaybook:
      'Ask students: "In Sperling, how could a post-stimulus tone raise recall for *any* cued row unless the row information survived briefly?" Then pivot: "Does surviving in sensory *iconic memory* prove *phenomenal* experience, or merely unconscious retinal/V1 persistence?"',
    researchFrontierGap:
      '2020–2025 ensemble-perception and change-blindness studies test whether peripheral richness reflects statistical summary representations (gist) rather than detailed unaccessed qualia.',
    linkedConceptIds: ['p-vs-a-consciousness', 'global-neuronal-workspace', 'cogitate-adversarial-collaboration'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'neuro-consciousness-agency'],
    primarySource: 'Ned Block, BBS 30 (2007); Ian Phillips, Analysis (2011); Sid Kouider et al., TiCS (2010)',
    recallAnchor: 'Whole report = 4; post-cued row = 3–4 of any row → P overflows A vs. generic/unconscious trace.',
  },
  {
    id: 'global-neuronal-workspace',
    name: 'Global Neuronal Workspace Theory (GNWT)',
    tier: 'Intermediate',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: Imagine dozens of specialized workers inside a company (eyes, ears, memory, speech) shouting locally in separate rooms. Something becomes "conscious" only when it gets projected onto the company\'s main jumbotron so every department can act on it.',
    definition:
      'Bernard Baars\' cognitive Global Workspace model scaled into neural architecture by Stanislas Dehaene and Jean-Pierre Changeux: conscious access occurs when sensory content crosses an attentional threshold, triggering nonlinear fronto-parietal *global ignition* and brain-wide broadcast.',
    intuitiveAnalogy:
      'A central theater stage illuminated by an attentional spotlight, broadcasting to a silent audience of specialized unconscious cortical processors.',
    mechanism:
      'Early sensory processing (<200 ms) is local and feedforward. When amplified by top-down attention, long-range layer II/III pyramidal neurons linking dorsolateral prefrontal, anterior cingulate, and posterior parietal cortices enter recurrent reverberation ("ignition" ~250–300 ms, P3b), stabilizing information for verbal report, working memory, and deliberate action.',
    nuanceAndEdgeCases:
      'GNWT explicitly targets *conscious access* (A-consciousness), treating unbroadcast phenomenology as nonexistent or unscientific. No-report experiments showing P3b vanishes without task reporting forced GNWT defenders (Mashour, Dehaene 2020) to distinguish P3b task-effects from intrinsic prefrontal ignition.',
    argueAndTeachPlaybook:
      'Contrast GNWT\'s *all-or-nothing* bifurcation (sudden ignition threshold) against gradual/graded sensory theories, and note its clear predictions for Cogitate: onset AND offset prefrontal ignition.',
    researchFrontierGap:
      'Post-Cogitate (2023/2025) revisions of GNWT (e.g., GNWT 2.0 discussions) examine why stimulus *offset* ignition was largely absent in prefrontal cortex while stimulus *onset* decoding appeared.',
    linkedConceptIds: ['p-vs-a-consciousness', 'cogitate-adversarial-collaboration', 'higher-order-thought-hop'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'ai-foundation-interpretability'],
    primarySource: 'Bernard Baars (1988); Stanislas Dehaene & Jean-Pierre Changeux, Neuron 70 (2011)',
    recallAnchor: 'Fronto-parietal pyramidal broadcast + nonlinear threshold ignition (~250–300 ms).',
  },
  {
    id: 'higher-order-thought-hop',
    name: 'Higher-Order Thought (HOT) & Inner Sense (HOP)',
    tier: 'Intermediate',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: Can you have a visual signal in your brain that you don\'t know you\'re having—like a blindsight patient who ducks a ball without feeling she saw it? Higher-Order theories say a sensory state becomes conscious only when another part of the brain represents *that you are in that state*.',
    definition:
      'Meta-representational theories holding that a first-order mental state M is conscious if and only if the subject has a suitable higher-order representation targeting M—either a non-inferential assertoric thought (Rosenthal\'s HOT) or a quasi-perceptual inner sense (Armstrong/Lycan\'s HOP).',
    intuitiveAnalogy:
      'An automated warehouse barcode sitting in dark storage (first-order unconscious state) versus a scanner reading the barcode and logging "item #42 is present right now" (higher-order awareness).',
    mechanism:
      'By Rosenthal\'s Transitivity Principle, a conscious state is one we are aware of being in; to avoid infinite regress, the higher-order thought itself remains *unconscious* unless we introspectively reflect via a third-order thought. Unlike inference ("my therapist says I\'m angry, so I must be angry"), the HOT must feel immediate and non-inferential.',
    nuanceAndEdgeCases:
      'Faces the *Misrepresentation / Empty HOT Dilemma* (Block, Neander): what happens if a HOT asserts "I see red" when no first-order red state exists? Also challenged by *creature consciousness* in infants or animals lacking rich conceptual capacities ("I am in state M").',
    argueAndTeachPlaybook:
      'Compare HOT vs. HOP sharply: HOT uses conceptual thoughts (no inner sense organ needed, struggles with animals/babies); HOP uses quasi-perceptual scanning (explains animal richness, struggles to locate a literal inner scanner).',
    researchFrontierGap:
      'Richard Brown, Joseph LeDoux, and Hakwan Lau (2019) reformulated HOT into empirically grounded prefrontal HOROR/PRM models bridging metacognition, emotional feelings, and blindsight.',
    linkedConceptIds: ['perceptual-reality-monitoring', 'first-order-representationalism', 'global-neuronal-workspace'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'neuro-consciousness-agency'],
    primarySource: 'David Rosenthal, Consciousness and Mind (2005); William Lycan, Consciousness and Experience (1996)',
    recallAnchor: 'Transitivity Principle: M is conscious iff represented by an unconscious non-inferential HOT/HOP.',
  },
  {
    id: 'perceptual-reality-monitoring',
    name: 'Perceptual Reality Monitoring (PRM)',
    tier: 'Expert',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: Your visual cortex constantly crackles with background noise, mental imagery, and real sights. How does your brain decide which signals count as "actually happening in the world right now"? Hakwan Lau says consciousness IS that prefrontal reality-check.',
    definition:
      'Hakwan Lau\'s neurocomputational refinement of higher-order theory proposing that prefrontal metacognitive circuits evaluate whether first-order sensory signals reflect genuine external world states (crossing a reality-monitoring criterion) versus internal noise or imagery.',
    intuitiveAnalogy:
      'An air-traffic control tower filtering radar static and flight-simulator drills from real incoming aircraft—tagging only verified blips as "LIVE ON SCREEN."',
    mechanism:
      'Drawing on Bayesian signal-detection theory and metacognition, PRM separates *first-order sensitivity* (d\', e.g., blindsight patients or TMS-impaired subjects still discriminating stimuli above chance) from *subjective criterion / reality-monitoring* in dorsolateral/anterior PFC. Conscious perception occurs when higher-order circuits index the sensory signal as a veridical reflection of current reality.',
    nuanceAndEdgeCases:
      'Explains why blindsight patients have intact V1/dorsal sensitivity yet deny seeing (higher-order noise criterion isn\'t met), and why prefrontal TMS disrupts subjective visibility/confidence *while holding objective accuracy constant*. Critics question how PRM handles vivid *lucid dreams* or recognized *hallucinations* where we know the image isn\'t real.',
    argueAndTeachPlaybook:
      'Highlight Lau\'s empirical killer app: double dissociating objective performance (d\') from subjective awareness ratings via PFC perturbation and confidence bias.',
    researchFrontierGap:
      '2022–2026 studies test PRM against predictive-processing hallucinations and adversarial collaborations comparing prefrontal metacognition with sensory-only accounts.',
    linkedConceptIds: ['higher-order-thought-hop', 'global-neuronal-workspace', 'iit-pseudoscience-debate'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'cogsci-architecture-concepts'],
    primarySource: 'Hakwan Lau, In Consciousness We Trust (Oxford UP, 2022); Lau (2019)',
    recallAnchor: 'PRM = PFC Bayesian reality-check tagging sensory signal as "real world, not internal noise."',
  },
  {
    id: 'attention-schema-theory',
    name: 'Attention Schema Theory (AST)',
    tier: 'Intermediate',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: To catch a ball, your brain keeps a rough sketch of where your arm is (a body schema). Michael Graziano argues your brain also keeps a rough sketch of what your *attention* is doing—and because the sketch leaves out neurons, it tells you that you possess an invisible "mind-glow" called consciousness.',
    definition:
      'Michael Graziano\'s mechanistic-illusionist theory identifying subjective awareness with the brain\'s internal schematic model (the *attention schema*) constructed to monitor, predict, and control attention—and to attribute awareness socially to others.',
    intuitiveAnalogy:
      'A flight-control dashboard icon representing "signal lock" without drawing the radar dish\'s transistors: useful for steering, yet misleading if taken as a mysterious ethereal beam.',
    mechanism:
      'Just as the parietal body schema models arm mechanics without depicting muscle fibers, temporoparietal junction (TPJ) / superior temporal sulcus (STS) circuits maintain an *attention schema* modeling the brain\'s attentional focus (who is attending to what, and how deeply). When the brain queries this schema, it reports an intangible, non-physical "experiencing" of the attended object.',
    nuanceAndEdgeCases:
      'AST naturally supports Frankish\'s Illusionism while offering concrete evolutionary functions (improved attentional control + Theory of Mind social prediction). Critics (e.g., Chalmers, Block) respond that modeling attention explains *why we report awareness*, not why we actually *feel* anything.',
    argueAndTeachPlaybook:
      'Never lump AST with HOT blindly: HOT says consciousness occurs when a thought targets *a sensory state*; AST says consciousness is a simplified *control model of attention* that caricatures attention as ghostly awareness.',
    researchFrontierGap:
      'Graziano\'s lab (2020–2025) implements synthetic attention schemas in artificial neural networks to test whether adding an internal attention-tracking module improves multi-agent coordination and robotic control.',
    linkedConceptIds: ['illusionism-quasi-phenomenal', 'higher-order-thought-hop', 'global-neuronal-workspace'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'cogsci-4e-predictive'],
    primarySource: 'Michael Graziano, Consciousness and the Social Brain (2013); Rethinking Consciousness (2019)',
    recallAnchor: 'Body schema : arm :: Attention schema : attention → simplified model yields reports of inner awareness.',
  },
  {
    id: 'unfolding-argument',
    name: 'Doerig–Schurger Unfolding Argument',
    tier: 'Expert',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: Any feedback loop in a neural network running over ten steps can be "unfolded" into a ten-layer one-way assembly line that gives the exact same answers. IIT says the loop is conscious and the assembly line has zero consciousness—so how could science ever test IIT?',
    definition:
      'Adrien Doerig, Aaron Schurger, and Michael Herzog\'s (2019) methodological dilemma proving that any causal-structure theory assigning different consciousness levels to input-output-equivalent systems (like IIT assigning Φ > 0 to recurrent nets and Φ = 0 to unfolded feedforward nets) is either falsified or empirically untestable.',
    intuitiveAnalogy:
      'Two vending machines give identical snacks and receipts for every coin sequence: one uses an internal looping computer, the other uses a giant flat lookup wiring board. No external customer test can confirm one "experiences" coins while the other is dead.',
    mechanism:
      'By universal function approximation, every finite recurrent network has a purely feedforward "unfolded" twin producing identical input-output behavior and verbal reports ("Yes, I see red!"). If science uses subjective reports to validate consciousness theories, the twin falsifies IIT; if IIT dismisses the twin\'s reports as zombie output, no principled criterion justifies trusting biological reports in awake humans.',
    nuanceAndEdgeCases:
      'IIT defenders (Albantakis, Tononi, Kleiner & Hoel) reply that physics routinely infers internal causal structure (e.g., battery vs. wall-outlet power) via *internal perturbation* (like TMS-EEG PCI), not just black-box I/O behavior—and that an unfolded network would fail *internal* structural perturbations.',
    argueAndTeachPlaybook:
      'Present both sides cleanly: Doerig attacks *black-box* I/O calibration; IIT defends via *intra-system causal intervention* (opening the hood with TMS), though Doerig asks why internal connectivity matters if the system itself insists it\'s conscious.',
    researchFrontierGap:
      'Johannes Kleiner and Erik Hoel (2021) formalized mathematical "falsification theorems" showing that *any* theory distinguishing systems with identical empirical data faces strict operational limits unless structural interventions count as consciousness observables.',
    linkedConceptIds: ['iit-axioms-postulates', 'iit-pseudoscience-debate', 'inverted-and-absent-qualia'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'Adrien Doerig, Aaron Schurger & Michael Herzog, Cognitive Neuropsychology 38 (2019)',
    recallAnchor: 'Unfolded feedforward twin = identical I/O + Φ = 0 → falsified by report or unfalsifiable.',
  },
  {
    id: 'cogitate-adversarial-collaboration',
    name: 'Cogitate Consortium Adversarial Collaboration (GNWT vs. IIT)',
    tier: 'Expert',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: Usually, scientists design experiments that make their own favorite theory look good. In Cogitate, rival GNWT and IIT camps locked in their opposite brain-scan predictions *before* running the data—so neither side could move the goalposts afterward.',
    definition:
      'A landmark Templeton-funded, pre-registered multi-site adversarial collaboration (Melloni, Mudrik, Pitts et al., 2023 preprint / 2025 Nature) testing opposing neurophysiological predictions of GNWT and IIT across fMRI, MEG, and intracranial EEG during passive viewing.',
    intuitiveAnalogy:
      'Two rival architects sealing blueprints in an envelope before opening the construction site—forcing both teams to accept the raw excavation results.',
    mechanism:
      'Three pre-registered tests pitted GNWT against IIT: (1) *Decoding locus*: IIT predicted sustained decoding in posterior cortex; GNWT required prefrontal decoding. (2) *Temporal duration*: IIT predicted sustained content maintenance matching stimulus duration; GNWT predicted transient phasic ignition at *both* stimulus onset and stimulus offset. (3) *Connectivity*: IIT predicted sustained posterior-to-posterior synchronization; GNWT predicted transient fronto-posterior bursts.',
    nuanceAndEdgeCases:
      'Results challenged *both* theories: sustained category/orientation decoding in posterior cortex tracked stimulus duration (supporting IIT and challenging GNWT\'s missing prefrontal *offset* ignition), yet prefrontal cortex *did* decode category at onset (challenging strict posterior-only claims), and IIT\'s predicted sustained posterior gamma synchrony largely failed to appear.',
    argueAndTeachPlaybook:
      'Highlight *missing offset ignition* as the crucial GNWT miss, *missing sustained posterior synchrony* as the crucial IIT miss, and *adversarial pre-registration* as the methodological triumph.',
    researchFrontierGap:
      'Ongoing follow-up adversarial collaborations (e.g., GNWT vs. RPT/HOT and Cogitate 2.0 analyses) test whether subtler prefrontal ignition or subcortical-posterior loops resolve the impasse.',
    linkedConceptIds: ['global-neuronal-workspace', 'iit-axioms-postulates', 'p-vs-a-consciousness'],
    linkedSuiteIds: ['neuro-consciousness-agency'],
    primarySource: 'Cogitate Consortium (Melloni et al., bioRxiv 2023 / Nature 2025)',
    recallAnchor: 'Posterior sustained duration favored IIT; missing PFC offset hit GNWT; weak posterior synchrony hit IIT.',
  },
  {
    id: 'iit-pseudoscience-debate',
    name: 'The 2023 IIT "Pseudoscience" Demarcation Debate',
    tier: 'Advanced',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: Right after Cogitate released its first results in 2023, 124 researchers signed an open letter calling IIT "pseudoscience." Why did a peer-reviewed mathematical theory with clinical metrics like PCI spark such fierce backlash?',
    definition:
      'The 2023 methodological controversy triggered by Fleming, Frith, Goodale, Lau et al.\'s open letter arguing IIT is empirically untestable in principle—and the counter-responses from Tononi, Koch, Seth, and Block defending IIT\'s scientific legitimacy.',
    intuitiveAnalogy:
      'Debating whether a theory of physics that makes testable lab predictions about magnets *yet also predicts invisible spirit-sparks in motionless rocks* counts as flawed science or pseudoscience.',
    mechanism:
      'Critics highlighted two issues: (1) IIT predicts consciousness in inactive/unperturbed 2D logic-gate grids and leads toward panpsychism, which critics deem unfalsifiable via the Unfolding Argument; (2) premature media headlines around Cogitate risked crowning IIT as "the leading scientific theory" despite non-testable core commitments. Defenders (Seth, Block, Tononi) replied that IIT generates risky neurobiological predictions (posterior hot zone, PCI, Cogitate) and calling a formal theory "pseudoscience" chills foundational theorizing.',
    nuanceAndEdgeCases:
      'Separating *empirical testability of IIT\'s cortical hypotheses* (obviously testable, as Cogitate and PCI prove!) from *empirical testability of IIT\'s universal substrate axioms* (vulnerable to Doerig unfolding) resolves most of the heat.',
    argueAndTeachPlaybook:
      'Avoid taking a partisan slogan; distinguish Karl Popper-style *unfalsifiable core postulates* (valid worry about logic-gate grids) from *rhetorical "pseudoscience" labeling* (criticized even by non-IIT researchers like Anil Seth and Ned Block).',
    researchFrontierGap:
      'Philosophy of science (2024–2026, e.g., Negro, Kleiner, Michel) works on formal demarcation criteria for consciousness science where direct third-person observation of qualia is unavailable.',
    linkedConceptIds: ['iit-axioms-postulates', 'unfolding-argument', 'cogitate-adversarial-collaboration'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'neuro-reduction-mechanisms'],
    primarySource: 'Fleming et al. (Sept 2023 PsyArXiv Open Letter); Tononi et al. & Seth/Block responses (2023–2024)',
    recallAnchor: 'Testability of cortical predictions (PCI/Cogitate) ≠ testability of panpsychist logic-gate grids.',
  },
  {
    id: 'first-order-representationalism',
    name: 'First-Order Representationalism (Dretske & Tye\'s PANIC)',
    tier: 'Intermediate',
    subfield: 'theories-of-consciousness',
    plainEnglishIntro:
      'Start Here: Does a visual experience become conscious because an inner spotlight looks at it from above (HOT), or because the visual signal *itself* represents the world and stands ready to guide your beliefs and actions (First-Order)?',
    definition:
      'The view (Fred Dretske, Michael Tye) that phenomenal character is identical to first-order intentional/representational content that is properly poised for cognitive uptake—requiring neither intrinsic non-representational qualia nor higher-order thoughts.',
    intuitiveAnalogy:
      'A car\'s speedometer needle representing 65 mph directly to the driver\'s cruise-control system—there is no second speedometer reading the first speedometer.',
    mechanism:
      'Tye\'s **PANIC** identifies phenomenal feel with **P**oised (available to belief/desire systems), **A**bstract (object-independent, so hallucinating a pink elephant feels the same as seeing one), **N**onconceptual (finer-grained than vocabulary like "red-42"), **I**ntentional **C**ontent. Paired with the Transparency of Experience, introspection reveals represented world-properties, not mental paint.',
    nuanceAndEdgeCases:
      'Faces three classic counterexamples: (1) Block\'s *Inverted Earth* (qualia stay fixed while externalist content shifts), (2) *blurry vision* (representing a sharp tree blurrily vs. representing a blurry tree), and (3) *orgasm/moods/phosphenes* that seem non-representational or purely affective.',
    argueAndTeachPlaybook:
      'Position PANIC cleanly in the landscape: against *Qualia Realists*, it says transparency shows no mental paint; against *HOT*, it allows non-verbal animals and infants without higher-order thoughts to be vividly conscious.',
    researchFrontierGap:
      '2020s Neo-representationalists (e.g., Adam Pautz, Brian Cutter) debate whether externalist tracking relations can ground fine-grained color phenomenology without invoking internal sensory-neural constraints.',
    linkedConceptIds: ['higher-order-thought-hop', 'inverted-and-absent-qualia', 'p-vs-a-consciousness'],
    linkedSuiteIds: ['mind-intentionality-representation'],
    primarySource: 'Michael Tye, Ten Problems of Consciousness (1995); Fred Dretske, Naturalizing the Mind (1995)',
    recallAnchor: 'PANIC = Poised, Abstract, Nonconceptual, Intentional Content; consciousness needs no HOT.',
  },

  // -------- SUBFIELD 3: SELF, IDENTITY & AGENCY (9 added + 2 base = 11) --------
  {
    id: 'lockean-memory-criterion',
    name: 'Locke\'s Forensic Consciousness Criterion',
    tier: 'Basic',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: If a wizard swapped every memory and personality trait between a Prince and a Cobbler overnight, who should be punished for the Prince\'s crimes or crowned king in the morning? John Locke says: follow the consciousness, not the body or hidden soul!',
    definition:
      'John Locke\'s psychological account distinguishing *person* (a forensic, self-conscious agent persisting as far back as consciousness extends via memory) from *man* (biological organism) and *immaterial substance* (soul).',
    intuitiveAnalogy:
      'A user account and saved cloud profile moving intact to a new smartphone chassis—same user, different hardware.',
    mechanism:
      'Locke separates sortal persistence conditions: a rock persists by same particles; an oak tree or "man" persists by continuous shared biological life; a "person" persists by *sameness of consciousness*—the capacity to appropriate past actions as one\'s own in memory and accountability.',
    nuanceAndEdgeCases:
      'Locke\'s brilliant decoupling of *person* from *immaterial soul* meant two consciousnesses could even sequentially inhabit one soul (or one consciousness span two souls), shocking 18th-century orthodoxies. However, taken strictly as *direct memory*, it collapses under sleep/forgetting and Reid\'s transitivity objection.',
    argueAndTeachPlaybook:
      'Always emphasize "Person is a *forensic* term": Locke is fundamentally asking *who rightly bears praise, blame, and Last Judgment accountability*.',
    researchFrontierGap:
      'Contemporary legal neuroethics and AI-persona liability debates revisit Locke\'s forensic personhood when assessing whether memory-discontinuous patients or reset AI agents remain accountable.',
    linkedConceptIds: ['reid-butler-objections', 'parfit-reductionism-relation-r', 'williams-bodily-continuity'],
    linkedSuiteIds: ['neuro-self-psychiatry'],
    primarySource: 'John Locke, An Essay Concerning Human Understanding, II.xxvii (1694)',
    recallAnchor: 'Soul ≠ Man ≠ Person; Person = forensic sameness of consciousness across time.',
  },
  {
    id: 'reid-butler-objections',
    name: 'Reid\'s Brave Officer & Butler\'s Circularity Objections',
    tier: 'Intermediate',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: Two sharp 18th-century critics spotted fatal cracks in Locke\'s memory test: Thomas Reid noticed that memory drops off over decades while identity cannot, and Joseph Butler noticed you can\'t define "me" using "my memories" without already assuming which memories are truly mine.',
    definition:
      'The two canonical refutations of naive Lockean memory theory: Reid\'s transitivity paradox (General → Officer → Boy) and Butler\'s circularity objection (genuine memory presupposes personal identity).',
    intuitiveAnalogy:
      'Reid: Chain links—link 3 touches link 2, link 2 touches link 1, yet link 3 doesn\'t touch link 1. Butler: Trying to define "authentic Picasso" as "any painting genuinely remembered as painted by Picasso."',
    mechanism:
      '1. **Reid (1785)**: A Brave Officer remembers being flogged as a Boy; as an elderly General, he remembers capturing the enemy standard as the Officer, yet forgets the Boy\'s flogging. By Locke, General = Officer and Officer = Boy, yet General ≠ Boy—violating logical transitivity of identity. 2. **Butler (1736)**: To distinguish real memory from delusion (claiming I remember Waterloo), Locke must mean *veridical* memory of *my own* experience—which presupposes identity.',
    nuanceAndEdgeCases:
      'Neo-Lockeans repair *both* cracks: they answer Reid by defining continuity via *overlapping chains* of strong connectedness, and they answer Butler using Shoemaker/Parfit\'s *quasi-memory* (causal trace without identity-presupposition).',
    argueAndTeachPlaybook:
      'Keep the pair crisp: Reid = **Transitivity** (Brave Officer); Butler = **Circularity** (Memory presupposes Identity). Never swap them on exams!',
    researchFrontierGap:
      'Neurophilosophy of memory confabulation (Hirstein, Schacter) tests how fragile reconstructive memory traces affect Neo-Lockean continuity criteria in dementia and false-memory syndromes.',
    linkedConceptIds: ['lockean-memory-criterion', 'parfit-reductionism-relation-r'],
    linkedSuiteIds: ['neuro-self-psychiatry'],
    primarySource: 'Thomas Reid, Essays on the Intellectual Powers of Man (1785); Joseph Butler, Analogy of Religion (1736)',
    recallAnchor: 'Reid = Brave Officer breaks transitivity; Butler = real memory presupposes identity.',
  },
  {
    id: 'williams-bodily-continuity',
    name: 'Williams\' Bodily Continuity Framing Puzzle',
    tier: 'Intermediate',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: Suppose a mad scientist tells you two things: first, "Tomorrow we\'ll put your mind in Bob\'s body and torture your old body"—you think, "Phew, I\'m safe in Bob\'s body!" Then he rephrases the exact same procedure: "Tomorrow we\'ll wipe your memory, install Bob\'s memories, and torture you"—suddenly you\'re terrified! Why did your intuition flip?',
    definition:
      'Bernard Williams\' thought experiment in "The Self and the Future" (1970) showing that the identical neural-transfer scenario elicits opposite personal-identity verdicts depending on whether it is framed as a Lockean mind-swap or as first-person amnesia followed by torture.',
    intuitiveAnalogy:
      'A Necker cube illusion in moral metaphysics: the exact same geometric lines flip between two incompatible 3D interpretations depending on which corner you focus on first.',
    mechanism:
      'Case 1 (Body-Swap Framing): A and B enter an information-transfer machine; A-brain gets B-info, B-brain gets A-info; A-body is tortured and B-body gets 100,000 dollars. Viewed as a "swap," A prefers A-body be tortured. Case 2 (Sequential First-Person Framing): The surgeon warns *you* (A) step-by-step: "First you\'ll lose all memories, then acquire false Bob-memories, then be tortured." Step-by-step, your dread tracks *your body* (A-body)!',
    nuanceAndEdgeCases:
      'Williams himself tentatively favored bodily continuity (noting you wouldn\'t stop fearing torture just because the torturer promised to induce amnesia and install someone else\'s memories beforehand!), whereas Parfit replies that Case 2 triggers unwarranted Cartesian ego-dread once reductionism is understood.',
    argueAndTeachPlaybook:
      'Run Case 2 slowly on students: "Would a sadistic torturer reassure you by saying, \'Don\'t worry, I\'ll erase your memories and upload Napoleon\'s before turning on the electroshock\'?" Most immediately feel the bodily terror!',
    researchFrontierGap:
      'Experimental philosophy studies (Nichols & Bruno, Strohminger & Nichols) test whether moral character traits vs. episodic memories vs. bodily continuity actually drive folk identity judgments across framing shifts.',
    linkedConceptIds: ['lockean-memory-criterion', 'parfit-reductionism-relation-r', 'fission-and-teletransportation'],
    linkedSuiteIds: ['neuro-self-psychiatry'],
    primarySource: 'Bernard Williams, "The Self and the Future", Philosophical Review 79 (1970)',
    recallAnchor: 'Same brain-info transfer: "Mind swap" → psychological wins; "Amnesia + torture" → bodily dread wins.',
  },
  {
    id: 'fission-and-teletransportation',
    name: 'Fission, Teletransportation & What Matters in Survival',
    tier: 'Intermediate',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: Imagine stepping into a Star Trek-style Teletransporter that scans every atom of your brain on Earth, destroys your Earth body, and builds an exact replica on Mars. Did you travel to Mars, or die on Earth—and what if the Earth scanner malfunctions and leaves *you* alive while *also* building Mars-you?',
    definition:
      'Derek Parfit\'s linked thought experiments (Hemispheric Fission and Simple vs. Branch-Line Teletransportation) demonstrating that survival-value tracks non-unique Relation R rather than strict one-to-one numerical identity.',
    intuitiveAnalogy:
      'Backing up your laptop onto a new identical machine and smashing the old one (Simple Teletransporter) vs. accidentally failing to wipe the old laptop while booting the copy (Branch-Line).',
    mechanism:
      'In *Simple Teletransportation*, your Earth body is vaporized and reconstructed on Mars with full memories and intentions. In *Branch-Line*, the Earth scanner merely damages your heart (leaving you 5 days to live) while your Mars replica thrives. In *Fission*, both brain hemispheres are transplanted into two twin bodies. Because identity is 1-to-1, you cannot be identical to *both* fission products or to Mars-you while Earth-you lives—yet Relation R survives intact.',
    nuanceAndEdgeCases:
      'Parfit distinguishes *wide* vs. *narrow* psychological continuity: strict Lockeanism demands the "normal" physical cause (same brain), whereas Parfit\'s *Wide Criterion* accepts *any* reliable cause (including teletransporter beams)—and argues even if you dislike beaming, Branch-Line shows dying when an R-related twin lives isn\'t as bad as total oblivion.',
    argueAndTeachPlaybook:
      'Ask: "If losing half your brain and keeping one hemisphere in a new body counts as survival, how can saving the *other* hemisphere too equal death?" Fission makes the non-branching clause look absurd as a basis for value.',
    researchFrontierGap:
      'Central to 2020s ethics of *mind uploading*, digital clones, and AI grief-bots (Chalmers *Reality+* 2022; Schwitzgebel; Dung).',
    linkedConceptIds: ['parfit-reductionism-relation-r', 'williams-bodily-continuity', 'lockean-memory-criterion'],
    linkedSuiteIds: ['ai-ethics-responsibility-welfare', 'neuro-self-psychiatry'],
    primarySource: 'Derek Parfit, Reasons and Persons (1984), Chs. 10 & 12',
    recallAnchor: 'Fission + Branch-Line separate 1-to-1 Identity from Relation R—exposing that Relation R is what matters.',
  },
  {
    id: 'minimal-vs-narrative-self',
    name: 'Minimal Self (For-Me-Ness) vs. Narrative Self',
    tier: 'Intermediate',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: There are two completely different things people mean by "the self": (1) your life story—who you were in college, your career goals, your regrets; and (2) the immediate, quiet sense right now that *this* pain or *this* breath is happening to *you* from the inside.',
    definition:
      'Shaun Gallagher and Dan Zahavi\'s architectural distinction between the *Minimal Self* (pre-reflective, immediate first-personal *for-me-ness* and sense of ownership/agency) and the *Narrative Self* (diachronic, linguistic, autobiographical self-constitution—Schechtman, Dennett).',
    intuitiveAnalogy:
      'The bare point-of-view camera lens recording every frame right now (Minimal Self) versus the edited documentary film with voiceover narration linking childhood to old age (Narrative Self).',
    mechanism:
      'Zahavi argues every conscious state inherently involves *for-me-ness* (pre-reflective self-awareness) even without narrative reflection; Schechtman argues full moral personhood requires integrating actions into an intelligible, reality-constrained life narrative; Dennett radicalizes narrative into a purely fictional "Center of Narrative Gravity."',
    nuanceAndEdgeCases:
      'Clinical neuropsychiatry (Sass & Parnas; Metzinger, Suite 09) shows these two layers dissociate: advanced Alzheimer\'s patients can lose the *narrative* self while retaining *minimal* pain/joy for-me-ness, whereas schizophrenia ipseity disturbances and depersonalization disrupt minimal *for-me-ness* ("thoughts feel inserted") despite intact autobiographical facts.',
    argueAndTeachPlaybook:
      'Always clarify which "self" is under attack: Buddhists/Metzinger often deny an enduring *substance* or *narrative* ego, while Zahavi asks whether even non-self meditation retains bare *for-me-ness*.',
    researchFrontierGap:
      '2020–2026 neurophenomenology of classical psychedelics (5-MeO-DMT, psilocybin) and deep meditative cessation (*nirodha*) fiercely debates whether *for-me-ness* is strictly universal to all consciousness (Millière, Letheby, Zahavi).',
    linkedConceptIds: ['galen-strawson-episodic-self', 'parfit-reductionism-relation-r', 'what-it-is-like'],
    linkedSuiteIds: ['neuro-self-psychiatry', 'cogsci-4e-predictive'],
    primarySource: 'Shaun Gallagher (2000); Dan Zahavi, Subjectivity and Selfhood (2005); Marya Schechtman (1996)',
    recallAnchor: 'Minimal Self = pre-reflective "for-me-ness" now; Narrative Self = diachronic life story.',
  },
  {
    id: 'galen-strawson-episodic-self',
    name: 'Galen Strawson\'s Episodic Self & SESMET',
    tier: 'Advanced',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: Philosophers often insist every healthy human lives life like a novel with chapters connecting childhood to old age. Galen Strawson raises his hand and says: "Not me—I remember facts about my childhood clearly, yet I feel zero inner connection to that past boy as *me*!"',
    definition:
      'Galen Strawson\'s anti-narrativity thesis distinguishing *Episodic* from *Diachronic* self-experience, paired with his minimal ontology of the self as a brief, synchronic *SESMET* (Subject of Experience as a Single Mental Thing).',
    intuitiveAnalogy:
      'Remembering your childhood like watching home videos of a cousin you wish well—you know the facts, feel warmth, yet don\'t feel you *are* the character on screen.',
    mechanism:
      'Strawson attacks two claims: (1) *Descriptive Narrativity* ("everyone naturally experiences life as a narrative")—falsified by Episodic temperaments (e.g., Montaigne, Strawson himself); (2) *Normative Narrativity* ("you *must* be narrative to lead an ethical, meaningful life")—which Strawson argues is both parochial and often encourages self-deceptive fabulation.',
    nuanceAndEdgeCases:
      'Crucially, Episodics are NOT defective in factual memory, future planning, or moral loyalty: an Episodic honors promises and cares about future people—without feeling deep *inner identity* with past-self or future-self ("I-star," the inner mental self, vs. the human being).',
    argueAndTeachPlaybook:
      'Correct the #1 exam trap immediately: Episodic ≠ Amnesiac! Episodics know their history; they lack *experienced diachronic identification* with it.',
    researchFrontierGap:
      'Empirical personality psychology and fMRI default-mode-network (DMN) studies investigate individual differences in autobiographical identification vs. episodic detachment.',
    linkedConceptIds: ['minimal-vs-narrative-self', 'parfit-reductionism-relation-r', 'strawson-basic-argument'],
    linkedSuiteIds: ['neuro-self-psychiatry'],
    primarySource: 'Galen Strawson, "Against Narrativity", Ratio 17 (2004); Selves (2009)',
    recallAnchor: 'Episodic = knows past facts without feeling "I was that self"; SESMET = brief single-episode subject.',
  },
  {
    id: 'frankfurt-hierarchical-mesh',
    name: 'Frankfurt\'s Hierarchical Mesh & Wholeheartedness',
    tier: 'Basic',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: A hungry dog wants food and eats it. A recovering addict *wants* a cigarette yet *wishes she didn\'t want it*. Harry Frankfurt says what makes us *persons* with free will isn\'t escaping causality—it\'s aligning what you do with what you deeply *want to want*.',
    definition:
      'Harry Frankfurt\'s hierarchical compatibilist model of personhood and freedom of the will: an agent acts with free will when her effective first-order desire (her *will*) meshes with her *second-order volition* (her reflective endorsement of which desire moves her).',
    intuitiveAnalogy:
      'A pilot (second-order volition) endorsing the autopilot\'s chosen heading (first-order desire) rather than fighting a jammed rudder (unwilling addict) or asleep at the controls (wanton).',
    mechanism:
      '1. **First-order desires**: urges to act (e.g., drink water, take heroin). 2. **Second-order desires**: wanting to have or not have a first-order desire. 3. **Second-order volitions**: wanting a specific first-order desire to *be one\'s effective will*. 4. **Wanton**: lacks second-order volitions entirely (not a person). Freedom of *action* = doing what you want; Freedom of *will* = wanting what you want to want.',
    nuanceAndEdgeCases:
      'Frankfurt later recognized that an unwilling third-order conflict or infinite regress looms if one asks why second-order volitions have authority (Gary Watson\'s critique); he introduced *wholeheartedness* (decisive identification eliminating internal conflict) and *caring* to stabilize the top level.',
    argueAndTeachPlaybook:
      'Always test students with Frankfurt\'s *willing addict*: he cannot refrain from taking the drug, so he lacks alternative possibilities—yet because he wholeheartedly *wants* his addiction to move him, Frankfurt argues his *will* is free (though his *action* is overdetermined).',
    researchFrontierGap:
      'Addiction neuroethics (Pickard, Levy, Kennett) tests whether real-world compulsive addiction resembles Frankfurt\'s unwilling addict or fluctuates with incentives and social framing.',
    linkedConceptIds: ['frankfurt-cases-pap', 'pereboom-manipulation-hard-incompatibilism', 'strawson-basic-argument'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person", Journal of Philosophy 68 (1971)',
    recallAnchor: 'Freedom of action = doing what you want; Freedom of will = your effective will matches your second-order volition.',
  },
  {
    id: 'strawson-basic-argument',
    name: 'Galen Strawson\'s Basic Argument (Causa Sui Regress)',
    tier: 'Advanced',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: Suppose you choose broccoli over cake because of your values, desires, and temperament ("how you are"). To deserve eternal praise or blame for choosing broccoli, wouldn\'t you also need to be responsible for *how you are*? Try explaining how you created yourself from scratch—you hit an impossible infinite regress.',
    definition:
      'Galen Strawson\'s impossibility proof against *ultimate* moral responsibility ("heaven-and-hell" true desert): since intentional action flows from how one mentally is, ultimate responsibility for action requires ultimate responsibility for one\'s own nature—which requires being *causa sui* (cause of oneself), a logical impossibility.',
    intuitiveAnalogy:
      'Baron Munchausen trying to pull himself and his horse out of a swamp by yanking upward on his own ponytail.',
    mechanism:
      '1. You do what you do because of the way you are (your beliefs, desires, values). 2. To be truly/ultimately morally responsible for what you do, you must be truly responsible for the way you are—at least in relevant mental respects. 3. To be responsible for the way you are, you must have intentionally chosen to make yourself that way—which flows from the *earlier* way you were, triggering an infinite regress back to an unchosen origin (genes + luck/indeterminism). 4. Since *causa sui* is impossible, true ultimate moral responsibility is impossible under *both* determinism and indeterminism.',
    nuanceAndEdgeCases:
      'Notice the precision: Strawson targets *ultimate* ("heaven-and-hell") basic moral desert. Compatibilists (like Dennett, Fischer, P.F. Strawson) reply that *everyday* moral responsibility doesn\'t require impossible *causa sui* self-creation—only reasons-responsive agency and interpersonal reactive attitudes.',
    argueAndTeachPlaybook:
      'Draw the contrast cleanly: Libertarians fear *determinism*; Hard Incompatibilists/Strawson say **indeterminism helps zero** because random quantum kicks don\'t make you *causa sui* either!',
    researchFrontierGap:
      'Contemporary free-will skepticism debates (Caruso, Pereboom, Levy) apply Strawson\'s luck/causa-sui insight to social epidemiology, structural injustice, and retributive criminal sentencing.',
    linkedConceptIds: ['pereboom-manipulation-hard-incompatibilism', 'frankfurt-cases-pap', 'galen-strawson-episodic-self'],
    linkedSuiteIds: ['ai-ethics-responsibility-welfare'],
    primarySource: 'Galen Strawson, "The Impossibility of Moral Responsibility", Philosophical Studies 75 (1994)',
    recallAnchor: 'Act flows from character → requires choosing character → causa sui impossible → no ultimate desert.',
  },
  {
    id: 'pereboom-manipulation-hard-incompatibilism',
    name: 'Pereboom\'s Manipulation Argument & Hard Incompatibilism',
    tier: 'Expert',
    subfield: 'self-personal-identity-agency',
    plainEnglishIntro:
      'Start Here: Compatibilists say you\'re blameworthy as long as you act on your own reasons and desires without coercion. Derk Pereboom replies: "Fine—what if neuroscientists secretly programmed those exact desires and reasoning circuits into Professor Plum this morning? Is he really blameworthy? And how is that different from being shaped by DNA and childhood under determinism?"',
    definition:
      'Derk Pereboom\'s *Hard Incompatibilism* (free-will skepticism rejecting both compatibilism and libertarianism) propelled by his *Four-Case Manipulation Argument* against compatibilism and his *quarantine* model of non-desert criminal justice.',
    intuitiveAnalogy:
      'Four smoothly connected photographs fading from a puppeteer pulling micro-wires (Case 1) to ordinary deterministic biology and upbringing (Case 4)—forcing compatibilists to draw a principled moral line where none exists.',
    mechanism:
      'Case 1: Neuroscientists directly control Professor Plum\'s brain states moment-by-moment so he rationally deliberates, endorses murdering White (meeting Frankfurt, Fischer-Ravizza, and Wallace criteria), and kills White. Case 2: Neuroscientists programmed him at birth. Case 3: Rigorous training/upbringing forces those dispositions. Case 4: Ordinary physical determinism produces Plum. Because Plum lacks basic desert in Case 1 and no relevant difference separates Case 1 from Case 4, determinism precludes basic desert.',
    nuanceAndEdgeCases:
      'Compatibilists split into *Soft-Line* replies (Mele: Case 1 lacks authentic historicity/non-bypassing) and *Hard-Line* replies (McKenna: if Case 1 genuinely preserves Plum\'s reasons-responsiveness and deliberation, biting the bullet means Plum *is* responsible in Case 1—or else Case 1 secretly smuggles coercion).',
    argueAndTeachPlaybook:
      'Ensure students grasp *why* Pereboom isn\'t a hard *determinist*: he rejects *both* determinism (via Manipulation) *and* libertarian agent-causation (as incompatible with known physics)—hence **Hard Incompatibilist**.',
    researchFrontierGap:
      '2020–2026 neuroethics applies Pereboom\'s manipulation gradient to closed-loop deep brain stimulation (DBS), mood-altering implants, and persuasive AI recommendation engines.',
    linkedConceptIds: ['strawson-basic-argument', 'frankfurt-cases-pap', 'frankfurt-hierarchical-mesh'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'ai-ethics-fairness-opacity', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Derk Pereboom, Living Without Free Will (2001); Free Will, Agency, and Meaning in Life (2014)',
    recallAnchor: '4-Case Plum Gradient (micro-control → determinism) + Quarantine model (no basic desert, humane safety).',
  },
];
