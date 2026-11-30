import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'nsp-q141',
    number: 141,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Monothetic vs. Polythetic Diagnostic Criteria',
    sourceAnchor: 'APA DSM-5-TR (2022); Kendler (2016)',
    stem: 'What distinguishes a **polythetic** DSM diagnostic category (like Major Depressive Disorder) from a **monothetic** category?',
    options: [
      'A polythetic category requires patients to speak five languages fluently.',
      'A monothetic category relies exclusively on horoscope dates.',
      'Polythetic categories guarantee zero symptom overlap between different patients.',
      'A polythetic category requires meeting a threshold subset (e.g., 5 of 9 criteria) with no single mandatory symptom shared by all patients, whereas a monothetic category requires one or more universal essential features.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Polythetic rules ("any M of N items") deliberately abandon Aristotelian single-essence definitions, creating vast internal heterogeneity (e.g., two MDD patients sharing almost no symptoms).',
    teachingTakeaway:
      'Monothetic = every member shares the essence; Polythetic = "pick any 5 from the menu."',
    distractorAnalysis: {
      0: { trapName: 'Etymological Pun', whyTempting: 'Sounds like "polyglot."', refutation: '"Polythetic" means multiple defining traits arranged together.' },
      1: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'Monothetic refers to classical single-essence criteria.' },
      2: { trapName: 'Heterogeneity Reversal', whyTempting: 'Sounds tidy.', refutation: 'Polythetic rules *maximize* within-category symptom heterogeneity.' },
    },
  },
  {
    id: 'nsp-q142',
    number: 142,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'DSM-5 Heterogeneity Combinatorics (Galatzer-Levy & Bryant)',
    sourceAnchor: 'Galatzer-Levy & Bryant, Perspectives on Psychological Science (2013); Zimmerman et al. (2015)',
    stem: 'What empirical shock did Galatzer-Levy and Bryant (2013) calculate regarding **DSM-5 Post-Traumatic Stress Disorder (PTSD)** polythetic combinations?',
    options: [
      'Only two symptom combinations exist in DSM-5 PTSD.',
      'DSM-5’s 20 symptoms across 4 clusters yield **636,120 distinct symptom combinations** qualifying for the identical PTSD diagnosis.',
      'Polythetic rules reduce PTSD heterogeneity to zero.',
      'Every PTSD patient in the world exhibits the exact same three symptoms.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Galatzer-Levy & Bryant proved mathematically that DSM-5 PTSD permits 636,120 distinct diagnostic permutations—dramatically exposing why polythetic syndromic labels struggle to isolate unified causal brain mechanisms.',
    teachingTakeaway:
      '636,120 ways to have "PTSD" under one DSM-5 label = the mathematical face of the validity crisis.',
    distractorAnalysis: {
      0: { trapName: 'Underestimation Error', whyTempting: 'None.', refutation: 'Even simpler MDD permits hundreds of profiles.' },
      2: { trapName: 'Direction Reversal', whyTempting: 'None.', refutation: 'Polythetic combinations generate extreme heterogeneity.' },
      3: { trapName: 'Monothetic Illusion', whyTempting: 'Reflects textbook prototype bias.', refutation: 'Real polythetic combinations explode combinatorially.' },
    },
  },
  {
    id: 'nsp-q143',
    number: 143,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'RDoC Six Functional Domains',
    sourceAnchor: 'NIMH RDoC Matrix (Cuthbert & Insel, 2013; updated 2019)',
    stem: 'Which set accurately reflects core functional domains within the NIMH **Research Domain Criteria (RDoC)** matrix?',
    options: [
      '**Negative Valence Systems, Positive Valence Systems, Cognitive Systems, Systems for Social Processes, Arousal/Regulatory Systems, and Sensorimotor Systems.**',
      'Financial Credit Score, Marital Status, and Employment.',
      'Only Astrological Houses and Temperaments.',
      'Strictly Freudian Id, Ego, and Superego drives.',
    ],
    correctIndex: 0,
    correctExplanation:
      'NIMH expanded the initial five RDoC domains to six in 2019 by adding Sensorimotor Systems alongside Negative Valence, Positive Valence, Cognitive, Social, and Arousal/Regulatory domains.',
    teachingTakeaway:
      'RDoC organizes transdiagnostic brain research into 6 dimensional behavioral-circuit domains across multi-scale units.',
    distractorAnalysis: {
      1: { trapName: 'Sociodemographic Drift', whyTempting: 'Social determinants matter clinically.', refutation: 'These are not RDoC’s neurobehavioral functional domains.' },
      2: { trapName: 'Pseudoscience Foil', whyTempting: 'None.', refutation: 'RDoC uses validated neuroscience constructs.' },
      3: { trapName: 'Psychodynamic Anachronism', whyTempting: 'Historical psychiatry.', refutation: 'RDoC replaces psychodynamic metapsychology with circuit constructs.' },
    },
  },
  {
    id: 'nsp-q144',
    number: 144,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'HiTOP vs. RDoC Dimensional Nosologies',
    sourceAnchor: 'Kotov et al., Journal of Abnormal Psychology (2017); Michelini et al. (2021)',
    stem: 'How does the **Hierarchical Taxonomy of Psychopathology (HiTOP)** complement NIMH **RDoC** in post-DSM dimensional nosology?',
    options: [
      'HiTOP returns to binary DSM checklists.',
      'While RDoC builds **bottom-up** from neurobiological circuits/behaviors, HiTOP builds **top-down/psychometrically** from quantitative symptom covariation (spectra like Internalizing, Thought Disorder, Externalizing) to bridge clinical presentation with RDoC mechanisms.',
      'HiTOP bans factor analysis from psychology.',
      'HiTOP forbids linking symptoms to RDoC circuits.',
    ],
    correctIndex: 1,
    correctExplanation:
      'HiTOP organizes empirically observed clinical symptoms into hierarchical quantitative dimensions (p-factor → spectra → subfactors → traits), offering clinical precision that maps far more cleanly onto RDoC neuro-circuits than binary DSM bins.',
    teachingTakeaway:
      'RDoC = bottom-up circuit-to-behavior; HiTOP = top-down quantitative symptom hierarchy—meeting in the middle.',
    distractorAnalysis: {
      0: { trapName: 'Categorical Reversal', whyTempting: 'Both classify symptoms.', refutation: 'HiTOP is explicitly *dimensional*, rejecting binary DSM cutoffs.' },
      2: { trapName: 'Method Inversion', whyTempting: 'None.', refutation: 'HiTOP is built entirely on structural equation modeling and factor analysis.' },
      3: { trapName: 'Silo Fabrication', whyTempting: 'None.', refutation: 'Michelini et al. (2021) explicitly cross-walked HiTOP spectra with RDoC domains.' },
    },
  },
  {
    id: 'nsp-q145',
    number: 145,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Boorse’s Theoretical Disease vs. Practical Illness',
    sourceAnchor: 'Christopher Boorse, Philosophy & Public Affairs (1975) & Philosophy of Science (1977)',
    stem: 'Why does Christopher Boorse sharply separate **theoretical "disease"** from clinical **"illness"** within his Biostatistical Theory?',
    options: [
      'Illness is value-free while disease is a subjective feeling.',
      'Boorse claims doctors should never treat clinical illnesses.',
      'Disease is a strictly **value-free biological fact** (subnormal part-function in a reference class), whereas *illness* adds evaluative clinical judgments (undesirability, incapacity, warranting medical care).',
      'Disease applies only to plants while illness applies only to humans.',
    ],
    correctIndex: 2,
    correctExplanation:
      'By partitioning value-free *disease* (medical pathology in biology/physiology) from normative *illness* (serious, incapacitating disease calling for treatment), Boorse aims to insulate foundational medical science from cultural relativism.',
    teachingTakeaway:
      'Boorse’s split: Disease = objective statistical pathology; Illness = disease bad enough to treat.',
    distractorAnalysis: {
      0: { trapName: 'Exact Inversion', whyTempting: 'Swaps the pair.', refutation: '*Disease* is value-free theoretical concept; *illness* is normative/practical.' },
      1: { trapName: 'Therapeutic Nihilism', whyTempting: 'None.', refutation: 'Boorse merely separates scientific taxonomy from clinical ethics.' },
      3: { trapName: 'Species Fabrication', whyTempting: 'None.', refutation: 'Boorse applies BST across species.' },
    },
  },
  {
    id: 'nsp-q146',
    number: 146,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Wakefield’s Critique of Boorse’s Reference Class & Goal-Contribution',
    sourceAnchor: 'Jerome C. Wakefield (1992); Kingma (2007)',
    stem: 'What deeper philosophical objection do **Wakefield (1992)** and **Elselijn Kingma (2007)** raise against Boorse’s appeal to statistical **reference classes**?',
    options: [
      'Choosing which reference-class divisions count as "natural" (e.g., age and sex, *yet excluding* blood-pressure risk groups, obesity, or genetic variants) cannot be derived from pure value-free statistics alone—smuggling hidden normative or evolutionary judgments.',
      'Reference classes work only if every human is identical.',
      'Boorse’s theory fails to mention biology.',
      'Statistics cannot measure human height or heart rate.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kingma’s famous critique asks: why are age and sex legitimate reference classes in BST, while "heavy smokers" or "people with Down syndrome" are excluded? Selecting *healthy* reference classes covertly presupposes an evaluative or evolutionary norm of proper biological design.',
    teachingTakeaway:
      'Kingma’s razor against Boorse: if "heavy drinkers" were a reference class, cirrhosis wouldn’t be subnormal—choosing reference classes isn’t purely value-free!',
    distractorAnalysis: {
      1: { trapName: 'Uniformity Strawman', whyTempting: 'None.', refutation: 'Reference classes exist *because* humans vary by age and sex.' },
      2: { trapName: 'Oversimplification', whyTempting: 'None.', refutation: 'BST explicitly invokes biological survival and reproduction.' },
      3: { trapName: 'Measurement Denial', whyTempting: 'None.', refutation: 'Physiological distributions are easily measured.' },
    },
  },
  {
    id: 'nsp-q147',
    number: 147,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Wakefield’s HDA vs. Evolutionary Mismatch & Spandrels',
    sourceAnchor: 'Murphy & Woolfolk, Philosophy, Psychiatry, & Psychology (2000); Wakefield (2000)',
    stem: 'Why do **Dominic Murphy and Robert Woolfolk (2000)** challenge Wakefield’s reliance on **selected-effect evolutionary dysfunction** in psychiatry?',
    options: [
      'Because evolutionary selection never shaped mammalian brains.',
      'Because Wakefield’s HDA forbids all psychotherapy.',
      'Because many psychiatric symptoms could reflect intact mechanisms misfiring in modern environments (**evolutionary mismatch**) or failures of non-selected developmental byproducts (**spandrels**) rather than single directly selected mental modules.',
      'Because natural selection occurred only after 1950.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Murphy & Woolfolk point out that reverse-engineering Pleistocene selected effects for complex prefrontal/affective circuits is epistemically tenuous, and severe breakdowns of non-selected cognitive capacities (like reading/alexia or spandrels) still count clinically as disorders.',
    teachingTakeaway:
      'Reading wasn’t evolved by Pleistocene selection, yet severe acquired alexia is still a brain disorder—stressing Wakefield’s strict selected-effect test.',
    distractorAnalysis: {
      0: { trapName: 'Anti-Evolution Foil', whyTempting: 'None.', refutation: 'Murphy fully accepts brain evolution.' },
      1: { trapName: 'Clinical Fabrication', whyTempting: 'None.', refutation: 'Wakefield strongly supports clinical care.' },
      3: { trapName: 'Chronology Absurdity', whyTempting: 'None.', refutation: 'Obviously false.' },
    },
  },
  {
    id: 'nsp-q148',
    number: 148,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'DSM-5 Bereavement Exclusion Controversy',
    sourceAnchor: 'Horwitz & Wakefield, The Loss of Sadness (2007); Wakefield (2013)',
    stem: 'Why did Jerome Wakefield sharply criticize **DSM-5 (2013)** for removing the **bereavement exclusion** from Major Depressive Disorder?',
    options: [
      'Because intense painful sorrow after losing a loved one is an **intact evolved attachment response** (harm without dysfunction)—so diagnosing it via a 2-week checklist medicalizes normal human grief.',
      'Because grief naturally strengthens short-term working memory.',
      'Because DSM-5 banned bereavement counseling altogether.',
      'Because grieving people never experience sadness or insomnia.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under HDA, intense grief satisfies the *harm* prong while lacking biological *dysfunction*; removing the DSM-IV bereavement exclusion risked conflating normal reactive sorrow with endogenous depressive pathology.',
    teachingTakeaway:
      'Wakefield’s flagship case study: Normal grief = high distress + ZERO evolutionary dysfunction.',
    distractorAnalysis: {
      1: { trapName: 'Cognitive Myth', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Policy Fabrication', whyTempting: 'None.', refutation: 'DSM-5 expanded MDD eligibility rather than banning grief care.' },
      3: { trapName: 'Symptom Denial', whyTempting: 'None.', refutation: 'Grieving individuals *do* meet insomnia/sadness/appetite criteria—that’s the whole diagnostic danger!' },
    },
  },
  {
    id: 'nsp-q149',
    number: 149,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Szasz’s Lesion Criterion & Neuro-Psychiatric History',
    sourceAnchor: 'Thomas Szasz (1961); Kendell (1975); Cooper (2007)',
    stem: 'What historical medical example is most often cited to expose a fatal flaw in **Thomas Szasz’s** strict "visible cellular lesion" standard for real disease?',
    options: [
      'Medical science stopped discovering new pathology after 1880.',
      'Broken tibias lack any visible anatomical change on X-rays.',
      'Szasz proved depression is caused by bacterial infection of fingernails.',
      'Conditions like **neurosyphilis (general paresis of the insane)**, epilepsy, and Parkinson’s disease were once categorized as mysterious "mental/moral illnesses" before microscopy, EEG, and neurochemistry revealed their physical pathology—showing lack of a *currently visible* lesion doesn’t prove absence of biological dysfunction.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Epilepsy and general paresis looked "non-lesional" until diagnostic resolution improved; moreover, modern functional connectivity, receptor, and synaptic-precision pathologies operate below gross necrotic lesions yet represent genuine biological dysfunction.',
    teachingTakeaway:
      'Absence of a gross tumor on a 1960 autopsy ≠ absence of real neurocomputational pathology.',
    distractorAnalysis: {
      0: { trapName: 'Progress Denial', whyTempting: 'None.', refutation: 'PET, 7T MRI, and genomics continually uncover sub-gross mechanisms.' },
      1: { trapName: 'Radiology Denial', whyTempting: 'None.', refutation: 'Fractures are paradigm structural lesions.' },
      2: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q150',
    number: 150,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Rachel Cooper’s "Classifying Madness" on Natural vs. Socially Shaped Kinds',
    sourceAnchor: 'Rachel Cooper, Classifying Madness (Springer, 2005)',
    stem: 'What central philosophical defense of psychiatric classification does **Rachel Cooper (2005)** develop against radical social constructivists?',
    options: [
      'Many psychiatric disorders reflect genuine **natural similarities / causal clusters** in nature—even though diagnostic boundaries are drawn by human interests and modified by Hacking’s **looping effects**.',
      'Psychiatric conditions are completely identical to planetary orbits.',
      'Social stigma plays zero role in psychiatric diagnosis.',
      'Only Huntington’s disease exists in psychiatry.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cooper defends a nuanced realism: natural kinds in biology and psychiatry need not have sharp boundaries or be socially untouched—multiple valid classifications can carve real overlapping causal similarities depending on clinical and scientific goals ("promiscuous realism" / Dupré-inspired).',
    teachingTakeaway:
      'Cooper = Promiscuous Realism: cultural niches and human interests help choose *which* cuts we draw, yet real biological clusters still constrain the map.',
    distractorAnalysis: {
      1: { trapName: 'Physics Simplification', whyTempting: 'None.', refutation: 'Cooper distinguishes messy biological/human kinds from astronomy.' },
      2: { trapName: 'Social Blindness', whyTempting: 'None.', refutation: 'Cooper carefully analyzes stigma, insurance, and looping.' },
      3: { trapName: 'Single-Disease Reduction', whyTempting: 'Huntington’s is a clear Mendelian exemplar.', refutation: 'Cooper applies realism across broader mood and psychotic clusters.' },
    },
  },
  {
    id: 'nsp-q151',
    number: 151,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Zachar’s "Imperfect Community" vs. Essentialism',
    sourceAnchor: 'Peter Zachar, A Metaphysics of Psychopathology (2014), Ch. 6–8',
    stem: 'Borrowing Nelson Goodman’s notion of an **"imperfect community,"** what point does Peter Zachar make about DSM categories like Personality Disorders or Schizophrenia?',
    options: [
      'Every patient in a psychiatric category shares one single necessary and sufficient chromosomal anomaly.',
      'Goodman proved mathematics cannot model symptom overlap.',
      'Clinicians dislike working together in community hospitals.',
      'Members of a diagnostic category resemble one another through **overlapping pairwise similarities** (A shares traits with B, B with C, C with D, while A and D share little directly)—making essentialist borders impossible yet pragmatic clustering valid.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In an Imperfect Community, every pair shares family-resemblance properties without any single shared core across the whole set—explaining why DSM polythetic sets resist crisp essences yet still track useful empirical neighborhoods.',
    teachingTakeaway:
      'Imperfect Community = family resemblance without a universal essence; still clinically actionable as a *Practical Kind*.',
    distractorAnalysis: {
      0: { trapName: 'Essentialist Flip', whyTempting: 'Opposite of Zachar.', refutation: 'Zachar explicitly rejects essentialist unity.' },
      1: { trapName: 'Math Denial', whyTempting: 'None.', refutation: 'Latent-class and network math model imperfect overlap routinely.' },
      2: { trapName: 'Sociological Pun', whyTempting: 'Word "community."', refutation: 'Refers to Goodman’s logical-classification problem in *The Structure of Appearance*.' },
    },
  },
  {
    id: 'nsp-q152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Murphy’s "Minimal" vs. "Strong" Medical Model',
    sourceAnchor: 'Dominic Murphy, Psychiatry in the Scientific Image (2006), Ch. 1–3',
    stem: 'Why does Dominic Murphy endorse a **broad/minimal medical model** over a **ruthlessly reductionist molecular model** in psychiatry?',
    options: [
      'Because while disorders involve dysfunctional causal mechanisms, those mechanisms span **multiple explanatory levels**—including cognitive representations, developmental history, and social stressors alongside genes and circuits.',
      'Because he thinks environmental stressors play zero causal role.',
      'Because he believes psychiatric explanations require *only* psychoanalysis.',
      'Because he denies neurons carry electrical charges.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Murphy resists "neuro-exclusivism": in interventionist mechanistic science (Craver/Woodward), social trauma, cognitive bias, and synaptic plasticity are all legitimate causal variables inside a multilevel psychiatric explanation.',
    teachingTakeaway:
      'Murphy’s Medical Model = Mechanistic + Multilevel (genes + circuits + cognition + environment), NOT molecules-only!',
    distractorAnalysis: {
      1: { trapName: 'Bio-Reductionism Flip', whyTempting: 'Describes extreme biological psychiatry.', refutation: 'Murphy explicitly includes environmental and cultural causation.' },
      2: { trapName: 'Anti-Neuroscience Caricature', whyTempting: 'None.', refutation: 'Murphy centers cognitive neuroscience heavily.' },
      3: { trapName: 'Physics Nonsense', whyTempting: 'None.', refutation: 'Obviously false.' },
    },
  },
  {
    id: 'nsp-q153',
    number: 153,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Capgras vs. Prosopagnosia Double Dissociation',
    sourceAnchor: 'Ellis & Young (1990); Bauer (1984); Tranel & Damasio (1985)',
    stem: 'What classic **double dissociation** in cognitive neuropsychology explains how **Capgras delusion** and **prosopagnosia** split facial processing into two pathways?',
    options: [
      'Both syndromes lose overt facial naming and keep identical skin-conductance spikes.',
      'Prosopagnosia makes loved ones look like impostors while Capgras causes total blindness.',
      'Prosopagnosia impairs **overt ventral visual recognition** while sparing covert **autonomic familiarity (SCR)**; Capgras preserves **overt recognition** while abolishing **autonomic familiarity**.',
      'Both syndromes stem from middle-ear cochlear damage.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bauer and Tranel & Damasio showed prosopagnosics fail to name familiar faces consciously yet still sweat subtly (SCR) to loved ones; Ellis & Young (1990) predicted Capgras would show the *mirror image*: intact conscious identification with flat SCR.',
    teachingTakeaway:
      'Dual-route face processing: Ventral ("who is that?") vs. Dorsal/Limbic ("gut familiarity"). Prosopagnosia breaks route 1; Capgras breaks route 2.',
    distractorAnalysis: {
      0: { trapName: 'No-Dissociation Error', whyTempting: 'None.', refutation: 'Their opposite autonomic profiles form the canonical double dissociation.' },
      1: { trapName: 'Syndromic Swap', whyTempting: 'Reverses both.', refutation: 'Capgras produces the impostor belief; prosopagnosia is face-blindness.' },
      3: { trapName: 'Anatomical Nonsense', whyTempting: 'None.', refutation: 'Facial pathways run through fusiform gyrus and limbic-autonomic connections.' },
    },
  },
  {
    id: 'nsp-q154',
    number: 154,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Factor 2 Localization in Two-Factor Delusion Theory',
    sourceAnchor: 'Coltheart, Langdon & McKay (2011); Darby et al. (2017)',
    stem: 'Across Capgras, Cotard, somatoparaphrenia, and Mirrored-Self Misidentification, where does Coltheart’s **Two-Factor Theory** locate the shared **Factor 2** belief-evaluation impairment?',
    options: [
      'In peripheral autonomic sweat glands of the palm.',
      'In the lumbar spinal cord.',
      'In **right lateral prefrontal cortex** (ventrolateral / dorsolateral frontal regions responsible for hypothesis rejection and reality monitoring).',
      'In primary visual cortex (V1) exclusively.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Lesion analyses across diverse monothematic delusions consistently implicate right frontal/prefrontal damage (alongside specific Factor 1 posterior/affective lesions) as disrupting domain-general belief evaluation.',
    teachingTakeaway:
      'Factor 1 lesions vary by delusion theme; Factor 2 converges repeatedly on **right prefrontal belief-evaluation networks**.',
    distractorAnalysis: {
      0: { trapName: 'Effector Confusion', whyTempting: 'SCR measures sweat glands.', refutation: 'Palmar sweat glands are *outputs* reflecting Factor 1 autonomic disconnection, not Factor 2 reasoning.' },
      1: { trapName: 'Spinal Nonsense', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Sensory-Only Localization', whyTempting: 'V1 is visual.', refutation: 'V1 deficits produce scotomas, not unshakeable impostor beliefs.' },
    },
  },
  {
    id: 'nsp-q155',
    number: 155,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Darby et al. (2017) Lesion Network Mapping of Delusions',
    sourceAnchor: 'R. Ryan Darby, Laganiere, Pascual-Leone, Prasad & Fox, Brain (2017)',
    stem: 'How did **Darby et al. (2017)** use **lesion network mapping** (functional connectivity from focal stroke sites) to test Coltheart’s **Two-Factor Theory** across 17 cases of delusional misidentification?',
    options: [
      'They proved Capgras patients lack all visual cortex neurons.',
      'Even though heterogeneous stroke locations didn’t overlap anatomically, **16 of 17** functionally connected simultaneously to *both* the **left retrosplenial cortex** (familiarity, Factor 1) AND the **right frontal cortex** (expectation/belief evaluation, Factor 2).',
      'They found strokes happened only in the cerebellum.',
      'They proved no stroke can ever cause a delusion.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Darby et al. provided striking connectomic support for Two-Factor Theory: anatomically scattered lesions causing Capgras/Fregoli shared dual functional connectivity simultaneously with familiarity nodes (retrosplenial) and right frontal belief-evaluation nodes.',
    teachingTakeaway:
      '2017 Connectomic breakthrough: scattered single lesions can trigger *both* Factor 1 and Factor 2 simultaneously via dual network hubs!',
    distractorAnalysis: {
      0: { trapName: 'Sensory Ablation Error', whyTempting: 'None.', refutation: 'Visual recognition remains intact.' },
      2: { trapName: 'Anatomical Misreport', whyTempting: 'None.', refutation: 'Lesions spanned cortical/subcortical sites connected to retrosplenial + right frontal networks.' },
      3: { trapName: 'Empirical Denial', whyTempting: 'None.', refutation: 'Focal strokes regularly precipitate monothematic delusions.' },
    },
  },
  {
    id: 'nsp-q156',
    number: 156,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Jumping to Conclusions (JTC) Bias & Beads Task',
    sourceAnchor: 'Garety, Hemsley & Wessely (1991); Dudley et al. (2016)',
    stem: 'In cognitive research on delusions using the **Beads Task** (drawing colored beads from one of two hidden 85:15 jars), what reasoning pattern characterizes the **"Jumping to Conclusions" (JTC)** data-gathering bias?',
    options: [
      'Delusional patients make high-confidence decisions after viewing markedly **fewer beads** (often just 1–2 draws) than healthy controls—reflecting reduced evidence thresholds or altered prior/noise precision.',
      'Delusional patients always demand 50 beads before guessing.',
      'Patients refuse to participate unless given money.',
      'Patients guess completely at random without looking at bead colors.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Across meta-analyses (Dudley et al. 2016), delusional patients gather significantly less data ("draws to decision") before committing with high certainty—a cognitive signature linked computationally to lowered decision-evidence thresholds or aberrant sensory-error precision.',
    teachingTakeaway:
      'Beads Task JTC = high certainty after 1–2 draws (computational signature of hasty belief commitment).',
    distractorAnalysis: {
      1: { trapName: 'Over-Caution Reversal', whyTempting: 'Obsessive patients check repeatedly.', refutation: 'Delusional cohorts typically show *fewer* draws to decision.' },
      2: { trapName: 'Motivational Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Random Noise Myth', whyTempting: 'None.', refutation: 'Decisions consistently match the first bead’s color prematurely.' },
    },
  },
  {
    id: 'nsp-q157',
    number: 157,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Kapur’s Explanation of Antipsychotic Action Delay',
    sourceAnchor: 'Shitij Kapur, American Journal of Psychiatry (2003)',
    stem: 'According to Shitij Kapur (2003), why do **D2 dopamine receptor blockers** alleviate emotional distress and salience preoccupation quickly, whereas fixed delusional beliefs take weeks to fade?',
    options: [
      'Because D2 blockade rapidly dampens **ongoing aberrant salience** ("turning off the faulty highlighter"), while cognitive unlearning of already-crystallized delusional narratives requires gradual psychological re-evaluation over weeks.',
      'Because D2 receptors grow exclusively on fingernails.',
      'Because antipsychotics erase all childhood memories instantaneously.',
      'Because antipsychotics take three weeks just to enter the bloodstream.',
    ],
    correctIndex: 0,
    correctExplanation:
      'PET studies show D2 occupancy happens within hours/days; Kapur explains the clinical delay cleanly: blocking D2 halts *new* aberrant salience immediately, giving the mind calm space over weeks to extinguish old explanatory delusions.',
    teachingTakeaway:
      'Antipsychotics kill the *aberrant salience spark* on day 1; *cognitive extinction* of the delusional story takes weeks.',
    distractorAnalysis: {
      1: { trapName: 'Anatomy Nonsense', whyTempting: 'None.', refutation: 'D2 receptors sit densely in striatum.' },
      2: { trapName: 'Amnesia Caricature', whyTempting: 'None.', refutation: 'Antipsychotics do not wipe episodic memories.' },
      3: { trapName: 'Pharmacokinetic Myth', whyTempting: 'Old textbook misconception.', refutation: 'D2 blockade occurs within hours—not weeks.' },
    },
  },
  {
    id: 'nsp-q158',
    number: 158,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Powers, Mathys & Corlett (2017): Conditioned Hallucinations & Strong Priors',
    sourceAnchor: 'Albert R. Powers, Christoph Mathys & Philip R. Corlett, Science (2017)',
    stem: 'In Powers, Mathys, and Corlett’s (2017) Pavlovian **conditioned-hallucinations** experiment (pairing visual checkerboards with faint tones), what distinguished **hallucination-prone** participants computationally?',
    options: [
      'They performed identically to control participants with zero computational differences.',
      'They exhibited **hyper-precise top-down perceptual priors** (hearing the checkerboard-predicted tone even when no tone was played) and **lower volatility-updating**, showing resistance to revising sensory expectations.',
      'They possessed zero auditory nerves.',
      'They refused to trust any visual cue.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Using Hierarchical Gaussian Filter (HGF) modeling, Powers et al. showed that voice-hearers (both clinical psychosis and non-clinical psychics) weighted top-down conditioned priors abnormally heavily over absent auditory input, updating beliefs sluggishly when contingencies reversed.',
    teachingTakeaway:
      'Conditioned hallucinations (Science 2017): over-weighted top-down sensory priors literally conjure absent sounds—regardless of clinical distress.',
    distractorAnalysis: {
      0: { trapName: 'Null-Result Distortion', whyTempting: 'None.', refutation: 'HGF parameter modeling robustly separated hallucinating vs. non-hallucinating cohorts.' },
      2: { trapName: 'Deafness Foil', whyTempting: 'None.', refutation: 'Participants had normal hearing thresholds.' },
      3: { trapName: 'Prior Reversal', whyTempting: 'Weak priors appear in some illusions (hollow-mask).', refutation: 'In *conditioned hallucinations*, hallucination-proneness tracked *stronger* perceptual priors!' },
    },
  },
  {
    id: 'nsp-q159',
    number: 159,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'The Hollow-Mask Illusion Paradox in Schizophrenia',
    sourceAnchor: 'Dima et al. (2009); Fletcher & Frith (2009); Adams et al. (2013)',
    stem: 'Why are patients with acute schizophrenia *less fooled* by the **Hollow-Mask Illusion** (where healthy controls mistakenly see a concave hollow face mask as convex) while simultaneously experiencing strong high-level delusions?',
    options: [
      'Because schizophrenia improves 20/20 retinal sharpness.',
      'Because healthy brains rely on a strong low-level visual **convex-face prior**; in schizophrenia, **weakened low-level sensory/perceptual priors** (paired with high precision on bottom-up shading cues) prevent normal perceptual illusion while pushing unexplained error upward to forge rigid **hyper-precise cognitive priors**.',
      'Because patients cannot recognize human faces at all.',
      'Because hollow masks invert electromagnetic gravity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'This famous predictive-coding distinction resolves an apparent contradiction: *lower-level* perceptual priors (like "faces are convex") can be weakened in schizophrenia (less hollow-mask illusion), allowing raw bottom-up prediction errors to cascade upward and lock *higher-level* cognitive priors into fixed delusions.',
    teachingTakeaway:
      'Schizophrenia ≠ "all priors strong" or "all priors weak": *weak perceptual priors* below + *rigid compensatory cognitive priors* above!',
    distractorAnalysis: {
      0: { trapName: 'Optics Fallacy', whyTempting: 'They see veridically!', refutation: 'Veridical hollow-mask perception reflects *reduced top-down prior dominance*, not superhuman eyes.' },
      2: { trapName: 'Prosopagnosia Drift', whyTempting: 'None.', refutation: 'Patients recognize faces normally.' },
      3: { trapName: 'Physics Nonsense', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q160',
    number: 160,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Borsboom’s Network Theory vs. Common-Cause Latent Models',
    sourceAnchor: 'Denny Borsboom, World Psychiatry (2017)',
    stem: 'How does **Denny Borsboom’s Network Theory of Mental Disorders** reject the classical DSM "latent common-cause" picture of depression?',
    options: [
      'By treating mental disorders not as symptoms radiating from one hidden underlying disease entity, but as **causal feedback networks of interacting symptoms** (e.g., insomnia → fatigue → poor concentration → guilt → worse insomnia) trapped in a self-sustaining attractor.',
      'By equating depression with a contagious airborne virus.',
      'By eliminating all psychological variables from mental health.',
      'By claiming insomnia, fatigue, and sad mood never co-occur.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whereas common-cause models assume a hidden essence ("Depression") independently triggers insomnia and guilt (like a lung tumor causes cough and weight loss), Borsboom’s Network Theory models symptoms *directly causing one another* in self-reinforcing hysteresis loops.',
    teachingTakeaway:
      'Common-cause = tumor → symptoms; Network Theory = symptom A → symptom B → symptom C → back to symptom A!',
    distractorAnalysis: {
      1: { trapName: 'Infectious Analogy', whyTempting: 'Common-cause analogy.', refutation: 'Viruses are classic latent common causes—the exact model Borsboom contrasts.' },
      2: { trapName: 'Eliminativist Error', whyTempting: 'None.', refutation: 'Network models center psychological and behavioral symptom nodes.' },
      3: { trapName: 'Clustering Denial', whyTempting: 'None.', refutation: 'Networks explain *why* symptoms tightly cluster.' },
    },
  },
  {
    id: 'nsp-q161',
    number: 161,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Capgras Delusion Core Neurocognitive Profile',
    sourceAnchor: 'Capgras & Reboul-Lachaux (1923); Ellis & Young (1990)',
    stem: 'What is the signature clinical belief defining **Capgras delusion**?',
    options: [
      'Believing a close loved one (spouse, parent, or pet) has been replaced by a physically identical **impostor**.',
      'Believing one cannot see any facial features on photographs.',
      'Believing one’s own body has died and organs are missing.',
      'Believing strangers in the street are one’s spouse in clever disguise.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Capgras is hypo-identification of a familiar person ("looks identical, yet lacks emotional familiarity → must be an impostor/double"), contrasting with Cotard ("I am dead") and Fregoli ("strangers are my familiar persecutor in disguise").',
    teachingTakeaway:
      'Capgras = identical look, missing warmth → impostor!',
    distractorAnalysis: {
      1: { trapName: 'Prosopagnosia Mix-up', whyTempting: 'Face disorder.', refutation: 'Capgras patients insist the impostor *looks completely identical*.' },
      2: { trapName: 'Cotard Mix-up', whyTempting: 'Both are monothematic delusions.', refutation: 'Nihilistic death beliefs define Cotard delusion.' },
      3: { trapName: 'Fregoli Mix-up', whyTempting: 'Opposite misidentification.', refutation: 'Seeing familiar people inside strangers defines Fregoli delusion.' },
    },
  },
  {
    id: 'nsp-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Hacking’s "Ecological Niche" for Transient Mental Illnesses',
    sourceAnchor: 'Ian Hacking, Mad Travelers (1998)',
    stem: 'What does Ian Hacking’s **"ecological niche"** metaphor explain about **transient mental illnesses** (like 19th-century hysterical fugue / *dromomania*)?',
    options: [
      'Mental illnesses occur strictly in rainforest biomes.',
      'Doctors deliberately infect patients in hospital gardens.',
      'Schizophrenia exists only in Europe.',
      'A transient psychiatric syndrome thrives only when four cultural vectors intersect—**medical taxonomy**, **cultural polarity** (e.g., tourism vs. vagrancy), **observability**, and **release**—and recedes when that historical niche vanishes.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *Mad Travelers*, Hacking showed why compulsive amnesic wandering flared briefly in late-1800s France and vanished—shaped by railway travel, military desertion tensions, Charcot/Tissié diagnostic framing, and social escape.',
    teachingTakeaway:
      'Some diagnostic expressions bloom inside specific historical-institutional "ecological niches" (taxonomy + social release).',
    distractorAnalysis: {
      0: { trapName: 'Literal Ecology Trap', whyTempting: 'Words "ecological niche."', refutation: 'Hacking’s niche is cultural-institutional, not botanical.' },
      1: { trapName: 'Conspiracy Foil', whyTempting: 'None.', refutation: 'Looping arises through unintentional institutional interactions.' },
      2: { trapName: 'Empirical Error', whyTempting: 'None.', refutation: 'Severe psychosis occurs globally across cultures.' },
    },
  },
  {
    id: 'nsp-q163',
    number: 163,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Lisa Bortolotti on Epistemic Innocence of Delusions',
    sourceAnchor: 'Lisa Bortolotti, Delusions and Other Irrational Beliefs (2010) & Mind & Language (2015)',
    stem: 'What provocative thesis does philosopher **Lisa Bortolotti** defend under **"Epistemic Innocence"** regarding some motivated or elaborated delusions?',
    options: [
      'Delusional patients never make any reasoning mistakes.',
      'Certain delusions can temporarily preserve psychological coherence, stave off catastrophic despair, or keep an agent **epistemically engaged** with the world when no rational non-delusional alternative is immediately accessible—giving them imperfect *epistemic benefits* despite falsehood.',
      'Epistemic innocence means psychiatry should never treat psychosis.',
      'Delusions are always 100% factually true.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bortolotti distinguishes epistemic *rationality* (which delusions violate) from *epistemic innocence* (an imperfect belief providing otherwise unavailable cognitive/motivational survival benefits in crisis, e.g., buffering paralyzing existential despair in reverse-Othello or anosognosia).',
    teachingTakeaway:
      'Epistemic Innocence = False and irrational, yet sometimes acting as an emergency cognitive splint when reality threatens total collapse.',
    distractorAnalysis: {
      0: { trapName: 'Hyper-Rationalist Caricature', whyTempting: 'Echoes Maher.', refutation: 'She explicitly catalogs biases and irrationalities in delusions.' },
      2: { trapName: 'Clinical Neglect Leap', whyTempting: 'None.', refutation: 'Recognizing emergency psychological buffering does not preclude compassionate care.' },
      3: { trapName: 'Truth Reversal', whyTempting: 'Word "innocence."', refutation: 'Bortolotti affirms delusions are false and epistemically flawed.' },
    },
  },
  {
    id: 'nsp-q164',
    number: 164,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Circular Inference: Ascending vs. Descending Loops',
    sourceAnchor: 'Jardri, Duverne, Litvak & Denève, Nature Communications (2017)',
    stem: 'In Jardri et al.’s (2017) **Circular Inference** experimental model using probabilistic Fisher’s bead tasks, what distinguishes **"ascending loops"** from **"descending loops"**?',
    options: [
      'Descending loops increase inhibitory GABAergic control infinitely.',
      'Ascending loops reverberate bottom-up sensory evidence into fake repeated confirmations (predicting **hallucination-like sensory over-counting**), whereas descending loops reverberate top-down priors into fake sensory inputs (predicting **rigid delusional conviction**).',
      'Ascending loops happen only in the feet while descending loops happen in the hands.',
      'Both loops require surgical lesion of the optic chiasm.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Jardri et al. proved mathematically and behaviorally that broken E/I balance lets sensory likelihoods loop upward repeatedly (*ascending loops*, tied to aberrant salience/hallucinations) or lets priors echo downward as fake data (*descending loops*, tied to stubborn delusions).',
    teachingTakeaway:
      'Ascending loop = sensory noise echoes into loud false alarms; Descending loop = your own belief echoes back as "objective evidence."',
    distractorAnalysis: {
      0: { trapName: 'Neurochemistry Inversion', whyTempting: 'GABA inhibits loops.', refutation: 'Circular inference stems from *reduced/impaired* inhibitory cancellation, not infinite GABA.' },
      2: { trapName: 'Anatomical Wordplay', whyTempting: 'Ascending/descending spinal tracts.', refutation: 'Refers to hierarchical cortical message-passing directions.' },
      3: { trapName: 'Optic Lesion Myth', whyTempting: 'None.', refutation: 'Circular inference reflects cortical E/I synaptic imbalance.' },
    },
  },
  {
    id: 'nsp-q165',
    number: 165,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'RDoC’s Risk of Neurobiological Reductionism',
    sourceAnchor: 'Lilienfeld & Treadway (2016); Weinberger, Glick & Klein (2015)',
    stem: 'What primary philosophical-clinical criticism have Scott Lilienfeld and Jerome Wakefield leveled at early **RDoC** enthusiasm?',
    options: [
      'RDoC includes far too much psychoanalysis and dream interpretation.',
      'RDoC relies solely on DSM-5 polythetic checklists.',
      'RDoC forbids measuring human genes or brain activity.',
      'RDoC risks **neurobiological reductionism ("neurocentrism")**—over-privileging neural circuit biomarkers while under-specifying subjective phenomenology, social context, and normative distress boundaries.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Critics noted that RDoC’s early matrix lacked a clear criterion distinguishing normal statistical tail variation on a circuit from genuine *Harmful Dysfunction*, and risked treating subpersonal circuit readouts as superior to clinical/social levels.',
    teachingTakeaway:
      'Circuit dimensions alone don’t automatically tell you *who is clinically ill* vs. *who sits at the tail of healthy variance*.',
    distractorAnalysis: {
      0: { trapName: 'Paradigm Reversal', whyTempting: 'None.', refutation: 'RDoC is biological/cognitive neuroscience.' },
      1: { trapName: 'DSM Confusion', whyTempting: 'None.', refutation: 'RDoC explicitly decouples research from DSM categories.' },
      2: { trapName: 'Method Denial', whyTempting: 'None.', refutation: 'Genes and circuits are core RDoC columns.' },
    },
  },
  {
    id: 'nsp-q166',
    number: 166,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Values-Based Practice (Fulford) vs. Pure Naturalism',
    sourceAnchor: 'K. W. M. (Bill) Fulford, Moral Theory and Medical Practice (1989)',
    stem: 'Why does **K. W. M. Fulford** argue in *Values-Based Practice* that mental health concepts appear more value-laden than cardiology—yet without making psychiatry unscientific?',
    options: [
      'Because psychiatrists should flip coins instead of listening to patients.',
      'Because physical diseases never involve negative evaluations.',
      'Because hearts do not obey laws of biology.',
      'Because **all** medicine rests on human values (heart failure is obviously bad to everyone, so values stay invisible), whereas psychiatry engages areas of human **emotion, belief, and desire where people’s values legitimately diverge**.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Fulford exposes an asymmetry illusion: cardiology seems "purely factual" only because everyone agrees dying of a heart attack is bad; psychiatry faces visible value pluralism around sex, grief, risk, and identity—requiring explicit **Values-Based Practice** alongside evidence-based science.',
    teachingTakeaway:
      'Cardiology hides its values behind universal consensus ("death is bad"); psychiatry displays its values openly because people disagree on how to live and feel.',
    distractorAnalysis: {
      0: { trapName: 'Randomness Foil', whyTempting: 'None.', refutation: 'Fulford champions rigorous shared clinical decision-making.' },
      1: { trapName: 'Fact-Only Illusion', whyTempting: 'Boorse claims this for *disease*.', refutation: 'Fulford specifically argues clinical *illness* across all medicine rests on shared evaluations.' },
      2: { trapName: 'Biology Denial', whyTempting: 'None.', refutation: 'Obviously false.' },
    },
  },
  {
    id: 'nsp-q167',
    number: 167,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Two-Factor Theory Applied to Anosognosia for Hemiplegia',
    sourceAnchor: 'Davies, Davies & Coltheart (2005); Fotopoulou et al. (2008)',
    stem: 'How does Two-Factor Theory explain **anosognosia for hemiplegia** (a patient with a completely paralyzed left arm insisting "I can clap my hands just fine")?',
    options: [
      'Factor 1 = disrupted motor/proprioceptive error monitoring failing to flag limb immobility (so intact motor intention feels like successful movement); Factor 2 = right-frontal impairment preventing updating despite seeing the limp arm.',
      'Patients lack motor intentions altogether.',
      'Patients simply enjoy teasing neurologists.',
      'Anosognosia occurs whenever a patient has sore fingers.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fotopoulou and Davies–Coltheart show intact premotor intention predictions convince the brain movement occurred when sensory feedback isn’t registered properly (Factor 1), while right frontal damage blocks visual self-correction (Factor 2).',
    teachingTakeaway:
      'Anosognosia = intended movement never receives the "error: arm didn’t move" flag + right-frontal reality check fails.',
    distractorAnalysis: {
      1: { trapName: 'Intention Reversal', whyTempting: 'None.', refutation: 'Preserved motor *intentions* actively drive the illusory sense of having moved.' },
      2: { trapName: 'Malingering Dismissal', whyTempting: 'None.', refutation: 'Occurs acutely after focal right-hemisphere strokes.' },
      3: { trapName: 'Trivialization', whyTempting: 'None.', refutation: 'It reflects severe spatial/motor-monitoring pathology.' },
    },
  },
  {
    id: 'nsp-q168',
    number: 168,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Active Inference Model of Major Depression (Allostatic Hopelessness)',
    sourceAnchor: 'Stephan et al. (2016); Clark, Watson & Friston (2018); Seth & Friston (2016)',
    stem: 'In **computational psychiatry models of Major Depressive Disorder** (Stephan et al. 2016; Clark, Watson & Friston 2018), how is chronic depressive anhedonia and psychomotor withdrawal formalized?',
    options: [
      'As hyper-elevated dopaminergic reward-seeking across every task.',
      'As total absence of cortical synapses in occipital lobe.',
      'As an inferred state of **chronic allostatic dyshomeostasis and low expected precision of action policies** ("nothing I do reduces expected free energy / improves physiological outlook")—turning helplessness into a rationalized, self-confirming low-energy prior.',
      'As excessive belief that every risky gamble will win.',
    ],
    correctIndex: 2,
    correctExplanation:
      'When chronic stress/inflammation signals persistent allostatic prediction errors that behavioral actions fail to resolve, hierarchical active inference infers low *allostatic self-efficacy* ("actions cannot control future states"), down-regulating policy precision and behavioral vigor.',
    teachingTakeaway:
      'Computational depression = "learned low allostatic self-efficacy": the brain concludes *trying costs energy and won’t fix prediction error*.',
    distractorAnalysis: {
      0: { trapName: 'Mania Reversal', whyTempting: 'Describes manic reward hyper-precision.', refutation: 'Depression involves blunted reward/policy vigor.' },
      1: { trapName: 'Occipital Lesion Fiction', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Optimism Bias Flip', whyTempting: 'Opposite.', refutation: 'Depressed learners show pessimistic expected-value priors.' },
    },
  },
  {
    id: 'nsp-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Causal Explanatory Pluralism in Psychiatry (Kendler)',
    sourceAnchor: 'Kenneth S. Kendler, "Toward a Philosophical Structure for Psychiatry" (AJP, 2005)',
    stem: 'What position does Kenneth Kendler (2005) defend as **"Explanatory Pluralism"** against both biological hard reductionism and mind-only dualism?',
    options: [
      'Psychiatric disorders result from **interlocking causal pathways spanning molecular genetics, neural circuits, cognitive schemas, and socio-cultural trauma**—requiring cross-level integration rather than waiting for one "single root cause."',
      'Only single-gene Mendelian explanations count as scientific.',
      'Cultural trauma never alters biological gene expression or cortisol.',
      'Psychiatry should adopt five contradictory religions simultaneously.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kendler’s *dappled/patchwork* pluralism argues causal power flows *both* bottom-up (variants → synapses → mood) and top-down (humiliation/loss → cortisol/circuits → depression), demanding multi-level mechanistic modeling.',
    teachingTakeaway:
      'Kendler: Neither "all in the gene" nor "all in society"—real psychiatry lives in cross-level causal loops.',
    distractorAnalysis: {
      1: { trapName: 'Mendelian Reductionism', whyTempting: 'Opposite of Kendler.', refutation: 'Complex traits are massively polygenic and environmentally entangled.' },
      2: { trapName: 'Social-Biology Split', whyTempting: 'None.', refutation: 'Epigenetics and HPA-axis stress prove social events alter neurobiology directly.' },
      3: { trapName: 'Relativist Caricature', whyTempting: 'Word "pluralism."', refutation: 'Explanatory pluralism integrates *scientifically validated* causal levels.' },
    },
  },
  {
    id: 'nsp-q170',
    number: 170,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Reliability vs. Validity Core Analogy',
    sourceAnchor: 'Kendell & Jablensky (2003); DSM-III to DSM-5 debates',
    stem: 'In philosophy of psychiatry, what is the clearest distinction between **diagnostic reliability** and **diagnostic validity**?',
    options: [
      'Both words mean exactly the same thing in psychometrics.',
      'Reliability means different clinicians independently assign the **same label** to the same patient; validity means the label **accurately reflects a real underlying causal/prognostic distinction in nature**.',
      'Validity means doctors use expensive pens while reliability means cheap pencils.',
      'Reliability requires neuroimaging while validity ignores biology.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If two psychiatrists read DSM-5 criteria and both diagnose "MDD," that is high *inter-rater reliability*. Whether "MDD" captures a unified neurobiological kind with distinct etiology and treatment prediction is *validity*.',
    teachingTakeaway:
      'Reliability = precision/consistency of agreement; Validity = truth/causal accuracy of the target.',
    distractorAnalysis: {
      0: { trapName: 'Term Collapse', whyTempting: 'Casual speech blurs them.', refutation: 'Classic target error: high reliability can coexist with zero validity (think broken bathroom scale always reading 10 lbs light).' },
      2: { trapName: 'Trivial Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Definition Swap', whyTempting: 'None.', refutation: 'Validity—not checklist reliability—drives biological/prognostic biomarker search.' },
    },
  },
  {
    id: 'nsp-q171',
    number: 171,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Subpersonal vs. Personal-Level Psychiatric Explanation (Gerrans)',
    sourceAnchor: 'Philip Gerrans, The Measure of Madness (MIT Press, 2014)',
    stem: 'How does Philip Gerrans (*The Measure of Madness*, 2014) bridge **subpersonal neuroscience** and **personal-level delusion narratives**?',
    options: [
      'By claiming the DMN exists only in rats.',
      'By denying that delusions have any personal-level narrative content.',
      'By equating every daydream with Capgras syndrome.',
      'By proposing delusions emerge when the **Default Mode Network (DMN)** weaves personal-level **narrative explanations** to rationalize unattenuated salience signals arising from disrupted subpersonal cognitive/interoceptive circuits—without needing an autonomous "rationality module" to break completely.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Gerrans’s Default-Space account links subpersonal affective/salience prediction errors (e.g., insula/dopamine) with impaired **decontextualized cognitive control** (right PFC) and hyper-active DMN subjective narrative generation—explaining why delusions feel deeply personal and story-like.',
    teachingTakeaway:
      'Gerrans: Subpersonal salience glitch + weak executive reality-check → DMN spins a hyper-coherent personal story (the delusion).',
    distractorAnalysis: {
      0: { trapName: 'Species Error', whyTempting: 'None.', refutation: 'DMN is robustly mapped in humans.' },
      1: { trapName: 'Content Erasure', whyTempting: 'None.', refutation: 'Delusions are richly narrative and personally meaningful.' },
      2: { trapName: 'Over-Pathologizing', whyTempting: 'None.', refutation: 'Daydreams lack transparent reality-commitment and aberrant salience capture.' },
    },
  },
  {
    id: 'nsp-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: '2024 Muscarinic Antipsychotics vs. Pure Dopamine Hypothesis',
    sourceAnchor: 'Kapur (2003); KarXT / Xanomeline-Trospium FDA Approval (2024)',
    stem: 'What philosophical-scientific lesson does the 2024 clinical breakthrough of **muscarinic M1/M4 receptor agonists** (non-D2 antipsychotics) reinforce about **psychiatric nosology and aberrant salience**?',
    options: [
      'Every psychiatric symptom is strictly cholinergic with zero role for dopamine.',
      'Psychosis involves **upstream cholinergic/glutamatergic network regulation** of striatal dopamine and cortical precision—confirming schizophrenia is a **mechanistically heterogeneous cluster (MPC/RDoC)** rather than a single monolithic "D2-only" disease.',
      'DSM-5 checklists predicted muscarinic pharmacology in 1980.',
      'Dopamine receptors never existed in human striatums.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Xanomeline–trospium’s 2024 FDA approval (first non-D2-blocking schizophrenia medication in decades) validates upstream cholinergic modulation of midbrain dopamine/E-I precision circuits—underscoring Kendler/Zachar’s view that psychotic syndromes involve multiple convergent neuro-mechanistic pathways.',
    teachingTakeaway:
      '2024 non-D2 antipsychotics prove psychosis isn’t a single receptor flaw—it’s a multi-neurotransmitter precision-control network.',
    distractorAnalysis: {
      0: { trapName: 'New Monocausality Error', whyTempting: 'Replaces one single cause with another.', refutation: 'M1/M4 agonists modulate striatal dopamine indirectly alongside cortical E/I balance.' },
      2: { trapName: 'Anachronism', whyTempting: 'None.', refutation: 'DSM-III (1980) was explicitly atheoretical regarding pharmacology.' },
      3: { trapName: 'Historical Denial', whyTempting: 'None.', refutation: 'D2 blockade remains effective for many patients.' },
    },
  },
  {
    id: 'nsp-q173',
    number: 173,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Bayes-Optimal vs. Sub-Optimal Delusion Framing',
    sourceAnchor: 'Coltheart, Menzies & Sutton (2010); Corlett (2016)',
    stem: 'How did Coltheart, Menzies, and Sutton (2010) formalize **Factor 1 vs. Factor 2** in **Bayesian confirmation terms** for Capgras delusion?',
    options: [
      'They argued Factor 2 increases the prior probability of loving one’s spouse.',
      'They proved Bayesian probability assigns `P = 1.0` to all impostor hypotheses automatically in healthy people.',
      'They rejected probability theory as impossible for modeling cognition.',
      'Even if the prior probability `P(Impostor)` is tiny, the likelihood ratio `P(No SCR | Impostor) / P(No SCR | Spouse)` is so huge that **abductive hypothesis generation (Factor 1)** naturally proposes "Impostor"—yet only an intact **Factor 2** keeps `P(Impostor)` low enough or demands extra evidence against it rather than locking it in permanently.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Coltheart, Menzies & Sutton used Bayes’ theorem to show *why* "impostor" pops up as a tempting abductive explanation of absent SCR (high likelihood ratio!), while also demonstrating that healthy background priors (`P(Impostor) ≈ 0`) plus continuous evidence-updating (Factor 2) prevent healthy people from adopting it.',
    teachingTakeaway:
      'Bayesian Two-Factor: "Impostor" explains the missing gut feeling well (high likelihood), yet absurdly tiny prior + counter-evidence should kill it—unless Factor 2 fails!',
    distractorAnalysis: {
      0: { trapName: 'Sign Error', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Maher Slide', whyTempting: 'High likelihood ratio feels persuasive.', refutation: 'Tiny prior `P(Impostor)` prevents `P(Impostor | No SCR)` from reaching certainty in healthy Bayesians.' },
      2: { trapName: 'Framework Reversal', whyTempting: 'None.', refutation: 'Their 2010 paper explicitly built a formal Bayesian model.' },
    },
  },
  {
    id: 'nsp-q174',
    number: 174,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Cultural Idioms of Distress vs. Universal Biological Core',
    sourceAnchor: 'Arthur Kleinman (1988); DSM-5 Cultural Formulation; Rachel Cooper (2005)',
    stem: 'How do **cultural idioms of distress** (e.g., somatization in neurasthenia vs. cognitive-affective depression framing) challenge naive DSM universalism?',
    options: [
      'Different cultures possess completely different human cranial anatomy.',
      'Depression exists exclusively in English-speaking nations.',
      'Cultural idioms prove biological neurotransmitters play zero role in mood.',
      'Cultural norms shape which symptoms (bodily pain/fatigue vs. guilt/sadness) patients foreground and report, showing that **diagnostic checklists trained on one Western demographic can misclassify** or miss underlying distress globally.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Arthur Kleinman’s medical anthropology (and Cooper’s interactive classification philosophy) demonstrated that cultural scripts mold symptom expression without negating real biological vulnerability—making culturally sensitive nosology essential.',
    teachingTakeaway:
      'Same underlying distress, different cultural spotlight (somatic fatigue vs. verbal guilt): watch for Western-checklist bias!',
    distractorAnalysis: {
      0: { trapName: 'Anatomical Myth', whyTempting: 'None.', refutation: 'Human neuroanatomy is shared species-wide.' },
      1: { trapName: 'Ethnocentric Denial', whyTempting: 'None.', refutation: 'Mood disorders occur worldwide across diverse expressions.' },
      2: { trapName: 'Social-Only Overclaim', whyTempting: 'None.', refutation: 'Cultural shaping coexists with neurobiological mechanisms.' },
    },
  },
  {
    id: 'nsp-q175',
    number: 175,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'P-Factor (General Psychopathology Factor)',
    sourceAnchor: 'Avshalom Caspi et al., Clinical Psychological Science (2014)',
    stem: 'What did Caspi et al. (2014) identify as the **"p-factor"** across longitudinal psychiatric comorbidity data?',
    options: [
      'The exact price of psychiatric medications.',
      'A measure of visual acuity.',
      'A single **general psychopathology dimension** capturing broad shared vulnerability across internalizing, externalizing, and thought-disorder spectra—analogous to Spearman’s *g* in intelligence.',
      'A single mutated gene exclusively causing anxiety.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Factor-analyzing decades of Dunedin cohort diagnoses, Caspi et al. found massive cross-spectrum covariance summarized by a general *p-factor*, reinforcing transdiagnostic dimensional models (RDoC/HiTOP) over siloed DSM buckets.',
    teachingTakeaway:
      'Just as *g* captures shared cognitive variance, *p* captures shared transdiagnostic vulnerability across psychiatric diagnoses.',
    distractorAnalysis: {
      0: { trapName: 'Economic Pun', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Sensory Drift', whyTempting: 'None.', refutation: 'Irrelevant.' },
      3: { trapName: 'Monogenic Fallacy', whyTempting: 'None.', refutation: 'p-factor reflects polygenic and environmental cumulative liability.' },
    },
  },
  {
    id: 'nsp-q176',
    number: 176,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: '2024–2026 Precision Psychiatry Biotypes (Williams / Drysdale)',
    sourceAnchor: 'Tozzi, Zhang, Pines, ..., Williams, Nature Medicine (2024); Drysdale et al. (2017)',
    stem: 'What is the core promise—and ongoing methodological hurdle—of **fMRI-defined psychiatric "biotypes"** (e.g., Williams et al., 2024 depression/anxiety circuit biotypes)?',
    options: [
      'Biotypes show every depressed patient has identical amygdala hyper-connectivity.',
      'Promise: curing all depression with a single structural MRI scan without treatment; Hurdle: magnets are too heavy.',
      'Promise: stratifying heterogeneous DSM depression into distinct task/resting **circuit subtypes** that differentially predict SSRI vs. TMS vs. behavioral-therapy response; Hurdle: ensuring **out-of-sample replication, scanner harmonization, and individual-level effect sizes**.',
      'Promise: replacing all human doctors with horoscopes; Hurdle: printing costs.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Recent large-N imaging studies (such as Williams 2024 in *Nature Medicine*) advance RDoC-aligned circuit stratification predicting treatment matching, while replication critiques (Dinga et al. 2019 on Drysdale 2017) highlight strict cross-site validation demands.',
    teachingTakeaway:
      'Circuit biotypes aim to match *which* depressed patient needs *which* therapy—pending bulletproof cross-site replication.',
    distractorAnalysis: {
      0: { trapName: 'Uniformity Flip', whyTempting: 'Opposite of biotyping.', refutation: 'Biotyping specifically reveals *divergent* circuit subgroups inside one DSM label.' },
      1: { trapName: 'Diagnostic-Cure Confusion', whyTempting: 'None.', refutation: 'Scans stratify treatments, they don’t cure directly.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q177',
    number: 177,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Boorse vs. Wakefield on Harmless Congenital Conditions',
    sourceAnchor: 'Boorse (1977); Wakefield (1992)',
    stem: 'How do **Boorse’s BST** and **Wakefield’s HDA** treat a biologically real, harmless physiological quirk (e.g., a benign extra spleen or painless mild color anomaly causing zero life impairment)?',
    options: [
      'Wakefield calls it a severe disorder while Boorse calls it superhuman.',
      'Boorse’s value-free BST counts statistically subnormal biological part-function as a **theoretical disease** (even if harmless, not an *illness*), whereas Wakefield’s HDA **excludes** it from disorder entirely unless it causes **normative harm**.',
      'Both treat it as criminal insanity.',
      'Both require mandatory neurosurgery.',
    ],
    correctIndex: 1,
    correctExplanation:
      'BST separates theoretical *disease* (any subnormal biological efficiency) from practical *illness* (harmful enough for treatment); HDA builds *harm* directly into the concept of disorder itself, keeping harmless quirks non-disordered.',
    teachingTakeaway:
      'Harmless statistical/biological anomaly = BST *disease* (not *illness*); HDA *not a disorder at all* (no harm).',
    distractorAnalysis: {
      0: { trapName: 'Author Reversal', whyTempting: 'None.', refutation: 'Wakefield explicitly requires harm.' },
      2: { trapName: 'Legal Non-Sequitur', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Clinical Fabrication', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q178',
    number: 178,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Predictive Coding Account of Autism vs. Psychosis Priors',
    sourceAnchor: 'Pellicano & Burr (2012); Van de Cruys et al. (2014); Lawson et al. (2014)',
    stem: 'How do **computational predictive-processing models** contrast sensory hypersensitivity in **autism** (Pellicano & Burr; Van de Cruys) with **psychosis**?',
    options: [
      'Autism involves exclusively auditory hallucinations of impostors.',
      'Predictive processing cannot model developmental neurodivergence.',
      'Both conditions reflect identical complete absence of all bottom-up sensory nerves.',
      'Autism models emphasize **hypo-priors** or **inflexibly high sensory prediction-error precision (HIPPEA)** preserving hyper-veridical detail (making unpredictable environments overwhelming), whereas positive psychosis features combine aberrant salience with **hyper-precise compensatory high-level delusional/hallucinatory priors**.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Pellicano & Burr ("attenuated priors") and Van de Cruys et al. ("High, Inflexible Precision of Prediction Errors in Autism — HIPPEA") contrast detail-focused, non-hallucinatory sensory precision in autism with aberrant motivational salience + rigid compensatory delusional priors in psychosis.',
    teachingTakeaway:
      'Autism (HIPPEA/hypo-priors) = unsmoothed raw sensory fidelity; Psychosis = noisy aberrant salience locked into wild top-down stories.',
    distractorAnalysis: {
      0: { trapName: 'Syndrome Conflation', whyTempting: 'None.', refutation: 'Capgras/AVHs are characteristic of psychosis, not autism.' },
      1: { trapName: 'Scope Denial', whyTempting: 'None.', refutation: 'Predictive coding is a leading computational model of autism.' },
      2: { trapName: 'Peripheral Denial', whyTempting: 'None.', refutation: 'Sensory nerves are intact.' },
    },
  },
  {
    id: 'nsp-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Neurodiversity Paradigm vs. Medical Disorder Models',
    sourceAnchor: 'Judy Singer (1998); Robert Chapman, Empire of Normality (2023); Wakefield',
    stem: 'How does the **Neurodiversity paradigm** (Singer; Chapman) critique both Boorse’s statistical **BST** and traditional **medicalized psychiatry**?',
    options: [
      'It insists everyone should undergo forced brain stimulation to become identical.',
      'It denies any human ever suffers pain or needs clinical support.',
      'It claims Boorse’s BST supports neurodiversity.',
      'It argues cognitive variations like autism or ADHD are often **minority neurocognitive phenotypes** whose disablement arises largely from **rigid neurotypical social environments** (social model of disability) rather than intrinsic defect—urging accommodation over normalization.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Neurodiversity theorists (like Chapman 2023) challenge equating statistical divergence (Boorse) with pathology, separating authentic support needs from coercive normalization and showing how environmental design creates or relieves disability.',
    teachingTakeaway:
      'Neurodiversity flips the lens: don’t automatically treat statistical minority brains as broken machines—ask what environment disables them.',
    distractorAnalysis: {
      0: { trapName: 'Eugenics Reversal', whyTempting: 'None.', refutation: 'Neurodiversity strongly opposes coercive normalization.' },
      1: { trapName: 'Support-Denial Strawman', whyTempting: 'Critics accuse neurodiversity of ignoring high-support needs.', refutation: 'Contemporary neurodiversity frameworks explicitly advocate robust accommodations and clinical care for distress.' },
      2: { trapName: 'Theory Swap', whyTempting: 'None.', refutation: 'Boorse’s statistical-subnormality criterion is precisely what neurodiversity critiques.' },
    },
  },
  {
    id: 'nsp-q180',
    number: 180,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Mirrored-Self Misidentification Two-Factor Profile',
    sourceAnchor: 'Breen, Caine & Coltheart (2001); Coltheart et al. (2011)',
    stem: 'In **Mirrored-Self Misidentification**, a patient looks in a bathroom mirror and insists the reflection is a stranger mimicking them. Under Coltheart’s Two-Factor Theory, what are Factor 1 and Factor 2?',
    options: [
      'Factor 1 = total blindness; Factor 2 = color blindness.',
      'Factor 1 = either **mirror agnosia** or impaired self-face recognition; Factor 2 = right-frontal **belief-evaluation deficit** preventing rejection of the impossible "stranger inside glass" hypothesis.',
      'Factor 1 = normal mirror understanding; Factor 2 = intact rationality.',
      'Factor 1 = excess dopamine in the knee; Factor 2 = left pinky cramp.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Breen, Caine & Coltheart (2001) showed two distinct paths can supply Factor 1 (mirror agnosia or impaired self-face processing), while shared right-frontal Factor 2 prevents the patient from accepting "Wait—mirrors reflect *me*, not a twin stranger."',
    teachingTakeaway:
      'Even inside one syndrome (Mirrored-Self), *different* perceptual glitches can act as Factor 1—requiring shared Factor 2 to lock the delusion.',
    distractorAnalysis: {
      0: { trapName: 'Sensory Deficit Mix-up', whyTempting: 'None.', refutation: 'Patients clearly see the reflected image.' },
      2: { trapName: 'No-Deficit Contradiction', whyTempting: 'None.', refutation: 'If both factors were normal, no delusion would occur.' },
      3: { trapName: 'Anatomy Nonsense', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q181',
    number: 181,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Somatoparaphrenia in Two-Factor Framework',
    sourceAnchor: 'Coltheart, Langdon & McKay (2011); Vallar & Ronchi (2009)',
    stem: 'How does Coltheart’s Two-Factor Theory distinguish **somatoparaphrenia** from simple post-stroke **sensory neglect / numbness**?',
    options: [
      'Simple numbness creates Factor 2 automatically.',
      'Somatoparaphrenia involves zero right-hemisphere involvement.',
      'Factor 1 = disrupted somatosensory/proprioceptive limb representation (feeling an alien/unowned limb); Factor 2 = right-frontal hypothesis-evaluation impairment preventing rejection of "this arm belongs to my nephew."',
      'Neglect patients always have left-brain Broca lesions.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Many stroke patients lose feeling in an arm (Factor 1-like loss) yet say "My left arm is paralyzed and numb." Only when impaired limb integration combines with right-frontal Factor 2 does the patient adopt the bizarre misattribution.',
    teachingTakeaway:
      'Numb paralyzed arm = normal stroke deficit; "That’s my nephew’s arm in my bed!" = Factor 1 + Factor 2.',
    distractorAnalysis: {
      0: { trapName: 'One-Factor Error', whyTempting: 'None.', refutation: 'Most hemiplegic patients remain non-delusional.' },
      1: { trapName: 'Anatomical Denial', whyTempting: 'None.', refutation: 'Right temporoparietal-frontal lesions predominate.' },
      3: { trapName: 'Hemisphere Reversal', whyTempting: 'Broca is left-sided.', refutation: 'Hemineglect and somatoparaphrenia predominantly follow *right* hemisphere strokes.' },
    },
  },
  {
    id: 'nsp-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Bayesian "Jumping to Conclusions" vs. Circular Inference',
    sourceAnchor: 'Corlett (2016); Jardri & Denève (2013); Adams et al. (2013)',
    stem: 'Why can standard Bayesian models explain **Jumping to Conclusions (JTC)** on the Beads Task *without* positing low IQ?',
    options: [
      'Because Beads Task only measures color vision.',
      'Because delusional patients intentionally try to fail the task.',
      'Because bead colors change physically inside the jar.',
      'Lowering **prior precision** (or increasing expected **environmental volatility / sensory likelihood precision**) causes each single incoming bead to shift posterior belief dramatically, reaching decision certainty in 1–2 draws.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In hierarchical Bayesian models (Adams et al. 2013; Mathys HGF), noisy/low-precision priors or inflated volatility expectations make every single observation carry disproportionate inferential weight—producing mathematically rapid belief jumps.',
    teachingTakeaway:
      'Low prior precision + high sensory/volatility gain = rational mathematical route to "Jumping to Conclusions."',
    distractorAnalysis: {
      0: { trapName: 'Perceptual Trivialization', whyTempting: 'None.', refutation: 'The task quantifies probabilistic evidence accumulation.' },
      1: { trapName: 'Motivation Error', whyTempting: 'None.', refutation: 'Patients show genuine confidence in their early guesses.' },
      2: { trapName: 'Physical Foil', whyTempting: 'None.', refutation: 'Jar ratios stay fixed at 85:15.' },
    },
  },
  {
    id: 'nsp-q183',
    number: 183,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: '2024–2026 Frontier: Algorithmic Looping in Social-Media Self-Diagnosis',
    sourceAnchor: 'Hacking (1995); Cooper (2005); Contemporary Digital Psychiatry (2024–2025)',
    stem: 'How does Ian Hacking’s concept of **interactive looping effects** illuminate contemporary debates over short-form video platforms (e.g., TikTok) and **LLM therapy bots** shaping psychiatric self-diagnosis?',
    options: [
      'Algorithms operate entirely outside human social institutions.',
      'Recommender systems only serve content about physical chemistry.',
      'Video platforms eliminate all diagnostic categories forever.',
      'Engagement algorithms selectively amplify dramatic diagnostic scripts and idioms of distress, prompting users to reinterpret ambiguous distress through viral labels and feedback behaviors—accelerating **algorithmic looping** faster than traditional clinic-manual cycles.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Modern digital psychiatry extends Hacking (1995) and Cooper (2005): algorithmic curation doesn’t just passively mirror psychiatric categories—it actively creates hyper-fast socio-technical niches that shape symptom presentation and demand clinical revisions.',
    teachingTakeaway:
      'Algorithmic Looping (2025): Hacking’s feedback loop now runs at social-media recommender speed.',
    distractorAnalysis: {
      0: { trapName: 'Tech Neutrality Illusion', whyTempting: 'Treats platforms as passive mirrors.', refutation: 'Engagement optimization actively shapes attention and identity.' },
      1: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'Mental-health content is a massive recommendation category.' },
      2: { trapName: 'Category Erasure', whyTempting: 'None.', refutation: 'Platforms proliferate and mutate labels rather than erasing them.' },
    },
  },
  {
    id: 'nsp-q184',
    number: 184,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Wakefield’s HDA: Harm vs. Dysfunction Asymmetry',
    sourceAnchor: 'Jerome C. Wakefield (1992)',
    stem: 'According to Wakefield’s **Harmful Dysfunction Analysis**, why was **drapetomania** (the 19th-century pseudo-diagnosis invented to pathologize enslaved people fleeing captivity) NOT a genuine mental disorder?',
    options: [
      'Because Wakefield rejects evolution altogether.',
      'Because fleeing brutal enslavement involves **zero breakdown of an evolutionarily selected natural mechanism**—it is an intact human survival/autonomy response mislabeled by oppressive social values.',
      'Because drapetomania was caused by a vitamin deficiency.',
      'Because nobody ever ran away in the 19th century.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Wakefield specifically designed the factual *evolutionary dysfunction* criterion to expose politically oppressive diagnoses like drapetomania or Soviet "sluggish schizophrenia" of dissidents as pseudoscientific social policing.',
    teachingTakeaway:
      'Objective evolutionary *dysfunction* is Wakefield’s anti-tyranny shield against calling political resistance "mental illness."',
    distractorAnalysis: {
      0: { trapName: 'Author Inversion', whyTempting: 'None.', refutation: 'Wakefield’s HDA is explicitly rooted in Darwinian selected effects.' },
      2: { trapName: 'Medical Fabrication', whyTempting: 'None.', refutation: 'Samuel Cartwright invented it purely to defend chattel slavery.' },
      3: { trapName: 'Historical Denial', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q185',
    number: 185,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Zachar’s Practical Kinds vs. Essentialism in Personality Disorders',
    sourceAnchor: 'Peter Zachar (2014); DSM-5 Alternative Model for Personality Disorders (AMPD)',
    stem: 'Why did DSM-5’s **Alternative Model for Personality Disorders (Section III)** move toward continuous trait dimensions (e.g., Negative Affectivity, Detachment, Antagonism) matching Zachar’s **Practical Kinds**?',
    options: [
      'Because DSM-5 Section III banned treating personality distress.',
      'Because categorical personality diagnoses exhibited massive overlap, arbitrary cutoffs, and shifting trait expressions—better captured pragmatically by **dimensional severity + trait profiles** than discrete Aristotelian essences.',
      'Because personality disorders vanish completely at age 21.',
      'Because clinicians proved every personality disorder shares one blood biomarker.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Traditional categorical personality diagnoses (borderline, narcissistic, avoidant) suffered severe comorbidity and arbitrary 5-of-9 cliffs; dimensional trait models fit Zachar’s pragmatic, non-essentialist Practical Kinds framework.',
    teachingTakeaway:
      'Personality traits exist on continuous spectra; pragmatic cutoffs serve clinical triage, not timeless essences.',
    distractorAnalysis: {
      0: { trapName: 'Clinical Fabrication', whyTempting: 'None.', refutation: 'AMPD aims to improve clinical case formulation.' },
      2: { trapName: 'Age Myth', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Essentialist Fiction', whyTempting: 'None.', refutation: 'No single blood test separates personality categories.' },
    },
  },
  {
    id: 'nsp-q186',
    number: 186,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'RDoC Units of Analysis Hierarchy',
    sourceAnchor: 'Cuthbert & Insel, BMC Medicine (2013)',
    stem: 'Which sequence accurately orders the **Units of Analysis** across columns of the NIMH **RDoC matrix**?',
    options: [
      'Astrology → Dreams → Horoscopes → Politics.',
      'Only DSM-5 billing codes without biology.',
      'Molecules → Galaxies → Tectonic Plates → Poems.',
      '**Genes → Molecules → Cells → Circuits → Physiology → Behavior → Self-Reports** (plus **Paradigms**).',
    ],
    correctIndex: 3,
    correctExplanation:
      'RDoC integrates multi-scale evidence spanning Genes, Molecules, Cells, Circuits, Physiology, Behavior, Self-Reports, and standardized experimental Paradigms across developmental and environmental trajectories.',
    teachingTakeaway:
      'RDoC spans 7 empirical scales from Genes up to Self-Report—anchored centrally around **Circuits**.',
    distractorAnalysis: {
      0: { trapName: 'Pseudoscience Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'DSM Confusion', whyTempting: 'None.', refutation: 'RDoC rejects DSM symptom categories as its organizing axes.' },
      2: { trapName: 'Scale Nonsense', whyTempting: 'None.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'nsp-q187',
    number: 187,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Kapur’s Aberrant Salience vs. Negative Symptoms',
    sourceAnchor: 'Shitij Kapur (2003); Corlett et al. (2016)',
    stem: 'What classic clinical limitation of **Kapur’s (2003) dopaminergic Aberrant Salience** hypothesis led computational psychiatrists toward broader **active-inference / glutamatergic models**?',
    options: [
      'D2 blockade works instantly on negative symptoms and cognitive decline.',
      'Kapur denied hallucinations ever occur in schizophrenia.',
      'Dopamine never binds to striatal receptors.',
      'Excess striatal dopamine explains *positive* symptoms (delusions/hallucinations) well, yet struggles to explain **negative symptoms** (amotivation, flat affect) and **cognitive deficits**—which often respond poorly to D2 antagonists and reflect blunted adaptive salience/NMDA circuit dysfunction.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Kapur explicitly framed aberrant salience around *positive psychosis*; computational psychiatry models negative symptoms via *blunted reward-prediction-error signaling* or low expected policy precision rather than hyper-dopaminergic noise.',
    teachingTakeaway:
      'Hyper-salience drives *positive* delusions; *blunted* salience/precision drives *negative* amotivation.',
    distractorAnalysis: {
      0: { trapName: 'Empirical Reversal', whyTempting: 'Wished clinically.', refutation: 'D2 blockers reliably help positive symptoms while frequently leaving negative/cognitive symptoms intact or worsened.' },
      1: { trapName: 'Symptom Denial', whyTempting: 'None.', refutation: 'Kapur addressed both hallucinations and delusions.' },
      2: { trapName: 'Pharmacology Error', whyTempting: 'None.', refutation: 'Striatum is dense with D1/D2 receptors.' },
    },
  },
  {
    id: 'nsp-q188',
    number: 188,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Monothematic vs. Polythematic Delusions',
    sourceAnchor: 'Coltheart, Langdon & McKay (2011)',
    stem: 'Why are **monothematic delusions** (like Capgras or Cotard) especially prized as methodological "Rosetta Stones" in cognitive neuropsychiatry?',
    options: [
      'Because their circumscribed single theme lets researchers isolate specific **Factor 1 sensory/affective lesions** cleanly against relatively preserved general cognition, contrasting sharply with diffuse polythematic schizophrenia.',
      'Because polythematic psychosis involves zero prefrontal cortex activity.',
      'Because patients always recover completely within five minutes.',
      'Because monothematic delusions occur exclusively in newborns.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as focal stroke aphasias revealed modular language components, monothematic delusions after focal brain injury isolate modular familiarity/self-recognition inputs (Factor 1) from domain-general belief evaluation (Factor 2).',
    teachingTakeaway:
      'Circumscribed theme + focal stroke = clean neurocognitive dissection compared to sprawling polythematic psychosis.',
    distractorAnalysis: {
      1: { trapName: 'Activity Denial', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Clinical Recovery Error', whyTempting: 'None.', refutation: 'Many lesion-induced delusions persist chronically.' },
      3: { trapName: 'Age Nonsense', whyTempting: 'None.', refutation: 'Typically adult neurological/psychiatric onset.' },
    },
  },
  {
    id: 'nsp-q189',
    number: 189,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Nordenfelt’s Vital Goals Criterion',
    sourceAnchor: 'Lennart Nordenfelt, On the Nature of Health (1987)',
    stem: 'In Lennart Nordenfelt’s holistic theory, when is a person considered **healthy**?',
    options: [
      'When they possess the internal **ability, under standard circumstances, to realize all of their vital goals** (basic goals necessary for minimal happiness).',
      'Only when every single enzyme level sits at the exact population mean.',
      'Only when they never feel sad even after severe tragedy.',
      'When they have zero personal goals or preferences.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nordenfelt reverses Boorse’s subpersonal statistics: health is a whole-person *action-theoretic* capacity to realize one’s vital goals given standard environmental conditions.',
    teachingTakeaway:
      'Nordenfelt’s keyword: **Vital Goals** (ability of the whole agent, not statistical organ mean).',
    distractorAnalysis: {
      1: { trapName: 'Boorse Swap', whyTempting: 'Boorse uses population statistical baselines.', refutation: 'Nordenfelt explicitly critiques Boorse’s statistical reductionism.' },
      2: { trapName: 'Hedonic Perfectionism', whyTempting: 'Misreads "minimal happiness."', refutation: 'Normal grief doesn’t destroy underlying capacity for future vital goals.' },
      3: { trapName: 'Goal Erasure', whyTempting: 'None.', refutation: 'Goals are constitutive of Nordenfelt’s action-ability definition.' },
    },
  },
  {
    id: 'nsp-q190',
    number: 190,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Murphy’s "Exemplars" vs. Operational Definitions',
    sourceAnchor: 'Dominic Murphy, Psychiatry in the Scientific Image (2006), Ch. 6–8',
    stem: 'Why does Dominic Murphy favor **idealized clinical exemplars** over strict DSM-style **operational definitions** in scientific psychiatry?',
    options: [
      'Like textbook cardiac ischemia or Parkinsonian models, **idealized exemplars** focus research on clear causal-mechanistic prototypes without getting paralyzed by fuzzy borderline cases.',
      'Exemplars forbid using brain imaging or molecular biology.',
      'DSM already eliminated all borderline cases.',
      'Operational definitions ignore reliability completely.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Murphy argues good medical science builds causal models around clean paradigm cases (*exemplars*) first, letting discovered mechanisms—not pre-scientific verbal checklists—settle messy borderline cases later.',
    teachingTakeaway:
      'Carve science around clear causal **exemplars** first; let discovered mechanisms arbitrate fuzzy edges later.',
    distractorAnalysis: {
      1: { trapName: 'Method Inversion', whyTempting: 'None.', refutation: 'Murphy’s second stage explicitly maps multi-level neurobiological mechanisms.' },
      2: { trapName: 'Borderline Denial', whyTempting: 'None.', refutation: 'Borderline/NOS cases flood DSM clinics.' },
      3: { trapName: 'History Reversal', whyTempting: 'None.', refutation: 'DSM operationalism *prioritized* reliability.' },
    },
  },
  {
    id: 'nsp-q191',
    number: 191,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Kapur/Corlett vs. Coltheart: Can One Lesion Cause Both Factors?',
    sourceAnchor: 'Coltheart (2010, 2011); Corlett, Frith & Fletcher (2010); Darby et al. (2017)',
    stem: 'What subtle concession connects **Two-Factor Theory** and **Predictive Coding** regarding *how* a single stroke or neurotransmitter surge could trigger a delusion?',
    options: [
      'Predictive coding rejects Bayesian inference.',
      'Both camps agree strokes never cause delusions.',
      'A single **hub lesion** (Darby et al. 2017) or global **neuromodulatory precision failure** (Corlett) can simultaneously compromise both low-level sensory/familiarity processing AND frontal expectation-evaluation—showing **functional two-factor necessity** doesn’t strictly require two anatomically separate trauma events.',
      'Coltheart claims Factor 1 and Factor 2 are always located inside the cerebellum.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Crucially, "Two Factors" means *two distinct functional deficits* (experiential anomaly + belief-evaluation failure). One stroke intersecting dual functional networks (Darby 2017) or systemic dopamine/NMDA disruption across hierarchical levels (Corlett) can knock out both functional capacities together.',
    teachingTakeaway:
      'Two *functional* factors ≠ necessarily two separate physical strokes—one hub lesion or global precision pathology can impair both!',
    distractorAnalysis: {
      0: { trapName: 'Framework Reversal', whyTempting: 'None.', refutation: 'Bayesian inference *is* predictive coding.' },
      1: { trapName: 'Empirical Denial', whyTempting: 'None.', refutation: 'Stroke-induced Capgras/somatoparaphrenia are canonical data.' },
      3: { trapName: 'Anatomical Misplacement', whyTempting: 'None.', refutation: 'Right frontal cortex anchors Factor 2.' },
    },
  },
  {
    id: 'nsp-q192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Reinforcement Learning Models in Computational Psychiatry',
    sourceAnchor: 'Maia & Frank, Nature Neuroscience (2011); Huys, Maia & Frank (2016)',
    stem: 'In **computational reinforcement-learning (RL)** psychiatry, how are **obsessive-compulsive disorder (OCD)** and **addiction** often distinguished computationally from normal flexible choice?',
    options: [
      'As strictly congenital blindness.',
      'As complete inability to perceive monetary rewards.',
      'As an imbalance shifting behavior away from flexible **model-based (goal-directed)** planning toward rigid **model-free (habitual)** stimulus–response loops, or distorted reward-prediction-error updating.',
      'As total absence of basal ganglia structures.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Using two-step Daw RL tasks, Gillan, Robbins, Maia, and Frank showed compulsivity across OCD, eating disorders, and substance dependence tracks over-reliance on *model-free* habitual policies even when goal outcomes are devalued.',
    teachingTakeaway:
      'Computational compulsivity = sticky *model-free habits* overpowering flexible *model-based goal planning*.',
    distractorAnalysis: {
      0: { trapName: 'Sensory Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Reward Blindness Error', whyTempting: 'Anhedonia differs.', refutation: 'Compulsivity persists even *after* explicit outcome devaluation.' },
      3: { trapName: 'Anatomical Absurdity', whyTempting: 'None.', refutation: 'Striatal loops mediate habit vs. goal arbitration.' },
    },
  },
  {
    id: 'nsp-q193',
    number: 193,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Kapur’s "Delusional Mood" (Wahnstimmung)',
    sourceAnchor: 'Karl Jaspers (1913); Shitij Kapur (2003)',
    stem: 'In Kapur’s framework, what happens psychologically right *before* a patient forms a specific paranoid delusion—the prodromal phase Karl Jaspers called **delusional mood (*Wahnstimmung*)**?',
    options: [
      'The patient instantly knows their diagnosis and laughs it off.',
      'All sensory colors turn grayscale permanently.',
      'The world suddenly feels eerily charged with urgent, uncanny significance ("something huge is happening—every coincidence means something!"), creating intense anxiety until a specific delusional story locks in to "explain" the mystery.',
      'The patient feels completely bored and unobservant of everything.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Jaspers described *Wahnstimmung* as uncanny, anxious atmosphere of portentous meaning prior to definite content; Kapur mapped this directly onto chaotic aberrant dopamine firing *before* top-down narrative crystallization.',
    teachingTakeaway:
      'Delusional mood = "Everything feels intensely significant, I just don’t know why yet!" → Delusion = the "Aha!" relief story.',
    distractorAnalysis: {
      0: { trapName: 'Insight Error', whyTempting: 'None.', refutation: 'Delusional mood carries eerie uncertainty, not clinical insight.' },
      1: { trapName: 'Sensory Fiction', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Apathy Confusion', whyTempting: 'Describes negative symptoms.', refutation: 'Delusional mood is hyper-salient and tense.' },
    },
  },
  {
    id: 'nsp-q194',
    number: 194,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Kendler’s Mechanistic Property Clusters vs. Essentialist Natural Kinds',
    sourceAnchor: 'Kendler, Zachar & Craver (2011); Richard Boyd (1991)',
    stem: 'Why do Kendler, Zachar, and Craver prefer **Mechanistic Property Clusters (MPC)** over **Kripke–Putnam chemical natural kinds** for psychiatry?',
    options: [
      'Because Kendler denies any genes influence schizophrenia.',
      'Because gold has psychiatric symptoms.',
      'Because MPC claims biological traits never correlate above chance.',
      'Because psychiatric syndromes allow **multiple realizability, probabilistic trait co-occurrence, fuzzy boundaries, and multi-level feedback** rather than one exceptionless microstructural essence like `atomic number 79` for gold.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Chemical elements have crisp single micro-essences; biological species and psychiatric disorders cluster via overlapping, mutually reinforcing causal networks (Boyd’s HPC / Kendler’s MPC) where no single node is strictly necessary across every patient.',
    teachingTakeaway:
      'Gold = single essence (`Z=79`); Schizophrenia/MDD = multi-level **Mechanistic Property Cluster**.',
    distractorAnalysis: {
      0: { trapName: 'Anti-Genetics Fabrication', whyTempting: 'None.', refutation: 'Kendler is a leading psychiatric geneticist.' },
      1: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Anti-Realist Distortion', whyTempting: 'None.', refutation: 'MPC explicitly relies on real probabilistic causal clustering.' },
    },
  },
  {
    id: 'nsp-q195',
    number: 195,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Fregoli Delusion & Hyper-Familiarity',
    sourceAnchor: 'Mojtabai (1994); Coltheart, Langdon & McKay (2011)',
    stem: 'What autonomic/affective Factor 1 anomaly flips **Capgras** into **Fregoli delusion**?',
    options: [
      'Capgras involves total memory loss of one’s own name.',
      'While Capgras stems from **hypo-active** familiarity toward loved ones ("spouse → impostor"), Fregoli involves **hyper-active** autonomic familiarity firing inappropriately toward strangers ("stranger → familiar person in disguise").',
      'Fregoli stems exclusively from retinal detachment.',
      'Fregoli involves believing one is a teapot.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Named after quick-change actor Leopoldo Fregoli, the syndrome mirrors Capgras in reverse affective polarity: hyper-familiarity tags unknown faces as emotionally known, and Factor 2 accepts the disguise narrative.',
    teachingTakeaway:
      'Capgras = under-familiar loved ones (impostors); Fregoli = over-familiar strangers (disguises).',
    distractorAnalysis: {
      0: { trapName: 'Amnesia Mix-up', whyTempting: 'None.', refutation: 'Autobiographical name knowledge stays intact.' },
      2: { trapName: 'Ocular Error', whyTempting: 'None.', refutation: 'Fregoli reflects frontotemporal/limbic-familiarity misconnection.' },
      3: { trapName: 'Bizarre Content Foil', whyTempting: 'None.', refutation: 'Fregoli specifically concerns person-disguise misidentification.' },
    },
  },
  {
    id: 'nsp-q196',
    number: 196,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: '2024–2026 Frontier: LLM Clinical Reasoning & Psychiatric Nosology Bias',
    sourceAnchor: 'Contemporary AI-Psychiatry Ethics & Nosology (2024–2026)',
    stem: 'Why do philosophers of psychiatry warn that training large clinical LLMs exclusively on legacy **DSM diagnostic EHR labels** risks entrenching **reification and heterogeneity bias**?',
    options: [
      'Because DSM labels have zero words.',
      'Because LLMs automatically replace fMRI magnets.',
      'Because LLMs can only process handwritten Latin cursive.',
      'Because models trained to predict noisy, heterogeneous polythetic DSM codes optimize toward **institutional billing patterns and historical clinician biases** rather than causal RDoC/computational endophenotypes—turning heuristic checklists into automated algorithmic truth.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Just as Hyman warned humans against reifying DSM checklists, supervised AI trained solely on historical ICD/DSM billing diagnoses inherits polythetic heterogeneity, racial/gender diagnostic skew, and pseudo-comorbidity—making unsupervised/RDoC multimodal stratification vital.',
    teachingTakeaway:
      'Train AI only on legacy DSM labels, and you automate *diagnostic reification* at scale.',
    distractorAnalysis: {
      0: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Hardware Error', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Tech Nonsense', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Two-Factor vs. Cognitive Bias (Confirmation / Bias Against Disconfirmatory Evidence)',
    sourceAnchor: 'Woodward, Moritz & Chen (2006); Coltheart et al. (2011)',
    stem: 'What behavioral cognitive measure called **BADE (Bias Against Disconfirmatory Evidence)** empirically tracks Factor 2-style belief rigidity in delusional cohorts?',
    options: [
      'Checking grip strength in the left hand.',
      'Measuring how quickly patients run 100 meters.',
      'Presenting progressive scenario clues that disconfirm an initial tempting lure interpretation—measuring how stubbornly participants cling to the disconfirmed hypothesis instead of revising probabilities.',
      'Testing color-blindness using Ishihara plates.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Woodward & Moritz’s BADE task quantifies failure to downgrade an initial plausible hypothesis when contradictory evidence arrives—a domain-general cognitive marker aligning directly with Factor 2 belief inflexibility.',
    teachingTakeaway:
      'BADE task = empirical laboratory test for stubbornly clinging to a disconfirmed hypothesis (Factor 2 signature).',
    distractorAnalysis: {
      0: { trapName: 'Strength Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Motor Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Optics Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q198',
    number: 198,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Boorse’s Reference Class Definition',
    sourceAnchor: 'Christopher Boorse, Philosophy of Science (1977)',
    stem: 'In Christopher Boorse’s **Biostatistical Theory**, what is a **"reference class"**?',
    options: [
      'A natural class of organisms of uniform **functional design**—specifically **an age group of a sex of a species** (e.g., adult female *Homo sapiens*)—against which statistical part-function efficiency is measured.',
      'A list of academic citations at the end of a textbook.',
      'A classroom strictly for medical school residents.',
      'Any arbitrary social club chosen by insurance lobbyists.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Boorse defines normal functioning statistically relative to an age- and sex-specific species reference class (since infant vs. adult or male vs. female physiological baselines differ naturally).',
    teachingTakeaway:
      'Boorse’s Reference Class = Species + Sex + Age (to compare apples with apples biologically).',
    distractorAnalysis: {
      1: { trapName: 'Academic Pun', whyTempting: 'Word "reference."', refutation: 'Means statistical biological comparison cohort.' },
      2: { trapName: 'Literal Class Pun', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Social Arbitrary Error', whyTempting: 'Kingma argues selection has hidden norms.', refutation: 'Boorse explicitly defines reference classes biologically (species/sex/age), not via lobbyists.' },
    },
  },
  {
    id: 'nsp-q199',
    number: 199,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Szasz vs. Wakefield on Coercive Psychiatric Intervention',
    sourceAnchor: 'Szasz (1961); Wakefield (1992); Fulford (1989)',
    stem: 'Where do **Thomas Szasz** and **Jerome Wakefield** agree versus sharply diverge regarding **political abuse of psychiatric labels**?',
    options: [
      'Wakefield argues political dissent *is* a genetic disorder while Szasz supports forced institutionalization.',
      'Neither author ever wrote about psychiatric coercion or social values.',
      'Both agree psychiatry must reject physical brain science completely.',
      'Both agree authoritarian regimes abused psychiatry to pathologize dissenters—yet Szasz abolishes *all* non-lesional mental illness to stop coercion, whereas Wakefield preserves genuine mental disorder via the objective **evolutionary dysfunction** criterion.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Both philosophers fiercely guard against labeling nonconformity "sick." Szasz’s radical cure throws out mental illness altogether; Wakefield’s evolutionary HDA keeps genuine psychopathology while disqualifying mere social/political deviance.',
    teachingTakeaway:
      'Same anti-abuse goal, different surgical tool: Szasz cancels *mental illness*; Wakefield anchors it in *broken evolved mechanisms*.',
    distractorAnalysis: {
      0: { trapName: 'Total Inversion', whyTempting: 'Swaps both positions completely.', refutation: 'Szasz famously fought involuntary psychiatric hospitalization all his life.' },
      1: { trapName: 'Historical Ignorance', whyTempting: 'None.', refutation: 'Coercion and social norms sit at the heart of both thinkers’ work.' },
      2: { trapName: 'Anti-Science Strawman', whyTempting: 'None.', refutation: 'Wakefield respects neuroscience and evolutionary psychology.' },
    },
  },
  {
    id: 'nsp-q200',
    number: 200,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Mismatch-Suppression vs. Genuine Dysfunction in Anxiety/Depression',
    sourceAnchor: 'Nesse, Good Reasons for Bad Feelings (2019); Wakefield (1992); Murphy (2006)',
    stem: 'How does **Evolutionary Psychiatry’s "Smoke Detector Principle"** (Randolph Nesse) complicate applying Wakefield’s **Harmful Dysfunction Analysis** to anxiety and mild depression?',
    options: [
      'BecauseNesse proves anxiety causes zero subjective harm.',
      'Because natural selection eliminated all fear in ancestral humans.',
      'Because evolutionary selection favors cheap false-alarm defenses (high-sensitivity anxiety/threat avoidance) when failing to spot a real predator is fatal—meaning some agonizing clinical anxiety may reflect an **intact, hyper-calibrated evolved defense** rather than a broken mechanism.',
      'Because household smoke detectors use serotonin receptors.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Nesse’s Smoke Detector Principle exposes a sharp edge case for HDA: if an evolved panic threshold was calibrated to err on the side of frequent false alarms (saving ancestral lives), severe suffering can arise from an *undamaged* adaptation mismatched to modern safe environments.',
    teachingTakeaway:
      'Smoke Detector Principle: Better 100 false panic alarms than 1 eaten ancestor—complicating "broken mechanism" tests.',
    distractorAnalysis: {
      0: { trapName: 'Harm Denial', whyTempting: 'None.', refutation: 'False alarms cause genuine painful impairment.' },
      1: { trapName: 'Evolutionary Reversal', whyTempting: 'None.', refutation: 'Fear is conserved across vertebrates.' },
      3: { trapName: 'Literal Analogy Trap', whyTempting: 'None.', refutation: 'Metaphor for asymmetric cost of false positives vs. false negatives.' },
    },
  },
  {
    id: 'nsp-q201',
    number: 201,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Predictive Coding & Psychotomimetic Ketamine (NMDA Model)',
    sourceAnchor: 'Corlett, Honey & Fletcher, Nature Reviews Drug Discovery (2007); Adams et al. (2013)',
    stem: 'Why does low-dose **ketamine** (an NMDA glutamate receptor antagonist) serve as a premier experimental probe for **computational psychiatry models of psychosis**?',
    options: [
      'Because blocking NMDA receptors disrupts top-down cortical prior signaling and E/I balance—reproducibly triggering **aberrant prediction-error salience, altered sensory attenuation, and transient delusion-like states** in healthy volunteers.',
      'Because ketamine selectively destroys only spinal motor neurons.',
      'Because ketamine increases D2 blockade infinitely.',
      'Because ketamine prevents all dreams permanently.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Corlett et al. showed ketamine-induced NMDA hypofunction weakens top-down priors and alters prediction-error responses (e.g., blunting auditory mismatch negativity MMN)—directly bridging glutamate synapse pharmacology to Bayesian delusion formation.',
    teachingTakeaway:
      'Ketamine NMDA blockade = reversible lab switch creating aberrant prediction-error salience & MMN blunting.',
    distractorAnalysis: {
      1: { trapName: 'Anatomy Nonsense', whyTempting: 'None.', refutation: 'Ketamine acts broadly on cortical/limbic NMDA receptors.' },
      2: { trapName: 'Receptor Confusion', whyTempting: 'Antipsychotics block D2.', refutation: 'Ketamine is a glutamatergic NMDA antagonist (opposite of antipsychotic relief).' },
      3: { trapName: 'Sleep Fiction', whyTempting: 'None.', refutation: 'Ketamine famously induces vivid dissociative dreamlike states.' },
    },
  },
  {
    id: 'nsp-q202',
    number: 202,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Mismatch Negativity (MMN) as Predictive-Error Biomarker',
    sourceAnchor: 'Näätänen (1978); Umbricht & Krljes (2005); Garrido et al. (2009)',
    stem: 'In EEG psychosis research, what does reduced **Mismatch Negativity (MMN)** to an unexpected deviant tone ("beep-beep-beep-BOOP") indicate computationally?',
    options: [
      'Superior musical pitch memory.',
      'Exclusive malfunction of visual photoreceptors.',
      'Complete deafness to all sounds.',
      'Impaired **automatic sensory prediction-error generation**—reflecting weakened low-level predictive modeling of regular acoustic patterns (closely tied to NMDA dysfunction).',
    ],
    correctIndex: 3,
    correctExplanation:
      'MMN is a classic pre-attentive ERP spike when an auditory sequence violates expectations; consistently blunted MMN in schizophrenia (and under ketamine) is one of the strongest translational biomarkers of impaired predictive error signaling.',
    teachingTakeaway:
      'Blunted MMN = weakened automatic surprise response to acoustic pattern breaks—a flagship predictive-coding biomarker in psychosis.',
    distractorAnalysis: {
      0: { trapName: 'Direction Reversal', whyTempting: 'None.', refutation: 'Stronger MMN reflects sharper expectation-violation tracking.' },
      1: { trapName: 'Modality Mismatch', whyTempting: 'None.', refutation: 'Standard oddball MMN is auditory.' },
      2: { trapName: 'Peripheral Hearing Error', whyTempting: 'None.', refutation: 'Basic auditory detection stays intact.' },
    },
  },
  {
    id: 'nsp-q203',
    number: 203,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Rachel Cooper: Psychiatric Classification vs. Insurance & Law',
    sourceAnchor: 'Rachel Cooper, Classifying Madness (2005), Ch. 4–5',
    stem: 'Why does Rachel Cooper emphasize **non-epistemic institutional pressures** (insurance reimbursement, pharmaceutical marketing, disability law) in shaping psychiatric manuals like DSM?',
    options: [
      'Because Cooper argues doctors should abolish all medical diagnoses.',
      'Because DSM categories are completely determined by pure molecular physics.',
      'Because insurance companies invented human depression in 1995.',
      'Because DSM serves clinical, legal, and billing institutions simultaneously—creating **practical conflicts** where diagnostic thresholds shift for reimbursement or forensic clarity even when underlying biology is continuous.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Cooper shows psychiatric taxonomies are socio-scientific hybrids: real biological clusters constrain them, *yet* practical bureaucratic needs (binary insurance coverage cutoffs, clinical trials, forensic sanity lines) pull diagnostic borders away from pure scientific carving.',
    teachingTakeaway:
      'DSM has three masters—Science, Clinics, and Billing/Law—and they pull diagnostic borders in different directions.',
    distractorAnalysis: {
      0: { trapName: 'Nihilist Foil', whyTempting: 'None.', refutation: 'Cooper defends refined, pluralistic classification.' },
      1: { trapName: 'Pure Reductionist Myth', whyTempting: 'None.', refutation: 'Cooper shows institutional goals explicitly shape DSM cutoffs.' },
      2: { trapName: 'Chronology Absurdity', whyTempting: 'None.', refutation: 'Melancholia dates back to Hippocrates.' },
    },
  },
  {
    id: 'nsp-q204',
    number: 204,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Reverse-Othello & De Clérambault Erotomania in Two-Factor Theory',
    sourceAnchor: 'Coltheart, Langdon & McKay (2011); Butler (2000)',
    stem: 'How do **Two-Factor** and **motivated-delusion** theorists analyze **Reverse-Othello syndrome** (delusional conviction of an attentive spouse’s fidelity after catastrophic paralysis) alongside Capgras?',
    options: [
      'They classify Reverse-Othello as purely normal athletic coaching.',
      'Strong **emotional/motivational desire** (or trauma-induced wishful salience) generates the candidate hypothesis (Factor 1-analog), while **right-frontal damage (Factor 2)** prevents reality-testing from rejecting it despite glaring contradiction.',
      'They treat it as caused solely by mirror agnosia.',
      'They claim Factor 2 exists only for unpleasant beliefs.',
    ],
    correctIndex: 1,
    correctExplanation:
      'McKay, Langdon & Coltheart (2005) noted that motivated delusions after right-hemisphere brain injury (like Reverse-Othello or somatoparaphrenia) show motivational/affective drives can supply the candidate theme while right-PFC Factor 2 disables normal epistemic rejection.',
    teachingTakeaway:
      'Whether the weird candidate comes from a missing gut signal (Capgras) or desperate wish-defense (Reverse-Othello), right-PFC Factor 2 still gates whether it hardens into delusion.',
    distractorAnalysis: {
      0: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Syndrome Confusion', whyTempting: 'None.', refutation: 'Mirror agnosia drives Mirrored-Self Misidentification.' },
      3: { trapName: 'Valence Bias Error', whyTempting: 'Most delusions feel threatening.', refutation: 'Grandiose, erotomanic, and Reverse-Othello delusions are positively valenced!' },
    },
  },
  {
    id: 'nsp-q205',
    number: 205,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Precision-Weighting Paradox: Hallucinations vs. Delusions',
    sourceAnchor: 'Sterzer, Adams, Fletcher, Frith, Lawrie, Muckli, Petrovic, Uhlhaas, Voss & Corlett, Biological Psychiatry (2018)',
    stem: 'In Sterzer et al.’s (2018) consensus synthesis on **predictive coding in psychosis**, how do computational psychiatrists reconcile seemingly opposite findings of *weak* priors (hollow-mask immunity) and *strong* priors (conditioned hallucinations)?',
    options: [
      'By claiming human brains have only a single layer of neurons.',
      'By distinguishing **hierarchical levels and sub-circuits**: attenuated low-level sensory priors allow raw noisy prediction errors to ascend, whereas **compensatory hyper-precise priors** at higher associative/semantic levels absorb unexplained surprise—and differ dynamically across acute vs. chronic symptom profiles.',
      'By removing priors from Bayes’ rule entirely.',
      'By declaring all prior studies mathematically fraudulent.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sterzer et al. (2018) resolved the "strong vs. weak prior" paradox cleanly: different hierarchical levels (early sensory cortex vs. higher associative/frontal cortex) and different symptom dimensions (perceptual illusions vs. voice hallucinations vs. fixed delusions) exhibit opposing compensatory precision shifts.',
    teachingTakeaway:
      'Hierarchy matters: weak low-level sensory priors + strong compensatory high-level priors coexist cleanly inside one predictive brain!',
    distractorAnalysis: {
      0: { trapName: 'Flat-Brain Error', whyTempting: 'None.', refutation: 'Neocortex is deeply hierarchical.' },
      2: { trapName: 'Math Nonsense', whyTempting: 'None.', refutation: 'Bayes’ theorem requires both priors and likelihoods.' },
      3: { trapName: 'Skeptical Rejection', whyTempting: 'None.', refutation: 'Sterzer et al. synthesized both empirical bodies constructively.' },
    },
  },
  {
    id: 'nsp-q206',
    number: 206,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Theory-Ladenness of Psychiatric Observation',
    sourceAnchor: 'DSM-III (1980) "Atheoretical" Claim; Cooper (2005); Murphy (2006)',
    stem: 'Why do philosophers of science criticize DSM-III/DSM-5’s claim to be **"atheoretical"**?',
    options: [
      'Because every DSM author must pass a theoretical physics exam.',
      'Because DSM-5 uses Greek letters.',
      'Because atheoretical manuals never print page numbers.',
      'Because choosing *which* behavioral traits count as "symptoms" (while ignoring social injustice, evolutionary mismatch, or subpersonal neural dynamics) already embeds **implicit theoretical and normative assumptions** about healthy human functioning.',
    ],
    correctIndex: 3,
    correctExplanation:
      'No taxonomy is purely theory-free: deciding what counts as a clinical "symptom," where duration thresholds fall (e.g., 2 weeks for MDD), and grouping syndromes as internal individual traits reflects implicit biomedical and cultural theory.',
    teachingTakeaway:
      '"Atheoretical" really meant "free of explicit psychoanalytic dogma"—not free of hidden theoretical and normative commitments!',
    distractorAnalysis: {
      0: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Trivial Foil', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Formatting Nonsense', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q207',
    number: 207,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Theory-Theory vs. Affective-Deficit Accounts of Delusion Maintenance',
    sourceAnchor: 'Stone & Young (1997); Davies et al. (2001); Gerrans (2014)',
    stem: 'In Tony Stone and Andrew Young’s (1997) foundational paper on Capgras delusion, what two competing epistemic principles must any human belief system balance—and which balance tilts in delusion?',
    options: [
      'Height vs. weight.',
      '**Observational adequacy** (fitting immediate strange experience: "she feels utterly alien") vs. **doxastic conservatism** (keeping beliefs coherent with background knowledge: "impostors are wildly improbable")—with delusional patients over-weighting immediate experiential adequacy over conservatism.',
      'Visual color vs. auditory pitch.',
      'Income tax vs. property tax.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Stone & Young framed Capgras via Quinean belief-revision trade-offs: favoring *observational adequacy* (explaining the vivid missing gut-feeling) at the expense of *conservatism* (ignoring radical implausibility against prior world knowledge).',
    teachingTakeaway:
      'Quinean delusion balance: trusting weird immediate data 100% while ignoring background common sense.',
    distractorAnalysis: {
      0: { trapName: 'Irrelevant Pair', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Sensory Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Fiscal Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q208',
    number: 208,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: '2024–2026 Frontier: Ecological Momentary Assessment (EMA) + Digital Phenotyping',
    sourceAnchor: 'Torous et al., World Psychiatry (2021); Computational Psychiatry (2024–2026)',
    stem: 'How do **smartphone digital phenotyping** and **Ecological Momentary Assessment (EMA)** address the limitations of cross-sectional DSM interviews in computational psychiatry?',
    options: [
      'By eliminating the need for any clinical consent or privacy protections.',
      'By proving human mood never varies from day to day.',
      'By capturing **high-frequency longitudinal symptom dynamics, sleep/mobility patterns, and contextual affective fluctuations** in real-world life—revealing attractor shifts and early-warning relapse signals invisible to 15-minute clinic snapshots.',
      'By diagnosing schizophrenia purely from phone screen brightness.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Passive sensing + EMA supply dense time-series data needed to parameterize Borsboom network dynamics and predictive-processing mood/allostatic shifts in natural contexts—though raising major **mental-privacy** challenges linking directly to Subfield 3.',
    teachingTakeaway:
      'Clinic interviews take static polaroids; EMA + digital phenotyping record the real-time dynamic movie (while raising privacy stakes!).',
    distractorAnalysis: {
      0: { trapName: 'Ethics Violation', whyTempting: 'None.', refutation: 'Digital phenotyping demands strict neuro/data-privacy consent.' },
      1: { trapName: 'Stationarity Myth', whyTempting: 'None.', refutation: 'Affect fluctuates dynamically across hours and days.' },
      3: { trapName: 'Oversimplification', whyTempting: 'None.', refutation: 'Multimodal behavioral/GPS/EMA streams model complex dynamics.' },
    },
  },
  {
    id: 'nsp-q209',
    number: 209,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Robins & Guze Diagnostic Validators',
    sourceAnchor: 'Eli Robins & Samuel Guze, American Journal of Psychiatry (1970)',
    stem: 'Which **five validators** did Robins and Guze (1970) propose for establishing the **validity** of a psychiatric disorder?',
    options: [
      'Solely whether a medication happens to be inexpensive.',
      'Astrology, dream symbols, handwriting, height, and hair color.',
      'Only patient self-diagnosis and Twitter polls.',
      'Clinical description, **laboratory studies**, **delimitation from other disorders**, **follow-up outcome studies**, and **family/genetic aggregation studies**.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Robins & Guze’s neo-Kraepelinian manifesto grounded psychiatric validity in five converging empirical pillars—and decades later, DSM categories still fail cleanly on lab biomarkers and sharp delimitation from neighboring disorders.',
    teachingTakeaway:
      'Robins & Guze’s 5 Validators = Clinical picture + Labs + Delimitation + Follow-up + Family/Genetics.',
    distractorAnalysis: {
      0: { trapName: 'Economic Narrowing', whyTempting: 'None.', refutation: 'Pharmacological response wasn’t even one of the original five validators (later added by Kendler).' },
      1: { trapName: 'Pseudoscience Foil', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Pop-Culture Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q210',
    number: 210,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Kendler’s Epistemic Iteration in Nosology',
    sourceAnchor: 'Kenneth S. Kendler (2009); Hasok Chang (2004)',
    stem: 'Drawing on philosopher of science Hasok Chang, what does Kenneth Kendler mean by proposing **epistemic iteration** for revising psychiatric classifications?',
    options: [
      'Starting imperfectly with provisional clinical categories (like DSM syndromes), testing them against genetics, circuits, and treatment outcomes, and **successively refining** diagnostic boundaries in a self-correcting spiral—rather than burning everything down or freezing DSM forever.',
      'Waiting until absolute truth is revealed before treating any patient.',
      'Copying DSM-I verbatim every 10 years.',
      'Replacing all empirical research with pure linguistic intuition.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like Chang’s history of temperature measurement (building accurate thermometers using provisional boiling/freezing anchors that later improved), Kendler argues psychiatry progresses via *epistemic iteration*—using flawed current clinical constructs as stepping-stones toward valid mechanistic kinds.',
    teachingTakeaway:
      'Epistemic Iteration = Bootstrapping better science out of imperfect current diagnostic tools without either dogmatism or nihilism.',
    distractorAnalysis: {
      1: { trapName: 'Perfectionist Paralysis', whyTempting: 'None.', refutation: 'Clinics must act amid uncertainty.' },
      2: { trapName: 'Dogmatic Conservatism', whyTempting: 'None.', refutation: 'Iteration explicitly requires progressive revision.' },
      3: { trapName: 'Anti-Empiricism', whyTempting: 'None.', refutation: 'Kendler centers empirical validators.' },
    },
  },
  {
    id: 'nsp-q211',
    number: 211,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Internalizing vs. Externalizing Spectra',
    sourceAnchor: 'Krueger (1999); Kotov et al. HiTOP (2017)',
    stem: 'In quantitative dimensional psychopathology (Krueger; HiTOP), how are **Internalizing** and **Externalizing** spectra contrasted?',
    options: [
      'Internalizing captures inner distress/fear/mood dimensions (depression, GAD, phobias, PTSD), whereas Externalizing captures disinhibited/antagonistic outward behaviors (substance use, conduct, antisocial impulsivity).',
      'Internalizing means talking loudly; Externalizing means whispering.',
      'Both terms denote only broken bones.',
      'Internalizing occurs only indoors while Externalizing occurs only in parks.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Quantitative factor analyses reliably separate Internalizing distress/fear spectra from Externalizing disinhibition/antagonism and Thought Disorder spectra—explaining massive within-spectrum DSM comorbidity.',
    teachingTakeaway:
      'Internalizing = inward distress/fear/anhedonia; Externalizing = outward disinhibition/substance/conduct impulsivity.',
    distractorAnalysis: {
      1: { trapName: 'Volume Pun', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Orthopedic Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Spatial Pun', whyTempting: 'None.', refutation: 'Psychological spectra, not indoor/outdoor geography.' },
    },
  },
  {
    id: 'nsp-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: '2024–2026 Frontier: Generative AI Phenotyping vs. Clinical Judgment',
    sourceAnchor: 'Contemporary Computational Psychiatry (2024–2026)',
    stem: 'Why do computational psychiatrists insist that **interpretable mechanistic models** (like Bayesian HGF or RL) retain unique scientific value over black-box deep neural networks predicting DSM labels?',
    options: [
      'Because deep networks reject linear algebra.',
      'Because mechanistic computational models specify **biophysically meaningful latent parameters** (learning rates, precision ratios, volatility beliefs) that test causal hypotheses and suggest targeted neuro-interventions—whereas black-box classifiers can exploit spurious hospital metadata.',
      'Because deep neural networks cannot run on modern GPUs.',
      'Because mechanistic models guarantee 100% cure rates automatically.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Linking Suite 09 to Suite 11 (Interpretability): black-box classifiers achieve high AUC via shortcut artifacts (clinic site, age), whereas generative Bayesian/RL models test explicit mechanistic hypotheses about *why* a circuit misfires.',
    teachingTakeaway:
      'Black-box AUC predicts *who*; generative Bayesian parameters explain *which computational mechanism broke*.',
    distractorAnalysis: {
      0: { trapName: 'Math Nonsense', whyTempting: 'None.', refutation: 'Deep networks are built on linear algebra.' },
      2: { trapName: 'Hardware Error', whyTempting: 'None.', refutation: 'Obviously false.' },
      3: { trapName: 'Overclaim Error', whyTempting: 'None.', refutation: 'Models generate testable targets, not magic cures.' },
    },
  },
  {
    id: 'nsp-q213',
    number: 213,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Wakefield vs. Boorse on Evolutionary Mismatch (Obesity / Anxiety)',
    sourceAnchor: 'Wakefield (1992); Boorse (1997); Nesse (2019)',
    stem: 'Suppose modern caloric abundance causes widespread hypertension or sweet-craving obesity via **ancestral evolutionary adaptations working exactly as selected**. How do Boorse and Wakefield diverge on classifying such mismatch states?',
    options: [
      'Neither philosopher mentions human physiology.',
      'Boorse’s BST counts statistical/organ-efficiency impairment as **disease** regardless of ancient selection history; strict Wakefieldian HDA struggles unless **secondary organ dysfunction** actually breaks—because an intact Pleistocene fat-storing mechanism isn’t itself a broken selected effect.',
      'Wakefield says obesity proves natural selection never happened.',
      'Boorse says all heart attacks are purely positive social styles.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Evolutionary mismatch splits goal-contribution (Boorse: current survival/reproduction efficiency fails) from selected-effect etiology (Wakefield: the ancestral adaptation is doing *exactly* what selection built it to do, though secondary vascular damage counts as dysfunction later).',
    teachingTakeaway:
      'Mismatch exposes the seam between current *goal efficiency* (Boorse) and ancestral *selected design* (Wakefield).',
    distractorAnalysis: {
      0: { trapName: 'Topic Denial', whyTempting: 'None.', refutation: 'Both deeply engage biology.' },
      2: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Normative Distortion', whyTempting: 'None.', refutation: 'Myocardial infarction clearly fails Boorsean physiological function.' },
    },
  },
  {
    id: 'nsp-q214',
    number: 214,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Hacking’s "Making Up People" & Diagnostic Biologizing',
    sourceAnchor: 'Ian Hacking, "Making Up People" (1986, 2006)',
    stem: 'What happens in the final step of Ian Hacking’s **"engines of discovery"** in psychiatric classification when biological psychiatry attempts to ground an interactive human kind in genetics or fMRI?',
    options: [
      'Hacking denies brains contain MRI-visible blood flow.',
      'Attempting to **biologize** a looping category doesn’t freeze it outside culture—instead, the new brain-scan or gene markers themselves become part of patients’ self-understanding ("my dopamine genes made me do it"), generating a **new layer of looping effects**.',
      'Biologizing proves DSM labels existed before humanity evolved.',
      'Finding a single fMRI correlate immediately eliminates all patient self-interpretation forever.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Hacking’s 2006 update (*Making Up People*), "biologizing" is Engine #7: neurobiological explanations alter stigma, responsibility beliefs, and patient identities ("neurochemical selfhood"), feeding right back into the interactive loop.',
    teachingTakeaway:
      'Even calling depression a "brain circuit imbalance" enters the cultural loop and changes how diagnosed people act and feel.',
    distractorAnalysis: {
      0: { trapName: 'Physics Denial', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Anachronism', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Immunity Illusion', whyTempting: 'Natural-kind hope.', refutation: 'Biological narratives actively reshape patient identity and stigma.' },
    },
  },
  {
    id: 'nsp-q215',
    number: 215,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Confabulation in Split-Brain / Korsakoff vs. Monothematic Delusions',
    sourceAnchor: 'Coltheart (2017); Hirstein, Brain Fiction (2005)',
    stem: 'How does **William Hirstein** (and Two-Factor theorists) connect neurological **confabulation** (e.g., Korsakoff amnesia or split-brain rationalization) to delusional **Factor 2**?',
    options: [
      'Split-brain patients never generate post-hoc rationalizations.',
      'Confabulation is always intentional poetic lying for entertainment.',
      'Both reflect failure of **right-frontal epistemic checking / falsity-monitoring**—allowing an unverified, memory-gap or anomalous-datum hypothesis to pass straight into assertive belief without critical reality testing.',
      'Korsakoff patients have intact Factor 2 and zero amnesia.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Linking Suite 08 (Gazzaniga’s left-hemisphere interpreter) to Suite 09: when memory/sensory subsystems fail (Factor 1-like gap) AND frontal checking/inhibition fails (Factor 2), the brain confabulates sincere false stories—differing from chronic delusions mainly in fleeting vs. persistent topic fixation.',
    teachingTakeaway:
      'Confabulation + Delusion share the broken right-frontal "Wait—is this story actually plausible?" brake.',
    distractorAnalysis: {
      0: { trapName: 'Empirical Denial', whyTempting: 'None.', refutation: 'Gazzaniga’s classic interpreter studies proved rampant post-hoc confabulation.' },
      1: { trapName: 'Lying Conflation', whyTempting: 'Stories sound fabricated.', refutation: 'Confabulators sincerely believe their invented answers ("honest lying").' },
      3: { trapName: 'Clinical Reversal', whyTempting: 'None.', refutation: 'Korsakoff syndrome features profound diencephalic amnesia + frontal executive checking loss.' },
    },
  },
  {
    id: 'nsp-q216',
    number: 216,
    tier: 'Basic',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Polygenic Risk Scores (PRS) & Pleiotropy in Psychiatry',
    sourceAnchor: 'Cross-Disorder Group of the Psychiatric Genomics Consortium (Nature Genetics / Cell, 2019)',
    stem: 'What major genetic discovery by the Psychiatric Genomics Consortium undermines treating DSM disorders as genetically independent entities?',
    options: [
      'Each DSM disorder maps cleanly to one single non-overlapping chromosome.',
      'Zero genetic heritability exists for bipolar disorder or schizophrenia.',
      'Massive **pleiotropy**: thousands of common genetic variants of tiny effect cross DSM boundaries broadly—with schizophrenia, bipolar disorder, and MDD sharing substantial polygenic risk overlap.',
      'Genetics proves DSM-5 checklists have 100% biological specificity.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Large-scale GWAS prove extreme polygenicity and cross-disorder pleiotropy (especially between schizophrenia and bipolar disorder, and across internalizing disorders)—empirically motivating RDoC and MPC models.',
    teachingTakeaway:
      'Genes don’t read the DSM: genetic risk spills across diagnostic borders (pleiotropy).',
    distractorAnalysis: {
      0: { trapName: 'Mendelian Fiction', whyTempting: 'Simple textbook genetics.', refutation: 'Psychiatric genetics is intensely polygenic and cross-cutting.' },
      1: { trapName: 'Blank-Slate Error', whyTempting: 'None.', refutation: 'Twin/GWAS studies show substantial heritability (~60–80% for schizophrenia/bipolar).' },
      3: { trapName: 'Validation Reversal', whyTempting: 'None.', refutation: 'Cross-disorder genetic overlap exposes poor DSM delimitation.' },
    },
  },
  {
    id: 'nsp-q217',
    number: 217,
    tier: 'Advanced',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Friston’s Free Energy Principle Applied to Delusion Stability',
    sourceAnchor: 'Adams, Stephan, Brown, Frith & Friston, Frontiers in Psychiatry (2013)',
    stem: 'In Adams et al.’s (2013) active-inference simulations of psychosis, why do patients persist in holding bizarre delusions even when shown obvious contrary evidence?',
    options: [
      'Because once low-level sensory/prior reliability collapses, the high-level delusional hypothesis minimizes overall **variational free energy** better than returning to unorganized chaotic surprise—and becomes protected by **over-precise high-level beliefs** or circular feedback.',
      'Because patients lose all visual acuity.',
      'Because Friston’s model forbids belief updating in all humans.',
      'Because variational free energy increases infinitely whenever a belief is false.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under predictive coding, the brain hates unresolvable raw prediction error (delusional mood). Locking onto a rigid high-level delusional explanation abruptly cuts systemic surprise/free energy—making the delusion *locally optimal* inside a miscalibrated precision hierarchy.',
    teachingTakeaway:
      'A delusion isn’t random chaos—inside a broken precision hierarchy, it acts as a *local free-energy shelter* from unbearable surprise.',
    distractorAnalysis: {
      1: { trapName: 'Sensory Blindness Error', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Total Rigidity Strawman', whyTempting: 'None.', refutation: 'Healthy active inference continuously updates beliefs.' },
      3: { trapName: 'Truth-Free-Energy Confusion', whyTempting: 'None.', refutation: 'Free energy measures *internal model-evidence fit under biased precisions*, not objective external truth.' },
    },
  },
  {
    id: 'nsp-q218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Zachar vs. Kendler on Realism vs. Pragmatism',
    sourceAnchor: 'Peter Zachar (2014); Kenneth Kendler et al. (2011)',
    stem: 'What subtle philosophical disagreement distinguishes **Peter Zachar’s Practical Kinds** from **Kenneth Kendler’s Mechanistic Property Clusters (MPC)**?',
    options: [
      'They disagree solely on spelling.',
      'Kendler believes DSM-5 is already infallible; Zachar believes mental illness is a hoax.',
      'Zachar denies biological circuits matter; Kendler denies social context matters.',
      'Kendler leans toward **scientific realism** (clusters reflect real causal structures out there in nature), whereas Zachar leans toward **anti-essentialist scientific pragmatism** (multiple overlapping cuts across messy traits can be equally valid depending on clinical/research goals).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Though close collaborators (co-authoring the 2011 MPC paper!), Zachar emphasizes *pragmatic, interest-relative* classification choices among overlapping clusters, while Kendler stresses Boydian *causal-mechanistic realism*.',
    teachingTakeaway:
      'Close allies with a subtle tilt: Kendler = realist causal webs (MPC); Zachar = pragmatist utility cuts (Practical Kinds).',
    distractorAnalysis: {
      0: { trapName: 'Trivialization', whyTempting: 'None.', refutation: 'Reflects a genuine realism vs. pragmatism distinction in philosophy of science.' },
      1: { trapName: 'Extreme Caricature', whyTempting: 'None.', refutation: 'Both critique DSM limitations while affirming empirical reality.' },
      2: { trapName: 'Silo Error', whyTempting: 'None.', refutation: 'Both explicitly embrace multilevel biopsychosocial causation.' },
    },
  },
  {
    id: 'nsp-q219',
    number: 219,
    tier: 'Expert',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Bayesian Model Comparison in Clinical Differential Diagnosis',
    sourceAnchor: 'Stephan et al., Lancet Psychiatry (2017); Huys et al. (2016)',
    stem: 'How do Stephan et al. (2017) propose using **Generative Embedding** (combining mechanistic computational models with machine learning classifiers) to advance **RDoC precision psychiatry**?',
    options: [
      'Eliminate computational models and guess diagnoses purely from zodiac signs.',
      'Train classifiers strictly on hospital billing zip codes.',
      'Instead of feeding raw noisy voxel correlations straight into classifiers, fit a **biophysically interpretable generative model** (e.g., DCM connectivity or Bayesian HGF parameters) to each patient first, then classify/stratify treatment using those low-dimensional mechanistic parameters.',
      'Force every patient into identical high-dose medication without biomarkers.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Generative embedding bridges theory-driven computational neuroscience and data-driven ML: extracting patient-specific latent circuit/inference parameters (effective connectivity, precision weighting) yields interpretable clinical subgrouping.',
    teachingTakeaway:
      'Generative Embedding = Fit mechanistic model parameters first → stratify treatments cleanly on meaningful circuit dynamics.',
    distractorAnalysis: {
      0: { trapName: 'Pseudoscience Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Shortcut Artifact', whyTempting: 'Warning in ML medicine.', refutation: 'Generative embedding specifically tries to avoid non-mechanistic metadata shortcuts.' },
      3: { trapName: 'One-Size-Fits-All Reversal', whyTempting: 'None.', refutation: 'Precision psychiatry personalizes treatment.' },
    },
  },
  {
    id: 'nsp-q220',
    number: 220,
    tier: 'Intermediate',
    subfield: 'computational-psychiatry-nosology',
    topic: 'Summary Synthesis: Nosology & Delusions Bridge to Neuroethics',
    sourceAnchor: 'Wakefield (1992); Morse (2006); Klein (2016)',
    stem: 'Why do debates over **psychiatric nosology and delusions** (Subfield 2) directly constrain **neurolaw and neuroethics** (Subfield 3)?',
    options: [
      'Because DSM-5 automatically grants criminal immunity to anyone with mild anxiety.',
      'Because RDoC circuits serve as criminal juries.',
      'Because legal insanity, involuntary psychiatric commitment, cognitive-enhancement vs. therapy reimbursement, and closed-loop neuro-intervention eligibility all hinge on whether a condition reflects genuine **functional impairment/delusional incapacity** rather than arbitrary social disapproval.',
      'Because psychiatric diagnoses are irrelevant to courtroom insanity or BCI eligibility.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Legal responsibility (insanity/mitigation), insurance coverage (therapy vs. enhancement), and coercive treatment hinges on the validity of psychiatric categories and whether Factor 2/agency breakdown truly impaired practical rationality.',
    teachingTakeaway:
      'How we carve "disorder" and "delusional incapacity" in Subfield 2 draws the moral/legal borders of therapy, enhancement, and culpability in Subfield 3!',
    distractorAnalysis: {
      0: { trapName: 'Legal Exaggeration', whyTempting: 'None.', refutation: 'DSM diagnosis alone never establishes legal insanity (Morse).' },
      1: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Silo Fallacy', whyTempting: 'None.', refutation: 'Psychiatric constructs anchor forensic and clinical bioethics.' },
    },
  },
];

