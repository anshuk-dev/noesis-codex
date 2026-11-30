import type { CoreConcept, LexiconEntry } from '../../../types/philosophy.ts';

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Self-Model Theory of Subjectivity (SMT)',
    tradition: 'Representationalist Neurophilosophy (Metzinger)',
    meaning:
      'Metzinger’s comprehensive neurocomputational theory explaining conscious subjectivity, first-person perspective, and bodily ownership through transparent Phenomenal Self-Models (PSMs) and PMIRs without positing substantial selves.',
    source: 'Thomas Metzinger, Being No One (2003)',
    contrastTerm: 'Cartesian Substance Ego',
    teachingCue: 'Subjectivity without a subject-thing: the brain models itself modeling the world.',
  },
  {
    term: 'Phenomenal Model of the Intentionality Relation (PMIR)',
    tradition: 'Self-Model Theory (Metzinger)',
    meaning:
      'A higher-order conscious representation modeling the dynamic arrow connecting a modeled subject component (PSM) with a currently attended or acted-upon object component ("I am perceiving/wanting X right now").',
    source: 'Thomas Metzinger, Being No One (2003), Ch. 6.5',
    contrastTerm: 'Static Object Representation',
    teachingCue: 'PSM is the actor; PMIR is the spotlight beam connecting actor to target.',
  },
  {
    term: 'Minimal Phenomenal Experience (MPE)',
    tradition: 'Contemporary Consciousness Research (Metzinger 2024)',
    meaning:
      'Non-egoic, non-conceptual "pure awareness" characterized by tonic epistemic alertness/openness in the absence of self-identification, bodily self-location, or an Epistemic Agent Model.',
    source: 'Thomas Metzinger, The Elephant and the Blind (MIT Press, 2024)',
    contrastTerm: 'Egoic / Dualistic Subject–Object Consciousness',
    teachingCue: 'Awareness with the "I" and the target-object completely switched off—yet wakeful and luminous.',
  },
  {
    term: 'Beast Machine',
    tradition: 'Predictive Interoception (Anil Seth)',
    meaning:
      'Anil Seth’s inversion of Descartes’ bête-machine: conscious experience and felt selfhood exist in biological creatures *because* we are living physiological machines running predictive interoception to keep our bodies alive.',
    source: 'Anil Seth, Being You (2021), Ch. 9–11',
    contrastTerm: 'Disembodied Intellectualist Mind',
    teachingCue: 'We don’t feel despite being flesh—we feel *because* predictive brains must steer vulnerable flesh.',
  },
  {
    term: 'Sensory Attenuation',
    tradition: 'Motor Control & Active Inference (Frith, Blakemore, Friston)',
    meaning:
      'The predictive dampening of expected somatosensory or auditory consequences of one’s own self-initiated movements, mediated by efference copy / descending precision reduction.',
    source: 'Blakemore, Wolpert & Frith (1998); Brown, Adams & Friston (2013)',
    contrastTerm: 'Externally Evoked High-Precision Sensation',
    teachingCue: 'Why you cannot tickle yourself—and why losing attenuation makes your own limbs feel alien.',
  },
  {
    term: 'Feeling of Agency vs. Judgment of Agency',
    tradition: 'Two-Level Agency Architecture (Synofzik, Vosgerau & Newen)',
    meaning:
      'Pre-reflective, non-conceptual sensorimotor experience of control (FoA) versus explicit conceptual/propositional attribution of authorship ("I did that," JoA).',
    source: 'Synofzik, Vosgerau & Newen, Consciousness and Cognition (2008)',
    contrastTerm: 'Single-Level Comparator Model',
    teachingCue: 'You can *feel* effortless control without reflecting on it, or *judge* authorship retrospectively via clues.',
  },
  {
    term: 'Biostatistical Theory (BST)',
    tradition: 'Naturalist Philosophy of Medicine (Christopher Boorse)',
    meaning:
      'A strictly value-free account defining theoretical disease as statistically subnormal part-function relative to a species/age/sex reference class impairing survival or reproduction.',
    source: 'Christopher Boorse, "Health as a Theoretical Concept" (1977)',
    contrastTerm: 'Normativism / Harmful Dysfunction',
    teachingCue: 'Pure biology + statistics; zero cultural value judgments in defining theoretical disease.',
  },
  {
    term: 'Harmful Dysfunction Analysis (HDA)',
    tradition: 'Hybrid Philosophy of Psychiatry (Jerome Wakefield)',
    meaning:
      'A hybrid definition of mental disorder requiring both (1) factual failure of an evolutionarily selected natural function (dysfunction) and (2) negative socio-cultural valuation of distress/impairment (harm).',
    source: 'Jerome C. Wakefield, American Psychologist (1992)',
    contrastTerm: 'Pure Naturalism (BST) & Pure Constructivism',
    teachingCue: 'Half Darwinian fact + half human value judgment.',
  },
  {
    term: 'Practical Kinds',
    tradition: 'Pragmatist Philosophy of Psychiatry (Peter Zachar)',
    meaning:
      'Classifications lacking sharp Aristotelian essences yet stably anchored by empirical patterns and validated by their pragmatic utility for prognosis, treatment selection, and research.',
    source: 'Peter Zachar, A Metaphysics of Psychopathology (2014)',
    contrastTerm: 'Essentialist Natural Kinds (e.g., Gold, H2O)',
    teachingCue: 'Like "weed" or "depression"—not timeless chemical essences, yet bounded by real facts and practical utility.',
  },
  {
    term: 'Looping Effects of Human Kinds',
    tradition: 'Historical Ontology / Philosophy of Psychiatry (Ian Hacking, Rachel Cooper)',
    meaning:
      'Dynamic feedback wherein people classified under a psychiatric or social category become aware of, internalize, or resist the label, changing their behavior and forcing the classification to shift in turn.',
    source: 'Ian Hacking (1995); Rachel Cooper, Classifying Madness (2005)',
    contrastTerm: 'Indifferent Natural Kinds',
    teachingCue: 'Electrons don’t care what physicists call them; teenagers and patients *do* react to DSM labels.',
  },
  {
    term: 'Mechanistic Property Clusters (MPC)',
    tradition: 'Realist Philosophy of Psychiatry (Kendler, Zachar & Craver)',
    meaning:
      'Adapting Richard Boyd’s Homeostatic Property Clusters: psychiatric syndromes conceptualized as probabilistically co-occurring symptoms sustained by multi-level interacting causal networks rather than single essences.',
    source: 'Kendler, Zachar & Craver, Psychological Medicine (2011)',
    contrastTerm: 'Latent Single-Cause Entity',
    teachingCue: 'Symptoms cluster like a web of mutually reinforcing causal loops, not beads on one genetic string.',
  },
  {
    term: 'Two-Factor Theory of Delusions',
    tradition: 'Cognitive Neuropsychiatry (Davies, Coltheart, Langdon & Breen)',
    meaning:
      'A neurocognitive model explaining monothematic delusions via two distinct impairments: Factor 1 (anomalous perceptual/autonomic experience shaping theme) plus Factor 2 (right-PFC belief-evaluation failure).',
    source: 'Davies et al. (2001); Coltheart, Langdon & McKay (2011)',
    contrastTerm: 'Maher One-Factor Anomalous-Experience Account',
    teachingCue: 'Factor 1 explains "Why impostor?"; Factor 2 explains "Why not reject that absurd hypothesis?"',
  },
  {
    term: 'Aberrant Salience',
    tradition: 'Computational & Psychopharmacological Psychiatry (Shitij Kapur)',
    meaning:
      'Chaotic, context-independent mesolimbic dopamine firing that tags trivial neutral events with urgent motivational importance, triggering a delusional narrative to explain the uncanny significance.',
    source: 'Shitij Kapur, American Journal of Psychiatry (2003)',
    contrastTerm: 'Context-Locked Reward Prediction Error',
    teachingCue: 'When your brain’s dopamine highlighter colors random license plates neon red, your mind invents a conspiracy.',
  },
  {
    term: 'Circular Inference',
    tradition: 'Computational Psychiatry (Jardri & Denève)',
    meaning:
      'A failure of excitatory/inhibitory cortical balance in predictive hierarchies causing priors to reverberate as "new sensory evidence" (or sensory signals as priors), leading to statistical double-counting and fixed delusions.',
    source: 'Renaud Jardri & Sophie Denève, Brain (2013)',
    contrastTerm: 'Well-Calibrated Hierarchical Bayesian Passing',
    teachingCue: 'Mistaking your own cognitive echo for independent corroboration.',
  },
  {
    term: 'Parity Principle (Neuroethics)',
    tradition: 'Extended-Mind Neuroethics (Neil Levy)',
    meaning:
      'Neil Levy’s adaptation of Clark & Chalmers: internal neural interventions (drugs, stimulation) and external cognitive scaffolds (tutors, notebooks) producing functionally equivalent changes deserve equal moral scrutiny.',
    source: 'Neil Levy, Neuroethics (Cambridge UP, 2007)',
    contrastTerm: 'Bio-Chauvinist Skull Essentialism',
    teachingCue: 'Moral judgment shouldn’t flip magically at the bone of the skull.',
  },
  {
    term: 'Cognitive Liberty',
    tradition: 'Neuroethics & Neurorights (Bublitz, Sententia, Ienca & Andorno)',
    meaning:
      'The fundamental right to mental self-determination: both positive freedom to modulate one’s own consciousness and negative protection against coercive neural monitoring or alteration.',
    source: 'Jan Christoph Bublitz (2013); Ienca & Andorno (2017)',
    contrastTerm: 'Paternalistic Neural Coercion',
    teachingCue: 'My mind is sovereign territory—both for voluntary self-shaping and against forced intrusion.',
  },
  {
    term: 'Mental Integrity',
    tradition: 'Neurorights / EU Charter & Neuro-Law (Ienca & Andorno)',
    meaning:
      'Protection of an individual’s neural hardware and mental states against unauthorized, harmful, or manipulative technological intrusion ("brainjacking," coercive neuromodulation, or covert emotional steering).',
    source: 'Ienca & Andorno, Life Sciences, Society and Policy (2017)',
    contrastTerm: 'Bodily-Only Assault Law',
    teachingCue: 'Hacking a closed-loop DBS or mood-modulator violates *mental integrity* even without bruising skin.',
  },
  {
    term: 'Burden of Normality',
    tradition: 'Clinical Neuroethics (Wilson, Gilbert)',
    meaning:
      'Post-intervention identity crisis, relational disruption, or impulsive behavioral dysregulation triggered when DBS or surgery abruptly removes chronic neurological symptoms that previously structured the patient’s self-narrative.',
    source: 'Frederic Gilbert, Neuroethics (2012)',
    contrastTerm: 'Uncomplicated Symptom Relief',
    teachingCue: 'Even joyful recovery can disorient a self-model built for years around chronic illness.',
  },
  {
    term: 'Fundamental Psycholegal Error',
    tradition: 'Neurolaw (Stephen J. Morse)',
    meaning:
      'The conceptual fallacy of treating *causation* (e.g., "a neural circuit caused the crime") as automatically equivalent to *compulsion or legal excuse* in a compatibilist criminal justice system.',
    source: 'Stephen J. Morse, Ohio State Journal of Criminal Law (2006)',
    contrastTerm: 'Reasons-Responsiveness Criterion',
    teachingCue: 'Causation is universal; excuse requires impaired practical rationality or genuine compulsion.',
  },
  {
    term: 'Moral Bioenhancement',
    tradition: 'Normative Neuroethics (Persson & Savulescu vs. Harris)',
    meaning:
      'Biomedical modulation of affective, empathic, or impulse-control circuits (via pharmacology, neurostimulation, or genetics) aimed at reducing catastrophic antisocial harm and bias.',
    source: 'Ingmar Persson & Julian Savulescu, Unfit for the Future (2012); John Harris (2011)',
    contrastTerm: 'Purely Cultural / Educational Moral Reform',
    teachingCue: 'Persson & Savulescu say survival demands upgrading Pleistocene empathy; Harris warns it steals our "freedom to fall."',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ===========================================================================
  // SUBFIELD 1: self-model-predictive-neuro (9 added -> 11 total with 2 in base)
  // ===========================================================================
  {
    id: 'self-model-theory-being-no-one',
    name: 'Self-Model Theory of Subjectivity ("Being No One")',
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: Most philosophies ask "What is the self—a soul, a brain lobe, or a story?" Thomas Metzinger opens his magnum opus *Being No One* with a shockingly crisp answer: "No such things as selves exist in the world." Instead, there are living biological systems that stay alive by hallucinating a user-friendly model of themselves.',
    definition:
      'Metzinger’s **Self-Model Theory of Subjectivity (SMT)** is an anti-realist, neurocomputational account holding that **phenomenal selfhood** (the lived *feeling* of being a self) is generated by a dynamic, globally available, transparent neural representation (the PSM), whereas substantial ontological "selves" do not exist.',
    intuitiveAnalogy:
      'A rainbow is visually real as a refraction process in water droplets, yet you can never walk over and pick up "a rainbow object." Similarly, *self-modeling* is real, while an inner *self-object* is a cognitive mirage.',
    mechanism:
      '1. Evolution builds organisms needing integrated real-time self-control. 2. The brain constructs a global self-model (PSM) plus a relation model (PMIR) binding organism to targets. 3. Transparency hides the subpersonal coding of both models, creating *phenomenal self-identification*—making the organism confuse itself with the avatar.',
    nuanceAndEdgeCases:
      'Do NOT lump Metzinger together with radical eliminativists who deny conscious experience exists! Metzinger affirms **phenomenal subjectivity** and **phenomenal self-models** as real neural/conscious phenomena; he eliminates only *metaphysical substance-selves* or unchanging inner homunculi.',
    argueAndTeachPlaybook:
      'Use Dan Dennett’s "Center of Narrative Gravity" as a helpful foil: Dennett treats the self as an abstract linguistic story-center; Metzinger drills deeper beneath language into pre-linguistic, bodily, interoceptive, and attentional *phenomenal* self-modeling.',
    researchFrontierGap:
      'Debating whether large multimodal AI agents with persistent internal world- and self-state tokens satisfy functional "self-modeling" without phenomenology—and defining ethical thresholds against building artificial *suffering* PSMs (Metzinger’s 2021 AI moratorium call).',
    linkedConceptIds: ['phenomenal-self-model-psm', 'phenomenal-transparency-opacity', 'pmir-first-person-perspective', 'minimal-phenomenal-experience-mpe'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-reduction-mechanisms', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Thomas Metzinger, Being No One (MIT Press, 2003), Ch. 1 & Ch. 8',
    recallAnchor: 'Nobody ever was or had a self—only organisms running transparent PSMs.',
  },
  {
    id: 'pmir-first-person-perspective',
    name: 'PMIR & First-Person Perspective (1PP)',
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: Having a body simulation is not yet having a point of view. To feel like *"I am looking at that coffee cup right now,"* your brain has to draw a live arrow between the modeled "me" and the modeled "cup." Metzinger calls that arrow the PMIR.',
    definition:
      'The **Phenomenal Model of the Intentionality Relation (PMIR)** is a conscious representation whose content is the active subject–object relationship currently linking the system’s PSM ("subject pole") to a perceptual, cognitive, or action target ("object pole"), grounding the **first-person perspective (1PP)**.',
    intuitiveAnalogy:
      'A video game minimap showing your character icon (PSM) *plus* a rotating flashlight cone aiming at an enemy or treasure chest (PMIR = "I am attending to that right now").',
    mechanism:
      '1. An active object representation forms in sensory/associative cortex. 2. A concurrent bodily/attentional PSM anchors the subjective origin. 3. Temporal binding links the PSM and object into a single relational state ("the system currently directed at X"), creating epistemic asymmetry and 1PP.',
    nuanceAndEdgeCases:
      'Crucially, 1PP is **graded and breakable**: in severe depersonalization, psychedelic dissolution, or dreamless MPE, the PMIR disintegrates even if sensory pixels or tonic wakefulness remain—yielding "awareness without a subjective viewer looking out."',
    argueAndTeachPlaybook:
      'Compare PMIR directly against Franz Brentano’s *intentionality* (Suite 02): Brentano treats intentionality as an irreducible mark of the mental; Metzinger *naturalizes* conscious intentionality by showing how the brain literally models its own epistemic directedness.',
    researchFrontierGap:
      'Identifying the exact thalamocortical and frontoparietal oscillatory synchrony that binds the subject-component (DMN/insula) to the object-component (dorsal attention network) during fleeting attentional shifts.',
    linkedConceptIds: ['phenomenal-self-model-psm', 'phenomenal-transparency-opacity', 'minimal-phenomenal-experience-mpe'],
    linkedSuiteIds: ['mind-intentionality-representation', 'mind-consciousness-qualia-self'],
    primarySource: 'Thomas Metzinger, Being No One (2003), Sec. 6.5',
    recallAnchor: 'PSM = modeled self; PMIR = modeled arrow from self to world = 1PP.',
  },
  {
    id: 'minimal-phenomenal-experience-mpe',
    name: 'Minimal Phenomenal Experience (MPE, 2024)',
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: Most consciousness theories study "seeing a red apple" or "feeling like me." In his 2024 book *The Elephant and the Blind*, Metzinger asks what happens when you strip away apples, thoughts, emotions, space, time, and even the feeling of "me"—yet stay completely awake. What is consciousness at absolute zero?',
    definition:
      'In Metzinger’s 2024 taxonomy, **Minimal Phenomenal Experience (MPE)** ("pure awareness") is a globally available, non-conceptual, non-egoic phenomenal state representing **epistemic capacity / tonic alertness itself**—without any Epistemic Agent Model (EAM), PMIR subject–object duality, or bodily self-identification.',
    intuitiveAnalogy:
      'An illuminated movie screen with zero film projected on it and zero audience member claiming "I am watching it"—just pure luminance and openness.',
    mechanism:
      '1. Deep contemplative stabilization (or rare dreamless/lucid transition states) suspends narrative DMN chatter, bodily PSM localization, and deliberate attentional effort (EAM). 2. What remains active is an internal generative model of **epistemic openness / wakeful capacity** (ARAS/thalamic-cortical tone represented directly). 3. Because there is no egoic observer, there is no sense of "I am having pure awareness"—only non-dual wakeful presence.',
    nuanceAndEdgeCases:
      'Subtlety alert: MPE is NOT "experiencing nothing" (unconscious anesthesia/coma)—it has positive phenomenological properties (clarity, stillness, non-dual wakefulness, zero effort). Yet Metzinger argues even MPE remains a *representational* model of epistemic openness, refusing mystical dualism!',
    argueAndTeachPlaybook:
      'Use MPE to stress-test mainstream theories like **Global Neuronal Workspace (GNWT)** or **Higher-Order Thought (HOT)**: if there is no conceptual "I think I am seeing X" and no sensory content broadcast for report *during* the episode, can GNWT/HOT accommodate non-dual MPE?',
    researchFrontierGap:
      'Empirical neuro-phenomenology of MPE (2024–2026): separating slow-wave non-conscious sleep from rare **lucid dreamless sleep** and cessation states (*nirodha*) using high-density EEG complexity (PCI) and real-time microphenomenology.',
    linkedConceptIds: ['phenomenal-self-model-psm', 'pmir-first-person-perspective', 'phenomenal-transparency-opacity'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-consciousness-agency'],
    primarySource: 'Thomas Metzinger, The Elephant and the Blind: The Experience of Pure Consciousness (MIT Press, 2024)',
    recallAnchor: 'MPE = pure wakeful awareness minus ego, EAM, and PMIR.',
  },
  {
    id: 'rubber-hand-illusion-ownership',
    name: 'Rubber-Hand Illusion (RHI) & Bodily Ownership',
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: Hide your real hand behind a cardboard screen, put a fake rubber hand in front of you, and have someone stroke both with paintbrushes at the exact same rhythm. Within 60 seconds, your brain decides the rubber hand is *your* hand—and flinches if someone threatens it with a knife!',
    definition:
      'Discovered by Botvinick and Cohen (1998), the **Rubber-Hand Illusion (RHI)** is an experimental multisensory paradigm demonstrating that felt **bodily ownership** and **proprioceptive localization** are rapidly plastic inferences driven by spatiotemporal correlation of vision, touch, and proprioception.',
    intuitiveAnalogy:
      'Your brain is a fast detective: if touch on skin always coincides down to the millisecond with a brush touching a plausibly shaped hand where your eyes are looking, the detective updates "my hand is over there!"',
    mechanism:
      '1. Real hand is occluded; rubber hand lies in an anatomically congruent posture. 2. Synchronous visuotactile stroking creates low prediction error for a shared single-cause hypothesis ("one hand being stroked"). 3. Multisensory areas (ventral premotor cortex, intraparietal sulcus) resolve vision–proprioception conflict by drifting felt limb position toward the seen hand and elevating skin-conductance threat response.',
    nuanceAndEdgeCases:
      'Three critical constraints disprove "anything goes": (1) **Temporal window** (~300 ms limit; asynchronous stroking breaks RHI); (2) **Anatomical plausibility** (a wooden block or 180-degree rotated hand fails); (3) **Top-down body-model priors** (Tsakiris shows a stable structural body-model constrains what shapes can enter ownership). Also note: Lush et al. (2020) sparked a live debate on whether *phenomenological suggestibility* inflates subjective questionnaire scores alongside genuine multisensory drift.',
    argueAndTeachPlaybook:
      'Contrast *Proprioceptive Drift* (behavioral pointing error) with *Subjective Ownership* (questionnaire) and *Autonomic SCR threat response*—showing how they can dissociate cleanly under careful controls.',
    researchFrontierGap:
      'Disentangling genuine Bayesian multisensory integration from demand characteristics / hypnotic trait suggestibility (Lush & Seth, 2020–2024 replication debates) and translating RHI ownership signals to prosthetic limb embodiment.',
    linkedConceptIds: ['full-body-illusion-tpj-obe', 'phenomenal-self-model-psm', 'seth-beast-machine-interoception'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-consciousness-agency'],
    primarySource: 'Matthew Botvinick & Jonathan Cohen, "Rubber Hands ‘Feel’ Touch That Eyes See" (Nature, 1998); Manos Tsakiris (2010)',
    recallAnchor: 'RHI = Synchronous vision + touch beats static proprioception within anatomical constraints.',
  },
  {
    id: 'full-body-illusion-tpj-obe',
    name: 'Full-Body Illusions (FBI), TPJ & Out-of-Body States',
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: If a paintbrush can move your feeling of "my hand" onto rubber, can VR goggles move your feeling of "where *I* am" out of your entire physical body? Olaf Blanke and Thomas Metzinger proved yes—and linked it to the exact brain junction where neurological out-of-body experiences occur.',
    definition:
      '**Full-Body Illusions (FBIs)** (Lenggenhager et al. 2007; Ehrsson 2007) experimentally decouple **self-location**, **bodily self-identification**, and **first-person visuospatial perspective (1PP)** via synchronous multisensory VR conflicts, converging with neurological **out-of-body experiences (OBEs)** caused by **temporoparietal junction (TPJ)** dysfunction.',
    intuitiveAnalogy:
      'Dragging your mouse cursor onto a second monitor: your physical body stays sitting in the chair, while your brain’s spatial GPS beacon jumps two meters forward into a virtual avatar.',
    mechanism:
      '1. Cameras project a third-person image of the subject’s own body or mannequin onto HMDs. 2. Synchronous visuotactile stroking (back or chest) binds felt touch to the seen virtual body. 3. TPJ multisensory-vestibular circuits recalibrate felt **self-location** toward the avatar (Lenggenhager) or camera origin (Ehrsson), mirroring electrical TPJ stimulation that induces clinical OBEs.',
    nuanceAndEdgeCases:
      'Precision distinction: Lenggenhager’s paradigm induced *self-location drift* forward into the seen body while visual 1PP stayed behind—whereas clinical OBEs (Blanke 2004) involve **parasitic 1PP translocation** (feeling you are looking *down* from the ceiling at your bed-bound body) plus vestibular floating sensations.',
    argueAndTeachPlaybook:
      'Use Blanke’s 2004 clinical case (electrical stimulation of right angular gyrus/TPJ reliably toggling OBE sensations on and off in an awake epilepsy patient) to ground VR philosophy in hard clinical neuroanatomy.',
    researchFrontierGap:
      'Clarifying the causal direction between **interoceptive–vestibular** gating and exteroceptive vision at the TPJ–insula network, and testing whether prolonged VR avatar embodiment induces lasting shifts in empathy or moral bias.',
    linkedConceptIds: ['rubber-hand-illusion-ownership', 'pmir-first-person-perspective', 'phenomenal-self-model-psm'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'cogsci-4e-predictive'],
    primarySource: 'Bigna Lenggenhager et al., Science (2007); H. Henrik Ehrsson, Science (2007); Olaf Blanke et al., Brain (2004)',
    recallAnchor: 'TPJ binds vestibular + visuotactile cues; scramble them in VR or epilepsy and "I" drift outside my body.',
  },
  {
    id: 'seth-beast-machine-interoception',
    name: 'Anil Seth’s Beast Machine & Predictive Interoception',
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: When people picture consciousness, they usually think of seeing colors or doing math. Neuroscientist Anil Seth argues that’s backwards: the core reason you feel like *you*—a living, feeling being—comes from your brain constantly guessing what your heart, lungs, gut, and blood sugar are doing to keep this messy biological body alive.',
    definition:
      'Anil Seth’s **Beast Machine** theory proposes that subjective consciousness and basic embodied selfhood arise primarily from **predictive interoception**—top-down Bayesian generative models of internal physiological states oriented toward organismic survival and allostasis rather than objective world-representation.',
    intuitiveAnalogy:
      'An airplane autopilot that doesn’t exist to appreciate scenic landscapes, but to continuously predict fuel pressure, engine heat, and cabin oxygen so the plane never crashes—and *feeling alive* is what that internal survival dashboard feels like from the inside.',
    mechanism:
      '1. Viscerosensory afferents (vagus nerve, lamina I spinothalamic tract) deliver noisy signals about heart rate, blood pH, gut motility, and inflammation to brainstem nuclei and **anterior insular cortex (AIC) / ACC**. 2. Descending visceromotor predictions anticipate needs (allostasis) and suppress expected interoceptive error. 3. Weighted interoceptive prediction errors generate affective **valence, emotion, and the pre-reflective sense of being an embodied living organism**.',
    nuanceAndEdgeCases:
      'Seth distinguishes *the Hard Problem* (Chalmers: why does physical processing feel like anything at all?) from what he calls **The Real Problem of Consciousness**: mapping how specific neurocomputational mechanisms explain, predict, and control specific phenomenological properties (why grief feels heavy, why selfhood feels anchored in the chest). Critics ask whether predictive interoception dissolves the Hard Problem or pragmatically brackets it.',
    argueAndTeachPlaybook:
      'Contrast **Exteroceptive Predictive Coding** (Rao–Ballard vision: "what object is out there?") with **Interoceptive Active Inference** (Seth: "what physiological action must I run right now so I don’t die?").',
    researchFrontierGap:
      'Testing whether purely non-biological AI systems—lacking mortal autopoietic metabolism and visceral interoceptive allostasis—can ever instantiate genuine Beast-Machine sentience (linking Seth 2021 with Butlin–Long–Bengio 2023 indicators).',
    linkedConceptIds: ['allostatic-selfhood-homeostasis', 'phenomenal-self-model-psm', 'rubber-hand-illusion-ownership'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'mind-consciousness-qualia-self', 'ai-foundation-interpretability'],
    primarySource: 'Anil Seth, Being You: A New Science of Consciousness (2021); Seth, Trends in Cognitive Sciences (2013)',
    recallAnchor: 'Beast Machine = Consciousness is inward-facing predictive interoception keeping a mortal body alive.',
  },
  {
    id: 'allostatic-selfhood-homeostasis',
    name: 'Allostatic Selfhood & Visceral Regulation',
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: Traditional biology taught *homeostasis*: wait until blood sugar drops, then eat. Modern predictive neuroscience emphasizes *allostasis*: your brain predicts you are about to stand up or face a threat and adjusts heart rate, cortisol, and blood flow *before* the deficit hits.',
    definition:
      '**Allostatic selfhood** is the thesis (developed by Seth, Lisa Feldman Barrett, and Karl Friston) that the deepest functional anchor of persistent selfhood is **predictive allostatic regulation**—anticipatory control of internal physiological budgets across changing environmental demands.',
    intuitiveAnalogy:
      'A smart thermostat linked to the weather forecast and your calendar, pre-heating the house before a cold front hits rather than waiting until pipes freeze.',
    mechanism:
      '1. Agranular visceromotor cortex (anterior insula, subgenual/anterior cingulate) issues **allostatic predictions** down to hypothalamus and brainstem. 2. Autonomic effectors adjust heart rate, vasomotor tone, and endocrine balance *preemptively*. 3. Persistent high-level interoceptive priors ("my healthy metabolic setpoint") stabilize bodily identity across fluctuating external inputs.',
    nuanceAndEdgeCases:
      'Crucial clinical tie-in to Subfield 2: Barrett & Simmons (2015) and Seth frame **major depression and somatic anxiety** partly as **locked allostatic-interoceptive inefficiency**—when chronic high-precision predictions of metabolic threat/exhaustion fail to update despite safe external evidence.',
    argueAndTeachPlaybook:
      'Link *Allostatic Selfhood* across all three subfields: it explains *why* selfhood feels viscerally anchored (Subfield 1), *why* chronic stress reshapes depression/somatic symptoms (Subfield 2), and *why* closed-loop vagal/DBS mood interventions touch core personal identity (Subfield 3).',
    researchFrontierGap:
      'Integrating multimodal peripheral biomarkers (HRV, gastric rhythms, inflammatory cytokines) with ultra-high-field 7T laminar fMRI of anterior insula to separate top-down allostatic predictions from bottom-up visceral errors.',
    linkedConceptIds: ['seth-beast-machine-interoception', 'bayesian-computational-psychiatry', 'dbs-authenticity-burden-of-normality'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-consciousness-agency'],
    primarySource: 'Anil Seth & Karl Friston, Phil. Trans. R. Soc. B (2016); Lisa Feldman Barrett & W. Kyle Simmons, Nature Reviews Neuroscience (2015)',
    recallAnchor: 'Homeostasis reacts to deficits; Allostasis predicts bodily budgets in advance—anchoring felt selfhood.',
  },
  {
    id: 'efference-copy-agency-passivity',
    name: 'Efference Copy, Sensory Attenuation & Passivity Phenomena',
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: When you move your own arm, your motor cortex sends an instant "heads-up memo" (efference copy) to your sensory areas saying, "Expect touch and motion right now—it’s just us!" If that memo fails or gets drowned out, your own arm moving feels like an invisible puppet-master forced it.',
    definition:
      'In motor neurophilosophy (Frith, Blakemore, Wolpert, Hohwy), **efference copy / forward-model prediction** enables **sensory attenuation** of self-produced sensations, grounding the pre-reflective sense of agency; breakdown of this predictive attenuation produces **passivity phenomena** (delusions of alien control or thought insertion).',
    intuitiveAnalogy:
      'Canceling your own voice sidetone on a studio microphone so you don’t think a stranger is echoing you; if the echo-canceler breaks, your own voice sounds like someone else breaking onto the line.',
    mechanism:
      '1. Motor command generates an efference copy fed into a cerebellar/parietal **forward model**. 2. Forward model predicts sensory feedback (`t + Δt`), attenuating self-caused somatosensory/auditory gain. 3. In schizophrenia passivity, noisy forward predictions or aberrant precision prevent normal attenuation—resulting in unattenuated surprise ("I didn’t predict that movement → an external force moved me!").',
    nuanceAndEdgeCases:
      'Watch out for a subtle upgrade: early Frith (1992) framed this as a *missing comparator signal*; later active-inference accounts (Brown, Adams & Friston 2013; Hohwy 2013) reframe it as a **precision-weighting balance** problem (failing to attenuate *sensory error precision* during action, or forcing weak motor priors to yield).',
    argueAndTeachPlaybook:
      'Use Blakemore’s **force-matching task** and **robotic tickle-delay** studies: healthy controls apply *excess* force when matching a self-applied push (because they attenuate self-force!), whereas patients with passivity delusions match force accurately—literally failing to attenuate themselves!',
    researchFrontierGap:
      'Determining why passivity symptoms fluctuate episodically rather than disrupting every single gait step, and bridging motor comparator failures with high-level *thought insertion* phenomenology.',
    linkedConceptIds: ['feeling-vs-judgment-of-agency', 'bayesian-computational-psychiatry', 'two-factor-delusion-theory'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'cogsci-4e-predictive'],
    primarySource: 'Christopher D. Frith, The Cognitive Neuropsychology of Schizophrenia (1992); Blakemore, Wolpert & Frith (1998); Jakob Hohwy (2013)',
    recallAnchor: 'Attenuate self-caused sensation = "I did it"; fail to attenuate = "Someone else is moving me!"',
  },
  {
    id: 'feeling-vs-judgment-of-agency',
    name: 'Two-Level Agency: Feeling of Agency (FoA) vs. Judgment of Agency (JoA)',
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    plainEnglishIntro:
      'Start Here: Think of two different ways you know you turned on a light switch: first, the immediate physical feel in your hand and eyes; second, the conscious thought "Yes, I flipped it, not my roommate." Synofzik, Vosgerau, and Newen proved these two levels can break independently.',
    definition:
      'Synofzik, Vosgerau & Newen’s (2008) **two-step account of agency** distinguishes the **Feeling of Agency (FoA)**—a pre-reflective, non-conceptual sensorimotor experience arising from forward-model and multisensory cues—from the **Judgment of Agency (JoA)**—an explicit, conceptual attribution integrating FoA with beliefs, intentions, and contextual inference.',
    intuitiveAnalogy:
      'FoA is the smooth steering feedback felt through your palms while driving; JoA is deciding afterward on the insurance form "I steered into that lane intentionally."',
    mechanism:
      '1. Subpersonal predictive motor/sensory cues (efference copy, intentional binding) yield graded non-conceptual FoA. 2. Conceptual cognitive systems combine FoA with background beliefs ("Was anyone else in the room? Did I intend this?") to produce JoA. 3. Dissociations arise when FoA breaks while JoA rationalizes ("alien hand" vs. normal self-attribution in anarchic hand) or when intact FoA is overridden by strong delusional beliefs.',
    nuanceAndEdgeCases:
      'Critical link to **Intentional Binding** (Haggard et al., Suite 08): temporal compression between action and tone tracks low-level FoA *and* causal prior beliefs, meaning researchers must never blindly equate a millisecond button-press binding shift with conscious reflective JoA.',
    argueAndTeachPlaybook:
      'Map this cleanly onto **Two-Factor Delusion Theory** (Subfield 2): disrupted FoA corresponds to Factor 1 (weird anomalous experience of movement), while disrupted JoA/belief evaluation corresponds to Factor 2 (accepting "CIA lasers control my arm" instead of "my motor comparator is glitching").',
    researchFrontierGap:
      'Testing how **closed-loop BCIs** reshape FoA vs. JoA: users often report strong retrospective JoA ("I achieved my goal") despite uncanny, jittery low-level FoA when neural decoders smooth or alter cursor trajectories.',
    linkedConceptIds: ['efference-copy-agency-passivity', 'closed-loop-bci-extended-agency', 'two-factor-delusion-theory'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'mind-consciousness-qualia-self'],
    primarySource: 'Matteo Synofzik, Gottfried Vosgerau & Albert Newen, "Beyond the Comparator Model" (Consciousness and Cognition, 2008)',
    recallAnchor: 'FoA = pre-reflective motor feel; JoA = reflective conceptual attribution ("I am the author").',
  },

  // ===========================================================================
  // SUBFIELD 2: computational-psychiatry-nosology (9 added -> 11 total)
  // ===========================================================================
  {
    id: 'validity-reliability-reification-gap',
    name: 'Reliability–Validity Gap, Heterogeneity & Diagnostic Reification',
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: Two doctors using a strict checklist can reliably agree on a label ("Reliability"), even if the label lumps together five completely unrelated biological conditions ("Low Validity")—and then everyone starts acting as if the checklist name is a real thing inside the brain ("Reification").',
    definition:
      'The **reliability–validity gap** in psychiatric nosology denotes how DSM-III through DSM-5-TR achieved strong inter-rater agreement (*reliability*) via operationalized polythetic checklists without establishing independent biological/causal *validity*—often compounded by **reification** (treating heuristic categories as natural disease entities).',
    intuitiveAnalogy:
      'Giving every mechanic a strict ruler so they always agree a car belongs in "Category Red" (100% reliable!), even though Category Red lumps together flat tires, dead batteries, and empty gas tanks (0% mechanistic validity).',
    mechanism:
      '1. Pre-1980 psychoanalytic classifications had dismal inter-rater agreement. 2. Spitzer’s DSM-III (1980) standardized symptom counts to boost reliability. 3. Polythetic combinations generated huge within-disorder **heterogeneity** (e.g., >1,000 qualifying symptom combinations for PTSD/MDD) and **artifactual comorbidity**, while funding agencies and clinics reified labels as real essences (Hyman 2010).',
    nuanceAndEdgeCases:
      'Do NOT swing to the opposite extreme of claiming DSM labels are useless! DSM categories remain clinically valuable *practical heuristics* for prognosis, suicide risk triage, and treatment communication—so long as clinicians and scientists resist reifying them as single biological essences.',
    argueAndTeachPlaybook:
      'Walk students through **Robins & Guze’s (1970)** five validators (clinical description, lab studies, delimitation from other disorders, follow-up course, family/genetics): DSM aced clinical description reliability while stumbling on lab validators and delimitation.',
    researchFrontierGap:
      'Comparing **HiTOP** (data-driven hierarchical symptom dimensions) vs. **RDoC** (bottom-up circuit dimensions) vs. **computational phenotyping** to bridge pragmatic clinical reliability with causal mechanistic validity.',
    linkedConceptIds: ['dsm-polythetic-vs-rdoc', 'zachar-practical-kinds-mpc', 'murphy-two-stage-neuropsychiatry'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-architecture-concepts'],
    primarySource: 'Steven E. Hyman, Annual Review of Clinical Psychology (2010); Kenneth S. Kendler (2016)',
    recallAnchor: 'Reliability = doctors agree on the checklist; Validity = the checklist carves real causal mechanisms.',
  },
  {
    id: 'szasz-myth-vs-nordenfelt-normativism',
    name: 'Szasz’s "Myth of Mental Illness" vs. Nordenfelt’s Holistic Normativism',
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: Thomas Szasz shocked psychiatry in 1961 by claiming "mental illness is a myth" because you can’t see schizophrenia under a microscope like a broken bone or syphilis. Decades later, Lennart Nordenfelt turned the debate upside down: even physical health isn’t purely microscopic—it’s about whether a whole person can pursue their vital life goals.',
    definition:
      'Thomas Szasz’s **anti-psychiatric eliminativism** restricts genuine disease to observable cellular/anatomical lesions, treating non-lesional psychiatric diagnoses as disguised moral/social conflicts; Lennart Nordenfelt’s **holistic normativism** defines health at the whole-person level as the second-order ability, under standard circumstances, to achieve one’s **vital goals**.',
    intuitiveAnalogy:
      'Szasz acts like a hardware inspector saying "No cracked motherboard = no computer problem, only user misbehavior." Nordenfelt replies: "Software crashes that stop the user from accomplishing vital work are genuine malfunctions of the whole agent."',
    mechanism:
      '1. **Szasz**: Virchowian cellular pathology benchmark → absent gross tissue lesions in functional psychoses → "minds" cannot be literally diseased → psychiatry = coercive social control unless purely voluntary. 2. **Nordenfelt**: Rejects Boorse’s subpersonal organ statistics AND Szasz’s lesion fetish → anchors illness in *incapacity of the whole person* to realize minimal happiness/vital goals → incorporates normative agency centrally.',
    nuanceAndEdgeCases:
      'Careful distinction: Szasz is NOT denying people suffer or act strangely—he calls those "problems in living," insisting only that *medical disease metaphors* justify forced hospitalization illegitimately. Meanwhile, critics of Nordenfelt ask how his "vital goals" view avoids declaring an aspiring Olympic sprinter "diseased" just because they lack the ability to run 100m in 9.6 seconds (Nordenfelt restricts vital goals to *basic* goals necessary for minimal happiness).',
    argueAndTeachPlaybook:
      'Place all four classic positions on a spectrum: **Szasz** (lesion-only medical realism → denies mental illness) ← **Boorse** (statistical part-function naturalism) ← **Wakefield** (evolutionary dysfunction + harm hybrid) ← **Nordenfelt** (whole-person vital-goals normativism).',
    researchFrontierGap:
      'Re-evaluating Szasz’s lesion criterion in the era of subtle network-connectome, synaptic-density (SV2A PET), and neuroinflammatory findings that blur "structural lesion" vs. "functional circuit pathology."',
    linkedConceptIds: ['boorse-bst-vs-wakefield-hda', 'cooper-hacking-interactive-kinds', 'murphy-two-stage-neuropsychiatry'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-metaphysics-dualism'],
    primarySource: 'Thomas Szasz, The Myth of Mental Illness (1961); Lennart Nordenfelt, On the Nature of Health (1987)',
    recallAnchor: 'Szasz = No tissue lesion, no literal illness; Nordenfelt = Whole-person inability to reach vital goals.',
  },
  {
    id: 'murphy-two-stage-neuropsychiatry',
    name: 'Dominic Murphy’s Revisionary Cognitive Neuropsychiatry',
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: Philosophers spend decades arguing whether grief, shyness, or mild ADHD count as "real disorders" vs. normal life. Dominic Murphy tells psychiatry: stop obsessing over folk-concept borders and start doing what cardiology or cognitive neuroscience does—pick clear textbook exemplars and map the multi-level causal machinery underneath.',
    definition:
      'In *Psychiatry in the Scientific Image* (2006), Dominic Murphy proposes a **two-stage revisionary scientific strategy**: (1) construct idealized **exemplars** of clinical syndromes (bracketed from messy boundary disputes) and (2) explain them via **multilevel causal-mechanistic models** spanning genetics, neural circuits, cognitive computation, and social environments.',
    intuitiveAnalogy:
      'Instead of debating whether a slightly rusty bicycle counts as "broken" vs. "characterfully weathered," engineers study a clear failed brake caliper, map the physics across metallurgy and traffic load, and fix the mechanism.',
    mechanism:
      '1. Reject **Conceptual Analysis** of folk concepts ("disorder") as a fruitless dead end for science (contra Boorse & Wakefield). 2. Stage 1 builds **exemplars** (idealized symptom-mechanism prototypes—like typical schizophrenia or severe melancholia) rather than rigid necessary-and-sufficient borders. 3. Stage 2 traces causal-interventionist mechanisms across neural, computational, and environmental levels without collapsing psychology into bare physics.',
    nuanceAndEdgeCases:
      'Note Murphy’s distinction between **minimal vs. strong medical models**: he adopts a *broad* medical model (psychopathology arises from broken causal mechanisms in mind/brain systems) while rejecting *neuro-imperialist reductionism*—insisting personal-level cognitive and social factors remain real causal levers inside mechanistic explanation.',
    argueAndTeachPlaybook:
      'Pair Murphy (2006) directly with **Craver’s Mechanistic Explanation** (Suite 07): Murphy brings Craver/Woodward interventionist causation straight into psychiatric nosology and RDoC.',
    researchFrontierGap:
      'Integrating Murphy’s multilevel mechanistic exemplars with **computational psychiatry’s generative models** and **network theory of mental disorders** (Borsboom: symptoms directly causing one another rather than radiating from one latent common cause).',
    linkedConceptIds: ['dsm-polythetic-vs-rdoc', 'zachar-practical-kinds-mpc', 'boorse-bst-vs-wakefield-hda'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-architecture-concepts'],
    primarySource: 'Dominic Murphy, Psychiatry in the Scientific Image (MIT Press, 2006)',
    recallAnchor: 'Murphy = Skip boundary word-games; pair idealized Exemplars with Multilevel Causal Mechanisms.',
  },
  {
    id: 'cooper-hacking-interactive-kinds',
    name: 'Rachel Cooper & Ian Hacking: Interactive Kinds & Looping Effects',
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: If you classify a rock as granite, the rock doesn’t read the geology textbook and change its crystals. If you classify a person as having Dissociative Identity Disorder or Autism or Burnout, that label changes how doctors treat them, how insurance pays them, and how they understand themselves—changing the condition itself!',
    definition:
      'Ian Hacking’s **looping effects of human/interactive kinds** describe bidirectional feedback between psychiatric classifications and the self-interpreting people classified; Rachel Cooper (*Classifying Madness*, 2005) examines when psychiatric categories still retain **biological natural-kind reality** despite social feedback, stigma, and cultural niche shaping.',
    intuitiveAnalogy:
      'A weather forecast predicts rain and the clouds don’t care; a stock-market crash forecast *causes* investors to panic-sell and transforms the market itself.',
    mechanism:
      '1. Diagnostic label enters clinical, legal, and cultural circulation (media, support groups, disability benefits). 2. Classified individuals interpret past experiences through the label, adopt or resist associated behaviors, and advocate for criteria revisions (e.g., DSM homosexuality removal; neurodiversity reframing of autism). 3. Shifting clinical phenotypes force nosologists to revise the diagnostic manual—completing the loop.',
    nuanceAndEdgeCases:
      'CRITICAL SUBTLETY: Looping does NOT prove psychiatric conditions are "fake"! Rachel Cooper argues robustly that biological mechanisms (e.g., Huntington’s disease, bipolar mania, severe psychosis) can be *real natural kinds* while simultaneously interacting with social institutions and Hacking’s "ecological niches" (transient mental illnesses like 19th-century fugue states).',
    argueAndTeachPlaybook:
      'Use **Cooper vs. Hacking** to avoid false dichotomies: ask students "Can a condition have a real genetic/neural basis AND exhibit cultural looping?" Yes—think of ADHD or Depression across cultures and decades.',
    researchFrontierGap:
      'Analyzing **algorithmic looping effects** (2024–2026): social-media mental-health recommender algorithms (TikTok/LLM therapy bots) accelerating self-diagnosis, symptom clustering, and novel cultural idioms of distress at unprecedented speed.',
    linkedConceptIds: ['zachar-practical-kinds-mpc', 'dsm-polythetic-vs-rdoc', 'szasz-myth-vs-nordenfelt-normativism'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-ethics-fairness-opacity'],
    primarySource: 'Ian Hacking, "The Looping Effects of Human Kinds" (1995) & Mad Travelers (1998); Rachel Cooper, Classifying Madness (2005)',
    recallAnchor: 'Indifferent kinds ignore labels (quarks); Interactive kinds loop back and reshape themselves (diagnoses).',
  },
  {
    id: 'zachar-practical-kinds-mpc',
    name: 'Zachar’s Practical Kinds & Kendler’s Mechanistic Property Clusters (MPC)',
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: Philosophers used to think a category is either an ironclad chemical essence (like H2O) or an arbitrary social club. Peter Zachar and Kenneth Kendler show a third way: psychiatric categories are **Practical Kinds** / **Mechanistic Property Clusters**—messy, overlapping webs of real causal traits held together well enough to guide clinical care.',
    definition:
      'Peter Zachar’s **Practical Kinds** (anti-essentialist scientific pragmatism using an **Imperfect Community** model) and Kendler, Zachar & Craver’s **Mechanistic Property Clusters (MPC)** conceptualize psychiatric disorders not via single necessary/sufficient essences, but as stable probabilistic clusters of symptoms sustained by multi-level causal mechanisms and refined by clinical utility.',
    intuitiveAnalogy:
      'Biological species or ecosystems: there is no single "tiger atom" that every tiger has and nothing else shares, yet tigers form a real, causally stabilized evolutionary cluster that guides conservation and biology.',
    mechanism:
      '1. Reject classic Aristotelian/Kripkean micro-essences for complex polygenic brains. 2. Identify **Imperfect Communities** (groups sharing overlapping family resemblances without one universal trait). 3. Anchor clusters in **MPC causal networks** (mutual reinforcement across genes, circuits, cognition, and stress) and select cutoffs **pragmatically** to maximize treatment response, prognosis, and harm reduction.',
    nuanceAndEdgeCases:
      'Notice the subtle contrast inside the alliance: Zachar leans slightly more **nominalist-pragmatist** (multiple valid ways of carving the same messy data depending on goals—research vs. triage), whereas Kendler & Craver’s **MPC** leans slightly more **Boydian realist** (real causal structures in nature prefer certain clusterings).',
    argueAndTeachPlaybook:
      'Contrast **Borsboom’s Network Theory** (symptoms like insomnia → fatigue → hopelessness directly cause each other with *no* latent entity) alongside MPC: both reject single latent essences, but MPC integrates subpersonal brain/genetic mechanisms into the causal web.',
    researchFrontierGap:
      'Testing empirically whether data-driven clustering over RDoC/biobank neuroimaging yields crisp biological biotypes (e.g., Drysdale/Williams depression biotypes) or validates Zachar’s expectation of continuously overlapping, goal-dependent practical cuts.',
    linkedConceptIds: ['dsm-polythetic-vs-rdoc', 'murphy-two-stage-neuropsychiatry', 'cooper-hacking-interactive-kinds'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'neuro-reduction-mechanisms'],
    primarySource: 'Peter Zachar, A Metaphysics of Psychopathology (MIT Press, 2014); Kendler, Zachar & Craver, Psychological Medicine (2011)',
    recallAnchor: 'Practical Kinds + MPC = Real multi-level causal webs without hidden single essences.',
  },
  {
    id: 'two-factor-delusion-theory',
    name: 'Two-Factor Theory of Monothematic Delusions (Davies & Coltheart)',
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: Suppose one morning you look at your spouse—their face, voice, and clothes look 100% identical—yet your brain’s emotional gut-check stays stone-cold silent. Why would you jump to *"An identical impostor replaced my spouse!"* instead of saying *"Huh, my emotional recognition circuit feels weird today"*? Coltheart and Davies say it takes **two separate breaks**: the weird gut signal (Factor 1) AND a broken bullshit-detector in your right frontal lobe (Factor 2).',
    definition:
      'Formulated by Martin Davies, Max Coltheart, Robyn Langdon, and Nora Breen, the **Two-Factor Theory** posits that monothematic delusions arise from two distinct deficits: **Factor 1** (a domain-specific perceptual/autonomic anomaly explaining the *content* of the delusion) and **Factor 2** (a domain-general right-prefrontal **belief-evaluation impairment** explaining why the implausible hypothesis is adopted and maintained despite overwhelming counter-evidence).',
    intuitiveAnalogy:
      'Factor 1 supplies a bizarre movie pitch ("No gut warmth = stranger!"); Factor 2 is a sleeping studio executive who stamps "GREENLIGHT FOREVER" instead of tossing the absurd script in the trash.',
    mechanism:
      '1. **Factor 1** (varies by syndrome): dorsal/autonomic face-familiarity disconnection in Capgras; global interoceptive/affective blunting in Cotard; hyper-familiarity in Fregoli; mirror-agnosia/self-face processing break in Mirrored-Self Misidentification. 2. **Factor 2** (shared): right dorsolateral/ventrolateral PFC damage impairs probabilistic hypothesis testing and Bayesian/pragmatic rejection of wildly implausible explanations.',
    nuanceAndEdgeCases:
      'Coltheart’s sharpest nuance: Factor 2 is NOT global stupidity! Patients with Capgras or somatoparaphrenia often score normally on IQ tests, math, and unrelated reasoning—the deficit specifically compromises **evaluating extraordinary hypotheses triggered by strong experiential anomalies** (also seen in split-brain left-hemisphere confabulation).',
    argueAndTeachPlaybook:
      'Memorize the three killer cases: **Capgras** (intact ventral FFA face ID, lost autonomic SCR), **Cotard** (global affective numbness → "I’m dead"), **Mirrored-Self Misidentification** (recognizes reflection properties yet fails mirror-correspondence + Factor 2 → "that stranger follows me in mirrors").',
    researchFrontierGap:
      'Testing via lesion-network mapping (e.g., Darby et al., 2017) whether diverse delusion lesions consistently map onto *two* functional networks simultaneously—a content-specific sensory/familiarity node plus a shared **right frontal cortex** belief-evaluation network.',
    linkedConceptIds: ['maher-one-factor-vs-two-factor', 'bayesian-computational-psychiatry', 'efference-copy-agency-passivity'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'cogsci-architecture-concepts'],
    primarySource: 'Martin Davies, Max Coltheart, Robyn Langdon & Nora Breen, "Monothematic Delusions: Towards a Two-Factor Account" (2001); Coltheart et al. (2011)',
    recallAnchor: 'Factor 1 = weird datum (theme); Factor 2 = broken right-PFC filter (unshakeable belief).',
  },
  {
    id: 'maher-one-factor-vs-two-factor',
    name: 'Maher’s One-Factor Account vs. Empirical Dissociations',
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: In 1974, psychologist Brendan Maher argued something wonderfully sympathetic: delusional patients aren’t irrational thinkers—they are perfectly normal scientists trying to explain deeply weird, terrifying perceptual experiences! Why did neuropsychologists eventually find that heroic theory incomplete?',
    definition:
      'Brendan Maher’s **One-Factor Theory** claims delusions are normal, rational explanatory hypotheses constructed to make sense of abnormal perceptual/affective experiences, with zero additional reasoning deficit required; **Two-Factor theorists** refute its sufficiency using **double dissociations** (patients with identical anomalous experiences who *reject* delusional explanations).',
    intuitiveAnalogy:
      'If two people both hear phantom ringing in their ears (Factor 1 = tinnitus), yet Person A concludes "My inner ear is inflamed" while Person B insists "NASA implanted microscopic buzzers," the ear-ringing alone cannot explain Person B’s unshakeable belief.',
    mechanism:
      '1. **Maher (1974)**: Abnormal experience (`E`) → normal abductive inference ("What could cause `E`?") → delusion (`D`) → resistance to counter-argument because `E` persists. 2. **Dissociation Refutation**: Tranel, Damasio & Damasio (1995) documented vmPFC-lesion patients exhibiting identical loss of autonomic SCR to familiar faces *without* Capgras delusion; likewise, non-delusional neurological patients experience phantom limbs or mirror agnosia without delusional conviction.',
    nuanceAndEdgeCases:
      'Fairness to Maher: Maher was dead-right against old theories claiming delusions were meaningless "random nonsense" disconnected from experience—he proved **Factor 1 experiential anomalies really drive delusional themes**! His mistake was claiming Factor 1 is *sufficient* without Factor 2.',
    argueAndTeachPlaybook:
      'Always credit Maher for *necessity* (or primary thematic driver) before deploying Tranel-Damasio’s **vmPFC patients** to break *sufficiency*. Also note **Philip Gerrans** and **Lisa Bortolotti**, who explore hybrid affective-epistemic accounts.',
    researchFrontierGap:
      'Investigating whether some *sub-clinical* odd experiences stay non-delusional because intact Factor 2 metacognition applies **epistemic humility / reality-testing**, and how early cognitive behavioral interventions strengthen Factor 2 before delusions crystallize.',
    linkedConceptIds: ['two-factor-delusion-theory', 'aberrant-salience-dopamine-kapur', 'bayesian-computational-psychiatry'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'neuro-consciousness-agency'],
    primarySource: 'Brendan A. Maher, "Delusional Thinking and Perceptual Disorder" (Journal of Individual Psychology, 1974); Tranel, Damasio & Damasio (1995)',
    recallAnchor: 'Maher = Weird experience + normal reasoning; Refuted by vmPFC patients (same weird loss, zero delusion).',
  },
  {
    id: 'aberrant-salience-dopamine-kapur',
    name: 'Dopaminergic Aberrant Salience & Delusional Mood (Kapur)',
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: Dopamine is not just a "pleasure chemical"—it is the brain’s spotlight that marks what is urgent, novel, and meaningful right now. If that spotlight starts flashing wildly at random street signs and strangers’ shoes, the world feels charged with ominous hidden meaning—and a delusion arrives like a huge relief: "Aha! *That’s* why everything feels connected!"',
    definition:
      'Shitij Kapur’s (2003) **Aberrant Salience** framework links psychotic symptom formation to dysregulated, context-independent mesolimbic **dopamine** firing that assigns intense motivational/epistemic salience to neutral stimuli, prompting patients to weave explanatory delusions—while D2 antipsychotics work by dampening salience rather than erasing beliefs overnight.',
    intuitiveAnalogy:
      'Imagine your email spam filter breaks and marks every random newsletter with bright flashing `URGENT TOP SECRET` banners; soon you start inventing an espionage plot to explain why every mundane message seems coded.',
    mechanism:
      '1. Chaotic mesolimbic dopamine release fires independently of real reward/novelty prediction errors. 2. Neutral percepts and thoughts acquire uncanny significance (**delusional mood / Wahnstimmung**). 3. Top-down cognition resolves the uncanny tension by crystallizing an explanatory delusion (e.g., paranoid surveillance). 4. Antipsychotic D2 blockade quickly *dampens ongoing aberrant salience*, allowing delusions to gradually fade as cognitive reality-testing reasserts itself.',
    nuanceAndEdgeCases:
      'Crucial pharmacological insight: Kapur explains *why* D2 antagonists reduce emotional preoccupation with delusions within days while the cognitive belief itself takes weeks to extinguish—antipsychotics turn down the aberrant **dopamine highlighter**, not the library of stored memories!',
    argueAndTeachPlaybook:
      'Bridge **Kapur (2003)** directly to **Computational Psychiatry**: aberrant dopaminergic firing *is* aberrant **precision-weighting on prediction errors**—making random sensory noise look like high-confidence surprising evidence.',
    researchFrontierGap:
      'Clarifying **non-dopaminergic** psychosis pathways (NMDA-receptor hypofunction, muscarinic M1/M4 agonists like xanomeline–trospium approved in 2024) and explaining why ~30% of treatment-resistant schizophrenia patients show normal striatal dopamine synthesis.',
    linkedConceptIds: ['bayesian-computational-psychiatry', 'maher-one-factor-vs-two-factor', 'two-factor-delusion-theory'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-4e-predictive'],
    primarySource: 'Shitij Kapur, "Psychosis as a State of Aberrant Salience" (American Journal of Psychiatry, 2003)',
    recallAnchor: 'Chaos in dopamine spotlight = uncanny salience; delusion = top-down story explaining why everything glows.',
  },
  {
    id: 'bayesian-computational-psychiatry',
    name: 'Bayesian Computational Psychiatry & Predictive-Coding Delusions',
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    plainEnglishIntro:
      'Start Here: Your brain constantly balances two dials: how strongly to trust its old expectations (**Priors**) vs. how loudly to amplify incoming surprises (**Prediction Errors**). Computational psychiatrists like Fletcher, Frith, and Corlett argue that psychosis happens when those precision dials go haywire—turning static noise into urgent revelations and locking in bizarre theories to calm the storm.',
    definition:
      '**Bayesian computational psychiatry** (Fletcher & Frith 2009; Adams et al. 2013; Corlett 2016; Jardri & Denève 2013) models psychiatric symptoms—especially hallucinations and delusions—as maladaptive shifts in **hierarchical precision-weighting** between top-down priors and bottom-up prediction errors, or excitatory/inhibitory **circular inference**.',
    intuitiveAnalogy:
      'Turning up the gain on a fuzzy radio microphone until background hiss sounds like whispered codes—then adopting an ultra-rigid conspiracy theory to make all the static "make sense."',
    mechanism:
      '1. Weakened low-level sensory/prior precision (e.g., NMDA/GABA cortical dysfunction) + aberrant dopaminergic prediction-error gain make mundane sensory inputs generate persistent surprise. 2. To quench cascading prediction error up the hierarchy, higher prefrontal levels forge sweeping, **over-weighted (hyper-precise) delusional priors**. 3. In Jardri & Denève’s **Circular Inference**, E/I disinhibition lets priors reverberate downward as fake sensory proof, cementing incorrigibility.',
    nuanceAndEdgeCases:
      'Sophisticated distinction: notice the **paradox of precision** across psychotic symptoms! Low-level sensory/prior weakening lets noise climb upward (driving aberrant salience), *yet* once a delusional high-level belief forms—or in hallucination-prone individuals with strong perceptual priors (Powers, Mathys & Corlett 2017)—*top-down priors become hyper-precise* and immune to corrective evidence.',
    argueAndTeachPlaybook:
      'Pit **Coltheart’s Two-Factor modularity** directly against **Corlett/Fletcher’s Hierarchical Predictive Coding**: does predictive coding *collapse* Factor 1 & Factor 2 into one precision pathology, or simply *implement* Factor 1 (low-level error) and Factor 2 (high-level precision/circularity) at different layers of the same hierarchy?',
    researchFrontierGap:
      'Distinguishing competing computational phenotypes (e.g., *strong-prior hallucinations* vs. *weak-prior jumping-to-conclusions*, Baker et al. / Powers et al.) and achieving single-patient prognostic validity across longitudinal clinical trials.',
    linkedConceptIds: ['aberrant-salience-dopamine-kapur', 'two-factor-delusion-theory', 'efference-copy-agency-passivity'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-reduction-mechanisms'],
    primarySource: 'Paul C. Fletcher & Chris D. Frith, Nature Reviews Neuroscience (2009); Philip R. Corlett et al. (2016); Adams et al. (2013); Jardri & Denève (2013)',
    recallAnchor: 'Computational Psychiatry = broken Bayesian precision dials (noise amplified below, rigid priors locked above).',
  },

  // ===========================================================================
  // SUBFIELD 3: neuroethics-enhancement-bci (9 added -> 11 total)
  // ===========================================================================
  {
    id: 'levy-parity-principle-neuroethics',
    name: 'Neil Levy’s Parity Principle in Neuroethics',
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: Suppose a student raises their concentration by drinking espresso, hiring an expensive private tutor, and using noise-canceling headphones—and nobody complains. Now suppose another student gets the exact same focus boost from a safe pill or mild brain stimulator. Neil Levy asks: why does crossing the skin/skull boundary suddenly trigger moral panic?',
    definition:
      'Neil Levy’s **Parity Principle** (adapted from Clark & Chalmers’ Extended Mind) asserts that unless there is an independent, relevant moral difference (such as physical risk, coercion, or distributive injustice), **internal neuro-interventions** (drugs, stimulation, implants) and **external environmental/pedagogical interventions** producing equivalent functional alterations warrant the same moral evaluation.',
    intuitiveAnalogy:
      'Saying "memories written in neurons are sacred, whereas memories written in a notebook or trained by flashcards are fine—or vice versa" makes as little moral sense as judging a book’s ethics by whether you read it indoors or outdoors.',
    mechanism:
      '1. Extended Mind shows human cognition already relies constitutively on external tools, notebooks, and cultural training. 2. Both external teaching and internal pharmacology alter neural synaptic weights and functional capacities. 3. Therefore, "internal vs. external to the skull" carries zero intrinsic moral authority; critique must instead target *safety, authenticity, fairness, and coercion*.',
    nuanceAndEdgeCases:
      'Common misreading: Levy is NOT giving a blank check to all brain pills! If a stimulant causes cardiac arrhythmia, addiction, or exacerbates wealth inequality, Parity condemns it—*for the exact same harm/justice reasons* we would condemn unsafe or oligarchic external advantages.',
    argueAndTeachPlaybook:
      'Use Levy’s Parity Principle as a **neutralizer against raw "yuck factor" appeals**: force opponents of enhancement to name *concrete* harms (safety, arms-race coercion, unfair access) rather than waving at "unnatural chemistry inside the brain."',
    researchFrontierGap:
      'Applying Levy’s Parity Principle to **symbiotic Brain–AI interfaces** (2024–2026): if external LLM co-pilots and implanted closed-loop neural decoders perform overlapping cognitive work, should neurorights cover *external* cognitive extensions too?',
    linkedConceptIds: ['enhancement-ethics-parens-bostrom-sandel', 'closed-loop-bci-extended-agency', 'neurorights-ienca-andorno-yuste'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'ai-ethics-fairness-opacity'],
    primarySource: 'Neil Levy, Neuroethics: Challenges for the 21st Century (Cambridge UP, 2007), Ch. 2',
    recallAnchor: 'Levy Parity = Same functional mind-change inside or outside skull → apply identical moral standards.',
  },
  {
    id: 'enhancement-ethics-parens-bostrom-sandel',
    name: 'Cognitive Enhancement Ethics: Parens, Sandel & Bostrom–Sandberg',
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: Should healthy surgeons, pilots, or college students take focus-boosting pills or zap their cortex to outperform baseline? On one side, Michael Sandel and Erik Parens warn we risk turning human life into a joyless perfectionist rat race; on the other, Nick Bostrom and Anders Sandberg argue nature didn’t design our brains optimally anyway.',
    definition:
      'The **cognitive enhancement debate** pits bioconservative/cautious critiques—**Michael Sandel** (*giftedness*, anti-mastery, solidarity) and **Erik Parens** (*authenticity*, complicity with narrow hyper-competitive norms)—against pro-enhancement **Bostrom & Sandberg** (anti-evolutionary-optimality, expanding human healthspan and cognitive freedom).',
    intuitiveAnalogy:
      'Is enhancing memory like giving a violinist a better Stradivarius (welcome augmentation), or like replacing an unscripted jazz duet with quantized auto-tune under boss pressure (authenticity erosion and coercive arms race)?',
    mechanism:
      '1. **Sandel**: Drive for total mastery erodes humility toward the *gifted* contingencies of talent, threatening social solidarity when misfortune looks "unenhanced." 2. **Parens**: Medicalizing fatigue or shyness fuels *complicity* with exploitative work norms rather than fixing social environments. 3. **Bostrom & Sandberg**: Evolution optimized Pleistocene survival, not flourishing; prudent enhancement joins literacy and caffeine as human self-cultivation.',
    nuanceAndEdgeCases:
      'Key distinction between **Positional Goods** (zero-sum exam rankings, where enhancement triggers a collective-action arms race leaving everyone equally stressed) and **Intrinsic/Non-Positional Goods** (protecting surgeons from fatigue errors, curing age-related memory loss, accelerating medical discovery—where enhancement yields net public benefit).',
    argueAndTeachPlaybook:
      'Always ask in debate: "Is the targeted trait a **positional** zero-sum rank (SAT percentile) or a **non-positional** public good (preventing airline pilot sleep-deprivation crashes)?" That single distinction breaks deadlocks instantly.',
    researchFrontierGap:
      'Evaluating **non-pharmacological AI cognitive offloading** alongside neuro-stimulation (tDCS/TMS): empirically measuring whether daily reliance on generative AI creates *cognitive deskilling* rather than genuine internal enhancement.',
    linkedConceptIds: ['levy-parity-principle-neuroethics', 'moral-bioenhancement-persson-savulescu', 'roskies-neuroethics-bifurcation'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'cogsci-4e-predictive'],
    primarySource: 'Erik Parens (1998, 2005); Michael J. Sandel, The Case Against Perfection (2007); Nick Bostrom & Anders Sandberg (2009)',
    recallAnchor: 'Sandel = Mastery vs. Giftedness; Parens = Authenticity & Norms; Bostrom = Evolution isn’t optimal.',
  },
  {
    id: 'moral-bioenhancement-persson-savulescu',
    name: 'Moral Bioenhancement: Persson & Savulescu vs. John Harris',
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: What if scientific genius lets small groups build biological weapons or rogue AI, while human empathy stays stuck in tribal Stone-Age mode? Persson and Savulescu argue we urgently need biomedical "moral upgrades." John Harris counters that chemically forcing people to be good destroys genuine moral freedom.',
    definition:
      'Ingmar Persson and Julian Savulescu’s **moral bioenhancement** thesis argues that escalating technological destructive power alongside parochial human moral psychology creates existential risk, justifying biomedical enhancement of altruism, impulse control, and fairness; **John Harris** objects that bypassing rational deliberation strips agents of the **freedom to fall**.',
    intuitiveAnalogy:
      'Installing an automatic speed-governor inside every car’s engine (Persson–Savulescu: saves lives from catastrophic crashes) vs. trusting drivers to choose safe speeds freely (Harris: without the freedom to speed, obeying the limit isn’t moral virtue).',
    mechanism:
      '1. **Existential Mismatch**: Cognitive enhancement speeds up tech lethality while tribal bias and short-termism persist. 2. **Biomedical Intervention**: Augmenting serotonergic/oxytocinergic or prefrontal impulse-control capacities reduces catastrophic malevolence. 3. **Harris’s Autonomy Counter**: Moral worth requires *reasons-responsive choice*—cognitive moral education preserves the freedom to fall, whereas direct affective tinkering risks coerced pacification.',
    nuanceAndEdgeCases:
      'Persson & Savulescu reply subtly to Harris: *everyone* already has partial moral constraints (most healthy humans feel visceral revulsion at torturing infants without losing moral agency); nudging empathy or impulse-control to that baseline merely expands *who* receives our care rather than creating mindless zombies. Meanwhile, **Thomas Douglas** frames a modest target: simply attenuating *counter-moral emotions* (like racial hatred or violent impulsivity).',
    argueAndTeachPlaybook:
      'Clarify the **Who Enhances the Enhancers?** political problem: even if moral bioenhancement were philosophically coherent, letting states decide *which* moral traits to biochemically suppress invites authoritarian abuse.',
    researchFrontierGap:
      'Evaluating whether **value-aligned AI moral advisors** ("Socratic AI moral enhancers," Lara & Deckers) avoid the biological coercion worries of pharmacological moral bioenhancement while scaling ethical reflection.',
    linkedConceptIds: ['enhancement-ethics-parens-bostrom-sandel', 'levy-parity-principle-neuroethics', 'neurorights-ienca-andorno-yuste'],
    linkedSuiteIds: ['ai-ethics-alignment-control', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Ingmar Persson & Julian Savulescu, Unfit for the Future (2012); John Harris, Bioethics (2011); Thomas Douglas (2008)',
    recallAnchor: 'Persson–Savulescu = Upgrade Stone-Age morality to survive high-tech risk; Harris = Keep the "freedom to fall."',
  },
  {
    id: 'neurorights-ienca-andorno-yuste',
    name: 'Neurorights Frameworks: Ienca–Andorno & Yuste Morningside Group',
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: Human-rights treaties protect your home from warrantless searches and your body from assault—but they were written before headsets and brain chips could decode inner speech, track attention at work, or nudge moods via closed-loop implants. "Neurorights" propose explicit legal protections for your brain and mental life.',
    definition:
      '**Neurorights** are proposed human-rights norms governing neural data and neurotechnology: **Ienca & Andorno (2017)** articulate *cognitive liberty, mental privacy, mental integrity, and psychological continuity*; **Yuste & the Morningside Group (2017)** articulate *mental privacy, personal identity, free agency, equitable access to augmentation, and protection from algorithmic bias*.',
    intuitiveAnalogy:
      'Updating constitutional Fourth and Fifth Amendment protections when technology moves from searching paper diaries in a desk drawer to decoding raw cortical activity inside the skull.',
    mechanism:
      '1. Non-invasive consumer EEG/fNIRS + invasive BCIs generate **neural data** revealing latent health risks, fatigue, emotions, or semantic intent. 2. Existing GDPR/HIPAA rules leave gaps for consumer wearables and subliminal closed-loop modulation. 3. Constitutional and soft-law reforms (e.g., Chile 2021 amendment; *Girardi v. Emotiv* 2023 Chilean Supreme Court ruling; UNESCO 2025 neurotech ethics recommendation) treat neural data analogously to non-commodifiable human organs.',
    nuanceAndEdgeCases:
      'Live legal debate (**Rights Inflation** critique, Bublitz 2022): some legal theorists warn that inventing brand-new "neurorights" risks inflating human rights language or duplicating existing rights to bodily integrity, privacy, and freedom of thought—whereas Ienca/Yuste reply that neurotech poses genuinely novel subpersonal threats requiring explicit specification.',
    argueAndTeachPlaybook:
      'Cite **Chile’s 2023 *Girardi v. Emotiv* Supreme Court milestone** (ordering deletion of neural data collected by a commercial EEG headband for violating constitutional brain-privacy rights) as concrete proof neurorights have already moved from theory into binding courtrooms.',
    researchFrontierGap:
      'Defining precise legal boundaries between **raw neural signals**, **inferred mental states**, and **non-neural biometric proxies** (eye-tracking, keystroke dynamics, voice micro-tremors) as foundation models cross-decode thoughts from multimodal telemetry (2024–2026).',
    linkedConceptIds: ['mental-privacy-cognitive-liberty', 'closed-loop-bci-extended-agency', 'roskies-neuroethics-bifurcation'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Marcello Ienca & Roberto Andorno (2017); Rafael Yuste et al., Nature (2017); Jan Christoph Bublitz (2022)',
    recallAnchor: 'Ienca–Andorno = Liberty, Privacy, Integrity, Continuity; Yuste adds Fair Access & Anti-Bias.',
  },
  {
    id: 'mental-privacy-cognitive-liberty',
    name: 'Mental Privacy, Mental Integrity & Cognitive Liberty',
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: Look carefully at three distinct shields inside neurorights: **Mental Privacy** keeps outsiders from *reading* your brain data; **Mental Integrity** keeps outsiders from *hacking or altering* your brain states; and **Cognitive Liberty** protects your own right *both* to enhance your mind and to say "No" to forced brain interventions.',
    definition:
      'Within neuroethics law, **mental privacy** protects neural data and inferred mental states from non-consensual access/commodification; **mental integrity** protects neural circuits and psychological functioning from unauthorized harmful or manipulative interference; **cognitive liberty** protects autonomous mental self-determination (positive enhancement freedom and negative immunity from coercion).',
    intuitiveAnalogy:
      'Mental Privacy = locking your diary so no one can *read* it; Mental Integrity = ensuring no one *rewrites* pages or slips drugs in your tea; Cognitive Liberty = you decide what to write and whether to take focus aids.',
    mechanism:
      '1. **Reading Risk (Privacy)**: Generative AI decoders map fMRI/MEG/EEG patterns to semantic gist or emotional valence; workplace/gaming headsets risk covert inference of fatigue, bias, or medical risk. 2. **Writing Risk (Integrity)**: Closed-loop stimulation or adversarial neuro-marketing alters mood/impulses without conscious consent. 3. **Autonomy Shield (Cognitive Liberty)**: Protects conscientious refusal against coerced forensic neuro-interventions ("chemical/neural rehabilitation") alongside safe self-modulation.',
    nuanceAndEdgeCases:
      'Hard courtroom puzzle: does the **Fifth Amendment privilege against self-incrimination** (protecting "testimonial" speech, not "physical" blood/DNA samples) cover a suspect’s coerced P300 brainwave lie-detection scan or decoded inner speech? Scholars like Farahany argue raw neural thoughts sit closer to *testimonial mental interiority* than physical fingerprints.',
    argueAndTeachPlaybook:
      'Never merge **Privacy (Read)** with **Integrity (Write)**—bidirectional BCIs do *both*, meaning an attacker or negligent vendor could simultaneously exfiltrate private states *and* inject mood/motor perturbations ("brainjacking").',
    researchFrontierGap:
      'Regulating **subliminal or affective-steering closed-loop wearables** where commercial algorithms optimize user engagement via micro-timed acoustic/transcranial cues without rising to explicit "brain hacking."',
    linkedConceptIds: ['neurorights-ienca-andorno-yuste', 'closed-loop-bci-extended-agency', 'morse-brain-overclaim-neurolaw'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'neuro-consciousness-agency'],
    primarySource: 'Jan Christoph Bublitz (2013); Marcello Ienca & Roberto Andorno (2017); Nita Farahany, The Battle for Your Brain (2023)',
    recallAnchor: 'Privacy = Don’t read my brain; Integrity = Don’t rewrite my brain; Cognitive Liberty = I steer my own mind.',
  },
  {
    id: 'closed-loop-bci-extended-agency',
    name: 'Closed-Loop BCIs & Extended / Hybrid Moral Agency',
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: An old-fashioned pacemaker fires at a fixed rhythm. A **closed-loop Brain–Computer Interface** listens to your brainwaves continuously, uses machine learning to predict a seizure, depressive dip, or intended robotic arm reach, and injects stimulation or movement *automatically* in milliseconds. When human neurons and AI algorithms form one tight loop, who is "the agent"?',
    definition:
      '**Closed-loop (adaptive) BCIs** continuously sense neural biomarkers and dynamically adjust stimulation or external effector output via embedded machine-learning algorithms without step-by-step conscious user approval—creating **hybrid/extended agency** challenges for endorsement, control, and moral/legal responsibility.',
    intuitiveAnalogy:
      'Modern fly-by-wire fighter jets: the pilot nudges the stick toward a maneuver, while onboard computers constantly execute hundreds of micro-corrections to keep the jet stable—making pure human-only vs. machine-only causation almost impossible to disentangle.',
    mechanism:
      '1. Intracranial electrodes record neural activity (e.g., motor cortex spikes, subthalamic beta bursts, or ventral capsule mood biomarkers). 2. An adaptive ML decoder classifies intent or symptom state. 3. Actuators deliver automated neurostimulation (adaptive DBS) or steer robotic prostheses/speech synthesizers. 4. Over months, **neural plasticity and decoder adaptation co-evolve** ("two learners adapting to each other").',
    nuanceAndEdgeCases:
      'Distinguish **Predictive Speech/Motor Assistive BCIs** (where unintended word/movement misfires raise clear error-attribution issues) from **Psychiatric/Affective Closed-Loop DBS** (where an algorithm modulates emotion/motivation *pre-reflectively*, potentially steering what the patient *desires* without them noticing any external nudge!).',
    argueAndTeachPlaybook:
      'Connect Klein, Goering & Kellmeyer’s **Co-Agency / Shared Control** criteria: ethical closed-loop design requires **user-accessible veto/manual override**, transparent state logging ("was it my mood or a battery parameter tweak?"), and *post-trial device continuity* (preventing forced explantation of life-transforming neural implants when a startup goes bankrupt!).',
    researchFrontierGap:
      'Establishing legal and insurance frameworks for **neuro-device abandonment / post-trial maintenance** (2022–2026 cases where bankrupt BCI firms left implanted patients unsupported) and designing **explainable, user-steerable** adaptive decoders.',
    linkedConceptIds: ['dbs-authenticity-burden-of-normality', 'feeling-vs-judgment-of-agency', 'levy-parity-principle-neuroethics'],
    linkedSuiteIds: ['ai-ethics-responsibility-welfare', 'cogsci-4e-predictive'],
    primarySource: 'Eran Klein et al. (2016); Sara Goering et al. (2017); Philipp Kellmeyer et al. (2016)',
    recallAnchor: 'Closed-loop BCI = Neurons + ML decoder co-adapting subpersonally → blurred authorship, veto & device-abandonment duties.',
  },
  {
    id: 'dbs-authenticity-burden-of-normality',
    name: 'Deep Brain Stimulation (DBS): Authenticity, Alienation & Burden of Normality',
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: Imagine living 15 years with agonizing OCD or Parkinson’s tremor, then having a surgeon flip on a Deep Brain Stimulator—and suddenly you feel joyful, energetic, and fearless. Sounds purely wonderful—except some patients say "I don’t recognize myself anymore," gamble away savings in mild hypomania, or suffer deep grief over losing their old identity.',
    definition:
      'DBS clinical neuroethics examines how targeted electrical neuromodulation (STN, GPi, VC/VS, SCC) impacts **personal authenticity**, **self-estrangement**, iatrogenic **impulsivity/hypomania**, and the **Burden of Normality**—psychosocial and narrative destabilization following rapid relief of chronic disability.',
    intuitiveAnalogy:
      'Spending decades navigating rough seas in a heavily armored boat, then suddenly docking on calm dry land: your armor feels strange, your old survival habits misfire, and you have to learn who you are when not fighting the storm.',
    mechanism:
      '1. High-frequency stimulation of basal ganglia/limbic targets alters pathological oscillatory synchrony (e.g., beta-band rigidity in Parkinson’s, cortico-striatal-thalamo-cortical loops in OCD). 2. Motor/mood symptoms improve rapidly, yet spillover into limbic-associative circuits can induce disinhibition, risk-taking, or altered emotional tone. 3. Patients face **narrative identity renegotiation** ("Is this outgoing person me, or the battery?").',
    nuanceAndEdgeCases:
      'Baylis (2013) challenges static "true self" essentialism via **relational narrative identity**: identity isn’t frozen; DBS is authentic if integrated coherently with interpersonal recognition. Meanwhile, Pugh, Maslen & Savulescu (2017) stress **reflective endorsement**: when DBS removes *alienating* compulsions, it *restores* authentic agency—unless high-voltage stimulation triggers unendorsed hypomanic impulsivity.',
    argueAndTeachPlaybook:
      'Use real clinical trade-offs (e.g., the famous Dutch Parkinson’s DBS patient who became manic only when the stimulator was ON, forcing a choice between bedridden lucidity vs. mobile mania) to show why neuroethics cannot ignore *first-person lived phenomenology*.',
    researchFrontierGap:
      'Developing pre-operative psychosocial preparation for the Burden of Normality and integrating patient-reported **agency/authenticity metrics** directly into closed-loop adaptive DBS tuning.',
    linkedConceptIds: ['closed-loop-bci-extended-agency', 'allostatic-selfhood-homeostasis', 'mental-privacy-cognitive-liberty'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-consciousness-agency'],
    primarySource: 'Frederic Gilbert (2012); Françoise Baylis (2013); Felicitas Kraemer (2013); Jonathan Pugh, Hannah Maslen & Julian Savulescu (2017)',
    recallAnchor: 'DBS Paradox: Relieving illness can liberate authentic agency OR trigger hypomanic alienation & Burden of Normality.',
  },
  {
    id: 'greene-cohen-consequentialist-neurolaw',
    name: 'Greene & Cohen’s Consequentialist Neurolaw & Dual-Process Morality',
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: Legal scholar Stephen Morse says neuroscience won’t revolutionize criminal law because the law already assumes brains are physical. Neuroscientist Joshua Greene and Jonathan Cohen reply: sure, on paper—but once juries *see* the brain’s deterministic machinery vividly on scans, the whole urge for "payback punishment" (retributivism) will melt away into practical prevention and rehab.',
    definition:
      'Joshua Greene and Jonathan Cohen (2004) argue that while neuroscience changes *nothing* in formal compatibilist criminal doctrine, vivid mechanistic brain explanation will shatter intuitive **libertarian retributivism** ("ultimate desert") and transform justice toward forward-looking **consequentialist deterrence, containment, and rehabilitation** ("changes everything").',
    intuitiveAnalogy:
      'When you see a friend yell at you, you want revenge ("they chose to be cruel!"); when you learn a brain tumor pressed on their hypothalamus, anger shifts into "we must safely treat and stop the harm"—and Greene–Cohen say neuroscience shows *every* brain runs on physical causal chains.',
    mechanism:
      '1. Folk punitive intuitions secretly rely on **dualist/libertarian "soul" agency** ("the culprit could have willed otherwise uncaused"). 2. Neuroscience vividly displays behavior as deterministic physics ("Mr. Puppet" whose genes/environment/neurons built every impulse). 3. Stripped of cosmic desert, punishment remains justified *only* consequentially (deterrence, incapacitation, rehabilitation).',
    nuanceAndEdgeCases:
      'Crucial clash with **Morse**: Morse argues society *cannot* abandon reactive moral responsibility without treating human beings like broken appliances—threatening human dignity and proportionality limits (if only future risk matters, why not lock up high-risk people *before* any crime, or release violent murderers who feel remorseful?).',
    argueAndTeachPlaybook:
      'Also connect Greene’s **dual-process trolley fMRI** (2001/2004) + **Selim Berker’s (2009)** normative rebuttal: keep clear the difference between Greene’s *moral psychology debunking* (vmPFC vs. dlPFC) and Greene–Cohen’s *neurolaw retributivism critique*.',
    researchFrontierGap:
      'Testing cross-cultural stability of punitive intuitions under neuroscientific framing and auditing **AI algorithmic recidivism / neuro-prediction tools** inside consequentialist sentencing reforms (preventing racial/socioeconomic proxy bias).',
    linkedConceptIds: ['morse-brain-overclaim-neurolaw', 'roskies-neuroethics-bifurcation', 'mens-rea-insanity-diminished-culpability'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'ai-ethics-fairness-opacity'],
    primarySource: 'Joshua D. Greene & Jonathan Cohen, Phil. Trans. R. Soc. B (2004); Joshua D. Greene et al., Science (2001); Selim Berker (2009)',
    recallAnchor: 'Greene–Cohen = Formal law stays compatibilist ("nothing"), intuitive retributivism collapses to consequentialism ("everything").',
  },
  {
    id: 'mens-rea-insanity-diminished-culpability',
    name: 'Neurolaw: Mens Rea, Insanity Thresholds & Pardo–Patterson Critique',
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    plainEnglishIntro:
      'Start Here: What does a brain scan actually have to prove to matter in a criminal trial? In court, you don’t get off the hook just for having an unusual frontal lobe—you have to show whether you lacked *mens rea* ("guilty mind": intent/knowledge), failed an insanity cognitive/volitional test, or deserve reduced sentencing culpability.',
    definition:
      'Criminal **neurolaw** evaluates neuroimaging and neurobiological biomarkers against doctrinally distinct thresholds—**mens rea** (absence of required intent/knowledge), **affirmative insanity defenses** (M’Naghten cognitive incapacity vs. ALI/MPC cognitive-or-volitional incapacity), and **sentencing mitigation**—subject to Pardo & Patterson’s **mereological** constraint that minds and legal predicates belong to persons, not brain parts.',
    intuitiveAnalogy:
      'A mechanic’s diagnostic printout of a car’s transmission matters *only* insofar as it helps explain whether the driver actually failed to stop at a red light—it cannot replace traffic rules or turn "a piston fired" into "no driver existed."',
    mechanism:
      '1. **Mens Rea**: Rare neuro-states (sleepwalking automatisms, complex partial seizures) negate conscious voluntary act (*actus reus*) or intent (*mens rea*). 2. **Insanity**: M’Naghten requires severe mental disease preventing knowing the nature/wrongfulness of the act; ALI adds inability to conform conduct to law (volitional prong). 3. **Double-Edged Sentencing**: TBI, fetal alcohol syndrome, or adolescent prefrontal immaturity (*Roper v. Simmons*, *Miller v. Alabama*) support diminished culpability—yet immutable brain damage can simultaneously bias juries toward "future dangerousness."',
    nuanceAndEdgeCases:
      'Watch out for **Group-to-Individual (G2i) Inference Error** (Faigman, Monahan & Slobogin, 2014): empirical neuroscience establishes *group averages* ("frontal lesions correlate with higher impulsivity in cohorts"), whereas courtroom trials adjudicate a *specific individual* at a specific past moment—requiring behavioral/clinical bridging rather than leaping from group MRI statistics directly to individual exoneration.',
    argueAndTeachPlaybook:
      'Equip learners with the **3-Check Courtroom Filter** for any neuro-evidence: (1) *Behavioral Anchor* (does clinical history show incapacity?), (2) *G2i Gap* (does group brain data apply to this defendant *at the time of the act*?), (3) *Mereological/BOS Check* (avoid saying "the amygdala committed the crime").',
    researchFrontierGap:
      'Admissibility of **deep-learning neuroimaging biomarkers**, polygenic behavioral risk scores, and longitudinal adolescent-brain boundaries (pushing diminished-culpability arguments past age 18 into emerging adulthood 18–25) under *Daubert* reliability standards.',
    linkedConceptIds: ['morse-brain-overclaim-neurolaw', 'greene-cohen-consequentialist-neurolaw', 'mental-privacy-cognitive-liberty'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'neuro-consciousness-agency'],
    primarySource: 'Stephen J. Morse (2006); Michael S. Pardo & Dennis Patterson, Minds, Brains, and Law (2013); Faigman, Monahan & Slobogin (2014)',
    recallAnchor: 'Courtroom neuro-evidence must pass: Behavioral Anchor + G2i Bridge + No Mereological/BOS Overclaim.',
  },
];
