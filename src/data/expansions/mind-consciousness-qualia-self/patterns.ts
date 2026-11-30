import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy';

export const addedWisdom: string[] = [
  'Nagel\'s bat argument exposes a *perspective* asymmetry, not an immaterial soul: physical objectivity strips away point-of-view, whereas subjective experience IS point-of-view.',
  'Never confuse Levine\'s epistemic Explanatory Gap with Chalmers\' 2D Zombie Argument: Levine says "we can\'t see why C-fibers feel painful"; Chalmers adds 2D modal semantics to argue physicalism fails metaphysically.',
  'Mary\'s Room has four crisp physicalist exits—Ability (Lewis/Nemirow), Acquaintance (Conee), Phenomenal Concept Strategy (Loar/Papineau/Balog), and Representationalist/Illusionist recantation (later Jackson/Frankish).',
  'Chalmers\' Fading and Dancing Qualia actually *defend* functional organizational invariance: two systems with identical fine-grained causal organization (biological or silicon) must share identical qualia.',
  'Dennett\'s Heterophenomenology grants subjects authority over *how things seem to them* while refusing to treat introspective beliefs as infallible proof of intrinsic mental paint.',
  'Kammerer\'s Illusion Problem is Illusionism\'s deepest test: if phenomenal consciousness is an illusion, how do you explain the fierce *seeming* of qualia in purely non-phenomenal cognitive terms?',
  'Doerig & Schurger\'s Unfolding Argument proves causal-structure theories like IIT must confront behaviorally identical feedforward twins with Φ = 0—either failing empirical report tests or withdrawing into untestability unless intra-brain interventions count.',
  'Attention Schema Theory (Graziano) models *attention*, whereas Higher-Order Thought (Rosenthal) represents *a first-order mental state*, and Perceptual Reality Monitoring (Lau) runs a prefrontal *Bayesian reality-check*.',
  'IIT 4.0 derives five physical postulates from five phenomenological axioms (Intrinsicality, Composition, Information, Integration, Exclusion), placing the primary substrate in the posterior hot zone and generating clinical PCI.',
  'Locke\'s forensic "person" fails strict transitivity (Reid\'s Brave Officer) and risks circularity (Butler), which Neo-Lockeans patch using overlapping chains and *quasi-memory*—only to hit Parfitian fission.',
  'In Williams\' "The Self and the Future," the same neural-transfer procedure flips survival intuitions from psychological continuity ("body swap") to bodily continuity ("amnesia + torture").',
  'Galen Strawson\'s Episodic self is NOT an amnesiac: Episodics recall facts about their biography cleanly without experiencing inner identity with the past protagonist.',
  'Frankfurt separates *leeway* (PAP) from *actual-sequence* responsibility using dormant counterfactual interveners—and separates *first-order freedom of action* from *second-order freedom of will*.',
  'Galen Strawson\'s Basic Argument attacks *both* determinism and libertarianism equally via the *causa sui* regress, while Pereboom\'s Four-Case Manipulation Argument squeezes soft compatibilists toward hard incompatibilism and humane quarantine.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-hard-problem-mary-zombies',
    topic: 'Mary\'s Room, the Explanatory Gap & 2D Zombies',
    subfield: 'hard-problem-qualia',
    noviceExplanation:
      'Imagine knowing every textbook diagram of human eyes and color neurons while growing up in a black-and-white room. The second you step outside and see a red strawberry, you think "Whoa, *that\'s* what red looks like!" Philosophers fight over whether that "Whoa!" means consciousness isn\'t purely physical—or just means experiencing something activates a brand-new brain shortcut.',
    expertDefense:
      'Levine isolates an epistemic intelligibility gap between neurobiology and felt quality, which Jackson (1982) and Chalmers (1996) convert into anti-physicalism via Knowledge and 2D Conceivability arguments (blocking Kripkean a posteriori escapes because pain\'s primary and secondary intensions coincide). Type-B physicalists counter with quotational Phenomenal Concepts, while Chalmers\' Master Argument pressures Type-B by showing zombie duplicates would run the same conceptual architecture.',
    socraticSequence: [
      'If Mary genuinely knew *every physical fact* inside the room, what exact kind of thing was missing when she gasped at the red tomato?',
      'Wait—when you already knew H2O was water and then dipped your hand in a cold stream, did the universe gain a new non-physical molecule, or did you just meet an old molecule in a new way?',
      'Now compare water to pain: can anything *feel* exactly like pain without *being* pain—and if not, does Type-B\'s "two concepts of one physical property" still hold?',
    ],
    memorableAnalogy:
      'Knowing every musical frequency and violin physics equation vs. hearing a live Stradivarius chord—and asking whether the sound adds a ghostly non-physical realm or just activates an indexical sensory file.',
    commonAudienceTrap:
      'Claiming Mary didn\'t really know all neuroscience inside the room (missing the thought experiment\'s stipulation) or conflating Lewis\'s Ability Hypothesis with denying Mary changes at all.',
  },
  {
    id: 'script-illusionism-heterophenomenology',
    topic: 'Quining Qualia & Keith Frankish\'s Illusionism',
    subfield: 'hard-problem-qualia',
    noviceExplanation:
      'Illusionists aren\'t saying you\'re a robot who doesn\'t feel pain! They\'re saying your brain has real physical distress signals (*quasi-phenomenal* reactions), and introspection draws a simplified "desktop icon" over those messy signals—tricking you into thinking there\'s a magical, simple, non-physical sparkle called a "quale" inside your head.',
    expertDefense:
      'Extending Dennett\'s dismantling of intrinsic, ineffable, private, directly known qualia and his third-person heterophenomenology, Frankish\'s strong illusionism replaces phenomenal realism with introspective misrepresentation of quasi-phenomenal dispositional states. The decisive contemporary dialectic now turns on Chalmers\' Meta-Problem (2018) and Kammerer\'s Illusion Problem (2021): whether cognitive/attention-schema misrepresentation can account for *phenomenal seeming* without covertly presupposing phenomenology.',
    socraticSequence: [
      'When you drag a blue folder icon on your laptop screen, is there a tiny sheet of blue paper inside your CPU—or is the icon a useful user-illusion tracking binary voltage states?',
      'What happens to "pure raw coffee taste" in Dennett\'s Chase & Sanborn puzzle if neither introspection nor brain science can separate shifted qualia from shifted taste preferences?',
      'Now turn the screw on Frankish (Kammerer\'s question): when a bent stick looks bent in water, you have a conscious visual *seeming*—what is a "seeming" when consciousness itself is the illusion?',
    ],
    memorableAnalogy:
      'A sleek desktop GUI folder icon: completely real as a software display representing hardware activity, yet illusory if you search inside the motherboard for tiny cardboard tabs.',
    commonAudienceTrap:
      'Caricaturing Illusionism as "pain doesn\'t hurt" instead of recognizing real physical *quasi-phenomenal* aversive states mislabeled by introspection.',
  },
  {
    id: 'script-gnwt-vs-iit-cogitate',
    topic: 'GNWT vs. IIT 4.0 & the Cogitate Adversarial Test',
    subfield: 'theories-of-consciousness',
    noviceExplanation:
      'Brain scientists split into two big camps over where consciousness lives: GNWT says a sight becomes conscious only when it lights up the front of the brain ("the executive boardroom") so you can talk and act on it. IIT says consciousness lives in the back of the brain ("the sensory mosaic") whenever neurons weave together rich, irreducible information—even without talking about it. In Cogitate, both teams locked in their bets beforehand!',
    expertDefense:
      'Pitting Block\'s P-overflow and IIT 4.0\'s five axiomatic postulates (maximal φ_s in posterior hot zone) against Dehaene\'s fronto-parietal global ignition (GNWT) exposes the classic report-confound trap resolved partly by no-report paradigms (Pitts, Tsuchiya). Pre-registered Cogitate tests (Melloni et al. 2023/2025) delivered asymmetric challenges: sustained posterior content decoding tracked stimulus duration (favoring IIT while hitting GNWT\'s missing PFC offset ignition), yet PFC showed onset decoding and IIT\'s sustained posterior synchrony largely failed.',
    socraticSequence: [
      'When you glance at a 12-letter grid and recall any row after a tone, is that proof you *experienced* all 12 (P without A), or could post-cue attention crystallize vague shapes?',
      'Why did removing button-presses make the famous P3b wave vanish in Pitts and Tsuchiya\'s studies?',
      'If an unfolded feedforward computer network matches every human verbal report while IIT assigns it Φ = 0 (Doerig–Schurger), how can any black-box behavior test arbitrate between them?',
    ],
    memorableAnalogy:
      'A city\'s emergency broadcast siren reaching every department (GNWT) vs. a tightly woven symphony orchestra whose joint harmony disappears if you soundproof the violin section (IIT).',
    commonAudienceTrap:
      'Declaring Cogitate an unqualified victory for either IIT or GNWT, or conflating the testability of IIT\'s posterior cortical hypotheses with the unfalsifiability worry about logic-gate grids.',
  },
  {
    id: 'script-hot-prm-ast',
    topic: 'Higher-Order Thought, Perceptual Reality Monitoring & Attention Schema',
    subfield: 'theories-of-consciousness',
    noviceExplanation:
      'Why doesn\'t every signal hitting your eyes feel conscious? Higher-Order theories say an unconscious visual signal needs a "watcher" in the front of the brain to become conscious: Rosenthal calls it a quiet higher-order thought ("I\'m seeing blue"), Lau calls it a prefrontal reality-check filtering out static, and Graziano says it\'s a simplified control sketch of your own attention!',
    expertDefense:
      'First-order representationalists (Tye\'s PANIC) anchor consciousness in poised, nonconceptual world-directed content, whereas Rosenthal\'s HOT requires an unconscious non-inferential meta-thought satisfying the Transitivity Principle—exposing it to the Empty/Targetless HOT dilemma and animal-cognition challenges. Lau\'s PRM grounds higher-order monitoring in prefrontal Bayesian reality-tagging (explaining blindsight/TMS visibility-accuracy splits), while Graziano\'s AST pivots the second-level model from sensory states to *attention control*, dovetailing with illusionism.',
    socraticSequence: [
      'If a higher-order thought makes a visual state conscious, does the higher-order thought itself have to be conscious—and why doesn\'t Rosenthal fall into an infinite regress?',
      'Suppose neurosurgeons trigger a higher-order thought "I am seeing neon green" while primary visual cortex is completely dark (Empty HOT): is there conscious green or nothing?',
      'How does modeling *attention* (Graziano\'s AST) differ from representing *a mental state* (Rosenthal\'s HOT)?',
    ],
    memorableAnalogy:
      'Air-traffic radar filtering real planes from internal static (Lau\'s PRM) vs. a pilot\'s simplified autopilot icon on a cockpit screen (Graziano\'s AST).',
    commonAudienceTrap:
      'Treating AST as just another name for HOT, or assuming Rosenthal\'s HOT itself must be consciously introspected.',
  },
  {
    id: 'script-locke-to-parfit',
    topic: 'Locke, Reid, Williams & Parfit\'s Fission Revolution',
    subfield: 'self-personal-identity-agency',
    noviceExplanation:
      'What makes 30-year-old you the same person as 5-year-old you? John Locke said: memory! Critics fired back: "You forgot being 5!" and "Suppose your brain splits into two twin bodies—which one is you?" Derek Parfit answered: neither is uniquely "you," yet losing strict uniqueness doesn\'t matter—what matters is that your memories, plans, and love keep flowing forward!',
    expertDefense:
      'Locke\'s forensic consciousness criterion faces Reid\'s transitivity counterexample (Brave Officer) and Butler\'s circularity objection, repaired via Neo-Lockean overlapping chains and Shoemaker/Parfit quasi-memory. Yet Williams\' framing reversal ("The Self and the Future") reveals resilient bodily intuitions, and Parfit\'s Fission and Branch-Line Teletransporter force a clean split between strict 1-to-1 numerical identity and Relation R (connectedness + continuity), showing identity depends on an extrinsic non-branching clause lacking intrinsic prudential value.',
    socraticSequence: [
      'If the General remembers the Officer and the Officer remembers the Boy, why can\'t Locke say General = Boy when the General forgot the Boy completely?',
      'If a torturer tells you "Tomorrow I\'ll wipe your memories, upload Bob\'s memories, and electrocute your body," why do you suddenly care about your body even if you liked the "mind-swap" story?',
      'If losing half your brain and transplanting the left half counts as surviving, how could *also* saving your right half magically turn survival into double death?',
    ],
    memorableAnalogy:
      'A river splitting into two full, thriving delta channels: asking "which channel is numerically identical to the upstream river?" is merely a verbal bookkeeping question, not a hydrological catastrophe.',
    commonAudienceTrap:
      'Confusing psychological *connectedness* (direct memory links) with *continuity* (overlapping chains), or confusing Galen Strawson\'s *Episodic* self with amnesia.',
  },
  {
    id: 'script-free-will-frankfurt-pereboom',
    topic: 'Frankfurt Cases, Basic Argument & Pereboom\'s Manipulation Squeeze',
    subfield: 'self-personal-identity-agency',
    noviceExplanation:
      'Normally we think "you can\'t be blamed unless you could have done otherwise." Harry Frankfurt showed that\'s false: if a hidden microchip would have forced you to vote yes, yet you voted yes entirely on your own while the chip stayed asleep, you\'re still responsible! Then Derk Pereboom pushed back: "What if neuroscientists engineered the very values that made you vote yes?"',
    expertDefense:
      'Frankfurt decouples moral responsibility from leeway (PAP) via counterfactual interveners and models internal agency through second-order volitions—provoking Watson\'s authority objection, the Widerker–Ginet sign dilemma, and Fischer & Ravizza\'s actual-sequence guidance control. Against all compatibilist architectures, Strawson\'s Basic Argument proves *causa sui* desert is impossible under both determinism and indeterminism, while Pereboom\'s Four-Case Manipulation Argument forces compatibilists into costly Soft-Line historicity distinctions or Hard-Line bullet-biting—motivating hard incompatibilism and a public-health quarantine model.',
    socraticSequence: [
      'Why isn\'t Frankfurt\'s "willing addict" off the hook in the way the "unwilling addict" is alienated from his own craving?',
      'If Black\'s brain monitor stayed 100% dormant while Jones freely pulled the trigger, why should an unused backup device excuse Jones?',
      'In Pereboom Case 1, neuroscientists build Plum to pass *every* compatibilist test (reasons-responsiveness, second-order volitions)—if you excuse Case 1, what principled moral barrier stops the slide to Case 4 (ordinary determinism)?',
    ],
    memorableAnalogy:
      'Driving freely into a driveway unaware an invisible magnetic wall blocked the other lane (Frankfurt), versus being secretly built by engineers in a factory so every steering wheel turn feels "freely chosen" (Pereboom).',
    commonAudienceTrap:
      'Thinking Frankfurt\'s Black *causes* Jones\'s choice (Black is strictly counterfactual/dormant!) or thinking Pereboom\'s hard incompatibilism lets violent offenders roam free without quarantine.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Knowledge-How vs. Knowledge-That Pivot',
    subfield: 'hard-problem-qualia',
    mechanics:
      'Defuses anti-physicalist epistemic surprises by reclassifying the agent\'s post-experience gain from new propositional facts to new practical abilities or non-propositional acquaintance.',
    canonicalExamples: ['Lewis & Nemirow Ability Hypothesis', 'Conee\'s Acquaintance Reply', 'Jackson\'s later representationalist shift'],
    recognitionCue: 'Any physicalist reply conceding Mary gains *something* while denying she learns a *non-physical fact*.',
    teachingHook: 'Ask: "Did learning to ride a bike add a new physics equation to Wikipedia, or build a new motor skill?"',
    linkedConceptIds: ['marys-room-knowledge-argument', 'phenomenal-concept-strategy'],
  },
  {
    name: '2D Intensional Coincidence Lock',
    subfield: 'hard-problem-qualia',
    mechanics:
      'Blocks Kripkean a posteriori physicalism by arguing that for phenomenal kinds (like pain), appearance *is* essence—collapsing the gap between epistemic 1-possibility and metaphysical 2-possibility.',
    canonicalExamples: ['Chalmers\' 2D Zombie Argument', 'Kripke\'s "Pain = C-fibers" asymmetry in Naming and Necessity'],
    recognitionCue: 'Any argument comparing "Water = H2O" against "Pain = C-fiber firing."',
    teachingHook: 'Fool\'s gold looks like gold without being gold; "fool\'s pain" that hurts like pain IS pain.',
    linkedConceptIds: ['philosophical-zombies-2d', 'explanatory-gap'],
  },
  {
    name: 'Debunking / Meta-Problem Symmetry',
    subfield: 'hard-problem-qualia',
    mechanics:
      'Argues that if a functional/cognitive story explains *why we make realist claims* without mentioning real qualia, realism loses its evidential anchor—unless qualia themselves cause the reports.',
    canonicalExamples: ['Chalmers\' Meta-Problem (2018)', 'Frankish\'s Illusionism (2016)', 'Kammerer\'s Illusion Problem (2021)'],
    recognitionCue: 'Explaining *beliefs about X* without invoking *X* itself.',
    teachingHook: 'Same move used in moral/religious debunking arguments, now aimed straight at qualia!',
    linkedConceptIds: ['illusion-problem-meta-problem', 'illusionism-quasi-phenomenal'],
  },
  {
    name: 'Hardware Swap & Isomorphism Trap',
    subfield: 'hard-problem-qualia',
    mechanics:
      'Holds fine-grained causal-functional topology constant while changing physical substrate (neurons → silicon) to expose absurd dissociations between inner qualia and calm introspective reports.',
    canonicalExamples: ['Chalmers\' Fading & Dancing Qualia', 'Block\'s China Brain (contrast)', 'Searle\'s Silicon Brain replacement'],
    recognitionCue: 'Gradual or rapid chip-by-chip neural replacement scenarios.',
    teachingHook: 'Can your inner blue fade to gray while your mouth cheerfully reports "vivid sapphire as always!"?',
    linkedConceptIds: ['inverted-and-absent-qualia', 'quining-qualia-heterophenomenology'],
  },
  {
    name: 'First-Order vs. Meta-Representation Axis',
    subfield: 'theories-of-consciousness',
    mechanics:
      'Divides neuro-philosophical theories on whether sensory representation suffices when poised (PANIC/RPT) or requires a second-order indexing mechanism (HOT/HOP/PRM/AST).',
    canonicalExamples: ['Tye\'s PANIC vs. Rosenthal\'s HOT', 'Lau\'s PRM vs. Block\'s Posterior P-consciousness'],
    recognitionCue: 'Debates over prefrontal cortex necessity, blindsight, and infant/animal consciousness.',
    teachingHook: 'Ask: "Is sensory signal + poise enough, or does the brain need an internal watcher?"',
    linkedConceptIds: ['first-order-representationalism', 'higher-order-thought-hop', 'perceptual-reality-monitoring'],
  },
  {
    name: 'Unfolding & Behavioral-Equivalence Trilemma',
    subfield: 'theories-of-consciousness',
    mechanics:
      'Constructs two mathematically input-output-equivalent systems (recurrent vs. unfolded feedforward) that receive opposite consciousness verdicts under structural theories—forcing a clash between report-calibration and substrate theory.',
    canonicalExamples: ['Doerig–Schurger Unfolding Argument against IIT', 'Kleiner–Hoel Falsification Theorems'],
    recognitionCue: 'Any proof using universal function approximation to collapse recurrent circuits into feedforward equivalents.',
    teachingHook: 'If two black boxes answer identically forever, how do we justify trusting one\'s "I feel!" and calling the other a zombie?',
    linkedConceptIds: ['unfolding-argument', 'iit-axioms-postulates', 'iit-pseudoscience-debate'],
  },
  {
    name: 'Adversarial Pre-Registration Filter',
    subfield: 'theories-of-consciousness',
    mechanics:
      'Forces rival theories to commit publicly to mutually exclusive neural signatures *before* data collection, preventing post-hoc storytelling after messy neuroimaging arrives.',
    canonicalExamples: ['Cogitate Consortium (GNWT vs. IIT)', 'Pitts/Tsuchiya No-Report P3b control'],
    recognitionCue: 'Onset/offset PFC ignition vs. sustained posterior hot-zone decoding.',
    teachingHook: 'Lock the predictions in an envelope *before* scanning the first brain.',
    linkedConceptIds: ['cogitate-adversarial-collaboration', 'global-neuronal-workspace', 'iit-axioms-postulates'],
  },
  {
    name: 'Sortal Disambiguation (Soul vs. Animal vs. Person)',
    subfield: 'self-personal-identity-agency',
    mechanics:
      'Resolves apparent paradoxes of survival by asking *which kind of thing* ("human animal" vs. "psychological person" vs. "minimal subject") the persistence criterion tracks.',
    canonicalExamples: ['Locke\'s Prince & Cobbler', 'Olson\'s Animalism Cerebrum-Transplant', 'Zahavi Minimal vs. Schechtman Narrative'],
    recognitionCue: 'Whenever one camp says "you moved with your memories" and the other says "you stayed in the vegetative body."',
    teachingHook: 'Always ask: "Identity of *what*—organism, memory-stream, or synchronic subject?"',
    linkedConceptIds: ['lockean-memory-criterion', 'minimal-vs-narrative-self'],
  },
  {
    name: 'Transitivity & Circularity Patch Cycle',
    subfield: 'self-personal-identity-agency',
    mechanics:
      'Replaces a naive non-transitive or circular criterion (direct veridical memory) with overlapping causal chains and identity-neutral traces (*quasi-memory*), only to discover the repaired relation allows 1-to-2 branching.',
    canonicalExamples: ['Reid\'s Brave Officer → Parfit Continuity', 'Butler\'s Circularity → Shoemaker Q-Memory'],
    recognitionCue: 'General-Officer-Boy forgetting or "remembering someone else\'s past."',
    teachingHook: 'Fixing transitivity and circularity gets you Relation R—which promptly splits in Fission!',
    linkedConceptIds: ['reid-butler-objections', 'parfit-reductionism-relation-r'],
  },
  {
    name: 'Perspective-Flip Framing Inversion',
    subfield: 'self-personal-identity-agency',
    mechanics:
      'Presents an identical physical/neurological intervention twice—once in third-person swap language, once in first-person sequential language—to expose hidden biases in survival intuitions.',
    canonicalExamples: ['Bernard Williams\' "The Self and the Future"', 'Parfit\'s Teletransporter vs. Branch-Line'],
    recognitionCue: 'Two stories sharing identical physical blueprints yet generating opposite fear verdicts.',
    teachingHook: 'Swapping bodies sounds painless; "erasing your mind before torturing your body" sounds terrifying!',
    linkedConceptIds: ['williams-bodily-continuity', 'fission-and-teletransportation'],
  },
  {
    name: 'Counterfactual-Intervener Isolation',
    subfield: 'self-personal-identity-agency',
    mechanics:
      'Inserts a dormant backup prevener to eliminate all alternative possibilities *without* touching the actual causal sequence, testing whether moral responsibility tracks leeway or actual-sequence ownership.',
    canonicalExamples: ['Frankfurt\'s Black & Jones (1969)', 'Pereboom\'s Tax Evasion Blockage FSC', 'Widerker–Ginet prior-sign dilemma'],
    recognitionCue: 'A device/barrier that *would* have fired *if* the agent wavered, yet never actually fired.',
    teachingHook: 'Unused safety nets don\'t cause your jump—and dormant brain chips don\'t excuse your choice.',
    linkedConceptIds: ['frankfurt-cases-pap', 'frankfurt-hierarchical-mesh'],
  },
  {
    name: 'Manipulation Continuum Squeeze',
    subfield: 'self-personal-identity-agency',
    mechanics:
      'Engineers a covertly controlled agent who satisfies *every* compatibilist criterion (rationality, endorsement, non-coercion), then slides smoothly from neuro-control to ordinary determinism to refute compatibilism.',
    canonicalExamples: ['Pereboom\'s Four-Case Professor Plum', 'Mele\'s Zygote Argument', 'McKenna Hard-Line vs. Soft-Line'],
    recognitionCue: 'Cases 1 → 2 → 3 → 4 sliding from neuroscientist control to deterministic physics.',
    teachingHook: 'If compatibilism blesses Case 1, it blesses puppets; if it excuses Case 1, it can\'t distinguish Case 4!',
    linkedConceptIds: ['pereboom-manipulation-hard-incompatibilism', 'strawson-basic-argument'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Content & Externalism',
    bridgeConcept: 'Representationalism & Inverted Earth',
    structuralParallel:
      'Tye\'s PANIC and Dretske\'s teleosemantic externalism attempt to reduce phenomenal qualia to externalist intentional content, colliding head-on with Block\'s Inverted Earth thought experiment.',
    keyContrast:
      'Suite 02 examines how mental states get truth-conditions and wide content; Suite 03 asks whether wide content ever captures phenomenal feel.',
    teachingBridge:
      'Pair Putnam\'s Twin Earth (wide belief content) directly with Block\'s Inverted Earth (narrow qualia vs. wide color content).',
  },
  {
    targetSuiteId: 'cogsci-4e-predictive',
    targetSuiteTitle: '4E Cognition & Predictive Processing',
    bridgeConcept: 'Predictive Coding & Quasi-Phenomenal Illusionism',
    structuralParallel:
      'Predictive-processing models of interoceptive/perceptual priors inform both Graziano\'s Attention Schema Theory and predictive accounts of how introspection generates Frankish\'s quasi-phenomenal illusion.',
    keyContrast:
      '4E/Predictive approaches emphasize organism-environment coupling and active inference; Suite 03 probes whether predictive precision-weighting dissolves or relocates the Hard Problem.',
    teachingBridge:
      'Show how high-level precision estimates on attentional states mirror Graziano\'s attention schema.',
  },
  {
    targetSuiteId: 'cogsci-architecture-concepts',
    targetSuiteTitle: 'Modularity, Concepts & Metacognition',
    bridgeConcept: 'Metacognition, Sperling Overflow & Phenomenal Concepts',
    structuralParallel:
      'Lau\'s Perceptual Reality Monitoring and Type-B Phenomenal Concept Strategy rely directly on cognitive architecture distinctions between nonconceptual sensory buffers, metacognitive confidence, and isolated recognitional concepts.',
    keyContrast:
      'Suite 06 examines concept possession and modularity broadly; Suite 03 deploys those mechanisms to solve Mary\'s Room and blindsight.',
    teachingBridge:
      'Use Sperling iconic memory vs. working memory to bridge cognitive architecture and P-vs.-A overflow.',
  },
  {
    targetSuiteId: 'neuro-reduction-mechanisms',
    targetSuiteTitle: 'Neuroreductionism, Mechanisms & Fallacies',
    bridgeConcept: 'Explanatory Gap vs. Mechanistic Explanation',
    structuralParallel:
      'Levine\'s Explanatory Gap and Dennett\'s Heterophenomenology intersect directly with Craver\'s mechanistic explanation and eliminative materialism: does mapping multilevel neural mechanisms explain consciousness or leave an irreducible remainder?',
    keyContrast:
      'Suite 07 critiques naive Nagel reductions and mereological fallacies; Suite 03 tests whether *even* ideal multilevel mechanisms close the Hard Problem.',
    teachingBridge:
      'Contrast "pain = C-fibers" (crude identity) with Craver-style multilevel mechanisms—and ask whether Chalmers\' zombie still survives.',
  },
  {
    targetSuiteId: 'neuro-self-psychiatry',
    targetSuiteTitle: 'Self-Model Theory, Psychiatry & Neuroethics',
    bridgeConcept: 'Minimal For-Me-Ness, Metzinger\'s PSM & Ipseity Disorders',
    structuralParallel:
      'Zahavi\'s pre-reflective *for-me-ness*, Schechtman\'s narrative self, and Frankish\'s illusionism link directly to Metzinger\'s Phenomenal Self-Model (transparency → naive ego realism) and clinical disorders like depersonalization and thought insertion.',
    keyContrast:
      'Suite 03 develops the classical Lockean/Parfitian/Zahavi metaphysics; Suite 09 explores neuropsychiatric breakdowns and computational self-models.',
    teachingBridge:
      'Compare Dennett\'s "Center of Narrative Gravity" with Metzinger\'s "Nobody ever was or had a self."',
  },
  {
    targetSuiteId: 'ai-ethics-responsibility-welfare',
    targetSuiteTitle: 'Responsibility Gaps, LAWS & Digital Minds',
    bridgeConcept: 'AI Moral Status, Suffering Risk & Moral Responsibility Gaps',
    structuralParallel:
      'Whether artificial agents possess P-consciousness (IIT vs. GNWT/AST vs. Illusionism) governs AI moral patienthood, while Frankfurtian guidance control and Pereboom\'s hard incompatibilism reshape human/AI responsibility gaps.',
    keyContrast:
      'Suite 03 establishes theoretical criteria for sentience and desert; Suite 15 applies them to LAWS accountability and digital welfare.',
    teachingBridge:
      'Ask: "If IIT says a feedforward LLM has Φ = 0 while AST says an attention-schema robot models awareness, which theory sets our AI welfare policy?"',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-easy-means-solved',
    trapName: 'Chalmers\' "Easy Problems" = Already Solved / Trivial',
    subfield: 'hard-problem-qualia',
    severity: 'Classic',
    confusedPair: 'Conceptually Tractable via Mechanism vs. Scientifically Finished',
    whySmartLearnersFallForIt:
      'The word "Easy" sounds dismissive of neuroscientists\' century-long labor.',
    exactDistinction:
      'Chalmers stresses the Easy Problems may take a century of brilliant neuroscience; he calls them "easy" strictly because we know *what kind of explanation* (functional/mechanistic decomposition) counts as a solution, unlike the Hard Problem.',
    primarySourceDisproof: 'David Chalmers, "Facing Up to the Problem of Consciousness" (1995), §2.',
    quickDiagnosticTest: 'Substitute "functionally tractable" for "easy" to check whether the statement still holds.',
    argueToExposeIt: 'Point out that mapping every cortical circuit for attention is monumentally hard engineering—yet still conceptually an Easy Problem.',
  },
  {
    id: 'dist-jackson-still-dualist',
    trapName: 'Frank Jackson Remained an Epiphenomenalist Forever',
    subfield: 'hard-problem-qualia',
    severity: 'Subtle',
    confusedPair: '1982–1986 Jackson (Knowledge Argument) vs. Post-1998 Jackson (Physicalist Recantation)',
    whySmartLearnersFallForIt:
      'Introductory textbooks almost exclusively teach the 1982/1986 Mary papers and omit his later shift.',
    exactDistinction:
      'By 1998–2003 ("Postscript on Qualia," "Mind and Illusion"), Jackson recanted anti-physicalism, concluding that epiphenomenalism undermines how we know and talk about qualia and endorsing physicalist representationalism.',
    primarySourceDisproof: 'Frank Jackson, "Mind and Illusion", Royal Institute of Philosophy Supplement 53 (2003).',
    quickDiagnosticTest: 'Check the publication year in the prompt: 1982/1986 = epiphenomenalist; 1998/2003 = physicalist representationalist.',
    argueToExposeIt: 'Cite Jackson\'s own worry: if qualia are epiphenomenal, how could Mary\'s qualia cause her to say "Aha!"?',
  },
  {
    id: 'dist-chalmers-anti-silicon',
    trapName: 'Chalmers\' Anti-Physicalism Entails Silicon Can\'t Be Conscious',
    subfield: 'hard-problem-qualia',
    severity: 'Lethal',
    confusedPair: 'Anti-Physicalism (Chalmers) vs. Biological Naturalism (Searle)',
    whySmartLearnersFallForIt:
      'People assume dualists/anti-physicalists oppose AI consciousness while physicalists support it.',
    exactDistinction:
      'Via his Fading and Dancing Qualia arguments, Chalmers defends *Organizational Invariance*: any silicon system preserving fine-grained functional organization *must* have identical qualia (via psychophysical laws), directly opposing Searle\'s biological chauvinism.',
    primarySourceDisproof: 'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995); The Conscious Mind, Ch. 7.',
    quickDiagnosticTest: 'Ask: Does the author endorse substrate-neutral Organizational Invariance (Chalmers) or biological causal powers (Searle)?',
    argueToExposeIt: 'Remember: Chalmers is a *non-reductive functionalist* about consciousness correlation—same functional wiring, same qualia!',
  },
  {
    id: 'dist-type-a-vs-type-b',
    trapName: 'Type-A vs. Type-B Physicalism',
    subfield: 'hard-problem-qualia',
    severity: 'Subtle',
    confusedPair: 'Denying the Epistemic Gap (Type-A) vs. Granting Epistemic Gap Without Dualism (Type-B)',
    whySmartLearnersFallForIt:
      'Both are materialist physicalist camps denying ontological zombies.',
    exactDistinction:
      'Type-A physicalists (Dennett, analytic functionalists, Frankish) deny zombies are ideally conceivable—no epistemic gap remains once functions are known. Type-B physicalists (Loar, Papineau, Balog) *grant* zombies are conceivable and Mary gets an epistemic surprise, explaining the gap via isolated phenomenal concepts.',
    primarySourceDisproof: 'David Chalmers, "Consciousness and Its Place in Nature" (2003), §§3–4.',
    quickDiagnosticTest: 'Ask: "Are zombies ideally conceivable?" Type-A says NO; Type-B says YES (but metaphysically impossible!).',
    argueToExposeIt: 'Point out that Type-B accepts a brute *a posteriori* identity like Water = H2O without accepting an *a priori* entailment.',
  },
  {
    id: 'dist-dennett-denies-reports',
    trapName: 'Heterophenomenology Ignores First-Person Experience Reports',
    subfield: 'hard-problem-qualia',
    severity: 'Classic',
    confusedPair: 'Methodological Neutrality on Metaphysics of Reports vs. Behaviorist Dismissal of Reports',
    whySmartLearnersFallForIt:
      'Dennett\'s hostility toward "qualia" is misread as hostility toward talking about inner life.',
    exactDistinction:
      'Heterophenomenology takes verbal reports *extremely* seriously as the primary empirical data—granting subjects authority on *how things seem*—while refusing to assume those reports describe non-functional mental paint.',
    primarySourceDisproof: 'Daniel Dennett, Consciousness Explained (1991), Ch. 4; "Who\'s on First?" (2003).',
    quickDiagnosticTest: 'Check whether the method discards reports (behaviorism) or catalogs them as a "heterophenomenological text" (Dennett).',
    argueToExposeIt: 'Dennett explicitly calls heterophenomenology the *only* scientific way to respect subjective reports without Cartesian mysticism.',
  },
  {
    id: 'dist-hot-must-be-conscious',
    trapName: 'Rosenthal\'s Higher-Order Thoughts Must Themselves Be Conscious',
    subfield: 'theories-of-consciousness',
    severity: 'Classic',
    confusedPair: 'Unconscious HOT Making First-Order State Conscious vs. Introspective Third-Order Thought',
    whySmartLearnersFallForIt:
      'It feels intuitive that "thinking about seeing red" must be a conscious thought—triggering a fake infinite regress.',
    exactDistinction:
      'In Rosenthal\'s HOT theory, the higher-order thought that makes a sensory state conscious is *ordinarily unconscious*; it only becomes conscious during deliberate *introspection* (when targeted by a third-order thought), cleanly halting infinite regress.',
    primarySourceDisproof: 'David Rosenthal, Consciousness and Mind (2005), Ch. 1–2.',
    quickDiagnosticTest: 'Ask: Does everyday conscious vision require *introspecting* your thought, or an *unconscious* HOT?',
    argueToExposeIt: 'Show that if HOTs had to be conscious, Rosenthal\'s theory would explode immediately—hence unconscious HOTs are foundational to his architecture.',
  },
  {
    id: 'dist-iit-equals-shannon-info',
    trapName: 'IIT\'s Φ = Standard Shannon Mutual Information',
    subfield: 'theories-of-consciousness',
    severity: 'Lethal',
    confusedPair: 'Intrinsic Cause-Effect Integrated Information (Φ) vs. Extrinsic Shannon Channel Capacity',
    whySmartLearnersFallForIt:
      'Both use the word "information" and Greek notation in neuroscience.',
    exactDistinction:
      'Shannon information is observer-relative, extrinsic, and purely correlational (even a bundle of uncoupled hard drives stores vast Shannon bits with Φ = 0). IIT\'s Φ measures *intrinsic, compositional causal power* above the minimum information partition (MIP).',
    primarySourceDisproof: 'Albantakis et al., "IIT 4.0" (2023), Box 1 & Methods.',
    quickDiagnosticTest: 'Check what happens to a 1-terabyte flash drive: enormous Shannon capacity, near-zero IIT Φ.',
    argueToExposeIt: 'Contrast a digital camera sensor (high Shannon info, disconnected pixels → Φ ≈ 0) with a recurrent thalamocortical loop.',
  },
  {
    id: 'dist-cogitate-iit-total-win',
    trapName: 'Cogitate Proved IIT Right and Refuted GNWT Completely',
    subfield: 'theories-of-consciousness',
    severity: 'Subtle',
    confusedPair: 'Mixed Adversarial Results vs. Total Empirical Victory',
    whySmartLearnersFallForIt:
      'Sensationalized 2023 press headlines framed Cogitate as a dramatic knockout.',
    exactDistinction:
      'Cogitate challenged *both* theories: GNWT failed its stimulus-offset PFC ignition prediction (and lacked predicted long-duration PFC maintenance), while IIT failed its sustained posterior synchronization prediction and faced positive PFC category decoding at onset.',
    primarySourceDisproof: 'Cogitate Consortium (Melloni et al., 2023/2025).',
    quickDiagnosticTest: 'Ask: "Did IIT\'s predicted sustained posterior synchrony succeed?" If a summary claims yes, it misreads Cogitate.',
    argueToExposeIt: 'Summarize the exact scorecard: sustained posterior decoding (+IIT / -GNWT), PFC onset decoding (+GNWT / nuance for IIT), absent PFC offset (-GNWT), absent sustained posterior synchrony (-IIT).',
  },
  {
    id: 'dist-gnwt-explains-p-overflow',
    trapName: 'GNWT Accepts Unbroadcast Phenomenal Overflow',
    subfield: 'theories-of-consciousness',
    severity: 'Classic',
    confusedPair: 'Preconscious Unattended Representation (Subliminal/Unconscious in GNWT) vs. Unaccessed Phenomenology (Block)',
    whySmartLearnersFallForIt:
      'Both Dehaene and Block accept rich iconic traces in early sensory cortex before attention.',
    exactDistinction:
      'Dehaene classifies strong sensory activity *outside* the global workspace as **preconscious** (not yet consciously experienced!), whereas Block treats Sperling\'s pre-cue array as **phenomenally conscious** (P without A).',
    primarySourceDisproof: 'Dehaene, Changeux et al., TiCS (2006); Block, BBS (2007).',
    quickDiagnosticTest: 'Does an un-attended iconic trace count as *conscious* or *preconscious* (unconscious)?',
    argueToExposeIt: 'For GNWT, global broadcast IS consciousness; there is no unbroadcast P-consciousness.',
  },
  {
    id: 'dist-reid-vs-butler',
    trapName: 'Swapping Reid\'s Objection and Butler\'s Objection to Locke',
    subfield: 'self-personal-identity-agency',
    severity: 'Classic',
    confusedPair: 'Reid (Transitivity / Brave Officer) vs. Butler (Circularity of Memory)',
    whySmartLearnersFallForIt:
      'Both are 18th-century British critics targeting Locke\'s Essay II.xxvii.',
    exactDistinction:
      'Thomas Reid\'s *Brave Officer* attacks **transitivity** (General remembers Officer, Officer remembers Boy, General forgets Boy → C = B ∧ B = A ∧ C ≠ A). Joseph Butler\'s critique attacks **circularity** (distinguishing real memory from delusion presupposes the very personal identity Locke wants to define).',
    primarySourceDisproof: 'Thomas Reid (1785), Essay III.6; Joseph Butler (1736), "Of Personal Identity."',
    quickDiagnosticTest: 'Mnemonic: **R**eid = **R**elay/Transitivity (Brave Officer); **B**utler = **B**egging the question (Circularity).',
    argueToExposeIt: 'Show how Neo-Lockeans need *two* separate fixes: overlapping chains for Reid, quasi-memory for Butler.',
  },
  {
    id: 'dist-episodic-means-amnesia',
    trapName: 'Galen Strawson\'s "Episodic" = Memory Loss / Impulsive Living',
    subfield: 'self-personal-identity-agency',
    severity: 'Subtle',
    confusedPair: 'Lack of Diachronic Self-Identification vs. Cognitive Amnesia or Moral Recklessness',
    whySmartLearnersFallForIt:
      'In psychology, "episodic memory" means autobiographical recall; in Strawson, "Episodic" means *non-diachronic self-experience*.',
    exactDistinction:
      'Strawson\'s Episodics possess normal factual memory and future planning; they simply do not experience *themselves* ("I-star," the inner self) as persisting from childhood into old age, nor do they construe life as a dramatic narrative.',
    primarySourceDisproof: 'Galen Strawson, "Against Narrativity", Ratio 17 (2004), §§2–4.',
    quickDiagnosticTest: 'Ask: Can an Episodic remember her 10th birthday and keep a 10-year mortgage? Strawson answers YES to both.',
    argueToExposeIt: 'Cite Montaigne or Strawson himself: crystal-clear biographical recall paired with zero felt identity with the child-self.',
  },
  {
    id: 'dist-black-causes-jones',
    trapName: 'Frankfurt\'s Intervener (Black) Causes Jones\'s Action',
    subfield: 'self-personal-identity-agency',
    severity: 'Lethal',
    confusedPair: 'Dormant Counterfactual Intervener vs. Actual-Sequence Mind Control',
    whySmartLearnersFallForIt:
      'In both cases a neuroscientist has an active-capable chip inside Jones\'s skull.',
    exactDistinction:
      'If Black\'s chip *actually fired* and caused Jones to pull the trigger, Jones would be excused! The entire point of a Frankfurt Case is that Black stays **100% dormant** in the actual sequence while eliminating alternatives counterfactually.',
    primarySourceDisproof: 'Harry Frankfurt, "Alternate Possibilities and Moral Responsibility" (1969), pp. 835–837.',
    quickDiagnosticTest: 'Did the chip fire? NO = Frankfurt Case (responsible despite no alternatives); YES = Manipulation/Coercion (excused).',
    argueToExposeIt: 'Contrast Frankfurt\'s dormant monitor directly with Pereboom\'s Case 1 where neuroscientists *actively* push Plum\'s buttons.',
  },
  {
    id: 'dist-pereboom-hard-determinist',
    trapName: 'Pereboom Is a Hard Determinist Who Endorses Pure Determinism',
    subfield: 'self-personal-identity-agency',
    severity: 'Subtle',
    confusedPair: 'Hard Determinism (Determinism True → No Free Will) vs. Hard Incompatibilism (No Free Will Whether Deterministic or Indeterministic)',
    whySmartLearnersFallForIt:
      'Both deny moral desert and both oppose compatibilism and libertarianism.',
    exactDistinction:
      'Hard *determinism* asserts determinism is true and incompatible with free will. Pereboom\'s *hard incompatibilism* remains agnostic on determinism vs. quantum indeterminism, arguing free will/basic desert is incompatible with *determinism* (Four-Case Manipulation) AND unavailable under realistic *indeterminism* (luck/disappearing-agent objections).',
    primarySourceDisproof: 'Derk Pereboom, Living Without Free Will (2001), Ch. 4–5.',
    quickDiagnosticTest: 'Check whether the author commits to determinism (Hard Determinist) or rejects desert under *both* determinism and indeterminism (Hard Incompatibilist).',
    argueToExposeIt: 'Point out Pereboom\'s explicit rejection of *both* compatibilism and event-causal/agent-causal libertarianism.',
  },
];
