import type { CoreConcept, LexiconEntry } from '../../../types/philosophy.ts';

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Bridge Law (Connectability Principle)',
    tradition: 'Logical Empiricism / Nagel',
    meaning:
      'An empirical or biconditional law linking non-logical terms of a reduced theory (e.g., "temperature" or "pain") with terms of a reducing theory (e.g., "mean molecular kinetic energy" or "C-fiber firing") so logical derivation can proceed.',
    source: 'Ernest Nagel, The Structure of Science (1961), Ch. 11',
    contrastTerm: 'Smooth Image Identification (Hooker–Churchland)',
    teachingCue: 'Nagel needs bridge laws because basic physics lacks the word "temperature" or "belief" in its axioms.',
  },
  {
    term: 'Smooth vs. Bumpy Reduction',
    tradition: 'New-Wave Reductionism',
    meaning:
      'A spectrum measuring how much the reduced theory must be corrected before mapping onto its reducing image: smooth reductions (optics to electromagnetism) preserve core laws; bumpy reductions (alchemy to chemistry) discard core ontology.',
    source: 'C. A. Hooker (1981); Patricia S. Churchland, Neurophilosophy (1986)',
    contrastTerm: 'Strict Nagelian Derivability',
    teachingCue: 'Eliminative materialism is simply the far "bumpy" end of a continuous reduction spectrum.',
  },
  {
    term: 'Folk Psychology (FP)',
    tradition: 'Philosophy of Mind / Eliminativism',
    meaning:
      'Our everyday commonsense framework for explaining and predicting human behavior by attributing propositional attitudes (beliefs, desires, fears, intentions) governed by rough-and-ready rational generalizations.',
    source: 'Paul M. Churchland, "Eliminative Materialism and the Propositional Attitudes" (1981)',
    contrastTerm: 'Neurocomputational Cognitive Kinematics',
    teachingCue: 'Eliminativists treat folk psychology as a protoscientific empirical theory—not an untouchable conceptual bedrock.',
  },
  {
    term: 'Co-evolution of Theories',
    tradition: 'Neurophilosophy',
    meaning:
      'Bidirectional mutual correction in which higher-level cognitive psychology constrains where neuroscientists look, while lower-level neuroscience reshapes and fragments folk-psychological categories.',
    source: 'Patricia S. Churchland, Neurophilosophy (1986), Ch. 9',
    contrastTerm: 'Top-Down Autonomy / Bottom-Up Imperialism',
    teachingCue: 'Neither pure psychology nor pure molecular biology dictates terms alone; both revise each other.',
  },
  {
    term: 'Intervene-and-Track',
    tradition: 'Ruthless Reductionism',
    meaning:
      'Experimental strategy in molecular neurobiology where researchers directly manipulate a subcellular molecular pathway (e.g., CREB phosphorylation, PKA) and measure the resulting whole-organism behavioral change, bypassing intermediate cognitive constructs.',
    source: 'John Bickle, Philosophy and Neuroscience: A Ruthlessly Reductive Account (2003)',
    contrastTerm: 'Multi-Level Mechanistic Integration',
    teachingCue: 'Bickle’s slogan: intervene molecularly, track behaviorally—cognitive psychology becomes heuristic scaffolding.',
  },
  {
    term: 'Disjunctive Kind Problem',
    tradition: 'Non-Reductive Physicalism',
    meaning:
      'Fodor’s argument that if a mental or economic kind (e.g., "monetary exchange" or "pain") is multiply realized by wildly heterogeneous physical structures, the corresponding physical disjunction lacks unified nomological explanatory power.',
    source: 'Jerry Fodor, "Special Sciences" (Synthese, 1974)',
    contrastTerm: 'Species-Specific Local Reduction (Kim)',
    teachingCue: 'A heterogeneous disjunction of physical mechanisms does not form a single predictive natural kind.',
  },
  {
    term: 'Pragmatic Self-Refutation (Cognitive Suicide)',
    tradition: 'Anti-Eliminativist Epistemology',
    meaning:
      'The charge that asserting eliminative materialism presupposes truth, rational justification, and belief—all propositional attitudes that eliminativism claims do not exist.',
    source: 'Lynne Rudder Baker, Saving Belief (1987); Paul Boghossian (1990)',
    contrastTerm: 'Neurosemantic Replacement Reply',
    teachingCue: 'Churchland counters that "assertion" and "truth" can themselves be replaced by non-sentential neural-state semantics.',
  },
  {
    term: 'Entities and Activities',
    tradition: 'New Mechanistic Philosophy',
    meaning:
      'The dual ontological building blocks of mechanisms in MDC (2000): entities are physical parts with structural properties, while activities are the causal producers of change (e.g., phosphorylating, binding, firing).',
    source: 'Peter Machamer, Lindley Darden & Carl Craver, "Thinking about Mechanisms" (2000)',
    contrastTerm: 'Hempelian Covering Laws',
    teachingCue: 'Mechanisms are not passive blueprints—entities do things via activities.',
  },
  {
    term: 'Set-Up and Termination Conditions',
    tradition: 'New Mechanistic Philosophy',
    meaning:
      'The idealized beginning state (e.g., resting membrane potential, bound ligand) and end state (e.g., neurotransmitter release, action potential propagation) framing a productive mechanistic continuity.',
    source: 'Machamer, Darden & Craver (2000)',
    contrastTerm: 'Equilibrium / Boundary Conditions',
    teachingCue: 'Helps individuate where one biological mechanism ends and the next begins.',
  },
  {
    term: 'Constitutive Relevance',
    tradition: 'Craver’s Mechanistic Theory',
    meaning:
      'The non-causal, part-whole relationship holding between a mechanism’s component (entity + activity) and the overall phenomenon it exhibits, demarcating true working parts from sterile background or mere correlates.',
    source: 'Carl F. Craver, Explaining the Brain (2007), Ch. 4',
    contrastTerm: 'Etiological Causation',
    teachingCue: 'Components do not "cause" the phenomenon from before it; they compose it simultaneously across levels.',
  },
  {
    term: 'Fat-Handedness (Craver–Baumgartner Problem)',
    tradition: 'Causal Interventionism / Mechanisms',
    meaning:
      'Because part and whole overlap mereologically, any top-down intervention on the whole system inevitably "fat-handedly" alters multiple internal components at once, complicating clean Woodwardian tests of Mutual Manipulability.',
    source: 'Michael Baumgartner & Alexander Gebharter (2016); Craver, Glennan & Povich (2021)',
    contrastTerm: 'Surgical Ideal Intervention',
    teachingCue: 'You cannot wiggle a whole mechanism without wiggling its parts, raising worries for strict top-down interventions.',
  },
  {
    term: 'Mosaic Unity of Neuroscience',
    tradition: 'Craver’s Neurophilosophy',
    meaning:
      'The view that neuroscience unifies phenomena not by collapsing psychology into physics, but by assembling multi-field constraints across molecular, cellular, circuit, and behavioral levels into one shared mechanistic scaffold.',
    source: 'Carl F. Craver, Explaining the Brain (2007), Ch. 7',
    contrastTerm: 'Hierarchical Nagelian Reduction',
    teachingCue: 'Think of tiled mosaic pieces at different scales fitting together, not floors of a building collapsing downward.',
  },
  {
    term: 'Dynamic Mechanistic Explanation (DME)',
    tradition: 'Bechtel–Abrahamsen–Huang Mechanistic Biology',
    meaning:
      'Explanatory framework combining mechanistic decomposition (identifying parts/operations) with non-linear dynamical systems modeling and recomposition to explain cyclical, feedback-driven biological rhythms.',
    source: 'William Bechtel & Adele Abrahamsen (2010); Bechtel & Linnea Huang (2022)',
    contrastTerm: 'Sequential Linear Mechanism Sketch',
    teachingCue: 'When feedback loops turn linear chains into oscillations, equations must recompose the parts.',
  },
  {
    term: 'Topological Explanation',
    tradition: 'Philosophy of Network Neuroscience',
    meaning:
      'A non-mechanistic (or minimally mechanistic) explanation showing why a phenomenon occurs by appeal to global graph-theoretic properties (e.g., small-worldness, hub degree, scale-free robustness) invariant across micro-details.',
    source: 'Philippe Huneman (2010, 2018); Lauren N. Ross (2021)',
    contrastTerm: 'Constitutive Mechanistic Explanation',
    teachingCue: 'Explains why hubs make a network fragile regardless of whether nodes are neurons, routers, or proteins.',
  },
  {
    term: 'Criteria vs. Symptoms',
    tradition: 'Wittgensteinian / Bennett–Hacker Analysis',
    meaning:
      'Criteria are logically or grammatically constitutive grounds for applying a concept (e.g., pain-behavior for "pain"); symptoms are empirically discovered inductive correlates (e.g., elevated cortical firing or fever).',
    source: 'Ludwig Wittgenstein, Philosophical Investigations; M. R. Bennett & P. M. S. Hacker (2003)',
    contrastTerm: 'Operationalized Neural Biomarker',
    teachingCue: 'Confusing a neural correlate (symptom) with what a psychological word means (criterion) yields conceptual nonsense.',
  },
  {
    term: 'Homuncular Functionalism',
    tradition: 'Dennett’s Cognitive Philosophy',
    meaning:
      'Explanatory strategy decomposing an intelligent agent into nested committees of simpler, stupider subpersonal subsystems ("homunculi") until each unit performs purely mechanical non-intelligent operations.',
    source: 'Daniel C. Dennett, Brainstorms (1978) & Neuroscience and Philosophy (2007)',
    contrastTerm: 'Vicious Homunculus Regress',
    teachingCue: 'Loan on intelligence is safe only if every sub-homunculus is stupider than the whole and discharged at neurons.',
  },
  {
    term: 'Neurovascular Coupling (BOLD Signal)',
    tradition: 'Neuroimaging Methodology',
    meaning:
      'The physiological chain linking neural synaptic/metabolic activity to local cerebral blood flow, blood volume, and deoxyhemoglobin concentration measured by T2-star-weighted fMRI.',
    source: 'Seiji Ogawa et al. (1990); Nikos K. Logothetis et al., Nature (2001)',
    contrastTerm: 'Direct Action Potential Recording',
    teachingCue: 'BOLD tracks blood oxygenation driven primarily by perisynaptic LFPs, lagging neural events by 4–6 seconds.',
  },
  {
    term: 'Pure Insertion Assumption',
    tradition: 'Cognitive Subtraction / Neuroimaging',
    meaning:
      'The fragile assumption in fMRI subtraction designs (Task A minus Control B) that adding a single cognitive component leaves all underlying baseline processes completely unchanged without non-linear interaction.',
    source: 'Karl J. Friston et al. (1996); Russell A. Poldrack (2011)',
    contrastTerm: 'Factorial / Parametric fMRI Design',
    teachingCue: 'Adding memory load often changes attention and motor preparation too, invalidating naive subtraction.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // SUBFIELD 1: intertheoretic-reduction-eliminativism (9 added + 2 base = 11)
  {
    id: 'bridge-laws-connectability',
    name: 'Bridge Laws & Nagel’s Two Conditions',
    tier: 'Intermediate',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: If Chemistry talks about "valence" and Physics only talks about "electrons and orbitals," Physics cannot logically prove a Chemistry theorem unless you first add a dictionary rule linking the two vocabularies. Nagel called those dictionary rules "bridge laws."',
    definition:
      'In Ernest Nagel’s model of heterogeneous intertheoretic reduction, a target theory T2 reduces to a base theory T1 only if two formal conditions hold: Connectability (bridge principles linking every non-logical term of T2 to expressions of T1) and Derivability (every law of T2 follows logically from the laws of T1 plus those bridge principles).',
    intuitiveAnalogy:
      'Translating an English recipe into metric physics: you need conversion rules ("1 cup flour = 120g starch-protein matrix") before thermodynamic equations can derive why the cake rises.',
    mechanism:
      '1. Identify heterogeneous vocabularies between T2 (folk/cognitive psychology) and T1 (neurobiology). 2. Formulate empirical bridge laws—either biconditional identities (M ↔ N) or one-way sufficient conditions (N → M). 3. Combine T1 axioms with bridge laws to deduce T2 generalizations as special theorems.',
    nuanceAndEdgeCases:
      'Nagel himself treated bridge laws as contingent empirical hypotheses or coordinative definitions rather than analytic synonymies, and later conceded that T2 often needs modification before derivation—already hinting at Schaffner and Hooker’s New-Wave models.',
    argueAndTeachPlaybook:
      'In a seminar, stress that Nagel’s model was built for clean textbook physics (thermodynamics → statistical mechanics) and breaks down when T2 contains false idealizations or context-sensitive mental terms.',
    researchFrontierGap:
      'Contemporary machine-learning interpretability revives a statistical analog of bridge laws: linear probes mapping LLM or cortical population manifolds onto human-interpretable concepts despite polysemantic superposition.',
    linkedConceptIds: ['nagel-intertheoretic-reduction', 'new-wave-continuum-reduction', 'multiple-realizability-disjunction'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'cogsci-computation-dynamics'],
    primarySource: 'Ernest Nagel, The Structure of Science (Harcourt, Brace & World, 1961), Ch. 11',
    recallAnchor: 'Reduction = Connectability (bridge dictionary) + Derivability (logical deduction).',
  },
  {
    id: 'new-wave-continuum-reduction',
    name: 'New-Wave Continuum Reduction (Hooker–Churchland)',
    tier: 'Intermediate',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: Real science rarely takes an old theory word-for-word and deduces it unchanged. Instead, scientists build a corrected copy of the old theory inside the new science, and look at how closely the copy matches the original—anywhere from a gentle tweak to total replacement.',
    definition:
      'Developed by Clifford Hooker (1981) and adapted to neuroscience by Patricia and Paul Churchland, New-Wave Reductionism models reduction not by deriving the original theory T_O directly, but by constructing an equipotent "image" theory T_I within the reducing theory T_B that approximates a corrected version T_O′ along a continuum from smooth retention to bumpy elimination.',
    intuitiveAnalogy:
      'Renovating a historic house using modern steel: if the old floor plan mostly fits (smooth reduction, like classical optics → Maxwell’s electromagnetism), you keep the room names; if the foundation is rotten (bumpy reduction, like phlogiston → oxygen chemistry), you demolish and rename everything.',
    mechanism:
      '1. Basic theory T_B (neurobiology) plus boundary conditions yields an isomorphic explanatory image T_I. 2. Compare T_I against the historical theory T_O. 3. High structural isomorphism licenses retentive identification (smooth reduction); severe mismatch forces revision or ontological elimination of T_O’s posits.',
    nuanceAndEdgeCases:
      'Crucially, what gets reduced in New-Wave Reduction is NOT the uncorrected folk theory T_O itself, bypassing Fodor’s demand for exact one-to-one bridge laws between raw folk psychology and neuroanatomy.',
    argueAndTeachPlaybook:
      'Use the Kepler–Newton example: Newton did not strictly derive Kepler’s exact elliptical orbits (planets perturb each other), yet Newton explained *why* Kepler’s laws almost held—that is smooth New-Wave reduction.',
    researchFrontierGap:
      'Debates persist over where cognitive neuroscience actually sits on the Hooker–Churchland continuum: memory research (episodic vs. semantic, consolidation) shows partial revision rather than clean retention or wholesale elimination.',
    linkedConceptIds: ['nagel-intertheoretic-reduction', 'coevolution-of-levels', 'eliminative-materialism'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'neuro-consciousness-agency'],
    primarySource: 'C. A. Hooker, "Towards a General Theory of Reduction" (Dialogue, 1981); Patricia S. Churchland, Neurophilosophy (1986)',
    recallAnchor: 'T_B yields image T_I; smooth = keep ontology, bumpy = eliminate ontology.',
  },
  {
    id: 'coevolution-of-levels',
    name: 'Co-Evolution of Levels (Patricia Churchland)',
    tier: 'Intermediate',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: Many people fear reduction means neuroscientists barking orders down at psychologists—or psychologists ignoring neurons altogether. Patricia Churchland argued science actually works like two climbers roped together: psychology guides where neuroscientists look, and brain discoveries reshape psychology’s categories.',
    definition:
      'Patricia Churchland’s non-imperialist methodology in *Neurophilosophy* (1986) holding that macro-level cognitive/behavioral theories and micro-level neurobiology develop through reciprocal constraint, mutual correction, and iterative conceptual revision rather than top-down autonomy or blind bottom-up takeover.',
    intuitiveAnalogy:
      'Two mapmakers charting a mountain range—one from satellite imagery (psychology), one on foot with rock hammers (neuroscience)—repeatedly redrawing each other’s borders as new passes and fault lines are discovered.',
    mechanism:
      '1. Behavioral/cognitive dissociations (e.g., patient H.M. losing explicit memory while keeping motor skill learning) reveal functional joints that guide cellular search. 2. Cellular/circuit mechanisms (hippocampal CA1/CA3 vs. striatal plasticity) force psychology to split monolithic "memory" into multiple distinct systems.',
    nuanceAndEdgeCases:
      'Distinguish co-evolution from strict Fodorian autonomy (which insulates psychology from neural detail) and from Bickle’s ruthless reductionism (which demotes cognitive psychology to mere heuristic preliminaries).',
    argueAndTeachPlaybook:
      'Show how the split between "declarative" and "non-declarative" memory, or between dorsal "vision-for-action" and ventral "vision-for-perception" streams, exemplifies genuine co-evolution.',
    researchFrontierGap:
      'Modern computational psychiatry and Research Domain Criteria (RDoC) attempt co-evolutionary reclassification of DSM categories, yet struggle when neural circuits fail to align neatly with clinical symptom clusters.',
    linkedConceptIds: ['new-wave-continuum-reduction', 'mosaic-unity-neuroscience', 'ruthless-reductionism'],
    linkedSuiteIds: ['neuro-self-psychiatry', 'cogsci-architecture-concepts'],
    primarySource: 'Patricia S. Churchland, Neurophilosophy: Toward a Unified Science of the Mind-Brain (MIT Press, 1986)',
    recallAnchor: 'Not top-down isolation, not bottom-up tyranny—reciprocal revision across levels.',
  },
  {
    id: 'folk-psychology-stagnation',
    name: 'Folk Psychology as a Stagnant Empirical Theory',
    tier: 'Intermediate',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: When we say "Maya grabbed an umbrella because she believes it will rain and wants to stay dry," we are using an everyday theory of mind. Paul Churchland argued this commonsense theory has barely improved in 2,500 years and leaves vast parts of mental life unexplained.',
    definition:
      'The core premise of Paul Churchland’s argument for eliminative materialism: commonsense belief-desire psychology ("folk psychology") is not an a priori conceptual framework, but an empirical theory whose explanatory stagnation, poverty across clinical/non-linguistic domains, and structural mismatch with neuroscience warrant its eventual replacement.',
    intuitiveAnalogy:
      'Aristotelian physics of "natural places": intuitive for everyday dropped stones, yet completely silent on planetary orbits, electromagnetism, or subatomic structure—and untouched in its core vocabulary for millennia.',
    mechanism:
      'Churchland advances a three-part indictment: (1) Explanatory poverty—folk psychology fails to illuminate sleep, mental illness, creativity, infant cognition, and motor skill acquisition; (2) Historical stagnation—virtually unchanged since Homer/Sophocles; (3) Isolation—no coherent synthesis with evolutionary biology, thermodynamics, or neurophysiology.',
    nuanceAndEdgeCases:
      'Defenders (Fodor, Dennett, Horgan & Woodward) counter that folk psychology is *remarkably* successful at coordinating social life ("catching a plane on time") and undergoes subtle refinement, or operates as an indispensable predictive stance rather than a mechanistic brain theory.',
    argueAndTeachPlaybook:
      'Emphasize the crucial methodological pivot: once you treat folk psychology as an *empirical theory* (rather than Wittgensteinian grammar), it becomes vulnerable to empirical falsification like phlogiston or vitalism.',
    researchFrontierGap:
      'Developmental Theory-of-Mind studies and predictive-processing accounts of mentalizing reinterpret folk psychology as an evolved, compressed predictive model—useful for social coordination even if neurobiologically coarse-grained.',
    linkedConceptIds: ['eliminative-materialism', 'cognitive-suicide-objection', 'neural-state-space-kinematics'],
    linkedSuiteIds: ['mind-intentionality-representation', 'cogsci-architecture-concepts'],
    primarySource: 'Paul M. Churchland, "Eliminative Materialism and the Propositional Attitudes" (Journal of Philosophy, 1981)',
    recallAnchor: 'Three charges against FP: explanatory poverty (sleep/illness), 2,500-year stagnation, non-integration with biology.',
  },
  {
    id: 'ruthless-reductionism',
    name: 'Ruthless Reductionism (John Bickle)',
    tier: 'Advanced',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: Earlier philosophers thought explaining memory meant building bridge laws step by step from psychology down through brain circuits to molecules. John Bickle looked at actual Nobel-winning neuroscience labs and concluded scientists skip the middle steps entirely: they tweak one molecule and directly measure the animal’s behavior.',
    definition:
      'John Bickle’s metascientific thesis (*Philosophy and Neuroscience*, 2003) that real cellular and molecular neurobiology achieves direct mind-to-molecule reduction by intervening on intracellular signaling cascades (such as cAMP-PKA-CREB in memory consolidation) and tracking behavioral effects, rendering intermediate cognitive psychology merely heuristic.',
    intuitiveAnalogy:
      'Bypassing a city’s traffic-planning committee to alter rush-hour flow directly by reprogramming one microprocessor inside every traffic light controller and observing highway throughput.',
    mechanism:
      '1. Operationalize a psychological phenomenon (e.g., long-term memory consolidation) via a behavioral assay (fear conditioning or Morris water maze). 2. Intervene directly at the molecular level (knock out or overexpress CREB isoforms, block protein synthesis). 3. Track behavioral changes directly—asserting the molecular mechanism *directly explains* the behavior without needing autonomous cognitive-level laws.',
    nuanceAndEdgeCases:
      'Critics (Craver, Aizawa, Looren de Jong) argue Bickle conflates *necessary molecular preconditions* or *experimental handle* with *complete explanation*: CREB explains synaptic late-LTP maintenance, not *which* spatial map or semantic content was consolidated without circuit-level network organization.',
    argueAndTeachPlaybook:
      'Contrast Bickle sharply with Craver: Bickle looks at single-molecule knockouts and claims "downward collapse"; Craver points out that the behavioral task and hippocampal circuit still sit at higher mechanistic levels that CREB alone cannot interpret.',
    researchFrontierGap:
      'Recent optogenetic engram engineering (Tonegawa lab) and single-cell spatial transcriptomics strengthen Bickle’s precision intervention toolkit, yet simultaneously reveal redundant, distributed network ensembles that resist one-molecule explanations.',
    linkedConceptIds: ['intervene-and-track-strategy', 'coevolution-of-levels', 'mosaic-unity-neuroscience'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'mind-metaphysics-dualism'],
    primarySource: 'John Bickle, Philosophy and Neuroscience: A Ruthlessly Reductive Account (Kluwer, 2003)',
    recallAnchor: 'Skip the middle-level cognitive laws: tweak molecules, measure behavior.',
  },
  {
    id: 'intervene-and-track-strategy',
    name: 'The "Intervene-and-Track" Experimental Heuristic',
    tier: 'Advanced',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: Instead of asking whether philosophers can deduce psychology’s vocabulary from physics, look at what lab bench neuroscientists actually publish in *Cell* or *Nature*: they turn a gene or kinase up or down, and record whether the mouse remembers or forgets.',
    definition:
      'The concrete laboratory methodology identified by John Bickle and Alcino Silva as the working core of molecular and cellular cognition: causally manipulating a molecular component (via knockouts, DREADDs, pharmacology, or optogenetics) and tracking downstream physiological and whole-organism behavioral shifts.',
    intuitiveAnalogy:
      'Diagnosing a car’s stalling problem not by writing an abstract theory of "vehicular hesitation," but by swapping a single fuel-injector chip and timing the quarter-mile run.',
    mechanism:
      'Combines two experimental criteria: (1) Positive manipulation (boosting the molecular target enhances the behavioral measure); (2) Negative manipulation (blocking or deleting it impairs the behavioral measure while sparing baseline motor/sensory performance); (3) Correlational recording linking cellular dynamics to the task.',
    nuanceAndEdgeCases:
      'While "intervene-and-track" robustly establishes *causal relevance* (difference-making), philosophers of mechanism warn it risks *causal imperialism*—mistaking a molecular bottleneck switch for the full spatial-temporal architecture of cognition.',
    argueAndTeachPlaybook:
      'Always ask students: "If cutting a brake cable stops the car, have you reduced traffic engineering to cable metallurgy?" That cleanly exposes the gap between a molecular intervention handle and a full system explanation.',
    researchFrontierGap:
      'Silva & Bickle’s recent "convergent four" integration framework (negative, positive, non-intervention correlation, integration) formalizes how molecular labs combine interventional and observational evidence across species.',
    linkedConceptIds: ['ruthless-reductionism', 'ideal-interventionism-woodward', 'causal-perturbation-vs-decoding'],
    linkedSuiteIds: ['neuro-consciousness-agency'],
    primarySource: 'Alcino J. Silva, Anthony Landreth & John Bickle, Engineering the Next Revolution in Neuroscience (Oxford UP, 2014)',
    recallAnchor: 'Positive + negative molecular manipulation + behavioral assay = causal reduction in practice.',
  },
  {
    id: 'multiple-realizability-disjunction',
    name: 'Multiple Realizability & Special-Science Autonomy',
    tier: 'Intermediate',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: Both a brass clock, a quartz wristwatch, and an atomic clock tell time—even though their internal physics are completely different. Putnam and Fodor argued mental states work the same way: octopuses, humans, and maybe AI can all feel pain or compute addition using totally different hardware.',
    definition:
      'Hilary Putnam (1967) and Jerry Fodor’s (1974) anti-reductionist argument that a single psychological or special-science kind M can be implemented by radically heterogeneous physical/neural structures P1 ∨ P2 ∨ ... ∨ Pn, preventing clean type-identities and making any physical "bridge law" an unexplanatory, non-nomological disjunction.',
    intuitiveAnalogy:
      'Gresham’s Law ("bad money drives out good") applies equally to gold coins, paper notes, cowrie shells, and digital ledger entries—yet chemistry cannot unify those disparate physical materials into a single chemical law.',
    mechanism:
      '1. Special-science law: M1 → M2 (e.g., pain causes avoidance). 2. Realization: M1 = (P1a ∨ P1b ∨ ...) and M2 = (P2a ∨ P2b ∨ ...). 3. A bridge law equating M1 with a wild disjunction fails standard philosophy-of-science criteria for projectible natural kinds, leaving psychology autonomous.',
    nuanceAndEdgeCases:
      'Jaegwon Kim (1992) countered with *species-specific local reductions* (human-pain = H-neural-state; octopus-pain = O-neural-state), while Polger & Shapiro (2016) argue true Multiple Realizability is far rarer empirically than functionalists assume once grain-size is matched properly.',
    argueAndTeachPlaybook:
      'Always pair Fodor (1974) with Kim (1992) and Polger–Shapiro (2016): the debate shifted from armchair possibility ("Martians could feel pain") to empirical grain-matching in comparative neurobiology.',
    researchFrontierGap:
      'Comparative connectomics and convergent evolution (e.g., corvid nidopallium vs. mammalian neocortex supporting executive planning) provide empirical battlegrounds testing genuine MR against shared conserved neural motifs.',
    linkedConceptIds: ['bridge-laws-connectability', 'nagel-intertheoretic-reduction', 'topological-network-explanation'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'cogsci-computation-dynamics'],
    primarySource: 'Hilary Putnam, "Psychological Predicates" (1967); Jerry Fodor, "Special Sciences" (Synthese, 1974)',
    recallAnchor: 'Same macro-kind across wildly different hardware → disjunctive bridge laws fail to explain.',
  },
  {
    id: 'cognitive-suicide-objection',
    name: 'Cognitive Suicide & Self-Refutation Replies',
    tier: 'Advanced',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: If Paul Churchland stands at a podium and says, "I believe eliminative materialism is true, and you should accept my argument," critics jump up and reply: "Wait—you just used *belief*, *truth*, and *rational acceptance* to deny that beliefs exist!"',
    definition:
      'Lynne Rudder Baker’s (1987) and Paul Boghossian’s (1990) argument that eliminative materialism is pragmatically or conceptually self-refuting because the very acts of asserting a thesis, citing evidence, and holding truth-evaluable claims presuppose the intentional propositional attitudes eliminativism rejects.',
    intuitiveAnalogy:
      'Writing a grammatically meticulous manifesto declaring "Sentences and syntax do not exist"—the performance presupposes the very toolkit the content denies.',
    mechanism:
      '1. To assert or argue for EM rationally requires believing its premises and intending to convey true content. 2. If EM is true, beliefs, truth-conditions (tied to intentional content), and rational inference do not exist. 3. Therefore, if EM is true, it cannot be rationally believed, asserted, or justified ("cognitive suicide").',
    nuanceAndEdgeCases:
      'Churchland’s reply ("No-Belief Eliminativism"): charging EM with self-refutation begs the question by assuming the *only* possible vehicle of epistemic success is sentential belief; a future neurocomputational semantics (activation vectors, synaptic weights, state-space accuracy) can replace "belief" and "truth" just as oxygen chemistry replaced "phlogiston" without self-refuting.',
    argueAndTeachPlaybook:
      'Distinguish carefully between *logical contradiction* (P ∧ ¬P) and *pragmatic/dialectical self-refutation* (asserting P undermines the standard conditions for asserting). Also note Churchland’s analogy: a vitalist saying "If anti-vitalism were true, you wouldn’t be alive to say it!"',
    researchFrontierGap:
      'Links directly to contemporary "illusionism" about phenomenal consciousness (Keith Frankish) and debates over whether large language models represent truth-evaluable propositions or purely geometric latent manifolds.',
    linkedConceptIds: ['eliminative-materialism', 'folk-psychology-stagnation', 'neural-state-space-kinematics'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'mind-intentionality-representation'],
    primarySource: 'Lynne Rudder Baker, Saving Belief (Princeton UP, 1987); Paul Churchland, "Folk Psychology and the Explanation of Human Behavior" (1988)',
    recallAnchor: 'Baker: denying beliefs destroys assertion itself. Churchland: don’t beg the question—replace semantics with neurocomputation.',
  },
  {
    id: 'neural-state-space-kinematics',
    name: 'Neurocomputational State-Space Kinematics',
    tier: 'Expert',
    subfield: 'intertheoretic-reduction-eliminativism',
    plainEnglishIntro:
      'Start Here: Instead of storing English-like sentences ("the cat is on the mat") inside your head, Paul Churchland proposed your brain thinks in geometry: patterns of firing rates across millions of neurons trace smooth paths through high-dimensional space, like coordinates on a complex radar map.',
    definition:
      'Paul Churchland’s constructive positive alternative to folk psychology (*A Neurocomputational Perspective*, 1989; *Plato’s Camera*, 2012): cognitive representation consists not in sentence-like propositional attitudes, but in activation vectors, synaptic-weight prototype manifolds, and recurrent state-space trajectories across neural populations.',
    intuitiveAnalogy:
      'Facial recognition without words: your visual cortex locates a face inside a continuous multidimensional "face-space" (eye spacing, jawline, brow angle) rather than checking off a list of English sentences.',
    mechanism:
      '1. Sensory inputs are encoded as high-dimensional neural activation vectors. 2. Synaptic weight matrices partition state space into prototype basins and conceptual hierarchies. 3. Recurrent connections transform static maps into continuous temporal trajectories ("kinematics") guiding motor control and prediction.',
    nuanceAndEdgeCases:
      'Crucial challenge (Fodor & Pylyshyn 1988): explaining *systematicity* and *productivity* ("John loves Mary" vs. "Mary loves John") without collapsing back into classical combinatorial syntax, prompting Smolensky’s tensor-product and vector-symbolic architectures.',
    argueAndTeachPlaybook:
      'Highlight that Churchland is not merely a negative critic ("no beliefs!"); he offers a positive geometric semantics rooted in connectionist and dynamical neuroscience—a direct ancestor of modern deep-learning representation theory.',
    researchFrontierGap:
      'Modern neural population geometry (manifolds in motor cortex, grid-cell cognitive maps, LLM embedding spaces) empirically validates state-space trajectories, yet philosophers still debate whether structured compositionality requires hybrid neuro-symbolic structure.',
    linkedConceptIds: ['eliminative-materialism', 'folk-psychology-stagnation', 'mvpa-rsa-representational-geometry'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'Paul M. Churchland, A Neurocomputational Perspective (MIT Press, 1989) & Plato’s Camera (MIT Press, 2012)',
    recallAnchor: 'Replace sentence-like "beliefs" with high-dimensional neural activation vectors and prototype manifolds.',
  },

  // SUBFIELD 2: mechanistic-explanation-levels (9 added + 2 base = 11)
  {
    id: 'constitutive-relevance',
    name: 'Constitutive Relevance (Working Parts vs. Mere Correlates)',
    tier: 'Intermediate',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: When a car drives down the road, its pistons, sparks, and axles *make* the driving happen. The humming noise of the radio or the warm hood are real physical effects—they even correlate with driving—but they don’t *constitute* driving. How does neuroscience separate working parts from passive byproducts?',
    definition:
      'In Carl Craver’s mechanistic framework (*Explaining the Brain*, 2007), the relation between a component X’s activity φ and a system S’s overall phenomenon ψ such that X-ing is a genuine spatial, temporal, and causal working part *inside* the mechanism producing ψ—distinct from antecedent etiology or sterile epiphenomenal correlates.',
    intuitiveAnalogy:
      'Separating the heart’s valve-snap *mechanism* that pumps blood from the audible "lub-dub" sound it emits: blocking the sound with acoustic foam won’t stop circulation, whereas stiffening the valve will.',
    mechanism:
      'Craver imposes four constraints: (1) Part-whole containment (X is spatially/functionally part of S); (2) Temporal overlap (φ-ing occurs during ψ-ing, not strictly prior to it); (3) Mutual manipulability (intervening on φ changes ψ, and intervening on ψ changes φ); (4) Screening off sterile byproducts.',
    nuanceAndEdgeCases:
      'Constitutive relevance is *non-causal* in the strict Humean/Woodwardian sense (wholes do not cause their parts across time, nor parts their wholes diachronically), yet Craver uses *causal interventions* as an epistemic test for constitutive membership—creating deep tension around intervention independence.',
    argueAndTeachPlaybook:
      'Drill this contrast: Etiological explanation asks "What triggered event E earlier in time?" Constitutive explanation asks "What organized internal activities compose phenomenon ψ right now?"',
    researchFrontierGap:
      'Philosophers (Povich, Krickel, Romero, Baumgartner) currently debate whether constitutive relevance can be formalized inside structural causal models (SCMs) without violating Woodward’s independent-intervention constraint.',
    linkedConceptIds: ['mutual-manipulability', 'mdc-mechanism-dualism', 'fat-handedness-problem'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-consciousness-agency'],
    primarySource: 'Carl F. Craver, Explaining the Brain (Oxford UP, 2007), Ch. 4',
    recallAnchor: 'Constitutive ≠ causal trigger: part-whole, simultaneous, mutually manipulable working parts.',
  },
  {
    id: 'mechanistic-levels-vs-nagel',
    name: 'Mechanistic Levels vs. Nagel / Oppenheim–Putnam Levels',
    tier: 'Intermediate',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: Textbook diagrams stack levels like a layer cake: Physics at the bottom, Chemistry above, Biology, then Psychology on top—assuming everything at level 2 is the same physical size. Craver says that picture is broken: in real neuroscience, "levels" exist only *inside* a specific mechanism!',
    definition:
      'Carl Craver’s distinction between *monolithic/mereological layers of nature* (Oppenheim–Putnam 1958; Nagel 1961, ordered globally by spatial scale or theory-generality) and *levels of mechanisms*, which are strictly local, functional part-whole decompositions relative to a chosen explanandum phenomenon.',
    intuitiveAnalogy:
      'A layer cake vs. an organizational chart for one hospital surgery: in the surgery chart, "surgeon’s hand" and "anesthesia molecule" are at different mechanistic levels relative to "removing the tumor," even if you cannot rank every molecule in the universe on one global floor.',
    mechanism:
      'In Craver’s account: (1) X’s φ-ing is at a lower mechanistic level than S’s ψ-ing iff X’s φ-ing is a working component of S’s ψ-ing. (2) Two components not part of the same mechanism (e.g., an astrocyte metabolic enzyme vs. a cortical reading circuit) have *no well-defined level relation* to each other. (3) Causation does not run "between levels" in mysterious upward/downward leaps—rather, parts act *within* a whole.',
    nuanceAndEdgeCases:
      'This dissolves Jaegwon Kim’s notorious "downward causation" mystery for mechanistic systems: when a whole organism’s navigation shifts firing in hippocampal place cells, it is not mystical whole-on-part magic, just environmental/systemic inputs propagating through organized parts.',
    argueAndTeachPlaybook:
      'Make students draw two pictures: a global skyscraper (Nagel/Oppenheim–Putnam) vs. a Russian nesting doll tied to one specific task (Craver). Ask which makes sense of "molecules triggering social behavior."',
    researchFrontierGap:
      'Multiscale neural connectomics and brain-organoid research test whether local mechanistic levels suffice when systemic neuromodulators, vascular signals, and glia bridge traditionally separate circuit boundaries.',
    linkedConceptIds: ['constitutive-relevance', 'mosaic-unity-neuroscience', 'nagel-intertheoretic-reduction'],
    linkedSuiteIds: ['mind-metaphysics-dualism'],
    primarySource: 'Carl F. Craver, Explaining the Brain (Oxford UP, 2007), Ch. 5 ("A Field Guide to Levels")',
    recallAnchor: 'Craver’s levels are local, activity-dependent, part-whole—NOT global size layers.',
  },
  {
    id: 'mosaic-unity-neuroscience',
    name: 'Mosaic Unity of Neuroscience',
    tier: 'Basic',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: Does unifying neuroscience mean eliminating psychology into molecular biology, like melting gold and silver into one grey puddle? Craver says no: unity looks like a tile mosaic, where electrophysiologists, geneticists, and cognitive psychologists each supply irreplaceable constraints on the same mechanism.',
    definition:
      'Craver’s non-reductive integration model (*Explaining the Brain*, Ch. 7) in which distinct subdisciplines—molecular, cellular, systems, cognitive—collaborate by contributing mutually constraining spatial, temporal, organizational, and functional details to a multi-level mechanistic explanation.',
    intuitiveAnalogy:
      'Architects, structural engineers, plumbers, and electricians building one skyscraper: the electrician does not "reduce" the architect’s blueprint to copper wire, yet both constrain what the building can physically do.',
    mechanism:
      '1. Higher-level behavioral/cognitive tasks define the phenomenon ψ to be explained. 2. Electrophysiology identifies timing and firing patterns; anatomy maps spatial wiring; molecular biology specifies receptor kinetics. 3. Each level rules out impossible models at adjacent levels—creating integrative mosaic unity without reductive elimination.',
    nuanceAndEdgeCases:
      'Unlike Fodorian *disunity* (where special sciences stay isolated) and Nagelian *reductive unity* (where upper theories derive from lower ones), mosaic unity preserves multi-field autonomy *through* mutual constraint.',
    argueAndTeachPlaybook:
      'Use spatial memory in the hippocampus as the gold-standard showcase: Morris water maze (behavior) + place cells (systems) + NMDA receptors/LTP (synaptic) + CREB transcription (molecular) all interlock without erasing behavioral cognition.',
    researchFrontierGap:
      'Adversarial collaborations (e.g., Cogitate Consortium on consciousness) and multi-modal brain atlases operationalize mosaic unity at scale, yet reveal deep conceptual mismatches when cognitive constructs (e.g., "access") lack crisp circuit boundaries.',
    linkedConceptIds: ['coevolution-of-levels', 'mechanistic-levels-vs-nagel', 'ruthless-reductionism'],
    linkedSuiteIds: ['neuro-consciousness-agency'],
    primarySource: 'Carl F. Craver, Explaining the Brain (Oxford UP, 2007), Ch. 7',
    recallAnchor: 'Unity via mutual constraint across fields (tile mosaic), not collapsing up or down.',
  },
  {
    id: 'ideal-interventionism-woodward',
    name: 'Woodward’s Interventionism in Neuroscience',
    tier: 'Advanced',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: Correlation isn’t causation—a rooster’s crow doesn’t cause sunrise. James Woodward defined causation cleanly using "ideal interventions": X causes Y if wiggling X with a surgical experimental stick (and nothing else directly) reliably changes Y.',
    definition:
      'James Woodward’s manipulationist account of causal explanation (*Making Things Happen*, 2003), adopted by Craver to formalize mechanistic relevance: X is causally relevant to Y iff there exists a possible surgical ("ideal") intervention setting X to a new value—independent of X’s normal causes and without directly touching Y along any other path—that changes the probability distribution of Y.',
    intuitiveAnalogy:
      'Testing whether a light switch controls a ceiling bulb: you flip the switch cleanly without touching the breaker box or shining a separate flashlight on the sensor; if the bulb changes state, the switch is causally relevant.',
    mechanism:
      'Four formal conditions on an ideal intervention I on X with respect to Y: (1) I causes X; (2) I acts as a switch overriding X’s other upstream causes; (3) Any path from I to Y goes strictly *through* X; (4) I is statistically independent of other causes of Y.',
    nuanceAndEdgeCases:
      'In neural systems, achieving pure surgical interventions is notoriously hard because of feedback loops, homeostatic compensation (knockout animals rewiring during development), and off-target spread in pharmacology or electrical stimulation.',
    argueAndTeachPlaybook:
      'Contrast Woodwardian *invariant generalizations* ("wiggle X → Y shifts within a domain") with Hempel’s *exceptionless universal laws*: neuroscience has plenty of the former and almost none of the latter!',
    researchFrontierGap:
      'Optogenetics, chemogenetics (DREADDs), and holographic two-photon stimulation aim to approximate Woodwardian ideal interventions at single-cell resolution, yet network-wide recurrent coupling keeps raising subtle off-target paths.',
    linkedConceptIds: ['mutual-manipulability', 'fat-handedness-problem', 'causal-perturbation-vs-decoding'],
    linkedSuiteIds: ['ai-agency-agi-limits', 'neuro-consciousness-agency'],
    primarySource: 'James Woodward, Making Things Happen (Oxford UP, 2003)',
    recallAnchor: 'Causation = invariance under surgical intervention (wiggle X cleanly → Y shifts).',
  },
  {
    id: 'fat-handedness-problem',
    name: 'The Fat-Handedness Problem (Baumgartner–Gebharter)',
    tier: 'Expert',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: Craver says a part X belongs in a mechanism if you can wiggle X and change the whole S, AND wiggle the whole S and change X. Wait—if X is literally *inside* S, any stick that pokes the whole S is guaranteed to poke X too! Critics call that a "fat-handed" intervention.',
    definition:
      'A structural objection raised by Michael Baumgartner and Alexander Gebharter (2016) against Craver’s Mutual Manipulability criterion: because a whole system S supervenes on or is constituted by its parts (X1, X2, ...), any top-down intervention on phenomenon ψ at the macro-level inevitably alters subvening parts directly, violating Woodward’s requirement that an intervention on ψ have no independent causal route to X.',
    intuitiveAnalogy:
      'Trying to test whether touching a clock’s "telling time" moves its gears—without touching any gears! You cannot turn the hands (macro) independently of the internal gear train (micro) because the hands *are* mechanically coupled to the gears.',
    mechanism:
      '1. Woodwardian ideal intervention on ψ requires I → ψ → X with no bypass edge I → X. 2. Because ψ is constitutively realized by {X1...Xn}, changing ψ *requires* changing at least some micro-realizers simultaneously ("fat hand"). 3. Thus standard SCM graphs show an inescapable confounding/supervenience link breaking strict top-down Mutual Manipulability.',
    nuanceAndEdgeCases:
      'Craver, Glennan & Povich (2021) and Romero (2015) respond by reformulating Mutual Manipulability either via *fat-handed intervention variables* explicitly modeling supervenience, or by restricting top-down tests to *stimulating external input conditions* of the whole system rather than surgically clamping ψ.',
    argueAndTeachPlaybook:
      'Great advanced seminar pivot: explain *why* Baumgartner–Gebharter only breaks the *top-down* half of Mutual Manipulability (wiggling whole → part), not the bottom-up half (wiggling part → whole)—yet without the top-down half, how do you rule out mere background conditions?',
    researchFrontierGap:
      'Developing hybrid causal-constitutive graphical frameworks (e.g., Gebharter’s constitutive Bayes nets, Craver–Povich 2021) remains an active formal frontier across philosophy of neuroscience and complex systems.',
    linkedConceptIds: ['mutual-manipulability', 'constitutive-relevance', 'ideal-interventionism-woodward'],
    linkedSuiteIds: ['mind-metaphysics-dualism'],
    primarySource: 'Michael Baumgartner & Alexander Gebharter, "Constitutive Relevance, Mutual Manipulability, and Fat-Handedness" (BJPS, 2016)',
    recallAnchor: 'You cannot poke a whole without poking its supervening parts—breaking strict Woodwardian top-down surgery.',
  },
  {
    id: 'dynamic-mechanistic-explanation',
    name: 'Dynamic Mechanistic Explanation (Bechtel & Huang)',
    tier: 'Advanced',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: Early mechanistic models read like assembly lines: A pushes B, B pushes C, end of story. Real brains and biological clocks aren’t straight assembly lines—C feeds back onto A in continuous non-linear loops, so you need differential equations alongside parts lists.',
    definition:
      'The integrative explanatory paradigm advanced by William Bechtel, Adele Abrahamsen, and Linnea Huang combining qualitative *mechanistic decomposition* (identifying parts, operations, and spatial organization) with quantitative *dynamical systems modeling* (differential equations capturing non-linear, cyclical, feedback-driven behavior over time).',
    intuitiveAnalogy:
      'Understanding a symphony orchestra: knowing which instruments are on stage and how valves work (decomposition) is not enough—you also need the coupled acoustic/tempo dynamics showing how players continuously entrain to one another.',
    mechanism:
      '1. Decompose system into candidate components and operations (e.g., *Per* and *Tim* genes/proteins in circadian clocks, or excitatory–inhibitory cortical populations). 2. Discover feedback loops and non-linear coupling. 3. Construct differential equations representing cyclic state trajectories so *why* oscillations or phase shifts emerge becomes transparent.',
    nuanceAndEdgeCases:
      'Rejects the false dichotomy between "pure dynamicism" (anti-representational differential equations) and "pure mechanism" (static box-and-arrow diagrams): without parts, equations lack physical handles for intervention; without dynamics, parts lists cannot predict oscillations.',
    argueAndTeachPlaybook:
      'Cite Bechtel & Abrahamsen’s circadian rhythm case (mammalian SCN / Drosophila Per-Tim feedback) and Bechtel & Huang’s work on biological control systems and neural oscillations.',
    researchFrontierGap:
      'Bridging multi-timescale neural oscillations (theta-gamma coupling, attractor dynamics in working memory) with cellular-level neuromodulation in large-scale biophysically realistic simulations.',
    linkedConceptIds: ['mechanistic-recomposition', 'mdc-mechanism-dualism', 'topological-network-explanation'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'cogsci-4e-predictive'],
    primarySource: 'William Bechtel & Adele Abrahamsen (2010); William Bechtel & Linnea C. Huang, Philosophy of Neuroscience (Cambridge UP, 2022)',
    recallAnchor: 'Parts list + non-linear differential equations = explaining cyclic neural feedback.',
  },
  {
    id: 'mechanistic-recomposition',
    name: 'Mechanistic Recomposition',
    tier: 'Advanced',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: Taking a mechanical watch apart onto a table ("decomposition") tells you what gears exist—but it won’t show you how the watch keeps time until you put the gears back together mentally or mathematically ("recomposition") and watch them interact.',
    definition:
      'Bechtel’s methodological counterpart to decomposition: the synthetic step of mentally, diagrammatically, or mathematically reassembling decomposed component operations—especially across non-linear feedback loops and environmental couplings—to show how their joint orchestrated interaction actually generates the target phenomenon.',
    intuitiveAnalogy:
      'Putting disassembled bicycle gears back onto the frame and pedaling: only during recomposition do you see how chain tension and gear ratios interact under load.',
    mechanism:
      '1. Structural & functional decomposition isolates parts and local operations. 2. Localization maps operations onto brain areas or cell types. 3. Recomposition simulates (often via coupled differential equations or computational models) how simultaneous feedback produces global rhythms or behavior—often exposing missing parts when recomposed output diverges from reality.',
    nuanceAndEdgeCases:
      'Crucial corrective to naive reductionism: decomposition *always* risks losing emergent interaction effects unless paired with rigorous recomposition (including external bodily/environmental feedback loops).',
    argueAndTeachPlaybook:
      'Frame recomposition as the step that catches "over-localized" brain-mapping claims: a region’s isolated activity in a dish does not reveal its behavior when recomposed into a reciprocally connected cortical loop.',
    researchFrontierGap:
      'Whole-brain biophysical simulators and in silico connectome models (e.g., Drosophila central complex navigation circuits) serve as modern computational testbeds for testing whether decomposed synaptic tables actually recompose into natural behavior.',
    linkedConceptIds: ['dynamic-mechanistic-explanation', 'mdc-mechanism-dualism', 'topological-network-explanation'],
    linkedSuiteIds: ['cogsci-computation-dynamics'],
    primarySource: 'William Bechtel, "Mechanism and Biological Explanation" (Philosophy of Science, 2011); Bechtel & Huang (2022)',
    recallAnchor: 'Decomposition takes parts apart; recomposition puts dynamic interactions back together.',
  },
  {
    id: 'topological-network-explanation',
    name: 'Topological & Network Explanations (Huneman & Ross)',
    tier: 'Advanced',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: Why does knocking out one "hub" airport paralyze air travel across a continent while closing ten tiny regional airstrips barely matters? You don’t need jet-engine blueprints to explain that—the *shape of the wiring graph* explains it directly, regardless of what the nodes are made of.',
    definition:
      'A form of scientific explanation analyzed by Philippe Huneman (2010, 2018) and Lauren N. Ross (2021) where an outcome (e.g., brain-network resilience, rapid information integration, seizure spread, hub vulnerability) is explained by abstract graph-theoretic or topological invariants—clustering coefficient, path length, degree distribution—that abstract away from or screen off concrete mechanistic entity/activity details.',
    intuitiveAnalogy:
      'The Seven Bridges of Königsberg: Euler proved no walk crosses every bridge once using pure graph topology (odd-degree vertices), completely ignoring whether bridges were made of oak, granite, or steel.',
    mechanism:
      '1. Represent a neural system as nodes and edges (structural or functional connectome). 2. Derive mathematical properties of that graph topology (e.g., small-world architecture balances short global path length with high local clustering). 3. Show counterfactual dependence of the macro-phenomenon on topological constraints across diverse physical instantiations.',
    nuanceAndEdgeCases:
      'Live dispute: Mechanists like Craver and Povich argue topological models are merely *abstract mechanism sketches* requiring causal wiring; Huneman and Ross reply that topological explanations deliberately *omit* micro-activities as irrelevant, because distinct causal realizations share the exact same topological explanans.',
    argueAndTeachPlaybook:
      'Use Ross’s distinction between *causal/mechanistic pathways* (tracking flow of material/signals) and *topological/constraint explanations* (how structural connectivity constrains possible trajectories regardless of signal details).',
    researchFrontierGap:
      'Empirical studies of Eve Marder’s crustacean stomatogastric ganglion and mammalian connectomes show identical circuit topologies producing radically different outputs under neuromodulation—forcing hybrid causal-topological frameworks.',
    linkedConceptIds: ['dynamic-mechanistic-explanation', 'multiple-realizability-disjunction', 'phenomenal-vs-mechanistic-sketch'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'mind-metaphysics-dualism'],
    primarySource: 'Philippe Huneman, "Topological Explanations and Robustness in Biological Sciences" (Synthese, 2010); Lauren N. Ross (Philosophy of Science, 2021)',
    recallAnchor: 'Graph geometry (hubs, small-world, path length) explains directly by screening off micro-material detail.',
  },
  {
    id: 'phenomenal-vs-mechanistic-sketch',
    name: 'Mechanism Sketches, Schemas & Phenomenal Models',
    tier: 'Intermediate',
    subfield: 'mechanistic-explanation-levels',
    plainEnglishIntro:
      'Start Here: Not every diagram with boxes and arrows is a finished explanation. Some models merely *describe* a pattern ("phenomenal models"), some have big "?" filler boxes ("mechanism sketches"), and only mature ones fill in real working parts ("mechanism schemas").',
    definition:
      'Craver’s tripartite taxonomy of explanatory completeness (*Explaining the Brain*, Ch. 3): (1) *Phenomenal models* merely characterize input–output regularities without internal mechanisms; (2) *Mechanism sketches* contain "black-box" filler terms ("encoding," "binding") signaling missing components; (3) *Mechanism schemas* provide verified, manipulable entities, activities, and organization at appropriate grain.',
    intuitiveAnalogy:
      'Phenomenal model = "turn key → car starts"; Mechanism sketch = "key → [magic ignition box] → engine runs"; Mechanism schema = "key closes starter solenoid → battery powers starter motor → crankshaft rotates."',
    mechanism:
      'Evaluates explanatory progress along an empirical spectrum: filler terms like "cognitive control" or "consolidation" begin as useful placeholders (sketches), then get progressively unpacked into real neural entities/activities until Mutual Manipulability tests confirm every component.',
    nuanceAndEdgeCases:
      'Crucially, Craver defends *abstract* schemas over hyper-detailed molecular catalogs: omitting irrelevant quantum or metabolic minutiae improves explanatory depth so long as remaining components track true difference-makers.',
    argueAndTeachPlaybook:
      'Teach students to spot "filler terms" in cognitive neuroscience abstracts ("the prefrontal cortex *modulates* value"): ask whether the verb names a tested physical activity or a black-box placeholder.',
    researchFrontierGap:
      'Applying Craver’s sketch-vs-schema test to deep neural networks and mechanistic interpretability: when an attention head is labeled an "induction head," is that a genuine schema or an anthropomorphic sketch?',
    linkedConceptIds: ['mdc-mechanism-dualism', 'constitutive-relevance', 'reverse-inference-fallacy'],
    linkedSuiteIds: ['ai-foundation-interpretability'],
    primarySource: 'Carl F. Craver, Explaining the Brain (Oxford UP, 2007), Ch. 3 & Ch. 4',
    recallAnchor: 'Phenomenal (what happens) → Sketch (has black-box filler terms) → Schema (verified working parts).',
  },

  // SUBFIELD 3: mereological-fallacy-measurement (9 added + 2 base = 11)
  {
    id: 'criteria-vs-symptoms',
    name: 'Criteria vs. Symptoms (Wittgensteinian Conceptual Grammar)',
    tier: 'Intermediate',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: How do we know someone is in pain, or sees red? Because of what they say, flinch at, point to, or avoid—not because we peeked at their thalamus. Bennett & Hacker call those public grounds *criteria* (what defines the concept), whereas brain scans reveal *symptoms* (useful empirical clues).',
    definition:
      'Following Wittgenstein, M. R. Bennett and P. M. S. Hacker’s distinction (*Philosophical Foundations of Neuroscience*, 2003) between *criteria*—logically non-inductive behavioral/expressive grounds constitutive of applying psychological predicates to persons—and *symptoms*—empirically discovered neural or physiological correlates that can never redefine or replace those criteria without generating conceptual confusion.',
    intuitiveAnalogy:
      'Criteria vs. symptoms of "raining": stepping outside and getting wet under falling drops is criterial for rain; a falling barometer needle is a symptom. You cannot redefine "rain" to mean "low barometer" even when the barometer is accurate.',
    mechanism:
      '1. Psychological words ("believes," "decides," "perceives") get their sense within human behavioral practices of avowal, action, and linguistic criteria. 2. Neuroscience discovers internal *necessary causal conditions* (symptoms/mechanisms) enabling persons to satisfy those criteria. 3. Ascribing criterial psychological predicates directly to the brain breaks the grammatical link to whole-person agency.',
    nuanceAndEdgeCases:
      'Critics (Searle, Dennett, Churchland) object that this turns Wittgensteinian ordinary-language grammar into an a priori straitjacket blocking legitimate scientific extension of concepts (just as "heat" expanded beyond felt warmth to kinetic energy).',
    argueAndTeachPlaybook:
      'Pinpoint the exact philosophical clash: Bennett & Hacker separate *empirical truth/falsity* (science’s job) from *sense/nonsense* (philosophy’s conceptual police work). Ask students whether scientific concepts can ever revise ordinary criteria.',
    researchFrontierGap:
      'Becomes acute in covert-consciousness diagnostics (Owen’s fMRI tennis-imagery in vegetative-state patients): when behavioral criteria are absent due to paralysis, can neural biomarkers serve as defeasible *new* criteria for consciousness?',
    linkedConceptIds: ['mereological-fallacy', 'searle-biological-location-reply', 'personal-vs-subpersonal-levels'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'mind-intentionality-representation'],
    primarySource: 'M. R. Bennett & P. M. S. Hacker, Philosophical Foundations of Neuroscience (Blackwell, 2003), Ch. 3',
    recallAnchor: 'Criteria = constitutive meaning-grounds (person’s behavior); Symptoms = empirical neural clues.',
  },
  {
    id: 'personal-vs-subpersonal-levels',
    name: 'Personal vs. Subpersonal Levels (Dennett 1969)',
    tier: 'Intermediate',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: "I felt a sharp pain and pulled my hand back" describes *you*—a whole person. "Nociceptors fired C-fibers to dorsal horn neurons" describes internal parts inside you. Dennett warned in 1969 not to mix up those two explanatory levels—long before Bennett & Hacker made a similar critique.',
    definition:
      'Daniel Dennett’s foundational distinction (*Content and Consciousness*, 1969) between *personal-level* explanations (rational, intentional, phenomenological attributions made of whole persons—pain, belief, decision) and *subpersonal-level* explanations (mechanistic, computational, or physiological descriptions of brains, organs, and neural subsystems).',
    intuitiveAnalogy:
      'Personal level: "Alice won the chess match because she spotted a fork." Subpersonal level: "Neuron ensemble V4/PFC propagated weighted signal patterns." Neither level replaces the other; mixing them mid-sentence creates pseudo-explanations.',
    mechanism:
      '1. Personal-level attributions answer "Why did the agent do X?" in terms of reasons, perception, and lived experience. 2. Subpersonal theories explain *how* the biological machinery implements the capacity enabling those personal-level abilities. 3. Unlike Bennett & Hacker, Dennett allows *extended/attenuated intentional idioms* at the subpersonal level as heuristic design stances.',
    nuanceAndEdgeCases:
      'A classic exam trap: attributing the personal/subpersonal distinction to Bennett & Hacker alone, OR conflating Dennett’s view with Bennett & Hacker’s! Both warn against category confusion, *but* Dennett explicitly defends strategic subpersonal "as-if" intentionality ("the subsystem *guesses*"), whereas Bennett & Hacker condemn even extended subpersonal psychological talk as outright nonsense.',
    argueAndTeachPlaybook:
      'Draw a two-column contrast table: Both Dennett (1969) and B&H (2003) distinguish person vs. brain—but Dennett calls subpersonal intentionality a *legitimate explanatory tool* (if discharged mechanistically), while B&H call it a *mereological fallacy*.',
    researchFrontierGap:
      'In predictive processing and AI alignment, authors routinely say "cortical layer 2/3 predicts" or "the RL policy wants reward"—sparking ongoing debate over when subpersonal intentional shorthand clarifies vs. misleads.',
    linkedConceptIds: ['mereological-fallacy', 'homuncular-functionalism-dennett', 'criteria-vs-symptoms'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
    primarySource: 'Daniel C. Dennett, Content and Consciousness (Routledge, 1969), Ch. 4; Bennett, Dennett, Hacker & Searle (2007)',
    recallAnchor: 'Dennett (1969) invented personal/subpersonal—and allows heuristic subpersonal "guessing" unlike B&H.',
  },
  {
    id: 'homuncular-functionalism-dennett',
    name: 'Dennett’s Homuncular Functionalism Reply',
    tier: 'Intermediate',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: If you explain human vision by saying "a tiny smart person inside your brain watches a movie screen," that’s ridiculous—who watches the tiny person’s screen? Dennett’s clever fix: replace the one smart tiny person with a whole corporate bureaucracy of increasingly *stupider* specialists, until the bottom workers are just dumb on/off switches.',
    definition:
      'Daniel Dennett’s defense of subpersonal cognitive neuroscience (*Neuroscience and Philosophy*, 2007): attributing attenuated intentional/informational roles ("checks," "compares," "predicts") to brain subsystems is valid and indispensable provided each subpersonal "homunculus" is progressively decomposed into simpler, non-intelligent biochemical components—paying off the "intelligence loan."',
    intuitiveAnalogy:
      'How an automated factory "knows" when a bottle is defective: no single gear is smart, yet describing sub-modules as "inspecting," "sorting," and "rejecting" cleanly tracks their functional role until discharged into simple photocells and relays.',
    mechanism:
      '1. Take an intelligent personal-level capacity (e.g., binocular depth perception). 2. Take out a temporary "intelligence loan" by positing subpersonal subsystems that compute disparities or compare edge cues. 3. Repay the loan downward by replacing each homunculus with a committee of simpler, non-intentional neural circuits.',
    nuanceAndEdgeCases:
      'Bennett & Hacker’s fierce rebuttal: calling a thermostat or V1 neuron a "dumb homunculus that checks or believes" still confuses literal psychological concepts with metaphorical information-theoretic engineering—and threatens real empirical confusion (e.g., treating visual cortex as literally looking at an internal picture).',
    argueAndTeachPlaybook:
      'Always emphasize the phrase *"discharging the intelligence loan"*—that is the exact line separating Dennett’s benign homuncular functionalism from the vicious Cartesian Theater homunculus fallacy.',
    researchFrontierGap:
      'Modern mechanistic interpretability of Transformers directly practices homuncular functionalism—decomposing LLM capabilities into specialized "copy heads," "induction circuits," and "refusal directions" that act like dumb sub-homunculi.',
    linkedConceptIds: ['personal-vs-subpersonal-levels', 'mereological-fallacy', 'searle-biological-location-reply'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'Daniel C. Dennett, "Philosophy as Naive Anthropology" in Neuroscience and Philosophy (Columbia UP, 2007)',
    recallAnchor: 'Smart whole → committee of stupider homunculi → discharged at dumb biophysical switches.',
  },
  {
    id: 'searle-biological-location-reply',
    name: 'Searle’s Biological Location Reply to Bennett & Hacker',
    tier: 'Advanced',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: John Searle agrees with Bennett & Hacker on one point—we shouldn’t confuse brains with whole people—but he thinks B&H go way too far by claiming pain or consciousness cannot literally be *located inside* the brain. Just as digestion happens *in* the stomach even though a whole person eats, consciousness happens *in* the brain.',
    definition:
      'John Searle’s critique (*Neuroscience and Philosophy*, 2007) of Bennett & Hacker’s mereological prohibition: Searle accuses B&H of conflating the *agentive subject* of psychological predicates (the whole organism) with the *biological spatial locus* of mental phenomena (the brain), rooted in a residual Wittgensteinian verificationism/behaviorism that confuses behavioral *evidence* with mental *reality*.',
    intuitiveAnalogy:
      'A person digests lunch, not a stomach walking down the street—yet digestion literally occurs *inside* the stomach! Likewise, a person feels pain or consciousness, yet conscious states are real biological phenomena occurring *inside* the brain.',
    mechanism:
      '1. Distinguish *who* has the experience/acts (the whole person/organism) from *where* the conscious process occurs (inside thalamocortical neural networks). 2. Distinguish behavioral *criteria/evidence* (how observers detect pain) from *ontology* (first-person subjective pain felt inside the head/body). 3. Conclude neuroscience is right to locate consciousness in the brain, even while avoiding homuncular myths.',
    nuanceAndEdgeCases:
      'Bennett & Hacker reply that Searle’s stomach analogy actually proves *their* point: "digestion" is a physiological process of a stomach, whereas "thinking" and "feeling pain" are not local physiological operations of an organ—a brain in a vat without world-directed capacities cannot literally "believe" or "strive" in the same grammatical sense (though Searle maintains an isolated brain could still have qualitative conscious sensations).',
    argueAndTeachPlaybook:
      'Lay out the three-way debate cleanly: B&H (Wittgensteinian: whole person only, brain-ascription is nonsense); Dennett (Intentional Stance: brain subsystems have literal *attenuated* cognitive roles); Searle (Biological Naturalism: brain is the *locus* of consciousness, not a tiny perceiver).',
    researchFrontierGap:
      'Directly impacts neuroethics of brain organoids and *ex vivo* perfused pig brains (Vrselja et al., *Nature* 2019): can isolated neural tissue instantiate genuine consciousness without an embodied organism?',
    linkedConceptIds: ['mereological-fallacy', 'criteria-vs-symptoms', 'homuncular-functionalism-dennett'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-self-psychiatry'],
    primarySource: 'John R. Searle, "Putting Consciousness Back in the Brain" in Neuroscience and Philosophy (Columbia UP, 2007)',
    recallAnchor: 'Person is the subject, brain is the biological locus—like person eats, stomach digests.',
  },
  {
    id: 'bold-hemodynamic-proxy',
    name: 'BOLD fMRI Hemodynamic Proxy Limits (Logothetis)',
    tier: 'Intermediate',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: An fMRI scanner does NOT directly photograph neurons firing electrical spikes! It measures magnetic changes in local blood oxygen levels a few seconds *after* neurons work—meaning you are reading the brain’s plumbing and energy delivery bill, not the electrical messages themselves.',
    definition:
      'The biophysical constraint established by Ogawa (1990) and Nikos Logothetis et al. (*Nature*, 2001): Blood-Oxygenation-Level-Dependent (BOLD) fMRI measures slow (~4–6 second hemodynamic response) changes in deoxyhemoglobin driven predominantly by perisynaptic local field potentials (LFPs—incoming synaptic inputs and dendritic processing) rather than pyramidal neuronal spiking outputs.',
    intuitiveAnalogy:
      'Trying to figure out what an office team decided by measuring how many gallons of coffee and oxygen flow to their floor four minutes later: you detect metabolic workload (input traffic), not the exact sentences spoken (output spikes), and both intense excitatory debate and intense inhibitory suppression burn energy.',
    mechanism:
      '1. Synaptic neurotransmitter release/reuptake increases local metabolic demand. 2. Astrocyte-vascular signaling dilates arterioles, over-supplying oxygenated hemoglobin (washing out paramagnetic deoxyhemoglobin). 3. T2-star-weighted MRI registers higher signal—reflecting massed inputs/LFPs pooled over hundreds of thousands of neurons per voxel, blurred across seconds.',
    nuanceAndEdgeCases:
      'Two lethal consequences for naive fMRI reading: (1) *Excitation–inhibition ambiguity*: increased synaptic inhibition can elevate BOLD just like excitation; (2) *Draining-vein spatial displacement*: large pial veins can shift BOLD hotspots millimeters away from true neural tissue.',
    argueAndTeachPlaybook:
      'Cite Logothetis et al. (2001) simultaneous fMRI + intracortical microelectrode recordings in macaque V1: when spiking adapted away while LFP persisted, BOLD tracked the LFP!',
    researchFrontierGap:
      'Ultra-high-field 7T/9.4T laminar fMRI and VASO (cerebral blood volume) imaging aim to separate cortical input layers (layer 4) from output/feedback layers, partially overcoming coarse voxel-averaging.',
    linkedConceptIds: ['reverse-inference-fallacy', 'pure-insertion-subtraction', 'causal-perturbation-vs-decoding'],
    linkedSuiteIds: ['neuro-consciousness-agency'],
    primarySource: 'Nikos K. Logothetis et al., "Neurophysiological Investigation of the Basis of the fMRI Signal" (Nature, 2001)',
    recallAnchor: 'BOLD ≠ spikes: BOLD tracks slow blood-oxygen delivery driven mainly by synaptic LFPs.',
  },
  {
    id: 'pure-insertion-subtraction',
    name: 'Cognitive Subtraction & the Pure Insertion Assumption',
    tier: 'Advanced',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: To find the "face area" in fMRI, you subtract brain activity while viewing scrambled pixels from brain activity while viewing faces. That only isolates "face processing" if adding faces leaves everything else in the brain unchanged—which is often false because tasks interact non-linearly.',
    definition:
      'The classical Donders/Posner neuroimaging subtraction logic (Task [A + B] minus Control [A] = neural correlate of cognitive component B), which critically presupposes *Pure Insertion*: the assumption that inserting component B into a task neither alters how baseline component A operates nor triggers new interactive processes.',
    intuitiveAnalogy:
      'Weighing a backpack by weighing a hiker holding it minus the hiker alone—fine for static weight, but invalid if carrying the backpack changes the hiker’s posture, stride, and heart rate!',
    mechanism:
      '1. Contrast experimental condition E (assumed to recruit processes A+B) against baseline C (assumed to recruit A). 2. Compute voxelwise difference E − C. 3. If B interacts non-additively with A (e.g., adding semantic memory alters early visual attention or working-memory strategy), the subtraction map shows spurious activation or misses true shared substrates.',
    nuanceAndEdgeCases:
      'Even "resting-state" baseline subtraction is treacherous: default mode network (DMN) activity actively drops during external tasks, producing apparent "deactivations" that reflect baseline suppression rather than absence of computation.',
    argueAndTeachPlaybook:
      'Present Friston et al.’s (1996) solution: *factorial* and *parametric* designs (varying difficulty/load continuously across multiple levels) test for interaction terms instead of trusting single binary subtractions.',
    researchFrontierGap:
      'Naturalistic neuroimaging paradigms (continuous movie-watching, narrative listening) replace rigid subtraction blocks with encoding models, yet still require careful regressors to separate correlated sensory, semantic, and attentional features.',
    linkedConceptIds: ['bold-hemodynamic-proxy', 'reverse-inference-fallacy', 'mvpa-rsa-representational-geometry'],
    linkedSuiteIds: ['cogsci-architecture-concepts'],
    primarySource: 'Karl J. Friston et al., "The Trouble with Cognitive Subtraction" (NeuroImage, 1996)',
    recallAnchor: 'Task(A+B) − Control(A) = B fails whenever adding B changes how A runs.',
  },
  {
    id: 'causal-perturbation-vs-decoding',
    name: 'Causal Perturbation (TMS/Optogenetics) vs. Correlational Decoding',
    tier: 'Advanced',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: Just because an algorithm can decode what a driver is about to turn from dashboard vibration doesn’t mean the vibration *steers* the car. Likewise, decoding a word or choice from brain scans proves *information is present*, not that those neurons *causally drive* the behavior.',
    definition:
      'The methodological divide between *correlational/decoding inference* (fMRI, EEG, or single-unit classifiers showing that neural pattern N carries statistical mutual information about cognitive variable C) and *causal perturbation* (TMS "virtual lesions," DBS, optogenetics, chemogenetics, or focal lesions demonstrating that manipulating N alters C).',
    intuitiveAnalogy:
      'An engine’s exhaust smoke reliably predicts whether the driver pressed the gas pedal (high decoding accuracy!), yet plugging the tailpipe isn’t how acceleration normally works—and fanning the exhaust doesn’t move the car forward.',
    mechanism:
      '1. Decoding (forward/backward observational modeling) establishes *epistemic accessibility* (information about C is readable from N), vulnerable to epiphenomenal spillover and global arousal confounds. 2. Causal perturbation (intervening on N cleanly) tests *necessary* (loss-of-function) and *sufficient* (gain-of-function) causal contribution. 3. Best practice triangulates recording + loss + gain perturbations.',
    nuanceAndEdgeCases:
      'Even causal perturbation has traps: *off-target downstream diaschisis* (lesioning area A disrupts distant area B, causing B’s deficit—misleadingly blamed on A), *plasticity/compensation* masking necessity, and *unnatural synchrony* in optogenetic/TMS bursts.',
    argueAndTeachPlaybook:
      'Memorize the golden rule of neurophilosophy of measurement: "Decodability ≠ Causal Efficacy, and Necessity ≠ Sufficiency." Always check which direction an experiment actually licenses.',
    researchFrontierGap:
      'Closed-loop optogenetic–fMRI and causal representation learning combine patterned microstimulation with whole-brain readout to test sufficiency within naturalistic dynamics.',
    linkedConceptIds: ['ideal-interventionism-woodward', 'intervene-and-track-strategy', 'mvpa-rsa-representational-geometry'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'ai-foundation-interpretability'],
    primarySource: 'Adina L. Roskies (2008); John W. Krakauer et al., "Neuroscience Needs Behavior" (Neuron, 2017)',
    recallAnchor: 'Decoding proves information is readable; intervention tests whether it actually drives behavior.',
  },
  {
    id: 'mvpa-rsa-representational-geometry',
    name: 'MVPA Decoding & Representational Similarity Analysis (RSA)',
    tier: 'Expert',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: Early fMRI averaged voxels together like blurring a photo into one bright blob. Modern MVPA and RSA look at the fine-grained *pattern* across voxels—checking whether "dog" and "wolf" evoke more similar voxel patterns than "dog" and "toaster," letting scientists compare brain geometry directly against neural networks.',
    definition:
      'Multivariate Pattern Analysis (MVPA; Haxby et al. 2001) and Representational Similarity Analysis (RSA; Kriegeskorte et al. 2008): decoding and geometric methods analyzing distributed multi-voxel activity patterns via Representational Dissimilarity Matrices (RDMs) rather than univariate voxel-wise activation peaks.',
    intuitiveAnalogy:
      'Instead of asking which single pixel is brightest on a TV screen (univariate), comparing two images by measuring the geometric distance between whole pixel mosaics (RSA)—letting you match brain patterns against computational models.',
    mechanism:
      '1. Extract multi-voxel pattern vectors for stimuli S1...Sn in an ROI. 2. For MVPA, train a classifier to discriminate stimulus categories from held-out trials. 3. For RSA, compute pairwise pattern distances (e.g., correlation distance) into an RDM and correlate that neural RDM with RDMs predicted by behavioral similarity or deep neural networks.',
    nuanceAndEdgeCases:
      'Philosophical pitfalls remain sharp: (1) High MVPA accuracy can exploit subtle *confounds* (e.g., micro-eye movements, vascular drainage from neighboring areas, reaction-time differences) rather than genuine neural coding; (2) Ritchie, Kaplan & Klein (2019) warn that "what the decoder can read" is NOT automatically "what the brain actually reads out and uses for behavior."',
    argueAndTeachPlaybook:
      'Use Ritchie–Kaplan–Klein (2019) "Decoder’s Dictum" critique: a linear classifier outside the skull can exploit information that downstream biological neurons ignore or cannot access!',
    researchFrontierGap:
      'Evaluating whether similarity between deep neural network RDMs and human ventral-stream fMRI RDMs reveals genuine algorithmic isomorphism or merely shared low-level stimulus statistics (adversarial & out-of-distribution tests).',
    linkedConceptIds: ['causal-perturbation-vs-decoding', 'neural-state-space-kinematics', 'reverse-inference-fallacy'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'cogsci-computation-dynamics'],
    primarySource: 'Nikolaus Kriegeskorte et al. (Frontiers in Systems Neuroscience, 2008); J. B. Ritchie, D. M. Kaplan & C. Klein (Synthese, 2019)',
    recallAnchor: 'Patterns > blobs, yet linear decoder readout ≠ biological readout used by the brain.',
  },
  {
    id: 'meta-analytic-bayesian-priors',
    name: 'Bayesian Base Rates & Meta-Analytic Reverse Inference',
    tier: 'Expert',
    subfield: 'mereological-fallacy-measurement',
    plainEnglishIntro:
      'Start Here: Suppose 90% of people feeling romantic love light up brain area X—that still does NOT mean lighting up area X means someone is in love! If area X lights up for pain, hunger, math, and boredom too (high base rate), seeing area X active gives tiny odds of love.',
    definition:
      'Russell Poldrack’s (2006, 2011) Bayesian formalization of reverse inference using large-scale neuroimaging databases (BrainMap, Neurosynth): computing P(CognitiveProcess C | Activation A) via Bayes’ rule requires knowing not just forward sensitivity P(A | C), but also the baseline probability P(A | ¬C) across all non-C tasks and the prior P(C).',
    intuitiveAnalogy:
      'Medical testing for a rare disease: even if 95% of patients with Disease C test positive [P(+ | C) = 0.95], if 40% of healthy/other-illness people also test positive [P(+ | ¬C) = 0.40], a positive test raises disease odds only modestly—high false-alarm rate destroys diagnostic selectivity.',
    mechanism:
      'Bayes’ theorem: P(C | A) = [P(A | C) × P(C)] / [P(A | C) × P(C) + P(A | ¬C) × P(¬C)]. The Bayes Factor BF = P(A | C) / P(A | ¬C) measures true *selectivity*. Multi-region activation signatures (whole-brain decoding/meta-analytic maps) boost selectivity far better than single-ROI claims (e.g., "amygdala = fear" or "insula = disgust").',
    nuanceAndEdgeCases:
      'Even Neurosynth automated text-mining priors suffer from *literature bias* (studies only publish positive findings, inflating P(A | C) and distorting cognitive ontologies because "working memory" vs. "attention" labels overlap fuzzily in abstracts).',
    argueAndTeachPlaybook:
      'Walk students through a 30-second numeric Bayes check in class: set P(C)=0.5, P(A|C)=0.8, P(A|¬C)=0.6 → P(C|A) = 0.4 / (0.4 + 0.3) ≈ 0.57 (barely above coin flip!). Numbers make Poldrack unforgettable.',
    researchFrontierGap:
      'Building formal *cognitive ontologies* (Poldrack’s Cognitive Atlas) and multi-task foundation encoders so priors reflect real neural selectivity rather than historical paper-abstract keyword frequencies.',
    linkedConceptIds: ['reverse-inference-fallacy', 'bold-hemodynamic-proxy', 'phenomenal-vs-mechanistic-sketch'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'ai-ethics-fairness-opacity'],
    primarySource: 'Russell A. Poldrack, "Can Cognitive Processes Be Inferred from Neuroimaging Data?" (Trends in Cognitive Sciences, 2006) & Neuron (2011)',
    recallAnchor: 'Selectivity = P(A|C) / P(A|¬C); promiscuous brain hubs (insula, ACC, amygdala) crush naive reverse inference.',
  },
];
