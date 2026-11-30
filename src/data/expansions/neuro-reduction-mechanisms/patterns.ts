import type {
  CrossConnection,
  KeyDistractor,
  OperationalProtocol,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-reduction-spectrum-diagnostic',
    title: 'Classifying Reduction Claims: Nagel vs. New-Wave vs. Bickle vs. MR',
    subfield: 'intertheoretic-reduction-eliminativism',
    purpose:
      'Diagnose whether a neuroscientific discovery delivers smooth retention, bumpy eliminativism, co-evolutionary splitting, or a mere molecular bottleneck handle.',
    steps: [
      {
        phase: 'Step 1 — Check Vocabulary Match',
        operation: 'Compare the macro-psychological term (e.g., "memory," "belief," "pain") against neural mechanisms. Does one unified neural kind map onto it, or does it split into distinct systems?',
        edgeCaseFailure: 'Forcing a single bridge law onto a split phenomenon (e.g., equating all "memory" solely with hippocampal LTP ignores procedural striatal learning).',
      },
      {
        phase: 'Step 2 — Locate on the Hooker–Churchland Continuum',
        operation: 'Ask how much of the old theory’s core generalizations survive inside the neural image T_I: >80% structural isomorphism = smooth retention; radical mismatch = bumpy elimination.',
        edgeCaseFailure: 'Treating partial revision ("splitting declarative vs. procedural memory") as total eliminative annihilation.',
      },
      {
        phase: 'Step 3 — Audit Molecular "Intervene-and-Track" Claims',
        operation: 'If a study claims molecular reduction (e.g., CREB knockout erases fear conditioning), check whether the molecule explains *task content and circuit routing* or only a permissive cellular gate.',
        edgeCaseFailure: 'Bickle’s causal imperialism trap: mistaking a necessary metabolic/transcriptional switch for a full cognitive explanation.',
      },
      {
        phase: 'Step 4 — Run Multiple Realizability & Grain Check',
        operation: 'Compare across species (e.g., octopuses, corvids, humans) at matched functional grain (Polger–Shapiro) to test genuine MR vs. Kim’s local species-specific reduction.',
        edgeCaseFailure: 'Confusing trivial variation (different neuron counts) with genuine mechanistic multiple realizability.',
      },
    ],
    workedCase: {
      scenario:
        'A paper reports that deleting gene *X* in mouse amygdala abolishes auditory fear freezing and titles the paper: "Reduction of Emotional Fear to Gene X Phosphorylation."',
      diagnosis:
        'Bickle-style intervene-and-track success, NOT a Nagelian or complete mechanistic reduction: deleting Gene *X* identifies a necessary molecular plasticity gate, leaving out auditory-thalamic circuit encoding, behavioral context, and cross-species realization.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step grid whenever a popular headline reads "Scientists find the gene/molecule for X" to separate genuine mechanistic embedding from molecular overreach.',
  },
  {
    id: 'protocol-craver-constitutive-audit',
    title: 'Craver’s Constitutive Relevance & Dynamic-Topological Audit',
    subfield: 'mechanistic-explanation-levels',
    purpose:
      'Test whether a candidate brain entity/activity is a genuine working component of a mechanism, a sterile byproduct, an upstream trigger, or better explained dynamically/topologically.',
    steps: [
      {
        phase: 'Step 1 — Check Containment & Temporal Overlap',
        operation: 'Verify that X is physically inside system S and X’s φ-ing overlaps temporally with S’s ψ-ing (ruling out strictly prior etiological causes).',
        edgeCaseFailure: 'Mistaking an upstream environmental trigger or childhood trauma for a simultaneous constitutive part of current action.',
      },
      {
        phase: 'Step 2 — Run Bottom-Up & Top-Down Manipulability',
        operation: 'Check whether perturbing φ alters ψ (bottom-up) AND whether driving ψ via task input alters φ (top-down), guarding against fat-handed off-target spread.',
        edgeCaseFailure: 'Passing bottom-up via gross destruction (e.g., boiling the cortex stops memory) or failing to distinguish waste heat/BOLD from causal signal.',
      },
      {
        phase: 'Step 3 — Test for Cyclical Non-Linearity',
        operation: 'Check whether sequential step-by-step boxes fail because feedback loops oscillate; if so, apply Bechtel–Huang Dynamic Mechanistic Explanation + recomposition.',
        edgeCaseFailure: 'Drawing static one-way arrows over recurrent cortical loops and missing emergent phase shifts.',
      },
      {
        phase: 'Step 4 — Check Topological Screening-Off',
        operation: 'Ask whether the target fact (e.g., hub vulnerability, small-world synchrony) holds identically across wildly different node substrates; if yes, invoke Ross/Huneman topological explanation.',
        edgeCaseFailure: 'Cluttering a graph-invariant explanation with irrelevant ion-channel constants that do no counterfactual work.',
      },
    ],
    workedCase: {
      scenario:
        'Neurosurgeons observe that local brain tissue temperature rises by 0.2°C whenever a patient solves mental arithmetic, and heating the cortex by 15°C stops arithmetic.',
      diagnosis:
        'Fails constitutive relevance despite apparent manipulability: normal 0.2°C metabolic heat is a sterile epiphenomenal byproduct (not a causal activity), while 15°C thermal destruction is a fat-handed non-specific wrecking intervention.',
    },
    applyInDebateOrTeaching:
      'Pair the carburetor/waste-heat example with Craver’s MM′ revision so students immediately grasp why Mutual Manipulability needs *ideal/clean* rather than destructive perturbations.',
  },
  {
    id: 'protocol-neuroimaging-fallacy-check',
    title: 'Five-Gate Audit for Neuroimaging & Mereological Claims',
    subfield: 'mereological-fallacy-measurement',
    purpose:
      'Rapidly detect mereological category errors, BOLD-proxy confusions, pure-insertion leaks, and Bayesian reverse-inference fallacies in fMRI/EEG papers.',
    steps: [
      {
        phase: 'Gate 1 — Subject vs. Locus Audit (Mereological Check)',
        operation: 'Inspect psychological verbs ("the amygdala fears," "PFC chooses"). Translate into: (a) whole-person agency ("the person fears via amygdala-mediated circuits"), or (b) Searlean biological locus, or (c) Dennettian subpersonal heuristic.',
        edgeCaseFailure: 'Treating a brain region as an independent moral/epistemic agent inside the skull ("my brain made me buy it").',
      },
      {
        phase: 'Gate 2 — Biophysical Proxy Check (BOLD ≠ Spikes)',
        operation: 'Verify whether BOLD activation could reflect inhibitory synaptic LFP input, vascular drainage, or arousal rather than increased excitatory neural output.',
        edgeCaseFailure: 'Equating higher fMRI signal automatically with "more neuronal firing" or "excitatory representation."',
      },
      {
        phase: 'Gate 3 — Subtraction & Pure Insertion Check',
        operation: 'Inspect Task − Baseline contrasts for non-additive interactions (difficulty, eye movements, reaction time, default-mode suppression).',
        edgeCaseFailure: 'Interpreting reduced DMN suppression in a harder task as "positive activation of a new cognitive module."',
      },
      {
        phase: 'Gate 4 — Bayesian Reverse Inference Check',
        operation: 'Compute selectivity P(A | C) vs. P(A | ¬C) via Neurosynth/BrainMap before inferring cognitive state C from voxel cluster A.',
        edgeCaseFailure: 'Inferring "fear" from amygdala or "love/disgust" from anterior insula despite massive task promiscuity.',
      },
      {
        phase: 'Gate 5 — Decoding vs. Causation Check',
        operation: 'Check whether high MVPA/RSA decoding accuracy is backed by TMS, lesion, or optogenetic perturbation testing biological readout and causal necessity.',
        edgeCaseFailure: 'Committing Ritchie–Kaplan–Klein’s "Decoder’s Dictum" fallacy: assuming whatever an external SVM reads is used by the brain.',
      },
    ],
    workedCase: {
      scenario:
        'A neuromarketing study finds consumers’ anterior insula lights up (Task − Fixation) when viewing a luxury brand logo and concludes: "The consumer’s brain secretly feels disgust toward the rival brand."',
      diagnosis:
        'Triple failure: (1) Mereological fallacy ("brain feels disgust"); (2) Pure-insertion failure (fixation baseline vs. brand viewing confounds arousal, salience, and attention); (3) Catastrophic Bayesian reverse inference (anterior insula activates across salience, pain, interoception, error detection, and language—tiny selectivity for disgust).',
    },
    applyInDebateOrTeaching:
      'Have seminar students run any viral "This Is Your Brain on X" news story through these 5 gates—nearly every media neuro-hype claim fails Gate 1 and Gate 4 within sixty seconds.',
  },
];

