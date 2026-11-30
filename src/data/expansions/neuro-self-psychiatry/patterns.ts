import type {
  CrossConnection,
  KeyDistractor,
  OperationalProtocol,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-nosology-disorder-triage',
    title: 'Psychiatric Nosology & Disorder-Boundary Evaluation Protocol',
    subfield: 'computational-psychiatry-nosology',
    purpose:
      'Evaluate any proposed psychiatric category, behavioral trait, or distressing syndrome across DSM/RDoC validity, Boorse/Wakefield disorder criteria, and Hacking/Zachar kind ontology.',
    steps: [
      {
        phase: 'Step 1: Evolutionary Function vs. Normative Harm Split (Boorse / Wakefield Gate)',
        operation:
          'Ask two separate questions: (a) Has an internal physiological or evolved cognitive mechanism broken (Wakefield dysfunction / Boorse subnormality), or is this an intact alarm reacting normally (e.g., bereavement grief)? (b) Does it cause culturally/personally significant harm?',
        edgeCaseFailure:
          'Medicalizing painful but evolutionarily intact responses (normal grief) or labeling harmless statistical variation ("disorder") merely because it differs from a social median.',
      },
      {
        phase: 'Step 2: Checklist Reification vs. Multi-Level Mechanism Check (DSM → RDoC / MPC)',
        operation:
          'Check whether the label relies on a heterogeneous polythetic symptom count (DSM) or maps onto transdiagnostic circuit dimensions (RDoC) and Mechanistic Property Clusters (Kendler/Craver/Murphy).',
        edgeCaseFailure:
          'Treating a DSM symptom cluster as a single genetic essence ("the depression gene") when 200+ distinct symptom profiles share the same label.',
      },
      {
        phase: 'Step 3: Interactive Looping Audit (Hacking / Cooper)',
        operation:
          'Determine how public knowledge, institutional incentives, and self-identification loop back to modify symptom expression—without committing the fallacy that social looping erases biological causality.',
        edgeCaseFailure:
          'Inferring from cultural shaping/looping that severe clinical pathology is "100% imaginary" (Szaszian over-extrapolation).',
      },
    ],
    workedCase: {
      scenario:
        'A grief-stricken parent exhibits sleep loss, appetite drop, sadness, and poor concentration for 6 weeks after losing a child, meeting 5 of 9 DSM-5 Major Depressive Disorder checklist criteria.',
      diagnosis:
        'Passes DSM polythetic symptom threshold yet fails **Wakefield’s Harmful Dysfunction Analysis**: genuine *harm/distress* is present, while *dysfunction* of an evolved attachment system is absent unless disproportionate vegetative/suicidal collapse persists—illustrating why DSM symptom counts risk false-positive reification.',
    },
    applyInDebateOrTeaching:
      'Always separate **clinical utility** (does this person need supportive care?) from **biological dysfunction** (did an evolved mechanism break?) and **scientific kind-carving** (RDoC/MPC).',
  },
  {
    id: 'protocol-delusion-model-diagnostic',
    title: 'Monothematic vs. Polythematic Delusion Diagnostic Protocol',
    subfield: 'computational-psychiatry-nosology',
    purpose:
      'Classify whether a delusional syndrome is better explained by Maher One-Factor, Coltheart Two-Factor, Kapur Aberrant Salience, or Hierarchical Bayesian Predictive Coding.',
    steps: [
      {
        phase: 'Step 1: Isolate Factor 1 (Anomalous Perceptual/Affective/Interoceptive Input)',
        operation:
          'Identify the specific sensory, autonomic, or motor-attenuation glitch shaping the delusion’s *theme* (e.g., absent SCR to familiar faces in Capgras; global affective flatness in Cotard; failed efference attenuation in passivity).',
        edgeCaseFailure:
          'Treating Capgras as prosopagnosia (Capgras preserves overt facial identity recognition!).',
      },
      {
        phase: 'Step 2: Test Factor 2 vs. Non-Delusional Dissociation Control',
        operation:
          'Ask whether non-delusional neurological controls (like Tranel–Damasio vmPFC patients) exhibit the same Factor 1 anomaly *without* adopting the delusion—exposing a second right-PFC belief-evaluation deficit.',
        edgeCaseFailure:
          'Assuming weird experience automatically forces bizarre belief (Maher’s One-Factor sufficiency error).',
      },
      {
        phase: 'Step 3: Check Precision-Weighting & Circular Inference Dynamics',
        operation:
          'In diffuse psychotic states (paranoid schizophrenia, delusional mood), trace context-free dopamine aberrant salience (Kapur), precision imbalance (Fletcher/Corlett), and E/I circular reverberation (Jardri–Denève).',
        edgeCaseFailure:
          'Forcing focal stroke modularity onto generalized mesolimbic dopaminergic psychosis without accounting for dynamic precision feedback.',
      },
    ],
    workedCase: {
      scenario:
        'After a mild right temporoparietal/frontal stroke, a patient stares in the bathroom mirror, recognizes that it is a mirror reflecting the room accurately, yet insists the face inside the glass is a hostile twin stranger following him.',
      diagnosis:
        'Classic **Mirrored-Self Misidentification**: Factor 1 (impaired self-face correspondence/visuospatial integration) generates the alien reflection datum, while Factor 2 (right frontal belief-evaluation deficit) blocks the obvious mirror-physics correction.',
    },
    applyInDebateOrTeaching:
      'Use **Two-Factor** for crisp lesion-driven monothematic syndromes (Capgras, Cotard, Mirrored-Self) and **Bayesian Precision / Aberrant Salience** for diffuse psychotic mood and schizophrenic spectrum trajectories—then debate whether Two-Factor is simply a modular special case of hierarchical predictive coding.',
  },
  {
    id: 'protocol-enhancement-neurorights-audit',
    title: 'Enhancement Parity & Neurorights Governance Audit',
    subfield: 'neuroethics-enhancement-bci',
    purpose:
      'Stress-test any pharmaceutical enhancer, consumer neuro-wearable, or closed-loop BCI across Levy’s Parity Principle, Ienca–Andorno/Yuste neurorights, and Klein/Pugh hybrid-agency criteria.',
    steps: [
      {
        phase: 'Step 1: Apply Levy’s Parity Swap Test',
        operation:
          'Ask: If an external tutor, flashcard app, or lifestyle regimen produced this exact same functional gain or monitoring risk, would our moral judgment flip? Isolate genuine safety, coercion, or positional arms-race harms.',
        edgeCaseFailure:
          'Condemning a safe cognitive enhancer purely for crossing the skull boundary ("yuck factor" neuro-exceptionalism).',
      },
      {
        phase: 'Step 2: Audit Read/Write Neurorights (Privacy, Integrity, Continuity, Liberty)',
        operation:
          'Check separately for (a) non-consensual neural *reading* / commercial data brokerage (Mental Privacy), (b) unauthorized/subliminal *writing* or neuro-steering (Mental Integrity), and (c) coerced employer/state mandate (Cognitive Liberty).',
        edgeCaseFailure:
          'Treating click-wrap consumer EULAs as genuine informed consent for continuous neural biomarker extraction.',
      },
      {
        phase: 'Step 3: Closed-Loop Co-Agency, Authenticity & Continuity Gate',
        operation:
          'For adaptive DBS/BCIs, verify user manual override/veto, longitudinal Burden-of-Normality support, reflective endorsement of personality shifts, and post-trial maintenance guarantees.',
        edgeCaseFailure:
          'Evaluating closed-loop mood modulation purely by symptom-reduction scores while ignoring iatrogenic hypomania or startup device-abandonment risk.',
      },
    ],
    workedCase: {
      scenario:
        'A logistics corporation requires warehouse drivers to wear EEG headbands that score real-time fatigue and attention, automatically docking pay when neural attention dips and selling anonymized brainwave profiles to insurers.',
      diagnosis:
        'Fails **Cognitive Liberty** (coerced workplace neuro-monitoring), **Mental Privacy** (commercial brokerage of raw neural telemetry), and **Algorithmic Bias/Justice** (Yuste’s framework)—independently of whether the headband uses invasive or non-invasive sensors.',
    },
    applyInDebateOrTeaching:
      'Separate **Reading** (Mental Privacy), **Writing** (Mental Integrity), **Autonomy** (Cognitive Liberty), and **Access/Fairness** (Positional vs. Public Goods) so no policy critique blurs distinct harms.',
  },
  {
    id: 'protocol-neurolaw-admissibility-filter',
    title: 'Courtroom Neurolaw Admissibility & Responsibility Filter',
    subfield: 'neuroethics-enhancement-bci',
    purpose:
      'Prevent Brain Overclaim Syndrome, G2i inference leaps, and mereological errors when evaluating neuroimaging or genetic claims in criminal culpability and sentencing.',
    steps: [
      {
        phase: 'Step 1: Behavioral & Legal Criterion Anchor (Morse Gate)',
        operation:
          'Identify the exact legal doctrine at issue (*actus reus* automatism, *mens rea* intent, M’Naghten/ALI insanity, or sentencing mitigation) and verify whether independent behavioral history shows impaired practical rationality or control.',
        edgeCaseFailure:
          'Concluding "his amygdala lit up / PFC showed atrophy, therefore he is legally excused" without behavioral incapacity (Fundamental Psycholegal Error).',
      },
      {
        phase: 'Step 2: Group-to-Individual (G2i) & Temporal Bridge',
        operation:
          'Check whether group-level correlational scan differences validly diagnose *this individual*’s functional capacity *at the time of the offense* under Daubert standards.',
        edgeCaseFailure:
          'Using a post-hoc resting MRI taken 18 months later to assert instantaneous total volitional compulsion during a planned crime.',
      },
      {
        phase: 'Step 3: Mereological & Double-Edged Sword Check',
        operation:
          'Translate subpersonal neural claims back into person-level agency predicates (Pardo & Patterson) and evaluate whether immutable neuro-markers risk triggering punitive "future dangerousness" bias.',
        edgeCaseFailure:
          'Claiming "the defendant’s prefrontal cortex decided to pull the trigger" or overlooking how biological determinism can lengthen preventive incarceration.',
      },
    ],
    workedCase: {
      scenario:
        'A 52-year-old teacher with zero prior criminal history develops sudden compulsive pedophilic impulses; MRI reveals a large right orbitofrontal tumor compressing prefrontal inhibitory circuits, and symptoms vanish after resection (Burns & Swerdlow, 2003-inspired case).',
      diagnosis:
        'Passes Morse’s strict **Corroboration & Control Gate**: sharp late-onset behavioral discontinuity, reversible lesion-symptom time-locking, and genuine compromise of inhibitory control support diminished culpability/volitional mitigation—WITHOUT committing Brain Overclaim Syndrome, because behavioral incapacity and causal mechanism align.',
    },
    applyInDebateOrTeaching:
      'Contrast the **Orbitofrontal Tumor Case** (valid corroboration of abrupt loss of control) with a **Random Resting Scan in a Planned Embezzlement** (classic Brain Overclaim Syndrome).',
  },
];

