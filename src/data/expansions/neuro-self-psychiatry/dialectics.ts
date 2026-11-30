import type { ArgumentReconstruction, ConceptualChain } from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-rhi-to-tpj-agency',
    title: 'From Rubber-Hand Plasticity to TPJ Self-Location and Predictive Agency',
    subfield: 'self-model-predictive-neuro',
    arcSummary:
      'Traces experimental deconstruction of bodily self-consciousness from Botvinick–Cohen’s local Rubber-Hand Illusion through Lenggenhager/Blanke/Ehrsson Full-Body Illusions to Frith/Synofzik/Hohwy models of sensory attenuation and agency.',
    synthesisTakeaway:
      'Bodily ownership, spatial self-location, and felt agency are not monolithic gifts of a soul—they are distinct, manipulable Bayesian inferences that can dissociate cleanly in VR and psychopathology.',
    linkedConceptIds: [
      'rubber-hand-illusion-ownership',
      'full-body-illusion-tpj-obe',
      'efference-copy-agency-passivity',
      'feeling-vs-judgment-of-agency',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Local Limb Ownership Plasticity',
        thinkerOrText: 'Botvinick & Cohen, Nature (1998)',
        claim: 'Synchronous visuotactile stroking recruits an anatomically congruent dummy hand into the body schema, producing proprioceptive drift.',
        transitionWhy: 'Prompted Blanke and Metzinger to ask if *global whole-body location* obeys the same multisensory inference rules.',
      },
      {
        stepNumber: 2,
        label: 'Global Self-Location & TPJ Binding',
        thinkerOrText: 'Lenggenhager et al. (2007); Ehrsson (2007); Blanke et al. (2004)',
        claim: 'Synchronous VR video-tactile cues shift felt self-location outside the physical body, converging with TPJ epilepsy/stimulation OBEs.',
        transitionWhy: 'Ownership ("this body is mine") and location ("I am here") still differ from *agency* ("I am moving this body").',
      },
      {
        stepNumber: 3,
        label: 'Efference Copy & Sensory Attenuation',
        thinkerOrText: 'Frith (1992); Blakemore, Wolpert & Frith (1998); Hohwy (2013)',
        claim: 'Voluntary motor commands predict and attenuate self-caused sensation; loss of attenuation produces schizophrenic passivity.',
        transitionWhy: 'Behavioral and delusional dissociations showed pre-reflective motor feel does not exhaust explicit authorship judgment.',
      },
      {
        stepNumber: 4,
        label: 'Two-Level Agency Architecture',
        thinkerOrText: 'Synofzik, Vosgerau & Newen (2008)',
        claim: 'Separates subpersonal Feeling of Agency (FoA) from conceptual Judgment of Agency (JoA)—explaining both intact attribution despite noisy motor cues and delusional misattribution.',
        transitionWhy: 'Provides the exact blueprint needed to audit hybrid human–BCI control in Subfield 3.',
      },
    ],
  },
  {
    id: 'chain-transparency-opacity-mpe',
    title: 'From Transparent Ego Tunnel to Opacity in Lucid Dreams and 2024 MPE',
    subfield: 'self-model-predictive-neuro',
    arcSummary:
      'Follows Metzinger’s 20-year theoretical arc from ordinary transparent waking subjectivity (*Being No One*, 2003) through metacognitive opacity in lucid dreaming to *Minimal Phenomenal Experience* (*The Elephant and the Blind*, 2024).',
    synthesisTakeaway:
      'By progressively stripping away transparency, then PMIR object-directedness, and finally the Epistemic Agent Model (EAM), consciousness science discovers pure wakeful awareness without an ego.',
    linkedConceptIds: [
      'phenomenal-self-model-psm',
      'phenomenal-transparency-opacity',
      'pmir-first-person-perspective',
      'minimal-phenomenal-experience-mpe',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'The Transparent Ego Tunnel',
        thinkerOrText: 'Metzinger, Being No One (2003) & The Ego Tunnel (2009)',
        claim: 'Waking humans confuse their transparent PSM and PMIR for direct contact with an inner self and outer world.',
        transitionWhy: 'Needed empirical proof that transparency can flip to opacity without extinguishing consciousness.',
      },
      {
        stepNumber: 2,
        label: 'Phenomenal Opacity in Lucid Dreaming',
        thinkerOrText: 'Metzinger (2003, Ch. 7); Voss et al. (2009)',
        claim: 'Frontopolar reactivation renders the dream PSM/world opaque—experienced *as* simulation while retaining a dreaming "I".',
        transitionWhy: 'Raised a deeper question: can even the *epistemic agent model* ("I am noticing") dissolve while awareness stays awake?',
      },
      {
        stepNumber: 3,
        label: 'Dissolution of PMIR & EAM in MPE',
        thinkerOrText: 'Metzinger, The Elephant and the Blind (2024)',
        claim: 'Minimal Phenomenal Experience models pure tonic epistemic alertness without subject–object duality or egoic ownership.',
        transitionWhy: 'Establishes the baseline empirical-phenomenological benchmark for consciousness theories (GNWT, IIT, Active Inference).',
      },
    ],
  },
  {
    id: 'chain-disorder-concept-wars',
    title: 'What Counts as Mental Disorder? From Szasz and Boorse to Wakefield, Murphy & Zachar',
    subfield: 'computational-psychiatry-nosology',
    arcSummary:
      'Tracks the philosophical ontology of psychiatric disorder from Szasz’s lesion-only skepticism and Boorse’s value-free BST through Wakefield’s evolutionary-normative HDA to Murphy’s mechanistic revisionism, Cooper/Hacking looping, and Zachar’s practical kinds.',
    synthesisTakeaway:
      'Psychiatry moved past the sterile "pure biology vs. pure social construction" standoff by recognizing multi-level causal mechanisms embedded in pragmatic, interactive human contexts.',
    linkedConceptIds: [
      'szasz-myth-vs-nordenfelt-normativism',
      'boorse-bst-vs-wakefield-hda',
      'murphy-two-stage-neuropsychiatry',
      'cooper-hacking-interactive-kinds',
      'zachar-practical-kinds-mpc',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Lesion Skepticism vs. Statistical Naturalism',
        thinkerOrText: 'Szasz (1961) vs. Boorse (1977)',
        claim: 'Szasz denies non-lesional mental illness; Boorse counters with value-free statistical subnormality of internal functions.',
        transitionWhy: 'Statistical deviations (epidemic caries, harmless variation) failed to separate benign outliers from genuine clinical illness.',
      },
      {
        stepNumber: 2,
        label: 'Hybrid Harmful Dysfunction',
        thinkerOrText: 'Jerome Wakefield (1992)',
        claim: 'Requires both objective evolutionary selected-effect breakdown (dysfunction) and negative cultural valuation (harm).',
        transitionWhy: 'Faced epistemic limits: ancestral evolutionary functions of psychiatric circuits are hard to verify, and spandrels can malfunction.',
      },
      {
        stepNumber: 3,
        label: 'Revisionary Mechanistic Exemplars',
        thinkerOrText: 'Dominic Murphy (2006)',
        claim: 'Bypasses folk boundary policing to explain clinical exemplars via multi-level causal neurocognitive mechanisms.',
        transitionWhy: 'Left open how diagnostic labels themselves interact with classified patients in society.',
      },
      {
        stepNumber: 4,
        label: 'Interactive & Practical Kinds (MPC)',
        thinkerOrText: 'Hacking (1995); Cooper (2005); Kendler, Zachar & Craver (2011–2014)',
        claim: 'Psychiatric disorders are multi-level Mechanistic Property Clusters and Practical Kinds that exhibit social looping without losing causal reality.',
        transitionWhy: 'Provides the philosophical scaffold for dimensional RDoC and computational phenotyping.',
      },
    ],
  },
  {
    id: 'chain-delusion-one-to-bayesian',
    title: 'Explaining Delusions: Maher One-Factor → Coltheart Two-Factor → Bayesian Precision',
    subfield: 'computational-psychiatry-nosology',
    arcSummary:
      'Traces competing cognitive explanations of delusional belief from Maher’s rational-abduction One-Factor model, through Davies–Coltheart’s modular Two-Factor dissociation, to Kapur’s aberrant salience and Corlett/Friston/Jardri computational models.',
    synthesisTakeaway:
      'While Two-Factor Theory explained focal lesion dissociations like Capgras, Bayesian predictive coding reveals how aberrant precision-weighting and circular inference dynamically bind perception and belief.',
    linkedConceptIds: [
      'maher-one-factor-vs-two-factor',
      'two-factor-delusion-theory',
      'aberrant-salience-dopamine-kapur',
      'bayesian-computational-psychiatry',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Anomalous Experience Alone (One-Factor)',
        thinkerOrText: 'Brendan Maher (1974)',
        claim: 'Delusions are normal rational hypotheses explaining abnormal perceptual/bodily experiences.',
        transitionWhy: 'Refuted by Tranel–Damasio vmPFC patients who share missing autonomic familiarity without forming Capgras delusion.',
      },
      {
        stepNumber: 2,
        label: 'Modular Double-Hit (Two-Factor)',
        thinkerOrText: 'Davies, Coltheart, Langdon & Breen (2001, 2011)',
        claim: 'Requires both domain-specific experiential anomaly (Factor 1) and right-PFC belief-evaluation impairment (Factor 2).',
        transitionWhy: 'Challenged in schizophrenia by diffuse dopaminergic salience dysregulation linking experience and inference.',
      },
      {
        stepNumber: 3,
        label: 'Dopaminergic Aberrant Salience',
        thinkerOrText: 'Shitij Kapur (2003)',
        claim: 'Context-free dopamine firing tags neutral events with urgent significance, driving explanatory delusion crystallization.',
        transitionWhy: 'Called for formal mathematical unification of salience, priors, and belief updating.',
      },
      {
        stepNumber: 4,
        label: 'Hierarchical Precision & Circular Inference',
        thinkerOrText: 'Fletcher & Frith (2009); Corlett (2016); Jardri & Denève (2013)',
        claim: 'Distorted precision ratios amplify sensory noise below and harden priors above—or double-count evidence via E/I loops.',
        transitionWhy: 'Drives contemporary parameter-fitting in precision psychiatry.',
      },
    ],
  },
  {
    id: 'chain-parity-to-closed-loop-bci',
    title: 'From Extended Mind Parity to Neurorights and Closed-Loop Hybrid Agency',
    subfield: 'neuroethics-enhancement-bci',
    arcSummary:
      'Follows how externalist neurophilosophy reshaped enhancement ethics, legal rights over neural data, and moral accountability inside bidirectional closed-loop BCIs and DBS.',
    synthesisTakeaway:
      'Crossing the skull with pharmacology or adaptive silicon does not break human moral agency—provided we anchor governance in Levy’s parity, Bublitz/Ienca–Andorno cognitive liberty, and patient-endorsed control.',
    linkedConceptIds: [
      'levy-parity-principle-neuroethics',
      'enhancement-ethics-parens-bostrom-sandel',
      'neurorights-ienca-andorno-yuste',
      'closed-loop-bci-extended-agency',
      'dbs-authenticity-burden-of-normality',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Neuroethical Parity Principle',
        thinkerOrText: 'Neil Levy, Neuroethics (2007)',
        claim: 'Internal brain interventions and external cognitive scaffolds warrant symmetric moral evaluation absent independent risk/fairness differences.',
        transitionWhy: 'Shifted enhancement ethics from skull-essentialism to concrete harms, positional arms races, and authenticity.',
      },
      {
        stepNumber: 2,
        label: 'Neurorights & Cognitive Liberty',
        thinkerOrText: 'Bublitz (2013); Ienca & Andorno (2017); Yuste (2017)',
        claim: 'Codified cognitive liberty, mental privacy, mental integrity, and algorithmic anti-bias protections as neurotech entered decoding.',
        transitionWhy: 'Passive data-reading protections had to confront *active bidirectional* stimulation loops.',
      },
      {
        stepNumber: 3,
        label: 'DBS Identity & Burden of Normality',
        thinkerOrText: 'Gilbert (2012); Baylis (2013); Pugh, Maslen & Savulescu (2017)',
        claim: 'Neuromodulation can restore reflective autonomy yet provoke hypomania, alienation, or Burden of Normality crises.',
        transitionWhy: 'Escalated once static open-loop DBS evolved into adaptive ML-driven closed-loop BCIs.',
      },
      {
        stepNumber: 4,
        label: 'Hybrid Closed-Loop Co-Agency',
        thinkerOrText: 'Klein et al. (2016); Goering et al. (2017); Kellmeyer et al. (2016)',
        claim: 'Co-adapting neural biomarkers and ML decoders demand transparent veto controls, shared liability, and post-trial continuity guarantees.',
        transitionWhy: 'Defines 2024–2026 implantable BCI clinical trials and FDA/EU AI-medical regulation.',
      },
    ],
  },
  {
    id: 'chain-roskies-to-neurolaw-showdown',
    title: 'From Roskies’ Neuroscience of Ethics to the Morse vs. Greene–Cohen Neurolaw Showdown',
    subfield: 'neuroethics-enhancement-bci',
    arcSummary:
      'Connects descriptive fMRI studies of moral judgment through Berker’s Humean critique to the defining courtroom clash between Morse’s compatibilist legal conservatism and Greene–Cohen’s consequentialist revisionism.',
    synthesisTakeaway:
      'Empirical brain science informs forensic mitigation and exposes emotional heuristics, yet cannot bypass normative jurisprudence or erase person-level reasons-responsiveness by fiat.',
    linkedConceptIds: [
      'roskies-neuroethics-bifurcation',
      'greene-cohen-consequentialist-neurolaw',
      'morse-brain-overclaim-neurolaw',
      'mens-rea-insanity-diminished-culpability',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Bifurcating Neuroethics',
        thinkerOrText: 'Adina Roskies (2002)',
        claim: 'Separates Ethics of Neuroscience from Neuroscience of Ethics.',
        transitionWhy: 'Immediate empirical fMRI findings on moral dilemmas tempted thinkers to derive normative conclusions straight from scanners.',
      },
      {
        stepNumber: 2,
        label: 'Dual-Process Trolley Scans vs. Berker’s Gap',
        thinkerOrText: 'Greene et al. (2001/2004) vs. Selim Berker (2009)',
        claim: 'Greene links deontology to vmPFC emotion and utilitarianism to dlPFC control; Berker proves normative debunking still depends on philosophical arguments.',
        transitionWhy: 'Shifted the determinism debate from moral philosophy directly into criminal punishment.',
      },
      {
        stepNumber: 3,
        label: 'Retributivism Collapse vs. Compatibilist Restraint',
        thinkerOrText: 'Greene & Cohen (2004) vs. Stephen J. Morse (2006)',
        claim: 'Greene–Cohen predict neuroscience will replace retributivism with consequentialist deterrence; Morse warns equating causation with excuse commits the Fundamental Psycholegal Error.',
        transitionWhy: 'Forces real courts to enforce behavioral anchors, G2i rigor, and Pardo–Patterson’s person-level boundaries.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-seth-beast-machine',
    title: 'Anil Seth’s Beast Machine Argument for Interoceptive Selfhood',
    subfield: 'self-model-predictive-neuro',
    proponent: 'Anil Seth',
    sourceWork: 'Being You (2021), Ch. 9–11; Trends in Cognitive Sciences (2013)',
    premises: [
      'P1: Biological organisms persist only by continuously regulating physiological variables (glucose, temperature, O2, blood pressure) within narrow viability bounds via predictive allostasis.',
      'P2: Unlike exteroceptive perception (which infers *what* objects are out there), interoceptive predictive processing infers internal bodily causes primarily to *control* and stabilize them rather than discover objective external truth.',
      'P3: Clinical and experimental perturbations of insular interoceptive integration (cardio-visual RHI, depersonalization, insular lesions) selectively alter affective tone and the foundational feeling of *being an embodied living self*.',
      'P4: The minimal felt unity of selfhood precedes reflective autobiographical narrative and tracks visceral survival significance.',
    ],
    bridgeRule: 'Control-First Evolutionary Inference: when the core invariant across all conscious states is predictive physiological control, biological allostasis—not disembodied cognition—grounds basal conscious selfhood.',
    conclusion: 'Conscious selfhood and affective experience exist primarily because we are living "beast machines" predicting and regulating our own physiological survival.',
    steelmanVersion:
      'Even abstract intellectual thoughts carry subtle autonomic and affective coloring because human brains never detach from their primary evolutionary mandate of keeping a fragile body alive.',
    classicObjection:
      'Metzinger’s MPE / Intellectualist Counter: In contemplative **Minimal Phenomenal Experience (MPE)** or lucid dreamless states, bodily/visceral salience recedes to near zero while vivid wakeful consciousness persists—suggesting awareness can outrun active visceral self-modeling.',
    counterReply:
      'Seth replies that even deep meditative stillness operates within a living, breathing autonomic brain regulating brainstem/arousal allostasis; pure epistemic alertness remains grounded in a living beast machine’s homeostatic baseline.',
    seminarDebateMove:
      'Ask a classical AI theorist: "If consciousness is rooted in Beast-Machine predictive allostasis of a vulnerable mortal body, why would a disembodied stateless server running matrix multiplications ever feel like *anything*?"',
    teachingAnalogy:
      'Exteroception is the car’s windshield camera; Interoceptive Beast-Machine consciousness is the engine-temperature, oil-pressure, and fuel-control loop—without which the car dies before steering anywhere.',
  },
  {
    id: 'arg-hohwy-friston-agency-attenuation',
    title: 'Friston & Hohwy’s Active-Inference Argument for Sensory Attenuation in Agency',
    subfield: 'self-model-predictive-neuro',
    proponent: 'Karl Friston, Jakob Hohwy & Rick Adams',
    sourceWork: 'Brown, Adams, Parees, Edwards & Friston (2013); Hohwy, The Predictive Mind (2013)',
    premises: [
      'P1: Under Active Inference, voluntary movement happens not via classic force-commands, but by predicting proprioceptive trajectories ("my arm is moving") and resolving prediction errors through spinal motor reflexes.',
      'P2: Prior to movement onset, current somatosensory receptors report truthfully that the limb is stationary—generating an intense sensory prediction error contradicting the desired movement.',
      'P3: If sensory prediction errors retain normal high precision, the system resolves the mismatch by abandoning the movement prediction ("I guess my arm isn’t moving")—producing akinesia/catatonia.',
      'P4: Conversely, if precision weighting fails to attenuate during action, self-produced sensations generate unattenuated surprise, forcing higher levels to infer an external cause (passivity delusion).',
    ],
    bridgeRule: 'Precision-Gating Necessity: movement requires temporarily suppressing sensory error precision; failing to calibrate that gain produces either paralysis or alien-control experiences.',
    conclusion: 'Both voluntary agency and schizophrenic passivity phenomena depend critically on predictive **sensory attenuation** (transient down-weighting of self-caused sensory precision).',
    steelmanVersion:
      'Unifies motor execution, Blakemore’s tickle/force-matching paradigms, and clinical delusions of control under one quantitative Bayesian precision parameter.',
    classicObjection:
      'Synofzik, Vosgerau & Newen (2008) Counter: Low-level motor attenuation explains *Feeling of Agency* (FoA), yet cannot alone explain why patients form bizarre reflective *Judgments of Agency* (JoA) like "MI6 controls my fingers" instead of recognizing a neurological glitch.',
    counterReply:
      'Hohwy & Friston agree hierarchical cascades link low-level sensory surprise to high-level priors: only when high-level epistemic priors are also softened or biased by aberrant salience does abnormal FoA crystallize into delusional JoA.',
    seminarDebateMove:
      'Use the **force-matching paradox**: "Why do healthy subjects press *too hard* when matching a finger tap, while schizophrenic patients with passivity delusions press *more accurately*? Because healthy brains turn down the volume on themselves!"',
    teachingAnalogy:
      'To walk forward in active inference, you must temporarily mute the "my foot is still on the floor" alarm—otherwise you stay frozen; if the mute button breaks mid-stride, your own leg feels pushed by a ghost.',
  },
  {
    id: 'arg-wakefield-hda-vs-boorse',
    title: 'Wakefield’s Harmful Dysfunction Critique of Pure Statistical Naturalism',
    subfield: 'computational-psychiatry-nosology',
    proponent: 'Jerome C. Wakefield',
    sourceWork: 'Wakefield, "The Concept of Mental Disorder" (American Psychologist, 1992)',
    premises: [
      'P1: Any adequate concept of mental disorder must prevent both (a) arbitrary social policing (labeling political/moral nonconformists "sick") and (b) pathologizing harmless statistical outliers (e.g., benign extreme height or unusual sleep rhythms).',
      'P2: Boorse’s Biostatistical Theory (BST) fails P1 because pure statistical subnormality classifies universal epidemics (like widespread tooth decay) as "healthy" and harmless minor subnormalities as "diseases."',
      'P3: Pure social constructivism (or normativism without biological constraint) fails P1(a) because dominant cultures historically medicalized runaway slaves ("drapetomania") or homosexuality purely on social-norm grounds.',
      'P4: Defining disorder as **Harmful** (socio-cultural normative harm) **Dysfunction** (factual failure of a mechanism to perform its evolutionarily selected-effect function) satisfies both requirements simultaneously.',
    ],
    bridgeRule: 'Hybrid Two-Key Gate: neither factual evolutionary failure alone nor social disvalue alone suffices; disorder lies strictly at their intersection.',
    conclusion: 'Mental disorder is a hybrid natural–normative concept requiring both objective evolutionary dysfunction and culturally evaluated harm.',
    steelmanVersion:
      'Explains why Wakefield famously opposed removing the DSM-5 bereavement exclusion: profound grief after losing a child is *harmful/painful*, yet reflects an *intact* evolved attachment response rather than broken biological machinery.',
    classicObjection:
      'Murphy & Woolfolk (2000) / Cosmides–Tooby Objection: Many catastrophic mental illnesses could arise from *spandrels* (non-selected evolutionary byproducts) or cultural-mismatch loops where no single mechanism had a clear Pleistocene selected effect—yet calling severe psychosis "not a disorder" because it broke a spandrel seems absurd.',
    counterReply:
      'Wakefield concedes evolutionary histories can be complex and indirect, arguing "selected function" broadly covers the physiological/cognitive capacities fitness built our brains to sustain (perception, coherent belief, mood regulation).',
    seminarDebateMove:
      'Test any proposed diagnosis using Wakefield’s **Bereavement Acid Test**: "Is this painful distress caused by a *broken* internal mechanism, or is it a *working* alarm reacting normally to devastating reality?"',
    teachingAnalogy:
      'A car’s check-engine light blaring because a cylinder cracked = *Dysfunction + Harm* (Disorder). A smoke alarm shrieking accurately because your kitchen is on fire = *Painful Harm, Intact Function* (Normal Distress).',
  },
  {
    id: 'arg-rdoc-over-dsm-cuthbert',
    title: 'The RDoC–Hyman Argument Against Reifying Polythetic DSM Categories',
    subfield: 'computational-psychiatry-nosology',
    proponent: 'Steven Hyman, Bruce Cuthbert & Thomas Insel',
    sourceWork: 'Hyman (2010); Cuthbert & Insel, BMC Medicine (2013)',
    premises: [
      'P1: DSM-5 diagnostic categories use polythetic symptom thresholds designed historically for inter-rater reliability before modern circuit neuroscience and GWAS genetics existed.',
      'P2: Polythetic bundling groups mechanistically incompatible patients under one label (heterogeneity) while splitting shared neurobiological vulnerabilities across overlapping labels (pseudo-comorbidity).',
      'P3: Treating heterogeneous clinical syndromes as gold-standard entry criteria for neuroimaging and drug trials systematically dilutes signal-to-noise and stalls mechanistic biomarker discovery.',
      'P4: Sampling transdiagnostically along continuous neurobehavioral dimensions (RDoC domains across genes, cells, circuits, and behavior) aligns research directly with causal brain organization.',
    ],
    bridgeRule: 'Causal Carving Priority: scientific nosology must stratify research cohorts by shared mechanistic dimensions rather than legacy surface checklists.',
    conclusion: 'Psychiatric research must shift from reified DSM symptom categories toward transdiagnostic dimensional frameworks like RDoC.',
    steelmanVersion:
      'RDoC does not abolish clinical DSM/ICD communication prematurely; it builds an empirical neurocomputational scaffold so future clinical classifications rest on validated etiology rather than committee consensus.',
    classicObjection:
      'Lilienfeld & Treadway (2016) / Wakefield Objection: Over-privileging neural circuits inside RDoC risks **neurobiological reductionism**—ignoring subjective phenomenology, personal meaning, and social stressors—while failing to distinguish normal trait variance (low mood) from clinical pathology.',
    counterReply:
      'Cuthbert & Insel counter that RDoC explicitly includes *behavior, self-report, and developmental/environmental axes* alongside circuits, and works synergistically with dimensional clinical tools like HiTOP.',
    seminarDebateMove:
      'Point out the **Oncology Analogy**: "In 1850, doctors classified ‘dropsy’ or ‘fever’ by surface symptoms; only when medicine moved below surface symptoms to cellular/molecular mechanisms could targeted therapies succeed."',
    teachingAnalogy:
      'DSM sorts patients into buckets labeled "Chest Pain A" and "Chest Pain B" by checklist count; RDoC measures blood pressure, troponin, ECG rhythm, and coronary flow continuously across everyone.',
  },
  {
    id: 'arg-fletcher-frith-bayesian-delusion',
    title: 'Fletcher & Frith’s Predictive-Coding Unified Argument for Psychosis',
    subfield: 'computational-psychiatry-nosology',
    proponent: 'Paul Fletcher, Chris Frith & Philip Corlett',
    sourceWork: 'Fletcher & Frith, Nature Reviews Neuroscience (2009); Corlett et al. (2016)',
    premises: [
      'P1: Under hierarchical Bayesian predictive coding, perception and belief occupy a continuous computational hierarchy updating representations via precision-weighted prediction errors.',
      'P2: In psychosis, aberrant neuromodulation (e.g., dysregulated mesolimbic dopamine, NMDA hypofunction) distorts precision weighting—assigning inappropriately high gain to noisy bottom-up prediction errors.',
      'P3: Because unquenched prediction errors propagate relentlessly upward, higher levels are forced to invent sweeping, high-level delusional priors ("I am being watched") to explain away the persistent surprise.',
      'P4: Once formed, altered precision balance or circular reverberation shields those delusional priors from contradictory evidence.',
    ],
    bridgeRule: 'Hierarchical Continuity Principle: a single systemic disruption in hierarchical precision-weighting generates both abnormal perceptual salience (hallucinations/delusional mood) and aberrant high-level belief revision.',
    conclusion: 'Predictive coding dissolves the rigid modular boundary between "perception" (Factor 1) and "belief evaluation" (Factor 2) in explaining psychosis.',
    steelmanVersion:
      'Bridges molecular pharmacology (dopamine/NMDA), neurophysiology (MMN/EEG), cognitive tasks (salience/beads), and lived phenomenology in one mathematical framework.',
    classicObjection:
      'Coltheart’s Modular Counter: If one unified precision parameter generates both abnormal experience and impaired belief evaluation, why do focal vmPFC lesion patients (Tranel–Damasio) exhibit classic Capgras-style affective disconnection *without* forming any delusion, while focal right-PFC damage triggers belief maintenance across unrelated lesions?',
    counterReply:
      'Corlett replies that focal stroke lesions *can* selectively hit lower sensory pathways vs. higher prefrontal prior-updating layers within the hierarchy—meaning Two-Factor lesion cases are special local instantiations of a broader hierarchical Bayesian architecture.',
    seminarDebateMove:
      'Ask: "Are Coltheart’s Factor 1 and Factor 2 two completely independent software modules, or two anatomical levels inside one shared predictive-coding hierarchy?"',
    teachingAnalogy:
      'If a building’s fire-alarm sensors misfire continuously *and* the central control desk turns up sensitivity to maximum, you don’t need two separate conspiracies to explain why the building evacuates at ghosts.',
  },
  {
    id: 'arg-levy-parity-enhancement',
    title: 'Neil Levy’s Parity Principle Argument Against Neuro-Exceptionalism',
    subfield: 'neuroethics-enhancement-bci',
    proponent: 'Neil Levy',
    sourceWork: 'Neuroethics (Cambridge UP, 2007), Ch. 2',
    premises: [
      'P1 (Extended Mind Continuity): Human cognitive capacities depend constitutively on both internal neural circuits and external scaffolds (language, notebooks, flashcards, tutors, caffeine, sleep hygiene).',
      'P2 (Causal Equivalence): Both internal pharmacological/neuromodulatory interventions and external pedagogical/environmental interventions ultimately operate by altering synaptic configurations and functional cognition.',
      'P3 (Moral Relevance): Spatial location relative to the cranium ("inside vs. outside the skull") has zero intrinsic moral weight independent of safety, autonomy, authenticity, and distributive fairness.',
      'P4 (Parity Rule): Therefore, interventions producing equivalent functional effects inside vs. outside the brain must pass the exact same ethical standards.',
    ],
    bridgeRule: 'Location-Neutral Moral Symmetry: unequal moral condemnation requires citing an ethically relevant difference (risk, coercion, cheating) rather than skull geography.',
    conclusion: 'Internal cognitive enhancements (nootropics, tDCS, BCIs) are not intrinsically worse—or better—than functionally comparable external educational tools.',
    steelmanVersion:
      'Levy does not give stimulants a free pass; instead, Parity forces rigorous fairness critique in *both* directions—exposing how wealth-gated private tutoring can be just as inequitable as wealth-gated smart pills.',
    classicObjection:
      'Sandel / Effort-Value Objection: External study builds *character, patience, and earned mastery* through struggle, whereas popping a pill delivers effortless shortcuts that bypass human agency and hollow out achievement.',
    counterReply:
      'Levy responds that focus enhancers (like Ritalin or modafinil) do not magically deposit French vocabulary into synapses—you still have to study with discipline; meanwhile, wealthy noise-free study environments also reduce struggle.',
    seminarDebateMove:
      'Run the **Classroom Swap Test**: "Imagine Pill X gives +10% working memory safely, and Method Y (an elite $20,000/yr neurofeedback tutor) gives the exact same +10% gain. If you ban X while praising Y, prove your distinction doesn’t rest solely on skull-boundary prejudice!"',
    teachingAnalogy:
      'Condemning a hiker for drinking electrolyte water instead of eating salted oranges is absurd if both hydrate identically—judge safety and rules of the race, not whether molecules came in liquid or peel.',
  },
  {
    id: 'arg-ienca-andorno-neurorights',
    title: 'Ienca & Andorno’s Argument for Explicit Human Neurorights',
    subfield: 'neuroethics-enhancement-bci',
    proponent: 'Marcello Ienca & Roberto Andorno',
    sourceWork: 'Life Sciences, Society and Policy (2017); Yuste et al., Nature (2017)',
    premises: [
      'P1: Traditional human-rights instruments (UDHR, ICCPR, medical bioethics) presupposed an impenetrable cranial barrier protecting unspoken thoughts, emotions, and neural states from external direct access or modulation.',
      'P2: Emerging neurotechnologies—consumer EEG wearables, AI semantic fMRI decoders, and closed-loop neurostimulation—bypass overt speech and behavior to read neural biomarkers and modulate affective/cognitive states directly.',
      'P3: Existing medical-privacy (HIPAA) and general data-protection laws fail to shield non-clinical commercial neurodata, subliminal neuro-marketing, or hybrid BCI mental integrity.',
      'P4: Without explicit reconceptualization of human rights, individuals face novel violations of cognitive autonomy, identity continuity, and mental privacy.',
    ],
    bridgeRule: 'Technological Gap Principle: when new technical capabilities bypass the physical assumptions behind legacy rights, human-rights doctrine must specify explicit domain protections.',
    conclusion: 'International and constitutional law require four explicit neurorights: **cognitive liberty**, **mental privacy**, **mental integrity**, and **psychological continuity**.',
    steelmanVersion:
      'Even if most current consumer headsets have crude resolution, establishing constitutional guardrails *before* brain-foundation models mature prevents irreversible commercial data enclosures.',
    classicObjection:
      'Bublitz (2022) "Rights Inflation" Critique: Existing rights to *freedom of thought*, *privacy*, and *bodily/mental integrity* already cover neural interference if interpreted properly—multiplying shiny new "neurorights" risks diluting human-rights force and creating legal redundancy.',
    counterReply:
      'Ienca & Yuste reply that courts historically ignored neural data outside medical contexts (prompting landmark rulings like Chile’s 2023 *Girardi v. Emotiv* decision), proving explicit specification closes real enforcement loopholes.',
    seminarDebateMove:
      'Contrast **Chile’s 2021 Constitutional Amendment** (pioneering explicit neurorights) with **Bublitz’s Rights-Inflation skepticism**: ask whether existing privacy statutes would stop an employer from selling aggregated worker EEG attention-scores.',
    teachingAnalogy:
      'Creating digital-privacy and wiretapping rules didn’t mean "inventing fake human rights"—it updated Fourth Amendment home-search protections when telephones made breaking down front doors obsolete.',
  },
  {
    id: 'arg-greene-cohen-retributivism-collapse',
    title: 'Greene & Cohen’s Neuro-Determinist Critique of Retributive Punishment',
    subfield: 'neuroethics-enhancement-bci',
    proponent: 'Joshua D. Greene & Jonathan Cohen',
    sourceWork: 'Philosophical Transactions of the Royal Society B (2004)',
    premises: [
      'P1: Although formal criminal law doctrine is officially compatibilist ("nothing changes"), public support for retributive punishment ("suffering is intrinsically deserved") rests tacitly on intuitive **libertarian free will**.',
      'P2: Advances in cognitive neuroscience increasingly reveal human choices as fully mechanical cascades of genes, development, and neural circuitry—exemplified by vivid tumor/lesion/fMRI causal chains.',
      'P3: Seeing all human behavior as causally determined ("Mr. Puppet") undermines intuitive belief in ultimate cosmic desert ("they could have done otherwise unconditionally").',
      'P4: Absent cosmic retributive desert, the only coherent moral justification left for criminal sanctions is forward-looking **consequentialism** (deterrence, incapacitation, rehabilitation).',
    ],
    bridgeRule: 'Intuitive Exposure Thesis: vividly demonstrating physical neural causation dissolves dualist/libertarian moral desert intuitions even without altering abstract philosophical compatibilism.',
    conclusion: 'Neuroscience will leave formal legal rules intact ("nothing") yet transform criminal justice from retributive payback into consequentialist harm-reduction ("everything").',
    steelmanVersion:
      'Consequentialist reform promises more humane, evidence-based rehabilitation and fewer cruel mandatory-minimum sentences driven purely by vengeful outrage.',
    classicObjection:
      'Stephen J. Morse / Retributive-Proportionality Counter: (1) Greene & Cohen secretly smuggle in **hard incompatibilism**—ignoring that compatibilist moral desert depends on reasons-responsiveness, not uncaused miracles; (2) pure consequentialism threatens human rights by permitting disproportionate "preventive detention" of people with risky brains who haven’t committed severe crimes—or torturing an innocent scapegoat if deterrence maximized utility.',
    counterReply:
      'Greene & Cohen reply that rule-consequentialist institutional constraints (due process, act-requirement, upper bounds on punishment) block scapegoating and pre-crime detention while eliminating gratuitous retributive cruelty.',
    seminarDebateMove:
      'Stage the **Morse vs. Greene–Cohen Cross-Examination**: ask Greene–Cohen, "If a psychopath has an untreatable brain lesion and high recidivism risk after stealing $50, does consequentialism lock him up for life while letting a remorseful billionaire murderer walk free if deterrence fails?"',
    teachingAnalogy:
      'Watching a master puppet-maker’s strings (neurons, genes, trauma) makes you stop hating the puppet—you still lock broken dangerous mechanisms away from hurting people, but purely to protect society, never for cosmic vengeance.',
  },
];
