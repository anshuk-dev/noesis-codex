import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy';

export const addedWisdom: string[] = [
  'Hempel\'s four conditions (R1–R4) cleanly bar non-empirical and false "explanations"—yet deductive validity plus truth still fall flat whenever causal asymmetry (Flagpole/Shadow) or irrelevance (Birth-Control Pills) enters.',
  'Always distinguish Hempel\'s *epistemic* Requirement of Maximal Specificity (narrowest reference class known in K) from Salmon\'s *objective* homogeneous reference class.',
  'Salmon\'s Statistical Relevance (SR) proved explanations aren\'t arguments and don\'t need >0.5 probability (Syphilis/Paresis), while his Causal-Mechanical (CM) theory grounded directionality in physical mark transmission.',
  'Phil Dowe\'s Conserved Quantity (CQ) theory cleansed Salmon\'s mark transmission of counterfactuals—yet faces sharp limits on causation by *omission* ("forgetting to water the plant").',
  'Philip Kitcher\'s Unificationism needs *stringency* almost as much as pattern economy: without strict substitution rules, a single trivial template ("X happened; therefore X") wins trivially.',
  'Peter Railton\'s *Ideal Explanatory Text* saves causal realism from human brevity: actual explanations transmit illuminating slices without reciting every particle in the backward light cone.',
  'Michael Strevens\' *kairetic* method and Yablo–Craver *proportionality* converge on the same anti-reductionist wisdom: strip micro-details until further abstraction breaks difference-making.',
  'David Lewis\'s 1973 counterfactual test stumbled on Suzy-and-Billy late preemption, motivating Lewis\'s 2000 "causation as influence" and Pearl\'s structural-equation graph surgery (`do(X = x)`).',
  'Baumgartner\'s *fat-handedness* critique reveals why vertical constitutive manipulation (poking a supervenient whole) cannot obey horizontal surgical DAG rules without careful temporal/non-supervening refinement.',
  'Marc Lange\'s *Because Without Cause*, Huneman/Kostić\'s topological graphs, and Batterman\'s RG asymptotics establish that science explains legitimately without local causal stories whenever modal or multi-scale invariants dominate.',
  'Henk de Regt\'s Criterion of Intelligibility (CIT) decouples scientific understanding from 19th-century visual pictures: algebraic quantum skill counts, while passive "Aha!" feelings do not.',
  'Catherine Elgin\'s *True Enough* defends calibrated idealizations ("felicitous falsehoods") via *exemplification*, whereas Kareem Khalifa insists genuine understanding translates idealizations into true approximate explanations.',
  'Kathleen Creel\'s Functional / Structural / Run taxonomy prevents binary XAI illusions: open-source training code grants Functional clarity while leaving weights (Structural) and concrete inference traces (Run) opaque.',
  'Pairing Emily Sullivan\'s *link uncertainty* with Durán & Pozzi\'s *computational reliabilism* yields a mature XAI epistemology: use white-box inspection to expose candidate cues, then validate external causal links and V&V reliability.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-dn-flagpole-and-pills',
    topic: 'Why Hempel\'s DN Model Collapsed: Flagpoles, Barometers & Birth-Control Pills',
    subfield: 'covering-law-unification',
    noviceExplanation:
      'Think of Hempel\'s Deductive-Nomological model as a strict legal proof: "Law + Fact => Conclusion." That sounds airtight until you notice math works backward! From the sun\'s angle and a shadow\'s length, trigonometry deduces the flagpole\'s height—yet nobody thinks the *shadow* caused or explained the *flagpole*! Worse, you can slip absurd true rules into valid proofs: "No man who takes birth-control pills gets pregnant; John took pills; therefore John isn\'t pregnant."',
    expertDefense:
      'Hempel and Oppenheim\'s R1–R4 adequacy criteria capture deductive *nomic expectability* and symmetric prediction-explanation parity, yet fail sufficiency along two orthogonal axes: (1) Bromberger\'s flagpole and common-cause barometer cases expose *explanatory asymmetry*, and (2) Salmon\'s birth-control pills and Kyburg\'s hexed salt expose *explanatory irrelevance*—forcing the turn to statistical relevance, physical causal processes, and Woodwardian interventions.',
    socraticSequence: [
      'Both "Flagpole => Shadow" and "Shadow => Flagpole" use the exact same law of rectilinear light propagation and true measurements—what feature of reality tells us only one direction explains?',
      'In "All males taking birth-control pills fail to conceive," which specific condition of Hempel & Oppenheim (R1, R2, R3, or R4) actually fails? Trick question: NONE! Why does that prove R1–R4 aren\'t sufficient?',
      'How would a surgical interventionist (`do(Shadow = 1 m)` vs. `do(Pole = 1 m)`) settle the asymmetry in five seconds?',
    ],
    memorableAnalogy:
      'A fever thermometer lets you deduce an infection just as reliably as an infection raises the thermometer—yet putting an ice cube on the thermometer doesn\'t cure the patient.',
    commonAudienceTrap:
      'Thinking the flagpole or birth-control counterexamples violate Hempel\'s *truth* condition (R4) or deductive *validity* (R1)—the whole sting is that they obey R1–R4 flawlessly!',
  },
  {
    id: 'script-paresis-to-salmon-dowe',
    topic: 'From Syphilis–Paresis to Statistical Relevance & Conserved Quantities',
    subfield: 'covering-law-unification',
    noviceExplanation:
      'Only people with untreated syphilis ever get a neurological condition called paresis—yet only 25% of them do. Hempel\'s statistical theory demanded high probability (>50%), which absurdly forced him to say "Syphilis doesn\'t explain paresis!" Wesley Salmon fixed this: explaining isn\'t making an event *likely*, it\'s finding factors that *change* the odds and tracing physical causal threads that carry real marks—or as Phil Dowe refined it, conserved energy and momentum.',
    expertDefense:
      'Scriven (1959) and Salmon (1971) refuted Hempel\'s high-probability IS threshold via low-probability causal ancestors (`P(Paresis | Syphilis) ~ 0.25 > 0`), pivoting to homogeneous Statistical Relevance partitions (`SR`) that screen off spurious symptoms. To enforce directionality without epistemic relativity, Salmon (1984) introduced spacetime *mark transmission*, which Dowe (2000) stripped of latent counterfactuals via world-lines exchanging *conserved quantities* (`CQ`).',
    socraticSequence: [
      'Why does Russian roulette with 1 bullet (`P = 1/6`) still clearly explain the fatality despite failing Hempel\'s >0.5 IS rule?',
      'Suppose atmospheric pressure screens off barometer needles from storms (`P(Storm | Baro & Press) = P(Storm | Press)`). Why did Salmon still need mark transmission *after* SR?',
      'What hidden word inside "capable of transmitting a mark" smuggled counterfactuals back into Salmon\'s physics, and how did Dowe eliminate it?',
    ],
    memorableAnalogy:
      'A laser dot racing across clouds moves faster than light yet carries zero conserved momentum; scratch the laser pointer itself and the mark stays, scratch the cloud wall and the spot forgets immediately.',
    commonAudienceTrap:
      'Confusing Hempel\'s *Requirement of Maximal Specificity* (relativized to human knowledge K) with Salmon\'s *objectively homogeneous* reference class, or forgetting Dowe\'s trouble with *causation by omission*.',
  },
  {
    id: 'script-woodward-pearl-lewis',
    topic: 'See vs. Do: Lewisian Preemption, Pearl\'s SCMs & Woodward\'s Interventions',
    subfield: 'causal-mechanistic',
    noviceExplanation:
      'Imagine Suzy throws a rock and shatters a bottle milliseconds before Billy\'s rock arrives. Naive "but-for" logic says: "If Suzy hadn\'t thrown, the bottle still would have broken (thanks to Billy), so Suzy didn\'t cause it!" Nonsense! To fix counterfactuals and separate real causes from mere correlations, Pearl invented `do`-calculus ("graph surgery" cutting incoming arrows) and Woodward defined ideal surgical interventions that wiggle X directly to watch Y.',
    expertDefense:
      'David Lewis\'s (1973) closest-world counterfactual dependence stumbled on *late preemption* and *symmetric overdetermination*, prompting his (2000) *causation as influence* and Pearl\'s (2009) modular Structural Causal Models separating Rung 1 `P(Y | X)` from Rung 2 `P(Y | do(X = x))` and Rung 3 abducted counterfactuals. Woodward (2003) unified interventionism with special-science explanation via *range-limited invariance* and *stability*.',
    socraticSequence: [
      'Why does adding another million rows of passive hospital records never turn `P(Recovery | Drug)` into `P(Recovery | do(Drug))`?',
      'In late preemption, why did even a chain of intermediate counterfactual events (`Suzy -> Flight -> Impact -> Shatter`) fail Lewis\'s 1973 ancestral trick?',
      'How does Woodward explain why economic or ecological rules still count as explanatory laws despite admitting exceptions?',
    ],
    memorableAnalogy:
      'Passive conditioning (`| X`) peeks through a one-way mirror at people who already chose umbrellas; `do(X)` locks everyone in the room and forces half of them to carry umbrellas outdoors.',
    commonAudienceTrap:
      'Treating `do(X = x)` as merely Bayesian conditioning on `X = x`, or assuming Woodwardian ideal interventions require literal human hands.',
  },
  {
    id: 'script-mdc-craver-baumgartner',
    topic: 'Mechanisms, Mutual Manipulability & Baumgartner\'s Fat-Handedness',
    subfield: 'causal-mechanistic',
    noviceExplanation:
      'Biologists explain memory not with universal Newton equations, but by opening the black box into *entities* (ion channels, receptors) and *activities* (binding, firing). Carl Craver asked: how do we know a receptor *constitutes* spatial memory rather than just warming up nearby? Poke the receptor and watch memory change (bottom-up), AND engage memory and watch the receptor fire (top-down)! Baumgartner spotted the twist: poking a whole brain *automatically* tugs its parts simultaneously ("fat-handedness").',
    expertDefense:
      'Machamer, Darden, and Craver (2000) anchored biological explanation in organized entity-activity *productive continuity* (evolving *sketches* into *schemas*, extended to feedback loops via Bechtel\'s *dynamic mechanisms*). Craver (2007) demarcated *constitutive* interlevel relevance from diachronic *etiology* via spatiotemporal containment plus *Mutual Manipulability*. Baumgartner & Gebharter (2016) exposed a formal DAG clash: synchronous supervenience renders top-down interventions unavoidably *fat-handed* across subvening parts, prompting temporal/hybrid refinements.',
    socraticSequence: [
      'Why is "NMDA receptors *cause* spatial memory" misleading if you treat it like "lightning *caused* the fire"?',
      'What concrete neural correlate responds *top-down* during memory tasks yet fails *bottom-up* intervention—and what does Mutual Manipulability conclude about it?',
      'Why isn\'t Baumgartner\'s fat-handedness just a complaint about clumsy lab equipment?',
    ],
    memorableAnalogy:
      'Testing a spark plug inside a running engine: revving the engine changes spark firing (top-down), pulling the plug stalls the engine (bottom-up)—whereas pulling the hot exhaust pipe leaves ignition intact.',
    commonAudienceTrap:
      'Mistaking MDC\'s entity/activity "dualism" for Cartesian mind-body dualism, or confusing Craver\'s constitutive top-down testing with spooky downward substance causation.',
  },
  {
    id: 'script-noncausal-math-topological-rg',
    topic: 'Explaining Without Causes: Lange\'s Modal Cage, Brain Graphs & RG Universality',
    subfield: 'causal-mechanistic',
    noviceExplanation:
      'Try splitting 23 whole strawberries evenly among 3 children. Doesn\'t matter how fast your hands move—arithmetic forbids it! Or ask why boiling water and cooling iron magnets share the *exact same* critical-point numbers: Renormalization Group physics erases their different molecules so only spatial geometry survives. Science routinely explains via math, network shape, and scale limits—not just billiard-ball collisions!',
    expertDefense:
      'Three distinct non-causal paradigms break strict causal fundamentalism: (1) Marc Lange\'s (2017) *modal constraint hierarchy* shows mathematical and symmetry meta-laws hold with stronger necessity than contingent force laws; (2) Huneman (2010) and Kostić (2020) show graph-theoretic invariants (small-worldness, scale-free hubs) asymmetrically realize systemic dynamics across heterogeneous substrates; (3) Batterman (2002, 2021) proves RG fixed points in asymptotic limits explain *universality* precisely by washing out irrelevant micro-details.',
    socraticSequence: [
      'If a causal fundamentalist traces every failed attempt to hand out 23 strawberries, what crucial modal fact do they still leave unexplained?',
      'How does Daniel Kostić keep a topological brain-network explanation asymmetric so graph topology explains cognitive integration rather than vice versa?',
      'Why would Laplace\'s Demon knowing every single `H2O` and `Fe` micro-trajectory still miss *why* both obey the same critical exponent?',
    ],
    memorableAnalogy:
      'You cannot tile a checkerboard missing two opposite black corners with dominoes—not because of cardboard friction, but because each domino eats one black and one white square.',
    commonAudienceTrap:
      'Assuming non-causal mathematical explanations claim numbers exert ghostly physical pushes, or treating Batterman\'s `N -> infinity` limit as claiming physical iron bars contain infinitely many atoms.',
  },
  {
    id: 'script-understanding-dereg-elgin-khalifa',
    topic: 'What Is Scientific Understanding? De Regt vs. Khalifa vs. Elgin',
    subfield: 'understanding-explainability',
    noviceExplanation:
      'Wait—can you *understand* physics using a model you know is literally false? Physicists use ideal gases (pretending molecules have zero size!) and frictionless ramps every day. Henk de Regt says understanding is a *practical skill* to feel how a theory behaves qualitatively (no 3D mental pictures required). Catherine Elgin says false models can be *true enough* like a subway map. Kareem Khalifa pushes back: deep down, understanding must still track true explanations!',
    expertDefense:
      'De Regt (2017) rescues understanding from subjective psychologism via the pragmatic *Criterion of Intelligibility* (recognizing qualitative consequences without exact computation, decoupling intelligibility from mandatory visualizability via Heisenberg/Dirac quantum mechanics). Elgin (2017) defends *non-factive exemplification* ("felicitous falsehoods" calibrated in reflective equilibrium), Wilkenfeld (2013) grounds understanding in counterfactual *representational manipulability*, while Khalifa (2017) defends *quasi-factive explanationism* reducing idealized insight to true approximate propositions.',
    socraticSequence: [
      'Why did Hempel exile "understanding" to psychology, and how does de Regt\'s *qualitative-consequence skill* avoid subjective "Aha!" illusions?',
      'Name one literal falsehood on a London or Tokyo subway map—and explain Elgin\'s claim that fixing that falsehood would *hurt* your understanding.',
      'How does Khalifa\'s *de-idealization / true-surrogate* strategy try to keep understanding strictly factive despite ideal gases?',
    ],
    memorableAnalogy:
      'A caricaturist exaggerates a politician\'s nose deliberately (non-factive distortion) so you recognize them faster across a crowded street than from a blurry literal snapshot.',
    commonAudienceTrap:
      'Conflating Elgin\'s disciplined *felicitous falsehoods* with anything-goes postmodern relativism, or assuming de Regt requires mental pictures in 3D space.',
  },
  {
    id: 'script-humphreys-creel-sullivan',
    topic: 'Opening the Wrong Box: Humphreysian Opacity, Creel\'s 3 Axes & Sullivan\'s Link Uncertainty',
    subfield: 'understanding-explainability',
    noviceExplanation:
      'Suppose an AI company open-sources every line of code and all 70 billion weights. Is it transparent now? Not even close! Paul Humphreys explains why: human brains simply cannot trace billions of nonlinear math steps (*essential opacity*). Kathleen Creel adds that "transparency" actually splits into three separate questions (What goal? How built? What happened on *this* run?). Best of all, Emily Sullivan proves even a crystal-clear 3-line decision tree fails scientific understanding if it relies on hospital ruler marks instead of real disease causes!',
    expertDefense:
      'Humphreys (2009) separates legal secrecy from *essential epistemic opacity* born of superhuman speed and analytic intractability. Creel (2020) disaggregates computational access into *Functional*, *Structural*, and *Run* transparency. Sullivan (2022) proves a double dissociation between *implementation opacity* and *link uncertainty* (empirical evidence bridging internal cues to world causes), while Durán & Pozzi (2021) anchor warranted trust under irreducible opacity in *computational reliabilism* (V&V, robustness, external trials).',
    socraticSequence: [
      'Why does publishing an open-weights frontier model leave Humphreysian *essential epistemic opacity* completely intact?',
      'Which of Creel\'s three axes breaks when GPU floating-point non-determinism and unlogged preprocessing alter a patient\'s credit or clinical score?',
      'Design a 100% glass-box 2-line rule that suffers catastrophic *link uncertainty*—what exact empirical test closes Sullivan\'s gap?',
    ],
    memorableAnalogy:
      'Giving someone a microscope to inspect a broken wristwatch\'s brass gears (Structural transparency) still doesn\'t tell them why the train arrived late (Link Uncertainty).',
    commonAudienceTrap:
      'Equating open-source weights with epistemic surveyability, or thinking LIME/SHAP heatmaps automatically validate real-world causal claims.',
  },
  {
    id: 'script-marr-causal-abstraction-scale',
    topic: 'Marr\'s Levels, Depth-vs.-Intelligibility & Mechanistic Causal Abstraction',
    subfield: 'understanding-explainability',
    noviceExplanation:
      'Trying to explain an AI by printing all `10^11` weights is like explaining a traffic jam by printing every piston stroke in 10,000 cars—more detail *kills* understanding! David Marr split explanation into Goal, Algorithm, and Hardware. Today\'s best interpretability borrows Pearl and Woodward to test *Causal Abstraction*: find the high-level symbolic gear inside the network, poke it, and check if the network behaves identically to poking the clean human flowchart.',
    expertDefense:
      'Complex computational models force a structural trade-off between raw micro-fidelity and human intelligibility (Batterman, Elgin, Potochnik), while end-to-end SGD ("hardware lottery") entangles Marr\'s Implementational and Algorithmic tiers. To bridge scales rigorously without post-hoc surrogate theater (Adebayo, Slack), Rubenstein–Geiger *Causal Abstraction* aligns high-level causal variables with distributed neural subspaces via *interchange interventions*—yet still confronts Baumgartner-style superposition entanglement and second-order auto-labeling opacity.',
    socraticSequence: [
      'When Rudin shows sparse glass-box trees match black boxes on *tabular* credit data, why does the depth-vs.-intelligibility trade-off still bite hard on 100B-parameter vision/language models?',
      'How does Adebayo\'s weight-randomization sanity check expose the gap between *plausibility* and *faithfulness* in saliency maps?',
      'In Causal Abstraction, what proves a neural subspace truly implements a symbolic carry-bit rather than merely correlating with it?',
    ],
    memorableAnalogy:
      'A 1:1 scale paper map of Manhattan is 100% accurate and 0% pocketable; Causal Abstraction builds a verified subway map where pulling a station lever switches the real underground track.',
    commonAudienceTrap:
      'Assuming a universal accuracy-interpretability trade-off even on clean tabular data (refuted by Rudin), or mistaking passive linear probe accuracy for verified causal abstraction.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Epistemic Relativization Creep (K-Dependence)',
    subfield: 'covering-law-unification',
    mechanics:
      'Whenever an explanatory rule conditions on "what the community currently knows (K)"—like Hempel\'s IS Maximal Specificity—ignorance can manufacture fake "explanations" that disappear the moment new facts are learned.',
    canonicalExamples: ['Hempel\'s IS Maximal Specificity (RMS)', 'Early incomplete mechanism sketches'],
    recognitionCue: 'Check whether learning a new true background fact *destroys* the alleged explanation rather than enriching it.',
    teachingHook: 'If adding true knowledge breaks your explanation, you had an epistemic guess, not an ontic cause.',
    linkedConceptIds: ['is-maximal-specificity', 'salmon-statistical-relevance'],
  },
  {
    name: 'Low-Probability Screening Trap',
    subfield: 'covering-law-unification',
    mechanics:
      'Confusing high conditional probability (`P(E | C) > 0.5`) with causal/statistical relevance (`P(E | C) != P(E | ~C)`), wrongly ruling rare causal outcomes inexplicable.',
    canonicalExamples: ['Untreated syphilis -> ~25% paresis', 'Rare quantum alpha-decay', 'Smoking -> lung cancer'],
    recognitionCue: 'Compare `P(E | C)` against `P(E | ~C)` rather than against `0.5`.',
    teachingHook: 'Going from 0% to 25% explains way more than going from 49% to 51%.',
    linkedConceptIds: ['syphilis-paresis-low-probability', 'railton-ideal-explanatory-text'],
  },
  {
    name: 'Counterfactual Smuggling in Physicalism',
    subfield: 'covering-law-unification',
    mechanics:
      'Physicalist attempts to define causation using purely actual physics secretly re-import modal counterfactuals ("*would* transmit a mark if altered"), forcing purists like Dowe toward actual conserved quantities.',
    canonicalExamples: ['Salmon\'s mark-transmission "capable of" clause', 'Goodman\'s lawlike dispositions'],
    recognitionCue: 'Spot modal words ("would", "capable", "invariant") inside supposedly non-modal definitions.',
    teachingHook: 'Scratch away "capable of" and a counterfactual pops right out.',
    linkedConceptIds: ['causal-mechanical-mark-transmission', 'dowe-conserved-quantity'],
  },
  {
    name: 'Time-Reversal & Retrodiction Blindness',
    subfield: 'covering-law-unification',
    mechanics:
      'Because fundamental deterministic differential equations run smoothly forward and backward in time, purely syntactic or global-compression models struggle to explain why past causes explain future effects asymmetrically.',
    canonicalExamples: ['Barnes\'s retrodictive critique of Kitcher', 'Flagpole/Shadow optical reversibility'],
    recognitionCue: 'Reverse the time variable `t -> -t`: does the explanatory framework still treat past->future asymmetrically?',
    teachingHook: 'Equations don\'t carry arrows of time unless thermodynamics, boundaries, or interventions supply them.',
    linkedConceptIds: ['kitcher-unificationism-stringency', 'dn-asymmetry-irrelevance-counterexamples'],
  },
  {
    name: 'Backup-Cause Masking (Preemption & Overdetermination)',
    subfield: 'causal-mechanistic',
    mechanics:
      'When a redundant backup cause waits in the wings, naive "if C hadn\'t happened, E wouldn\'t have happened" fails—masking genuine actual causation unless timing/manner influence or structural equations intervene.',
    canonicalExamples: ['Suzy & Billy rock-throwing late preemption', 'Simultaneous firing-squad overdetermination', 'Schaffer trumping'],
    recognitionCue: 'Ask: "Did a standby cause vanish only *because* the real cause struck first?"',
    teachingHook: 'Backup causes fool naive counterfactuals like an understudy hides who actually played Hamlet tonight.',
    linkedConceptIds: ['lewis-counterfactual-preemption', 'pearl-scm-do-calculus'],
  },
  {
    name: 'Vertical-vs.-Horizontal Category Slip',
    subfield: 'causal-mechanistic',
    mechanics:
      'Treating synchronic part-whole constitutive realization ("vertical") as if it were diachronic billiard-ball causation ("horizontal"), triggering Baumgartner fat-handedness paradoxes or spooky downward-causation myths.',
    canonicalExamples: ['NMDA receptors constituting spatial memory vs. causal stimuli', 'Supervenient S vs. subvening X under interventions'],
    recognitionCue: 'Check spatial containment: if X is *physically inside* S while S happens, you are looking vertically, not horizontally across time.',
    teachingHook: 'Parts don\'t precede the whole like dominoes; they *compose* the whole simultaneously.',
    linkedConceptIds: ['craver-mutual-manipulability', 'baumgartner-fat-handedness-craver'],
  },
  {
    name: 'Asymptotic Detail-Erasure (Universality)',
    subfield: 'causal-mechanistic',
    mechanics:
      'Contrary to micro-reductionism, taking coarse-grained or continuum limits strips away heterogeneous substrate chemistry so shared dimension and symmetry dictate universal macro-laws.',
    canonicalExamples: ['Batterman\'s RG fixed points across boiling water & magnets', 'Central Limit Theorem / random matrix universality'],
    recognitionCue: 'Ask why totally unrelated physical materials obey *identical* quantitative exponents or distributions.',
    teachingHook: 'Sometimes you must blur your eyes mathematically to see the universal pattern micro-physics hides.',
    linkedConceptIds: ['batterman-asymptotic-rg-universality', 'lange-modal-distinctively-math'],
  },
  {
    name: 'Interchange-Intervention Level Locking',
    subfield: 'causal-mechanistic',
    mechanics:
      'Validating that a high-level human-readable algorithm truly lives inside a distributed network by requiring `do`-interventions on macro-variables to commute identically with subspace patching on micro-activations.',
    canonicalExamples: ['Rubenstein–Geiger Causal Abstraction', 'Distributed Alignment Search (DAS) in transformers'],
    recognitionCue: 'Never stop at passive probe accuracy—patch the aligned subspace between two contrasting inputs!',
    teachingHook: 'Correlation reads the mind passively; interchange patching swaps gears mid-flight to test identity.',
    linkedConceptIds: ['causal-abstraction-geiger-rubenstein', 'woodward-interventionism'],
  },
  {
    name: 'Psychologism vs. Pragmatic Skill Split',
    subfield: 'understanding-explainability',
    mechanics:
      'Rejecting uncheckable subjective "Aha!" feelings of familiarity while rescuing understanding objectively via *testable qualitative inferential skill* or *counterfactual representational manipulability*.',
    canonicalExamples: ['De Regt\'s CIT on quantum operators', 'Wilkenfeld\'s counterfactual model manipulation'],
    recognitionCue: 'Replace "Does it feel intuitive?" with "Can the user predict qualitative shifts without grinding brute math?"',
    teachingHook: 'Understanding isn\'t a warm glow in the chest—it\'s steering a theory accurately around curves.',
    linkedConceptIds: ['de-regt-contextual-understanding', 'wilkenfeld-representational-manipulability'],
  },
  {
    name: 'Felicitous Distortion vs. De-Idealization Ping-Pong',
    subfield: 'understanding-explainability',
    mechanics:
      'Every classic scientific idealization triggers a two-step dialectic: non-factivists show the literal falsehood *exemplifies* pattern structure cleanly, while factivists translate the payoff into true approximate counterfactuals.',
    canonicalExamples: ['Ideal Gas Law (`PV = nRT`)', 'Hardy–Weinberg infinite populations', 'Subway maps'],
    recognitionCue: 'Ask whether the user understands *directly through* the distortion (Elgin) or via hedged true bounds (Khalifa).',
    teachingHook: 'The subway map lies about distances *so* you can grasp connectivity in two seconds.',
    linkedConceptIds: ['elgin-nonfactive-true-enough', 'khalifa-explanationism-understanding'],
  },
  {
    name: 'Plausibility Theater vs. Causal Faithfulness',
    subfield: 'understanding-explainability',
    mechanics:
      'Human-friendly explanations (saliency heatmaps, LIME lines, fluent LLM rationales) optimize for *convincingness* (`plausibility`) while potentially decoupling completely from true internal computation (`faithfulness`).',
    canonicalExamples: ['Adebayo weight-randomization sanity failures', 'Slack et al. adversarial LIME/SHAP scaffolding', 'Turpin unfaithful CoT'],
    recognitionCue: 'Randomize weights or perturb off-manifold cues: if the pretty explanation barely flinches, it\'s theater.',
    teachingHook: 'A convincing alibi isn\'t proof—stress-test whether the explanation tracks real internal weights.',
    linkedConceptIds: ['posthoc-surrogates-vs-causal-faithfulness', 'mechanistic-interpretability-explanatory-levels'],
  },
  {
    name: 'Second-Order Interpretability Opacity',
    subfield: 'understanding-explainability',
    mechanics:
      'Using an unverified opaque AI system (e.g., an LLM auto-labeler) to summarize features of another opaque AI system trades first-order incomprehensibility for fluent *second-order opacity*.',
    canonicalExamples: ['LLM auto-labeling of Sparse Autoencoder features', 'Surrogate-on-surrogate explanation chains'],
    recognitionCue: 'Count how many opaque black boxes sit between the raw computation and your human summary.',
    teachingHook: 'Hiring an opaque translator to interpret an opaque oracle doubles the trust gap unless audited causally.',
    linkedConceptIds: ['humphreys-epistemic-opacity', 'mechanistic-interpretability-explanatory-levels'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'mind-metaphysics-dualism',
    targetSuiteTitle: 'Metaphysics of Mind, Dualism & Mental Causation',
    bridgeConcept: 'Yablo–Craver Proportionality vs. Kim\'s Exclusion Problem',
    structuralParallel:
      'Jaegwon Kim\'s causal exclusion argument pits mental macro-causes against micro-neural realizers; Yablo\'s proportionality (Suite 17) directly replies that macro-causes ("red", "deciding to wave") out-compete hyper-specific neural micro-states on explanatory counterfactual fit.',
    keyContrast:
      'Suite 01 examines metaphysical supervenience and dualist/physicalist ontology; Suite 17 operationalizes interventionist proportionality and Baumgartner\'s fat-handedness across explanatory levels.',
    teachingBridge:
      'Bring Sophie the pigeon into the Kim exclusion seminar—proportionality shows why higher-level explanations aren\'t redundant echoes of micro-physics.',
  },
  {
    targetSuiteId: 'cogsci-computation-dynamics',
    targetSuiteTitle: 'Computational Mind, Connectionism & Dynamical Systems',
    bridgeConcept: 'Marr\'s Three Levels & Bechtel\'s Dynamic Mechanisms',
    structuralParallel:
      'Cognitive science splits between Marrian computational/algorithmic decomposition and dynamical-systems differential equations; Bechtel & Abrahamsen\'s dynamic mechanistic explanation bridges both by embedding differential dynamics inside concrete organized parts.',
    keyContrast:
      'Suite 04 focuses on architectures of cognition (Fodor vs. connectionism vs. dynamicalism); Suite 17 focuses on general norms of explanatory adequacy, topology, and causal abstraction across sciences.',
    teachingBridge:
      'Contrast van Gelder\'s anti-mechanist Watt governor (Suite 04) with Bechtel\'s dynamic circadian-clock mechanism (Suite 17).',
  },
  {
    targetSuiteId: 'cogsci-4e-predictive',
    targetSuiteTitle: '4E Cognition, Predictive Processing & Embodied Agency',
    bridgeConcept: 'De Regt\'s Pragmatic Skill & Representational Manipulability',
    structuralParallel:
      'Both de Regt\'s skill-based scientific understanding and 4E/pragmatic cognition reject disembodied spectator epistemology, treating cognitive grasp as active mastery of qualitative system affordances rather than passive sentence storage.',
    keyContrast:
      'Suite 05 investigates embodied/extended/predictive mind architectures; Suite 17 analyzes theory intelligibility, idealizations, and computational opacity in scientific modeling.',
    teachingBridge:
      'Compare de Regt\'s Feynman-diagram skill with skilled sensorimotor mastery of a physical tool.',
  },
  {
    targetSuiteId: 'neuro-consciousness-agency',
    targetSuiteTitle: 'Neurophilosophy: Consciousness, Free Will & Moral Agency',
    bridgeConcept: 'Topological Network Explanations & Interlevel Lesion/Optogenetics',
    structuralParallel:
      'Explaining global workspace ignition or conscious integration relies on combining local neural-circuit interventions (Woodward/Craver) with global graph-topological properties (Kostić/Huneman small-worldness).',
    keyContrast:
      'Suite 08 targets neural correlates of consciousness and Libet-style volition; Suite 17 formalizes the causal-vs.-constitutive and topological criteria validating those neuroscientific explanations.',
    teachingBridge:
      'Ask whether global neural synchrony is an etiological cause, a constitutive mechanism (Craver), or a topological invariant (Kostić).',
  },
  {
    targetSuiteId: 'ai-foundations-semantics',
    targetSuiteTitle: 'Foundations of AI, Symbols, Grounding & Reasoning',
    bridgeConcept: 'Structural Causal Models vs. Pure Statistical Association',
    structuralParallel:
      'The classical Symbolic vs. Statistical AI divide maps directly onto Pearl\'s Ladder of Causation: pure curve-fitting stays on Rung 1 (`P(Y | X)`), whereas causal reasoning and counterfactual planning demand Rung 2 (`do(X)`) and Rung 3 structural models.',
    keyContrast:
      'Suite 10 covers Turing, Searle, frame problem, and symbol grounding; Suite 17 provides the formal interventionist, covering-law, and opacity foundations explaining why association underdetermines causal explanation.',
    teachingBridge:
      'Use Pearl\'s 3 rungs to show why scaling Rung-1 correlations alone never automatically solves Rung-2 counterfactual interventions.',
  },
  {
    targetSuiteId: 'ai-ethics-fairness-opacity',
    targetSuiteTitle: 'AI Ethics: Algorithmic Fairness, Opacity & Autonomy',
    bridgeConcept: 'Creel\'s Transparency Axes, Post-Hoc Faithfulness & Reliabilism',
    structuralParallel:
      'Ethical demands for algorithmic accountability (GDPR Art. 22, EU AI Act Art. 86, Rudin\'s glass-box imperative, Slack\'s adversarial LIME/SHAP attacks) depend directly on philosophical distinctions between plausibility vs. faithfulness, Creel\'s Run transparency, and Sullivan\'s link uncertainty.',
    keyContrast:
      'Suite 14 centers on distributive justice, algorithmic fairness impossibilities, and human autonomy; Suite 17 unpacks the philosophy-of-science epistemology of explanation, opacity, and reliabilist justification.',
    teachingBridge:
      'Show learners that "fairwashing" via LIME/SHAP is the socio-ethical twin of Jacovi & Goldberg\'s *plausibility-without-faithfulness* failure.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-rms-vs-homogeneous',
    trapName: 'RMS–Homogeneity Conflation',
    subfield: 'covering-law-unification',
    severity: 'Subtle',
    confusedPair: 'Hempel\'s Maximal Specificity (Epistemic K) vs. Salmon\'s Homogeneous Cell (Objective)',
    whySmartLearnersFallForIt:
      'Both rules command you to "use the narrowest relevant reference class," making them sound identical on a quick read.',
    exactDistinction:
      'Hempel\'s RMS restricts reference classes to what *knower K currently knows*, making IS explanations epistemically relative; Salmon\'s SR requires *objectively homogeneous* physical partitions regardless of human ignorance.',
    primarySourceDisproof: 'Carl Hempel (1965) vs. Wesley Salmon (1971).',
    quickDiagnosticTest: 'Ask: "Does the reference class change if an omniscient scientist enters the room?" Yes for Hempel (K changes); No for Salmon (objective homogeneity doesn\'t care about K).',
    argueToExposeIt: 'Point out that two doctors with different lab tests give *incompatible* IS explanations under Hempel\'s RMS, whereas Salmon aims for one objective partition.',
  },
  {
    id: 'dist-mark-vs-conserved-quantity',
    trapName: 'Mark-Transmission Counterfactual Blindspot',
    subfield: 'covering-law-unification',
    severity: 'Subtle',
    confusedPair: 'Salmon\'s Mark Transmission (CM) vs. Dowe\'s Conserved Quantity (CQ)',
    whySmartLearnersFallForIt:
      'Both distinguish causal processes from moving-shadow pseudo-processes via physical world-lines, so learners treat Dowe as a minor footnote.',
    exactDistinction:
      'Salmon\'s "capable of transmitting a mark" smuggles in unreduced *counterfactuals* ("would persist if marked"); Dowe eliminates counterfactuals entirely by defining causal processes through *actual* possession/exchange of conserved physical quantities.',
    primarySourceDisproof: 'Philip Kitcher (1989) critique; Phil Dowe, Physical Causation (2000).',
    quickDiagnosticTest: 'Look for modal phrasing ("capable of", "would") vs. actual conserved-quantity exchange (energy, momentum, charge).',
    argueToExposeIt: 'Show why an *unmarked* flying arrow still counts as causal under Dowe (it carries actual momentum) without needing hypothetical chalk tests.',
  },
  {
    id: 'dist-unification-without-stringency',
    trapName: 'Promiscuous Unification Trap',
    subfield: 'covering-law-unification',
    severity: 'Classic',
    confusedPair: 'Minimal Pattern Count Alone vs. Stringency-Constrained Unification (Kitcher)',
    whySmartLearnersFallForIt:
      'If unification means "explain lots of facts with fewer patterns," learners assume pattern count = 1 is automatically optimal.',
    exactDistinction:
      'Without *stringency* (strict schematic structure and filling instructions), a trivial catch-all template ("God willed P; therefore P" or "P; therefore P") achieves pattern count = 1 while explaining nothing.',
    primarySourceDisproof: 'Philip Kitcher, "Explanatory Unification" (1981).',
    quickDiagnosticTest: 'Test whether the proposed 1-pattern schema puts substantive structural constraints on how different domains share derivations.',
    argueToExposeIt: 'Hand an opponent the 1-line template "Whatever occurs, X; therefore X" and watch stringency rescue Kitcher.',
  },
  {
    id: 'dist-contrast-means-truth-relativism',
    trapName: 'Pragmatic Truth-Relativism Strawman',
    subfield: 'covering-law-unification',
    severity: 'Classic',
    confusedPair: 'Contrastive Explanatory Selection (van Fraassen) vs. Subjective Truth Relativism',
    whySmartLearnersFallForIt:
      'Hearing "explanation is relative to context and contrast class" makes learners think van Fraassen claims facts themselves depend on who asks.',
    exactDistinction:
      'van Fraassen requires topic P_k to be objectively true and every foil in contrast class X false; context selects *which question* (X, R) we ask, while empirical reality decides whether an answer favors P_k.',
    primarySourceDisproof: 'Bas C. van Fraassen, The Scientific Image (1980), Ch. 5.',
    quickDiagnosticTest: 'Ask: "Does shifting from Why Adam vs. Eve to Why Apple vs. Pear change whether Adam actually ate the apple?" No.',
    argueToExposeIt: 'Show how a spotlight selects which true fact to illuminate without fabricating facts.',
  },
  {
    id: 'dist-ideal-intervention-needs-humans',
    trapName: 'Anthropocentric Intervention Myth',
    subfield: 'causal-mechanistic',
    severity: 'Classic',
    confusedPair: 'Literal Human Lab Experimentation vs. Woodwardian Ideal Intervention',
    whySmartLearnersFallForIt:
      'The word "intervention" evokes white coats and pipettes, tempting learners to claim astronomy, geology, or cosmology have no interventions.',
    exactDistinction:
      'Woodward defines ideal interventions conceptually/mathematically via arrow-breaking independence, explicitly embracing *natural interventions* (asteroid impacts, genetic mutations, lunar tides) and counterfactual manipulations without human hands.',
    primarySourceDisproof: 'James Woodward, Making Things Happen (2003), Ch. 3 & 5.',
    quickDiagnosticTest: 'Check whether the structural equation change `do(Moon_Distance = 2x)` is physically/conceptually well-defined even if humans lack rockets to move the Moon.',
    argueToExposeIt: 'Ask: "Did the Chicxulub asteroid need a human scientist holding a lever to intervene causally on dinosaur extinction?"',
  },
  {
    id: 'dist-preemption-vs-overdetermination',
    trapName: 'Preemption–Overdetermination Mix-Up',
    subfield: 'causal-mechanistic',
    severity: 'Subtle',
    confusedPair: 'Late Preemption (Asymmetric Winner + Blocked Backup) vs. Symmetric Overdetermination',
    whySmartLearnersFallForIt:
      'Both involve two lethal/sufficient causes and break simple "but-for" counterfactuals ("if A hadn\'t happened, E still would have occurred").',
    exactDistinction:
      'In *preemption* (Suzy beats Billy by 10 ms), only Suzy\'s causal process completes and *prevents* Billy\'s from succeeding; in *symmetric overdetermination* (two identical bullets hit simultaneously), *both* processes run to completion symmetrically.',
    primarySourceDisproof: 'David Lewis (1973, 2000); Jonathan Schaffer (2000).',
    quickDiagnosticTest: 'Ask: "Did the second process actually strike/complete the effect, or did the first process cut it off?"',
    argueToExposeIt: 'Show that in late preemption, Lewisian *influence* (timing sensitivity) cleanly fingers Suzy, whereas symmetric simultaneous bullets defeat even timing tweaks.',
  },
  {
    id: 'dist-mdc-dualism-is-cartesian',
    trapName: 'Cartesian Mechanism Misreading',
    subfield: 'causal-mechanistic',
    severity: 'Classic',
    confusedPair: 'MDC Ontological Dualism (Entities + Activities) vs. Cartesian Mind–Body Dualism',
    whySmartLearnersFallForIt:
      'Philosophy students hear "dualism" and reflexively think Descartes (immaterial soul vs. physical body).',
    exactDistinction:
      'Machamer, Darden & Craver\'s "dualism" is strictly physical/naturalistic: mechanisms require *both* concrete parts/things (entities) and productive dynamic changes (activities), rejecting pure substance-only or pure process-only metaphysics.',
    primarySourceDisproof: 'Machamer, Darden & Craver, "Thinking about Mechanisms" (2000).',
    quickDiagnosticTest: 'Check whether both sides of the pair are physical/biological (e.g., ion channel + opening) rather than body + immaterial soul.',
    argueToExposeIt: 'Laughingly clarify: "Entities = nouns (enzymes); Activities = verbs (catalyzing)—zero Cartesian ghosts invited!"',
  },
  {
    id: 'dist-fat-handedness-lab-clumsiness',
    trapName: 'Fat-Handedness Hardware Error',
    subfield: 'causal-mechanistic',
    severity: 'Lethal',
    confusedPair: 'Practical Experimental Imprecision vs. Baumgartner\'s Metaphysical Fat-Handedness',
    whySmartLearnersFallForIt:
      'The phrase "fat-handed" sounds like clumsy micro-electrodes accidentally bumping adjacent neurons.',
    exactDistinction:
      'Baumgartner\'s fat-handedness is a *conceptual consequence of supervenience*: even an infinitely sharp laser cannot change higher-level mental/system state S without simultaneously altering its subvening lower-level realization base X.',
    primarySourceDisproof: 'Michael Baumgartner & Alexander Gebharter, BJPS (2016).',
    quickDiagnosticTest: 'Ask: "Would better nanotechnology cure fat-handedness?" If no—because S *supervenes* on X—it is Baumgartner\'s logical problem.',
    argueToExposeIt: 'Use the choir analogy: no matter how surgical your baton, you cannot raise the choir\'s chord volume without individual singers singing louder simultaneously.',
  },
  {
    id: 'dist-noncausal-means-mystical-force',
    trapName: 'Platonist Force Caricature',
    subfield: 'causal-mechanistic',
    severity: 'Subtle',
    confusedPair: 'Non-Causal Modal/Topological Constraint (Lange/Kostić) vs. Mathematical Psychokinesis',
    whySmartLearnersFallForIt:
      'Critics ask "How can an abstract number 23 or graph degree *cause* a farmer or brain to fail?"',
    exactDistinction:
      'Non-causal explanations explicitly *deny* that numbers or graphs act as efficient causes pushing molecules around; instead, they explain by exhibiting *stronger modal constraints* or *structural realization invariants* bounding all possible physical trajectories.',
    primarySourceDisproof: 'Marc Lange, Because Without Cause (2017); Daniel Kostić (2020).',
    quickDiagnosticTest: 'Replace "23 pushed her hands" with "no causal trajectory under any physics can partition 23 uncut items into 3 equal integers."',
    argueToExposeIt: 'Ask whether checkerboard parity pushes dominoes with an invisible hand—no, it constrains what configurations can exist!',
  },
  {
    id: 'dist-aha-feeling-is-understanding',
    trapName: 'Subjective "Aha!" Psychologism',
    subfield: 'understanding-explainability',
    severity: 'Classic',
    confusedPair: 'Psychological Feeling of Familiarity vs. De Regt\'s Pragmatic Intelligibility Skill',
    whySmartLearnersFallForIt:
      'Everyday English uses "I understand" for the warm inner click of feeling satisfied after hearing a story.',
    exactDistinction:
      'Hempel and Trout exposed "Aha!" feelings as epistemically worthless (false myths feel cozy!); de Regt anchors understanding in an *objective pragmatic skill* to recognize qualitative consequences of a theory without exact calculation.',
    primarySourceDisproof: 'J. D. Trout (2002); Henk de Regt (2017), Ch. 2.',
    quickDiagnosticTest: 'Test the agent on a novel qualitative perturbation: if their "Aha!" fails to anticipate how changing parameter k shifts the system, they lacked understanding.',
    argueToExposeIt: 'Point out that astrology fans get strong "Aha!" feelings—skill-based qualitative prediction separates real understanding from comforting illusions.',
  },
  {
    id: 'dist-elgin-equals-anything-goes',
    trapName: 'Anti-Factive Relativism Confusion',
    subfield: 'understanding-explainability',
    severity: 'Subtle',
    confusedPair: 'Elgin\'s Felicitous Falsehoods ("True Enough") vs. Arbitrary Fiction / Post-Truth',
    whySmartLearnersFallForIt:
      'Saying "false statements can yield genuine understanding" sounds dangerously close to defending misinformation.',
    exactDistinction:
      'Elgin restricts felicitous falsehoods strictly to calibrated idealizations that *exemplify* real-world structural relations and pass rigorous empirical *reflective equilibrium*—arbitrary falsehoods fail exemplification utterly.',
    primarySourceDisproof: 'Catherine Z. Elgin, True Enough (2017), Ch. 2 & 12.',
    quickDiagnosticTest: 'Ask: "Does this distortion strip away irrelevant noise to highlight a real empirical dependency (subway map), or invent fake facts?"',
    argueToExposeIt: 'Compare a straight-line subway map (felicitous falsehood) with a map showing stations that don\'t exist (unacceptable error).',
  },
  {
    id: 'dist-accuracy-interpretability-always-trades',
    trapName: 'Universal Accuracy–Interpretability Dogma',
    subfield: 'understanding-explainability',
    severity: 'Subtle',
    confusedPair: 'Tabular Structured Tasks (Rudin) vs. High-Dimensional Foundation Models (Humphreys)',
    whySmartLearnersFallForIt:
      'Tech slides routinely draw a fake universal curve claiming black boxes *always* beat glass-box models in accuracy.',
    exactDistinction:
      'Cynthia Rudin proved that on structured tabular data (credit, criminal justice, clinical scores), sparse interpretable models routinely *match* black-box accuracy; the genuine depth-vs.-intelligibility trade-off bites mainly on unstructured raw pixels, waveforms, and 100B-parameter language modeling.',
    primarySourceDisproof: 'Cynthia Rudin, Nature Machine Intelligence (2019).',
    quickDiagnosticTest: 'Check the input modality: structured meaningful features (check Rudin!) vs. raw unstructured pixels/tokens (Humphreysian opacity bites).',
    argueToExposeIt: 'Ask to see the tabular benchmark—if a 5-feature RiskSLIM scorecard matches XGBoost, the "trade-off" is a lazy engineering excuse.',
  },
  {
    id: 'dist-plausibility-equals-faithfulness',
    trapName: 'XAI Plausibility–Faithfulness Collapse',
    subfield: 'understanding-explainability',
    severity: 'Lethal',
    confusedPair: 'Human-Convincing Explanation Story (Plausibility) vs. True Causal Trace (Faithfulness)',
    whySmartLearnersFallForIt:
      'Human evaluators naturally reward explanations that highlight intuitive objects or read like crisp essays.',
    exactDistinction:
      'Adebayo et al. (2018) and Slack et al. (2020) proved saliency maps and LIME/SHAP surrogates can produce hyper-plausible outputs even on randomized weights or adversarial biased models—requiring causal ablation/interchange tests for faithfulness.',
    primarySourceDisproof: 'Adebayo et al. (2018); Slack et al. (2020); Jacovi & Goldberg (2020).',
    quickDiagnosticTest: 'Randomize the last layer\'s weights or inject a hidden off-manifold cue: does the explanation change meaningfully?',
    argueToExposeIt: 'Cite Turpin et al.\'s CoT + Adebayo\'s edge-detector saliency maps: eloquent lies and pretty outlines prove zero causal faithfulness.',
  },
  {
    id: 'dist-reliabilism-means-blind-trust',
    trapName: 'Reliabilism–Blind-Faith Strawman',
    subfield: 'understanding-explainability',
    severity: 'Classic',
    confusedPair: 'Durán & Pozzi\'s Computational Reliabilism vs. Uncritical Vendor Trust',
    whySmartLearnersFallForIt:
      'Hearing "we can justify trusting opaque black boxes without step-by-step transparency" sounds like surrendering safety oversight.',
    exactDistinction:
      'Computational reliabilism explicitly *forbids* blind trust: epistemic warrant requires stringent independent V&V, distribution-shift robustness trials, scientific coherence checks, and ongoing external clinical/empirical auditing.',
    primarySourceDisproof: 'Juan M. Durán & Karin R. Pozzi (2021).',
    quickDiagnosticTest: 'Check whether independent external calibration trials and V&V protocols exist; without them, reliabilism rejects trust outright.',
    argueToExposeIt: 'Remind critics: nobody traces every quantum-spin equation inside an MRI scanner, yet nobody trusts an uncalibrated MRI without phantom trials either!',
  },
];