export const addedWisdom: string[] = [
  'Rubber-hand and full-body VR illusions prove bodily ownership and spatial self-location are real-time Bayesian guesses—not immovable anchor points of an immaterial soul.',
  'Minimal Phenomenal Experience (MPE, 2024) separates wakeful consciousness itself from egoic self-modeling: you can remove both the PMIR arrow and the Epistemic Agent Model without switching off awareness.',
  'Sensory attenuation is the silent signature of agency: healthy brains turn down the volume on self-caused sensations; losing that muting makes your own body feel haunted by an external controller.',
  'Synofzik’s split between Feeling of Agency (FoA) and Judgment of Agency (JoA) prevents researchers from mistaking a subpersonal timing shift for a full-blown conscious authorship belief.',
  'Boorse keeps theoretical disease strictly value-free via statistical reference classes; Wakefield’s HDA injects both Darwinian selected-effect biology and cultural harm—making normal grief painful yet non-disordered.',
  'Szasz’s lesion requirement collapses once neuropsychiatry reveals real network and synaptic-precision breakdowns; yet Szasz’s warning against coercive medicalization of pure social dissent remains vital.',
  'Murphy’s two-stage strategy liberates psychiatric science from endless boundary semantics: grab crisp clinical exemplars first, then build multi-level causal mechanisms across circuits, cognition, and society.',
  'Hacking’s looping effects show psychiatric kinds interact with self-aware humans—yet Rachel Cooper reminds us interactive looping can coexist cleanly with real underlying biological causality.',
  'Peter Zachar’s Practical Kinds and Kendler’s Mechanistic Property Clusters replace futile searches for single psychiatric essences with empirically stabilized causal symptom webs.',
  'In Capgras vs. Prosopagnosia, the double dissociation is surgical: Prosopagnosia loses overt recognition while keeping autonomic familiarity; Capgras keeps overt recognition while losing autonomic familiarity.',
  'Kapur’s dopaminergic aberrant salience turns mundane background noise into hyper-meaningful omens; antipsychotics mute the salience spotlight immediately while old delusional stories fade slowly.',
  'Jardri & Denève’s Circular Inference captures cognitive echo chambers inside cortex: when E/I inhibition weakens, your own priors reverberate as fake sensory evidence.',
  'Levy’s Parity Principle exposes skull-border prejudice: never condemn an internal nootropic or neuro-tool for a trait you happily celebrate in expensive private tutors or smartphones.',
  'Always split neurorights into **Read** (Mental Privacy), **Write** (Mental Integrity), **Autonomy** (Cognitive Liberty), **Identity** (Psychological Continuity), and **Justice** (Fair Access & Anti-Bias).',
  'Closed-loop BCIs create genuine co-agency: neural plasticity and adaptive ML algorithms co-evolve in milliseconds, making manual veto and post-trial maintenance non-negotiable ethical duties.',
  'In courtroom neurolaw, remember Morse’s two anchors: brains do not commit crimes—people do—and showing an action was physically caused never by itself proves the agent lacked reasons-responsiveness.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-psm-transparency',
    topic: 'Metzinger’s PSM & Phenomenal Transparency',
    subfield: 'self-model-predictive-neuro',
    noviceExplanation:
      'Think of looking out a spotless glass window: you see the street directly and forget there’s glass at all. Metzinger argues your brain builds a continuous 3D simulation of your body, feelings, and attention—the Phenomenal Self-Model—and makes it *transparent* like clean glass so you mistake the simulation for a solid little "me" living behind your eyes.',
    expertDefense:
      'Metzinger’s SMT does not eliminate lived phenomenal subjectivity; it offers a representational error-theory explaining *phenomenal self-identification*. Transparency consists in introspective attentional unavailability of subpersonal feature-binding and generative priors—a thesis empirically corroborated when multisensory perturbations (RHI, Lenggenhager FBI) shift spatial self-location and when frontopolar reactivation in lucid dreaming converts a transparent dream-avatar into an opaque virtual construct.',
    socraticSequence: [
      'Why does a virtual hand feel like *your* hand in 60 seconds during the Rubber-Hand Illusion if your self were an indivisible immaterial soul?',
      'In a non-lucid dream vs. a lucid dream, what changed about the dream body when you suddenly realized "this is just a dream"?',
      'If waking selfhood runs on the exact same kind of brain simulation—just normally *transparent*—what ontological work is left for a separate "substance self"?',
    ],
    memorableAnalogy:
      'A flight simulator that puts a virtual pilot inside the cockpit—and hides the simulator’s source code so well the virtual pilot swears he’s flesh-and-blood.',
    commonAudienceTrap:
      'Thinking "transparent" means "easy to see *that it is a model*"; in Metzinger, transparent means you look *right through* the model and miss the model completely!',
  },
  {
    id: 'script-seth-agency-interoception',
    topic: 'Seth’s Beast Machine & Predictive Agency',
    subfield: 'self-model-predictive-neuro',
    noviceExplanation:
      'Why do you feel like a living person rather than an unconscious calculator? Neuroscientist Anil Seth argues consciousness evolved from the inside out: your brain is constantly guessing what your heart, lungs, and blood sugar need next to keep your body alive. That survival guessing-game *is* your deepest feeling of being you—and moving your body relies on turning down the volume on sensations you caused yourself.',
    expertDefense:
      'Synthesizing Fristonian active inference with Craig/Critchley insular neuroanatomy, Seth grounds basal selfhood in **allostatic interoceptive inference** rather than exteroceptive world-mirroring. Simultaneously, voluntary motor agency depends on predictive **sensory attenuation** (Brown et al. 2013; Blakemore et al. 1998): failing to attenuate somatosensory error precision prevents movement or generates unattenuated self-motion experienced as passivity/alien control.',
    socraticSequence: [
      'Why can’t you tickle yourself cleanly, yet a half-second robotic delay immediately makes the same touch tickle?',
      'Under Active Inference, if your brain didn’t turn down sensory error signals during voluntary reaching, what would your arm do when you tried to move?',
      'Compare a thermostat reacting after a room freezes with an interoceptive brain predicting metabolic needs before you stand up—how does that change what emotions and selfhood are for?',
    ],
    memorableAnalogy:
      'An airplane’s internal fuel-and-engine regulator keeping the jet alive in mid-air, paired with an echo-canceler that mutes the pilot’s own mic so she doesn’t mistake her own voice for air-traffic control.',
    commonAudienceTrap:
      'Assuming predictive processing applies only to visual objects outside the head, or confusing sensory attenuation with total loss of physical touch sensation.',
  },
  {
    id: 'script-nosology-boorse-wakefield',
    topic: 'DSM vs. RDoC & Boorse vs. Wakefield on Disorder',
    subfield: 'computational-psychiatry-nosology',
    noviceExplanation:
      'If two doctors check off 5 of 9 depression symptoms on a DSM list, they agree on a label—but two patients with that same label might barely share a single symptom! RDoC tries to fix this by measuring real brain circuits instead of checklists. Still, before calling any pattern a "disorder," philosophers ask: is it purely broken biology (Boorse), or broken evolutionary machinery *that society also judges harmful* (Wakefield)?',
    expertDefense:
      'While DSM-III/5 rescued inter-rater reliability via polythetic operationalism, it produced diagnostic heterogeneity, pseudo-comorbidity, and reification (Hyman 2010). RDoC pivots toward transdiagnostic circuit dimensions, yet science still confronts the normative boundary problem: Boorse’s pure statistical BST founders on universal epidemics and benign outliers, whereas Wakefield’s hybrid HDA requires both selected-effect dysfunction and value-laden harm—bridged by Murphy’s exemplar-mechanism strategy and Zachar/Kendler’s practical MPC clusters.',
    socraticSequence: [
      'If two people both meet DSM-5 criteria for Major Depression while overlapping on almost no symptoms, is that category failing *reliability* or failing *validity*?',
      'Why did Wakefield argue DSM-5 erred in removing the bereavement exclusion for normal grief, even though grieving people suffer intense pain?',
      'If everyone on Earth caught tooth decay from refined sugar, what awkward conclusion would a purely statistical theory like Boorse’s have to draw?',
    ],
    memorableAnalogy:
      'DSM checks off "fever + cough = Mystery Syndrome 4"; RDoC measures viral load and lung inflammation directly; Wakefield asks whether your car’s alarm shrieks because the engine broke (disorder) or because your garage actually caught fire (normal grief).',
    commonAudienceTrap:
      'Thinking RDoC is already a hospital billing manual replacing DSM-5, or thinking Wakefield’s Harmful Dysfunction is purely value-free.',
  },
  {
    id: 'script-delusions-two-factor-bayesian',
    topic: 'Two-Factor Delusions vs. Bayesian Computational Psychiatry',
    subfield: 'computational-psychiatry-nosology',
    noviceExplanation:
      'Imagine seeing your spouse look completely normal, yet your brain’s emotional warmth circuit fails to fire—making them feel eerily like a stranger. Why would someone conclude *"An impostor replaced my spouse!"* instead of *"My brain feels weird today"*? Coltheart says it takes two hits: weird feeling (Factor 1) plus a broken right-frontal reality-check (Factor 2). Computational psychiatrists say one broken Bayesian precision dial can mess up both!',
    expertDefense:
      'Davies & Coltheart’s Two-Factor Theory explains Capgras, Cotard, and Mirrored-Self Misidentification via domain-specific experiential anomalies (Factor 1) doubly dissociated from right-lateral PFC hypothesis-evaluation failure (Factor 2), decisively refuting Maher’s One-Factor sufficiency via Tranel–Damasio vmPFC non-delusional controls. Yet Kapur’s aberrant dopamine salience and Fletcher–Frith/Corlett precision-weighting models—plus Jardri & Denève’s E/I circular inference—show how hierarchical Bayesian dysfunction unifies aberrant perception and rigid delusional priors.',
    socraticSequence: [
      'How do Capgras patients differ from prosopagnosic patients when looking at photos of their spouse?',
      'If anomalous gut feelings alone caused Capgras (Maher), why don’t Tranel & Damasio’s vmPFC lesion patients—who have the exact same missing skin-conductance response—think their families are impostors?',
      'Under predictive coding, how can turning the gain dial up too high on noisy prediction errors simultaneously distort perception *and* force bizarre high-level beliefs?',
    ],
    memorableAnalogy:
      'Factor 1 is a faulty smoke alarm chirping nonsense; Factor 2 is a broken reasoning panel that refuses to replace the battery and instead believes secret agents rigged the ceiling—while Bayesian precision is a runaway volume knob linking both.',
    commonAudienceTrap:
      'Confusing Capgras (intact face recognition, lost autonomic familiarity) with Prosopagnosia (lost overt face recognition, preserved covert autonomic familiarity).',
  },
  {
    id: 'script-parity-neurorights-bci',
    topic: 'Enhancement Parity, Neurorights & Closed-Loop BCIs',
    subfield: 'neuroethics-enhancement-bci',
    noviceExplanation:
      'Why do we celebrate hiring an expensive SAT tutor yet panic over safe focus pills? Neil Levy’s Parity Principle says the skull bone isn’t a moral boundary—judge internal and external tools by the same rules of safety and fairness. Meanwhile, as brain chips and AI decoders begin *reading* and *nudging* neural states automatically in closed loops, Neurorights defend our cognitive liberty, privacy, and mental integrity.',
    expertDefense:
      'Extending Clark–Chalmers externalism into neuroethics, Levy dismantles neuro-exceptionalism while preserving Pareto-relevant critiques of positional arms races (Parens) and perfectionist solidarity erosion (Sandel). Simultaneously, semantic decoding (Tang et al. 2023) and adaptive closed-loop DBS/BCIs prompt Ienca–Andorno and Yuste’s neurorights frameworks, requiring explicit safeguards for cognitive liberty, mental integrity, user override inside co-adapting human–ML control loops (Klein, Goering), and support through Gilbert’s Burden of Normality.',
    socraticSequence: [
      'Suppose a safe pill and an expensive silent meditation retreat produce identical increases in prefrontal focus—what independent moral reason could justify banning one and praising the other?',
      'What is the crucial difference between *Mental Privacy* (reading brain data) and *Mental Integrity* (writing/modulating neural states)?',
      'If an adaptive DBS chip automatically adjusts stimulation to calm anxiety before you even consciously feel stressed, who owns the resulting calm—you, the algorithm, or both?',
    ],
    memorableAnalogy:
      'Your mind is a sovereign house: Mental Privacy keeps peepers off the windows, Mental Integrity blocks intruders from rearranging the furniture, and Cognitive Liberty lets *you* remodel safely inside.',
    commonAudienceTrap:
      'Assuming Levy’s Parity Principle approves all brain drugs unconditionally, or overlooking post-trial device abandonment and closed-loop algorithmic steering.',
  },
  {
    id: 'script-roskies-neurolaw-morse',
    topic: 'Roskies’ Bifurcation & Neurolaw: Morse vs. Greene–Cohen',
    subfield: 'neuroethics-enhancement-bci',
    noviceExplanation:
      'If a defense lawyer shows a glowing brain scan proving a defendant’s frontal lobe was underactive, does that automatically mean "Not Guilty"? Legal scholar Stephen Morse says NO: every single thing you do—good or bad—is caused by your brain! Law only excuses people who actually lose the capacity to understand rules or control themselves. Greene and Cohen counter that vivid brain science will still melt away society’s urge for vengeful punishment.',
    expertDefense:
      'Roskies (2002) separates normative governance (Ethics of Neuroscience) from empirical moral psychology (Neuroscience of Ethics)—where Berker (2009) warns against leaping across Hume’s Is–Ought gap from fMRI correlates (Greene 2001/2004). In criminal jurisprudence, Morse’s compatibilist reasons-responsiveness framework exposes Brain Overclaim Syndrome (equating physical causation with legal excuse) and Pardo–Patterson’s mereological fallacy, whereas Greene–Cohen (2004) argue vivid neuro-determinism will practically erode libertarian retributivism in favor of consequentialist harm reduction.',
    socraticSequence: [
      'If "his brain caused his crime" were a valid legal excuse, why wouldn’t every lawful act and every crime be equally excused?',
      'Look at Greene’s fMRI trolley experiment: if vmPFC emotional alarm lights up during personal pushing, what *extra philosophical premise* is still needed to call that alarm morally unreliable?',
      'Suppose Greene & Cohen are right and we replace retributive justice with pure consequentialist risk-prevention—what happens to proportionality and innocent-person safeguards?',
    ],
    memorableAnalogy:
      'Pointing at an MRI to excuse a fully rational thief is like pointing at an engine to excuse a reckless speeder: physical causation is everywhere, legal excuse requires failed steering or brakes.',
    commonAudienceTrap:
      'Thinking Stephen Morse denies physicalism or defends Cartesian free will—he is a staunch compatibilist who simply refuses to confuse *causation* with *compulsion*.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Multisensory-Conflict Calibration',
    subfield: 'self-model-predictive-neuro',
    mechanics:
      'When two sensory streams (vision vs. proprioception; heartbeat vs. visual pulse) synchronize within narrow spatiotemporal bounds, the brain resolves conflict by revising its Phenomenal Self-Model boundaries rather than rejecting sensory coincidence.',
    canonicalExamples: [
      'Botvinick & Cohen Rubber-Hand Illusion (visuotactile drift)',
      'Lenggenhager/Blanke & Ehrsson VR Full-Body Illusions',
      'Suzuki et al. Cardio-Visual Interoceptive Rubber Hand',
    ],
    recognitionCue: 'Look for synchronous vs. asynchronous control conditions shifting ownership or self-location.',
    teachingHook: 'Coincidence in time beats static anatomy—until anatomical constraints snap back.',
    linkedConceptIds: ['rubber-hand-illusion-ownership', 'full-body-illusion-tpj-obe', 'seth-beast-machine-interoception'],
  },
  {
    name: 'Precision-Balance Inversion',
    subfield: 'self-model-predictive-neuro',
    mechanics:
      'Opposite clinical or behavioral phenomena emerge from tilting a single Bayesian precision ratio (top-down prior precision vs. bottom-up sensory error precision) too far toward one pole.',
    canonicalExamples: [
      'Voluntary action (attenuate sensory precision) vs. Schizophrenic passivity (fail to attenuate)',
      'Hallucination-proneness (hyper-precise priors) vs. Aberrant salience (unfiltered error gain)',
      'Normal controlled hallucination vs. Unconstrained psychosis',
    ],
    recognitionCue: 'Look for gain/precision dials tuning sensory noise vs. top-down expectations.',
    teachingHook: 'Same predictive hierarchy, opposite gain-knob settings.',
    linkedConceptIds: ['efference-copy-agency-passivity', 'bayesian-computational-psychiatry', 'seth-beast-machine-interoception'],
  },
  {
    name: 'Layer-Stripping Phenomenological Reduction',
    subfield: 'self-model-predictive-neuro',
    mechanics:
      'Isolating minimal architecture of consciousness by experimentally or contemplatively subtracting successive layers—exteroceptive objects, bodily location, narrative ego, PMIR arrow, and finally EAM effort.',
    canonicalExamples: [
      'Dreaming → Lucid Dreaming (opacity without waking world)',
      'Full-Body Illusion (1PP/location decoupled from torso)',
      'MPE 2024 (wakeful awareness minus PMIR and EAM)',
    ],
    recognitionCue: 'Progressive subtraction revealing which self-model layers are contingent vs. foundational.',
    teachingHook: 'Peel off the avatar, peel off the spotlight arrow, peel off the manager—what’s left is MPE.',
    linkedConceptIds: ['phenomenal-transparency-opacity', 'pmir-first-person-perspective', 'minimal-phenomenal-experience-mpe'],
  },
  {
    name: 'Reliability–Validity Seesaw',
    subfield: 'computational-psychiatry-nosology',
    mechanics:
      'Standardizing observable operational checklists rescues inter-rater agreement (*reliability*) while inadvertently bundling diverse underlying causal mechanisms (*low validity*) and creating artificial comorbidity.',
    canonicalExamples: [
      'DSM-III/5 polythetic Major Depressive Disorder heterogeneity',
      'Comorbidity inflation across MDD, GAD, and PTSD checklists',
      'Hyman’s warning against reifying heuristic operational categories',
    ],
    recognitionCue: 'High clinician agreement paired with failed genetic/biomarker specificity.',
    teachingHook: 'Agreeing reliably on a fuzzy bucket doesn’t make the bucket biologically real.',
    linkedConceptIds: ['dsm-polythetic-vs-rdoc', 'validity-reliability-reification-gap', 'murphy-two-stage-neuropsychiatry'],
  },
  {
    name: 'Two-Key Hybrid Gate (Fact + Value)',
    subfield: 'computational-psychiatry-nosology',
    mechanics:
      'Resolving deadlocks between pure biological naturalism and pure social constructivism by requiring *both* an objective natural/causal condition and an evaluative/pragmatic normative criterion.',
    canonicalExamples: [
      'Wakefield’s Harmful Dysfunction (selected-effect dysfunction + cultural harm)',
      'Zachar’s Practical Kinds (empirical clustering + clinical utility)',
      'Cooper’s Natural Kinds embedded in social niches',
    ],
    recognitionCue: 'Look for counterexamples that break either pure biology (harmless quirks) or pure normativism (social policing).',
    teachingHook: 'Need *both* keys to turn the lock: natural mechanism + normative harm/utility.',
    linkedConceptIds: ['boorse-bst-vs-wakefield-hda', 'zachar-practical-kinds-mpc', 'cooper-hacking-interactive-kinds'],
  },
  {
    name: 'Double-Dissociation Knockout',
    subfield: 'computational-psychiatry-nosology',
    mechanics:
      'Disproving single-factor sufficiency hypotheses by pairing Syndrome A (Deficit X present, Outcome Y absent) with Syndrome B (Deficit X absent, Outcome Y present—or X + Z producing Y).',
    canonicalExamples: [
      'Capgras (intact overt face ID, absent SCR) vs. Prosopagnosia (lost overt ID, intact SCR)',
      'Tranel–Damasio vmPFC (absent SCR, NO delusion) vs. Capgras (absent SCR + right-PFC Factor 2 → delusion)',
      'Feeling of Agency vs. Judgment of Agency dissociations',
    ],
    recognitionCue: 'Two patient groups sharing Deficit 1 yet diverging cleanly on clinical belief.',
    teachingHook: 'If Patient A has the weird signal without the delusion, you *need* Factor 2.',
    linkedConceptIds: ['two-factor-delusion-theory', 'maher-one-factor-vs-two-factor', 'feeling-vs-judgment-of-agency'],
  },
  {
    name: 'Interactive Feedback Looping',
    subfield: 'computational-psychiatry-nosology',
    mechanics:
      'Unlike indifferent physical particles, self-interpreting human subjects (and adaptive algorithms) respond to classifications or predictive interfaces, shifting the very phenomenon being measured or regulated.',
    canonicalExamples: [
      'Hacking’s Looping Effects in DID/ADHD/neurodiversity',
      'Social-media algorithmic self-diagnosis reinforcement',
      'Closed-loop BCI mutual brain–decoder co-adaptation',
    ],
    recognitionCue: 'Observer/label/model alters the classified human system over time.',
    teachingHook: 'Humans talk back to their labels—and brains adapt back to their decoders.',
    linkedConceptIds: ['cooper-hacking-interactive-kinds', 'closed-loop-bci-extended-agency', 'validity-reliability-reification-gap'],
  },
  {
    name: 'Is–Ought Smuggling in Neuroethics',
    subfield: 'neuroethics-enhancement-bci',
    mechanics:
      'Converting descriptive neuroimaging correlates (e.g., "region X activates during deontological refusal" or "brain area Y predicts impulse") directly into normative conclusions without defending the required bridge premise.',
    canonicalExamples: [
      'Berker’s critique of Greene’s moral fMRI debunking',
      'Evolutionary optimality fallacy (Bostrom–Sandberg critique of "natural = best")',
      'Roskies’ boundary warning between Neuroscience of Ethics and normative ethics',
    ],
    recognitionCue: 'Jumping straight from "brain scan shows X" to "therefore X is morally false/obligatory/excused."',
    teachingHook: 'An fMRI scanner outputs blood-oxygen levels, never moral axioms.',
    linkedConceptIds: ['roskies-neuroethics-bifurcation', 'greene-cohen-consequentialist-neurolaw', 'enhancement-ethics-parens-bostrom-sandel'],
  },
  {
    name: 'Read vs. Write vs. Autonomy Rights Split',
    subfield: 'neuroethics-enhancement-bci',
    mechanics:
      'Analyzing neurotechnology threats cleanly along three orthogonal vectors: unauthorized extraction of mental information (Read), unconsented modulation of neural dynamics (Write), and coerced participation/prohibition (Autonomy).',
    canonicalExamples: [
      'Mental Privacy (Read: Tang et al. semantic decoding, *Girardi v. Emotiv*)',
      'Mental Integrity (Write: brainjacking, covert closed-loop mood nudging)',
      'Cognitive Liberty (Autonomy: freedom to enhance or refuse neuro-intervention)',
    ],
    recognitionCue: 'Separate passive data exfiltration from active neural stimulation and legal coercion.',
    teachingHook: 'Don’t blur wiretapping your mind (Read) with hacking your mood (Write).',
    linkedConceptIds: ['neurorights-ienca-andorno-yuste', 'mental-privacy-cognitive-liberty', 'closed-loop-bci-extended-agency'],
  },
  {
    name: 'Positional vs. Public-Good Arms Race',
    subfield: 'neuroethics-enhancement-bci',
    mechanics:
      'Distinguishing enhancements whose value is zero-sum relative rank (where enhancement fuels coercive rat-races with net loss) from non-positional improvements (memory retention, error reduction) creating shared societal surplus.',
    canonicalExamples: [
      'Exam stimulants for competitive curved grading (positional arms race)',
      'Fatigue countermeasures for trauma surgeons and pilots (public safety gain)',
      'Sandel/Parens critique of hyper-competitive credentialism',
    ],
    recognitionCue: 'Ask: "If everyone takes this enhancer, does the benefit cancel out or multiply?"',
    teachingHook: 'Standing on tiptoes in a stadium cancels out; curing fatigue in an ICU saves lives.',
    linkedConceptIds: ['enhancement-ethics-parens-bostrom-sandel', 'levy-parity-principle-neuroethics', 'moral-bioenhancement-persson-savulescu'],
  },
  {
    name: 'Double-Edged Forensic Biomarker Sword',
    subfield: 'neuroethics-enhancement-bci',
    mechanics:
      'Biological evidence introduced by criminal defense to reduce moral blame (diminished culpability/mitigation) simultaneously risks convincing decision-makers that the defendant is permanently broken and dangerous (longer incapacitation).',
    canonicalExamples: [
      'Frontal TBI or genetic MAOA evidence in capital sentencing',
      'Psychopathy amygdala hyporeactivity backfiring on parole boards',
      'Greene–Cohen preventive containment vs. Morse proportionality limits',
    ],
    recognitionCue: 'A biological deficit cuts both ways: less blameworthy, yet seemingly less reformable.',
    teachingHook: 'In court, "my brain is wired to misfire" can shrink moral guilt while inflating fear of future harm.',
    linkedConceptIds: ['morse-brain-overclaim-neurolaw', 'greene-cohen-consequentialist-neurolaw', 'mens-rea-insanity-diminished-culpability'],
  },
  {
    name: 'Group-to-Individual (G2i) Inference Gap',
    subfield: 'neuroethics-enhancement-bci',
    mechanics:
      'Diagnostic error of applying probabilistic group-level neuroscientific averages directly to determine a specific individual’s legal capacity, clinical phenotype, or computational parameter at one concrete moment.',
    canonicalExamples: [
      'Admitting group fMRI impulsivity correlates to prove individual *mens rea* absence',
      'Translating group computational-psychiatry parameter fits to single-patient triage',
      'Adolescent brain-maturity averages vs. individual sentencing determinations',
    ],
    recognitionCue: 'Watch for sliding seamlessly from "on average across 40 patients" to "therefore this person right now."',
    teachingHook: 'Group averages sketch probabilities; courts and clinics must diagnose *this* individual.',
    linkedConceptIds: ['mens-rea-insanity-diminished-culpability', 'morse-brain-overclaim-neurolaw', 'dsm-polythetic-vs-rdoc'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'neuro-reduction-mechanisms',
    targetSuiteTitle: 'Neuroreductionism, Mechanisms & Fallacies',
    bridgeConcept: 'Mechanistic Explanation, Property Clusters & Mereological Fallacy',
    structuralParallel:
      'Dominic Murphy’s multilevel psychiatric explanation and Kendler–Zachar–Craver’s Mechanistic Property Clusters (MPC) directly extend Carl Craver’s interventionist neuro-mechanisms; Pardo & Patterson directly export Bennett & Hacker’s mereological critique into neurolaw.',
    keyContrast:
      'Suite 07 examines general philosophy of neuroscience (Churchland eliminativism, LTP mechanisms), whereas Suite 09 deploys those exact tools to diagnose psychiatric kinds (DSM/RDoC) and criminal-law responsibility.',
    teachingBridge: 'Show how "neurons don’t feel pain—people do" (Suite 07) transforms into "amygdalas don’t form criminal intent—persons do" (Suite 09).',
  },
  {
    targetSuiteId: 'cogsci-architecture-concepts',
    targetSuiteTitle: 'Modularity, Concepts & Metacognition',
    bridgeConcept: 'Natural Kinds, Modularity & Cognitive Penetrability in Delusions',
    structuralParallel:
      'Coltheart’s Two-Factor modularity (Fodorian domain-specific face/affect input vs. central belief evaluation) mirrors cognitive architecture debates, while Zachar/Cooper/Kendler extend natural-kind theory into psychiatric classification.',
    keyContrast:
      'Bayesian computational psychiatry (Corlett, Fletcher & Frith) challenges classical Fodorian encapsulation by modeling delusional perception and belief along one continuous precision-weighted hierarchy.',
    teachingBridge: 'Connect Fodor’s encapsulated modules (Suite 06) to Coltheart’s Factor 1 vs. Corlett’s top-down precision penetration (Suite 09).',
  },
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Content & Externalism',
    bridgeConcept: 'Naturalized Intentionality (PMIR) & Interactive Kinds',
    structuralParallel:
      'Metzinger’s PMIR offers a subpersonal-to-phenomenal naturalization of Brentano’s intentional arrow; Hacking’s looping effects parallel social/externalist determination of mental content.',
    keyContrast:
      'Suite 02 focuses on semantic truth-conditions and Putnam/Burge Twin Earth externalism, while Suite 09 tracks how conscious subject–object arrows break in depersonalization/MPE and how DSM labels reshape clinical behavior.',
    teachingBridge: 'Compare Burge’s social externalism about "arthritis" (Suite 02) with Hacking’s institutional looping of psychiatric diagnoses (Suite 09).',
  },
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
    bridgeConcept: 'Self-Models, Beast Machine Sentience Criteria & Brain Decoding',
    structuralParallel:
      'Metzinger’s PSM/MPE and Seth’s Beast Machine provide core benchmarks for evaluating AI consciousness indicators (Butlin, Long, Bengio et al. 2023), while LLM-coupled decoders (Tang et al. 2023) drive mental-privacy neurorights.',
    keyContrast:
      'AI models can form functional world- and user-models without visceral allostasis; Seth’s Beast Machine predicts silicon lacking autopoietic vulnerability lacks biological consciousness, whereas computational functionalists remain open.',
    teachingBridge: 'Ask: "Can a transformer with a functional self-token pass Metzinger’s PSM threshold—or does it fail Seth’s Beast-Machine metabolic test?"',
  },
  {
    targetSuiteId: 'ai-ethics-fairness-opacity',
    targetSuiteTitle: 'Fairness Impossibility, XAI & Manipulation',
    bridgeConcept: 'Algorithmic Bias in Neurorights & Predictive Neuro-Law',
    structuralParallel:
      'Yuste’s Morningside Neurorights explicitly embed protection against algorithmic bias inside neurotechnology, directly echoing fairness/opacity critiques of clinical triage and recidivism risk algorithms.',
    keyContrast:
      'Suite 14 targets general ML fairness bounds and XAI illusions, while Suite 09 applies them to high-stakes neural decoders, adaptive DBS nudging, and forensic risk biomarkers.',
    teachingBridge: 'Show how social-media recommender opacity (Suite 14) fuses with Hacking’s looping effects (Suite 09) in algorithmic self-diagnosis.',
  },
  {
    targetSuiteId: 'ai-ethics-responsibility-welfare',
    targetSuiteTitle: 'Responsibility Gaps, LAWS & Digital Minds',
    bridgeConcept: 'Hybrid Responsibility Gaps & Artificial Suffering Risk',
    structuralParallel:
      'Closed-loop BCI co-agency (Klein, Kellmeyer) creates the exact structural responsibility gap seen in Meaningful Human Control over autonomous systems; Metzinger’s 2021 artificial-suffering moratorium bridges PSM theory directly to digital-mind welfare.',
    keyContrast:
      'LAWS debates concern external weaponized AI delegation, whereas closed-loop BCIs embed adaptive ML *inside* the patient’s own affective and motor feedback loops—threatening authenticity and mental integrity directly.',
    teachingBridge: 'Pair Matthias’s AI Responsibility Gap (Suite 15) with Klein’s Closed-Loop BCI Co-Agency Gap (Suite 09).',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-mpe-is-coma',
    trapName: 'Equating MPE with Unconscious Slow-Wave Coma',
    subfield: 'self-model-predictive-neuro',
    severity: 'Subtle',
    confusedPair: 'Minimal Phenomenal Experience (MPE) vs. Non-Conscious Sleep/Coma',
    whySmartLearnersFallForIt:
      'When learners hear MPE lacks bodily location, thoughts, time, and an egoic "I," it sounds like total blackout.',
    exactDistinction:
      'MPE (Metzinger 2024) has rich positive phenomenological features—tonic alertness, clarity, stillness, epistemic openness—without subject–object duality (PMIR) or egoic agent-modeling (EAM).',
    primarySourceDisproof: 'Metzinger, The Elephant and the Blind (2024): defines MPE as wakeful *pure awareness*, sharply contrasted with dreamless unconsciousness.',
    quickDiagnosticTest: 'Ask: "Is pure epistemic wakefulness present?" Yes = MPE; No = unconsciousness.',
  },
  {
    id: 'dist-rhi-is-anything-goes',
    trapName: 'Believing the Rubber-Hand Illusion Works on Any Object at Any Angle',
    subfield: 'self-model-predictive-neuro',
    severity: 'Classic',
    confusedPair: 'Unconstrained Plasticity vs. Top-Down Anatomical/Temporal Constraints',
    whySmartLearnersFallForIt:
      'Pop-science summaries make RHI sound like magic tricking the brain indiscriminately.',
    exactDistinction:
      'RHI requires *synchronous* visuotactile timing (< ~300 ms) AND *anatomical/postural congruence* against a persistent structural body-model prior (blocks of wood or 180-degree rotated rubber hands fail).',
    primarySourceDisproof: 'Tsakiris & Haggard (2005); Botvinick & Cohen (1998) asynchronous/incongruent controls.',
    quickDiagnosticTest: 'Check whether temporal synchrony AND body-schema plausibility are respected.',
  },
  {
    id: 'dist-seth-solves-hard-problem',
    trapName: 'Claiming Seth’s Beast Machine Directly Solves Chalmers’ Hard Problem',
    subfield: 'self-model-predictive-neuro',
    severity: 'Subtle',
    confusedPair: 'The Real Problem of Consciousness vs. The Hard Problem',
    whySmartLearnersFallForIt:
      'Because Seth titles his book *A New Science of Consciousness*, students assume he claims to deduce qualia mathematically from equations.',
    exactDistinction:
      'Seth explicitly distinguishes Chalmers’ metaphysical **Hard Problem** from what he calls **The Real Problem**—explaining, predicting, and controlling specific phenomenological properties via predictive interoceptive and perceptual mechanisms.',
    primarySourceDisproof: 'Anil Seth, Being You (2021), Ch. 1–2: explicitly brackets the Hard Problem to dissolve it progressively via the Real Problem.',
    quickDiagnosticTest: 'Does Seth claim a direct a priori deduction of qualia? No—he pursues mechanistic Real-Problem explanation.',
  },
  {
    id: 'dist-attenuation-means-blindness',
    trapName: 'Equating Sensory Attenuation with Total Somatosensory Numbness',
    subfield: 'self-model-predictive-neuro',
    severity: 'Classic',
    confusedPair: 'Precision Down-Weighting (Attenuation) vs. Complete Sensory Deafferentation',
    whySmartLearnersFallForIt:
      'Hohwy/Friston write that sensory precision must be attenuated to initiate movement, sounding as if the limb goes numb.',
    exactDistinction:
      'Sensory attenuation reduces *prediction-error gain* selectively for expected self-generated sensations (making self-tickling weak), while unexpected external obstacles still immediately register.',
    primarySourceDisproof: 'Blakemore, Wolpert & Frith (1998); Brown, Adams & Friston (2013).',
    quickDiagnosticTest: 'You still feel a sharp pin if you accidentally poke yourself—gain is damped, not severed.',
  },
  {
    id: 'dist-capgras-equals-prosopagnosia',
    trapName: 'Confusing Capgras Delusion with Prosopagnosia',
    subfield: 'computational-psychiatry-nosology',
    severity: 'Lethal',
    confusedPair: 'Capgras (Intact Recognition, Lost Autonomic Familiarity) vs. Prosopagnosia (Lost Recognition, Preserved Autonomic Familiarity)',
    whySmartLearnersFallForIt:
      'Both involve bizarre facial-processing deficits in neurology and cognitive neuropsychiatry.',
    exactDistinction:
      'They form a classic **double dissociation**! Prosopagnosia cannot consciously name familiar faces yet preserves covert skin-conductance (SCR) arousal; Capgras consciously recognizes the face perfectly yet lacks autonomic SCR—plus has Factor 2 belief-evaluation failure.',
    primarySourceDisproof: 'Ellis & Young (1990); Tranel & Damasio (1985, 1995); Coltheart et al. (2011).',
    quickDiagnosticTest: 'Ask: "Can the patient say *that looks exactly like my wife*?" Yes = Capgras; No = Prosopagnosia.',
  },
  {
    id: 'dist-grief-is-hda-disorder',
    trapName: 'Assuming High Subjective Pain Equals Wakefieldian Disorder',
    subfield: 'computational-psychiatry-nosology',
    severity: 'Classic',
    confusedPair: 'Normative Harm / Distress vs. Evolutionary Dysfunction',
    whySmartLearnersFallForIt:
      'Clinically, intense suffering triggers empathy and treatment—making it easy to collapse harm into disorder.',
    exactDistinction:
      'Under Wakefield’s HDA, normal bereavement grief is deeply *harmful/painful* yet reflects an *intact* evolved attachment response, NOT a biological dysfunction—why Wakefield opposed dropping the DSM-5 bereavement exclusion.',
    primarySourceDisproof: 'Wakefield (1992); Horwitz & Wakefield, The Loss of Sadness (2007).',
    quickDiagnosticTest: 'Ask both halves of HDA: Harm? Yes. Broken evolutionary mechanism? No → Not a disorder.',
  },
  {
    id: 'dist-looping-means-unreal',
    trapName: 'Inferring from Hacking’s Looping Effects That Disorders Are Pure Fiction',
    subfield: 'computational-psychiatry-nosology',
    severity: 'Subtle',
    confusedPair: 'Interactive/Social Looping vs. Anti-Realist Fictionalism',
    whySmartLearnersFallForIt:
      'Social constructivists sometimes cite Hacking to claim DSM categories are arbitrary inventions.',
    exactDistinction:
      'Rachel Cooper and Ian Hacking show that **interactive feedback** (labels reshaping symptom presentation) can coexist with real neurobiological mechanisms—just as literacy or stigma shapes real conditions without fabricating them out of thin air.',
    primarySourceDisproof: 'Rachel Cooper, Classifying Madness (2005); Hacking (1995, 1998).',
    quickDiagnosticTest: 'Ask: "Does cultural feedback erase biological causality?" No—it interacts with it.',
  },
  {
    id: 'dist-one-factor-vs-two-factor-split',
    trapName: 'Forgetting Maher’s Positive Contribution When Refuting One-Factor Theory',
    subfield: 'computational-psychiatry-nosology',
    severity: 'Subtle',
    confusedPair: 'Rejecting Factor 1 *Sufficiency* vs. Rejecting Factor 1 *Explanatory Role*',
    whySmartLearnersFallForIt:
      'Since Coltheart uses vmPFC patients to refute Maher, students think Factor 1 plays zero role in Two-Factor Theory.',
    exactDistinction:
      'Two-Factor Theory actually *incorporates* Maher’s core insight as **Factor 1** (anomalous experiences drive the *content/theme* of monothematic delusions), rejecting only Maher’s claim that normal reasoning alone suffices without Factor 2.',
    primarySourceDisproof: 'Davies, Coltheart, Langdon & Breen (2001): explicitly credit Maher for Factor 1 thematic explanation.',
    quickDiagnosticTest: 'Does Two-Factor deny Factor 1? No—it adds Factor 2!',
  },
  {
    id: 'dist-computational-ready-for-clinic',
    trapName: 'Overclaiming Single-Patient Diagnostic Precision in Computational Psychiatry',
    subfield: 'computational-psychiatry-nosology',
    severity: 'Subtle',
    confusedPair: 'Group-Level Mechanistic Insight vs. Individual Clinical Parameter Reliability',
    whySmartLearnersFallForIt:
      'Elegant Bayesian equations and colorful trajectories make precision psychiatry look clinically turnkey today.',
    exactDistinction:
      'Current computational phenotyping faces severe **parameter identifiability** and modest test–retest reliability challenges at the single-patient level (Huys et al. 2016), remaining primarily a translational research tool.',
    primarySourceDisproof: 'Huys, Maia & Frank, Nature Neuroscience (2016); Stephan & Mathys (2014).',
    quickDiagnosticTest: 'Separate group-average Bayesian model significance from single-patient clinical out-of-sample accuracy.',
  },
  {
    id: 'dist-parity-means-no-regulation',
    trapName: 'Reading Levy’s Parity Principle as Unconditional Pro-Enhancement Libertarianism',
    subfield: 'neuroethics-enhancement-bci',
    severity: 'Classic',
    confusedPair: 'Equal Moral Scrutiny Criteria (Parity) vs. Blanket Moral Approval',
    whySmartLearnersFallForIt:
      'Because Parity dismantles "yuck factor" bans on pills, critics think Levy ignores risks and inequality.',
    exactDistinction:
      'Parity works *bi-directionally*: if an internal stimulant causes addiction, coercive workplace pressure, or unfair access, Parity condemns it—and equally challenges unjust external advantages.',
    primarySourceDisproof: 'Neil Levy, Neuroethics (2007), Ch. 2–3.',
    quickDiagnosticTest: 'Does Parity remove safety/justice objections? No—it removes *location-only* objections.',
  },
  {
    id: 'dist-neurorights-read-write-blur',
    trapName: 'Collapsing Mental Privacy into Mental Integrity',
    subfield: 'neuroethics-enhancement-bci',
    severity: 'Subtle',
    confusedPair: 'Mental Privacy (Unauthorized Access/Decoding) vs. Mental Integrity (Unauthorized Alteration/Harm)',
    whySmartLearnersFallForIt:
      'Both belong to Ienca & Andorno’s 2017 neurorights quartet and concern brain tech.',
    exactDistinction:
      '**Mental Privacy** guards against non-consensual *reading/commodification* of neural data; **Mental Integrity** guards against unauthorized *writing/manipulation/hacking* of neural circuits and mental functioning.',
    primarySourceDisproof: 'Ienca & Andorno, Life Sciences, Society and Policy (2017).',
    quickDiagnosticTest: 'Reading decoded thought = Privacy; Hacking stimulation pulse = Integrity.',
  },
  {
    id: 'dist-dbs-true-self-essentialism',
    trapName: 'Treating Untreated Chronic Illness as the "Authentic True Self" Against DBS',
    subfield: 'neuroethics-enhancement-bci',
    severity: 'Subtle',
    confusedPair: 'Pre-Surgical Baseline Essentialism vs. Reflective-Endorsement Authenticity',
    whySmartLearnersFallForIt:
      'Post-DBS mood changes can look "artificial" because electricity caused them.',
    exactDistinction:
      'Pugh, Maslen & Savulescu (2017) and Baylis (2013) show untreated OCD/depression can itself alienate a patient from their reflectively endorsed values—so effective DBS often *restores* authenticity rather than erasing it.',
    primarySourceDisproof: 'Pugh, Maslen & Savulescu (2017); Françoise Baylis (2013).',
    quickDiagnosticTest: 'Ask whether the patient *reflectively endorses* their post-DBS desires and values.',
  },
  {
    id: 'dist-tang-covert-telepathy',
    trapName: 'Exaggerating 2023–2025 Semantic fMRI Decoders into Covert Mind-Reading',
    subfield: 'neuroethics-enhancement-bci',
    severity: 'Classic',
    confusedPair: 'Cooperative Subject-Calibrated Semantic Decoding vs. Unconsented Covert Telepathy',
    whySmartLearnersFallForIt:
      'Headlines about "AI reads minds from brain scans" omit calibration and cooperation constraints.',
    exactDistinction:
      'Tang et al. (2023) reconstructed continuous semantic gist *only* after extensive individualized scanner training and active subject cooperation—failing immediately when subjects actively resisted or shifted mental tasks.',
    primarySourceDisproof: 'Jerry Tang et al., Nature Neuroscience (2023): explicitly tested and confirmed non-cooperation failure.',
    quickDiagnosticTest: 'Did the decoder work without hours of personal scanner calibration and cooperation? Currently No.',
  },
  {
    id: 'dist-greene-cohen-vs-berker',
    trapName: 'Conflating Greene’s Moral Psychology fMRI Argument with Greene–Cohen’s Neurolaw Thesis',
    subfield: 'neuroethics-enhancement-bci',
    severity: 'Lethal',
    confusedPair: 'Deontological vs. Utilitarian Moral Judgment fMRI (Greene 2001/2008) vs. Retributivism Collapse in Law (Greene & Cohen 2004)',
    whySmartLearnersFallForIt:
      'Joshua Greene is the lead author of both landmark neuroethics papers.',
    exactDistinction:
      'Greene’s trolley fMRI work (targeted by Berker 2009) argues emotional deontological intuitions track morally irrelevant personal force; **Greene & Cohen (2004)** (targeted by Morse 2006) argue neuro-determinism will dissolve retributive criminal punishment in favor of consequentialist deterrence.',
    primarySourceDisproof: 'Greene et al. (2001, 2004 Neuron) vs. Greene & Cohen (2004 Phil. Trans. R. Soc. B).',
    quickDiagnosticTest: 'Trolley/vmPFC vs. dlPFC = moral psychology; Mr. Puppet/retributivism vs. consequentialism = neurolaw.',
  },
];