export const addedWisdom: string[] = [
  'Nagel’s classical reduction demands two formal keys—Connectability (bridge laws) and Derivability—both crafted for physics, not messy biology.',
  'New-Wave Reductionism removes the demand to reduce raw folk psychology directly: basic neuroscience constructs an isomorphic image T_I matching a corrected T_O′, spanning smooth retention to bumpy elimination.',
  'Patricia Churchland’s co-evolution rejects both Fodorian top-down isolation and Bickle’s bottom-up imperialism: behavioral dissociations guide neural search while circuit discoveries split folk categories.',
  'Paul Churchland’s eliminativism rests on treating folk psychology as an empirically stagnant, unintegrated theory—not denying conscious experience, but replacing propositional-attitude ontology with neural state-space kinematics.',
  'Lynne Rudder Baker’s "Cognitive Suicide" charge accuses eliminativism of pragmatic self-refutation; Churchland replies that insisting truth requires sentential beliefs begs the question against neurocomputational semantics.',
  'John Bickle’s Ruthless Reductionism captures how molecular cognition actually runs ("intervene on CREB/PKA, track behavior"), yet confuses a necessary molecular switch with a full circuit-level and content-specifying explanation.',
  'Fodor’s Disjunctive Kind argument shields special sciences via multiple realizability, while Kim’s local species-specific reduction and Polger–Shapiro’s empirical audit force functionalists to prove non-trivial mechanistic divergence.',
  'MDC (2000) replaced Hempelian universal laws with dualism of *entities* (parts) and *activities* (producers) organized cleanly from set-up to termination conditions.',
  'Craver’s *levels of mechanisms* are local, activity-dependent, and part-whole—dissolving global Oppenheim–Putnam layer-cake metaphysics and spurious "downward causation" paradoxes.',
  'Constitutive relevance is simultaneous and non-causal (part-whole composition), yet Craver tests it using bidirectional *causal* Mutual Manipulability—triggering Baumgartner–Gebharter’s "fat-handedness" critique.',
  'Bechtel & Huang’s Dynamic Mechanistic Explanation proves parts lists alone cannot capture cyclical neural feedback: you must pair structural *decomposition* with differential-equation *recomposition*.',
  'Huneman & Lauren Ross show that graph-theoretic topological explanations (small-worldness, hub fragility) gain generality precisely by *screening off* micro-mechanistic details.',
  'Bennett & Hacker’s Mereological Fallacy targets conceptual grammar, not empirical falsehood: persons perceive and decide; brains are organs whose neurophysiology *enables* persons to do so.',
  'Dennett (1969/2007) agrees persons differ from subpersonal brains, yet defends attenuated subpersonal intentional idioms ("the subsystem guesses") whenever discharged by stupider homunculi.',
  'Poldrack’s Bayesian Reverse Inference law: high P(Activation | Process) proves almost nothing if P(Activation | ¬Process) is also high across promiscuous hubs like insula, ACC, and amygdala.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-eliminativism-spectrum',
    topic: 'From Nagel’s Bridge Laws to Eliminative Materialism & Cognitive Suicide',
    subfield: 'intertheoretic-reduction-eliminativism',
    noviceExplanation:
      'Think of three ways an old science meets a new one. First, *smooth reduction* (Nagel): "heat" turns out to be fast-jiggling molecules, so we keep the word "heat." Second, *co-evolution* (Patricia Churchland): psychology and neuroscience keep editing each other’s maps, splitting "memory" into five distinct kinds. Third, *eliminative materialism* (Paul Churchland): "beliefs" and "desires" turn out like "phlogiston" or "witchcraft"—a stale 2,500-year-old story that neuroscience replaces with firing-rate geometry.',
    expertDefense:
      'Critics object via Fodor’s multiple realizability (disjunctive neural kinds fail bridge laws) and Baker’s Cognitive Suicide (denying beliefs undermines rational assertion). Yet Hooker–Churchland New-Wave Reduction bypasses strict Nagelian bridge laws by constructing an isomorphic image T_I inside neurobiology, while neurocomputational state-space kinematics replaces sentential truth with vector-manifold accuracy—leaving the debate an empirical race between neural decoding and propositional stability.',
    socraticSequence: [
      'When chemists discovered combustion is oxidation, did they say "fire doesn’t exist," or "phlogiston doesn’t exist"? Why does that distinction rescue eliminativism from sounding absurd?',
      'Suppose someone says, "I believe eliminativism is true." Have they just refuted themselves—or does assuming "rational acceptance requires beliefs" beg the question?',
      'If knocking out CREB stops a mouse from remembering a shock, has John Bickle reduced fear memory to CREB—or merely broken a necessary molecular ink cartridge without reading the book?',
    ],
    memorableAnalogy:
      'Nagel demands an exact English-to-French dictionary; New-Wave Reduction builds a 3D hologram matching the corrected landscape; Eliminativism tears up the flat-earth map when GPS arrives.',
    commonAudienceTrap:
      'Thinking eliminative materialism denies conscious feelings or inner mental life altogether, rather than denying *folk-psychological propositional attitudes* ("sentence-like beliefs/desires") as fundamental brain kinds.',
  },
  {
    id: 'script-ruthless-vs-coevolution',
    topic: 'Bickle’s Ruthless Reductionism vs. Patricia Churchland’s Co-Evolution',
    subfield: 'intertheoretic-reduction-eliminativism',
    noviceExplanation:
      'Patricia Churchland says neuroscience and psychology are partners climbing a mountain roped together: behavior shows where to look in the brain, and the brain forces psychology to refine its categories. John Bickle disagrees—he says real molecular neuroscientists don’t wait for cognitive psychologists at all; they inject a molecule into a mouse neuron, run the maze, and declare victory.',
    expertDefense:
      'Bickle’s "intervene-and-track" accurately describes bench practice in CREB/LTP molecular cognition, demonstrating direct causal difference-making between subcellular cascades and behavioral assays. However, Craver and Aizawa expose the explanatory gap: intracellular consolidation switches explain *persistence* of plasticity, not the *representational content* or *circuit computation* organized across hippocampal-cortical networks—vindicating co-evolutionary multi-level constraints.',
    socraticSequence: [
      'Why did patient H.M. force cognitive psychologists to split "memory" into declarative and procedural before anyone knew the molecular pathways?',
      'If cutting a single spark-plug wire stalls a car on the highway, did we just reduce urban traffic dynamics to copper wire physics?',
      'How can Kim’s species-specific local reduction handle octopus vs. human pain if Fodor’s universal bridge laws fail?',
    ],
    memorableAnalogy:
      'Co-evolution is a two-way translator revising both maps; Ruthless Reductionism is a mechanic jumping straight from spark-plug gap to lap times while tossing the driver’s manual.',
    commonAudienceTrap:
      'Assuming *causal control* (turning a behavior off with one molecule) automatically equals *complete mechanistic explanation* of how the behavior is structured.',
  },
  {
    id: 'script-craver-mutual-manipulability',
    topic: 'Craver’s Mechanisms, Mutual Manipulability & Local Levels',
    subfield: 'mechanistic-explanation-levels',
    noviceExplanation:
      'A textbook might say biology explains using universal laws like Newton’s gravity, or stacks levels like a giant layer-cake. Carl Craver says neuroscience works more like explaining a car engine: you list the physical parts (*entities*) and what they actively do (*activities*). To prove a part truly belongs in the engine—and isn’t just warm exhaust—you need a two-way test: wiggle the part and the car changes; drive the car harder and the part changes.',
    expertDefense:
      'Craver’s Mutual Manipulability adapts Woodwardian ideal interventionism to demarcate non-causal *constitutive relevance* from sterile correlates and antecedent causes, while localizing *levels of mechanisms* strictly inside part-whole hierarchies (dissolving Kim-style global downward causation). Although Baumgartner & Gebharter (2016) prove strict top-down ideal surgery fails due to mereological supervenience ("fat-handedness"), Craver–Povich (2021) salvage Mutual Manipulability using input-triggered whole-system probes.',
    socraticSequence: [
      'Why does the heart’s "lub-dub" sound correlate perfectly with pumping blood—even during exercise—yet fail Craver’s Mutual Manipulability test for constituting circulation?',
      'If you cannot poke a whole organism without simultaneously touching the micro-parts inside it, why did Baumgartner & Gebharter call Craver’s top-down test "fat-handed"?',
      'Why is there no objective answer to whether an astrocyte enzyme is "higher" or "lower" than a visual cortex working-memory loop?',
    ],
    memorableAnalogy:
      'Heart valve vs. "lub-dub" sound: stiffen the valve and pumping fails (constitutive part); muffle the sound with foam and blood still flows (sterile correlate).',
    commonAudienceTrap:
      'Treating Craver’s "levels of mechanisms" as global spatial size-tiers (Oppenheim–Putnam layer cake) rather than strictly local part-whole relations inside a specific task.',
  },
  {
    id: 'script-dynamic-vs-topological',
    topic: 'Bechtel–Huang Dynamic Recomposition vs. Topological Network Explanations',
    subfield: 'mechanistic-explanation-levels',
    noviceExplanation:
      'Even if you have every brain part listed on a table, how do you explain a repeating 24-hour sleep clock or a brain-wide seizure? Bechtel and Huang say you must put the parts back together mathematically (*recomposition*) using differential equations for feedback loops. Meanwhile, Philippe Huneman and Lauren Ross push even further: sometimes the *shape of the wiring map* (hubs vs. spokes) explains fragility directly, without needing to know what the hubs are made of.',
    expertDefense:
      'Dynamic Mechanistic Explanation dissolves the stale war between anti-representational dynamicists and box-and-arrow mechanists by showing structural decomposition and non-linear differential recomposition depend on each other. Conversely, topological explanations (small-world clustering, scale-free hub vulnerability) pose a genuine sufficiency challenge to strict mechanism: when graph-theoretic invariants screen off biochemical details across substrates, adding micro-activities degrades rather than deepens explanatory invariance.',
    socraticSequence: [
      'Why can’t a flat sequential flowchart (A → B → C) by itself explain why a circadian clock oscillates smoothly every 24 hours?',
      'In Euler’s Seven Bridges problem, would knowing the chemical composition of the bridge bricks improve the proof of why no walk exists?',
      'When Craver calls topological models "abstract mechanism sketches," how does Lauren Ross reply using constraint vs. pathway explanations?',
    ],
    memorableAnalogy:
      'Dynamic recomposition puts disassembled watch gears back into motion with differential equations; topological explanation shows why closing Chicago O’Hare stalls national flights regardless of whether planes burn jet fuel or hydrogen.',
    commonAudienceTrap:
      'Assuming any explanation that uses math or networks is automatically *anti-mechanistic* (Bechtel uses math *inside* mechanisms) OR that every network graph is merely a sketchy mechanism (missing Ross’s substrate-invariant constraints).',
  },
  {
    id: 'script-mereological-three-way',
    topic: 'The Mereological Fallacy Debate: Bennett & Hacker vs. Dennett vs. Searle',
    subfield: 'mereological-fallacy-measurement',
    noviceExplanation:
      'Neuroscientists constantly write "your amygdala fears snakes" or "your prefrontal cortex decided." Bennett and Hacker yell foul: *brains don’t fear or decide—whole human beings do!* Dennett replies: relax, calling a brain subsystem a "dumb inspector" is a handy engineering shortcut as long as neurons do the real work. Searle splits the difference: yes, *people* feel pain, not tiny brain-homunculi—yet pain literally *happens inside the brain*, just like digestion happens inside the stomach.',
    expertDefense:
      'Bennett & Hacker anchor psychological predicates in Wittgensteinian public behavioral *criteria*, diagnosing subpersonal attribution as grammatical *nonsense* (distinct from empirical falsehood). Dennett (who himself coined personal/subpersonal in 1969!) defends *homuncular functionalism*—discharging intentional loans through progressively dumber subsystems. Searle diagnoses B&H as lingering verificationist behaviorists who conflate *epistemic behavioral criteria* with *biological spatial location* and first-person ontology.',
    socraticSequence: [
      'Why did Bennett & Hacker say calling a brain "informed" isn’t a *false scientific hypothesis*, like phlogiston, but *grammatical nonsense*, like saying "Tuesday is heavier than Wednesday"?',
      'What makes Dennett’s "bureaucracy of dumb homunculi" safe from the infinite homunculus regress?',
      'Does Searle’s "the person eats, the stomach digests" analogy rescue locating consciousness inside the brain, or does "thinking" lack a purely local bodily organ?',
    ],
    memorableAnalogy:
      'Saying "my legs ran a marathon while my brain decided the pace" confuses the runner’s tools with the runner—yet digestion still physically occurs inside the stomach.',
    commonAudienceTrap:
      'Conflating Dennett’s 1969 personal/subpersonal distinction with Bennett & Hacker’s Wittgensteinian ban: Dennett *uses* attenuated subpersonal intentionality; Bennett & Hacker *forbid* it.',
  },
  {
    id: 'script-neuroimaging-bayesian-limits',
    topic: 'Neuroimaging Philosophy: Reverse Inference, BOLD Proxy & Causal Perturbation',
    subfield: 'mereological-fallacy-measurement',
    noviceExplanation:
      'When a colorful brain scan lights up the insula during a video, headlines shout "The scan proves you felt disgust!" Three scientific truths wreck that leap. First, fMRI measures slow blood oxygen driven by incoming chatter (LFPs), not direct neuron firing spikes. Second, subtracting task minus rest breaks if processes interact. Third, Russell Poldrack showed the insula lights up for *everything*—pain, math, taste, boredom—so lighting up doesn’t tell you which emotion happened.',
    expertDefense:
      'By Bayes’ Theorem, P(C | A) collapses whenever P(A | ¬C) is high across task-general hubs, rendering single-ROI reverse inference unreliable absent large-scale Neurosynth/BrainMap selectivity priors. Furthermore, Logothetis (2001) restricts BOLD to sluggish neurovascular LFP proxies, Friston (1996) undermines naive pure-insertion subtraction, and Ritchie–Kaplan–Klein (2019) warn that MVPA/RSA decoder accuracy proves external statistical readability rather than causal biological readout—requiring TMS, lesion, and optogenetic perturbation for causal confirmation.',
    socraticSequence: [
      'If 90% of bank robberies trigger sirens, why can’t you conclude "bank robbery!" just from hearing a siren outside?',
      'In Logothetis’s simultaneous monkey V1 experiment, why did BOLD stay high even when output spiking adapted away?',
      'If an SVM linear classifier decodes "dog vs. cat" at 85% accuracy from human visual cortex voxels, why does Ritchie–Kaplan–Klein say that still falls short of proving the brain uses that pattern?',
    ],
    memorableAnalogy:
      'Reading fMRI BOLD to infer exact thoughts is like guessing a restaurant’s dinner recipe from how much water flows into its kitchen sink five minutes later—and assuming a busy sink means steak because steak orders use water!',
    commonAudienceTrap:
      'Believing MVPA machine-learning decoding automatically cures both reverse inference and causal inference—when decoders still detect spurious vascular/behavioral confounds and cannot replace perturbation.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Theory-Image Isomorphism Spectrum (Retention vs. Elimination)',
    subfield: 'intertheoretic-reduction-eliminativism',
    mechanics:
      'Replaces binary "reduces vs. doesn’t reduce" with a graded structural fit between basic theory image T_I and corrected target theory T_O′, determining whether old entities are identified or eliminated.',
    canonicalExamples: [
      'Classical thermodynamics → statistical mechanics (smooth retention of temperature)',
      'Phlogiston combustion → oxygen chemistry (bumpy elimination of phlogiston)',
      'Monolithic "memory" → episodic/semantic/procedural systems (partial revision)',
    ],
    recognitionCue: 'Look for questions comparing "smooth vs. bumpy" reduction, Hooker, or image theories T_I.',
    teachingHook: 'Ask: "Did science keep the word, split the word, or bury the word?"',
    linkedConceptIds: ['new-wave-continuum-reduction', 'coevolution-of-levels', 'eliminative-materialism'],
  },
  {
    name: 'Disjunctive Bridge Breakdown & Local Reduction',
    subfield: 'intertheoretic-reduction-eliminativism',
    mechanics:
      'When functional macro-kind M is realized by heterogeneous substrates P1 ∨ P2 ∨ Pn, universal bridge laws collapse into unexplanatory disjunctions—splitting theorists toward Fodorian autonomy vs. Kim’s species-specific local reductions.',
    canonicalExamples: [
      'Fodor’s "monetary exchange" (shells, paper, digital ledgers)',
      'Jade → nephrite + jadeite split (Kim 1992)',
      'Mammalian cortex vs. avian nidopallium supporting executive cognition',
    ],
    recognitionCue: 'Any mention of P1 ∨ P2 ∨ Pn, non-projectible kinds, or "jade" local reduction.',
    teachingHook: 'One functional job, many physical builders → either protect the job’s autonomy or split into local models.',
    linkedConceptIds: ['multiple-realizability-disjunction', 'bridge-laws-connectability'],
  },
  {
    name: 'Pragmatic Self-Refutation vs. Paradigm-Shift Reply',
    subfield: 'intertheoretic-reduction-eliminativism',
    mechanics:
      'A skeptical thesis denying universal background presuppositions (beliefs, truth, qualia) is charged with performative contradiction; the radical theorist replies that the charge begs the question by locking inquiry inside the disputed vocabulary.',
    canonicalExamples: [
      'Baker’s Cognitive Suicide vs. Churchland’s neurosemantic replacement',
      'Vitalist parody: "Anti-vitalism refutes itself because you must be alive to utter it!"',
    ],
    recognitionCue: 'Arguments claiming "asserting X presupposes ¬X" or "begging the question against new semantics."',
    teachingHook: 'Always distinguish *logical contradiction* from *pragmatic performative tension*.',
    linkedConceptIds: ['cognitive-suicide-objection', 'eliminative-materialism', 'neural-state-space-kinematics'],
  },
  {
    name: 'Molecular Switch vs. Circuit Organization Confusion',
    subfield: 'intertheoretic-reduction-eliminativism',
    mechanics:
      'Intervening on a ubiquitous intracellular bottleneck (CREB, protein synthesis) turns a behavioral phenomenon off, tempting claims of "ruthless reduction" while leaving representational content and network architecture unexplained.',
    canonicalExamples: [
      'Bickle’s CREB knockout fear-conditioning claims',
      'Cutting a spark-plug wire stalls the car without explaining traffic routing',
    ],
    recognitionCue: 'Experiments jumping directly from single-gene/kinase knockouts to full cognitive labels.',
    teachingHook: 'Necessary permissive gate ≠ sufficient representational mechanism.',
    linkedConceptIds: ['ruthless-reductionism', 'intervene-and-track-strategy', 'mosaic-unity-neuroscience'],
  },
  {
    name: 'Etiological Trigger vs. Constitutive Composition',
    subfield: 'mechanistic-explanation-levels',
    mechanics:
      'Separating diachronic causal history (A happens before B and triggers it) from synchronic constitutive membership (X’s φ-ing inside S composes S’s ψ-ing simultaneously).',
    canonicalExamples: [
      'Sound wave striking eardrum (etiological trigger) vs. cochlear hair-cell transduction (constitutive of auditory transduction)',
      'Childhood stress (etiological) vs. current amygdala-PFC dysregulation (constitutive)',
    ],
    recognitionCue: 'Check spatial containment and temporal overlap: constitutive parts operate *inside* and *during* the phenomenon.',
    teachingHook: 'Before = trigger; inside-and-during = constituent.',
    linkedConceptIds: ['constitutive-relevance', 'mutual-manipulability', 'mdc-mechanism-dualism'],
  },
  {
    name: 'Fat-Handed Supervenience Interference',
    subfield: 'mechanistic-explanation-levels',
    mechanics:
      'Because macro-phenomenon ψ supervenes on internal micro-components, attempting a surgical top-down Woodwardian intervention on ψ inevitably perturbs micro-parts directly—forcing revised input-stimulus diagnostics.',
    canonicalExamples: [
      'Baumgartner & Gebharter (2016) critique of Craver’s Mutual Manipulability',
      'Turning clock hands moves internal gears simultaneously',
    ],
    recognitionCue: 'References to supervenience violating Woodward’s non-bypass/independence condition.',
    teachingHook: 'Bottom-up surgery is easy; top-down surgery hits the parts because the whole *is* the parts organized.',
    linkedConceptIds: ['fat-handedness-problem', 'mutual-manipulability', 'ideal-interventionism-woodward'],
  },
  {
    name: 'Linear Box-and-Arrow Failure in Cyclical Feedback',
    subfield: 'mechanistic-explanation-levels',
    mechanics:
      'Qualitative setup-to-termination sketches break down whenever components form non-linear negative/positive feedback loops, requiring differential-equation recomposition to capture oscillations and attractors.',
    canonicalExamples: [
      'Bechtel–Abrahamsen circadian *Per/Tim* transcription-translation clock',
      'Cortical excitatory–inhibitory gamma oscillations',
    ],
    recognitionCue: 'Keywords: cyclical feedback, oscillation, non-linear dynamics, recomposition.',
    teachingHook: 'Parts lists tell you *who* is at the party; equations tell you *how the dance oscillates*.',
    linkedConceptIds: ['dynamic-mechanistic-explanation', 'mechanistic-recomposition', 'mdc-mechanism-dualism'],
  },
  {
    name: 'Topological Screening-Off Across Substrates',
    subfield: 'mechanistic-explanation-levels',
    mechanics:
      'When macro-system robustness, synchrony, or vulnerability depends purely on graph connectivity invariants (hubs, clustering, degree distribution), micro-mechanistic material details drop out as explanatory noise.',
    canonicalExamples: [
      'Scale-free hub vulnerability in cortical networks and internet routers',
      'Euler’s Königsberg bridge parity theorem',
    ],
    recognitionCue: 'Graph-theoretic properties explaining outcomes independently of physical node substrate.',
    teachingHook: 'If changing oak to steel leaves the theorem intact, the explanation is topological, not material.',
    linkedConceptIds: ['topological-network-explanation', 'multiple-realizability-disjunction'],
  },
  {
    name: 'Grammar vs. Empiricism (Criteria–Symptom Conflation)',
    subfield: 'mereological-fallacy-measurement',
    mechanics:
      'Treating a neural correlate (empirical symptom) as if it were the constitutive semantic criterion of a psychological concept, or attributing whole-organism predicates to an anatomical part.',
    canonicalExamples: [
      'Bennett & Hacker critiquing "the brain sees" or "the amygdala decides"',
      'Equating elevated skin conductance/fMRI BOLD directly with "guilt" or "pain" without behavioral/first-person grounding',
    ],
    recognitionCue: 'Contrasts between "nonsense vs. empirical falsity" or "criteria vs. symptoms."',
    teachingHook: 'Ask: "Could an fMRI machine overturn what *pain* means, or only discover what *causes/correlates with* pain?"',
    linkedConceptIds: ['mereological-fallacy', 'criteria-vs-symptoms', 'searle-biological-location-reply'],
  },
  {
    name: 'Subject-Locus-Heuristic Trilemma',
    subfield: 'mereological-fallacy-measurement',
    mechanics:
      'Disambiguating whether a brain statement names (1) the whole-person subject (B&H), (2) the physical spatial locus of mental states (Searle), or (3) a temporary subpersonal functional homunculus (Dennett).',
    canonicalExamples: [
      '"Alice remembers Paris" (subject) vs. "Consolidation happens in hippocampal-cortical networks" (locus) vs. "Hippocampus indexes cortical traces" (functional heuristic)',
    ],
    recognitionCue: 'Three-way comparison between Bennett/Hacker, Dennett, and Searle.',
    teachingHook: 'Three questions settle any sentence: Who acts? Where does it happen? Which dumb subroutine implements it?',
    linkedConceptIds: ['personal-vs-subpersonal-levels', 'homuncular-functionalism-dennett', 'searle-biological-location-reply'],
  },
  {
    name: 'Base-Rate Neglect & Inverse Probability Inversion',
    subfield: 'mereological-fallacy-measurement',
    mechanics:
      'Confusing forward conditional likelihood P(Evidence | Hypothesis) with posterior diagnostic probability P(Hypothesis | Evidence) by ignoring promiscuous false alarms P(Evidence | ¬Hypothesis).',
    canonicalExamples: [
      'Poldrack’s amygdala/insula reverse inference in fMRI',
      'Medical screening tests for rare conditions with high false-positive rates',
    ],
    recognitionCue: 'Inferences from "Area X lit up" directly to "Subject experienced emotion/cognition Y."',
    teachingHook: 'P(A|C) ≠ P(C|A): always check the denominator P(A|¬C)!',
    linkedConceptIds: ['reverse-inference-fallacy', 'meta-analytic-bayesian-priors'],
  },
  {
    name: 'Proxy Measurement & Decoder’s Dictum Illusion',
    subfield: 'mereological-fallacy-measurement',
    mechanics:
      'Conflating an indirect biophysical/statistical signal (BOLD metabolic blood flow, or high classifier decoding accuracy) with the brain’s own causally active neural code.',
    canonicalExamples: [
      'Logothetis: LFP-driven BOLD persisting after pyramidal spiking adapts',
      'Ritchie–Kaplan–Klein: linear SVM decoding micro-saccade or draining-vein confounds not read out by downstream cortex',
    ],
    recognitionCue: 'Claims equating fMRI hotspots directly with spiking output or SVM accuracy with biological causal use.',
    teachingHook: 'Readable by an algorithm outside the head ≠ read and used by neurons inside the head.',
    linkedConceptIds: ['bold-hemodynamic-proxy', 'mvpa-rsa-representational-geometry', 'causal-perturbation-vs-decoding'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'mind-metaphysics-dualism',
    targetSuiteTitle: 'Dualism, Physicalism & Mental Causation',
    bridgeConcept: 'Multiple Realizability & Causal Exclusion vs. Mechanistic Levels',
    structuralParallel:
      'Kim’s causal exclusion worry against non-reductive physicalism parallels Craver’s critique of monolithic Oppenheim–Putnam levels.',
    keyContrast:
      'Kim pushes toward species-specific local reductions; Craver dissolves inter-level exclusion by treating mechanisms as part-whole compositions rather than competing causal tiers.',
    teachingBridge:
      'Use Craver’s "levels of mechanisms" to show why Kim’s exclusion argument bites global property dualism harder than local mechanistic neuroscience.',
  },
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Content & Externalism',
    bridgeConcept: 'Propositional Attitudes vs. Eliminative Materialism & State-Space Kinematics',
    structuralParallel:
      'Fodor’s Language of Thought and folk-psychological realism directly collide with Paul Churchland’s eliminativism and non-sentential vector semantics.',
    keyContrast:
      'Fodor grounds rational causation in combinatorial mental syntax; Churchland replaces discrete propositional attitudes with continuous neural manifold kinematics.',
    teachingBridge:
      'Pair Baker’s Cognitive Suicide objection with Fodorian intentional realism to test whether science can abandon truth-evaluable content.',
  },
  {
    targetSuiteId: 'cogsci-computation-dynamics',
    targetSuiteTitle: 'Computation, LOT, Connectionism & Dynamics',
    bridgeConcept: 'Dynamic Mechanistic Recomposition & Topological Network Constraints',
    structuralParallel:
      'The dynamical systems vs. symbolic computation battle in cognitive science mirrors Bechtel–Huang’s synthesis of mechanistic decomposition and differential-equation recomposition.',
    keyContrast:
      'Pure anti-representational dynamicists (van Gelder) abandon mechanisms; Bechtel & Huang prove dynamical equations and mechanistic parts require each other.',
    teachingBridge:
      'Show how neural population geometry unites Churchland’s state-space kinematics, Bechtel’s dynamical recomposition, and Kriegeskorte’s RSA.',
  },
  {
    targetSuiteId: 'neuro-consciousness-agency',
    targetSuiteTitle: 'NCC, Split-Brain, Memory & Neural Agency',
    bridgeConcept: 'BOLD Limits, Causal Perturbation & Memory Engram Reduction',
    structuralParallel:
      'Evaluating NCC (Cogitate adversarial collaboration), Libet readiness potentials, and optogenetic engrams directly tests Bickle’s molecular reduction, Craver’s Mutual Manipulability, and mereological phrasing.',
    keyContrast:
      'Suite 08 tests concrete empirical phenomena (split-brain, Libet, engrams); Suite 07 supplies the formal methodological rules (MM, BOLD/LFP, reverse inference, mereology) auditing those claims.',
    teachingBridge:
      'Apply Bennett & Hacker’s Mereological Fallacy directly to Libet’s "the brain decides before you do" headline.',
  },
  {
    targetSuiteId: 'neuro-self-psychiatry',
    targetSuiteTitle: 'Self-Model Theory, Psychiatry & Neuroethics',
    bridgeConcept: 'Co-Evolution of Nosology (DSM → RDoC) & Neuroimaging Biomarkers',
    structuralParallel:
      'Patricia Churchland’s co-evolution of levels provides the philosophical blueprint for psychiatric RDoC revisions splitting folk clinical syndromes by circuit mechanisms.',
    keyContrast:
      'While eliminativists expect coarse diagnostic terms ("hysteria," "schizophrenia") to fracture, clinical phenomenologists warn against erasing first-person patient criteria.',
    teachingBridge:
      'Test Poldrack’s Bayesian reverse inference on psychiatric fMRI "biomarkers" for depression or lie detection.',
  },
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
    bridgeConcept: 'Homuncular Functionalism, Induction Circuits & Linear Probing as Bridge Laws',
    structuralParallel:
      'Mechanistic interpretability of Transformers (sparse autoencoders, causal scrubbing, activation patching) applies Craver’s interventionist Mutual Manipulability and Dennett’s homuncular functionalism to silicon.',
    keyContrast:
      'Unlike noisy BOLD fMRI, AI researchers enjoy exact noiseless activation patching—yet still risk Ritchie–Klein’s Decoder’s Dictum and mereological anthropomorphic over-attribution ("the model lies/wants").',
    teachingBridge:
      'Compare Craver’s "filler terms in mechanism sketches" directly to speculative labels given to attention heads in LLM interpretability.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-nagel-analytic-synonymy',
    trapName: 'Bridge Laws as Analytic Synonymy',
    subfield: 'intertheoretic-reduction-eliminativism',
    severity: 'Classic',
    confusedPair: 'Contingent Empirical Bridge Laws vs. A Priori Meaning Equivalence',
    whySmartLearnersFallForIt:
      'Because Nagel calls bridge principles "connectability conditions" linking vocabularies, students assume "pain = C-fiber firing" is a dictionary definition.',
    exactDistinction:
      'Nagel explicitly emphasizes that bridge laws are typically *empirical* physical hypotheses or coordinative postulates discovered by science—not a priori conceptual synonymies.',
    primarySourceDisproof: 'Ernest Nagel, The Structure of Science (1961), Ch. 11, pp. 354–358.',
    quickDiagnosticTest: 'Ask: Could someone understand the word "temperature" before knowing kinetic molecular theory? Yes → empirical bridge law, not analytic definition.',
    argueToExposeIt: 'Point out that logical empiricists separated factual discovery from linguistic translation; equating them collapses physics into lexicography.',
  },
  {
    id: 'dist-eliminativism-denies-experience',
    trapName: 'Eliminativism Denies Conscious Experience Exists',
    subfield: 'intertheoretic-reduction-eliminativism',
    severity: 'Classic',
    confusedPair: 'Eliminating Folk-Psychological Theoretical Posits vs. Denying Phenomenal Reality',
    whySmartLearnersFallForIt:
      'Popular summaries say "Churchland thinks humans have no minds or thoughts," making eliminativism sound like behaviorist denial of inner awareness.',
    exactDistinction:
      'Paul Churchland denies the *theoretical ontology of folk psychology* (sentential propositional attitudes like "beliefs" as fundamental neural kinds)—not that humans experience pain, perception, memory, or rich neurocomputational states.',
    primarySourceDisproof: 'Paul M. Churchland, "Eliminative Materialism and the Propositional Attitudes" (1981) & Matter and Consciousness.',
    quickDiagnosticTest: 'Check whether the claim eliminates *fire* (phenomenon) or *phlogiston* (bad theoretical entity).',
    argueToExposeIt: 'Chemistry eliminated phlogiston without denying flames; neuroscience eliminates sentential folk beliefs without denying cognition.',
  },
  {
    id: 'dist-new-wave-reduces-raw-fp',
    trapName: 'New-Wave Reduction Reduces Raw Uncorrected Folk Theory',
    subfield: 'intertheoretic-reduction-eliminativism',
    severity: 'Subtle',
    confusedPair: 'Reducing Uncorrected T_O vs. Constructing Isomorphic Image T_I of Corrected T_O′',
    whySmartLearnersFallForIt:
      'Because Hooker–Churchland is still called "reductionism," learners think it merely softens Nagel while keeping original folk categories intact.',
    exactDistinction:
      'In New-Wave Reductionism, T_B constructs an equipotent *image* T_I within the reducing science that approximates a *corrected* successor T_O′; raw folk theory T_O never gets directly deduced.',
    primarySourceDisproof: 'C. A. Hooker (1981); Patricia Churchland, Neurophilosophy (1986), Ch. 7.',
    quickDiagnosticTest: 'Look for the three-term relation: T_B → T_I ≈ T_O′ (not T_B → T_O).',
    argueToExposeIt: 'Show that Kepler’s exact uncorrected laws are strictly false under Newtonian gravity; Newton explains a corrected image.',
  },
  {
    id: 'dist-bickle-vs-churchland-coevolution',
    trapName: 'Conflating Bickle’s Ruthless Reduction with Patricia Churchland’s Co-Evolution',
    subfield: 'intertheoretic-reduction-eliminativism',
    severity: 'Lethal',
    confusedPair: 'Ruthless Molecular Bypass vs. Bidirectional Co-Evolution',
    whySmartLearnersFallForIt:
      'Both thinkers are radical neuroreductionists rejecting Fodorian autonomy, so exam options blend them together.',
    exactDistinction:
      'Patricia Churchland stresses *bidirectional co-evolution* where cognitive psychology actively guides and constrains neuroscience; John Bickle claims molecular "intervene-and-track" *bypasses* intermediate cognitive theories completely once behavioral assays are set.',
    primarySourceDisproof: 'Patricia Churchland (1986) vs. John Bickle, Philosophy and Neuroscience (2003), Ch. 1–2.',
    quickDiagnosticTest: 'Does intermediate cognitive psychology do ongoing theoretical work? Yes = Churchland; No (heuristic scaffolding only) = Bickle.',
    argueToExposeIt: 'Quote Bickle’s explicit dismissal of "intertheoretic" middlemen in favor of direct molecular-to-behavioral intervention.',
  },
  {
    id: 'dist-kim-vs-fodor-mr',
    trapName: 'Thinking Multiple Realizability Refutes All Reductionism',
    subfield: 'intertheoretic-reduction-eliminativism',
    severity: 'Subtle',
    confusedPair: 'Failure of Global Cross-Species Bridge Laws vs. Failure of Local Species-Specific Reduction',
    whySmartLearnersFallForIt:
      'Fodor (1974) is often taught as an unanswerable knock-out against reductionism.',
    exactDistinction:
      'Jaegwon Kim (1992) shows that heterogeneous disjunctive realizers only block *global* type-identity—leaving *species-specific local reductions* intact while threatening whether the multiply realized predicate names a genuine unified causal kind at all.',
    primarySourceDisproof: 'Jaegwon Kim, "Multiple Realization and the Metaphysics of Reduction" (Philosophy and Phenomenological Research, 1992).',
    quickDiagnosticTest: 'Ask: "Jade = nephrite ∨ jadeite" — did geology abandon reduction or split the kind?',
    argueToExposeIt: 'Note that Polger & Shapiro (2016) further tighten the screws empirically, showing many textbook MR examples collapse when functional grain is matched.',
  },
  {
    id: 'dist-craver-levels-global-size',
    trapName: 'Equating Craver’s Mechanistic Levels with Spatial Size Layers',
    subfield: 'mechanistic-explanation-levels',
    severity: 'Lethal',
    confusedPair: 'Oppenheim–Putnam Monolithic Scale Levels vs. Craver’s Local Activity-Dependent Levels',
    whySmartLearnersFallForIt:
      'Because parts are physically smaller than wholes, learners assume "lower mechanistic level" simply means "smaller spatial scale across the universe."',
    exactDistinction:
      'In Craver (2007), levels exist *only locally within a single mechanism*: two components in unrelated mechanisms have *no* level relation to one another regardless of physical size, and mere spatial chunks doing no activity are not mechanistic components.',
    primarySourceDisproof: 'Carl F. Craver, Explaining the Brain (2007), Ch. 5.',
    quickDiagnosticTest: 'Can you ask whether a kidney ion channel is "higher or lower" than a cortical visual edge detector? Craver says the question is ill-formed.',
    argueToExposeIt: 'Highlight "components in mechanisms (entities + activities)," not "physical objects sorted by micrometers."',
  },
  {
    id: 'dist-constitutive-as-causal',
    trapName: 'Treating Constitutive Relevance as Diachronic Causation',
    subfield: 'mechanistic-explanation-levels',
    severity: 'Subtle',
    confusedPair: 'Part–Whole Constitutive Composition vs. Antecedent Etiological Causation',
    whySmartLearnersFallForIt:
      'Because Craver uses *causal interventions* (Mutual Manipulability) to test constitutive relevance, learners think parts *cause* the whole from an earlier moment.',
    exactDistinction:
      'Constitutive relevance is *non-causal* and *simultaneous* (part-whole composition), whereas causal interventions are merely the *epistemic test* demarcating constitutive parts from epiphenomena and background conditions.',
    primarySourceDisproof: 'Carl F. Craver, Explaining the Brain (2007), Ch. 4, pp. 141–160.',
    quickDiagnosticTest: 'Check timing and mereology: if X precedes ψ outside S, it is etiological; if X acts inside S during ψ, it is constitutive.',
    argueToExposeIt: 'Remind students why Woodwardian surgery runs into fat-handedness precisely *because* parts and wholes are non-causally supervenient rather than separate events.',
  },
  {
    id: 'dist-one-way-manipulability',
    trapName: 'Sufficiency of One-Way Bottom-Up Manipulation',
    subfield: 'mechanistic-explanation-levels',
    severity: 'Classic',
    confusedPair: 'Bottom-Up Necessary Precondition vs. Bidirectional Mutual Manipulability',
    whySmartLearnersFallForIt:
      'If inhibiting X breaks the system, it feels obvious that X must be part of the mechanism.',
    exactDistinction:
      'Killing ATP synthesis, cutting oxygen, or overheating the brain all break memory *bottom-up*, yet oxygen/ATP/ambient temperature are sterile background preconditions unless *top-down* task modulation selectively engages X’s specific activity.',
    primarySourceDisproof: 'Carl F. Craver (2007), Ch. 4 (distinguishing background conditions from constitutive mechanisms).',
    quickDiagnosticTest: 'Run both directions: Bottom-up (I on φ → Δψ) AND Top-down (task driving ψ → Δφ).',
    argueToExposeIt: 'Ask: "Does depriving a chess player of oxygen count as explaining chess strategy?"',
  },
  {
    id: 'dist-bechtel-anti-mechanism',
    trapName: 'Classifying Dynamic Mechanistic Explanation as Anti-Mechanistic',
    subfield: 'mechanistic-explanation-levels',
    severity: 'Subtle',
    confusedPair: 'Pure Anti-Representational Dynamicism (van Gelder) vs. Bechtel–Huang Dynamic Mechanism',
    whySmartLearnersFallForIt:
      'Both emphasize differential equations, non-linear feedback, and time-evolution.',
    exactDistinction:
      'Pure dynamicists reject mechanistic decomposition into internal parts; Bechtel, Abrahamsen & Huang explicitly *combine* mechanistic decomposition (entities/operations) with differential-equation *recomposition* to model cyclical rhythms.',
    primarySourceDisproof: 'William Bechtel & Adele Abrahamsen (2010); Bechtel & Linnea Huang (2022).',
    quickDiagnosticTest: 'Check whether physical parts/genes/neurons are preserved inside the equations: Yes = Dynamic Mechanism; No (pure global phase portrait only) = Pure Dynamicism.',
    argueToExposeIt: 'Cite the *Per/Tim* circadian loop—Bechtel maps real genes/proteins into coupled ODEs.',
  },
  {
    id: 'dist-topological-mere-sketch',
    trapName: 'Reducing All Topological Explanations to Incomplete Mechanism Sketches',
    subfield: 'mechanistic-explanation-levels',
    severity: 'Subtle',
    confusedPair: 'Missing Micro-Details (Sketch) vs. Deliberate Substrate-Invariant Abstraction (Topological)',
    whySmartLearnersFallForIt:
      'Because graph nodes omit ion channels and synaptic vesicles, strict mechanists dismiss network topology as "unfinished."',
    exactDistinction:
      'Huneman (2010) and Ross (2021) show topological explanations *deliberately* abstract away from micro-mechanism because the graph constraint holds invariantly across disparate physical substrates—adding micro-detail obscures rather than sharpens the counterfactual.',
    primarySourceDisproof: 'Philippe Huneman (Synthese, 2010); Lauren N. Ross (Philosophy of Science, 2021).',
    quickDiagnosticTest: 'Ask: Would adding biochemical constants change the hub-deletion proof? If no, it is an autonomous topological/constraint explanation.',
    argueToExposeIt: 'Contrast a black-box filler term ("binding module") with Euler’s odd-degree vertex theorem.',
  },
  {
    id: 'dist-bh-false-vs-nonsense',
    trapName: 'Reading Bennett & Hacker as Claiming "The Brain Decides" Is Empirically False',
    subfield: 'mereological-fallacy-measurement',
    severity: 'Lethal',
    confusedPair: 'Empirical Falsity (Discoverable by Neuroscience) vs. Conceptual Nonsense (Wittgensteinian Grammar)',
    whySmartLearnersFallForIt:
      'When philosophers criticize scientists, readers assume they are arguing over empirical facts ("actually the heart decides, or maybe both do").',
    exactDistinction:
      'Bennett & Hacker explicitly insist "the brain decides/sees" is NOT false—if it were false, its negation ("the brain never decides, it abstains!") would make sense! It is *grammatically senseless* (violating conceptual rules), just like "Tuesday is heavier than Wednesday."',
    primarySourceDisproof: 'M. R. Bennett & P. M. S. Hacker, Philosophical Foundations of Neuroscience (2003), Ch. 3.',
    quickDiagnosticTest: 'Test the negation: if "Brain X does not decide; it remains undecided" is equally absurd, the error is conceptual nonsense, not empirical falsity.',
    argueToExposeIt: 'Quote Hacker’s Wittgensteinian test: empirical propositions have truth-values; grammatical violations have *no sense at all*.',
  },
  {
    id: 'dist-dennett-equals-bh',
    trapName: 'Conflating Dennett’s Personal/Subpersonal Split with Bennett & Hacker’s Prohibition',
    subfield: 'mereological-fallacy-measurement',
    severity: 'Lethal',
    confusedPair: 'Dennett’s Permissive Homuncular Functionalism vs. Bennett & Hacker’s Strict Mereological Ban',
    whySmartLearnersFallForIt:
      'Both Dennett (1969) and Bennett & Hacker (2003) distinguish personal-level minds from subpersonal brains—making them sound like allies.',
    exactDistinction:
      'Dennett *defends* attenuated intentional predicates at the subpersonal level ("subsystems check, predict, compare") as vital functional engineering idioms discharged by stupider homunculi; Bennett & Hacker reject *even* Dennett’s attenuated subpersonal intentional talk as incoherent.',
    primarySourceDisproof: 'Bennett, Dennett, Hacker & Searle, Neuroscience and Philosophy (Columbia UP, 2007).',
    quickDiagnosticTest: 'Ask: Can a cortical subsystem literally/heuristically "guess" or "compare"? Dennett: Yes (if discharged); B&H: No (nonsense).',
    argueToExposeIt: 'Notice that Dennett explicitly defends *himself* against Bennett & Hacker’s accusation in the 2007 debate volume.',
  },
  {
    id: 'dist-bold-equals-spikes',
    trapName: 'Equating fMRI BOLD Signal Directly with Pyramidal Action Potential Output',
    subfield: 'mereological-fallacy-measurement',
    severity: 'Classic',
    confusedPair: 'Neuronal Spiking Output vs. Neurovascular Hemodynamic LFP Proxy',
    whySmartLearnersFallForIt:
      'Textbooks loosely summarize fMRI as measuring "brain activity," inviting readers to picture neurons firing brightly.',
    exactDistinction:
      'Logothetis et al. (2001) proved BOLD correlates much more tightly with *local field potentials* (perisynaptic input and intracortical processing, including inhibitory metabolic demand) than with spiking output, delayed by a 4–6 second vascular response.',
    primarySourceDisproof: 'Nikos K. Logothetis et al., Nature 412 (2001): 150–157.',
    quickDiagnosticTest: 'If inhibitory interneurons ramp up synaptic activity while pyramidal output drops, BOLD can still *increase*.',
    argueToExposeIt: 'Cite Logothetis’s adaptation dissociation in macaque V1 where spikes returned to baseline while LFPs and BOLD remained elevated.',
  },
  {
    id: 'dist-mvpa-cures-causation',
    trapName: 'Assuming High MVPA/RSA Decoding Accuracy Proves Neural Causal Efficacy',
    subfield: 'mereological-fallacy-measurement',
    severity: 'Lethal',
    confusedPair: 'Statistical Information Readability (Decoding) vs. Biological Causal Use & Necessity',
    whySmartLearnersFallForIt:
      'Machine-learning classifiers sound objective and fine-grained compared to univariate blobs, masking the gap between correlation and causation.',
    exactDistinction:
      'Ritchie, Kaplan & Klein (2019) show an external classifier can exploit epiphenomenal correlations, micro-confounds, or non-biological feature combinations ignored by downstream neurons; causal efficacy still requires TMS, lesion, or optogenetic perturbation.',
    primarySourceDisproof: 'J. B. Ritchie, D. M. Kaplan & C. Klein, "Decoding the Brain" (Synthese, 2019); Roskies (2008).',
    quickDiagnosticTest: 'Apply the Decoder’s Dictum test: Can an external SVM read out tailpipe smoke to predict gear shifts? Yes—does smoke shift gears? No.',
    argueToExposeIt: 'Always demand perturbation (loss/gain) alongside decoding before claiming a region *drives* behavior.',
  },
];
