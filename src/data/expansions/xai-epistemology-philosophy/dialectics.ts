import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-counterfactual-to-causal-recourse',
    title: 'From Closest-Point Feature Counterfactuals to SCM Causal Recourse & Multiplicity Audits',
    subfield: 'xai-taxonomy-posthoc',
    arcSummary:
      'Traces how contrastive XAI evolved from Wachter et al.\'s trade-secret-friendly Euclidean counterfactuals to Ustun/Karimi\'s causal algorithmic recourse and Rashomon robustness.',
    synthesisTakeaway:
      'Valid recourse cannot merely nudge abstract coordinates in `X`: it must respect causal downstream ripples (`do(a)` in an SCM) and survive model multiplicity.',
    linkedConceptIds: [
      'counterfactual-explanations-wachter',
      'algorithmic-recourse-karimi-ustun',
      'rashomon-predictive-multiplicity-recourse',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Nearest Possible Worlds Without Opening the Black Box',
        thinkerOrText: 'Wachter, Mittelstadt & Russell (2017)',
        claim: 'Minimal feature-distance perturbations `x\'` flipping `f(x\')` satisfy human contrastive intuition while preserving IP secrecy.',
        transitionWhy: 'Exposes practical failure modes when unconstrained sliders advise lowering age or altering correlated traits independently.',
      },
      {
        stepNumber: 2,
        label: 'Actionability Constraints & Linear Recourse',
        thinkerOrText: 'Ustun, Spangher & Liu (2019)',
        claim: 'Integer-programming recourse restricts flips strictly to mutable, monotonic features realistic for human applicants.',
        transitionWhy: 'Still treats mutable features as causally independent—ignoring how changing one variable shifts downstream features.',
      },
      {
        stepNumber: 3,
        label: 'SCM Causal Interventions & Rashomon Robustness',
        thinkerOrText: 'Karimi, Schölkopf & Valera (2021); Black et al. (2022)',
        claim: 'True algorithmic recourse optimizes causal interventions `do(a)` propagating through structural equations, evaluated for stability across Rashomon model updates.',
        transitionWhy: 'Moves recourse from static math geometry to actionable real-world agency.',
      },
    ],
  },
  {
    id: 'chain-pixel-saliency-to-mechanistic-circuits',
    title: 'Beyond Heatmaps: From Pixel Saliency & Sanity Failures to TCAV & Mechanistic Circuits',
    subfield: 'xai-taxonomy-posthoc',
    arcSummary:
      'Follows the maturation of neural interpretability from input-pixel gradients to Adebayo randomization falsification, supervised concept vectors (TCAV), and unsupervised mechanistic circuits.',
    synthesisTakeaway:
      'Understanding deep networks requires climbing from fragile pixel attributions ("where") to causally tested internal concepts and superposed feature circuits ("what and how").',
    linkedConceptIds: [
      'integrated-gradients-completeness-invariance',
      'adebayo-saliency-sanity-checks',
      'tcav-concept-activation-vectors',
      'concept-bottleneck-mechanistic-contrast',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Pixel Gradients & Path Integration',
        thinkerOrText: 'Sundararajan, Taly & Yan (2017)',
        claim: 'Integrated Gradients solves local saturation via straight-line path integrals from baseline `x\'`, achieving Completeness and Implementation Invariance.',
        transitionWhy: 'Prompts empirical auditing of whether popular saliency heatmaps actually track learned weights at all.',
      },
      {
        stepNumber: 2,
        label: 'Falsification via Randomization Sanity Checks',
        thinkerOrText: 'Adebayo et al. (2018); Ghassemi et al. (2021)',
        claim: 'Guided Backprop survives full parameter/label randomization as an input-edge detector, while spatial heatmaps still leave semantic concepts ambiguous.',
        transitionWhy: 'Motivates shifting up from raw pixels to human-meaningful internal concept directions.',
      },
      {
        stepNumber: 3,
        label: 'TCAV Concept Vectors & Mechanistic Circuit Decomposition',
        thinkerOrText: 'Kim et al. (2018); Olah et al. (2020); Templeton et al. (2024)',
        claim: 'TCAV tests supervised linear concept sensitivity, while mechanistic interpretability unmixes polysemantic superposition via SAEs and causal patching.',
        transitionWhy: 'Replaces passive spatial heatmaps with testable causal hypotheses inside hidden representations.',
      },
    ],
  },
  {
    id: 'chain-humphreys-reliabilism-to-contextual-understanding',
    title: 'Epistemology Under Opacity: From Humphreysian Limits to Reliabilism & Contextual Understanding',
    subfield: 'xai-epistemology-pragmatics',
    arcSummary:
      'Maps how philosophers of science rebuild epistemic justification and scientific understanding when billion-step ML computations defeat traditional internalist transparency.',
    synthesisTakeaway:
      'Giving up Cartesian step-by-step inspection does not mean blind faith: justification rests on *reliability indicators* (Durán) and *external causal links* (Sullivan), while understanding rests on *skilled idealizations* (Páez/Elgin/de Regt).',
    linkedConceptIds: [
      'humphreys-essential-opacity-xai',
      'duran-formanek-computational-reliabilism',
      'sullivan-link-uncertainty-xai',
      'de-regt-contextual-intelligibility-xai',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Essential Epistemic Opacity',
        thinkerOrText: 'Paul Humphreys (2004, 2009)',
        claim: 'Speed, scale, and nonlinear parameter interaction prevent unaided human surveyability even when source code and weights are completely open.',
        transitionWhy: 'Breaks internalist epistemic justification, demanding an externalist or structural replacement.',
      },
      {
        stepNumber: 2,
        label: 'Computational Reliabilism & External Link Validation',
        thinkerOrText: 'Durán & Formanek (2018); Emily Sullivan (2022)',
        claim: 'Justified reliance flows from external verification/validation indicators (CR), while genuine scientific understanding requires closing *link uncertainty* in nature.',
        transitionWhy: 'Establishes *justified belief* and *causal truth*, leaving open how human experts grasp and reason with ML tools.',
      },
      {
        stepNumber: 3,
        label: 'Contextual Intelligibility & Felicitous Idealization',
        thinkerOrText: 'Henk de Regt (2017); Catherine Elgin (2017); Andrés Páez (2019)',
        claim: 'Skillful practitioners gain genuine understanding from idealized representations that exemplify qualitative dependencies without literal micro-fidelity.',
        transitionWhy: 'Synthesizes externalist reliability with human-centered scientific comprehension.',
      },
    ],
  },
  {
    id: 'chain-cognitive-virtues-to-placebo-risk',
    title: 'The Double-Edged Sword of Pragmatic Simplicity: From Miller & Lombrozo to Kaur Placebos',
    subfield: 'xai-epistemology-pragmatics',
    arcSummary:
      'Connects cognitive psychology of explanation (Lombrozo, Miller) directly to human-factors empirical failures (Kaur, Lakkaraju & Bastani) where human preferences for short narratives become attack surfaces.',
    synthesisTakeaway:
      'The very cognitive shortcuts that make explanations usable (simplicity, selectivity, conversational fluency) create vulnerability to *explanatory placebos* unless anchored by causal calibration.',
    linkedConceptIds: [
      'miller-social-contrastive-explanations',
      'lombrozo-explanatory-virtues-tradeoffs',
      'automation-bias-explanatory-placebos',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Selectivity & Contrastive Comprehension',
        thinkerOrText: 'Tim Miller (2019)',
        claim: 'Humans reject exhaustive 100-feature statistical logs, grasping selective, social, contrastive explanations focused on 1–3 difference-makers.',
        transitionWhy: 'Directs XAI engineers to build concise, user-friendly charts and conversational summaries.',
      },
      {
        stepNumber: 2,
        label: 'Cognitive Simplicity Bias',
        thinkerOrText: 'Tania Lombrozo (2007)',
        claim: 'Human cognition treats parsimonious single-cause stories as inherently more *probable* than complex joint causes, distorting Bayesian judgment.',
        transitionWhy: 'Warns that brevity and smoothness bias belief *independently* of actual truth.',
      },
      {
        stepNumber: 3,
        label: 'Explanatory Placebos & Trust Laundering',
        thinkerOrText: 'Kaur et al. (2020); Lakkaraju & Bastani (2020)',
        claim: 'Both lay users and expert data scientists defer uncritically to slick SHAP/GAM/LLM explanations, failing to catch planted bugs or proxy-substituted bias.',
        transitionWhy: 'Demands evaluating XAI strictly by *calibrated error detection*, never by user satisfaction.',
      },
    ],
  },
  {
    id: 'chain-gdpr-to-eu-ai-act-multiplicity',
    title: 'Governance Arc: From GDPR Art. 22 Ambiguity to EU AI Act Art. 86 & Multiplicity Norms',
    subfield: 'xai-critiques-governance',
    arcSummary:
      'Traces the legal evolution of explainability rights from Wachter vs. Selbst–Powles under GDPR to the EU AI Act\'s explicit contestability and anti-automation-bias mandates—plus unresolved Rashomon multiplicity.',
    synthesisTakeaway:
      'Binding governance increasingly mandates *meaningful contestable explanations* and *oversight against automation bias*, yet still struggles with *predictive multiplicity* across equally accurate models.',
    linkedConceptIds: [
      'gdpr-art22-vs-contestability',
      'eu-ai-act-transparency-obligations',
      'rashomon-predictive-multiplicity-recourse',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'GDPR Recital 71 vs. Meaningful Logic Debate',
        thinkerOrText: 'Wachter et al. (2017) vs. Selbst & Powles (2017)',
        claim: 'Scholars clashed over whether Art. 22 + Arts. 13–15 guarantee individual ex-post decision explanations or only ex-ante system architecture summaries.',
        transitionWhy: 'Left regulators and courts (e.g., CJEU SCHUFA) pushing for clearer statutory duties.',
      },
      {
        stepNumber: 2,
        label: 'EU AI Act Multi-Stakeholder Transparency & Art. 86',
        thinkerOrText: 'Regulation (EU) 2024/1689, Arts. 13, 14 & 86',
        claim: 'Codifies deployer transparency (Art. 13), anti-automation-bias human oversight (Art. 14), and an explicit individual explanation right for high-risk decisions (Art. 86).',
        transitionWhy: 'Solves textual ambiguity while confronting deep technical limits in post-hoc XAI and Rashomon ambiguity.',
      },
      {
        stepNumber: 3,
        label: 'Frontier Challenge: Multiplicity & LLM Rationalization',
        thinkerOrText: 'Marx, Calmon & Ustun (2020); Black et al. (2022); Baker et al. (2025)',
        claim: 'Legal accountability must confront *why* an institution selected Model A over equally accurate Model B inside the Rashomon set, and forbid hollow LLM self-justifications.',
        transitionWhy: 'Defines the 2025–2026 compliance frontier.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-adebayo-randomization-refutation',
    title: 'Adebayo et al.\'s Parameter-Randomization Refutation of Edge-Detector Saliency',
    subfield: 'xai-taxonomy-posthoc',
    proponent: 'Julius Adebayo, Justin Gilmer, Michael Muelly, Ian Goodfellow, Moritz Hardt & Been Kim',
    sourceWork: '"Sanity Checks for Saliency Maps" (NeurIPS 2018)',
    premises: [
      'P1: Any genuine explanation of a trained neural classifier\'s decision logic must depend sensitively on the learned parameters (weights) and training-data label associations of that classifier.',
      'P2: Under cascading model-parameter randomization and random label permutation, saliency methods such as Guided Backpropagation and Guided Grad-CAM produce visual heatmaps highly correlated with the original trained-model heatmaps.',
      'P3: Therefore, those saliency outputs are largely invariant to what the network actually learned from training data and labels.',
    ],
    bridgeRule: 'Necessary Condition for Model Explanation: Sensitivity to the explanandum\'s learned functional parameters.',
    conclusion:
      'Therefore, saliency methods failing parameter and data randomization checks cannot serve as reliable explanations of a trained model\'s predictive reasoning.',
    steelmanVersion:
      'Even methods that *pass* Adebayo\'s checks (Vanilla Gradients, Grad-CAM, Integrated Gradients) only clear a minimal *necessary* condition—they prove parameter dependence without proving spatial highlights reveal human-coherent semantic features.',
    classicObjection:
      'Perhaps Guided Backprop is still useful clinically because doctors only need to verify the model is looking near the foreground object rather than background corners.',
    counterReply:
      'A method invariant to randomized weights *always* looks at crisp foreground edges—even if the actual classifier secretly ignored the foreground object and used a hidden watermark pixel elsewhere!',
    seminarDebateMove:
      'Show side-by-side randomized vs. trained bird heatmaps from Adebayo Fig. 1—asking the class to guess which came from the untrained random network.',
    teachingAnalogy:
      'A lie detector whose ink needle traces the exact heartbeat pattern printed on the chart paper even when the electrodes are sitting on an empty table.',
  },
  {
    id: 'arg-karimi-causal-recourse',
    title: 'Karimi et al.\'s Causal Argument Against Nearest-Point Counterfactual Recourse',
    subfield: 'xai-taxonomy-posthoc',
    proponent: 'Amir-Hossein Karimi, Bernhard Schölkopf & Isabel Valera',
    sourceWork: '"Algorithmic Recourse: From Counterfactual Explanations to Interventions" (FAccT 2021)',
    premises: [
      'P1: Valid algorithmic recourse must specify feasible real-world actions `a` an individual can actually execute to transition to an approved state `f(x_CF) = 1`.',
      'P2: Real-world input features are causally coupled through structural equations `X_j = g_j(PA_j, U_j)`: intervening on one mutable feature `do(X_i = a_i)` automatically alters correlated downstream descendants.',
      'P3: Standard closest-point counterfactual optimization minimizes feature-space distance `d(x, x\')` assuming features vary independently, ignoring both downstream causal consequences and upstream immutability.',
    ],
    bridgeRule: 'Real-world human action operates on causal interventions `do(A)`, not independent coordinate shifts in feature space.',
    conclusion:
      'Therefore, minimal-distance counterfactual explanations generally fail to yield valid or optimal algorithmic recourse unless reformulated as causal interventions over a Structural Causal Model.',
    steelmanVersion:
      'Accounting for positive causal spillovers (e.g., increasing education/skill boosts income and savings jointly) can actually reveal *lower-cost* recourse actions than naive independent perturbations—or expose when a naive counterfactual is physically impossible.',
    classicObjection:
      'In practice, institutions rarely possess an exact verified Structural Causal Model (SCM) of every applicant\'s life, making pure SCM recourse uncomputable.',
    counterReply:
      'Karimi et al. propose *probabilistic causal recourse* using partial causal orderings and Gaussian-process SCM bounds, arguing imperfect causal awareness strictly beats pretending features are independent.',
    seminarDebateMove:
      'Use the concrete loan example: ask whether raising your annual salary by 10,000 leaves your tax bracket, savings, and debt-to-income ratio frozen like Wachter\'s distance metric assumes.',
    teachingAnalogy:
      'Trying to cure a fever by placing ice on a thermometer (shifting one coordinate directly) instead of taking medicine (`do(medication)`), which shifts fever, pulse, and fatigue together.',
  },
  {
    id: 'arg-paez-pragmatic-understanding',
    title: 'Páez\'s Pragmatic-Understanding Argument for Idealized XAI Surrogates',
    subfield: 'xai-epistemology-pragmatics',
    proponent: 'Andrés Páez',
    sourceWork: '"The Pragmatic Turn in Explainable Artificial Intelligence (XAI)" (Minds and Machines 2019)',
    premises: [
      'P1: Due to Humphreysian essential epistemic opacity, demanding literal, exhaustive causal-mechanistic transparency of deep billion-parameter models is cognitively impossible for human users.',
      'P2: Philosophy of science (Elgin, Potochnik, de Regt) establishes that genuine scientific *understanding* does not require literal micro-level factivity; it routinely relies on *idealized models* ("felicitous falsehoods") calibrated to specific cognitive contexts.',
      'P3: Well-constructed XAI artifacts (local approximations, prototypes, partial-dependence curves) serve as epistemic tools illuminating macro-dependencies and actionable counterfactuals for human agents.',
    ],
    bridgeRule: 'Epistemic Adequacy Criterion: XAI tools should be judged by calibrated pragmatic understanding, not unattainable Cartesian reduction.',
    conclusion:
      'Therefore, post-hoc XAI should embrace a *pragmatic turn* focused on audience-tailored understanding rather than pursuing literal causal mirroring of every network parameter.',
    steelmanVersion:
      'Páez does not license fake placebos: idealizations earn epistemic credit only when they *exemplify* real structural sensitivities within bounded error margins.',
    classicObjection:
      'Cynthia Rudin counters that unlike physical laws of nature (where we cannot rewrite the universe to remove friction), software is *human-built*—so in high-stakes tabular domains we don\'t need idealized black-box surrogates when exact interpretable models exist!',
    counterReply:
      'Páez\'s framework shines precisely where Rudin concedes deep complexity persists (perceptual/language foundation models and scientific discovery simulations)—and even interpretable models rely on pragmatic framing (Miller) for lay users.',
    seminarDebateMove:
      'Stage Páez vs. Rudin directly: "Ideal gas laws are necessary because we can\'t redesign molecules—can\'t we just redesign credit-scoring software?" Then watch how unstructured foundation models swing the pendulum back toward Páez.',
    teachingAnalogy:
      'A pocket subway diagram vs. a 1:1 scale GPS survey map: deliberate geometric distortion creates superior navigational understanding.',
  },
  {
    id: 'arg-duran-formanek-reliabilism',
    title: 'Durán & Formanek\'s Computational Reliabilism Argument',
    subfield: 'xai-epistemology-pragmatics',
    proponent: 'Juan M. Durán & Nico Formanek',
    sourceWork: '"Grounds for Trust: Essential Epistemic Opacity and Computational Reliabilism" (Synthese 2018)',
    premises: [
      'P1: Under traditional epistemic internalism, a knower is justified in believing output `y` from process `M` only if the knower can inspect and verify every inferential step of `M`.',
      'P2: Complex simulations and deep neural networks are *essentially epistemically opaque* (Humphreys), making step-by-step internal inspection impossible in principle—yet science and medicine demonstrably achieve reliable knowledge with them.',
      'P3: Epistemic externalism (Goldman\'s process reliabilism) grounds justification in whether a belief-forming process reliably tracks truth as evidenced by rigorous *reliability indicators* (verification, external validation, robustness, scientific coherence).',
    ],
    bridgeRule: 'Ought-Implies-Can + Epistemic Externalism: Justification criteria must track reliable external validation rather than impossible mental surveyability.',
    conclusion:
      'Therefore, human users can hold *justified beliefs* in outputs from epistemically opaque AI systems whenever robust computational reliability indicators are satisfied.',
    steelmanVersion:
      'CR sets a *demanding* empirical standard—it forbids trusting unvalidated proprietary black boxes, requiring transparent multi-site V&V, subgroup error audits, and continuous drift monitoring.',
    classicObjection:
      'Medical ethicists (Grote & Berens) object that aggregate reliability indicators cannot warn a doctor about *this specific atypical patient* nor satisfy normative accountability when things go wrong.',
    counterReply:
      'Durán & Jongsma (2021) reply that stratified subgroup validation plus uncertainty quantification sharpen reliability locally, while conceding that institutional accountability and patient communication require complementary contestable procedures.',
    seminarDebateMove:
      'Compare a 99%-validated opaque MRI reconstructor with an unvalidated 3-rule spreadsheet: ask which one a patient actually wants guiding brain surgery.',
    teachingAnalogy:
      'Trusting a calibrated laboratory mass spectrometer via NIST standard checks rather than tracking individual ion trajectories in your head.',
  },
  {
    id: 'arg-zerilli-double-standard',
    title: 'Zerilli et al.\'s Human–AI Transparency Parity Argument',
    subfield: 'xai-epistemology-pragmatics',
    proponent: 'John Zerilli, Alistair Knott, James Maclaurin & Colin Gavaghan',
    sourceWork: '"Transparency in Algorithmic and Human Decision-Making: Is There a Double Standard?" (Minds and Machines 2019)',
    premises: [
      'P1: Cognitive psychology (Nisbett & Wilson 1977) demonstrates that human experts lack direct introspective access to subconscious weighting processes and frequently emit plausible post-hoc rationalizations.',
      'P2: Legal and social institutions nonetheless treat human judges, clinicians, and loan officers as adequately transparent when they supply intelligible intentional-stance reasons and exhibit outcome consistency.',
      'P3: Rejecting automated decision systems solely because their internal weights cannot be fully introspected applies a stricter epistemic threshold to machines than to the opaque human minds they assist or replace.',
    ],
    bridgeRule: 'Principle of Epistemic Consistency: Comparable decision roles should be governed by non-arbitrary, parity-calibrated accountability criteria.',
    conclusion:
      'Therefore, demands for absolute mechanistic transparency in AI commit an irrational *double standard* when comparable human practices are judged solely by practical reason-giving and empirical fairness/accuracy audits.',
    steelmanVersion:
      'Zerilli et al. do *not* advocate lowering standards to lazy AI black boxes; they advocate holding *both* humans and algorithms to practical, empirical, contestable standards rather than chasing impossible mechanistic perfection for AI alone.',
    classicObjection:
      'A single algorithmic system scales uniform systemic exclusions across an entire nation simultaneously ("algorithmic monoculture") and strips individuals of moral empathy/discretion, justifying stricter ex-ante structural rules than individual human discretion.',
    counterReply:
      'Scale risk indeed justifies *systemic population-level audits* (disparate impact, Rashomon checks, Art. 14 oversight)—precisely the kind of external functional accountability Zerilli favors over impossible Cartesian weight-reading.',
    seminarDebateMove:
      'Pair Zerilli with Kahneman/Sunstein\'s *Noise* findings on wildly erratic judicial sentencing before lunch vs. after lunch.',
    teachingAnalogy:
      'Refusing to hire a sober taxi driver unless they pass a live fMRI brain scan while letting uninspected drivers navigate on vibes.',
  },
  {
    id: 'arg-watson-floridi-trilemma',
    title: 'Watson & Floridi\'s Formal Precision–Generality–Simplicity Trilemma',
    subfield: 'xai-critiques-governance',
    proponent: 'David S. Watson & Luciano Floridi',
    sourceWork: '"The Explanation Game: A Formal Framework for Interpretable Machine Learning" (Synthese 2021)',
    premises: [
      'P1: Within the formal Explanation Game, an ideal local explanation rule `E` for black box `f` seeks high *precision* (exact agreement with `f` inside `E`\'s scope), wide *generality* (covering a large subset of inputs), and *simplicity* (low syntactic/cognitive complexity).',
      'P2: Complex nonlinear black boxes `f` exhibit convoluted, high-curvature decision boundaries across high-dimensional feature spaces.',
      'P3: Any concise rule `E` (bounded simplicity) covering a wide domain region (high generality) inevitably cuts across curved boundary folds of `f`, sacrificing precision—whereas enforcing high precision shrinks `E`\'s valid neighborhood or explodes rule complexity.',
    ],
    bridgeRule: 'Geometric Approximation Bound: Bounded-complexity local rules cannot match arbitrary high-curvature boundaries globally.',
    conclusion:
      'Therefore, post-hoc XAI faces a formal trilemma: no single explanation rule can simultaneously maximize precision, generality, and simplicity for complex black-box models.',
    steelmanVersion:
      'By making the trade-off explicit via PAC-style bounds, Watson & Floridi turn vague complaints about "unfaithful XAI" into exact measurable parameters selectable by domain risk tolerance.',
    classicObjection:
      'If the underlying real-world decision function is actually smooth and low-dimensional, perhaps the black box overfitted unnecessary curvature that *should* be smoothed away.',
    counterReply:
      'Precisely! That supports Rudin\'s point: if the true pattern doesn\'t need convoluted curvature, replace the over-parameterized black box with an inherently simple model instead of explaining spurious wiggly boundaries post-hoc.',
    seminarDebateMove:
      'Draw a jagged spiral boundary on a 2D board and ask students to draw a single straight line (simplicity) that stays accurate everywhere (generality + precision).',
    teachingAnalogy:
      'Approximating a fractal coastline on a map: short straight lines stay precise only across tiny bays; stretching one straight line across an entire continent cuts straight through cities and oceans.',
  },
  {
    id: 'arg-ghassemi-medical-false-hope',
    title: 'Ghassemi et al.\'s Argument Against Bedside Reliance on Medical Post-Hoc XAI',
    subfield: 'xai-critiques-governance',
    proponent: 'Marzyeh Ghassemi, Luke Oakden-Rayner & Andrew L. Beam',
    sourceWork: '"The False Hope of Current Approaches to Explainable Artificial Intelligence in Health Care" (The Lancet Digital Health 2021)',
    premises: [
      'P1: Patient-level post-hoc saliency maps highlight *spatial regions* ("where" the model reacted) without identifying *what semantic property* (tumor vs. contrast texture vs. hospital tag) drove the prediction.',
      'P2: Empirical human-factors evaluations show clinicians cannot reliably distinguish a spurious highlight from a valid clinical highlight on an individual patient scan, instead projecting plausible medical narratives onto ambiguous blobs (confirmation bias / automation bias).',
      'P3: Safe medical technologies (such as novel pharmaceuticals) achieve trustworthiness through prospective randomized clinical trials and rigorous subgroup validation rather than mechanistic transparency at every bedside prescription.',
    ],
    bridgeRule: 'Clinical Safety Norm: Tools lacking reliable individual error-detection must not be marketed as bedside safety shields.',
    conclusion:
      'Therefore, current patient-level post-hoc XAI is a false hope for clinical safety assurance and should yield priority to prospective clinical trials, subgroup validation, and developer-stage QC.',
    steelmanVersion:
      'Ghassemi et al. endorse interpretability *inside internal model development* (for engineers auditing shortcut artifacts) while fiercely warning against treating bedside saliency maps as patient-level clinical verification.',
    classicObjection:
      'Without bedside explanations, how can a doctor ever justify overriding an AI recommendation or fulfilling patient informed consent?',
    counterReply:
      'Advocates of interpretable-by-design clinical models (Rudin, ProtoPNet, structured risk cards) agree with Ghassemi\'s diagnosis of *post-hoc heatmaps* while arguing the deeper cure is *ante-hoc clinical concepts* paired with RCT validation—not unvalidated black boxes.',
    seminarDebateMove:
      'Highlight the medical double analogy: compare *drug approval via RCTs* (Ghassemi/Sullivan) with *saliency-map radiology demos* (Adebayo).',
    teachingAnalogy:
      'Handing a pilot a blurry thermal smudge on the windshield as "instrument safety backup" instead of certifying the avionics through rigorous flight stress-testing.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-posthoc-attribution-audit',
    title: 'Protocol 1: Post-Hoc Attribution & Recourse Verification Protocol',
    subfield: 'xai-taxonomy-posthoc',
    purpose:
      'Prevent deployment of seed-unstable, edge-detector, off-manifold, or causally impossible post-hoc explanations in applied ML pipelines.',
    steps: [
      {
        phase: 'Step 1: Lipton Taxonomy & Doshi-Velez Tier Check',
        operation:
          'Classify whether the claimed interpretability is simulatable, decomposable, or post-hoc, and map existing evidence onto functional, human, or application-grounded tiers.',
        edgeCaseFailure:
          'Claiming "application-ready clinical explainability" backed only by functionally-grounded deletion AUC curves.',
      },
      {
        phase: 'Step 2: Randomization & Seed Stability Audit (Adebayo / LIME)',
        operation:
          'Run cascading parameter-randomization and label-permutation checks on vision/text saliency; verify LIME/KernelSHAP attribution rank stability across multiple random seeds and kernel widths.',
        edgeCaseFailure:
          'Publishing crisp Guided Backprop heatmaps or cherry-picked single-seed LIME bars that flip completely on re-run.',
      },
      {
        phase: 'Step 3: Shapley Value-Function & Baseline Audit (Kumar / IG)',
        operation:
          'Explicitly declare whether SHAP uses interventional marginalization or conditional expectation (`tree_path_dependent`) and test IG sensitivity across domain-justified baselines.',
        edgeCaseFailure:
          'Blaming an unused demographic proxy via conditional SHAP, or erasing black-pixel evidence via an all-black IG baseline.',
      },
      {
        phase: 'Step 4: Causal Recourse Feasibility Check (Karimi / Ustun)',
        operation:
          'Verify that any proposed counterfactual explanation respects immutable features and propagates interventions consistently through known domain causal dependencies.',
        edgeCaseFailure:
          'Recommending "raise income +5,000 while keeping tax bracket, debt, and savings unchanged" or mutating birth year.',
      },
    ],
    workedCase: {
      scenario:
        'A fintech team ships a gradient-boosted credit model with default `tree_path_dependent` SHAP charts and a Wachter nearest-counterfactual widget telling a denied 24-year-old applicant to "increase age by 7 years and cut debt without altering monthly expenses."',
      diagnosis:
        'Step 3 flags conditional SHAP leakage onto correlated zip-code proxies; Step 4 exposes fatal immutability ("age + 7") and causal-coupling failures, invalidating the widget for genuine algorithmic recourse.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step checklist whenever reviewing an applied XAI paper or industry demo before accepting its feature-importance charts.',
  },
  {
    id: 'protocol-epistemic-opacity-link-audit',
    title: 'Protocol 2: Epistemic Opacity, Link Uncertainty & Pragmatic Understanding Audit',
    subfield: 'xai-epistemology-pragmatics',
    purpose:
      'Evaluate whether an ML system and its explanatory interface produce genuine scientific/clinical understanding and justified belief rather than hollow internal transparency.',
    steps: [
      {
        phase: 'Step 1: Stratify Creel Transparency Levels',
        operation:
          'Audit independently what is accessible at the *functional* (abstract math), *structural* (code/weights), and *run* (training data provenance, seed, runtime state) levels—separating corporate secrecy from Humphreysian essential opacity.',
        edgeCaseFailure:
          'Treating open-source inference code as full run transparency when training logs and deployment state remain hidden.',
      },
      {
        phase: 'Step 2: Run Computational Reliabilism Indicators (Durán)',
        operation:
          'Verify formal V&V, out-of-distribution stress tests, subgroup calibration metrics, and scientific domain coherence across deployment environments.',
        edgeCaseFailure:
          'Relying on aggregate 95% benchmark accuracy while masking catastrophic collapse on minority hospital sites.',
      },
      {
        phase: 'Step 3: Resolve External Link Uncertainty (Sullivan)',
        operation:
          'Test externally (via controlled experiments, ablation/artifact checks, or domain science) whether the model\'s exploited features reflect target-world causal laws rather than dataset shortcuts.',
        edgeCaseFailure:
          'Celebrating crisp internal interpretability over a transparent rule that actually tracks portable X-ray watermarks.',
      },
      {
        phase: 'Step 4: Calibrate Pragmatic Foil & Audience Intelligibility (Miller / Páez / de Regt)',
        operation:
          'Identify the exact Fact–Foil question (`Why P rather than Q?`), tailor the idealization to the practitioner\'s skill level (de Regt), and guard against Lombrozo simplicity bias.',
        edgeCaseFailure:
          'Handing patients raw developer SHAP matrices—or handing clinicians overly tidy single-cause stories hiding ambiguity.',
      },
    ],
    workedCase: {
      scenario:
        'An oncology lab open-sources a transparent 4-feature logistic model predicting lung complications with 91% hospital-A accuracy, proudly claiming "zero black-box opacity and full scientific understanding of respiratory risk."',
      diagnosis:
        'Step 1 passes structural transparency, yet Steps 2 and 3 fail catastrophically: external multi-hospital validation (Durán) collapses to 58%, revealing *Sullivan\'s link uncertainty*—the top variable (`prior_visit_hour`) tracked ICU night-shift triage protocols in Hospital A rather than pulmonary physiology.',
    },
    applyInDebateOrTeaching:
      'Deploy this protocol to cure "weight-tunnel-vision": remind audiences that epistemic validity always points outward to external causal reality and user context.',
  },
  {
    id: 'protocol-governance-fairwashing-defense',
    title: 'Protocol 3: Anti-Fairwashing, Placebo & Contestability Governance Protocol',
    subfield: 'xai-critiques-governance',
    purpose:
      'Protect high-stakes governance workflows (lending, hiring, criminal justice, medicine) against surrogate fairwashing, explanatory placebos, Rashomon arbitrariness, and empty legal compliance.',
    steps: [
      {
        phase: 'Step 1: Tabular Intrinsic Necessity Gate (Rudin / Rashomon)',
        operation:
          'On structured tabular tasks, enumerate interpretable candidates (GAMs, RiskSLIM, GOSDT) within the near-optimal Rashomon set and require explicit justification if any black box is retained.',
        edgeCaseFailure:
          'Deploying an opaque XGBoost + LIME stack on credit data when an interpretable scoring rule matches its AUC.',
      },
      {
        phase: 'Step 2: Anti-Fairwashing & Multiplicity Audit (Slack / Aïvodji / Marx)',
        operation:
          'Probe on-manifold counterfactuals and cross-seed Rashomon twins to detect OOD scaffolding tricks (Slack), fairwashed surrogates (Aïvodji), and individual predictive multiplicity.',
        edgeCaseFailure:
          'Accepting a vendor\'s clean SHAP summary chart generated solely from off-manifold perturbations.',
      },
      {
        phase: 'Step 3: Placebo & Automation-Bias Stress Test (Kaur / EU AI Act Art. 14)',
        operation:
          'Measure human+AI *error-catching* on deliberately flawed/planted-bug cases with and without explanations; introduce cognitive forcing functions if explanations raise blind deference.',
        edgeCaseFailure:
          'Measuring only subjective "trust scores" while clinicians rubber-stamp flawed alerts.',
      },
      {
        phase: 'Step 4: Contestability & Individual Recourse Channel (GDPR / EU AI Act Art. 86)',
        operation:
          'Provide affected persons with intelligible main decision factors, error-correction workflows for input data, causally feasible recourse options, and meaningful human appeal.',
        edgeCaseFailure:
          'Offering a one-way static "meaningful logic" PDF paragraph with no mechanism to dispute false credit entries.',
      },
    ],
    workedCase: {
      scenario:
        'A European hiring vendor uses a black-box resume ranker paired with a commercial LLM chatbot that chats warmly with rejected applicants ("Your leadership trajectory didn\'t align with our current team rubric") and shows HR a clean SHAP summary excluding gender and age.',
      diagnosis:
        'Fails all 4 steps: (1) structured applicant data allows intrinsically auditable rubrics; (2) clean SHAP charts remain vulnerable to Slack OOD scaffolding or Aïvodji proxy fairwashing; (3) the warm LLM rationale acts as a classic *explanatory placebo* obscuring internal bias; (4) EU AI Act Art. 14 & Art. 86 require verifiable anti-automation-bias oversight and contestable factual factors rather than conversational PR.',
    },
    applyInDebateOrTeaching:
      'Use this protocol as a regulatory blueprint connecting Rudin, Slack, Kaur, and the 2024 EU AI Act into one actionable checklist.',
  },
];
