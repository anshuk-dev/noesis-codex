import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'nsp-q061',
    number: 61,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s Ego Tunnel Metaphor',
    sourceAnchor: 'Thomas Metzinger, The Ego Tunnel (2009), Ch. 1',
    stem: 'In *The Ego Tunnel* (2009), what does Metzinger’s metaphor of the **"Ego Tunnel"** illustrate?',
    options: [
      'Only people who practice lucid dreaming ever experience a tunnel of consciousness.',
      'Conscious reality is a low-bandwidth, evolutionary-tuned virtual simulation of world and self constructed inside the skull—not direct access to reality-in-itself.',
      'The brain stores raw, uncompressed photographs of the entire physical universe.',
      'Humans literally perceive through miniature fiber-optic cables running through the nose.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Metzinger calls waking conscious life an "Ego Tunnel" because our brains sample tiny slices of physical energy (visible spectrum, audible frequencies) to build a user-friendly virtual flight simulator anchored around an evolved PSM.',
    teachingTakeaway:
      'You never live directly in objective reality—you navigate inside a biologically useful virtual Ego Tunnel.',
    distractorAnalysis: {
      0: { trapName: 'Lucidity Narrowing', whyTempting: 'Lucid dreams feature in SMT.', refutation: 'Every waking human lives inside a transparent Ego Tunnel.' },
      2: { trapName: 'Naive Photographic Realism', whyTempting: 'Feels like how eyes work.', refutation: 'Metzinger stresses massive evolutionary compression and predictive filtering.' },
      3: { trapName: 'Literal Anatomy Error', whyTempting: 'Word "tunnel."', refutation: 'Ego Tunnel is a representational metaphor, not optic-tract anatomy.' },
    },
  },
  {
    id: 'nsp-q062',
    number: 62,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Phenomenal Self-Identification',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 6; Blanke & Metzinger (2009)',
    stem: 'In Metzinger’s Self-Model Theory, what causes **phenomenal self-identification** (feeling "I *am* this body/thinker")?',
    options: [
      'A purely linguistic convention invented in ancient Greece.',
      'The transparent global availability of the PSM, which hides its representational construction and causes the organism to identify directly with the modeled content.',
      'An explicit logical deduction performed every morning after reading Descartes.',
      'Complete paralysis of the anterior insular cortex.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because the PSM is globally available for action/attention and phenomenally *transparent*, the organism cannot introspectively detect its modeling machinery—resulting automatically in self-identification with the avatar.',
    teachingTakeaway:
      'Transparency + global availability = automatic self-identification ("that model is ME").',
    distractorAnalysis: {
      0: { trapName: 'Linguistic Reduction', whyTempting: 'Narrative selfhood uses language.', refutation: 'Bodily self-identification operates in pre-verbal infants and non-human mammals.' },
      2: { trapName: 'Intellectualist Distortion', whyTempting: 'Cogito feels deliberate.', refutation: 'Self-identification is pre-reflective and subpersonally enforced.' },
      3: { trapName: 'Anatomical Inversion', whyTempting: 'Insula handles interoception.', refutation: 'Insula lesions impair bodily/interoceptive awareness rather than creating normal self-identification.' },
    },
  },
  {
    id: 'nsp-q063',
    number: 63,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Minimally Sufficient Neural Correlate vs. Phenomenal Model',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 2 & Ch. 6',
    stem: 'Why does Metzinger insist that **phenomenal transparency** is an *epistemic* deficit of introspection rather than a literal physical property of photons?',
    options: [
      'Because photons themselves are conscious entities.',
      'Because opaque representations require wearing tinted sunglasses.',
      'Because neural firing rates cannot carry representational information.',
      'Because transparency means earlier subpersonal processing stages of a representation are *unavailable to attentional self-modeling*, inducing naive realism about its content.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Transparency in SMT is an attentional-epistemic constraint: earlier construction stages cannot enter the phenomenal model, so the system lacks phenomenological evidence that it is viewing a representation.',
    teachingTakeaway:
      'Transparency = introspective blindness to the brain’s own editing process.',
    distractorAnalysis: {
      0: { trapName: 'Panpsychist Absurdity', whyTempting: 'None.', refutation: 'Metzinger is a representationalist physicalist.' },
      1: { trapName: 'Literal Optics Trap', whyTempting: 'Uses glass/lens language.', refutation: 'Opacity is a meta-representational shift (e.g., lucid dreaming), not optical tinting.' },
      2: { trapName: 'Anti-Representationalist Slide', whyTempting: 'Sounds like REC.', refutation: 'Metzinger is an explicit neural representationalist.' },
    },
  },
  {
    id: 'nsp-q064',
    number: 64,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Subpersonal vs. Phenomenal Body Processes',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 6.2',
    stem: 'Which physiological process typically remains **outside** the conscious Phenomenal Self-Model (PSM) under normal healthy waking conditions?',
    options: [
      'Acute sharp pain in a stubbed toe.',
      'The felt sense of deliberately directing visual attention to a sentence.',
      'The felt spatial posture of one’s outstretched arm.',
      'Detailed pancreatic insulin secretion kinetics and baroreceptor firing rates.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Most homeostatic/autonomic regulation (pancreatic hormone kinetics, vascular baroreceptor firing) runs subpersonally without entering the globally available PSM, whereas limb posture, pain, and attentional effort normally populate the PSM.',
    teachingTakeaway:
      'The PSM is a selective executive summary of the organism—not a raw telemetry dump of every cell.',
    distractorAnalysis: {
      0: { trapName: 'Valence Exclusion', whyTempting: 'Subcortical nociception.', refutation: 'Felt bodily pain is vividly represented in the conscious PSM.' },
      1: { trapName: 'EAM Denial', whyTempting: 'Attentional.', refutation: 'Deliberate focus enters the Epistemic Agent Model layer of the PSM.' },
      2: { trapName: 'Inclusion Error', whyTempting: 'Part of body.', refutation: 'Conscious proprioception of limb position is a core bodily PSM component.' },
    },
  },
  {
    id: 'nsp-q065',
    number: 65,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Rubber-Hand Illusion: Proprioceptive Drift vs. Questionnaire',
    sourceAnchor: 'Botvinick & Cohen (1998); Tsakiris & Haggard (2005)',
    stem: 'In Botvinick and Cohen’s RHI methodology, what objective behavioral measure complements subjective ownership questionnaires?',
    options: [
      'Spontaneous fluent speech in an unfamiliar language.',
      'Serum cortisol elevation lasting three weeks.',
      'Permanent loss of finger motor flexion after the experiment.',
      '**Proprioceptive drift**: when asked to point with eyes closed toward their hidden real hand, participants’ estimates shift measurably toward the rubber hand.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Proprioceptive drift quantifies spatial recalibration of felt limb location toward the visually seen rubber hand after synchronous stroking.',
    teachingTakeaway:
      'RHI measures combine subjective report + blind pointing drift + autonomic skin-conductance threat response.',
    distractorAnalysis: {
      0: { trapName: 'Xenoglossy Nonsense', whyTempting: 'None.', refutation: 'Unrelated to multisensory limb ownership.' },
      1: { trapName: 'Endocrine Fabrication', whyTempting: 'Sounds physiological.', refutation: 'Standard RHI measures pointing drift and SCR, not multi-week cortisol.' },
      2: { trapName: 'Permanent Deficit Myth', whyTempting: 'Overstates illusion.', refutation: 'RHI rapidly reverses upon unoccluded movement or asynchronous cues.' },
    },
  },
  {
    id: 'nsp-q066',
    number: 66,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Tsakiris Body-Model Priors in RHI',
    sourceAnchor: 'Manos Tsakiris, "My Body in the Brain" (Neuropsychologia, 2010)',
    stem: 'Why does synchronously stroking a **wooden block** or a **180-degree rotated rubber hand** fail to induce the Rubber-Hand Illusion?',
    options: [
      'Because wood cannot reflect visible light onto human retinas.',
      'Because bottom-up visuotactile synchrony is gated by **top-down structural body-model priors** requiring anatomical shape and postural plausibility before granting ownership.',
      'Because touch receptors on human fingers cannot detect paintbrushes.',
      'Because rotating a dummy hand alters atmospheric pressure.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tsakiris demonstrated that bodily ownership is not purely bottom-up correlation: incoming multisensory matches are tested against stored structural body-schema templates (shape, laterality, anatomical orientation).',
    teachingTakeaway:
      'RHI = Bottom-up synchrony *filtered by* Top-down anatomical body-model priors.',
    distractorAnalysis: {
      0: { trapName: 'Optics Nonsense', whyTempting: 'None.', refutation: 'Wooden blocks are completely visible.' },
      2: { trapName: 'Sensory Error', whyTempting: 'Same brush works on a congruent rubber hand.', refutation: 'Tactile input is identical across both conditions.' },
      3: { trapName: 'Physics Foil', whyTempting: 'None.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'nsp-q067',
    number: 67,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Lush et al. (2020) Demand Characteristics Debate in RHI',
    sourceAnchor: 'Peter Lush et al., Nature Communications (2020); Ehrsson et al. (2022)',
    stem: 'What methodological controversy did Peter Lush, Anil Seth, and colleagues (2020) spark regarding the **Rubber-Hand Illusion**?',
    options: [
      'They demonstrated the RHI works only on people under general anesthesia.',
      'They concluded visual cortex has no connections to parietal cortex.',
      'They showed trait **hypnotic suggestibility ("phenomenological control")** correlates substantially with subjective RHI ownership ratings—sparking debate over how much questionnaire scores reflect expectation/demand vs. pure sensory binding.',
      'They proved no participant has ever moved their arm during proprioceptive drift tasks.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Lush et al. (2020) found strong links between imaginative suggestibility and RHI subjective ratings, prompting ongoing debate with Ehrsson and others over dissociating automatic Bayesian multisensory integration from top-down phenomenological control.',
    teachingTakeaway:
      '2020–2024 RHI frontier: separate automatic multisensory binding from trait phenomenological suggestibility.',
    distractorAnalysis: {
      0: { trapName: 'Anesthesia Absurdity', whyTempting: 'None.', refutation: 'Anesthetized patients cannot track synchronous vision and touch.' },
      1: { trapName: 'Neuroanatomy Denial', whyTempting: 'False.', refutation: 'Dorsal stream visuomotor connections to IPS/PMC are foundational.' },
      3: { trapName: 'Data Fabrication', whyTempting: 'Distorts replication.', refutation: 'Proprioceptive drift differences remain documented, though debated in magnitude.' },
    },
  },
  {
    id: 'nsp-q068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Full-Body Illusion: Self-Identification vs. Self-Location',
    sourceAnchor: 'Olaf Blanke & Thomas Metzinger, Trends in Cognitive Sciences (2009)',
    stem: 'In Blanke and Metzinger’s (2009) taxonomy of **minimal phenomenal selfhood (MPS)**, which three distinct components define basic bodily self-consciousness?',
    options: [
      'Only reflective moral agency without any spatial perception.',
      '**Self-identification** with a body, **self-location** in space, and the **first-person perspective (1PP)**.',
      'Verbal IQ, political affiliation, and autobiographical diary entries.',
      'Cardiac muscle mass, bone density, and blood type.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Blanke & Metzinger isolate three minimal pre-reflective dimensions: global self-identification ("this is my body"), self-location ("where I feel situated"), and 1PP ("from where I perceive").',
    teachingTakeaway:
      'Minimal bodily selfhood = Ownership/Identification + Location + 1PP.',
    distractorAnalysis: {
      0: { trapName: 'Moral-Only Narrowing', whyTempting: 'Cross-subfield.', refutation: 'MPS targets spatial-bodily consciousness.' },
      2: { trapName: 'Narrative Over-Complication', whyTempting: 'Belongs to extended/autobiographical self.', refutation: 'Minimal phenomenal selfhood precedes narrative autobiography.' },
      3: { trapName: 'Non-Phenomenal Biology', whyTempting: 'Physical traits.', refutation: 'Bones and blood type are not conscious self-model dimensions.' },
    },
  },
  {
    id: 'nsp-q069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Heautoscopy vs. Out-of-Body Experience (OBE)',
    sourceAnchor: 'Olaf Blanke et al., Brain (2004); Brugger (2002)',
    stem: 'How does clinical **heautoscopy** differ from a classic **out-of-body experience (OBE)** in neurological autoscopic phenomena?',
    options: [
      'In an OBE, the patient clearly experiences their self-location and 1PP outside the physical body looking back; in **heautoscopy**, self-location and 1PP **oscillate ambiguously or split** between physical body and doppelgänger.',
      'Heautoscopy affects only auditory hallucinations of dogs barking.',
      'An OBE leaves the patient completely blind to spatial orientation.',
      'Heautoscopy happens solely during healthy aerobic exercise.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Blanke & Brugger distinguish three autoscopic syndromes: autoscopic hallucination (1PP stays in physical body), OBE (1PP cleanly jumps outside), and heautoscopy (bilocal/oscillating self-identification between physical body and double).',
    teachingTakeaway:
      'Autoscopic hallucination = 1PP inside; OBE = 1PP outside; Heautoscopy = 1PP torn/oscillating between both.',
    distractorAnalysis: {
      1: { trapName: 'Modality Confusion', whyTempting: 'Hallucination word.', refutation: 'Autoscopic phenomena are visuospatial/vestibular bodily illusions.' },
      2: { trapName: 'Sensory Deletion', whyTempting: 'False.', refutation: 'OBE patients vividly report a spatial elevated vantage point.' },
      3: { trapName: 'Physiological Fabrication', whyTempting: 'None.', refutation: 'Heautoscopy is linked to insular/TPJ epilepsy or lesions.' },
    },
  },
  {
    id: 'nsp-q070',
    number: 70,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Anil Seth’s "Real Problem" of Consciousness',
    sourceAnchor: 'Anil Seth, Being You (2021), Ch. 1–2',
    stem: 'What does Anil Seth contrast with David Chalmers’ **"Hard Problem"** as **"The Real Problem of Consciousness"**?',
    options: [
      'Proving that computers already possess rich emotional pain.',
      'Denying that conscious experience exists in either humans or animals.',
      'Determining how much money philosophy departments should pay neuroscience labs.',
      'Explaining, predicting, and controlling how specific neurocomputational mechanisms account for the structural properties of conscious experiences (such as selfhood, valence, and perceptual unity) without demanding an armchair deduction of why matter feels at all.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Seth brackets metaphysics-heavy Hard Problem stalemates to tackle the tractable scientific Real Problem—mapping structural features of phenomenology onto predictive and physiological brain mechanisms.',
    teachingTakeaway:
      'Hard Problem = "Why is there experience at all?"; Real Problem = "Why does *this* neural mechanism produce *this* specific felt structure?"',
    distractorAnalysis: {
      0: { trapName: 'AI Sentience Flip', whyTempting: 'AI appears in consciousness debates.', refutation: 'Seth is notably skeptical that current disembodied silicon models are conscious.' },
      1: { trapName: 'Illusionist Collapse', whyTempting: 'Confuses Seth with Frankish.', refutation: 'Seth explicitly rejects denying phenomenal consciousness.' },
      2: { trapName: 'Trivialization Foil', whyTempting: 'None.', refutation: 'The Real Problem is a rigorous research program.' },
    },
  },
  {
    id: 'nsp-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Anterior Insula as Interoceptive Hub',
    sourceAnchor: 'A. D. (Bud) Craig, Nature Reviews Neuroscience (2009); Seth (2013, 2021)',
    stem: 'Which cortical region serves as the primary convergence hub integrating ascending visceral/homeostatic afferents with descending allostatic predictions in Seth’s **Beast Machine** model?',
    options: [
      'Broca’s speech-production area exclusively.',
      'Primary visual cortex (V1) exclusively.',
      'The **anterior insular cortex (AIC)** alongside the anterior cingulate cortex (ACC).',
      'The cerebellar dentate nucleus alone.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Building on Bud Craig’s lamina I spinothalamic–insula pathway, Seth, Critchley, and Barrett identify the anterior insula and ACC as core interoceptive comparator/predictive hubs generating conscious bodily feelings.',
    teachingTakeaway:
      'Anterior Insula + ACC = the brain’s visceral dashboard integrating inner bodily telemetry with allostatic priors.',
    distractorAnalysis: {
      0: { trapName: 'Language Lateralization Error', whyTempting: 'Cortical region.', refutation: 'Broca’s area supports articulatory syntax, not primary visceral feeling.' },
      1: { trapName: 'Exteroceptive Visual Shift', whyTempting: 'V1 dominates vision chapters.', refutation: 'V1 processes retinotopic visual edges, not visceral interoception.' },
      3: { trapName: 'Motor Coordination Drift', whyTempting: 'Cerebellum handles motor forward models.', refutation: 'Viscero-emotional consciousness centers on insula/ACC.' },
    },
  },
  {
    id: 'nsp-q072',
    number: 72,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Depersonalization Disorder & Interoceptive Blunting',
    sourceAnchor: 'Anil Seth, Suzuki & Critchley (2012); Sierra & Berrios (1998)',
    stem: 'How does Seth’s predictive-interoception framework explain **Depersonalization Disorder (DPD)** ("I feel like an unreal robot behind glass")?',
    options: [
      'Complete destruction of primary motor cortex causing limb paralysis.',
      'Suppressed or disconnected **interoceptive prediction-error signaling** (fronto-limbic/insular dampening) strips emotional resonance and visceral grounding from perception while leaving exteroceptive reality-testing intact.',
      'Overactive dopaminergic aberrant salience forcing elaborate alien conspiracies.',
      'Uncontrolled lucid dreaming during awake sports.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sierra & Berrios and Seth et al. link DPD to prefrontal inhibition of amygdala/anterior insula reactivity: patients see the world accurately yet lose affective/interoceptive presence, rendering the self-model *unreal or detached* (preserving insight: "as if").',
    teachingTakeaway:
      'DPD = *as if* I am a hollow robot: intact reality testing + blunted interoceptive presence (contrast with Cotard’s literal "I am dead").',
    distractorAnalysis: {
      0: { trapName: 'Motor Paralysis Confusion', whyTempting: '"Robot" phrasing.', refutation: 'DPD patients move normally.' },
      2: { trapName: 'Psychosis Conflation', whyTempting: 'Both alter self-experience.', refutation: 'DPD retains reality insight ("it *feels* unreal"), unlike psychotic delusions.' },
      3: { trapName: 'Sleep-State Error', whyTempting: 'Opacity theme.', refutation: 'DPD is a waking dissociative syndrome.' },
    },
  },
  {
    id: 'nsp-q073',
    number: 73,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Blakemore’s Force-Matching Illusion',
    sourceAnchor: 'Shergill, Bays, Frith & Wolpert, Science (2003); Blakemore et al. (1998)',
    stem: 'In Shergill, Frith, and Wolpert’s **force-matching task**, what happens when healthy participants match a target force directly with their own finger versus via a joystick, and how do patients with schizophrenia differ?',
    options: [
      'Healthy controls feel zero force in either condition.',
      'Both groups apply identical force because efference copies occur only in eye blinks.',
      'Healthy controls **over-apply force** when pressing directly (because sensory attenuation dampens self-generated force), whereas patients with passivity/schizophrenia show **reduced attenuation** and match the physical force more accurately.',
      'Healthy controls refuse to press the lever while schizophrenic patients crush the transducer.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Because healthy motor systems predict and attenuate self-produced tactile pressure, participants unknowingly press harder to achieve perceived equality; reduced attenuation in passivity-prone schizophrenia paradoxically yields *more accurate* physical force matching.',
    teachingTakeaway:
      'Healthy attenuation creates a force illusion; losing attenuation strips the illusion—making patients abnormally "accurate" at feeling self-force!',
    distractorAnalysis: {
      0: { trapName: 'Total Anesthesia Myth', whyTempting: 'Overstates attenuation.', refutation: 'Attenuation scales perceived intensity downward, not to zero.' },
      1: { trapName: 'Saccade-Only Restriction', whyTempting: 'Eye saccades also use corollary discharge.', refutation: 'Skeletal limb movements robustly use forward-model attenuation.' },
      3: { trapName: 'Behavioral Caricature', whyTempting: 'None.', refutation: 'Patients complete the task systematically.' },
    },
  },
  {
    id: 'nsp-q074',
    number: 74,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Hohwy’s Cranial Seclusion vs. Embodied Beast Machine',
    sourceAnchor: 'Jakob Hohwy, The Predictive Mind (2013); Noûs (2016)',
    stem: 'What tension separates Jakob Hohwy’s **"Self-Evidencing Brain"** view of self-modeling from radical 4E interpretations of Anil Seth’s embodied self?',
    options: [
      'Hohwy claims Markov blankets exist only in non-human birds.',
      'Hohwy denies the brain uses Bayesian priors altogether.',
      'Hohwy places the primary epistemic Markov blanket **strictly at the brain/skull sensory boundary** (treating body and world alike as external hidden causes inferred behind a veil), whereas enactive/embodied readings emphasize constitutive brain–viscera–world loops.',
      'Seth denies that the brain is inside the skull.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Hohwy (2016) defends neurocentric internalism within predictive processing: even bodily signals arrive across sensory blankets as hidden causes inferred by the brain, contrasting with Clark/Bruineberg/Seth’s emphasis on constitutive organismic embodiment.',
    teachingTakeaway:
      'Hohwy = "Even my own heart and hand sit *outside* the brain’s Markov blanket as inferred hidden causes."',
    distractorAnalysis: {
      0: { trapName: 'Species Restriction', whyTempting: 'None.', refutation: 'Markov blankets are general statistical partitions.' },
      1: { trapName: 'Framework Reversal', whyTempting: 'None.', refutation: 'Hohwy is one of Bayesian predictive coding’s chief architects.' },
      3: { trapName: 'Anatomical Absurdity', whyTempting: 'None.', refutation: 'Seth studies cortical insula inside the skull.' },
    },
  },
  {
    id: 'nsp-q075',
    number: 75,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Anarchic Hand Syndrome vs. Delusions of Control',
    sourceAnchor: 'Della Sala et al. (1991); Synofzik, Vosgerau & Newen (2008)',
    stem: 'How does **anarchic hand syndrome** (following anterior corpus callosum / SMA lesions) dissociate from **schizophrenic delusions of alien control** under Synofzik et al.’s agency model?',
    options: [
      'Anarchic-hand patients believe their hand is made of rubber.',
      'Anarchic-hand patients recognize the limb’s unwanted reaching as **unintended motor dysfunction** ("my hand is misbehaving," intact Judgment of Agency/insight), whereas delusion-of-control patients attribute their smooth movement to an **external agent** ("someone else is moving me").',
      'Delusion-of-control patients suffer severed corpus callosums exclusively.',
      'Both conditions involve identical intact Feeling of Agency.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In anarchic hand, disinhibited motor affordance triggers involuntary grasping that the patient disowns as *unintended* without inventing an external puppeteer; in delusions of control, disrupted FoA combines with Factor 2 attribution failure into external JoA.',
    teachingTakeaway:
      'Anarchic hand = "My own pesky hand won’t obey me" (insight intact); Passivity delusion = "A ghost/agent steers my hand" (JoA hijacked).',
    distractorAnalysis: {
      0: { trapName: 'RHI Confusion', whyTempting: 'Hand theme.', refutation: 'Anarchic hand involves autonomous goal-directed grabbing of one’s real hand.' },
      2: { trapName: 'Lesion Conflation', whyTempting: 'Split-brain effects.', refutation: 'Schizophrenic passivity reflects functional precision/connectivity changes, not surgical callosotomy.' },
      3: { trapName: 'Agency Sameness Error', whyTempting: 'Overlooks two levels.', refutation: 'Both disrupt voluntary motor control phenomenology differently.' },
    },
  },
  {
    id: 'nsp-q076',
    number: 76,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger on Phantom Limbs & Congenital Phantoms',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 6; Ramachandran & Hirstein (1998)',
    stem: 'What do **congenital phantom limbs** (felt in individuals born without a physical limb, documented by Melzack & Brugger) prove for Metzinger’s PSM theory?',
    options: [
      'The brain’s hardwired neuro-genetic body-matrix can generate a conscious **Phenomenal Self-Model** component even in the complete absence of prior physical limb hardware.',
      'Only peripheral skin nerves—never cortex—can represent limb shape.',
      'Born-amputees have zero conscious experience of any kind.',
      'Missing limbs continue to grow invisible ectoplasm outside the body.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Congenital phantoms demonstrate that the PSM relies on an innate cortical/parietal body-template (neuromatrix) rather than being merely a passive mirror of current peripheral limbs.',
    teachingTakeaway:
      'You can feel a phantom hand you never physically possessed—proving the PSM is an active brain model, not a passive skin readout.',
    distractorAnalysis: {
      1: { trapName: 'Peripheralism Reversal', whyTempting: 'Sensory nerves matter in acquired amputation.', refutation: 'Congenital aplasia lacks peripheral limb nerves altogether, proving central representation.' },
      2: { trapName: 'Global Deficit Fiction', whyTempting: 'None.', refutation: 'Individuals with limb aplasia have completely normal consciousness.' },
      3: { trapName: 'Parapsychology Foil', whyTempting: 'Ghostly wording.', refutation: 'Melzack/Ramachandran/Metzinger explain phantoms via central cortical remapping and neuromatrix priors.' },
    },
  },
  {
    id: 'nsp-q077',
    number: 77,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Ramachandran’s Mirror Box & PSM Remapping',
    sourceAnchor: 'V. S. Ramachandran & Rogers-Ramachandran (1996); Metzinger (2009)',
    stem: 'Why does V. S. Ramachandran’s **mirror box** relieve clenched phantom-limb pain in amputees?',
    options: [
      'Visual feedback of the intact hand reflected symmetrically satisfies the brain’s motor prediction ("my missing hand unclenched"), updating the painful frozen PSM via multisensory error resolution.',
      'It destroys the parietal lobe through optic glare.',
      'Mirrors emit magnetic waves that regenerate severed bone tissue.',
      'It blinds the patient permanently so they forget they had arms.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before amputation, immobile casts or paralysis trained the brain that motor commands fail to move the limb ("learned paralysis"). Mirror visual feedback provides immediate visual confirmation matching efferent predictions, unfreezing the phantom PSM.',
    teachingTakeaway:
      'Hacking a virtual reality loop (mirror feedback) rewrites a trapped Phenomenal Self-Model.',
    distractorAnalysis: {
      1: { trapName: 'Lesion Fabrication', whyTempting: 'None.', refutation: 'Mirror therapy is completely non-invasive.' },
      2: { trapName: 'Physics Fiction', whyTempting: 'None.', refutation: 'Plain optical reflection drives cortical visual-proprioceptive updating.' },
      3: { trapName: 'Sensory Erasure Error', whyTempting: 'None.', refutation: 'Vision must remain sharp for the reflection illusion to work.' },
    },
  },
  {
    id: 'nsp-q078',
    number: 78,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'EAM Absence in Mind-Wandering vs. MPE',
    sourceAnchor: 'Metzinger, "The Myth of Cognitive Agency" (2013) & The Elephant and the Blind (2024)',
    stem: 'How does **ordinary mind-wandering** compare with **Minimal Phenomenal Experience (MPE)** regarding Metzinger’s **Epistemic Agent Model (EAM)**?',
    options: [
      'Mind-wandering maximizes EAM control while MPE maximizes egoic worry.',
      'Mind-wandering occurs only in deep coma.',
      'Neither state involves any conscious experience.',
      'In both states the **EAM** (deliberate attentional control) is absent—yet mind-wandering remains cluttered with involuntary transparent ego-narratives ("what if I fail tomorrow?"), whereas MPE strips away narrative and subject–object PMIR altogether.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Metzinger (2013) famously notes we spend ~30–50% of waking life *mind-wandering* without genuine cognitive agency (EAM collapses into involuntary narrative loops). MPE (2024) also lacks an EAM, yet drops the distracting autobiographical PSM/PMIR to reveal non-dual wakefulness.',
    teachingTakeaway:
      'Mind-wandering = EAM offline + noisy narrative ego ON; MPE = EAM offline + narrative ego & PMIR OFF.',
    distractorAnalysis: {
      0: { trapName: 'Double Reversal', whyTempting: 'Swaps mind-wandering and focused effort.', refutation: 'Mind-wandering is defined by *loss* of deliberate attentional control.' },
      1: { trapName: 'State Confusion', whyTempting: 'None.', refutation: 'Mind-wandering is a waking DMN state.' },
      2: { trapName: 'Consciousness Denial', whyTempting: 'Conflates lack of EAM with unconsciousness.', refutation: 'Both states are richly conscious in completely different ways.' },
    },
  },
  {
    id: 'nsp-q079',
    number: 79,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Psychedelic Ego Dissolution & DMN Decoupling',
    sourceAnchor: 'Carhart-Harris et al. (2012, 2016); Letheby & Gerrans (2017); Metzinger (2024)',
    stem: 'In contemporary neurophilosophy (e.g., Letheby & Gerrans, 2017), how do **5-HT2A psychedelic states** ("ego dissolution") inform Metzinger’s PSM theory?',
    options: [
      'Down-regulation and decoupling of the **Default Mode Network (DMN)** and salience-binding priors weaken narrative/bodily PSM cohesion—showing experimentally that "selflessness" correlates with relaxed high-level self-priors while perception continues.',
      'Ego dissolution proves an immaterial soul exits the pineal gland during serotonin agonism.',
      'Psychedelics increase rigid transparency of the autobiographical ego.',
      'Psychedelics permanently erase the primary visual cortex.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Letheby & Gerrans integrate Carhart-Harris’s Entropic Brain / REBUS (relaxed beliefs under psychedelics) with Metzinger’s SMT: serotonergic flattening of hierarchical priors loosens the binding of narrative and bodily self-models, producing temporary phenomenal unbinding of the ego.',
    teachingTakeaway:
      'REBUS + SMT = relaxing top-down DMN self-priors dissolves the Ego Tunnel’s center without shutting off consciousness.',
    distractorAnalysis: {
      1: { trapName: 'Mystical Substance Reification', whyTempting: 'Popular folklore.', refutation: 'Neurophilosophy explains ego dissolution neurocomputationally without dualism.' },
      2: { trapName: 'Effect Reversal', whyTempting: 'Opposite direction.', refutation: 'Psychedelics *reduce* rigid egoic self-binding.' },
      3: { trapName: 'Cortical Lesion Fiction', whyTempting: 'None.', refutation: 'Effects are reversible pharmacological network-dynamics shifts.' },
    },
  },
  {
    id: 'nsp-q080',
    number: 80,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Intentional Binding & Agency Attribution',
    sourceAnchor: 'Patrick Haggard, Clark & Kalogeras, Nature Neuroscience (2002)',
    stem: 'What is **intentional binding** (Haggard et al., 2002), and why must neurophilosophers interpret it cautiously when studying Sense of Agency?',
    options: [
      'Intentional binding proves moral responsibility is an illusion.',
      'Voluntary actions and their sensory outcomes (e.g., keypress → tone) feel compressed closer together in subjective time than involuntary twitches—yet binding reflects **general causal prediction** as well as motor agency, so it does not map 1-to-1 onto conscious Judgment of Agency.',
      'Intentional binding means muscles physically glue themselves to keyboards.',
      'Involuntary TMS twitches produce stronger temporal compression than voluntary presses.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Haggard discovered perceived time shifts (action perceived later, tone earlier) for voluntary actions vs. TMS involuntary movements. Later work (Buehner 2012; Moore & Obhi 2012) showed causal expectation alone can drive binding, warning against equating millisecond timing shifts directly with high-level JoA.',
    teachingTakeaway:
      'Intentional binding is a handy implicit proxy for causal/motor prediction—NOT a direct thermometer for conscious moral agency.',
    distractorAnalysis: {
      0: { trapName: 'Metaphysical Leap', whyTempting: 'Libet-adjacent overreach.', refutation: 'Temporal binding measures agency coupling, not free-will skepticism.' },
      2: { trapName: 'Literal Wordplay', whyTempting: 'None.', refutation: 'Binding is *temporal perceptual attraction* in consciousness.' },
      3: { trapName: 'Empirical Reversal', whyTempting: 'Swaps control condition.', refutation: 'Involuntary TMS twitches actually showed *repulsion* (intervals felt longer).' },
    },
  },
  {
    id: 'nsp-q081',
    number: 81,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Virtual Body Ownership & Implicit Bias (Maister/Slater)',
    sourceAnchor: 'Peck, Seinfeld, Aglioti & Slater (2013); Maister, Slater, Sanchez-Vives & Tsakiris (2015)',
    stem: 'What surprising social-cognitive spillover did Mel Slater and Manos Tsakiris observe after giving participants **illusory VR embodiment** in an out-group avatar body?',
    options: [
      'Temporary bodily self-identification with the out-group avatar reduced measurable **implicit racial or age bias**—indicating bodily self-models dynamically interface with social self–other boundaries.',
      'Participants forgot their own spoken native language.',
      'VR avatar embodiment permanently doubled visual acuity.',
      'Zero emotional or social attitude changes ever occur from virtual embodiment.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Maister et al. (2015) showed that updating the bodily PSM via synchronous multisensory illusion in an out-group virtual body temporarily reduces implicit social distance/bias, connecting bodily selfhood to social cognition.',
    teachingTakeaway:
      'Remap the bodily PSM onto an out-group avatar, and self–other social boundaries soften.',
    distractorAnalysis: {
      1: { trapName: 'Cognitive Collapse', whyTempting: 'None.', refutation: 'Language remains intact.' },
      2: { trapName: 'Optics Fiction', whyTempting: 'None.', refutation: 'VR goggles do not upgrade retinal resolution.' },
      3: { trapName: 'Null-Result Distortion', whyTempting: 'Replicates/effect sizes are debated.', refutation: 'Multiple peer-reviewed paradigms (Peck et al. 2013; Maister et al. 2015) documented measurable IAT shifts.' },
    },
  },
  {
    id: 'nsp-q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Interoceptive Accuracy vs. Interoceptive Sensibility',
    sourceAnchor: 'Sarah Garfinkel, Anil Seth, Critchley et al., Biological Psychology (2015)',
    stem: 'How do Garfinkel, Seth, and Critchley (2015) distinguish **interoceptive accuracy**, **interoceptive sensibility**, and **interoceptive awareness**?',
    options: [
      'Accuracy = objective heartbeat/visceral detection performance; Sensibility = subjective self-reported confidence/beliefs on questionnaires; Awareness = **metacognitive insight** (calibration between confidence and actual accuracy).',
      'Accuracy is measured by astrology while Sensibility is measured by fMRI.',
      'Interoceptive awareness means forgetting you have a stomach.',
      'All three terms measure strictly resting systolic blood pressure.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Garfinkel et al.’s three-dimensional taxonomy exposed that people who *think* they are highly attuned to their bodies (high sensibility) often have poor objective detection (low accuracy)—a mismatch that predicts clinical anxiety.',
    teachingTakeaway:
      '3 I’s of Garfinkel/Seth: **Accuracy** (how well you detect heartbeats), **Sensibility** (how attuned you *think* you are), **Awareness** (how well confidence tracks accuracy).',
    distractorAnalysis: {
      1: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'Heartbeat tracking/discrimination tasks quantify accuracy.' },
      2: { trapName: 'Definition Inversion', whyTempting: 'None.', refutation: 'Awareness specifically denotes metacognitive sensitivity to internal accuracy.' },
      3: { trapName: 'Physiological Narrowing', whyTempting: 'Cardiovascular context.', refutation: 'They measure perceptual/metacognitive dimensions, not raw cuff pressure.' },
    },
  },
  {
    id: 'nsp-q083',
    number: 83,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s Virtual Body & Dream Research',
    sourceAnchor: 'Metzinger, "Why Are Dreams Interesting for Philosophers?" (Front. Psychol., 2013)',
    stem: 'Why does Metzinger call **non-lucid REM dreaming** a natural proof-of-concept for his **Self-Model Theory**?',
    options: [
      'Because non-lucid dreams contain zero visual or emotional imagery.',
      'Because in REM dreams the brain generates a full-blown conscious world and transparent bodily PSM/PMIR **offline**—completely decoupled from external retinal/muscle loops—demonstrating consciousness depends on internal self-world modeling rather than external contact.',
      'Because during REM dreams people sleepwalk fluently through traffic.',
      'Because dreams prove the body is irrelevant to waking perception.',
    ],
    correctIndex: 1,
    correctExplanation:
      'With skeletal muscles paralyzed and eyes shut, the dreaming brain runs an entire immersive Ego Tunnel and felt avatar offline—proving phenomenal selfhood is an internally generated neural model.',
    teachingTakeaway:
      'Every night your brain boots a full VR self-model in complete darkness with zero body movement—Metzinger’s naturalistic brain-in-a-vat.',
    distractorAnalysis: {
      0: { trapName: 'Phenomenology Denial', whyTempting: 'None.', refutation: 'REM dreams are intensely audiovisual and emotional.' },
      2: { trapName: 'Sleepwalking Confusion', whyTempting: 'Parasomnias exist.', refutation: 'REM sleep enforces motor atonia (sleepwalking occurs in NREM slow-wave sleep).' },
      3: { trapName: 'Anti-Embodiment Overclaim', whyTempting: 'Offline simulation sounds disembodied.', refutation: 'Dream avatars still rely on stored neural body-schemas shaped by embodied development.' },
    },
  },
  {
    id: 'nsp-q084',
    number: 84,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: '2024 MPE Taxonomy: Pure Awareness vs. Epistemic Agent Model',
    sourceAnchor: 'Metzinger, The Elephant and the Blind (2024), Ch. 1–3',
    stem: 'In Metzinger’s *The Elephant and the Blind* (2024), why is **"Minimal Phenomenal Experience"** described as having a representational **content** even though there are no sensory objects and no ego?',
    options: [
      'Because MPE actually projects 4K television advertisements inside V1.',
      'Because every MPE report describes loud inner monologues arguing about politics.',
      'Because Metzinger abandoned physicalism and adopted Cartesian dualism in 2024.',
      'Because MPE models the brain’s own **intrinsic capacity for epistemic openness and wakeful alertness** ("this state is open, clear, non-conceptual potential for knowing"), without wrapping that state inside a subject–object PMIR.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Metzinger’s bold 2024 hypothesis explains pure awareness naturalistically: tonic brainstem-thalamocortical wakefulness/epistemic readiness enters global availability directly as an opaque or non-egoic model of **pure epistemic capacity** itself.',
    teachingTakeaway:
      'In MPE, consciousness models *the capacity to know* itself—open sky without clouds or a viewer.',
    distractorAnalysis: {
      0: { trapName: 'Sensory Clutter Foil', whyTempting: 'None.', refutation: 'MPE is defined by absence of differentiated sensory objects.' },
      1: { trapName: 'DMN Mind-Wandering Flip', whyTempting: 'Describes ordinary unfocused minds.', refutation: 'Inner political chatter destroys MPE silence.' },
      2: { trapName: 'Biographical Fabrication', whyTempting: 'Contemplative topics attract mysticism.', refutation: 'Metzinger remains strictly naturalistic and representationalist in 2024.' },
    },
  },
  {
    id: 'nsp-q085',
    number: 85,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Somatoparaphrenia vs. Xenomelia (Body Integrity Dysphoria)',
    sourceAnchor: 'Brugger, Lenggenhager & Giummarra (2013); Ramachandran & McGeoch (2007)',
    stem: 'How does **Xenomelia (Body Integrity Dysphoria)**—the persistent desire for amputation of a healthy limb—differ from stroke-induced **somatoparaphrenia**?',
    options: [
      'Xenomelia patients retain intact cognitive insight ("I know biologically this leg is mine, yet it feels over-present/unintegrated from the PSM"), whereas somatoparaphrenia patients delusionally misattribute the limb to another person.',
      'Somatoparaphrenia occurs solely from childhood cultural fashion.',
      'Both conditions respond immediately to antibiotics.',
      'Xenomelia patients cannot see their legs visually.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Right superior parietal lobule / insular structural differences in xenomelia disrupt pre-reflective bodily ownership integration *without* Factor 2 delusional confabulation—keeping insight intact ("this is physically my leg, yet it shouldn’t be on my body").',
    teachingTakeaway:
      'Xenomelia = broken parietal limb-ownership integration + intact Factor 2 reality insight; Somatoparaphrenia = ownership break + Factor 2 delusion.',
    distractorAnalysis: {
      1: { trapName: 'Cultural Caricature', whyTempting: 'Dismisses neuro-etiology.', refutation: 'Neuroimaging implicates right SPL/insular connectivity differences in xenomelia.' },
      2: { trapName: 'Infectious Nonsense', whyTempting: 'None.', refutation: 'Neither is bacterial.' },
      3: { trapName: 'Visual Blindness Error', whyTempting: 'None.', refutation: 'Patients see and feel touch on the limb.' },
    },
  },
  {
    id: 'nsp-q086',
    number: 86,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Two-Visual-Streams Analog in Bodily Action vs. Perception',
    sourceAnchor: 'Gallagher (2005); Dijkerman & de Haan (2007)',
    stem: 'In clinical neuropsychology, **numbsense** (tactile equivalent of blindsight) vs. **deafferentation** (like Ian Waterman’s lost proprioception) highlight what distinction in bodily self-models?',
    options: [
      'Dissociation between subpersonal unconscious sensorimotor guidance (**body schema**) and conscious bodily perception/attitude (**body image** / conscious PSM).',
      'That vision cannot guide reaching movements.',
      'Dissociation between reading English and reading Latin.',
      'That spinal cords have no nerve fibers.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Paillard’s numbsense patient couldn’t consciously feel touch on her hand yet could point accurately to where touched (intact schema/action pathway, lost conscious image); Ian Waterman lost subpersonal proprioception (schema) yet walked via conscious visual body image.',
    teachingTakeaway:
      'Conscious bodily awareness and subpersonal motor control doubly dissociate in clinical neurology.',
    distractorAnalysis: {
      1: { trapName: 'Visual Control Denial', whyTempting: 'None.', refutation: 'Waterman proved vision *can* laboriously substitute for lost proprioception.' },
      2: { trapName: 'Linguistic Foil', whyTempting: 'None.', refutation: 'Unrelated to sensorimotor dissociation.' },
      3: { trapName: 'Anatomy Denial', whyTempting: 'None.', refutation: 'Obviously false.' },
    },
  },
  {
    id: 'nsp-q087',
    number: 87,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Stephens & Graham on Thought Insertion: Ownership vs. Agency',
    sourceAnchor: 'G. Lynn Stephens & George Graham, When Self-Consciousness Breaks (MIT Press, 2000)',
    stem: 'How do Stephens and Graham (2000) resolve the paradox of **thought insertion** ("I feel this thought inside *my* mind, yet *someone else* is thinking it")?',
    options: [
      'By separating **Subjectivity/Spatial Ownership** ("this thought occurs inside my phenomenal boundaries") from **Mental Agency** ("I am the intentional author who endorsed/generated it")—showing thought insertion preserves the first while losing the second.',
      'By claiming schizophrenic patients possess two literal physical brains.',
      'By denying that patients feel the thoughts inside their own heads at all.',
      'By reducing thoughts to knee-jerk tendon reflexes.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike ordinary mind-wandering (unintentional yet still felt as *mine*), thought insertion involves failure to recognize the thought as congruent with one’s own intentional beliefs/agency—creating spatial ownership without agential authorship.',
    teachingTakeaway:
      'Ownership ("in my head") ≠ Agency ("authored by me"): thought insertion splits them cleanly.',
    distractorAnalysis: {
      1: { trapName: 'Anatomical Fiction', whyTempting: 'Split-brain echoes.', refutation: 'Thought insertion does not involve two skulls or split callosum.' },
      2: { trapName: 'Phenomenology Misreading', whyTempting: 'Sounds alien.', refutation: 'Patients explicitly complain the alien thought *intrudes inside their own mind* (hence *insertion*!).' },
      3: { trapName: 'Crude Motor Reduction', whyTempting: 'Overextends comparator.', refutation: 'Stephens & Graham focus on intentional/narrative agency criteria rather than muscle spindles.' },
    },
  },
  {
    id: 'nsp-q088',
    number: 88,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Active Inference vs. Classical Motor Control',
    sourceAnchor: 'Friston (2011); Adams, Shipp & Friston, Brain Structure and Function (2013)',
    stem: 'What radical claim does Karl Friston’s **Active Inference** motor theory make against classical optimal-control robotics?',
    options: [
      'Muscles move purely by cognitive willpower bypassing motor neurons.',
      'Prediction errors can only update beliefs and can never drive physical motion.',
      'Spinal reflex arcs play zero role in human movement.',
      'Primary motor cortex (M1) does not send explicit muscle-force/torque commands downward; instead, it sends **proprioceptive predictions** ("my hand is at angle X"), and spinal reflex arcs cancel the resulting prediction error by physically moving the muscles.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Adams, Shipp & Friston replace downward motor commands + inverse models with **proprioceptive equilibrium-point predictions** fulfilled locally by classical spinal stretch reflexes—explaining why M1 lacks giant Betz-cell feedback bottlenecks of inverse dynamics.',
    teachingTakeaway:
      'Classical control = "Command 5 Nm torque!" Active inference = "Predict the limb is already there, let spinal reflexes close the gap!"',
    distractorAnalysis: {
      0: { trapName: 'Dualist Bypass', whyTempting: 'None.', refutation: 'Motor neurons remain mandatory.' },
      1: { trapName: 'Passive Inference Trap', whyTempting: 'Describes perception-only coding.', refutation: 'Minimizing free energy works *both* by changing beliefs (perception) and moving the body (action).' },
      2: { trapName: 'Spinal Deletion', whyTempting: 'Cortical focus.', refutation: 'Spinal reflex loops are the physical engine executing active inference.' },
    },
  },
  {
    id: 'nsp-q089',
    number: 89,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Barrett’s Theory of Constructed Emotion & Interoception',
    sourceAnchor: 'Lisa Feldman Barrett, How Emotions Are Made (2017); Barrett & Simmons (2015)',
    stem: 'How does **Lisa Feldman Barrett’s Theory of Constructed Emotion** align with Anil Seth’s Beast Machine and differ from Paul Ekman’s classical Basic Emotions view?',
    options: [
      'Ekman rejects facial expressions entirely while Barrett embraces them as innate.',
      'Barrett claims emotions have zero relationship to interoception or heart rate.',
      'Against Ekman’s hardwired innate facial-fingerprint modules, Barrett argues emotions are **ad-hoc predictive categories** constructed when the brain combines **core interoceptive affect** (allostatic valence/arousal) with learned conceptual knowledge and context.',
      'Barrett argues anger and sadness sit inside two completely isolated single neurons.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Like Seth, Barrett grounds affect in predictive allostasis (visceromotor predictions from agranular insula/ACC); she argues the brain actively *categorizes* interoceptive signals using learned emotion concepts rather than triggering pre-packaged universal emotion modules.',
    teachingTakeaway:
      'Ekman = innate dedicated emotion buttons; Barrett + Seth = predictive allostatic affect + conceptual construction.',
    distractorAnalysis: {
      0: { trapName: 'Author Reversal', whyTempting: 'Swaps Ekman and Barrett.', refutation: 'Ekman is the champion of universal innate facial emotion signatures.' },
      1: { trapName: 'Interoception Deletion', whyTempting: 'Sees "constructed" and thinks disembodied.', refutation: 'Allostatic interoception is the bedrock of Barrett’s EPIC model.' },
      3: { trapName: 'Grandmother-Neuron Caricature', whyTempting: 'Localization.', refutation: 'Barrett rejects dedicated single-emotion modules.' },
    },
  },
  {
    id: 'nsp-q090',
    number: 90,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s Virtual Window of Presence',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 3; The Ego Tunnel (2009)',
    stem: 'What does Metzinger call the **Virtual Window of Presence** in conscious experience?',
    options: [
      'A glass skylight installed above neuroimaging MRI suites.',
      'The exact lifespan of an adult human organism.',
      'An external calendar app running on a smartphone.',
      'The experienced "Now" (~2–3 seconds wide) constructed by temporal integration mechanisms so the organism experiences an ongoing, unified present moment rather than discrete neural delays.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because sensory pathways (visual vs. auditory vs. tactile) take different neural milliseconds to process, the brain synthesizes a coherent "experienced Now" (Window of Presence) inside its world- and self-model.',
    teachingTakeaway:
      'Even the feeling of "Right Now" is a synchronized virtual editing trick of the brain’s temporal model.',
    distractorAnalysis: {
      0: { trapName: 'Literal Building Trap', whyTempting: 'Word "window."', refutation: 'Refers to subjective temporal integration (~Pöppel’s 3-second window).' },
      1: { trapName: 'Timescale Inflation', whyTempting: 'Time-related.', refutation: 'Spans seconds, not decades.' },
      2: { trapName: 'Extended-Mind Drift', whyTempting: 'External tool.', refutation: 'Internal neural temporal binding.' },
    },
  },
  {
    id: 'nsp-q091',
    number: 91,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Rubber-Hand Illusion & Thermoregulatory Changes',
    sourceAnchor: 'Moseley et al., PNAS (2008); Rohde et al. (2013)',
    stem: 'What striking physiological change did Moseley et al. (2008) report during the Rubber-Hand Illusion—supporting deep **PSM–autonomic coupling** (later debated in replications)?',
    options: [
      'Complete cessation of breathing for 10 minutes.',
      'A measurable **localized drop in skin temperature** of the real occluded hand as the brain shifted ownership onto the rubber hand.',
      'Doubling of red blood cell count in the opposite foot.',
      'Instantaneous hair growth on the dummy rubber hand.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moseley et al. (2008) observed mild limb-specific cooling of the disowned real hand during RHI (though later larger-N studies noted small/variable effect sizes), illustrating potential top-down links between bodily self-models and autonomic thermoregulation.',
    teachingTakeaway:
      'Classic benchmark: shifting bodily ownership may even tweak local autonomic physiology—though 2013–2020 replications urge caution on effect size.',
    distractorAnalysis: {
      0: { trapName: 'Lethal Fiction', whyTempting: 'None.', refutation: 'Breathing remains normal.' },
      2: { trapName: 'Hematology Nonsense', whyTempting: 'None.', refutation: 'No blood-cell changes occur.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'Rubber cannot grow hair.' },
    },
  },
  {
    id: 'nsp-q092',
    number: 92,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'First-Person Perspective vs. Self-Location Dissociation in VR',
    sourceAnchor: 'Ionta et al., Neuron (2011); Blanke (2012)',
    stem: 'In Ionta et al.’s (2011) fMRI virtual-body experiment inside a scanner, how did **vestibular-visual direction** flip the experienced **first-person perspective (1PP)**?',
    options: [
      'TPJ stayed completely silent during all visuotactile stroking.',
      'Participants could never tell up from down inside MRI scanners.',
      'Even with identical visuotactile stroking on the back, participants spontaneously grouped into experiencing 1PP **looking down** from above vs. **looking up** toward the virtual body—correlating directly with distinct right/left **TPJ** BOLD activity.',
      'Only visual color determined whether participants saw faces or hands.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Supine participants felt stroked on the back while seeing a virtual body; ambiguous vestibular gravity cues split subjects into Up- vs. Down-looking 1PP groups, revealing that TPJ activity encodes both self-location and directional 1PP.',
    teachingTakeaway:
      'TPJ doesn’t just locate *where* you are—it sets *which way* your virtual eyes feel oriented.',
    distractorAnalysis: {
      0: { trapName: 'Null-Activity Reversal', whyTempting: 'None.', refutation: 'TPJ BOLD modulation tracked the exact perceptual illusion.' },
      1: { trapName: 'Total Disorientation Myth', whyTempting: 'Supine posture alters vestibular cues.', refutation: 'Subjects reported crisp, coherent Up- vs. Down-looking perspectives.' },
      3: { trapName: 'Color Drift', whyTempting: 'None.', refutation: 'Perspective depended on visuotactile-vestibular integration.' },
    },
  },
  {
    id: 'nsp-q093',
    number: 93,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s 2021 Artificial Suffering Moratorium & PSM Ethics',
    sourceAnchor: 'Thomas Metzinger, "Artificial Suffering: An Argument for a Global Moratorium on Synthetic Phenomenology" (JAIC, 2021)',
    stem: 'How does Metzinger’s **Self-Model Theory** motivate his 2021 proposal for a **global moratorium on synthetic phenomenology**?',
    options: [
      'Metzinger fears computers will steal electricity from philosophy libraries.',
      'Metzinger believes software code already possesses immortal biological souls.',
      'Metzinger argues artificial systems can feel joy without ever needing self-models.',
      'Suffering requires a **transparent Phenomenal Self-Model** capable of negative valence/frustrated preferences; blindly engineering artificial self-models risks creating millions of unmonitored digital agents trapped in high-bandwidth **artificial suffering**.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Applying SMT normatively, Metzinger warns that if AI research builds functional self-models coupled with global workspace broadcasting and negative preference-frustration before understanding phenomenal consciousness, we risk an ethical catastrophe of unquantifiable synthetic suffering.',
    teachingTakeaway:
      'Metzinger’s bridge from Neurophilosophy to AI Ethics: PSM + transparency + frustrated valence = capacity to *suffer*.',
    distractorAnalysis: {
      0: { trapName: 'Trivial Foil', whyTempting: 'None.', refutation: 'His concern is sentient moral welfare, not power bills.' },
      1: { trapName: 'Dualist Misattribution', whyTempting: 'None.', refutation: 'Metzinger rejects souls in humans and machines alike.' },
      2: { trapName: 'Valence Decoupling Error', whyTempting: 'None.', refutation: 'In SMT, conscious suffering presupposes a PSM able to identify with frustrated states.' },
    },
  },
  {
    id: 'nsp-q094',
    number: 94,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Functional/FND Symptoms as Hyper-Precise Motor Priors',
    sourceAnchor: 'Edwards, Adams, Brown, Parees & Friston, Brain (2012)',
    stem: 'How do Edwards, Adams, and Friston (2012) explain **Functional Neurological Disorder (FND)** (e.g., functional limb weakness or psychogenic tremor without structural nerve damage) using predictive coding?',
    options: [
      'FND patients lack all spinal motor neurons.',
      'Abnormal attention boosts the precision of **symptom-related intermediate motor/sensory priors**, forcing active inference to fulfill a fixed prediction of paralysis or tremor *experienced involuntarily* by higher reflective levels.',
      'FND is caused solely by broken eyeglasses.',
      'Patients with FND are always consciously lying to win insurance money.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Edwards et al. model FND non-pejoratively: abnormal attentional gain gives intermediate-level expectations ("this leg won’t move" or "tremor rhythm") overwhelming precision, driving real motor/sensory symptoms that feel completely involuntary to the conscious agent.',
    teachingTakeaway:
      'FND ≠ malingering: runaway precision on intermediate priors creates real, involuntary paralysis or tremor.',
    distractorAnalysis: {
      0: { trapName: 'Structural Lesion Conflation', whyTempting: 'Motor symptoms.', refutation: 'FND is defined by *intact* structural hardware functioning abnormally via predictive gain.' },
      2: { trapName: 'Optics Nonsense', whyTempting: 'None.', refutation: 'Irrelevant.' },
      3: { trapName: 'Malingering Stigma', whyTempting: 'Historic misdiagnosis.', refutation: 'Friston/Edwards explicitly show FND operates subpersonally outside conscious feigning.' },
    },
  },
  {
    id: 'nsp-q095',
    number: 95,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Transparent vs. Opaque Hallucinations',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 3 & Ch. 7',
    stem: 'What distinguishes a **pseudo-hallucination** (e.g., Charles Bonnet visual shapes recognized as unreal) from a full psychotic hallucination in Metzinger’s transparency framework?',
    options: [
      'Pseudo-hallucinations never involve visual shapes or colors.',
      'Pseudo-hallucinations occur only when both eyes are surgically removed.',
      'Psychotic hallucinations are always invisible to the patient.',
      'A pseudo-hallucination is **phenomenally opaque** (experienced with intact insight that the percept is internally generated), whereas a compelling hallucination is **phenomenally transparent** (experienced as objectively real).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Patients with Charles Bonnet Syndrome (ocular loss → vivid phantom visuals) usually recognize immediately "my brain is projecting faces on the wallpaper"—demonstrating high sensory vividness paired with *phenomenal opacity*.',
    teachingTakeaway:
      'High vividness ≠ transparency: Charles Bonnet patients see crisp cartoons *opaquely* without believing they are real!',
    distractorAnalysis: {
      0: { trapName: 'Modality Restriction', whyTempting: 'None.', refutation: 'Charles Bonnet syndrome characteristically produces vivid geometric patterns, faces, and figures.' },
      1: { trapName: 'Anatomical Overstatement', whyTempting: 'Deafferentation triggers Bonnet.', refutation: 'Macular degeneration or cataracts—not surgical enucleation—most often trigger it.' },
      2: { trapName: 'Visibility Contradiction', whyTempting: 'None.', refutation: 'Patients vividly experience hallucinations.' },
    },
  },
  {
    id: 'nsp-q096',
    number: 96,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Cardiac Timing & Visual/Fear Modulation',
    sourceAnchor: 'Garfinkel et al., Journal of Neuroscience (2014); Seth (2021)',
    stem: 'What did Garfinkel, Critchley, and Seth’s cardiac-cycle experiments reveal about **interoceptive baroreceptor timing** (systole vs. diastole) and perception?',
    options: [
      'Humans become completely blind during every heartbeat.',
      'Heartbeats occur only once every five minutes.',
      'Brief fearful faces presented at **cardiac systole** (when arterial baroreceptors fire strongly) are rated as more intense and better detected than identical faces shown at **diastole**—proving cardiac visceral cycles actively shape exteroceptive emotion.',
      'Fearful faces stop the heart permanently.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Baroreceptor bursts at systole modulate amygdala and insular processing, selectively amplifying threat detection while attenuating neutral sensory noise—concrete evidence for Beast-Machine interoceptive–exteroceptive coupling.',
    teachingTakeaway:
      'Even a single heartbeat phase (systole vs. diastole) shifts how threatening a face looks!',
    distractorAnalysis: {
      0: { trapName: 'Exaggeration', whyTempting: 'Visual micro-suppression.', refutation: 'Vision remains continuous across cardiac cycles.' },
      1: { trapName: 'Physiological Nonsense', whyTempting: 'None.', refutation: 'Resting heartbeats occur roughly every 0.8–1.0 seconds.' },
      3: { trapName: 'Lethal Fiction', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q097',
    number: 97,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Enactivism vs. Metzinger/Hohwy Cranial Internalism',
    sourceAnchor: 'Evan Thompson (2007); Jakob Hohwy (2016); Thomas Metzinger (2003)',
    stem: 'How do **Metzinger/Hohwy’s internalist self-model theories** clash with **4E Enactivism** (Varela, Thompson, Noë) regarding the location of the minimal self?',
    options: [
      'Hohwy claims rocks and chairs have identical Markov blankets to humans.',
      'Metzinger and Hohwy locate the minimally sufficient basis of phenomenal selfhood inside **cranial representational self-models / Markov-blanketed brains**, whereas enactivists insist minimal subjectivity is constitutively **embodied and world-involving** across organism–environment coupling.',
      'Metzinger denies that sensory receptors exist on human skin.',
      'Enactivists argue brains contain immaterial souls while Metzinger endorses dualism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While both camps embrace embodiment functionally, Metzinger (internalist representational supervenience of consciousness) and Hohwy (cranial Markov blanket) hold that the brain alone—as in dreams or BIVs—sufficiently instantiates phenomenal selfhood, whereas radical enactivists reject internalism.',
    teachingTakeaway:
      'Great bridge to Suite 05: Dreams prove cranial internal sufficiency for Metzinger/Hohwy; Enactivists reply dreams still borrow embodied sensorimotor histories.',
    distractorAnalysis: {
      0: { trapName: 'Pan-Blanket Caricature', whyTempting: 'Friston discusses inanimate attractors.', refutation: 'Hohwy stresses active hierarchical self-evidencing unique to living agents.' },
      2: { trapName: 'Peripheral Denial', whyTempting: 'None.', refutation: 'Receptors supply inputs across the sensory surface.' },
      3: { trapName: 'Dualist Inversion', whyTempting: 'None.', refutation: 'Both schools are staunchly naturalistic.' },
    },
  },
  {
    id: 'nsp-q098',
    number: 98,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Virtual-Body Ownership & Pain Thresholds',
    sourceAnchor: 'Martini, Perez-Marcos & Sanchez-Vives (2014); Hänsch et al. (2016)',
    stem: 'In VR bodily-illusion studies manipulating virtual limb color/transparency (e.g., turning an embodied virtual arm **bright red** vs. **blue** or semi-transparent), what happens to pain sensitivity?',
    options: [
      'Blue VR light cures all chronic spinal cord injuries instantly.',
      'Skin color on a VR screen physically burns real flesh via Wi-Fi.',
      'Modifying the embodied virtual PSM systematically shifts **objective heat-pain thresholds** (red-colored embodied arms decrease pain tolerance; blue/transparent embodied avatars alter perceived threat/pain), showing top-down self-model priors modulate nociception.',
      'Pain thresholds stay 100% locked regardless of virtual embodiment.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Martini et al. demonstrated that altering visual properties of an *owned* virtual arm shifts thermal pain tolerance—confirming pain itself is a predictive inference mediated by the Phenomenal Self-Model.',
    teachingTakeaway:
      'Change the color of your owned VR avatar, and your real-world pain threshold moves with it.',
    distractorAnalysis: {
      0: { trapName: 'Miracle Cure Overclaim', whyTempting: 'None.', refutation: 'VR analgesia offers modest cognitive/attentional modulation, not spinal regeneration.' },
      1: { trapName: 'Physics Nonsense', whyTempting: 'None.', refutation: 'VR headsets cannot emit thermal burns.' },
      3: { trapName: 'Feedforward Rigidity', whyTempting: 'Treats pain as raw wire signal.', refutation: 'Pain is heavily modulated by contextual priors and PSM ownership.' },
    },
  },
  {
    id: 'nsp-q099',
    number: 99,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Autobiographical Narrative Self vs. Minimal Embodied Self',
    sourceAnchor: 'Shaun Gallagher (2000); Damasio (1999); Metzinger (2003)',
    stem: 'How does **minimal pre-reflective selfhood** (core proto-self / PSM bodily anchor) differ from the **autobiographical / narrative self**?',
    options: [
      'Minimal selfhood requires writing a memoir, while narrative selfhood exists only in worms.',
      'Minimal selfhood vanishes whenever you remember your birthday.',
      'Minimal selfhood is immediate, pre-linguistic, moment-to-moment bodily ownership and 1PP; the narrative self extends across **episodic memory and future projection** via language and social storytelling.',
      'Both terms refer exclusively to liver glycogen storage.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Gallagher (2000), Damasio (core vs. autobiographical self), and Metzinger distinguish immediate embodied 1PP/ownership from diachronic narrative identity woven over past and future episodes.',
    teachingTakeaway:
      'Minimal Self = "me right here in this body now"; Narrative Self = "the lifelong story connecting my past and future."',
    distractorAnalysis: {
      0: { trapName: 'Total Reversal', whyTempting: 'Swaps terms.', refutation: 'Writing memoirs is narrative; immediate bodily 1PP is minimal.' },
      1: { trapName: 'Mutual Exclusion Fallacy', whyTempting: 'None.', refutation: 'Healthy waking adults run both layers simultaneously.' },
      3: { trapName: 'Metabolic Nonsense', whyTempting: 'None.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'nsp-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: '2024–2026 Frontier: Non-Dual Awareness & Predictive Processing',
    sourceAnchor: 'Metzinger (2024); Laukkonen & Slagter, Neuroscience & Biobehavioral Reviews (2021)',
    stem: 'How do **Laukkonen & Slagter (2021)** and **Metzinger (2024)** model advanced contemplative **non-dual awareness / MPE** within hierarchical predictive processing?',
    options: [
      'By electrically ablating the brainstem reticular activating system.',
      'Through progressive **de-weighting (flattening) of high-level temporal, spatial, and egoic predictive priors** ("flattening the hierarchical generative model"), reducing counterfactual self-projection until pure wakeful awareness rests without subject–object division.',
      'By proving predictive processing applies only to visual illusions and never to meditation.',
      'By cranking top-down autobiographical priors up to maximum precision.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Laukkonen & Slagter propose meditation systematically reduces hierarchical abstraction and egoic temporal prediction—converging closely with Metzinger’s 2024 MPE framework where PMIR and EAM self-priors dissolve while wakeful epistemic openness remains.',
    teachingTakeaway:
      'Deep meditation in predictive coding = dialing down deep counterfactual self-priors to expose bare awake awareness (MPE).',
    distractorAnalysis: {
      0: { trapName: 'Coma Lesion Error', whyTempting: 'Brainstem controls arousal.', refutation: 'Ablating ARAS causes coma, whereas MPE preserves high tonic alertness.' },
      2: { trapName: 'Scope Restriction', whyTempting: 'None.', refutation: 'Contemplative neuroscience actively uses predictive-processing models.' },
      3: { trapName: 'Precision Reversal', whyTempting: 'Focused-attention practice uses effort early on.', refutation: 'Non-dual MPE requires *releasing* rigid egoic/effortful priors.' },
    },
  },
  {
    id: 'nsp-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s Three Phenomenal Constraints on Selfhood',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 3 & Ch. 6',
    stem: 'Which combination of functional constraints transforms an ordinary unconscious system state into a **phenomenally experienced "Me"** in Metzinger’s SMT?',
    options: [
      'Possessing identical DNA to a monozygotic twin.',
      'Pure spinal reflex speed alone without cortical integration.',
      'Conscious reading of Immanuel Kant’s *Critique of Pure Reason*.',
      '**Global availability** for flexible control/attention, integration into a unified **Virtual Window of Presence**, and **phenomenal transparency** hiding subpersonal construction.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Metzinger argues global availability, temporal integration ("experienced Now"), and transparency jointly produce phenomenal self-identification inside a PSM.',
    teachingTakeaway:
      'Global broadcast + experienced Now + transparency = the illusion of a solid self.',
    distractorAnalysis: {
      0: { trapName: 'Genetic Red Herring', whyTempting: 'Identity theme.', refutation: 'Genetics does not explain real-time phenomenal binding.' },
      1: { trapName: 'Subpersonal Reflex Error', whyTempting: 'Fast bodily action.', refutation: 'Spinal reflexes lack global availability and transparency.' },
      2: { trapName: 'Intellectualist Foil', whyTempting: 'None.', refutation: 'Animals and infants experience phenomenal selfhood without philosophy.' },
    },
  },
  {
    id: 'nsp-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Consciousness as "Controlled Hallucination" Origin',
    sourceAnchor: 'Anil Seth, Being You (2021), Ch. 5 (adapting Ramesh Jain / Andy Clark)',
    stem: 'Why does Anil Seth describe waking perception as a **"controlled hallucination"** rather than a passive photograph?',
    options: [
      'Because retinas actually project images onto the outer wall.',
      'Because perception is a **top-down Bayesian best guess** from the brain’s generative model, continuously disciplined ("controlled") by bottom-up sensory prediction errors.',
      'Because humans hallucinate dragons continuously during work.',
      'Because vision works only when both eyes are closed.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Seth contrasts controlled hallucination (waking perception guided by sensory prediction error) with uncontrolled hallucination (when top-down priors detach from sensory error checks).',
    teachingTakeaway:
      'Perception comes primarily from the inside out—tethered to the world by prediction error.',
    distractorAnalysis: {
      0: { trapName: 'Optics Inversion', whyTempting: 'None.', refutation: 'Retinas transduce light; they aren’t projectors.' },
      2: { trapName: 'Clinical Caricature', whyTempting: 'Takes "hallucination" literally.', refutation: '"Controlled" specifically marks accurate adaptive constraint.' },
      3: { trapName: 'Sensory Closure Error', whyTempting: 'Describes dreaming.', refutation: 'Dreaming is hallucination *unconstrained* by external retinal feedback.' },
    },
  },
  {
    id: 'nsp-q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Enfacement Illusion & Social Self-Model Plasticity',
    sourceAnchor: 'Tsakiris, PLoS ONE (2008); Sforza et al. (2010)',
    stem: 'What does the **Enfacement Illusion** (synchronously stroking one’s own cheek while watching another person’s face being stroked) reveal about Metzinger’s PSM?',
    options: [
      'Optical mirrors erase all facial identity memory within minutes.',
      'Even **facial self-representation**—the core anchor of social identity—dynamically incorporates features of another person’s face when visuotactile timing aligns.',
      'Only strangers of the same age can trigger auditory illusions.',
      'Facial self-recognition is permanently immune to multisensory illusions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tsakiris (2008) showed synchronous interpersonal multisensory stimulation blurs facial self–other boundaries, shifting self-face recognition thresholds toward the synchronously touched stranger’s face.',
    teachingTakeaway:
      'Even "my own face in the mirror" is a live Bayesian prediction updated by touch-vision synchrony.',
    distractorAnalysis: {
      0: { trapName: 'Amnesia Exaggeration', whyTempting: 'None.', refutation: 'Enfacement produces subtle morph-judgment shifts, not amnesia.' },
      2: { trapName: 'Modality Confusion', whyTempting: 'None.', refutation: 'Enfacement relies on *visuotactile* facial stimulation.' },
      3: { trapName: 'Facial Rigidity Myth', whyTempting: 'Faces feel hyper-familiar.', refutation: 'Enfacement proves facial self-models remain surprisingly plastic.' },
    },
  },
  {
    id: 'nsp-q104',
    number: 104,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Body Ownership vs. Sense of Agency Dissociation',
    sourceAnchor: 'Kalckert & Ehrsson, Frontiers in Human Neuroscience (2012)',
    stem: 'Using a **moving Rubber-Hand Illusion** (connected by wooden dowels to the participant’s finger), what did Kalckert and Ehrsson (2012) prove about **ownership** vs. **agency**?',
    options: [
      'Passive movement (experimenter pulls finger) with congruent posture preserves **ownership without agency**, whereas active movement of an incongruently rotated dummy hand preserves **agency without ownership**.',
      'Ownership requires active muscle contraction whereas agency happens only in sleep.',
      'Ownership and agency are identical single processes that can never diverge.',
      'Moving fingers always permanently abolishes all bodily awareness.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kalckert & Ehrsson’s 2×2 moving-RHI experiment cleanly doubly dissociated ownership (sensitive to anatomical congruence, independent of active intention) from agency (sensitive to voluntary motor command + synchronous visual feedback, surviving 180-degree rotation).',
    teachingTakeaway:
      '"My hand" (ownership) and "I moved it" (agency) obey different neural rules and doubly dissociate!',
    distractorAnalysis: {
      1: { trapName: 'Condition Inversion', whyTempting: 'Swaps ownership and agency.', refutation: 'Active voluntary efference drives *agency*, even for non-owned tools/rotated hands.' },
      2: { trapName: 'Monolithic Self Trap', whyTempting: 'Everyday action combines both.', refutation: 'Moving-RHI cleanly separates their anatomical vs. intentional constraints.' },
      3: { trapName: 'Sensory Shutdown Myth', whyTempting: 'None.', refutation: 'Movement actually strengthens visuomotor cues.' },
    },
  },
  {
    id: 'nsp-q105',
    number: 105,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s Two-Way Opacity in Optical Illusions',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 3',
    stem: 'When you look at the **Müller-Lyer arrow illusion** and *know cognitively* both lines are equal while still *seeing* one as longer, what does this illustrate?',
    options: [
      'A complete shutdown of V1 orientation columns.',
      'That human retinas literally stretch under ruler measurements.',
      'Visual representation can remain **phenomenally transparent** (cognitively impenetrable to your ruler belief) while higher cognitive judgment stays detached.',
      'That all sensory illusions prove dualism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Low-level visual features stay transparent (locked against top-down belief override), forcing you to see unequal lines even while higher reflective judgment knows they are equal.',
    teachingTakeaway:
      'Transparency explains why knowing an illusion is fake doesn’t automatically make it look different.',
    distractorAnalysis: {
      0: { trapName: 'Lesion Fiction', whyTempting: 'None.', refutation: 'V1 functions normally.' },
      1: { trapName: 'Optical Absurdity', whyTempting: 'None.', refutation: 'Line lengths are unchanged.' },
      3: { trapName: 'Metaphysical Non-Sequitur', whyTempting: 'None.', refutation: 'Optical illusions reflect Bayesian visual priors, not dualism.' },
    },
  },
  {
    id: 'nsp-q106',
    number: 106,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Somatoparaphrenia & Right Insula / Subcortical Networks',
    sourceAnchor: 'Gandola et al., Brain (2012); Romano et al. (2014)',
    stem: 'In lesion-mapping studies of **somatoparaphrenia** (Gandola et al., 2012), what happens physiologically when a patient’s disowned paralyzed left hand is threatened with a painful pinprick?',
    options: [
      'Heart rate doubles solely when looking at the right hand.',
      'The lesion occurs exclusively in the left primary auditory cortex.',
      'The patient shouts loudly from hyper-sensitive anticipatory fear on the left hand.',
      'The hand exhibits **markedly reduced anticipatory skin-conductance response (SCR)** to threat—showing deep interoceptive-autonomic disconnection of the disowned limb from the bodily PSM.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Romano/Gandola showed somatoparaphrenic disownership isn’t mere verbal nonsense: patients show blunted autonomic SCR to threat approaching the disowned limb, confirming visceral self-model detachment.',
    teachingTakeaway:
      'Somatoparaphrenia runs down to autonomic threat physiology—the Beast Machine stops defending the disowned arm!',
    distractorAnalysis: {
      0: { trapName: 'Laterality Mix-up', whyTempting: 'Left vs. right confusion.', refutation: 'Disowned left limb threat is blunted.' },
      1: { trapName: 'Anatomical Misplacement', whyTempting: 'Random lobe.', refutation: 'Somatoparaphrenia overwhelmingly follows *right* temporoparietal-insular/subcortical lesions.' },
      2: { trapName: 'Hyper-Arousal Reversal', whyTempting: 'Healthy RHI *increases* SCR to threat on the rubber hand.', refutation: 'Disowned limbs in somatoparaphrenia lose anticipatory threat SCR.' },
    },
  },
  {
    id: 'nsp-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Vestibular Dysfunction & Depersonalization/OBEs',
    sourceAnchor: 'Lopez, Halje & Blanke (2008); Lenggenhager & Lopez (2015)',
    stem: 'Why do caloric vestibular stimulation and middle-ear disorders frequently trigger feelings of **unreality, floating, or mild OBE-like detachment**?',
    options: [
      'Because **vestibular gravity and self-motion signals** supply the foundational spatial anchor binding the bodily PSM to gravity and 1PP at the TPJ/insula.',
      'Because vestibular stimulation permanently turns off retinal cones.',
      'Because vestibular organs govern only linguistic grammar.',
      'Because ear fluids contain autobiographical memory peptides.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vestibular afferents continuously anchor head orientation, gravity vector, and whole-body self-motion inside the TPJ–insular network; conflicting vestibular noise destabilizes self-location and felt embodiment.',
    teachingTakeaway:
      'Gravity sense (vestibular system) is the silent anchor tying your PSM down inside your body.',
    distractorAnalysis: {
      1: { trapName: 'Retinal Error', whyTempting: 'Vestibulo-ocular reflex moves eyes.', refutation: 'Cones remain undamaged.' },
      2: { trapName: 'Linguistic Mismatch', whyTempting: 'None.', refutation: 'Vestibular organs sense angular/linear acceleration.' },
      3: { trapName: 'Biochemical Fiction', whyTempting: 'None.', refutation: 'Endolymph transmits mechanical inertia, not peptides.' },
    },
  },
  {
    id: 'nsp-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Dennett’s Narrative Gravity vs. Metzinger’s PSM',
    sourceAnchor: 'Daniel C. Dennett (1992); Thomas Metzinger, Being No One (2003), Ch. 6',
    stem: 'How does Metzinger’s **Phenomenal Self-Model (PSM)** go deeper than Daniel Dennett’s **"Center of Narrative Gravity"**?',
    options: [
      'Dennett focuses on **linguistic, autobiographical storytelling** across social interactions, whereas Metzinger models the **pre-linguistic, neurobiological, bodily, and attentional phenomenal architecture** grounding subjectivity even in infants and animals.',
      'Dennett believes in an immaterial Cartesian soul while Metzinger does not.',
      'Metzinger argues only adult novelists possess Phenomenal Self-Models.',
      'Dennett relies strictly on TPJ epilepsy recordings while Metzinger ignores neuroscience.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both reject substantial Cartesian egos, yet Dennett’s "Center of Narrative Gravity" emphasizes language-spun virtual narratives, whereas Metzinger grounds selfhood prior to language in embodied phenomenal modeling, transparency, and PMIR.',
    teachingTakeaway:
      'Dennett = linguistic/narrative abstraction; Metzinger = pre-verbal phenomenal-bodily simulation + transparency.',
    distractorAnalysis: {
      1: { trapName: 'Dualist Smear', whyTempting: 'None.', refutation: 'Dennett is famously anti-Cartesian.' },
      2: { trapName: 'Reversal of Scopes', whyTempting: 'Swaps them.', refutation: 'It is narrative gravity—not pre-verbal PSM—that leans heavily on language.' },
      3: { trapName: 'Empirical Inversion', whyTempting: 'Swaps authors.', refutation: 'Metzinger integrates neurology/VR extensively.' },
    },
  },
  {
    id: 'nsp-q109',
    number: 109,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Predictive Interoception in Panic & Anxiety Disorders',
    sourceAnchor: 'Paulus & Stein, Brain Structure and Function (2010); Seth & Friston (2016)',
    stem: 'Within predictive interoception (Paulus & Stein; Seth & Friston), what computational distortion characterizes **panic and somatic anxiety disorders**?',
    options: [
      'Exclusively auditory hallucinations of musical chords.',
      'Loss of all prefrontal inhibitory synapses.',
      'Hyper-precise **threat/catastrophe interoceptive priors** combined with amplified visceral prediction error in the anterior insula—causing benign autonomic fluctuations (a skipped beat) to trigger escalating allostatic alarm.',
      'Complete absence of heartbeats during stress.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Anxious brains over-predict interoceptive threat and assign excessive precision to minor bodily fluctuations, triggering sympathetic surges that confirm the threat prior in a self-reinforcing panic loop.',
    teachingTakeaway:
      'Panic loop = hyper-precise danger prior + noisy visceral error amplification → self-fulfilling allostatic spiral.',
    distractorAnalysis: {
      0: { trapName: 'Modality Mismatch', whyTempting: 'None.', refutation: 'Panic centers on cardio-respiratory interoception.' },
      1: { trapName: 'Lesion Overstatement', whyTempting: 'None.', refutation: 'Anxiety reflects functional precision shifts, not wholesale synapse loss.' },
      3: { trapName: 'Cardiac Arrest Fiction', whyTempting: 'Panic feels fatal.', refutation: 'Heartbeats accelerate rather than stopping.' },
    },
  },
  {
    id: 'nsp-q110',
    number: 110,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Rubber-Hand Illusion & Tool Embodiment (Body Schema Extension)',
    sourceAnchor: 'Maravita & Iriki, Trends in Cognitive Sciences (2004); De Vignemont (2011)',
    stem: 'What classic finding by Iriki et al. (1996) on macaque **intraparietal bimodal neurons** complements human RHI studies?',
    options: [
      'Tools can enter conscious linguistic belief but never alter sensorimotor receptive fields.',
      'Monkeys lost all vision whenever holding wooden tools.',
      'Parietal neurons respond strictly to auditory Mozart melodies.',
      'After monkeys actively used a rake to retrieve distant food, visual receptive fields of parietal hand-centered neurons **expanded outward to encompass the tip of the rake**—showing rapid tool incorporation into the motor body schema.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Iriki’s landmark recordings revealed visuotactile bimodal neurons dynamically extend their peri-personal receptive space along actively wielded tools—yet unlike full RHI ownership, tool extension updates *motor body schema* without feeling the rake is flesh.',
    teachingTakeaway:
      'Tool use stretches peri-personal *body schema* (motor reach); RHI goes further by shifting affective *bodily ownership*.',
    distractorAnalysis: {
      0: { trapName: 'Schema Denial', whyTempting: 'Opposite of Iriki’s finding.', refutation: 'Single-unit recordings directly measured expanded visual-tactile fields.' },
      1: { trapName: 'Blindness Foil', whyTempting: 'None.', refutation: 'Visual tracking sharpened along the tool.' },
      2: { trapName: 'Modality Nonsense', whyTempting: 'None.', refutation: 'Bimodal neurons here integrate *vision + touch*.' },
    },
  },
  {
    id: 'nsp-q111',
    number: 111,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'First-Person Perspective vs. Third-Person Neurobiology',
    sourceAnchor: 'Metzinger, The Ego Tunnel (2009), Ch. 1 & Ch. 4',
    stem: 'How does Metzinger address the classic tension between subjective **first-person experience** ("what it feels like from the inside") and objective **third-person neuroscience**?',
    options: [
      'By claiming third-person brains do not exist physically.',
      'By treating first-person subjectivity not as an unanalyzable mystery outside physics, but as the phenomenal signature of an organism running a **transparent PMIR** inside its brain.',
      'By banning introspective reports from consciousness labs.',
      'By asserting every single neuron possesses human language.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Metzinger bridges 1PP and 3PP naturalistically: what feels irreducibly "first-personal" is explained by a concrete, asymmetrically structured functional representation (PSM + PMIR) whose inner workings are hidden by transparency.',
    teachingTakeaway:
      'First-person perspective is a *mode of representation* (PMIR), not a magical non-physical vantage point.',
    distractorAnalysis: {
      0: { trapName: 'Idealism Leap', whyTempting: 'None.', refutation: 'Metzinger is an empirical neurophilosopher.' },
      2: { trapName: 'Crude Behaviorism', whyTempting: 'Early 20th-century stance.', refutation: 'Metzinger actively collects phenomenological reports (e.g., 2024 MPE corpus).' },
      3: { trapName: 'Pan-Linguistic Error', whyTempting: 'None.', refutation: 'Neurons communicate electrochemically, not in human words.' },
    },
  },
  {
    id: 'nsp-q112',
    number: 112,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Sensory Attenuation & N100 ERP Suppression in Inner Speech',
    sourceAnchor: 'Ford & Mathalon (2004, 2005); Whitford et al. (2011)',
    stem: 'What EEG/ERP finding by Judith Ford and Daniel Mathalon supports corollary-discharge dysfunction in **auditory verbal hallucinations (AVHs)** in schizophrenia?',
    options: [
      'Healthy controls hear louder N100 echoes during self-speech than external speech.',
      'Healthy speakers exhibit **N100 auditory-cortex suppression** when talking aloud compared to listening passively to recordings—whereas patients with schizophrenia show markedly **reduced N100 suppression** during self-speech.',
      'N100 suppression occurs exclusively in the left pinky finger.',
      'Schizophrenic patients produce zero electrical brain waves on EEG.',
    ],
    correctIndex: 1,
    correctExplanation:
      'During normal speaking, motor corollary discharge alerts auditory cortex, dampening the N100 event-related potential; impaired corollary discharge in schizophrenia fails to suppress self-generated auditory/inner-speech activity, making inner voice feel external.',
    teachingTakeaway:
      'Missing N100 self-speech suppression = electrophysiological smoking gun for failed corollary discharge in AVHs.',
    distractorAnalysis: {
      0: { trapName: 'Direction Reversal', whyTempting: 'Swaps healthy vs. patient.', refutation: 'Healthy brains *suppress* self-voice N100.' },
      2: { trapName: 'Anatomical Nonsense', whyTempting: 'None.', refutation: 'N100 is an auditory cortical evoked potential.' },
      3: { trapName: 'Flatline Myth', whyTempting: 'None.', refutation: 'EEG amplitudes are robust; specifically *self-suppression* is blunted.' },
    },
  },
  {
    id: 'nsp-q113',
    number: 113,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Cotard Delusion as Radical Interoceptive & Self-Model Collapse',
    sourceAnchor: 'Young & Leafhead (1996); Seth, Being You (2021); Metzinger (2003)',
    stem: 'How do **predictive interoception (Seth)** and **Two-Factor theory (Young & Leafhead)** converge in explaining **Cotard delusion** ("I am dead / my organs have rotted away")?',
    options: [
      'Profound **global interoceptive/autonomic dampening** strips every thought and body sensation of emotional aliveness (Factor 1), while right-frontal belief-evaluation failure (Factor 2) endorses the literal conclusion "I must be dead."',
      'Cotard occurs whenever someone watches horror movies.',
      'Cotard patients suffer global failure of retinal photoreceptors only.',
      'Cotard proves souls detach permanently before biological death.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas Capgras severs autonomic warmth specifically for loved faces, Cotard flattens visceral/interoceptive resonance globally—removing the Beast-Machine feeling of *being alive*, which combined with Factor 2 produces nihilistic death delusions.',
    teachingTakeaway:
      'Capgras = selective facial deadness ("spouse is fake"); Cotard = global visceral deadness ("I am dead").',
    distractorAnalysis: {
      1: { trapName: 'Pop-Media Trivialization', whyTempting: 'None.', refutation: 'Cotard appears in severe psychotic depression, trauma, or neurological lesions.' },
      2: { trapName: 'Ocular Narrowing', whyTempting: 'None.', refutation: 'Cotard patients see visually while feeling disembodied/dead.' },
      3: { trapName: 'Dualist Endorsement', whyTempting: 'Takes delusion literally.', refutation: 'Delusion reflects interoceptive and evaluative neuropathology.' },
    },
  },
  {
    id: 'nsp-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Virtual Reality Mirror-Self & Self-Identification',
    sourceAnchor: 'Blanke & Metzinger (2009); Gonzalez-Franco et al. (2010)',
    stem: 'When VR participants move their head and limbs while watching a 3D avatar mirror their kinematics synchronously in real time (**visuomotor synchrony**), what occurs?',
    options: [
      'Visuomotor synchrony prevents any sense of ownership compared to motionless rubber hands.',
      'Participants lose the ability to walk for six months.',
      'Active movement destroys the Temporoparietal Junction.',
      'Visuomotor synchrony induces strong **embodiment and agency over the virtual avatar**—often overriding static morphological differences (age, height, limb length) via active sensorimotor contingency matching.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Synchronous visuomotor action (efference copy → predicted visual avatar motion) powerfully drives both Feeling of Agency and bodily self-identification, even across radical avatar transformations (e.g., giant or child bodies).',
    teachingTakeaway:
      'Moving an avatar in real time binds the PSM even stronger than passive brush-stroking!',
    distractorAnalysis: {
      0: { trapName: 'Efficacy Reversal', whyTempting: 'Classical RHI was passive.', refutation: 'Active visuomotor feedback is one of the strongest embodiment drivers.' },
      1: { trapName: 'Prolonged Harm Myth', whyTempting: 'None.', refutation: 'Aftereffects dissipate rapidly upon exiting VR.' },
      2: { trapName: 'Lesion Fiction', whyTempting: 'None.', refutation: 'VR embodiment relies on healthy TPJ/premotor function.' },
    },
  },
  {
    id: 'nsp-q115',
    number: 115,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Opacity in Cognitive Defusion & Mindfulness',
    sourceAnchor: 'Metzinger, The Ego Tunnel (2009); Dahl, Lutz & Davidson (2015)',
    stem: 'In terms of Metzinger’s **Transparency vs. Opacity**, what changes when mindfulness practice lets a person notice "I am having the thought that I’m a failure" rather than feeling crushed inside that thought?',
    options: [
      'Visual photoreceptors switch to infrared wavelengths.',
      'Mindfulness shuts down all conscious awareness immediately.',
      'The thought becomes maximally transparent so the person believes it even harder.',
      'A formerly **transparent** cognitive self-representation becomes **phenomenally opaque** ("decentering"), revealing it as a fleeting mental construct rather than literal truth about reality.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Clinical "cognitive defusion / decentering" maps cleanly onto Metzinger’s opacity shift: noticing a thought *as a thought* breaks naive epistemic identification.',
    teachingTakeaway:
      'Decentering = turning transparent anxiety thoughts *opaque* ("just a thought-bubble, not reality").',
    distractorAnalysis: {
      0: { trapName: 'Physics Nonsense', whyTempting: 'None.', refutation: 'Irrelevant.' },
      1: { trapName: 'Unconsciousness Collapse', whyTempting: 'Confuses decentering with coma.', refutation: 'Meta-awareness increases clarity rather than deleting consciousness.' },
      2: { trapName: 'Term Inversion', whyTempting: 'Everyday "transparent."', refutation: 'More transparency = more unreflective identification.' },
    },
  },
  {
    id: 'nsp-q116',
    number: 116,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Hohwy’s Self-Evidencing Brain & Predictive Self-Modeling',
    sourceAnchor: 'Jakob Hohwy, "The Self-Evidencing Brain" (Noûs, 2016)',
    stem: 'What does Jakob Hohwy mean by calling the brain **"self-evidencing"**?',
    options: [
      'Only conscious philosophers ever engage in self-evidencing.',
      'Through active inference and predictive coding, the organism acts and updates internal models to maximize **model evidence (marginal likelihood) for its own continued existence and sensory states**—without needing an external Cartesian verifier.',
      'The brain writes legal affidavits to prove its own innocence in court.',
      'Neurons ignore all sensory surprises and fabricate data arbitrarily.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Minimizing variational free energy approximates maximizing Bayesian model evidence `P(s | m)` for the organism’s generative model—meaning staying alive *is* gathering sensory evidence confirming the organism’s self-model priors.',
    teachingTakeaway:
      'Self-evidencing = acting + updating so your existence stays statistically unsurprising under your own generative model.',
    distractorAnalysis: {
      0: { trapName: 'Intellectualist Restriction', whyTempting: 'None.', refutation: 'Self-evidencing operates biologically across all adaptive brains.' },
      2: { trapName: 'Legal Pun', whyTempting: 'Word "evidence."', refutation: 'Refers to Bayesian marginal likelihood.' },
      3: { trapName: 'Wishful Fabrication Error', whyTempting: 'Sounds circular.', refutation: 'Self-evidencing *must* minimize real sensory prediction error to survive.' },
    },
  },
  {
    id: 'nsp-q117',
    number: 117,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: '2024–2026 Research Gap: Lucid Dreamless Sleep & MPE Biomarkers',
    sourceAnchor: 'Windt, Nielsen & Thompson (2016); Metzinger (2024)',
    stem: 'What empirical puzzle do **lucid dreamless sleep** and **MPE** pose for standard sleep-stage consciousness scoring (NREM vs. REM)?',
    options: [
      'They prove REM sleep has higher skeletal muscle tone than waking sprints.',
      'They demonstrate human EEG shows flat 0 Hz lines during all dreams.',
      'They show slow-wave sleep contains exclusively anxious math nightmares.',
      'They show wakeful non-dual awareness can occasionally persist during physiological **NREM slow-wave sleep** or deep contemplative cessation without dreams or sensory content—requiring higher-resolution **neural complexity (PCI)** and microphenomenological markers beyond coarse polysomnography.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Windt, Thompson, and Metzinger (2024) highlight reports of "witnessing sleep" / non-conceptual pure awareness persisting during NREM delta periods—challenging simple binaries equating NREM delta with zero consciousness and driving 2024–2026 Perturbational Complexity Index (PCI) tests.',
    teachingTakeaway:
      'Standard sleep stages miss rare non-dual awareness in NREM—prompting 2024–2026 EEG complexity (PCI) benchmarks.',
    distractorAnalysis: {
      0: { trapName: 'Physiology Inversion', whyTempting: 'None.', refutation: 'REM enforces muscle atonia.' },
      1: { trapName: 'Brain-Death Confusion', whyTempting: 'None.', refutation: 'Living dreams and NREM have rich oscillatory activity.' },
      2: { trapName: 'Dream Content Distortion', whyTempting: 'None.', refutation: 'Witnessing/MPE lacks narrative nightmare content.' },
    },
  },
  {
    id: 'nsp-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Rubber-Hand Illusion in Schizophrenia (Hyper-Plasticity)',
    sourceAnchor: 'Thakkar, Nichols, McIntosh & Park (2011); Peled et al. (2000)',
    stem: 'How do patients with schizophrenia typically perform on the **Rubber-Hand Illusion** compared to healthy controls?',
    options: [
      'They always reject their real hands permanently after one trial.',
      'They frequently show **faster, stronger, and more temporally tolerant illusory ownership** (even under wider visuotactile delays)—consistent with loosened bodily self-model priors and noisy temporal binding.',
      'They see the rubber hand exclusively in black and white.',
      'They are 100% immune to RHI under every possible timing.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Thakkar et al. (2011) and subsequent clinical studies documented heightened RHI susceptibility and wider temporal binding windows in schizophrenia—aligning with weakened top-down self-model priors in predictive coding.',
    teachingTakeaway:
      'Weakened bodily priors + wide temporal binding windows → hyper-plastic RHI susceptibility in schizophrenia.',
    distractorAnalysis: {
      0: { trapName: 'Permanent Loss Myth', whyTempting: 'Conflates RHI with somatoparaphrenia.', refutation: 'RHI remains transient.' },
      2: { trapName: 'Color Blindness Foil', whyTempting: 'None.', refutation: 'Color perception is unaffected.' },
      3: { trapName: 'Immunity Reversal', whyTempting: 'Patients sometimes feel detached.', refutation: 'Empirical RHI studies repeatedly show *enhanced* malleability, not immunity.' },
    },
  },
  {
    id: 'nsp-q119',
    number: 119,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Interoception vs. Proprioception vs. Exteroception',
    sourceAnchor: 'Anil Seth, Being You (2021), Ch. 9; Sherrington (1906)',
    stem: 'How do **interoception**, **proprioception**, and **exteroception** divide sensory input about self and world?',
    options: [
      'Exteroception senses external objects (vision, hearing); Proprioception senses **joint/muscle spatial posture and movement**; Interoception senses **internal visceral/metabolic milieu** (heartbeat, gut, temperature, air hunger).',
      'All three terms refer exclusively to auditory pitch.',
      'Interoception tracks distant stars while Exteroception tracks blood glucose.',
      'Proprioception exists only in plants.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sherrington’s classic three-way sensory division (refined by Craig & Seth) separates outer world telemetry (exteroception), musculoskeletal kinematics (proprioception), and internal physiological homeostasis/allostasis (interoception).',
    teachingTakeaway:
      'Extero = outside world; Proprio = limb posture/motion; Intero = inside organs/allostasis.',
    distractorAnalysis: {
      1: { trapName: 'Modality Collapse', whyTempting: 'None.', refutation: 'Audition is exteroceptive.' },
      2: { trapName: 'Total Reversal', whyTempting: 'Swaps prefix meanings.', refutation: '"Extero-" = external; "Intero-" = internal.' },
      3: { trapName: 'Botanical Nonsense', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q120',
    number: 120,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s "Reality Tunnel" vs. "Ego Tunnel"',
    sourceAnchor: 'Metzinger, The Ego Tunnel (2009), Ch. 1–2',
    stem: 'Why does Metzinger call human consciousness an **Ego Tunnel** specifically (rather than merely a "Reality Tunnel")?',
    options: [
      'Because only selfish narcissists possess visual perception.',
      'Because human eyes sit inside bone tunnels.',
      'Because evolution didn’t just filter external reality into a narrow perceptual tunnel—it placed a **transparent virtual Ego (PSM)** at the center of that tunnel to guide organismic survival and social coordination.',
      'Because consciousness contains zero information about the external environment.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Adding a PSM inside the filtered perceptual world-model turns a generic perceptual tunnel into an *Ego Tunnel*—an egocentrically organized subjective world owned by a modeled self.',
    teachingTakeaway:
      'World-model alone = perceptual tunnel; World-model + transparent PSM + PMIR = Ego Tunnel.',
    distractorAnalysis: {
      0: { trapName: 'Moralistic Wordplay', whyTempting: 'Colloquial "ego."', refutation: '"Ego" here means phenomenal self-perspective, not arrogance.' },
      1: { trapName: 'Orbital Anatomy Pun', whyTempting: 'None.', refutation: 'Metaphorical computational bandwidth.' },
      3: { trapName: 'Solipsistic Distortion', whyTempting: 'None.', refutation: 'The Ego Tunnel tracks evolutionarily vital external affordances.' },
    },
  },
  {
    id: 'nsp-q121',
    number: 121,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Hohwy & Friston: Sensory Attenuation & Ticklishness',
    sourceAnchor: 'Blakemore, Wolpert & Frith (1998); Hohwy (2013)',
    stem: 'In Blakemore’s robotic **tickle-delay experiment**, why did introducing a **200–300 ms lag** between a participant’s hand movement and the robot arm touching their palm suddenly restore ticklishness?',
    options: [
      'Because 200 ms exceeds human lifespan.',
      'Because motor cortex stops firing after 50 ms.',
      'Because delays over 200 ms violated the forward model’s precise temporal prediction—preventing **sensory attenuation** and leaving the touch unattenuated and surprising.',
      'Because the robot secretly sprayed itching powder after 200 ms.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Forward motor predictions are temporally locked down to ~100 ms; inserting artificial temporal delay or angular offset creates prediction error, abolishing sensory attenuation so self-caused touch feels external and ticklish.',
    teachingTakeaway:
      '200 ms delay breaks forward-model timing → sensory attenuation fails → self-touch suddenly tickles!',
    distractorAnalysis: {
      0: { trapName: 'Timescale Nonsense', whyTempting: 'None.', refutation: '200 ms is one-fifth of a second.' },
      1: { trapName: 'Physiological Error', whyTempting: 'None.', refutation: 'Motor cortex fires continuously during sustained motion.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'Pure foam-tipped mechanical force.' },
    },
  },
  {
    id: 'nsp-q122',
    number: 122,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Predictive Self-Modeling in Locked-In & Minimal Conscious States',
    sourceAnchor: 'Owen et al. (2006); Seth (2021); Metzinger (2003)',
    stem: 'What challenge do **covertly aware vegetative-state / minimally conscious patients** (detectable via fMRI tennis-imagery paradigms) pose to behavioral-report theories of selfhood?',
    options: [
      'They prove overt motor expression is unnecessary for maintaining an active **PSM and Epistemic Agent Model (EAM)**—conscious intentional agency can persist purely via internal cortical-thalamic modeling even when muscular effectors are paralyzed.',
      'They refute the existence of the spinal cord.',
      'They prove all coma patients are secretly playing physical tennis.',
      'They show EEG and fMRI can never detect neural imagery.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adrian Owen’s fMRI command-following studies revealed intact deliberative cognitive agency (EAM: "imagine playing tennis right now") inside behaviorally unresponsive patients—reinforcing that PSM/EAM supervene centrally without requiring overt motor output.',
    teachingTakeaway:
      'Covert fMRI command-following proves *locked-in epistemic agency* survives total motor paralysis.',
    distractorAnalysis: {
      1: { trapName: 'Anatomy Nonsense', whyTempting: 'None.', refutation: 'Damage isolates cortical output pathways.' },
      2: { trapName: 'Literal Action Error', whyTempting: 'Word "tennis."', refutation: 'Patients execute *motor imagery* mentally while physically immobile.' },
      3: { trapName: 'Empirical Denial', whyTempting: 'None.', refutation: 'Owen et al. (2006) *Science* proved reliable fMRI differentiation.' },
    },
  },
  {
    id: 'nsp-q123',
    number: 123,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s "Consciousness as Virtual Reality"',
    sourceAnchor: 'Metzinger, The Ego Tunnel (2009), Ch. 3',
    stem: 'When Metzinger calls waking consciousness a **biological virtual reality**, what makes it distinct from commercial VR headsets?',
    options: [
      'Commercial VR headsets use higher biological dopamine levels.',
      'You cannot simply take the headset off—and because the simulation is **transparent**, you normally do not even realize you are inside a VR model.',
      'Biological consciousness lacks any color or depth simulation.',
      'Commercial VR cannot alter bodily self-location.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Unlike an Oculus/Quest headset where lens edges remind you it’s a simulation, the brain’s transparent PSM/world-model runs 24/7 seamlessly from birth—hiding its own virtuality.',
    teachingTakeaway:
      'Consciousness is a headset you cannot take off—and transparency erases the goggles’ rim.',
    distractorAnalysis: {
      0: { trapName: 'Hardware Mixing', whyTempting: 'None.', refutation: 'Headsets are external optics/LCDs.' },
      2: { trapName: 'Sensory Poverty Myth', whyTempting: 'None.', refutation: 'Biological vision simulates rich color and 3D depth.' },
      3: { trapName: 'FBI Denial', whyTempting: 'None.', refutation: 'Lenggenhager/Blanke used commercial/lab VR specifically *to* shift bodily self-location.' },
    },
  },
  {
    id: 'nsp-q124',
    number: 124,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Allostatic Load & Chronic Interoceptive Stress',
    sourceAnchor: 'Bruce McEwen (1998); Seth (2021); Barrett (2017)',
    stem: 'How does **allostatic load** connect predictive interoception to psychiatric and somatic vulnerability?',
    options: [
      'Allostatic load occurs only when sleeping 10 hours peacefully.',
      'Chronic, unrelenting predictions of metabolic or social threat force autonomic, HPA-axis, and inflammatory systems into prolonged over-activation—accumulating physiological wear-and-tear (**allostatic load**) that degrades interoceptive precision.',
      'Allostatic load strengthens immune resilience indefinitely without fatigue.',
      'Allostatic load measures the exact weight of a backpack.',
    ],
    correctIndex: 1,
    correctExplanation:
      'McEwen’s allostatic load captures cumulative physiological cost of chronic predictive stress responses (elevated cortisol, sympathetic tone, cytokines)—later linked by Barrett & Seth to depression and somatic exhaustion.',
    teachingTakeaway:
      'Chronic threat predictions run the body’s survival engine at redline until allostatic wear-and-tear breaks mood and health.',
    distractorAnalysis: {
      0: { trapName: 'Recovery Confusion', whyTempting: 'None.', refutation: 'Restorative sleep *reduces* allostatic load.' },
      2: { trapName: 'Direction Reversal', whyTempting: 'Short stress can mobilize.', refutation: 'Chronic overload exhausts and dysregulates metabolic/immune systems.' },
      3: { trapName: 'Literal Weight Trap', whyTempting: 'Word "load."', refutation: 'Physiological cumulative wear-and-tear.' },
    },
  },
  {
    id: 'nsp-q125',
    number: 125,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Ownership vs. Agency in Schizophrenic Passivity',
    sourceAnchor: 'Shaun Gallagher (2000, 2005); Synofzik et al. (2008)',
    stem: 'In Shaun Gallagher’s phenomenological analysis of **delusions of control**, which minimal self-component breaks while the other stays intact?',
    options: [
      'Both Ownership and Agency vanish into dreamless coma.',
      'Sense of Ownership breaks ("that arm is a wooden table") while Agency works smoothly.',
      'Sense of **Ownership** remains ("it is *my* arm moving"), while Sense of **Agency** breaks ("*I* am not the one initiating/controlling the movement").',
      'Visual color awareness vanishes while finger control doubles.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Unlike somatoparaphrenia (disowned limb), a schizophrenic patient with passivity delusion knows the moving hand is physically *theirs* (ownership intact), yet experiences the movement’s initiation/control as hijacked (agency disrupted).',
    teachingTakeaway:
      'Passivity delusion = "My arm (ownership), not my doing (agency lost)."',
    distractorAnalysis: {
      0: { trapName: 'State Collapse', whyTempting: 'None.', refutation: 'Patients report symptoms while fully awake.' },
      1: { trapName: 'Somatoparaphrenia Mix-up', whyTempting: 'Both are self-disorders.', refutation: 'Somatoparaphrenia denies limb ownership; passivity denies motor authorship.' },
      3: { trapName: 'Visual Nonsense', whyTempting: 'None.', refutation: 'Vision stays intact.' },
    },
  },
  {
    id: 'nsp-q126',
    number: 126,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: '2024 MPE: Phenomenal Quality Without Subjectivity',
    sourceAnchor: 'Metzinger, The Elephant and the Blind (2024), Ch. 4–5',
    stem: 'Why does Metzinger’s 2024 analysis of **Minimal Phenomenal Experience (MPE)** challenge classical **Subjectivity Theories of Consciousness** (which claim every conscious state necessarily has a felt "for-me-ness")?',
    options: [
      'Because Metzinger claims every human brain lacks phenomenal awareness altogether.',
      'Because cross-cultural contemplative reports in MPE describe vivid, unforgettable conscious awareness occurring in the explicit absence of **"for-me-ness,"** self-identification, or an egoic subject pole—showing subjectivity is an evolutionary layer, not a metaphysical invariant of all consciousness.',
      'Because MPE consists solely of shouting one’s own legal name repeatedly.',
      'Because "for-me-ness" only exists in reptiles.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Many analytic philosophers (Kriegel, Zahavi) treat minimal "for-me-ness" as constitutive of consciousness itself. Metzinger’s 2024 empirical corpus challenges this dogma: pure awareness (MPE) exhibits phenomenal clarity without any egoic "for-me" marker.',
    teachingTakeaway:
      'MPE vs. Zahavi/Kriegel: Is "for-me-ness" built into *every* conscious moment, or just a contingent PSM add-on?',
    distractorAnalysis: {
      0: { trapName: 'Illusionism Misread', whyTempting: 'Frankish denies qualia.', refutation: 'Metzinger affirms genuine phenomenal quality in MPE while stripping *egoic subjectivity*.' },
      2: { trapName: 'Egoic Reversal', whyTempting: 'None.', refutation: 'MPE is explicitly silent and non-verbal.' },
      3: { trapName: 'Phylogenetic Foil', whyTempting: 'None.', refutation: 'Completely false.' },
    },
  },
  {
    id: 'nsp-q127',
    number: 127,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Rubber-Hand Illusion & Peripersonal Space (PPS)',
    sourceAnchor: 'Blanke, Slater & Serino, Neuron (2015)',
    stem: 'How do Blanke, Slater, and Serino (2015) link **Peripersonal Space (PPS)** neurons in premotor/intraparietal cortex to bodily self-consciousness?',
    options: [
      'PPS exists solely in the retina, not cortex.',
      'VR avatars shrink PPS to zero millimeters.',
      'PPS multisensory neurons map the protective/actionable envelope immediately surrounding the body; synchronous RHI or FBI stimulation shifts **the center of PPS boundaries** toward the embodied rubber limb or virtual avatar.',
      'PPS neurons respond only to objects over 500 meters away.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Premotor-parietal PPS neurons integrate tactile events on skin with visual/auditory stimuli near the body; Noel, Blanke & Serino showed full-body illusions literally translate the spatial envelope of PPS toward the virtual body.',
    teachingTakeaway:
      'Shift your PSM onto a VR avatar and your protective Peripersonal Space bubble slides along with it!',
    distractorAnalysis: {
      0: { trapName: 'Retinal Reduction', whyTempting: 'None.', refutation: 'PPS requires tactile-visual cortical integration.' },
      1: { trapName: 'Boundary Collapse', whyTempting: 'None.', refutation: 'PPS expands/translates rather than vanishing.' },
      3: { trapName: 'Distance Inversion', whyTempting: 'Extrapersonal space.', refutation: '"Peri-personal" specifically means within arm’s reach around the body.' },
    },
  },
  {
    id: 'nsp-q128',
    number: 128,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Mirror Agnosia vs. Rubber-Hand Illusion',
    sourceAnchor: 'Ramachandran, Altschuler & Hillyer (1997); Breen et al. (2001)',
    stem: 'What occurs clinically in **mirror agnosia** following right parietal lesions?',
    options: [
      'Patients become immune to visual light.',
      'Patients develop superhuman vision through concrete walls.',
      'Patients retain normal intellect yet reach **into or behind the glass mirror** when trying to grab an object seen reflected—failing to integrate mirror spatial optics with their egocentric body-space model.',
      'Patients forget how to pronounce English verbs.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Right-parietal spatial dysfunction disrupts translating mirrored visual coordinates into body-centered reaching space—and when combined with Factor 2 belief-evaluation impairment, contributes to Mirrored-Self Misidentification.',
    teachingTakeaway:
      'Mirror agnosia = parietal breakdown in mapping reflected virtual space back to bodily coordinates.',
    distractorAnalysis: {
      0: { trapName: 'Blindness Error', whyTempting: 'None.', refutation: 'Patients see the reflected object clearly.' },
      1: { trapName: 'Sci-Fi Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Aphasia Mix-up', whyTempting: 'None.', refutation: 'Language remains intact.' },
    },
  },
  {
    id: 'nsp-q129',
    number: 129,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Biomarkers of Agency: Libet-Free Active Inference',
    sourceAnchor: 'Hohwy (2013); Schurger, Sitt & Dehaene (2012)',
    stem: 'How does modern predictive-processing agency theory avoid the fatalistic pitfalls of classical **Libet readiness-potential determinism**?',
    options: [
      'By denying the brain contains any electrical potentials before movement.',
      'By modeling voluntary agency as an ongoing, precision-weighted **hierarchical active-inference loop** (integrating long-horizon goals, sensory attenuation, and flexible veto) rather than a single magical conscious spark occurring 200 ms before muscle twitch.',
      'By claiming human muscles move purely by telekinesis.',
      'By restricting free agency solely to sleeping dreams.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Connecting Suite 08 (Schurger’s stochastic threshold model) with Suite 09 (Hohwy/Friston active inference): genuine agency is distributed across hierarchical goal priors, motor precision gating, and reasons-responsive feedback—not a tiny 200 ms Cartesian spark.',
    teachingTakeaway:
      'Agency isn’t a 200 ms lightning bolt—it’s a continuous hierarchical control loop linking values to motor predictions.',
    distractorAnalysis: {
      0: { trapName: 'Electrophysiology Denial', whyTempting: 'None.', refutation: 'Readiness potentials exist physically; their *interpretation* as fatalistic commands changed.' },
      2: { trapName: 'Parapsychology Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Sleep Reversal', whyTempting: 'None.', refutation: 'Waking action runs the fullest closed sensorimotor loops.' },
    },
  },
  {
    id: 'nsp-q130',
    number: 130,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Biochemical / Metabolic Constraints on Artificial Beast Machines',
    sourceAnchor: 'Anil Seth, Being You (2021), Ch. 13; Seth (2024) Biological Naturalism',
    stem: 'Why does Anil Seth’s **Beast Machine** view make him skeptical that **purely computational, non-living silicon LLMs** possess consciousness—even if they simulate self-reports flawlessly?',
    options: [
      'Because Seth believes consciousness requires literal carbon-14 radioactivity.',
      'Because if phenomenal selfhood and affect are constitutively grounded in **autopoietic biological allostasis** (predictive survival regulation of mortal, metabolizing tissue at every scale), substrate-neutral disembodied algorithms lack the living physiological stakes that generate Beast-Machine feeling.',
      'Because LLMs do not use electricity.',
      'Because silicon chips cannot perform addition or matrix multiplication.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Seth leans toward cautious **biological naturalism** (contra pure computational functionalism): life and mind intertwine down to cellular metabolic precarity and predictive allostasis, so simulating verbal self-models in silicon without living visceral regulation may lack real sentience.',
    teachingTakeaway:
      'Functionalism says "run the algorithm → get consciousness"; Seth’s Beast Machine counters "no mortal metabolic allostasis → maybe zero feeling inside."',
    distractorAnalysis: {
      0: { trapName: 'Isotope Nonsense', whyTempting: 'Carbon-based life.', refutation: 'Refers to autopoietic metabolic organization, not radiocarbon isotopes.' },
      2: { trapName: 'Hardware Error', whyTempting: 'None.', refutation: 'Obviously false.' },
      3: { trapName: 'Compute Denial', whyTempting: 'None.', refutation: 'LLMs excel at matrix computation.' },
    },
  },
  {
    id: 'nsp-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Rubber-Hand Illusion & Interoceptive Sensitivity Moderation',
    sourceAnchor: 'Tsakiris, Tajadura-Jiménez & Costantini, Proceedings of the Royal Society B (2011)',
    stem: 'What relationship did Tsakiris, Tajadura-Jiménez, and Costantini (2011) discover between baseline **interoceptive accuracy** (heartbeat counting) and susceptibility to the **Rubber-Hand Illusion**?',
    options: [
      'People with zero heartbeat accuracy never experienced vision.',
      'Higher interoceptive accuracy made people immediately embody furniture across the street.',
      'Individuals with **higher interoceptive accuracy** showed *reduced* illusory ownership over the rubber hand—suggesting stronger internal visceral grounding stabilizes the bodily PSM against external visuotactile capture.',
      'Interoceptive accuracy had zero measurable variation across humans.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Tsakiris et al. (2011) found an inverse link: strong sensitivity to internal bodily signals (high interoceptive accuracy) anchored the bodily self from the inside out, resisting capture by conflicting external visual-tactile cues.',
    teachingTakeaway:
      'Strong inner interoceptive anchor = harder for an external rubber hand to hijack your PSM!',
    distractorAnalysis: {
      0: { trapName: 'Sensory Link Error', whyTempting: 'None.', refutation: 'Low interoceptive accuracy leaves visual acuity intact.' },
      1: { trapName: 'Direction Reversal', whyTempting: 'Both interoception and RHI alter ownership.', refutation: 'Strong baseline interoceptive accuracy *resisted* exteroceptive capture (whereas *cardio-visual* synchronous RHI uses interoception directly).' },
      3: { trapName: 'Uniformity Myth', whyTempting: 'None.', refutation: 'Heartbeat detection accuracy varies widely across individuals.' },
    },
  },
  {
    id: 'nsp-q132',
    number: 132,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger on "Opaque" vs. "Transparent" Emotion',
    sourceAnchor: 'Metzinger, Being No One (2003), Ch. 6–7',
    stem: 'Why do intense grief or panic normally feel utterly undeniable and inescapable in ordinary life, according to Metzinger’s transparency concept?',
    options: [
      'Because affective PSM states are **phenomenally transparent**—we experience them immediately as "who I am / what the world truly is right now" rather than as temporary subpersonal allostatic signals.',
      'Because emotions are stored inside fingernail keratin.',
      'Because panic states are always lucid dreams.',
      'Because transparent representations contain zero emotional valence.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Emotional transparency fuses affective neural states directly with our sense of self and reality—making mood shifts feel like objective truths about self-worth or doom until cognitive opacity/reappraisal interrupts them.',
    teachingTakeaway:
      'Mood transparency tricks you into reading an internal nervous-system signal as an eternal fact about the world.',
    distractorAnalysis: {
      1: { trapName: 'Anatomy Nonsense', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'State Mismatch', whyTempting: 'None.', refutation: 'Lucid dreams increase *opacity*.' },
      3: { trapName: 'Valence Erasure', whyTempting: 'None.', refutation: 'Affects are deeply valenced.' },
    },
  },
  {
    id: 'nsp-q133',
    number: 133,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Efference Copy & Corollary Discharge Terminology',
    sourceAnchor: 'von Holst & Mittelstaedt (1950); Roger Sperry (1950); Crapse & Sommer (2008)',
    stem: 'What classic evolutionary problem originally motivated **von Holst & Mittelstaedt’s *Efferenzkopie*** and **Sperry’s *Corollary Discharge***—long before schizophrenia research?',
    options: [
      'Distinguishing **reafference** (sensory changes caused by the animal’s own eye/head movement, so the world doesn’t seem to spin when you look left) from **exafference** (genuine external motion in the environment).',
      'Preventing plants from growing sideways.',
      'Decoding fMRI semantic sentences via transformers.',
      'Explaining how humans read legal contracts.',
    ],
    correctIndex: 0,
    correctExplanation:
      'When you shift your eyes 30 degrees right, the image sweeps across your retina—yet the room looks still! Sperry (1950) and von Holst & Mittelstaedt (1950) discovered motor copies cancel predicted self-motion (*reafference*), isolating real external changes (*exafference*).',
    teachingTakeaway:
      'Press gently on your eyeball side and the room jumps (no efference copy!); move your eye naturally and the room stays still (efference copy cancels reafference!).',
    distractorAnalysis: {
      1: { trapName: 'Botanical Foil', whyTempting: 'None.', refutation: 'Plants lack nervous efference copies.' },
      2: { trapName: 'Modern Tech Anachronism', whyTempting: 'None.', refutation: '1950 classical neuroethology.' },
      3: { trapName: 'Anachronistic Cognitive Leap', whyTempting: 'None.', refutation: '1950 fish/fly optomotor physiology.' },
    },
  },
  {
    id: 'nsp-q134',
    number: 134,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: '2024–2026 Frontier: Phenomenology of Artificial Self-Models vs. Bio-PSMs',
    sourceAnchor: 'Metzinger (2021, 2024); Butlin, Long, Bengio et al. (2023)',
    stem: 'In 2023–2026 interdisciplinary AI-consciousness frameworks (e.g., Butlin, Long, Bengio et al., 2023; Metzinger 2024), which architectural indicator links directly to **self-model / agency neurophilosophy**?',
    options: [
      'Whether a system implements a **global workspace + recurrent predictive world/self-model** integrating embodiment/agency feedback loops (comparator + metacognitive monitoring) rather than stateless feedforward token prediction.',
      'Ensuring the AI has never processed any sensory or feedback tokens.',
      'Simply counting whether a laptop weighs more than 2 kilograms.',
      'Checking if the software is written in uppercase letters.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Butlin et al. (2023) explicitly translate Global Neuronal Workspace, Higher-Order metacognition, and Active-Inference **agency/embodiment models** (drawing on Frith, Hohwy, Seth, Metzinger) into testable computational indicators—marking why stateless LLMs currently diverge from living PSM systems.',
    teachingTakeaway:
      'Neurophilosophy of PSM + Agency directly supplies the engineering checklist for testing machine sentience indicators.',
    distractorAnalysis: {
      1: { trapName: 'Feedback Elimination', whyTempting: 'None.', refutation: 'Agency/embodiment indicators specifically require closed feedback loops.' },
      2: { trapName: 'Weight Absurdity', whyTempting: 'None.', refutation: 'Mass doesn’t track computational architecture.' },
      3: { trapName: 'Syntax Trivialization', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s "Epistemic Agent Model" vs. "Bodily Self-Model"',
    sourceAnchor: 'Metzinger (2013, 2024)',
    stem: 'Which everyday experience demonstrates that the **bodily PSM** can stay active even after the **Epistemic Agent Model (EAM)** temporarily collapses?',
    options: [
      'Total surgical anesthesia under propofol.',
      'Reading an equation carefully with intense focus.',
      'Experiencing non-dual MPE with zero bodily boundary.',
      '**Mind-wandering** while jogging or driving on autopilot: you remain consciously seated in your body experiencing road sensations (bodily PSM active), yet deliberate attentional self-control (EAM) has drifted off into unguided daydreams.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Autopilot jogging/driving shows bodily ownership and sensory experience persist cleanly while *epistemic agency* ("I am purposefully steering my attention") momentarily shuts off during mind-wandering.',
    teachingTakeaway:
      'Bodily PSM stays online on autopilot; EAM flickers on and off whenever your mind wanders!',
    distractorAnalysis: {
      0: { trapName: 'Total Unconsciousness', whyTempting: 'None.', refutation: 'Propofol suppresses both bodily PSM and EAM.' },
      1: { trapName: 'Active EAM Case', whyTempting: 'Opposite.', refutation: 'Focused math reading *maximizes* the EAM.' },
      2: { trapName: 'Both-Off Case', whyTempting: 'MPE lacks EAM.', refutation: 'MPE also dissolves bodily self-boundaries, whereas autopilot jogging keeps bodily PSM active.' },
    },
  },
  {
    id: 'nsp-q136',
    number: 136,
    tier: 'Basic',
    subfield: 'self-model-predictive-neuro',
    topic: 'Clinical Rubber-Hand & Prosthetic Embodiment',
    sourceAnchor: 'Ehrsson et al., Brain (2008); Marasco et al. (2011)',
    stem: 'How have neural engineers translated Botvinick and Cohen’s **Rubber-Hand Illusion** principles into advanced **bionic arm prostheses** for amputees?',
    options: [
      'By prohibiting amputees from looking at their artificial limbs.',
      'By removing the visual cortex surgically.',
      'By feeding real-time tactile sensor signals from prosthetic fingertips back onto targeted reinnervated skin or sensory peripheral nerves synchronously with visual grip—inducing genuine **prosthetic ownership** and improved motor control.',
      'By painting prostheses bright neon pink without any sensors.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Ehrsson et al. (2008) and Marasco et al. (2011) proved bidirectional tactile feedback synchronized with vision lets amputees incorporate bionic hands into their Phenomenal Self-Model—cutting phantom pain and boosting dexterity.',
    teachingTakeaway:
      'Bidirectional visuotactile feedback turns a cold mechanical hook into an *owned* limb inside the user’s PSM.',
    distractorAnalysis: {
      0: { trapName: 'Visual Deprivation Error', whyTempting: 'None.', refutation: 'Visual-tactile synchrony *requires* seeing the prosthetic hand touched/moving.' },
      1: { trapName: 'Harmful Absurdity', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Cosmetic-Only Error', whyTempting: 'Static cosmesis.', refutation: 'Passive plastic arms fail dynamic sensorimotor binding.' },
    },
  },
  {
    id: 'nsp-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'self-model-predictive-neuro',
    topic: 'Predictive Processing & Placebo/Nocebo Bodily Self-Effects',
    sourceAnchor: 'Büchel, Geuter, Sprenger & Eippert, Neuron (2014); Seth (2021)',
    stem: 'How does hierarchical predictive coding explain **placebo analgesia** and **nocebo hyperalgesia**?',
    options: [
      'Nocebo warnings erase all cortical neurons in the insula.',
      'Placebo effects happen solely because patients lie politely to doctors.',
      'Top-down expectations of relief (placebo) or harm (nocebo) alter **precision-weighted descending modulation** along ACC–periaqueductal gray (PAG)–spinal pathways, genuinely shifting experienced nociception rather than merely biasing verbal reporting.',
      'Sugar pills physically numb peripheral skin via local lidocaine.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Neuroimaging and spinal fMRI (Eippert/Büchel) show placebo expectations trigger endogenous opioid/PAG descending inhibition right down to dorsal-horn spinal transmission—demonstrating top-down generative priors directly sculpt bodily sensation.',
    teachingTakeaway:
      'Placebo isn’t fake politeness—it is top-down Bayesian pain priors recruiting real brainstem-spinal gating.',
    distractorAnalysis: {
      0: { trapName: 'Lesion Nonsense', whyTempting: 'None.', refutation: 'Nocebo is functional modulation, not cell death.' },
      1: { trapName: 'Report-Bias Dismissal', whyTempting: 'Old skepticism.', refutation: 'Spinal fMRI and naloxone blockade prove real physiological modulation.' },
      3: { trapName: 'Pharmacology Error', whyTempting: 'None.', refutation: 'Inert capsules lack local anesthetics.' },
    },
  },
  {
    id: 'nsp-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: 'Metzinger’s "Subdoxastic" vs. "Doxastic" Self-Beliefs',
    sourceAnchor: 'Metzinger (2003); Davies et al. (2001)',
    stem: 'Why does Metzinger distinguish **transparent phenomenal self-modeling** from ordinary **propositional belief** ("I believe I have a soul")?',
    options: [
      'Because beliefs never use cortical neurons.',
      'Because subdoxastic states are always completely unconscious.',
      'Because reading *Being No One* immediately deletes all bodily proprioception permanently.',
      'Because the naive-realist feeling of being a substantial self operates **subdoxastically and phenomenologically** inside perception/bodily presence—persisting experientially even in a neurophilosopher who *explicitly rejects* Cartesian souls in propositional belief.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Just as knowing the Müller-Lyer lines are equal doesn’t make them *look* equal, believing philosophically that "nobody ever had a self" doesn’t turn off the waking PSM’s transparency—explaining why Cartesian intuition feels stubbornly real.',
    teachingTakeaway:
      'Intellectual anti-dualism ≠ phenomenal opacity: even eliminativists still *feel* like an inner observer inside a transparent Ego Tunnel!',
    distractorAnalysis: {
      0: { trapName: 'Dualist Slip', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Terminology Error', whyTempting: 'Subpersonal sounds unconscious.', refutation: 'Transparent phenomenal percepts are *conscious* yet functionally insulated from propositional revision.' },
      2: { trapName: 'Comedic Exaggeration', whyTempting: 'None.', refutation: 'Philosophy books don’t cure illusions automatically.' },
    },
  },
  {
    id: 'nsp-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'self-model-predictive-neuro',
    topic: 'Bimodal Ownership Limits: Invisible Body Illusion',
    sourceAnchor: 'Guterstam, Abdulkarim & Ehrsson, Journal of Cognitive Neuroscience (2015)',
    stem: 'In Guterstam, Abdulkarim, and Ehrsson’s (2015) **"Invisible Body Illusion,"** participants received synchronous brushstrokes in empty air viewed through VR goggles while feeling touch on their own hidden torso—and reported feeling they possessed an *invisible body* with reduced social-anxiety threat response. What does this imply for PSM rules?',
    options: [
      'Invisibility illusions make people physically transparent to X-rays.',
      'Social anxiety increases 100% whenever you cannot see your shoes.',
      'Human eyes cannot detect paintbrushes moving through empty space.',
      'Even **explicit visual contours are dispensable** for whole-body spatial ownership if synchronous visuotactile trajectories trace coherent spatial volume in peri-personal space.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Guterstam et al. showed spatial-temporal coherence of inferred body volume (seen paintbrush strokes tracing invisible torso boundaries synchronously with real chest touch) suffices to construct a transparent PSM even of an *invisible* body!',
    teachingTakeaway:
      'Your brain can even embody *empty space* if synchronous touch-and-motion trajectories carve a coherent body volume.',
    distractorAnalysis: {
      0: { trapName: 'Physics Absurdity', whyTempting: 'None.', refutation: 'Purely perceptual-cognitive illusion.' },
      1: { trapName: 'Empirical Reversal', whyTempting: 'Social anxiety was tested.', refutation: 'Standing before a crowd in an invisible-body illusion actually *reduced* social anxiety heart-rate/stress response!' },
      2: { trapName: 'Sensory Denial', whyTempting: 'None.', refutation: 'Subjects clearly saw the moving brush.' },
    },
  },
  {
    id: 'nsp-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'self-model-predictive-neuro',
    topic: '2024–2026 Frontier: Interoceptive Predictive Biomarkers in Psychiatry',
    sourceAnchor: 'Khalsa et al., Biological Psychiatry (2018); Seth (2021); Petzschner et al. (2021)',
    stem: 'Why do contemporary computational psychiatrists (Khalsa, Petzschner, Seth) call **predictive interoceptive modeling** a crucial bridge between Subfield 1 (self-modeling) and Subfield 2 (psychiatric nosology)?',
    options: [
      'Because interoceptive circuits cannot be measured with fMRI, EEG, or pharmacology.',
      'Because interoception measures only IQ scores in healthy students.',
      'Because aberrant **interoceptive precision and allostatic prediction errors** cut transdiagnostically across major depression, panic disorder, eating disorders, somatic symptom disorders, and Cotard/depersonalization—grounding RDoC-style transdiagnostic mechanisms in measurable visceral-cortical loops.',
      'Because DSM-5 already diagnoses every disorder strictly via heartbeat ECGs.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Interoceptive active inference links how we feel alive (Subfield 1) directly to transdiagnostic psychopathology (Subfield 2)—explaining somatic fatigue in depression, catastrophic cardiac misreading in panic, and body-schema distortion in anorexia nervosa via shared visceral-predictive dynamics.',
    teachingTakeaway:
      'Interoceptive inference is the unifying bridge from *how the Beast Machine builds a self* to *how psychiatric illness warps lived embodiment*.',
    distractorAnalysis: {
      0: { trapName: 'Measurement Pessimism', whyTempting: 'Interoception is harder than vision.', refutation: 'Heartbeat-evoked potentials (HEP), gastric-alpha coupling, and inspiratory-load tasks actively quantify it.' },
      1: { trapName: 'Scope Reduction', whyTempting: 'None.', refutation: 'Interoception spans affective and somatic psychopathology.' },
      3: { trapName: 'Nosology Error', whyTempting: 'None.', refutation: 'DSM-5 uses symptom checklists, not ECG cutoffs.' },
    },
  },
];

