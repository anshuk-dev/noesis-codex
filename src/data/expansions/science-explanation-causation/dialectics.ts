import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-salmon-sr-to-dowe-cq',
    title: 'From Statistical Relevance to Mark Transmission & Conserved Quantities',
    subfield: 'covering-law-unification',
    arcSummary:
      'Traces Wesley Salmon\'s thirty-year odyssey to purge Hempel\'s probability-threshold errors and counterfactuals from physical causal explanation, culminating in Phil Dowe\'s Conserved Quantity refinement.',
    synthesisTakeaway:
      'Statistics alone strips irrelevance (John Jones), physical marks enforce causal direction (shadows vs. baseballs), and conserved quantities strip out counterfactual circularity.',
    linkedConceptIds: [
      'syphilis-paresis-low-probability',
      'salmon-statistical-relevance',
      'causal-mechanical-mark-transmission',
      'dowe-conserved-quantity',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Statistical Relevance Over High Probability',
        thinkerOrText: 'Wesley Salmon (1971)',
        claim: 'Explanation partitions events into objectively homogeneous reference cells where factors alter outcome probabilities—solving 25% syphilis/paresis and screening off birth-control pills.',
        transitionWhy: 'Still cannot explain why falling barometers correlate symmetrically without causing storms.',
      },
      {
        stepNumber: 2,
        label: 'Causal Processes via Mark Transmission',
        thinkerOrText: 'Wesley Salmon (1984)',
        claim: 'Anchors causal direction in continuous spacetime processes capable of transmitting local structural marks across interactions.',
        transitionWhy: 'Critics expose a hidden counterfactual ("*would* persist if marked") inside mark transmission.',
      },
      {
        stepNumber: 3,
        label: 'Conserved Quantity World-Lines',
        thinkerOrText: 'Phil Dowe (2000)',
        claim: 'Defines causal processes and interactions strictly via actual possession and exchange of conserved physical quantities (energy, momentum, charge).',
        transitionWhy: 'Cleanses physical causation of counterfactuals—yet faces challenges scaling up to omissions and special sciences.',
      },
    ],
  },
  {
    id: 'chain-mdc-to-craver-baumgartner',
    title: 'New Mechanism Arc: From Entities & Activities to Mutual Manipulability & Fat-Handedness',
    subfield: 'causal-mechanistic',
    arcSummary:
      'Follows how New Mechanists replaced physics-style covering laws with biological entity-activity mechanisms, formalized interlevel constitution via Craver\'s Mutual Manipulability, and confronted Baumgartner\'s fat-handedness crisis.',
    synthesisTakeaway:
      'Interlevel constitutive relevance requires bidirectional experimental access, yet supervenience forces philosophers to adapt single-variable causal DAG rules for mereological part-whole wholes.',
    linkedConceptIds: [
      'mdc-mechanisms-activities',
      'bechtel-dynamic-mechanisms',
      'craver-mutual-manipulability',
      'baumgartner-fat-handedness-craver',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Productive Continuity of Entities & Activities',
        thinkerOrText: 'Machamer, Darden & Craver (2000)',
        claim: 'Biologists explain by tracing organized entities performing activities from setup to termination, turning incomplete sketches into validated schemas.',
        transitionWhy: 'Leaves open which lower-level spatial parts genuinely *constitute* a higher-level system capacity vs. sitting along as inert bystanders.',
      },
      {
        stepNumber: 2,
        label: 'Bidirectional Mutual Manipulability',
        thinkerOrText: 'Carl F. Craver (2007)',
        claim: 'Part X constitutively belongs to whole S iff bottom-up intervention on X shifts S AND top-down intervention on S shifts X.',
        transitionWhy: 'Imports Woodward\'s surgical ideal intervention vertically across supervenient levels.',
      },
      {
        stepNumber: 3,
        label: 'Fat-Handedness & Interlevel Refinement',
        thinkerOrText: 'Baumgartner & Gebharter (2016); Craver et al. (2021)',
        claim: 'Because S supervenes on X, pushing S inevitably touches X\'s base simultaneously—prompting refined non-supervening temporal/hybrid interventions.',
        transitionWhy: 'Sets the exact theoretical boundary also faced today by neural-network causal-abstraction patching.',
      },
    ],
  },
  {
    id: 'chain-causal-to-topological-rg',
    title: 'Beyond Efficient Causes: Modal Constraints, Graph Topology & RG Universality',
    subfield: 'causal-mechanistic',
    arcSummary:
      'Traces three independent philosophical breakthroughs proving that mature science routinely explains phenomena *without* tracing local causal mechanisms—via modal necessity, network geometry, and asymptotic limits.',
    synthesisTakeaway:
      'When micro-details vary wildly yet macro-outcomes remain fixed (23 strawberries, small-world brains, phase-transition exponents), non-causal constraints capture the true invariant.',
    linkedConceptIds: [
      'lange-modal-distinctively-math',
      'kostic-huneman-topological',
      'batterman-asymptotic-rg-universality',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Distinctively Mathematical Modal Constraints',
        thinkerOrText: 'Marc Lange, Because Without Cause (2017)',
        claim: 'Arithmetic, Eulerian graph theorems, and conservation symmetries explain why outcomes cannot happen even under counterfactual causal physics.',
        transitionWhy: 'Opens the door to empirical structural properties acting non-causally across complex biological networks.',
      },
      {
        stepNumber: 2,
        label: 'Topological Invariants in Networks',
        thinkerOrText: 'Philippe Huneman (2010); Daniel Kostić (2020)',
        claim: 'Small-world clustering and scale-free degree distributions explain global brain integration or ecological resilience across heterogeneous physical parts.',
        transitionWhy: 'Raises parallel questions in continuum physics about why totally different materials behave identically at criticality.',
      },
      {
        stepNumber: 3,
        label: 'Renormalization Group Asymptotics',
        thinkerOrText: 'Robert W. Batterman (2002, 2021)',
        claim: 'Asymptotic coarse-graining and RG fixed points explain universal critical exponents precisely by washing out irrelevant micro-causal details.',
        transitionWhy: 'Solidifies explanatory pluralism across causal, constitutive, topological, and asymptotic scales.',
      },
    ],
  },
  {
    id: 'chain-khalifa-elgin-wilkenfeld',
    title: 'The Understanding Triangle: Skill, Explanatory Nexus & Felicitous Falsehoods',
    subfield: 'understanding-explainability',
    arcSummary:
      'Maps the central 21st-century epistemology debate over what converts raw scientific models into genuine human understanding.',
    synthesisTakeaway:
      'De Regt supplies pragmatic qualitative skill, Khalifa anchors understanding in evaluating true explanations, Wilkenfeld tracks counterfactual model manipulation, and Elgin defends calibrated false idealizations.',
    linkedConceptIds: [
      'de-regt-contextual-understanding',
      'khalifa-explanationism-understanding',
      'elgin-nonfactive-true-enough',
      'wilkenfeld-representational-manipulability',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Contextual Skill & Optional Visualization',
        thinkerOrText: 'Henk de Regt (2017)',
        claim: 'Understanding arises when an intelligible theory empowers skilled users to anticipate qualitative behavior without solving exact equations.',
        transitionWhy: 'Provokes factivists to ask whether false predictive heuristics could dangerously mimic genuine understanding.',
      },
      {
        stepNumber: 2,
        label: 'Explanationist & Representational Anchors',
        thinkerOrText: 'Kareem Khalifa (2017); Daniel Wilkenfeld (2013)',
        claim: 'Khalifa ties understanding to grasping and evaluating true explanatory nexuses; Wilkenfeld specifies manipulating internal representations for counterfactual accuracy.',
        transitionWhy: 'Leaves a glaring puzzle: why do top physicists rely constantly on literally false ideal gases and infinite limits?',
      },
      {
        stepNumber: 3,
        label: 'Non-Factive Exemplification ("True Enough")',
        thinkerOrText: 'Catherine Elgin (2017)',
        claim: 'Felicitous falsehoods constitute genuine understanding when deliberate distortions exemplify salient real-world structure within reflective equilibrium.',
        transitionWhy: 'Directly frames how simplified XAI surrogates and scientific abstractions operate across epistemic limits.',
      },
    ],
  },
  {
    id: 'chain-humphreys-creel-sullivan-reliabilism',
    title: 'Computational Epistemology: From Essential Opacity to Creel, Sullivan & Reliabilism',
    subfield: 'understanding-explainability',
    arcSummary:
      'Chronicles how computer simulations and deep neural networks forced philosophy of science to rebuild epistemic justification beyond step-by-step human surveyability.',
    synthesisTakeaway:
      'Because essential opacity survives open weights (Humphreys), rational AI trust and understanding require splitting transparency axes (Creel), closing world-links (Sullivan), and verifying process reliability (Durán–Pozzi).',
    linkedConceptIds: [
      'humphreys-epistemic-opacity',
      'creel-computational-transparency',
      'sullivan-link-uncertainty',
      'duran-pozzi-computational-reliabilism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Essential Epistemic Opacity',
        thinkerOrText: 'Paul Humphreys (2004, 2009)',
        claim: 'Computational simulations and neural nets exceed human cognitive surveyability in principle, breaking anthropocentric epistemology.',
        transitionWhy: 'Demands sharper tools than a blunt "black-box vs. glass-box" slogan.',
      },
      {
        stepNumber: 2,
        label: 'Tripartite Computational Transparency & Reliabilism',
        thinkerOrText: 'Kathleen Creel (2020); Durán & Pozzi (2021)',
        claim: 'Creel separates Functional, Structural, and Run transparency; Durán & Pozzi anchor justified trust in V&V and external reliability indicators.',
        transitionWhy: 'Yet even a fully reliable or transparent internal tree can fail to explain nature if its predictive cues are spurious.',
      },
      {
        stepNumber: 3,
        label: 'Closing Link Uncertainty',
        thinkerOrText: 'Emily Sullivan (2022)',
        claim: 'Scientific understanding from ML hinges less on internal implementation transparency than on empirical validation linking model features to real-world causes.',
        transitionWhy: 'Synthesizes modern XAI epistemology: inspect internals *to diagnose* candidate features, then validate *external world links*.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-scriven-syphilis-paresis-against-is',
    title: 'Scriven & Salmon\'s Paresis Argument Against Hempel\'s High-Probability Rule',
    subfield: 'covering-law-unification',
    proponent: 'Michael Scriven (1959) & Wesley Salmon (1971)',
    sourceWork: '"Truisms as the Grounds for Historical Explanations" (1959) / Statistical Explanation (1971)',
    premises: [
      'P1: Hempel\'s IS model requires every valid statistical explanation to confer a *high inductive probability* (close to 1, certainly > 0.5) on the explanandum.',
      'P2: Untreated latent syphilis leads to general paresis in only ~25% of cases, yet *only* individuals with untreated syphilis ever contract paresis (`P(Paresis | ~Syphilis) = 0`).',
      'P3: Citing a patient\'s untreated syphilis is indisputably a genuine scientific explanation of why he developed paresis.',
    ],
    bridgeRule: 'Counterexample falsifying a proposed necessary condition.',
    conclusion: 'High conditional probability is NOT necessary for genuine statistical explanation; what matters is *causal/statistical relevance* (`P(E | C) != P(E | ~C)`).',
    steelmanVersion:
      'Even if future medicine uncovers hidden genetic co-factors lifting a subgroup\'s risk to 90%, *right now* untreated syphilis already legitimately explains why Jones—rather than an uninfected peer—got paresis.',
    classicObjection:
      'Hempelians reply that before those hidden deterministic or high-probability co-factors are discovered, citing untreated syphilis gives only an *incomplete* or *elliptical* explanation sketch, not a full IS explanation.',
    counterReply:
      'Salmon counters with indeterministic quantum decay (`P = 0.01`): where no hidden deterministic variables exist in nature, Hempel\'s demand still wrongly declares genuine physical explanations impossible!',
    seminarDebateMove:
      'Ask: "If a roulette wheel has 1 bullet in 6 chambers (`1/6 < 0.5`), did pulling the trigger fail to explain the shot?"',
    teachingAnalogy:
      'Smoking doesn\'t give 90% of smokers lung cancer—yet raising risk tenfold clearly explains why a lifelong smoker developed carcinoma.',
  },
  {
    id: 'arg-kitcher-unification-against-causation',
    title: 'Kitcher\'s Unificationist Priority Argument',
    subfield: 'covering-law-unification',
    proponent: 'Philip Kitcher',
    sourceWork: '"Explanatory Unification and the Causal Structure of the World" (1989)',
    premises: [
      'P1: Causal-mechanical theories treat local physical causal transmission (marks/conserved quantities) as metaphysically prior to scientific explanation.',
      'P2: Yet we have no epistemic access to "the causal order" independent of our best unified scientific theories—and Newtonian gravitation or Darwinian selection explain across vast domains precisely by minimizing stringent deductive patterns.',
      'P3: Furthermore, global pattern-minimization itself sorts flagpole-to-shadow (one general optical-projection pattern) as explanatory while rejecting shadow-to-pole (fragmented object shapes).',
    ],
    bridgeRule: 'Explanatory store E(K) defines causal-explanatory order rather than vice versa.',
    conclusion: 'Global explanatory unification is epistemically and structurally prior to local causal-mechanical relations.',
    steelmanVersion:
      'When physics discovers a symmetry unifying electricity and magnetism, it doesn\'t merely describe more sparks—it *fixes* which causal stories belong to fundamental nature.',
    classicObjection:
      'Eric Barnes (1992) and James Woodward (2003) show time-symmetric deterministic mechanics lets backward retrodictions achieve identical pattern count and stringency.',
    counterReply:
      'Kitcherians argue global patterns must also unify *initial conditions* and *irreversible* thermodynamic asymmetries across broader science E(K), though many philosophers conclude causation cannot be eliminated completely.',
    seminarDebateMove:
      'Ask a strict Salmonian: "How do you explain *why* energy is conserved or *why* all bodies accelerate identically in gravity without invoking Kitcher-style unifying laws?"',
    teachingAnalogy:
      'A master recipe book that cooks 500 dishes from 4 fundamental sauces beats memorizing 500 disconnected ingredient lists.',
  },
  {
    id: 'arg-van-fraassen-erotetic-relativity',
    title: 'van Fraassen\'s Erotetic Pragmatics & The Contrastive Defense',
    subfield: 'covering-law-unification',
    proponent: 'Bas C. van Fraassen',
    sourceWork: 'The Scientific Image (1980), Ch. 5',
    premises: [
      'P1: The exact same true sentence ("Adam ate the apple") admits wildly different valid explanations depending on speaker context (medical toxicologist vs. moral philosopher vs. hungry camper).',
      'P2: No purely syntactic (Hempel) or non-contextual causal checklist can decide *which* of the thousands of true causal ancestors to select without knowing what foil is contrasted.',
      'P3: Formalizing explanation as answering why-question Q = (P_k, X, R) preserves empirical rigor (P_k true, foils false, evidence favors P_k) while capturing contextual selection via X and R.',
    ],
    bridgeRule: 'Inference to the best model of explanatory selection.',
    conclusion: 'Explanation is irreducibly pragmatic and contrastive—an erotetic relation among theory, fact, and questioner context.',
    steelmanVersion:
      'van Fraassen is NOT saying truth is relative; he says *which slice of causal reality* answers a human question depends irreducibly on contrast class X and relevance R.',
    classicObjection:
      'Kitcher & Salmon (1987) prove mathematically that leaving relevance relation R unconstrained allows gerrymandered non-causal R relations to make anything explain anything.',
    counterReply:
      'Pragmatic neo-erotetic theorists (e.g., Khalifa, Miller in XAI) retain van Fraassen\'s contrastive triple `(P_k, X, R)` while tightening R to causal/difference-making relevance.',
    seminarDebateMove:
      'Say: "Explain why your plane landed safely." Without a contrast class ("rather than crashing" vs. "rather than landing in Boston"), nobody knows which fact to mention!',
    teachingAnalogy:
      'A spotlight illuminates different sculptures in the same dark gallery depending on where the questioner aims it—without inventing fake sculptures.',
  },
  {
    id: 'arg-craver-mutual-manipulability-constitutive',
    title: 'Craver\'s Mutual Manipulability Argument for Interlevel Mechanisms',
    subfield: 'causal-mechanistic',
    proponent: 'Carl F. Craver',
    sourceWork: 'Explaining the Brain (2007), Ch. 4–5',
    premises: [
      'P1: Neuroscience routinely explains whole-system capacities S (e.g., spatial navigation) not by citing prior triggers, but by decomposing S into lower-level spatially contained parts X (e.g., hippocampal NMDA receptors).',
      'P2: Spatiotemporal containment alone is too broad—brain blood-flow heat or nearby glial artifacts sit inside S without constituting S.',
      'P3: Bidirectional experimental manipulability—bottom-up intervention on X shifts S, AND top-down engagement of S shifts X—filters out both inert bystanders (fail bottom-up) and upstream causes (fail top-down).',
    ],
    bridgeRule: 'Bidirectional Diagnostic Criterion for Constitutive Relevance.',
    conclusion: 'Spatiotemporal containment plus Mutual Manipulability demarcates genuinely constitutive mechanistic parts from sterile correlates and prior triggers.',
    steelmanVersion:
      'Even if we refine the formal DAG definition to handle Baumgartner\'s supervenience worry, actual experimental neuroscience lives and dies by combining *lesion/optogenetic bottom-up* tests with *behavioral top-down* assays.',
    classicObjection:
      'Baumgartner & Gebharter (2016): supervenience guarantees top-down interventions on S are fat-handed, touching X\'s physical base directly and violating Woodward\'s surgical ideal.',
    counterReply:
      'Craver, Glennan & Krickel (2021) reformulate MM around *constitutive temporal stages* or *common-cause-free interlevel protocols* that preserve bidirectional diagnostic validity without broken DAG arrows.',
    seminarDebateMove:
      'Challenge an fMRI-only neuroscientist: "Your top-down memory task lights up Region Z—great! Until you intervene *bottom-up* on Z (TMS/lesion), how do you know Z isn\'t just metabolic exhaust?"',
    teachingAnalogy:
      'An engine\'s muffler gets hot when you rev the car (top-down), yet pulling the muffler doesn\'t stop combustion—so it isn\'t constitutive of ignition.',
  },
  {
    id: 'arg-batterman-rg-anti-reductionism',
    title: 'Batterman\'s Asymptotic Anti-Reductionism (RG Universality)',
    subfield: 'causal-mechanistic',
    proponent: 'Robert W. Batterman',
    sourceWork: 'The Devil in the Details (2002) & A Middle Way (2021)',
    premises: [
      'P1: Unrelated physical systems—liquid-gas water, uniaxial ferromagnets, and binary alloys—exhibit identical critical exponents near phase transitions (*universality*).',
      'P2: A complete micro-physical Boltzmann derivation for water includes vastly different molecular potentials than iron, burying why the two share identical numbers.',
      'P3: Only by applying Renormalization Group (RG) coarse-graining in the asymptotic continuum limit (`N -> infinity`) do irrelevant micro-parameters flow away toward a shared fixed point governed strictly by dimension and symmetry.',
    ],
    bridgeRule: 'Explanatory Indispensability of Asymptotic Abstraction.',
    conclusion: 'Micro-reductive causal completeness cannot replace asymptotic macro-explanation; discarding micro-details is *essential* to explaining universality.',
    steelmanVersion:
      'Batterman isn\'t claiming water violates quantum mechanics; he is proving that *explaining universal cross-substrate patterns* requires mathematical tools that literally erase micro-specificity.',
    classicObjection:
      'Jeremy Butterfield (2011) argues that real boiling kettles are finite (`N ~ 10^24`), so genuine physical explanation resides in finite-N convergence *near* the limit rather than literal infinities.',
    counterReply:
      'Batterman replies that without the *singular* structure of the RG fixed point in the infinite limit, you have no principled criterion separating *which* finite perturbations remain universally irrelevant.',
    seminarDebateMove:
      'Ask a hard reductionist: "Suppose you had Laplace\'s Demon compute `10^24` water molecules and `10^24` iron atoms separately and both gave `0.326`. Would the demon yet know *why* they matched?"',
    teachingAnalogy:
      'Why do ripples around totally different pebbles—granite, glass, or steel—form identical circular rings? Because wave geometry washes out pebble chemistry.',
  },
  {
    id: 'arg-humphreys-essential-opacity',
    title: 'Humphreys\' Essential Opacity Argument Against Anthropocentric Epistemology',
    subfield: 'understanding-explainability',
    proponent: 'Paul Humphreys',
    sourceWork: '"The Philosophical Novelty of Computer Simulation Methods" (Synthese 2009)',
    premises: [
      'P1: Classical human-centered epistemology assumes an agent understands or justifies an inference only by being able in principle to verify every relevant inferential step.',
      'P2: Modern computational simulations and deep neural networks execute billions of coupled nonlinear numerical operations at superhuman speeds where analytic closed-form shortcuts do not exist.',
      'P3: Human biological memory and serial processing speed cannot survey those intermediate steps even with full open-source code and weights.',
    ],
    bridgeRule: 'Rejection of Human-Surveyability Criterion.',
    conclusion: 'Essential epistemic opacity is an irreducible feature of non-anthropocentric computational science, requiring reliabilist and structural validation rather than full human trace-checking.',
    steelmanVersion:
      'Humphreys doesn\'t advocate blind trust—he urges shifting epistemology from *step-by-step mental inspection* to *hybrid human-instrument reliability, robustness, and asymptotic checks*.',
    classicObjection:
      'Cynthia Rudin (2019) argues that in high-stakes tabular social/clinical decisions, engineers *can* construct simple, fully human-surveyable sparse models with equal accuracy—making opacity avoidable rather than essential.',
    counterReply:
      'Humphreysians agree for structured tabular scoring (Rudin\'s domain!), yet maintain essential opacity remains unavoidable for unstructured vision, protein folding, climate fluids, and 100B-parameter language modeling.',
    seminarDebateMove:
      'Ask: "If I hand you a printed book containing all 70 billion floating-point weights of an LLM, did I just solve epistemic opacity?"',
    teachingAnalogy:
      'Having the complete architectural blueprints of a million-transistor CPU doesn\'t let your naked brain mentally simulate Windows booting.',
  },
  {
    id: 'arg-sullivan-link-uncertainty-against-opacity-fixation',
    title: 'Sullivan\'s Link-Uncertainty Argument Against XAI Opacity Fixation',
    subfield: 'understanding-explainability',
    proponent: 'Emily Sullivan',
    sourceWork: '"Understanding from Machine Learning Models" (BJPS 2022)',
    premises: [
      'P1: Much XAI literature assumes *implementation opacity* (internal complexity of weights/layers) is the primary barrier preventing deep models from yielding scientific understanding.',
      'P2: Consider a fully transparent 3-rule decision tree classifying melanoma using photography ruler markings—zero implementation opacity, yet zero medical understanding of cancer.',
      'P3: Conversely, when clinical trials independently verify that a feature extracted by an opaque deep model corresponds to a true biological marker, understanding advances despite high internal opacity.',
    ],
    bridgeRule: 'Double Dissociation Between Opacity and Scientific Understanding.',
    conclusion: 'What principally blocks scientific understanding from ML models is *link uncertainty* (unverified causal connections to the target world), not internal implementation opacity alone.',
    steelmanVersion:
      'Internal interpretability remains valuable as a *hypothesis detector* (catching ruler-mark cheats early), yet only external science closes link uncertainty.',
    classicObjection:
      'In safety-critical deployment, *model debugging* ("why did my car brake for a shadow?") needs internal causal understanding of the *artifact* itself before external world science even applies.',
    counterReply:
      'Sullivan distinguishes two targets cleanly: understanding *how the AI software behaves* (engineering/Creel) vs. understanding *the natural phenomenon* (cancer/climate via closed world links).',
    seminarDebateMove:
      'Present a transparent linear equation `Risk = 0.8 * Hospital_Code - 0.2 * Age`. Ask: "Zero opacity! Do we understand heart disease yet?"',
    teachingAnalogy:
      'Polishing the glass casing of a thermometer never tells you whether the mercury actually measures room temperature or sits next to a radiator.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-dn-is-counterexample-audit',
    title: 'Covering-Law Stress Test (DN / IS / SR / Unification)',
    subfield: 'covering-law-unification',
    purpose:
      'Systematically diagnose why a candidate law-based or statistical explanation succeeds or collapses under Hempel, Salmon, Kitcher, and van Fraassen criteria.',
    steps: [
      {
        phase: '1. Parse Explanans vs. Explanandum',
        operation: 'Verify R1 (deductive/inductive link), R2 (essential law actually needed), R3 (empirical testability), and R4 (true premises).',
        edgeCaseFailure: 'Treating a valid deduction from false idealizations as an actual Hempelian explanation rather than a potential one.',
      },
      {
        phase: '2. Run the Symmetry & Irrelevance Screens',
        operation: 'Invert cause/effect (Flagpole <-> Shadow) and test removing suspect conditions (Birth-control pills, Hexed salt) to see if conditional probabilities shift.',
        edgeCaseFailure: 'Accepting a barometer reading as explanatory merely because `P(Storm | Low_Barometer)` is near 0.95.',
      },
      {
        phase: '3. Check Low-Probability & Reference-Class Stability',
        operation: 'If `P(E | C) < 0.5` (syphilis/paresis), discard Hempel\'s >0.5 rule and test Salmon\'s *screening off* across homogeneous cells.',
        edgeCaseFailure: 'Dismissing real rare causal explanations (<0.5) as inexplicable under IS.',
      },
      {
        phase: '4. Frame Contrast Class & Global Pattern Fit',
        operation: 'Specify van Fraassen\'s `Q = (P_k, X, R)` and check Kitcher\'s stringent pattern economy across accepted background store K.',
        edgeCaseFailure: 'Allowing an arbitrary gerrymandered relevance relation R to smuggle pseudo-science into `Q`.',
      },
    ],
    workedCase: {
      scenario:
        'An actuarial model notes: "All insured male drivers over 40 who carry a lucky rabbit foot in Town Z have low crash rates; Bob is 45 with a rabbit foot; therefore Bob had no crash."',
      diagnosis:
        'Passes formal deductive look-alike if treated naively, yet fails R2 (accidental generalization, non-counterfactual) and Salmonian screening off: conditioning on age/mileage screens off the lucky rabbit foot (`P(Crash | Age45 & Foot) = P(Crash | Age45)`).',
    },
    applyInDebateOrTeaching:
      'Whenever an opponent offers a "universal statistical rule," test screening-off and counterfactual invariance immediately.',
  },
  {
    id: 'protocol-interventionist-vs-constitutive-test',
    title: 'Causal vs. Constitutive Intervention Audit (Woodward, Pearl & Craver)',
    subfield: 'causal-mechanistic',
    purpose:
      'Separate passive correlation, diachronic causal etiology, and interlevel part-whole constitution across biology, neuroscience, and causal AI.',
    steps: [
      {
        phase: '1. Distinguish See vs. Do (`P(Y | X)` vs. `P(Y | do(X))`)',
        operation: 'Draw the causal DAG, identify back-door confounders, and perform graph surgery cutting incoming arrows to X.',
        edgeCaseFailure: 'Treating large-N passive observational correlations as equivalent to interventional `do`-effects (Simpson\'s paradox).',
      },
      {
        phase: '2. Check Preemption & Proportionality',
        operation: 'Check if backup causes mask "but-for" counterfactuals (Lewisian influence / Pearl actual causation) and tune variable grain to Yablo–Craver proportionality.',
        edgeCaseFailure: 'Blaming "scarlet" when "red" is proportional, or acquitting Suzy because Billy\'s backup rock waited behind her.',
      },
      {
        phase: '3. Test Etiological vs. Constitutive Direction',
        operation: 'If X is spatiotemporally contained inside S, run Craver\'s bottom-up (`X -> S`) and top-down (`S -> X`) tests while guarding against Baumgartner fat-handedness.',
        edgeCaseFailure: 'Treating an fMRI BOLD signal or heat byproduct (responds top-down, fails bottom-up) as a constitutive neural mechanism.',
      },
    ],
    workedCase: {
      scenario:
        'During working-memory tasks, a prefrontal gamma oscillation spikes (top-down correlation), while suppressing that exact local inhibitory circuit disrupts recall accuracy (bottom-up disruption).',
      diagnosis:
        'Passes spatiotemporal containment + bidirectional Mutual Manipulability (subject to fat-handedness refinements), supporting constitutive mechanistic relevance—unlike passive scalp heat which fails bottom-up intervention.',
    },
    applyInDebateOrTeaching:
      'Use the two-arrow diagram: single arrow forward = diachronic etiology; two vertical arrows inside a box = constitutive mechanism.',
  },
  {
    id: 'protocol-noncausal-vs-causal-adjudicator',
    title: 'Causal vs. Non-Causal (Mathematical / Topological / Asymptotic) Adjudicator',
    subfield: 'causal-mechanistic',
    purpose:
      'Determine whether an explanatory question demands concrete physical trajectories or higher-order modal, topological, or renormalization-group invariants.',
    steps: [
      {
        phase: '1. Substrate-Swap Counterfactual Test',
        operation: 'Ask: "If we replaced silicon with neurons, iron with water, or steel bridges with rope, would the target property still hold?"',
        edgeCaseFailure: 'Wasting time tracing micro-physical forces for an outcome dictated strictly by Eulerian vertex parity.',
      },
      {
        phase: '2. Modal-Force Comparison (Lange)',
        operation: 'Compare whether the citing principle holds with stronger necessity (arithmetic, graph topology, symmetry conservation) than contingent force laws.',
        edgeCaseFailure: 'Confusing mathematical constraints with spooky immaterial causal forces.',
      },
      {
        phase: '3. Asymptotic / Topological Verification (Batterman / Kostić)',
        operation: 'Check whether RG coarse-graining washes out micro-parameters near criticality or whether graph invariants (`C`, `L`, degree) realize global dynamical efficiency asymmetrically.',
        edgeCaseFailure: 'Assuming any equation in physics automatically signals an MDC or causal-mechanical explanation.',
      },
    ],
    workedCase: {
      scenario:
        'A systems biologist asks why metabolic networks across 40 unrelated bacterial species survive 80% random enzyme knockouts yet collapse rapidly if 3 central hub metabolites are deleted.',
      diagnosis:
        'Substrate-swap test passes across disparate biochemical species! The explanation is *topological* (scale-free / heavy-tailed hub degree distribution per Huneman & Kostić), not enzyme-by-enzyme micro-kinetics.',
    },
    applyInDebateOrTeaching:
      'Great seminar move: when someone claims "every real explanation must cite causes," pull out 23 strawberries, Königsberg bridges, and scale-free hub vulnerability.',
  },
  {
    id: 'protocol-creel-sullivan-opacity-audit',
    title: 'Computational Transparency & Understanding Audit (Humphreys, Creel, Sullivan, Elgin)',
    subfield: 'understanding-explainability',
    purpose:
      'Evaluate whether an AI or simulation model genuinely yields scientific understanding, justified reliabilist trust, or deceptive XAI theater.',
    steps: [
      {
        phase: '1. Audit Creel\'s Three Axes',
        operation: 'Score *Functional* (objective/algorithm), *Structural* (code/weight realization), and *Run* (concrete trace on input x, hardware, seeds) independently.',
        edgeCaseFailure: 'Claiming "full transparency" because GitHub code is public while learned weights and runtime seeds stay opaque.',
      },
      {
        phase: '2. Check Humphreysian Opacity & Post-Hoc Faithfulness',
        operation: 'Identify where human cognitive limits prevent tracing steps, and run Adebayo weight-randomization or causal-abstraction patching on any LIME/SHAP/SAE narrative.',
        edgeCaseFailure: 'Trusting pretty edge-detector saliency heatmaps that survive randomizing model weights.',
      },
      {
        phase: '3. Close Link Uncertainty & Test Reliabilist Warrant',
        operation: 'Demand independent empirical evidence connecting internal cues to real-world causes (Sullivan) plus V&V robustness indicators (Durán & Pozzi).',
        edgeCaseFailure: 'Mistaking high internal clarity on a proxy feature (ruler markings, ICU scanner tags) for domain scientific understanding.',
      },
      {
        phase: '4. Verify Idealization Calibration (Elgin & de Regt)',
        operation: 'Check whether simplified explanations act as *felicitous falsehoods* exemplifying real dependencies and boosting qualified users\' qualitative skill.',
        edgeCaseFailure: 'Oversimplifying a surrogate until it violates local fidelity and misleads practitioners.',
      },
    ],
    workedCase: {
      scenario:
        'An environmental foundation model predicts wildfire spread accurately from satellite imagery, uses open-source PyTorch weights, and displays SHAP overlays highlighting dry vegetation pixels—yet fails unexpectedly in Mediterranean chaparral.',
      diagnosis:
        'Functional transparency is high; Structural/Run remain essentially opaque (Humphreys). SHAP plausibility masked *link uncertainty* and distribution shift—vegetation greenness cues learned in boreal forests failed to track chaparral moisture dynamics until external ecological validation closed the gap.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step checklist to grade any real-world "Explainable AI" paper or product pitch in under three minutes.',
  },
];
