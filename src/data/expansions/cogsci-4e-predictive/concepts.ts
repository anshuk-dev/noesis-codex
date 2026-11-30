import type { CoreConcept, LexiconEntry } from '../../../types/philosophy.ts';

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Autopoiesis',
    transliteration: 'Greek: auto (self) + poiesis (creation/production)',
    tradition: 'Enactivism / Theoretical Biology',
    meaning:
      'The self-organizing process by which a living system continuously regenerates the very metabolic components and semi-permeable boundary that constitute it as an autonomous unit.',
    source: 'Humberto Maturana & Francisco Varela, Autopoiesis and Cognition (1980); Varela, Thompson & Rosch (1991)',
    contrastTerm: 'Allopoiesis (external manufacture)',
    teachingCue: 'A cell builds the membrane that keeps the cell inside—unlike a car factory, whose machines do not rebuild the factory walls.',
  },
  {
    term: 'Structural Coupling',
    tradition: 'Enactivism / Systems Biology',
    meaning:
      'A history of recurrent, mutually transformative interactions between an autonomous organism and its environment without linear instructional determination from outside.',
    source: 'Maturana & Varela (1987); Varela, Thompson & Rosch, The Embodied Mind (1991)',
    contrastTerm: 'Passive Input-Output Encoding',
    teachingCue: 'The environment *perturbs* the organism; the organism’s own structure determines what counts as a meaningful trigger.',
  },
  {
    term: 'Sense-Making',
    tradition: 'Autopoietic Enactivism',
    meaning:
      'The evaluative casting of a physical environment into a meaningful *milieu* (significance, valence, threat, food) relative to an organism’s precarious self-maintenance.',
    source: 'Francisco Varela (1991); Evan Thompson, Mind in Life (2007); Di Paolo (2005)',
    contrastTerm: 'Value-Neutral Information Processing',
    teachingCue: 'Sucrose is a molecule to physics; to an E. coli bacterium swimming up a gradient, sucrose is *food*.',
  },
  {
    term: 'Adaptivity (Enactive)',
    tradition: 'Post-Varelian Enactivism',
    meaning:
      'An organism’s capacity to regulate its interactions relative to virtual *tendencies* toward or away from viability boundaries *before* fatal disintegration occurs.',
    source: 'Ezequiel Di Paolo, "Autopoiesis, Adaptivity, Teleology, Agency" (Phenomenology and the Cognitive Sciences, 2005)',
    contrastTerm: 'Bare All-or-Nothing Autopoiesis',
    teachingCue: 'Bare autopoiesis only knows "alive or dead"; adaptivity explains graded "getting warmer / getting closer to danger".',
  },
  {
    term: 'Ambient Optic Array',
    tradition: 'Gibsonians / Ecological Psychology',
    meaning:
      'The structured pattern of reflected light arriving at any potential point of observation from surfaces in the environment, carrying higher-order invariants directly specifying affordances.',
    source: 'J. J. Gibson, The Ecological Approach to Visual Perception (1979)',
    contrastTerm: 'Flat Retinal Image',
    teachingCue: 'Stop thinking of vision as a static 2D photograph inside the eye; light in a room is already richly structured across movement.',
  },
  {
    term: 'Sensorimotor Contingencies (SMCs)',
    tradition: 'Sensorimotor Enactivism',
    meaning:
      'The lawful, rule-governed ways in which sensory stimulation changes systematically as a function of an agent’s bodily movements (e.g., head turns, saccades, approach).',
    source: 'J. Kevin O’Regan & Alva Noë, "A Sensorimotor Account of Vision and Visual Consciousness" (BBS, 2001)',
    contrastTerm: 'Internal Snapshot Representation',
    teachingCue: 'Why does a tomato look round? Because you implicitly master how its specular highlights and occlusions shift as you move around it.',
  },
  {
    term: 'Subsumption Architecture',
    tradition: 'Situated / Behavior-Based Robotics',
    meaning:
      'A layered robotic control design in which parallel sensorimotor behavior modules couple directly to the world without a central symbolic planner or world model, with higher layers inhibiting or subsuming lower ones.',
    source: 'Rodney Brooks, "Intelligence Without Representation" (Artificial Intelligence, 1991)',
    contrastTerm: 'Sense–Model–Plan–Act (SMPA)',
    teachingCue: '"The world is its own best model"—wire sensors directly to actuators rather than rebuilding the room in RAM.',
  },
  {
    term: 'Active Externalism',
    tradition: 'Extended Mind Theory',
    meaning:
      'The thesis that external artifacts and environmental operations in the *present* causal loop actively co-constitute cognitive processes, contrasting with Putnam/Burge passive historical externalism.',
    source: 'Andy Clark & David Chalmers, "The Extended Mind" (Analysis, 1998)',
    contrastTerm: 'Passive / Semantic Externalism',
    teachingCue: 'Putnam’s Twin Earth depends on distant water history; Clark & Chalmers’ Otto depends on flipping open his notebook *right now*.',
  },
  {
    term: 'Epistemic Action',
    tradition: 'Distributed & Situated Cognition',
    meaning:
      'Physical action performed in the world not to advance directly toward a physical goal, but to alter external information states so as to simplify, speed up, or offload internal computation.',
    source: 'David Kirsh & Paul Maglio, "On Distinguishing Epistemic from Pragmatic Action" (Cognitive Science, 1994)',
    contrastTerm: 'Pragmatic Action',
    teachingCue: 'Rotating a Tetris zoid on screen takes ~100 ms; mentally rotating it takes ~800–1200 ms. External action *is* thinking.',
  },
  {
    term: 'Non-Derived Content',
    tradition: 'Internalist Philosophy of Mind',
    meaning:
      'Intrinsic intentionality ("aboutness") belonging to a state independently of human conventions or interpretations—posited by Adams & Aizawa as the true Mark of the Cognitive.',
    source: 'Frederick Adams & Kenneth Aizawa, "The Bounds of Cognition" (2001, 2008)',
    contrastTerm: 'Derived Content (conventional symbols)',
    teachingCue: 'Words on paper mean things only because *we* interpret them; neural states allegedly carry meaning intrinsically.',
  },
  {
    term: 'Engram vs. Exogram',
    tradition: 'Second-Wave Extended Mind / Cognitive Archaeology',
    meaning:
      'Biological memory traces stored internally in synaptic weights (engrams) versus externalized memory traces stored in durable, re-inspectable cultural media like notebooks, tallies, or monuments (exograms).',
    source: 'Merlin Donald (1991); John Sutton, "Exograms and Interdisciplinary Cognitive Science" (2010)',
    contrastTerm: 'First-Wave Parity Principle',
    teachingCue: 'Exograms do not mimic squishy neurons—they *complement* them precisely because ink stays put while brains blend and fade.',
  },
  {
    term: 'Cognitive Integration',
    tradition: 'Second-Wave Extended Mind',
    meaning:
      'The thesis that cognition extends across brain, body, and external tools via learned *manipulation skills* and *hybrid cognitive practices* in which dissimilar internal and external processes mesh functionally.',
    source: 'Richard Menary, Cognitive Integration: Mind and Cognition Unbounded (2007)',
    contrastTerm: 'Naive Parity Functionalism',
    teachingCue: 'Solving long multiplication on paper relies on *non-identical* external symbol-shuffling integrated with trained motor/visual habits.',
  },
  {
    term: 'Cognitive Niche Construction',
    tradition: 'Scaffolded Mind / Evolutionary Biology',
    meaning:
      'The multi-generational process by which organisms physically and culturally modify their epistemic environments (maps, apprenticeships, toolkits, writing) to transform the cognitive tasks facing descendants.',
    source: 'Kim Sterelny, The Evolved Apprentice (2012); Andy Clark (2008)',
    contrastTerm: 'Solitary Cranial Adaptation',
    teachingCue: 'Humans don’t just adapt *to* environments; we engineer epistemic training-wheels into the landscape.',
  },
  {
    term: 'Generative Model',
    tradition: 'Predictive Processing / Computational Neuroscience',
    meaning:
      'A hierarchical probabilistic model encoding how hidden external causes generate sensory observations (`P(o, s) = P(o|s)P(s)`), run top-down to predict incoming sensory signals.',
    source: 'Karl Friston (2010); Andy Clark, Surfing Uncertainty (2016)',
    contrastTerm: 'Purely Feedforward Feature Detector',
    teachingCue: 'Instead of building a cathedral from bottom-up bricks every millisecond, the brain hallucinates a draft and corrects only the mismatches.',
  },
  {
    term: 'Prediction Error',
    tradition: 'Predictive Coding / Predictive Processing',
    meaning:
      'The residual discrepancy between top-down predicted sensory/neural signals and actual bottom-up signals, propagated upward only when unexplained to update higher-level hypotheses.',
    source: 'Rao & Ballard (1999); Andy Clark (2013, 2016)',
    contrastTerm: 'Raw Sensory Feedforward Copy',
    teachingCue: 'Good predictions silence the error units—only *news* (unpredicted surprise) travels up the cortical hierarchy.',
  },
  {
    term: 'Precision Weighting (Gain Control)',
    tradition: 'Predictive Processing / Neurocomputational Psychiatry',
    meaning:
      'Estimating the reliability (inverse variance, `Π`) of prediction error signals versus prior beliefs, implemented biologically via neuromodulatory postsynaptic gain (dopamine, acetylcholine, norepinephrine).',
    source: 'Karl Friston (2010); Andy Clark (2016); Rick Adams et al. (2013)',
    contrastTerm: 'Unweighted Prediction Error',
    teachingCue: 'In thick fog, you turn *down* visual error-gain and trust your prior map; in clear daylight, you crank sensory gain *up*.',
  },
  {
    term: 'Variational Free Energy',
    transliteration: 'Symbol: F = D_KL[q(s) || p(s|o)] − ln P(o)',
    tradition: 'Free Energy Principle (FEP)',
    meaning:
      'An information-theoretic bound on sensory surprisal (`−ln P(o)`), computable locally by an organism using only its internal beliefs `q(s)` and sensory data `o` without integrating over intractable external causes.',
    source: 'Karl Friston, "The Free-Energy Principle: A Unified Brain Theory?" (NRN, 2010)',
    contrastTerm: 'Thermodynamic Gibbs Free Energy',
    teachingCue: 'Beware the word "energy"! In FEP, Variational Free Energy is an *informational bound on surprise*, measured in nats or bits, not joules.',
  },
  {
    term: 'Self-Evidencing',
    tradition: 'Philosophical Predictive Processing',
    meaning:
      'A system’s continuous minimization of sensory surprisal, which mathematically maximizes marginal likelihood (`P(o|m)`)—thereby gathering sensory evidence for its own generative model and continued existence.',
    source: 'Jakob Hohwy, "The Self-Evidencing Brain" (Noûs, 2016)',
    contrastTerm: 'Direct Ecological Pickup',
    teachingCue: 'By avoiding shocking states (like freezing or drowning), an organism stays inside states that confirm its own model of itself.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // =========================================================================
  // SUBFIELD 1: embodied-enactive-cognition (9 added + 2 base = 11)
  // =========================================================================
  {
    id: 'structural-coupling-co-determination',
    name: 'Structural Coupling & Co-Determination (Middle Way)',
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: Classic theories treat perception like a camera photographing a ready-made world (realism) or a brain dreaming up an inner movie (idealism). Varela, Thompson, and Rosch propose a third path: organism and environment co-shape each other over evolutionary and developmental time, like two dance partners whose steps only exist together.',
    definition:
      'In *The Embodied Mind* (1991), structural coupling denotes the reciprocal, non-instructional history of interaction between an autopoietic organism’s internal dynamics and environmental perturbations, yielding a co-determined *umwelt* (experienced world) rather than an internal recovery of pregiven observer-independent features.',
    intuitiveAnalogy:
      'Think of color vision in bees vs. humans: ultraviolet nectar guides on flowers did not exist as "objectivist properties" waiting to be copied by every eye; flower pigments and bee photoreceptors co-evolved through structural coupling to bring forth an ultraviolet-marked foraging world.',
    mechanism:
      '1) Environmental events act as *triggers/perturbations*, never as linear semantic instructions dictating internal states. 2) The organism’s current physiological/sensorimotor organization determines which perturbations register and how it compensates. 3) Over time, recurrent perturbations carve stable sensorimotor loops, making organism and ecological niche mutually coherent ("laying down a path in walking").',
    nuanceAndEdgeCases:
      'Crucial anti-caricature note: Structural coupling does *not* say the physical world doesn’t exist ("anything goes" relativism)! Rather, *what counts as a perceivable object or world-property* (such as "red" or "edible") is relational and enacted through a species’ sensorimotor history, steering a Madhyamaka-inspired "middle way" between representational objectivism and solipsistic idealism.',
    argueAndTeachPlaybook:
      'Always anchor with Varela, Thompson & Rosch’s honeybee tetrachromatic color case (Ch. 8) and Antonio Machado’s proverb: *"Wanderer, there is no path; the path is laid down in walking."* Ask students: "Does color exist in photons alone, in brains alone, or in the coupled organism–photon–surface loop?"',
    researchFrontierGap:
      'Contemporary debates (2020–2026) ask how *structural coupling* avoids collapsing into trivial causal interaction (e.g. a rock eroding in rain is "coupled" to rain) without smuggling in normative teleology—addressed via Di Paolo’s *adaptivity* and Fristonian Markov-blanket dynamics.',
    linkedConceptIds: ['enactivism-autopoiesis', 'sense-making-adaptivity', 'ecological-affordances-direct-perception'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'mind-intentionality-representation'],
    primarySource: 'Francisco J. Varela, Evan Thompson & Eleanor Rosch, The Embodied Mind (MIT Press, 1991)',
    recallAnchor: 'Neither inner mirror of a pregiven world nor solipsistic projection: organism and milieu co-enact a path in walking.',
  },
  {
    id: 'sense-making-adaptivity',
    name: 'Sense-Making & Enactive Adaptivity',
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: A thermometer changes when a room gets hot, but a thermometer doesn’t *care* if it melts. Why do living creatures care? Because their survival is precarious—they must constantly work against falling apart, which makes some chemicals "good food" and others "toxic poison." Sense-making is that built-in caring born from fragile self-maintenance.',
    definition:
      'Sense-making is the enactive thesis that cognition begins when a precarious autonomous system evaluates environmental encounters in terms of their bearing on its own viability; Ezequiel Di Paolo (2005) added *adaptivity*—the capacity to regulate behavior along graded tendencies toward or away from viability thresholds—to bridge bare autopoietic self-production with intentional agency.',
    intuitiveAnalogy:
      'A tightrope walker does not wait until they have already hit the ground (autopoietic death) to react; they continuously sense subtle leans toward the left edge and counter-steer *before* falling—that graded edge-monitoring is *adaptivity*.',
    mechanism:
      '1) *Precariousness*: Left alone, an organism’s metabolic processes run down toward thermodynamic equilibrium. 2) *Autonomy*: Its internal network actively maintains boundary conditions far from equilibrium. 3) *Adaptivity* (Di Paolo 2005): Internal regulatory subsystems monitor proximity to the boundary of viability (e.g., chemotaxis tumbling rate in E. coli when sucrose drops). 4) Consequently, neutral physics acquires *normative valence* (better/worse for staying intact)—the biological root of intentionality (*Life-Mind Continuity*).',
    nuanceAndEdgeCases:
      'Why couldn’t *bare* Maturana–Varela autopoiesis explain cognition by itself? Because bare autopoiesis is binary: a system either preserves its organization or dies! Di Paolo’s 2005 paper proved that without *adaptivity* (sensitivity to *potential* loss of viability and graded corrective modulation), an autopoietic crystal or minimally self-producing chemical loop could not distinguish "favorable" from "risky" encounters.',
    argueAndTeachPlaybook:
      'Present the E. coli chemotaxis example (Varela 1991; Thompson 2007): bacteria swim up sucrose gradients not via symbolic food-concepts, but because metabolic autonomy + adaptive flagellar switching turns concentration gradients into nutritional meaning.',
    researchFrontierGap:
      'Live 2021–2026 critiques (Seth 2021; Godfrey-Smith 2016; Villalobos & Ward) ask whether AI systems lacking metabolic precariousness can ever possess genuine sense-making, or whether computational homeostasis/reinforcement gradients suffice for synthetic agency.',
    linkedConceptIds: ['enactivism-autopoiesis', 'participatory-sense-making', 'radical-enactivism-rec'],
    linkedSuiteIds: ['ai-agency-agi-limits', 'mind-intentionality-representation'],
    primarySource: 'Ezequiel Di Paolo, "Autopoiesis, Adaptivity, Teleology, Agency" (2005); Evan Thompson, Mind in Life (2007)',
    recallAnchor: 'Precarious autonomy + graded edge-monitoring (adaptivity) = physical gradients become biological value (sense-making).',
  },
  {
    id: 'participatory-sense-making',
    name: 'Participatory Sense-Making (Social Enactivism)',
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: Have you ever tried to pass someone in a narrow hallway and you both step left, then both step right, trapped in an awkward synchronized dance neither of you planned? That interaction takes on a life of its own! Participatory sense-making argues social understanding isn’t just guessing hidden thoughts inside someone’s skull—it is co-created inside real-time embodied coordination.',
    definition:
      'Formulated by Hanne De Jaegher and Ezequiel Di Paolo (2007), Participatory Sense-Making defines social cognition as the mutual coordination of intentional activity during interaction, wherein the autonomous dynamics of the *interactional encounter itself* co-generate new meanings neither participant could construct alone.',
    intuitiveAnalogy:
      'Jazz improvisation or two people carrying a heavy sofa through a doorway: the rhythm and adjustments live *between* the bodies in real-time coupling, not solely inside two isolated "Theory of Mind" calculators.',
    mechanism:
      '1) Two autonomous sense-makers enter sensorimotor coupling (eye gaze, posture, vocal timing, turn-taking). 2) Their coordinated dynamics form a temporary *emergent interactive autonomy* (like the hallway-dance lock). 3) Individual sense-making is modulated, enabled, or transformed by the interaction pattern itself (e.g., Murray & Trevarthen’s double-video infant contingency study, or Auvray et al.’s perceptual crossing paradigm).',
    nuanceAndEdgeCases:
      'Notice the direct clash with classical *Theory-Theory* (mindreading via folk-psychological rules) and *Simulation Theory* (running offline mirror-neuron simulations in one’s own head). Critics (e.g., Overgaard & Michael 2015) object that interactive coupling *causally facilitates* social cognition without proving interaction *constitutes* mindreading—an exact social analogue of Adams & Aizawa’s coupling-constitution challenge!',
    argueAndTeachPlaybook:
      'Use Auvray, Lenay & Stewart’s (2009) *Perceptual Crossing Experiment* (blindfolded participants move avatars along a 1D line and feel a tactile click when crossing another’s avatar, fixed object, or mobile lure): participants reliably find *each other* not by decoding mental states, but because mutual rhythmic oscillation stabilizes only when two active explorers cross!',
    researchFrontierGap:
      '2022–2026 *Second-Person Neuroscience* (Schilbach, Redcay) and *Human-AI Interaction* investigate whether disembodied text-only LLMs can sustain genuine participatory sense-making absent shared vulnerability, timing contingencies, and bodily co-regulation.',
    linkedConceptIds: ['sense-making-adaptivity', 'structural-coupling-co-determination', 'coupling-constitution-fallacy'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'ai-agency-agi-limits'],
    primarySource: 'Hanne De Jaegher & Ezequiel Di Paolo, "Participatory Sense-Making" (Phenomenology and the Cognitive Sciences, 2007)',
    recallAnchor: 'Social meaning emerges *in the dynamic coupling between bodies*, not solely by guessing hidden beliefs behind skulls.',
  },
  {
    id: 'sensorimotor-contingency-theory',
    name: 'Sensorimotor Contingency Theory (SMCT)',
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: Why does touching a sponge feel "soft" while touching glass feels "hard"? Not because a tiny "softness picture" lights up in your cortex, say O’Regan and Noë, but because you know how your fingers give way when you press! SMCT extends that insight to vision: seeing isn’t building an internal HD photograph—seeing is *skillful exploration* of how appearances lawfully shift when you move.',
    definition:
      'Proposed by J. Kevin O’Regan and Alva Noë (2001; Noë, *Action in Perception*, 2004), Sensorimotor Contingency Theory holds that perceptual experience is not the passive activation of internal neural representations, but an organism’s practical, bodily *mastery* of the lawful ways sensory inputs covary with exploratory movements.',
    intuitiveAnalogy:
      'You do not need every book of the Library of Congress stored inside your pocket to have instant access to it—having a fast internet connection and knowing how to look things up ("the world as an outside memory") gives you immediate mastery of the whole library.',
    mechanism:
      '1) Every sensory modality is defined by its *sensorimotor contingencies*—e.g., vision exhibits spherical aberration, foveal magnification, and perspective occlusion shifts under eye/head motion; audition lacks eye-movement dependence. 2) Perceiving occurs when an agent *exercises practical knowledge* (know-how) of these contingencies while attuning to the world. 3) Phenomenal differences between seeing red vs. hearing middle C reduce to distinct profiles of sensorimotor laws (*apparency* + *grabbiness* + *corporality*) rather than mysterious inner qualia.',
    nuanceAndEdgeCases:
      'Two killer empirical pillars: (1) *Change Blindness* & *Inattentional Blindness* (Simons & Chabris; O’Regan et al.) show we do *not* store a rich, high-resolution internal snapshot of the whole visual field; (2) *Tactile Vision Substitution Systems* (Bach-y-Rita’s TVSS—camera feeding vibrating pins on a blind user’s back/tongue) show tactile inputs take on *quasi-visual spatial phenomenology* once the user moves the camera actively and masters visual-style occlusion/looming laws! Watch out for Block & Prinz’s critique: what about paralyzed patients or vivid dreams where motor output is offline? Noë replies that *dispositional mastery* of contingencies persists even during temporary stillness.',
    argueAndTeachPlaybook:
      'Test students with the *"Blind Man’s Cane"* (Merleau-Ponty / O’Regan) and *Bach-y-Rita’s TVSS*: why do vibrations on the abdomen stop feeling like skin tickles and start feeling like "something looming three feet ahead" ONLY when the wearer *actively steers* the camera?',
    researchFrontierGap:
      'Contemporary debates (2020–2026) pit SMCT’s anti-representationalism against *Active Inference* (can sensorimotor mastery be formalized as counterfactual *expected free energy* over action-conditional generative models?) and test SMCT in VR/sensory-augmentation prosthetics.',
    linkedConceptIds: ['ecological-affordances-direct-perception', 'body-image-vs-body-schema', 'extended-mind-parity-principle'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-consciousness-agency'],
    primarySource: 'J. Kevin O’Regan & Alva Noë, "A Sensorimotor Account of Vision and Visual Consciousness" (BBS, 2001); Alva Noë, Action in Perception (2004)',
    recallAnchor: 'Seeing is something we *do*, not a picture inside the head: practical mastery of how sensory inputs transform under movement.',
  },
  {
    id: 'body-image-vs-body-schema',
    name: 'Body Image vs. Body Schema (Gallagher)',
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: When you step off a curb while texting, your ankles and knees instantly calculate posture, gravity, and balance without you thinking about your legs at all—that automatic motor blueprint is your *body schema*. When you look in a mirror and think "my shoulders look tense today," that conscious reflection is your *body image*. Brain lesions prove these two systems can break independently!',
    definition:
      'In *How the Body Shapes the Mind* (2005), Shaun Gallagher systematically distinguishes **Body Image** (a system of conscious perceptions, attitudes, and beliefs pertaining to one’s own body as an intentional object) from **Body Schema** (a pre-reflective, non-conscious, subpersonal system of sensorimotor capacities and proprioceptive–motor habits that continuously regulate posture and movement).',
    intuitiveAnalogy:
      'A pilot’s autopilot gyroscope invisibly stabilizing wing pitch (body schema) versus the pilot consciously reading a cockpit diagram of the aircraft (body image).',
    mechanism:
      '1) *Body Image* involves three intentional components: perceptual experience of the body, conceptual understanding of the body, and emotional attitude toward it (foregrounded in consciousness). 2) *Body Schema* operates holistically *behind the scenes* via proprioceptive, vestibular, and motor-efference loops, integrating tools (a blind person’s cane, a tennis racket) seamlessly into motor reach without conceptual thought. 3) Double dissociation in neuropsychology proves they are distinct mechanisms.',
    nuanceAndEdgeCases:
      'Classic double dissociation! **Case A (Ian Waterman—deafferentation)**: Loss of large-fiber proprioception/touch below the neck *destroyed* his automatic *body schema*, forcing him to move only by looking at his limbs using his conscious *body image* (total visual exhaustion; in darkness he collapses!). **Case B (Unilateral Personal Neglect / Anorexia / Somatoparaphrenia)**: Patients show severely distorted *body image* (ignoring the left arm or misperceiving limb size) yet retain intact *body schema* performance in automatic motor grasping or walking.',
    argueAndTeachPlaybook:
      'Always emphasize that historically (Head & Holmes 1911; Merleau-Ponty 1945), psychologists sloppily used "body schema" and "body image" interchangeably, scrambling clinical diagnoses. Gallagher’s 2005 clean conceptual taxonomy + Ian Waterman’s case solves that confusion permanently.',
    researchFrontierGap:
      '2021–2026 research on the *Rubber Hand Illusion*, VR full-body avatars, and bionic prosthetics investigates how rapidly tools and virtual limbs enter the subpersonal *body schema* vs. conscious *body image*, and how predictive coding models proprioceptive precision attenuation during agency.',
    linkedConceptIds: ['sensorimotor-contingency-theory', 'ecological-affordances-direct-perception', 'precision-weighting-neuromodulation'],
    linkedSuiteIds: ['neuro-self-psychiatry', 'neuro-consciousness-agency'],
    primarySource: 'Shaun Gallagher, How the Body Shapes the Mind (Oxford UP, 2005); Gallagher & Cole (1995)',
    recallAnchor: 'Body Image = conscious object of thought/attitude; Body Schema = pre-reflective motor autopilot (double-dissociated by Ian Waterman vs. personal neglect).',
  },
  {
    id: 'subsumption-architecture-brooks',
    name: 'Subsumption Architecture & Intelligence Without Representation',
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: Traditional AI thought a walking robot first needed a 3D map of the room, a physics simulator, and a logic planner before taking a single step—and those robots moved at inches per hour! Rodney Brooks threw away the central map and wired simple insect-like reflex layers ("avoid obstacle," "wander," "explore") directly to sensors and wheels, proving complex behavior can emerge without a central world model.',
    definition:
      'Developed by roboticist Rodney Brooks (1986, 1991), Subsumption Architecture decomposes robot control not into sequential functional stages (*Sense → Model → Plan → Act*), but into parallel, tightly coupled behavioral layers directly wired from sensors to actuators, where higher behaviors selectively subsume (inhibit or override) lower ones without any shared central symbolic representation.',
    intuitiveAnalogy:
      'An ant walking across a bumpy beach weaves an intricate path—not because it carries a detailed internal blueprint of every pebble, says Herbert Simon/Brooks, but because simple local obstacle-avoidance reflexes interact with the complex geometry of the beach itself.',
    mechanism:
      '1) *Layer 0*: Avoid colliding objects (sonar directly halts/turns motors). 2) *Layer 1*: Wander randomly (injects heading vectors unless Layer 0 overrides). 3) *Layer 2*: Explore distant open corridors (subsumes Layer 1). 4) Key slogan: **"The world is its own best model"**—because the physical environment is always up to date, fast, and free to query via sensors, maintaining an internal symbolic replica is slow, brittle, and redundant for situated navigation.',
    nuanceAndEdgeCases:
      'Watch out for a common misreading: Brooks did *not* prove human language or chess needs zero representation; he proved *foundational adaptive intelligence* (the hardest part evolution solved over 3 billion years—locomotion, foraging, obstacle avoidance in messy real-time environments) needs no centralized symbolic representation! Also note Kirsh’s (1991) critique (*Today the Earwig, Tomorrow Man?*): purely reactive layered machines hit a wall when environments require tracking hidden/occluded goals or counterfactual planning (*representation-hungry* tasks).',
    argueAndTeachPlaybook:
      'Contrast *GOFAI Shakey the Robot* (massive map-building, paralyzed by real-time change) with *Brooks’ Herbert/Genghis* (soda-can collecting / 6-legged walking in real clutter). Then ask: "Where does reactive coupling stop and *representation-hungry* thought begin?"',
    researchFrontierGap:
      'In 2023–2026 robotics, end-to-end Visuomotor / Diffusion Policies and Vision-Language-Action (VLA) models revisit Brooks’ tension: combining fast low-level sensorimotor loops (System 1 subsumption-like control) with high-level VLM/world-model planning (System 2).',
    linkedConceptIds: ['representation-hungry-cognition', 'ecological-affordances-direct-perception', 'epistemic-vs-pragmatic-action'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-agency-agi-limits'],
    primarySource: 'Rodney A. Brooks, "Intelligence Without Representation" (Artificial Intelligence, 1991) & "Elephants Don’t Play Chess" (1990)',
    recallAnchor: 'Parallel sensor-to-motor layers beat Sense-Model-Plan-Act: "the world is its own best model."',
  },
  {
    id: 'co-speech-gesture-cognition',
    name: 'Co-Speech Gesture & Embodied Offloading (Goldin-Meadow)',
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: Try explaining how to tie a shoelace—or give driving directions—while sitting on your hands. Suddenly your words stall! Susan Goldin-Meadow’s experiments show hand gestures aren’t just dramatic decoration for listeners; speakers who gesture literally free up working memory, and children’s hands often grasp a math or physics concept *before* their speech can put it into words.',
    definition:
      'Demonstrated extensively by Susan Goldin-Meadow (2003; Goldin-Meadow et al. 2001), spontaneous co-speech gesture plays an active causal role inside *the speaker’s own cognition*—offloading visuospatial working memory, surfacing implicit embodied knowledge before verbal articulation (*gesture–speech mismatch*), and physically reshaping conceptual learning.',
    intuitiveAnalogy:
      'Gesturing while solving a spatial puzzle is like sketching temporary scratchpad lines in the air: even when you’re on the phone with someone who cannot see your hands, your fingers still move because the movement helps *your* mind hold the pieces.',
    mechanism:
      '1) *Working Memory Offloading*: Dual-task experiments (remembering a random list of letters/words while explaining a math problem) show participants recall significantly *more* list items when allowed to gesture than when forced to keep hands still—even blind speakers talking to blind listeners! 2) *Gesture–Speech Mismatch*: In Piagetian conservation or math-equivalence (`3 + 4 + 5 = __ + 5`), children verbally articulate an incorrect rule while simultaneously gesturing the correct grouping strategy, predicting readiness to learn from instruction. 3) *Action-to-Thought*: Teaching children to perform a novel grouping gesture actually *creates* conceptual transfer.',
    nuanceAndEdgeCases:
      'Crucial methodological point: Co-speech gesture is *not* merely communicative pantomime! Because congenitally blind speakers gesture even when knowingly speaking to another blind person (Iverson & Goldin-Meadow 1998), gesture cannot be reduced to audience design alone. Also distinguish *Embodied* (bodily action offloading/shaping internal thought) from *Extended* (does air-gesturing count as extending mind beyond the skin, or strictly bodily embodiment inside the organism?).',
    argueAndTeachPlaybook:
      'Highlight the dual-task working-memory experiment (Goldin-Meadow, Nusbaum, Kelly & Wagner 2001): forcing speakers to sit on their hands directly impairs unrelated verbal/spatial recall, proving gesture physically bears cognitive load.',
    researchFrontierGap:
      '2021–2026 multimodal cognitive science studies gesture–thought coupling in remote video vs. VR avatars, and investigates how motor-cortex simulation during gesture constrains abstract mathematical and spatial reasoning.',
    linkedConceptIds: ['body-image-vs-body-schema', 'epistemic-vs-pragmatic-action', 'second-wave-cognitive-integration'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'cogsci-computation-dynamics'],
    primarySource: 'Susan Goldin-Meadow, Hearing Gesture: How Our Hands Help Us Think (Harvard UP, 2003); Goldin-Meadow et al. (2001)',
    recallAnchor: 'Gesture lightens internal working-memory load and reveals emergent knowledge (*mismatch*) before speech catches up.',
  },
  {
    id: 'radical-enactivism-rec',
    name: 'Radical Enactivism (REC) & The Hard Problem of Content',
    tier: 'Expert',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: Most psychologists assume even a frog catching a fly or an infant reaching for a ball must have tiny "mental sentences" or "accuracy-bearing pictures" inside its brain representing the fly. Daniel Hutto and Erik Myin say: stop! Basic minds don’t contain truth-apt representations at all—content only enters later once humans master public language and social practices.',
    definition:
      'Formulated by Daniel Hutto and Erik Myin (*Radicalizing Enactivism*, 2013; *Evolving Enactivism*, 2017), Radical Enactive Cognition (REC) asserts that basic cognition is *extensively* world-involving, dynamic sensorimotor engagement completely devoid of representational content (truth/accuracy conditions), reserving genuine content strictly for linguistically/socioculturally scaffolded human practices.',
    intuitiveAnalogy:
      'A sunflower turning toward sunlight or a catcher sprinting under a fly ball ("keeping the optical acceleration constant") tracks covariation without ever encoding a propositional claim "the ball is at x, y, z" that could be true or false.',
    mechanism:
      '1) *Hard Problem of Content*: How can purely physical causal covariation or informational sensitivity (e.g., tree rings covarying with age) ever generate *normative semantic content* (conditions of satisfaction, truth, misrepresentation)? Hutto & Myin argue teleosemantics and predictive coding fail to naturalize basic content without smuggling in observer-relative semantics. 2) *Radical Split*: Basic minds exhibit *ur-intentionality* (world-directed biological responsiveness) without *content*; *contentful* cognition emerges only via *scaffolded, rule-governed sociocultural linguistic practices* (*narrative practices*).',
    nuanceAndEdgeCases:
      'Notice REC’s internal split within 4E! *Conservative/Moderate Enactivism* (Clark, Wheeler, even some readings of Noë or Thompson) allows *action-oriented representations* or *generative models*; *Radical Enactivism* (Hutto & Myin; Chemero) wages war against *all* basic mental representations! Criticisms (e.g., Rowlands, Morgan, Clark): how can non-contentful basic tracking smoothly interface with contentful human language, and doesn’t offline imagination or episodic memory require *internal content* even in non-linguistic animals (corvids, chimps)?',
    argueAndTeachPlaybook:
      'Teach REC by separating *covariance/information-as-correlation* (smoke means fire—no truth/falsity!) from *semantic content* (truth-evaluable propositions). Ask: "Does the Hard Problem of Content mirror Chalmers’ Hard Problem of Consciousness?"',
    researchFrontierGap:
      'Active 2022–2026 clash between REC and Predictive Processing: Hohwy & Clark read generative models representationally, while Bruineberg, Kirchhoff & Hutto attempt non-representationalist / deflationary interpretations of Active Inference.',
    linkedConceptIds: ['enactivism-autopoiesis', 'representation-hungry-cognition', 'skilled-intentionality-framework'],
    linkedSuiteIds: ['mind-intentionality-representation', 'cogsci-computation-dynamics'],
    primarySource: 'Daniel D. Hutto & Erik Myin, Radicalizing Enactivism (MIT Press, 2013) & Evolving Enactivism (2017)',
    recallAnchor: 'Basic minds are dynamic, world-involving, and *contentless*; semantic truth-conditions require public sociocultural language.',
  },
  {
    id: 'representation-hungry-cognition',
    name: 'Representation-Hungry Cognition (Clark & Toribio)',
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    plainEnglishIntro:
      'Start Here: Sure, you don’t need a mental map to swat a mosquito buzzing right in front of your nose. But what about planning next year’s tax return, imagining a unicorn, or remembering what happened to your grandmother in 1998? None of those things are physically present to poke your sensors! Clark and Toribio call these *representation-hungry* tasks—the toughest test for anti-representationalist 4E theories.',
    definition:
      'Introduced by Andy Clark and Josefa Toribio ("Doing Without Representing?", *Synthese*, 1994), representation-hungry cognitive problems are domains involving *absent, distal, counterfactual, or highly abstract/disjunctive states of affairs* that cannot be solved purely by continuous online sensorimotor coupling with present environmental stimuli.',
    intuitiveAnalogy:
      'Surfing a wave is online coupling (the water continuously pushes back). Designing a surfboard for *next summer’s* waves while sitting in an office requires holding *absent* conditions offline—that’s representation-hungry.',
    mechanism:
      'Two diagnostic triggers make a task representation-hungry: (1) *Tracking absent or non-existent targets* (counterfactual planning, episodic memory, counterfactual threats); (2) *Tracking unruly/physically disjunctive categories* (identifying "things worth over USD 1,000" or "unjust laws," which share zero invariant physical optic-array signature!). Thus, even dynamic/embodied minds appear to need *stand-in* internal (or externalized exogram) structures that decouple from immediate ambient stimulation.',
    nuanceAndEdgeCases:
      'Crucial strategic role in 4E debates: Clark is a *pro-4E* philosopher! Yet in 1994 and 1997 (*Being There*), he drew this exact line to protect 4E from overclaiming—arguing that while Gibson/Brooks/van Gelder destroy classical computation for *online motor control*, throwing away *all* representations (Radical Enactivism) leaves cognition helpless on absent/abstract thought. Radical defenders (Chemero, Hutto & Myin) reply by appealing to *re-enacted sensorimotor habits*, *affordances for imaginative simulation*, or *public linguistic tools* as surrogate stimuli.',
    argueAndTeachPlaybook:
      'Throw the *"Invisible Unicorn & Disjunctive Tax-Bracket Test"* at any Radical Enactivist in class: "There is zero ambient optic array for *taxable income* or *counterfactual next Tuesday*—what is your non-representational organism coupling to right now?"',
    researchFrontierGap:
      '2020–2026 debates test whether *Predictive Processing’s* hierarchical generative models (capable of offline counterfactual rollout in deep layers) gracefully unify online sensorimotor control and offline representation-hungry imagination.',
    linkedConceptIds: ['subsumption-architecture-brooks', 'radical-enactivism-rec', 'action-oriented-predictive-processing'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'mind-intentionality-representation'],
    primarySource: 'Andy Clark & Josefa Toribio, "Doing Without Representing?" (Synthese, 1994); Andy Clark, Being There (1997)',
    recallAnchor: 'Online coupling fails when targets are *absent*, *counterfactual*, or *physically disjunctive*—forcing internal or external stand-ins.',
  },

  // =========================================================================
  // SUBFIELD 2: extended-embedded-mind (9 added + 2 base = 11)
  // =========================================================================
  {
    id: 'active-vs-passive-externalism',
    name: 'Active Externalism vs. Passive (Semantic) Externalism',
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: Putnam famously said "meanings just ain’t in the head"—whether your word *water* means H2O or XYZ depends on what liquid filled lakes on your planet centuries ago. Clark and Chalmers call *that* "passive externalism" because swapping the lake tomorrow wouldn’t change what you do today. Their *Active Externalism* is far stronger: objects you manipulate *right now* (notebooks, calculators, diagrams) literally drive your live thinking process.',
    definition:
      'Clark & Chalmers (1998) distinguish **Active Externalism**—in which external environmental features play a live, bidirectional causal role in driving ongoing cognitive processes and behavior—from **Passive (Semantic) Externalism** (Putnam 1975; Burge 1979), in which distant historical or social facts fix semantic content without affecting real-time causal mental processing.',
    intuitiveAnalogy:
      'Passive externalism is like the historical origin of a banknote’s serial number (it fixes legal identity without changing the physical paper’s weight); active externalism is like an external hard drive actively plugged into the CPU’s live memory bus.',
    mechanism:
      '1) *Putnam’s Twin Earth* (Passive): If Earth water were secretly replaced overnight with indistinguishable XYZ without anyone noticing, Oscar’s immediate physical behavior and real-time reasoning stay identical—externalism governs *content individuation*, not live *process architecture*. 2) *Otto’s Notebook* (Active): If someone erases an address from Otto’s notebook, Otto’s real-time beliefs and behavior *immediately change* (he walks to the wrong street or stalls), because the notebook sits inside the active causal loop governing action.',
    nuanceAndEdgeCases:
      'Common exam trap: Assuming Active Externalism merely extends Putnam/Burge semantic externalism! In fact, Clark & Chalmers explicitly accept that *even if* semantic content were narrow, **Active Externalism** holds that cognitive *vehicles* and *processes* physically extend into the environment! Moreover, passive externalism leaves *belief-states* supervening inside the head up to causal equivalence, whereas active externalism breaks *local internal supervenience* of mental states on the brain.',
    argueAndTeachPlaybook:
      'Run the *"Midnight Swap Test"*: Swap Earth’s distant oceans secretly overnight (Oscar doesn’t notice → Passive). Swap the page in Otto’s notebook overnight (Otto misses the museum → Active).',
    researchFrontierGap:
      '2022–2026 philosophy of AI asks whether cloud-based LLMs and RAG search engines count as *active externalism* (constitutively inside the live cognitive loop) or whether network latency, server-side drift, and lack of individual calibration push them toward passive/embedded tools.',
    linkedConceptIds: ['extended-mind-parity-principle', 'trust-and-glue-criteria', 'embedded-vs-extended-cognition'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
    primarySource: 'Andy Clark & David Chalmers, "The Extended Mind" (Analysis, 1998); Hilary Putnam (1975)',
    recallAnchor: 'Putnam = distant historical meaning-fixing (passive); Clark & Chalmers = live bidirectional causal coupling (active).',
  },
  {
    id: 'trust-and-glue-criteria',
    name: 'Clark & Chalmers’ "Trust & Glue" Criteria (Otto’s Notebook)',
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: If Otto’s notebook counts as part of his memory, doesn’t that mean the entire public library—or Google—is inside your mind right now? To stop the Extended Mind from exploding into nonsense ("cognitive bloat"), Clark and Chalmers laid down four strict rules ("Trust and Glue") that an external resource must meet before it qualifies as genuine standing belief.',
    definition:
      'Four functional-integration conditions proposed by Clark & Chalmers (1998) to demarcate genuine extended standing beliefs (like Otto’s notebook) from mere external reference tools (like a library book): (1) Constant availability and typical invocation; (2) Automatic endorsement without critical scrutiny; (3) Easy accessibility when needed; and (4) Prior conscious endorsement at the time of encoding.',
    intuitiveAnalogy:
      'Your smartphone contacts list you use every day without second-guessing acts like part of your memory; a dusty encyclopedia in the basement across town that you have to verify against three other sources does not.',
    mechanism:
      '1) *Constancy*: The resource is reliably available and typically invoked when relevant (Otto carries his notebook everywhere). 2) *Automatic Endorsement*: Retrieved information is trusted roughly automatically, just like biological recall (unlike reading a dubious stranger’s flyer). 3) *Easy Accessibility*: Information can be retrieved rapidly and effortlessly whenever needed. 4) *Past Endorsement* (later questioned by Clark 2008!): The information was consciously endorsed at some past point and recorded because of that endorsement.',
    nuanceAndEdgeCases:
      'Watch this critical twist from Andy Clark’s *Supersizing the Mind* (2008)! Clark *drops or weakens Criterion 4 (past endorsement)* because biological memory itself routinely stores subliminal biases or false impressions we never "consciously endorsed," and trusted epistemic partners (like an assistive spouse or personalized algorithm) might pre-populate entries! Also beware: **Trust & Glue applies specifically to standing dispositional *beliefs* (Otto)**—not to *online active processes* like Kirsh & Maglio’s Tetris rotation, which satisfy dynamic coupling without permanent storage!',
    argueAndTeachPlaybook:
      'Walk students through the *"Bloat Killer Checklist"*: Test (a) Otto’s notebook (passes 1–4), (b) Wikipedia on your phone (fails automatic endorsement + personal constancy? Or passes if uncritically trusted?), and (c) a library book across town (fails constancy & accessibility).',
    researchFrontierGap:
      'In 2023–2026 *AI Ethics & Epistemology*, "automatic endorsement" (Criterion 2) creates a tragic dilemma: *over-trusting* hallucination-prone generative AI satisfies Criterion 2 ("no critical scrutiny"), turning *epistemic gullibility* into a perverse fast-track to "extended mind" status unless epistemic-vigilance norms are added (Carter, Clark, Kallestrup, Palermos).',
    linkedConceptIds: ['extended-mind-parity-principle', 'extended-consciousness-vs-cognitive-bloat', 'active-vs-passive-externalism'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'cogsci-architecture-concepts'],
    primarySource: 'Andy Clark & David Chalmers, "The Extended Mind" (1998); Andy Clark, Supersizing the Mind (2008)',
    recallAnchor: 'Constant availability + automatic endorsement + easy access (+ past endorsement) = Trust & Glue prevents Cognitive Bloat.',
  },
  {
    id: 'epistemic-vs-pragmatic-action',
    name: 'Epistemic vs. Pragmatic Action (Kirsh & Maglio)',
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: When you turn a puzzle piece on a table just to see if it fits better, you haven’t moved it closer to the box—you moved it to help your eyes and brain *think*. Kirsh and Maglio studied expert Tetris players and noticed they hit the "rotate" button far more times than needed just to land the block: they were literally using the computer screen as an external scratchpad to think faster.',
    definition:
      'Distinguished by David Kirsh and Paul Maglio (1994), **Pragmatic Action** physically alters the world to bring an agent closer to a physical goal (e.g., translating a Tetris piece toward its target column), whereas **Epistemic Action** alters the external world specifically to improve internal computation—uncovering hidden information, simplifying mental simulation, or cutting cognitive time/error.',
    intuitiveAnalogy:
      'Scrambling Scrabble tiles on your rack doesn’t score points directly (not pragmatic); it rearranges visual letters so your perceptual system suddenly spots a seven-letter word your inner imagination missed (epistemic).',
    mechanism:
      '1) In *Tetris*, rotating a falling zoid mentally takes ~800–1,200 ms, whereas pressing the physical rotation button takes ~100 ms and instantaneously displays the new orientation. 2) Expert players rotate pieces *extra* times early in the drop—seemingly "wasted" physical moves—to save mental-rotation load, prevent matching errors, and test edge fits perceptually. 3) Therefore, physical motor output loops *back into* problem-solving as an active cognitive subroutine.',
    nuanceAndEdgeCases:
      'Note carefully: Kirsh & Maglio’s 1994 paper was originally framed inside *computational cognitive science* (improving *internal* computation via external world manipulation), before Clark & Chalmers (1998) enlisted it as prime evidence for the **Extended Mind**! Also note that a single physical movement can be *hybrid*—partially pragmatic and partially epistemic (e.g., tilting a wine bottle to pour *and* gauge remaining volume).',
    argueAndTeachPlaybook:
      'Ask students: "If you calculate 47 × 83 on scratch paper, is writing the intermediate carry-digit a pragmatic goal (like baking bread) or an *epistemic action*?" Answer: Epistemic—you don’t want ink on paper for its own sake; you manipulate symbols externally to simplify cognition.',
    researchFrontierGap:
      '2021–2026 Human–Computer Interaction and LLM prompt-engineering research reframes *iterative prompting / Chain-of-Thought scratchpads* as digital epistemic actions—externalizing intermediate reasoning states to offload working memory and surface hidden constraints.',
    linkedConceptIds: ['extended-mind-parity-principle', 'co-speech-gesture-cognition', 'second-wave-cognitive-integration'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'cogsci-architecture-concepts'],
    primarySource: 'David Kirsh & Paul Maglio, "On Distinguishing Epistemic from Pragmatic Action" (Cognitive Science, 1994)',
    recallAnchor: 'Pragmatic action moves toward physical goals; Epistemic action manipulates the world to think faster and cheaper (Tetris rotation).',
  },
  {
    id: 'mark-of-the-cognitive',
    name: 'Mark of the Cognitive (Adams & Aizawa)',
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: How do you tell the difference between *actual thinking* and a toaster or a piece of paper that merely *helps* a thinker? Internalist critics Frederick Adams and Kenneth Aizawa argue that Clark and Chalmers cheated by skipping the basic definition of cognition: real thinking requires *intrinsic (non-derived) meaning* plus specific brain-like causal rules, which ink on Otto’s notebook simply doesn’t have.',
    definition:
      'Proposed by Frederick Adams and Kenneth Aizawa (2001, *The Bounds of Cognition* 2008) as the core internalist counter-criterion against the Extended Mind, the **Mark of the Cognitive** requires (1) **Non-derived (intrinsic) content**—representations whose meaning does not depend on social convention or user interpretation—and (2) causal processes governed by **distinctive cognitive mechanisms/laws** (such as human memory-consolidation curves or primacy/recency effects).',
    intuitiveAnalogy:
      'An English dictionary contains tons of meanings, yet the paper pages themselves don’t understand English—those ink marks carry only *derived* meaning borrowed from human minds; your neurons, say Adams & Aizawa, carry *non-derived* meaning.',
    mechanism:
      '1) *Non-Derived Content Condition*: Notebook symbols ("MoMA is on 53rd St.") mean something only *derivedly* via English conventions and Otto’s interpretation; brain states allegedly bear non-derived content via natural teleological/causal laws. 2) *Nomological Kind Condition*: Cognitive science tracks natural kinds sharing fine-grained causal generalizations (e.g., chunking limits, interference, forgetting curves); brain + paper mixes two wildly mismatched causal regimes (*motley crew* objection), breaking unified cognitive science.',
    nuanceAndEdgeCases:
      'Clark’s devastating two-pronged counterattack (*Supersizing the Mind*, 2008; *Memento’s Revenge*): (1) Why assume *every* cognitive component inside a hybrid system must independently bear non-derived content? Even in the brain, single synapses, axonal conduction delays, or sub-symbolic buffer gates don’t carry standalone intrinsic propositional meaning—only the *whole integrated system* does! (2) Even if non-derived content is needed, Otto’s notebook *integrated with Otto’s brain* forms a composite system whose external marks get grounded through Otto’s active sensorimotor use.',
    argueAndTeachPlaybook:
      'Put Adams & Aizawa’s two criteria on the board alongside Clark’s replies. Point out the *Composition Fallacy trap* in Adams & Aizawa: requiring every spatial *part* of a cognitive system (a notebook page, or a single glial cell!) to possess the Mark of the Cognitive on its own!',
    researchFrontierGap:
      '2020–2026 philosophy of mind asks whether Adams & Aizawa’s reliance on *non-derived content* collapses if teleosemantics allows evolved/learned external artifacts (like culturally evolved maps or neural-prosthetic implants) to acquire bio-functional derived-turned-proper functions (cf. Shea 2018; Hutto & Myin’s attack on *all* non-derived basic content).',
    linkedConceptIds: ['coupling-constitution-fallacy', 'embedded-vs-extended-cognition', 'second-wave-cognitive-integration'],
    linkedSuiteIds: ['mind-intentionality-representation', 'neuro-reduction-mechanisms'],
    primarySource: 'Frederick Adams & Kenneth Aizawa, "The Bounds of Cognition" (Philosophical Psychology, 2001; Blackwell, 2008)',
    recallAnchor: 'Adams & Aizawa demand non-derived intrinsic content + brain-like causal laws—blocking notebooks outside the skull.',
  },
  {
    id: 'embedded-vs-extended-cognition',
    name: 'Embedded (HEMC) vs. Extended (HEC) Conservatism (Rupert)',
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: Nobody denies that humans use pencils, calculators, and smartphones to get smarter—that’s just common sense! The real battle is metaphysical: does the pencil *causally assist* a mind that stays strictly inside the brain (**Embedded**), or does the pencil temporarily *become part of* the mind itself (**Extended**)? Robert Rupert argues we get all the scientific insight for free with Embedded Cognition, without breaking our boundaries.',
    definition:
      'Robert Rupert (2004, *Cognitive Systems and the Extended Mind* 2009) contrasts the **Hypothesis of Embedded Cognition (HEMC)**—cognitive processes remain strictly organism-bound/neural while heavily exploiting external environmental scaffolds as causal inputs and outputs—against the **Hypothesis of Extended Cognition (HEC)**, which claims external artifacts literally *constitute* parts of the cognitive system.',
    intuitiveAnalogy:
      'A violinist cannot produce concert music without a violin, and the violin profoundly shapes how the violinist’s hands move—yet the wood and strings are *external instruments coupled to* the musician, not literally biological fingers of the musician’s body.',
    mechanism:
      'Rupert advances three conservative arguments for HEMC over HEC: (1) *Parsimony & Explanatory Equivalence*: Every empirical result from Tetris, gesture, or notebooks is explained equally well by saying neural cognition couples tightly with external tools. (2) *System Persistence & Organismic Integration*: Biological neural mechanisms persist across wildly different tasks (sleeping, swimming, conversing) as a tightly integrated core, whereas notebooks and calculators are fleetingly coupled *ad hoc* aggregates. (3) *Natural-Kind Disruption*: Merging transient notebooks with long-term neural memory ruins well-confirmed psychological laws (like negative transfer and interference patterns).',
    nuanceAndEdgeCases:
      'Crucial methodological distinction! Both HEMC and HEC are *anti-Cartesian* in rejecting solitary "brain-in-a-vat" research programs—both insist cognitive science must study brain-body-world loops! The razor-thin dispute is *ontological constitution* vs. *causal scaffolding*. Watch out for Wheeler’s & Clark’s reply to Rupert’s persistence objection: why must a genuine cognitive system have permanent, lifelong parts rather than dynamically reconfigurable soft-assembled ensembles (e.g., neural coalitions themselves assemble and dissolve across tasks within milliseconds)?',
    argueAndTeachPlaybook:
      'Use the *4E Map*: **Embodied** & **Embedded** can still keep cognition inside the organism/skull (weak/conservative 4E); **Enactive** & **Extended** shatter the skull boundary as the unit of mind (strong/radical 4E). Rupert accepts Embedded and Embodied while rejecting Extended!',
    researchFrontierGap:
      'Contemporary *Third-Wave Extended Mind* (Kirchhoff & Kiverstein 2019) uses *nested Markov blankets* in Active Inference to argue boundaries aren’t fixed by skin or skull at all, dissolving Rupert’s organismic persistence bias—while Rupertian defenders (Sprevak, Shapiro) reply that Markov-blanket formalism is instrumentally neutral between HEMC and HEC.',
    linkedConceptIds: ['coupling-constitution-fallacy', 'extended-mind-parity-principle', 'scaffolded-mind-niche-construction'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'neuro-reduction-mechanisms'],
    primarySource: 'Robert D. Rupert, "Challenges to the Hypothesis of Extended Cognition" (Journal of Philosophy, 2004) & Cognitive Systems and the Extended Mind (2009)',
    recallAnchor: 'HEMC: tools *causally assist* an internal mind; HEC: tools *constitute* a wider mind. Same data, rival metaphysics.',
  },
  {
    id: 'second-wave-cognitive-integration',
    name: 'Second-Wave Extended Mind & Cognitive Integration (Menary, Sutton)',
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: The original 1998 Extended Mind paper argued Otto’s notebook counts as memory because it works *just like* Inga’s brain ("Parity"). Critics quickly pointed out: "Wait, paper doesn’t forget, blend memories, or dream like neurons—they aren’t alike at all!" Second-Wave theorists (Menary, Sutton) flipped the script: external tools extend the mind *precisely because* they are *different* from brains and supply what brains are bad at!',
    definition:
      'Led by Richard Menary (*Cognitive Integration*, 2007) and John Sutton (2010), **Second-Wave Extended Mind** replaces First-Wave *functional parity/similarity* with **Complementarity**: hybrid cognitive systems unite radically *dissimilar* internal neural routines and external representational media (diagrams, writing, calculators) through culturally learned *manipulative practices* and *reciprocal coordination*.',
    intuitiveAnalogy:
      'A pair of scissors doesn’t work because one blade looks like a thumb—it works because steel blades and human fingers have *complementary* properties that together cut paper cleanly.',
    mechanism:
      '1) *Critique of Parity*: Demand for brain-like functional isomorphism invites Adams–Aizawa / Rupert objections (paper doesn’t obey neural decay laws!). 2) *Complementarity Principle* (Sutton 2010): Internal neural networks excel at rapid pattern completion, affective association, and generalization, while struggling with verbatim precision; external media (*exograms*) excel at static durability, arbitrary spatial rearrangement, and public inspection. 3) *Cognitive Integration* (Menary 2007): Culturally acquired sensorimotor skills (*cognitive norms/manipulations*—like column-aligned long division or musical notation) physically couple brain and artifact into a single hybrid problem-solving circuit.',
    nuanceAndEdgeCases:
      'Notice how clean the "Three Waves" taxonomy is (Sutton 2010; Kirchhoff 2012): **Wave 1** (Clark & Chalmers 1998) = *Parity Principle* (same functional role as inner states); **Wave 2** (Menary 2007, Sutton 2010) = *Complementarity & Cognitive Integration* (dissimilar internal + external resources meshed via learned norms); **Wave 3** (Kirchhoff & Kiverstein 2019) = *Dynamic, flexible, predictive-processing boundaries* dissolving fixed agent-tool dualism altogether!',
    argueAndTeachPlaybook:
      'Walk students through *long multiplication* (384 × 79 on paper vs. purely in working memory): your brain alone wasn’t built to juggle 6 intermediate digits effortlessly, and paper alone can’t multiply—*together* via learned spatial-alignment habits, they solve it smoothly.',
    researchFrontierGap:
      '2022–2026 research applies Wave-2 *Complementarity* to human–AI coding and scientific workflows: rather than asking "Is ChatGPT functionally identical to my hippocampus?" (Wave 1), researchers test how trained epistemic prompting/verification routines co-evolve into stable *cognitive integration* (or fail via automation bias).',
    linkedConceptIds: ['engrams-vs-exograms', 'extended-mind-parity-principle', 'scaffolded-mind-niche-construction'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'ai-ethics-fairness-opacity'],
    primarySource: 'Richard Menary, Cognitive Integration (Palgrave, 2007); John Sutton, "Exograms and Interdisciplinary Cognitive Science" (2010)',
    recallAnchor: 'Wave 1 asks for *parity* (same as brain); Wave 2 celebrates *complementarity* (brain + dissimilar tool integrated via skill).',
  },
  {
    id: 'engrams-vs-exograms',
    name: 'Engrams vs. Exograms (Donald & Sutton)',
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: Biological memories stored in your brain (*engrams*) are squishy, associative, and constantly shifting every time you recall them—wonderful for creative associations, terrible for exact grocery receipts. Written notes, tallies, and spreadsheets (*exograms*) stay frozen outside the skull, letting you stare at them, rearrange them, and share them. Together, they transform what human memory can do.',
    definition:
      'Originally coined by evolutionary neuropsychologist Merlin Donald (1991) and developed philosophically by John Sutton (2010), **engrams** are impermanent, medium-constrained internal neural memory traces, whereas **exograms** are externalized, physically durable, re-formatted memory records (e.g., tally sticks, scripts, architectural plans, databases) subject to infinite spatial re-inspection and collective transmission.',
    intuitiveAnalogy:
      'An engram is a whispered rumor reshaped slightly every time someone repeats it; an exogram is a stone inscription or spreadsheet you can zoom in on, annotate in red ink, and hand unchanged to your grandchild.',
    mechanism:
      'Donald’s contrast across six dimensions: (1) *Storage medium*: fixed neural biology vs. virtually unlimited external media (clay, ink, silicon). (2) *Retrieval format*: constrained by internal associative cues vs. open to perceptual *re-entry* and arbitrary sorting/indexing. (3) *Format*: holistic/superpositional vs. discrete/iterative. (4) *Lifespan*: biological mortality vs. trans-generational accumulation. 5) *Integration*: Sutton shows engrams and exograms dynamically co-adapt (literacy literally rewires visual word-form cortex to interface with exograms!).',
    nuanceAndEdgeCases:
      'Subtle trap: Do *not* think exograms simply replace engrams cleanly without altering the brain! Dehaene’s *neuronal recycling* hypothesis shows learning to read/write exograms physically reorganizes cortical circuits (left ventral occipitotemporal cortex). Moreover, Sutton stresses *distributed ecological memory*: sometimes biological memory itself relies on social/narrative cues (transactive memory in couples, Wegner 1987) rather than isolated solo recall.',
    argueAndTeachPlaybook:
      'Compare *Otto’s notebook* under Wave 1 vs. Wave 2 using Sutton’s exogram contrast: Wave 1 claims Otto’s notebook mimics Inga’s engram; Wave 2 points out Otto’s notebook is an *exogram* whose rigidity and visual persistence *compensate* for Alzheimer’s-damaged engrams precisely *because* it lacks biological plasticity!',
    researchFrontierGap:
      'In 2023–2026 digital-memory & neuroethics debates, *algorithmic/AI exograms* (lifelogging, personalized LLM memory vaults) differ from static paper notebooks because they *actively rewrite, summarize, and curate themselves* without user awareness—raising autonomy and memory-manipulation risks.',
    linkedConceptIds: ['second-wave-cognitive-integration', 'extended-mind-parity-principle', 'scaffolded-mind-niche-construction'],
    linkedSuiteIds: ['neuro-self-psychiatry', 'cogsci-architecture-concepts'],
    primarySource: 'Merlin Donald, Origins of the Modern Mind (1991); John Sutton, "Exograms and Interdisciplinary Cognitive Science" (2010)',
    recallAnchor: 'Engrams = dynamic internal neural traces; Exograms = durable, inspectable external records with complementary powers.',
  },
  {
    id: 'scaffolded-mind-niche-construction',
    name: 'The Scaffolded Mind & Cognitive Niche Construction (Sterelny)',
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: People love arguing "is Otto’s notebook *literally* part of his mind, yes or no?" Kim Sterelny steps back and says: you’re staring at a tiny corner of a huge picture! From baby cribs to surgical checklists, navigational charts, and master–apprentice workshops, human minds are systematically *scaffolded* by engineered environments—and Otto-style personal notebooks are just one rare, hyper-individualized extreme.',
    definition:
      'Developed by Kim Sterelny (*Minds: Extended or Scaffolded?*, 2010; *The Evolved Apprentice*, 2012), the **Scaffolded Mind** framework models human cognition as embedded within culturally engineered *epistemic niches* that vary along three continuous dimensions: (1) **Trust/Reliability**, (2) **Individualization & Entrenchment**, and (3) **Collective vs. Individual Use**—showing Clark & Chalmers’ Extended Mind is merely an extreme high-trust, high-individualization corner of scaffolding.',
    intuitiveAnalogy:
      'Think of a 3D cube of cognitive props: at one corner sits a public street sign (collective, un-individualized); at the opposite corner sits an athlete’s custom prosthetic or Otto’s personal notebook (hyper-trusted, deeply personalized, daily entrenched).',
    mechanism:
      '1) *Trust Dimension*: Is the external resource safe from adversarial sabotage/deception? (Public internet has *low* epistemic trust due to spam/misinformation; private notebooks or tight-knit guild tools have *high* trust). 2) *Individualization/Entrenchment*: Has the brain adapted specifically to this custom artifact, and is the artifact customized to the agent? 3) *Collective vs. Solo*: Many foundational scaffolds (maps, cooking recipes, diagnostic manuals, surgical teams) are *shared across generations*, fitting Sterelny’s *Apprentice Learning Model* far better than solo-agent Extended Mind.',
    nuanceAndEdgeCases:
      'Why is Sterelny’s critique so potent? Because he exposes *Epistemic Pollution / Adversarial Environments*! Clark & Chalmers focused on benign private notebooks; Sterelny asks what happens when external epistemic niches are *contested or adversarial* (advertising, propaganda, algorithmic feeds)—forcing organisms to maintain *internal epistemic vigilance* rather than blindly "automatically endorsing" external tools!',
    argueAndTeachPlaybook:
      'Draw Sterelny’s 3-axis cube (*Trust*, *Entrenchment*, *Collective/Solo*) and plot: (1) Otto’s Notebook (High Trust, High Entrenchment, Solo), (2) Airline Cockpit Checklist (High Trust, Collective, Standardized), (3) Social Media Feed (Low Trust, Personalized, Collective). Instant clarity!',
    researchFrontierGap:
      '2022–2026 cognitive ecology and AI safety deploy Sterelny’s *adversarial scaffolding* lens to analyze algorithmic epistemic pollution, dark-pattern UX, and LLM sycophancy—showing why "automatic endorsement" (Clark & Chalmers) fails catastrophically in commercial AI ecosystems.',
    linkedConceptIds: ['embedded-vs-extended-cognition', 'trust-and-glue-criteria', 'second-wave-cognitive-integration'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'ai-ethics-alignment-control'],
    primarySource: 'Kim Sterelny, "Minds: Extended or Scaffolded?" (Phenomenology and the Cognitive Sciences, 2010) & The Evolved Apprentice (2012)',
    recallAnchor: 'Extended Mind (HEC) is one hyper-trusted solo corner inside a vast 3D space of evolutionary & cultural *cognitive scaffolding*.',
  },
  {
    id: 'extended-consciousness-vs-cognitive-bloat',
    name: 'Extended Consciousness vs. Cognitive Bloat',
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    plainEnglishIntro:
      'Start Here: Even if you grant that a notebook can store Otto’s *beliefs* outside his head, could your *conscious feelings*—the sharp sting of pain or the vivid taste of strawberry—literally spill out into your iPhone or coffee mug? Surprisingly, Andy Clark says *NO*! While slow *cognition* extends outward easily, fast *consciousness* requires ultra-high-bandwidth neural synchrony that external tools are way too sluggish to join.',
    definition:
      'The boundary debate separating **Extended Cognition** (externalization of standing beliefs and slow computational loops) from **Extended Consciousness** (whether external artifacts can partially constitute phenomenal experience itself), coupled with the **Cognitive Bloat** problem (preventing HEC from over-attributing minds to every consulted web search or telephone directory).',
    intuitiveAnalogy:
      'Your city’s postal mail works great for long-term legal records (extended belief/cognition), but you cannot coordinate a symphony orchestra’s split-second violin timing by mailing paper letters (too low-bandwidth/slow for unified consciousness).',
    mechanism:
      '1) *Clark’s Bandwidth / Temporal-Binding Argument* ("Spreading the Joy?", 2009): Phenomenal consciousness depends on ultra-fast, high-bandwidth recurrent neural feedback (~10–40 ms) across thalamocortical loops; external bodily loops via eyes/hands run far slower (~100–300 ms) and through narrow sensory bottlenecks, making *extended consciousness* empirically unlikely (unlike *extended cognition*). 2) *Counter-argument (Noë, Clark’s critics, Loughlin)*: Sensorimotor Enactivists (Noë 2004, 2009) argue consciousness *isn’t* generated inside neural wiring at all—it is a world-involving *activity* spanning organism and environment, so consciousness *is* extended! 3) *Cognitive Bloat*: Without Trust & Glue or cognitive-integration filters, checking Wikipedia makes you transiently omniscient.',
    nuanceAndEdgeCases:
      'Keep these two debates cleanly separated! Many students mistakenly assume "If Andy Clark defends the Extended Mind, he must defend Extended Consciousness!" False: Clark (2009, 2012) explicitly argues *against* Chalmers’ and Noë’s stronger openness to extended phenomenal consciousness—defending **Extended Cognition + Brainbound (or high-bandwidth) Consciousness**!',
    argueAndTeachPlaybook:
      'Contrast three positions in a 2×2 grid: (a) **Adams–Aizawa / Rupert**: Neither cognition nor consciousness extends; (b) **Andy Clark**: Cognition extends, consciousness stays largely brainbound (due to bandwidth); (c) **Alva Noë / radical enactivists**: Both cognition and perceptual consciousness extend across dynamic loops.',
    researchFrontierGap:
      '2023–2026 *Brain–Computer Interface (BCI)* & *Neuralink-era* neurophilosophy probes Clark’s bandwidth threshold: if high-bandwidth bidirectional cortical implants bypass slow eyes/hands and match 10–40 ms neural synchrony, does phenomenal consciousness *then* extend into silicon hardware?',
    linkedConceptIds: ['trust-and-glue-criteria', 'sensorimotor-contingency-theory', 'embedded-vs-extended-cognition'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-consciousness-agency'],
    primarySource: 'Andy Clark, "Spreading the Joy? Why the Machinery of Consciousness is (Probably) Still in the Head" (Mind, 2009); Alva Noë (2009)',
    recallAnchor: 'Clark extends slow *cognition* via Trust & Glue while keeping fast *consciousness* mostly brainbound due to bandwidth.',
  },

  // =========================================================================
  // SUBFIELD 3: predictive-processing-fep (9 added + 2 base = 11)
  // =========================================================================
  {
    id: 'variational-free-energy-surprisal',
    name: 'Variational Free Energy, Surprisal & Complexity–Accuracy Trade-off',
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: To stay alive, an organism must avoid "surprising" deadly states (like a fish ending up on dry land). Mathematically, calculating exact surprise across every hidden atom in the universe is impossible. So the brain uses a clever math shortcut called *Variational Free Energy*—a score it *can* compute using only its own beliefs and senses—that keeps actual surprise safely capped below a ceiling.',
    definition:
      'In Karl Friston’s Free Energy Principle, **Variational Free Energy (`F`)** is a tractable information-theoretic functional of an internal recognition density `q(s)` and sensory observations `o` that serves as a strict **upper bound on Shannon surprisal (`−ln P(o)`)**: `F = D_KL[q(s) || p(s|o)] − ln P(o)`, equivalently expressed as **Model Complexity minus Predictive Accuracy** (`D_KL[q(s) || p(s)] − E_q[ln P(o|s)]`).',
    intuitiveAnalogy:
      'Imagine you want to stay under a strict budget (`−ln P(o)`), which is impossible to calculate directly with fluctuating exchange rates. Instead, you minimize an exact *overestimate* (`F`) built from your current ledger—pushing the overestimate down automatically squeezes your true spending down too!',
    mechanism:
      '1) Because Kullback–Leibler divergence `D_KL[q(s) || p(s|o)] ≥ 0`, `F` is *always greater than or equal to* true surprisal `−ln P(o)`. 2) Minimizing `F` by adjusting internal beliefs `q(s)` (Perceptual Inference) drives `q(s)` toward the intractable exact Bayesian posterior `p(s|o)`, reducing `D_KL` toward zero. 3) Rewriting `F = Complexity − Accuracy` shows why generative brains naturally avoid overfitting: they maximize predictive accuracy (`E_q[ln P(o|s)]`) *while penalizing needlessly complicated shifts away from priors* (`D_KL[q(s) || p(s)]`—Occam’s Razor built into thermodynamics/Bayes!).',
    nuanceAndEdgeCases:
      'Two deadly pitfalls to avoid! First: **Surprisal (`−ln P(o)`) is NOT conscious psychological surprise!** A fish suffocating on a beach experiences high biological *surprisal* (unexpected relative to its fish phenotype `P(o|m)`) even if it isn’t cognitively "shocked." Second: **Variational Free Energy is NOT thermodynamic Gibbs free energy (`ΔG`)!** Although Friston links biological self-organization to non-equilibrium steady states, `F` in FEP is a *variational Bayesian divergence* (bits/nats), not metabolic ATP energy.',
    argueAndTeachPlaybook:
      'Write both equivalent forms of `F` side by side: (1) `Divergence + Surprisal` (explains approximate Bayesian inference + upper-bound optimization) and (2) `Complexity − Accuracy` (explains why predictive brains favor simple, frugal generalizations over memorizing noise).',
    researchFrontierGap:
      '2022–2026 mathematical critiques (Aguilera, Millidge, Tschantz & Buckley 2022) rigorously test when biological systems truly satisfy the *non-equilibrium steady-state* and *solenoidal coupling* assumptions needed to equate thermodynamic persistence with variational free-energy minimization.',
    linkedConceptIds: ['free-energy-principle-active-inference', 'expected-free-energy-epistemic-foraging', 'markov-blanket-self-evidencing'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-agency-agi-limits'],
    primarySource: 'Karl Friston, "The Free-Energy Principle: A Unified Brain Theory?" (NRN, 2010); Parr, Pezzulo & Friston, Active Inference (2022)',
    recallAnchor: 'Variational F = Divergence + Surprisal = Complexity − Accuracy: tractable Bayesian bound preventing fatal dispersion.',
  },
  {
    id: 'precision-weighting-neuromodulation',
    name: 'Precision Weighting & Neuromodulatory Gain Control',
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: Imagine driving through thick midnight fog versus sunny midday traffic. In fog, your camera/eyes produce noisy, shaky garbage, so you should trust your *memory of the road* more than raw pixels. On a sunny day, trust your eyes! **Precision weighting** is the brain’s volume knob that dials up or down how loudly sensory prediction errors scream compared to top-down expectations.',
    definition:
      'In Predictive Processing, **precision (`Π`)** is the inverse variance (`1 / σ²`) assigned to a prediction error or prior distribution; **precision weighting** dynamically scales the causal impact (post-synaptic gain) of prediction-error units relative to prior beliefs, biologically modulated by ascending neuromodulators (acetylcholine, dopamine, norepinephrine) and attention.',
    intuitiveAnalogy:
      'An audio mixing console: turning up the treble slider on sensory prediction-error channels makes the brain listen closely to raw bottom-up details (high sensory precision); turning it down lets top-down prior melodies dominate.',
    mechanism:
      '1) In canonical predictive coding (Bastos et al. 2012), deep cortical pyramidal neurons (layers 5/6) send top-down predictions via slow backward connections, while superficial pyramidal cells (layers 2/3) propagate prediction errors forward. 2) *Attention* in PP is literally *optimizing precision expectations*—boosting the synaptic gain of superficial error cells for attended channels so those errors drive belief updating at higher levels. 3) Conversely, *sensory attenuation* turns precision *down* during self-generated movement (explaining why you cannot tickle yourself—corollary discharge predicts tactile input and attenuates proprioceptive/tactile error gain so muscles can move!).',
    nuanceAndEdgeCases:
      'Look at how deeply counterintuitive **sensory attenuation** is in Active Inference! To move your arm, you *must* temporarily turn *down* proprioceptive sensory precision (ignoring the fact that your arm isn’t moved yet!) so that your proprioceptive prediction ("arm is now extended") wins the tug-of-war and drives spinal reflex arcs to *make* the arm move! Without sensory attenuation, you suffer *akinesia* (Parkinsonian freezing, linked to striatal dopamine depletion failing to balance motor precision!).',
    argueAndTeachPlaybook:
      'Connect three classic phenomena to one mechanism: (1) *Why you can’t tickle yourself* (self-predicted sensory attenuation), (2) *Spatial attention* (precision boost on expected sensory channel), and (3) *Parkinsonian freezing vs. sensory overload* (precision miscalibration).',
    researchFrontierGap:
      '2021–2026 computational neuroscience probes laminar fMRI / high-density Neuropixels recordings to test whether layers 2/3 vs. 5/6 genuinely separate precision-weighted prediction errors from predictions, and whether distinct neuromodulators map cleanly to expected vs. unexpected uncertainty.',
    linkedConceptIds: ['predictive-processing-hierarchical', 'aberrant-precision-computational-psychiatry', 'action-oriented-predictive-processing'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'neuro-self-psychiatry'],
    primarySource: 'Karl Friston (2010); Andy Clark, Surfing Uncertainty (2016); Bastos et al., "Canonical Microcircuits for Predictive Coding" (Neuron, 2012)',
    recallAnchor: 'Precision = inverse variance (1/σ²) controlling error vs. prior volume knobs via neuromodulatory gain.',
  },
  {
    id: 'expected-free-energy-epistemic-foraging',
    name: 'Expected Free Energy (EFE): Epistemic vs. Pragmatic Value',
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: Variational Free Energy handles *what is happening right now*. But how do you choose what to do *next*—say, turning on a light switch before looking for your lost keys? Turning on the light doesn’t immediately hand you the keys; it clears away uncertainty! **Expected Free Energy** splits future action choice into two rewards: *pragmatic* (getting what you want) and *epistemic* (learning what you don’t know).',
    definition:
      'In Active Inference (Friston et al. 2015, 2017; Parr, Pezzulo & Friston 2022), **Expected Free Energy (`G(π)`)** evaluates competing future action policies `π` by summing two terms over expected future outcomes: **Epistemic Value** (expected information gain / uncertainty reduction about hidden states) and **Pragmatic Value** (expected divergence from preferred/homeostatic prior outcomes).',
    intuitiveAnalogy:
      'Suppose you are lost in a dark cabin looking for food: you first strike a match (pure *epistemic foraging*—zero calories, maximum information gain) and *then* walk straight to the pantry (pure *pragmatic exploitation*). EFE unifies both under one math score!',
    mechanism:
      '1) Policies `π` are sampled proportionally to `exp(−G(π))` (lower Expected Free Energy = higher policy probability). 2) `G(π)` decomposes into `− Epistemic Value (Information Gain: D_KL[q(s|o,π) || q(s|π)]) − Pragmatic Value (E_q[ln P(o|C)])`, where `C` encodes preferred outcomes. 3) When uncertainty about hidden states is high, *epistemic value* dominates—driving curiosity, saccades to informative regions, and scientific exploration; once states are resolved, *pragmatic value* takes over to secure homeostatic/rewarding outcomes.',
    nuanceAndEdgeCases:
      'Critical philosophical payoff: EFE eliminates the ad-hoc "exploration vs. exploitation" dilemma of classical Reinforcement Learning (RL)! In RL, exploration bonuses (`ε`-greedy or intrinsic curiosity) must be bolted onto scalar rewards externally; in Active Inference, *utility and information gain emerge from a single variational imperative* because rewards are recast as *prior preferences `C`*! Note the live critique (e.g., Tschantz, Millidge et al.): computing `G(π)` over deep future policy trees suffers combinatorial explosion unless pruned by habit priors (*amortized inference*).',
    argueAndTeachPlaybook:
      'Contrast *RL scalar reward (`R(s, a)`)* with *Active Inference EFE (`G(π)`)*: ask students why a robot maximizing `−G(π)` automatically checks behind a closed door *before* walking through it, without needing a separate "curiosity reward" engineered by hand.',
    researchFrontierGap:
      '2022–2026 AI & Computational Neuroscience actively benchmarks Active Inference `EFE` agents against Deep RL (PPO, DreamerV3) in partially observable navigation and continual learning, examining whether deep neural amortization loses FEP’s normative interpretability.',
    linkedConceptIds: ['variational-free-energy-surprisal', 'free-energy-principle-active-inference', 'dark-room-problem'],
    linkedSuiteIds: ['ai-agency-agi-limits', 'cogsci-computation-dynamics'],
    primarySource: 'Karl Friston et al., "Active Inference and Epistemic Value" (Cognitive Neuroscience, 2015); Parr, Pezzulo & Friston (2022)',
    recallAnchor: 'Expected Free Energy G(π) unifies *curiosity* (epistemic info gain) and *desire* (pragmatic preference alignment) in one policy score.',
  },
  {
    id: 'action-oriented-predictive-processing',
    name: 'Action-Oriented Predictive Processing (Clark)',
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: Some scientists treat the predictive brain like a scholarly professor locked inside an ivory tower, calmly trying to reconstruct an exact 3D replica of the universe. Andy Clark’s *Surfing Uncertainty* pushes back: nature doesn’t waste energy building crystal-clear museum replicas—the predictive brain is a frugal, action-first surfer using quick-and-dirty bodily shortcuts to steer smoothly through an unpredictable world.',
    definition:
      'Andy Clark’s synthesis (*BBS* 2013; *Surfing Uncertainty*, 2016) marrying Predictive Processing with 4E/situated cognition: hierarchical generative models do not build mirror-like detached world models, but *action-oriented, frugal, world-involving control loops* that integrate bodily affordances, external scaffolds, and fast perceptual heuristics to minimize action-relevant prediction error.',
    intuitiveAnalogy:
      'An outfielder catching a fly ball does not solve differential physics equations to predict the ball’s exact landing spot; they run so as to keep the ball’s visual trajectory moving in a straight, zero-acceleration line—exploiting an embodied optical invariant inside predictive control.',
    mechanism:
      '1) *Perception–Action Unity*: Top-down predictions include proprioceptive and sensorimotor consequences of movement (*Action-Oriented*), so perception always represents the world *in terms of grip and affordance*. 2) *Frugal Scaffolding*: When the world offers cheap external cues (e.g., Otto’s notebook or epistemic actions), the predictive brain assigns *high precision* to external world-querying loops rather than bloating internal model complexity (`Complexity − Accuracy` favors external offloading!). 3) Thus, PP *explains* why brains evolved to be 4E-extended rather than encyclopedic solitary computers.',
    nuanceAndEdgeCases:
      'Spot the huge intra-PP schism! Clark’s *Action-Oriented PP* tries to be the "peace bridge" uniting Computational/Bayesian Neuroscience with 4E Embodied/Extended Cognition. But *both* flanks attack Clark’s middle ground: (1) **Hohwy** argues generative models *necessarily* seal the brain behind a Markov blanket (neurocentric internalism); (2) **Hutto & Myin (REC)** argue generative models still smuggle in unacceptable internal representations!',
    argueAndTeachPlaybook:
      'Show how Clark flips FEP’s `Complexity − Accuracy` penalty into a *pro-4E argument*: building a giant internal replica incurs huge metabolic/complexity cost (`D_KL`), so a free-energy-minimizing brain *eagerly delegates* precision-reliable work to hands, eyes, and notebooks!',
    researchFrontierGap:
      '2021–2026 *Enactive Predictive Processing* debates (Clark, Kirchhoff, Kiverstein, Sims) test whether Clark’s bridge holds coherently or fractures back into either Hohwy-style Bayesian internalism or non-representational enactivism.',
    linkedConceptIds: ['predictive-processing-hierarchical', 'cranial-seclusion-vs-extended-pp', 'skilled-intentionality-framework'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'mind-intentionality-representation'],
    primarySource: 'Andy Clark, "Whatever Next?" (BBS, 2013) & Surfing Uncertainty: Prediction, Action, and the Embodied Mind (Oxford UP, 2016)',
    recallAnchor: 'Clark bridges PP and 4E: predictive brains are frugal, action-first surfers minimizing complexity via bodily & external scaffolds.',
  },
  {
    id: 'markov-blanket-self-evidencing',
    name: 'Markov Blanket & The Self-Evidencing Brain (Hohwy)',
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: Imagine sitting inside a windowless submarine with no portholes—only gauges showing hull pressure (sensory inputs) and levers controlling thrusters (active outputs). You can *never* touch the ocean directly; you can only infer what the ocean is doing from your gauges! A **Markov blanket** is that exact mathematical wall of gauges and levers separating inside from outside.',
    definition:
      'Borrowed from Judea Pearl’s causal Bayesian networks and deployed by Friston (2013) and Jakob Hohwy (*The Predictive Mind*, 2013; *Noûs*, 2016), a **Markov blanket (`B`)** is the minimal statistical boundary (partitioned into **sensory states** and **active states**) rendering internal states (`μ`) conditionally independent of external states (`η`) given the blanket: `P(μ | B, η) = P(μ | B)`. For Hohwy, this boundary sits at the skull/nervous system’s sensory-motor surface, rendering the brain a *self-evidencing* Helmholtzian inferrer.',
    intuitiveAnalogy:
      'Like a juror sealed in a room who can only receive written transcripts (sensory states) and send out requests for exhibits (active states): everything outside the blanket influences the juror *only* through the blanket.',
    mechanism:
      '1) *Conditional Independence*: Knowing every state on the Markov blanket `B = (sensory s, active a)` screens off internal brain states `μ` from external causes `η`—adding direct knowledge of `η` provides zero extra statistical information about `μ` once `B` is fixed. 2) *Asymmetric Flow*: External states cause sensory states (`η → s → μ`); internal states cause active states which act back on the world (`μ → a → η`). 3) *Self-Evidencing*: By minimizing free energy (`≤ −ln P(s|m)`), internal states continuously maximize model evidence for their own predictive model `m`—meaning survival *is* gathering evidence for one’s own existence.',
    nuanceAndEdgeCases:
      'Two pivotal subtleties! First: Conditional independence across a Markov blanket is *statistical/synchronic*, NOT a denial of *diachronic causal exchange*—external world causes still drive sensory states over time (`η_t → s_{t+1}`). Second: **Where is the blanket located?** Hohwy puts the *epistemically privileged* blanket at the brain/CNS boundary; **Clark & Kirchhoff/Kiverstein** argue Markov blankets are *scale-free and nested* (cell membranes, organs, organism-plus-notebook, social dyads), so a brain-notebook loop can dynamically form its *own* wider Markov blanket!',
    argueAndTeachPlaybook:
      'Always emphasize the *4-node Bayesian partition*: External (`η`), Sensory (`s`), Active (`a`), Internal (`μ`). Ask students: "Does a Markov blanket lock the mind *inside* the skull (Hohwy), or can tools move *inside* the blanket (Clark/Kirchhoff)?"',
    researchFrontierGap:
      'Raja, Valluri, Baggs, Chemero & Anderson (2021, *The Markov Blanket Trick*) and Bruineberg et al. (2022, *BBS* target article) distinguish **Pearl blankets** (purely epistemic modeling conveniences chosen by scientists) from **Friston blankets** (purportedly real ontological boundaries of living systems)—arguing FEP illicitly slides from epistemic convenience to metaphysical boundaries!',
    linkedConceptIds: ['cranial-seclusion-vs-extended-pp', 'variational-free-energy-surprisal', 'skilled-intentionality-framework'],
    linkedSuiteIds: ['mind-intentionality-representation', 'neuro-reduction-mechanisms'],
    primarySource: 'Jakob Hohwy, The Predictive Mind (2013) & "The Self-Evidencing Brain" (Noûs, 2016); Pearl (1988); Bruineberg et al. (BBS, 2022)',
    recallAnchor: 'Markov blanket (sensory + active states) screens off internal states from external world → brain as self-evidencing inferrer.',
  },
  {
    id: 'cranial-seclusion-vs-extended-pp',
    name: 'Helmholtzian Cranial Seclusion vs. Extended Predictive Processing',
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: Here is the sharpest civil war inside Predictive Processing today. Jakob Hohwy looks at prediction error passing upward inside the skull and concludes: "Descartes was half-right—the mind is trapped inside a bony skull cave guessing what lies outside!" Andy Clark looks at the exact same equations and replies: "Nonsense—active inference shoots straight through muscles into notebooks and tools, bursting the skull wide open!"',
    definition:
      'The core philosophical clash over the metaphysical implications of Predictive Processing: **Hohwy’s Cranial Seclusion (Neo-Helmholtzian Internalism)** holds that the Markov blanket around the nervous system marks a strict epistemic and constitutive boundary separating internal inference from external causes, whereas **Clark / Kirchhoff–Kiverstein’s Extended & Enactive PP** holds that active inference recruits external environmental loops inside dynamically shifting blankets.',
    intuitiveAnalogy:
      'Two observers watch a blindfolded hiker probing the ground with a walking stick: Hohwy sees a mind sealed inside the hiker’s head interpreting stick-vibrations at the fingertips; Clark sees a coupled hiker–stick–trail system whose adaptive Markov blanket spans the tip of the stick!',
    mechanism:
      '1) *Hohwy’s Case for Seclusion*: Every external object (even Otto’s notebook!) must cross the *sensory transducer boundary* (retina, cochlea) to alter brain states; therefore, the brain treats Otto’s notebook just like any other external noisy cause to be *inferred* behind the blanket, preserving internalist neurocentrism (and tempting brain-in-a-vat skepticism!). 2) *Clark & Kirchhoff’s Reply*: Markov blankets are *nested and multiscale* (cells → brain → organism → organism+notebook). When Otto relies on his notebook with high precision and low free-energy cost, the *extended coupled loop* becomes the functionally unified self-evidencing system minimizing surprise across time.',
    nuanceAndEdgeCases:
      'Notice the subtle irony! Hohwy explicitly accepts *causal embodiment* and *active motor loops* (you need eyes and hands to sample the world and test hypotheses!), yet denies *constitutive extension*—making Hohwy an **Inferential Internalist** (closely aligned with Rupert’s Embedded Conservatism, though dressed in Bayesian robes!). Meanwhile, Clark must guard against *anything-coupled-is-minded* bloat by anchoring extended blankets in diachronic Trust & Glue / precision reliability.',
    argueAndTeachPlaybook:
      'Stage a live seminar debate between *Hohwy (2016)* and *Clark (2017, "Busting Out")*: ask Hohwy why the *neural* sensory surface is privileged over the *subcortical/thalamic* blanket or the *cellular* blanket! If blankets exist at every biological scale, why stop at the skull?',
    researchFrontierGap:
      '2022–2026 literature (*BBS* symposium on Bruineberg et al. 2022, "The Emperor’s New Markov Blankets") exposes that whether Otto’s notebook sits "inside" or "outside" the Markov blanket depends on *which variables an investigator models*—meaning Markov blankets alone may underdetermine the Internalism vs. Externalism dispute!',
    linkedConceptIds: ['markov-blanket-self-evidencing', 'action-oriented-predictive-processing', 'embedded-vs-extended-cognition'],
    linkedSuiteIds: ['mind-intentionality-representation', 'cogsci-computation-dynamics'],
    primarySource: 'Jakob Hohwy (2016); Andy Clark, "Busting Out: Predictive Brains, Embodied Minds, and the Extended Mind" (Noûs, 2017)',
    recallAnchor: 'Hohwy seals inference inside the cranial Markov blanket; Clark/Kirchhoff argue nested blankets dynamically extend through active loops.',
  },
  {
    id: 'dark-room-problem',
    name: 'The Dark Room Problem (and The Unfalsifiability Counter-Critique)',
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: If the brain’s #1 mission is minimizing unexpected surprises, why don’t humans just lock themselves inside a pitch-black, silent closet with zero stimulation? Inside a dark room, nothing surprising ever happens! Critics hurled this "Dark Room Problem" at Friston and Clark—who fired back that a living body expects food, warmth, and exploration, making a dark closet *terrifyingly surprising* relative to survival.',
    definition:
      'A foundational objection against the Free Energy Principle and Predictive Processing (Friston, Thornton & Clark 2012; Sun & Firestone 2020): if agents strictly minimize prediction error / surprisal, the global optimum appears to be entering a completely unchanging dark, silent room rather than seeking novelty, art, play, or foraging—and conversely, explaining why we leave the dark room by packing preferences into "prior expectations" risks rendering PP unfalsifiable.',
    intuitiveAnalogy:
      'Why doesn’t a thermostat keep the house at −273°C (zero molecular noise)? Because it is built around a *70°F set-point prior*: sitting at 30°F generates huge error signals! Likewise, humans are built with metabolic and epistemic set-points that scream "error!" in an empty closet.',
    mechanism:
      '1) *Friston–Thornton–Clark Reply (Homeostatic + Epistemic Priors)*: Evolution equips organisms with phenotype-defining *hyperpriors* (you expect blood glucose, oxygen, social affiliation, and dynamic sensory flow). Sitting in a dark room rapidly triggers massive interoceptive/homeostatic prediction error (hunger, sensory deprivation, boredom) *and* forfeits Expected Free Energy’s *epistemic value* (uncertainty reduction). 2) *Sun & Firestone’s (2020) Counter-Strike*: If *any* human drive—eating, skydiving, reading novels, resting—can post-hoc be labeled "fulfilling a prior expectation to skydive/read," then "minimizing prediction error" explains everything and predicts nothing (*vacuity/unfalsifiability trap*)!',
    nuanceAndEdgeCases:
      'Appreciate *both* sides cleanly! On one hand, *naive* Dark Room objections ("PP says we should sit in closets forever!") clearly fail because they confuse **minimizing current sensory variance** with **minimizing surprisal relative to biological phenotype priors** (even in a dark room, hunger and lack of sensory structure trigger massive *surprisal*!). On the other hand, Sun & Firestone’s *explanatory-vacuity* worry is genuinely sharp: unless PP specifies *independent biological/evolutionary constraints* on which priors an organism actually carries, "prior expectation" becomes a universal epicycle!',
    argueAndTeachPlaybook:
      'Teach the two-round boxing match: **Round 1** (Naive Dark Room vs. Friston/Clark’s evolutionary hyperpriors & epistemic value → Friston/Clark win easily); **Round 2** (Sun & Firestone 2020 "Then aren’t priors just unfalsifiable post-hoc labels?" → live open methodological challenge!).',
    researchFrontierGap:
      '2021–2026 debates (Van de Cruys et al. 2020 reply to Sun & Firestone; Seth 2021) explore *metapredictive* dynamics—modeling how *rate of error reduction* (slope/velocity of decreasing error, felt affectively as curiosity/boredom) drives play and art without hand-waving arbitrary "I expect to paint a symphony" priors.',
    linkedConceptIds: ['expected-free-energy-epistemic-foraging', 'free-energy-principle-active-inference', 'variational-free-energy-surprisal'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-agency-agi-limits'],
    primarySource: 'Karl Friston, Christopher Thornton & Andy Clark, "Free-Energy Minimization and the Dark-Room Problem" (Frontiers, 2012); Z. Sun & C. Firestone, "The Dark Room Problem" (TiCS, 2020)',
    recallAnchor: 'Dark rooms trigger fatal homeostatic & epistemic surprise relative to living priors—yet arbitrary priors risk making PP unfalsifiable.',
  },
  {
    id: 'skilled-intentionality-framework',
    name: 'Skilled Intentionality Framework (Bruineberg, Kiverstein & Rietveld)',
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: Hohwy pictures the predictive brain as a lonely scientist inside a skull testing hypotheses about hidden causes. Bruineberg, Kiverstein, and Rietveld reject that metaphor completely: **"The anticipating brain is not a scientist!"** A jazz pianist or soccer player doesn’t deduce hidden truths about air molecules—their brain-body system dynamically tunes into a *landscape of affordances* to maintain an optimal *grip* on the action.',
    definition:
      'Formulated by Jelle Bruineberg, Julian Kiverstein, and Erik Rietveld (2018; Rietveld & Kiverstein 2014), the **Skilled Intentionality Framework (SIF)** synthesizes Ecological Psychology (Gibson), Merleau-Ponty’s *optimal grip*, and Active Inference—reinterpreting free-energy minimization not as inner Bayesian hypothesis-testing by a secluded brain, but as an embodied organism’s selective responsiveness to a **field of relevant affordances**.',
    intuitiveAnalogy:
      'Moving closer or tilting a painting in a museum until it "looks right": you are not proving a mathematical theorem about canvas pigments—you are tending toward *optimal grip*, reducing bodily tension (*disattunement*) with your environment.',
    mechanism:
      '1) *Landscape vs. Field of Affordances*: The *landscape* is all action possibilities available to a form of life; the *field* is the subset soliciting an individual agent right now based on bodily skills and concerns. 2) *Affective/Body-Centered Precision*: High prediction error is felt pre-reflectively as *bodily tension or disequilibrium* (Merleau-Ponty); active inference moves the body to dissipate tension and restore optimal grip. 3) *Anti-Representationalist FEP*: The generative model is reframed as a *self-organizing dynamical control structure* shaped by evolutionary/skilled attunement, not a detached inner mirror encoding semantic propositions.',
    nuanceAndEdgeCases:
      'Watch the conceptual fusion! SIF deliberately bridges **all three subfields** of this suite: Gibson’s *affordances* + Varela/Merleau-Ponty’s *enactivism* + Friston’s *active inference*! Critics (e.g., Hohwy 2018; Clark 2016) ask: once you allow offline imagination or complex tool-planning (representation-hungry tasks), doesn’t SIF’s purely non-representational "grip" struggle to explain abstract counterfactual reasoning?',
    argueAndTeachPlaybook:
      'Use their famous slogan: **"The anticipating brain is not a scientist!"** Contrast (1) *Scientist Brain* (Hohwy: passive truth-seeking hypothesis-tester behind a skull wall) vs. (2) *Skilled Grip Brain* (Bruineberg–Kiverstein: active organism dissolving bodily tension across a field of affordances).',
    researchFrontierGap:
      '2021–2026 empirical applications extend SIF to *psychiatry and urban architecture* (de Haan, Rietveld)—modeling depression as a globally flattened "field of affordances" and OCD as distorted affective salience of solicitative cues.',
    linkedConceptIds: ['ecological-affordances-direct-perception', 'cranial-seclusion-vs-extended-pp', 'radical-enactivism-rec'],
    linkedSuiteIds: ['neuro-self-psychiatry', 'cogsci-computation-dynamics'],
    primarySource: 'Jelle Bruineberg, Julian Kiverstein & Erik Rietveld, "The Anticipating Brain Is Not a Scientist" (Synthese, 2018)',
    recallAnchor: 'Not a detached skull-scientist testing truths—an organism dynamically tuning precision across a *field of affordances* toward optimal grip.',
  },
  {
    id: 'aberrant-precision-computational-psychiatry',
    name: 'Aberrant Precision Weighting in Computational Psychiatry',
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    plainEnglishIntro:
      'Start Here: What happens inside a predictive brain when its "volume knobs" (precision weights) break? If random sensory noise gets cranked up to 100% importance, ordinary coincidences suddenly feel deeply ominous and meaningful—giving rise to delusions to explain the noise away! Conversely, if sensory errors are always loud and priors never smooth them out, every flickering light or shirt tag can feel overwhelmingly intense (as theorized in some autism models).',
    definition:
      'A flagship translational framework in Computational Psychiatry (Adams et al. 2013; Fletcher & Frith 2009; Van de Cruys et al. 2014; Lawson et al. 2017) explaining neuropsychiatric symptoms—such as **psychotic hallucinations/delusions**, **autism spectrum sensory hyper-reactivity**, and **functional motor disorders**—not via broken modular hardware, but via **systemic imbalances in precision weighting** between sensory prediction errors and hierarchical priors.',
    intuitiveAnalogy:
      'If a faulty smoke detector keeps blaring wildly over harmless toast fumes (aberrant high low-level error precision), the upstairs security chief eventually invents a dramatic conspiracy theory ("someone must be secretly lighting fires!") just to make sense of the relentless alarms.',
    mechanism:
      '1) *Schizophrenia / Psychosis* (Fletcher & Frith 2009; Adams et al. 2013): Classic two-way balance disruption—*low* precision on low-level sensory priors / failure of sensory attenuation (making self-generated inner speech feel alien, yielding auditory hallucinations!) coupled with *aberrant dopaminergic salience* (over-weighting random prediction errors), prompting rigid **high-level delusional hyperpriors** to restore predictive coherence. 2) *Autism Spectrum* (Pellicano & Burr 2012 *hypo-priors*; Van de Cruys et al. 2014 *High, Inflexible Precision of Prediction Errors in Autism — HIPPEA*): Over-precise sensory error weighting prevents top-down contextual smoothing, explaining both superior local detail-discrimination and sensory overload / insistence on sameness.',
    nuanceAndEdgeCases:
      'Do *not* flatten schizophrenia and autism into simplistic slogans like "too much prior vs. too little prior"! Contemporary clinical PP (Sterzer et al. 2018; Corlett et al. 2019) reveals that **delusions in schizophrenia combine *weak* low-level sensory priors with *over-strong* high-level cognitive priors** (paradoxically resistant to disconfirmation!), whereas **conditioning-induced hallucinations** (Powers et al. 2017) involve *hyper-strong perceptual priors* overriding absent stimuli! Level in the hierarchy matters enormously.',
    argueAndTeachPlaybook:
      'Show the *Hierarchy-Level Diagnostic Matrix*: always specify **which level** has high vs. low precision (sensory-level vs. abstract cognitive-level), and contrast Pellicano & Burr’s *weak priors* with Van de Cruys’s *HIPPEA (rigidly high sensory-error precision)* in autism.',
    researchFrontierGap:
      '2022–2026 clinical computational psychiatry tests whether psychedelic-assisted therapy (Carhart-Harris & Friston 2019 *REBUS: Relaxed Beliefs Under Psychedelics*) acts by acutely *decreasing* the precision of rigid high-level depressive/obsessive priors (via 5-HT2A agonism), reopening bottom-up experiential plasticity.',
    linkedConceptIds: ['precision-weighting-neuromodulation', 'predictive-processing-hierarchical', 'skilled-intentionality-framework'],
    linkedSuiteIds: ['neuro-self-psychiatry', 'neuro-consciousness-agency'],
    primarySource: 'Rick A. Adams et al. (Frontiers in Psychiatry, 2013); Sander Van de Cruys et al. (Psychological Review, 2014); Carhart-Harris & Friston (2019)',
    recallAnchor: 'Psychiatric symptoms reflect miscalibrated precision knobs across cortical levels—from aberrant salience/delusions to HIPPEA sensory overload and REBUS.',
  },
];
