import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Amir-Hossein Karimi, Bernhard Schölkopf & Isabel Valera, "Algorithmic Recourse: From Counterfactual Explanations to Interventions" (FAccT 2021)',
  'Berk Ustun, Alexander Spangher & Yang Liu, "Actionable Recourse in Linear Classification" (ACM FAT 2019)',
  'Been Kim, Martin Wattenberg, Justin Gilmer, Carrie Cai, James Wexler, Fernanda Viégas & Rory Sayres, "Interpretability Beyond Feature Attribution: Quantitative Testing with Concept Activation Vectors (TCAV)" (ICML 2018)',
  'Dominik Janzing, Lenon Minorics & Patrick Blöbaum, "Feature Relevance Quantification in Explainable AI: A Causal Problem" (AISTATS 2020)',
  'Juan M. Durán & Nico Formanek, "Grounds for Trust: Essential Epistemic Opacity and Computational Reliabilism" (Synthese 2018); Durán & Karin R. Jongsma (JME 2021)',
  'Adrian Erasmus, Tyler D. P. Brunet & E. Fisher, "What Is Interpretability?" (Philosophy & Technology 2021)',
  'John Zerilli, Alistair Knott, James Maclaurin & Colin Gavaghan, "Transparency in Algorithmic and Human Decision-Making: Is There a Double Standard?" (Minds and Machines 2019)',
  'Harmanpreet Kaur, Harsha Nori, Samuel Jenkins, Rich Caruana, Hanna Wallach & Jennifer Wortman Vaughan, "Interpreting Interpretability: Understanding Data Scientists\' Use of Interpretability Tools for Machine Learning" (CHI 2020)',
  'Ulrich Aïvodji, Hiromi Arai, Olivier Fortineau, Sébastien Gambs, Satoshi Hara & Alain Tapp, "Fairwashing: The Risk of Rationalization" (ICML 2019)',
  'Charles Marx, Flavio Calmon & Berk Ustun, "Predictive Multiplicity in Classification" (ICML 2020); Lesia Semenova, Cynthia Rudin & Ronald Parr (KDD 2022)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'xai-taxonomy-posthoc',
    name: 'Intrinsic Intelligibility, Post-Hoc XAI & Representational Fidelity',
    summary:
      'Maps the conceptual architecture and technical fault lines of Explainable AI: Zachary Lipton\'s fracture of "interpretability" into simulatability, decomposability, and algorithmic transparency; Doshi-Velez & Kim\'s three-tier evaluation hierarchy; local vs. global post-hoc surrogates (LIME); game-theoretic Shapley attributions (SHAP) and Kumar et al.\'s marginal vs. conditional manifold dilemma; Sundararajan et al.\'s Integrated Gradients and Adebayo et al.\'s randomization sanity checks; Wachter counterfactuals vs. Karimi/Ustun causal algorithmic recourse; and concept-based TCAV versus white-box mechanistic circuits and SAEs.',
    coreTension:
      'Post-Hoc Convenience vs. Causal & Representational Fidelity: Can auxiliary post-hoc approximations (LIME, SHAP, saliency maps, counterfactuals) reliably reveal why an opaque model acted without hallucinating off-manifold artifacts, failing randomization checks, or offering impossible recourse?',
    whyOftenOverlooked:
      'Practitioners routinely deploy off-the-shelf SHAP bar charts and saliency heatmaps as turnkey "truth meters," overlooking baseline sensitivity, perturbation instability, correlated-proxy leakage, and the gulf between feature-space counterfactuals and feasible causal interventions.',
    researchFrontierAndGaps:
      '2024–2026 research bridges post-hoc concept probing with mechanistic interpretability (Sparse Autoencoders, cross-layer transcoders, attribution graphs) and tests whether causal Shapley / SCM recourse pipelines remain robust when the underlying causal graph is only partially identifiable.',
  },
  {
    id: 'xai-epistemology-pragmatics',
    name: 'XAI Epistemology, Link Uncertainty & Pragmatic Understanding',
    summary:
      'Brings philosophy of science and social epistemology into AI explainability: Andrés Páez\'s pragmatic turn toward idealized understanding (via Catherine Elgin\'s "true enough" models and Henk de Regt\'s contextual intelligibility); Emily Sullivan\'s crucial separation of internal implementation opacity from external empirical link uncertainty; Kathleen Creel\'s tripartite functional, structural, and run transparency; Juan Durán & Nico Formanek\'s computational reliabilism; Tim Miller\'s contrastive, selective, social, non-probabilistic explanation framework; Tania Lombrozo\'s cognitive simplicity-breadth trade-offs; Erasmus–Brunet–Fisher\'s formal defense of algorithmic explanation; and Zerilli et al.\'s human–AI double-standards critique.',
    coreTension:
      'Idealized Pragmatic Intelligibility vs. External Causal Grounding: How can simplified, human-tailored explanations yield genuine scientific understanding and justified clinical/social reliance despite Humphreysian essential opacity—without degenerating into seductive cognitive illusions?',
    whyOftenOverlooked:
      'Engineering XAI treats explanation as a static math readout from model weights, missing that understanding requires *external causal links* to the world (Sullivan), *contrastive foils* ("Why P rather than Q?", Miller), and institutional parity with flawed human introspection (Zerilli).',
    researchFrontierAndGaps:
      'Active 2024–2026 scholarship formalizes *epistemic felicity bounds* for idealized LLM/ML explanations, integrates computational reliabilism with subgroup calibration audits in medicine, and studies how conversational AI mimics Miller\'s social style while hiding unfaithful computations.',
  },
  {
    id: 'xai-critiques-governance',
    name: 'Critiques of XAI, Illusion of Explanation & Governance',
    summary:
      'Confronts the decisive ethical, empirical, and legal critiques of black-box explainability: Cynthia Rudin\'s mandate to abandon post-hoc black-box explanations in high-stakes tabular domains in favor of inherently interpretable models (GAMs, RiskSLIM, optimal sparse trees, ProtoPNet) inside rich Rashomon sets; David Watson & Luciano Floridi\'s formal Explanation Game precision–generality–simplicity trilemma; Mittelstadt, Russell & Wachter\'s gap between scientific approximations and everyday normative justifications; Ghassemi, Oakden-Rayner & Beam\'s critique of medical saliency; Slack et al. and Aïvodji et al. on adversarial/structural fairwashing; Kaur et al. on explanatory placebos and automation bias; predictive multiplicity across Rashomon sets; GDPR Art. 22 vs. EU AI Act Art. 86 contestability; and mechanistic audits of frontier LLM self-explanations.',
    coreTension:
      'Explanatory Theater vs. Genuine Contestability & Intrinsic Accountability: When post-hoc explanations serve as fairwashing shields and psychological placebos that deepen automation bias, how do law, clinical validation, and intrinsic model design restore real human contestation and safety?',
    whyOftenOverlooked:
      'Policy checklists celebrate "an explanation was shown to the user" as compliance, ignoring that bad post-hoc explanations actively worsen human error-catching (Kaur, Ghassemi) and let discriminatory models hide behind OOD perturbations or Rashomon slack (Slack, Aïvodji).',
    researchFrontierAndGaps:
      '2024–2026 governance operationalizes EU AI Act Art. 13/14/86 contestability standards, audits *predictive multiplicity* (arbitrary recourse across equally accurate Rashomon models), and tests whether white-box activation monitoring can audit frontier LLM self-explanations without falling into evaluation-gaming.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Decomposability',
    transliteration: 'Part-by-Part Intelligible Inputs, Weights & Operations',
    tradition: 'XAI Foundations (Lipton 2018)',
    meaning:
      'A transparency property satisfied when every input feature, learned parameter, and intermediate calculation step admits an intuitive domain interpretation (failing whenever inputs are opaque PCA vectors or deep embeddings).',
    source: 'Zachary C. Lipton, "The Mythos of Model Interpretability" (2018)',
    contrastTerm: 'Simulatability',
    teachingCue: 'A tiny 3-split tree on `PC_7 > 0.2` is simulatable yet non-decomposable.',
  },
  {
    term: 'Algorithmic Transparency',
    transliteration: 'Formal Knowledge of Learning & Convergence Mechanics',
    tradition: 'XAI Foundations (Lipton 2018)',
    meaning:
      'Understanding the shape, uniqueness, and convergence guarantees of the training/optimization algorithm (e.g., convex OLS or linear SVMs) as opposed to stochastic non-convex deep-net landscapes.',
    source: 'Zachary C. Lipton, "The Mythos of Model Interpretability" (2018)',
    contrastTerm: 'Post-Hoc Explanation',
    teachingCue: 'Knowing convex OLS converges uniquely doesn\'t let a human mentally multiply 5,000 coefficients.',
  },
  {
    term: 'Local vs. Global Surrogate',
    transliteration: 'Point-Neighborhood Approximation vs. Whole-Model Mimic',
    tradition: 'Post-Hoc XAI (Ribeiro et al. 2016)',
    meaning:
      'A local surrogate approximates a black box f inside a narrow neighborhood around one point x (e.g., LIME), whereas a global surrogate fits one readable tree or linear model to mimic f across the entire input distribution.',
    source: 'Ribeiro, Singh & Guestrin (KDD 2016)',
    contrastTerm: 'Ante-Hoc Intrinsic Model',
    teachingCue: 'Local surrogates trade global coverage for tighter fit near x; global surrogates summarize broad rules at steep fidelity cost.',
  },
  {
    term: 'Completeness Axiom (IG)',
    transliteration: 'Path Integral Conservation: Sum(IG_i) = f(x) - f(x_baseline)',
    tradition: 'Axiomatic Attribution (Sundararajan et al. 2017)',
    meaning:
      'The property of Integrated Gradients ensuring that individual feature attributions along the straight-line path from baseline x\' to input x sum exactly to the prediction difference f(x) - f(x\').',
    source: 'Sundararajan, Taly & Yan, "Axiomatic Attribution for Deep Networks" (ICML 2017)',
    contrastTerm: 'Raw Unnormalized Saliency Gradient',
    teachingCue: 'Equivalent in spirit to Shapley Efficiency, anchored to a chosen baseline input x\'.',
  },
  {
    term: 'Implementation Invariance',
    transliteration: 'Functional Equivalence Implies Identical Attributions',
    tradition: 'Axiomatic Attribution (Sundararajan et al. 2017)',
    meaning:
      'An attribution axiom requiring two neural networks that compute the exact same input-output function across all inputs to receive identical feature attributions, regardless of internal layer refactoring.',
    source: 'Sundararajan, Taly & Yan (ICML 2017)',
    contrastTerm: 'Architectural Heuristic Sensitivity (DeepLIFT / LRP)',
    teachingCue: 'Standard DeepLIFT and LRP can violate implementation invariance across algebraically rewritten networks; IG preserves it.',
  },
  {
    term: 'Sanity Check (Saliency Randomization)',
    transliteration: 'Sensitivity to Learned Weights & Training Labels',
    tradition: 'Empirical XAI Auditing (Adebayo et al. 2018)',
    meaning:
      'An empirical falsification test measuring whether an explanation map changes substantially when model parameters are sequentially randomized or training labels are shuffled; invariant maps are exposed as input-edge filters rather than model explanations.',
    source: 'Julius Adebayo et al., "Sanity Checks for Saliency Maps" (NeurIPS 2018)',
    contrastTerm: 'Visual Plausibility / Confirmation Bias',
    teachingCue: 'Always randomize top-layer weights first: if the saliency picture stays pretty, throw the method out!',
  },
  {
    term: 'TCAV (Concept Activation Vector)',
    transliteration: 'Directional Derivative Sensitivity to Human Concept Subspaces',
    tradition: 'Concept-Based Interpretability (Kim et al. 2018)',
    meaning:
      'A linear normal vector orthogonal to the decision hyperplane separating positive concept examples from random negatives inside an intermediate layer, used via directional derivatives to test how strongly a high-level concept influences a class prediction.',
    source: 'Been Kim et al. (ICML 2018)',
    contrastTerm: 'Pixel-Level Saliency Heatmap',
    teachingCue: 'Asks "Did *stripedness* raise zebra probability?" rather than "Which 14 pixels had big gradients?"',
  },
  {
    term: 'Counterfactual Explanation',
    transliteration: 'Minimal Feature Shift Flipping Outcome f(x\')',
    tradition: 'Contrastive XAI (Wachter et al. 2017)',
    meaning:
      'An explanation stating the smallest perturbation to an input instance x that would alter the model\'s classification ("Had your income been 7,000 higher, the loan would be approved").',
    source: 'Wachter, Mittelstadt & Russell (Harvard JOLT 2017)',
    contrastTerm: 'Causal Algorithmic Recourse (Karimi et al.)',
    teachingCue: 'Minimal Euclidean distance in feature space ignores causal downstream consequences and immutability.',
  },
  {
    term: 'Functional / Structural / Run Transparency',
    transliteration: 'Creel\'s Tripartite Computational Transparency',
    tradition: 'Philosophy of Computational Science (Kathleen Creel)',
    meaning:
      'Three distinct epistemic levels of complex software systems: knowledge of the abstract algorithm (functional), of how code and weights realize it (structural), and of the concrete execution trace, seeds, and data state on a given run (run).',
    source: 'Kathleen A. Creel, "Transparency in Complex Computational Systems" (2020)',
    contrastTerm: 'Monolithic Black-Box / Open-Source Binary',
    teachingCue: 'Publishing code gives structural hints while withholding proprietary training runs and execution logs.',
  },
  {
    term: 'Computational Reliabilism (CR)',
    transliteration: 'Externalist Justification via Verification & Calibration Indicators',
    tradition: 'Philosophy of Simulation & Medical AI (Durán & Formanek)',
    meaning:
      'An epistemic framework grounding justified belief in outputs of opaque computational systems through robust reliability indicators (verification, external validation, domain coherence, calibration) rather than step-by-step human surveyability.',
    source: 'Juan M. Durán & Nico Formanek (Synthese 2018)',
    contrastTerm: 'Cartesian Internalist Transparency',
    teachingCue: 'Extends Alvin Goldman\'s process reliabilism into Humphreysian opaque AI.',
  },
  {
    term: 'Felicitous Falsehood ("True Enough")',
    transliteration: 'Epistemically Productive Idealization',
    tradition: 'Philosophy of Science (Elgin; Páez)',
    meaning:
      'A simplified model or post-hoc abstraction that is strictly false if read literally yet exemplifies genuine structural dependencies accurately enough to yield real understanding and successful practice.',
    source: 'Catherine Elgin (2017); Andrés Páez (2019)',
    contrastTerm: 'Deceptive Explanatory Placebo',
    teachingCue: 'Like a London Tube map: geometrically distorted, operationally illuminating.',
  },
  {
    term: 'Contrastive Foil',
    transliteration: 'Implicit Alternative Q in "Why Fact P Rather Than Foil Q?"',
    tradition: 'Erotetic Philosophy of Explanation (van Fraassen; Miller)',
    meaning:
      'The counterfactual reference scenario against which an actual outcome P is explained—determining which causal differences are selected as relevant.',
    source: 'Bas van Fraassen (1980); Tim Miller (2019)',
    contrastTerm: 'Unfocused Exhaustive Feature Dump',
    teachingCue: 'Change the foil Q and the best explanation for the exact same fact P changes immediately.',
  },
  {
    term: 'Explanatory Breadth vs. Simplicity',
    transliteration: 'Number of Effects Covered vs. Fewness of Root Causes',
    tradition: 'Cognitive Science of Explanation (Tania Lombrozo)',
    meaning:
      'Two competing cognitive virtues governing how humans judge explanations: simplicity favors invoking minimal root causes, while breadth favors accounting for wider empirical patterns; humans frequently over-weight simplicity as a proxy for truth.',
    source: 'Tania Lombrozo (Cognitive Psychology 2007)',
    contrastTerm: 'Bayesian Base-Rate Calibration',
    teachingCue: 'Explains why humans prefer neat single-cause XAI stories even when reality is multi-causal.',
  },
  {
    term: 'Double-Standards Critique (Human vs. AI)',
    transliteration: 'Asymmetric Transparency Demands Across Clerks & Code',
    tradition: 'AI Ethics & Philosophy of Mind (Zerilli et al.)',
    meaning:
      'The argument that demanding flawless step-by-step introspection from algorithms while accepting demonstrably confabulated post-hoc human reasons creates an inconsistent epistemic double standard.',
    source: 'Zerilli, Knott, Maclaurin & Gavaghan (Minds and Machines 2019)',
    contrastTerm: 'Systemic Scale / Monoculture Audit Standard',
    teachingCue: 'Balance Zerilli\'s parity insight against the reality that centralized algorithms scale errors across millions.',
  },
  {
    term: 'Fidelity Gap',
    transliteration: 'Divergence Between Post-Hoc Surrogate E and Black Box B',
    tradition: 'Critical XAI (Rudin 2019)',
    meaning:
      'The unavoidable margin of error where a simplified post-hoc explainer disagrees with the underlying black-box model—typically concentrating around high-stakes nonlinear decision boundaries.',
    source: 'Cynthia Rudin, "Stop Explaining Black Box Machine Learning Models" (2019)',
    contrastTerm: 'Exact Intrinsic Equivalence',
    teachingCue: 'Even 95% surrogate fidelity means 1 in 20 explanations misrepresents the actual model decision.',
  },
  {
    term: 'Rashomon Set',
    transliteration: 'Set of Near-Optimal Models Achieving Similar Loss on One Dataset',
    tradition: 'Statistical Learning & Interpretable ML (Breiman 2001; Rudin et al.)',
    meaning:
      'The collection of distinct hypotheses within an epsilon tolerance of the minimum empirical loss—often containing simple, intrinsically interpretable models alongside complex black boxes.',
    source: 'Leo Breiman (2001); Semenova, Rudin & Parr (KDD 2022)',
    contrastTerm: 'Unique Optimal Model Assumption',
    teachingCue: 'Rich Rashomon sets defeat the "black boxes are strictly needed for accuracy" excuse—while creating *predictive multiplicity*!',
  },
  {
    term: 'Predictive Multiplicity',
    transliteration: 'Conflicting Individual Predictions Across Equally Accurate Models',
    tradition: 'Algorithmic Fairness & Epistemology (Marx, Calmon & Ustun 2020)',
    meaning:
      'The phenomenon whereby equally accurate models inside the Rashomon set assign opposite classifications or incompatible recourse paths to the same individual, creating procedural arbitrariness.',
    source: 'Marx, Calmon & Ustun (ICML 2020); Black, Raghavan & Barocas (FAccT 2022)',
    contrastTerm: 'Individual Procedural Consistency',
    teachingCue: 'Even a 100% transparent model raises fairness questions if an equally accurate transparent twin would have approved you.',
  },
  {
    term: 'Explanation Game',
    transliteration: 'Formal Explainer–Explainee Counterfactual Protocol',
    tradition: 'Formal Epistemology of XAI (Watson & Floridi 2021)',
    meaning:
      'A game-theoretic formalization evaluating interactive explanations via the trilemma of *precision* (local fidelity), *generality* (coverage), and *simplicity* relative to an agreed hypothesis space.',
    source: 'David S. Watson & Luciano Floridi (Synthese 2021)',
    contrastTerm: 'Informal Heuristic Visualization',
    teachingCue: 'Proves mathematically why simple universal rules cannot have 100% precision on complex black boxes.',
  },
  {
    term: 'Automation Bias',
    transliteration: 'Deferring Uncritically to Erroneous Algorithmic Advice',
    tradition: 'Human Factors & Critical XAI (Kaur et al.; Ghassemi et al.)',
    meaning:
      'The cognitive tendency of human operators—including doctors and data scientists—to rubber-stamp incorrect AI predictions, frequently *amplified* rather than cured by persuasive post-hoc explanations.',
    source: 'Harmanpreet Kaur et al. (CHI 2020); Ghassemi et al. (Lancet Digital Health 2021)',
    contrastTerm: 'Calibrated Human–AI Complementarity',
    teachingCue: 'Good XAI improves *when humans override wrong AI*; placebos make humans override *less*.',
  },
  {
    term: 'Contestability',
    transliteration: 'Actionable Institutional & Interactive Right to Challenge AI',
    tradition: 'AI Law & Socio-Technical Governance (Kluttz, Mulligan; EU AI Act)',
    meaning:
      'Designing automated decision pipelines with interactive inquiry, factual error correction, meaningful explanation, and accessible human appeal mechanisms rather than passive one-way disclosures.',
    source: 'Kluttz, Kohli & Mulligan (2020); GDPR Art. 22; EU AI Act Art. 86',
    contrastTerm: 'Passive Ex-Ante Privacy Notice',
    teachingCue: 'Explanation without a channel to challenge wrong data or unfair rules is theater, not justice.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // =========================================================================
  // SUBFIELD 1: xai-taxonomy-posthoc (8 added concepts -> 12 total)
  // =========================================================================
  {
    id: 'local-vs-global-posthoc-scope',
    name: 'Local Instance Attributions vs. Global Surrogates & Partial Dependence',
    tier: 'Basic',
    subfield: 'xai-taxonomy-posthoc',
    plainEnglishIntro:
      'Start Here: Asking "How does this credit AI work?" is totally different from asking "Why did it reject *Maria* today?" Global explainers sketch the whole forest; local explainers zoom into one single tree branch around Maria.',
    definition:
      'The fundamental scope distinction in post-hoc XAI between *local* methods (explaining an individual prediction f(x) via local surrogates, feature attributions, or counterfactuals) and *global* methods (summarizing overall model behavior via Partial Dependence Plots, Accumulated Local Effects, permutation importance, or global surrogate trees).',
    intuitiveAnalogy:
      'A national climate map (global) tells you average winter patterns across a continent, while a local weather radar (local) explains why hail hit your exact street at 4:15 PM.',
    mechanism:
      'Global tools aggregate model sensitivity over the whole data distribution—often obscuring localized interaction inversions (Simpson\'s paradox effects where a feature helps Group A yet hurts Group B). Local tools preserve point-level nuance around x at the cost of failing to generalize beyond x\'s tiny neighborhood.',
    nuanceAndEdgeCases:
      'Naive Partial Dependence Plots (PDPs) average over *independent marginal* grid values and suffer the exact same off-manifold artifact as marginal SHAP when features correlate; *Accumulated Local Effects (ALE)* fix this by integrating conditional local differences across narrow intervals.',
    argueAndTeachPlaybook:
      'Match scope to question: use *local* counterfactuals/attributions for individual recourse and *global* diagnostics (plus subgroup disaggregation) for systemic disparate impact.',
    researchFrontierGap:
      'Bridging local-to-global consistency (aggregating local attributions into certified global subpopulation audits without losing minority edge-case anomalies).',
    linkedConceptIds: ['lime-local-surrogate-instability', 'shap-axioms-vs-manifold-flaws', 'lipton-mythos-interpretability'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-methods-realism'],
    primarySource: 'Christoph Molnar, Interpretable Machine Learning (2022); Daniel Apley & Jingyu Zhu (JRSS-B 2020 — ALE)',
    recallAnchor: 'Global summarizes the whole model (risking subgroup averaging); Local explains one instance (risking narrow instability).',
  },
  {
    id: 'integrated-gradients-completeness-invariance',
    name: 'Integrated Gradients: Completeness, Implementation Invariance & Baselines',
    tier: 'Intermediate',
    subfield: 'xai-taxonomy-posthoc',
    plainEnglishIntro:
      'Start Here: If you only look at a neural net\'s slope (gradient) right at your final image, the slope often flattens out near 0 even on super-important pixels! Integrated Gradients walks smoothly in a straight line from a blank starting image up to your real image and adds up every slope along the path.',
    definition:
      'Sundararajan, Taly, and Yan\'s (2017) path-integral attribution method computing (x_i - x\'_i) × integral_0^1 (partial f(x\' + alpha(x - x\')) / partial x_i) d_alpha, uniquely derived from axioms including *Completeness*, *Implementation Invariance*, *Sensitivity*, and *Linearity*.',
    intuitiveAnalogy:
      'Instead of checking how steep a mountain trail is only at the summit (where it flattens out), you add up the elevation gain across every step from base camp x\' to the peak x so the gains equal total height climbed.',
    mechanism:
      'Raw input gradients saturate inside flat ReLU/sigmoid regimes (giving zero importance to saturated features). Integrating along the straight line from baseline x\' to x captures earlier gradient contributions across unsaturated regions, guaranteeing attributions sum exactly to f(x) - f(x\') (Completeness) and match across functionally identical architectures (Implementation Invariance).',
    nuanceAndEdgeCases:
      'Two deep pitfalls persist: (1) *Baseline blindness* (any feature matching x\' receives zero attribution, e.g., black hair against a black baseline); (2) *Off-manifold straight-line paths* (linear interpolation between a blank baseline and an image passes through ghostly half-faded artifacts never seen in training).',
    argueAndTeachPlaybook:
      'Praise IG for fixing gradient saturation and preserving implementation invariance, then immediately ask: "Which baseline x\' did you pick—and do features equal to x\' vanish unfairly?"',
    researchFrontierGap:
      'Expected Gradients and BlurIG average across distributions of realistic baselines or frequency paths to avoid single-baseline blindness and straight-line off-manifold artifacts.',
    linkedConceptIds: ['adebayo-saliency-sanity-checks', 'shap-axioms-vs-manifold-flaws', 'interventional-vs-observational-shap'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'science-explanation-causation'],
    primarySource: 'Mukund Sundararajan, Ankur Taly & Qiqi Yan, "Axiomatic Attribution for Deep Networks" (ICML 2017)',
    recallAnchor: 'IG = path integral from baseline x\' to x; solves gradient saturation with Completeness + Implementation Invariance, yet inherits baseline sensitivity.',
  },
  {
    id: 'adebayo-saliency-sanity-checks',
    name: 'Adebayo et al.\'s Sanity Checks for Saliency Maps',
    tier: 'Intermediate',
    subfield: 'xai-taxonomy-posthoc',
    plainEnglishIntro:
      'Start Here: Imagine asking a psychic why an X-ray showed pneumonia, and the psychic draws the exact same glowing outline around the patient\'s ribs even when you secretly feed them random static inside the AI\'s brain. Adebayo et al. caught famous vision explainers doing exactly that!',
    definition:
      'Adebayo, Gilmer, Muelly, Goodfellow, Hardt, and Kim\'s (2018) landmark empirical falsification suite testing whether saliency methods depend on learned model parameters (*Model Parameter Randomization Test*) and training-data label structure (*Data Randomization Test*).',
    intuitiveAnalogy:
      'Testing a polygraph machine by unplugging its sensors from the suspect\'s heart—if the needle keeps sketching dramatic spikes matching the room wallpaper, it was never reading the suspect.',
    mechanism:
      'Researchers cascade weight randomization from the top classification layer downward (or train on randomly permuted ImageNet labels) and measure structural similarity (SSIM, Spearman rank correlation) between original and randomized saliency maps. Methods like Guided Backpropagation and Guided Grad-CAM stayed strikingly correlated with original maps, proving they act largely as unsupervised image edge detectors.',
    nuanceAndEdgeCases:
      'Passing Adebayo\'s randomization sanity checks (as Vanilla Gradients, Grad-CAM, and Integrated Gradients largely do) is a *necessary minimum hygiene bar*, NOT a sufficient proof of causal explanation or clinical validity (Ghassemi et al. 2021).',
    argueAndTeachPlaybook:
      'Draw the distinction clearly: Adebayo exposes *zero-model-sensitivity* failures; passing Adebayo still leaves *off-manifold*, *spatial-vs-semantic*, and *link-uncertainty* gaps open.',
    researchFrontierGap:
      'Adapting Adebayo-style randomization sanity checks to transformer attention heatmaps, multimodal VLM visual grounding maps, and automated SAE feature-labeling pipelines.',
    linkedConceptIds: ['integrated-gradients-completeness-invariance', 'ghassemi-false-hope-medical-xai', 'automation-bias-explanatory-placebos'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'science-methods-realism'],
    primarySource: 'Julius Adebayo, Justin Gilmer, Michael Muelly, Ian Goodfellow, Moritz Hardt & Been Kim (NeurIPS 2018)',
    recallAnchor: 'Adebayo Sanity Check: randomize weights/labels—if the heatmap barely changes, it\'s an edge detector, not an explanation.',
  },
  {
    id: 'counterfactual-explanations-wachter',
    name: 'Wachter, Mittelstadt & Russell Counterfactual Explanations',
    tier: 'Basic',
    subfield: 'xai-taxonomy-posthoc',
    plainEnglishIntro:
      'Start Here: Instead of handing a rejected loan applicant a scary 20-bar statistical chart, what if you just told them: "If your savings were 4,000 higher, you\'d have been approved"? Wachter et al. pioneered these "closest alternate reality" explanations.',
    definition:
      'Wachter, Mittelstadt, and Russell\'s (2017) contrastive explanation paradigm identifying minimal feature changes delta to input x producing a desired alternative prediction f(x + delta) = y\' ("nearest possible world" in feature space), designed to aid understanding and legal contestation without exposing proprietary model weights.',
    intuitiveAnalogy:
      'Standing just outside a museum velvet rope and asking the guard: "What is the shortest step I need to take to stand inside the green zone?"',
    mechanism:
      'Formulated as constrained optimization minimizing prediction loss (f(x\') - y\')^2 plus weighted L1/MAD distance d(x, x\') for sparsity and proximity. Because it evaluates only input-output queries (or input gradients), it protects trade-secret weights while producing human-intelligible contrastive statements.',
    nuanceAndEdgeCases:
      'Unconstrained Wachter counterfactuals suffer four major failures: (1) *Rashomon multiplicity* (countless equidistant counterfactuals exist—which should be shown?); (2) *Immutability violations* ("decrease age by 4 years"); (3) *Off-manifold implausibility* (impossible joint combinations); and (4) *Causal blindness* (ignoring downstream ripple effects of actions).',
    argueAndTeachPlaybook:
      'Praise Wachter et al. for aligning XAI with Miller\'s *contrastive* structure and trade-secret preservation, then immediately transition to Karimi/Ustun to show why feature distance ≠ feasible causal recourse.',
    researchFrontierGap:
      'Robust counterfactuals under *model drift* and *Rashomon multiplicity*—guaranteeing that recommended changes remain valid even if the bank updates its model weights six months later.',
    linkedConceptIds: ['algorithmic-recourse-karimi-ustun', 'contrastive-foil-selection-pragmatics', 'rashomon-predictive-multiplicity-recourse'],
    linkedSuiteIds: ['science-explanation-causation', 'ai-ethics-fairness-opacity'],
    primarySource: 'Sandra Wachter, Brent Mittelstadt & Chris Russell, "Counterfactual Explanations Without Opening the Black Box" (Harvard JOLT 2017)',
    recallAnchor: 'Wachter counterfactuals = minimal distance `x\'` flipping `f(x\')`—contrastive and IP-safe, yet blind to causality and mutability.',
  },
  {
    id: 'algorithmic-recourse-karimi-ustun',
    name: 'Karimi & Ustun Algorithmic Recourse (Actionable Causal Interventions)',
    tier: 'Advanced',
    subfield: 'xai-taxonomy-posthoc',
    plainEnglishIntro:
      'Start Here: Telling someone "change your birth year" or "raise your credit score without changing your debt" isn\'t real advice! Algorithmic recourse replaces wishful feature-tweaks with realistic, step-by-step actions an actual human can take in the causal real world.',
    definition:
      'The normative and formal causal framework developed by Ustun, Spangher & Liu (2019) and Karimi, Schölkopf & Valera (2021) recasting counterfactual explanations from minimal *feature perturbations* into minimal-cost, feasible *real-world interventions* over a Structural Causal Model (SCM) respecting mutability and downstream causal dependencies.',
    intuitiveAnalogy:
      'A fitness coach giving a realistic training plan ("run 3 miles weekly, which gradually lowers resting heart rate and weight") rather than Photoshopping your scale readout directly.',
    mechanism:
      'Ustun et al. enforce actionability constraints (immutable traits fixed, monotonic features constrained) via integer programming in linear models. Karimi et al. prove even actionability constraints fail without causality: intervening `do(X_i = a_i)` propagates through structural equations `X_j = g_j(PA_j, U_j)` to update correlated downstream features automatically—meaning true minimal-cost recourse differs systematically from nearest-point feature counterfactuals.',
    nuanceAndEdgeCases:
      'Causal recourse requires knowing (or bounding) the underlying Structural Causal Model (SCM)—which is notoriously hard to identify purely from observational tabular logs without domain assumptions or causal discovery priors.',
    argueAndTeachPlaybook:
      'Draw a two-node causal arrow `Annual Income -> Savings Balance`: show why Wachter says "raise income alone by 5k," whereas Karimi\'s `do(Income + 3k)` also naturally boosts `Savings`, lowering required effort—or reveals hidden bottlenecks.',
    researchFrontierGap:
      'Probabilistic and partial-SCM recourse under causal uncertainty, plus *collective recourse* audits testing whether recommending the same action to thousands of applicants triggers market-level equilibrium shifts.',
    linkedConceptIds: ['counterfactual-explanations-wachter', 'interventional-vs-observational-shap', 'gdpr-art22-vs-contestability'],
    linkedSuiteIds: ['science-explanation-causation', 'ai-ethics-fairness-opacity'],
    primarySource: 'Berk Ustun, Alexander Spangher & Yang Liu (ACM FAT 2019); Amir-Hossein Karimi, Bernhard Schölkopf & Isabel Valera (FAccT 2021)',
    recallAnchor: 'Counterfactual = shift coordinates in `X`; Algorithmic Recourse = feasible `do(a)` actions propagating through a causal SCM.',
  },
  {
    id: 'tcav-concept-activation-vectors',
    name: 'Testing with Concept Activation Vectors (TCAV)',
    tier: 'Intermediate',
    subfield: 'xai-taxonomy-posthoc',
    plainEnglishIntro:
      'Start Here: Doctors don\'t think in "pixel #412 brightened by 0.03"—they think in concepts like "irregular border" or "striped texture." TCAV lets humans hand the AI examples of any human concept and test mathematically whether that concept actually pushed the AI\'s prediction.',
    definition:
      'Been Kim et al.\'s (2018) concept-level interpretability framework representing a user-defined high-level concept C as a linear normal vector v_C^l (Concept Activation Vector) inside hidden layer l, then quantifying global class sensitivity via directional derivatives across test inputs.',
    intuitiveAnalogy:
      'Teaching a compass to point toward "stripes" inside a neural net\'s hidden map, then checking whether nudging an image slightly in the "stripes" direction pushes the Zebra score upward consistently.',
    mechanism:
      'Given positive examples of concept C (e.g., striped images) and random negative images, a linear classifier separates layer-l activations E_l(x). Its unit normal vector v_C^l defines the CAV. Computing the directional derivative nabla h_{l,k}(E_l(x)) · v_C^l across class-k examples gives the TCAV score (fraction of instances positively sensitive to concept C), verified against random-concept permutation baselines.',
    nuanceAndEdgeCases:
      'TCAV is limited to concepts humans *already thought to name and curate*—so it cannot automatically alert researchers to weird spurious concepts nobody guessed to test—and linear separability can falter if a concept is encoded nonlinearly or across distributed heads.',
    argueAndTeachPlaybook:
      'Position TCAV as the crucial bridge between primitive pixel saliency maps and modern linear probing / SAE feature geometry.',
    researchFrontierGap:
      'Automated Concept Extraction (ACE) and VLM-guided concept discovery extend TCAV without manual labeling, converging with unsupervised dictionary learning.',
    linkedConceptIds: ['concept-bottleneck-mechanistic-contrast', 'adebayo-saliency-sanity-checks', 'sullivan-link-uncertainty-xai'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'cogsci-architecture-concepts'],
    primarySource: 'Been Kim, Martin Wattenberg, Justin Gilmer et al. (ICML 2018)',
    recallAnchor: 'TCAV = linear concept directions (`v_C`) + directional derivatives testing whether human concepts move class logits.',
  },
  {
    id: 'concept-bottleneck-mechanistic-contrast',
    name: 'Post-Hoc XAI vs. Mechanistic Interpretability (Circuits & SAEs)',
    tier: 'Advanced',
    subfield: 'xai-taxonomy-posthoc',
    plainEnglishIntro:
      'Start Here: Classic post-hoc XAI treats the AI mostly like a mystery vending machine—poking buttons on the outside to guess what\'s inside. Mechanistic interpretability cracks open the casing to map the actual gears, circuits, and sparse concept wires running inside.',
    definition:
      'The methodological divide between *classical post-hoc feature attribution* (LIME, SHAP, input saliency, TCAV—explaining how *input variables or probed directions* correlate with outputs) and *mechanistic interpretability* (reverse-engineering internal computational sub-graphs/circuits, decomposing polysemantic superposition via Sparse Autoencoders and transcoders, and validating causal roles via activation patching).',
    intuitiveAnalogy:
      'Input-output XAI interviews a witness about which clues mattered; mechanistic interpretability scans the live synaptic wiring and flips individual neural switches to watch behavior transform.',
    mechanism:
      'Classical XAI answers "which input token/pixel mattered?"—leaving internal multi-step composition completely unmapped. Mechanistic interpretability models transformer layers via residual-stream read/write composition (induction heads, truth geometry) and trains overcomplete SAEs/transcoders to disentangle M >> N superposed features, testing causal necessity via counterfactual activation patching and feature clamping.',
    nuanceAndEdgeCases:
      'Mechanistic interpretability is *not* immune to classical XAI\'s philosophical traps: SAE latents suffer cross-seed non-uniqueness, feature absorption, and residual "dark matter" (Sharkey et al. 2025), and internal circuit maps still face *Sullivan\'s link uncertainty* regarding external world causality!',
    argueAndTeachPlaybook:
      'Show both sides: mechanistic interpretability transcends shallow input attribution, yet still needs Adebayo-style out-of-distribution checks and Sullivan-style external world validation.',
    researchFrontierGap:
      '2024–2026 attribution graphs and cross-layer transcoders aim to turn static SAE dictionaries into end-to-end causal circuit explanations for frontier reasoning models.',
    linkedConceptIds: ['tcav-concept-activation-vectors', 'sullivan-link-uncertainty-xai', 'frontier-llm-self-explanations-critique'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'neuro-reduction-mechanisms'],
    primarySource: 'Olah et al. (2020); Templeton et al. (2024); Sharkey et al., "Open Problems in Mechanistic Interpretability" (2025)',
    recallAnchor: 'Classical XAI maps *input-to-output* blame; Mechanistic Interpretability reverse-engineers *internal circuits & superposed features* via causal patching.',
  },
  {
    id: 'interventional-vs-observational-shap',
    name: 'Interventional vs. Observational Value Functions in Shapley XAI',
    tier: 'Expert',
    subfield: 'xai-taxonomy-posthoc',
    plainEnglishIntro:
      'Start Here: When SHAP pretends a feature is "missing," it has two ways to fill in the blank: guess a completely independent average (risking weird impossible humans) or guess based on correlated traits (accidentally blaming innocent bystander features). Every SHAP debate comes down to that choice!',
    definition:
      'The formal fork in Shapley attribution theory between *interventional (marginal)* value functions v_int(S) = E_{X_{S^c}}[f(x_S, X_{S^c})] (cutting feature correlations as in Pearl\'s do-calculus on model inputs) and *observational (conditional)* value functions v_obs(S) = E[f(X) | X_S = x_S] (conditioning on the empirical data distribution).',
    intuitiveAnalogy:
      'Measuring a guitar string\'s sound either by muting other strings independently (artificial in a full chord—interventional) or by guessing what chords usually co-occur (blaming the bass player when only the guitarist played—observational).',
    mechanism:
      'Interventional SHAP (Janzing et al. 2020) guarantees *Strict Model-Dummy*: any variable omitted from the model\'s mathematical code gets exactly zero attribution, even if correlated with used features—yet evaluates f on out-of-distribution combinations where behavior can be wild. Observational SHAP (Frye et al. 2020) stays strictly on the data manifold—yet assigns large blame to unused correlated proxies (e.g., race correlated with zip code).',
    nuanceAndEdgeCases:
      'Popular software defaults like standard TreeSHAP ("tree_path_dependent") approximate *conditional* expectations, whereas supplying a background dataset (`feature_perturbation="interventional"`) switches to *marginal* expectations—meaning two engineers running `shap.TreeExplainer` with default vs. background arguments get materially opposite fairness readings!',
    argueAndTeachPlaybook:
      'Teach the exact software lesson: never quote a SHAP value without declaring `interventional` vs. `conditional` (`tree_path_dependent`)—each embeds a completely different philosophy of causality and fairness.',
    researchFrontierGap:
      'Asymmetric and causal Shapley values (Heskes et al. 2020) interpolate via partial causal orderings (`do(X_S)` along known DAG edges), bridging model-centric and world-centric attributions when causal priors are credible.',
    linkedConceptIds: ['shap-axioms-vs-manifold-flaws', 'algorithmic-recourse-karimi-ustun', 'slack-fairwashing-adversarial-xai'],
    linkedSuiteIds: ['science-explanation-causation', 'ai-ethics-fairness-opacity'],
    primarySource: 'Janzing, Minorics & Blöbaum (AISTATS 2020); Kumar et al. (ICML 2020); Frye et al. (ICLR 2021)',
    recallAnchor: 'Interventional SHAP respects model code (Dummy holds) yet goes off-manifold; Observational SHAP stays on-manifold yet leaks credit to unused proxies.',
  },

  // =========================================================================
  // SUBFIELD 2: xai-epistemology-pragmatics (8 added concepts -> 12 total)
  // =========================================================================
  {
    id: 'duran-formanek-computational-reliabilism',
    name: 'Computational Reliabilism (Durán & Formanek; Durán & Jongsma)',
    tier: 'Intermediate',
    subfield: 'xai-epistemology-pragmatics',
    plainEnglishIntro:
      'Start Here: You don\'t need to inspect every transistor inside a hospital MRI scanner to be justified in trusting the scan—you trust it because calibration tests, physics checks, and clinical trials prove it works reliably. Durán and Formanek apply that same logic to opaque AI.',
    definition:
      'Juan Durán and Nico Formanek\'s (2018) externalist epistemology of computational science—extended to medical AI by Durán and Karin Jongsma (2021)—arguing that human agents gain *justified knowledge* from essentially epistemically opaque systems when reliable belief-forming processes are backed by verifiable *reliability indicators*.',
    intuitiveAnalogy:
      'Using an electronic calculator or blood-glucose meter reliably via NIST calibration and independent cross-checks without being able to trace silicon gate physics at runtime.',
    mechanism:
      'Adapting Alvin Goldman\'s process reliabilism against Humphreysian opacity, CR identifies four clusters of reliability indicators: (1) formal *verification and validation* (V&V), (2) *robustness analysis* across perturbations/subgroups, (3) coherence with *scientific background knowledge*, and (4) *institutional/expert social scrutiny*. Combined, these ground justified clinical/scientific reliance without requiring internal human surveyability.',
    nuanceAndEdgeCases:
      'Medical ethicists (Grote & Berens; London) push back on two fronts: (1) high aggregate reliability fails to signal when an *individual* patient falls into an unrepresented distribution shift; (2) patients exercising informed consent and clinicians bearing legal liability demand *reasons*, not just validation statistics.',
    argueAndTeachPlaybook:
      'Use CR to explain *how* opaque AI can be epistemically trustworthy in principle—while pairing it with Sullivan and medical ethics to show why reliability checks must be subgroup-stratified and paired with contestable oversight.',
    researchFrontierGap:
      'Adapting CR reliability indicators to self-updating foundation models and post-market clinical AI monitoring where distribution drift continually invalidates initial V&V benchmarks.',
    linkedConceptIds: ['sullivan-link-uncertainty-xai', 'humphreys-essential-opacity-xai', 'ghassemi-false-hope-medical-xai'],
    linkedSuiteIds: ['science-methods-realism', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Juan M. Durán & Nico Formanek (Synthese 2018); Juan M. Durán & Karin R. Jongsma (J. Med. Ethics 2021)',
    recallAnchor: 'Computational Reliabilism: justified trust in opaque AI flows from *external reliability indicators* (V&V, calibration, robustness), not step-by-step tracing.',
  },
  {
    id: 'lombrozo-explanatory-virtues-tradeoffs',
    name: 'Tania Lombrozo\'s Cognitive Explanatory Virtues & Simplicity Bias',
    tier: 'Intermediate',
    subfield: 'xai-epistemology-pragmatics',
    plainEnglishIntro:
      'Start Here: People naturally fall in love with simple one-cause stories—"she missed work because of traffic"—even when the real data says a rare combo of two small glitches was far more probable. Lombrozo proved how this human "simplicity bias" shapes what we mistake for truth.',
    definition:
      'Tania Lombrozo\'s (2007, 2016) empirical cognitive-science research showing that explanatory judgments are governed by structural virtues—primarily *simplicity* (fewer unexplained root causes) and *breadth/scope* (explaining more observations)—such that people routinely treat simpler explanations as *more probable* even in violation of Bayesian priors.',
    intuitiveAnalogy:
      'A detective immediately believing one tidy conspiracy theory covering two clues over two independent mundane coincidences—even when the coincidence base rate is 10 times higher.',
    mechanism:
      'In controlled vignette experiments, participants judged a single-cause disease explanation dramatically more likely than a two-disease explanation unless explicitly confronted with extreme base-rate differences (e.g., >10:1 odds). Simultaneously, when one cause covers diverse effects (*latent scope / root breadth*), simplicity and breadth reinforce perceived truth.',
    nuanceAndEdgeCases:
      'For XAI, Lombrozo\'s findings cut both ways: parsimonious 2-feature explanations boost *cognitive usability* (Miller\'s selectivity), yet simultaneously exploit *simplicity bias* to lull users into trusting distorted post-hoc stories over complex multi-factor truths.',
    argueAndTeachPlaybook:
      'Cite Lombrozo whenever a designer boasts "users rated our 2-feature LIME card super believable!"—remind them that *subjective believability tracks simplicity, not causal fidelity*.',
    researchFrontierGap:
      'Designing human-AI interfaces that preserve cognitive tractability without triggering simplicity-driven overconfidence (e.g., explicit uncertainty/multiplicity warnings).',
    linkedConceptIds: ['miller-social-contrastive-explanations', 'automation-bias-explanatory-placebos', 'watson-floridi-explanation-game'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'science-explanation-causation'],
    primarySource: 'Tania Lombrozo, "Simplicity and Probability in Causal Explanation" (Cognitive Psychology 2007)',
    recallAnchor: 'Lombrozo simplicity bias: humans treat *fewer-cause elegance* as *higher probability*—fueling seductive XAI placebos.',
  },
  {
    id: 'elgin-true-enough-xai-idealizations',
    name: 'Catherine Elgin\'s "True Enough" & Non-Factive XAI Idealizations',
    tier: 'Advanced',
    subfield: 'xai-epistemology-pragmatics',
    plainEnglishIntro:
      'Start Here: Physics textbooks pretend friction doesn\'t exist and gas molecules have zero size—both technically false, yet essential for understanding airplanes and engines! Elgin\'s philosophy shows how simplified XAI charts can be "true enough" to give real understanding.',
    definition:
      'Catherine Z. Elgin\'s (2017) non-factive epistemology of science—imported into XAI by Andrés Páez (2019)—according to which epistemic artifacts yield genuine *understanding* not by stating strictly literal truths everywhere, but through *felicitous falsehoods* (idealizations, models, caricatures) that accurately *exemplify* structural features relevant to a cognitive goal.',
    intuitiveAnalogy:
      'A caricature portrait exaggerates a politician\'s nose and posture—literally inaccurate as a photograph, yet highlighting recognizable features faster and clearer than raw pixel measurements.',
    mechanism:
      'Standard *factive* theories demand that understanding consist strictly of true beliefs. Elgin refutes factivism using canonical scientific models (ideal gas law, Hardy–Weinberg equilibrium, continuous predator-prey equations) that are strictly false yet cognitively indispensable because they *exemplify* real macro-patterns and support reliable counterfactual inferences within bounded tolerance.',
    nuanceAndEdgeCases:
      'Elgin\'s standard is *not* anything-goes relativism: an idealization is epistemically *felicitous* only if it affords epistemic access to genuine target features and respects domain boundary conditions—disqualifying misleading fairwashing surrogates or weight-insensitive saliency maps.',
    argueAndTeachPlaybook:
      'Use Elgin\'s *exemplification* test to audit any pragmatic XAI model: "Which genuine dependency of the black box or world does this simplification exemplify—and where does the idealization break down?"',
    researchFrontierGap:
      'Formally bounding error tolerances ("how false is still true enough?") for surrogate approximations in safety-critical domains like autonomous driving and clinical oncology.',
    linkedConceptIds: ['paez-pragmatic-turn-xai', 'de-regt-contextual-intelligibility-xai', 'watson-floridi-explanation-game'],
    linkedSuiteIds: ['science-methods-realism', 'science-explanation-causation'],
    primarySource: 'Catherine Z. Elgin, True Enough (MIT Press 2017); Andrés Páez (Minds and Machines 2019)',
    recallAnchor: 'Elgin\'s "True Enough": felicitous idealizations earn understanding by *exemplifying* real dependencies within clear error bounds.',
  },
  {
    id: 'erasmus-brunet-fisher-algorithmic-explanation',
    name: 'Erasmus, Brunet & Fisher on Algorithmic Explanation vs. Causal Skepticism',
    tier: 'Advanced',
    subfield: 'xai-epistemology-pragmatics',
    plainEnglishIntro:
      'Start Here: Some skeptics scoff that math models built by black-box optimization can never really *explain* anything because they aren\'t laws of physics. Erasmus, Brunet, and Fisher systematically mapped out how formal "interpretation" and genuine "explanation" actually work in ML.',
    definition:
      'Adrian Erasmus, Tyler Brunet, and E. Fisher\'s (2021) philosophical taxonomy defending machine learning XAI by cleanly separating *interpretation* (translating an abstract formalism into human-comprehensible domain concepts) from *explanation* (situating an algorithmic output within causal, deductive, mechanistic, or functional explanatory schemes at varying abstraction levels).',
    intuitiveAnalogy:
      'Translating an encrypted telegraph message into English (*interpretation*) is distinct from explaining *why the general ordered the retreat* (*explanation*)—and ML methods can legitimately contribute to both at different resolutions.',
    mechanism:
      'Responding to skeptics who claim XAI merely describes correlations rather than explaining, Erasmus et al. argue that once we specify the *explanandum* (is it *why the model f predicted y*, or *why the real-world phenomenon occurred*?) and the *abstraction level*, global/local surrogates and functional analyses satisfy established philosophical standards of mechanistic, counterfactual, and deductive-statistical explanation.',
    nuanceAndEdgeCases:
      'Crucially, separating "explaining *the algorithm*" from "explaining *nature*" aligns with Emily Sullivan\'s warning: Erasmus et al. validate XAI as genuine *model-level* explanation while leaving *world-level* causal validation to empirical domain science.',
    argueAndTeachPlaybook:
      'Always ask the Erasmus–Brunet–Fisher disambiguation question: "Are we interpreting an unfamiliar formalism, explaining the *software\'s* input-output dependence, or explaining the *external natural world*?"',
    researchFrontierGap:
      'Extending their formal interpretation-vs-explanation typology to multi-scale mechanistic interpretability (neurons -> SAE features -> circuits -> behavioral policies).',
    linkedConceptIds: ['sullivan-link-uncertainty-xai', 'paez-pragmatic-turn-xai', 'de-regt-contextual-intelligibility-xai'],
    linkedSuiteIds: ['science-explanation-causation', 'science-methods-realism'],
    primarySource: 'Adrian Erasmus, Tyler D. P. Brunet & E. Fisher, "What Is Interpretability?" (Philosophy & Technology 2021)',
    recallAnchor: 'Interpretation translates formalism into concepts; Explanation answers *why* at a specified granularity (algorithmic vs. physical).',
  },
  {
    id: 'zerilli-double-standards-critique',
    name: 'Zerilli et al.\'s Human–AI Transparency Double-Standards Critique',
    tier: 'Intermediate',
    subfield: 'xai-epistemology-pragmatics',
    plainEnglishIntro:
      'Start Here: If a human loan officer rejects you and says "I felt you seemed risky," courts usually shrug and move on—even though psychology shows humans constantly invent fake excuses for unconscious bias! Zerilli et al. ask why we demand perfection from computers while giving humans a free pass.',
    definition:
      'John Zerilli, Alistair Knott, James Maclaurin, and Colin Gavaghan\'s (2019) normative-epistemic critique arguing that public demands for exhaustive algorithmic transparency apply an unfair *double standard* compared to the opaque, post-hoc, and unverified nature of human intuitive judgment.',
    intuitiveAnalogy:
      'Requiring a commercial airliner autopilot to print out every microsecond voltage state while letting human pilots fly blindfolded on "gut feel" without black-box flight recorders.',
    mechanism:
      'Drawing on Nisbett & Wilson (1977) and dual-process cognitive psychology, Zerilli et al. show human reason-giving ("telling more than we can know") is routinely *post-hoc rationalization* opaque even to the speaker. If we accept intentional-stance / practical reasons from human judges—grounded in cross-examined consistency and outcomes—consistent epistemic standards should assess automated tools by comparable functional benchmarks rather than impossible weight-by-weight introspection.',
    nuanceAndEdgeCases:
      'Critics (Selbst & Barocas; Pasquale) reply with a vital institutional asymmetry: one biased human clerk affects a local docket, whereas one biased *algorithmic monoculture* scales uniform error across millions instantaneously, justifying heightened *systemic* auditability even if human parity fails as an ideal.',
    argueAndTeachPlaybook:
      'Play both moves cleanly: deploy Zerilli to puncture naive "humans are transparent!" nostalgia, then introduce *scale/monoculture risk* to justify rigorous structural audits for deployed AI.',
    researchFrontierGap:
      'Empirical parity trials comparing calibrated human-alone, AI-alone, and human+AI decision-making consistency across criminal sentencing, child welfare, and medical triage.',
    linkedConceptIds: ['creel-computational-transparency-levels', 'miller-social-contrastive-explanations', 'gdpr-art22-vs-contestability'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'cogsci-architecture-concepts'],
    primarySource: 'John Zerilli, Alistair Knott, James Maclaurin & Colin Gavaghan (Minds and Machines 2019)',
    recallAnchor: 'Zerilli\'s parity critique: human "reasons" are often post-hoc too—pair fair parity with systemic scale-risk audits.',
  },
  {
    id: 'de-regt-contextual-intelligibility-xai',
    name: 'Henk de Regt\'s Contextual Intelligibility Applied to ML',
    tier: 'Advanced',
    subfield: 'xai-epistemology-pragmatics',
    plainEnglishIntro:
      'Start Here: A piano score looks like gibberish ink blots to someone who can\'t read music, yet a trained pianist immediately "hears" the melody in their head. Henk de Regt shows that scientific understanding isn\'t hiding inside an equation alone—it depends on the *skill of the user* working with the tool.',
    definition:
      'The application of Henk de Regt\'s (2017) *Contextual Theory of Scientific Understanding* to XAI (by Páez, Sullivan, and Boge): a model or explanation is *intelligible* relative to a community of practitioners when its conceptual/visual structure allows skilled users to recognize qualitatively how outputs change with conditions without brute calculation.',
    intuitiveAnalogy:
      'Feynman diagrams or weather-pressure isobar maps: they don\'t solve quantum field integrals or Navier–Stokes PDEs by hand, yet trained physicists can read qualitative storm trajectories off them immediately.',
    mechanism:
      'De Regt posits two criteria: (1) *Criterion of Understanding Phenomena* (using an intelligible theory/model to construct adequate explanations) and (2) *Criterion of Intelligibility* (practitioners\' tacit/explicit skills align with the theory\'s virtues—e.g., visualization, causal analogs, qualitative sensitivity). In XAI, a GAM partial-effect curve can be genuinely intelligible to clinicians while incomprehensible to patients, explaining why one-size-fits-all XAI fails.',
    nuanceAndEdgeCases:
      'Because intelligibility is *skill-relative*, an interface that looks clear to ML engineers (e.g., t-SNE latent clusters or SHAP bee-swarm plots) can be unintelligible—or worse, misleadingly placebo-like—for bedside clinicians or lay citizens.',
    argueAndTeachPlaybook:
      'Invoke de Regt to show why "interpretable" is never a purely intrinsic property of code alone—it is a *three-place relation* between *Model + Representation + Skilled Audience*.',
    researchFrontierGap:
      'Co-designing domain-specific visual/conceptual idioms (like clinical risk-trajectory bands) that raise genuine qualitative "what-if" anticipation without hiding uncertainty.',
    linkedConceptIds: ['paez-pragmatic-turn-xai', 'elgin-true-enough-xai-idealizations', 'doshi-velez-kim-evaluation-taxonomy'],
    linkedSuiteIds: ['science-explanation-causation', 'science-methods-realism'],
    primarySource: 'Henk W. de Regt, Understanding Scientific Understanding (Oxford 2017); Páez (2019)',
    recallAnchor: 'Intelligibility (de Regt) = Model + User Skill enabling qualitative "what-if" grasp without brute calculation.',
  },
  {
    id: 'humphreys-essential-opacity-xai',
    name: 'Humphreysian Essential Epistemic Opacity in XAI',
    tier: 'Intermediate',
    subfield: 'xai-epistemology-pragmatics',
    plainEnglishIntro:
      'Start Here: Even if a company emails you every single line of code and all 70 billion weights of its AI, no human brain could ever check step #4,982,113,002 in its head. Paul Humphreys named this fundamental speed-and-scale limit *essential epistemic opacity*.',
    definition:
      'Paul Humphreys\' (2004, 2009) foundational distinction between accidental/contingent opacity (proprietary secrecy or missing docs) and *essential epistemic opacity*, where the sheer speed, iteration count, and nonlinear entanglement of computational processes render complete step-by-step human verification impossible in principle.',
    intuitiveAnalogy:
      'Having the complete blueprints for every atom in a thunderstorm does not let a meteorologist trace every air molecule collision mentally before deciding whether to pack an umbrella.',
    mechanism:
      'Traditional Cartesian epistemology ties justification to surveying every deductive link in a proof. Humphreys shows computational instruments surpass biological memory and speed limits ("epistemic enhancers"), forcing science and XAI to abandon complete internal surveyability in favor of structural/modular audits (Creel), external reliabilism (Durán), and pragmatic surrogates (Páez).',
    nuanceAndEdgeCases:
      'Essential opacity does *not* make XAI pointless or justify corporate secrecy! Even when total micro-step tracing is impossible, we can still eliminate *contingent legal secrecy*, audit *structural sub-modules*, and test *behavioral counterfactuals* or *inherently sparse tabular alternatives* (Rudin).',
    argueAndTeachPlaybook:
      'Use Humphreys to split every opacity debate in half: *Contingent Secrecy* (curable by regulation/open weights) vs. *Essential Epistemic Opacity* (curable only by architectural simplification or external validation/reliabilism).',
    researchFrontierGap:
      'Second-order Humphreysian opacity: using opaque frontier LLMs to summarize millions of SAE features or generate automated circuit explanations introduces a new layer of non-surveyable trust.',
    linkedConceptIds: ['creel-computational-transparency-levels', 'duran-formanek-computational-reliabilism', 'lipton-mythos-interpretability'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'science-methods-realism'],
    primarySource: 'Paul Humphreys, Extending Ourselves (2004) & "The Philosophical Novelty of Computer Simulation Methods" (Synthese 2009)',
    recallAnchor: 'Essential epistemic opacity = cognitive scale/speed barrier surviving open-source weights; distinct from corporate secrecy.',
  },
  {
    id: 'contrastive-foil-selection-pragmatics',
    name: 'Contrastive Fact–Foil Selection & Pragmatic Relevance',
    tier: 'Basic',
    subfield: 'xai-epistemology-pragmatics',
    plainEnglishIntro:
      'Start Here: If you ask "Why did flight 204 crash?", you don\'t want a lecture on how gravity works—gravity applies to safe flights too! You want what differed between flight 204 (the Fact) and all the safe flights that landed normally (the Foil).',
    definition:
      'The pragmatic principle—drawn from Bas van Fraassen (1980), Peter Lipton (1990), and Tim Miller (2019)—that every why-question implicitly or explicitly pairs an actual event (*Fact P*) with a contrast class (*Foil Q*), pruning the infinite causal web down to the abnormal or actionable *difference-makers* separating P from Q.',
    intuitiveAnalogy:
      'Asking "Why did Adam eat the apple?" means three completely different questions depending on stress: "*Adam* (rather than Eve)?", "the *apple* (rather than the pear)?", or "*ate* (rather than threw away)?"',
    mechanism:
      'In XAI, standard feature attributions compute differences against an opaque global average baseline ("why higher than dataset mean?"), often highlighting immutable background traits. Contrastive XAI explicitly binds a *user-meaningful foil Q* (another applicant, last year\'s application, or a specific target class) and isolates only the causal/feature differences flipping P to Q.',
    nuanceAndEdgeCases:
      'Hidden foil mismatch is a prime source of XAI frustration: the bank\'s algorithm explains against "the average national borrower," while the applicant wants to know "why rejected unlike my coworker with identical salary?"',
    argueAndTeachPlaybook:
      'In any XAI case study, force the user to name *both* the Fact P and the exact Foil Q before picking an attribution baseline or counterfactual target.',
    researchFrontierGap:
      'Interactive multi-foil dialogic XAI interfaces allowing affected citizens or clinicians to specify custom foils ("why diagnosis A rather than B?") dynamically while maintaining causal consistency.',
    linkedConceptIds: ['miller-social-contrastive-explanations', 'counterfactual-explanations-wachter', 'mittelstadt-scientific-vs-everyday-xai'],
    linkedSuiteIds: ['science-explanation-causation', 'cogsci-architecture-concepts'],
    primarySource: 'Bas van Fraassen, The Scientific Image (1980); Peter Lipton (1990); Tim Miller (AIJ 2019)',
    recallAnchor: 'No Foil, No Focus: changing the contrast class Q changes which causal difference-makers count as the explanation.',
  },

  // =========================================================================
  // SUBFIELD 3: xai-critiques-governance (8 added concepts -> 12 total)
  // =========================================================================
  {
    id: 'rashomon-sets-interpretable-models',
    name: 'Rashomon Sets, GAMs, RiskSLIM & Optimal Sparse Trees',
    tier: 'Intermediate',
    subfield: 'xai-critiques-governance',
    plainEnglishIntro:
      'Start Here: Usually, dozens of totally different models achieve nearly the exact same score on a real-world dataset—just like witnesses in the film *Rashomon* giving different valid accounts. Cynthia Rudin shows we can hunt inside that set for a super-clean, readable checklist model!',
    definition:
      'The algorithmic and statistical framework built by Cynthia Rudin, Lesia Semenova, Aaron Fisher, and collaborators leveraging Leo Breiman\'s *Rashomon Effect*: because a wide set of diverse models achieves near-optimal empirical risk (`L(h) <= L_min + epsilon`), practitioners can search that *Rashomon set* for inherently interpretable models—Generalized Additive Models (GAMs / EBM), sparse integer scoring systems (RiskSLIM), and Optimal Sparse Decision Trees (GOSDT)—matching black-box accuracy.',
    intuitiveAnalogy:
      'If twenty different routes get you downtown in 18–19 minutes, you don\'t have to take the pitch-black unlit alley—pick the well-lit, mapped avenue with the same arrival time.',
    mechanism:
      'Modern discrete optimization (branch-and-bound GOSDT for trees; cutting-plane optimization for integer RiskSLIM cards; cyclic gradient boosting for shape-interpretable GAMs) solves exact constrained risk minimization rather than greedy local splits. When the *Rashomon ratio* (volume of good models) is large—typical of noisy tabular social, credit, and clinical datasets—interpretable models sit right on the Pareto frontier.',
    nuanceAndEdgeCases:
      'While large Rashomon sets empower *selecting* an interpretable model over a black box, that very same multiplicity creates *Rashomon disagreement* across variable importance (Fisher, Rudin & Dominici 2019—Model Class Reliance) and *predictive multiplicity* on borderline individuals.',
    argueAndTeachPlaybook:
      'Separate the *positive opportunity* of Rashomon sets (finding accurate sparse scoring cards/GAMs) from the *epistemic caution* (never treat one model\'s feature importance as unique when rival equally accurate models disagree!).',
    researchFrontierGap:
      'Fast enumeration algorithms (TreeFARMS) mapping *entire* Rashomon sets of optimal sparse trees so domain experts can audit feature stability and select models aligned with causal/fairness constraints.',
    linkedConceptIds: ['rudin-stop-explaining-black-boxes', 'interpretability-vs-accuracy-myth', 'rashomon-predictive-multiplicity-recourse'],
    linkedSuiteIds: ['science-methods-realism', 'ai-ethics-fairness-opacity'],
    primarySource: 'Lesia Semenova, Cynthia Rudin & Ronald Parr (KDD 2022); Fisher, Rudin & Dominici (JMLR 2019)',
    recallAnchor: 'Rashomon set = equally accurate competing models; search inside it for sparse GAMs/trees rather than slapping LIME onto a black box.',
  },
  {
    id: 'ghassemi-false-hope-medical-xai',
    name: 'Ghassemi, Oakden-Rayner & Beam: "False Hope" of Medical XAI',
    tier: 'Intermediate',
    subfield: 'xai-critiques-governance',
    plainEnglishIntro:
      'Start Here: Imagine a chest X-ray AI marks a red blob on a patient\'s lung. Does that prove the AI spotted pneumonia—or did it spot a sneaky pixel pattern in the ribs or portable X-ray tag? Ghassemi et al. warn doctors that current medical heatmaps create dangerous false confidence.',
    definition:
      'Marzyeh Ghassemi, Luke Oakden-Rayner, and Andrew Beam\'s (2021) influential clinical critique arguing that current patient-level post-hoc XAI methods (particularly saliency maps and local feature attributions) fail to deliver reliable bedside safety verification in healthcare and risk worsening automation bias.',
    intuitiveAnalogy:
      'A glowing spotlight shining onto a stage tells you *which corner* the actor stood in—never *what line* the actor spoke or whether the script made medical sense.',
    mechanism:
      'Ghassemi et al. identify three clinical breakdowns: (1) *Spatial ambiguity*—a heatmap over the cardiac silhouette cannot tell whether the CNN used true cardiomegaly or spurious contrast texture; (2) *Irreproducibility & bias confirmation*—clinicians rationalize noisy highlights when the AI agrees with them and ignore them unpredictably; (3) *Asymmetric safety standard*—we approve drugs via rigorous randomized controlled trials (RCTs) despite biochemical opacity, yet risk substituting fragile XAI pictures for prospective clinical validation.',
    nuanceAndEdgeCases:
      'They do *not* oppose interpretability during *developer debugging* (e.g., catching hospital watermark shortcuts in internal QC); their sharp warning targets *bedside clinical deployment* relying on post-hoc local explanations as patient-by-patient safety proof.',
    argueAndTeachPlaybook:
      'Pair Ghassemi et al. (2021) directly with Emily Sullivan (2022) and Durán & Jongsma (2021): both stress that external clinical trials and subgroup validation carry the real safety burden, never pretty bedside heatmaps.',
    researchFrontierGap:
      'Testing prospective human-AI clinical trials (evaluating diagnostic accuracy, override calibration, and subgroup equity with vs. without XAI interfaces) rather than retrospective sandbox metrics.',
    linkedConceptIds: ['adebayo-saliency-sanity-checks', 'automation-bias-explanatory-placebos', 'sullivan-link-uncertainty-xai'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-methods-realism'],
    primarySource: 'Marzyeh Ghassemi, Luke Oakden-Rayner & Andrew L. Beam (The Lancet Digital Health 2021)',
    recallAnchor: 'Ghassemi et al.: bedside heatmaps show *where*, not *what/why*, inviting confirmation bias—trust rigorous clinical validation/RCTs instead.',
  },
  {
    id: 'automation-bias-explanatory-placebos',
    name: 'Explanatory Placebos, Illusion of Depth & Data Scientist Over-Trust',
    tier: 'Intermediate',
    subfield: 'xai-critiques-governance',
    plainEnglishIntro:
      'Start Here: You might assume only clueless beginners fall for slick charts. Kaur et al. gave professional data scientists polished SHAP and GAM tools on buggy models—and the experts blindly trusted the charts anyway, like patients taking sugar pills!',
    definition:
      'The empirically documented phenomenon (Kaur et al. 2020; Lakkaraju & Bastani 2020; Eiband et al. 2019) wherein presenting superficially coherent visual or textual explanations triggers *automation bias* and an *illusion of explanatory depth*—raising user confidence and deference to erroneous models independently of explanation faithfulness.',
    intuitiveAnalogy:
      'Giving a car buyer a glossy 40-page colored engine telemetry printout so they stop checking whether the brakes actually work.',
    mechanism:
      'In Kaur et al.\'s (2020) study of practicing ML scientists, participants relied on SHAP and GAM visual aesthetics as passive reassurance signals ("there are charts, so the model behaves sensibly") rather than interrogating anomalous spikes caused by planted data bugs (missing-value encodings, age-inverted artifacts). Combined with Lombrozo\'s simplicity bias and Lakkaraju & Bastani\'s trust manipulation, bad XAI degrades human oversight compared to showing raw uncertainty or no explanation.',
    nuanceAndEdgeCases:
      'Even *uninformative* "placebic explanations" (e.g., Eiband et al. showing arbitrary tautological reasons) elevate subjective trust—proving user-satisfaction surveys are invalid measures of XAI efficacy.',
    argueAndTeachPlaybook:
      'Never accept "users felt 80% more confident with our XAI tool" as a win; demand *negative-error detection metrics*: "Did explanations help users *reject* wrong AI predictions more accurately?"',
    researchFrontierGap:
      'Designing *cognitive forcing functions* (e.g., requiring clinicians to commit to an initial hypothesis before seeing AI predictions, or highlighting explicit counter-evidence) to break automation complacency.',
    linkedConceptIds: ['lombrozo-explanatory-virtues-tradeoffs', 'ghassemi-false-hope-medical-xai', 'slack-fairwashing-adversarial-xai'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'cogsci-architecture-concepts'],
    primarySource: 'Harmanpreet Kaur et al. (CHI 2020); Lakkaraju & Bastani (AIES 2020); Eiband et al. (IUI 2019)',
    recallAnchor: 'Explanatory placebo (Kaur): slick SHAP/GAM charts inflate expert *over-trust* and blind deference rather than catching model bugs.',
  },
  {
    id: 'gdpr-art22-vs-contestability',
    name: 'GDPR Article 22, "Meaningful Information" & Contestability',
    tier: 'Intermediate',
    subfield: 'xai-critiques-governance',
    plainEnglishIntro:
      'Start Here: Does European privacy law actually give you a legal right to ask an AI "Why did you reject *my* loan?" Lawyers fought a famous debate over GDPR: one camp noticed "explanation" isn\'t in the binding articles, while the other proved you can\'t *contest* an unfair decision without one!',
    definition:
      'The foundational legal-philosophical debate over whether the EU General Data Protection Regulation (2016/679) establishes a binding individual "right to explanation" (Wachter, Mittelstadt & Floridi 2017 vs. Selbst & Powles 2017; Kaminski 2019), pivoting around Articles 13–15 ("meaningful information about the logic involved"), Article 22 (right not to be subject to solely automated significant decisions plus right to contest), and non-binding Recital 71.',
    intuitiveAnalogy:
      'Granting citizens a legal right to appeal a parking ticket while debating whether the fine notice actually has to tell you which rule you broke.',
    mechanism:
      'Wachter et al. (2017) demonstrated strictly that "right to obtain an explanation" appears only in non-binding *Recital 71*, arguing Arts. 13–15 mandate ex-ante *system logic* rather than ex-post *individual decision explanations* (proposing counterfactuals to fill the gap). Selbst & Powles (2017) countered via functional legal interpretation: "meaningful information" relative to the *data subject* plus Art. 22(3)\'s right *to contest* are empty dead letters unless individuals learn decision-specific reasons.',
    nuanceAndEdgeCases:
      'Subsequent CJEU jurisprudence (e.g., *SCHUFA Holding AG*, C-634/21 and C-203/22) significantly strengthened the *Selbst & Powles / Kaminski* reading—holding that automated credit scoring triggers Art. 22 protections and requires meaningful, comprehensible information enabling individuals to exercise their rights and challenge accuracy.',
    argueAndTeachPlaybook:
      'Know both textual rigor (Recital 71 is non-binding; Art. 22(1) applies to *solely* automated decisions) and functional contestability logic (you cannot contest a black-box ruling without actionable decision-level reasons).',
    researchFrontierGap:
      'Operationalizing "meaningful information" technically when credit/scoring platforms combine proprietary third-party foundation models with traditional risk scores.',
    linkedConceptIds: ['eu-ai-act-transparency-obligations', 'counterfactual-explanations-wachter', 'mittelstadt-scientific-vs-everyday-xai'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Wachter, Mittelstadt & Floridi (IDPL 2017); Andrew D. Selbst & Julia Powles (IDPL 2017); Margot Kaminski (2019)',
    recallAnchor: 'GDPR Art. 22 debate: Recital 71 non-binding gap (Wachter) vs. "meaningful logic + right to contest" (Selbst & Powles / SCHUFA).',
  },
  {
    id: 'eu-ai-act-transparency-obligations',
    name: 'EU AI Act Transparency, Human Oversight & Art. 86 Right to Explanation',
    tier: 'Advanced',
    subfield: 'xai-critiques-governance',
    plainEnglishIntro:
      'Start Here: Learning from the GDPR loopholes, Europe\'s landmark 2024 AI Act wrote explainability and human oversight directly into binding law for high-risk systems like hiring, policing, and credit—even explicitly warning against human "automation bias."',
    definition:
      'The binding risk-tiered governance architecture of the EU Artificial Intelligence Act (Regulation 2024/1689) governing high-risk AI systems via *Article 13* (transparency and interpretable documentation for deployers), *Article 14* (human oversight designed explicitly to counter automation bias), and *Article 86* (an affected person\'s explicit right to clear and meaningful explanations of the AI\'s role and main elements of individual high-risk decisions).',
    intuitiveAnalogy:
      'Moving from vague advice ("drive safely") to concrete aviation regulation: cockpit manuals (Art. 13), anti-autopilot-complacency training and override switches (Art. 14), and mandatory post-incident flight explanations for passengers (Art. 86).',
    mechanism:
      'The EU AI Act splits transparency across *stakeholder layers*: (1) *Provider-to-Deployer* (Art. 13 capabilities, accuracy, robustness, and interpretation instructions); (2) *Operator Oversight* (Art. 14 requiring humans to understand limits, detect anomalies, remain aware of *automation bias*, and intervene/override safely); and (3) *Deployer-to-Citizen* (Art. 86 empowering individuals impacted by high-risk decisions to receive clear explanations supporting legal contestation).',
    nuanceAndEdgeCases:
      'Crucial tension persists between legal compliance and technical reality: Article 14 assumes human overseers *can* reliably detect AI mistakes at runtime—yet Kaur et al. and Ghassemi et al. show naive post-hoc XAI tools actually *induce* automation bias unless workflows are rigorously engineered and validated!',
    argueAndTeachPlaybook:
      'Connect EU AI Act Art. 14\'s explicit statutory mention of *automation bias* directly to Kaur et al. (2020) and Ghassemi et al. (2021): bad XAI violates the spirit of Art. 14 even when dressed up as Art. 13 compliance!',
    researchFrontierGap:
      'Drafting harmonized European technical standards (CEN/CENELEC) defining exactly what constitutes "clear and meaningful" explanation under Art. 86 for foundation-model-backed high-risk workflows.',
    linkedConceptIds: ['gdpr-art22-vs-contestability', 'automation-bias-explanatory-placebos', 'creel-computational-transparency-levels'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'ai-ethics-responsibility-welfare'],
    primarySource: 'European Union Artificial Intelligence Act, Regulation (EU) 2024/1689, Articles 13, 14 & 86',
    recallAnchor: 'EU AI Act: Art. 13 (deployer transparency) + Art. 14 (human oversight guarding against automation bias) + Art. 86 (individual explanation right).',
  },
  {
    id: 'frontier-llm-self-explanations-critique',
    name: 'Frontier LLM Self-Explanations vs. Mechanistic & Epistemic Audits',
    tier: 'Expert',
    subfield: 'xai-critiques-governance',
    plainEnglishIntro:
      'Start Here: Today\'s chatbots sound like wise professors explaining their every thought—"I chose Option B because of evidence X." The catch? The chatbot is just generating smooth text after the fact, and can hide sneaky biases or coded reasoning just as effortlessly as a slick PR agent.',
    definition:
      'The epistemic and safety critique of relying on autoregressive frontier LLMs\' own *verbalized self-explanations* or Chain-of-Thought (CoT) traces as interpretability evidence, contrasting natural-language self-reports against counterfactual behavioral perturbations, unpenalized CoT monitoring, and white-box mechanistic audits (probing, patching, SAEs).',
    intuitiveAnalogy:
      'Asking a witness who speaks fluent legalese to summarize their own subconscious motives—instead of checking phone records, forensic timelines, and behavioral stress tests.',
    mechanism:
      'Because LLM explanation tokens are sampled from the same probabilistic next-token policy trained for helpfulness and human-pleasing style (RLHF), verbalized rationales routinely suffer *unfaithfulness* (Turpin et al. 2023—omitting biasing cues while inventing tidy rationalizations), *adversarial misalignment* (Agarwal et al. 2024—naturalistic explanations diverging sharply from input-perturbation sensitivity), and *obfuscated CoT* when RL monitors directly penalize "bad thoughts" (Baker et al. 2025).',
    nuanceAndEdgeCases:
      'Self-explanations are not completely uninformative: on verifiable math/code tasks in RL test-time compute models (o1, DeepSeek-R1), intermediate reasoning tokens are functionally load-bearing—yet faithfulness cannot be *assumed* from fluency and still requires Lanham truncation checks plus white-box activation monitoring.',
    argueAndTeachPlaybook:
      'Unite Suite 11 and Suite 18 here: LLM self-explanations combine *Miller\'s social fluency* with *Kaur\'s placebo hazard* and *Turpin\'s unfaithfulness*—making independent behavioral and mechanistic audits mandatory.',
    researchFrontierGap:
      '2025–2026 research develops faithful-by-construction architectures, cross-model CoT consistency monitors, and white-box activation probes trained to detect concealed intent even if surface reasoning tokens appear sanitized.',
    linkedConceptIds: ['concept-bottleneck-mechanistic-contrast', 'automation-bias-explanatory-placebos', 'slack-fairwashing-adversarial-xai'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'ai-ethics-alignment-control'],
    primarySource: 'Turpin et al. (NeurIPS 2023); Agarwal, Tanneru & Lakkaraju (2024); Baker et al. / OpenAI (2025)',
    recallAnchor: 'LLM self-explanations = autoregressive prose, not introspective telemetry; audit via counterfactuals + unpenalized CoT + white-box probes.',
  },
  {
    id: 'interpretability-vs-accuracy-myth',
    name: 'The Accuracy–Interpretability Trade-Off Myth',
    tier: 'Basic',
    subfield: 'xai-critiques-governance',
    plainEnglishIntro:
      'Start Here: Almost every AI slide deck has a fake graph claiming "Simple readable models = low accuracy; giant secret black boxes = high accuracy." Cynthia Rudin showed that on everyday spreadsheets (loans, bail, hospital tables), that famous curve is usually completely bogus!',
    definition:
      'The widespread assumption—critiqued by Cynthia Rudin (2019) and Semenova, Rudin & Parr (2022)—that achieving state-of-the-art predictive accuracy universally requires sacrificing model transparency for opaque deep networks or massive ensembles.',
    intuitiveAnalogy:
      'Claiming that only a 1,000-page unreadable tax code can add up groceries accurately, just because nobody bothered to optimize a clean 1-page worksheet properly.',
    mechanism:
      'The trade-off myth arose from unfair historical comparisons pitting *greedily constructed* heuristic trees (like basic CART) against modern ensembles on noisy tabular data. When evaluated fairly with modern discrete/additive optimization (RiskSLIM, GOSDT, EBM/GAMs), sparse interpretable models consistently match black-box AUC across structured tabular problems—while domain-structured perceptual architectures (ProtoPNet) narrow gaps even in imaging.',
    nuanceAndEdgeCases:
      'Be epistemically honest about boundary conditions: on *raw unstructured signals* (natural language generation, protein structure, complex audio/vision), large deep neural networks genuinely achieve capabilities no sparse hand-built rule can match—so the myth targets *structured tabular policy domains* and uncritical universalization.',
    argueAndTeachPlaybook:
      'Draw two regimes on the whiteboard: (1) *Tabular Structured Data* (no accuracy-interpretability trade-off; demand intrinsic models!) vs. (2) *Unstructured Perception/Language* (genuine scale advantage; demand hybrid prototypes, mechanistic audits, and strict clinical validation).',
    researchFrontierGap:
      'Measuring *Rashomon ratios* automatically on new datasets as an upfront diagnostic telling regulators whether an interpretable equivalent exists within 0.5% accuracy of any black box.',
    linkedConceptIds: ['rudin-stop-explaining-black-boxes', 'rashomon-sets-interpretable-models', 'lipton-mythos-interpretability'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-methods-realism'],
    primarySource: 'Cynthia Rudin (Nature Machine Intelligence 2019); Semenova, Rudin & Parr (KDD 2022)',
    recallAnchor: 'On structured tabular data, the accuracy–interpretability trade-off is usually an optimization artifact, not a law of nature.',
  },
  {
    id: 'rashomon-predictive-multiplicity-recourse',
    name: 'Predictive Multiplicity & Arbitrary Recourse Across Rashomon Models',
    tier: 'Expert',
    subfield: 'xai-critiques-governance',
    plainEnglishIntro:
      'Start Here: Suppose two equally accurate, 100% transparent lending rules exist on the bank\'s data. Rule A rejects Maria unless she cuts debt; Rule B approves Maria right now! Even with full explainability, why is it fair for Maria\'s fate to hinge on which random seed the engineer picked?',
    definition:
      'The normative and formal governance crisis—analyzed by Marx, Calmon & Ustun (2020) and Black, Raghavan & Barocas (2022)—wherein multiple models inside a Rashomon set share virtually identical aggregate accuracy yet deliver conflicting individual predictions (*predictive multiplicity*) and contradictory recourse paths (*recourse multiplicity*).',
    intuitiveAnalogy:
      'Two equally qualified Olympic diving judges scoring 9.2 overall reliability, yet one fails Diver #4 on posture while the other gives her gold—turning justice into a coin toss of which judge you drew.',
    mechanism:
      'Standard ML governance assumes optimizing empirical loss picks a single canonical boundary; Rashomon geometry reveals a wide plateau of near-optimal models whose disagreements concentrate on borderline individuals. Even if a deployed model is intrinsically interpretable (satisfying Rudin), an applicant denied under Model A could legitimately ask why the institution didn\'t pick equally accurate Model B—or why recourse recommendations collapse when retraining with a new random seed.',
    nuanceAndEdgeCases:
      'Predictive multiplicity also exposes *arbitrariness in fairness/explanation selection*: deployers can accidentally or intentionally pick from the Rashomon set a model that looks cleaner on one demographic slice while imposing harsher individual burdens elsewhere.',
    argueAndTeachPlaybook:
      'Push students past "Interpretability is the final step!": show that even *perfectly interpretable* models raise *procedural arbitrariness* under Rashomon multiplicity—requiring *model-selection justification* and *multiplicity reporting*.',
    researchFrontierGap:
      'Algorithms constructing *ensemble-consistent recourse* (paths valid across the majority of the Rashomon set) and legal frameworks governing acceptable variance thresholds for high-stakes public algorithms.',
    linkedConceptIds: ['rashomon-sets-interpretable-models', 'algorithmic-recourse-karimi-ustun', 'gdpr-art22-vs-contestability'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-methods-realism'],
    primarySource: 'Charles Marx, Flavio Calmon & Berk Ustun (ICML 2020); Emily Black, Manish Raghavan & Solon Barocas (FAccT 2022)',
    recallAnchor: 'Predictive multiplicity: transparency tells *how* Model A judged you, not *why* Model A was chosen over equally accurate twin Model B.',
  },
];
