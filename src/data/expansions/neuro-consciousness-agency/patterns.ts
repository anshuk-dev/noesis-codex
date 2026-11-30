import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy';

export const addedWisdom: string[] = [
  'Crick–Koch\'s NCC is a *minimal sufficient mechanism*, not a mere brain region that lights up; Chalmers splits content-specific NCCs from background state-enabling NCCs like brainstem arousal.',
  'Aru et al.\'s three-way split (NCC-pr, NCC-substrate, NCC-co) explains why P3b fooled GNWT for years: explicit reporting manufactures massive fronto-parietal consequences after perception already occurred.',
  'No-report paradigms (OKN, pupil size, passive viewing) strip out motor-planning P3b signals, yet they cannot guarantee zero covert mind-wandering—the classic "no-report ≠ no-cognition" caveat.',
  'Cogitate (2023/2025) delivered a symmetric empirical check: sustained posterior decoding tracking stimulus duration favored IIT and damaged GNWT\'s missing PFC offset ignition, while absent sustained posterior synchrony hit IIT.',
  'Fink (2016) shows finding an NCC requires more than correlating N with P: neural similarity geometry must mirror phenomenal similarity geometry (structural isomorphism).',
  'Pain is dual-matrix: lateral S1/S2 encodes *where and how sharp*, medial dACC/anterior insula encodes *suffering*—proven by pain asymbolia patients who feel pinpricks without minding them.',
  'Libet himself was NOT a hard determinist: he proposed a 150–200 ms conscious "free won\'t" veto window—though critics ask whether deciding to veto has its own unconscious neural precursors.',
  'Haynes/Soon fMRI decoding (7–10 s early in BA10/precuneus) hits ~60% accuracy on arbitrary L/R button clicks—a weak statistical nudge, not 100% causal fate.',
  'Schurger\'s (2012) leaky stochastic accumulator turns Libet upside down: back-averaging from movement onset selects moments when random 1/f noise crossed threshold, fabricating an apparent pre-decided ramp.',
  'Maoz et al. (2019) completed Schurger\'s empirical proof: the Readiness Potential precedes arbitrary coin-flip clicks yet vanishes before meaningful $1,000 charity decisions.',
  'Gazzaniga\'s Left-Hemisphere Interpreter confabulates coherent stories ("shovel for the chicken shed") whenever speech centers lack causal access to mute right-hemisphere stimuli.',
  'Split-brain unity spans four clean options: Two Minds (Sperry), Indeterminate Count (Nagel), Serial Switch (Bayne), and Divided Perception / Undivided Agency (Pinto et al. 2017).',
  'Marr\'s three levels are *loosely* constrained, not uniquely 1-to-1: the same computational problem allows multiple algorithms, and the same algorithm allows distinct neural or silicon implementations.',
  'Shea\'s Varitel Semantics proves mere stimulus correlation is not neural representation—a downstream consumer circuit must *exploit* structural or correlational correspondence via stabilizing functions.',
  'Robins vs. De Brigard hinges on *misremembering* (DRM errors anchored to a retained engram trace) vs. *confabulation* (trace-free fabrication); meanwhile Barrett\'s constructed emotion explains variable emotional categories via predictive allostatic core affect rather than hardwired fingerprints.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-cogitate-no-report',
    topic: 'No-Report Paradigms, P3b Confounds & the Cogitate Verdict',
    subfield: 'ncc-adversarial-collaborations',
    noviceExplanation:
      'Imagine trying to study what brain waves happen when you *see* a photo, but you make everyone press a button every time they see one. Half the brain activity you measure comes from deciding to press the button, not seeing! When scientists stopped asking for button presses ("no-report paradigms"), the famous front-of-brain P3b wave vanished—setting up the Cogitate showdown between front-of-brain (GNWT) and back-of-brain (IIT).',
    expertDefense:
      'Isolating constitutive NCC-substrates from upstream attentional prerequisites (NCC-pr) and downstream report/memory consequences (NCC-co, Aru et al. 2012) exposed how classic P3b signatures track task relevance rather than phenomenal awareness (Pitts 2014; Tsuchiya 2015). Pre-registered across fMRI, MEG, and iEEG, Cogitate (2023/2025) found sustained posterior content decoding tracking stimulus duration without GNWT\'s predicted PFC offset ignition—yet equally falsified IIT\'s predicted sustained posterior inter-areal synchrony.',
    socraticSequence: [
      'If a subject sees a suprathreshold shape clearly during an unrelated task and P3b disappears completely, can P3b be *necessary* for conscious sight?',
      'Wait—when you remove button presses, how do you know *trial-by-trial* which image the subject saw in binocular rivalry without sneaking back into report?',
      'Given Cogitate\'s scorecard—sustained posterior content decoding without sustained posterior synchrony, and onset PFC decoding without offset ignition—which auxiliary hypothesis is easiest for each camp to revise cleanly?',
    ],
    memorableAnalogy:
      'Measuring an orchestra\'s music with microphones taped to the applause-clapping audience: once you mute the clapping (no-report), you finally hear whether the front brass section or the back string section is actually carrying the melody.',
    commonAudienceTrap:
      'Declaring Cogitate an outright win for IIT or GNWT, or assuming "no-report" automatically eliminates all covert cognition and silent inner speech.',
  },
  {
    id: 'script-pain-asymbolia-matrix',
    topic: 'Dual Pain Matrix, Pain Asymbolia & Aydede vs. Perceptualism',
    subfield: 'ncc-adversarial-collaborations',
    noviceExplanation:
      'We usually assume pain is one simple thing: poke skin → nerve fires → brain feels hurt. Neurology shows pain actually splits into two tracks: a GPS wire telling you *where and how sharp* it is, and an alarm wire making it *horrible*. People with pain asymbolia lose that second alarm wire—they still feel the needle prick accurately, yet laugh because it doesn\'t bother them at all!',
    expertDefense:
      'Ascending spinothalamic pathways diverge into lateral sensory-discriminative (VPL/S1/S2) and medial affective-motivational (dACC/anterior insula) sub-networks modulated top-down by PAG–RVM gates (Melzack & Wall; Hardcastle). Pain asymbolia (posterior insular disconnection) preserves sensory damage localization while abolishing unpleasantness, refuting naive non-evaluative perceptualism and grounding Aydede\'s critique of externalist transparency alongside the 2020 IASP definition.',
    socraticSequence: [
      'If pain simply equals nociceptor firing, how can soldiers in combat take severe shrapnel wounds with zero felt pain until hours later?',
      'In pain asymbolia, the patient says "Yes, that\'s a sharp needle pain on my forearm," yet refuses to withdraw their hand. What exact component went missing?',
      'If pain\'s awfulness is inside the medial affective reaction rather than in the injured toe itself, can pure externalist representationalism explain what hurts?',
    ],
    memorableAnalogy:
      'A dashboard warning screen that still reads "ENGINE OVERHEATING 300F" (lateral S1/S2) after someone unplugged the ear-splitting alarm horn (medial insula/dACC).',
    commonAudienceTrap:
      'Equating nociception with conscious pain, or confusing pain asymbolia (sensory intact, affect gone) with congenital insensitivity to pain (nociception absent).',
  },
  {
    id: 'script-libet-schurger-maoz',
    topic: 'From Libet\'s Readiness Potential to Schurger\'s Noise & Maoz\'s Meaningful Choices',
    subfield: 'neuroscience-free-will-splitbrain',
    noviceExplanation:
      'You\'ve probably heard the viral claim: "Brain scans predict your decision half a second—or even 10 seconds!—before you know it, so free will is an illusion!" Look closer: those experiments forced people to flick their wrists for *no reason at all*. Aaron Schurger proved the brain wave was just random background static crossing a trigger line—and Uri Maoz showed that when people make *real* choices (like donating $1,000), that wave disappears!',
    expertDefense:
      'Libet (1983) observed SMA Readiness Potential onset (~ -550 ms) preceding conscious W-time (~ -200 ms), while Soon/Haynes (2008) decoded arbitrary L/R choices ~7–10 s ahead at ~60% accuracy in BA10/precuneus. Mele (2009) separated early urges from settled proximal/distal intentions; Schurger et al. (2012) demonstrated via leaky drift-diffusion modeling that back-averaging onto threshold crossings manufactures an illusory ramp from spontaneous 1/f noise; and Maoz et al. (2019) confirmed empirically that the RP vanishes in deliberate value-laden charity choices.',
    socraticSequence: [
      'If you average ocean wave heights during the 5 seconds right *before* surfers catch a wave, you\'ll see a smooth upward ramp. Did the ocean "decide" to launch the surfer 5 seconds earlier?',
      'Why does Haynes\'s 60% fMRI decoding accuracy 7 seconds early fall far short of proving deterministic unconscious commitment?',
      'When Maoz replaces arbitrary clicks with $1,000 charity choices and the RP disappears, does that mean deliberate choices have no neural causes—or that they aren\'t driven by random tie-breaking noise?',
    ],
    memorableAnalogy:
      'An ocean wave rising before a surfer stands up: back-averaging creates the illusion of an early "plan," when actually the surfer just waited for random chop to cross a threshold height.',
    commonAudienceTrap:
      'Thinking Schurger or Maoz prove immaterial dualism ("deliberate choices have no brain activity"), or forgetting that Libet himself tried to rescue agency via "free won\'t."',
  },
  {
    id: 'script-split-brain-unity',
    topic: 'Split-Brain Patients: Gazzaniga\'s Interpreter, Nagel, Bayne & Pinto (2017)',
    subfield: 'neuroscience-free-will-splitbrain',
    noviceExplanation:
      'When epilepsy surgery cuts the bridge between brain halves, flashing a snow shovel cue only to the mute right brain makes the left hand grab a shovel—and the talking left brain instantly invents a fake reason ("to clean the chicken shed!"). Does that mean there are *two* people inside one skull? Surprisingly, 2017 experiments by Yair Pinto showed patients can still respond to either side using *either* hand or voice—perception split, yet conscious agency stayed remarkably whole!',
    expertDefense:
      'Tachistoscopic callosotomy studies reveal lateralized sensory disconnection and Gazzaniga\'s Left-Hemisphere Interpreter confabulating post-hoc coherence. Philosophically, Nagel (1971) argued neither "one" nor "two" minds holds determinately; Bayne (2010) defended single-subject unity via a subcortical attentional Switch Model; and Pinto et al. (2017) empirically overturned strict effector-locking by showing cross-midline perceptual comparison fails while response-effector access (verbal or bilateral motor) remains undivided.',
    socraticSequence: [
      'In Gazzaniga\'s chicken-claw/snow-shovel trial, is the patient lying when he talks about cleaning the chicken shed, or genuinely confabulating?',
      'If the patient navigates traffic smoothly and plays piano outside the lab, why does Nagel say "two separate minds" fails just as badly as "one unified mind"?',
      'How does Pinto et al.\'s (2017) finding—verbal and bilateral reporting of *both* hemifields despite broken cross-midline comparison—challenge both textbook Two-Minds lore and pure Switch models?',
    ],
    memorableAnalogy:
      'Two security cameras feeding separate monitors that can no longer compare images side-by-side (divided perception), yet both wired into one unified alarm console where either button or loudspeaker can react to either camera (undivided agency).',
    commonAudienceTrap:
      'Claiming split-brain patients act confused in everyday life (they scan eyes freely!) or conflating Interpreter confabulation with deliberate deception.',
  },
  {
    id: 'script-marr-shea-engrams-memory',
    topic: 'Marr, Shea\'s Varitel Semantics, Tonegawa Engrams & Robins vs. De Brigard',
    subfield: 'neural-representation-memory',
    noviceExplanation:
      'How does a clump of brain cells *mean* something—or *remember* your childhood? David Marr splits explanation into three levels (goal, recipe, wiring), Nicholas Shea adds that a brain map only *represents* if downstream brain systems actually *use* it, and memory scientists proved physical engram cells exist with lasers—sparking a huge fight over whether forgetting-with-errors (*misremembering*) still needs those physical traces.',
    expertDefense:
      'Marr\'s tri-level framework separates Computational function, Algorithmic representation, and Implementational hardware without collapsing them. Shea (2018) grounds subpersonal content in Varitel Semantics—requiring consumer exploitation of structural correspondence or correlational indicators stabilized by teleological functions. In memory, Tonegawa\'s c-Fos/ChR2 optogenetic tagging confirms Semonian engrams (and false-memory context-merging), which Sarah Robins (2016) deploys against De Brigard/Michaelian Simulationism to preserve the causal boundary between trace-anchored *misremembering* and trace-less *confabulation*.',
    socraticSequence: [
      'Tree rings correlate lawfully with rainfall, and V1 neurons correlate with edge orientation. Under Shea\'s Varitel Semantics, why do V1 neurons *represent* edges while tree rings do not?',
      'If Tonegawa can reactivate a mouse\'s fear engram with blue light in a safe room—or implant a false memory—does that prove memory is an exact video tape, or a reconstructive scaffold?',
      'Ask De Brigard\'s simulationist: if episodic remembering requires zero causal trace from the past event, what separates a DRM error (*sleep* after studying *bed/rest*) from pure clinical confabulation?',
    ],
    memorableAnalogy:
      'A damaged original film negative used by an AI restorer to guess missing pixels (*misremembering*, Robins) versus an AI generating a portrait from scratch with no negative (*confabulation*).',
    commonAudienceTrap:
      'Thinking Lashley proved physical engrams don\'t exist, or assuming Robins\' Causal Preservationism rejects constructive memory reconstruction.',
  },
  {
    id: 'script-barrett-vs-panksepp-emotion',
    topic: 'Constructed Emotion (Barrett) vs. Basic Affective Circuits (Ekman/Panksepp)',
    subfield: 'neural-representation-memory',
    noviceExplanation:
      'When your heart pounds and palms sweat before a talk, do you have a built-in "fear module" firing—or is your brain reading its energy budget (*core affect*) and guessing "this feels like stage fright" based on your past experience and culture? Ekman and Panksepp bet on hardwired circuits; Lisa Feldman Barrett argues emotions are *constructed* on the fly out of predictive body-budgeting plus concepts.',
    expertDefense:
      'Ekman\'s universal facial affect programs and Panksepp\'s seven conserved subcortical circuits (SEEKING, RAGE, FEAR, LUST, CARE, PANIC, PLAY) champion evolutionary emotion modules. Barrett\'s Theory of Constructed Emotion counters with cross-study neuroimaging and physiological heterogeneity: domain-general visceromotor networks compute predictive allostasis (yielding low-dimensional interoceptive core affect: valence/arousal) and categorize instances dynamically via learned emotion concepts—paralleling Damasio\'s vmPFC somatic markers while rejecting cortical emotion essentialism.',
    socraticSequence: [
      'Why does Barrett cite Darwin\'s anti-essentialist "population thinking" when arguing there is no single biological fingerprint for anger?',
      'Wait: if subcortical stimulation in a rat\'s PAG reliably triggers freezing or rage attack (Panksepp), doesn\'t that refute Barrett—or can Barrett separate *survival reflexes* from *constructed emotional experiences*?',
      'How does Damasio\'s Iowa Gambling Task bridge bodily interoception and rational choice without committing to six rigid Ekman modules?',
    ],
    memorableAnalogy:
      'Basic-emotion theorists look for six pre-packaged frozen dinners in the brain; Barrett shows the brain is a predictive chef dynamically combining raw interoceptive ingredients (core affect) using cultural recipe books (emotion concepts).',
    commonAudienceTrap:
      'Misreading Barrett\'s constructivism as "emotions aren\'t real or biological" rather than "emotions are biologically real predictive allostatic constructions without single-module fingerprints."',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Correlate–Substrate Conflation (Report & Prerequisite Artifacts)',
    subfield: 'ncc-adversarial-collaborations',
    mechanics:
      'Standard contrastive experiments subtract "Unseen" from "Seen" and crown the resulting frontal/parietal peak (e.g., P3b) as "consciousness," overlooking upstream attention gates (NCC-pr) and downstream report decisions (NCC-co).',
    canonicalExamples: ['P3b vanishing in Pitts (2014) no-report tasks', 'Pre-stimulus alpha phase predicting visibility', 'DLPFC activation during button-press rivalry'],
    recognitionCue: 'Any neuroimaging study inferring consciousness directly from an explicit button-press > miss contrast.',
    teachingHook: 'Ask: "Did that brain region light up because the subject *saw* the dot, or because they *pressed the button*?"',
    linkedConceptIds: ['ncc-prerequisites-vs-substrate-vs-consequences', 'no-report-paradigms', 'gnwt-frontoparietal-ignition'],
  },
  {
    name: 'Symmetric Adversarial Falsification Pressure',
    subfield: 'ncc-adversarial-collaborations',
    mechanics:
      'Instead of testing one favored theory against a weak null, rivals lock in divergent predictions pre-hoc—exposing auxiliary failures on *both* sides simultaneously and forcing disciplined Lakatosian revision.',
    canonicalExamples: ['Cogitate Consortium (2023/2025) testing IIT vs. GNWT', 'Posterior sustained content vs. missing posterior synchrony', 'PFC onset decoding vs. missing PFC offset ignition'],
    recognitionCue: 'Pre-registered multi-lab trials where results split unevenly across competing predictions.',
    teachingHook: 'Real science isn\'t a boxing knockout; Cogitate hit *both* champions in their weakest auxiliary ribs.',
    linkedConceptIds: ['cogitate-adversarial-collaboration', 'gnwt-frontoparietal-ignition', 'posterior-hot-zone-iit'],
  },
  {
    name: 'Phenomenal–Neural Structural Isomorphism Upgrade',
    subfield: 'ncc-adversarial-collaborations',
    mechanics:
      'Moves beyond brute "blob X correlates with quale Y" toward matching relational geometry, distance metrics, and state transitions between neural manifolds and experiential quality spaces.',
    canonicalExamples: ['Fink\'s "Look Deeper" (2016)', 'Representational Similarity Analysis of color space', 'Lateral vs. medial pain matrix matching sensory vs. affective dimensions'],
    recognitionCue: 'Arguments demanding *structural* correspondence rather than mere regional localization.',
    teachingHook: 'A map explains a city only if distances on the paper match distances on the streets.',
    linkedConceptIds: ['fink-look-deeper-ncc', 'neurophilosophy-of-pain-dual-matrix'],
  },
  {
    name: 'Sensory–Affective Double Dissociation',
    subfield: 'ncc-adversarial-collaborations',
    mechanics:
      'Clinical lesions or pharmacology split a supposedly unitary experience (pain) into intact sensory registration without affective suffering—or visceral alarm without sensory localization—refuting naive single-wire identity.',
    canonicalExamples: ['Pain asymbolia (S1/S2 intact, insula-limbic affective loss)', 'Morphine analgesia', 'Phantom limb pain without nociceptors'],
    recognitionCue: 'Patient reports "I feel the sharpness clearly, yet it doesn\'t hurt/bother me."',
    teachingHook: 'Proves "sensing tissue damage" and "suffering from it" run on separable brain highways.',
    linkedConceptIds: ['pain-asymbolia-and-evaluativism', 'neurophilosophy-of-pain-dual-matrix'],
  },
  {
    name: 'Back-Averaging Selection Bias (Noise-as-Plan Illusion)',
    subfield: 'neuroscience-free-will-splitbrain',
    mechanics:
      'Aligning continuous noisy signals strictly backward from threshold-crossing events (`t = 0`) creates a smooth pre-event ramp that mimics an intentional pre-planned buildup even when dynamics were pure stochastic drift.',
    canonicalExamples: ['Schurger (2012) leaky stochastic accumulator refuting Libet RP', 'Spontaneous 1/f cortical drift in unmotivated button clicks'],
    recognitionCue: 'Smooth pre-action average ramps derived exclusively by time-locking backward from random-time voluntary actions.',
    teachingHook: 'Surfers wait for a wave to cross height; averaging backward before takeoff makes every wave look like an ocean conspiracy.',
    linkedConceptIds: ['schurger-stochastic-accumulator', 'libet-readiness-potential'],
  },
  {
    name: 'Arbitrary-Task External-Validity Collapse',
    subfield: 'neuroscience-free-will-splitbrain',
    mechanics:
      'Neuroscience draws sweeping philosophical denials of moral agency from unmotivated, reason-free tie-breakers (left vs. right flicks), which fail to replicate when stakes and conscious reasons are introduced.',
    canonicalExamples: ['Maoz et al. (2019) $1,000 charity choice erasing RP', 'Mele\'s (2009) Buridan\'s-ass wrist-flick critique', 'Soon/Haynes 60% arbitrary button bias'],
    recognitionCue: 'Grand claims about "free will" built atop meaningless, unmotivated button choices.',
    teachingHook: 'Flipping a coin to pick between two identical blank boxes isn\'t how humans choose a career or moral duty.',
    linkedConceptIds: ['maoz-arbitrary-vs-deliberative-picks', 'mele-effective-intentions', 'haynes-soon-fmri-decoding'],
  },
  {
    name: 'Post-Hoc Rationalization / Introspection Opacity',
    subfield: 'neuroscience-free-will-splitbrain',
    mechanics:
      'Verbal consciousness lacks direct readout of subcortical or contralateral triggers, so narrative modules fabricate smooth, sincere causal explanations after the behavior has already happened.',
    canonicalExamples: ['Gazzaniga\'s Left-Hemisphere Interpreter ("clean the chicken shed")', 'Clinical confabulation in Korsakoff/vmPFC damage', 'Nisbett & Wilson introspection illusion'],
    recognitionCue: 'Fluent, confident first-person reasons for behaviors triggered by hidden stimuli or inaccessible processes.',
    teachingHook: 'Our inner narrator is a brilliant press secretary, not an omniscient factory floor manager.',
    linkedConceptIds: ['gazzaniga-left-hemisphere-interpreter', 'misremembering-vs-confabulation'],
  },
  {
    name: 'Divided Input vs. Unified Agency Asymmetry',
    subfield: 'neuroscience-free-will-splitbrain',
    mechanics:
      'Cortical commissurotomy fractures cross-midline perceptual comparison while subcortical integration and shared effectors preserve coherent, single-agent action control.',
    canonicalExamples: ['Pinto et al. (2017) divided perception / undivided agency', 'Bayne\'s Switch Model vs. Nagel\'s indeterminate mind-count'],
    recognitionCue: 'Contrasting tachistoscopic cross-comparison failure with unified single-stimulus response or everyday behavior.',
    teachingHook: 'Split the cable between two cameras, and comparison breaks—yet the control room can still press any button.',
    linkedConceptIds: ['pinto-divided-perception-undivided-agency', 'bayne-switch-model-partial-unity', 'nagel-brain-bisection-unity'],
  },
  {
    name: 'Level-Conflation & Multiple-Realizability Underdetermination',
    subfield: 'neural-representation-memory',
    mechanics:
      'Mistaking a computational goal for an algorithmic representation or assuming one neural circuit proves the only possible algorithm—ignoring Marr\'s loose vertical constraints.',
    canonicalExamples: ['Marr\'s edge-detection Computational vs. Zero-Crossing Algorithm vs. LGN/V1 hardware', 'Lashley looking for monolithic cortical maze spots'],
    recognitionCue: 'Jumping directly from an abstract task spec to one mandatory neuron model, or vice versa.',
    teachingHook: 'Knowing a cash register adds prices (Computational) doesn\'t tell you if it uses base-10 gears or silicon binary (Algorithmic/Implementational).',
    linkedConceptIds: ['marr-three-levels', 'engram-ecphory-lashley'],
  },
  {
    name: 'Consumer-Exploitation Gate for Representation',
    subfield: 'neural-representation-memory',
    mechanics:
      'Separates passive causal covariance (smoke/fire, scientist-decoded spikes) from authentic neural representation by requiring that downstream consumer circuits actually *use* the structural/correlational mapping to succeed.',
    canonicalExamples: ['Shea\'s Varitel Semantics (2018)', 'Place-cell spatial maps exploited by hippocampal-striatal navigation'],
    recognitionCue: 'Testing whether the *brain itself* uses a neural pattern, or only an fMRI decoder watching from outside.',
    teachingHook: 'If a downstream neuron can\'t read it to guide behavior, it\'s a thermometer correlation, not a representation.',
    linkedConceptIds: ['shea-varitel-representation', 'fink-look-deeper-ncc'],
  },
  {
    name: 'Trace-Anchored Distortion vs. Trace-Free Fabrication',
    subfield: 'neural-representation-memory',
    mechanics:
      'Distinguishes constructive distortion built atop a genuine retained physical engram (*misremembering*) from unanchored invention (*confabulation*), reconciling biological engrams with constructive simulation.',
    canonicalExamples: ['Robins (2016) on DRM misremembering vs. Korsakoff confabulation', 'Tonegawa\'s false-memory fusion of Context-A DG engram with Context-B shock'],
    recognitionCue: 'Questions pitting De Brigard Simulationism against Robins Causal Preservationism or optogenetic engrams.',
    teachingHook: 'You need an original negative to smudge a photo (*misremembering*); painting from blank canvas is *confabulation*.',
    linkedConceptIds: ['robins-causal-preservationism', 'misremembering-vs-confabulation', 'tonegawa-optogenetic-engrams'],
  },
  {
    name: 'Predictive Allostasis Over Hardwired Fingerprints',
    subfield: 'neural-representation-memory',
    mechanics:
      'Replaces static one-to-one emotion modules with domain-general predictive energy-budgeting (allostasis + interoceptive core affect) dynamically sculpted by context and learned conceptual categories.',
    canonicalExamples: ['Barrett\'s Theory of Constructed Emotion vs. Ekman/Panksepp', 'Damasio\'s vmPFC somatic markers & as-if body loops'],
    recognitionCue: 'Variability within emotion categories and overlap across amygdala/insula activations.',
    teachingHook: 'The brain predicts bodily budget first and labels the feeling second—context decides if a pounding heart is terror or thrill.',
    linkedConceptIds: ['barrett-constructed-emotion', 'core-affect-interoception-allostasis', 'ekman-panksepp-basic-affective-circuits'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'mind-consciousness-qualia-self',
    targetSuiteTitle: 'Consciousness, Qualia & Personal Identity',
    bridgeConcept: 'Cogitate Adversarial Collaboration & Split-Brain Fission',
    structuralParallel:
      'Suite 08 supplies the empirical neuroscientific testbed (Cogitate fMRI/MEG/iEEG, no-report OKN, callosotomy lateralization) for Suite 03\'s philosophical frameworks (IIT 4.0 vs. GNWT, Block\'s P-overflow, Parfitian hemispheric fission).',
    keyContrast:
      'Suite 03 evaluates conceptual axioms, zombies, and metaphysical identity; Suite 08 audits the experimental designs, ERP artifacts (P3b vs. VAN), and Schurger/Maoz motor electrophysiology.',
    teachingBridge:
      'Pair Parfit\'s theoretical fission thought experiment (Suite 03) directly with Pinto et al.\'s (2017) real-world split-brain agency data (Suite 08).',
  },
  {
    targetSuiteId: 'neuro-reduction-mechanisms',
    targetSuiteTitle: 'Neuroreductionism, Mechanisms & Fallacies',
    bridgeConcept: 'Mechanistic Constitution (Craver) vs. Aru NCC Distillation',
    structuralParallel:
      'Craver\'s mutual manipulability criterion for mechanistic constitution mirrors Aru et al.\'s filtering of true NCC substrates away from upstream prerequisites (NCC-pr) and downstream consequences (NCC-co).',
    keyContrast:
      'Suite 07 develops general philosophy-of-science criteria for multilevel mechanisms and mereological fallacies; Suite 08 applies those tools specifically to NCCs, Tonegawa optogenetic engrams, and Marr\'s three levels.',
    teachingBridge:
      'Use Tonegawa\'s c-Fos/ChR2 necessity-and-sufficiency interventions as a textbook instance of Craver\'s bidirectional top-down/bottom-up mutual manipulability.',
  },
  {
    targetSuiteId: 'neuro-self-psychiatry',
    targetSuiteTitle: 'Self-Model Theory, Psychiatry & Neuroethics',
    bridgeConcept: 'Interoceptive Core Affect, Confabulation & Agency',
    structuralParallel:
      'Barrett\'s predictive allostasis, Damasio\'s vmPFC somatic markers, and Gazzaniga\'s Interpreter confabulation feed directly into Seth\'s "Beast Machine," Metzinger\'s Phenomenal Self-Model, and psychiatric delusions.',
    keyContrast:
      'Suite 08 investigates healthy neural agency, split brains, memory errors, and emotion construction; Suite 09 explores self-model transparency breakdown, depersonalization, schizophrenia, and RDoC.',
    teachingBridge:
      'Show how the same vmPFC reality-monitoring failure behind healthy Interpreter rationalization scales up into clinical anosognosia and confabulatory syndromes.',
  },
  {
    targetSuiteId: 'cogsci-4e-predictive',
    targetSuiteTitle: '4E Cognition & Predictive Processing',
    bridgeConcept: 'Predictive Allostasis & Constructive Episodic Simulation',
    structuralParallel:
      'Barrett\'s Theory of Constructed Emotion and De Brigard\'s Memory Simulationism are direct applications of predictive processing and active inference to affect and hippocampal-DMN temporal modeling.',
    keyContrast:
      'Suite 05 emphasizes Bayesian precision-weighting, Friston\'s Free Energy Principle, and embodied/extended cognition; Suite 08 grounds predictive coding in visceral core affect, S1/insula pain matrices, and physical engrams.',
    teachingBridge:
      'Compare perceptual predictive coding (Suite 05) with Barrett\'s *interoceptive* predictive coding (Suite 08): the brain predicts bodily energy needs before sensation arrives.',
  },
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Content & Externalism',
    bridgeConcept: 'Shea\'s Varitel Semantics & Pain Representationalism',
    structuralParallel:
      'Nicholas Shea\'s Varitel Semantics bridges Millikan/Dretske teleosemantics (Suite 02) into subpersonal neural maps via structural homomorphism and consumer exploitation, while pain asymbolia stress-tests perceptual representationalism.',
    keyContrast:
      'Suite 02 centers on personal-level propositional attitude content and Twin Earth externalism; Suite 08 focuses on subpersonal neural circuits, structural correspondence, and Aydede\'s pain evaluativism.',
    teachingBridge:
      'Ask students how Shea\'s "consumer exploitation" solves Dretske\'s disjunction/indeterminacy puzzle inside hippocampal place cells.',
  },
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
    bridgeConcept: 'Marr Levels, Exploitation Representation & Consciousness Indicators',
    structuralParallel:
      'Butlin–Long–Bengio AI consciousness indicators rely directly on Cogitate\'s GNWT/IIT/RPT neuroscience, while mechanistic interpretability probes whether LLM linear features are *exploited* by downstream layers (Shea) or mere scientist artifacts.',
    keyContrast:
      'Suite 11 investigates transformer circuits, SAEs, and synthetic sentience; Suite 08 provides the biological benchmarks (posterior recurrent integration, allostatic interoception, engram indices).',
    teachingBridge:
      'Compare "decoding a feature from fMRI/LLM activations" with Shea\'s causal-exploitation test: does the system itself actually use the feature?',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-cogitate-winner',
    trapName: 'Cogitate Crowned an Unqualified Winner',
    subfield: 'ncc-adversarial-collaborations',
    severity: 'Lethal',
    confusedPair: 'Partial Prediction Support vs. Total Theory Vindication',
    whySmartLearnersFallForIt:
      'Headlines framed Cogitate as a "showdown" where sustained posterior content decoding meant "IIT beat GNWT."',
    exactDistinction:
      'Cogitate challenged *both* theories: sustained posterior decoding favored IIT and contradicted GNWT\'s missing PFC offset ignition, *while* absent sustained posterior synchrony contradicted IIT\'s core connectivity prediction and PFC did show onset decoding.',
    primarySourceDisproof: 'Cogitate Consortium (2023/2025, Nature), pre-registered results summary.',
    quickDiagnosticTest: 'Ask: Did IIT\'s predicted sustained posterior inter-areal synchrony replicate? (No!)',
    argueToExposeIt: 'Present the exact 2-for-2 scorecard: posterior content (+) / posterior synchrony (-) for IIT; PFC onset (+) / PFC offset (-) for GNWT.',
  },
  {
    id: 'dist-no-report-equals-no-cognition',
    trapName: 'No-Report = Zero Covert Cognition',
    subfield: 'ncc-adversarial-collaborations',
    severity: 'Subtle',
    confusedPair: 'Eliminating Overt Button Presses vs. Eliminating Silent Mental Thought',
    whySmartLearnersFallForIt:
      'No-report paradigms cleanly abolish the P3b, tempting students to think all remaining brain activity is pure uncontaminated phenomenology.',
    exactDistinction:
      'Removing overt motor report prevents report-planning artifacts, yet passive subjects can still silently notice, reflect, or mind-wander about stimuli ("no-report ≠ no-cognition").',
    primarySourceDisproof: 'Block (2019); Tsuchiya et al. (2015), caveats on covert post-perceptual processing.',
    quickDiagnosticTest: 'Check whether the paradigm controls *task-relevance* and *attentional load*, not merely button pressing.',
    argueToExposeIt: 'Remind listeners that a bored subject staring at a checkerboard without pressing buttons still thinks silently.',
  },
  {
    id: 'dist-p3b-is-consciousness',
    trapName: 'Treating P3b Amplitude as Consciousness Itself',
    subfield: 'ncc-adversarial-collaborations',
    severity: 'Classic',
    confusedPair: 'Post-Perceptual Task Reporting (NCC-co) vs. Constitutive Perception (NCC)',
    whySmartLearnersFallForIt:
      'Older GNWT textbooks treated the 300–600 ms centroparietal P3b wave as the canonical EEG signature of conscious access.',
    exactDistinction:
      'Pitts et al. (2014) and Cohen et al. (2020) proved that when stimuli are clearly seen yet task-irrelevant, P3b disappears while early posterior VAN persists—reclassifying P3b as an NCC-co.',
    primarySourceDisproof: 'Pitts et al. (2014, NeuroImage); Aru et al. (2012).',
    quickDiagnosticTest: 'Does the wave survive when the seen stimulus requires no report or task decision? (VAN yes; P3b no.)',
    argueToExposeIt: 'Cite Pitts\'s matrix task: subjects remembered seeing shapes right after, yet showed zero P3b during viewing.',
  },
  {
    id: 'dist-nociception-equals-pain',
    trapName: 'Nociception = Pain (Peripheral Reductionism)',
    subfield: 'ncc-adversarial-collaborations',
    severity: 'Classic',
    confusedPair: 'Peripheral Nociceptor Firing vs. Conscious Dual-Matrix Pain Experience',
    whySmartLearnersFallForIt:
      'Everyday talk calls A-delta and C fibers "pain fibers," hiding the spinal gate and central affective matrix.',
    exactDistinction:
      'Nociception can occur without felt pain (spinal reflexes, battlefield analgesia via PAG–RVM gating), and intense pain can occur without nociception (phantom limb, central neuropathic pain).',
    primarySourceDisproof: 'Melzack & Wall (1965); Hardcastle (1999); IASP (2020) definition.',
    quickDiagnosticTest: 'Check both directions: (1) nociception without pain, (2) pain without nociception.',
    argueToExposeIt: 'Point to pain asymbolia (nociception + S1 intact, suffering gone) and phantom limbs (zero peripheral input, severe agony).',
  },
  {
    id: 'dist-libet-proved-hard-determinism',
    trapName: 'Libet Claimed Zero Conscious Agency ("Free Won\'t" Omission)',
    subfield: 'neuroscience-free-will-splitbrain',
    severity: 'Classic',
    confusedPair: 'Unconscious Action Initiation vs. Total Absence of Conscious Control',
    whySmartLearnersFallForIt:
      'Pop-science summaries quote "RP precedes W-time by 350 ms" and stop reading before Libet\'s second half.',
    exactDistinction:
      'Libet explicitly argued consciousness retains a ~150–200 ms veto power ("free won\'t") to abort urges before muscle firing—and was himself sympathetic to dualist mental fields, not hard determinism.',
    primarySourceDisproof: 'Benjamin Libet (1983, Brain; 1999, JCS).',
    quickDiagnosticTest: 'Did the author mention the 200 ms pre-EMG veto window?',
    argueToExposeIt: 'Quote Libet (1999): conscious will doesn\'t *initiate* the spontaneous urge, it *selects/vetoes* whether it executes.',
  },
  {
    id: 'dist-schurger-proves-dualism',
    trapName: 'Schurger & Maoz Prove Unphysical / Libertarian Free Will',
    subfield: 'neuroscience-free-will-splitbrain',
    severity: 'Lethal',
    confusedPair: 'Refuting a Specific EEG Artifact vs. Refuting Physical Brain Causation',
    whySmartLearnersFallForIt:
      'Hearing "Schurger and Maoz refuted Libet\'s anti-free-will argument" tempts fans of libertarian dualism to celebrate an uncaused soul.',
    exactDistinction:
      'Schurger and Maoz strictly refute the *RP-based inference* that brains lock in decisions before awareness via an early motor ramp. Deliberate choices in Maoz still run on physical neural value-integration circuits—just not stochastic noise ramps.',
    primarySourceDisproof: 'Schurger et al. (2012, 2021); Maoz et al. (2019, eLife).',
    quickDiagnosticTest: 'Ask: Does abolishing the SMA Readiness Potential mean *no neurons* caused the $1,000 charity choice? (No!)',
    argueToExposeIt: 'Distinguish *compatibilist/reason-responsive neural causation* from *magical non-physical intervention*.',
  },
  {
    id: 'dist-haynes-100-percent-prediction',
    trapName: 'Haynes/Soon fMRI Decoding Predicts Choices Near 100%',
    subfield: 'neuroscience-free-will-splitbrain',
    severity: 'Classic',
    confusedPair: '60% Statistical Bias in Arbitrary Clicks vs. Deterministic Mind-Reading',
    whySmartLearnersFallForIt:
      'Articles claiming "fMRI sees your decision 10 seconds before you!" imply near-certain foresight.',
    exactDistinction:
      'Soon et al. (2008) achieved ~60% decoding accuracy (50% chance) on completely unmotivated left/right presses—meaning 40% of predictions failed and the early BA10 signal reflects weak bias, not settled commitment.',
    primarySourceDisproof: 'Soon, Brass, Heinze & Haynes (2008, Nature Neuroscience), Fig. 2.',
    quickDiagnosticTest: 'Recall the exact number: ~60% vs. 50% chance, NOT 95–100%.',
    argueToExposeIt: 'Ask: "Would you trust a mind-reader who gets 4 out of 10 coin-flip choices wrong?"',
  },
  {
    id: 'dist-split-brain-textbook-isolation',
    trapName: 'Split-Brain Patients Cannot Respond to LVF Verbally or With Right Hand (Pinto Revision)',
    subfield: 'neuroscience-free-will-splitbrain',
    severity: 'Lethal',
    confusedPair: 'Cross-Midline Perceptual Comparison Failure vs. Total Effector Segregation',
    whySmartLearnersFallForIt:
      'Classic 1970s textbook summaries equate severed corpus callosum with absolute inability of LH/speech to respond to LVF items.',
    exactDistinction:
      'Pinto et al. (2017, Brain) proved complete callosotomy patients fail cross-midline *comparison* ("same or different?") yet accurately detect and report *single* stimuli in either visual field using *either* hand or speech.',
    primarySourceDisproof: 'Pinto, Lamme, de Haan et al. (2017, Brain), "Split Brain: Divided Perception but Undivided Consciousness."',
    quickDiagnosticTest: 'Separate *interhemispheric feature comparison* (impaired) from *single-location detection across effectors* (preserved).',
    argueToExposeIt: 'Cite Pinto (2017): perception is divided across the midline, yet conscious agency and reporting access remain unified.',
  },
  {
    id: 'dist-interpreter-is-lying',
    trapName: 'Gazzaniga\'s Left-Hemisphere Interpreter Is Deliberately Lying',
    subfield: 'neuroscience-free-will-splitbrain',
    severity: 'Classic',
    confusedPair: 'Sincere Narrative Confabulation vs. Conscious Deception',
    whySmartLearnersFallForIt:
      'Inventing an absurd reason like "shovel to clean the chicken shed" sounds like a clever cover-up.',
    exactDistinction:
      'The Interpreter operates automatically and sincerely outside awareness of the right hemisphere\'s cue; the patient genuinely believes their post-hoc story.',
    primarySourceDisproof: 'Gazzaniga (1998, Scientific American; 2011).',
    quickDiagnosticTest: 'Check intent to deceive vs. blind coherence-seeking under missing evidence.',
    argueToExposeIt: 'Compare to intact-brain Nisbett & Wilson subjects sincerely inventing reasons for picking identical nylon stockings.',
  },
  {
    id: 'dist-marr-levels-reduction',
    trapName: 'Marr\'s Three Levels Collapse 1-to-1',
    subfield: 'neural-representation-memory',
    severity: 'Classic',
    confusedPair: 'Multiple Realizability Across Levels vs. Strict One-to-One Reduction',
    whySmartLearnersFallForIt:
      'Assuming knowing the biological synapse (Implementational) uniquely reveals the algorithm, or knowing the goal fixes the wiring.',
    exactDistinction:
      'Marr explicitly argued each level poses largely independent questions: the same computational problem (sorting/edge detection) can run via different algorithms, and one algorithm can be implemented in neurons or silicon.',
    primarySourceDisproof: 'David Marr, Vision (1982), Ch. 1.',
    quickDiagnosticTest: 'Ask: Can two different algorithms solve the exact same computational mapping? (Yes.)',
    argueToExposeIt: 'Give Marr\'s cash register example: same addition function, base-10 vs. binary algorithm, brass gears vs. transistors.',
  },
  {
    id: 'dist-shea-correlation-only',
    trapName: 'Any Stimulus-Correlated Neuron Is a Representation (Shea)',
    subfield: 'neural-representation-memory',
    severity: 'Subtle',
    confusedPair: 'Passive Causal Correlation vs. Consumer-Exploited Varitel Representation',
    whySmartLearnersFallForIt:
      'Neuroscientists routinely call any neuron whose firing correlates with X a "representation of X."',
    exactDistinction:
      'Under Shea\'s Varitel Semantics, a neural state only *represents* when a downstream consumer mechanism *exploits* its structural correspondence or correlational mapping via stabilizing evolutionary/learning functions.',
    primarySourceDisproof: 'Nicholas Shea, Representation in Cognitive Science (2018), Ch. 3–5.',
    quickDiagnosticTest: 'Ask: Does the *brain\'s own downstream circuit* read this pattern, or only the neuroscientist\'s decoder?',
    argueToExposeIt: 'Contrast unexploited physiological byproducts (fMRI BOLD lag or noisy epiphenomena) with place-cell maps driving navigation.',
  },
  {
    id: 'dist-engrams-mean-video-playback',
    trapName: 'Tonegawa\'s Optogenetic Engrams Vindicate Literal Video-Tape Memory',
    subfield: 'neural-representation-memory',
    severity: 'Subtle',
    confusedPair: 'Causal Trace Indexing vs. Passive Archival Playback',
    whySmartLearnersFallForIt:
      'Reactivating a fear memory with a laser makes it sound like pressing "Play" on a hard-drive video file.',
    exactDistinction:
      'Optogenetic ensembles serve as sparse *causal indices* that anchor reconstruction—which is precisely why activating a Context-A engram during a Context-B shock fuses them into a false composite memory!',
    primarySourceDisproof: 'Ramirez, Liu, Tonegawa et al. (2013, Science); Josselyn & Tonegawa (2020).',
    quickDiagnosticTest: 'Remember Tonegawa\'s *false memory* experiment: trace reactivation actively merges with present context.',
    argueToExposeIt: 'Show how Tonegawa supports Robins\' causal trace *without* rejecting constructive integration.',
  },
  {
    id: 'dist-robins-equates-misremembering-confabulation',
    trapName: 'Confabulation and Misremembering Are the Same Thing',
    subfield: 'neural-representation-memory',
    severity: 'Lethal',
    confusedPair: 'Trace-Anchored Distortion (Misremembering) vs. Trace-Free Fabrication (Confabulation)',
    whySmartLearnersFallForIt:
      'Both produce false, sincere statements about the past, tempting learners to treat them identically.',
    exactDistinction:
      'Robins (2016) shows *misremembering* (e.g., DRM *sleep* lure after studying *bed/rest*) depends causally on a retained engram of the real studied event, whereas *confabulation* lacks a causal trace anchor to the event.',
    primarySourceDisproof: 'Sarah K. Robins, "Misremembering" (2016, Philosophical Psychology).',
    quickDiagnosticTest: 'Ask: Did an actual physical trace of the original experience partially constrain the false report? (Yes = misremembering; No = confabulation.)',
    argueToExposeIt: 'Contrast a healthy DRM participant with an amnesic Korsakoff patient inventing a trip to Paris.',
  },
  {
    id: 'dist-barrett-denies-biology',
    trapName: 'Barrett\'s Constructed Emotion Denies Biology / Says Emotions Are Purely Verbal',
    subfield: 'neural-representation-memory',
    severity: 'Classic',
    confusedPair: 'Rejecting Modular Emotion Fingerprints vs. Rejecting Biological Interoception',
    whySmartLearnersFallForIt:
      'The word "constructed" sounds to biology students like "made up by society with zero brain basis."',
    exactDistinction:
      'Barrett grounds constructed emotions deeply in evolutionary neurobiology: predictive allostasis, agranular visceromotor cortices (insula/ACC), and autonomic core affect—denying only that single innate neural fingerprints map 1-to-1 onto folk categories like "anger."',
    primarySourceDisproof: 'Lisa Feldman Barrett, How Emotions Are Made (2017) & "The Theory of Constructed Emotion" (2017, SCAN).',
    quickDiagnosticTest: 'Check whether core affect and allostatic body-budgeting are biological (100% yes in Barrett).',
    argueToExposeIt: 'Remind critics that Barrett explains emotion via predictive *metabolic regulation*—about as biological as neuroscience gets.',
  },
];
