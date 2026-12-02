import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Michael Scriven, "Truisms as the Grounds for Historical Explanations" (1959)',
  'Peter Railton, "Probability, Explanation, and Information" (Synthese 1981)',
  'Michael Strevens, Depth: An Account of Scientific Explanation (2008)',
  'Stephen Yablo, "Mental Causation" (Philosophical Review 1992)',
  'Michael Baumgartner & Alexander Gebharter, "Constitutive Relevance, Mutual Manipulability, and Fat-Handedness" (BJPS 2016)',
  'Philippe Huneman, "Topological Explanations and Robustness in Biological Sciences" (Synthese 2010) & Daniel Kostić (Philosophical Studies 2020)',
  'Robert W. Batterman, The Devil in the Details (2002) & A Middle Way (2021)',
  'Kareem Khalifa, Understanding, Explanation, and Scientific Knowledge (2017); Emily Sullivan (BJPS 2022); Juan Durán & Karin Pozzi (2021)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'covering-law-unification',
    name: 'Covering-Law, Statistical & Unificationist Explanation',
    summary:
      'Traces the rise and breakdown of Hempel and Oppenheim\'s Deductive-Nomological (DN) and Inductive-Statistical (IS) models—with Requirement of Maximal Specificity and classic symmetry/irrelevance counterexamples (Flagpole/Shadow, Barometer, Birth-Control Pills, Hexed Salt, Syphilis/Paresis)—through Wesley Salmon\'s Statistical Relevance (SR) and Causal-Mechanical (CM) mark-transmission, Phil Dowe\'s Conserved Quantity (CQ) theory, Philip Kitcher\'s stringency-constrained Unificationism, Peter Railton\'s Ideal Explanatory Text, Michael Strevens\' kairetic difference-making, and Bas van Fraassen\'s Erotetic Pragmatics.',
    coreTension:
      'Deductive Systematization vs. Causal Asymmetry & Relevance: Can explanation be analyzed via logical laws, global argument compression, or context-relative why-questions alone, or must explanatory asymmetry rest on physical causation and objective difference-making?',
    whyOftenOverlooked:
      'Students dismiss Hempel\'s DN model as an obsolete museum piece without realizing that its central traps—symmetric prediction-vs.-explanation confusion and causally inert correlates—reappear continuously in modern regression modeling and black-box machine learning.',
    researchFrontierAndGaps:
      '2024–2026 debates re-examine Strevens\' kairetic abstraction alongside foundation-model scaling laws, test whether global parameter compression mimics Kitcherian unification without causal grounding, and integrate van Fraassenian contrast-class negotiation into interactive human-AI explanation protocols.',
  },
  {
    id: 'causal-mechanistic',
    name: 'Interventionism, Mechanistic & Non-Causal Explanation',
    summary:
      'Examines James Woodward\'s surgical Ideal Interventions and Invariance, Yablo–Craver Proportionality, Judea Pearl\'s Structural Causal Models (SCMs) and do-Calculus vs. David Lewis\'s Counterfactuals and preemption/overdetermination puzzles, Machamer–Darden–Craver (MDC) mechanisms (entities, activities, productive continuity), Bechtel\'s dynamic mechanisms, Carl Craver\'s Mutual Manipulability vs. Baumgartner\'s fat-handedness critique, Rubenstein–Geiger Causal Abstraction, and non-causal explanations via Marc Lange\'s modal constraints (*Because Without Cause*), Huneman/Kostić topological network invariants, and Robert Batterman\'s Renormalization Group (RG) asymptotics.',
    coreTension:
      'Causal Manipulation vs. Constitutive & Non-Causal Constraint: When do surgical interventions and entity-activity mechanisms capture explanation, and when do part-whole constitution, mathematical/topological necessity, or multi-scale asymptotic universality outrank local causal trajectories?',
    whyOftenOverlooked:
      'Causal talk dominates introductory methodology, hiding the deep split between diachronic etiology and interlevel constitution (Baumgartner\'s fat-handedness) as well as genuine non-causal explanations in graph neuroscience and critical-point physics.',
    researchFrontierAndGaps:
      'Live 2024–2026 work adapts Pearl/Woodward Causal Abstraction (Geiger et al.) to verify transformer circuits under fat-handed activation patching, formalizes asymmetric topological difference-making in brain connectomics (Kostić), and resolves interlevel interventions in non-supervening temporal frameworks.',
  },
  {
    id: 'understanding-explainability',
    name: 'Scientific Understanding, Transparency & Explainability Theory',
    summary:
      'Investigates what turns scientific or algorithmic outputs into genuine human understanding: Henk de Regt\'s contextual skill-and-intelligibility theory (rejecting mandatory visualization), Kareem Khalifa\'s factive explanationism vs. Catherine Elgin\'s non-factive *True Enough* felicitous falsehoods and Daniel Wilkenfeld\'s representational manipulability, Paul Humphreys\' essential epistemic opacity, Kathleen Creel\'s Functional/Structural/Run computational transparency, David Marr\'s three levels under deep learning, Emily Sullivan\'s link uncertainty, Durán & Pozzi\'s computational reliabilism, and depth-vs.-intelligibility trade-offs across scales.',
    coreTension:
      'Cognitive Intelligibility & Epistemic Security vs. Scale & Essential Opacity: As computational simulations and deep networks outstrip human step-by-step surveyability, can calibrated idealizations, Creelian multi-axis audits, and reliabilist validation preserve genuine understanding—or do surrogates create illusions of grasp?',
    whyOftenOverlooked:
      'AI engineers conflate open-source code release or readable post-hoc heatmaps with scientific understanding, overlooking Humphreys\' speed/complexity barrier, Creel\'s Run-level opacity, and Sullivan\'s warning that transparent internal rules can still ride spurious world proxies.',
    researchFrontierAndGaps:
      '2024–2026 research tackles second-order epistemic opacity when LLMs auto-label Sparse Autoencoder latents, asks whether AlphaFold-style predictive engines furnish de Regt intelligibility without mechanistic kinetics, and develops multi-scale causal-abstraction standards bridging Marr\'s levels.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Requirement of Maximal Specificity (RMS)',
    transliteration: 'Narrowest Known Relevant Reference Class in K',
    tradition: 'Inductive-Statistical Explanation (Hempel)',
    meaning:
      'Hempel\'s rule mandating that an IS explanation must use the most specific reference class known in the explainer\'s total evidence K that alters the statistical probability of the explanandum.',
    source: 'Carl G. Hempel, Aspects of Scientific Explanation (1965)',
    contrastTerm: 'Objectively Homogeneous Reference Class (Salmon)',
    teachingCue: 'Hempel relativizes reference classes to human knowledge K; Salmon seeks objective physical homogeneity independent of ignorance.',
  },
  {
    term: 'Screening Off',
    transliteration: 'Conditional Probabilistic Independence P(B | A & C) = P(B | C)',
    tradition: 'Probabilistic Causality & SR Model (Reichenbach, Salmon)',
    meaning:
      'Condition C screens off A from B when conditioning on C makes A statistically irrelevant to B, diagnosing A as either a common-cause symptom or superseded indirect correlate.',
    source: 'Hans Reichenbach (1956); Wesley Salmon (1971)',
    contrastTerm: 'Direct Statistical/Causal Relevance',
    teachingCue: 'Once you know air pressure dropped, watching the barometer needle tells you nothing extra about the coming storm.',
  },
  {
    term: 'Causal Process vs. Pseudo-Process',
    transliteration: 'Mark-Transmitting World-Line vs. Moving Shadow/Spot',
    tradition: 'Causal-Mechanical Theory (Salmon)',
    meaning:
      'A causal process can transmit a local physical modification (a mark) persistently along its spacetime trajectory, whereas a pseudo-process (like a sweeping lighthouse beam spot) cannot.',
    source: 'Wesley Salmon, Scientific Explanation and the Causal Structure of the World (1984)',
    contrastTerm: 'Conserved Quantity World-Line (Dowe)',
    teachingCue: 'Put red cellophane over part of a wall: the passing spotlight turns red *only there* and returns white—proving the spot is a pseudo-process.',
  },
  {
    term: 'Conserved Quantity (CQ)',
    transliteration: 'World-Line Carrying Energy, Momentum, or Charge',
    tradition: 'Physical Causation (Phil Dowe)',
    meaning:
      'Dowe\'s counterfactual-free replacement for mark transmission: a causal process is a world-line possessing a physical conserved quantity, and a causal interaction is an intersection exchanging conserved quantities.',
    source: 'Phil Dowe, Physical Causation (2000)',
    contrastTerm: 'Counterfactual Mark Transmission',
    teachingCue: 'No mysterious "would persist if marked"—just actual physics world-lines trading energy or momentum.',
  },
  {
    term: 'Stringency (Unificationism)',
    transliteration: 'Tight Schematic Constraints on Deductive Patterns',
    tradition: 'Explanatory Unification (Kitcher)',
    meaning:
      'Structural restrictions on dummy-letter substitutions and logical derivation steps inside an explanatory pattern so trivial catch-all templates cannot unify everything vacuously.',
    source: 'Philip Kitcher, "Explanatory Unification" (1981)',
    contrastTerm: 'Promiscuous / Vacuous Pattern',
    teachingCue: 'Without stringency, "God willed X; therefore X" unifies the entire universe in one lazy pattern.',
  },
  {
    term: 'Contrast Class',
    transliteration: 'Set X = {P_1, ..., P_k, ...} of Incompatible Alternatives',
    tradition: 'Erotetic Pragmatics (van Fraassen)',
    meaning:
      'The contextually determined set of foils against which the true topic P_k is being contrasted in a why-question ("Why P_k rather than Q?").',
    source: 'Bas C. van Fraassen, The Scientific Image (1980)',
    contrastTerm: 'Non-Contrastive Absolute Explanandum',
    teachingCue: 'Willie Sutton robbed banks *rather than* post offices (money), not *rather than* working honestly (upbringing).',
  },
  {
    term: 'Ideal Explanatory Text',
    transliteration: 'Complete Nomic-Causal Derivation (Railton)',
    tradition: 'Deductive-Nomological-Probabilistic (DNP) Model',
    meaning:
      'The complete objective blueprint of laws, initial conditions, and probabilistic chances leading to an event—of which human explanations communicate selective illuminating excerpts.',
    source: 'Peter Railton, "Probability, Explanation, and Information" (1981)',
    contrastTerm: 'Pragmatic Explanatory Information',
    teachingCue: 'We never recite the encyclopedic Ideal Text; we point to the illuminating slice needed to answer the question.',
  },
  {
    term: 'Kairetic Abstraction',
    transliteration: 'Greek kairos ("crucial/decisive") Difference-Making',
    tradition: 'Causal Depth Theory (Michael Strevens)',
    meaning:
      'Strevens\' method of stripping away irrelevant concrete micro-details from a causal model until further abstraction breaks the entailment of the target phenomenon.',
    source: 'Michael Strevens, Depth (2008)',
    contrastTerm: 'Full Micro-Causal Light-Cone Trace',
    teachingCue: 'Keep only what makes a difference—discard whether the brick hit the window painted red or blue.',
  },
  {
    term: 'do-Calculus & Graph Surgery',
    transliteration: 'P(Y | do(X = x)) via DAG Mutilation',
    tradition: 'Structural Causal Models (Judea Pearl)',
    meaning:
      'Formal operations on directed acyclic graphs that replace variable X\'s structural equation with constant x, severing incoming arrows to compute interventional effects from observational graphs.',
    source: 'Judea Pearl, Causality (2009)',
    contrastTerm: 'Passive Bayesian Conditioning P(Y | X = x)',
    teachingCue: 'Seeing (`| X`) watches nature; doing (`| do(X)`) cuts X\'s upstream wires and sets the dial yourself.',
  },
  {
    term: 'Late Preemption & Overdetermination',
    transliteration: 'Backup-Cause Puzzles for Counterfactuals',
    tradition: 'Metaphysics of Causation (David Lewis)',
    meaning:
      'Cases where Suzy\'s rock shatters a bottle milliseconds before Billy\'s arrives (late preemption) or two bullets strike simultaneously (overdetermination), breaking naive "but-for" counterfactual dependence.',
    source: 'David Lewis, "Causation as Influence" (2000)',
    contrastTerm: 'Simple Counterfactual Dependence',
    teachingCue: 'Backup throws destroy simple "had Suzy not thrown" tests—forcing Lewis toward timing/manner *influence*.',
  },
  {
    term: 'Proportionality',
    transliteration: 'Goldilocks Causal Grain (Yablo / Craver / Woodward)',
    tradition: 'Interventionist & Mechanistic Causation',
    meaning:
      'The requirement that a cited cause match its effect\'s counterfactual grain: neither overly specific with irrelevant detail ("scarlet" when "red" suffices) nor overly broad ("colored").',
    source: 'Stephen Yablo (1992); Carl Craver (2007)',
    contrastTerm: 'Under-Generalization / Over-Generalization',
    teachingCue: 'Sophie the pigeon pecks at red, not scarlet—proportionality picks the exact right abstraction level.',
  },
  {
    term: 'Mechanism Sketch vs. Schema',
    transliteration: 'Black-Box Filler Model vs. Verified Abstract Mechanism',
    tradition: 'New Mechanist Philosophy (MDC)',
    meaning:
      'A sketch leaves gaps filled by placeholder terms ("somehow activates"), whereas a schema provides a validated abstract blueprint of entities, activities, and productive continuity.',
    source: 'Machamer, Darden & Craver (2000)',
    contrastTerm: 'Full Mechanistic Instantiation',
    teachingCue: '"Somehow modulates mood" is a sketch; tracing serotonin reuptake transport kinetics is a schema.',
  },
  {
    term: 'Fat-Handedness Objection',
    transliteration: 'Co-Altering Supervenient Realizers Under Intervention',
    tradition: 'Critique of Interlevel Mutual Manipulability (Baumgartner)',
    meaning:
      'The objection that because higher-level system behavior S supervenes on lower-level parts X, any top-down intervention on S unavoidably wiggles X\'s physical base simultaneously, violating Woodwardian surgical independence.',
    source: 'Michael Baumgartner & Alexander Gebharter (2016)',
    contrastTerm: 'Surgical Single-Variable Ideal Intervention',
    teachingCue: 'You cannot pull a puppet\'s whole dance upward without simultaneously tugging its individual strings.',
  },
  {
    term: 'Modal Constraint Hierarchy',
    transliteration: 'Mathematical & Symmetry Necessity > Contingent Force Laws',
    tradition: 'Non-Causal Explanation (Marc Lange)',
    meaning:
      'Lange\'s principle that distinctively mathematical and symmetry explanations operate by invoking constraints that hold with stronger modal necessity than ordinary contingent causal laws.',
    source: 'Marc Lange, Because Without Cause (2017)',
    contrastTerm: 'Contingent Causal Etiology',
    teachingCue: '23 strawberries won\'t split by 3 even if you swap Earth\'s gravity for alien physics.',
  },
  {
    term: 'Renormalization Group (RG) Universality',
    transliteration: 'Coarse-Grained Fixed-Point Convergence Across Micro-Substrates',
    tradition: 'Asymptotic Physics Philosophy (Batterman)',
    meaning:
      'The phenomenon in which wildly different materials (water, magnets, alloys) share identical critical exponents near phase transitions because RG coarse-graining washes out micro-details toward shared fixed points.',
    source: 'Robert W. Batterman, The Devil in the Details (2002)',
    contrastTerm: 'Micro-Causal Reductionism',
    teachingCue: 'RG is a mathematical eraser that deletes irrelevant molecular quirks so universal macro-geometry stands out.',
  },
  {
    term: 'Causal Abstraction',
    transliteration: 'Interchange-Intervention Commutation Across Levels',
    tradition: 'Formal Multi-Scale Causality & AI Interpretability (Rubenstein, Geiger)',
    meaning:
      'A formal relation holding when high-level causal variables map onto low-level subspaces such that intervening on the macro-variable commutes identically with intervening on the aligned micro-subspace.',
    source: 'Rubenstein et al. (2017); Geiger et al. (2021, 2024)',
    contrastTerm: 'Unverified Post-Hoc Heuristic Alignment',
    teachingCue: 'If flipping "carry-bit = 1" in the math flowchart shifts outputs identically to patching Subspace Z in the transformer, Z implements carry-bit.',
  },
  {
    term: 'Felicitous Falsehood & Exemplification',
    transliteration: 'Calibrated Distortion That Spotlights Real Structure',
    tradition: 'Non-Factive Epistemology (Catherine Elgin)',
    meaning:
      'An idealized assumption (like zero-volume gas particles or straight subway lines) that is literally false yet advances scientific understanding by exemplifying genuine patterns cleanly.',
    source: 'Catherine Z. Elgin, True Enough (2017)',
    contrastTerm: 'Strict Epistemic Factivism',
    teachingCue: 'A metro map lies about street curvature so you can actually navigate the network.',
  },
  {
    term: 'Link Uncertainty',
    transliteration: 'Missing Empirical Bridge From Model Cue to Target World',
    tradition: 'Epistemology of Machine Learning (Emily Sullivan)',
    meaning:
      'The epistemic gap present whenever we lack independent empirical evidence establishing that the predictive features used by an ML model track genuine causal factors in the target domain.',
    source: 'Emily Sullivan, "Understanding from Machine Learning Models" (BJPS 2022)',
    contrastTerm: 'Implementation / Model Opacity',
    teachingCue: 'Clear model internals + spurious hospital watermark = zero opacity, severe link uncertainty.',
  },
  {
    term: 'Computational Reliabilism',
    transliteration: 'Epistemic Warrant via Verified Process Reliability Under Opacity',
    tradition: 'Epistemology of Black-Box AI (Durán & Pozzi)',
    meaning:
      'The thesis that justified belief in outputs of essentially opaque algorithms rests on independent reliability indicators—verification/validation, robustness testing, and external empirical corroboration—rather than full step-by-step transparency.',
    source: 'Juan M. Durán & Karin R. Pozzi (2021)',
    contrastTerm: 'Step-by-Step Internalist Surveyability',
    teachingCue: 'Doctors trust MRI scans via rigorous calibration and clinical trials without tracing every nuclear spin matrix by hand.',
  },
  {
    term: 'Functional, Structural & Run Transparency',
    transliteration: 'Creel\'s Tripartite Taxonomy of Computational Access',
    tradition: 'Philosophy of Computational Systems (Kathleen Creel)',
    meaning:
      'Three independent axes of computational transparency: knowing *what* algorithm runs (Functional), *how* code/architecture realizes it (Structural), and *what happened* in one concrete execution (Run).',
    source: 'Kathleen A. Creel, "Transparency in Complex Computational Systems" (2020)',
    contrastTerm: 'Monolithic "Black Box vs. Glass Box" Binary',
    teachingCue: 'Open-sourcing training code gives Functional access without giving Structural clarity on learned weights or Run clarity on yesterday\'s crash.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // --- SUBFIELD 1: covering-law-unification (8 added concepts -> total 12) ---
  {
    id: 'nomic-expectability-adequacy',
    name: 'Nomic Expectability & Hempel–Oppenheim Conditions (R1–R4)',
    tier: 'Basic',
    subfield: 'covering-law-unification',
    plainEnglishIntro:
      'Hempel\'s guiding motto was simple: you explain a surprising fact by showing that, given nature\'s laws and prior conditions, anyone knowing them would have *expected* it to occur.',
    definition:
      'Nomic expectability is the Hempelian ideal that scientific explanation reveals a phenomenon as expectable under general laws, operationalized in DN through logical adequacy (R1 entailment, R2 essential law, R3 empirical content) and empirical adequacy (R4 truth of explanans).',
    intuitiveAnalogy:
      'Like turning a magic trick into mundane mechanics: once you see the hidden pulley law plus where the weights hung, the levitation becomes completely predictable.',
    mechanism:
      'Condition R1 blocks sloppy non-sequiturs; R2 bars smuggling useless decorative laws alongside a deduction that didn\'t need them; R3 guarantees testability against experience; R4 separates true explanations from merely *potential* explanations built on false hypotheses (like phlogiston chemistry).',
    nuanceAndEdgeCases:
      'Nomic expectability forces Hempel into the *explanation-prediction symmetry thesis* (every adequate explanation could in principle have served as a prediction, and vice versa)—which breaks doubly against low-probability explanations (paresis) and effect-to-cause predictions (barometers).',
    argueAndTeachPlaybook:
      'Walk students through R1–R4 using one silly violation for each condition so they memorize *why* every single clause was engineered before seeing why all four together still fail.',
    researchFrontierGap:
      'Modern AI interpretability revisits nomic expectability when asking whether predicting next tokens accurately across trillions of contexts constitutes explanatory grasp or mere empirical compression.',
    linkedConceptIds: ['dn-covering-law-model', 'dn-asymmetry-irrelevance-counterexamples'],
    linkedSuiteIds: ['science-methods-realism'],
    primarySource: 'Carl G. Hempel & Paul Oppenheim (1948)',
    recallAnchor: 'R1 Logic | R2 Essential Law | R3 Empirical | R4 True => Nomic Expectability.',
  },
  {
    id: 'syphilis-paresis-low-probability',
    name: 'Syphilis–Paresis & The Failure of High-Probability Explanations',
    tier: 'Intermediate',
    subfield: 'covering-law-unification',
    plainEnglishIntro:
      'Only people with untreated latent syphilis ever develop general paresis, yet only about 25% of them do. That single medical fact shattered Hempel\'s statistical explanation model.',
    definition:
      'Michael Scriven\'s (1959) and Wesley Salmon\'s (1971) counterexample demonstrating that an event with low conditional probability (`P(Paresis | Untreated Syphilis) ~ 0.25`) can still be genuinely explained by citing its unique causal antecedent—refuting Hempel\'s IS high-probability demand.',
    intuitiveAnalogy:
      'If playing Russian roulette with one bullet gives only a 1/6 probability of death, nobody says "Since 1/6 < 0.5, the gun didn\'t explain why the player died!"',
    mechanism:
      'Under Hempel\'s IS model, an inductive argument must confer probability close to 1. Because paresis occurs in only ~25% of untreated syphilis cases, Hempel had to bite the bullet and declare paresis *inexplicable*—even though medical science knows *exactly* why Jones got paresis (untreated syphilis raises probability from 0 to 0.25!).',
    nuanceAndEdgeCases:
      'Salmon noted the deeper lesson: what matters is *comparison across causal alternatives* (`P(E | C) > P(E | ~C)`), not exceeding an arbitrary 0.5 or 0.9 bar. Hempel later grudgingly admitted some low-probability insights while struggling to reconcile them with inductive inference.',
    argueAndTeachPlaybook:
      'Use Russian roulette or rare radiation-induced cancer right after syphilis/paresis—learners immediately feel why "raises probability from 0 to 0.25" explains far better than "exceeds 0.5."',
    researchFrontierGap:
      'Rare-event attribution in clinical AI and extreme-weather attribution science (e.g., anthropogenic warming increasing a heatwave\'s probability from 1% to 15%) directly formalize Salmonian probability-difference explanations.',
    linkedConceptIds: ['is-maximal-specificity', 'salmon-statistical-relevance'],
    linkedSuiteIds: ['xai-epistemology-philosophy'],
    primarySource: 'Michael Scriven (1959); Wesley Salmon (1971)',
    recallAnchor: 'Paresis (~25% given syphilis) kills IS high-probability rule: relevance beats >0.5 threshold.',
  },
  {
    id: 'salmon-statistical-relevance',
    name: 'Salmon\'s Statistical Relevance (SR) & Homogeneous Partitions',
    tier: 'Intermediate',
    subfield: 'covering-law-unification',
    plainEnglishIntro:
      'Wesley Salmon abandoned the idea that explanations are logical arguments altogether: instead, explaining an event means sorting it into the cleanest, bias-free statistical bin where every irrelevant clue has been screened off.',
    definition:
      'Salmon\'s (1971) model defining an explanation of event E in population A as an assembly of all and only the *statistically relevant* partitions (`P(E | A & C_i) != P(E | A)`) down to *objectively homogeneous* reference cells, paired with the resulting conditional probabilities.',
    intuitiveAnalogy:
      'Sorting apples by weight and orchard soil until further dividing by crate color stops changing the probability of bruising: crate color is *screened off*; orchard soil stays in the explanation.',
    mechanism:
      'SR solves three Hempelian failures at once: (1) John Jones\'s birth-control pills are *screened off* by male biology (`P(Preg | Male & Pills) = P(Preg | Male) = 0`), purging irrelevant truths; (2) Low-probability paresis succeeds because syphilis shifts probability from 0 to 0.25; (3) Epistemic relativity vanishes because homogeneity is objective.',
    nuanceAndEdgeCases:
      'Yet SR alone stumbled on *causal asymmetry*! Falling atmospheric pressure doesn\'t screen off every barometer nuance if they correlate symmetrically—or worse, a perfect barometer reading might track storms statistically without causing them unless temporal/causal order is added. That drove Salmon in 1984 to his Causal-Mechanical theory.',
    argueAndTeachPlaybook:
      'Show the clean historical pivot: SR fixed *irrelevance* and *low probability*, yet needed physical *mark transmission* (CM) to lock down *causal direction*.',
    researchFrontierGap:
      'Fairness and causal-discovery algorithms in ML face an SR-style challenge when conditioning on proxy covariates fails to yield homogeneous risk partitions across intersecting subgroups.',
    linkedConceptIds: ['syphilis-paresis-low-probability', 'causal-mechanical-mark-transmission', 'dn-asymmetry-irrelevance-counterexamples'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity'],
    primarySource: 'Wesley C. Salmon, Statistical Explanation and Statistical Relevance (1971)',
    recallAnchor: 'SR = Objective homogeneous partition + all statistically relevant factors (screening off junk).',
  },
  {
    id: 'causal-mechanical-mark-transmission',
    name: 'Salmon\'s Causal-Mechanical (CM) Model & Mark Transmission',
    tier: 'Advanced',
    subfield: 'covering-law-unification',
    plainEnglishIntro:
      'Realizing statistics alone cannot tell cause from shadow, Salmon grounded explanation in *physical plumbing*: continuous causal threads that carry scratches or marks through spacetime and bump into one another at intersections.',
    definition:
      'Salmon\'s (1984) ontic theory holding that explaining an event means situating it inside the objective *causal nexus* of intersecting *causal processes* (spatiotemporal processes capable of transmitting a persistent structural mark) and *causal interactions* (forks/intersections modifying processes mutually).',
    intuitiveAnalogy:
      'Two billiard balls colliding (genuine causal interaction where chalk marks stay on each ball afterward) vs. two shadows crossing on a floor (pseudo-processes that pass right through without carrying marks forward).',
    mechanism:
      'Salmon builds on Hans Reichenbach\'s *principle of the common cause* (conjunctive forks explaining improbable coincidences) and *mark transmission*: a process P is causal if introducing a local modification (a "mark") at point A persists down P\'s world-line without repeated re-intervention. Explanations trace *etiological* chains leading into E and *constitutive* internal mechanisms.',
    nuanceAndEdgeCases:
      'Kitcher (1989) exposed a fatal circularity: "capable of transmitting a mark" hides a counterfactual ("had I marked it, the mark *would* have persisted")—violating Salmon\'s empiricist ban on primitive counterfactuals! Also, CM struggles with *omissions/absences* (not watering a plant kills it, yet no physical mark travels from non-water to wilting).',
    argueAndTeachPlaybook:
      'Draw a sweeping spotlight beam on a dome wall: faster-than-light spots aren\'t magic because no mark stays on the spot—immediately locking in *causal vs. pseudo-process*.',
    researchFrontierGap:
      'Contemporary causal philosophy uses absences/omissions ("double prevention") to ask whether Salmon/Dowe physical-transfer theories must yield to Woodwardian difference-making.',
    linkedConceptIds: ['salmon-statistical-relevance', 'dowe-conserved-quantity', 'woodward-interventionism'],
    linkedSuiteIds: ['science-methods-realism'],
    primarySource: 'Wesley C. Salmon, Scientific Explanation and the Causal Structure of the World (1984)',
    recallAnchor: 'CM = Causal processes (transmit marks) + Interactions (conjunctive forks) in spacetime.',
  },
  {
    id: 'dowe-conserved-quantity',
    name: 'Dowe\'s Conserved Quantity (CQ) Theory of Physical Causation',
    tier: 'Advanced',
    subfield: 'covering-law-unification',
    plainEnglishIntro:
      'To rescue Salmon\'s physical-process theory from sneaky counterfactuals, Phil Dowe stripped out "mark transmission" completely and defined causation using hard physics: world-lines carrying conserved energy, momentum, or charge.',
    definition:
      'Phil Dowe\'s (2000) physical theory of causation: (CQ1) a *causal process* is the world-line of an object that possesses a conserved quantity; (CQ2) a *causal interaction* is an intersection of world-lines that involves exchange of a conserved quantity.',
    intuitiveAnalogy:
      'Forget hypothetical chalk scratches on billiard balls—just track real kinetic energy and momentum conserved across the collision!',
    mechanism:
      'By replacing "would transmit a mark" with *actual* possession/exchange of conserved quantities (mass-energy, linear/angular momentum, electric charge), Dowe eliminates counterfactual dependence and cleanly classifies moving shadows or closing scissor intersection points as non-causal pseudo-processes (no world-line carries conserved momentum along the shadow\'s path).',
    nuanceAndEdgeCases:
      'Two deep difficulties challenge CQ: (1) *Relevance problem*—a baseball carries conserved momentum *and* a tiny sticker, yet CQ must explain why the ball\'s momentum—not its sticker color—explains the shattered window; (2) *Omissions & Special Sciences*—how does conserved-quantity exchange capture "missing insulin caused diabetic shock" or macroeconomic inflation?',
    argueAndTeachPlaybook:
      'Praise CQ\'s purity in fundamental physics, then test it on *causation by omission* ("forgetting to turn off the stove burned the toast") to show why biology, law, and AI turn to Woodward/Pearl.',
    researchFrontierGap:
      'Physics-informed neural networks (PINNs) embed conservation-law priors directly into loss functions, prompting philosophical study of when conserved-quantity inductive biases improve causal generalization.',
    linkedConceptIds: ['causal-mechanical-mark-transmission', 'woodward-interventionism'],
    linkedSuiteIds: ['science-methods-realism'],
    primarySource: 'Phil Dowe, Physical Causation (2000)',
    recallAnchor: 'Dowe CQ = Actual world-lines carrying & exchanging conserved quantities (no counterfactual marks).',
  },
  {
    id: 'kitcher-unificationism-stringency',
    name: 'Kitcher\'s Unificationism, Explanatory Store & Stringency',
    tier: 'Intermediate',
    subfield: 'covering-law-unification',
    plainEnglishIntro:
      'Instead of tracing physical bumps one by one, Philip Kitcher asks: which overall theory explains the *most* phenomena in nature using the *fewest* independent explanatory recipes?',
    definition:
      'Philip Kitcher\'s (1981, 1989) epistemic-top-down theory holding that scientific explanation consists in deriving the maximum number of conclusions from our accepted belief store K using the smallest, most *stringent* set of deductive argument patterns (the explanatory store E(K)).',
    intuitiveAnalogy:
      'Before Newton, you needed separate rulebooks for falling apples, ocean tides, comets, and Mars\'s orbit. Newton compressed all four into one stringent schema (`F = G m1 m2 / r^2` + `F = ma`)—massive unification!',
    mechanism:
      'An argument pattern comprises a schematic sentence sequence, filling instructions for dummy letters, and a classification of inferential steps. *Stringency* blocks cheating (you can\'t write "Anything happens; therefore P" to get pattern count = 1). Remarkably, Kitcher claims causal asymmetries themselves fall out of global unification (e.g., flagpole-to-shadow belongs to a unified optical-projection pattern spanning all objects, whereas shadow-to-pole would fracture into ad hoc shapes).',
    nuanceAndEdgeCases:
      'Critics (Salmon, Woodward, Barnes) hit back hard: in time-symmetric deterministic mechanics, backward retrodictions can match forward predictions in pattern count and stringency; and locally, knowing one unified pattern can still fail to isolate which concrete intervention changes an outcome.',
    argueAndTeachPlaybook:
      'Use Kitcher vs. Salmon as the great *Top-Down vs. Bottom-Up* showdown of 1980s philosophy of science (echoed by Salmon\'s own 1989 plea for peaceful coexistence!).',
    researchFrontierGap:
      '2024–2026 machine learning debates ask whether scaling laws and grokking/compression inside transformers mirror Kitcherian pattern unification over brute memorization.',
    linkedConceptIds: ['dn-covering-law-model', 'salmon-statistical-relevance', 'erotetic-pragmatics-van-fraassen'],
    linkedSuiteIds: ['science-methods-realism', 'ai-foundation-interpretability'],
    primarySource: 'Philip Kitcher, "Explanatory Unification" (1981) & (1989)',
    recallAnchor: 'Kitcher: Max derivations + Min stringent deductive patterns in store E(K).',
  },
  {
    id: 'railton-ideal-explanatory-text',
    name: 'Railton\'s Deductive-Nomological-Probabilistic (DNP) Model & Ideal Text',
    tier: 'Advanced',
    subfield: 'covering-law-unification',
    plainEnglishIntro:
      'Real human explanations are short, selective sketches—never full cosmic derivations. Peter Railton bridged that gap by separating the full objective *Ideal Explanatory Text* out in nature from the helpful *explanatory slices* humans actually share.',
    definition:
      'Peter Railton\'s (1981) causal-probabilistic account pairing (1) a DNP derivation of single-case chance/outcome from laws, antecedent conditions, and causal mechanisms (allowing low probabilities!) with (2) the distinction between the complete *ideal explanatory text* and context-selected *explanatory information*.',
    intuitiveAnalogy:
      'The complete architectural blueprint + physics simulation of a bridge collapse is the *ideal text*; telling a jury "a rusted gusset plate buckled under overload" gives illuminating *explanatory information* pointing into that blueprint.',
    mechanism:
      'Railton rescues probabilistic explanation from Hempel\'s IS trap: even if a radioactive nucleus has only a `0.001` decay chance per second, the DNP derivation derives *that true single-case propensity* deductively and adds the empirical addendum that the decay occurred—making low-probability indeterministic outcomes genuinely explainable.',
    nuanceAndEdgeCases:
      'Railton\'s ideal text handles completeness elegantly, yet critics like Strevens and Batterman warn that an exhaustive micro-physical ideal text can hide macro-level *difference-makers* and *universalities* unless paired with abstraction rules.',
    argueAndTeachPlaybook:
      'Use Railton whenever someone asks: "If causal chains trace back to the Big Bang, doesn\'t every explanation have to be infinitely long?" No—human explanations transmit *illuminating slices* of the ideal text.',
    researchFrontierGap:
      'In XAI, Railton\'s Ideal-Text vs. Explanatory-Information split mirrors the divide between full raw computation logs (unsurveyable) and user-targeted contrastive summaries.',
    linkedConceptIds: ['dn-covering-law-model', 'syphilis-paresis-low-probability', 'strevens-kairetic-difference-making'],
    linkedSuiteIds: ['xai-epistemology-philosophy'],
    primarySource: 'Peter Railton, "Probability, Explanation, and Information" (1981)',
    recallAnchor: 'Railton DNP = Objective Ideal Text (even low-prob chances) vs. partial Explanatory Information.',
  },
  {
    id: 'strevens-kairetic-difference-making',
    name: 'Strevens\' Kairetic Account of Causal Difference-Making',
    tier: 'Expert',
    subfield: 'covering-law-unification',
    plainEnglishIntro:
      'Why do we explain a broken window by citing the baseball\'s speed rather than the exact quantum state of every nitrogen molecule in the air? Michael Strevens\' *kairetic* account gives an exact algorithm for deleting irrelevant detail.',
    definition:
      'Michael Strevens\' (2008) hybrid causal-entailment theory defining an explanatory kernel via *kairetic abstraction*: construct a veridical causal model entailing E, then progressively replace concrete micro-conditions with maximally abstract properties until further weakening breaks entailment.',
    intuitiveAnalogy:
      'Like sculpting stone by chipping away everything that doesn\'t affect the statue\'s pose: whether the baseball was signed by Babe Ruth or painted green makes zero difference to breaking glass, so kairetic abstraction carves those details away.',
    mechanism:
      'Strevens synthesizes Salmon\'s causal realism with Kitcher/Railton\'s deductive rigor: a causal model consists of physical laws and conditions arranged as a causal entailment. By demanding *cohesion* (no disjunctive gerrymandering) and maximal abstraction, the kairetic criterion isolates true *difference-makers*—explaining why high-level macro-properties (temperature, selection pressure) often carry greater explanatory *depth* than raw particle micro-states.',
    nuanceAndEdgeCases:
      'Strevens struggles slightly with non-causal mathematical or RG universality explanations where Batterman insists continuum limits aren\'t mere causal abstractions, and with *causal preemption* cases where backup throws complicate simple causal entailment.',
    argueAndTeachPlaybook:
      'Compare Strevens directly with Yablo–Craver proportionality: both seek the Goldilocks level of causal abstraction, one via *kairetic entailment stripping*, the other via *interventional counterfactual matching*.',
    researchFrontierGap:
      '2024–2026 mechanistic interpretability draws implicitly on kairetic abstraction when pruning transformer circuits down to minimal faithful subgraphs that preserve task entailment.',
    linkedConceptIds: ['railton-ideal-explanatory-text', 'yablo-craver-proportionality', 'explanatory-depth-vs-intelligibility'],
    linkedSuiteIds: ['ai-foundation-interpretability'],
    primarySource: 'Michael Strevens, Depth: An Account of Scientific Explanation (2008)',
    recallAnchor: 'Strevens Kairetic = Causal entailment + strip non-difference-makers to maximal cohesive abstraction.',
  },

  // --- SUBFIELD 2: causal-mechanistic (8 added concepts -> total 12) ---
  {
    id: 'lewis-counterfactual-preemption',
    name: 'Lewisian Counterfactuals, Preemption & Causation as Influence',
    tier: 'Intermediate',
    subfield: 'causal-mechanistic',
    plainEnglishIntro:
      'David Lewis defined "C caused E" using counterfactuals: if C hadn\'t happened, E wouldn\'t have happened. That works cleanly until backup causes (like Billy waiting to throw a second rock if Suzy misses) ruin the "but-for" test.',
    definition:
      'David Lewis\'s (1973, 2000) counterfactual analysis of causation: initially defining causation as the ancestral of counterfactual dependence across closest possible worlds, then revising to *causation as influence* (systematic covariation in whether, when, and how E occurs under small alterations to C) to solve preemption.',
    intuitiveAnalogy:
      'Suzy throws a rock that shatters a bottle milliseconds before Billy\'s rock arrives: Suzy caused the breaking, even though without Suzy, Billy\'s rock would have smashed it anyway.',
    mechanism:
      'To defeat *early preemption*, Lewis (1973) took the transitive ancestral of counterfactual dependence (chain `C -> M -> E` where M preempted Billy\'s path). When *late preemption* defeated simple chains (since Billy only stops because the bottle already shattered!), Lewis (2000) introduced *influence*: subtly changing Suzy\'s throw (timing, trajectory, rock weight) alters *when and how* the bottle shatters, whereas tweaking Billy\'s backup throw changes nothing.',
    nuanceAndEdgeCases:
      'Even *influence* faces *trumping preemption* (Schaffer: a major and a sergeant shout "Advance!" simultaneously, and military rank makes only the major\'s order count) and *symmetric overdetermination*, motivating Pearl and Woodward\'s structural-equation models of *actual causation* (Halpern–Pearl).',
    argueAndTeachPlaybook:
      'Trace the three-step evolution clearly: 1973 simple "but-for" -> defeated by late preemption -> 2000 graded "influence" -> surpassed in formality by Pearlian SCMs.',
    researchFrontierGap:
      'Automated causal-responsibility attribution in multi-agent AI failures and RL credit assignment actively confronts preemption and overdetermination when multiple safety filters or subagents trigger simultaneously.',
    linkedConceptIds: ['pearl-scm-do-calculus', 'woodward-interventionism'],
    linkedSuiteIds: ['ai-ethics-responsibility-welfare', 'xai-epistemology-philosophy'],
    primarySource: 'David Lewis, "Causation" (1973) & "Causation as Influence" (2000)',
    recallAnchor: 'Lewis 1973 (but-for chain) -> broken by Late Preemption -> Lewis 2000 (when/how Influence).',
  },
  {
    id: 'yablo-craver-proportionality',
    name: 'Yablo–Craver Proportionality & Explanatory Grain',
    tier: 'Advanced',
    subfield: 'causal-mechanistic',
    plainEnglishIntro:
      'If a pigeon is trained to peck at any *red* object and you show it a *scarlet* card, blaming "scarlet" is too narrow and blaming "colored" is too broad—the proportional cause is simply "red."',
    definition:
      'A causal-explanatory norm (Stephen Yablo 1992; Carl Craver 2007; James Woodward 2010) requiring a cause C to match its effect E in *specificity and generality*: C should contain no irrelevant determinates (over-specificity) and omit no necessary determinables (over-generality).',
    intuitiveAnalogy:
      'Goldilocks causal granularity: if pressing *any* part of a doorbell button rings it, citing "pressing with exactly 4.3 Newtons at the top-left corner" misses the proportional cause ("depressing the switch").',
    mechanism:
      'Yablo formalized proportionality via four conditions (sufficiency, necessity, enoughness, and proportionality against determinables/determinates) to show mental/macro-properties ("deciding to raise one\'s arm") can out-compete micro-neural states as *proportional causes* of macro-actions without violating physicalism. Craver and Woodward apply the same principle to neuroscience levels and interventionist variable selection.',
    nuanceAndEdgeCases:
      'Wait: does proportionality make micro-level causes *false*, or simply *less explanatory* for macro-contrasts? Woodward and Shapiro treat proportionality as context/explanandum-relative—micro-details become proportional again when the explanandum itself zooms in (e.g., why the bell rang 2 ms faster).',
    argueAndTeachPlaybook:
      'Use Sophie the pigeon to annihilate naive micro-reductionism: "Saying the exact RGB `(255, 36, 0)` pixel made Sophie peck is strictly *less* informative than `red`, because `(220, 20, 10)` would have worked too!"',
    researchFrontierGap:
      'In XAI and concept-bottleneck models, Yablo–Craver proportionality guides choosing human-level concepts ("wheezing", "redness") over brittle raw pixel attributions.',
    linkedConceptIds: ['woodward-interventionism', 'craver-mutual-manipulability', 'strevens-kairetic-difference-making'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-metaphysics-dualism'],
    primarySource: 'Stephen Yablo, "Mental Causation" (1992); Carl Craver (2007)',
    recallAnchor: 'Sophie the Pigeon: Scarlet = too narrow, Colored = too broad, Red = Proportional grain.',
  },
  {
    id: 'baumgartner-fat-handedness-craver',
    name: 'Baumgartner\'s Fat-Handedness Critique & Refined Mutual Manipulability',
    tier: 'Expert',
    subfield: 'causal-mechanistic',
    plainEnglishIntro:
      'Craver\'s constitutive test asks us to poke a whole mechanism from the top down and watch its parts respond. Michael Baumgartner spotted a catch: because the whole *is* made of its parts, poking the whole inevitably pokes the parts directly at the same time!',
    definition:
      'Michael Baumgartner and Alexander Gebharter\'s (2016) objection that due to synchronous supervenience of macro-phenomenon S on micro-components X, *no* top-down intervention on S can satisfy Woodward\'s surgical independence condition without simultaneously "fat-handedly" altering X\'s subvening base.',
    intuitiveAnalogy:
      'Trying to test whether a specific choir singer is part of the choir\'s chord by boosting the whole choir\'s sound: you cannot raise the whole chord\'s volume without directly hitting individual singers\' vocal effort.',
    mechanism:
      'Under Woodward\'s standard causal-graph rule, an ideal intervention I on S cannot directly change X except *through* S. Yet supervenience entails any change in S *is* (or necessitates) a simultaneous change in its realization base. Craver, Krickel, and Gebharter responded by distinguishing temporal stages of S (diachronic macro-to-micro triggering via *common-cause* or *non-supervening temporal parts*) or replacing Woodwardian arrow-breaking with revised *constitutive interventionist criteria*.',
    nuanceAndEdgeCases:
      'Fat-handedness does NOT mean neuroscientists can\'t discover mechanisms experimentally—it exposes a *formal modeling mismatch* when causal DAGs (built for distinct diachronic variables) are applied naively across *constitutive* mereological levels.',
    argueAndTeachPlaybook:
      'Draw two diagrams: horizontal `A -> B` (surgical intervention works cleanly) vs. vertical bracket `S` over `X1, X2, X3` (pushing `S` touches `Xi` inevitably). That visual makes Baumgartner crystal clear.',
    researchFrontierGap:
      '2024–2026 mechanistic interpretability faces an exact analog of fat-handedness when steering a macro-concept vector (e.g., "sycophancy") inevitably co-perturbs entangled superposed subspaces.',
    linkedConceptIds: ['craver-mutual-manipulability', 'woodward-interventionism', 'causal-abstraction-geiger-rubenstein'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'ai-foundation-interpretability'],
    primarySource: 'Michael Baumgartner & Alexander Gebharter (BJPS 2016); Craver, Glennan & Krickel (2021)',
    recallAnchor: 'Fat-handedness: Intervening on supervenient whole S unavoidably co-alters parts X simultaneously.',
  },
  {
    id: 'bechtel-dynamic-mechanisms',
    name: 'Bechtel & Abrahamsen\'s Dynamic Mechanistic Explanation',
    tier: 'Intermediate',
    subfield: 'causal-mechanistic',
    plainEnglishIntro:
      'Biological rhythms like sleep-wake cycles don\'t march neatly from a "start" button to an "end" finish line—they loop continuously via nonlinear feedback, requiring differential equations alongside parts and activities.',
    definition:
      'William Bechtel and Adele Abrahamsen\'s (2010) extension of mechanistic philosophy combining structural/functional decomposition of parts and operations with computational/differential-equation modeling of nonlinear cyclic orchestration over time.',
    intuitiveAnalogy:
      'A mechanical watch escapement or thermostat loop: knowing each gear isn\'t enough until you write the timing equations showing how feedback sustains continuous oscillation.',
    mechanism:
      'Early MDC models favored sequential pipelines (`input -> step 1 -> step 2 -> termination`). Bechtel and Abrahamsen showed via circadian clock gene-protein negative feedback loops (`PER/TIM` or `CLOCK/BMAL1`) that once feedback and nonlinearity enter, qualitative diagrams fail to predict whether a network oscillates, explodes, or settles into steady state—demanding *dynamic mechanistic* simulations anchored to real biological components.',
    nuanceAndEdgeCases:
      'Dynamic mechanists steer carefully between pure *dynamical systems anti-mechanists* (who claim differential equations eliminate need for internal parts) and static *pipeline mechanists*: equations *complement* structural decomposition rather than replacing it.',
    argueAndTeachPlaybook:
      'Contrast dynamic mechanisms directly with radical dynamical anti-representationalism in cognitive science (Suite 04): differential equations don\'t kill mechanisms—they explain how mechanism parts *orchestrate* time.',
    researchFrontierGap:
      'Recurrent neural networks, cortical attractor dynamics, and state-space models (SSMs/Mamba) exemplify hybrid computational systems requiring both circuit decomposition and dynamical-systems phase-portrait analysis.',
    linkedConceptIds: ['mdc-mechanisms-activities', 'craver-mutual-manipulability'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'neuro-reduction-mechanisms'],
    primarySource: 'William Bechtel & Adele Abrahamsen, "Dynamic Mechanistic Explanation" (2010)',
    recallAnchor: 'Dynamic Mechanisms = Part-activity decomposition + Differential-equation feedback orchestration.',
  },
  {
    id: 'lange-modal-distinctively-math',
    name: 'Lange\'s Modal Constraint Theory (*Because Without Cause*)',
    tier: 'Advanced',
    subfield: 'causal-mechanistic',
    plainEnglishIntro:
      'Why can\'t Mother divide 23 strawberries evenly among 3 kids without slicing? No matter how fast her hands move or what physics law holds, arithmetic forbids it—making the explanation non-causal and stronger in necessity than gravity.',
    definition:
      'Marc Lange\'s (2017) account of *distinctively mathematical explanations* and non-causal explanations by constraint: explanations that work not by citing causal production, but by showing the explanandum holds under constraints possessing *stronger modal force* than contingent causal laws.',
    intuitiveAnalogy:
      'If a double pendulum always stabilizes in one symmetry configuration regardless of spring stiffness or brass weight, the constraint comes from geometry/topology—like a cage stronger than any animal inside it.',
    mechanism:
      'Lange builds a hierarchy of *modal necessities*: logical/mathematical necessity > broad symmetry/meta-law constraints (Lorentz invariance, conservation laws, dimensional constraints) > contingent first-order force laws (Coulomb\'s law, gravity) > accidental boundary conditions. When an outcome is explained by showing it couldn\'t fail without violating a *higher* modal stratum, citing micro-causes misses why the pattern holds robustly across counterfactual variations of force laws.',
    nuanceAndEdgeCases:
      'Causalists (Skow, Strevens) object that in *applied* physics, mathematical facts still explain only when paired with empirical bridge assumptions ("there are 3 distinct uncut children/strawberries", "bridges don\'t collapse or sprout extra spans"). Lange agrees empirical setup facts belong—what makes the explanation *distinctively non-causal* is *how* the math constrains without acting as an efficient cause.',
    argueAndTeachPlaybook:
      'Keep two punchy cases ready: (1) 23 strawberries / 3 kids (pure arithmetic constraint), (2) Königsberg 7 bridges (graph topology), (3) Rayleigh/dimensional double-pendulum periods (symmetry/meta-law).',
    researchFrontierGap:
      'Theoretical deep learning probes Lange-style non-causal explanations via *scaling-law geometry* and *double-descent/overparameterization* capacity bounds that constrain optimization regardless of specific training samples.',
    linkedConceptIds: ['kostic-huneman-topological', 'batterman-asymptotic-rg-universality'],
    linkedSuiteIds: ['science-methods-realism'],
    primarySource: 'Marc Lange, Because Without Cause: Non-Causal Explanations in Science and Mathematics (2017)',
    recallAnchor: 'Lange: Non-causal explanations cite constraints of *stronger modal necessity* than contingent causal laws.',
  },
  {
    id: 'kostic-huneman-topological',
    name: 'Huneman & Kostić\'s Topological Explanation (Networks & Neuroscience)',
    tier: 'Advanced',
    subfield: 'causal-mechanistic',
    plainEnglishIntro:
      'Why do scale-free power grids and small-world human brains resist random glitches yet crash if central hubs fail? The explanation lives in the *shape of the wiring diagram*—graph topology—not the chemistry of individual wires or synapses.',
    definition:
      'Non-causal structural explanations (Philippe Huneman 2010; Daniel Kostić 2020) that explain global systemic properties (robustness, synchronization speed, vulnerability to hub attack) by citing abstract *graph-theoretic / topological invariants* realizing those capacities across heterogeneous substrates.',
    intuitiveAnalogy:
      'Whether an airport network flies Boeings or Airbuses, removing random regional strips barely slows transcontinental traffic, while snowing out Atlanta and Chicago paralyzes the country—a purely *hub-and-spoke topological* fact.',
    mechanism:
      'Huneman contrasts *mechanistic* explanations (tracking local entity-activity interactions) with *topological* explanations (mapping system onto mathematical spaces like Watts–Strogatz small-worldness or Barabási–Albert power-law degree distributions). Kostić solves the *asymmetry problem* for non-causal graphs by combining vertical realization (connectivity structure realizes global dynamical efficiency) with horizontal topological counterfactuals (perturbing clustering coefficient `C` or path length `L` shifts macro-behavior).',
    nuanceAndEdgeCases:
      'Mechanists like Craver sometimes try to absorb graph topology as "organizational features of a mechanism." Huneman and Kostić counter that when an explanatory invariant generalizes across *biochemical, ecological, electrical, and social* systems with zero shared entities/activities, calling it a single mechanism stretches "mechanism" past breaking point.',
    argueAndTeachPlaybook:
      'Contrast "how one synapse fires" (MDC mechanism) vs. "why whole-brain connectome small-worldness accelerates global cognitive integration" (Kostić topological explanation).',
    researchFrontierGap:
      'Graph Neural Networks (GNNs) and connectomics raise frontier questions about disentangling genuine *topological* explanation from spurious degree-distribution artifacts in brain disorder biomarkers.',
    linkedConceptIds: ['lange-modal-distinctively-math', 'mdc-mechanisms-activities'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-computation-dynamics'],
    primarySource: 'Philippe Huneman (Synthese 2010); Daniel Kostić (Philosophical Studies 2020)',
    recallAnchor: 'Topological Explanation: Graph invariants (small-world, scale-free) explain macro-behavior across substrates.',
  },
  {
    id: 'batterman-asymptotic-rg-universality',
    name: 'Batterman\'s Asymptotic & Renormalization Group (RG) Explanation',
    tier: 'Expert',
    subfield: 'causal-mechanistic',
    plainEnglishIntro:
      'Boiling water and cooling iron magnets are made of completely different molecules, yet right at their critical boiling/magnetic point they obey the *exact same mathematical exponents*. Renormalization Group physics explains why micro-details wash out!',
    definition:
      'Robert Batterman\'s (2002, 2019, 2021) account of *asymptotic explanation*, arguing that universal macro-regularities across disparate materials (e.g., critical exponents at phase transitions, rainbow caustics) are explained only by *singular asymptotic limits* and Renormalization Group (RG) fixed-point flows that systematically discard micro-causal details.',
    intuitiveAnalogy:
      'Zooming out on a digital mosaic until individual colored tiles blur into a smooth wave: RG transformations coarse-grain away lattice chemistry so only spatial dimension (`d = 3`) and order-parameter symmetry survive.',
    mechanism:
      'Conventional reductionists claim macro-laws are just convenient shortcuts over exact micro-derivations. Batterman demonstrates that *no* finite-N Boltzmann micro-derivation explains *why* totally different Hamiltonians converge onto identical critical exponents (`beta ~ 0.326`): you need the thermodynamic limit (`N -> infinity`) where correlation length diverges and RG trajectories flow into a shared *fixed point*, proving almost all micro-interactions are *asymptotically irrelevant*.',
    nuanceAndEdgeCases:
      'Defenders of causal reductionism (Butterfield, Franklin, Reutlinger) argue that finite-N systems never actually hit infinity—so RG works by explaining structural stability in *large finite* systems close to the limit, compatible with weak emergence rather than mysterious anti-physicalism.',
    argueAndTeachPlaybook:
      'Use Batterman to shatter the cliché "fundamental micro-physics always explains better": for *universality* questions ("Why do unrelated substances share identical exponents?"), micro-details are literally the *wrong* answer.',
    researchFrontierGap:
      'Deep-learning theorists increasingly apply Renormalization Group and random-matrix universality to explain why wide neural networks across totally different datasets/architectures converge on universal feature-learning scaling laws.',
    linkedConceptIds: ['lange-modal-distinctively-math', 'explanatory-depth-vs-intelligibility'],
    linkedSuiteIds: ['science-methods-realism', 'ai-foundation-interpretability'],
    primarySource: 'Robert W. Batterman, The Devil in the Details (2002) & A Middle Way (2021)',
    recallAnchor: 'Batterman RG: Universality across micro-substrates explained by asymptotic limits discarding micro-detail.',
  },
  {
    id: 'causal-abstraction-geiger-rubenstein',
    name: 'Causal Abstraction Across Scales (Rubenstein & Geiger)',
    tier: 'Expert',
    subfield: 'causal-mechanistic',
    plainEnglishIntro:
      'How can we prove mathematically that a messy 100-million-parameter neural network is secretly running a clean 3-step symbolic algorithm inside? Check whether poking variables in the clean flowchart gives the exact same answers as poking aligned subspaces inside the network.',
    definition:
      'A formal multi-level causal theory (Rubenstein et al. 2017; Beckers & Halpern 2019; Geiger et al. 2021, 2024) defining when high-level causal model H is a *faithful causal abstraction* of low-level model L via a surjective map tau such that *interchange interventions* on H commute with aligned interventions on L.',
    intuitiveAnalogy:
      'Swapping one gear cartridge inside a messy black clockwork and seeing the exact same chime change as flipping the high-level "Hour = 3" dial on the clockmaker\'s blueprint.',
    mechanism:
      'Rather than relying on passive correlation ("probe accuracy = 95%"), Causal Abstraction (and Distributed Alignment Search, DAS) learns an orthogonal rotation/subspace alignment mapping high-level causal variables (like intermediate boolean truth values) onto hidden neural activations. Researchers perform *interchange interventions*—patching activation subspace A from input `x_source` into `x_base`—and test whether the output matches running the symbolic algorithm with that intermediate variable replaced.',
    nuanceAndEdgeCases:
      'Real neural networks rarely achieve 100% *exact* abstraction—forcing *approximate causal abstraction* metrics—and distributed polysemantic superposition can still blur clean subspace boundaries (echoing Baumgartner\'s fat-handedness across overlapping features).',
    argueAndTeachPlaybook:
      'Bridge Pearl/Woodward straight to frontier XAI: Causal Abstraction is literally `do`-calculus generalized *between two levels of description* (symbolic algorithm <-> neural activations).',
    researchFrontierGap:
      '2024–2026 mechanistic interpretability debates test whether Sparse Autoencoder latents or Distributed Alignment Search subspaces yield higher causal-abstraction faithfulness on multi-step reasoning models.',
    linkedConceptIds: ['pearl-scm-do-calculus', 'woodward-interventionism', 'mechanistic-interpretability-explanatory-levels'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'xai-epistemology-philosophy'],
    primarySource: 'Paul Rubenstein et al. (ICML 2017); Atticus Geiger et al. (NeurIPS 2021 / JMLR 2024)',
    recallAnchor: 'Causal Abstraction = High-level do-interventions commute with aligned low-level neural patching.',
  },

  // --- SUBFIELD 3: understanding-explainability (8 added concepts -> total 12) ---
  {
    id: 'khalifa-explanationism-understanding',
    name: 'Khalifa\'s Explanationism & Quasi-Factivism',
    tier: 'Intermediate',
    subfield: 'understanding-explainability',
    plainEnglishIntro:
      'Some philosophers treat "understanding" as a lofty, mysterious achievement separate from ordinary explanations. Kareem Khalifa brings it back to earth: understanding why X happened just means grasping and competently evaluating good explanations of X.',
    definition:
      'Kareem Khalifa\'s (2017) *explanationist* theory of understanding: agent S understands why P better to the degree that S grasps a richer *explanatory nexus* for P and her cognitive grasp resembles scientific knowledge—achieved through reliably evaluating competing explanations (quasi-factivism).',
    intuitiveAnalogy:
      'You don\'t learn a mysterious second skill beyond cooking to become a great chef—mastering *why* heat, acid, and emulsion interact across recipes IS culinary understanding.',
    mechanism:
      'Khalifa constructs the *Explanation-Knowledge-Science (EKS)* model to deflate anti-reductionist claims about understanding: (1) *Nexus condition*—knowing multiple interconnected explanations and counterfactual relations around P; (2) *Scientific evaluation*—testing candidate explanations against rivals via empirical evidence rather than lucky guesswork. Against Elgin\'s non-factivism, Khalifa argues idealizations only contribute via *true approximate propositions* about the target.',
    nuanceAndEdgeCases:
      'Critics (de Regt, Elgin, Potochnik) argue Khalifa underplays the *pragmatic cognitive manipulation* of idealized models and over-relies on propositional de-idealization that practicing physicists never actually carry out.',
    argueAndTeachPlaybook:
      'Stage the three-corner debate cleanly: Khalifa (*understanding = grasping true explanatory nexus*) vs. de Regt (*pragmatic skill with intelligible theory*) vs. Elgin (*non-factive exemplification via felicitous falsehoods*).',
    researchFrontierGap:
      'Applied to AI-assisted science, Khalifa\'s EKS framework asks whether an astronomer using a deep generative emulator understands a galaxy merger only if they can *evaluate competing physical explanations* against it.',
    linkedConceptIds: ['de-regt-contextual-understanding', 'elgin-nonfactive-true-enough', 'wilkenfeld-representational-manipulability'],
    linkedSuiteIds: ['science-methods-realism', 'xai-epistemology-philosophy'],
    primarySource: 'Kareem Khalifa, Understanding, Explanation, and Scientific Knowledge (2017)',
    recallAnchor: 'Khalifa Explanationism: Understanding = grasping + scientifically evaluating true explanatory nexuses.',
  },
  {
    id: 'wilkenfeld-representational-manipulability',
    name: 'Wilkenfeld\'s Representational Manipulability Account',
    tier: 'Advanced',
    subfield: 'understanding-explainability',
    plainEnglishIntro:
      'Daniel Wilkenfeld locates understanding in what you can *do with your mental model*: if you can tweak knobs inside your representation of a circuit or ecosystem and predict what happens in new situations, you understand it.',
    definition:
      'Daniel Wilkenfeld\'s (2013) cognitive-epistemic theory defining understanding of phenomenon P as possessing an internal representation of P that the agent is able to *modify and manipulate* effectively to produce accurate inferences in counterfactual or novel contexts.',
    intuitiveAnalogy:
      'Memorizing ten static photos of an engine vs. having an interactive 3D CAD model in your mind that you can spin, remove a piston from, and immediately predict how pressure shifts.',
    mechanism:
      'Wilkenfeld bridges de Regt\'s skill criterion with cognitive-science representation theory: unlike static propositional belief ("knowing that F = ma"), understanding is *functional fluency* over structured mental or computational models. Crucially, the manipulation must generate *accurate* inferences across counterfactual variations—excluding confident superstition—and accommodates *understanding without full causal explanation* (e.g., mathematical or structural models).',
    nuanceAndEdgeCases:
      'Wait: can a narrow XAI surrogate (like a simplified linear approximation) grant *representational manipulability* of the *AI model* while still failing manipulability of the *real-world target*? Yes—highlighting the gap between understanding *the model* and understanding *nature* (Sullivan).',
    argueAndTeachPlaybook:
      'Pair Wilkenfeld with interactive scientific tools (PhET simulations, counterfactual recourse sliders): manipulable representations turn passive spectators into counterfactual reasoners.',
    researchFrontierGap:
      '2024–2026 human-AI co-reasoning research asks whether interactive "what-if" XAI dashboards genuinely enhance human *representational manipulability* or merely induce *automation-bias illusions of explanatory depth*.',
    linkedConceptIds: ['de-regt-contextual-understanding', 'khalifa-explanationism-understanding', 'sullivan-link-uncertainty'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'xai-epistemology-philosophy'],
    primarySource: 'Daniel A. Wilkenfeld, "Understanding as Representation Manipulability" (2013)',
    recallAnchor: 'Wilkenfeld: Understanding = deftly manipulating an internal representation for accurate novel inferences.',
  },
  {
    id: 'sullivan-link-uncertainty',
    name: 'Sullivan\'s Link Uncertainty vs. Implementation Opacity',
    tier: 'Intermediate',
    subfield: 'understanding-explainability',
    plainEnglishIntro:
      'Philosopher Emily Sullivan dropped a bombshell on XAI: the biggest obstacle keeping machine learning from giving us scientific understanding usually isn\'t that neural networks are hidden black boxes—it\'s whether the model\'s clues actually connect to real causes out in the world!',
    definition:
      'Emily Sullivan\'s (2022) distinction between *implementation/model opacity* (not knowing how an algorithm weights inputs internally) and *link uncertainty* (lacking independent empirical/scientific evidence connecting the model\'s predictive cues to the real-world target phenomenon).',
    intuitiveAnalogy:
      'A crystal-clear 2-line rule—"Predict high melanoma risk whenever a photo contains a hospital ruler"—has ZERO internal opacity, yet total *link uncertainty* because rulers don\'t cause cancer!',
    mechanism:
      'Through case studies (patient-survival predictors, Deep Patient, melanoma CNNs, Schelling-style models), Sullivan proves that *even high opacity* allows genuine scientific understanding once external scientific evidence validates the world-link (e.g., clinical trials confirming a model\'s identified risk factor), whereas *zero opacity* yields zero understanding whenever link uncertainty remains unclosed.',
    nuanceAndEdgeCases:
      'Does Sullivan mean internal interpretability (SAEs, SHAP, glass-box trees) doesn\'t matter? No! Opening the box helps *identify* what cues the model is using so scientists know *which* external link hypotheses to test—making internal transparency a *prerequisite scout* for closing link uncertainty.',
    argueAndTeachPlaybook:
      'This is one of the highest-yield distinctions across Suites 11, 17, and 18: draw two boxes—[Inside the Model: Opacity] and [Model -> World: Link Uncertainty]—and ask which arrow is actually broken.',
    researchFrontierGap:
      '2024–2026 foundation models trained on synthetic/web data amplify link uncertainty when spurious benchmark shortcuts mimic scientific discoveries (e.g., materials-discovery or drug-response predictors).',
    linkedConceptIds: ['humphreys-epistemic-opacity', 'duran-pozzi-computational-reliabilism', 'creel-computational-transparency'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'xai-epistemology-philosophy'],
    primarySource: 'Emily Sullivan, "Understanding from Machine Learning Models" (BJPS 2022)',
    recallAnchor: 'Sullivan: Internal opacity != Link uncertainty; world-links, not just weight inspection, yield understanding.',
  },
  {
    id: 'duran-pozzi-computational-reliabilism',
    name: 'Durán & Pozzi\'s Computational Reliabilism',
    tier: 'Advanced',
    subfield: 'understanding-explainability',
    plainEnglishIntro:
      'If deep medical AI is essentially opaque, should doctors throw it away—or can we justify trusting it the same way we trust an MRI machine, via strict reliability testing and external validation?',
    definition:
      'Juan M. Durán and Karin R. Pozzi\'s (2021) reliabilist epistemology for black-box algorithms: a clinician or scientist is epistemically justified in trusting an opaque algorithmic output when the system is backed by *reliability indicators* (verification/validation, robustness testing, domain grounding, and external empirical track record).',
    intuitiveAnalogy:
      'You don\'t need to personally trace every nuclear magnetic resonance equation inside an MRI scanner to trust your knee scan—you trust the calibrated verification trials, phantom checks, and clinical concordance history.',
    mechanism:
      'Durán & Pozzi challenge "transparency fundamentalism" (the demand that every high-stakes model be human-readable step-by-step). Borrowing Alvin Goldman\'s process reliabilism and adapting it to Humphreysian opacity, they specify four reliability pillars: (1) software verification and mathematical validation (V&V), (2) empirical robustness under distribution shift, (3) coherence with established scientific background knowledge, and (4) institutional social-epistemic auditing.',
    nuanceAndEdgeCases:
      'Critics (Cynthia Rudin; legal contestability theorists) reply that even if *accuracy* is reliable on average, a patient denied parole or mortgage still has a moral/legal right to *individualized contestable reasons*—showing reliabilism covers *epistemic trust* better than *procedural justice*.',
    argueAndTeachPlaybook:
      'Pit Durán & Pozzi directly against Cynthia Rudin (Suite 14/18): Rudin demands glass-box models for high-stakes human decisions; Durán & Pozzi defend verified opaque systems when accuracy outperforms interpretable alternatives—and then show how *legal contestability* complicates pure reliabilism.',
    researchFrontierGap:
      '2024–2026 AI safety assurance adapts computational reliabilism into *safety cases* and continuous post-deployment calibration audits for clinical and scientific foundation models.',
    linkedConceptIds: ['humphreys-epistemic-opacity', 'sullivan-link-uncertainty', 'creel-computational-transparency'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'xai-epistemology-philosophy'],
    primarySource: 'Juan M. Durán & Karin R. Pozzi, "Who\'s Afraid of Black Box Algorithms?" (2021)',
    recallAnchor: 'Computational Reliabilism = Epistemic warrant under opacity via V&V, robustness & external validation.',
  },
  {
    id: 'marr-three-levels-ml',
    name: 'Marr\'s Three Levels Revisited for Science & Machine Learning',
    tier: 'Basic',
    subfield: 'understanding-explainability',
    plainEnglishIntro:
      'David Marr famously split explaining any information-processing system into three tiers: *what goal* it computes, *what algorithm/representation* it uses, and *what physical hardware* runs it—a toolkit now stretched and tested by modern deep learning.',
    definition:
      'David Marr\'s (1982) tripartite explanatory architecture—(1) *Computational Theory* (the problem\'s abstract input-output mapping and ecological *why*), (2) *Representation & Algorithm* (data structures and step-by-step transformations), and (3) *Hardware Implementation* (physical neurons or silicon)—re-evaluated for distributed ML systems.',
    intuitiveAnalogy:
      'A cash register: Computational = arithmetic laws of addition; Algorithmic = base-10 carry rules vs. binary logic; Implementational = brass gears vs. CMOS silicon transistors.',
    mechanism:
      'Marr argued you cannot explain vision (or AI) by staring solely at single neurons or transistors (Implementational) without knowing the Computational problem the system solves! In modern ML, researchers ask what Computational task next-token loss induces, use mechanistic interpretability to recover Algorithmic representations (Othello boards, induction heads), and trace GPU/weight Implementation.',
    nuanceAndEdgeCases:
      'Modern deep learning blurs Marr\'s classic top-down autonomy: because SGD discovers distributed, superposed algorithms shaped by GPU parallelism and architecture biases ("the hardware lottery"), Implementational constraints actively sculpt Algorithmic structure—requiring bidirectional rather than purely top-down Marrian analysis.',
    argueAndTeachPlaybook:
      'Map Marr directly onto Creel\'s three transparencies: Marr\'s Computational ~ Creel Functional; Marr\'s Algorithmic + Implementational split illuminates Creel Structural vs. Run.',
    researchFrontierGap:
      '2024–2026 computational neuroscience and ML interpretability debate whether transformer residual streams implement clean Marrian intermediate representations or entangled "non-modular" dynamical heuristics.',
    linkedConceptIds: ['creel-computational-transparency', 'mechanistic-interpretability-explanatory-levels'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'David Marr, Vision (1982); Mazviita Chirimuuta, The Brain Abstracted (2024)',
    recallAnchor: 'Marr 3 Levels: Computational (Goal/Why) -> Algorithmic (Reps/Steps) -> Implementational (Wetware/Silicon).',
  },
  {
    id: 'explanatory-depth-vs-intelligibility',
    name: 'Explanatory Depth vs. Human Intelligibility Trade-Offs',
    tier: 'Intermediate',
    subfield: 'understanding-explainability',
    plainEnglishIntro:
      'A map drawn at a 1-to-1 scale contains every blade of grass—and is utterly useless for finding your hotel. Across physics, biology, and AI, maximum causal/computational fidelity frequently collides head-on with human comprehensibility.',
    definition:
      'The structural epistemic trade-off whereby increasing micro-level causal completeness or raw model parameter fidelity degrades cognitive tractability and qualitative intelligibility (de Regt, Elgin, Potochnik), necessitating calibrated abstraction across scales.',
    intuitiveAnalogy:
      'Trying to understand a traffic jam by reading 50,000 individual fuel-injection logs per second instead of looking at one shockwave-density equation.',
    mechanism:
      'Three distinct philosophies converge on this trade-off: (1) *Batterman* shows asymptotic limits discard micro-details to reveal universal macro-patterns; (2) *Elgin & Potochnik* show deliberate idealizations ("felicitous falsehoods") suppress causal clutter to foreground relevant patterns; (3) *Lipton & Rudin* in ML distinguish compact human-intelligible surrogates (which sacrifice exact global fidelity) from deep opaque ensembles (which capture high-order interactions humans cannot hold in working memory).',
    nuanceAndEdgeCases:
      'Beware the lazy cliché of an *intrinsic accuracy-interpretability trade-off* across all tasks! Cynthia Rudin proved that on structured tabular data, carefully designed sparse glass-box models (GA2Ms, RiskSLIM) often match black-box accuracy—whereas on unstructured vision/language (100B-parameter transformers), scale-intelligibility tension becomes genuinely structural.',
    argueAndTeachPlaybook:
      'Always split *tabular structured data* (where Rudin shows black-box necessity is often a myth) from *high-dimensional unstructured foundation models* (where Humphreysian depth-vs.-intelligibility trade-offs bite hard).',
    researchFrontierGap:
      '2024–2026 Sparse Autoencoder dictionaries and Concept Bottleneck Models attempt to buy *both* frontier depth and modular human intelligibility—yet suffer reconstruction "dark matter" and feature-absorption losses.',
    linkedConceptIds: ['de-regt-contextual-understanding', 'elgin-nonfactive-true-enough', 'posthoc-surrogates-vs-causal-faithfulness'],
    linkedSuiteIds: ['xai-epistemology-philosophy', 'ai-ethics-fairness-opacity'],
    primarySource: 'Henk de Regt (2017); Angela Potochnik (2017); Cynthia Rudin (2019)',
    recallAnchor: '1:1 scale map paradox: full micro-detail crushes intelligibility; abstraction trades fidelity for grasp.',
  },
  {
    id: 'posthoc-surrogates-vs-causal-faithfulness',
    name: 'Post-Hoc Surrogates, Plausibility & Faithfulness in XAI',
    tier: 'Advanced',
    subfield: 'understanding-explainability',
    plainEnglishIntro:
      'Tools like LIME and saliency heatmaps draw neat boxes or red blobs showing why an AI picked an answer. The catch? Often those neat stories flatter human intuition while bearing little causal resemblance to what the neural net actually computed.',
    definition:
      'The critical XAI distinction (Jacovi & Goldberg 2020; Adebayo et al. 2018; Slack et al. 2020) separating *plausibility* (convincingness to human evaluators) from *faithfulness* (accurate correspondence to the underlying causal computation determining the model\'s output).',
    intuitiveAnalogy:
      'A candidate who picks a job applicant by covert zip-code prejudice, then writes a slick, plausible-sounding HR memo praising "communication style" to satisfy auditors.',
    mechanism:
      'Adebayo et al. (2018) ran *sanity checks* randomizing neural network weights and labels—and stunned the field by showing popular saliency maps still generated crisp edge-detector heatmaps that looked identical to trained explanations! Slack et al. (2020) engineered adversarial classifiers that behaved bias-driven on real data yet fed clean fair features to LIME/SHAP off-manifold perturbations. Thus passive post-hoc surrogates fail Woodwardian causal fidelity.',
    nuanceAndEdgeCases:
      'When are post-hoc surrogates legitimately useful? Treated strictly as *local hypothesis generators* subject to causal ablation/interchange tests (not final proof of mechanism), they can still guide engineers toward suspect features.',
    argueAndTeachPlaybook:
      'Pair Adebayo\'s weight-randomization sanity check with Turpin et al.\'s unfaithful Chain-of-Thought (Suite 11): whether pixel heatmap or fluent English essay, *human plausibility never proves causal faithfulness*.',
    researchFrontierGap:
      '2024–2026 XAI regulation (EU AI Act Art. 86) grapples with banning unfaithful post-hoc "explainwashing" in credit, hiring, and clinical triage.',
    linkedConceptIds: ['sullivan-link-uncertainty', 'explanatory-depth-vs-intelligibility', 'causal-abstraction-geiger-rubenstein'],
    linkedSuiteIds: ['xai-epistemology-philosophy', 'ai-ethics-fairness-opacity'],
    primarySource: 'Julius Adebayo et al. (NeurIPS 2018); Dylan Slack et al. (AIES 2020); Alon Jacovi & Yoav Goldberg (ACL 2020)',
    recallAnchor: 'Plausibility != Faithfulness: Adebayo weight-randomization & Slack scaffolding expose XAI theater.',
  },
  {
    id: 'mechanistic-interpretability-explanatory-levels',
    name: 'Mechanistic Interpretability as Multi-Scale Scientific Explanation',
    tier: 'Expert',
    subfield: 'understanding-explainability',
    plainEnglishIntro:
      'Modern mechanistic interpretability—circuits, Sparse Autoencoders, and activation patching—is literally philosophy of science in action: trying to turn an essentially opaque silicon brain into MDC-style entities, Woodwardian interventions, and faithful causal abstractions.',
    definition:
      'The synthesis framing white-box neural interpretability through philosophy-of-science criteria: decomposing distributed parameters into superposed directions/circuits (MDC entities & activities), verifying causal roles via patching/steering (Woodward/Pearl), aligning macro-variables (Causal Abstraction), and auditing world-links (Sullivan).',
    intuitiveAnalogy:
      'Neuroscientists moving from blurry fMRI blobs (post-hoc heatmaps) to single-circuit optogenetics (activation patching) while still facing the brain\'s overlapping, multi-scale complexity.',
    mechanism:
      'Mechanistic interpretability resolves several classical explanatory challenges at once—replacing passive correlation probes with *activation patching* (`do`-interventions on intermediate residual streams) and inverting polysemantic neurons into monosemantic Sparse Autoencoder latents. Yet philosophy of science immediately flags four deep limits: (1) *SAE non-uniqueness* (are latents natural kinds or Elginian pragmatic instruments?), (2) *fat-handed steering*, (3) *second-order auto-labeling opacity*, and (4) *link uncertainty* to real-world truth.',
    nuanceAndEdgeCases:
      'Don\'t mistake an *internal circuit map* for *domain understanding*: knowing exactly which induction heads copy a medical myth in an LLM explains *how the model produced the string*, not *why the disease occurs in biology*.',
    argueAndTeachPlaybook:
      'This capstone concept unifies all three subfields of Suite 17: covering/statistical compression (Subfield 1) + interventionist/mechanistic causal abstraction (Subfield 2) + Humphreys/Creel/Sullivan/Elgin epistemology (Subfield 3).',
    researchFrontierGap:
      '2025–2026 open problems (Sharkey et al. 2025) seek principled cross-layer transcoders and mechanistic ontologies invariant across training runs—asking whether artificial neural networks possess unique "carvable" causal joints at all.',
    linkedConceptIds: ['causal-abstraction-geiger-rubenstein', 'humphreys-epistemic-opacity', 'sullivan-link-uncertainty', 'creel-computational-transparency'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'xai-epistemology-philosophy'],
    primarySource: 'Elhage et al. (2022); Geiger et al. (2024); Sharkey et al. (2025); Emily Sullivan (2022)',
    recallAnchor: 'Mech Interp = MDC circuits + Woodward patching + Causal Abstraction, bounded by SAE non-uniqueness & link uncertainty.',
  },
];
