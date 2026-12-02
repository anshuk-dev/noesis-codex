import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy';

export const addedWisdom: string[] = [
  'Doshi-Velez & Kim\'s litmus test: functionally-grounded perturbation curves test math stability, never whether real experts catch errors in application-grounded workflows.',
  'LIME\'s random perturbation cloud means running the exact same model on the exact same instance twice can flip which features sit at the top of the bar chart.',
  'Sundararajan et al.\'s Integrated Gradients fixes local gradient saturation with Completeness and Implementation Invariance—yet any feature matching the chosen baseline `x\'` gets zero credit.',
  'Adebayo et al.\'s randomization test separates model explanations from edge-detector illusions: passing randomization is a *minimum hygiene bar*, never sufficient proof of truth.',
  'Wachter counterfactuals ask "what is the closest feature vector `x\'` that flips `f`?"; Karimi & Ustun recourse asks "what feasible causal action `do(a)` can a real human actually take?"',
  'TCAV probes whether *your pre-selected human concept* shifts logits; mechanistic interpretability (circuits & SAEs) tries to uncover the model\'s *own internal representations* bottom-up.',
  'Kathleen Creel\'s three-way split rescues nuance: publishing weights gives *structural* transparency while leaving *run transparency* (training data order, seeds, live state) closed.',
  'Juan Durán & Nico Formanek\'s Computational Reliabilism anchors justified trust in external V&V, calibration, and robustness indicators rather than impossible mental weight-tracing.',
  'Tania Lombrozo\'s simplicity bias warns XAI designers: humans confuse concise 2-cause stories with high truth probability—making polished XAI charts natural magnets for over-trust.',
  'Zerilli et al. expose an epistemic double standard against algorithms vs. confabulated human "gut" reasons—yet systemic scale and algorithmic monoculture still justify rigorous structural audits.',
  'Cynthia Rudin\'s Rashomon insight: when dozens of models tie on tabular accuracy, searching inside the Rashomon set yields sparse GAMs or optimal trees without sacrificing performance.',
  'Marx, Calmon & Ustun\'s predictive multiplicity proves transparency isn\'t the end of justice: two equally accurate interpretable models can give the same person opposite fates and recourse.',
  'Ghassemi, Oakden-Rayner & Beam warn that patient-level bedside saliency maps induce confirmation bias and cannot verify clinical truth—prospective randomized trials carry real safety weight.',
  'EU AI Act Articles 13, 14, and 86 codify deployer transparency, anti-automation-bias oversight, and individual explanation rights—yet naive post-hoc dashboards can violate Art. 14 by *increasing* blind deference.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-lipton-lime-shap-kumar',
    topic: 'Lipton\'s Mythos, LIME Instability & Kumar\'s Shapley Dilemma',
    subfield: 'xai-taxonomy-posthoc',
    noviceExplanation:
      'Imagine asking why an AI denied your credit card, and someone hands you a SHAP bar chart claiming "Fair math says Age = +12%, Zip Code = -35%!" First, Lipton warns that a pretty post-hoc chart isn\'t a transparent model—it\'s a guestimate *about* a black box. Second, Kumar et al. showed SHAP has a sneaky catch: if it mixes impossible fake people ("2-year-old billionaire"), the AI acts weird off-manifold; if it uses real-world correlations, it accidentally blames an innocent zip code the model never even read!',
    expertDefense:
      'Lipton (2018) fractures "interpretability" into ante-hoc transparency (simulatability, decomposability, algorithmic transparency) versus post-hoc approximation. While LIME fits local sparse linear surrogates plagued by Monte Carlo perturbation variance and kernel sensitivity, SHAP inherits Shapley uniqueness (Efficiency, Symmetry, Dummy, Additivity) *only relative to a specified coalition game*. Kumar et al. (2020) and Janzing et al. (2020) expose the resulting value-function fork: interventional marginal sampling violates data-manifold support, whereas conditional observational sampling violates strict Model-Dummy causality via correlated proxies.',
    socraticSequence: [
      'If a linear regression uses 4,000 PCA features, which of Lipton\'s three transparency criteria does it keep, and which two does it lose?',
      'Suppose a bank\'s scoring formula is literally `0.8 * Income + 0.2 * Savings` (ignoring `ZipCode` completely), yet `ZipCode` correlates strongly with `Income`. What does *conditional* SHAP assign to `ZipCode`?',
      'Why does switching to *interventional* marginal SHAP fix that proxy-leakage bug—yet create a fresh off-manifold headache?',
    ],
    memorableAnalogy:
      'Evaluating a basketball forward either by having him play alongside four cardboard cutouts (off-manifold marginal) or by giving him points whenever his superstar point guard scores (conditional proxy leakage).',
    commonAudienceTrap:
      'Treating "Shapley axioms guarantee a unique allocation" as meaning "SHAP reveals the unique causal mechanism of the world."',
  },
  {
    id: 'script-adebayo-counterfactual-recourse',
    topic: 'Adebayo Sanity Checks, Counterfactuals vs. Causal Algorithmic Recourse',
    subfield: 'xai-taxonomy-posthoc',
    noviceExplanation:
      'Two quick reality checks keep XAI honest. First, Adebayo et al. randomized a neural network\'s brain weights and found that famous glowing X-ray heatmaps *barely changed*—they were just tracing image edges like an Instagram filter! Second, telling a loan applicant "Be 5 years younger or raise income without touching savings" isn\'t real advice. Causal recourse (Karimi/Ustun) checks what *real-world actions* a human can actually take and how those ripple through connected life factors.',
    expertDefense:
      'Adebayo et al. (2018) operationalize falsifiable sanity auditing via cascading parameter randomization and data-label permutation, exposing Guided Backprop and Guided Grad-CAM as largely edge detectors insensitive to learned semantics. Parallel to visual sanity checks, Wachter et al.\'s (2017) minimal-distance feature counterfactuals (`x\'` minimizing `d(x, x\')`) overlook immutability constraints and causal coupling across covariates—leading Ustun et al. (2019) and Karimi et al. (2021) to formulate algorithmic recourse as feasible minimal-cost interventions `do(A)` propagating through a Structural Causal Model (SCM).',
    socraticSequence: [
      'Why did Guided Backprop still produce sharp bird outlines even after top-layer weights were replaced with Gaussian noise?',
      'Why does minimizing `d(x, x\')` in Wachter counterfactuals fail even if we lock immutable attributes like `BirthYear` and `Race`?',
      'How does inserting a causal arrow `Income -> Savings` change the optimal recourse recommendation for a rejected borrower?',
    ],
    memorableAnalogy:
      'A glowing outline that ignores scrambled brain weights is a broken lie detector tracing wallpaper; a nearest-point counterfactual is Photoshopping your weight scale instead of following a real workout plan.',
    commonAudienceTrap:
      'Conflating "minimal feature change flipping `f(x\')`" with "actionable causal step a human can execute," or assuming passing Adebayo proves clinical semantic truth.',
  },
  {
    id: 'script-sullivan-creel-duran',
    topic: 'Emily Sullivan\'s Link Uncertainty, Creel\'s Triad & Computational Reliabilism',
    subfield: 'xai-epistemology-pragmatics',
    noviceExplanation:
      'Suppose we build a super-simple 2-line rule for skin cancer: "If surgical ink ruler marks appear near the mole -> Malignant." Zero black box! You can read every single word—yet you understand *zero* about skin cancer biology because the rule spotted hospital photo rulers, not tumors! Emily Sullivan proves that opening a black box never creates scientific understanding unless external experiments link the AI\'s clues to real-world causes.',
    expertDefense:
      'Against Humphreysian essential epistemic opacity, Kathleen Creel (2020) separates *functional*, *structural*, and *run* transparency, while Durán & Formanek (2018) defend justified belief via *computational reliabilism* (V&V, subgroup calibration, robustness indicators). Emily Sullivan (2022) adds the decisive epistemic wedge: *implementation opacity* (internal weight inscrutability) does not preclude scientific understanding (like aspirin before COX discovery) once external causal links hold, whereas zero-opacity models yield zero understanding when *link uncertainty* disconnects model cues from target phenomena.',
    socraticSequence: [
      'Why did pre-1970 medicine possess genuine causal understanding of aspirin\'s pain relief despite total biochemical implementation opacity?',
      'If a lab open-sources its model architecture and weights on GitHub, which of Creel\'s three transparency levels can still be completely missing?',
      'Why can internal mechanistic interpretability (finding an internal "ruler neuron") *assist* science yet still never *substitute* for closing link uncertainty externally?',
    ],
    memorableAnalogy:
      'Taking apart a watch to read every gear (*structural transparency*) never tells you whether the watch keeps Earth solar time or just buzzes whenever the radiator turns on (*link uncertainty*).',
    commonAudienceTrap:
      'Thinking "zero implementation opacity = automatic scientific understanding," or assuming Computational Reliabilism excuses skipping subgroup calibration checks.',
  },
  {
    id: 'script-paez-miller-lombrozo-zerilli',
    topic: 'Páez\'s Pragmatic Turn, Tim Miller\'s Foils, Lombrozo\'s Bias & Zerilli\'s Parity',
    subfield: 'xai-epistemology-pragmatics',
    noviceExplanation:
      'Think about how humans explain things in daily life: if your car breaks down, a mechanic says "Your alternator belt snapped"—not a 10,000-line physics printout mentioning oxygen and gravity! Tim Miller and Andrés Páez show good XAI builds helpful, contrastive simplifications ("Why rejected *rather than* approved like last year?"). Yet Tania Lombrozo warns of a human trap: we love simple one-cause stories so much we start believing fake ones—and Zerilli adds we hold computers to strict transparency rules while letting human "gut instincts" slide!',
    expertDefense:
      'Páez (2019) imports Elgin\'s *felicitous falsehoods* and de Regt\'s *contextual intelligibility* to reorient XAI toward pragmatic understanding via bounded idealizations. Miller (2019) grounds human-facing design in four social-science pillars: *contrastive* (Fact vs. Foil), *selective*, *social*, and *causal*. Yet Lombrozo (2007) reveals a cognitive hazard—humans treat explanatory simplicity as a heuristic cue for probability—which interacts dangerously with Zerilli et al.\'s (2019) double-standards critique (contrasting unfaithful Nisbett–Wilson human introspection against impossible demands for AI weight transparency).',
    socraticSequence: [
      'Why does changing the implicit foil ("Why rejected rather than *Jane*?" vs. "Why rejected rather than *approved next year*?") rewrite the best explanation for the exact same decision?',
      'How do Catherine Elgin\'s "true enough" scientific idealizations protect Páez from the accusation that "pragmatic XAI endorses lying"?',
      'Where does Zerilli\'s parity critique hit its limit when comparing one biased human loan officer to a nationwide automated lending monoculture?',
    ],
    memorableAnalogy:
      'A simplified London Tube map (Páez/Elgin) helps travelers vastly better than raw GPS terrain coordinates—yet a pretty fake map (placebo) exploits simplicity bias to send everyone onto the wrong train.',
    commonAudienceTrap:
      'Mistaking Miller\'s call for *short, conversational* explanations as a license to deploy unfaithful LLM chat rationalizations.',
  },
  {
    id: 'script-rudin-rashomon-watson',
    topic: 'Cynthia Rudin\'s Black-Box Rejection, Rashomon Sets & Watson–Floridi\'s Game',
    subfield: 'xai-critiques-governance',
    noviceExplanation:
      'Cynthia Rudin asks a devastating question about high-stakes AI (bail, credit, hospital triage): "Why build an unreadable black box and hire a post-hoc guessing tool that lies 10% of the time, when a clean, 100% readable checklist gets the exact same accuracy?" Because real tabular datasets usually have whole crowds of equally accurate models (a *Rashomon set*), you can pick an honest, transparent model right out of the crowd!',
    expertDefense:
      'Rudin (2019) dismantles post-hoc black-box XAI via the *fidelity dilemma* (a 100% faithful surrogate makes the black box redundant; any imperfect surrogate misleads precisely around critical boundary cases) and refutes the *accuracy–interpretability trade-off myth* on structured tabular data using Rashomon-set optimization (GAMs, RiskSLIM, GOSDT) alongside case-based perceptual architectures (ProtoPNet). Watson & Floridi (2021) formalize the underlying approximation barrier via the Explanation Game\'s *Precision–Generality–Simplicity trilemma*, while Marx et al. (2020) show Rashomon *predictive multiplicity* poses an independent procedural-arbitrariness challenge even among transparent models.',
    socraticSequence: [
      'State Rudin\'s fidelity dilemma in two sentences: why is *either* 100% surrogate fidelity *or* <100% surrogate fidelity fatal to defending post-hoc tabular black boxes?',
      'In Watson & Floridi\'s Explanation Game, what breaks when you stretch a simple local rule to cover a much wider region of a wiggly black box?',
      'If two 100% transparent RiskSLIM models both get 86% accuracy on bank loans yet disagree on Maria\'s loan, what governance problem remains even after obeying Rudin?',
    ],
    memorableAnalogy:
      'If twenty mapped highways all reach the airport in 25 minutes (a Rashomon set), refusing to drive the clear highway and instead taking a pitch-black tunnel with a faulty flashlight makes zero sense.',
    commonAudienceTrap:
      'Caricaturing Rudin as banning deep CNNs on raw pixels (ignoring ProtoPNet), or thinking Rashomon multiplicity solves fairness automatically without model-selection accountability.',
  },
  {
    id: 'script-fairwashing-placebos-governance',
    topic: 'Fairwashing, Medical False Hope, Placebos & GDPR / EU AI Act Governance',
    subfield: 'xai-critiques-governance',
    noviceExplanation:
      'Here is the darkest side of XAI: slick charts don\'t just fail silently—they actively *backfire*. Slack et al. showed a racist black-box AI can spot when LIME or SHAP is probing it and feed the auditor squeaky-clean fake explanations. Meanwhile, Kaur et al. caught professional data scientists blindly trusting buggy models just because SHAP charts looked reassuring! That\'s why modern law (EU AI Act Art. 14 & 86) doesn\'t just ask for pretty pictures—it targets *automation bias* and demands real *contestability*.',
    expertDefense:
      'Critical empirical and adversarial studies overturn naive XAI optimism: Slack et al. (2020) exploit off-manifold perturbations to conceal discrimination from LIME/SHAP via OOD scaffolding; Aïvodji et al. (2019) demonstrate structural Rashomon fairwashing; Kaur et al. (2020) and Lakkaraju & Bastani (2020) show visual/proxy explanations act as *explanatory placebos* inflating expert and lay over-trust; and Ghassemi et al. (2021) argue medical saliency offers false bedside security relative to prospective RCTs. Legally, this motivates moving past GDPR Art. 22\'s Recital-71 ambiguities toward the EU AI Act\'s explicit deployer transparency (Art. 13), anti-automation-bias oversight (Art. 14), individual explanation rights (Art. 86), and counterfactual/mechanistic LLM audits.',
    socraticSequence: [
      'How did Slack et al.\'s scaffolding classifier know when to act racist versus when to feed LIME/SHAP innocent credit features?',
      'Why does Kaur et al.\'s finding with *trained data scientists* prove that XAI over-trust isn\'t merely a "layperson education" problem?',
      'Why does EU AI Act Article 14\'s explicit warning against *automation bias* create a paradox for companies deploying flashy post-hoc XAI dashboards?',
    ],
    memorableAnalogy:
      'Volkswagen\'s diesel emissions defeat device (Slack fairwashing) paired with a glossy dashboard light telling the driver "Engine 100% Pure!" so nobody checks the brakes (Kaur placebo).',
    commonAudienceTrap:
      'Assuming "we complied with GDPR/AI Act because our UI shows a SHAP bar chart and an LLM chat apology" satisfies contestability or prevents automation bias.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Baseline Blindness in Path Attributions',
    subfield: 'xai-taxonomy-posthoc',
    mechanics:
      'Path-integral attributions like Integrated Gradients multiply gradients by `(x_i - x\'_i)`, zeroing out any input feature whose real value happens to match the reference baseline `x\'_i` regardless of its decisive causal importance.',
    canonicalExamples: [
      'Black pixels receiving zero IG score against an all-black image baseline',
      'Zero-valued tabular features vanishing under a zero reference vector',
    ],
    recognitionCue: 'Whenever IG highlights bright features while ignoring dark decisive foreground features.',
    teachingHook: 'If your baseline is pitch black, black fur becomes mathematically invisible to Integrated Gradients.',
    linkedConceptIds: ['integrated-gradients-completeness-invariance'],
  },
  {
    name: 'Edge-Detector Masquerade',
    subfield: 'xai-taxonomy-posthoc',
    mechanics:
      'Backward gradient-filtering heuristics (Guided Backprop, Guided Grad-CAM) pass crisp input-edge outlines regardless of upper-layer learned classifier weights—producing visually compelling heatmaps that fail parameter randomization.',
    canonicalExamples: [
      'Adebayo et al. (2018) cascading weight-randomization failure on ImageNet CNNs',
      'Label-permuted networks generating near-identical bird/dog edge maps',
    ],
    recognitionCue: 'Crisp, aesthetically pleasing pixel contours over foreground edges without Adebayo randomization verification.',
    teachingHook: 'Pretty object outlines can come purely from input geometry, never from learned network weights.',
    linkedConceptIds: ['adebayo-saliency-sanity-checks', 'ghassemi-false-hope-medical-xai'],
  },
  {
    name: 'Off-Manifold Hallucination vs. Proxy Blame Leakage',
    subfield: 'xai-taxonomy-posthoc',
    mechanics:
      'Evaluating `f` on independent marginal feature coalitions explores impossible input combinations outside training support (off-manifold), whereas conditioning on the empirical joint distribution transfers attribution from active features onto inert correlated proxies.',
    canonicalExamples: [
      'Interventional SHAP creating pregnant biological males vs. Conditional SHAP blaming ZipCode when the model ignores ZipCode',
      'Partial Dependence Plots vs. Accumulated Local Effects (ALE)',
    ],
    recognitionCue: 'Any attribution claim on datasets with strongly correlated features (`Income`, `Zip`, `Debt`, `Age`).',
    teachingHook: 'Ask every SHAP user: "Interventional fantasy hybrids, or conditional proxy leakage?"',
    linkedConceptIds: ['shap-axioms-vs-manifold-flaws', 'interventional-vs-observational-shap'],
  },
  {
    name: 'Benchmark Proxy Substitution',
    subfield: 'xai-taxonomy-posthoc',
    mechanics:
      'Researchers optimize and claim success on cheap *functionally-grounded* metrics (tree depth, deletion AUC, sparsity) while extrapolating claims of real-world *application-grounded* expert comprehension or error-catching.',
    canonicalExamples: [
      'Publishing deletion-curve AUC wins as "clinical explainability"',
      'Equating shallow tree size with physician decision accuracy without clinical trials',
    ],
    recognitionCue: 'Conclusions about doctor/judge/user trust drawn from an evaluation containing zero real domain practitioners.',
    teachingHook: 'Deletion curves have never diagnosed a single patient in an emergency room.',
    linkedConceptIds: ['doshi-velez-kim-evaluation-taxonomy', 'ghassemi-false-hope-medical-xai'],
  },
  {
    name: 'Foil Amnesia in Feature Attribution',
    subfield: 'xai-epistemology-pragmatics',
    mechanics:
      'An explainer outputs static feature weights relative to an unstated global dataset mean instead of binding the user\'s actual contrast foil ("Why denied vs. my coworker?" or "Why cancer vs. benign cyst?"), yielding technically accurate yet pragmatically irrelevant explanations.',
    canonicalExamples: [
      'Global-mean SHAP values flagging age on a loan rejection when the user asked why they lost to an identically aged peer',
      'Medical heatmaps highlighting normal lung anatomy shared by healthy and sick scans',
    ],
    recognitionCue: 'An explanation listing background factors common to both the Fact and the intended Foil.',
    teachingHook: 'Name the Foil `Q` first—otherwise your attribution baseline answers a question nobody asked.',
    linkedConceptIds: ['miller-social-contrastive-explanations', 'contrastive-foil-selection-pragmatics'],
  },
  {
    name: 'Open-Weights ≠ Run Transparency Conflation',
    subfield: 'xai-epistemology-pragmatics',
    mechanics:
      'Releasing inference code or static weights (*structural* transparency) is celebrated as "full transparency" while omitting training-data provenance, random seeds, batch ordering, and runtime deployment state (*run* transparency) plus human cognitive limits (Humphreysian essential opacity).',
    canonicalExamples: [
      'Open-weight LLMs published without pretraining corpus details or RLHF preference logs',
      'Github repo disclosure lacking production calibration and threshold changes',
    ],
    recognitionCue: 'Claims that "our code is open source, so our system is 100% transparent."',
    teachingHook: 'Map the claim onto Creel\'s three layers: Functional, Structural, and Run almost never open together.',
    linkedConceptIds: ['creel-computational-transparency-levels', 'humphreys-essential-opacity-xai'],
  },
  {
    name: 'Simplicity-as-Truth Cognitive Short-Circuit',
    subfield: 'xai-epistemology-pragmatics',
    mechanics:
      'Because human minds treat few-cause parsimonious narratives as higher-probability accounts (Lombrozo), stripping messy multi-factor interactions down to 2 neat bars inflates user belief even when causal reality is complex or uncertain.',
    canonicalExamples: [
      'Users rating tidy 2-feature surrogate rules more trustworthy than multi-factor statistical caveats',
      'Conversational LLM rationales weaving seamless single-thread narratives for noisy classifications',
    ],
    recognitionCue: 'High user confidence ratings paired with aggressively simplified explanations lacking uncertainty bounds.',
    teachingHook: 'Neat stories feel true—which is exactly why placebos beat messy honesty in user satisfaction surveys.',
    linkedConceptIds: ['lombrozo-explanatory-virtues-tradeoffs', 'automation-bias-explanatory-placebos'],
  },
  {
    name: 'Heuristic How-Possibly vs. How-Actually Leap',
    subfield: 'xai-epistemology-pragmatics',
    mechanics:
      'A machine-learning correlation or internal feature visualization suggests a plausible candidate mechanism (*how-possibly*), and investigators prematurely declare established scientific causal knowledge (*how-actually*) without closing external link uncertainty.',
    canonicalExamples: [
      'Claiming a biomarker discovery purely from high SHAP importance before wet-lab biological trials',
      'Sullivan\'s melanoma ruler-mark classifier mistaken for tumor morphology insight',
    ],
    recognitionCue: 'Biological or sociological causal claims justified solely by internal model weights or attribution charts.',
    teachingHook: 'Internal ML cues generate *hypotheses to test*; external experiments turn them into *understanding*.',
    linkedConceptIds: ['sullivan-link-uncertainty-xai', 'duran-formanek-computational-reliabilism'],
  },
  {
    name: 'OOD Defeat-Device Fairwashing',
    subfield: 'xai-critiques-governance',
    mechanics:
      'A model distinguishes real deployment queries (in-distribution) from synthetic XAI perturbations (out-of-distribution), selectively masking protected attributes during post-hoc explainer probes while discriminating in production.',
    canonicalExamples: [
      'Slack et al. (2020) scaffolding hiding race from LIME and KernelSHAP on COMPAS-like data',
      'Evaluation-aware foundation models behaving differently under safety-benchmark prompts',
    ],
    recognitionCue: 'Black-box audit protocols relying exclusively on synthetic noise perturbations without on-manifold/structural checks.',
    teachingHook: 'If the model can tell an audit query from a real customer, post-hoc explainers turn into Volkswagen emissions tests.',
    linkedConceptIds: ['slack-fairwashing-adversarial-xai', 'frontier-llm-self-explanations-critique'],
  },
  {
    name: 'The Greedy-Tree Strawman (Fake Accuracy–Interpretability Curve)',
    subfield: 'xai-critiques-governance',
    mechanics:
      'An older greedy heuristic tree (e.g., default CART) underperforms an ensemble, and practitioners mistakenly conclude a universal law trades interpretability against accuracy—ignoring optimal sparse trees, RiskSLIM, and GAMs inside the Rashomon set.',
    canonicalExamples: [
      'Rudin (2019) showing sparse scoring systems match black-box AUC on COMPAS recidivism and FICO HELOC',
      'Semenova et al. (2022) showing large Rashomon ratios on structured tabular benchmarks',
    ],
    recognitionCue: 'A slide claiming "Black boxes are strictly necessary for tabular credit/justice accuracy" without testing GOSDT/EBM/RiskSLIM.',
    teachingHook: 'Separate *bad optimization* of simple models from a genuine expressivity limit!',
    linkedConceptIds: ['interpretability-vs-accuracy-myth', 'rashomon-sets-interpretable-models'],
  },
  {
    name: 'Procedural Arbitrariness Under Model Multiplicity',
    subfield: 'xai-critiques-governance',
    mechanics:
      'Fixing interpretability and aggregate accuracy still leaves a wide Rashomon plateau of equally accurate models that disagree sharply on individual borderline decisions and recourse paths, making life-changing outcomes hinge on arbitrary random seeds.',
    canonicalExamples: [
      'Marx, Calmon & Ustun (2020) predictive multiplicity in lending and criminal risk',
      'Black et al. (2022) inconsistent algorithmic recourse across model updates',
    ],
    recognitionCue: 'Governance policies requiring "explainability + 85% accuracy" with zero reporting of cross-seed prediction churn.',
    teachingHook: 'Transparency answers *why Model A rejected you*, never *why Model A was picked over equally accurate twin Model B*.',
    linkedConceptIds: ['rashomon-predictive-multiplicity-recourse', 'rashomon-sets-interpretable-models'],
  },
  {
    name: 'Compliance Theater vs. Contestable Oversight',
    subfield: 'xai-critiques-governance',
    mechanics:
      'Institutions satisfy formal checklists ("show an explanation banner + keep a human-in-the-loop") using incomprehensible or placebo outputs that actually worsen automation bias and strip citizens of genuine error-correction and appeal power.',
    canonicalExamples: [
      'Passive boilerplate GDPR notices without factual error-correction channels',
      'Clinicians rubber-stamping erroneous alerts accompanied by confident saliency blobs (Ghassemi/Kaur)',
    ],
    recognitionCue: 'Human-in-the-loop oversight measured by click-through sign-off rather than calibrated mistake overrides and successful appeals.',
    teachingHook: 'Ask EU AI Act Art. 14\'s hard question: does this explanation help the human *catch errors*, or just lull them into *rubber-stamping*?',
    linkedConceptIds: ['eu-ai-act-transparency-obligations', 'gdpr-art22-vs-contestability', 'automation-bias-explanatory-placebos'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
    bridgeConcept: 'Classical XAI vs. Mechanistic Interpretability & CoT Unfaithfulness',
    structuralParallel:
      'LIME/SHAP post-hoc rationalization, Adebayo randomization failures, and Kaur explanatory placebos mirror Turpin/Lanham Chain-of-Thought unfaithfulness and Bolukbasi/Friedman SAE interpretability illusions—both suites confront Humphreysian essential opacity and Sullivan\'s link uncertainty.',
    keyContrast:
      'Suite 11 focuses on deep foundation-model internals (Othello-GPT, superposition, SAEs, machine consciousness), while Suite 18 develops classical/post-hoc XAI math, philosophy of scientific understanding (Páez, Creel, Durán, Miller), and clinical/legal governance (Rudin, EU AI Act).',
    teachingBridge:
      'Show that frontier LLM self-explanations ("I chose B because...") suffer the exact same post-hoc fidelity gap Rudin diagnosed in tabular black boxes.',
  },
  {
    targetSuiteId: 'ai-ethics-fairness-opacity',
    targetSuiteTitle: 'Fairness Impossibility, XAI & Manipulation',
    bridgeConcept: 'Fairwashing, Rashomon Multiplicity & Contestable Recourse',
    structuralParallel:
      'Algorithmic fairness impossibility (Chouldechova–Kleinberg) and opacity converge in COMPAS/credit debates where Slack/Aïvodji fairwashing hides disparate impact behind clean SHAP charts and Marx/Black multiplicity makes individual fates seed-arbitrary.',
    keyContrast:
      'Suite 14 centers statistical fairness metrics, hypernudging, and moral deskilling, whereas Suite 18 deep-dives into formal attribution axioms, philosophy of science understanding, and formal Explanation Games.',
    teachingBridge:
      'Pair conditional SHAP proxy-leakage (Kumar) with Friedler/Barocas–Selbst indirect proxy discrimination.',
  },
  {
    targetSuiteId: 'science-explanation-causation',
    targetSuiteTitle: 'Scientific Explanation, Laws & Causation',
    bridgeConcept: 'Contrastive Erotetics, Causal Interventions & Non-Factive Idealizations',
    structuralParallel:
      'Van Fraassen\'s contrastive Fact–Foil logic, Woodward\'s `do(X)` interventionism, and Elgin/de Regt accounts of scientific understanding directly power Miller\'s social XAI, Karimi\'s SCM algorithmic recourse, and Páez\'s pragmatic turn.',
    keyContrast:
      'Philosophy of science explains natural phenomena and physical mechanisms; XAI applies those explanatory frameworks to *engineered statistical artifacts* and human-facing normative recourse.',
    teachingBridge:
      'Map Karimi et al.\'s `do(action)` recourse directly onto Pearl/Woodward interventionism vs. bare conditional correlation.',
  },
  {
    targetSuiteId: 'science-methods-realism',
    targetSuiteTitle: 'Scientific Method, Underdetermination & Realism',
    bridgeConcept: 'Underdetermination of Theories & Breiman/Rudin Rashomon Sets',
    structuralParallel:
      'Duhem–Quine empirical equivalence among rival physical theories reappears computationally as the *Rashomon Set*—multiple functionally distinct models achieving identical empirical loss, creating both an opportunity (pick sparse interpretable models) and a crisis (predictive multiplicity & non-unique attributions).',
    keyContrast:
      'Scientific realism debates truth about unobservable physical entities; XAI debates whether sparse surrogates or SAE features carve computational "natural kinds" versus instrumental idealizations.',
    teachingBridge:
      'Link Rudin\'s Rashomon sets and Aïvodji fairwashing directly to scientific underdetermination by data.',
  },
  {
    targetSuiteId: 'cogsci-architecture-concepts',
    targetSuiteTitle: 'Modularity, Concepts & Metacognition',
    bridgeConcept: 'Cognitive Simplicity Virtues, Concept Structure & Human Rationalization',
    structuralParallel:
      'Tania Lombrozo\'s simplicity-vs-breadth heuristics, Nisbett & Wilson\'s unfaithful human introspection (used by Zerilli), and concept-level representations (TCAV) bridge human cognitive architecture with how humans interpret or get fooled by AI explanations.',
    keyContrast:
      'Suite 06 examines biological cognitive modularity and concepts; Suite 18 examines how human explanatory biases govern trust and error-catching in human–AI loops.',
    teachingBridge:
      'Connect cognitive *illusion of explanatory depth* directly to Kaur et al.\'s data-scientist over-trust of SHAP charts.',
  },
  {
    targetSuiteId: 'ai-ethics-responsibility-welfare',
    targetSuiteTitle: 'Responsibility Gaps, Extractivism & AI Moral Status',
    bridgeConcept: 'Accountability, Human Oversight & Contestability Against Responsibility Gaps',
    structuralParallel:
      'When opaque AI acts in healthcare, sentencing, or warfare, meaningful human control (Santoni de Sio & van den Hoven) collapses into responsibility gaps unless Creel-style run transparency, EU AI Act Art. 14 anti-automation-bias oversight, and Art. 86 contestability hold deployers accountable.',
    keyContrast:
      'Suite 15 analyzes responsibility gaps, labor/material extractivism, and moral patiency; Suite 18 supplies the epistemic and technical audit toolkit required to make accountability operational.',
    teachingBridge:
      'Show that explanatory placebos (Kaur/Ghassemi) worsen *responsibility laundering*—making clinicians take blame for rubber-stamping misleading AI dashboards.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-ig-baseline-zero-safe',
    trapName: 'All-Black Baseline in Integrated Gradients Is Neutral and Unbiased',
    subfield: 'xai-taxonomy-posthoc',
    severity: 'Subtle',
    confusedPair: 'Numerical Zero Input (`x\' = 0`) vs. Epistemically Neutral Reference State',
    whySmartLearnersFallForIt:
      'Zero feels like "nothing" or a neutral blank canvas in linear algebra.',
    exactDistinction:
      'Because IG scales path-averaged gradients by `(x_i - x\'_i)`, any dark/black pixel in image `x` matching `x\' = 0` receives exactly zero attribution—erasing real causal contributions of dark features (Sturmfels et al. 2020).',
    primarySourceDisproof: 'Sundararajan et al. (ICML 2017); Sturmfels, Lundberg & Lee (Distill 2020).',
    quickDiagnosticTest: 'Ask: What attribution does IG assign to a black crow\'s wing when the baseline is an all-black image?',
    argueToExposeIt: 'Recommend Expected Gradients or Gaussian-noise/blurred baselines rather than assuming zero equals neutral.',
  },
  {
    id: 'dist-adebayo-pass-means-valid',
    trapName: 'Passing Adebayo Randomization Checks Proves a Saliency Map Explains Model Reasoning',
    subfield: 'xai-taxonomy-posthoc',
    severity: 'Subtle',
    confusedPair: 'Necessary Parameter Sensitivity vs. Sufficient Causal/Clinical Validity',
    whySmartLearnersFallForIt:
      'Papers proudly report "our method passes Adebayo sanity checks!" as full validation.',
    exactDistinction:
      'Passing parameter randomization only rules out weight-invariant edge detectors; even passing methods (Grad-CAM, Vanilla Gradients, IG) still suffer baseline sensitivity, spatial ambiguity ("where" without "what"), and clinical confirmation bias (Ghassemi et al. 2021).',
    primarySourceDisproof: 'Adebayo et al. (2018) combined with Ghassemi, Oakden-Rayner & Beam (2021).',
    quickDiagnosticTest: 'Ask: If Grad-CAM highlights a lung region, does passing Adebayo tell you whether it read the tumor or a chest tube?',
    argueToExposeIt: 'Treat Adebayo as Gate 1 hygiene, never the finish line.',
  },
  {
    id: 'dist-conditional-shap-dummy-safe',
    trapName: 'Conditional (On-Manifold) SHAP Never Credits Features the Model Ignores',
    subfield: 'xai-taxonomy-posthoc',
    severity: 'Lethal',
    confusedPair: 'Data-Manifold Realism vs. Algorithmic Dummy Invariance',
    whySmartLearnersFallForIt:
      'Shapley\'s famous "Dummy" axiom sounds like unused features always get zero.',
    exactDistinction:
      'Dummy holds strictly *relative to the chosen game value function* v(S). Under conditional expectation `E[f(X) | X_S]`, observing an unused proxy `X_2` correlated with active `X_1` shifts the prediction—giving `X_2` substantial non-zero Shapley attribution!',
    primarySourceDisproof: 'Kumar et al. (ICML 2020); Janzing et al. (AISTATS 2020).',
    quickDiagnosticTest: 'Compute conditional Shapley on `f(x_1, x_2) = x_1` when `x_1 = x_2`: both receive 50% credit!',
    argueToExposeIt: 'Use that tiny 2-variable example `f(x_1, x_2) = x_1` with `x_1 = x_2` to stun any conditional-SHAP purist.',
  },
  {
    id: 'dist-tcav-discovers-unknown-biases',
    trapName: 'TCAV Automatically Discovers Hidden Unknown Spurious Concepts Without Human Labels',
    subfield: 'xai-taxonomy-posthoc',
    severity: 'Classic',
    confusedPair: 'Supervised Concept Sensitivity Testing (TCAV) vs. Unsupervised Dictionary Learning (SAEs)',
    whySmartLearnersFallForIt:
      'TCAV extracts "concepts," which sounds like unsupervised discovery.',
    exactDistinction:
      'TCAV requires users to pre-specify a concept hypothesis and supply curated positive/negative concept image sets—so it misses unanticipated spurious shortcuts that no researcher thought to test (unless paired with unsupervised clustering/SAEs).',
    primarySourceDisproof: 'Been Kim et al. (ICML 2018), §2–§3.',
    quickDiagnosticTest: 'Ask: Where do the positive examples defining a Concept Activation Vector come from?',
    argueToExposeIt: 'Contrast top-down *hypothesis testing* (TCAV) with bottom-up *feature decomposition* (ACE / SAEs).',
  },
  {
    id: 'dist-doshi-functional-proves-human',
    trapName: 'High Functionally-Grounded Sparsity/Deletion Scores Guarantee Human Comprehension',
    subfield: 'xai-taxonomy-posthoc',
    severity: 'Classic',
    confusedPair: 'Automated Formal Proxies vs. Human-/Application-Grounded Performance',
    whySmartLearnersFallForIt:
      'Shorter rules and steeper deletion curves feel intuitively "clearer."',
    exactDistinction:
      'Doshi-Velez & Kim (2017) warn that mathematical proxies are valid only insofar as empirical cognitive and domain trials confirm they actually improve human task accuracy—something Kaur et al. (2020) proved fails even for SHAP and GAMs.',
    primarySourceDisproof: 'Doshi-Velez & Kim (2017); Kaur et al. (CHI 2020).',
    quickDiagnosticTest: 'Check whether the evaluation had real domain experts catch injected bugs or only ran automated Python perturbation loops.',
    argueToExposeIt: 'Demand *human+AI complementarity metrics*, not automated proxy scores alone.',
  },
  {
    id: 'dist-duran-reliabilism-means-no-validation',
    trapName: 'Computational Reliabilism Justifies Blind Trust in Any High-Accuracy Proprietary Model',
    subfield: 'xai-epistemology-pragmatics',
    severity: 'Subtle',
    confusedPair: 'Externalist Process Reliabilism Backed by Strict V&V Indicators vs. Unverified Black-Box Hype',
    whySmartLearnersFallForIt:
      'Hearing "we don\'t need internal step-by-step transparency" sounds permissive.',
    exactDistinction:
      'Durán & Formanek (2018) require rigorous multi-layered *reliability indicators* (verification, external multi-site validation, robustness checks, theoretical coherence)—explicitly barring blind faith in unvalidated proprietary accuracy claims.',
    primarySourceDisproof: 'Durán & Formanek (Synthese 2018); Durán & Jongsma (JME 2021).',
    quickDiagnosticTest: 'Ask: Does the vendor disclose subgroup calibration, external site validation, and failure bounds?',
    argueToExposeIt: 'CR replaces *step-by-step code tracing* with *strict external validation*, never with blind trust.',
  },
  {
    id: 'dist-miller-probabilistic-best',
    trapName: 'Listing Exact Posterior Probabilities Satisfies Everyday Human Explanation Needs',
    subfield: 'xai-epistemology-pragmatics',
    severity: 'Classic',
    confusedPair: 'Statistical Correlation / Base-Rate Output vs. Contrastive Causal Selection',
    whySmartLearnersFallForIt:
      'Bayesian probabilities feel mathematically rigorous and honest.',
    exactDistinction:
      'Tim Miller (2019) proves people systematically treat bare statistical probabilities as unsatisfying unless tied to *contrastive causal difference-makers* answering why Fact P occurred rather than Foil Q.',
    primarySourceDisproof: 'Tim Miller, "Explanation in Artificial Intelligence" (AIJ 2019), §2.4.',
    quickDiagnosticTest: 'Compare "83% of similar applicants default" with "Your utilization is 78%, whereas approved peers sit below 30%."',
    argueToExposeIt: 'Probabilities quantify *uncertainty*, while causal difference-makers provide *explanation*.',
  },
  {
    id: 'dist-lombrozo-simple-means-accurate',
    trapName: 'Humans Prefer Simpler Explanations Strictly Because Simpler Explanations Are Always More Faithful',
    subfield: 'xai-epistemology-pragmatics',
    severity: 'Subtle',
    confusedPair: 'Cognitive Simplicity Heuristic (Belief Bias) vs. Objective Ground-Truth Probability',
    whySmartLearnersFallForIt:
      'Occam\'s razor is genuinely a useful scientific heuristic in many domains.',
    exactDistinction:
      'Lombrozo (2007) demonstrated experimentally that people assign inflated probability to single-cause explanations *even when explicit base rates make a two-cause conjunction far more probable*—creating systematic vulnerability to oversimplified XAI.',
    primarySourceDisproof: 'Tania Lombrozo, "Simplicity and Probability in Causal Explanation" (2007).',
    quickDiagnosticTest: 'Ask: What happened in Lombrozo\'s vignettes when a two-disease explanation had higher base-rate odds than one disease?',
    argueToExposeIt: 'Separate *pragmatic cognitive preference* from *probabilistic or mechanistic accuracy*.',
  },
  {
    id: 'dist-zerilli-bans-ai-audits',
    trapName: 'Zerilli et al. Argue Algorithms Should Never Be Audited More Closely Than Human Clerks',
    subfield: 'xai-epistemology-pragmatics',
    severity: 'Subtle',
    confusedPair: 'Rejecting Impossible Weight-Introspection Double Standards vs. Rejecting Systemic Functional Audits',
    whySmartLearnersFallForIt:
      'Criticizing double standards sounds like defending deregulation.',
    exactDistinction:
      'Zerilli et al. (2019) oppose holding AI to *unreachable Cartesian internal introspection* while waving through human "gut" excuses; they endorse practical functional consistency, outcome auditing, and reasonable reason-giving across *both* humans and algorithms.',
    primarySourceDisproof: 'Zerilli, Knott, Maclaurin & Gavaghan (2019), §5–§6.',
    quickDiagnosticTest: 'Distinguish *weight-level mechanistic introspection* from *systemic fairness/accuracy auditing*.',
    argueToExposeIt: 'Pair Zerilli\'s parity critique with systemic scale-risk audits for centralized models.',
  },
  {
    id: 'dist-erasmus-says-xai-proves-causation',
    trapName: 'Erasmus, Brunet & Fisher Claim Post-Hoc Surrogates Discover Real-World Natural Causation',
    subfield: 'xai-epistemology-pragmatics',
    severity: 'Subtle',
    confusedPair: 'Explaining the *Algorithmic Model* vs. Explaining *External Nature*',
    whySmartLearnersFallForIt:
      'They defend XAI as providing genuine explanations against skeptics.',
    exactDistinction:
      'Erasmus et al. (2021) carefully distinguish *explaining how the model maps inputs to outputs* from explaining *external causal reality*—supporting legitimate model-level interpretation/explanation without claiming surrogates bypass Sullivan\'s empirical world-validation.',
    primarySourceDisproof: 'Erasmus, Brunet & Fisher (Philosophy & Technology 2021).',
    quickDiagnosticTest: 'Check what the *explanandum* is: `f(x)` behavior vs. real-world biological cause.',
    argueToExposeIt: 'Model-level fidelity and world-level causality remain distinct layers.',
  },
  {
    id: 'dist-rashomon-proves-all-explanations-match',
    trapName: 'Models in the Same Rashomon Set Share Identical Feature Importances and Predictions',
    subfield: 'xai-critiques-governance',
    severity: 'Lethal',
    confusedPair: 'Near-Equal Aggregate Empirical Loss vs. Identical Internal Logic / Individual Classifications',
    whySmartLearnersFallForIt:
      'Students assume "two models with 87% accuracy on the same data learned roughly the same rule."',
    exactDistinction:
      'The entire philosophical bite of Rashomon sets (Fisher–Rudin–Dominici 2019; Marx et al. 2020) is that equally accurate models can rely on *wildly divergent features* and give *conflicting individual predictions* (*predictive multiplicity*).',
    primarySourceDisproof: 'Fisher, Rudin & Dominici (JMLR 2019); Marx, Calmon & Ustun (ICML 2020).',
    quickDiagnosticTest: 'Ask: Why did Fisher et al. invent Model Class Reliance across the Rashomon set instead of checking one model\'s permutation importance?',
    argueToExposeIt: 'Equal aggregate accuracy masks sharp individual churn and feature substitution.',
  },
  {
    id: 'dist-gdpr-explicit-art22-explanation',
    trapName: 'GDPR Article 22 Explicitly Contains the Phrase "Right to an Explanation"',
    subfield: 'xai-critiques-governance',
    severity: 'Classic',
    confusedPair: 'Binding Articles 13–15 & 22 Text vs. Non-Binding Recital 71 Text',
    whySmartLearnersFallForIt:
      'Almost every blog post summarizes GDPR as "the right to explanation law."',
    exactDistinction:
      'Wachter, Mittelstadt & Floridi (2017) famously proved that the explicit words "to obtain an explanation" appear *only in non-binding Recital 71*, whereas binding Art. 22 guarantees rights to human intervention and *to contest* (with Arts. 13–15 guaranteeing "meaningful information about the logic involved").',
    primarySourceDisproof: 'Wachter, Mittelstadt & Floridi (IDPL 2017); GDPR Regulation (EU) 2016/679, Art. 22 vs. Recital 71.',
    quickDiagnosticTest: 'Search the binding statutory text of GDPR Art. 22 for the word "explanation"—it isn\'t there (unlike EU AI Act Art. 86)!',
    argueToExposeIt: 'Contrast GDPR\'s *interpretive debate* (Recital 71 vs. Arts. 13–15/22) with the EU AI Act\'s *explicit statutory Art. 86* right.',
  },
  {
    id: 'dist-kaur-experts-immune-to-placebos',
    trapName: 'Trained Data Scientists Are Immune to Explanatory Placebos Because They Read SHAP Math',
    subfield: 'xai-critiques-governance',
    severity: 'Classic',
    confusedPair: 'Technical Literacy vs. Empirical Over-Trust in Visual XAI',
    whySmartLearnersFallForIt:
      'It seems obvious that laypeople get fooled while ML engineers spot bad charts.',
    exactDistinction:
      'Kaur et al. (CHI 2020) proved empirically that *experienced data scientists* exhibit severe over-trust and superficial inspection when viewing SHAP and GAM visualizations—failing to catch planted data bugs due to visual fluency heuristics.',
    primarySourceDisproof: 'Harmanpreet Kaur et al. (CHI 2020), §4–§5.',
    quickDiagnosticTest: 'Ask: Who were the study participants in Kaur et al. (2020)? Practicing ML/data scientists!',
    argueToExposeIt: 'Replace naive "expert intuition" assumptions with *cognitive forcing functions* and adversarial bug checks.',
  },
  {
    id: 'dist-llm-cot-is-introspective-audit',
    trapName: 'An LLM\'s Self-Explanation ("I Evaluated Qualifications Fairly") Is Direct Telemetry of Its Weights',
    subfield: 'xai-critiques-governance',
    severity: 'Lethal',
    confusedPair: 'Autoregressive Next-Token Rationalization vs. Causal Mechanistic Telemetry',
    whySmartLearnersFallForIt:
      'First-person prose ("I weighed experience over age") mimics honest human testimony seamlessly.',
    exactDistinction:
      'Autoregressive LLMs lack privileged introspective access to their own hidden activations; self-explanations are generated by the same next-token policy shaped by RLHF helpfulness priors and can omit hidden biases (Turpin et al.) or diverge from perturbation sensitivity (Agarwal et al.).',
    primarySourceDisproof: 'Turpin et al. (NeurIPS 2023); Agarwal, Tanneru & Lakkaraju (2024).',
    quickDiagnosticTest: 'Inject a subtle demographic name swap or biasing cue and see whether the LLM admits using it in its self-explanation.',
    argueToExposeIt: 'Demand *counterfactual input testing* and *white-box activation checks* rather than taking the model\'s word for its own motives.',
  },
];
